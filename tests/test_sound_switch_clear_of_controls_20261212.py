"""The shared Sound on/off switch never sits on a control (Codex's phone finding on PR 636, 2026-12-12)."""
import functools
import http.server
import pathlib
import threading

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]
SHARED = (ROOT / "static/games/hq_cabinet_sound.js").read_text(encoding="utf-8")
SOULS = (ROOT / "arcade/custom/vorath-souls/index.html").read_text(encoding="utf-8")

OVERLAP = """() => {
  const b = document.querySelector('.hq-sound-switch'), r = b.getBoundingClientRect(), hit = [];
  for (const e of document.querySelectorAll('button,a[href],input,select')) {
    if (e === b || !e.offsetParent && getComputedStyle(e).position !== 'fixed') continue;
    const q = e.getBoundingClientRect(), s = getComputedStyle(e);
    if (q.width < 2 || s.visibility === 'hidden' || +s.opacity < 0.05) continue;
    if (Math.min(r.right, q.right) - Math.max(r.left, q.left) > 1 && Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top) > 1) hit.push(e.id || e.className || e.textContent);
  }
  return hit;
}"""


def test_switch_checks_its_spot_and_can_join_a_row():
    assert "function covers()" in SHARED and "function seat()" in SHARED
    assert "into: { row: '.game-footer', before: '.arcade-return' }" in SOULS


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@pytest.mark.parametrize("game", ["vorath-souls", "vorath-census", "digital-terrarium-v1"])
def test_switch_is_clear_of_every_control(game):
    sync_api = pytest.importorskip("playwright.sync_api")
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_api.sync_playwright() as p:
            try:
                browser = p.chromium.launch(args=["--mute-audio"])
            except sync_api.Error:
                pytest.skip("no browser on this runner")
            for width, height in ((390, 844), (844, 390), (1366, 768)):
                page = browser.new_page(viewport={"width": width, "height": height})
                page.goto(f"http://127.0.0.1:{server.server_port}/arcade/custom/{game}/index.html", wait_until="domcontentloaded")
                page.wait_for_timeout(1600)
                assert page.evaluate(OVERLAP) == [], (game, width, height)
                page.close()
            browser.close()
    finally:
        server.shutdown()


OFF_SCREEN = """() => [...document.querySelectorAll('.game-footer button, .game-footer .arcade-return, .touch-controls button, .center button')]
  .filter(e => e.offsetParent).filter(e => {
    const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, top = document.elementFromPoint(x, y);
    return r.top < -1 || r.left < -1 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1 || !(top && (top === e || e.contains(top)));
  }).map(e => (e.id || e.className || e.textContent) + ' ' + JSON.stringify(e.getBoundingClientRect()))"""
PRESS = "(t) => { const b = [...document.querySelectorAll('button')].find(x => x.offsetParent && x.innerText.toLowerCase().includes(t)); if (b) b.click(); }"


def test_souls_controls_are_all_on_a_phone_screen():
    """The page does not scroll, so a control below the fold cannot be reached: title, playing and paused."""
    sync_api = pytest.importorskip("playwright.sync_api")
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_api.sync_playwright() as p:
            try:
                browser = p.chromium.launch(args=["--mute-audio"])
            except sync_api.Error:
                pytest.skip("no browser on this runner")
            for width, height in ((390, 844), (320, 740), (320, 568), (360, 640)):
                context = browser.new_context(viewport={"width": width, "height": height}, has_touch=True, is_mobile=True)
                page = context.new_page()
                page.goto(f"http://127.0.0.1:{server.server_port}/arcade/custom/vorath-souls/index.html", wait_until="domcontentloaded")
                page.wait_for_timeout(1200)
                page.evaluate(PRESS, "insert coin")
                page.wait_for_timeout(400)
                assert page.evaluate(OFF_SCREEN) == [], ("title", width, height)
                page.evaluate(PRESS, "enter the arena")
                page.wait_for_timeout(500)
                assert page.evaluate("document.body.dataset.mode") == "playing"
                assert page.evaluate(OFF_SCREEN) == [], ("playing", width, height)
                page.evaluate("document.getElementById('pauseButton').click()")
                page.wait_for_timeout(300)
                assert page.evaluate(OFF_SCREEN) == [], ("paused", width, height)
                context.close()
            browser.close()
    finally:
        server.shutdown()
