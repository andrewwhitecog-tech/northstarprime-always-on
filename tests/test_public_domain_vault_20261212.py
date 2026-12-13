"""Static & schema verification for /public-domain/ (Public Domain 2026 Vault & VORATH DNA Lexicon)."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PD_DIR = ROOT / "public-domain"


def test_public_domain_files_and_lean_budget():
    html_p = PD_DIR / "index.html"
    json_p = PD_DIR / "lexicon.json"
    assert html_p.exists() and json_p.exists()
    data = json.loads(json_p.read_text(encoding="utf-8"))
    assert data["total_entries"] >= 60
    assert data["live_now_count"] >= 50
    assert data["by_status"].get("LIVE_PD_2026", 0) >= 20
    assert data["countdown_2027_count"] >= 6

    icons = list((PD_DIR / "icons").glob("*.webp"))
    assert len(icons) == 7
    total_bytes = sum(p.stat().st_size for p in PD_DIR.rglob("*") if p.is_file())
    assert total_bytes < 450_000, f"Public domain route exceeded lean budget: {total_bytes} B"


def test_public_domain_discovery_and_rule60_guard():
    html = (PD_DIR / "index.html").read_text(encoding="utf-8")
    assert "Public Domain 2026" in html
    assert "LOCKED_UNTIL_2027_01_01" in html
    assert "/public-domain/lexicon.json" in html
    style = re.search(r"<style>(.*?)</style>", html, re.S)
    assert style
    css = style.group(1).lower()
    for bad in ("gray", "grey", "slate", "beige", "taupe", "khaki"):
        assert bad not in css, f"Forbidden Rule-60 neutral token in CSS: {bad}"
    assert "https://northstarprime.net/public-domain/" in (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/public-domain/" in (ROOT / "llms.txt").read_text(encoding="utf-8")
