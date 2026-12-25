from __future__ import annotations

import http.server
import json
import re
import socketserver
import threading
from pathlib import Path

import pytest
from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[1]
PAGE_DIR = REPO_ROOT / "cosmic-yule"
INDEX_HTML = PAGE_DIR / "index.html"
CATALOG_JSON = PAGE_DIR / "catalog.json"


def _serve_repo():
    class Handler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(REPO_ROOT), **kwargs)

        def log_message(self, *args):
            pass

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    srv.daemon_threads = True
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    return srv, port


def test_cosmic_yule_static_integrity_and_rule28():
    assert INDEX_HTML.is_file()
    assert CATALOG_JSON.is_file()
    html = INDEX_HTML.read_text(encoding="utf-8")
    data = json.loads(CATALOG_JSON.read_text(encoding="utf-8"))
    items = data["items"]
    assert len(items) == 77, f"Expected 77 live Zazzle items, got {len(items)}"
    assert data["counts"]["ornaments"] == 8
    assert data["counts"]["totes"] == 4
    assert data["counts"]["pillows"] == 4
    assert data["counts"]["blankets"] == 0
    assert data["counts"]["puzzles"] == 3
    assert data["counts"]["aprons"] == 3
    assert data["counts"]["giftbags"] == 3
    assert data["counts"]["stockings"] == 3
    assert data["counts"]["gifttags"] == 3

    # Gallery mode (2026-12-24 fresh start): zero Zazzle links or buy buttons on /cosmic-yule/, /store/, /merch/
    assert data.get("mode") == "gallery_only"
    assert "zazzle" not in html.lower()
    assert "zazzle" not in CATALOG_JSON.read_text(encoding="utf-8").lower()
    for rel in ("cosmic-yule/index.html", "store/index.html", "merch/index.html"):
        page_txt = (REPO_ROOT / rel).read_text(encoding="utf-8")
        assert "zazzle.com" not in page_txt.lower(), f"Hidden Zazzle link still in {rel}"
        assert "77" in page_txt, f"Missing 77 artwork count in {rel}"
    if data["counts"].get("blankets", 0) == 0:
        assert "fleece blankets" not in html.lower(), "Hero must not advertise fleece blankets when count == 0"

    # Rule 28 forbidden legacy strings
    for bad in ("app.northstarprime.net", "Digital_MasterCook", "/support/", "astrology"):
        assert bad.lower() not in html.lower(), f"Forbidden legacy string found: {bad}"

    # Verify every catalog thumbnail exists & zero Zazzle URLs remain
    seen_skus = set()
    for it in items:
        assert it["sku"] not in seen_skus
        seen_skus.add(it["sku"])
        assert "url" not in it, f"Unexpected external shop url on gallery item: {it['sku']}"
        img_p = PAGE_DIR / it["img"]
        assert img_p.is_file(), f"Missing item asset: {img_p}"
        assert img_p.stat().st_size <= 550_000, f"Oversized asset: {img_p}"

    # Verify bespoke hand-painted UI textures exist (Rule 63 / Rule 69)
    for ui_fn in (
        "painted_cosmic_oil_backdrop.jpg",
        "painted_cmdbar_header_frieze.jpg",
        "painted_hardware_instrument_panel.jpg",
        "painted_spectrum_oscilloscope_frame.jpg",
        "painted_analog_gauge_chamber.jpg",
        "painted_stage_cards_backdrop.jpg",
    ):
        assert (PAGE_DIR / "assets" / "ui" / ui_fn).is_file(), f"Missing painted UI plate: {ui_fn}"


@pytest.mark.parametrize("width", [390, 1440])
def test_cosmic_yule_interactive_behavior_and_zero_overflow(width: int):
    srv, port = _serve_repo()
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(headless=True)
            page = browser.new_page(viewport={"width": width, "height": 880})
            page.route("https://**/*", lambda route: route.fulfill(status=200, body=""))
            errors: list[str] = []
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)

            page.goto(f"http://127.0.0.1:{port}/cosmic-yule/", wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(800)

            assert not errors, f"Console/page errors: {errors}"
            overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            assert not overflow, f"Horizontal overflow at {width}px"

            # Check Plate I Holiday Card Folio interaction (pure gallery, zero buy links)
            before_sku = page.locator("#folio-sku").inner_text()
            page.locator(".strip-btn").nth(0).click()
            after_sku = page.locator("#folio-sku").inner_text()
            assert before_sku != after_sku
            assert page.locator("#folio-buy").count() == 0

            # Check Plate II Seamless Wrapping Paper Bench toggle
            before_tag = page.locator("#wrap-tag").inner_text()
            page.locator(".roll-switch").nth(1).click()
            after_tag = page.locator("#wrap-tag").inner_text()
            assert before_tag != after_tag
            assert page.locator("#wrap-buy").count() == 0

            # Check Plate III Collector Specimen Ledger filter + search + loupe update
            page.locator("#ledger-search").fill("krampus")
            rows = page.locator(".ledger-row")
            assert rows.count() >= 1
            rows.first.click()
            assert "krampus" in page.locator("#loupe-title").inner_text().lower()
            assert page.locator("#loupe-buy").count() == 0
            assert page.locator('a[href*="zazzle.com"]').count() == 0

            browser.close()
    finally:
        srv.shutdown()
        srv.server_close()
