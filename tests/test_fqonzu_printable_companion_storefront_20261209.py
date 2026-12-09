"""Regression tests for live $9 90-Day Winter Arc Printable PDF Companion (fqonzu) on /store/."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
COVER_REL = "static/front/store/winter-arc-90day-printable-companion-2027-cover.webp"


def test_fqonzu_card_dom_copy_disclosures_and_utm() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    # Card appears exactly once
    assert html.count('id="card-winter-arc-printable-companion-2027"') == 1
    m = re.search(
        r'<a class="card" id="card-winter-arc-printable-companion-2027"(.*?)</a>',
        html,
        flags=re.S,
    )
    assert m, "Card #card-winter-arc-printable-companion-2027 block missing"
    card = m.group(0)

    assert (
        'href="https://andrewcog.gumroad.com/l/fqonzu?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"'
        in card
    )
    assert f'src="/{COVER_REL}"' in card
    assert 'width="1280" height="720"' in card
    assert "USD $9" in card
    assert "Get Printable PDF Companion ($9)" in card
    assert "non-medical" in card
    assert "AI-generated cover art" in card and "disclosed" in card
    assert "24K gold" not in card.lower()


def test_fqonzu_cover_webp_dimensions_and_distinct_from_paperback() -> None:
    p = REPO_ROOT / COVER_REL
    paperback = REPO_ROOT / "static/front/store/winter-arc-90day-logbook-2027-cover.webp"
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    assert p.read_bytes() != paperback.read_bytes(), "Printable companion cover must be distinct from paperback cover"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1280, 720)


def test_fqonzu_jsonld_itemlist_count_uniqueness_and_schema() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries)
    assert len(entries) >= 85
    # Verify contiguous positions and zero duplicate URLs
    assert [e["position"] for e in entries] == list(range(1, len(entries) + 1))
    urls = [e["item"]["url"] for e in entries]
    assert len(urls) == len(set(urls)), "Duplicate product URLs in JSON-LD ItemList"

    by_url = {e["item"]["url"]: e["item"] for e in entries}
    item = by_url["https://andrewcog.gumroad.com/l/fqonzu"]
    assert item["sku"] == "fqonzu"
    assert item["offers"]["price"] == 9.0
    assert item["offers"]["priceCurrency"] == "USD"
    assert item["image"] == f"https://northstarprime.net/{COVER_REL}"
    assert "non-medical" in item["description"]
    assert "AI-generated cover art" in item["description"]
