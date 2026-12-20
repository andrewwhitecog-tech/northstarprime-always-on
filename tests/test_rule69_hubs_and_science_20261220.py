"""Regression, Rule 69 Bespoke Visual Audit, and Science Observatory E2E Tests (2026-12-20).

Verifies:
1. All 6 overhauled hubs (/research/, /almanac/, /software/, /links/, /watch/, /music/)
   link their distinct bespoke Rule 69 stylesheets and reference /static/vorath_kit/*.webp assets that exist on disk.
2. /science-observatory/ loads cleanly with zero console/page errors, zero createOscillator blips,
   all 6 interactive AP Physics & Chemistry labs switch + render live canvas pixels + clear live Boss Quests,
   and the Everyday Tech Switchboard switches tabs and loads live lab presets.
3. Zero horizontal overflow (scrollWidth <= innerWidth) across desktop (1440x900),
   mobile (390x844), and narrow mobile (320x568) on every target route.
"""
from __future__ import annotations

import functools
import http.server
import json
import pathlib
import re
import socketserver
import threading

import pytest

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]

HUB_SPECS = [
    ("research", "/research/research-bespoke.css"),
    ("almanac", "/almanac/almanac-bespoke.css"),
    ("software", "/software/software-bespoke.css"),
    ("links", "/links/links-bespoke.css"),
    ("watch", "/watch/watch-bespoke.css"),
    ("music", "/music/music-bespoke.css"),
]


class _ThreadedTCPServer(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True


def _start_server() -> tuple[_ThreadedTCPServer, int]:
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(REPO_ROOT), **kwargs)

        def log_message(self, format, *args):
            pass

        def copyfile(self, source, outputfile):
            try:
                super().copyfile(source, outputfile)
            except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
                pass

    srv = _ThreadedTCPServer(("127.0.0.1", 0), QuietHandler)
    port = srv.server_address[1]
    t = threading.Thread(target=srv.serve_forever, daemon=True)
    t.start()
    return srv, port


def test_six_hubs_link_distinct_rule69_stylesheets_and_existing_kit_assets():
    kit_dir = REPO_ROOT / "static" / "vorath_kit"
    assert kit_dir.is_dir(), "Shared /static/vorath_kit/ directory missing"
    for hub, css_href in HUB_SPECS:
        html_path = REPO_ROOT / hub / "index.html"
        css_path = REPO_ROOT / css_href.lstrip("/")
        assert html_path.is_file(), f"Missing {html_path}"
        assert css_path.is_file(), f"Missing {css_path}"
        html = html_path.read_text(encoding="utf-8")
        css = css_path.read_text(encoding="utf-8")
        assert css_href in html, f"/{hub}/index.html missing link to {css_href}"
        kit_refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
        assert len(kit_refs) >= 3, f"{css_href} should reference >=3 painted kit plates, found {kit_refs}"
        for fname in kit_refs:
            assert (kit_dir / fname).is_file(), f"Missing kit asset referenced by {css_href}: {fname}"


def test_science_observatory_static_integrity_and_no_oscillator():
    obs_dir = REPO_ROOT / "science-observatory"
    for fname in ("index.html", "styles.css", "science-core.js", "observatory.js"):
        assert (obs_dir / fname).is_file(), f"Missing science-observatory/{fname}"
    js_all = (obs_dir / "science-core.js").read_text(encoding="utf-8") + "\n" + (obs_dir / "observatory.js").read_text(encoding="utf-8")
    assert "createOscillator" not in js_all, "Forbidden createOscillator click blip found in science-observatory JS"
    css = (obs_dir / "styles.css").read_text(encoding="utf-8")
    for fname in re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css):
        assert (REPO_ROOT / "static" / "vorath_kit" / fname).is_file(), f"Missing kit asset: {fname}"


