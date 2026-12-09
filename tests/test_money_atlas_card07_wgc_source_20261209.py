"""Regression tests for Money Atlas Card 07 World Gold Council (end-2024) source fix & 200 DPI deck sheet label."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import fitz
import pytest
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
MA = ROOT / "money-atlas"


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


def test_money_atlas_gold_wgc_citation_across_html_and_pdfs():
    atlas_html = (MA / "atlas.html").read_text(encoding="utf-8")
    assert "\r" not in atlas_html
    assert "88%" not in atlas_html
    assert "eternal savings" not in atlas_html.lower()
    assert "World Gold Council (end-2024)" in atlas_html
    assert "216,265 tonnes" in atlas_html
    assert "use: 15, trust: 85" in atlas_html

    # Mini-Book PDF (10 pages) page 3 matches World Gold Council end-2024 breakdown
    mini_pdf = MA / "downloads" / "THE_MONEY_ATLAS_ALL_AGES_MINI_BOOK.pdf"
    assert mini_pdf.is_file()
    with fitz.open(str(mini_pdf)) as doc:
        assert len(doc) == 10
        p3 = doc[2].get_text()
        assert "88%" not in p3
        assert "eternal savings" not in p3.lower()
        assert "216,265 tonnes" in p3
        assert "World Gold Council" in p3
        assert "WORLD GOLD COUNCIL (END-2024)" in p3

    # Flashcards PDF (8 pages, US Letter Landscape 11"x8.5" = 792x612 pt, embedded 200 DPI images = 2200x1700)
    fc_pdf = MA / "downloads" / "THE_MONEY_ATLAS_24_FLASHCARDS.pdf"
    assert fc_pdf.is_file()
    with fitz.open(str(fc_pdf)) as doc:
        assert len(doc) == 8
        imgs = doc[0].get_images(full=True)
        assert imgs, "Expected raster page image in 200 DPI flashcards PDF"
        xref = imgs[0][0]
        base = doc.extract_image(xref)
        assert (base["width"], base["height"]) == (2200, 1700), f"Expected 200 DPI 2200x1700, got {(base['width'], base['height'])}"

    # WebPs match exact showcase & card dimensions
    with Image.open(MA / "cards" / "card_07_back.webp") as im:
        assert im.format == "WEBP" and im.size == (513, 675)
    with Image.open(MA / "assets" / "08_collector_deck.webp") as im:
        assert im.format == "WEBP" and im.size == (1600, 1182)


def test_money_atlas_playwright_materials_tab_and_cards_render(static_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-gpu", "--disable-webgl", "--no-sandbox"],
        )
        try:
            ctx = browser.new_context(viewport={"width": 1280, "height": 800})
            ctx.route(
                re.compile(r"^https?://(?!127\.0\.0\.1)"),
                lambda route, _req=None: route.abort(),
            )
            page = ctx.new_page()
            errs: list[str] = []
            page.on("pageerror", lambda e: errs.append(str(e)))

            resp = page.goto(f"{static_url}/money-atlas/atlas.html", wait_until="domcontentloaded", timeout=25000)
            assert resp is not None and resp.status == 200
            page.click('button[data-tab="materials"]')
            page.wait_for_timeout(120)
            stage_txt = page.locator("#stage").inner_text()
            assert "World Gold Council (end-2024)" in stage_txt
            assert "216,265 tonnes" in stage_txt
            assert "88%" not in stage_txt
            assert "eternal savings" not in stage_txt.lower()

            resp2 = page.goto(f"{static_url}/money-atlas/", wait_until="load", timeout=25000)
            assert resp2 is not None and resp2.status == 200
            page.wait_for_timeout(150)
            deck_ok = page.evaluate(
                """async () => {
                    const im = document.querySelector('img[src*="08_collector_deck.webp"]');
                    if (!im) return false;
                    im.loading = 'eager';
                    im.scrollIntoView({behavior: 'instant'});
                    if (!im.complete) {
                        await new Promise(r => { im.onload = r; im.onerror = r; setTimeout(r, 5000); });
                    }
                    return im.naturalWidth === 1600 && im.naturalHeight === 1182;
                }"""
            )
            assert deck_ok
            assert not errs, f"Page errors: {errs}"
            ctx.close()
        finally:
            browser.close()
