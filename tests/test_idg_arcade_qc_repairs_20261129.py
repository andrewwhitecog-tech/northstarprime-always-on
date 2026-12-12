"""Regression tests for IDG arcade accessibility, pinch-zoom, touch, audio, and /idg/ redirect."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LOCKED_SLUGS = {"side-street", "logic-foundry", "ladder", "kosher-lines"}


def _recorded_sounds(page: Path, txt: str) -> list[Path]:
    """Sound files in the folder a page (or a script beside it) hands to the shared player, hq_audio.js."""
    code = txt + "".join((page.parent / n).read_text(encoding="utf-8")
                         for n in re.findall(r'<script src="([\w.-]+\.js)"', txt) if (page.parent / n).is_file())
    assert "HQAudio" in code.replace("hq_audio", ""), f"Player loaded but never started in {page}"
    found: list[Path] = []
    for folder in set(re.findall(r"""['"](/[\w./-]+/|audio/)['"]""", code)):
        base = ROOT / folder.lstrip("/") if folder.startswith("/") else page.parent / folder
        found += [f for f in base.glob("*.mp3") if f.stat().st_size > 500]
    return found


def test_all_eligible_arcade_games_pass_a11y_touch_audio_and_zoom():
    manifest = json.loads((ROOT / "ARCADE_FREEZE_MANIFEST.json").read_text(encoding="utf-8"))
    targets = [ROOT / g["output_relative"] for g in manifest["games"] if g["slug"] not in LOCKED_SLUGS]
    for extra in ("chrono-blade-2049", "prism-runner-2049", "void-siege"):
        p = ROOT / "arcade" / "custom" / extra / "index.html"
        assert p.is_file(), f"Missing {p}"
        targets.append(p)

    for p in targets:
        txt = p.read_text(encoding="utf-8")
        low = txt.lower()
        assert "user-scalable=no" not in low, f"Zoom disabled in {p}"
        assert "maximum-scale=1" not in low, f"Zoom capped in {p}"
        if "<canvas" in low:
            assert re.search(r"<canvas[^>]*(aria-label|aria-labelledby|title)=", low), f"Canvas missing aria-label in {p}"
            assert ("touchstart" in low or "pointerdown" in low), f"Missing touch/pointer controls in {p}"
        if '<script src="/static/games/hq_audio.js">' in txt:
            assert _recorded_sounds(p, txt), f"Recorded-sound player without sound files in {p}"
        else:
            assert ("audiocontext" in low or "webaudio" in low or "<audio" in low), f"Missing audio support in {p}"


def test_idg_transit_redirect_exists():
    idg = ROOT / "idg" / "index.html"
    assert idg.is_file()
    txt = idg.read_text(encoding="utf-8")
    assert 'http-equiv="refresh"' in txt
    assert "/arcade/" in txt
