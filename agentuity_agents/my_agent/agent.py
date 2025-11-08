from agentuity import AgentRequest, AgentResponse, AgentContext
from openai import AsyncOpenAI
import json
import sys
import os

# Add parent directory to path to import utils
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from utils.color_to_music import ColorToMusicMapper, generate_music_description
from utils.music_generator import generate_music_from_colors

# OpenAI client will be initialized on-demand
def get_openai_client():
    """Get OpenAI client, initializing it if needed"""
    try:
        openai_key = os.getenv("OPENAI_API_KEY")
        if openai_key and openai_key.startswith("sk-"):
            return AsyncOpenAI(api_key=openai_key)
        return None
    except Exception as e:
        print(f"Failed to initialize OpenAI client: {e}")
        return None


def get_openai_model():
    """
    Get OpenAI model from environment variable.
    
    Recommended models (best to worst for reasoning):
    1. gpt-4o - Best reasoning, fastest, good price (RECOMMENDED)
    2. gpt-4-turbo - Excellent reasoning, fast
    3. gpt-4 - Strong reasoning, slower
    4. gpt-4o-mini - Cheapest, weaker reasoning (current default)
    
    Set OPENAI_MODEL environment variable to override default.
    """
    # Default to gpt-4o for better reasoning (you can change to gpt-4o-mini if cost is a concern)
    default_model = os.getenv("OPENAI_MODEL", "gpt-4o")
    return default_model


def welcome():
    return {
        "welcome": "Welcome to SyneSound! An AI-powered music generation system for the hearing impaired. Create music through colors that represent your emotions!",
        "prompts": [
            {
                "data": json.dumps({
                    "colors": ["#FF5733"],
                    "action": "preview"
                }),
                "contentType": "application/json"
            },
            {
                "data": json.dumps({
                    "colors": ["#3498DB", "#E74C3C", "#F39C12"],
                    "action": "generate",
                    "duration": 30
                }),
                "contentType": "application/json"
            },
            {
                "data": "Tell me how color mapping works",
                "contentType": "text/plain"
            }
        ]
    }


async def run(request: AgentRequest, response: AgentResponse, context: AgentContext):
    """
    Main agent handler for SyneSound

    Input formats:
    1. JSON: {"colors": ["#FF5733", "#3498DB"], "action": "preview|generate", "duration": 30}
    2. Text: Natural language questions about the system
    """
    try:
        context.logger.info("SyneSound agent invoked")

        # Get request data
        content_type = request.data.contentType
        context.logger.info(f"Content type: {content_type}")

        # Handle JSON input (color-based music generation)
        if content_type == "application/json":
            data = await request.data.json()
            return await handle_color_input(data, response, context)

        # Handle text input (questions/info)
        elif content_type == "text/plain":
            text = await request.data.text()
            return await handle_text_input(text, response, context)

        else:
            return response.json({
                "error": "Unsupported content type. Use application/json or text/plain",
                "example": {
                    "colors": ["#FF5733", "#3498DB"],
                    "action": "preview",
                    "duration": 30
                }
            })

    except Exception as e:
        context.logger.error(f"Error in SyneSound agent: {e}", exc_info=True)
        return response.json({
            "error": str(e),
            "message": "An error occurred while processing your request"
        })


