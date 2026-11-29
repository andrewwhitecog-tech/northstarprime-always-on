"""Playwright & static verification for /games/rich-yn-drift/, /games/, and /rich-yn/ upgrade."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import numpy as np
import pytest
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]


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


def test_drift_static_assets_and_sitemap():
    drift_html = ROOT / "games" / "rich-yn-drift" / "index.html"
    drift_three = ROOT / "games" / "rich-yn-drift" / "three.min.js"
    thumb = ROOT / "games" / "assets" / "thumb_rich_yn_drift.webp"
    assert drift_html.is_file() and drift_three.is_file() and thumb.is_file()
    raw = drift_html.read_text(encoding="utf-8")
    assert "createOscillator" not in raw
    assert raw.count("data:audio/mpeg;base64,") == 6
    assert '<script src="./three.min.js"></script>' in raw
    assert "https://northstarprime.net/games/rich-yn-drift/" in (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "/games/rich-yn-drift/" in (ROOT / "games" / "index.html").read_text(encoding="utf-8")
    rich_html = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")
    assert "/games/rich-yn-drift/" in rich_html
    assert "/assets/holiday_allbrands_20261127/02_rich_yn_winter_gatecode_mockup_1200x900.webp" in rich_html
    assert "https://www.instagram.com/northstarprimenet/reel/DgLiOonPsPJ/" in rich_html


def test_drift_webgl_live_play_and_rich_yn_lightbox(static_site_url, tmp_path):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            channel="chrome",
            headless=True,
            args=[
                "--mute-audio",
                "--use-gl=angle",
                "--use-angle=swiftshader",
                "--enable-unsafe-swiftshader",
                "--enable-webgl",
                "--ignore-gpu-blocklist",
                "--no-sandbox",
            ],
        )
        try:
            # 1. Playable /games/rich-yn-drift/ live 3D WebGL check
            ctx = browser.new_context(viewport={"width": 1280, "height": 720})
            ctx.route(re.compile(r"^https?://(?!127\.0\.0\.1)"), lambda r, _req=None: r.abort())
            page = ctx.new_page()
            errs = []
            page.on("pageerror", lambda e: errs.append(str(e)))
            resp = page.goto(f"{static_site_url}/games/rich-yn-drift/", wait_until="domcontentloaded", timeout=60000)
            assert resp is not None and resp.status == 200
            page.wait_for_function("() => window.__NSP_GAME__ && window.__NSP_GAME__.getState().rafFrames >= 4", timeout=45000)
            page.keyboard.press("Space")
            page.wait_for_function("() => window.__NSP_GAME__.getState().state === 'playing'", timeout=15000)
            f1 = tmp_path / "drift_1.png"
            f2 = tmp_path / "drift_2.png"
            page.screenshot(path=str(f1), animations="disabled", timeout=60000)
            page.keyboard.down("KeyD")
            page.keyboard.down("ShiftLeft")
            rf0 = page.evaluate("() => window.__NSP_GAME__.getState().rafFrames")
            page.wait_for_function("([s]) => window.__NSP_GAME__.getState().rafFrames >= s + 8", arg=[rf0], timeout=45000)
            page.keyboard.up("KeyD")
            page.keyboard.up("ShiftLeft")
            st = page.evaluate("() => window.__NSP_GAME__.getState()")
            page.screenshot(path=str(f2), animations="disabled", timeout=60000)
            assert st["score"] > 0 and st["x"] > 0.3 and st["jsErrors"] == [] and not errs
            a1 = np.asarray(Image.open(f1).convert("RGB"), dtype=np.int16)
            a2 = np.asarray(Image.open(f2).convert("RGB"), dtype=np.int16)
            assert float(np.mean(np.abs(a1 - a2))) > 10.0
            page.close()
            ctx.close()

            # 2. /rich-yn/ lightbox modal + mobile forced-colors check
            ctx2 = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, forced_colors="active")
            ctx2.route(re.compile(r"^https?://(?!127\.0\.0\.1)"), lambda r, _req=None: r.abort())
            p2 = ctx2.new_page()
            errs2 = []
            p2.on("pageerror", lambda e: errs2.append(str(e)))
            r2 = p2.goto(f"{static_site_url}/rich-yn/", wait_until="domcontentloaded", timeout=60000)
            assert r2 is not None and r2.status == 200
            p2.locator(".ryn-zoom-btn").first.click()
            assert p2.locator("#rynLightbox").is_visible()
            p2.keyboard.press("Escape")
            assert not p2.locator("#rynLightbox").is_visible()
            sw = p2.evaluate("() => Math.max(document.documentElement.scrollWidth, document.body.scrollWidth)")
            assert sw <= 390 and not errs2
            p2.close()
            ctx2.close()
        finally:
            browser.close()
