# Replicate API Setup Guide

## Why Replicate?

After encountering permission issues with HuggingFace API, we've switched to **Replicate** which provides:
- ✅ **Reliable MusicGen API** - More stable than HuggingFace
- ✅ **Simple Authentication** - No permission issues
- ✅ **Pay-as-you-go** - Only pay for what you generate
- ✅ **Fast Generation** - 10-30 second audio clips in ~60 seconds

---

## 🚀 Setup Steps

### Step 1: Get Replicate API Token

1. Go to https://replicate.com/
2. Click "Sign up" (free account)
3. After signing in, go to https://replicate.com/account/api-tokens
4. Click "Create token"
5. Name it: `SyneSound`
6. **Copy the token** (starts with `r8_...`)

### Step 2: Add Token to Local Environment

Edit your `.env` file and add:

```bash
REPLICATE_API_KEY=r8_xxxxxxxxxxxxxxxxxxxxx
```

### Step 3: Deploy to Agentuity Cloud

Set the environment variable in Agentuity:

```bash
agentuity env set REPLICATE_API_KEY r8_xxxxxxxxxxxxxxxxxxxxx
```

### Step 4: Restart Your Agent

```bash
# Stop current dev server (Ctrl+C)
agentuity dev
```

### Step 5: Test!

1. Open your frontend: http://localhost:8000
2. Select some colors (or use emotion presets)
3. Click "🎵 Generate Music"
4. Wait ~60 seconds
5. Listen to your music! 🎧

---

## 💰 Pricing

Replicate charges per generation:
- **~$0.002-0.005 per generation** (10-30 second clips)
- First $5 in credits are **FREE**
- That's about **1000 free music generations**!

Much more cost-effective than Suno or Udio!

---

## 🎼 How It Works

```
User selects colors
    ↓
Frontend sends: {"colors": ["#FF5733"], "action": "generate", "provider": "replicate"}
    ↓
Agent maps colors to music parameters
    ↓
Generates text prompt: "energetic major piece in C, 168 BPM, instrumental piano"
    ↓
Calls Replicate MusicGen API
    ↓
MusicGen generates audio (WAV format)
    ↓
Returns audio URL to frontend
    ↓
Frontend plays audio in browser 🎵
```

---

## 🔍 Troubleshooting

### Error: "No API key provided"
**Solution**: Check that REPLICATE_API_KEY is set in both `.env` and Agentuity cloud

### Error: "Generation timed out"
**Cause**: Replicate model took too long
**Solution**: Try again - cold starts can be slow

### Audio not playing?
**Cause**: Browser autoplay policy or CORS
**Solution**: Click play button manually

---

## ⚙️ Configuration

### Duration Settings
- Minimum: 5 seconds
- Maximum: 30 seconds
- Recommended: 10-15 seconds

Edit in frontend (line 476):
```javascript
duration: 10,  // Change to 15 or 20 for longer music
```

### Model Version
We use **stereo-large** for best quality. To change, edit `music_generator.py` line 339:
```python
"model_version": "stereo-large",  # or "melody-large", "large"
```

---

## 📊 Provider Comparison

| Provider | Cost | Quality | Speed | Reliability |
|----------|------|---------|-------|-------------|
| **Replicate** | **$0.003/song** | ⭐⭐⭐⭐⭐ | ~60s | ⭐⭐⭐⭐⭐ |
| HuggingFace | FREE | ⭐⭐⭐⭐ | 30-60s | ⭐⭐ (auth issues) |
| Suno AI | $0.10-0.50/song | ⭐⭐⭐⭐⭐ | 10-30s | ⭐⭐⭐⭐ |
| Udio | $0.20-0.60/song | ⭐⭐⭐⭐⭐ | 15-40s | ⭐⭐⭐⭐ |

**Replicate is the best balance of cost, quality, and reliability!**

---

## 🎯 Next Steps

1. Get your Replicate token from https://replicate.com/account/api-tokens
2. Add it to `.env`
3. Deploy: `agentuity env set REPLICATE_API_KEY your_token`
4. Restart: `agentuity dev`
5. Generate amazing music! 🎵

---

## 📚 Resources

- Replicate MusicGen: https://replicate.com/meta/musicgen
- Replicate Docs: https://replicate.com/docs
- API Reference: https://replicate.com/docs/reference/http

---

**Ready to create music from colors with Replicate!** 🎨🎵
