"""Wave 4 Public-Facing Overhaul verification for /play/, /watch/, /3d-prints/, and /chromatic/."""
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

WAVE4_PAGES = {
    "play/index.html": ("/play/", "play_page"),
    "watch/index.html": ("/watch/", "watch_page"),
    "3d-prints/index.html": ("/3d-prints/", "3d_prints_page"),
    "chromatic/index.html": ("/chromatic/", "chromatic_page"),
}

EMOJI_RE = re.compile(r"[\U00010000-\U0010ffff]")
GUMROAD_HREF_RE = re.compile(r'href="(https://andrewcog\.gumroad\.com[^"]*)"')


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


def test_wave4_static_hygiene_meta_and_utms():
    for rel, (_route, expected_medium) in WAVE4_PAGES.items():
        path = ROOT / rel
        raw_bytes = path.read_bytes()
        assert b"\r" not in raw_bytes, f"CRLF detected in {rel}"
        html = raw_bytes.decode("utf-8")

        assert not EMOJI_RE.search(html), f"Raw emoji found in {rel}"
        assert "patreon.com" not in html.lower(), f"Stale Patreon URL in {rel}"
        assert "kickstarter.com" not in html.lower(), f"Cancelled Kickstarter URL in {rel}"
        assert html.count('<script src="/static/front/nsp-src-attribution.js" defer></script>') == 1, (
            f"{rel} must load nsp-src-attribution.js exactly once"
        )

        # Complete OG + Twitter card metadata
        for meta_marker in [
            'property="og:title"',
            'property="og:description"',
            'property="og:image"',
            'property="og:image:alt"',
            'name="twitter:card"',
            'name="twitter:title"',
            'name="twitter:description"',
            'name="twitter:image"',
            'name="twitter:image:alt"',
        ]:
            assert meta_marker in html, f"{rel} missing {meta_marker}"

        # 100% lowercase Gumroad UTM attribution on HTML anchors
        gumroad_hrefs = GUMROAD_HREF_RE.findall(html)
        assert gumroad_hrefs, f"Expected live Gumroad links on {rel}"
        for href in gumroad_hrefs:
            assert "utm_source=northstarprime.net" in href, f"Missing utm_source on {rel}: {href}"
            assert f"utm_medium={expected_medium}" in href, f"Wrong/missing utm_medium on {rel}: {href}"
            assert href == href.lower(), f"Non-lowercase Gumroad UTM link on {rel}: {href}"


def test_wave4_page_specific_contracts():
    play_html = (ROOT / "play" / "index.html").read_text(encoding="utf-8")
    assert "Thanksgiving Feast" not in play_html
    assert "id=\"play-search\"" in play_html
    assert "id=\"play-offline-strip\"" in play_html
    for link in ["/software/", "/warband/", "/minecraft/", "/store/?utm_source=northstarprime.net&amp;utm_medium=play_page"]:
        assert link in play_html, f"/play/ missing {link}"

    watch_html = (ROOT / "watch" / "index.html").read_text(encoding="utf-8")
    assert "Google Flow Ultra" not in watch_html
    assert "https://www.youtube.com/@northstarprimenet" in watch_html
    assert "https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm" in watch_html
    assert "uv2028_campaign_spot_web_16x9.mp4" in watch_html
    assert "/vorath2028/" in watch_html
    assert "id=\"watch-constellation-strip\"" in watch_html
    assert "id=\"watch-vaults-strip\"" in watch_html

    prints_html = (ROOT / "3d-prints" / "index.html").read_text(encoding="utf-8")
    assert "Digital STL files deliver instantly from Gumroad — your receipt link holds your files." in prints_html
    assert "id=\"refraction-hybrid-bridge\"" in prints_html
    assert "not yet physically resin-test-printed" in prints_html
    assert "lost-wax metal casting" in prints_html
    assert "id=\"prints-lightbox\"" in prints_html
    assert "wb-reveler-75" in prints_html

    chrom_html = (ROOT / "chromatic" / "index.html").read_text(encoding="utf-8")
    assert "id=\"chromatic-delivery-bar\"" in chrom_html
    assert "id=\"chromatic-featured-vaults\"" in chrom_html
    assert "id=\"chromatic-search\"" in chrom_html
    for slug in [
        "vorath-death-metal-font-studio-master",
        "vorath-chromatic-display-teaser-sampler",
        "vorath-holiday-sunset-art-vault",
        "ifqgib",
        "anodized-empires-and-anomalies-collector-vault",
    ]:
        assert slug in chrom_html, f"/chromatic/ missing verified vault {slug}"

    # Validate JSON-LD parses cleanly on all 4 pages
    ld_re = re.compile(r'<script type="application/ld\+json">([\s\S]*?)</script>')
    for rel in WAVE4_PAGES:
        raw = (ROOT / rel).read_text(encoding="utf-8")
        blocks = ld_re.findall(raw)
        assert blocks, f"Missing JSON-LD on {rel}"
        for b in blocks:
            data = json.loads(b)
            assert "@context" in data


