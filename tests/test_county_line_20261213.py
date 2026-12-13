"""Regression & Playwright verification for /county-line/ IDC Studios landing page."""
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
PDF_PATH = PAGE_DIR / "COUNTY_LINE_COMMERCIAL_PITCH_KIT.pdf"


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


def test_county_line_files_trademark_clean_and_palette():
    assert HTML_PATH.exists(), "county-line/index.html missing"
    assert PDF_PATH.exists() and PDF_PATH.stat().st_size > 50_000, "Pitch Bible PDF missing or empty"
    html = HTML_PATH.read_text(encoding="utf-8")
    low = html.lower()

    # Zero third-party trademarks, local paths, or internal rule numbers
    for bad in (
        "south park", "barbrady", "mephesto", "tenorman", "cartman",
        "mr. hankey", "trent boyett", "damien thorn", "starvin' marvin",
        "marklar", "paramount", "c:\\", "f:\\", "h:\\",
    ):
        assert bad not in low, f"Forbidden token {bad!r} in county-line/index.html"
    assert not re.search(r"\bRule[- ]\d+", html, re.I)

    # Zero forbidden greys/beiges in CSS
    style = html.split("<style>")[1].split("</style>")[0]
    for word in ("gray", "grey", "slate", "beige", "taupe", "khaki", "ecru", "oatmeal", "silver"):
        assert not re.search(rf"\b{word}\b", style, re.I), f"Forbidden CSS color word: {word}"
    for hx in re.findall(r"#([0-9a-fA-F]{6})\b", style):
        r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
        assert not (r == g == b and 20 <= r <= 235), f"Forbidden mid-grey hex: #{hx}"

    # Hand-painted WebP plates exist
    for plate in (
        "painted_cosmic_oil_backdrop.webp",
        "painted_cmdbar_header_frieze.webp",
        "painted_hardware_instrument_panel.webp",
        "painted_stage_cards_backdrop.webp",
        "vorath_signal_eye_crest.webp",
    ):
        assert (PAGE_DIR / "assets" / plate).exists(), f"Missing WebP plate: {plate}"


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
                card_bgs = page.evaluate("() => Array.from(document.querySelectorAll('.cl-card')).map(el => getComputedStyle(el).backgroundColor)")
                assert card_bgs and all("5, 5, 8" in bg for bg in card_bgs), f"Card background overridden by global CSS: {card_bgs[:3]}"

                # Test interactive episode slate filter (all 10 complete scripts ready!)
                page.click("button[data-filter='ready']")
                ready_count = page.locator(".ep-item:visible").count()
                assert ready_count == 10, f"Expected 10 ready scripts, got {ready_count}"
                page.click("button[data-filter='crandall']")
                assert page.locator(".ep-item:visible").count() == 2
                page.click("button[data-filter='all']")
                assert page.locator(".ep-item:visible").count() == 10
                ctx.close()
        finally:
            browser.close()
    assert not errors, f"Console/page errors: {errors}"
