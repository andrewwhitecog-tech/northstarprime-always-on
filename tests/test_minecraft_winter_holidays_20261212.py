"""Winter Holidays 2026-2027 showcase verification for /minecraft/ and /realm/."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
EMOJI_RE = re.compile(r"[\U00010000-\U0010ffff]")


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _Server(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 128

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


def test_minecraft_and_realm_winter_holidays_static_parity() -> None:
    mc_raw = (ROOT / "minecraft" / "index.html").read_bytes()
    realm_raw = (ROOT / "realm" / "index.html").read_bytes()
    assert b"\r" not in mc_raw, "CRLF in minecraft/index.html"
    assert mc_raw == realm_raw, "minecraft/index.html and realm/index.html must stay byte-identical"
    mc = mc_raw.decode("utf-8")
    assert not EMOJI_RE.search(mc), "Raw emoji detected"

    for marker in (
        'id="winter-holidays-2026"',
        "Winter Holidays Festival 2026",
        "/static/front/realm/yule-cathedral-gs42.webp",
        "/static/front/realm/holiday-wonders-4pack.webp",
        "/static/front/realm/snow-sculptures-gs48.webp",
        "/trigger nsp_holiday",
        "/trigger nsp_hol_event set 1",
        "/trigger nsp_army set 1",
        "/trigger nsp_play",
        "GS42 Crystal Yule Cathedral",
        "GS43 Sanctuary Menorah",
        "GS44 Aurora Toy-Citadel",
        "GS45 Midnight 2027 Ball-Drop",
        "GS46 Harvest Parade Citadel",
        "GS47 ZooLights Lantern Kingdom",
        "GS48 Snowman Wizard",
        "5800, 73, 12372",
        "Ceremony effects play at each village once you are there",
        "Kwanzaa Kinara Citadel",
        "Winter Solstice &amp; Yule Henge",
        "Diwali Palace of Lights",
        "New Year's 2027 Prism Tower",
    ):
        assert marker in mc, f"Missing {marker!r}"
    assert "/trigger nsp_play set 14" not in mc, "Unsafe live d_14 warp must not be advertised before pack v1.0.2 deploys"

    for rel in (
        "static/front/realm/yule-cathedral-gs42.webp",
        "static/front/realm/holiday-wonders-4pack.webp",
        "static/front/realm/snow-sculptures-gs48.webp",
    ):
        p = ROOT / rel
        assert p.is_file() and p.stat().st_size > 10_000, f"Missing or tiny asset {rel}"


def test_minecraft_winter_holidays_playwright_responsive_and_forced_colors(static_url: str) -> None:
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            for width, height in ((1440, 900), (390, 844), (320, 568)):
                ctx = browser.new_context(viewport={"width": width, "height": height})
                page = ctx.new_page()
                errs: list[str] = []
                page.on("pageerror", lambda e: errs.append(str(e)))
                page.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)

                for route in ("/minecraft/", "/realm/"):
                    resp = page.goto(f"{static_url}{route}", wait_until="load")
                    assert resp is not None and resp.status == 200
                    # Force eager load of lazy images for naturalWidth check
                    page.evaluate("""async () => {
                        for (const img of document.querySelectorAll('img')) {
                            img.loading = 'eager';
                            img.scrollIntoView();
                        }
                        await Promise.all([...document.querySelectorAll('img')].map(img =>
                            img.complete ? Promise.resolve() : new Promise(r => { img.onload = r; img.onerror = r; })
                        ));
                    }""")
                    img_check = page.evaluate("""() => [...document.querySelectorAll('img')].map(i => ({
                        src: i.getAttribute('src'), ok: i.complete && i.naturalWidth > 0, w: i.naturalWidth
                    }))""")
                    for item in img_check:
                        assert item["ok"], f"Broken image on {route} at {width}px: {item}"

                    overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
                    assert not overflow, f"Horizontal overflow on {route} at {width}x{height}"

                    # Click first holiday command copy button and confirm local winter pill feedback
                    page.click('#winter-holidays-2026 button[data-copy-literal="/trigger nsp_holiday"]')
                    pill_txt = page.locator("#winter-copy-pill").inner_text()
                    assert "/trigger nsp_holiday" in pill_txt, f"Copy pill failed on {route}: {pill_txt!r}"

                assert not errs, f"JS/console errors at {width}px: {errs}"
                ctx.close()

            # Forced-colors accessibility check
            fc_ctx = browser.new_context(viewport={"width": 390, "height": 844}, forced_colors="active")
            fc_page = fc_ctx.new_page()
            fc_page.goto(f"{static_url}/minecraft/", wait_until="load")
            fc_overflow = fc_page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth")
            assert not fc_overflow, "Horizontal overflow under forced-colors: active"
            fc_bg_img = fc_page.evaluate("() => getComputedStyle(document.querySelector('#winter-holidays-2026')).backgroundImage")
            assert fc_bg_img == "none", f"Expected forced-colors backgroundImage none, got {fc_bg_img}"
            fc_ctx.close()
        finally:
            browser.close()


def test_yule_coaster_comes_first_with_its_command_and_picture() -> None:
    html = (ROOT / "realm" / "index.html").read_text(encoding="utf-8")
    ride = html[html.index('id="yule-coaster"'):html.index('id="winter-holidays-2026"')]
    assert 'data-copy-literal="/trigger nsp_coaster"' in ride
    assert "/trigger nsp_coaster set 2" in ride
    assert (ROOT / "static/front/realm/yule-coaster-night.webp").stat().st_size < 200_000
    assert html.index('href="#yule-coaster"') < html.index('href="#winter-holidays-2026"')
