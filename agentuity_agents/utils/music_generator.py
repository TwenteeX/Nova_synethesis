"""
Music Generation API Integration
Supports multiple music generation platforms: Suno, OpenAI, etc.
"""

from typing import Optional, Dict, Any
from abc import ABC, abstractmethod
import httpx
import os
from openai import AsyncOpenAI


class MusicGeneratorBase(ABC):
    """Base class for music generation APIs"""

    @abstractmethod
    async def generate_music(
        self,
        prompt: str,
        duration: int = 30,
        **kwargs
    ) -> Dict[str, Any]:
        """Generate music from text prompt"""
        pass


class SunoMusicGenerator(MusicGeneratorBase):
    """
    Suno AI Music Generator
    Note: Requires Suno API key
    """

    def __init__(self, api_key: str, base_url: str = "https://api.suno.ai/v1"):
        self.api_key = api_key
        self.base_url = base_url
        self.client = httpx.AsyncClient()

    async def generate_music(
        self,
        prompt: str,
        duration: int = 30,
        **kwargs
    ) -> Dict[str, Any]:
        """
        Generate music using Suno API

        Args:
            prompt: Text description of the music
            duration: Duration in seconds
            **kwargs: Additional parameters (instrumental, genre, etc.)

        Returns:
            Dictionary with music URL and metadata
        """
        try:
            response = await self.client.post(
                f"{self.base_url}/generate",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "prompt": prompt,
                    "duration": duration,
                    "instrumental": kwargs.get("instrumental", True),
                    "genre": kwargs.get("genre", "instrumental"),
                    **kwargs
                },
                timeout=120.0
            )
            response.raise_for_status()
            return response.json()

        except httpx.HTTPError as e:
            return {
                "error": str(e),
                "status": "failed"
            }

    async def close(self):
        """Close the HTTP client"""
        await self.client.aclose()


class OpenAIMusicGenerator(MusicGeneratorBase):
    """
    OpenAI-based Music Generator
    Uses GPT to generate MIDI-like instructions or music descriptions
    """

    def __init__(self, api_key: Optional[str] = None):
        self.client = AsyncOpenAI(api_key=api_key) if api_key else AsyncOpenAI()

    async def generate_music(
        self,
        prompt: str,
        duration: int = 30,
        **kwargs
    ) -> Dict[str, Any]:
        """
        Generate music description/instructions using GPT

        Args:
            prompt: Music description from color mapping
            duration: Target duration in seconds
            **kwargs: Additional parameters

        Returns:
            Dictionary with music generation instructions
        """
        try:
            system_prompt = """You are a music composition AI. Given a description of desired music,
            generate detailed instructions for creating that music, including:
            - Specific chord progressions with timing
            - Melodic patterns and motifs
            - Rhythm and percussion patterns
            - Instrumentation suggestions
            - Dynamic changes throughout the piece

            Format your response as structured JSON with these elements clearly defined."""

            response = await self.client.chat.completions.create(
                model="gpt-4",
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": f"Create a {duration}-second piece: {prompt}"}
                ],
                temperature=0.8,
                max_tokens=1500
            )

            content = response.choices[0].message.content

            return {
                "status": "success",
                "instructions": content,
                "prompt": prompt,
                "duration": duration,
                "model": "gpt-4"
            }

        except Exception as e:
            return {
                "error": str(e),
                "status": "failed"
            }


class UdioMusicGenerator(MusicGeneratorBase):
    """
    Udio Music Generator
    Note: Requires Udio API access
    """

    def __init__(self, api_key: str, base_url: str = "https://api.udio.com/v1"):
        self.api_key = api_key
        self.base_url = base_url
        self.client = httpx.AsyncClient()

    async def generate_music(
        self,
        prompt: str,
        duration: int = 30,
        **kwargs
    ) -> Dict[str, Any]:
        """
        Generate music using Udio API

        Args:
            prompt: Text description of the music
            duration: Duration in seconds
            **kwargs: Additional parameters

        Returns:
            Dictionary with music URL and metadata
        """
        try:
            response = await self.client.post(
                f"{self.base_url}/create",
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "prompt": prompt,
                    "duration": duration,
                    **kwargs
                },
                timeout=120.0
            )
            response.raise_for_status()
            return response.json()

        except httpx.HTTPError as e:
            return {
                "error": str(e),
                "status": "failed"
            }

    async def close(self):
        """Close the HTTP client"""
        await self.client.aclose()


