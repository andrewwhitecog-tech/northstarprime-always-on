"""Wave 7 Interactive UX & Exit-Funnel Polish regression suite (2026-12-09).

Covers:
  1. /chronosphere/ (CSP IPv6 directive cleanup + unobtrusive escape pill + manifest parity)
  2. /games/vorath-seventh-guest/ (non-intrusive corner navigation pill + forced-colors)
  3. /tarot/oracle/ (post-reading conversion CTA + verified Tarot prices + forced-colors)
  4. /arcade/custom/logic-foundry/ (breadcrumb back to / & /play/ + dual manifest parity)
"""
from __future__ import annotations

import base64
import functools
import hashlib
import http.server
import json
import os
import pathlib
import re
import socketserver
import threading

import pytest
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[1]

WAVE7_ROUTES = [
    (
        "/chronosphere/",
        "chronosphere/index.html",
        "#nsp-escape-pill",
        ["/", "/store/?utm_source=northstarprime.net&utm_medium=chronosphere_page"],
    ),
    (
        "/games/vorath-seventh-guest/",
        "games/vorath-seventh-guest/index.html",
        "#nsp-corner-nav",
        ["/play/", "/store/?utm_source=northstarprime.net&utm_medium=seventh_guest_game"],
    ),
    (
        "/tarot/oracle/",
        "tarot/oracle/index.html",
        "#oracle-post-cta",
        ["/tarot/", "/store/?utm_source=northstarprime.net&utm_medium=tarot_oracle"],
    ),
    (
        "/arcade/custom/logic-foundry/",
        "arcade/custom/logic-foundry/index.html",
        ".nsp-lf-crumb",
        ["/", "/play/", "/arcade/"],
    ),
]


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:
        pass


class _Server(socketserver.ThreadingMixIn, socketserver.TCPServer):
    allow_reuse_address = True
    daemon_threads = True

    def handle_error(self, request, client_address) -> None:
        pass


