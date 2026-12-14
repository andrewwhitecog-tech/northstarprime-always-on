"""Regression & Built-Site Runtime Suite for VORATH: PARALLAX SANCTUM (/arcade/custom/vorath-parallax-sanctum/)."""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import sys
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
    assert "fonts.googleapis.com" not in index_html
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
        "sfx_oilslick_shard_chime.mp3",
        "sfx_prism_burst_ignition.mp3",
        "sfx_scythe_slash_sparks.mp3",
        "sfx_vorath_trial_bell.mp3",
        "sfx_eye_portal_chime.mp3",
        "sfx_vorath_whisper.mp3",
    ):
        assert (CABINET / "assets" / "audio" / audio_name).stat().st_size > 1000, audio_name


def test_parallax_sanctum_literal_audio_paths_rewrite_for_pages_build():
    """All 42 .mp3 references are literal site-root paths rewritten by build_pages_artifact.py."""
    js_files = list((CABINET / "assets").glob("index-*.js"))
    assert len(js_files) == 1, f"Expected single built JS bundle, got {js_files}"
    js_path = js_files[0]
    raw_js = js_path.read_text(encoding="utf-8")

    literal_mp3s = sorted(
        set(re.findall(r"/arcade/custom/vorath-parallax-sanctum/assets/[^\"'`\s]+\.mp3", raw_js))
    )
    assert len(literal_mp3s) == 42, f"Expected 42 literal mp3 paths, found {len(literal_mp3s)}"
    assert "./assets/voice/" not in raw_js
    assert "Trompe-l'Oeil" in raw_js, "Chamber 2 must spell Trompe-l'Oeil with an apostrophe"
    assert "Trompe-l-Oeil" not in raw_js, "Legacy hyphenated Trompe-l-Oeil must not appear"

    # Verify exact build-time Pages rewriter rewrites all 42 .mp3 URLs to raw.githubusercontent.com
    sys.path.insert(0, str(ROOT / "tools"))
    import build_pages_artifact as bpa  # noqa: PLC0415

    selected = {
        p.relative_to(ROOT).as_posix()
        for p in (CABINET / "assets").rglob("*.mp3")
    }
    assert len(selected) == 42
    rewritten = bpa.rewrite_release_media_refs(
        raw_js,
        js_path.relative_to(ROOT),
        selected,
        "deadbeef1234567890",
    )
    rewritten_raw = sorted(
        set(
            re.findall(
                r"https://raw\.githubusercontent\.com/andrewwhitecog-tech/northstarprime-always-on/deadbeef1234567890/arcade/custom/vorath-parallax-sanctum/assets/[^\"'`\s]+\.mp3",
                rewritten,
            )
        )
    )
    assert len(rewritten_raw) == 42, f"Expected 42 rewritten raw GitHub mp3 URLs, got {len(rewritten_raw)}"
    leftover_local = re.findall(r"[\"'](/arcade/custom/vorath-parallax-sanctum/assets/[^\"']+\.mp3)[\"']", rewritten)
    assert leftover_local == [], f"Unrewritten local mp3 paths remain: {leftover_local}"


def test_parallax_sanctum_registered_in_arcade_catalog_cards_and_sitemaps():
    catalog = json.loads((ROOT / "arcade" / "catalog.json").read_text(encoding="utf-8"))
    games = catalog.get("games", catalog.get("entries", []))
    assert catalog.get("count") == len(games), f"catalog count {catalog.get('count')} != len(games) {len(games)}"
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


