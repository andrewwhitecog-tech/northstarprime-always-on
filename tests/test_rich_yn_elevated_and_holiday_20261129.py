"""Static & Playwright visual/a11y verification for /rich-yn/#elevated-streetwear-capsule and #holiday-festive-streetwear."""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import threading

import pytest
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

ELEVATED_WEBPS = [
    f"ryn-es-0{i}_" for i in range(1, 9)
]
HOLIDAY_WEBPS = [
    f"ryn-hol-0{i}_" for i in range(1, 8)
]


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _ThreadedServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


@pytest.fixture(scope="module")
def static_site_url():
    handler = functools.partial(_QuietHandler, directory=str(ROOT))
    with _ThreadedServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        threading.Thread(target=httpd.serve_forever, daemon=True).start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            httpd.shutdown()


def test_elevated_and_holiday_capsules_assets_and_markup():
    html_text = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")
    assert 'id="elevated-streetwear-capsule"' in html_text
    assert 'id="holiday-festive-streetwear"' in html_text

    es_files = sorted((ROOT / "assets" / "rich_yn_elevated_20261129").glob("*.webp"))
    hol_files = sorted((ROOT / "assets" / "rich_yn_holiday_20261129").glob("*.webp"))
    assert len(es_files) == 8
    assert len(hol_files) == 11

    for fp in es_files + hol_files:
        assert fp.stat().st_size <= 220_000, f"Oversized webp: {fp}"
        with Image.open(fp) as im:
            assert im.size == (1200, 900)
        assert fp.name in html_text


@pytest.mark.parametrize("vp", [{"width": 1280, "height": 800}, {"width": 390, "height": 844}, {"width": 320, "height": 740}])
def test_elevated_and_holiday_render_zero_overflow(static_site_url, vp):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            ctx = browser.new_context(viewport=vp, forced_colors="active" if vp["width"] == 320 else "none")
            ctx.route(re.compile(r"^https?://(?!127\.0\.0\.1)"), lambda r, _req=None: r.abort())
            page = ctx.new_page()
            errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            resp = page.goto(f"{static_site_url}/rich-yn/#elevated-streetwear-capsule", wait_until="load", timeout=60000)
            assert resp is not None and resp.status == 200

            for sel, expected_n in (
                ("#elevated-streetwear-capsule img", 8),
                ("#holiday-festive-streetwear img", 11),
            ):
                imgs = page.locator(sel)
                assert imgs.count() == expected_n
                for idx in range(expected_n):
                    imgs.nth(idx).scroll_into_view_if_needed()
                page.wait_for_function(
                    f"() => Array.from(document.querySelectorAll({json.dumps(sel)})).every(i => i.complete && i.naturalWidth === 1200 && i.naturalHeight === 900)",
                    timeout=30000,
                )

            sw = page.evaluate("() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)")
            assert sw <= vp["width"] and not errs

            page.locator("#holiday-festive-streetwear .ryn-zoom-btn").first.click()
            assert page.locator("#rynLightbox").is_visible()
            page.keyboard.press("Escape")
            assert not page.locator("#rynLightbox").is_visible()
            ctx.close()
        finally:
            browser.close()