@pytest.fixture(scope="module")
def static_base_url():
    srv = _Server(("127.0.0.1", 0), functools.partial(_QuietHandler, directory=str(ROOT)))
    port = srv.server_address[1]
    thread = threading.Thread(target=srv.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        srv.shutdown()
        srv.server_close()


def test_chronosphere_csp_clean_and_manifest_matches():
    chrono_path = ROOT / "chronosphere" / "index.html"
    raw = chrono_path.read_bytes()
    text = raw.decode("utf-8")

    csp_match = re.search(r'<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"', text)
    assert csp_match is not None, "Missing CSP meta tag in chronosphere/index.html"
    csp = csp_match.group(1)
    assert "[::1]" not in csp, f"Invalid IPv6 bracket source still in CSP: {csp}"
    assert "connect-src http://127.0.0.1:*;" in csp

    assert 'id="nsp-escape-pill"' in text
    assert 'href="/"' in text
    assert 'href="/store/?utm_source=northstarprime.net&amp;utm_medium=chronosphere_page"' in text
    assert "@media (forced-colors: active)" in text

    manifest = json.loads((ROOT / "CHRONOSPHERE_RELEASE_MANIFEST.json").read_text(encoding="utf-8"))
    rows = [r for r in manifest["browser_files"] if r["path"] == "chronosphere/index.html"]
    assert len(rows) == 1
    assert rows[0]["bytes"] == len(raw)
    assert rows[0]["sha256"] == hashlib.sha256(raw).hexdigest()


def test_seventh_guest_tarot_oracle_and_logic_foundry_static_contracts():
    sg = (ROOT / "games" / "vorath-seventh-guest" / "index.html").read_text(encoding="utf-8")
    assert 'id="nsp-corner-nav"' in sg
    assert 'href="/play/"' in sg
    assert 'href="/store/?utm_source=northstarprime.net&amp;utm_medium=seventh_guest_game"' in sg
    assert "@media (forced-colors: active)" in sg
    assert "@media (prefers-reduced-motion: reduce)" in sg

    oracle = (ROOT / "tarot" / "oracle" / "index.html").read_text(encoding="utf-8")
    assert 'id="oracle-post-cta"' in oracle
    assert 'href="/tarot/"' in oracle
    assert 'href="/store/?utm_source=northstarprime.net&amp;utm_medium=tarot_oracle"' in oracle
    for price in ("$12", "$29", "$25.60"):
        assert price in oracle, f"Missing verified Tarot price {price} in tarot/oracle/index.html"
    assert "Digital downloads deliver instantly from Gumroad" in oracle
    assert 'id="nsp-ag-16routes-studios-video-tarot-fc-20261119"' in oracle

    lf_path = ROOT / "arcade" / "custom" / "logic-foundry" / "index.html"
    lf_raw = lf_path.read_bytes().replace(b"\r\n", b"\n")
    lf_text = lf_raw.decode("utf-8")
    lf_sha = hashlib.sha256(lf_raw).hexdigest()
    assert 'class="nsp-lf-crumb"' in lf_text
    assert 'href="/"' in lf_text
    assert 'href="/play/"' in lf_text
    assert 'href="/arcade/"' in lf_text

    lf_manifest = json.loads((ROOT / "LOGIC_FOUNDRY_RELEASE_MANIFEST.json").read_text(encoding="utf-8"))
    lf_rows = [r for r in lf_manifest["files"] if r["path"] == "arcade/custom/logic-foundry/index.html"]
    assert len(lf_rows) == 1
    assert lf_rows[0]["bytes"] == len(lf_raw)
    assert lf_rows[0]["sha256"] == lf_sha

    arcade_manifest = json.loads((ROOT / "ARCADE_FREEZE_MANIFEST.json").read_text(encoding="utf-8"))
    arc_rows = [g for g in arcade_manifest["games"] if g["slug"] == "logic-foundry"]
    assert len(arc_rows) == 1
    assert arc_rows[0]["output_bytes"] == len(lf_raw)
    assert arc_rows[0]["output_sha256"] == lf_sha


def test_added_wave7_styles_have_zero_greys_or_beiges():
    for _, rel, _, _ in WAVE7_ROUTES:
        text = (ROOT / rel).read_text(encoding="utf-8")
        blocks = re.findall(r'<style\s+id="nsp-wave7-[^"]+">(.*?)</style>', text, re.S)
        assert blocks, f"Missing nsp-wave7 style block in {rel}"
        for css in blocks:
            for hx in re.findall(r"#([0-9a-fA-F]{6})\b", css):
                r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
                if (r, g, b) in {(5, 5, 8), (255, 255, 255)}:
                    continue
                spread = max(r, g, b) - min(r, g, b)
                assert spread >= 20, f"Grey/neutral hex #{hx} found in Wave 7 style of {rel}"


@pytest.mark.parametrize("viewport", [(1440, 900), (390, 844)])
def test_wave7_routes_playwright_desktop_and_mobile(static_base_url, viewport):
    vw, vh = viewport
    proof_dir = os.environ.get("WAVE7_PROOF_DIR")
    if proof_dir:
        pathlib.Path(proof_dir).mkdir(parents=True, exist_ok=True)

    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            ctx = browser.new_context(
                viewport={"width": vw, "height": vh},
                device_scale_factor=1,
            )
            page = ctx.new_page()
            cdp = ctx.new_cdp_session(page) if proof_dir else None
            for route, _, selector, expected_hrefs in WAVE7_ROUTES:
                console_errors: list[str] = []
                console_warnings: list[str] = []
                page_errors: list[str] = []

                def _on_console(msg, errs=console_errors, warns=console_warnings):
                    if msg.type == "error":
                        errs.append(msg.text)
                    elif msg.type == "warning":
                        warns.append(msg.text)

                def _on_pageerror(err, perrs=page_errors):
                    perrs.append(str(err))

                page.on("console", _on_console)
                page.on("pageerror", _on_pageerror)
                try:
                    resp = page.goto(f"{static_base_url}{route}", wait_until="domcontentloaded", timeout=15000)
                    assert resp is not None and resp.status == 200, f"{route} returned {resp}"
                    page.wait_for_timeout(700)

                    metrics = page.evaluate(
                        """([sel, hrefs]) => {
                            const sw = Math.max(document.documentElement.scrollWidth, document.body ? document.body.scrollWidth : 0);
                            const iw = window.innerWidth;
                            const nav = document.querySelector(sel);
                            const rect = nav ? nav.getBoundingClientRect() : null;
                            const links = nav ? Array.from(nav.querySelectorAll('a')).map(a => a.getAttribute('href')) : [];
                            const missing = hrefs.filter(h => !links.includes(h));
                            let titleOverlap = false;
                            if (sel === '#nsp-corner-nav') {
                                const crest = document.querySelector('#title-screen .title-crest');
                                if (crest && rect) {
                                    const cr = crest.getBoundingClientRect();
                                    titleOverlap = !(rect.right <= cr.left || rect.left >= cr.right || rect.bottom <= cr.top || rect.top >= cr.bottom);
                                }
                            }
                            return {
                                sw,
                                iw,
                                found: !!nav,
                                visible: !!(rect && rect.width > 10 && rect.height > 10),
                                missing,
                                titleOverlap,
                            };
                        }""",
                        [selector, expected_hrefs],
                    )

                    assert not page_errors, f"{route} ({vw}x{vh}) pageerrors: {page_errors}"
                    assert metrics["found"] and metrics["visible"], f"{route} ({vw}x{vh}) {selector} missing/hidden: {metrics}"
                    assert not metrics["missing"], f"{route} ({vw}x{vh}) missing links in {selector}: {metrics['missing']}"
                    assert metrics["sw"] <= metrics["iw"], f"{route} ({vw}x{vh}) horizontal overflow: {metrics['sw']} > {metrics['iw']}"
                    assert not metrics["titleOverlap"], f"{route} ({vw}x{vh}) corner nav overlaps title crest"

                    if route == "/chronosphere/":
                        assert not console_errors, f"/chronosphere/ ({vw}x{vh}) console errors: {console_errors}"
                        assert not console_warnings, f"/chronosphere/ ({vw}x{vh}) console warnings: {console_warnings}"

                    if proof_dir and cdp is not None:
                        slug = route.strip("/").replace("/", "_")
                        out_png = pathlib.Path(proof_dir) / f"wave7_{slug}_{vw}x{vh}.png"
                        if route == "/tarot/oracle/":
                            page.locator("#oracle-post-cta").scroll_into_view_if_needed(timeout=5000)
                            page.wait_for_timeout(150)
                        elif route == "/arcade/custom/logic-foundry/":
                            coin_btn = page.locator("button:has-text('INSERT COIN')")
                            if coin_btn.count() > 0:
                                try:
                                    coin_btn.first.click(timeout=3000)
                                    page.wait_for_timeout(300)
                                except Exception:
                                    pass
                        shot = cdp.send("Page.captureScreenshot", {"format": "png", "fromSurface": True})
                        out_png.write_bytes(base64.b64decode(shot["data"]))
                finally:
                    page.remove_listener("console", _on_console)
                    page.remove_listener("pageerror", _on_pageerror)
            ctx.close()
        finally:
            browser.close()


def test_wave7_routes_forced_colors_zero_leaks(static_base_url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, args=["--mute-audio", "--no-sandbox"])
        try:
            ctx = browser.new_context(viewport={"width": 1280, "height": 800}, forced_colors="active")
            page = ctx.new_page()
            for route, _, selector, _ in WAVE7_ROUTES:
                resp = page.goto(f"{static_base_url}{route}", wait_until="domcontentloaded", timeout=15000)
                assert resp is not None and resp.status == 200
                page.wait_for_timeout(200)
                leaks = page.evaluate(
                    """(sel) => {
                        const root = document.querySelector(sel);
                        if (!root) return ['missing:' + sel];
                        const nodes = [root, ...root.querySelectorAll('a, button')];
                        const bad = [];
                        for (const el of nodes) {
                            const cs = getComputedStyle(el);
                            if (cs.display === 'none' || cs.visibility === 'hidden') continue;
                            if (cs.borderImageSource !== 'none' || cs.backgroundImage !== 'none') {
                                bad.push(el.tagName + ':' + el.className + ':' + cs.borderImageSource + ':' + cs.backgroundImage);
                            }
                        }
                        return bad;
                    }""",
                    selector,
                )
                assert not leaks, f"{route} forced-colors leaks in {selector}: {leaks}"
            ctx.close()
        finally:
            browser.close()
