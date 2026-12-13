"""Wave 3 Public-Facing Overhaul verification suite (2026-12-09).

Covers:
- /stickerforge/comedy-vault/
- /little-light-library/
- /brand/
- /community/
"""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
WAVE3_FILES = (
    "stickerforge/comedy-vault/index.html",
    "little-light-library/index.html",
    "brand/index.html",
    "community/index.html",
)
WAVE3_ROUTES = (
    "/stickerforge/comedy-vault/",
    "/little-light-library/",
    "/brand/",
    "/community/",
)
AI_DISCLOSURE = (
    "Artwork, including the lettering, was generated with AI image tools "
    "from NorthStar Prime's jokes and prompts; selected and print-prepped by NorthStar Prime."
)
DELIVERY_LINE = "Digital downloads deliver instantly from Gumroad"
ATTRIBUTION_TAG = '<script src="/static/front/nsp-src-attribution.js" defer></script>'


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _ThreadedServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128

    def handle_error(self, request, client_address) -> None:
        pass


@pytest.fixture(scope="module")
def static_site_url():
    handler = functools.partial(_QuietHandler, directory=str(ROOT))
    with _ThreadedServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            httpd.shutdown()


def test_wave3_shared_hygiene_meta_and_utms() -> None:
    utm_val_re = re.compile(r"utm_(?:source|medium|campaign|content)=([^&\"'\s]+)")
    for rel in WAVE3_FILES:
        raw = (ROOT / rel).read_text(encoding="utf-8")
        assert "\r" not in raw, f"CRLF found in {rel}"
        assert raw.count(ATTRIBUTION_TAG) == 1, f"{rel} must include nsp-src-attribution.js once"
        assert not re.search(r"\brule\s+\d+\b", raw, re.I), f"Internal rule reference leaked in {rel}"
        assert not re.search(r'(?:href|src)\s*=\s*["\'](?:file://|[A-Z]:\\)', raw, re.I), f"Local path leaked in {rel}"
        for tag in ('property="og:image:alt"', 'name="twitter:card"', 'name="twitter:title"', 'name="twitter:description"', 'name="twitter:image"'):
            assert tag in raw, f"{rel} missing {tag}"
        gum_hrefs = re.findall(r'href="(https://andrewcog\.gumroad\.com/[^"]*)"', raw)
        for u in gum_hrefs:
            assert "utm_source=northstarprime.net" in u, f"Bare Gumroad link in {rel}: {u}"
            for val in utm_val_re.findall(u):
                assert val == val.lower(), f"Non-lowercase UTM value in {rel}: {val}"


def test_wave3_comedy_vault_invariants() -> None:
    html = (ROOT / "stickerforge" / "comedy-vault" / "index.html").read_text(encoding="utf-8")
    assert AI_DISCLOSURE in html
    assert "lettered" not in html.lower()
    assert html.count('class="sticker-card') == 144
    assert 'id="bundle-value"' in html
    assert "$36" in html and "Save $12" in html
    assert DELIVERY_LINE in html
    assert "utm_medium=comedy_vault_page" in html
    assert 'id="empty-state"' in html
    assert 'id="empty-reset-btn"' in html


def test_wave3_little_light_firewall_and_parity() -> None:
    html = (ROOT / "little-light-library" / "index.html").read_text(encoding="utf-8")
    assert "vorath" not in html.lower(), "STRICT FIREWALL: zero VORATH allowed in little-light-library/index.html"
    assert html.count('class="card"') == 50
    assert "$9.99" in html
    assert "all 50 illustrated PDFs in one ZIP download" in html
    assert "50 PDFs + 30 EPUBs" not in html, "Gumroad ehzznt v4 ZIP contains 50 PDFs (0 EPUBs); EPUBs are free per-book on site"
    assert "https://andrewcog.gumroad.com/l/ehzznt?utm_source=northstarprime.net&amp;utm_medium=little_light_library" in html
    assert DELIVERY_LINE in html
    assert 'id="lll-theme-filters"' in html
    assert 'id="lll-clear-filters"' in html


def test_wave3_brand_five_houses_doorways() -> None:
    html = (ROOT / "brand" / "index.html").read_text(encoding="utf-8")
    assert 'id="brand-quick-doors"' in html
    for route in (
        "/store/",
        "/music/",
        "/rich-yn/",
        "/minecraft/",
        "/little-light-library/",
        "/renalshield/",
        "/ckd-kitchen/",
        "/software/",
        "/money-atlas/",
        "/warband/",
        "/play/",
    ):
        assert f'href="{route}"' in html, f"/brand/ missing direct doorway to {route}"
        assert (ROOT / route.strip("/") / "index.html").is_file(), f"Broken target route {route}"


