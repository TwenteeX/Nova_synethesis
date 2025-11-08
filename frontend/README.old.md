# SyneSound Frontend

Beautiful web interface for the SyneSound color-to-music system.

## 🚀 Quick Start

### Step 1: Start the Agent

In the main project directory, run:
```bash
agentuity dev
```

This will start your agent on `http://localhost:3500`

### Step 2: Open the Frontend

Simply open `index.html` in your browser:

**Option A: Direct Open**
```bash
# Mac
open frontend/index.html

# Windows
start frontend/index.html

# Linux
xdg-open frontend/index.html
```

**Option B: Using Python Server** (recommended for avoiding CORS issues)
```bash
cd frontend
python3 -m http.server 8000
```
Then visit: http://localhost:8000

## 🎨 How to Use

1. **Select Colors**
   - Use the color picker to choose colors
   - Click "Add Color" to add to your palette
   - Or use emotion presets (Joy, Calm, Sad, etc.)

2. **Preview Music**
   - Click "Preview Music" to see the musical parameters
   - View key, tempo, chords, mood, and more

3. **Experiment**
   - Try different color combinations
   - See how colors map to different musical elements
   - Click color chips to remove them

## 🎯 Features

- 🎨 Visual color picker
- 😊 6 emotion presets
- 📊 Real-time music parameter preview
- 🎵 Chord progression visualization
- 📱 Responsive design
- ⚡ Fast and simple

## 🔧 Troubleshooting

### "Failed to get response from agent"

**Solution:** Make sure `agentuity dev` is running in another terminal.

### CORS Error

**Solution:** Use the Python server method:
```bash
cd frontend
python3 -m http.server 8000
```

### Agent URL is different

If your agent runs on a different port, edit line 285 in `index.html`:
```javascript
const response = await fetch('http://localhost:YOUR_PORT/agent/my_agent', {
```

## 🎨 Customization

Edit `index.html` to:
- Add more emotion presets
- Change color schemes
- Modify the layout
- Add music generation button

## 📸 Screenshots

The interface includes:
- Left panel: Color selection and emotion presets
- Right panel: Music parameters and analysis
- Beautiful gradient background
- Smooth animations

Enjoy creating music with colors! 🎵🎨
