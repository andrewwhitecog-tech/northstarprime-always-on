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

# The second shop-wipe PR emptied the list of pages that were still to be cleaned. It must stay empty.
STILL_TO_CLEAN: set[str] = set()

# Shop windows that now show the same short closed page (noindex), at their old address.
CLOSED_PAGES = (
    "3d-prints/", "chromatic/", "merch/", "merch/wave2-drop/", "stream-overlays/",
    "stickerforge/comedy-vault/", "stickerforge/i-love-mom/", "founders/",
)
POD_HOSTS = re.compile(r"(?:zazzle|printful|redbubble)\.com|etsy\.com|buy\.stripe\.com", re.I)
SHOP_LINK = re.compile(
    r'href="(?:https?://(?:www\.)?northstarprime\.net)?/(?:store|shop|chromatic|merch|3d-prints|stream-overlays)(?:/[^"#?]*)?(?:[?#][^"]*)?"'
    r'|href="(?:https?://(?:www\.)?northstarprime\.net)?/stickerforge/(?:comedy-vault|i-love-mom)/?[^"]*"',
    re.I,
)


def _site_files():
    for path in ROOT.rglob("*"):
        if (
            path.suffix.lower() in {".html", ".txt", ".xml", ".json"}
            and ".git" not in path.parts and "node_modules" not in path.parts
            and path.relative_to(ROOT).parts[0] not in {"tests", "tools", "output"}
        ):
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


def test_ckd_kitchen_keeps_the_free_renalwise_printable_link():
    page = (ROOT / "ckd-kitchen/index.html").read_text(encoding="utf-8")
    assert "andrewcog.gumroad.com/l/hfpzxt" in page, "the free RENALWISE printable link is missing from /ckd-kitchen/"
    assert "Free RENALWISE Printable Bundle" in page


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


def _closed_or_stub(rel: str, text: str) -> bool:
    if rel == "store/index.html" or rel.startswith(CLOSED_PAGES):
        return True
    return 'http-equiv="refresh"' in text[:3000]


def test_the_exempt_list_stays_empty():
    assert not STILL_TO_CLEAN


def test_no_print_on_demand_or_marketplace_buy_links():
    offenders = {}
    for path in _site_files():
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="ignore")
        hits = sorted({m.group(0).lower() for m in POD_HOSTS.finditer(text)})
        if hits:
            offenders[rel] = hits
    assert not offenders, "Zazzle/Printful/Redbubble/Etsy/Stripe-link buy links on the site: " + json.dumps(offenders, indent=1)


def test_no_menu_or_button_leads_into_the_closed_shop():
    offenders = {}
    for path in _site_files():
        if path.suffix.lower() != ".html":
            continue
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="ignore")
        if _closed_or_stub(rel, text):
            continue
        hits = sorted({m.group(0) for m in SHOP_LINK.finditer(text)})
        if hits:
            offenders[rel] = hits
    assert not offenders, "Links into the closed shop: " + json.dumps(offenders, indent=1)


def test_closed_pages_are_short_and_noindex():
    for rel in CLOSED_PAGES:
        html = (ROOT / rel / "index.html").read_text(encoding="utf-8")
        assert "The shop is closed." in html, rel
        assert 'content="noindex,follow"' in html, rel
        assert f'<link rel="canonical" href="https://northstarprime.net/{rel}">' in html, rel
        assert "gumroad" not in html.lower() and "Product" not in html, rel
        assert len(html) < 8000, rel


def test_closed_pages_are_not_in_the_sitemap():
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    for rel in CLOSED_PAGES:
        assert f"<loc>https://northstarprime.net/{rel}</loc>" not in sitemap, rel


def _nonzero_prices(node, found):
    if isinstance(node, dict):
        for key, value in node.items():
            if key == "price" and str(value).strip() not in {"", "0", "0.0", "0.00"}:
                found.append(str(value))
            _nonzero_prices(value, found)
    elif isinstance(node, list):
        for value in node:
            _nonzero_prices(value, found)


def test_no_page_carries_a_priced_offer_in_its_data():
    """Free offers (price 0) are fine. Priced ones are only allowed for services Andrew sells by hand (/hire/)."""
    offenders = {}
    for path in _site_files():
        if path.suffix.lower() != ".html":
            continue
        rel = path.relative_to(ROOT).as_posix()
        if rel.startswith("hire/") or re.match(r"[a-z]{2}/hire/", rel):
            continue
        text = path.read_text(encoding="utf-8", errors="ignore")
        for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', text, re.S):
            try:
                data = json.loads(m.group(1))
            except ValueError:
                continue
            found: list[str] = []
            _nonzero_prices(data, found)
            if found:
                offenders[rel] = found[:5]
    assert not offenders, "Priced JSON-LD offers still on: " + json.dumps(offenders, indent=1)
