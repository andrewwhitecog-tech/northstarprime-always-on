"""Regression and behavior tests for upgraded /software/ hub (PR 2026-12-08)."""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import socketserver
import threading
import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
SOFTWARE_HTML = ROOT / "software" / "index.html"


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


@pytest.fixture(scope="module")
def site_url():
    handler = functools.partial(_QuietHandler, directory=str(ROOT))
    with http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            httpd.shutdown()


def test_software_hub_policy_links_and_brand_firewalls():
    text = SOFTWARE_HTML.read_text(encoding="utf-8")
    # Required existing anchors preserved
    for anchor in ('id="chronosphere"', 'id="product-title"', 'id="prism-forge"', 'id="prism-forge-title"'):
        assert anchor in text, f"Missing preserved anchor {anchor}"
    # Verified live paid checkout URLs
    assert "https://andrewcog.gumroad.com/l/tnpdlx?src=software" in text
    assert "https://andrewcog.gumroad.com/l/vorath-dast-360?src=software" in text
    assert "https://andrewcog.gumroad.com/l/xjprny?src=software" in text
    assert "https://andrewwhitecog-tech.itch.io/" in text
    # Brand Line v2.0 firewall compliance
    lower = text.lower()
    assert "sovereign" not in lower, "Banned term 'sovereign' found on /software/"
    assert "coogi" not in lower, "Banned trademark 'coogi' found on /software/"
    assert "infinite drift" not in lower, "Retired alias 'infinite drift' found on /software/"
    # Disclosures present
    assert "not approved by or associated with mojang" in lower
    assert "not medical advice" in lower
    assert "not tax or legal advice" in lower
    # JSON-LD valid (both CollectionPage for Chronosphere guard & ItemList catalog)
    blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', text, re.S)
    assert len(blocks) == 2, f"Expected 2 JSON-LD blocks, found {len(blocks)}"
    cp = json.loads(blocks[0])
    il = json.loads(blocks[1])
    assert cp["@type"] == "CollectionPage" and cp["mainEntity"]["softwareVersion"] == "1.0.0"
    assert il["@type"] == "ItemList" and il["numberOfItems"] == len(il["itemListElement"]) == 8


def test_software_hub_render_filters_zero_overflow(site_url):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True, args=["--mute-audio"])
        try:
            for vw, vh in [(320, 568), (390, 844), (1280, 800)]:
                ctx = browser.new_context(viewport={"width": vw, "height": vh})
                page = ctx.new_page()
                page_errors = []
                bad_local = []
                page.on("pageerror", lambda err, e=page_errors: e.append(str(err)))
                page.on(
                    "response",
                    lambda r, b=bad_local: b.append((r.status, r.url))
                    if r.url.startswith(site_url) and r.status >= 400
                    else None,
                )
                resp = page.goto(f"{site_url}/software/", wait_until="domcontentloaded")
                assert resp is not None and resp.status == 200
                page.wait_for_timeout(450)
                metrics = page.evaluate("""() => {
                    const sw = document.documentElement.scrollWidth;
                    const iw = window.innerWidth;
                    const imgs = [...document.querySelectorAll('img')];
                    const broken = imgs.filter(i => i.complete && i.naturalWidth === 0 && i.offsetParent !== null).map(i => i.getAttribute('src'));
                    const cardRatios = [...document.querySelectorAll('img.card-media')].map(i => {
                        const r = i.getBoundingClientRect();
                        return r.height > 0 ? +(r.width / r.height).toFixed(2) : 0;
                    });
                    const totalItems = document.querySelectorAll('[data-tier]').length;
                    return {sw, iw, broken, cardRatios, totalItems};
                }""")
                assert not page_errors, f"Page errors at {vw}x{vh}: {page_errors}"
                assert not bad_local, f"Broken local responses at {vw}x{vh}: {bad_local}"
                assert not metrics["broken"], f"Broken images at {vw}x{vh}: {metrics['broken']}"
                assert metrics["sw"] <= metrics["iw"], f"Overflow at {vw}x{vh}: {metrics['sw']} > {metrics['iw']}"
                assert metrics["totalItems"] == 15
                assert all(1.65 <= r <= 1.90 for r in metrics["cardRatios"]), f"Bad card image aspect ratios at {vw}x{vh}: {metrics['cardRatios']}"

                for tier, expected in [("pro", 4), ("mods", 4), ("oss", 4), ("web", 3), ("all", 15)]:
                    btn = page.locator(f'button.filter-btn[data-filter="{tier}"]')
                    btn.click()
                    page.wait_for_timeout(100)
                    vis = page.evaluate("""() => [...document.querySelectorAll('[data-tier]')].filter(el => !el.hidden).length""")
                    assert vis == expected, f"Tier {tier} at {vw}x{vh}: expected {expected} visible, got {vis}"
                ctx.close()
        finally:
            browser.close()
