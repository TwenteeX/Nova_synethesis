"""
Color to Music Mapping System for SyneSound
Maps visual color inputs to musical elements (chords, scales, tempo, etc.)
"""

from typing import Dict, List, Tuple
from dataclasses import dataclass
import colorsys


@dataclass
class MusicParameters:
    """Musical parameters generated from color input"""
    key: str  # e.g., "C", "D", "E"
    mode: str  # "major" or "minor"
    tempo: int  # BPM (60-180)
    energy: float  # 0.0-1.0
    chords: List[str]  # Chord progression
    mood: str  # Descriptive mood
    dynamics: str  # "soft", "medium", "loud"


class ColorToMusicMapper:
    """Maps colors to musical elements using music theory"""

    # Hue to key mapping (0-360 degrees)
    HUE_TO_KEY = [
        (0, 30, "C"),      # Red
        (30, 60, "D"),     # Orange
        (60, 90, "E"),     # Yellow
        (90, 120, "F"),    # Yellow-Green
        (120, 150, "G"),   # Green
        (150, 180, "A"),   # Cyan
        (180, 240, "A"),   # Blue
        (240, 270, "B"),   # Indigo
        (270, 330, "B"),   # Purple
        (330, 360, "C"),   # Red-Purple
    ]

    # Major scale chord progressions
    MAJOR_PROGRESSIONS = [
        ["I", "V", "vi", "IV"],    # Very popular (C-G-Am-F)
        ["I", "IV", "V", "I"],      # Classic
        ["I", "vi", "IV", "V"],     # 50s progression
        ["I", "V", "vi", "iii", "IV", "I", "IV", "V"],  # Extended
    ]

    # Minor scale chord progressions
    MINOR_PROGRESSIONS = [
        ["i", "VI", "III", "VII"],  # Modern minor
        ["i", "iv", "v", "i"],      # Classic minor
        ["i", "VII", "VI", "V"],    # Dramatic
        ["i", "iv", "VII", "i"],    # Melancholic
    ]

    @staticmethod
    def hex_to_rgb(hex_color: str) -> Tuple[int, int, int]:
        """Convert hex color to RGB tuple"""
        hex_color = hex_color.lstrip('#')
        return tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))

    @staticmethod
    def rgb_to_hsv(rgb: Tuple[int, int, int]) -> Tuple[float, float, float]:
        """Convert RGB to HSV (Hue, Saturation, Value)"""
        r, g, b = [x / 255.0 for x in rgb]
        h, s, v = colorsys.rgb_to_hsv(r, g, b)
        return h * 360, s, v  # Hue in degrees, S and V in 0-1

    def get_key_from_hue(self, hue: float) -> str:
        """Map hue value to musical key"""
        for min_hue, max_hue, key in self.HUE_TO_KEY:
            if min_hue <= hue < max_hue:
                return key
        return "C"  # Default

    def get_mode_from_saturation(self, saturation: float) -> str:
        """Map saturation to major/minor mode"""
        # Higher saturation -> Major (bright)
        # Lower saturation -> Minor (muted)
        return "major" if saturation > 0.5 else "minor"

    def get_tempo_from_value(self, value: float, saturation: float) -> int:
        """Map brightness and saturation to tempo with nuanced control"""
        # Calculate base tempo from brightness (60-180 BPM range)
        base_tempo = 60 + int(value * 120)

        # Saturation adjustment: high saturation = more energetic
        saturation_modifier = 0
        if saturation > 0.8:
            saturation_modifier = 20  # Very saturated = much faster
        elif saturation > 0.6:
            saturation_modifier = 10  # Saturated = faster
        elif saturation < 0.2:
            saturation_modifier = -15  # Desaturated = slower
        elif saturation < 0.4:
            saturation_modifier = -5  # Low saturation = slightly slower

        # Combined brightness+saturation effect
        energy_boost = 0
        if value > 0.8 and saturation > 0.8:
            energy_boost = 15  # Very bright and saturated = maximum energy
        elif value < 0.2 and saturation < 0.2:
            energy_boost = -20  # Very dark and desaturated = minimum energy

        final_tempo = base_tempo + saturation_modifier + energy_boost

        # Clamp to reasonable range and round to musical tempos
        final_tempo = min(200, max(50, final_tempo))

        # Round to common tempo markings for more musical feel
        tempo_marks = [50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180, 200]
        final_tempo = min(tempo_marks, key=lambda x: abs(x - final_tempo))

        return final_tempo

    def get_energy_from_saturation(self, saturation: float) -> float:
        """Map saturation to energy level"""
        return saturation

    def get_dynamics_from_value(self, value: float) -> str:
        """Map brightness to dynamics"""
        if value > 0.7:
            return "loud"
        elif value > 0.3:
            return "medium"
        else:
            return "soft"

    def get_mood_from_color(self, hue: float, saturation: float, value: float) -> str:
        """Generate mood descriptor from color based on color psychology"""

        # First, determine the base mood from hue (color wheel psychology)
        if 0 <= hue < 15 or 345 <= hue <= 360:
            # Red
            base_mood = "passionate and powerful"
        elif 15 <= hue < 45:
            # Red-Orange
            base_mood = "energetic and confident"
        elif 45 <= hue < 75:
            # Orange-Yellow
            base_mood = "joyful and optimistic"
        elif 75 <= hue < 105:
            # Yellow-Green
            base_mood = "fresh and hopeful"
        elif 105 <= hue < 135:
            # Green
            base_mood = "peaceful and balanced"
        elif 135 <= hue < 165:
            # Green-Cyan
            base_mood = "refreshing and calm"
        elif 165 <= hue < 195:
            # Cyan
            base_mood = "serene and clear"
        elif 195 <= hue < 225:
            # Blue
            base_mood = "tranquil and contemplative"
        elif 225 <= hue < 255:
            # Blue-Purple
            base_mood = "introspective and deep"
        elif 255 <= hue < 285:
            # Purple
            base_mood = "mysterious and creative"
        elif 285 <= hue < 315:
            # Purple-Magenta
            base_mood = "dreamy and imaginative"
        else:
            # Magenta-Red
            base_mood = "romantic and expressive"

        # Modify based on saturation and value
        if saturation > 0.8 and value > 0.8:
            # Bright, vivid colors - intensify the mood
            return f"vibrant and {base_mood}"
        elif saturation > 0.6 and value > 0.6:
            # Saturated colors
            return base_mood
        elif saturation < 0.3 and value > 0.7:
            # Pastel/light colors - soften the mood
            return f"gentle and {base_mood.replace('passionate', 'tender').replace('powerful', 'soft')}"
        elif saturation < 0.3 and value < 0.3:
            # Dark, desaturated - melancholic
            return "melancholic and introspective"
        elif saturation > 0.6 and value < 0.4:
            # Dark but saturated - intense
            return f"intense and {base_mood.split(' and ')[0]}"
        elif value < 0.3:
            # Very dark
            return "somber and reflective"
        else:
            # Medium saturation and value
            return f"balanced and {base_mood}"

    def get_chord_progression(self, key: str, mode: str, saturation: float) -> List[str]:
        """Get chord progression based on key and mode"""
        progressions = self.MAJOR_PROGRESSIONS if mode == "major" else self.MINOR_PROGRESSIONS

        # Select progression based on saturation
        idx = int(saturation * (len(progressions) - 1))
        roman_numerals = progressions[idx]

        # Convert roman numerals to actual chords
        if mode == "major":
            scale_chords = {
                "I": key,
                "ii": self.get_note_offset(key, 1) + "m",
                "iii": self.get_note_offset(key, 2) + "m",
                "IV": self.get_note_offset(key, 3),
                "V": self.get_note_offset(key, 4),
                "vi": self.get_note_offset(key, 5) + "m",
                "vii": self.get_note_offset(key, 6) + "dim",
            }
        else:
            scale_chords = {
                "i": key + "m",
                "ii": self.get_note_offset(key, 1) + "dim",
                "III": self.get_note_offset(key, 2),
                "iv": self.get_note_offset(key, 3) + "m",
                "v": self.get_note_offset(key, 4) + "m",
                "VI": self.get_note_offset(key, 5),
                "VII": self.get_note_offset(key, 6),
            }

        return [scale_chords.get(rn, key) for rn in roman_numerals]

    def get_note_offset(self, root: str, offset: int) -> str:
        """Get note at offset from root"""
        notes = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
        try:
            root_idx = notes.index(root)
            return notes[(root_idx + offset) % 12]
        except ValueError:
            return root

    def map_color_to_music(self, hex_color: str) -> MusicParameters:
        """
        Main mapping function: converts hex color to music parameters

        Args:
            hex_color: Hex color string (e.g., "#FF5733")

        Returns:
            MusicParameters object with all musical elements
        """
        # Convert color formats
        rgb = self.hex_to_rgb(hex_color)
        hue, saturation, value = self.rgb_to_hsv(rgb)

        # Map to musical elements
        key = self.get_key_from_hue(hue)
        mode = self.get_mode_from_saturation(saturation)
        tempo = self.get_tempo_from_value(value, saturation)
        energy = self.get_energy_from_saturation(saturation)
        dynamics = self.get_dynamics_from_value(value)
        mood = self.get_mood_from_color(hue, saturation, value)
        chords = self.get_chord_progression(key, mode, saturation)

        return MusicParameters(
            key=key,
            mode=mode,
            tempo=tempo,
            energy=energy,
            chords=chords,
            mood=mood,
            dynamics=dynamics
        )

    def map_color_palette_to_music(self, colors: List[str]) -> MusicParameters:
        """
        Map multiple colors to music parameters (creates variation)

        Args:
            colors: List of hex colors

        Returns:
            Combined MusicParameters
        """
        if not colors:
            return self.map_color_to_music("#808080")  # Default gray

        # Primary color determines base parameters
        primary = self.map_color_to_music(colors[0])

        # Additional colors add variation
        if len(colors) > 1:
            all_chords = []
            for color in colors[:4]:  # Use up to 4 colors
                params = self.map_color_to_music(color)
                all_chords.extend(params.chords[:2])  # Take 2 chords from each

            primary.chords = all_chords[:8]  # Limit to 8 chords

        return primary


