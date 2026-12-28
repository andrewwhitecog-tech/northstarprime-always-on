"""Touch viewport, rotation, Pulse activation, and forced-colors visibility tests for /arcade/custom/void-siege/."""
from __future__ import annotations

import functools
import http.server
import io
import pathlib
import threading

import pytest
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent


class _QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format: str, *args) -> None:  # noqa: A002
        pass


@pytest.fixture(scope="module")
def site_url():
    handler = functools.partial(_QuietHandler, directory=str(ROOT))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        httpd.shutdown()


def _assert_arena_and_controls_fit(page, vw: int, vh: int, label: str) -> None:
    metrics = page.evaluate("""() => {
        const c = document.getElementById('gameCanvas');
        const cr = c.getBoundingClientRect();
        const btns = Array.from(document.querySelectorAll('.touch-deck button')).map(b => {
            const r = b.getBoundingClientRect();
            return {
                name: b.getAttribute('aria-label'),
                l: Math.round(r.left), r: Math.round(r.right),
                t: Math.round(r.top), b: Math.round(r.bottom),
                w: Math.round(r.width), h: Math.round(r.height),
            };
        });
        return {
            bw: c.width, bh: c.height,
            cl: Math.round(cr.left), cr: Math.round(cr.right),
            ct: Math.round(cr.top), cb: Math.round(cr.bottom),
            cw: Math.round(cr.width), ch: Math.round(cr.height),
            ratioDiff: Math.abs((c.width / c.height) - (cr.width / cr.height)),
            horizOverflow: document.documentElement.scrollWidth - window.innerWidth,
            btns,
        };
    }""")
    assert metrics["horizOverflow"] == 0, f"{label} horizontal overflow: {metrics}"
    assert metrics["ratioDiff"] < 0.02, f"{label} bitmap aspect distorted: {metrics}"
    assert metrics["ct"] >= 0 and metrics["cb"] <= vh, f"{label} canvas clipped vertically: {metrics}"
    assert metrics["cl"] >= 0 and metrics["cr"] <= vw, f"{label} canvas clipped horizontally: {metrics}"
    assert len(metrics["btns"]) == 6, f"{label} expected 6 touch buttons: {metrics}"
    for b in metrics["btns"]:
        assert b["l"] >= 0 and b["r"] <= vw, f"{label} button clipped horizontally: {b}"
        assert b["t"] >= 0 and b["b"] <= vh, f"{label} button clipped vertically: {b}"
        assert b["w"] >= 44 and b["h"] >= 44, f"{label} touch target < 44px: {b}"


@pytest.mark.parametrize(
    "sequence",
    [
        [(390, 844), (844, 390), (390, 844)],
        [(600, 800), (720, 540), (600, 800)],
        [(320, 640)],
    ],
)
def test_void_siege_touch_arena_controls_fit_and_rotate(site_url, sequence) -> None:
    with sync_playwright() as pw:
        br = pw.chromium.launch(headless=True, args=["--mute-audio"])
        vw0, vh0 = sequence[0]
        ctx = br.new_context(viewport={"width": vw0, "height": vh0}, is_mobile=True, has_touch=True)
        page = ctx.new_page()
        page.goto(f"{site_url}/arcade/custom/void-siege/", wait_until="load", timeout=20000)
        page.wait_for_timeout(350)
        for step, (vw, vh) in enumerate(sequence):
            if step > 0:
                page.set_viewport_size({"width": vw, "height": vh})
                page.wait_for_timeout(250)
            _assert_arena_and_controls_fit(page, vw, vh, f"step{step} {vw}x{vh}")
        # Restart into a guaranteed-live frame (invulnerable=60, cooldown=0) so slow CI/host runs never end before the tap
        page.locator("#session-restart").click()
        before = page.evaluate("() => window.__voidSiegeTest()")
        page.locator(".seal-trigger.pulse").tap()
        after = page.evaluate("() => window.__voidSiegeTest()")
        assert after["pulseCount"] == before["pulseCount"] + 1, f"Quick Pulse tap did not fire: before={before} after={after}"
        ctx.close()
        br.close()


def test_void_siege_forced_colors_keeps_arena_visible(site_url) -> None:
    with sync_playwright() as pw:
        br = pw.chromium.launch(headless=True, args=["--mute-audio"])
        ctx = br.new_context(viewport={"width": 720, "height": 540}, is_mobile=True, has_touch=True, forced_colors="active")
        page = ctx.new_page()
        page.goto(f"{site_url}/arcade/custom/void-siege/", wait_until="load", timeout=20000)
        page.wait_for_timeout(450)
        after_bg = page.evaluate("() => getComputedStyle(document.querySelector('main.stage-vessel'), '::after').backgroundColor")
        assert after_bg == "transparent" or after_bg.endswith(", 0)"), f"Stage ::after must stay transparent in forced-colors, got {after_bg}"
        box = page.locator("#gameCanvas").bounding_box()
        assert box and box["width"] > 200 and box["height"] > 200
        # Inspect actual rendered screen pixels over the arena (catches any opaque CSS overlay covering the canvas)
        png_bytes = page.screenshot(clip={"x": box["x"] + 8, "y": box["y"] + 8, "width": box["width"] - 16, "height": box["height"] - 16})
        img = Image.open(io.BytesIO(png_bytes)).convert("RGB")
        # PIL getcolors(maxcolors=256) returns None when >256 unique colors are present (rich visible canvas)
        colors = img.getcolors(maxcolors=256)
        assert colors is None or len(colors) > 40, f"Forced-colors arena appears obscured/monochrome (only {len(colors)} unique colors)"
        ctx.close()
        br.close()
