"""Regression tests for live $19 Local AI Workstation Field Guide Companion (ahfns) + tightened ifqgib alt text on /store/."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
COVER_REL = "static/front/store/local-ai-workstation-field-guide-companion-v1-cover.webp"


def test_local_ai_guide_card_dom_copy_disclosures_and_utm() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert html.count('id="card-local-ai-workstation-field-guide-2026"') == 1
    m = re.search(
        r'<a class="card" id="card-local-ai-workstation-field-guide-2026"(.*?)</a>',
        html,
        flags=re.S,
    )
    assert m, "Card #card-local-ai-workstation-field-guide-2026 missing"
    card = m.group(0)

    assert (
        'href="https://andrewcog.gumroad.com/l/ahfns?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"'
        in card
    )
    assert f'src="/{COVER_REL}"' in card
    assert 'width="1280" height="720"' in card
    assert "USD $19" in card
    assert "140p Printable PDF + 3 Stdlib Python CLIs (356 KiB ZIP)" in card
    assert "vram_budget_calc.py" in card
    assert "gpu_lease_lock.py" in card
    assert "sha256_manifest_guard.py" in card
    assert "Get Local AI Field Guide Kit ($19)" in card
    assert "AI-assisted drafting, layout automation &amp; 3D cover artwork, independently tested and disclosed." in card
    assert "24k gold" not in card.lower()


def test_ifqgib_vault_cover_alt_text_matches_four_crystals_art() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    m = re.search(
        r'<a class="card" id="card-creator-tool-vault-bundle-2026"(.*?)</a>',
        html,
        flags=re.S,
    )
    assert m, "Card #card-creator-tool-vault-bundle-2026 missing"
    card = m.group(0)
    assert "four glowing faceted crystals" in card
    assert "floating creator tools" not in card
    assert "rainbow crystal prism eye" not in card


def test_local_ai_guide_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1280, 720)


def test_local_ai_guide_jsonld_itemlist_exact_count_and_schema() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries) == 103
    assert [e["position"] for e in entries] == list(range(1, 104))
    urls = [e["item"]["url"] for e in entries]
    assert len(urls) == len(set(urls)), "Duplicate product URLs in JSON-LD ItemList"

    by_url = {e["item"]["url"]: e["item"] for e in entries}
    item = by_url["https://andrewcog.gumroad.com/l/ahfns"]
    assert item["sku"] == "ahfns"
    assert item["offers"]["price"] == 19.0
    assert item["offers"]["priceCurrency"] == "USD"
    assert item["image"] == f"https://northstarprime.net/{COVER_REL}"
    assert "vram_budget_calc.py" in item["description"]
    assert "AI-assisted drafting" in item["description"]
    assert "24k gold" not in item["description"].lower()
