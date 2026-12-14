"""Regression tests for live $49 NorthStar All-Access Creator Tool Vault Bundle (v1.0, ifqgib) on /store/."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
COVER_REL = "static/front/store/northstar-creator-tool-vault-bundle-v1-cover.webp"


def test_creator_tool_vault_card_dom_copy_disclosures_and_utm() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert html.count('id="card-creator-tool-vault-bundle-2026"') == 1
    m = re.search(
        r'<a class="card" id="card-creator-tool-vault-bundle-2026"(.*?)</a>',
        html,
        flags=re.S,
    )
    assert m, "Card #card-creator-tool-vault-bundle-2026 missing"
    card = m.group(0)

    assert (
        'href="https://andrewcog.gumroad.com/l/ifqgib?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"'
        in card
    )
    assert f'src="/{COVER_REL}"' in card
    assert 'width="1280" height="720"' in card
    assert "USD $49" in card
    assert "$80 Value, Save $31 / 38.8%" in card
    assert "224.9 MiB ZIP" in card
    assert "Get the Creator Tool Vault ($49)" in card
    assert "2027 Freelancer Cashflow &amp; Tax Studio ($24)" in card
    assert "NorthStar SignalGrade Video Mastering Toolkit v1.1 ($19)" in card
    assert "VORATH Chromatic Death Metal Font Studio v3 ($19" in card
    assert "SIL OFL 1.1" in card
    assert "VORATH DAST-360 ($9)" in card
    assert "90-Day Winter Arc 2027 Printable PDF ($9)" in card
    assert "No subscriptions." in card
    assert "non-CPA" in card and "non-medical" in card
    assert "AI-assisted code, layout &amp; cover art, disclosed." in card
    assert "24k gold" not in card.lower()


def test_creator_tool_vault_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1280, 720)


def test_creator_tool_vault_jsonld_itemlist_exact_count_and_schema() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries) == 104
    assert [e["position"] for e in entries] == list(range(1, 105))
    urls = [e["item"]["url"] for e in entries]
    assert len(urls) == len(set(urls)), "Duplicate product URLs in JSON-LD ItemList"

    by_url = {e["item"]["url"]: e["item"] for e in entries}
    item = by_url["https://andrewcog.gumroad.com/l/ifqgib"]
    assert item["sku"] == "ifqgib"
    assert item["offers"]["price"] == 49.0
    assert item["offers"]["priceCurrency"] == "USD"
    assert item["image"] == f"https://northstarprime.net/{COVER_REL}"
    assert "SIL OFL 1.1" in item["description"]
    assert "non-CPA" in item["description"] and "non-medical" in item["description"]
    assert "AI-assisted code, layout & cover art, disclosed." in item["description"]
    assert "24k gold" not in item["description"].lower()
