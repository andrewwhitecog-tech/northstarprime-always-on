"""Wave 6 Storefront Public Overhaul regression tests (2026-12-09).

Verifies:
1. family/index.html Brand Line 5B firewall (zero VORATH bleed, warm family styling, complete OG/Twitter meta).
2. All 11 stickerforge/crucifix/**/index.html pages (complete OG/Twitter meta + verified local og:image + 100% UTM Gumroad links + nsp-src-attribution.js).
3. All 6 localized home pages (cs/es/ja/ko/ru/zh — 100% UTM Gumroad links + complete OG/Twitter meta + nsp-src-attribution.js).
4. 6 English showcase hubs (games, comics, literature, idr, oracle, acid-voxel-halloween — 100% UTM Gumroad links + OG/Twitter meta + nsp-src-attribution.js).
5. Live Playwright verification: zero VORATH border-image on /family/, zero horizontal overflow (desktop & mobile), zero runtime errors, and live ?src= attribution forwarding.
"""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import socketserver
import threading
from urllib.parse import parse_qs, urlsplit

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
ATTR_TAG = '<script src="/static/front/nsp-src-attribution.js" defer></script>'

CRUCIFIX_PAGES = [
    "stickerforge/crucifix/index.html",
    "stickerforge/crucifix/biker-regal/index.html",
    "stickerforge/crucifix/biker-regal-v02/index.html",
    "stickerforge/crucifix/holiday-pride/index.html",
    "stickerforge/crucifix/neon-blacklight/index.html",
    "stickerforge/crucifix/precious-materials/index.html",
    "stickerforge/crucifix/robot-ai/index.html",
    "stickerforge/crucifix/shrimp-messiah/index.html",
    "stickerforge/crucifix/solstice-originals/index.html",
    "stickerforge/crucifix/stained-glass-student-faith/index.html",
    "stickerforge/crucifix/visionary-symbols/index.html",
]

LOCALIZED_HOMES = [
    "cs/index.html",
    "es/index.html",
    "ja/index.html",
    "ko/index.html",
    "ru/index.html",
    "zh/index.html",
]

ENGLISH_HUBS = {
    "games/index.html": "games_page",
    "comics/index.html": "comics_page",
    "literature/index.html": "literature_page",
    "idr/index.html": "idr_page",
    "oracle/index.html": "oracle_page",
    "acid-voxel-halloween/index.html": "acid_voxel_halloween_page",
}

ALL_24_PAGES = ["family/index.html"] + CRUCIFIX_PAGES + LOCALIZED_HOMES + list(ENGLISH_HUBS.keys())


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class _Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


@pytest.fixture(scope="module")
def static_base_url():
    srv = _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        srv.shutdown()
        srv.server_close()


def _gumroad_l_hrefs(html: str) -> list[str]:
    return [
        u.replace("&amp;", "&")
        for u in re.findall(r'href=["\'](https://andrewcog\.gumroad\.com/l/[^"\']+)["\']', html, flags=re.I)
    ]


def _assert_complete_social_meta(html: str, rel: str) -> None:
    m_head = re.search(r"<head\b[^>]*>.*?</head>", html, flags=re.S | re.I)
    assert m_head, f"Missing <head> in {rel}"
    head = m_head.group(0)
    for prop in ("og:type", "og:site_name", "og:title", "og:description", "og:url", "og:image", "og:image:alt"):
        assert re.search(rf'property=["\']{re.escape(prop)}["\']', head, re.I), f"Missing {prop} in {rel}"
    for name in ("twitter:card", "twitter:title", "twitter:description", "twitter:image"):
        assert re.search(rf'name=["\']{re.escape(name)}["\']', head, re.I), f"Missing {name} in {rel}"


def test_all_24_pages_exist_lf_only_and_complete_social_meta():
    assert len(ALL_24_PAGES) == 24
    for rel in ALL_24_PAGES:
        p = ROOT / rel
        assert p.is_file(), f"Missing {rel}"
        raw = p.read_bytes()
        assert b"\r" not in raw, f"CRLF detected in {rel}"
        html = raw.decode("utf-8")
        _assert_complete_social_meta(html, rel)


def test_family_brand_line_5b_firewall_zero_vorath():
    html = (ROOT / "family/index.html").read_text(encoding="utf-8")
    low = html.lower()
    for forbidden in ("vorath", "data-nsp-vorath", "mystery-school", "tarot", "gumroad.com"):
        assert forbidden not in low, f"Brand Line 5B firewall violation ({forbidden}) in family/index.html"
    assert 'href="/family/family.css"' in html
    assert 'id="nsp-ag-16routes-portals-cookbook-guides-fc-20261120"' in html
    assert 'href="/little-light-library/"' in html


