"""Regression and Playwright verification tests for 2026-12-09 Public-Facing Overhaul Wave 1:
- `/` (index.html): drop cancelling pure-2D Kickstarter CTA #1 -> /warband/, add Featured Official Drops & Vaults ($0+ to $49)
- `/store/` (store/index.html): add Start Here 6-offer strip, honest Gumroad instant delivery reassurance, and sticky Live Search + Category/Price Filter Bar
- `/links/` (links/index.html): drop cryptic "Signal Directory" H1, drop cancelling KS CTA #1 -> /warband/, add 6 Quick-Jump Category Pills
- `/merch/` (merch/index.html): decouple "RICH YN & Bad Manners Hub" -> "RICH YN Atelier", replace expired Dec 8/Dec 9 Printful cutoffs with evergreen US production wording while preserving US-only shipping/refund fine print.
"""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
CANCELLING_KS = "kickstarter.com/projects/vorathicprocession/refraction-the-five-covenants-occult-sci-fi-skirmish-zine"
REASSURANCE_TEXT = "Digital downloads deliver instantly from Gumroad"


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _Server(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True

    def handle_error(self, request, client_address) -> None:
        pass


@pytest.fixture(scope="module")
def static_url():
    with _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT))) as httpd:
        port = httpd.server_address[1]
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            httpd.shutdown()


def test_wave1_home_static_conversion_and_no_cancelling_ks():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert "\r" not in html
    assert CANCELLING_KS not in html
    assert 'href="/warband/">REFRACTION Tabletop Warband &amp; Free Quickstart' in html
    assert 'id="featured-official-drops"' in html
    assert REASSURANCE_TEXT in html
    for slug in (
        "northstar-2026-free-mega-sampler",
        "vorath-holiday-complete-box-21",
        "tnpdlx",
        "xjprny",
        "ifqgib",
    ):
        assert f"https://andrewcog.gumroad.com/l/{slug}?utm_source=northstarprime.net&amp;utm_medium=home_page" in html
    for m in re.finditer(r'href="(https://andrewcog\.gumroad\.com[^"]*)"', html):
        u = m.group(1)
        assert "utm_source=northstarprime.net" in u and "utm_medium=home_page" in u, u
        assert not re.search(r"utm_(?:source|medium|campaign|content)=[^&\"']*[A-Z]", u), u


def test_wave1_store_static_start_here_filter_utms_and_jsonld():
    html = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert "\r" not in html
    assert 'id="store-start-here"' in html
    assert 'id="store-catalog-filter"' in html
    assert 'id="store-search-input"' in html
    assert 'id="store-filter-count"' in html
    assert 'id="store-filter-clear"' in html
    assert REASSURANCE_TEXT in html
    for fid in (
        "featured-free-mega-sampler",
        "featured-holiday-complete-box",
        "featured-signalgrade-toolkit",
        "featured-freelancer-tax-studio",
        "featured-creator-starter-bundle",
        "featured-all-access-creator-vault",
    ):
        assert f'id="{fid}"' in html

    # 100% of Gumroad anchors on /store/ carry lowercase store_page UTMs
    gumroad_hrefs = re.findall(r'href="(https://andrewcog\.gumroad\.com[^"]*)"', html)
    assert len(gumroad_hrefs) >= 95
    for u in gumroad_hrefs:
        assert "utm_source=northstarprime.net" in u and "utm_medium=store_page" in u, u
        assert not re.search(r"utm_(?:source|medium|campaign|content)=[^&\"']*[A-Z]", u), u

    # JSON-LD ItemList preserved untouched (98 items, sequential positions)
    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    assert item_list["numberOfItems"] == len(item_list["itemListElement"]) == 104
    assert [e["position"] for e in item_list["itemListElement"]] == list(range(1, 105))


def test_wave1_links_static_human_h1_jump_pills_and_no_cancelling_ks():
    html = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
    assert "\r" not in html
    assert CANCELLING_KS not in html
    assert "Signal Directory" not in html
    assert "Signal <span>Directory</span>" not in html
    assert "Thanksgiving" not in html
    assert "analytics" not in html.lower()
    assert "googletagmanager" not in html.lower()
    assert "Watch, Play &amp; Shop Official Releases" in html
    assert 'class="jump-pills"' in html
    for target in (
        "#start-here-heading",
        "#free-kits-heading",
        "#journeys-heading",
        "#flagships-heading",
        "#storefronts-heading",
        "#services-heading",
    ):
        assert f'href="{target}"' in html
        assert f'id="{target[1:]}"' in html
    assert 'href="/warband/"' in html
    assert "andrewwhitecog-tech.itch.io/refraction-five-covenants-quickstart" in html
    assert "https://andrewcog.gumroad.com/l/ifqgib?utm_source=northstarprime.net&amp;utm_medium=links_page" in html
    assert "Digital downloads deliver instantly from Gumroad or itch.io" in html


