"""Regression & Subpath Runtime Suite for VORATH: PARALLAX SANCTUM (/arcade/custom/vorath-parallax-sanctum/)."""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import threading
import xml.etree.ElementTree as ET

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]
CABINET = ROOT / "arcade" / "custom" / "vorath-parallax-sanctum"


def test_parallax_sanctum_static_assets_and_metadata():
    index_html = (CABINET / "index.html").read_text(encoding="utf-8")
    assert 'rel="canonical" href="https://northstarprime.net/arcade/custom/vorath-parallax-sanctum/"' in index_html
    assert 'property="og:image"' in index_html
    assert 'painted_parallax_sanctum_hero.jpg' in index_html
    assert (CABINET / "assets" / "art" / "painted_parallax_sanctum_hero.jpg").stat().st_size > 20_000
    assert (CABINET / "assets" / "art" / "painted_trompe_eye_mural.jpg").stat().st_size > 20_000

    # Verify all 32 mastered voice clips + manifest exist cleanly on disk
    manifest = json.loads((CABINET / "assets" / "voice" / "manifest.json").read_text(encoding="utf-8"))
    assert manifest["count"] == 32
    seen_files = {entry["file"] for entry in manifest["lines"].values()}
    assert len(seen_files) == 32
    for fname in seen_files:
        assert (CABINET / "assets" / "voice" / fname).stat().st_size > 1000, fname

    # Verify real mastered Suno music loops & cathedral foley SFX
    for audio_name in (
        "bgm_foyer_nocturne.mp3",
        "bgm_subterranean_vorath_suno_loop.mp3",
        "bgm_vorath_obsidian_loom_136bpm_loop.mp3",
        "sfx_obsidian_impact.mp3",
        "sfx_eye_portal_chime.mp3",
        "sfx_vorath_trial_bell.mp3",
    ):
        assert (CABINET / "assets" / "audio" / audio_name).stat().st_size > 1000, audio_name


def test_parallax_sanctum_registered_in_arcade_catalog_cards_and_sitemaps():
    catalog = json.loads((ROOT / "arcade" / "catalog.json").read_text(encoding="utf-8"))
    slugs = [item.get("slug") for item in catalog.get("entries", catalog.get("games", []))]
    # catalog.json uses either `entries` or `items` or `games` — inspect JSON robustly
    all_text = (ROOT / "arcade" / "catalog.json").read_text(encoding="utf-8")
    assert '"vorath-parallax-sanctum"' in all_text
    assert "/arcade/custom/vorath-parallax-sanctum/" in (ROOT / "arcade" / "arcade-cards.p0.js").read_text(encoding="utf-8")

    for sm_rel in ("sitemap.xml", "arcade/sitemap_arcade.xml"):
        sm_text = (ROOT / sm_rel).read_text(encoding="utf-8")
        ET.fromstring(sm_text)
        assert "https://northstarprime.net/arcade/custom/vorath-parallax-sanctum/" in sm_text


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


class FastTestServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    request_queue_size = 128
    daemon_threads = True


def test_parallax_sanctum_boots_cleanly_at_storefront_subpath():
    sync_api = pytest.importorskip("playwright.sync_api")
    server = FastTestServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_api.sync_playwright() as p:
            browser = None
            try:
                browser = p.chromium.launch(
                    headless=True,
                    channel="chrome",
                    args=["--mute-audio", "--use-gl=angle", "--use-angle=d3d11", "--enable-webgl", "--ignore-gpu-blocklist"],
                )
            except Exception:
                try:
                    browser = p.chromium.launch(
                        headless=True,
                        args=["--mute-audio", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
                    )
                except sync_api.Error:
                    pytest.skip("no browser on this runner")

            errors = []
            http_errors = []
            ctx = browser.new_context(viewport={"width": 1280, "height": 740})
            page = ctx.new_page()
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("response", lambda r: http_errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)

            page.goto(f"http://127.0.0.1:{server.server_port}/arcade/custom/vorath-parallax-sanctum/", wait_until="commit", timeout=25000)
            page.wait_for_function("() => Boolean(window.__PARALLAX_SANCTUM__)", timeout=45000)
            page.wait_for_timeout(500)
            state = page.evaluate("() => window.__PARALLAX_SANCTUM__.getState()")
            assert state["chamberCount"] == 9
            assert page.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")

            # Verify /arcade/ hub renders the new flagship card link cleanly
            hub = ctx.new_page()
            hub.goto(f"http://127.0.0.1:{server.server_port}/arcade/", wait_until="commit", timeout=25000)
            hub.wait_for_selector("a[href='/arcade/custom/vorath-parallax-sanctum/']", timeout=20000)

            assert errors == [], errors
            assert http_errors == [], http_errors
            ctx.close()
            browser.close()
    finally:
        server.shutdown()