def test_crucifix_11_pages_utms_og_images_and_attribution():
    for rel in CRUCIFIX_PAGES:
        html = (ROOT / rel).read_text(encoding="utf-8")
        assert html.count(ATTR_TAG) == 1, f"Expected exactly 1 attribution script tag in {rel}"
        m_og = re.search(r'property=["\']og:image["\']\s+content=["\'](https://northstarprime\.net/([^"\']+))["\']', html, re.I)
        assert m_og, f"Missing local northstarprime.net og:image in {rel}"
        assert (ROOT / m_og.group(2)).is_file(), f"Missing og:image asset on disk for {rel}: {m_og.group(2)}"
        links = _gumroad_l_hrefs(html)
        assert len(links) >= 2, f"Expected >=2 Gumroad /l/ links in {rel}"
        for url in links:
            qs = parse_qs(urlsplit(url).query)
            assert qs.get("utm_source") == ["northstarprime.net"], f"Bad utm_source in {rel}: {url}"
            assert qs.get("utm_medium") == ["crucifix_page"], f"Bad utm_medium in {rel}: {url}"
            assert qs.get("utm_campaign") == ["crucifix_atelier_2026"], f"Bad utm_campaign in {rel}: {url}"
            assert url == url.lower() or urlsplit(url).query == urlsplit(url).query.lower()


def test_localized_6_homes_utms_and_attribution():
    expected_slugs = {"cbffq", "doonjn", "northstar-calendar-2027", "vdquzp"}
    for rel in LOCALIZED_HOMES:
        html = (ROOT / rel).read_text(encoding="utf-8")
        assert html.count(ATTR_TAG) == 1, f"Expected exactly 1 attribution script tag in {rel}"
        links = _gumroad_l_hrefs(html)
        assert len(links) == 4, f"Expected 4 Gumroad /l/ links in {rel}, got {len(links)}"
        seen = set()
        for url in links:
            sp = urlsplit(url)
            seen.add(sp.path.rstrip("/").split("/")[-1])
            qs = parse_qs(sp.query)
            assert qs.get("utm_source") == ["northstarprime.net"], f"Bad utm_source in {rel}: {url}"
            assert qs.get("utm_medium") == ["localized_home"], f"Bad utm_medium in {rel}: {url}"
            assert qs.get("utm_campaign") == ["i18n_home_2026"], f"Bad utm_campaign in {rel}: {url}"
        assert seen == expected_slugs, f"Slug mismatch in {rel}: {seen}"


def test_english_6_hubs_utms_attribution_and_acid_voxel_parity():
    for rel, expected_medium in ENGLISH_HUBS.items():
        html = (ROOT / rel).read_text(encoding="utf-8")
        assert html.count(ATTR_TAG) == 1, f"Expected exactly 1 attribution script tag in {rel}"
        links = _gumroad_l_hrefs(html)
        assert len(links) >= 1, f"Expected >=1 Gumroad /l/ link in {rel}"
        for url in links:
            qs = parse_qs(urlsplit(url).query)
            assert qs.get("utm_source") == ["northstarprime.net"], f"Bad utm_source in {rel}: {url}"
            med = qs.get("utm_medium", [""])[0]
            assert med in {expected_medium, "idr_hero"}, f"Unexpected utm_medium={med!r} in {rel}: {url}"
            assert med == med.lower()

    av_html = (ROOT / "acid-voxel-halloween/index.html").read_text(encoding="utf-8")
    assert "8 six-up print-and-cut sticker sheets (48 stickers: 45 designs + 3 repeats)" in av_html
    assert "downloads/NorthStar_Acid_Voxel_Halloween_Free_Sticker_Sheet.pdf" in av_html


def test_browser_family_firewall_layout_and_src_attribution(static_base_url):
    routes = ["/family/", "/stickerforge/crucifix/", "/es/", "/games/"]
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            for width, height in [(1440, 900), (390, 844)]:
                ctx = browser.new_context(viewport={"width": width, "height": height})
                page = ctx.new_page()
                errors = []
                page.on("pageerror", lambda e: errors.append(str(e)))
                for route in routes:
                    resp = page.goto(f"{static_base_url}{route}", wait_until="domcontentloaded", timeout=20000)
                    assert resp is not None and resp.status == 200, f"{route} returned {resp.status if resp else None}"
                    page.wait_for_timeout(80)
                    sw = page.evaluate(
                        "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                    )
                    assert sw <= width, f"{route} horizontal overflow at {width}x{height}: scrollWidth={sw}"
                    if route == "/family/":
                        bi = page.evaluate(
                            """() => Array.from(document.querySelectorAll('a.brand, nav a, a.button, summary'))
                                .map(el => getComputedStyle(el).borderImageSource)"""
                        )
                        assert all(v == "none" for v in bi), f"VORATH border-image leaked on /family/: {bi}"
                assert not errors, f"Runtime page errors at {width}x{height}: {errors}"
                ctx.close()

            # Verify live ?src=tiktok carries into UTM'd Gumroad hrefs on crucifix + es + games
            ctx = browser.new_context(viewport={"width": 1280, "height": 800})
            page = ctx.new_page()
            for route in ("/stickerforge/crucifix/?src=tiktok", "/es/?src=tiktok", "/games/?src=tiktok"):
                page.goto(f"{static_base_url}{route}", wait_until="load", timeout=20000)
                hrefs = page.evaluate(
                    """() => Array.from(document.querySelectorAll('a[href*="andrewcog.gumroad.com/l/"]'))
                        .map(a => a.getAttribute('href'))"""
                )
                assert hrefs, f"No Gumroad /l/ hrefs found on {route}"
                for h in hrefs:
                    qs = parse_qs(urlsplit(h).query)
                    assert qs.get("utm_source") == ["northstarprime.net"], f"Missing utm_source on {route}: {h}"
                    assert qs.get("utm_content") == ["tiktok"], f"Missing utm_content=tiktok on {route}: {h}"
            ctx.close()
        finally:
            browser.close()
