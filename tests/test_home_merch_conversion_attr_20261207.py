"""Regression tests for homepage social meta / mixed-catalog copy and /merch/ baseline UTMs (2026-12-07)."""
from __future__ import annotations

import html as html_lib
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]


def _extract_meta(doc: str, attr: str, key: str) -> str:
    m = re.search(rf'<meta\s+{attr}=["\']{re.escape(key)}["\']\s+content=["\']([^"\']*)["\']', doc, re.I)
    assert m, f"Missing meta {attr}={key}"
    return html_lib.unescape(m.group(1))


def test_home_social_meta_and_mixed_catalog_copy():
    doc = (ROOT / "index.html").read_text(encoding="utf-8")
    assert "\r" not in doc
    assert _extract_meta(doc, "property", "og:image:width") == "900"
    assert _extract_meta(doc, "property", "og:image:height") == "900"
    assert "iris" in _extract_meta(doc, "property", "og:image:alt").lower()
    assert _extract_meta(doc, "name", "twitter:title") == _extract_meta(doc, "property", "og:title")
    assert _extract_meta(doc, "name", "twitter:description") == _extract_meta(doc, "property", "og:description")
    assert _extract_meta(doc, "name", "twitter:image") == _extract_meta(doc, "property", "og:image")
    assert _extract_meta(doc, "name", "twitter:image:alt") == _extract_meta(doc, "property", "og:image:alt")
    assert "Store &middot; Downloads, Merch &amp; Custom Services" in doc
    assert "75+ Packs" not in doc
    assert "75+ live digital books" not in doc
    assert "From $5" not in doc
    assert "Paid digital editions start at $5." not in doc


def test_merch_gumroad_baseline_utm_attribution():
    doc = (ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    assert "\r" not in doc
    gumroad_hrefs = re.findall(r'href="(https://andrewcog\.gumroad\.com/l/[^"]+)"', doc)
    # NSA-03 and NSA-04 tees were unpublished on Gumroad 2026-12-08; only the two hoodies stay linked.
    assert len(gumroad_hrefs) == 2
    assert not any("/l/nsa-03" in h or "/l/nsa-04" in h for h in gumroad_hrefs)
    for href in gumroad_hrefs:
        assert "utm_source=northstarprime.net" in href
        assert "utm_medium=merch_page" in href
        assert "utm_campaign=atelier_cap01" in href
