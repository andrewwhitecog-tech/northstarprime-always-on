"""Regression & Playwright mobile/forced-colors tests for the 3 live 2026 IDR Gumroad Music Vaults."""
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

VAULTS = [
    (
        "https://andrewcog.gumroad.com/l/idr-master-collection-waves-1-11b",
        "fstsn",
        49.0,
        "static/front/store/idr-master-collection-waves-1-11b-cover.webp",
        "card-idr-master-collection-waves-1-11b",
        "vault-card-master-collection",
    ),
    (
        "https://andrewcog.gumroad.com/l/idr-northstar-prime-vault-2026",
        "dszvwz",
        29.0,
        "static/front/store/idr-northstar-prime-vault-2026-cover.webp",
        "card-idr-northstar-prime-vault-2026",
        "vault-card-northstar-flagship",
    ),
    (
        "https://andrewcog.gumroad.com/l/idr-uncle-vorath-vault-2026",
        "zvyxmn",
        24.0,
        "static/front/store/idr-uncle-vorath-vault-2026-cover.webp",
        "card-idr-uncle-vorath-vault-2026",
        "vault-card-uncle-vorath",
    ),
]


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


def test_music_vaults_wired_on_music_store_and_jsonld():
    music_html = (ROOT / "music" / "index.html").read_text(encoding="utf-8")
    store_html = (ROOT / "store" / "index.html").read_text(encoding="utf-8")

    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    assert item_list["numberOfItems"] == len(item_list["itemListElement"]) >= 81
    by_url = {e["item"]["url"]: e["item"] for e in item_list["itemListElement"]}

    for url, sku, price, cover_rel, store_cid, music_cid in VAULTS:
        assert f'id="{music_cid}"' in music_html
        assert f'id="{store_cid}"' in store_html
        assert url in music_html
        assert url in store_html
        assert (ROOT / cover_rel).is_file()
        assert f"/{cover_rel}" in store_html
        assert url in by_url
        entry = by_url[url]
        assert entry["sku"] == sku
        assert float(entry["offers"]["price"]) == price
        assert entry["image"] == f"https://northstarprime.net/{cover_rel}"

    # Held vaults (03/04) stay excluded until second-seat conditions clear
    for held in ("idr-stream-safe-instrumental-vault", "idr-vocal-sessions-box-2026"):
        assert held not in music_html
        assert held not in store_html


def test_music_and_store_zero_overflow_all_viewports(static_url):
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
                for route in ("/music/", "/store/"):
                    errs: list[str] = []
                    page.on("pageerror", lambda e, sink=errs: sink.append(str(e)))
                    resp = page.goto(f"{static_url}{route}", wait_until="domcontentloaded", timeout=25000)
                    assert resp is not None and resp.status == 200
                    page.wait_for_timeout(120)
                    sw = page.evaluate(
                        "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                    )
                    assert sw <= vw + 1, f"{route}@{vw}px fc={fc}: scrollWidth={sw}"
                    assert not errs, f"{route}@{vw}px pageerrors: {errs}"
                ctx.close()
        finally:
            browser.close()
