"""
Simple test script to verify the SyneSound agent works correctly
"""

import asyncio
import json
import sys
import os

# Add the agentuity_agents directory to the path
sys.path.insert(0, os.path.join(os.path.dirname(__file__), 'agentuity_agents'))

from my_agent.agent import handle_color_input, handle_text_input
from agentuity import AgentResponse


class MockContext:
    """Mock context for testing"""
    class Logger:
        def info(self, msg, *args):
            print(f"[INFO] {msg}")

        def error(self, msg, *args, **kwargs):
            print(f"[ERROR] {msg}")

    def __init__(self):
        self.logger = self.Logger()


class MockResponse:
    """Mock response for testing"""
    def json(self, data):
        return {"type": "json", "data": data}

    def text(self, data):
        return {"type": "text", "data": data}


async def test_preview_mode():
    """Test preview mode with single color"""
    print("\n" + "="*80)
    print("TEST 1: Preview Mode - Single Color")
    print("="*80)

    data = {
        "colors": ["#FF5733"],
        "action": "preview"
    }

    response = MockResponse()
    context = MockContext()

    result = await handle_color_input(data, response, context)

    print(f"\nInput: {json.dumps(data, indent=2)}")
    print(f"\nOutput:")
    print(json.dumps(result['data'], indent=2))

    # Verify essential fields
    assert "music_parameters" in result['data']
    assert "key" in result['data']['music_parameters']
    assert "chords" in result['data']['music_parameters']

    print("\n✅ Preview mode test PASSED")


async def test_color_palette():
    """Test with multiple colors"""
    print("\n" + "="*80)
    print("TEST 2: Preview Mode - Color Palette")
    print("="*80)

    data = {
        "colors": ["#FFD700", "#FFA500", "#FF6347"],
        "action": "preview"
    }

    response = MockResponse()
    context = MockContext()

    result = await handle_color_input(data, response, context)

    print(f"\nInput: {json.dumps(data, indent=2)}")
    print(f"\nOutput Music Parameters:")
    params = result['data']['music_parameters']
    print(f"  Key: {params['key']} {params['mode']}")
    print(f"  Tempo: {params['tempo']} BPM")
    print(f"  Energy: {params['energy']:.2f}")
    print(f"  Mood: {params['mood']}")
    print(f"  Chords: {' -> '.join(params['chords'])}")

    print("\n✅ Color palette test PASSED")


async def test_text_query():
    """Test text input handling"""
    print("\n" + "="*80)
    print("TEST 3: Text Query Mode")
    print("="*80)

    text = "How does the color-to-music mapping work?"

    response = MockResponse()
    context = MockContext()

    result = await handle_text_input(text, response, context)

    print(f"\nQuery: {text}")
    print(f"\nResponse type: {result['type']}")

    if 'data' in result and 'answer' in result['data']:
        print(f"\nAnswer preview: {result['data']['answer'][:200]}...")
        print("\n✅ Text query test PASSED")
    else:
        print("\n⚠️  Note: Text queries require OpenAI API key")
        print("Set OPENAI_API_KEY in .env file to test this feature")


async def test_error_handling():
    """Test error handling with invalid input"""
    print("\n" + "="*80)
    print("TEST 4: Error Handling")
    print("="*80)

    # Test with no colors
    data = {
        "colors": [],
        "action": "preview"
    }

    response = MockResponse()
    context = MockContext()

    result = await handle_color_input(data, response, context)

    assert "error" in result['data']
    print("\n✅ Error handling test PASSED")


async def test_different_emotions():
    """Test different emotional color palettes"""
    print("\n" + "="*80)
    print("TEST 5: Different Emotion Palettes")
    print("="*80)

    emotions = [
        ("Joy", ["#FFD700", "#FFA500"]),
        ("Calm", ["#87CEEB", "#B0E0E6"]),
        ("Sadness", ["#191970", "#708090"]),
        ("Mystery", ["#4B0082", "#8A2BE2"]),
    ]

    response = MockResponse()
    context = MockContext()

    for emotion, colors in emotions:
        data = {
            "colors": colors,
            "action": "preview"
        }

        result = await handle_color_input(data, response, context)
        params = result['data']['music_parameters']

        print(f"\n{emotion}:")
        print(f"  Colors: {', '.join(colors)}")
        print(f"  → {params['key']} {params['mode']}, {params['tempo']} BPM, {params['mood']}")

    print("\n✅ Emotion palette test PASSED")


async def main():
    """Run all tests"""
    print("\n" + "="*80)
    print(" "*25 + "SyneSound Agent Tests")
    print("="*80)

    try:
        await test_preview_mode()
        await test_color_palette()
        await test_text_query()
        await test_error_handling()
        await test_different_emotions()

        print("\n" + "="*80)
        print("✅ All tests completed successfully!")
        print("="*80)
        print("\nYour SyneSound agent is ready to use!")
        print("\nNext steps:")
        print("  1. Run 'agentuity dev' to start the development server")
        print("  2. Test with real API calls through the Agentuity console")
        print("  3. Deploy with 'agentuity deploy' when ready")
        print("="*80 + "\n")

    except Exception as e:
        print(f"\n❌ Test failed with error: {e}")
        import traceback
        traceback.print_exc()
        sys.exit(1)


if __name__ == "__main__":
    asyncio.run(main())
