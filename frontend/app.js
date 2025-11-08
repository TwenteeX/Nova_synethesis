// Musical Modes Configuration with color schemes
const MUSICAL_MODES = {
    ionian: {
        name: 'Ionian (Major)',
        notes: ['C', 'D', 'E', 'F', 'G', 'A', 'B'],
        mood: 'warm', // Warm colors for major
        colors: [
            { hex: '#FF6B6B', note: 'C', hue: 0 },      // Warm red
            { hex: '#FF8E53', note: 'D', hue: 30 },     // Warm orange
            { hex: '#FFD93D', note: 'E', hue: 60 },     // Warm yellow
            { hex: '#6BCF7F', note: 'F', hue: 90 },     // Warm green
            { hex: '#4ECDC4', note: 'G', hue: 120 },    // Warm cyan
            { hex: '#45B7D1', note: 'A', hue: 210 },    // Warm blue
            { hex: '#96CEB4', note: 'B', hue: 270 }     // Warm purple-green
        ]
    },
    lydian: {
        name: 'Lydian',
        notes: ['C', 'D', 'E', 'F#', 'G', 'A', 'B'],
        mood: 'bright', // Bright, elevated colors
        colors: [
            { hex: '#FF9FF3', note: 'C', hue: 0 },       // Bright pink
            { hex: '#FFB347', note: 'D', hue: 30 },     // Bright orange
            { hex: '#FFE66D', note: 'E', hue: 60 },      // Bright yellow
            { hex: '#FF6B9D', note: 'F#', hue: 15 },     // Bright magenta
            { hex: '#95E1D3', note: 'G', hue: 120 },     // Bright turquoise
            { hex: '#A8E6CF', note: 'A', hue: 210 },     // Bright mint
            { hex: '#C7CEEA', note: 'B', hue: 270 }      // Bright lavender
        ]
    },
    dorian: {
        name: 'Dorian',
        notes: ['C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'],
        mood: 'neutral', // Neutral, balanced colors
        colors: [
            { hex: '#B8860B', note: 'C', hue: 0 },       // Dark goldenrod
            { hex: '#CD853F', note: 'D', hue: 30 },      // Peru
            { hex: '#D2B48C', note: 'Eb', hue: 45 },     // Tan
            { hex: '#9ACD32', note: 'F', hue: 90 },       // Yellow-green
            { hex: '#20B2AA', note: 'G', hue: 120 },     // Light sea green
            { hex: '#4682B4', note: 'A', hue: 210 },     // Steel blue
            { hex: '#9370DB', note: 'Bb', hue: 240 }     // Medium purple
        ]
    },
    aeolian: {
        name: 'Aeolian (Natural Minor)',
        notes: ['C', 'D', 'Eb', 'F', 'G', 'Ab', 'Bb'],
        mood: 'cool', // Cool, melancholic colors
        colors: [
            { hex: '#8B0000', note: 'C', hue: 0 },        // Dark red
            { hex: '#556B2F', note: 'D', hue: 30 },      // Dark olive green
            { hex: '#4B0082', note: 'Eb', hue: 45 },      // Indigo
            { hex: '#2F4F4F', note: 'F', hue: 90 },       // Dark slate gray
            { hex: '#008B8B', note: 'G', hue: 120 },      // Dark cyan
            { hex: '#191970', note: 'Ab', hue: 200 },     // Midnight blue
            { hex: '#483D8B', note: 'Bb', hue: 240 }      // Dark slate blue
        ]
    },
    phrygian: {
        name: 'Phrygian',
        notes: ['C', 'Db', 'Eb', 'F', 'G', 'Ab', 'Bb'],
        mood: 'dark', // Dark, mysterious colors
        colors: [
            { hex: '#4B0000', note: 'C', hue: 0 },        // Very dark red
            { hex: '#2F1B14', note: 'Db', hue: 20 },      // Dark brown
            { hex: '#1C1C1C', note: 'Eb', hue: 45 },      // Almost black
            { hex: '#2F4F2F', note: 'F', hue: 90 },       // Dark green
            { hex: '#003333', note: 'G', hue: 120 },      // Very dark cyan
            { hex: '#0D1B2A', note: 'Ab', hue: 200 },     // Very dark blue
            { hex: '#1A1A2E', note: 'Bb', hue: 240 }      // Very dark navy
        ]
    }
};

// Emotion Presets
const EMOTION_PRESETS = {
    anger: {
        name: 'Anger',
        description: 'Intense, passionate emotions',
        mode: 'ionian',
        colors: [
            { hex: '#DC143C', note: 'C' },  // Crimson
            { hex: '#FF4500', note: 'D' },  // Orange red
            { hex: '#8B0000', note: 'E' }   // Dark red
        ],
        ballCount: 3
    },
    happy: {
        name: 'Happy',
        description: 'Joyful, uplifting feelings',
        mode: 'ionian',
        colors: [
            { hex: '#FFD700', note: 'C' },  // Gold
            { hex: '#FFA500', note: 'D' },  // Orange
            { hex: '#FF69B4', note: 'E' },  // Hot pink
            { hex: '#32CD32', note: 'G' }   // Lime green
        ],
        ballCount: 4
    },
    sad: {
        name: 'Sad',
        description: 'Melancholic, introspective mood',
        mode: 'aeolian',
        colors: [
            { hex: '#4682B4', note: 'C' },  // Steel blue
            { hex: '#708090', note: 'D' },  // Slate gray
            { hex: '#483D8B', note: 'Eb' }   // Dark slate blue
        ],
        ballCount: 3
    },
    calm: {
        name: 'Calm',
        description: 'Peaceful, serene atmosphere',
        mode: 'dorian',
        colors: [
            { hex: '#87CEEB', note: 'C' },  // Sky blue
            { hex: '#98FB98', note: 'D' },  // Pale green
            { hex: '#DDA0DD', note: 'F' }   // Plum
        ],
        ballCount: 3
    },
    mysterious: {
        name: 'Mysterious',
        description: 'Dark, enigmatic feelings',
        mode: 'phrygian',
        colors: [
            { hex: '#4B0082', note: 'C' },  // Indigo
            { hex: '#8B008B', note: 'Db' }, // Dark magenta
            { hex: '#191970', note: 'Eb' }  // Midnight blue
        ],
        ballCount: 3
    },
    energetic: {
        name: 'Energetic',
        description: 'Vibrant, dynamic energy',
        mode: 'lydian',
        colors: [
            { hex: '#FF1493', note: 'C' },  // Deep pink
            { hex: '#00CED1', note: 'D' },   // Dark turquoise
            { hex: '#FFD700', note: 'E' },  // Gold
            { hex: '#FF4500', note: 'G' }   // Orange red
        ],
        ballCount: 4
    }
};

