"""Phones: stickers and the buy button share the first screen of /stickerforge/comedy-vault/."""
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


@pytest.mark.parametrize("width,height,columns", [(390, 844, 2), (320, 640, 1)])
def test_phone_first_screen_sells(width, height, columns):
    sync_api = pytest.importorskip("playwright.sync_api")
    with sync_api.sync_playwright() as pw:
        browser = pw.chromium.launch()
        try:
            page = browser.new_page(viewport={"width": width, "height": height})
            page.route("http://vault.test/**", lambda r: _serve(r))
            page.goto("http://vault.test/stickerforge/comedy-vault/index.html", wait_until="domcontentloaded")
            m = page.evaluate("""() => ({
                buy: document.querySelector('.hero-cta a').getBoundingClientRect().bottom,
                art: document.querySelector('.hero-media img').getBoundingClientRect().top,
                columns: getComputedStyle(document.querySelector('.sticker-grid')).gridTemplateColumns.split(' ').length,
                sideways: document.documentElement.scrollWidth - innerWidth })""")
            assert 0 < m["art"] < m["buy"] <= height
            assert m["columns"] == columns and m["sideways"] <= 0
        finally:
            browser.close()


def _serve(route):
    path = ROOT / route.request.url.split("vault.test/", 1)[1].split("?")[0]
    route.fulfill(path=str(path)) if path.is_file() else route.fulfill(status=404, body="")
