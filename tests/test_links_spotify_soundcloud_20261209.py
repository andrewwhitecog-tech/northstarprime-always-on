"""Regression & Playwright mobile/forced-colors checks for Spotify + SoundCloud links on /links/."""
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
SPOTIFY_URL = "https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm"
SOUNDCLOUD_URL = "https://soundcloud.com/northstarprimenet"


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


def test_links_includes_live_spotify_and_soundcloud_in_cards_and_jsonld():
    html = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
    assert f'href="{SPOTIFY_URL}"' in html
    assert f'href="{SOUNDCLOUD_URL}"' in html
    match = re.search(r'<script type="application/ld\+json">\s*(.*?)\s*</script>', html, re.I | re.S)
    assert match is not None
    org = json.loads(match.group(1))
    same_as = org.get("sameAs", [])
    assert SPOTIFY_URL in same_as
    assert SOUNDCLOUD_URL in same_as


def test_links_zero_overflow_all_viewports_and_forced_colors(static_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-gpu", "--disable-webgl", "--no-sandbox"],
        )
        try:
            ctx = browser.new_context(viewport={"width": 1440, "height": 900})
            ctx.route(
                "**/*",
                lambda route, _req=None, b=static_url: route.continue_()
                if route.request.url.startswith(b) or route.request.url.startswith(("data:", "blob:"))
                else route.abort(),
            )
            page = ctx.new_page()
            errs: list[str] = []
            page.on("pageerror", lambda e, sink=errs: sink.append(str(e)))
            resp = page.goto(f"{static_url}/links/", wait_until="domcontentloaded", timeout=30000)
            assert resp is not None and resp.status == 200
            assert page.locator(f'a[href="{SPOTIFY_URL}"]').count() == 1
            assert page.locator(f'a[href="{SOUNDCLOUD_URL}"]').count() == 1
            for vw, vh, fc in [(1440, 900, "none"), (390, 844, "none"), (320, 568, "none"), (1280, 800, "active")]:
                page.set_viewport_size({"width": vw, "height": vh})
                page.emulate_media(forced_colors=fc)
                page.wait_for_timeout(80)
                sw = page.evaluate(
                    "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                )
                assert sw <= vw + 1, f"/links/@{vw}px fc={fc}: scrollWidth={sw}"
            assert not errs, f"/links/ pageerrors: {errs}"
            ctx.close()
        finally:
            browser.close()