const MUSICAL_STYLES = {
    ambient: { name: 'Ambient', description: 'Ethereal, atmospheric soundscapes...', bgColor: 'rgba(100, 150, 200, 0.1)' },
    classical: { name: 'Classical', description: 'Traditional orchestral arrangements...', bgColor: 'rgba(200, 180, 150, 0.1)' },
    electronic: { name: 'Electronic', description: 'Modern synthesized sounds...', bgColor: 'rgba(150, 100, 200, 0.1)' },
    jazz: { name: 'Jazz', description: 'Sophisticated harmonies...', bgColor: 'rgba(200, 150, 100, 0.1)' },
    cinematic: { name: 'Cinematic', description: 'Epic, dramatic compositions...', bgColor: 'rgba(150, 150, 200, 0.1)' },
    minimal: { name: 'Minimal', description: 'Sparse, repetitive patterns...', bgColor: 'rgba(200, 200, 200, 0.1)' }
};

// Global State
let currentMode = 'ionian';
let currentStyle = null;
let currentInstrument = 'piano';
let balls = [];
let connections = []; // Array of {from: ballId, to: ballId}
let draggedColor = null;
let draggedBall = null;
let isDraggingBall = false;
let dragOffset = { x: 0, y: 0 };
let connectMode = false;
let connectingFrom = null;
let animationId = null;
let rhythmSpeed = 0.5;
let hoveredBall = null;

// Canvas Setup
const particleCanvas = document.getElementById('particleCanvas');
const particleCtx = particleCanvas.getContext('2d');
const mainCanvas = document.getElementById('mainCanvas');
const mainCtx = mainCanvas.getContext('2d');

function resizeCanvases() {
    particleCanvas.width = window.innerWidth;
    particleCanvas.height = window.innerHeight;
    mainCanvas.width = window.innerWidth;
    mainCanvas.height = window.innerHeight;
}

resizeCanvases();
window.addEventListener('resize', resizeCanvases);

// Particle Background
const particles = [];
for (let i = 0; i < 100; i++) {
    particles.push({
        x: Math.random() * particleCanvas.width,
        y: Math.random() * particleCanvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        opacity: Math.random() * 0.5 + 0.2
    });
}

function animateParticles() {
    particleCtx.clearRect(0, 0, particleCanvas.width, particleCanvas.height);
    particles.forEach(particle => {
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        if (particle.x < 0 || particle.x > particleCanvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > particleCanvas.height) particle.speedY *= -1;
        particleCtx.beginPath();
        particleCtx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        particleCtx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
        particleCtx.fill();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// Panel Management
document.querySelectorAll('.panel-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        const panelId = toggle.dataset.panel;
        const content = document.getElementById(panelId.replace('Panel', 'Content'));
        const isCollapsed = content.classList.contains('collapsed');
        
        if (isCollapsed) {
            content.classList.remove('collapsed');
            toggle.textContent = '▼';
            toggle.classList.remove('collapsed');
        } else {
            content.classList.add('collapsed');
            toggle.textContent = '▶';
            toggle.classList.add('collapsed');
        }
    });
});

// Make panels draggable
document.querySelectorAll('.floating-panel').forEach(panel => {
    let isDragging = false;
    let currentX, currentY, initialX, initialY;
    
    panel.querySelector('.panel-header').addEventListener('mousedown', (e) => {
        if (e.target.classList.contains('panel-toggle')) return;
        isDragging = true;
        initialX = e.clientX - panel.offsetLeft;
        initialY = e.clientY - panel.offsetTop;
    });
    
    document.addEventListener('mousemove', (e) => {
        if (isDragging) {
            currentX = e.clientX - initialX;
            currentY = e.clientY - initialY;
            panel.style.left = currentX + 'px';
            panel.style.top = currentY + 'px';
            panel.style.right = 'auto';
            panel.style.bottom = 'auto';
        }
    });
    
    document.addEventListener('mouseup', () => {
        isDragging = false;
    });
});

// Color Palette
function updateColorPalette() {
    const palette = document.getElementById('colorPalette');
    palette.innerHTML = '';
    const mode = MUSICAL_MODES[currentMode];
    
    mode.colors.forEach(colorData => {
        const colorItem = document.createElement('div');
        colorItem.className = 'color-item';
        colorItem.style.backgroundColor = colorData.hex;
        colorItem.style.color = getContrastColor(colorData.hex);
        colorItem.textContent = colorData.note;
        colorItem.draggable = true;
        colorItem.dataset.note = colorData.note;
        colorItem.dataset.hex = colorData.hex;
        
        colorItem.addEventListener('dragstart', (e) => {
            draggedColor = { note: colorData.note, hex: colorData.hex };
            colorItem.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'copy';
        });
        
        colorItem.addEventListener('dragend', () => {
            colorItem.classList.remove('dragging');
            draggedColor = null;
        });
        
        palette.appendChild(colorItem);
    });
}

function getContrastColor(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? '#000000' : '#ffffff';
}

// Mode Selector
document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentMode = btn.dataset.mode;
        updateColorPalette();
    });
});

// Emotion Preset Handler
document.querySelectorAll('.emotion-preset').forEach(preset => {
    preset.addEventListener('click', () => {
        const emotion = preset.dataset.emotion;
        const presetData = EMOTION_PRESETS[emotion];
        
        if (!presetData) return;
        
        // Clear existing balls
        balls = [];
        connections = [];
        
        // Set mode
        currentMode = presetData.mode;
        document.querySelectorAll('.mode-btn').forEach(b => {
            b.classList.toggle('active', b.dataset.mode === currentMode);
        });
        updateColorPalette();
        
        // Generate balls with preset colors
        const centerX = mainCanvas.width / 2;
        const centerY = mainCanvas.height / 2;
        const spacing = 80;
        const angleStep = (Math.PI * 2) / presetData.ballCount;
        
        presetData.colors.forEach((colorData, index) => {
            const angle = angleStep * index;
            const x = centerX + Math.cos(angle) * spacing;
            const y = centerY + Math.sin(angle) * spacing;

            const ball = new Ball(x, y);
            ball.addColor(colorData.hex, colorData.note);
            balls.push(ball);
        });

        saveState(); // Save state after applying emotion preset
        updateOutputPreview();
    });
});

