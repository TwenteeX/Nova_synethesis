<div align="center">
    <h1>🎵🎨 SyneSound</h1>
    <p><strong>AI-Powered Music Generation for the Hearing Impaired</strong></p>
    <p>Express emotions through colors and create music that resonates with your feelings</p>
    <br/>
    <a target="_blank" href="https://app.agentuity.com/deploy" alt="Agentuity">
        <img src="https://app.agentuity.com/img/deploy.svg" />
    </a>
    <br />
</div>

---

## 🌟 Project Overview

**SyneSound** is an innovative AI-powered music generation system specifically designed for hearing-impaired users. By leveraging the power of visual perception, users can select colors that represent their emotions, and the system intelligently maps these colors to musical elements (keys, chords, tempo, dynamics) to generate expressive instrumental music.

### Why SyneSound?

Music is a universal language of emotion, but traditional music creation relies heavily on auditory feedback. SyneSound breaks this barrier by:
- 🎨 **Visual Expression**: Use colors instead of sound to express emotions
- 🎵 **Music Theory Mapping**: Scientifically maps color properties to musical elements
- 🤖 **AI Generation**: Leverages state-of-the-art music generation APIs
- ♿ **Accessibility**: Empowers hearing-impaired individuals to create and share music

## ✨ Features

- **Color-to-Music Mapping System**: Intelligent mapping of hue, saturation, and brightness to musical parameters
- **Multiple Emotion Palettes**: Pre-designed color combinations for common emotions
- **Real-time Preview**: See music parameters before generation
- **Multi-Provider Support**: Works with Replicate MusicGen, OpenAI, Suno, and Udio APIs
- **Beautiful Web Interface**: Interactive color picker and audio player
- **RESTful Agent API**: Easy integration via Agentuity platform
- **Extensible Architecture**: Built on Agentuity for scalability and deployment

## 🎨 How It Works

### Color Mapping System

| Color Property | Musical Element | Example |
|---------------|-----------------|---------|
| **Hue** (color type) | Musical Key | Red → C, Yellow → E, Blue → A |
| **Saturation** (intensity) | Mode & Energy | High → Major/Bright, Low → Minor/Muted |
| **Brightness** | Tempo & Dynamics | Bright → Fast/Loud, Dark → Slow/Soft |

### Example Workflows

