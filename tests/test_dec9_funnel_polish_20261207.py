"""Regression tests for 2026-12-07 Dec-9 funnel polish (/rich-yn/ 320px zero-overflow + /minecraft-commissions/ live server tour bridge)."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]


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


def test_rich_yn_and_mc_commissions_static_markers():
    ry = (ROOT / "rich-yn" / "index.html").read_text(encoding="utf-8")
    assert "white-space:normal" in ry and "max-width:100%" in ry
    assert "w2-pill" in ry

    mc = (ROOT / "minecraft-commissions" / "index.html").read_text(encoding="utf-8")
    assert not re.search(r"[\U00010000-\U0010ffff]", mc), "Zero emojis allowed"
    assert "play.northstarprime.net" in mc
    assert 'id="live-showcase-tour"' in mc
    assert 'id="copy-mc-ip-btn"' in mc
    assert "nsp-ag-16routes-lit-cosmos-merch-family-fc-20261119" in mc


def test_rich_yn_and_mc_commissions_zero_overflow_all_viewports_and_forced_colors(static_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-gpu", "--disable-webgl", "--no-sandbox"],
        )
        try:
            for vw, vh, fc in [(1440, 900, "none"), (390, 844, "none"), (320, 568, "none"), (1280, 800, "active")]:
                ctx = browser.new_context(viewport={"width": vw, "height": vh}, forced_colors=fc)
                ctx.route(
                    "**/*",
                    lambda route, _req=None, b=static_url: route.continue_()
                    if route.request.url.startswith(b) or route.request.url.startswith(("data:", "blob:"))
                    else route.abort(),
                )
                page = ctx.new_page()
                for route in ("/rich-yn/", "/minecraft-commissions/"):
                    errs: list[str] = []
                    page.on("pageerror", lambda e, sink=errs: sink.append(str(e)))
                    resp = page.goto(f"{static_url}{route}", wait_until="domcontentloaded", timeout=25000)
                    assert resp is not None and resp.status == 200
                    page.wait_for_timeout(100)
                    sw = page.evaluate(
                        "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                    )
                    assert sw <= vw + 1, f"{route}@{vw}px fc={fc}: overflow scrollWidth={sw}"
                    assert not errs, f"{route}@{vw}px pageerrors: {errs}"
                ctx.close()
        finally:
            browser.close()
