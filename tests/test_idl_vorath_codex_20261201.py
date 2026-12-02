"""Regression suite for Vorath Codex Volumes I-IV readers, /literature/, and /channels/."""
from __future__ import annotations

import functools
import http.server
import pathlib
import re
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]
VOLUMES = [
    "the-vorath-codex-vol1",
    "the-vorath-codex-vol2",
    "the-vorath-codex-vol3",
    "the-vorath-codex-vol4",
]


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


def test_vorath_codex_static_contracts():
    lit_html = (ROOT / "literature" / "index.html").read_text(encoding="utf-8")
    ch_html = (ROOT / "channels" / "index.html").read_text(encoding="utf-8")
    sm_xml = (ROOT / "sitemap.xml").read_text(encoding="utf-8")

    for slug in VOLUMES:
        vol_dir = ROOT / "literature" / slug
        page = vol_dir / "index.html"
        webp = vol_dir / "frontispiece.webp"
        assert page.is_file(), f"Missing {page}"
        assert webp.is_file() and webp.stat().st_size > 10000, f"Missing/tiny {webp}"

        txt = page.read_text(encoding="utf-8")
        assert "fonts.googleapis.com" not in txt, f"External font import found in {slug}"
        assert not re.findall(r"[\U00010000-\U0010ffff]|&#x1F[0-9A-Fa-f]{3};|&#x2600;|☀️", txt), (
            f"Emoji found in {slug}"
        )
        assert "/literature/" in txt, f"Missing /literature/ backlink in {slug}"
        assert "frontispiece.webp" in txt, f"Expected WebP frontispiece in {slug}"
        assert f"/literature/{slug}/" in lit_html, f"/literature/ missing link to {slug}"
        assert f"/literature/{slug}/" in ch_html, f"/channels/ missing link to {slug}"
        assert f"https://northstarprime.net/literature/{slug}/" in sm_xml, f"sitemap missing {slug}"

    assert "&#x1F4D6;" not in ch_html


def test_vorath_codex_playwright_themes_images_and_layout(static_site_url):
    routes = [
        "/literature/",
        "/channels/",
        *(f"/literature/{slug}/" for slug in VOLUMES),
    ]
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        try:
            for vw, vh in ((1280, 800), (390, 844)):
                page = browser.new_page(viewport={"width": vw, "height": vh})
                errors: list[str] = []
                page.on("pageerror", lambda err: errors.append(f"pageerror: {err}"))
                page.on("console", lambda msg: errors.append(f"console: {msg.text}") if msg.type == "error" else None)

                for route in routes:
                    resp = page.goto(f"{static_site_url}{route}", wait_until="networkidle")
                    assert resp and resp.status == 200, f"{route} returned {resp.status if resp else None}"
                    bad_imgs = page.evaluate(
                        """async () => {
                            const imgs = Array.from(document.images).filter(img => {
                              const cs = getComputedStyle(img);
                              return cs.display !== 'none' && img.offsetParent !== null;
                            });
                            for (const img of imgs) {
                              img.scrollIntoView({behavior: 'instant', block: 'center'});
                              await new Promise(r => requestAnimationFrame(r));
                            }
                            await Promise.all(imgs.map(img => img.complete ? Promise.resolve() : new Promise(res => {
                              img.addEventListener('load', res, {once: true});
                              img.addEventListener('error', res, {once: true});
                              setTimeout(res, 3000);
                            })));
                            window.scrollTo(0, 0);
                            return imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src);
                        }"""
                    )
                    assert not bad_imgs, f"Broken images on {route} at {vw}x{vh}: {bad_imgs}"
                    overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 2")
                    assert not overflow, f"Horizontal overflow on {route} at {vw}x{vh}"

                # Interactive theme switches on all 4 volumes
                page.goto(f"{static_site_url}/literature/the-vorath-codex-vol1/", wait_until="networkidle")
                page.get_by_role("button", name="PARCHMENT").click()
                assert "theme-parchment" in page.evaluate("() => document.body.className")

                page.goto(f"{static_site_url}/literature/the-vorath-codex-vol2/", wait_until="networkidle")
                page.locator("#themeBtn").click()
                assert page.evaluate("() => document.body.getAttribute('data-theme')") == "sepia"
                assert page.locator("#themeBtn").inner_text().strip() == "THEME: SEPIA"

                page.goto(f"{static_site_url}/literature/the-vorath-codex-vol3/", wait_until="networkidle")
                page.locator("#btn-theme-solar").click()
                assert "theme-solar" in page.evaluate("() => document.body.className")

                page.goto(f"{static_site_url}/literature/the-vorath-codex-vol4/", wait_until="networkidle")
                page.get_by_role("button", name="PARCHMENT").click()
                assert "theme-parchment" in page.evaluate("() => document.body.className")
                assert page.locator(".theme-buttons .btn.active").inner_text().strip() == "PARCHMENT"

                # Channels IDL Volume I toggle
                page.goto(f"{static_site_url}/channels/", wait_until="networkidle")
                page.locator(".tab-card", has_text="IDL: LITERATURE").click()
                page.get_by_role("button", name="FOUNDATION: VOL. I (SOLAR ARCHIVE)").click()
                assert page.locator("#idl-vol-1").is_visible()

                assert not errors, f"Browser errors at {vw}x{vh}: {errors}"
                page.close()
        finally:
            browser.close()
