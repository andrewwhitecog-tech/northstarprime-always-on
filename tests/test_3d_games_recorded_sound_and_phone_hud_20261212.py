"""Six 3D games play recordings only, and on a phone their controls are on the screen and clear of each other."""
import functools
import http.server
import pathlib
import re
import threading

import pytest

ROOT = pathlib.Path(__file__).resolve().parents[1]
GAMES = ["quantum-pinball-3d", "pro-skate-3d", "precision-armory-3d", "vorath-loomgate-3d", "vorath-wargame-3d", "exotic-relic-armorer-3d"]


@pytest.mark.parametrize("game", GAMES)
def test_recorded_sound_only(game):
    html = (ROOT / "games" / game / "index.html").read_text(encoding="utf-8")
    assert not re.search(r"createOscillator|createBufferSource|new AC\(|AudioContext", html)
    block = html[html.index("HQAudio({"):html.index("vol: {")]
    names = re.findall(r"'([a-z0-9_]+)'", block[block.index("files:"):]) + ["music"]
    assert len(names) > 4
    for name in names:
        assert (ROOT / "games" / game / "audio" / f"{name}.mp3").stat().st_size > 1000, name
    played = set(re.findall(r"hq\.play\('([a-z]+)'", html))
    assert played <= set(re.findall(r"(\w+): \[", block)), played


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


BLOCKED = """() => [...document.querySelectorAll('button, a[href]')].filter(e => e.offsetParent && !e.closest('.ph-strip') && !e.closest('.ph-pane:not(.ph-open)')).filter(e => {
  const r = e.getBoundingClientRect(), t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
  return r.width && (r.bottom > innerHeight + 1 || r.right > innerWidth + 1 || !(t && (t === e || e.contains(t))));
}).map(e => e.id || e.textContent.trim())"""


@pytest.mark.parametrize("game", GAMES)
def test_phone_controls_are_reachable(game):
    sync_api = pytest.importorskip("playwright.sync_api")
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(ROOT)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        with sync_api.sync_playwright() as p:
            try:
                browser = p.chromium.launch(args=["--mute-audio", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
            except sync_api.Error:
                pytest.skip("no browser on this runner")
            for width, height in ((390, 844), (320, 568)):
                context = browser.new_context(viewport={"width": width, "height": height}, has_touch=True, is_mobile=True)
                page = context.new_page()
                page.add_init_script("const R = requestAnimationFrame.bind(window); window.requestAnimationFrame = f => setTimeout(() => R(f), 300)")
                page.goto(f"http://127.0.0.1:{server.server_port}/games/{game}/index.html", wait_until="domcontentloaded")
                page.wait_for_timeout(1500)
                if game == "precision-armory-3d":   # its weapon tabs are a side-swiping row of their own
                    page.evaluate("document.getElementById('mechanism-tabs').classList.add('ph-strip')")
                assert page.evaluate(BLOCKED) == [], (game, width)
                assert page.evaluate("document.querySelector('.hq-sound-switch').getBoundingClientRect().right <= innerWidth")
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
                context.close()
            browser.close()
    finally:
        server.shutdown()
