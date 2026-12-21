"""Storefront behavior & Rule 60/63/69 integrity tests for /idea-forge-trio/ (Wave 6 Interactive Trio Showcase)."""
from __future__ import annotations

import re
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TRIO = ROOT / "idea-forge-trio"
INDEX = TRIO / "index.html"


def test_idea_forge_trio_html_and_metadata():
    assert INDEX.is_file(), "Missing idea-forge-trio/index.html"
    html = INDEX.read_text(encoding="utf-8")
    assert 'rel="canonical" href="https://northstarprime.net/idea-forge-trio/"' in html
    assert 'property="og:image"' in html
    assert 'name="twitter:card" content="summary_large_image"' in html
    assert "The Compass Maker's Riddle" in html
    assert "Midnight on the Ferry Line" in html
    assert "Paper Crown Parade" in html
    # Rule 60: zero forbidden slate/grey/beige hexes
    assert not re.findall(r"#(?:64748b|475569|334155|1e293b|0f172a|94a3b8|cbd5e1|f5f5dc)", html, re.I)
    # Rule 63: zero native <audio controls>
    clean = re.sub(r"/\*.*?\*/|<!--.*?-->", "", html, flags=re.S)
    assert not re.search(r"<audio\b[^>]*\bcontrols\b", clean, re.I)


def test_idea_forge_trio_local_assets_and_datapack_zip():
    html = INDEX.read_text(encoding="utf-8")
    # Every local assets/... and audio/... reference must exist on disk
    refs = set(re.findall(r"(?:assets|audio)/[A-Za-z0-9_.\-]+", html))
    assert len(refs) >= 8
    for rel in refs:
        p = TRIO / rel
        assert p.is_file() and p.stat().st_size > 10_000, f"Missing or tiny asset: {p}"

    dp_zip = TRIO / "wave6_compass_makers_riddle_mc1211_datapack.zip"
    assert dp_zip.is_file() and dp_zip.stat().st_size > 1500
    with zipfile.ZipFile(dp_zip) as zf:
        names = zf.namelist()
        assert "pack.mcmeta" in names
        assert '"pack_format": 48' in zf.read("pack.mcmeta").decode("utf-8")
        assert sum(1 for n in names if n.endswith(".mcfunction")) == 5
