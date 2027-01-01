"""Andrew, 2026-12-25: "Take them down". Three old music workshop pages are retired and must not return."""
from __future__ import annotations

import pathlib

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]
RETIRED = [
    "NORTHSTAR_IDR_SUNO_MASTER_PLAYER_WAVE12.html",
    "NORTHSTAR_IDR_SUNO_MASTER_PLAYER_WAVE13.html",
    "IDR_YOUTUBE_TASTE_MINER_WEB.html",
]


@pytest.mark.parametrize("name", RETIRED)
def test_retired_page_is_gone(name):
    assert not (ROOT / name).exists()
    assert name not in (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    for page in ("index.html", "idr/index.html", "music/index.html", "links/index.html"):
        path = ROOT / page
        if path.is_file():
            assert name not in path.read_text(encoding="utf-8"), f"{page} still links to {name}"