// Ball Class
class Ball {
    constructor(x, y, radius = null) {
        this.x = x;
        this.y = y;
        // Random size between 20 and 40 pixels
        this.radius = radius || (20 + Math.random() * 20);
        // Double the movement speed
        this.vx = (Math.random() - 0.5) * 0.6;
        this.vy = (Math.random() - 0.5) * 0.6;
        this.colors = [];
        this.notes = [];
        // Jellyfish-like movement: multiple sine waves with different phases
        this.vibrationPhaseX = Math.random() * Math.PI * 2;
        this.vibrationPhaseY = Math.random() * Math.PI * 2;
        this.vibrationPhaseZ = Math.random() * Math.PI * 2;
        this.vibrationSpeedX = 0.003 + Math.random() * 0.002;
        this.vibrationSpeedY = 0.003 + Math.random() * 0.002;
        this.vibrationSpeedZ = 0.003 + Math.random() * 0.002;
        this.vibrationAmplitudeX = 3 + Math.random() * 2;
        this.vibrationAmplitudeY = 3 + Math.random() * 2;
        this.vibrationAmplitudeZ = 2 + Math.random() * 1;
        this.vibrationX = 0;
        this.vibrationY = 0;
        this.vibrationZ = 0; // For depth effect
        this.id = Date.now() + Math.random();
        this.isDragged = false;
        this.mixedColor = null; // Cached mixed color
    }
    
    addColor(color, note) {
        if (!this.colors.includes(color)) {
            this.colors.push(color);
            this.notes.push(note);
            this.mixedColor = null; // Reset mixed color cache
        }
    }
    
    // Mix all colors by averaging RGB values
    getMixedColor() {
        if (this.mixedColor) return this.mixedColor;
        
        if (this.colors.length === 0) {
            this.mixedColor = 'rgba(255, 255, 255, 0.8)';
            return this.mixedColor;
        }
        
        // Parse all colors and calculate average RGB
        let totalR = 0, totalG = 0, totalB = 0;
        
        this.colors.forEach(hex => {
            const r = parseInt(hex.slice(1, 3), 16);
            const g = parseInt(hex.slice(3, 5), 16);
            const b = parseInt(hex.slice(5, 7), 16);
            totalR += r;
            totalG += g;
            totalB += b;
        });
        
        const avgR = Math.round(totalR / this.colors.length);
        const avgG = Math.round(totalG / this.colors.length);
        const avgB = Math.round(totalB / this.colors.length);
        
        // Convert to hex with transparency
        const hexR = avgR.toString(16).padStart(2, '0');
        const hexG = avgG.toString(16).padStart(2, '0');
        const hexB = avgB.toString(16).padStart(2, '0');
        
        // Use high transparency (around 40% opacity = 66 in hex)
        this.mixedColor = `#${hexR}${hexG}${hexB}66`;
        return this.mixedColor;
    }
    
    getChord() {
        if (this.notes.length === 0) return null;
        if (this.notes.length === 1) return this.notes[0];
        
        const uniqueNotes = [...new Set(this.notes)];
        if (uniqueNotes.length === 1) return uniqueNotes[0];
        
        const noteToSemitone = {
            'C': 0, 'C#': 1, 'Db': 1, 'D': 2, 'D#': 3, 'Eb': 3,
            'E': 4, 'F': 5, 'F#': 6, 'Gb': 6, 'G': 7, 'G#': 8,
            'Ab': 8, 'A': 9, 'A#': 10, 'Bb': 10, 'B': 11
        };
        
        // Convert notes to semitones and sort
        const noteSemitones = uniqueNotes.map(note => ({
            note: note,
            semitone: noteToSemitone[note] || 0
        })).sort((a, b) => a.semitone - b.semitone);
        
        // Normalize semitones to 0-11 range
        const baseSemitone = noteSemitones[0].semitone;
        const normalizedSemitones = noteSemitones.map(ns => ({
            note: ns.note,
            semitone: (ns.semitone - baseSemitone + 12) % 12
        }));
        
        const semitones = normalizedSemitones.map(ns => ns.semitone);
        const root = noteSemitones[0].note;
        
        // Calculate intervals
        const intervals = [];
        for (let i = 1; i < semitones.length; i++) {
            intervals.push(semitones[i] - semitones[i-1]);
        }
        
        // Two-note chords
        if (semitones.length === 2) {
            const interval = semitones[1];
            if (interval === 3) return `${root}m`; // Minor third
            if (interval === 4) return `${root}`; // Major third
            if (interval === 7) return `${root}5`; // Perfect fifth (power chord)
            return `${root}(${uniqueNotes[1]})`;
        }
        
        // Three or more notes - detect chord quality
        if (semitones.length >= 3) {
            // Major triad: 0, 4, 7
            if (semitones.includes(0) && semitones.includes(4) && semitones.includes(7)) {
                return `${root}`;
            }
            // Minor triad: 0, 3, 7
            if (semitones.includes(0) && semitones.includes(3) && semitones.includes(7)) {
                return `${root}m`;
            }
            // Diminished: 0, 3, 6
            if (semitones.includes(0) && semitones.includes(3) && semitones.includes(6)) {
                return `${root}°`;
            }
            // Augmented: 0, 4, 8
            if (semitones.includes(0) && semitones.includes(4) && semitones.includes(8)) {
                return `${root}+`;
            }
            // Dominant 7th: 0, 4, 7, 10
            if (semitones.includes(0) && semitones.includes(4) && semitones.includes(7) && semitones.includes(10)) {
                return `${root}7`;
            }
            // Major 7th: 0, 4, 7, 11
            if (semitones.includes(0) && semitones.includes(4) && semitones.includes(7) && semitones.includes(11)) {
                return `${root}maj7`;
            }
            // Minor 7th: 0, 3, 7, 10
            if (semitones.includes(0) && semitones.includes(3) && semitones.includes(7) && semitones.includes(10)) {
                return `${root}m7`;
            }
            
            // Try to identify by intervals
            if (intervals.length >= 2) {
                if (intervals[0] === 4 && intervals[1] === 3) return `${root}`;
                if (intervals[0] === 3 && intervals[1] === 4) return `${root}m`;
                if (intervals[0] === 3 && intervals[1] === 3) return `${root}°`;
            }
            
            // Default: show root with added notes
            return `${root}(${uniqueNotes.slice(1).join('')})`;
        }
        
        return uniqueNotes.join('');
    }
    