class MusicGenGenerator(MusicGeneratorBase):
    """
    Meta MusicGen Generator via Hugging Face API
    Free and open-source music generation
    """

    def __init__(self, api_key: str, model: str = "facebook/musicgen-small"):
        """
        Args:
            api_key: Hugging Face API token
            model: Model to use (musicgen-small, musicgen-medium, musicgen-large)
        """
        self.api_key = api_key
        self.model = model
        # Use new Hugging Face router endpoint (updated Nov 2024)
        self.api_url = f"https://router.huggingface.co/hf-inference/models/{model}"
        self.client = httpx.AsyncClient(timeout=180.0)

    async def generate_music(
        self,
        prompt: str,
        duration: int = 30,
        **kwargs
    ) -> Dict[str, Any]:
        """
        Generate music using MusicGen via Hugging Face API

        Args:
            prompt: Text description of the music
            duration: Duration in seconds (max ~30s for free tier)
            **kwargs: Additional parameters

        Returns:
            Dictionary with audio data
        """
        try:
            # MusicGen API request using new Hugging Face Inference API
            # Format: simple text input
            response = await self.client.post(
                self.api_url,
                headers={
                    "Authorization": f"Bearer {self.api_key}",
                },
                json={
                    "inputs": prompt,
                    "parameters": {
                        "max_new_tokens": int(duration * 50),  # Approximate duration
                    }
                }
            )

            if response.status_code == 200:
                # Response is audio bytes (WAV format)
                audio_bytes = response.content

                # Return base64 encoded audio
                import base64
                audio_base64 = base64.b64encode(audio_bytes).decode('utf-8')

                return {
                    "status": "success",
                    "audio_base64": audio_base64,
                    "audio_format": "audio/wav",
                    "duration": duration,
                    "model": self.model,
                    "message": "Music generated successfully!"
                }
            elif response.status_code == 503:
                # Model is loading
                return {
                    "error": "Model is loading, please wait 20 seconds and try again",
                    "status": "loading"
                }
            else:
                return {
                    "error": f"API returned status {response.status_code}: {response.text}",
                    "status": "failed"
                }

        except httpx.HTTPError as e:
            return {
                "error": str(e),
                "status": "failed"
            }
        except Exception as e:
            return {
                "error": f"Unexpected error: {str(e)}",
                "status": "failed"
            }

    async def close(self):
        """Close the HTTP client"""
        await self.client.aclose()


class ReplicateMusicGenerator(MusicGeneratorBase):
    """
    Replicate API for MusicGen
    More stable and reliable than HuggingFace
    """

    def __init__(self, api_key: str):
        self.api_key = api_key
        self.client = httpx.AsyncClient(timeout=180.0)

    async def generate_music(
        self,
        prompt: str,
        duration: int = 10,
        **kwargs
    ) -> Dict[str, Any]:
        """
        Generate music using Replicate's MusicGen API

        Args:
            prompt: Text description of the music
            duration: Duration in seconds (max 30)

        Returns:
            Dictionary with audio URL
        """
        try:
            # Create prediction
            response = await self.client.post(
                "https://api.replicate.com/v1/predictions",
                headers={
                    "Authorization": f"Token {self.api_key}",
                    "Content-Type": "application/json"
                },
                json={
                    "version": "671ac645ce5e552cc63a54a2bbff63fcf798043055d2dac5fc9e36a837eedcfb",
                    "input": {
                        "prompt": prompt,
                        "duration": min(duration, 30),
                        "model_version": "stereo-large",
                        "output_format": "wav"
                    }
                }
            )

            if response.status_code != 201:
                return {
                    "error": f"Failed to create prediction: {response.text}",
                    "status": "failed"
                }

            prediction = response.json()
            prediction_id = prediction["id"]

            # Poll for completion
            import asyncio
            for _ in range(60):  # Wait up to 60 seconds
                await asyncio.sleep(1)

                status_response = await self.client.get(
                    f"https://api.replicate.com/v1/predictions/{prediction_id}",
                    headers={"Authorization": f"Token {self.api_key}"}
                )

                result = status_response.json()

                if result["status"] == "succeeded":
                    audio_url = result["output"]
                    return {
                        "status": "success",
                        "audio_url": audio_url,
                        "audio_format": "audio/wav",
                        "duration": duration,
                        "message": "Music generated successfully!"
                    }
                elif result["status"] == "failed":
                    return {
                        "error": f"Generation failed: {result.get('error', 'Unknown error')}",
                        "status": "failed"
                    }

            return {
                "error": "Generation timed out",
                "status": "timeout"
            }

        except Exception as e:
            return {
                "error": f"Unexpected error: {str(e)}",
                "status": "failed"
            }

    async def close(self):
        """Close the HTTP client"""
        await self.client.aclose()


