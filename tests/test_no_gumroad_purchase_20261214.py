"""The shop is closed (Andrew, 2026-12-14: "wipe it clean").

One clear rule for the whole site: no page offers a Gumroad purchase.
The only Gumroad link allowed is the free RENALWISE health printable (product id hfpzxt),
and only on the health pages. /store/ is a short "the shop is closed" page.
"""
from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
FREE_HEALTH_ID = "hfpzxt"
HEALTH_PAGES = ("ckd-kitchen/", "health/", "brand/renalwise/", "press/renalshield-mastercook/")
GUMROAD_PRODUCT = re.compile(r"gumroad\.com/l/([A-Za-z0-9_-]+)", re.I)

# Pages still to be cleaned in the second shop-wipe PR. This list only ever shrinks; the second PR empties it.
STILL_TO_CLEAN: set[str] = {
    "3d-prints/index.html",
    "acid-voxel-halloween/index.html",
    "brick-alchemy/index.html",
    "brick-alchemy/studio/index.html",
    "chromatic/index.html",
    "chronicle-of-all-time/index.html",
    "ckd-kitchen/index.html",
    "coloring-studio/index.html",
    "comics/index.html",
    "community/index.html",
    "education/index.html",
    "idc-programming/index.html",
    "idr/index.html",
    "index.html",
    "literature/index.html",
    "little-light-library/index.html",
    "merch/index.html",
    "oracle/index.html",
    "play/index.html",
    "rich-yn/index.html",
    "sacred-worlds/index.html",
    "stickerforge/comedy-vault/index.html",
    "stickerforge/crucifix/biker-regal-v02/index.html",
    "stickerforge/crucifix/biker-regal/index.html",
    "stickerforge/crucifix/holiday-pride/index.html",
    "stickerforge/crucifix/index.html",
    "stickerforge/crucifix/neon-blacklight/index.html",
    "stickerforge/crucifix/precious-materials/index.html",
    "stickerforge/crucifix/robot-ai/index.html",
    "stickerforge/crucifix/shrimp-messiah/index.html",
    "stickerforge/crucifix/solstice-originals/index.html",
    "stickerforge/crucifix/stained-glass-student-faith/index.html",
    "stickerforge/crucifix/visionary-symbols/index.html",
    "stickerforge/i-love-mom/index.html",
    "stickers/index.html",
    "stream-overlays/index.html",
    "tarot/index.html",
    "unc-v/index.html",
    "vorath2028/index.html",
    "watch/index.html",
}


def _site_files():
    for path in ROOT.rglob("*"):
        if path.suffix.lower() in {".html", ".txt", ".xml"} and ".git" not in path.parts and "node_modules" not in path.parts:
            yield path


def test_no_page_offers_a_gumroad_purchase_except_the_free_health_printable():
    offenders = {}
    for path in _site_files():
        rel = path.relative_to(ROOT).as_posix()
        if rel in STILL_TO_CLEAN:
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        for product in GUMROAD_PRODUCT.findall(text):
            if product == FREE_HEALTH_ID and rel.startswith(HEALTH_PAGES):
                continue
            offenders.setdefault(rel, set()).add(product)
    assert not offenders, "Gumroad purchase links still on the site: " + json.dumps({k: sorted(v) for k, v in offenders.items()}, indent=1)


def test_links_page_opens_with_the_kickstarter_and_the_gift_anchor_still_exists():
    links = (ROOT / "links/index.html").read_text(encoding="utf-8")
    first = links.split('id="start-here-heading"', 1)[1]
    hrefs = re.findall(r'<a class="link [^>]*href="([^"]+)"', first)
    assert hrefs[0].startswith("https://www.kickstarter.com/projects/vorathicprocession/refraction-")
    # The frozen home page still links to /store/#store-gift-shelf, so the closed page has to keep that anchor.
    assert 'id="store-gift-shelf"' in (ROOT / "store/index.html").read_text(encoding="utf-8")


def test_store_is_one_short_closed_page():
    html = (ROOT / "store/index.html").read_text(encoding="utf-8")
    assert "The shop is closed." in html
    for gone in ("ItemList", "numberOfItems", "store-filter", "store-search-input", "card-", "gumroad", "Buy ", "Product"):
        assert gone not in html, f"/store/ still carries {gone!r}"
    for link in ('href="/arcade/"', "kickstarter.com/projects/vorathicprocession/", 'href="/music/"', 'href="/hire/"'):
        assert link in html, f"/store/ lost its open link {link}"
    assert html.count("<h1") == 1
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        assert json.loads(m.group(1))["@type"] == "WebPage"
    assert len(html) < 8000, "/store/ must stay short"
