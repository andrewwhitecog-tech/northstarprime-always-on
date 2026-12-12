"""Seven public pages use the names locked in BRAND_LINES.md.

IDC is Interdimensional Cinema, IDL is Interdimensional Library, the web player is IDR Radio,
the clothing house is RICH YN, and "Sovereign" stays out of merch names (in-world lore may keep it).
"""
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
RETIRED = {
    "brand/idc-studios": ["Interdimensional Cable"],
    "idr": ["Interdimensional Radio"],
    "literature": ["Interdimensional Literature"],
    "merch": ["Sovereign", "Bad Manners"],
    "rich-yn": ["Sovereign", "Bad Manners"],
    "store": ["Sovereign Astrolabe", "Sovereign Vault", "Sovereign Pole", "Bad Manners"],
    "unc-v": ["Dark Carnival"],
}
EXPECTED = {
    "brand/idc-studios": "<title>IDC Studios — Interdimensional Cinema — NorthStar Prime</title>",
    "idr": "<title>IDR Radio — Listen free | NorthStar Prime</title>",
    "literature": "<title>Interdimensional Library — Novels, Comics &amp; Rare Folios</title>",
    "merch": "<h2>Astrolabe Hoodie</h2>",
    "rich-yn": "<h3>RICH YN Vault Coupe Ceramic Ornament</h3>",
    "store": "House of RICH YN &middot; $64 Hoodie",
    "unc-v": "original comedy collections",
}


@pytest.mark.parametrize("page", sorted(RETIRED))
def test_page_uses_locked_names(page):
    text = (ROOT / page / "index.html").read_text(encoding="utf-8")
    assert EXPECTED[page] in text
    assert [name for name in RETIRED[page] if name in text] == []
