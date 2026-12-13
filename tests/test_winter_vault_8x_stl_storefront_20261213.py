"""Storefront tests for VORATH Winter Vault 8x STL card & JSON-LD entry 97."""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
PRODUCT_URL = "https://andrewcog.gumroad.com/l/vorath-winter-vault-8x-stl"
COVER_REL = "static/front/store/vorath-winter-vault-8x-cover.webp"


def test_winter_vault_8x_card_in_maker_tools_shelf_and_plain_disclosures() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert "\r" not in html

    shelf_m = re.search(
        r'<section[^>]*id="maker-tools"[^>]*aria-labelledby="maker-tools-heading"[^>]*>(.*?)</section>',
        html,
        re.S,
    )
    assert shelf_m, "Missing #maker-tools shelf with maker-tools-heading"
    shelf_html = shelf_m.group(1)

    assert html.count('id="card-vorath-winter-vault-8x-stl"') == 1
    assert 'id="card-vorath-winter-vault-8x-stl"' in shelf_html

    card_m = re.search(
        r'<a class="card" id="card-vorath-winter-vault-8x-stl"(.*?)</a>',
        shelf_html,
        re.S,
    )
    assert card_m, "Card #card-vorath-winter-vault-8x-stl not found inside #maker-tools"
    card = card_m.group(1)

    assert (
        f'href="{PRODUCT_URL}?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"'
        in card
    )
    assert f'src="/{COVER_REL}"' in card
    assert 'class="hero-art fourthree"' in card
    assert 'width="1200" height="900"' in card
    assert "$24" in card

    low = card.lower()
    assert "digital download only" in low and "no physical print ships" in low
    assert "rendered example finishes" in low
    assert "meshy" in low and "not yet test-printed" in low
    assert "cc by 4.0" in low


def test_winter_vault_8x_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1200, 900)


def test_winter_vault_8x_jsonld_itemlist_position_97() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries) >= 97
    assert [e["position"] for e in entries] == list(range(1, len(entries) + 1))
    urls = [e["item"]["url"] for e in entries]
    assert len(urls) == len(set(urls)), "Duplicate product URLs in JSON-LD ItemList"

    matches = [e for e in entries if e["item"]["url"] == PRODUCT_URL]
    assert len(matches) == 1, f"Expected exactly 1 ItemList entry for {PRODUCT_URL}"
    e97 = matches[0]
    assert e97["position"] >= 1
    item = e97["item"]
    assert item["url"] == PRODUCT_URL
    assert item["image"] == f"https://northstarprime.net/{COVER_REL}"
    assert item["sku"] == "adfbkj"
    assert item["offers"]["price"] == 24
    assert item["offers"]["priceCurrency"] == "USD"
    assert item["offers"]["availability"] == "https://schema.org/InStock"
    low_d = item["description"].lower()
    assert "digital download only" in low_d and "no physical print ships" in low_d
    assert "rendered example finishes" in low_d
    assert "cc by 4.0" in low_d
