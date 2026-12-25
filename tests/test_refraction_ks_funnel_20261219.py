"""Verification tests for /refraction/ landing route and /games/ REFRACTION Kickstarter CTA."""
from __future__ import annotations

import functools
import http.server
import pathlib
import socketserver
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
LIVE_KS = "refraction-vorathic-procession-and-five-covenants-2d-stl"
CANCELED_KS = "refraction-the-five-covenants-occult-sci-fi-skirmish-zine"
ITCH_QS = "https://andrewwhitecog-tech.itch.io/refraction-five-covenants-quickstart"
PRINTABLES_TRIO = "https://www.printables.com/model/1966956"


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


class _Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


@pytest.fixture(scope="module")
def base_url():
    srv = _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        srv.shutdown()
        srv.server_close()


def test_refraction_and_games_static_links_truthful():
    ref_html = (ROOT / "refraction" / "index.html").read_text(encoding="utf-8")
    games_html = (ROOT / "games" / "index.html").read_text(encoding="utf-8")
    warband_html = (ROOT / "warband" / "index.html").read_text(encoding="utf-8")
    links_html = (ROOT / "links" / "index.html").read_text(encoding="utf-8")
    home_html = (ROOT / "index.html").read_text(encoding="utf-8")

    for name, html in [("home", home_html), ("refraction", ref_html), ("games", games_html), ("warband", warband_html), ("links", links_html)]:
        assert LIVE_KS in html, f"{name} missing live Kickstarter slug"
        assert CANCELED_KS not in html, f"{name} contains canceled Kickstarter slug"
        assert "843500534" not in html, f"{name} contains canceled Kickstarter id"
        assert "REFRACTION_FREE_BETA_PRINTER_SAMPLE_STL_20261209.zip" not in html

    assert ITCH_QS in ref_html
    assert PRINTABLES_TRIO in ref_html
    assert "not yet physically test-printed" in ref_html.lower()
    assert PRINTABLES_TRIO in warband_html
    assert "not yet physically test-printed" in warband_html.lower()
    assert 'id="warband-printables-hero-cta"' in warband_html
    assert 'id="warband-printables-cta"' in warband_html
    assert PRINTABLES_TRIO in links_html
    assert "not yet physically test-printed" in links_html.lower()
    assert 'id="links-printables-trio-cta"' in links_html
    assert 'id="links-refraction-hub-cta"' in links_html
    assert PRINTABLES_TRIO in home_html
    assert "not yet physically test-printed" in home_html.lower()
    assert 'id="home-printables-trio-cta"' in home_html
    assert 'id="home-refraction-hub-cta"' in home_html
    assert 'rel="canonical" href="https://northstarprime.net/refraction/"' in ref_html
    assert "/warband/REFRACTION_V2_FIVE_COVENANTS_ZINE.pdf" in ref_html
    assert "/warband/REFRACTION_V2_PRINTABLE_STANDEES.pdf" in ref_html
    assert "/warband/REFRACTION_FREE_SAMPLE_P03_CLOCKWORK_PORTAL_ALTAR_20261214.zip" in ref_html
    for rel in (
        "warband/REFRACTION_V2_FIVE_COVENANTS_ZINE.pdf",
        "warband/REFRACTION_V2_PRINTABLE_STANDEES.pdf",
        "warband/REFRACTION_FREE_SAMPLE_P03_CLOCKWORK_PORTAL_ALTAR_20261214.zip",
        "static/front/warband/five_covenant_sanctum_hero.jpg",
        "warband/art/vorath_card_frame_v01.webp",
        "warband/art/vorath_stat_plaque_v01.webp",
    ):
        assert (ROOT / rel).is_file(), f"Missing referenced local asset: {rel}"


def test_refraction_and_games_browser_responsive_zero_overflow(base_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            for route in ("/", "/refraction/", "/games/", "/warband/", "/links/"):
                for width, height in ((320, 680), (390, 844), (1280, 900)):
                    ctx = browser.new_context(viewport={"width": width, "height": height})
                    page = ctx.new_page()
                    errs = []
                    page.on("pageerror", lambda e: errs.append(str(e)))
                    resp = page.goto(f"{base_url}{route}", wait_until="domcontentloaded", timeout=30000)
                    assert resp is not None and resp.status == 200, f"{route} @ {width} failed"
                    if route == "/refraction/" and width == 1280:
                        page.wait_for_function("document.querySelector('.ks-art img')?.complete", timeout=20000)
                    assert not errs, f"{route} @ {width} page errors: {errs}"
                    overflow = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
                    assert overflow <= 1, f"{route} @ {width}px horizontal overflow: {overflow}px"
                    if route == "/refraction/" and width == 1280:
                        nw = page.evaluate("document.querySelector('.ks-art img').naturalWidth")
                        assert nw == 1600, f"Hero image failed load: naturalWidth={nw}"
                        href = page.locator("#refraction-ks-cta").get_attribute("href")
                        assert href and LIVE_KS in href
                        p_href = page.locator("#refraction-printables-cta").get_attribute("href")
                        assert p_href == PRINTABLES_TRIO
                    if route == "/warband/" and width in (390, 1280):
                        h_cta = page.locator("#warband-printables-hero-cta")
                        c_cta = page.locator("#warband-printables-cta")
                        assert h_cta.get_attribute("href") == PRINTABLES_TRIO
                        assert c_cta.get_attribute("href") == PRINTABLES_TRIO
                        assert h_cta.is_visible()
                        assert c_cta.is_visible()
                    if route == "/links/" and width in (390, 1280):
                        p_cta = page.locator("#links-printables-trio-cta")
                        r_cta = page.locator("#links-refraction-hub-cta")
                        assert p_cta.get_attribute("href") == PRINTABLES_TRIO
                        assert r_cta.get_attribute("href") == "/refraction/"
                        assert p_cta.is_visible()
                        assert r_cta.is_visible()
                    if route == "/" and width in (390, 1280):
                        hp_cta = page.locator("#home-printables-trio-cta")
                        hr_cta = page.locator("#home-refraction-hub-cta")
                        assert hp_cta.get_attribute("href") == PRINTABLES_TRIO
                        assert hr_cta.get_attribute("href") == "/refraction/"
                        assert hp_cta.is_visible()
                        assert hr_cta.is_visible()
                    ctx.close()
        finally:
            browser.close()