def _launch_browser(p, sync_api):
    try:
        return p.chromium.launch(
            headless=True,
            channel="chrome",
            args=["--mute-audio", "--use-gl=angle", "--use-angle=d3d11", "--enable-webgl", "--ignore-gpu-blocklist"],
        )
    except Exception:
        try:
            return p.chromium.launch(
                headless=True,
                args=["--mute-audio", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
            )
        except sync_api.Error:
            pytest.skip("no browser on this runner")


def test_parallax_sanctum_boots_cleanly_desktop_mobile_touch_and_visibility_pause():
    sync_api = pytest.importorskip("playwright.sync_api")
    server = FastTestServer(("127.0.0.1", 0), functools.partial(QuietHandler, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_api.sync_playwright() as p:
            browser = _launch_browser(p, sync_api)

            # 1) Desktop boot + visibility pause + key reset
            errors = []
            http_errors = []
            ctx = browser.new_context(viewport={"width": 1280, "height": 740})
            page = ctx.new_page()
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("response", lambda r: http_errors.append(f"{r.status} {r.url}") if r.status >= 400 else None)

            page.goto(f"http://127.0.0.1:{server.server_port}/arcade/custom/vorath-parallax-sanctum/", wait_until="commit", timeout=25000)
            page.wait_for_function("() => Boolean(window.__PARALLAX_SANCTUM__)", timeout=45000)
            page.wait_for_timeout(400)
            state = page.evaluate("() => window.__PARALLAX_SANCTUM__.getState()")
            assert state["chamberCount"] == 9
            assert page.evaluate("() => document.documentElement.scrollWidth <= window.innerWidth")

            # Enter Chamber I, hold KeyW, then hide tab -> clock & audio must pause and held keys must reset
            page.click("#btn-enter-sanctum")
            page.wait_for_timeout(350)
            page.keyboard.down("KeyW")
            page.wait_for_timeout(150)
            st_before = page.evaluate("() => window.__PARALLAX_SANCTUM__.getState()")
            assert st_before["mode"] == "playing"
            assert st_before["keysHeldCount"] >= 1
            assert st_before["runElapsedMs"] > 0

            # Simulate tab hidden (visibilitychange + hidden=true)
            page.evaluate("""() => {
                Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
                document.dispatchEvent(new Event('visibilitychange'));
            }""")
            st_paused_1 = page.evaluate("() => window.__PARALLAX_SANCTUM__.getState()")
            assert st_paused_1["paused"] is True
            assert st_paused_1["audioPaused"] is True
            assert st_paused_1["keysHeldCount"] == 0
            page.wait_for_timeout(350)
            st_paused_2 = page.evaluate("() => window.__PARALLAX_SANCTUM__.getState()")
            assert st_paused_2["runElapsedMs"] == st_paused_1["runElapsedMs"], "Clock must not advance while tab is hidden"

            # Restore visibility -> clock resumes cleanly without a hidden-time jump
            page.evaluate("""() => {
                Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
                document.dispatchEvent(new Event('visibilitychange'));
            }""")
            page.wait_for_function(
                f"() => window.__PARALLAX_SANCTUM__.getState().runElapsedMs > {st_paused_2['runElapsedMs']}",
                timeout=10000,
            )
            st_resumed = page.evaluate("() => window.__PARALLAX_SANCTUM__.getState()")
            assert st_resumed["paused"] is False
            assert st_resumed["runElapsedMs"] > st_paused_2["runElapsedMs"]

            # Verify /arcade/ hub renders the new flagship card link cleanly
            hub = ctx.new_page()
            hub.goto(f"http://127.0.0.1:{server.server_port}/arcade/", wait_until="commit", timeout=25000)
            hub.wait_for_selector("a[href='/arcade/custom/vorath-parallax-sanctum/']", timeout=20000)

            assert errors == [], errors
            assert http_errors == [], http_errors
            ctx.close()

            # 2) Mobile touch viewports (390x844 upright + 844x390 sideways):
            #    auto-show touch deck, zero title badge overlap, topbar inside vw, >=44px thumb buttons, oracle clear of touch deck
            m_errors = []
            m_http = []
            mctx = browser.new_context(
                viewport={"width": 390, "height": 844},
                has_touch=True,
                is_mobile=True,
            )
            mpage = mctx.new_page()
            mpage.on("pageerror", lambda e: m_errors.append(str(e)))
            mpage.on("response", lambda r: m_http.append(f"{r.status} {r.url}") if r.status >= 400 else None)
            mpage.goto(f"http://127.0.0.1:{server.server_port}/arcade/custom/vorath-parallax-sanctum/", wait_until="commit", timeout=25000)
            mpage.wait_for_function("() => Boolean(window.__PARALLAX_SANCTUM__)", timeout=45000)

            badge_overlap = mpage.evaluate("""() => {
                const a = document.querySelector('.title-crest-badge')?.getBoundingClientRect();
                const b = document.querySelector('.title-best-badge')?.getBoundingClientRect();
                if (!a || !b) return true;
                return !(a.right <= b.left || a.left >= b.right || a.bottom <= b.top || a.top >= b.bottom);
            }""")
            assert badge_overlap is False, "9-CHAMBER badge must not cover BEST RUN badge at 390x844"

            mpage.click("#btn-enter-sanctum")
            mpage.wait_for_timeout(350)
            mstate = mpage.evaluate("() => window.__PARALLAX_SANCTUM__.getState()")
            assert mstate["touchDeckVisible"] is True, "Touch controls must auto-show on touch screens without tapping TOUCH"
            assert mpage.is_visible("#touch-deck") is True

            def _assert_phone_layout(vw: int, vh: int) -> None:
                mpage.set_viewport_size({"width": vw, "height": vh})
                mpage.wait_for_timeout(200)
                metrics = mpage.evaluate("""() => {
                    const rect = (el) => {
                        const r = el.getBoundingClientRect();
                        return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
                    };
                    const hits = (a, b) => !(a.right <= b.x || a.x >= b.right || a.bottom <= b.y || a.y >= b.bottom);
                    const topbar = rect(document.querySelector('.hud-topbar'));
                    const title = rect(document.querySelector('#hud-chamber-title'));
                    const oracle = rect(document.querySelector('#oracle-ribbon'));
                    const tools = Array.from(document.querySelectorAll('.hud-tools .tool-btn'))
                        .filter((el) => !el.classList.contains('hidden') && getComputedStyle(el).display !== 'none')
                        .map((el) => ({ id: el.id, ...rect(el) }));
                    const touches = Array.from(document.querySelectorAll('#touch-deck button'))
                        .filter((el) => !el.classList.contains('hidden') && getComputedStyle(el).display !== 'none')
                        .map((el) => ({ id: el.id || el.textContent.trim(), ...rect(el) }));
                    return {
                        scrollW: document.documentElement.scrollWidth,
                        topbar,
                        title,
                        oracle,
                        oobTools: tools.filter((b) => b.x < 0 || b.right > window.innerWidth + 1),
                        smallTools: tools.filter((b) => b.w < 43.5 || b.h < 43.5),
                        smallTouch: touches.filter((b) => b.w < 43.5 || b.h < 43.5),
                        oracleHitsTouch: touches.filter((b) => hits(oracle, b)),
                        oracleHitsTopbar: hits(oracle, topbar),
                    };
                }""")
                assert metrics["scrollW"] <= vw, f"{vw}x{vh} horizontal overflow: {metrics['scrollW']}"
                assert metrics["topbar"]["right"] <= vw + 1, f"{vw}x{vh} topbar clipped: {metrics['topbar']}"
                assert metrics["title"]["w"] >= 100, f"{vw}x{vh} chamber title hidden: {metrics['title']}"
                assert metrics["oobTools"] == [], f"{vw}x{vh} buttons off-screen: {metrics['oobTools']}"
                assert metrics["smallTools"] == [], f"{vw}x{vh} topbar buttons <44px: {metrics['smallTools']}"
                assert metrics["smallTouch"] == [], f"{vw}x{vh} touch buttons <44px: {metrics['smallTouch']}"
                assert metrics["oracleHitsTouch"] == [], f"{vw}x{vh} touch deck covers oracle: {metrics['oracleHitsTouch']}"
                assert metrics["oracleHitsTopbar"] is False, f"{vw}x{vh} topbar covers oracle"

            _assert_phone_layout(390, 844)
            _assert_phone_layout(844, 390)
            assert m_errors == [], m_errors
            assert m_http == [], m_http
            mctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