class MusicGeneratorFactory:
    """Factory to create appropriate music generator based on available APIs"""

    @staticmethod
    def create_generator(
        provider: str = "openai",
        api_key: Optional[str] = None,
        **kwargs
    ) -> MusicGeneratorBase:
        """
        Create a music generator instance

        Args:
            provider: "suno", "openai", "udio", "musicgen", or "replicate"
            api_key: API key for the provider (if None, will try to get from env)
            **kwargs: Additional provider-specific arguments

        Returns:
            MusicGeneratorBase instance
        """
        providers = {
            "musicgen": MusicGenGenerator,
            "suno": SunoMusicGenerator,
            "openai": OpenAIMusicGenerator,
            "udio": UdioMusicGenerator,
            "replicate": ReplicateMusicGenerator,
        }

        generator_class = providers.get(provider.lower())
        if not generator_class:
            raise ValueError(f"Unknown provider: {provider}. Choose from {list(providers.keys())}")

        # Get API key from environment if not provided
        if api_key is None:
            if provider.lower() == "musicgen":
                api_key = os.getenv("HUGGINGFACE_API_KEY")
            elif provider.lower() == "suno":
                api_key = os.getenv("SUNO_API_KEY")
                if "base_url" not in kwargs:
                    kwargs["base_url"] = os.getenv("SUNO_API_URL", "https://api.sunoapi.net/api/v1")
            elif provider.lower() == "openai":
                api_key = os.getenv("OPENAI_API_KEY")
            elif provider.lower() == "udio":
                api_key = os.getenv("UDIO_API_KEY")
            elif provider.lower() == "replicate":
                api_key = os.getenv("REPLICATE_API_KEY")

        if provider.lower() == "openai":
            return generator_class(api_key=api_key)
        else:
            return generator_class(api_key=api_key or "", **kwargs)


# Helper function for the agent
async def generate_music_from_colors(
    colors: list[str],
    provider: str = "openai",
    api_key: Optional[str] = None,
    duration: int = 30
) -> Dict[str, Any]:
    """
    High-level function to generate music from color inputs

    Args:
        colors: List of hex color codes
        provider: Music generation provider
        api_key: API key for the provider
        duration: Duration in seconds

    Returns:
        Generated music data
    """
    from .color_to_music import ColorToMusicMapper, generate_music_description

    # Map colors to music parameters
    mapper = ColorToMusicMapper()
    music_params = mapper.map_color_palette_to_music(colors)

    # Generate description
    description = generate_music_description(music_params)

    # Generate music
    generator = MusicGeneratorFactory.create_generator(provider, api_key)

    try:
        result = await generator.generate_music(
            prompt=description,
            duration=duration,
            instrumental=True
        )

        # Add music parameters to result
        result["music_params"] = {
            "key": music_params.key,
            "mode": music_params.mode,
            "tempo": music_params.tempo,
            "chords": music_params.chords,
            "mood": music_params.mood,
            "energy": music_params.energy,
            "dynamics": music_params.dynamics,
        }

        # Close generator if needed
        if hasattr(generator, 'close'):
            await generator.close()

        return result

    except Exception as e:
        if hasattr(generator, 'close'):
            await generator.close()
        raise e
