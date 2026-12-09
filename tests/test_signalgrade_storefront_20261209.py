"""Regression tests for live $19 NorthStar SignalGrade Video Mastering Toolkit (v1.1, tnpdlx) on /store/."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
COVER_REL = "static/front/store/signalgrade-video-mastering-v1-1-cover.webp"


def test_signalgrade_card_dom_copy_disclosures_and_utm() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert html.count('id="card-signalgrade-video-mastering-v1-1"') == 1
    m = re.search(
        r'<a class="card" id="card-signalgrade-video-mastering-v1-1"(.*?)</a>',
        html,
        flags=re.S,
    )
    assert m, "Card #card-signalgrade-video-mastering-v1-1 missing"
    card = m.group(0)

    assert (
        'href="https://andrewcog.gumroad.com/l/tnpdlx?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"'
        in card
    )
    assert f'src="/{COVER_REL}"' in card
    assert 'width="1280" height="720"' in card
    assert "USD $19" in card
    assert "Get SignalGrade Toolkit ($19)" in card
    assert "AI-assisted code" in card and "AI-generated cover art" in card and "disclosed" in card
    assert "24K gold" not in card.lower()


def test_signalgrade_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1280, 720)


def test_signalgrade_jsonld_itemlist_count_uniqueness_and_schema() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries)
    assert len(entries) >= 86
    assert [e["position"] for e in entries] == list(range(1, len(entries) + 1))
    urls = [e["item"]["url"] for e in entries]
    assert len(urls) == len(set(urls)), "Duplicate product URLs in JSON-LD ItemList"

    by_url = {e["item"]["url"]: e["item"] for e in entries}
    item = by_url["https://andrewcog.gumroad.com/l/tnpdlx"]
    assert item["sku"] == "tnpdlx"
    assert item["offers"]["price"] == 19.0
    assert item["offers"]["priceCurrency"] == "USD"
    assert item["image"] == f"https://northstarprime.net/{COVER_REL}"
    assert "AI-assisted code" in item["description"]