def test_wave4_playwright_interactive_responsive_and_forced_colors(static_base_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            # 1. Desktop + Mobile layout, zero overflow, zero console/page errors, zero broken images
            for width, height in [(1440, 900), (390, 844), (320, 568)]:
                ctx = browser.new_context(viewport={"width": width, "height": height})
                page = ctx.new_page()
                errors: list[str] = []
                page.on("pageerror", lambda err: errors.append(str(err)))
                for _rel, (route, _med) in WAVE4_PAGES.items():
                    resp = page.goto(f"{static_base_url}{route}", wait_until="networkidle", timeout=20000)
                    assert resp is not None and resp.status == 200
                    sw = page.evaluate(
                        "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                    )
                    assert sw <= width, f"{route} horizontal overflow at {width}x{height}: {sw}"
                    broken_imgs = page.evaluate(
                        """async () => {
                            const imgs = Array.from(document.querySelectorAll('img'));
                            for (const img of imgs) {
                                const s = getComputedStyle(img);
                                if (s.display === 'none' || s.visibility === 'hidden') continue;
                                if (!img.complete || img.naturalWidth === 0) {
                                    img.scrollIntoView({behavior: 'instant', block: 'center'});
                                    await new Promise(resolve => {
                                        if (img.complete && img.naturalWidth > 0) return resolve();
                                        const done = () => resolve();
                                        img.addEventListener('load', done, {once: true});
                                        img.addEventListener('error', done, {once: true});
                                        setTimeout(done, 4000);
                                    });
                                }
                            }
                            return imgs.filter(img => {
                                const s = getComputedStyle(img);
                                if (s.display === 'none' || s.visibility === 'hidden') return false;
                                return !img.complete || img.naturalWidth === 0;
                            }).map(i => i.getAttribute('src'));
                        }"""
                    )
                    assert not broken_imgs, f"Broken images on {route} at {width}x{height}: {broken_imgs}"
                assert not errors, f"Page errors at {width}x{height}: {errors}"
                ctx.close()

            # 2. Interactive filter tests on /play/ and /chromatic/, clip switcher on /watch/, SKU search on /3d-prints/
            ctx = browser.new_context(viewport={"width": 1440, "height": 900})
            page = ctx.new_page()

            # /play/ search + pill + clear
            page.goto(f"{static_base_url}/play/", wait_until="networkidle")
            assert "Showing 8 of 8 playable hubs" in page.locator("#play-filter-count").inner_text()
            page.locator('.play-pill[data-pfilter="logic-stem"]').click()
            assert "Showing 3 of 8 playable hubs" in page.locator("#play-filter-count").inner_text()
            page.locator("#play-search").fill("Island Mint")
            assert "Showing 1 of 8 playable hubs" in page.locator("#play-filter-count").inner_text()
            page.locator("#play-filter-clear").click()
            assert "Showing 8 of 8 playable hubs" in page.locator("#play-filter-count").inner_text()

            # /watch/ clip switcher
            page.goto(f"{static_base_url}/watch/", wait_until="networkidle")
            page.locator(".clip-btn").nth(4).click()
            assert "Vorath 2028" in page.locator("#active-title").inner_text()

            # /3d-prints/ multi-word SKU search preserved
            page.goto(f"{static_base_url}/3d-prints/", wait_until="networkidle")
            assert "Showing 16 of 16 models" in page.locator("#prints-count").inner_text()
            page.locator("#prints-search").fill("32mm dragon")
            assert "Showing 1 of 16 models" in page.locator("#prints-count").inner_text()

            # /chromatic/ search + pill + empty state + reset
            page.goto(f"{static_base_url}/chromatic/", wait_until="networkidle")
            assert "Showing 24 of 24 releases" in page.locator("#chromatic-filter-count").inner_text()
            page.locator('.chromatic-pill[data-cfilter="fonts-tools"]').click()
            assert "Showing 3 of 24 releases" in page.locator("#chromatic-filter-count").inner_text()
            page.locator('.chromatic-pill[data-cfilter="free"]').click()
            assert "Showing 2 of 24 releases" in page.locator("#chromatic-filter-count").inner_text()
            page.locator("#chromatic-search").fill("zzzz-no-match")
            assert page.locator("#chromatic-empty-state").is_visible()
            page.locator("#chromatic-empty-reset").click()
            assert "Showing 24 of 24 releases" in page.locator("#chromatic-filter-count").inner_text()
            ctx.close()

            # 3. Forced-colors active zero-leak & zero-overflow check on /watch/ and /chromatic/
            for route in ["/watch/", "/chromatic/"]:
                ctx = browser.new_context(viewport={"width": 1280, "height": 800}, forced_colors="active")
                page = ctx.new_page()
                page.goto(f"{static_base_url}{route}", wait_until="networkidle")
                leaks = page.evaluate(
                    """() => {
                        const out = [];
                        for (const el of document.querySelectorAll('body *:not(img):not(picture):not(video):not(canvas):not(svg)')) {
                            const r = el.getBoundingClientRect();
                            if (r.width === 0 || r.height === 0) continue;
                            const s = getComputedStyle(el);
                            if (s.backgroundImage !== 'none' || s.borderImageSource !== 'none') {
                                out.push({tag: el.tagName, cls: el.className, bg: s.backgroundImage, bi: s.borderImageSource});
                            }
                        }
                        return out;
                    }"""
                )
                assert not leaks, f"Forced-colors leaks on {route}: {leaks[:5]}"
                ctx.close()
        finally:
            browser.close()
