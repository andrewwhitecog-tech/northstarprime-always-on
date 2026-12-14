"""Regression tests for RD-CNV-01 merch ornament OG hero & lowercase outbound UTMs."""
from __future__ import annotations

import pathlib
import re

REPO_ROOT = pathlib.Path(__file__).resolve().parent.parent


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