    draw(ctx) {
        const x = this.isDragged ? this.x : this.x + this.vibrationX;
        const y = this.isDragged ? this.y : this.y + this.vibrationY;
        const scale = this.isDragged ? 1.0 : 1.0 + this.vibrationZ * 0.05; // Subtle depth effect
        const radius = this.radius * scale;
        
        // Shadow with depth
        ctx.beginPath();
        ctx.ellipse(x, y + 3 + this.vibrationZ, radius, radius * 0.7, 0, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
        ctx.fill();
        
        // Ball with mixed color
        const mixedColor = this.getMixedColor();
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = mixedColor;
        ctx.fill();
        
        // Add subtle gradient for depth
        if (this.colors.length > 0) {
            const gradient = ctx.createRadialGradient(
                x - radius * 0.3, y - radius * 0.3, 0,
                x, y, radius
            );
            gradient.addColorStop(0, mixedColor.replace('66', '99')); // Brighter center
            gradient.addColorStop(1, mixedColor);
            ctx.fillStyle = gradient;
            ctx.fill();
        }
        
        // Border
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = this.isDragged ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = this.isDragged ? 3 : 2;
        ctx.stroke();
    }
    
    update() {
        if (!this.isDragged) {
            // Gentle floating movement - doubled speed
            this.x += this.vx * rhythmSpeed;
            this.y += this.vy * rhythmSpeed;
            
            // Soft boundary bounce
            if (this.x - this.radius < 0 || this.x + this.radius > mainCanvas.width) {
                this.vx *= -0.8; // Damping
                this.x = Math.max(this.radius, Math.min(mainCanvas.width - this.radius, this.x));
            }
            if (this.y - this.radius < 0 || this.y + this.radius > mainCanvas.height) {
                this.vy *= -0.8; // Damping
                this.y = Math.max(this.radius, Math.min(mainCanvas.height - this.radius, this.y));
            }
            
            // Jellyfish-like gentle undulation using multiple sine waves
            const time = Date.now() * 0.001; // Convert to seconds
            const speedFactor = 0.3 + rhythmSpeed * 0.7; // Gentle speed scaling
            
            // Multiple sine waves with different phases for organic movement
            this.vibrationX = Math.sin(time * this.vibrationSpeedX + this.vibrationPhaseX) * this.vibrationAmplitudeX * speedFactor +
                             Math.sin(time * this.vibrationSpeedX * 0.7 + this.vibrationPhaseX * 1.3) * this.vibrationAmplitudeX * 0.5 * speedFactor;
            
            this.vibrationY = Math.cos(time * this.vibrationSpeedY + this.vibrationPhaseY) * this.vibrationAmplitudeY * speedFactor +
                             Math.cos(time * this.vibrationSpeedY * 0.8 + this.vibrationPhaseY * 1.5) * this.vibrationAmplitudeY * 0.5 * speedFactor;
            
            // Subtle depth pulsing
            this.vibrationZ = Math.sin(time * this.vibrationSpeedZ + this.vibrationPhaseZ) * this.vibrationAmplitudeZ * speedFactor * 0.3;
        }
    }
    
    contains(x, y) {
        const dx = x - this.x;
        const dy = y - this.y;
        return dx * dx + dy * dy <= this.radius * this.radius;
    }
}

// Draw Connections
function drawConnections(ctx) {
    connections.forEach(conn => {
        const fromBall = balls.find(b => b.id === conn.from);
        const toBall = balls.find(b => b.id === conn.to);
        if (!fromBall || !toBall) return;
        
        const fromX = fromBall.x + (fromBall.isDragged ? 0 : fromBall.vibrationX);
        const fromY = fromBall.y + (fromBall.isDragged ? 0 : fromBall.vibrationY);
        const toX = toBall.x + (toBall.isDragged ? 0 : toBall.vibrationX);
        const toY = toBall.y + (toBall.isDragged ? 0 : toBall.vibrationY);
        
        // Calculate arrow position
        const angle = Math.atan2(toY - fromY, toX - fromX);
        const startX = fromX + Math.cos(angle) * fromBall.radius;
        const startY = fromY + Math.sin(angle) * fromBall.radius;
        const endX = toX - Math.cos(angle) * toBall.radius;
        const endY = toY - Math.sin(angle) * toBall.radius;
        
        // Draw line
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 2;
        ctx.stroke();
        
        // Draw arrow
        const arrowLength = 10;
        const arrowAngle = Math.PI / 6;
        ctx.beginPath();
        ctx.moveTo(endX, endY);
        ctx.lineTo(
            endX - arrowLength * Math.cos(angle - arrowAngle),
            endY - arrowLength * Math.sin(angle - arrowAngle)
        );
        ctx.moveTo(endX, endY);
        ctx.lineTo(
            endX - arrowLength * Math.cos(angle + arrowAngle),
            endY - arrowLength * Math.sin(angle + arrowAngle)
        );
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// Canvas Interactions
let mouseDown = false;
let mouseDownOnBall = false;

mainCanvas.addEventListener('mousedown', (e) => {
    const rect = mainCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const clickedBall = balls.find(ball => ball.contains(x, y));
    
    if (connectMode && clickedBall) {
        if (connectingFrom === null) {
            connectingFrom = clickedBall.id;
            clickedBall.isDragged = true;
        } else if (connectingFrom !== clickedBall.id) {
            // Create connection
            connections.push({ from: connectingFrom, to: clickedBall.id });
            balls.find(b => b.id === connectingFrom).isDragged = false;
            connectingFrom = null;
        }
        return;
    }
    
    if (clickedBall) {
        // Start dragging ball
        isDraggingBall = true;
        draggedBall = clickedBall;
        dragOffset.x = x - clickedBall.x;
        dragOffset.y = y - clickedBall.y;
        clickedBall.isDragged = true;
        mouseDownOnBall = true;
    } else {
        // Create new ball
        saveState(); // Save state before creating new ball
        const ball = new Ball(x, y);
        balls.push(ball);
        mouseDown = true;
    }
});

mainCanvas.addEventListener('mousemove', (e) => {
    const rect = mainCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (isDraggingBall && draggedBall) {
        draggedBall.x = x - dragOffset.x;
        draggedBall.y = y - dragOffset.y;
    }
    
    const ball = balls.find(b => b.contains(x, y));
    const tooltip = document.getElementById('ballTooltip');
    
    if (ball) {
        hoveredBall = ball;
        const chord = ball.getChord();
        const notes = ball.notes.join(', ');
        tooltip.style.display = 'block';
        tooltip.style.left = e.clientX + 10 + 'px';
        tooltip.style.top = e.clientY + 10 + 'px';
        tooltip.innerHTML = `<div><strong>Notes:</strong> ${notes || 'None'}</div><div><strong>Chord:</strong> ${chord || 'Single note'}</div>`;
    } else {
        hoveredBall = null;
        tooltip.style.display = 'none';
    }
});

mainCanvas.addEventListener('mouseup', () => {
    if (draggedBall) {
        draggedBall.isDragged = false;
    }
    isDraggingBall = false;
    draggedBall = null;
    mouseDown = false;
    mouseDownOnBall = false;
});

// Drag and drop colors
mainCanvas.addEventListener('dragover', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
});

mainCanvas.addEventListener('drop', (e) => {
    e.preventDefault();
    if (!draggedColor) return;
    
    const rect = mainCanvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ball = balls.find(b => b.contains(x, y));
    if (ball) {
        ball.addColor(draggedColor.hex, draggedColor.note);
        updateOutputPreview();
    }
});

// Animation Loop
function animate() {
    mainCtx.clearRect(0, 0, mainCanvas.width, mainCanvas.height);
    
    if (currentStyle && MUSICAL_STYLES[currentStyle]) {
        mainCtx.fillStyle = MUSICAL_STYLES[currentStyle].bgColor;
        mainCtx.fillRect(0, 0, mainCanvas.width, mainCanvas.height);
    }
    
    drawConnections(mainCtx);
    
    balls.forEach(ball => {
        ball.update();
        ball.draw(mainCtx);
    });
    
    animationId = requestAnimationFrame(animate);
}
animate();

// Controls
document.getElementById('rhythmSlider').addEventListener('input', (e) => {
    rhythmSpeed = e.target.value / 100;
    document.getElementById('rhythmValue').textContent = Math.round(rhythmSpeed * 100) + '%';
});

document.querySelectorAll('.style-option').forEach(option => {
    option.addEventListener('click', () => {
        document.querySelectorAll('.style-option').forEach(o => o.classList.remove('active'));
        option.classList.add('active');
        currentStyle = option.dataset.style;
    });
});

document.getElementById('instrumentSelect').addEventListener('change', (e) => {
    currentInstrument = e.target.value;
});

document.getElementById('connectModeBtn').addEventListener('click', () => {
    connectMode = !connectMode;
    document.getElementById('connectModeBtn').textContent = `Connect Mode: ${connectMode ? 'On' : 'Off'}`;
    connectingFrom = null;
    balls.forEach(b => b.isDragged = false);
});

document.getElementById('clearBtn').addEventListener('click', () => {
    saveState(); // Save state before clearing
    balls = [];
    connections = [];
    connectingFrom = null;
    updateOutputPreview();
});

// Update Output Preview
function updateOutputPreview() {
    const outputContent = document.getElementById('outputContent');
    if (balls.length === 0) {
        outputContent.innerHTML = '<div class="output-section"><div class="output-label">Status</div><div class="output-value">Ready to generate</div></div>';
        return;
    }
    
    const allColors = [];
    const allNotes = [];
    const chords = [];
    
    balls.forEach(ball => {
        ball.colors.forEach(color => {
            if (!allColors.includes(color)) allColors.push(color);
        });
        ball.notes.forEach(note => {
            if (!allNotes.includes(note)) allNotes.push(note);
        });
        const chord = ball.getChord();
        if (chord) chords.push(chord);
    });
    
    const tempo = Math.round(60 + (rhythmSpeed * 140));
    
    outputContent.innerHTML = `
        <div class="output-section">
            <div class="output-label">Balls</div>
            <div class="output-value">${balls.length}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Connections</div>
            <div class="output-value">${connections.length}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Mode</div>
            <div class="output-value">${MUSICAL_MODES[currentMode].name}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Notes</div>
            <div class="output-value">${allNotes.join(', ') || 'None'}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Chords</div>
            <div class="output-value">${chords.join(' - ') || 'None'}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Tempo</div>
            <div class="output-value">${tempo} BPM</div>
        </div>
    `;
}

// Step Progress Management
const generationSteps = [
    {
        id: 'analyze',
        title: 'Analyzing Colors',
        description: 'Analyzing selected colors...',
        estimatedTime: 1
    },
    {
        id: 'map',
        title: 'Mapping Music Parameters',
        description: 'Converting colors to music parameters (key, tempo, chords)...',
        estimatedTime: 1
    },
    {
        id: 'enhance',
        title: 'AI Enhancement',
        description: 'Generating detailed music description with GPT-4o...',
        estimatedTime: 3
    },
    {
        id: 'generate',
        title: 'Generating Music',
        description: 'Generating audio with Replicate MusicGen...',
        estimatedTime: 60
    },
    {
        id: 'complete',
        title: 'Complete',
        description: 'Music generation completed!',
        estimatedTime: 1
    }
];

let currentStepIndex = 0;
let stepStartTime = null;
let progressInterval = null;

function showStepProgress() {
    const stepProgress = document.getElementById('stepProgress');
    stepProgress.style.display = 'block';
    stepProgress.innerHTML = '<div class="progress-bar"><div class="progress-fill" id="overallProgress" style="width: 0%;"></div></div>';
    
    generationSteps.forEach((step, index) => {
        const stepElement = createStepElement(step, index === 0);
        stepProgress.appendChild(stepElement);
    });
    
    currentStepIndex = 0;
    updateStep(0, 'active');
}

function createStepElement(step, isActive = false) {
    const stepDiv = document.createElement('div');
    stepDiv.className = `step-item ${isActive ? 'active' : ''}`;
    stepDiv.id = `step-${step.id}`;
    stepDiv.innerHTML = `
        <div class="step-content">
            <div class="step-title">${step.title}</div>
            <div class="step-description">${step.description}</div>
            <div class="step-time" id="step-time-${step.id}"></div>
        </div>
    `;
    return stepDiv;
}

function updateStep(stepIndex, status, description = null) {
    if (stepIndex < 0 || stepIndex >= generationSteps.length) return;
    
    const step = generationSteps[stepIndex];
    const stepElement = document.getElementById(`step-${step.id}`);
    const stepTimeElement = document.getElementById(`step-time-${step.id}`);
    
    if (!stepElement) return;
    
    // Remove all status classes
    stepElement.classList.remove('active', 'completed', 'error');
    stepElement.classList.add(status);
    
    // Update description if provided
    if (description) {
        const descElement = stepElement.querySelector('.step-description');
        if (descElement) {
            descElement.textContent = description;
        }
    }
    
    // Update time
    if (stepStartTime && status === 'active') {
        const elapsed = Math.floor((Date.now() - stepStartTime) / 1000);
        stepTimeElement.textContent = `Elapsed: ${elapsed}s`;
    } else if (status === 'completed' && stepStartTime) {
        const elapsed = Math.floor((Date.now() - stepStartTime) / 1000);
        stepTimeElement.textContent = `Completed (${elapsed}s)`;
    }
    
    // Update overall progress
    updateOverallProgress();
}

function updateOverallProgress() {
    const totalSteps = generationSteps.length;
    const completedSteps = document.querySelectorAll('.step-item.completed').length;
    const activeStep = document.querySelectorAll('.step-item.active').length;
    
    // Calculate progress: completed steps + partial progress of active step
    let progress = (completedSteps / totalSteps) * 100;
    if (activeStep > 0 && currentStepIndex < generationSteps.length) {
        // Add partial progress for active step (estimate based on time)
        const step = generationSteps[currentStepIndex];
        if (stepStartTime) {
            const elapsed = (Date.now() - stepStartTime) / 1000;
            const estimatedTotal = step.estimatedTime;
            const stepProgress = Math.min((elapsed / estimatedTotal) * 100, 90); // Cap at 90% until completed
            progress += (stepProgress / totalSteps);
        }
    }
    
    const progressBar = document.getElementById('overallProgress');
    if (progressBar) {
        progressBar.style.width = `${Math.min(progress, 100)}%`;
    }
}

function startStep(stepIndex, description = null) {
    if (stepIndex < 0 || stepIndex >= generationSteps.length) return;
    
    // Complete previous step
    if (currentStepIndex < stepIndex) {
        updateStep(currentStepIndex, 'completed');
    }
    
    currentStepIndex = stepIndex;
    stepStartTime = Date.now();
    updateStep(stepIndex, 'active', description);
    
    // Start progress update interval
    if (progressInterval) {
        clearInterval(progressInterval);
    }
    progressInterval = setInterval(() => {
        updateStep(currentStepIndex, 'active');
        updateOverallProgress();
    }, 500);
}

function completeStep(stepIndex, description = null) {
    if (stepIndex < 0 || stepIndex >= generationSteps.length) return;
    updateStep(stepIndex, 'completed', description);
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
}

function errorStep(stepIndex, errorMessage) {
    if (stepIndex < 0 || stepIndex >= generationSteps.length) return;
    updateStep(stepIndex, 'error');
    const stepElement = document.getElementById(`step-${generationSteps[stepIndex].id}`);
    if (stepElement) {
        const descElement = stepElement.querySelector('.step-description');
        if (descElement) {
            descElement.textContent = `Error: ${errorMessage}`;
        }
    }
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
    }
}

// Generate Music
document.getElementById('generateBtn').addEventListener('click', async () => {
    if (balls.length === 0) {
        alert('Please create at least one ball');
        return;
    }
    
    const loadingIndicator = document.getElementById('loadingIndicator');
    const outputContent = document.getElementById('outputContent');
    const stepProgress = document.getElementById('stepProgress');
    
    loadingIndicator.classList.add('active');
    outputContent.innerHTML = '';
    showStepProgress();
    
    const allColors = [];
    const allNotes = [];
    const chords = [];
    
    // Step 1: Analyze colors
    startStep(0, 'Analyzing selected colors...');
    await new Promise(resolve => setTimeout(resolve, 800));
    
    balls.forEach(ball => {
        ball.colors.forEach(color => {
            if (!allColors.includes(color)) allColors.push(color);
        });
        ball.notes.forEach(note => {
            if (!allNotes.includes(note)) allNotes.push(note);
        });
        const chord = ball.getChord();
        if (chord) chords.push(chord);
    });
    
    completeStep(0, `Analysis complete: Found ${allColors.length} color(s)`);
    
    // Step 2: Map to music parameters
    startStep(1, 'Converting colors to music parameters...');
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const tempo = Math.round(60 + (rhythmSpeed * 140));
    const musicDescription = {
        mode: MUSICAL_MODES[currentMode].name,
        key: allNotes[0] || 'C',
        notes: allNotes,
        chords: chords.length > 0 ? chords : [allNotes[0] || 'C'],
        tempo: tempo,
        style: currentStyle ? MUSICAL_STYLES[currentStyle].name : 'Ambient',
        styleDescription: currentStyle ? MUSICAL_STYLES[currentStyle].description : '',
        instrumentation: currentInstrument,
        colors: allColors,
        connections: connections.length
    };
    
    completeStep(1, `Mapping complete: ${musicDescription.key} ${musicDescription.mode}, ${tempo} BPM`);
    
    // Step 3: AI Enhancement (happens on backend)
    startStep(2, 'Generating detailed music description with GPT-4o...');
    
    try {
        // Use Agentuity Cloud API (for development and production)
        // If you need to use local dev server, change this to: 'http://localhost:3500/agent/my_agent'
        const apiUrl = 'https://ep_x3et798mf.agentuity.run/api/a4bd9644be7e4f5687957a61cf724c17';

        document.getElementById('loadingText').textContent = 'Generating... This may take 60-90 seconds';

        // Simulate step 3 progress (AI enhancement takes ~2-5 seconds)
        const aiEnhancementStart = Date.now();
        const simulateAIProgress = setInterval(() => {
            const elapsed = (Date.now() - aiEnhancementStart) / 1000;
            if (elapsed > 3) {
                updateStep(2, 'active', 'GPT-4o is analyzing colors and emotions, generating music description...');
            }
            if (elapsed > 5) {
                clearInterval(simulateAIProgress);
            }
        }, 1000);

        // Start step 4 (music generation) - this will take the longest
        setTimeout(() => {
            startStep(3, 'Generating audio with Replicate MusicGen...');
        }, 5000);

        const apiCallStart = Date.now();
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                colors: allColors,
                action: 'generate',
                duration: 20,
                provider: 'replicate',
                musicDescription: {
                    style: currentStyle || 'ambient',
                    instrumentation: currentInstrument || 'piano',
                    mode: MUSICAL_MODES[currentMode].name
                }
            })
        });

