"""Regression tests for RD-CNV-01 merch ornament OG hero & lowercase outbound UTMs."""
from __future__ import annotations

import pathlib
import re

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent


def test_merch_og_and_twitter_use_ornament_hero() -> None:
    html = (REPO_ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    assert 'property="og:image" content="https://northstarprime.net/static/og/merch-1376x720.jpg"' in html
    assert 'property="og:image:width" content="1376"' in html
    assert 'property="og:image:height" content="720"' in html
    assert 'name="twitter:image" content="https://northstarprime.net/static/og/merch-1376x720.jpg"' in html
    assert 'name="twitter:card" content="summary_large_image"' in html
    og_file = REPO_ROOT / "static" / "og" / "merch-1376x720.jpg"
    assert og_file.exists()
    from PIL import Image
    with Image.open(og_file) as im:
        assert im.size == (1376, 720)


def test_zero_bare_gumroad_or_zazzle_links_on_merch_links_store() -> None:
    for rel in ("merch/index.html", "links/index.html", "store/index.html"):
        html = (REPO_ROOT / rel).read_text(encoding="utf-8")
        bare = []
        upper = []
        for m in re.finditer(r'href="(https://(?:andrewcog\.gumroad\.com|www\.zazzle\.com)[^"]*)"', html):
            u = m.group(1)
            if "utm_" not in u and not (rel == "links/index.html" and u == "https://andrewcog.gumroad.com/"):
                bare.append(u)
            if re.search(r"utm_(?:source|medium|campaign|content)=[^&\"']*[A-Z]", u):
                upper.append(u)
        assert not bare, f"Bare outbound commerce links in {rel}: {bare}"
        assert not upper, f"Uppercase UTM params in {rel}: {upper}"


def test_links_zazzle_campaign_unified_bio_links_dec2026() -> None:
    html = (REPO_ROOT / 'links' / 'index.html').read_text(encoding='utf-8')
    assert 'utm_campaign=bio_directory' not in html
    assert 'zazzle.com/store/unclevorath420?utm_source=northstarprime.net&amp;utm_medium=links_page&amp;utm_campaign=bio_links_dec2026' in html
