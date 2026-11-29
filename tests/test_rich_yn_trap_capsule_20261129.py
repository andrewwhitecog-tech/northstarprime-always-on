"""Static & Playwright visual/a11y verification for /rich-yn/#trap-cartoons-capsule."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import pytest
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

CAPSULE_WEBPS = [
    ("01_ryn_tc_y2k_divas_poster_1200x900.webp", "RYN-TC-01"),
    ("02_ryn_tc_red_serpent_poster_1200x900.webp", "RYN-TC-02"),
    ("03_ryn_tc_subway_duo_tote_1200x900.webp", "RYN-TC-03"),
    ("04_ryn_tc_vorath_vault_hoodie_1200x900.webp", "RYN-TC-04"),
    ("05_ryn_tc_heeler_penthouse_tee_1200x900.webp", "RYN-TC-05"),
    ("06_ryn_tc_beaver_bullion_deskmat_1200x900.webp", "RYN-TC-06"),
    ("07_ryn_tc_ogre_emerald_hoodie_1200x900.webp", "RYN-TC-07"),
    ("08_ryn_tc_rabbit_studio_tee_1200x900.webp", "RYN-TC-08"),
    ("09_ryn_tc_skelly_portal_laptop_slap_1200x900.webp", "RYN-TC-09"),
    ("10_ryn_tc_double_jeez_poster_1200x900.webp", "RYN-TC-10"),
    ("10_ryn_tc_double_jeez_hoodie_1200x900.webp", "RYN-TC-10"),
    ("10_ryn_tc_double_jeez_laptop_slap_1200x900.webp", "RYN-TC-10"),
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


def test_trap_cartoons_capsule_assets_and_markup():
    html_text = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")
    assert 'id="trap-cartoons-capsule"' in html_text
    asset_dir = ROOT / "assets" / "rich_yn_trap_20261129"
    for name, code in CAPSULE_WEBPS:
        fp = asset_dir / name
        assert fp.is_file() and fp.stat().st_size <= 220_000
        with Image.open(fp) as im:
            assert im.size == (1200, 900)
        assert f"/assets/rich_yn_trap_20261129/{name}" in html_text
        assert code in html_text


@pytest.mark.parametrize("vp", [{"width": 1280, "height": 800}, {"width": 390, "height": 844}, {"width": 320, "height": 740}])
def test_rich_yn_trap_capsule_renders_clean_zero_overflow(static_site_url, vp):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            ctx = browser.new_context(viewport=vp, forced_colors="active" if vp["width"] == 320 else "none")
            ctx.route(re.compile(r"^https?://(?!127\.0\.0\.1)"), lambda r, _req=None: r.abort())
            page = ctx.new_page()
            errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            resp = page.goto(f"{static_site_url}/rich-yn/#trap-cartoons-capsule", wait_until="load", timeout=60000)
            assert resp is not None and resp.status == 200
            cards = page.locator("#trap-cartoons-capsule img")
            assert cards.count() == 12
            for idx in range(12):
                cards.nth(idx).scroll_into_view_if_needed()
            page.wait_for_function(
                "() => Array.from(document.querySelectorAll('#trap-cartoons-capsule img')).every(i => i.complete && i.naturalWidth === 1200 && i.naturalHeight === 900)",
                timeout=30000,
            )
            sw = page.evaluate("() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)")
            assert sw <= vp["width"] and not errs
            page.locator("#trap-cartoons-capsule .ryn-zoom-btn").last.click()
            assert page.locator("#rynLightbox").is_visible()
            page.keyboard.press("Escape")
            assert not page.locator("#rynLightbox").is_visible()
            ctx.close()
        finally:
            browser.close()