        clearInterval(simulateAIProgress);
        const apiCallDuration = (Date.now() - apiCallStart) / 1000;

        if (response.ok) {
            const data = await response.json();
            console.log('Response received:', data);
            
            // Step 3 completed: AI enhancement done (backend completed this)
            completeStep(2, `AI description generated (${Math.round(apiCallDuration)}s)`);
            
            // Step 4: Music generation was done on backend
            // Check if generation was successful
            if (data.generation && data.generation.status === 'success') {
                completeStep(3, `Music generation complete! (${Math.round(apiCallDuration)}s)`);
            } else if (data.generation && data.generation.status === 'processing') {
                updateStep(3, 'active', 'Music generation in progress, please wait...');
                // Note: Backend should have completed generation, but status might be delayed
                setTimeout(() => {
                    if (data.generation) {
                        completeStep(3, 'Music generation complete!');
                    }
                }, 1000);
            } else {
                errorStep(3, data.generation?.error || 'Music generation failed');
            }
            
            // Step 5: Complete
            startStep(4, 'Processing audio file...');
            await new Promise(resolve => setTimeout(resolve, 300));
            completeStep(4, 'All complete!');
            
            loadingIndicator.classList.remove('active');
            displayOutput(data, musicDescription);

            // Handle audio playback
            console.log('Checking for audio data...');
            if (data.generation && data.generation.status === 'success') {
                console.log('Audio data found in generation object');
                const audioElement = document.getElementById('musicAudio');
                const audioSource = document.getElementById('audioSource');
                const downloadLink = document.getElementById('downloadLink');
                const audioPlayerPanel = document.getElementById('audioPlayerPanel');

                let audioUrl;

                // Handle different response formats
                if (data.generation.audio_url) {
                    audioUrl = data.generation.audio_url;
                } else if (data.generation.audio_base64) {
                    const audioBlob = base64ToBlob(data.generation.audio_base64, 'audio/wav');
                    audioUrl = URL.createObjectURL(audioBlob);
                } else {
                    throw new Error('No audio data in response');
                }

                audioSource.src = audioUrl;
                downloadLink.href = audioUrl;
                audioElement.load();

                audioPlayerPanel.style.display = 'block';

                // Save to history
                saveToHistory({
                    colors: allColors,
                    mode: currentMode,
                    style: currentStyle,
                    instrumentation: currentInstrument,
                    tempo: musicDescription.tempo,
                    audioUrl: audioUrl,
                    musicParams: data
                });

                // Auto play
                setTimeout(() => {
                    audioElement.play().catch(e => console.log('Autoplay prevented:', e));
                }, 500);
            } else {
                console.log('No audio data found. Response structure:', JSON.stringify(data, null, 2));
                console.log('Checking if data.generation exists:', !!data.generation);
                if (data.generation) {
                    console.log('data.generation.status:', data.generation.status);
                    console.log('data.generation.audio_url:', data.generation.audio_url);
                    console.log('data.generation.audio_base64:', data.generation.audio_base64 ? 'exists' : 'missing');
                }
            }
        } else {
            throw new Error(`API Error: ${response.status}`);
        }
    } catch (error) {
        loadingIndicator.classList.remove('active');

        // Mark current step as error
        if (currentStepIndex < generationSteps.length) {
            errorStep(currentStepIndex, error.message);
        }
        
        // Show error
        const errorDisplay = document.getElementById('errorDisplay');
        errorDisplay.textContent = `Error: ${error.message}`;
        errorDisplay.style.display = 'block';
        setTimeout(() => {
            errorDisplay.style.display = 'none';
        }, 5000);

        displayOutput(null, musicDescription);
    }
});