def generate_music_description(params: MusicParameters) -> str:
    """Generate a rich, detailed text description of the music for AI generation"""

    # Map tempo to descriptive words
    tempo_feel = "slow and contemplative"
    if params.tempo > 160:
        tempo_feel = "fast and energetic"
    elif params.tempo > 120:
        tempo_feel = "upbeat and lively"
    elif params.tempo > 90:
        tempo_feel = "moderate and steady"

    # Map energy to musical characteristics
    energy_desc = "gentle"
    if params.energy > 0.7:
        energy_desc = "powerful and driving"
    elif params.energy > 0.5:
        energy_desc = "balanced and expressive"
    elif params.energy > 0.3:
        energy_desc = "soft and flowing"

    # Select instruments based on mood and energy
    instruments = []
    if params.energy > 0.7:
        # High energy: more rhythmic instruments
        instruments = ["electric piano", "synthesizer", "drums", "bass"]
    elif params.energy > 0.4:
        # Medium energy: balanced mix
        instruments = ["piano", "strings", "light percussion"]
    else:
        # Low energy: softer instruments
        instruments = ["acoustic piano", "soft strings", "ambient pads"]

    # Add mood-specific instruments
    if "mysterious" in params.mood.lower():
        instruments.append("ethereal synth")
    if "calm" in params.mood.lower() or "peaceful" in params.mood.lower():
        instruments.append("harp")
    if "energetic" in params.mood.lower() or "vibrant" in params.mood.lower():
        instruments.append("bright synth leads")

    instruments_str = ", ".join(instruments[:3])  # Limit to 3 for clarity

    # Create detailed, evocative description
    description = f"""
Create a {tempo_feel} {params.mode} instrumental piece in {params.key}.
Mood: {params.mood}.
The music should be {energy_desc} with {params.dynamics} dynamics.
Tempo: {params.tempo} BPM.
Use these instruments: {instruments_str}.
Follow this chord progression: {' -> '.join(params.chords)}.
The overall atmosphere should evoke the emotional qualities of the specified mood, with clear melodic phrases and harmonic movement.
Make it expressive and emotionally resonant.
    """.strip()

    return description
