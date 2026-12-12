"""The pasted "click blip" must stay out of the arcade.

Sixteen cabinets carried the same inline script. It played a triangle-wave tone on the first
click and on every Space or Enter press, even with the game's own sound switched off.
Games play recorded sound only.
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
MARKS = ('data-northstar-webaudio-sfx', 'function blip(freq)')
GAMES = (
    "blackjack-noir", "digital-terrarium", "digital-terrarium-3d", "digital-terrarium-v1",
    "digital-terrarium-v2", "paperclip-resistance", "precinct-404", "precinct-404-signal",
    "prism-masonry", "signal-cartographer-prime", "slots-biolume", "the-dark-below",
    "vorath-blade-tribunal", "vorath-census", "vorath-souls", "vorathic-reef-tank",
)


def test_no_arcade_page_carries_the_blip():
    pages = list((ROOT / "arcade").rglob("*.html"))
    assert len(pages) > 50
    found = [p.relative_to(ROOT).as_posix() for p in pages
             if any(mark in p.read_text(encoding="utf-8", errors="replace") for mark in MARKS)]
    assert found == []


@pytest.mark.parametrize("slug", GAMES)
def test_changed_page_matches_the_freeze_manifest(slug):
    relative = f"arcade/custom/{slug}/index.html"
    data = (ROOT / relative).read_bytes()
    manifest = json.loads((ROOT / "ARCADE_FREEZE_MANIFEST.json").read_text(encoding="utf-8"))
    rows = [row for row in manifest["games"] if row.get("output_relative") == relative]
    assert len(rows) == 1
    assert rows[0]["output_bytes"] == len(data)
    assert rows[0]["output_sha256"] == hashlib.sha256(data).hexdigest()
    assert data.count(b"<script") == data.count(b"</script>")
