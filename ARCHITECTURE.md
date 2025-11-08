# 🏗️ SyneSound Architecture

## System Overview

```
┌─────────────────┐
│   Frontend      │  Browser-based UI
│  (HTML/JS)      │  - Color picker
│                 │  - Emotion presets
│                 │  - Audio player
└────────┬────────┘
         │ HTTP POST /api/{agent_id}
         │ JSON: {colors, action, duration, provider}
         ↓
┌─────────────────┐
│  Agentuity      │  Cloud hosting platform
│   Platform      │  - Agent runtime
│                 │  - Environment vars
│                 │  - Auto-scaling
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│   Agent         │  Main logic (agent.py)
│  (Python)       │  - Request routing
│                 │  - Preview/Generate modes
│                 │  - Response formatting
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  Color Mapper   │  Color theory (color_to_music.py)
│                 │  - RGB → HSV conversion
│                 │  - Hue → Key mapping
│                 │  - Saturation → Mode/Energy
│                 │  - Brightness → Tempo/Dynamics
└────────┬────────┘
         │
         │ MusicParameters object
         ↓
┌─────────────────┐
│ Music Generator │  API integration (music_generator.py)
│                 │  - Replicate MusicGen
│                 │  - OpenAI GPT-4
│                 │  - Suno AI
│                 │  - Udio
└────────┬────────┘
         │
         │ API calls
         ↓
┌─────────────────┐
│  External APIs  │  Music generation services
│                 │  - Replicate: audio_url
│                 │  - HuggingFace: audio_base64
│                 │  - OpenAI: instructions
└─────────────────┘
```

---

## Component Details

### 1. Frontend (index.html)

**Location:** `frontend/index.html`

**Key Functions:**
- `addColor()` - Adds selected color to palette
- `loadPreset(emotion)` - Loads emotion-based color palettes
- `previewMusic()` - Calls agent with action="preview"
- `generateMusic()` - Calls agent with action="generate"
- `displayResults(data)` - Shows music parameters
- `base64ToBlob()` - Converts audio data for playback

**API Request Format:**
```javascript
{
  colors: ["#FF5733", "#3498DB"],
  action: "generate",
  duration: 10,
  provider: "replicate"
}
```

**Emotion Presets:**
- Joy: Yellow/Orange colors
- Calm: Blue/Green colors
- Sad: Dark blue/Gray colors
- Anger: Red colors
- Mystery: Purple/Indigo colors
- Hope: Light green/Pink colors

---

### 2. Agent (agent.py)

**Location:** `agentuity_agents/my_agent/agent.py`

**Main Function:** `async def run(request, response, context)`

**Flow:**
1. Check content type (JSON or text)
2. Route to appropriate handler:
   - `handle_color_input()` for JSON (color data)
   - `handle_text_input()` for text (questions)
3. Return formatted response

**Preview Mode:**
```python
if action == "preview":
    return {
        "colors": colors,
        "music_parameters": {...},
        "description": "..."
    }
```

**Generate Mode:**
```python
if action == "generate":
    generation_result = await generate_music_from_colors(
        colors=colors,
        provider=provider,
        duration=duration
    )
    return {
        "colors": colors,
        "music_parameters": {...},
        "generation": {
            "status": "success",
            "audio_url": "...",  # or audio_base64
            ...
        }
    }
```

---

### 3. Color Mapper (color_to_music.py)

**Location:** `agentuity_agents/utils/color_to_music.py`

**Key Class:** `ColorToMusicMapper`

**Mapping Rules:**

#### Hue → Musical Key
```python
HUE_TO_KEY = [
    (0, 30, "C"),      # Red → C
    (30, 60, "D"),     # Orange → D
    (60, 90, "E"),     # Yellow → E
    (90, 120, "F"),    # Yellow-Green → F
    (120, 150, "G"),   # Green → G
    (150, 180, "A"),   # Cyan → A
    (180, 240, "A"),   # Blue → A
    (240, 270, "B"),   # Blue-Purple → B
    (270, 330, "B"),   # Purple → B
    (330, 360, "C")    # Red-Purple → C
]
```

#### Saturation → Mode & Energy
```python
if saturation > 0.6:
    mode = "major"
    energy = 0.7 - 0.9
elif saturation < 0.3:
    mode = "minor"
    energy = 0.3 - 0.5
else:
    mode = "major"  # or "minor" based on hue
    energy = 0.5 - 0.7
```

#### Brightness (Value) → Tempo & Dynamics
```python
tempo_range = (60, 200)  # BPM
tempo = 60 + (value * 140)

if value > 0.7:
    dynamics = "loud"
elif value < 0.3:
    dynamics = "soft"
else:
    dynamics = "moderate"
```

**Output:** `MusicParameters` dataclass
```python
@dataclass
class MusicParameters:
    key: str              # "C", "D", "E", etc.
    mode: str             # "major" or "minor"
    tempo: int            # 60-200 BPM
    energy: float         # 0.0-1.0
    chords: List[str]     # ["C", "G", "Am", "F"]
    mood: str             # "joyful", "calm", etc.
    dynamics: str         # "loud", "soft", "moderate"
    instruments: List[str] # ["piano", "strings", etc.]
```

---

### 4. Music Generator (music_generator.py)

**Location:** `agentuity_agents/utils/music_generator.py`

**Base Class:** `MusicGeneratorBase` (abstract)

**Implementations:**