def test_wave1_merch_static_decoupled_brand_evergreen_shipping_and_meta():
    html = (ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    assert "\r" not in html
    assert "RICH YN &amp; Bad Manners Hub" not in html
    assert 'href="/rich-yn/">RICH YN Atelier</a>' in html
    assert not re.search(r"\bDec(?:ember)?\s*(?:6|8|9)\b", html), "Expired Dec holiday cutoff copy remains on /merch/"
    # Preserve Andrew's exact US-only shipping & refund fine print
    assert "Printed to order; no refunds allowed (US addresses only). Non-US/unshippable orders refunded in full within 48h; misprinted or damaged items replaced or refunded with photo" in html
    assert "Free standard US shipping only (printed to order, no refunds; non-US or unshippable orders refunded in full within 48h, and misprinted or damaged items replaced or refunded with photo)." in html
    # Verify OG/Twitter meta + 100% lowercase UTMs
    for meta in (
        'name="twitter:card" content="summary_large_image"',
        'property="og:title"',
        'property="og:description"',
        'property="og:image" content="https://northstarprime.net/static/og/merch-1376x720.jpg"',
    ):
        assert meta in html
    for m in re.finditer(r'href="(https://(?:andrewcog\.gumroad\.com|www\.zazzle\.com)[^"]*)"', html):
        u = m.group(1)
        assert "utm_source=northstarprime.net" in u and "utm_medium=merch_page" in u, u
        assert not re.search(r"utm_(?:source|medium|campaign|content)=[^&\"']*[A-Z]", u), u


def test_wave1_playwright_store_search_filter_and_all4_viewports(static_url):
    fc_leak_js = """() => {
      const leaks = [];
      for (const el of document.querySelectorAll('a, button, input, select, textarea, .store-filter-panel, .start-here-card, .store-trust-bar, .jump-pills, .trust-note, .drops-reassure')) {
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') continue;
        if (cs.borderImageSource !== 'none' || cs.backgroundImage !== 'none') {
          leaks.push({tag: el.tagName, cls: String(el.className || ''), bi: cs.borderImageSource, bg: cs.backgroundImage});
        }
      }
      return leaks;
    }"""

    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-gpu", "--disable-webgl", "--no-sandbox"],
        )
        try:
            # 1. Interactive live search + category & price filtering on /store/
            ctx = browser.new_context(viewport={"width": 1440, "height": 900})
            ctx.route(
                re.compile(r"^https?://(?!127\.0\.0\.1)"),
                lambda route, _req=None: route.abort(),
            )
            page = ctx.new_page()
            errs: list[str] = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            resp = page.goto(f"{static_url}/store/", wait_until="domcontentloaded", timeout=30000)
            assert resp is not None and resp.status == 200
            page.wait_for_timeout(150)

            initial_txt = page.locator("#store-filter-count").inner_text()
            m_init = re.search(r"Showing (\d+) of (\d+) releases", initial_txt)
            assert m_init, f"Unexpected initial count readout: {initial_txt}"
            total_items = int(m_init.group(2))
            assert total_items >= 115 and int(m_init.group(1)) == total_items

            # Keyword search
            page.fill("#store-search-input", "signalgrade")
            page.wait_for_timeout(80)
            sg_txt = page.locator("#store-filter-count").inner_text()
            m_sg = re.search(r"Showing (\d+) of (\d+) releases", sg_txt)
            assert m_sg and 1 <= int(m_sg.group(1)) <= 4, f"Unexpected signalgrade search count: {sg_txt}"
            assert page.locator("#card-signalgrade-video-mastering-v1-1").is_visible()
            assert page.locator("#store-filter-clear").is_visible()

            # Clear restores full catalog
            page.click("#store-filter-clear")
            page.wait_for_timeout(80)
            assert f"Showing {total_items} of {total_items} releases" in page.locator("#store-filter-count").inner_text()
            assert not page.locator("#store-filter-clear").is_visible()

            # Category filter: stickers
            page.click('.cat-pill[data-cat="stickers"]')
            page.wait_for_timeout(80)
            st_txt = page.locator("#store-filter-count").inner_text()
            m_st = re.search(r"Showing (\d+) of", st_txt)
            assert m_st and int(m_st.group(1)) == 13, f"Expected 13 sticker cards, got {st_txt}"

            # Price tier filter combined: $30+ Vaults inside stickers -> 1 ($36 mega bundle)
            page.click('.price-pill[data-price="30plus"]')
            page.wait_for_timeout(80)
            st30_txt = page.locator("#store-filter-count").inner_text()
            m_st30 = re.search(r"Showing (\d+) of", st30_txt)
            assert m_st30 and int(m_st30.group(1)) == 1, f"Expected 1 $30+ sticker bundle, got {st30_txt}"

            # Reset and check Free ($0+) tier
            page.click("#store-filter-clear")
            page.click('.price-pill[data-price="free"]')
            page.wait_for_timeout(80)
            free_txt = page.locator("#store-filter-count").inner_text()
            m_free = re.search(r"Showing (\d+) of", free_txt)
            assert m_free and int(m_free.group(1)) >= 10, f"Expected >=10 free items, got {free_txt}"
            assert page.locator("#card-wave8-free-mega-sampler").is_visible()

            # Empty state + reset button
            page.fill("#store-search-input", "zzzz_no_such_sku_999")
            page.wait_for_timeout(80)
            assert page.locator("#store-filter-empty").is_visible()
            page.click("#store-empty-reset")
            page.wait_for_timeout(80)
            assert not page.locator("#store-filter-empty").is_visible()
            assert f"Showing {total_items} of {total_items} releases" in page.locator("#store-filter-count").inner_text()

            # Hash shortcut to a filtered-out product reveals, scrolls into view, and works on repeated click
            hero_shortcut = page.locator('a[href="#card-vorath-font-studio-master"]')
            target_card = page.locator("#card-vorath-font-studio-master")
            for attempt in range(2):
                page.click('.cat-pill[data-cat="stickers"]')
                page.wait_for_timeout(80)
                assert not target_card.is_visible(), f"attempt {attempt}: target should be hidden under stickers filter"
                page.evaluate("window.scrollTo(0, 0)")
                hero_shortcut.click()
                page.wait_for_timeout(120)
                assert target_card.is_visible(), f"attempt {attempt}: target should be revealed after shortcut click"
                assert f"Showing {total_items} of {total_items} releases" in page.locator("#store-filter-count").inner_text()
                box = target_card.bounding_box()
                assert box is not None and 0 <= box["y"] < 900, f"attempt {attempt}: target not scrolled into viewport: {box}"

            assert not errs, f"/store/ interactive pageerrors: {errs}"
            ctx.close()

            # 2. Responsive zero-overflow + forced-colors across all 4 overhauled routes
            for vw, vh, fc in [
                (1440, 900, "none"),
                (390, 844, "none"),
                (320, 568, "none"),
                (1280, 800, "active"),
            ]:
                ctx = browser.new_context(viewport={"width": vw, "height": vh}, forced_colors=fc)
                ctx.route(
                    re.compile(r"^https?://(?!127\.0\.0\.1)"),
                    lambda route, _req=None: route.abort(),
                )
                page = ctx.new_page()
                for route in ("/", "/store/", "/links/", "/merch/"):
                    r_errs: list[str] = []
                    page.on("pageerror", lambda e, sink=r_errs: sink.append(str(e)))
                    resp = page.goto(f"{static_url}{route}", wait_until="domcontentloaded", timeout=30000)
                    assert resp is not None and resp.status == 200
                    page.wait_for_timeout(120)
                    sw = page.evaluate(
                        "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                    )
                    assert sw <= vw + 1, f"{route}@{vw}px fc={fc}: scrollWidth={sw}"
                    assert not r_errs, f"{route}@{vw}px pageerrors: {r_errs}"
                    if fc == "active":
                        leaks = page.evaluate(fc_leak_js)
                        assert not leaks, f"{route} forced-colors leaks: {leaks[:4]}"
                ctx.close()
        finally:
            browser.close()