def test_wave3_community_drop_finder_and_channels() -> None:
    html = (ROOT / "community" / "index.html").read_text(encoding="utf-8")
    assert 'id="drop-finder-bar"' in html
    assert DELIVERY_LINE in html
    assert "utm_medium=community_page" in html
    assert "reset to Square 1" not in html
    assert not re.search(r"[\U00010000-\U0010ffff]", html)
    for forbidden in ("direct links in your messages", "daily", "lossless", "email lock"):
        assert forbidden not in html.lower(), f"Forbidden phrase {forbidden!r} in /community/"
    for route in ("/play/", "/minecraft/", "/warband/", "/store/"):
        assert f'href="{route}"' in html, f"/community/ missing doorway {route}"
    for social in (
        "https://www.youtube.com/@northstarprimenet",
        "https://www.tiktok.com/@northstarprimenet",
        "https://x.com/xNorthstarprime",
        "https://www.instagram.com/northstarprimenet/",
        "https://www.pinterest.com/swagblackandrew/",
        "https://www.facebook.com/61593232914654",
        "https://www.twitch.tv/unclevorath420",
        "https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm",
        "https://soundcloud.com/northstarprimenet",
        "https://andrewwhitecog-tech.itch.io/",
    ):
        assert social in html, f"/community/ missing verified live channel {social}"


def test_wave3_playwright_interactive_and_responsive(static_site_url: str) -> None:
    with sync_playwright() as p:
        browser = p.chromium.launch(
            headless=True,
            args=["--mute-audio", "--disable-webgl", "--disable-gpu", "--no-sandbox"],
        )
        try:
            for width, height in ((1440, 900), (390, 844), (320, 568)):
                ctx = browser.new_context(viewport={"width": width, "height": height})
                ctx.route(re.compile(r"^https?://(?!127\.0\.0\.1)"), lambda route, _req=None: route.abort())
                page = ctx.new_page()
                errors: list[str] = []
                page.on("pageerror", lambda exc: errors.append(str(exc)))
                for route in WAVE3_ROUTES:
                    page.goto(f"{static_site_url}{route}", wait_until="load", timeout=60000)
                    page.evaluate("document.fonts && document.fonts.ready")
                    overflow = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
                    assert not overflow, f"Horizontal overflow on {route} at {width}x{height}"
                    broken = page.evaluate(
                        """() => Array.from(document.querySelectorAll('img')).filter(
                            img => img.complete && img.naturalWidth === 0
                        ).map(img => img.getAttribute('src'))"""
                    )
                    assert not broken, f"Broken images on {route} at {width}x{height}: {broken}"
                assert not errors, f"Page errors at {width}x{height}: {errors}"
                ctx.close()

            # Comedy Vault interactive search + volume pills + empty-state reset
            ctx = browser.new_context(viewport={"width": 1440, "height": 900})
            ctx.route(re.compile(r"^https?://(?!127\.0\.0\.1)"), lambda route, _req=None: route.abort())
            page = ctx.new_page()
            page.goto(f"{static_site_url}/stickerforge/comedy-vault/", wait_until="load", timeout=60000)
            assert "Showing 144 of 144" in page.locator("#results-count").inner_text()
            page.locator('[data-vol-btn="2"]').click()
            assert "Showing 36 of 144" in page.locator("#results-count").inner_text()
            assert page.locator("#reset-filters").is_visible()
            page.locator("#search-input").fill("zzznosuchsticker999")
            assert "Showing 0 of 144" in page.locator("#results-count").inner_text()
            assert page.locator("#empty-state").is_visible()
            page.locator("#empty-reset-btn").click()
            assert "Showing 144 of 144" in page.locator("#results-count").inner_text()
            assert not page.locator("#empty-state").is_visible()

            # Little Light Library interactive theme pills + search + clear
            page.goto(f"{static_site_url}/little-light-library/", wait_until="load", timeout=60000)
            assert page.locator("#result-count").inner_text().strip() == "50 of 50 books"
            page.locator('#lll-theme-filters [data-theme="poems"]').click()
            assert page.locator("#result-count").inner_text().strip() == "1 of 50 books"
            assert page.locator("#lll-clear-filters").is_visible()
            page.locator('#lll-theme-filters [data-theme="epub"]').click()
            assert page.locator("#result-count").inner_text().strip() == "30 of 50 books"
            page.locator('#lll-theme-filters [data-theme="bedtime"]').click()
            bedtime_text = page.locator("#result-count").inner_text().strip()
            bedtime_n = int(bedtime_text.split()[0])
            assert 5 <= bedtime_n <= 25, f"Unexpected bedtime count: {bedtime_text}"
            page.locator("#find-book").fill("lantern")
            assert page.locator("#result-count").inner_text().strip() == "1 of 50 books"
            page.locator("#lll-clear-filters").click()
            assert page.locator("#result-count").inner_text().strip() == "50 of 50 books"
            assert not page.locator("#lll-clear-filters").is_visible()
            ctx.close()

            # Forced-colors check on all 4 Wave 3 pages
            ctx_fc = browser.new_context(viewport={"width": 390, "height": 844}, forced_colors="active")
            ctx_fc.route(re.compile(r"^https?://(?!127\.0\.0\.1)"), lambda route, _req=None: route.abort())
            page_fc = ctx_fc.new_page()
            for route in WAVE3_ROUTES:
                page_fc.goto(f"{static_site_url}{route}", wait_until="load", timeout=60000)
                page_fc.evaluate("document.fonts && document.fonts.ready")
                overflow = page_fc.evaluate("document.documentElement.scrollWidth > window.innerWidth")
                assert not overflow, f"Forced-colors overflow on {route}"
            ctx_fc.close()
        finally:
            browser.close()
