"""Regression & Playwright tests for the Celestial Astrolabe Solstice Vault (Gumroad + 4 Zazzle ornaments) and Regent /hire/local-business-website/ upgrade."""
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

GUMROAD_URL = "https://andrewcog.gumroad.com/l/vorath-celestial-astrolabe-solstice-vault"
GUMROAD_COVER_REL = "static/front/store/vorath-celestial-astrolabe-solstice-vault-cover.webp"

ZAZZLE_ORNAMENTS = [
    (
        "zazzle-sol-orn-01",
        "https://www.zazzle.com/obsidian_mountain_solstice_astrolabe_ceramic_ornament-256610401073091334",
        "merch/assets/zazzle/sol_orn_01_obsidian_mountain.webp",
    ),
    (
        "zazzle-sol-orn-02",
        "https://www.zazzle.com/solar_crown_jewel_astrolabe_round_ceramic_ornament-256732061977335781",
        "merch/assets/zazzle/sol_orn_02_solar_crown.webp",
    ),
    (
        "zazzle-sol-orn-03",
        "https://www.zazzle.com/gilded_garden_emerald_vesica_astrolabe_ceramic_ornament-256785355446682733",
        "merch/assets/zazzle/sol_orn_03_gilded_garden.webp",
    ),
    (
        "zazzle-sol-orn-04",
        "https://www.zazzle.com/electric_prism_constellation_astrolabe_ceramic_ornament-256791006957832305",
        "merch/assets/zazzle/sol_orn_04_electric_prism.webp",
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


def test_solstice_vault_wired_on_store_and_jsonld():
    store_html = (ROOT / "store" / "index.html").read_text(encoding="utf-8")
    assert 'id="card-vorath-celestial-astrolabe-solstice-vault"' in store_html
    assert (
        f'href="{GUMROAD_URL}?utm_source=northstarprime.net&amp;utm_medium=store_page&amp;utm_campaign=solstice_2026"'
        in store_html
    )
    assert f"/{GUMROAD_COVER_REL}" in store_html

    cover_path = ROOT / GUMROAD_COVER_REL
    assert cover_path.is_file()
    with Image.open(cover_path) as im:
        assert im.size == (1280, 720)

    blocks = re.findall(r'<script[^>]*application/ld\+json[^>]*>(.*?)</script>', store_html, re.S)
    item_list = [json.loads(b) for b in blocks if '"ItemList"' in b][0]
    entries = item_list["itemListElement"]
    assert item_list["numberOfItems"] == len(entries) == 104
    assert [e["position"] for e in entries] == list(range(1, 105))
    by_url = {e["item"]["url"]: e["item"] for e in entries}
    # Preserve recently merged #606 (tnpdlx) & #609 (ifqgib) alongside #608 (xemmuq)
    assert "https://andrewcog.gumroad.com/l/tnpdlx" in by_url
    assert "https://andrewcog.gumroad.com/l/ifqgib" in by_url
    assert GUMROAD_URL in by_url
    entry = by_url[GUMROAD_URL]
    assert entry["sku"] == "xemmuq"
    assert float(entry["offers"]["price"]) == 19.0
    assert entry["offers"]["availability"] == "https://schema.org/InStock"
    assert entry["image"] == f"https://northstarprime.net/{GUMROAD_COVER_REL}"
    desc_low = entry["description"].lower()
    assert "15 files total" in desc_low
    assert "ai-generated" in desc_low
    assert "personal use only" in desc_low
    for not_in_zip in ("ornament masters", "proof sheets", "sha-256", "museum-grade"):
        assert not_in_zip not in desc_low, f"Unincluded claim '{not_in_zip}' in Solstice JSON-LD"

    card_m = re.search(r'<a class="card" id="card-vorath-celestial-astrolabe-solstice-vault".*?</a>', store_html, re.S)
    assert card_m
    card_low = card_m.group(0).lower()
    assert "15 files total" in card_low
    for not_in_zip in ("ornament masters", "proof sheets", "sha-256", "museum-grade"):
        assert not_in_zip not in card_low, f"Unincluded claim '{not_in_zip}' in Solstice store card"


def test_four_solstice_zazzle_ornaments_wired_with_square_renders():
    merch_html = (ROOT / "merch" / "index.html").read_text(encoding="utf-8")
    for card_id, zazzle_url, img_rel in ZAZZLE_ORNAMENTS:
        assert f'id="{card_id}"' in merch_html
        assert (
            f'href="{zazzle_url}?utm_source=northstarprime.net&amp;utm_medium=merch_page&amp;utm_campaign=zazzle_holiday_2026"'
            in merch_html
        )
        assert f"/{img_rel}" in merch_html
        img_path = ROOT / img_rel
        assert img_path.is_file(), f"Missing {img_rel}"
        with Image.open(img_path) as im:
            assert im.size == (630, 630), f"Expected 630x630 square ornament render for {img_rel}, got {im.size}"


def test_regent_hire_page_copy_and_safety_hygiene():
    hire_html = (ROOT / "hire" / "local-business-website" / "index.html").read_text(encoding="utf-8")
    assert "$500 flat, zero monthly agency tax." in hire_html
    assert "$250 Deposit to Start" in hire_html
    assert "100% code ownership" in hire_html
    assert "target 5 to 7 business days after content handoff." in hire_html
    assert "shipped in 5 to 7 business days" not in hire_html
    assert "in five seconds" not in hire_html
    assert "Claim Your $500 Build Slot" in hire_html
    assert "Inspect Live Client Proof" in hire_html
    assert 'id="scope-builder"' in hire_html
    assert "@media (forced-colors: active)" in hire_html

    # Check hero copy has zero meek hedges
    hero_m = re.search(r'<section class="hero">(.*?)</section>', hire_html, re.S)
    assert hero_m
    hero_text = re.sub(r"<[^>]+>", " ", hero_m.group(1)).lower()
    for meek in ("just checking in", "if you don't mind", "hopefully", "sorry to bother", "maybe we could"):
        assert meek not in hero_text

    # Zero trademark or Rule 28 private family astrology leaks across edited public pages
    for rel in ("store/index.html", "merch/index.html", "hire/local-business-website/index.html"):
        low = (ROOT / rel).read_text(encoding="utf-8").lower()
        assert "coogi" not in low, f"Trademark term leaked into {rel}"
        for forbidden in ("natal chart", "birth time", "synastry"):
            assert forbidden not in low, f"Rule 28 astrology detail '{forbidden}' leaked into {rel}"


def test_solstice_and_regent_pages_playwright_render_and_scope_builder(static_url):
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
                for route in ("/store/", "/merch/", "/hire/local-business-website/"):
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

                    if route == "/store/" and vw == 1440:
                        card = page.locator("#card-vorath-celestial-astrolabe-solstice-vault")
                        assert card.count() == 1
                        card.scroll_into_view_if_needed()
                        page.wait_for_function(
                            "() => { const i = document.querySelector('#card-vorath-celestial-astrolabe-solstice-vault img'); return !!(i && i.complete && i.naturalWidth === 1280 && i.naturalHeight === 720); }",
                            timeout=10000,
                        )

                    if route == "/merch/" and vw == 1440:
                        for card_id, _, _ in ZAZZLE_ORNAMENTS:
                            loc = page.locator(f"#{card_id}")
                            assert loc.count() == 1
                            loc.scroll_into_view_if_needed()
                            page.wait_for_function(
                                f"() => {{ const i = document.querySelector('#{card_id} img'); return !!(i && i.complete && i.naturalWidth === 630 && i.naturalHeight === 630); }}",
                                timeout=10000,
                            )

                    if route == "/hire/local-business-website/" and vw == 1440:
                        page.fill("#biz-name", "Cascade Timber & Steel")
                        page.select_option("#biz-category", index=1)
                        page.fill(
                            "#biz-goal",
                            "Custom decks, heavy timber pergolas, and cedar fencing across Linn and Benton County.",
                        )
                        page.click("#local-scope-form button[type='submit']")
                        page.wait_for_timeout(100)
                        assert page.locator("#scope-draft-panel").is_visible()
                        preview_txt = page.locator("#scope-draft-preview").inner_text()
                        assert "Cascade Timber & Steel" in preview_txt
                        assert "$500 Fixed Scope" in preview_txt
                ctx.close()
        finally:
            browser.close()
