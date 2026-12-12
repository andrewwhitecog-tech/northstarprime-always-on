"""Super Arcade v3 plays recordings only, and its sound and way out stay reachable on a phone."""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
PAGE = ROOT / "games/super-arcade-v3/index.html"
HTML = PAGE.read_text(encoding="utf-8")


def test_no_generated_sound_left():
    assert "createOscillator" not in HTML and "createBufferSource" not in HTML and "new AudioCtx" not in HTML
    assert 'src="../../static/games/hq_audio.js"' in HTML


def test_every_named_sound_file_exists():
    block = HTML[HTML.index("files: {", HTML.index("class NSPArcadeAudio")):HTML.index("vol: { blaster")]
    names = re.findall(r"'([a-z0-9_]+)'", block) + ["music_neon", "music_dark", "music_boombap"]
    assert len(names) >= 27
    for name in names:
        assert (PAGE.parent / "audio" / f"{name}.mp3").stat().st_size > 2000, name


def test_every_patch_the_games_call_still_exists():
    called = set(re.findall(r"audio\.(plasmaBlaster|railGrindSweep|pinballSolenoid|subBassExplosion|critHitChime|turboBoostWhoosh|scratchCrossfader|updateGroove)\(", HTML))
    for name in called:
        assert re.search(rf"^    {name}\(", HTML, re.M), name


def test_beat_maps_are_steady():
    for track in ("music_neon", "music_dark", "music_boombap"):
        gaps = json.loads(re.search(rf"{track}: (\[[\d,]+\])", HTML).group(1))[1:]
        mid = sorted(gaps)[len(gaps) // 2]
        assert len(gaps) >= 127 and all(abs(g - mid) < mid * 0.12 for g in gaps), track


def test_phone_rules():
    assert "html.in-cabinet .nsp-hub-return-bar { display: none !important; }" in HTML
    assert 'class="hud-btn" id="btnMute"' in HTML and 'id="btnHallSound"' in HTML
