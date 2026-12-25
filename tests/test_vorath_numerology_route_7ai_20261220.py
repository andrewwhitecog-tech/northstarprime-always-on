from __future__ import annotations

import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
ROUTE = REPO / "numerology"
HTML = ROUTE / "index.html"


def test_numerology_route_structure_and_meta() -> None:
    assert HTML.exists(), "numerology/index.html missing"
    txt = HTML.read_text(encoding="utf-8")
    assert '<link rel="canonical" href="https://northstarprime.net/numerology/"' in txt
    assert 'property="og:image" content="https://northstarprime.net/numerology/assets/og-numerology.jpg"' in txt
    assert 'name="twitter:card" content="summary_large_image"' in txt
    assert 'aria-label="NorthStar Prime Navigation"' in txt
    assert "000 ≡ 999 (mod 9)" in txt


def test_numerology_local_assets_exist_and_compact() -> None:
    expected = [
        "painted_cosmic_oil_backdrop.webp",
        "painted_sky_portal_astrolabe.webp",
        "painted_ai_oracle_console.webp",
        "painted_hardware_instrument_panel.webp",
        "vorath_signal_eye_crest.webp",
        "og-numerology.jpg",
    ]
    total = HTML.stat().st_size
    for name in expected:
        p = ROUTE / "assets" / name
        assert p.exists(), f"Missing asset: {p}"
        assert p.stat().st_size > 1000
        total += p.stat().st_size
    assert total < 1_000_000, f"Route bundle too large: {total} bytes"


def test_numerology_epistemological_and_brand_firewalls() -> None:
    txt = HTML.read_text(encoding="utf-8").lower()
    for banned in (
        "gumroad.com",
        "heals dna",
        "repairs dna",
        "cures cancer",
        "guaranteed lottery",
        "family_synastry_private",
        "infinite drift",
        "infinite dream",
    ):
        assert banned not in txt, f"Disallowed term leaked into public /numerology/: {banned}"


def test_numerology_in_sitemap_hubs_and_svg_export() -> None:
    sm = (REPO / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/numerology/" in sm

    ms = (REPO / "mystery-school" / "index.html").read_text(encoding="utf-8")
    assert 'href="/numerology/"' in ms
    ln = (REPO / "links" / "index.html").read_text(encoding="utf-8")
    assert 'href="/numerology/"' in ln

    txt = HTML.read_text(encoding="utf-8")
    assert "Export Sigil SVG" in txt
    assert "image/svg+xml" in txt
    assert ".svg`" in txt
    assert "toDataURL('image/png')" not in txt

    for href in re.findall(r'href="(/[^"]*)"', txt):
        if href == "/":
            assert (REPO / "index.html").exists()
        elif href == "/favicon.svg":
            assert (REPO / "favicon.svg").exists()
        else:
            rel = href.strip("/")
            assert (REPO / rel / "index.html").exists() or (REPO / rel).exists(), f"Broken local href: {href}"
