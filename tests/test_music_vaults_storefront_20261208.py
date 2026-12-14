"""Regression & Playwright mobile/forced-colors tests for the 4 live 2026 IDR Gumroad Music Vaults."""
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
    (
        "https://andrewcog.gumroad.com/l/idr-creator-instrumental-pack-2026",
        "trheln",
        19.0,
        "static/front/store/idr-creator-instrumental-pack-2026-cover.webp",
        "card-idr-creator-instrumental-pack-2026",
        "vault-card-creator-instrumental",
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
    assert item_list["numberOfItems"] == len(item_list["itemListElement"]) == 104
    assert [e["position"] for e in item_list["itemListElement"]] == list(range(1, 105))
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
        assert "generated with ai music tools" in entry["description"].lower()

    # PR #597 post-merge truth & P07 AI-disclosure conditions
    for page_name, html in (("music", music_html), ("store", store_html)):
        low = html.lower()
        assert "generated with ai music tools" in low, f"{page_name} missing AI disclosure"
        assert "yuletide remixes and alternate holiday takes are sold separately" in low, f"{page_name} missing Yuletide Remixes disclaimer"
        assert "solstice in the censer deeps ep and three singles" in low, f"{page_name} missing exact Solstice phrasing"
        assert "mostly instrumental, with a few vocal cuts" in low, f"{page_name} missing Vorath vocal-cuts note"
        assert "no explicit-flagged tracks" in low, f"{page_name} missing exact explicit-flag phrasing"
        assert "clean catalog" not in low, f"{page_name} still carries unverified 'Clean Catalog'"
        assert "solstice singles" not in low, f"{page_name} still carries imprecise 'solstice singles'"
        assert "every 2026 uncle vorath release" not in low, f"{page_name} still carries Vorath oversell"
        assert "every public northstar prime" not in low, f"{page_name} still carries Master oversell"

    # Store meta / OG / JSON-LD count updated past stale 78+
    assert "78+ NorthStar Prime" not in store_html
    assert "85+ NorthStar Prime" in store_html

    # VAULT-03 Creator Instrumental Pack honest license, choir texture & Content ID disclosures
    for page_name, html in (("music", music_html), ("store", store_html)):
        low = html.lower()
        assert "seven include wordless choir or voice textures" in low, f"{page_name} missing VAULT-03 choir disclosure"
        assert "not registered with youtube content id" in low, f"{page_name} missing VAULT-03 Content ID note"
        assert "perpetual creator background-music license" in low, f"{page_name} missing VAULT-03 license summary"
        assert "creator_license.txt" in low, f"{page_name} missing CREATOR_LICENSE.txt reference"

    # Retired stream-safe slug & held VAULT-04 stay excluded
    for held in (
        "stream-safe",
        "vocal-sessions",
        "idr-stream-safe-instrumental-vault",
        "idr-stream-safe-instrumental-vault-2026",
        "idr-vocal-sessions-box-2026",
        "idr-clean-vocal-sessions-2026",
    ):
        assert held not in music_html.lower(), f"held vault token {held} leaked into music/index.html"
        assert held not in store_html.lower(), f"held vault token {held} leaked into store/index.html"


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
                    if route == "/music/" and vw in (390, 320):
                        # PR #597 Condition #8: buy buttons >= 44px tap target & Master CTA arrow stays glued to ($49)
                        min_btn_h = page.evaluate(
                            "Math.min(...Array.from(document.querySelectorAll('#catalog-vaults-grid .release-actions .button')).map(b => b.getBoundingClientRect().height))"
                        )
                        assert min_btn_h >= 43.9, f"/music/@{vw}px vault CTA height={min_btn_h} < 44"
                        if vw == 320:
                            span_rects = page.evaluate(
                                "document.querySelector('#vault-card-master-collection .release-actions .button span').getClientRects().length"
                            )
                            assert span_rects == 1, f"Master CTA ($49) arrow wrapped at 320px (rects={span_rects})"
                ctx.close()
        finally:
            browser.close()