#### ReplicateMusicGenerator (Current/Recommended)
```python
class ReplicateMusicGenerator(MusicGeneratorBase):
    def __init__(self, api_key: str):
        self.api_url = "https://api.replicate.com/v1/predictions"

    async def generate_music(prompt, duration):
        # 1. Create prediction
        response = await client.post(api_url, {
            "version": "671ac645...",
            "input": {"prompt": prompt, "duration": duration}
        })

        # 2. Poll for completion (up to 60 seconds)
        for _ in range(60):
            result = await check_status(prediction_id)
            if result["status"] == "succeeded":
                return {"audio_url": result["output"]}

        return {"error": "timeout"}
```

**Output:**
```python
{
    "status": "success",
    "audio_url": "https://replicate.delivery/...",
    "audio_format": "audio/wav",
    "duration": 10,
    "message": "Music generated successfully!"
}
```

#### Other Providers

**OpenAI:**
- Uses GPT-4 to generate composition instructions
- No audio output, only text description
- Good for preview/prototyping

**Suno/Udio:**
- Commercial music generation APIs
- High quality but requires paid accounts

**Factory Pattern:**
```python
generator = MusicGeneratorFactory.create_generator(
    provider="replicate",
    api_key=os.getenv("REPLICATE_API_KEY")
)
```

---

## Data Flow Example

### User selects colors: `["#FFD700", "#FFA500"]`

1. **Frontend → Agent:**
   ```json
   {
     "colors": ["#FFD700", "#FFA500"],
     "action": "generate",
     "duration": 10,
     "provider": "replicate"
   }
   ```

2. **Color Mapper:**
   ```
   #FFD700 → RGB(255, 215, 0)
           → HSV(51°, 1.0, 1.0)
           → Key: E, Mode: major, Tempo: 200 BPM

   #FFA500 → RGB(255, 165, 0)
           → HSV(39°, 1.0, 1.0)
           → Key: D, Mode: major, Tempo: 200 BPM

   Combined → Key: D major, Tempo: 180 BPM, Energy: 0.85
   ```

3. **Music Description:**
   ```
   "An energetic and vibrant major piece in the key of D,
   with a fast tempo of 180 BPM. The piece features loud
   dynamics and incorporates piano, synthesizer, guitar.
   The chord progression includes D, A, Bm, G, creating
   a joyful and uplifting atmosphere."
   ```

4. **Replicate API:**
   ```
   POST https://api.replicate.com/v1/predictions
   {
     "input": {
       "prompt": "An energetic major piece...",
       "duration": 10
     }
   }

   → Wait for completion (~60 seconds)
   → Returns: audio_url
   ```

5. **Agent → Frontend:**
   ```json
   {
     "colors": ["#FFD700", "#FFA500"],
     "music_parameters": {
       "key": "D",
       "mode": "major",
       "tempo": 180,
       "energy": 0.85,
       "mood": "joyful and uplifting",
       "chords": ["D", "A", "Bm", "G"]
     },
     "generation": {
       "status": "success",
       "audio_url": "https://replicate.delivery/...",
       "duration": 10
     }
   }
   ```

6. **Frontend:**
   - Displays music parameters
   - Loads audio from URL
   - Auto-plays music
   - Shows download button

---

## Environment Variables

### Required
```bash
AGENTUITY_SDK_KEY=sk_live_...        # Agentuity platform auth
AGENTUITY_PROJECT_KEY=sk_live_...    # Project identification
REPLICATE_API_KEY=r8_...             # Music generation
```

### Optional
```bash
OPENAI_API_KEY=sk-...                # For text-only preview
SUNO_API_KEY=...                     # Alternative provider
UDIO_API_KEY=...                     # Alternative provider
HUGGINGFACE_API_KEY=hf_...          # (Has permission issues)
```

---

## Deployment Architecture

### Development
```
Local Machine:
├── Frontend: http://localhost:8000 (Python server)
└── Agent: agentuity dev (local testing)
```

### Production
```
Agentuity Cloud:
├── Agent: https://ep_x3et798mf.agentuity.run/api/{agent_id}
├── Environment: Managed by Agentuity
└── Auto-scaling: Based on load

Frontend:
├── Can be hosted anywhere (Vercel, Netlify, etc.)
└── Points to Agentuity cloud endpoint
```

---

## API Endpoints

### Agent Endpoint
```
POST https://ep_x3et798mf.agentuity.run/api/a4bd9644be7e4f5687957a61cf724c17
Content-Type: application/json

{
  "colors": ["#FF5733"],
  "action": "preview" | "generate",
  "duration": 10,
  "provider": "replicate"
}
```

### Local Development
```
POST http://localhost:3500/agent/my_agent
```

---

## Security Considerations

1. **API Keys:** Stored in environment variables, never committed to Git
2. **CORS:** Frontend uses same-origin policy or explicit CORS headers
3. **Rate Limiting:** Handled by Agentuity and external APIs
4. **Input Validation:** Agent validates color hex codes and parameters

---

## Performance

### Typical Latencies
- Color mapping: <10ms
- Preview mode: <100ms
- Music generation: 30-90 seconds (API dependent)
- Audio playback: Instant (streaming)

### Optimization
- Agent caches color mappings
- Frontend shows loading states
- Async/await for non-blocking operations
- Replicate API polling every 1 second

---

**This architecture provides a scalable, accessible music creation platform for hearing-impaired users.** 🎵
