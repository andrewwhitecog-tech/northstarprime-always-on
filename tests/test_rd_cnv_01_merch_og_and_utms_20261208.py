"""Regression tests for RD-CNV-01 merch ornament OG hero & lowercase outbound UTMs."""
from __future__ import annotations

import pathlib
import re

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent


def test_merch_og_and_twitter_use_ornament_hero() -> None:
    html = (REPO_ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    assert 'property="og:image" content="https://northstarprime.net/merch/assets/zazzle/orn_v2_01_lauscha_golden_eye.webp"' in html
    assert 'name="twitter:image" content="https://northstarprime.net/merch/assets/zazzle/orn_v2_01_lauscha_golden_eye.webp"' in html
    assert 'name="twitter:card" content="summary_large_image"' in html
    assert (REPO_ROOT / "merch" / "assets" / "zazzle" / "orn_v2_01_lauscha_golden_eye.webp").exists()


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
