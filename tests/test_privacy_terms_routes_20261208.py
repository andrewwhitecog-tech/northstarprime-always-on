"""Static, a11y, Rule-60 palette, and sitemap verification for /privacy/ and /terms/ routes (2026-12-08)."""
from __future__ import annotations

import re
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROUTES = (
    ("privacy", "https://northstarprime.net/privacy/", "Privacy Policy"),
    ("terms", "https://northstarprime.net/terms/", "Terms of Service"),
)
BANNED_GREY_BEIGE_HEX = re.compile(
    r"#(?:808080|999999|aaaaaa|bbbbbb|cccccc|dddddd|eeeeee|f5f5dc|d2b48c|c3b091|708090|666666|777777)\b",
    re.IGNORECASE,
)


def test_privacy_and_terms_html_structure_a11y_and_meta():
    for slug, canonical, heading_fragment in ROUTES:
        p = ROOT / slug / "index.html"
        assert p.is_file(), f"Missing {p}"
        html = p.read_text(encoding="utf-8")
        assert "<title>" in html and "</title>" in html
        assert f'<link rel="canonical" href="{canonical}">' in html
        assert f'<meta property="og:url" content="{canonical}">' in html
        assert '<meta property="og:image" content="https://northstarprime.net/static/og/store-1376x720.jpg">' in html
        assert 'class="skip" href="#main"' in html
        assert "<header>" in html and "</header>" in html
        assert '<nav aria-label="Primary">' in html
        assert '<main id="main">' in html and "</main>" in html
        assert "<footer>" in html and "</footer>" in html
        assert "@media (forced-colors: active)" in html
        assert heading_fragment in html
        assert "contact@northstarprime.net" in html
        assert "Sovereign" not in html
        assert not BANNED_GREY_BEIGE_HEX.search(html), f"Found banned grey/beige hex in {slug}"


def test_privacy_contains_meta_data_deletion_and_official_api_disclosures():
    html = (ROOT / "privacy" / "index.html").read_text(encoding="utf-8")
    assert 'id="data-deletion"' in html
    assert 'id="social-apis"' in html
    for term in (
        "Meta Platforms",
        "Pinterest API",
        "TikTok Content Posting API",
        "YouTube Data API",
        "@northstarprimenet",
        "/minecraft/privacy/",
        "Cloudflare Web Analytics",
        "Google Fonts",
        "localStorage",
        "Zazzle",
        "Etsy",
        "Stripe",
        "https://policies.google.com/privacy",
        "https://www.youtube.com/t/terms",
    ):
        assert term in html, f"Missing required disclosure {term!r} in /privacy/"
    assert "7 business days" not in html
    assert "encrypted local OS credential storage" not in html


def test_footer_links_expose_privacy_and_terms_on_core_pages():
    for rel in ("index.html", "store/index.html", "contact/index.html"):
        txt = (ROOT / rel).read_text(encoding="utf-8")
        assert 'href="/privacy/"' in txt, f"Missing /privacy/ link in {rel}"
        assert 'href="/terms/"' in txt, f"Missing /terms/ link in {rel}"


def test_sitemap_valid_xml_and_includes_privacy_and_terms():
    sm = ROOT / "sitemap.xml"
    assert sm.is_file()
    tree = ET.parse(sm)
    locs = {el.text.strip() for el in tree.iter() if el.tag.endswith("loc") and el.text}
    assert "https://northstarprime.net/privacy/" in locs
    assert "https://northstarprime.net/terms/" in locs
