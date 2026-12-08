"""Regression & Playwright mobile/forced-colors tests for P4 VORATH DAST-360 on /store/."""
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


def test_p4_dast360_store_card_and_jsonld():
    store_html = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    url = "https://andrewcog.gumroad.com/l/vorath-dast-360"
    cover_rel = "static/front/store/vorath-dast-360-cover.webp"

    assert 'id="card-vorath-dast-360"' in store_html
    assert url in store_html
    assert (ROOT / cover_rel).is_file()
    assert f"/{cover_rel}" in store_html
    assert "no OCR in browser" in store_html

    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    assert item_list["numberOfItems"] == len(item_list["itemListElement"]) >= 79
    by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}
    assert url in by_url
    entry = by_url[url]
    assert entry["sku"] == "twxyndx"
    assert float(entry["offers"]["price"]) == 9.0
    assert entry["image"] == f"https://northstarprime.net/{cover_rel}"


def test_p4_dast360_store_zero_overflow(static_url):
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
                errs: list[str] = []
                page.on("pageerror", lambda e, sink=errs: sink.append(str(e)))
                resp = page.goto(f"{static_url}/store/", wait_until="domcontentloaded", timeout=25000)
                assert resp is not None and resp.status == 200
                page.wait_for_timeout(100)
                sw = page.evaluate(
                    "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                )
                assert sw <= vw + 1, f"/store/@{vw}px fc={fc}: scrollWidth={sw}"
                assert not errs, f"/store/@{vw}px pageerrors: {errs}"
                ctx.close()
        finally:
            browser.close()