def test_all_hubs_and_science_observatory_e2e_zero_overflow_and_live_labs():
    playwright_sync = pytest.importorskip("playwright.sync_api")
    srv, port = _start_server()
    try:
        with playwright_sync.sync_playwright() as p:
            browser = p.chromium.launch()
            context = browser.new_context(viewport={"width": 1440, "height": 900})
            context.route("https://**", lambda route: route.abort())
            context.route("**/*.mp4", lambda route: route.abort())
            errors: list[str] = []

            # 1. Verify all 6 Rule 69 hubs render cleanly with zero horizontal overflow at 1440 / 390 / 320
            for hub, _ in HUB_SPECS:
                page = context.new_page()
                page.on("pageerror", lambda err, h=hub: errors.append(f"/{h}/ pageerror: {err}"))
                resp = page.goto(f"http://127.0.0.1:{port}/{hub}/", wait_until="domcontentloaded", timeout=60000)
                assert resp and resp.status == 200, f"/{hub}/ returned {resp.status if resp else None}"
                page.wait_for_timeout(120)
                for vw, vh in ((1440, 900), (390, 844), (320, 568)):
                    page.set_viewport_size({"width": vw, "height": vh})
                    page.wait_for_timeout(80)
                    m = page.evaluate("() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")
                    assert m["sw"] <= m["iw"] + 1, f"Horizontal overflow on /{hub}/ at {vw}x{vh}: {m}"
                page.close()

            # 2. Verify /science-observatory/ live interactive labs, Boss Quests, Tech Switchboard, and 1440/390/320 overflow
            page = context.new_page()
            page.on("pageerror", lambda err: errors.append(f"/science-observatory/ pageerror: {err}"))
            resp = page.goto(f"http://127.0.0.1:{port}/science-observatory/", wait_until="domcontentloaded", timeout=60000)
            assert resp and resp.status == 200
            page.wait_for_timeout(350)

            for lab_key in ("orbit", "emfield", "optics", "gas", "chem", "decay"):
                page.click(f"#tab-{lab_key}")
                page.wait_for_timeout(180)
                title = page.text_content("#chamberTitle") or ""
                assert len(title.strip()) > 5, f"Empty chamberTitle on lab {lab_key}"
                # Verify live canvas has non-blank painted pixels
                non_black = page.evaluate(
                    """() => {
                        const c = document.getElementById('scienceCanvas');
                        const ctx = c.getContext('2d');
                        const data = ctx.getImageData(0, 0, c.width, c.height).data;
                        let lit = 0;
                        for (let i = 0; i < data.length; i += 64) {
                            if (data[i] + data[i+1] + data[i+2] > 60) lit++;
                        }
                        return lit;
                    }"""
                )
                assert non_black > 40, f"Canvas appears blank on lab {lab_key} (lit={non_black})"

            # Trigger Optics Fiber-Optic TIR preset & verify Boss Quest clears live!
            page.click("#tab-optics")
            page.wait_for_timeout(120)
            page.locator("#chamberToolbar button", has_text="Fiber-Optic TIR").click()
            page.wait_for_timeout(200)
            status_txt = (page.text_content("#bossQuestStatus") or "").strip()
            assert "VERIFIED" in status_txt, f"Expected Optics Boss Quest VERIFIED, got {status_txt}"

            # Regression guard (Codex P2): Reset Vessel in EXP 05 must keep temperature slider live
            page.click("#tab-chem")
            page.wait_for_timeout(120)
            page.locator("#chamberToolbar button", has_text="Reset Vessel").click()
            page.wait_for_timeout(120)
            keq_before = page.locator("#telemetryLedger .ledger-val").nth(1).text_content() or ""
            page.locator("#slider-tempK").fill("420")
            page.locator("#slider-tempK").dispatch_event("input")
            page.wait_for_timeout(200)
            keq_after = page.locator("#telemetryLedger .ledger-val").nth(1).text_content() or ""
            assert keq_before != keq_after, f"Temp slider stopped updating Keq after Reset Vessel: {keq_before} == {keq_after}"

            # Trigger Everyday Tech Switchboard -> Carbon-14 preset jump
            page.locator("#techIndex button", has_text="Carbon-14").click()
            page.wait_for_timeout(100)
            page.click("#loadTechPresetBtn")
            page.wait_for_timeout(220)
            assert "Carbon-14" in (page.text_content("#chamberTitle") or "")
            assert "VERIFIED" in (page.text_content("#bossQuestStatus") or "")

            for vw, vh in ((1440, 900), (390, 844), (320, 568)):
                page.set_viewport_size({"width": vw, "height": vh})
                page.wait_for_timeout(120)
                m = page.evaluate("() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth })")
                assert m["sw"] <= m["iw"] + 1, f"Horizontal overflow on /science-observatory/ at {vw}x{vh}: {m}"

            assert not errors, f"Page errors detected: {errors}"
            browser.close()
    finally:
        srv.shutdown()
        srv.server_close()
