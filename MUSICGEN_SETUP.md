# Meta MusicGen Integration Setup Guide

## 🎵 What is MusicGen?

Meta MusicGen is an open-source AI music generation model that creates high-quality instrumental music from text descriptions. It's **completely free** to use!

## ✅ Why MusicGen?

- ✅ **Free & Open Source** - No API costs
- ✅ **High Quality** - Professional-sounding music
- ✅ **Fast** - Generates 10-30 second clips quickly
- ✅ **Easy Integration** - Works via Hugging Face API

---

## 🚀 Setup Steps

### Step 1: Get Hugging Face API Token (FREE)

1. Go to https://huggingface.co/join
2. Create a free account
3. Visit https://huggingface.co/settings/tokens
4. Click "New token"
5. Name it: `SyneSound`
6. Type: Select "Read"
7. Click "Generate token"
8. **Copy the token** (starts with `hf_...`)

### Step 2: Add Token to Environment

Edit your `.env` file:

```bash
# Replace 'your_huggingface_token_here' with your actual token
HUGGINGFACE_API_KEY=hf_xxxxxxxxxxxxxxxxxxxxx
```

### Step 3: Deploy to Agentuity

Since you're using Agentuity cloud, you need to set the environment variable there too:

```bash
agentuity env set HUGGINGFACE_API_KEY hf_xxxxxxxxxxxxxxxxxxxxx
```

### Step 4: Test!

1. Refresh your frontend page
2. Select some colors
3. Click "🎵 Generate Music"
4. Wait 30-60 seconds
5. Listen to your music! 🎧

---

## 🎼 How It Works

```
User selects colors
    ↓
Frontend sends: {"colors": ["#FF5733"], "action": "generate", "provider": "musicgen"}
    ↓
Agent maps colors to music parameters
    ↓
Generates text prompt: "A energetic major piece in C, 168 BPM, instrumental piano"
    ↓
Calls Hugging Face MusicGen API
    ↓
MusicGen generates audio (WAV format)
    ↓
Returns base64 encoded audio to frontend
    ↓
Frontend plays audio in browser 🎵
```

---

## 📝 Example Usage

### Example 1: Happy Music
```json
{
  "colors": ["#FFD700", "#FFA500"],
  "action": "generate",
  "duration": 10,
  "provider": "musicgen"
}
```

Result: **Upbeat, major key, 180 BPM instrumental**

### Example 2: Calm Music
```json
{
  "colors": ["#87CEEB", "#B0E0E6"],
  "action": "generate",
  "duration": 15,
  "provider": "musicgen"
}
```

Result: **Peaceful, minor key, 140 BPM ambient**

---

## ⚙️ Configuration Options

### Duration
- Minimum: 5 seconds
- Maximum: 30 seconds (free tier limit)
- Recommended: 10-15 seconds for best results

### Model Versions
You can switch between different MusicGen models:

**musicgen-small** (Default)
- Fastest generation (~20-30 seconds)
- Good quality
- Best for testing

**musicgen-medium**
- Medium speed (~40-60 seconds)
- Better quality
- Balanced option

**musicgen-large**
- Slowest (~60-90 seconds)
- Best quality
- Use for final production

To change model, edit `music_generator.py` line 211:
```python
def __init__(self, api_key: str, model: str = "facebook/musicgen-medium"):
```

---

## 🔍 Troubleshooting

### Error: "API returned status 503"
**Cause**: Model is loading (cold start)
**Solution**: Wait 30 seconds and try again

### Error: "Unauthorized"
**Cause**: Invalid or missing Hugging Face token
**Solution**: Check your `.env` file and Agentuity env settings

### Error: "Timeout"
**Cause**: Generation taking too long
**Solution**: Reduce duration to 10 seconds

### Audio not playing?
**Cause**: Browser autoplay policy
**Solution**: Click play button manually first time

---

## 💰 Cost Comparison

| Provider | Cost | Quality | Speed |
|----------|------|---------|-------|
| **MusicGen (HF)** | **FREE** | ⭐⭐⭐⭐ | 30-60s |
| Suno AI | $0.10-0.50/song | ⭐⭐⭐⭐⭐ | 10-30s |
| Udio | $0.20-0.60/song | ⭐⭐⭐⭐⭐ | 15-40s |
| OpenAI | N/A (no audio) | N/A | 5s |

**MusicGen is the best free option!**

---

## 🎯 Next Steps

1. Get your Hugging Face token
2. Add it to `.env`
3. Deploy: `agentuity env set HUGGINGFACE_API_KEY your_token`
4. Test the frontend
5. Generate amazing music! 🎵

---

## 📚 Resources

- MusicGen Model: https://huggingface.co/facebook/musicgen-small
- Hugging Face Docs: https://huggingface.co/docs/api-inference
- Meta Research Paper: https://ai.meta.com/blog/audiocraft-musicgen-audiogen-encodec-generative-ai-audio/

---

**Ready to create music from colors!** 🎨🎵