// Helper function to convert base64 to Blob
function base64ToBlob(base64, mimeType) {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
}

function displayOutput(data, musicDescription) {
    const outputContent = document.getElementById('outputContent');
    const mockParams = {
        key: musicDescription.key,
        mode: musicDescription.mode.toLowerCase().includes('major') ? 'major' : 'minor',
        tempo: musicDescription.tempo,
        energy: rhythmSpeed * 0.5 + 0.5,
        chords: musicDescription.chords,
        mood: musicDescription.style.toLowerCase(),
        dynamics: rhythmSpeed > 0.7 ? 'loud' : rhythmSpeed < 0.3 ? 'soft' : 'moderate',
        instruments: [musicDescription.instrumentation]
    };
    
    outputContent.innerHTML = `
        <div class="output-section">
            <div class="output-label">Mode</div>
            <div class="output-value">${musicDescription.mode}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Key</div>
            <div class="output-value">${musicDescription.key}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Notes</div>
            <div class="output-value">${musicDescription.notes.join(', ') || 'None'}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Chords</div>
            <div class="output-value">${musicDescription.chords.join(' - ') || 'None'}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Tempo</div>
            <div class="output-value">${musicDescription.tempo} BPM</div>
        </div>
        <div class="output-section">
            <div class="output-label">Style</div>
            <div class="output-value">${musicDescription.style}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Instrumentation</div>
            <div class="output-value">${musicDescription.instrumentation}</div>
        </div>
        <div class="output-section">
            <div class="output-label">Parameters</div>
            <div class="output-value" style="font-size: 11px; font-family: monospace; background: rgba(0,0,0,0.3); padding: 8px; border-radius: 4px; overflow-x: auto;">${JSON.stringify(mockParams, null, 2)}</div>
        </div>
    `;
}

