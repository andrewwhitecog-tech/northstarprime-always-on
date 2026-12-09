"""Wave 5 Public-Facing Polish verification for README.md, /tarot/, /stickers/, /renalshield/, and /ckd-kitchen/."""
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

WAVE5_HTML_ROUTES = [
    ("tarot/index.html", "/tarot/"),
    ("stickers/index.html", "/stickers/"),
    ("renalshield/index.html", "/renalshield/"),
    ("ckd-kitchen/index.html", "/ckd-kitchen/"),
]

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


def test_wave5_readme_no_retired_app_host_and_lf():
    raw_bytes = (ROOT / "README.md").read_bytes()
    assert b"\r" not in raw_bytes, "CRLF detected in README.md"
    txt = raw_bytes.decode("utf-8")
    assert "app.northstarprime.net" not in txt.lower(), "Retired app.northstarprime.net still in README.md"
    for route in ["/store/", "/play/", "/watch/", "/minecraft/", "/software/", "/warband/", "/tarot/", "/stickers/", "/renalshield/", "/ckd-kitchen/"]:
        assert route in txt, f"README.md missing live route {route}"


def test_wave5_html_hygiene_meta_utms_and_firewalls():
    expected_utm = {
        "tarot/index.html": "tarot_page",
        "stickers/index.html": "stickers_page",
        "ckd-kitchen/index.html": "ckd_kitchen_page",
    }
    for rel, _route in WAVE5_HTML_ROUTES:
        raw_bytes = (ROOT / rel).read_bytes()
        assert b"\r" not in raw_bytes, f"CRLF detected in {rel}"
        html = raw_bytes.decode("utf-8")
        assert not EMOJI_RE.search(html), f"Raw emoji in {rel}"
        assert "app.northstarprime.net" not in html.lower(), f"Retired app host in {rel}"
        assert "patreon.com" not in html.lower(), f"Stale Patreon in {rel}"

        for marker in [
            'property="og:title"',
            'property="og:description"',
            'property="og:image"',
            'property="og:image:alt"',
            'name="twitter:card"',
            'name="twitter:title"',
            'name="twitter:description"',
            'name="twitter:image"',
            'name="twitter:image:alt"',
            'href="#main"',
            'id="main"',
        ]:
            assert marker in html, f"{rel} missing {marker}"

        # Validate JSON-LD parses cleanly
        blocks = re.findall(r'<script type="application/ld\+json">([\s\S]*?)</script>', html)
        assert blocks, f"Missing JSON-LD in {rel}"
        for b in blocks:
            data = json.loads(b)
            assert "@context" in data

        if rel in expected_utm:
            med = expected_utm[rel]
            hrefs = GUMROAD_HREF_RE.findall(html)
            assert hrefs, f"Expected Gumroad links in {rel}"
            for h in hrefs:
                assert "utm_source=northstarprime.net" in h, f"Missing utm_source in {rel}: {h}"
                assert f"utm_medium={med}" in h, f"Wrong utm_medium in {rel}: {h}"
                assert h == h.lower(), f"Non-lowercase Gumroad link in {rel}: {h}"
            assert html.count('<script src="/static/front/nsp-src-attribution.js" defer></script>') == 1

    # Tarot specific
    tarot = (ROOT / "tarot" / "index.html").read_text(encoding="utf-8")
    for slug in ("pshjy", "fztoe", "djcodu"):
        assert f"https://andrewcog.gumroad.com/l/{slug}?utm_source=northstarprime.net&amp;utm_medium=tarot_page" in tarot
    assert 'id="tarot-delivery-bar"' in tarot
    assert 'id="tarot-editions-shelf"' in tarot

    # Stickers specific (exact 6 .collection-tag preserved!)
    stickers = (ROOT / "stickers" / "index.html").read_text(encoding="utf-8")
    assert stickers.count('class="collection-tag"') == 6, "Must preserve exact 6 .collection-tag spans"
    assert 'href="/stickerforge/comedy-vault/"' in stickers
    for slug in (
        "comedy-sticker-mega-bundle-144",
        "crucifix-atelier-complete-107-bundle",
        "crucifix-atelier-vol1-chrome-steel",
        "crucifix-atelier-vol2-cathedral-jewels",
        "crucifix-atelier-vol3-blacklight-visionary",
        "acid-voxel-halloween-45-pack",
    ):
        assert f"https://andrewcog.gumroad.com/l/{slug}?utm_source=northstarprime.net&amp;utm_medium=stickers_page" in stickers

    # Strict Plain-Medical Firewall on /renalshield/ and /ckd-kitchen/ (ZERO VORATH bleed; B0HV4Y1M7P held off)
    for rel in ("renalshield/index.html", "ckd-kitchen/index.html"):
        low = (ROOT / rel).read_text(encoding="utf-8").lower()
        for forbidden in ("vorath", "alchemy", "grimoire", "relic", "ritual", "sovereign", "mystery-school", "nsp_signal_eye", "b0hv4y1m7p"):
            assert forbidden not in low, f"Brand-firewall violation '{forbidden}' in {rel}"


def test_wave5_playwright_responsive_and_forced_colors(static_base_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            for width, height in [(1440, 900), (390, 844), (320, 568)]:
                ctx = browser.new_context(viewport={"width": width, "height": height})
                page = ctx.new_page()
                errors: list[str] = []
                page.on("pageerror", lambda err: errors.append(str(err)))
                for _rel, route in WAVE5_HTML_ROUTES:
                    resp = page.goto(f"{static_base_url}{route}", wait_until="domcontentloaded", timeout=20000)
                    assert resp is not None and resp.status == 200
                    page.wait_for_timeout(120)
                    sw = page.evaluate(
                        "Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0)"
                    )
                    assert sw <= width, f"{route} overflow at {width}x{height}: scrollWidth={sw}"
                    broken_local = page.evaluate(
                        """async () => {
                            const imgs = Array.from(document.querySelectorAll('img')).filter(i => {
                                const src = i.getAttribute('src') || '';
                                return src.startsWith('/') || src.startsWith('./');
                            });
                            for (const img of imgs) {
                                const s = getComputedStyle(img);
                                if (s.display === 'none' || s.visibility === 'hidden') continue;
                                if (!img.complete || img.naturalWidth === 0) {
                                    img.scrollIntoView({behavior: 'instant', block: 'center'});
                                    await new Promise(res => {
                                        if (img.complete && img.naturalWidth > 0) return res();
                                        img.addEventListener('load', res, {once: true});
                                        img.addEventListener('error', res, {once: true});
                                        setTimeout(res, 3000);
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
                    assert not broken_local, f"Broken local images on {route} at {width}x{height}: {broken_local}"
                assert not errors, f"Page errors at {width}x{height}: {errors}"
                ctx.close()

            # Strict forced-colors active zero-leak check across all 4 routes
            for _rel, route in WAVE5_HTML_ROUTES:
                ctx = browser.new_context(viewport={"width": 1280, "height": 800}, forced_colors="active")
                page = ctx.new_page()
                page.goto(f"{static_base_url}{route}", wait_until="domcontentloaded", timeout=20000)
                page.wait_for_timeout(120)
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
