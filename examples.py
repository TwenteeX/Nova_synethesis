"""
Example usage of SyneSound color-to-music mapping system
Run this file to test the mapping without deploying the agent
"""

import asyncio
import sys
import os

# Add the agentuity_agents directory to the path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'agentuity_agents'))

from utils.color_to_music import ColorToMusicMapper, generate_music_description


def print_divider():
    print("\n" + "=" * 80 + "\n")


async def example_single_color():
    """Test mapping a single color to music"""
    print_divider()
    print("EXAMPLE 1: Single Color Mapping")
    print_divider()

    mapper = ColorToMusicMapper()

    # Test different colors
    test_colors = [
        ("#FF5733", "Vibrant Red-Orange"),
        ("#3498DB", "Sky Blue"),
        ("#2ECC71", "Emerald Green"),
        ("#9B59B6", "Amethyst Purple"),
        ("#F39C12", "Orange"),
    ]

    for hex_color, name in test_colors:
        print(f"\nColor: {name} ({hex_color})")
        print("-" * 80)

        params = mapper.map_color_to_music(hex_color)

        print(f"Key: {params.key} {params.mode}")
        print(f"Tempo: {params.tempo} BPM")
        print(f"Energy: {params.energy:.2f}")
        print(f"Dynamics: {params.dynamics}")
        print(f"Mood: {params.mood}")
        print(f"Chords: {' → '.join(params.chords)}")

        description = generate_music_description(params)
        print(f"\nMusic Description:\n{description}")


async def example_color_palette():
    """Test mapping multiple colors to music"""
    print_divider()
    print("EXAMPLE 2: Color Palette Mapping")
    print_divider()

    mapper = ColorToMusicMapper()

    # Test different emotional palettes
    palettes = [
        {
            "name": "Joyful Sunrise",
            "colors": ["#FFD700", "#FFA500", "#FF6347"],
            "emotion": "Happy and energetic"
        },
        {
            "name": "Ocean Calm",
            "colors": ["#87CEEB", "#B0E0E6", "#ADD8E6"],
            "emotion": "Peaceful and serene"
        },
        {
            "name": "Midnight Mystery",
            "colors": ["#191970", "#4B0082", "#8A2BE2"],
            "emotion": "Mysterious and contemplative"
        },
        {
            "name": "Forest Serenity",
            "colors": ["#228B22", "#90EE90", "#00FA9A"],
            "emotion": "Natural and refreshing"
        },
    ]

    for palette in palettes:
        print(f"\nPalette: {palette['name']}")
        print(f"Emotion: {palette['emotion']}")
        print(f"Colors: {', '.join(palette['colors'])}")
        print("-" * 80)

        params = mapper.map_color_palette_to_music(palette['colors'])

        print(f"Key: {params.key} {params.mode}")
        print(f"Tempo: {params.tempo} BPM")
        print(f"Energy: {params.energy:.2f}")
        print(f"Mood: {params.mood}")
        print(f"Chord Progression: {' → '.join(params.chords)}")

        description = generate_music_description(params)
        print(f"\nMusic Description:\n{description}")
        print_divider()


async def example_emotion_mapping():
    """Show how different emotions map to colors and music"""
    print_divider()
    print("EXAMPLE 3: Emotion to Music Mapping Guide")
    print_divider()

    mapper = ColorToMusicMapper()

    emotions = [
        {
            "emotion": "Joy",
            "colors": ["#FFFF00", "#FFA500"],
            "description": "Bright yellows and oranges"
        },
        {
            "emotion": "Sadness",
            "colors": ["#4169E1", "#708090"],
            "description": "Deep blues and grays"
        },
        {
            "emotion": "Anger",
            "colors": ["#DC143C", "#8B0000"],
            "description": "Intense reds"
        },
        {
            "emotion": "Peace",
            "colors": ["#98FB98", "#87CEEB"],
            "description": "Soft greens and blues"
        },
        {
            "emotion": "Excitement",
            "colors": ["#FF1493", "#FF4500"],
            "description": "Vibrant pinks and oranges"
        },
    ]

    for item in emotions:
        print(f"\nEmotion: {item['emotion']}")
        print(f"Suggested Colors: {item['description']}")
        print(f"Hex Codes: {', '.join(item['colors'])}")
        print("-" * 80)

        params = mapper.map_color_palette_to_music(item['colors'])

        print(f"Musical Expression:")
        print(f"  • Key & Mode: {params.key} {params.mode}")
        print(f"  • Tempo: {params.tempo} BPM")
        print(f"  • Energy Level: {int(params.energy * 100)}%")
        print(f"  • Dynamics: {params.dynamics}")
        print(f"  • Mood: {params.mood}")
        print(f"  • Chords: {' - '.join(params.chords[:4])}")
        print()


async def example_color_properties():
    """Demonstrate how different color properties affect music"""
    print_divider()
    print("EXAMPLE 4: Color Properties Impact")
    print_divider()

    mapper = ColorToMusicMapper()

    print("\nHow HUE affects the music:")
    print("-" * 80)
    hues = [
        ("#FF0000", "Red (0°) - C key"),
        ("#FFFF00", "Yellow (60°) - E key"),
        ("#00FF00", "Green (120°) - G key"),
        ("#00FFFF", "Cyan (180°) - A key"),
        ("#0000FF", "Blue (240°) - B key"),
        ("#FF00FF", "Magenta (300°) - B key"),
    ]

    for color, desc in hues:
        params = mapper.map_color_to_music(color)
        print(f"{desc} → {params.key} {params.mode}")

    print("\n\nHow SATURATION affects the music:")
    print("-" * 80)
    saturations = [
        ("#FF0000", "High saturation - Vibrant"),
        ("#CC4444", "Medium saturation"),
        ("#999999", "Low saturation - Muted"),
    ]

    for color, desc in saturations:
        params = mapper.map_color_to_music(color)
        print(f"{desc} → {params.mode} mode, energy: {params.energy:.2f}")

    print("\n\nHow BRIGHTNESS affects the music:")
    print("-" * 80)
    brightness_levels = [
        ("#FF6666", "Bright"),
        ("#AA4444", "Medium"),
        ("#550000", "Dark"),
    ]

    for color, desc in brightness_levels:
        params = mapper.map_color_to_music(color)
        print(f"{desc} → {params.tempo} BPM, {params.dynamics} dynamics")


async def main():
    """Run all examples"""
    print("\n" + "=" * 80)
    print(" " * 25 + "SyneSound Examples")
    print(" " * 15 + "Color-to-Music Mapping Demonstrations")
    print("=" * 80)

    await example_single_color()
    await example_color_palette()
    await example_emotion_mapping()
    await example_color_properties()

    print("\n" + "=" * 80)
    print("Examples completed! Use these patterns to express emotions through colors.")
    print("=" * 80 + "\n")


if __name__ == "__main__":
    asyncio.run(main())
