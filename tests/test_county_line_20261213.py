"""Regression & Playwright verification for /county-line/ Free Non-Commercial Parody & Spec Showcase."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import socketserver
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
PAGE_DIR = ROOT / "county-line"
HTML_PATH = PAGE_DIR / "index.html"
PDF_PATH = PAGE_DIR / "COUNTY_LINE_PARODY_SPEC_OVERVIEW.pdf"
SITEMAP_PATH = ROOT / "sitemap.xml"
LINKS_PATH = ROOT / "links" / "index.html"


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class _Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


@pytest.fixture(scope="module")
def static_url():
    srv = _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        srv.shutdown()
        srv.server_close()


def test_county_line_truthfulness_assets_and_palette():
    assert HTML_PATH.exists(), "county-line/index.html missing"
    assert PDF_PATH.exists() and PDF_PATH.stat().st_size > 50_000, "Parody Spec Overview PDF missing or empty"
    assert not (PAGE_DIR / "COUNTY_LINE_COMMERCIAL_PITCH_KIT.pdf").exists(), "Stale commercial PDF still present"
    html = HTML_PATH.read_text(encoding="utf-8")
    low = html.lower()

    # Honest non-commercial parody framing: zero unsupported ownership claims, phantom prices, or third-party comps
    assert "non-commercial" in low and "parody" in low, "Missing clear non-commercial parody notice"
    assert '"@type": "CreativeWork"' in html, "JSON-LD should use CreativeWork (not TVSeries)"
    assert "county-line-og-1344x756.jpg" in html, "Missing dedicated bespoke OG image"
    assert "96-page" in low, "Must report real 96-page Season 1 omnibus count"
    for bad in (
        "100% creator-owned", "clean trademark", "220+ pages", "22-minute",
        "four miles", "store-1376x720.jpg", "andrewcog.gumroad.com",
        "$14 planned", "$5 · $15", "reno 911", "columbo", "venture bros",
        "better call saul", "batman", "mission: impossible", "panera",
        "yelp", "marlon brando", "tubi", "hand-painted",
        "c:\\", "f:\\", "h:\\",
    ):
        assert bad not in low, f"Forbidden stale/unsupported token {bad!r} in county-line/index.html"
    assert not re.search(r"\bRule[- ]\d+", html, re.I)

    # Zero forbidden greys/beiges in CSS
    style = html.split("<style>")[1].split("</style>")[0]
    for word in ("gray", "grey", "slate", "beige", "taupe", "khaki", "ecru", "oatmeal", "silver"):
        assert not re.search(rf"\b{word}\b", style, re.I), f"Forbidden CSS color word: {word}"
    for hx in re.findall(r"#([0-9a-fA-F]{6})\b", style):
        r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
        assert not (r == g == b and 20 <= r <= 235), f"Forbidden mid-grey hex: #{hx}"

    # Dedicated OG image + 4 bespoke WebP show plates + UI chrome plates exist
    for plate in (
        "county-line-og-1344x756.jpg",
        "art_01_ensemble_key_art.webp",
        "art_02_mephesto_ranch.webp",
        "art_03_barbrady_pi_office.webp",
        "art_04_tenorman_war_room.webp",
        "painted_cosmic_oil_backdrop.webp",
        "painted_cmdbar_header_frieze.webp",
        "painted_hardware_instrument_panel.webp",
        "painted_stage_cards_backdrop.webp",
        "vorath_signal_eye_crest.webp",
    ):
        assert (PAGE_DIR / "assets" / plate).exists(), f"Missing asset plate: {plate}"

    # Discoverability: listed in sitemap.xml and /links/index.html
    assert "https://northstarprime.net/county-line/" in SITEMAP_PATH.read_text(encoding="utf-8")
    assert 'href="/county-line/"' in LINKS_PATH.read_text(encoding="utf-8")


def test_county_line_playwright_responsive_and_filters(static_url: str):
    errors: list[str] = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True)
        try:
            for w, h in ((320, 640), (390, 844), (1440, 900)):
                ctx = browser.new_context(viewport={"width": w, "height": h})
                page = ctx.new_page()
                page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
                page.on("console", lambda m: errors.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
                page.route("https://**/*", lambda r: r.abort())

                resp = page.goto(f"{static_url}/county-line/", wait_until="load", timeout=30000)
                assert resp is not None and resp.status == 200
                sw = page.evaluate("() => document.documentElement.scrollWidth")
                assert sw <= w, f"/county-line/ horizontal overflow at {w}px: scrollWidth={sw}"
                broken = page.evaluate("() => Array.from(document.images).filter(i => i.naturalWidth === 0).map(i => i.src)")
                assert not broken, f"/county-line/ broken images: {broken}"
                assert page.locator("img").count() >= 5, "Expected crest + 4 bespoke show art plates"
                card_bgs = page.evaluate("() => Array.from(document.querySelectorAll('.cl-card')).map(el => getComputedStyle(el).backgroundColor)")
                assert card_bgs and all("5, 5, 8" in bg for bg in card_bgs), f"Card background overridden by global CSS: {card_bgs[:3]}"
                hero_box = page.locator(".cl-hero-art").bounding_box()
                assert hero_box is not None and hero_box["width"] >= min(w - 90, 420), f"Hero art squeezed at {w}px: {hero_box}"

                # Test interactive episode slate filter
                page.click("button[data-filter='ready']")
                assert page.locator(".ep-item:visible").count() == 10
                page.click("button[data-filter='crandall']")
                assert page.locator(".ep-item:visible").count() == 2
                page.click("button[data-filter='vane']")
                assert page.locator(".ep-item:visible").count() == 2
                page.click("button[data-filter='vance']")
                assert page.locator(".ep-item:visible").count() == 2
                page.click("button[data-filter='all']")
                assert page.locator(".ep-item:visible").count() == 10
                ctx.close()
        finally:
            browser.close()
    assert not errors, f"Console/page errors: {errors}"
