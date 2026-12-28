"""Side Street and Ladder play recorded files only, every named file ships, and the builder keeps those files on the site."""
from __future__ import annotations

import re
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import build_pages_artifact as build  # noqa: E402

GAMES = {
    "side-street": ("arcade/custom/side-street/index.html", "arcade/custom/side-street/app.js"),
    "ladder": ("arcade/custom/ladder/index.html", "static/games/ladder_v13/game.mjs"),
}
SYNTH = ("createOscillator", "createBuffer(", "OscillatorNode", "chiptune")


@pytest.mark.parametrize("slug", GAMES)
def test_no_sound_is_made_in_code(slug):
    folder = (ROOT / GAMES[slug][1]).parent
    for path in [ROOT / GAMES[slug][0], *folder.glob("*.js"), *folder.glob("*.mjs")]:
        text = path.read_text(encoding="utf-8")
        assert [mark for mark in SYNTH if mark in text] == [], path.name
    assert "/static/games/hq_audio.js" in (ROOT / GAMES[slug][0]).read_text(encoding="utf-8")


@pytest.mark.parametrize("slug", GAMES)
def test_recordings_ship_with_the_site_and_name_their_source(slug):
    folder = ROOT / "static/games/hq" / slug
    files = sorted(folder.glob("*.mp3"))
    assert len(files) >= 5
    assert sum(f.stat().st_size for f in files) < 2_000_000
    sources = (folder / "AUDIO_SOURCES.md").read_text(encoding="utf-8")
    for f in files:
        assert f.name in sources, f"{f.name} has no source on record"
        assert not build.external_release_media(f.relative_to(ROOT)), f"{f.name} would be moved off the site"
    code = "\n".join((ROOT / p).read_text(encoding="utf-8") for p in GAMES[slug])
    assert f"/static/games/hq/{slug}/" in code
    named = {f.stem for f in files}
    quoted = set(re.findall(r"""['"]([\w-]+)['"]""", code))
    assert named <= quoted, f"files no page names: {sorted(named - quoted)}"
