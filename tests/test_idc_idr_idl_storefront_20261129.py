"""Regression & Playwright verification for /idl/, /idc/, /idc-programming/, /literature/, /sacred-worlds/, /idr/."""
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


class _ThreadedServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 64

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


def test_idc_idr_idl_static_contracts_and_ctas():
    idl_transit = (ROOT / "idl" / "index.html").read_text(encoding="utf-8")
    idc_transit = (ROOT / "idc" / "index.html").read_text(encoding="utf-8")
    lit_html = (ROOT / "literature" / "index.html").read_text(encoding="utf-8")
    idc_prog = (ROOT / "idc-programming" / "index.html").read_text(encoding="utf-8")

    assert 'url=/literature/' in idl_transit
    assert 'href="https://northstarprime.net/literature/"' in idl_transit
    assert '/sacred-worlds/' in idl_transit and '/comics/' in idl_transit
    assert "forced-colors" in idl_transit and ":focus-visible" in idl_transit

    assert "<title>IDC — NorthStar Prime Transit</title>" in idc_transit
    assert "<h1>IDC</h1>" in idc_transit
    assert "nsp-ag-35routes-transit-redirects-fc-20261120" in idc_transit

    for slug in (
        "vorath-codex-collector-compendium",
        "ehzznt",
        "uncle-vorath-blazin-beaver-issue-01",
    ):
        assert f"https://andrewcog.gumroad.com/l/{slug}" in lit_html

    for slug in (
        "anodized-empires-and-anomalies-collector-vault",
        "northstar-2026-free-mega-sampler",
    ):
        assert f"https://andrewcog.gumroad.com/l/{slug}" in idc_prog
    assert 'href="/idr/"' in idc_prog and 'href="/idl/"' in idc_prog

    for txt in (idl_transit, idc_transit, lit_html, idc_prog):
        assert not re.findall(r"[\U00010000-\U0010ffff]", txt)


def test_idc_idr_idl_playwright_responsive_and_forced_colors(static_site_url):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox", "--disable-webgl"])
        try:
            ctx = browser.new_context(viewport={"width": 1280, "height": 800})
            ctx.route(
                "**/*",
                lambda route, _req=None, b=static_site_url: route.continue_()
                if route.request.url.startswith(b)
                or route.request.url.startswith("data:")
                or route.request.url.startswith("blob:")
                else route.abort(),
            )
            # Hold auto-redirect on transit pages using JS-disabled context + 204 navigation hold
            transit_ctx = browser.new_context(viewport={"width": 1280, "height": 800}, java_script_enabled=False)
            transit_page = transit_ctx.new_page()
            transit_page.route(
                "**/*",
                lambda route: route.abort()
                if not (route.request.url.startswith(static_site_url) or route.request.url.startswith("data:") or route.request.url.startswith("blob:"))
                else (
                    route.fulfill(status=204, body="")
                    if route.request.is_navigation_request() and route.request.url not in (f"{static_site_url}/idl/", f"{static_site_url}/idc/")
                    else route.continue_()
                ),
            )
            for t_route in ("/idl/", "/idc/"):
                transit_page.goto(f"{static_site_url}{t_route}", wait_until="domcontentloaded", timeout=30000)
                for vw, vh in ((1280, 800), (390, 844), (320, 568)):
                    transit_page.set_viewport_size({"width": vw, "height": vh})
                    transit_page.wait_for_timeout(80)
                    assert not transit_page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth + 1")
                transit_page.emulate_media(forced_colors="active")
                transit_page.wait_for_timeout(80)
                transit_page.emulate_media(forced_colors="none")
            transit_ctx.close()

            page = ctx.new_page()
            for route in ("/literature/", "/idc-programming/", "/idr/", "/sacred-worlds/"):
                errors: list[str] = []
                page.on("pageerror", lambda e, sink=errors: sink.append(str(e)))
                page.goto(f"{static_site_url}{route}", wait_until="domcontentloaded", timeout=60000)
                page.wait_for_timeout(200)
                for vw, vh in ((1280, 800), (390, 844), (320, 568)):
                    page.set_viewport_size({"width": vw, "height": vh})
                    page.wait_for_timeout(120)
                    overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth + 1")
                    assert not overflow, f"Overflow on {route} at {vw}x{vh}"
                assert not errors, f"Page errors on {route}: {errors}"
        finally:
            browser.close()
