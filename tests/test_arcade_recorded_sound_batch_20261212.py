"""Three arcade games that made every sound in code now play our own recordings, with one working sound switch."""
import re
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
GAMES = ("void-siege", "chrono-blade-2049", "prism-runner-2049")


def page(slug):
    return (ROOT / "arcade" / "custom" / slug / "index.html").read_text(encoding="utf-8")


@pytest.mark.parametrize("slug", GAMES)
def test_no_sound_is_made_in_code(slug):
    text = page(slug)
    assert "createOscillator" not in text
    assert "new (window.AudioContext" not in text


@pytest.mark.parametrize("slug", GAMES)
def test_every_named_recording_is_in_the_game_folder(slug):
    text = page(slug)
    block = text[text.index("base: 'audio/'"):]
    files = re.search(r"files: (\{.*?\}),\n", block, re.S).group(1)
    names = set(re.findall(r"\[([^\]]*)\]", files))
    wanted = {name for group in names for name in re.findall(r"'([^']+)'", group)}
    wanted |= set(re.findall(r"tracks: \['([^']+)'\]", block))
    assert wanted
    for name in wanted:
        assert (ROOT / "arcade" / "custom" / slug / "audio" / f"{name}.mp3").stat().st_size > 1000, name


@pytest.mark.parametrize("slug", ("void-siege", "chrono-blade-2049"))
def test_the_audio_button_is_wired(slug):
    text = page(slug)
    assert "getElementById('btn-audio').addEventListener('click', () => { initAudio(); toggleSound(); });" in text


def test_boost_sounds_once_per_press_and_a_gamepad_lets_go():
    text = page("prism-runner-2049")
    assert "if (boosting && !wasBoosting) sounds.playBoostSound();" in text
    assert "else if (padHeld[code]) keys[code] = false;" in text