1. **User selects colors** → `["#FFD700", "#FFA500"]` (golden yellow, orange)
2. **System maps to music** → `Key: D major, Tempo: 180 BPM, Mood: Joyful`
3. **AI generates music** → Instrumental piece with specified parameters
4. **User receives** → Audio file + music description

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Python**: Version 3.10 or higher
- **UV**: Version 0.5.25 or higher ([Documentation](https://docs.astral.sh/uv/))

## 🚀 Quick Start

### 1. Install Dependencies

```bash
# Sync project dependencies
uv sync
```

### 2. Configure Environment

Create or update your `.env` file with necessary API keys:

```bash
AGENTUITY_SDK_KEY=your_agentuity_key

# For music generation (choose one):
REPLICATE_API_KEY=your_replicate_key  # Recommended - see REPLICATE_SETUP.md
OPENAI_API_KEY=your_openai_key        # Alternative - text only

# Optional: other music providers
SUNO_API_KEY=your_suno_key
UDIO_API_KEY=your_udio_key
```

**📖 See [REPLICATE_SETUP.md](REPLICATE_SETUP.md) for step-by-step music generation setup**

### 3. Test the Examples

Run the example script to see color-to-music mapping in action:

```bash
uv run python examples.py
```

This will demonstrate:
- Single color mapping
- Color palette mapping
- Emotion-based color selection
- How color properties affect music

### 4. Start the Agent

```bash
agentuity login
agentuity dev
```

This opens the Agentuity Console for real-time testing and debugging.

### 5. Open the Frontend

In a new terminal:

```bash
cd frontend
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser to use the visual interface!

## 📡 Using the Agent API

### Preview Mode (No Music Generation)

Send a JSON request to preview music parameters:

```json
{
  "colors": ["#FF5733"],
  "action": "preview"
}
```

**Response:**
```json
{
  "colors": ["#FF5733"],
  "music_parameters": {
    "key": "C",
    "mode": "major",
    "tempo": 168,
    "energy": 0.80,
    "dynamics": "loud",
    "mood": "energetic and vibrant",
    "chords": ["C", "G", "Am", "F"]
  },
  "description": "A energetic and vibrant major piece in the key of C..."
}
```

### Generate Mode (Create Music)

```json
{
  "colors": ["#3498DB", "#E74C3C", "#F39C12"],
  "action": "generate",
  "duration": 30,
  "provider": "openai"
}
```

### Text Queries

Send plain text to learn about the system:
```
How do I express sadness through colors?
```

## 🌐 Deployment

Deploy to Agentuity Cloud:

```bash
agentuity deploy
```

Set environment variables in production:

```bash
agentuity env set OPENAI_API_KEY your_key
agentuity env set --secret SUNO_API_KEY your_key
```

## 📚 Project Structure

```
SyneSound/
├── agentuity_agents/
│   ├── my_agent/
│   │   ├── agent.py              # Main agent logic
│   │   └── __init__.py
│   └── utils/
│       ├── color_to_music.py     # Color-to-music mapping system
│       ├── music_generator.py    # Music generation API integration
│       └── __init__.py
├── examples.py                    # Example usage demonstrations
├── USAGE.md                       # Detailed usage guide
├── agentuity.yaml                 # Agentuity configuration
├── pyproject.toml                 # Python dependencies
├── server.py                      # Server entry point
└── README.md                      # This file
```

## 🎭 Emotion Expression Guide

| Emotion | Recommended Colors | Hex Examples |
|---------|-------------------|--------------|
| Joy/Happiness | Bright yellows, oranges | `#FFD700`, `#FFA500` |
| Calm/Peace | Soft blues, greens | `#87CEEB`, `#98FB98` |
| Sadness | Dark blues, grays | `#191970`, `#708090` |
| Anger/Passion | Deep reds | `#8B0000`, `#DC143C` |
| Mystery | Purples, indigos | `#4B0082`, `#8A2BE2` |
| Hope/Optimism | Light greens, pinks | `#90EE90`, `#FFB6C1` |

## 🔧 Technical Details

### Music Theory Mapping

The system uses established music theory principles:

- **Color Wheel to Circle of Fifths**: Hue values map to the circle of fifths in music theory
- **Saturation to Mode**: High saturation correlates with major modes (happy), low with minor (sad)
- **Brightness to Dynamics**: Mimics how bright colors feel more energetic

### Supported Music Providers

1. **Replicate MusicGen** (Recommended)
   - FREE credits ($5 = ~1000 generations)
   - High-quality audio output (WAV)
   - Fast and reliable
   - See [REPLICATE_SETUP.md](REPLICATE_SETUP.md)

2. **OpenAI** (Alternative)
   - Uses GPT-4 to generate detailed composition instructions
   - Good for prototyping and concept validation
   - No audio output, only instructions

3. **Suno AI** (Requires API access)
   - Generates actual audio files
   - High-quality instrumental music
   - Commercial API required

4. **Udio** (Requires API access)
   - Professional-grade music generation
   - Multiple styles and instruments
   - Commercial API required

## 🛠️ Customization

### Modify Color Mappings

Edit `agentuity_agents/utils/color_to_music.py`:

```python
# Customize hue-to-key mapping
HUE_TO_KEY = [
    (0, 30, "C"),    # Your custom ranges
    # ...
]
```

### Add New Music Providers

Extend `agentuity_agents/utils/music_generator.py`:

```python
class CustomMusicGenerator(MusicGeneratorBase):
    async def generate_music(self, prompt: str, **kwargs):
        # Your implementation
        pass
```

## 🚀 Future Enhancements

- [x] Frontend web interface with color picker
- [x] Real-time audio preview
- [ ] User accounts and saved creations
- [ ] Community sharing platform
- [ ] Custom instrument selection
- [ ] Lyrics generation from visual patterns
- [ ] Mobile app integration

## 📖 Additional Resources

- [REPLICATE_SETUP.md](REPLICATE_SETUP.md) - Music generation setup (start here!)
- [USAGE.md](USAGE.md) - Comprehensive usage guide
- [frontend/README.md](frontend/README.md) - Frontend setup guide
- [QUICKSTART.md](QUICKSTART.md) - 5-minute quick start
- [Agentuity Documentation](https://agentuity.dev/SDKs/python)
- Run `examples.py` for interactive demonstrations

## 🤝 Contributing

We welcome contributions! Areas for improvement:
- Expanding color-to-music mapping algorithms
- Adding more music generation providers
- Creating frontend interfaces
- Improving accessibility features
- Writing documentation and tutorials

## 💡 Inspiration

This project was created to make music creation accessible to everyone, regardless of hearing ability. Music is a fundamental form of human expression, and SyneSound aims to provide an alternative pathway for those who experience the world differently.

## 📝 License

This project is licensed under the terms specified in the LICENSE file.

## 🙏 Acknowledgments

- Built on the [Agentuity](https://agentuity.com) platform
- Inspired by synesthesia and color theory
- Dedicated to the hearing-impaired community

---

<div align="center">
    <p>Made with ❤️ for accessibility and inclusion</p>
    <p>
        <a href="https://app.agentuity.com">Deploy on Agentuity</a> •
        <a href="USAGE.md">Usage Guide</a> •
        <a href="https://agentuity.dev">Documentation</a>
    </p>
</div>
