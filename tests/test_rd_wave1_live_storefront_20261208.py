"""Verify live Wave-1 R&D winners wired on /store/: RD-PRD-01 ($24 Gumroad) & RD-PUB-01 ($11.99 Amazon KDP)."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]


def test_store_wires_live_tax_studio_and_winter_arc_logbook() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")

    # Visible cards with exact live URLs, UTMs, prices, AI lines, and honest disclosures
    tax_m = re.search(r'<a class="card" id="card-freelancer-cashflow-2027".*?</a>', html, re.S)
    assert tax_m is not None
    tax_card = tax_m.group(0)
    assert 'href="https://andrewcog.gumroad.com/l/xjprny?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"' in tax_card
    assert "USD $24" in tax_card
    assert "$192,300" in tax_card
    assert "not tax or accounting advice" in tax_card
    assert "AI-assisted code" in tax_card and "AI-generated cover art" in tax_card
    assert "24K gold" not in tax_card

    arc_m = re.search(r'<a class="card" id="card-winter-arc-logbook-2027".*?</a>', html, re.S)
    assert arc_m is not None
    arc_card = arc_m.group(0)
    assert 'href="https://www.amazon.com/dp/B0HV6Z8Y1C"' in arc_card
    assert "USD $11.99" in arc_card
    assert "non-medical" in arc_card
    assert "AI-generated cover art" in arc_card and "AI-assisted layout" in arc_card
    assert "24K gold" not in arc_card
    assert "gold-toned" in arc_card

    # Cover WebP assets exist at exact 1280x720
    for rel in (
        "static/front/store/freelancer-cashflow-tax-studio-2027-cover.webp",
        "static/front/store/winter-arc-90day-logbook-2027-cover.webp",
    ):
        p = REPO_ROOT / rel
        assert p.is_file(), f"Missing cover: {rel}"
        with Image.open(p) as im:
            assert im.size == (1280, 720), f"{rel} size={im.size}"

    # JSON-LD ItemList matches count and includes both SKUs at exact prices
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    assert item_list["numberOfItems"] == len(item_list["itemListElement"])
    by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}

    tax = by_url["https://andrewcog.gumroad.com/l/xjprny"]
    assert tax["sku"] == "xjprny"
    assert tax["offers"]["price"] == 24.0
    assert "AI-assisted code" in tax["description"]

    kdp = by_url["https://www.amazon.com/dp/B0HV6Z8Y1C"]
    assert kdp["sku"] == "B0HV6Z8Y1C"
    assert kdp["offers"]["price"] == 11.99
    assert "AI-generated cover art" in kdp["description"]
