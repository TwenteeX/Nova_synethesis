# SyneSound - Usage Guide

## Project Overview

SyneSound is an AI-powered music generation system designed for hearing-impaired users. By selecting visual colors to express emotions, the system maps these colors to musical theory elements (chords, modes, rhythms, etc.) and ultimately generates music that conveys the user's feelings.

## Core Concepts

### Color to Music Mapping

1. **Hue** → **Musical Key**
   - Red (0-30°) → C key
   - Orange (30-60°) → D key
   - Yellow (60-90°) → E key
   - Green (90-150°) → F/G key
   - Cyan (150-210°) → A key
   - Blue/Purple (210-330°) → B key

2. **Saturation** → **Musical Mood**
   - High saturation → Bright, energetic, major mode
   - Low saturation → Soft, melancholic, minor mode

3. **Brightness (Value)** → **Volume & Tempo**
   - High brightness → Loud volume, fast tempo
   - Low brightness → Soft volume, slow tempo

## Quick Start

### 1. Install Dependencies

```bash
uv sync
```

### 2. Configure Environment Variables

Ensure your `.env` file contains necessary API keys:

```bash
AGENTUITY_SDK_KEY=your_agentuity_key
OPENAI_API_KEY=your_openai_key

# Optional: if using Suno or Udio
SUNO_API_KEY=your_suno_key
UDIO_API_KEY=your_udio_key
```

### 3. Start Development Server

```bash
agentuity dev
```

Or:

```bash
uv run --env-file .env server.py
```

## API Usage

### Preview Mode

Returns music parameters only without generating actual music:

```json
{
  "colors": ["#FF5733"],
  "action": "preview"
}
```

**Example Response:**

```json
{
  "colors": ["#FF5733"],
  "music_parameters": {
    "key": "C",
    "mode": "major",
    "tempo": 120,
    "energy": 0.85,
    "dynamics": "loud",
    "mood": "energetic and vibrant",
    "chords": ["C", "G", "Am", "F"]
  },
  "description": "A energetic and vibrant major piece in the key of C..."
}
```

### Generate Mode

Generates actual music:

```json
{
  "colors": ["#3498DB", "#E74C3C", "#F39C12"],
  "action": "generate",
  "duration": 30,
  "provider": "openai"
}
```

**Parameters:**
- `colors`: Array of hex color codes
- `action`: "preview" or "generate"
- `duration`: Music duration in seconds (default: 30)
- `provider`: Music generation provider ("openai", "suno", "udio"), default: "openai"

### Text Query Mode

Send text questions to learn about the system:

```
Tell me how color mapping works
```

Or:

```
How do I express sadness through colors?
```

## Usage Examples

### Example 1: Expressing Joy

```json
{
  "colors": ["#FFD700", "#FFA500", "#FF6347"],
  "action": "generate",
  "duration": 45
}
```

- Yellow and orange → Bright, warm tonality
- High saturation → Major mode, cheerful
- Result: Energetic, upbeat music

### Example 2: Expressing Calm

```json
{
  "colors": ["#87CEEB", "#B0E0E6", "#ADD8E6"],
  "action": "generate",
  "duration": 60
}
```

- Light blue → Cool tonality
- Low saturation → Minor mode, gentle
- Result: Soothing, calm music

### Example 3: Complex Emotions

```json
{
  "colors": ["#8B0000", "#000080", "#4B0082", "#9370DB"],
  "action": "generate",
  "duration": 90
}
```

- Deep red, blue, purple → Complex chord progressions
- Multiple colors → Rich musical variations
- Result: Dramatic, emotionally complex music

## Emotion Expression Guide

### Happy/Excited
- Colors: Bright yellow, orange, red
- Examples: `#FFD700`, `#FFA500`, `#FF4500`

### Calm/Relaxed
- Colors: Soft blue, green
- Examples: `#87CEEB`, `#98FB98`, `#B0E0E6`

### Sad/Melancholic
- Colors: Dark blue, gray, purple
- Examples: `#191970`, `#708090`, `#483D8B`

### Angry/Passionate
- Colors: Deep red, dark orange
- Examples: `#8B0000`, `#DC143C`, `#B22222`

### Mysterious/Contemplative
- Colors: Purple, indigo
- Examples: `#4B0082`, `#8A2BE2`, `#9370DB`

### Hopeful/Optimistic
- Colors: Light green, sky blue, pink
- Examples: `#90EE90`, `#87CEEB`, `#FFB6C1`

## Music Generation Providers

### OpenAI (Default)
- Uses GPT-4 to generate detailed music composition instructions
- Suitable for rapid prototyping and concept validation
- Requires: OpenAI API Key

### Suno AI
- Directly generates audio files
- High-quality music output
- Requires: Suno API Key and access

### Udio
- Professional-grade music generation
- Multiple style support
- Requires: Udio API Key and access

## Deployment

### Deploy to Agentuity Cloud

```bash
agentuity deploy
```

### Set Environment Variables

```bash
agentuity env set OPENAI_API_KEY your_key
agentuity env set --secret SUNO_API_KEY your_suno_key
```

## Technical Architecture

```
User Input (Color Selection)
    ↓
ColorToMusicMapper (Mapping Layer)
    ↓
Music Parameters Generation
    ↓
MusicGenerator (Generation Layer)
    ↓
Music Output (API Call)
```

## Extension Ideas

1. **Frontend Interface**
   - Create visual color picker
   - Real-time music parameter preview
   - Save and share creations

2. **Advanced Mapping Rules**
   - Color gradients → Musical progressions
   - Color contrast → Harmonic tension
   - Number of colors → Number of instruments

3. **Personalization**
   - User preference learning
   - Creation history
   - Custom mapping rules

4. **Collaboration Features**
   - Multi-user collaborative composition
   - Share works to community
   - Emotion tagging system

## FAQ

**Q: Why use colors as input?**
A: Colors are visual and intuitive, allowing hearing-impaired users to express emotions through visual perception that cannot be conveyed through sound.

**Q: How long does music generation take?**
A: Preview mode is instant. Generate mode typically takes 10-60 seconds depending on the provider.

**Q: Can I adjust the mapping rules?**
A: Yes! Modify the mapping logic in `agentuity_agents/utils/color_to_music.py`.

**Q: What music styles are supported?**
A: Currently focused on instrumental music. You can add style parameters by modifying `music_generator.py`.

## Project Structure

```
SyneSound/
├── agentuity_agents/
│   ├── my_agent/
│   │   ├── agent.py          # Main agent logic
│   │   └── __init__.py
│   └── utils/
│       ├── color_to_music.py  # Color mapping system
│       ├── music_generator.py # Music generation API integration
│       └── __init__.py
├── agentuity.yaml             # Agentuity configuration
├── pyproject.toml             # Python dependencies
├── server.py                  # Server entry point
└── USAGE.md                   # This file
```

## Contributing

Issues and Pull Requests are welcome to improve SyneSound!

## License

See LICENSE file for details.
