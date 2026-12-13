"""Storefront tests for VORATH Ancient Arts Maker Vault v5 card & JSON-LD entry 99."""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
PRODUCT_URL = "https://andrewcog.gumroad.com/l/vorath-ancient-arts-maker-vault-v5"
COVER_REL = "static/front/store/vorath-ancient-arts-maker-vault-v5-cover.webp"


def test_ancient_arts_v5_card_in_maker_tools_shelf_and_plain_disclosures() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert "\r" not in html

    shelf_m = re.search(
        r'<section[^>]*id="maker-tools"[^>]*aria-labelledby="maker-tools-heading"[^>]*>(.*?)</section>',
        html,
        re.S,
    )
    assert shelf_m, "Missing #maker-tools shelf with maker-tools-heading"
    shelf_html = shelf_m.group(1)

    assert html.count('id="card-vorath-ancient-arts-maker-vault-v5"') == 1
    assert 'id="card-vorath-ancient-arts-maker-vault-v5"' in shelf_html

    card_m = re.search(
        r'<a class="card" id="card-vorath-ancient-arts-maker-vault-v5"(.*?)</a>',
        shelf_html,
        re.S,
    )
    assert card_m, "Card #card-vorath-ancient-arts-maker-vault-v5 not found inside #maker-tools"
    card = card_m.group(1)

    assert (
        f'href="{PRODUCT_URL}?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"'
        in card
    )
    assert f'src="/{COVER_REL}"' in card
    assert 'class="hero-art fourthree"' in card
    assert 'width="1200" height="900"' in card

    low = card.lower()
    assert "digital files only" in low and "nothing physical ships" in low
    assert "$9" in card and "$19" in card and "$39" in card
    assert "not been test-printed on every printer" in low
    assert "fit-test strip first" in low
    assert "example finishes; the files are geometry only" in low
    assert "ai-assisted" in low


def test_ancient_arts_v5_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1200, 900)


def test_ancient_arts_v5_jsonld_itemlist_position_99() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries) == 99
    assert [e["position"] for e in entries] == list(range(1, 100))
    urls = [e["item"]["url"] for e in entries]
    assert len(urls) == len(set(urls)), "Duplicate product URLs in JSON-LD ItemList"

    e99 = entries[-1]
    assert e99["position"] == 99
    item = e99["item"]
    assert item["url"] == PRODUCT_URL
    assert item["image"] == f"https://northstarprime.net/{COVER_REL}"
    assert item["offers"]["price"] == 9
    assert item["offers"]["priceCurrency"] == "USD"
    assert item["offers"]["availability"] == "https://schema.org/InStock"
    assert "nothing physical ships" in item["description"].lower()
    assert "$9" in item["description"] and "$19" in item["description"] and "$39" in item["description"]
    assert "fit-test strip first" in item["description"].lower()
