"""Verify live Wave-1 R&D winners wired on /store/: RD-PRD-01 ($24 Gumroad) & RD-PUB-01 ($11.99 Amazon KDP)."""
from __future__ import annotations

import json
import re
from pathlib import Path
from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]


def test_store_wires_live_tax_studio_and_winter_arc_logbook() -> None:
    html = (REPO_ROOT / "store" / "index.html").read_text(encoding="utf-8")

    # Visible cards with exact live URLs, UTMs, prices, and honest disclosures
    assert 'id="card-freelancer-cashflow-2027"' in html
    assert 'href="https://andrewcog.gumroad.com/l/xjprny?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=storefront_2026"' in html
    assert "$192,300" in html
    assert "not tax or accounting advice" in html

    assert 'id="card-winter-arc-logbook-2027"' in html
    assert 'href="https://www.amazon.com/dp/B0HV6Z8Y1C"' in html
    assert "$11.99" in html
    assert "non-medical" in html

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

    kdp = by_url["https://www.amazon.com/dp/B0HV6Z8Y1C"]
    assert kdp["sku"] == "B0HV6Z8Y1C"
    assert kdp["offers"]["price"] == 11.99