async def handle_color_input(data: dict, response: AgentResponse, context: AgentContext):
    """Handle color-based music generation requests with AI-enhanced music description"""

    colors = data.get("colors", [])
    action = data.get("action", "preview")
    duration = data.get("duration", 30)
    provider = data.get("provider", "openai")

    # Get additional context from new frontend
    music_description = data.get("musicDescription", {})
    style = music_description.get("style", "Ambient")
    instrumentation = music_description.get("instrumentation", "piano")
    mode_name = music_description.get("mode", "Ionian")

    if not colors:
        return response.json({
            "error": "No colors provided",
            "example": {"colors": ["#FF5733"], "action": "preview"}
        })

    context.logger.info(f"Processing {len(colors)} colors with action: {action}, style: {style}")

    # Map colors to music parameters
    mapper = ColorToMusicMapper()
    music_params = mapper.map_color_palette_to_music(colors)

    # Use OpenAI to generate enhanced music description
    enhanced_description = description = generate_music_description(music_params)

    client = get_openai_client()
    if client and action == "generate":
        try:
            context.logger.info("Using OpenAI to enhance music description")

            # Create a rich prompt for OpenAI
            ai_prompt = f"""You are a music composition expert. Based on the following information, create a detailed, evocative music generation prompt (max 200 words) for an AI music generator.

Colors selected: {', '.join(colors)}
Musical mode: {mode_name}
Key: {music_params.key}
Tempo: {music_params.tempo} BPM
Mood: {music_params.mood}
Style: {style}
Instrumentation: {instrumentation}
Dynamics: {music_params.dynamics}
Chord progression: {' -> '.join(music_params.chords)}

Create a vivid, specific music generation prompt that captures:
1. The emotional essence of these colors
2. The musical atmosphere and texture
3. Specific instrumental choices and playing techniques
4. The overall sonic character

Output ONLY the music generation prompt, nothing else."""

            model = get_openai_model()
            context.logger.info(f"Using OpenAI model: {model}")
            
            ai_response = await client.chat.completions.create(
                model=model,
                messages=[
                    {"role": "system", "content": "You are a professional music composer and prompt engineer specializing in AI music generation."},
                    {"role": "user", "content": ai_prompt}
                ],
                temperature=0.7,
                max_tokens=300
            )

            enhanced_description = ai_response.choices[0].message.content.strip()
            context.logger.info(f"OpenAI enhanced description: {enhanced_description[:100]}...")

        except Exception as e:
            context.logger.warning(f"OpenAI enhancement failed, using fallback: {e}")
            # Fall back to original description if OpenAI fails

    result = {
        "colors": colors,
        "music_parameters": {
            "key": music_params.key,
            "mode": music_params.mode,
            "tempo": music_params.tempo,
            "energy": music_params.energy,
            "dynamics": music_params.dynamics,
            "mood": music_params.mood,
            "chords": music_params.chords,
        },
        "description": enhanced_description,
        "original_description": description,
    }

    # If preview only, return parameters
    if action == "preview":
        context.logger.info("Returning preview of music parameters")
        return response.json(result)

    # If generate, call music generation API with enhanced description
    elif action == "generate":
        context.logger.info(f"Generating music via {provider} with AI-enhanced prompt")

        try:
            # Import here to avoid circular import
            from utils.music_generator import MusicGeneratorFactory

            generator = MusicGeneratorFactory.create_generator(provider)

            # Use the enhanced description as the prompt
            generation_result = await generator.generate_music(
                prompt=enhanced_description,
                duration=min(duration, 30)
            )

            result["generation"] = generation_result
            result["status"] = "generated"

            context.logger.info("Music generation successful")
            return response.json(result)

        except Exception as e:
            context.logger.error(f"Music generation failed: {e}")
            result["error"] = str(e)
            result["status"] = "failed"
            return response.json(result)

    else:
        return response.json({
            "error": f"Unknown action: {action}",
            "valid_actions": ["preview", "generate"]
        })


async def handle_text_input(text: str, response: AgentResponse, context: AgentContext):
    """Handle natural language questions about the system"""

    context.logger.info(f"Handling text query: {text[:100]}")

    # Check if OpenAI client is available
    client = get_openai_client()
    if client is None:
        return response.json({
            "query": text,
            "answer": """SyneSound maps colors to music using these principles:

- **Hue** (color type) → Musical key (Red→C, Yellow→E, Blue→A, etc.)
- **Saturation** (intensity) → Mode & energy (High→Major/bright, Low→Minor/soft)
- **Brightness** → Tempo & dynamics (Bright→Fast/loud, Dark→Slow/soft)

For example:
- Bright yellow (#FFD700) → Happy, fast, major key
- Dark blue (#191970) → Sad, slow, minor key

Select colors that represent your emotions and the system will create matching music!

Note: Full AI-powered assistance requires OpenAI API key configuration.""",
            "type": "info"
        })

    system_prompt = """You are SyneSound, an AI assistant for a music generation system designed for hearing-impaired users.

The system works by mapping visual colors to musical elements:
- **Hue** (color type) maps to musical key (C, D, E, F, G, A, B)
- **Saturation** (color intensity) maps to mode (major/minor) and chord progressions
- **Value/Brightness** maps to dynamics (volume) and tempo

Users select colors that represent their emotions, and the system generates corresponding music.

Your role:
1. Explain how the color-to-music mapping works
2. Help users understand music theory concepts in simple terms
3. Guide users on how to express emotions through color choices
4. Answer questions about the system capabilities

Be empathetic, clear, and encouraging. Remember you're helping people express themselves through a new medium."""

    try:
        model = get_openai_model()
        context.logger.info(f"Using OpenAI model for text query: {model}")
        
        result = await client.chat.completions.create(
            model=model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": text},
            ],
            temperature=0.7,
            max_tokens=800
        )

        answer = result.choices[0].message.content

        return response.json({
            "query": text,
            "answer": answer,
            "type": "info"
        })

    except Exception as e:
        context.logger.error(f"Error in text processing: {e}")
        return response.json({
            "error": str(e),
            "message": "Could not process your question"
        })
