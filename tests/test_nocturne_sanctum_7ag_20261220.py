#!/usr/bin/env python3
"""Static contract & Rule 60/63/Brand-Lock test for /nocturne-sanctum/ (§7ag + GTA 6/7 + §7x)."""
from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTE = ROOT / "nocturne-sanctum"
HTML_PATH = ROUTE / "index.html"


def test_nocturne_sanctum_route_and_assets_exist() -> None:
    assert HTML_PATH.exists(), "nocturne-sanctum/index.html missing"
    html = HTML_PATH.read_text(encoding="utf-8")

    # Rule 63: zero native browser audio controls, painted UI plates present, accessible keyboard slider
    assert "<audio controls" not in html.lower()
    assert 'id="scrub-track"' in html and 'tabindex="0"' in html and 'aria-valuenow=' in html
    assert "painted_cosmic_oil_backdrop.webp" in html
    assert "painted_hardware_instrument_panel.webp" in html
    assert "painted_spectrum_oscilloscope_frame.webp" in html

    # Brand lock & §7ag canon checks
    assert "Carmine Dusk" in html
    assert "GTA 6/7" in html
    assert "coogi" not in html.lower(), "COOGI studio shorthand must never appear in public storefront HTML"

    # Verify every local relative asset referenced in src="..." or url('...') exists
    refs = set(re.findall(r"""(?:src|url\()=['"]?(assets/[^'")\s]+)['"]?""", html))
    refs.update(re.findall(r"""url\(['"]?(assets/[^'")\s]+)['"]?\)""", html))
    refs.update(re.findall(r"""["'](assets/(?:arch_|duo_|gta67_|greek_|audio/)[^"']+)["']""", html))
    assert len(refs) >= 18, f"Expected >=18 local assets, found {len(refs)}"
    for rel in sorted(refs):
        p = ROUTE / rel
        assert p.exists() and p.stat().st_size > 1000, f"Missing or empty asset: {rel}"

    # Capacity guard: keep entire route well under 5 MB
    total = sum(f.stat().st_size for f in ROUTE.rglob("*") if f.is_file())
    assert total < 5_000_000, f"/nocturne-sanctum/ exceeds 5 MB budget: {total} bytes"


def test_wired_into_links_and_sitemap() -> None:
    links_html = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
    assert 'href="/nocturne-sanctum/"' in links_html
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/nocturne-sanctum/" in sitemap