// ========================================
// FEATURE 1: Generation History
// ========================================

const generationHistory = [];
const MAX_HISTORY_ITEMS = 20;

function saveToHistory(generation) {
    const historyItem = {
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        colors: generation.colors || [],
        mode: generation.mode || currentMode,
        style: generation.style || currentStyle,
        instrumentation: generation.instrumentation || currentInstrument,
        tempo: generation.tempo || 120,
        audioUrl: generation.audioUrl || null,
        musicParams: generation.musicParams || null
    };

    generationHistory.unshift(historyItem);

    if (generationHistory.length > MAX_HISTORY_ITEMS) {
        generationHistory.pop();
    }

    updateHistoryPanel();
    updateHistoryButton();

    // Save to localStorage
    try {
        localStorage.setItem('synesound_history', JSON.stringify(generationHistory.slice(0, 10)));
    } catch (e) {
        console.log('Could not save to localStorage:', e);
    }
}

function updateHistoryPanel() {
    const historyContent = document.getElementById('historyContent');

    if (generationHistory.length === 0) {
        historyContent.innerHTML = `
            <div style="text-align: center; padding: 20px; color: rgba(255, 255, 255, 0.5); font-size: 12px;">
                No generations yet
            </div>
        `;
        return;
    }

    historyContent.innerHTML = generationHistory.map(item => `
        <div class="history-item" data-history-id="${item.id}">
            <div class="history-item-header">${item.timestamp}</div>
            <div class="history-item-colors">
                ${item.colors.map(c => `<div class="history-color-dot" style="background: ${c};"></div>`).join('')}
            </div>
            <div class="history-item-info">
                ${item.mode} • ${item.style || 'N/A'} • ${item.tempo} BPM
            </div>
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            const historyId = parseInt(item.dataset.historyId);
            loadFromHistory(historyId);
        });
    });
}

function loadFromHistory(historyId) {
    const item = generationHistory.find(h => h.id === historyId);
    if (!item) return;

    // Replay the audio if available
    if (item.audioUrl) {
        const audioElement = document.getElementById('musicAudio');
        const audioSource = document.getElementById('audioSource');
        const downloadLink = document.getElementById('downloadLink');
        const audioPlayerPanel = document.getElementById('audioPlayerPanel');

        audioSource.src = item.audioUrl;
        downloadLink.href = item.audioUrl;
        audioElement.load();
        audioPlayerPanel.style.display = 'block';

        setTimeout(() => {
            audioElement.play().catch(e => console.log('Autoplay prevented:', e));
        }, 300);
    }

    // Update UI to match this generation
    currentMode = item.mode;
    currentStyle = item.style;
    currentInstrument = item.instrumentation;

    console.log('Loaded from history:', item.timestamp);
}

function updateHistoryButton() {
    const btn = document.getElementById('toggleHistoryBtn');
    if (btn) {
        btn.textContent = `History (${generationHistory.length})`;
    }
}

// Toggle history panel
document.getElementById('toggleHistoryBtn')?.addEventListener('click', () => {
    const panel = document.getElementById('historyPanel');
    if (panel.style.display === 'none' || !panel.style.display) {
        panel.style.display = 'block';
    } else {
        panel.style.display = 'none';
    }
});

// Load history from localStorage on init
try {
    const saved = localStorage.getItem('synesound_history');
    if (saved) {
        const parsed = JSON.parse(saved);
        generationHistory.push(...parsed);
        updateHistoryPanel();
        updateHistoryButton();
    }
} catch (e) {
    console.log('Could not load history from localStorage');
}

// ========================================
// FEATURE 2: Undo/Redo System
// ========================================

const undoStack = [];
const redoStack = [];
const MAX_UNDO_STACK = 50;

function saveState() {
    const state = {
        balls: balls.map(b => ({...b})),
        connections: connections.map(c => ({...c})),
        mode: currentMode,
        style: currentStyle,
        instrument: currentInstrument,
        rhythm: rhythmSpeed
    };

    undoStack.push(state);

    if (undoStack.length > MAX_UNDO_STACK) {
        undoStack.shift();
    }

    // Clear redo stack when new action is performed
    redoStack.length = 0;
}

function undo() {
    if (undoStack.length === 0) {
        showUndoIndicator('Nothing to undo');
        return;
    }

    // Save current state to redo stack
    const currentState = {
        balls: balls.map(b => ({...b})),
        connections: connections.map(c => ({...c})),
        mode: currentMode,
        style: currentStyle,
        instrument: currentInstrument,
        rhythm: rhythmSpeed
    };
    redoStack.push(currentState);

    // Restore previous state
    const prevState = undoStack.pop();
    balls = prevState.balls.map(b => ({...b}));
    connections = prevState.connections.map(c => ({...c}));
    currentMode = prevState.mode;
    currentStyle = prevState.style;
    currentInstrument = prevState.instrument;
    rhythmSpeed = prevState.rhythm;

    // Update UI
    document.getElementById('rhythmSlider').value = rhythmSpeed * 100;
    document.getElementById('rhythmValue').textContent = Math.round(rhythmSpeed * 100) + '%';
    updateRhythmVisualizer();
    updateOutputPreview();

    showUndoIndicator('↶ Undo');
}

function redo() {
    if (redoStack.length === 0) {
        showUndoIndicator('Nothing to redo');
        return;
    }

    // Save current state to undo stack
    const currentState = {
        balls: balls.map(b => ({...b})),
        connections: connections.map(c => ({...c})),
        mode: currentMode,
        style: currentStyle,
        instrument: currentInstrument,
        rhythm: rhythmSpeed
    };
    undoStack.push(currentState);

    // Restore next state
    const nextState = redoStack.pop();
    balls = nextState.balls.map(b => ({...b}));
    connections = nextState.connections.map(c => ({...c}));
    currentMode = nextState.mode;
    currentStyle = nextState.style;
    currentInstrument = nextState.instrument;
    rhythmSpeed = nextState.rhythm;

    // Update UI
    document.getElementById('rhythmSlider').value = rhythmSpeed * 100;
    document.getElementById('rhythmValue').textContent = Math.round(rhythmSpeed * 100) + '%';
    updateRhythmVisualizer();
    updateOutputPreview();

    showUndoIndicator('↷ Redo');
}

function showUndoIndicator(text) {
    const indicator = document.getElementById('undoIndicator');
    const textSpan = document.getElementById('undoText');

    textSpan.textContent = text;
    indicator.style.display = 'block';

    setTimeout(() => {
        indicator.style.display = 'none';
    }, 1000);
}

// Keyboard shortcuts for Undo/Redo
document.addEventListener('keydown', (e) => {
    // Cmd+Z (Mac) or Ctrl+Z (Windows) - Undo
    if ((e.metaKey || e.ctrlKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        undo();
    }
    // Cmd+Shift+Z (Mac) or Ctrl+Shift+Z (Windows) - Redo
    else if ((e.metaKey || e.ctrlKey) && e.key === 'z' && e.shiftKey) {
        e.preventDefault();
        redo();
    }
    // Cmd+Y (alternate redo)
    else if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        e.preventDefault();
        redo();
    }
});

// Save state when balls are added/removed/moved
mainCanvas.addEventListener('mouseup', () => {
    // Save state after drag operations
    if (isDraggingBall) {
        setTimeout(() => saveState(), 100);
    }
});

// ========================================
// FEATURE 3: Rhythm Visualizer Animation
// ========================================

function updateRhythmVisualizer() {
    const bars = [
        document.getElementById('rhythmBar1'),
        document.getElementById('rhythmBar2'),
        document.getElementById('rhythmBar3'),
        document.getElementById('rhythmBar4'),
        document.getElementById('rhythmBar5')
    ];

    const value = rhythmSpeed; // 0 to 1

    bars.forEach((bar, index) => {
        if (!bar) return;

        // Calculate height based on rhythm value and bar position
        const baseHeight = value * 35; // Max 35px
        const offset = Math.sin((index / 4) * Math.PI) * 5; // Wave effect
        const height = Math.max(5, baseHeight + offset);

        bar.style.height = height + 'px';

        // Change animation speed based on rhythm
        const duration = Math.max(0.3, 1.5 - value);
        bar.style.animationDuration = duration + 's';

        // Change color intensity based on rhythm
        const intensity = 0.3 + (value * 0.5);
        bar.style.background = `linear-gradient(to top, rgba(255, 255, 255, ${intensity * 0.5}), rgba(255, 255, 255, ${intensity}))`;
    });
}

// Update visualizer when rhythm slider changes
document.getElementById('rhythmSlider').addEventListener('input', (e) => {
    rhythmSpeed = e.target.value / 100;
    document.getElementById('rhythmValue').textContent = Math.round(rhythmSpeed * 100) + '%';
    updateRhythmVisualizer();
    updateOutputPreview();
});

// Initialize rhythm visualizer
updateRhythmVisualizer();

// Initialize
updateColorPalette();
updateOutputPreview();
