# SyneSound - Quick Start Guide

## 5-Minute Setup

### 1. Install & Setup (1 min)

```bash
# Install dependencies
uv sync

# Verify installation
uv run python examples.py
```

### 2. Configure API Keys (1 min)

Edit `.env` file:
```bash
AGENTUITY_SDK_KEY=your_key_here
OPENAI_API_KEY=your_openai_key_here
```

### 3. Test the System (2 min)

Run examples to see color-to-music mapping:
```bash
uv run python examples.py
```

### 4. Start the Agent (1 min)

```bash
# Development mode
agentuity dev

# OR standalone
uv run --env-file .env server.py
```

## Quick API Examples

### Example 1: Preview Music Parameters

**Input:**
```json
{
  "colors": ["#FFD700"],
  "action": "preview"
}
```

**What you get:** Music parameters (key, tempo, chords, mood) without generating actual music.

### Example 2: Generate Music

**Input:**
```json
{
  "colors": ["#3498DB", "#E74C3C"],
  "action": "generate",
  "duration": 30
}
```

**What you get:** Music generation instructions + parameters.

### Example 3: Ask Questions

**Input (plain text):**
```
How do I express happiness through colors?
```

**What you get:** AI-powered guidance on color selection.

## Color Cheat Sheet

| Emotion | Colors | Hex Codes |
|---------|--------|-----------|
| 😊 Happy | Yellow, Orange | `#FFD700`, `#FFA500` |
| 😌 Calm | Light Blue, Green | `#87CEEB`, `#98FB98` |
| 😢 Sad | Dark Blue, Gray | `#191970`, `#708090` |
| 😠 Angry | Deep Red | `#8B0000`, `#DC143C` |
| 🤔 Mysterious | Purple | `#4B0082`, `#8A2BE2` |

## Common Commands

```bash
# Run examples
uv run python examples.py

# Start development server
agentuity dev

# Deploy to cloud
agentuity deploy

# Set environment variable
agentuity env set KEY value

# Set secret
agentuity env set --secret KEY value
```

## Project Structure (Simplified)

```
SyneSound/
├── agentuity_agents/
│   ├── my_agent/agent.py         # Main agent
│   └── utils/
│       ├── color_to_music.py     # Mapping logic
│       └── music_generator.py    # API integrations
├── examples.py                    # Test examples
└── server.py                      # Entry point
```

## Next Steps

1. ✅ Run `examples.py` to understand the system
2. ✅ Test the agent with simple color inputs
3. ✅ Try different emotion palettes
4. ✅ Deploy to Agentuity Cloud
5. 📱 Build a frontend interface (optional)

## Need Help?

- 📖 Read [USAGE.md](USAGE.md) for detailed documentation
- 📖 Read [README.md](README.md) for complete overview
- 🌐 Visit [Agentuity Docs](https://agentuity.dev/SDKs/python)
- 💬 Join [Discord community](https://discord.gg/agentuity)

## Troubleshooting

**Problem:** `ImportError` when running examples
**Solution:** Run `uv sync` to install dependencies

**Problem:** Agent won't start
**Solution:** Check `.env` file has `AGENTUITY_SDK_KEY` and `OPENAI_API_KEY`

**Problem:** Music generation fails
**Solution:** Verify API keys are correct and you have API access/credits

---

**You're all set!** Start expressing emotions through colors and creating music! 🎨🎵
