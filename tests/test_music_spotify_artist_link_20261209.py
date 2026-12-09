import http.server
import json
import pathlib
import re
import socketserver
import threading

import pytest

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]
MUSIC_HTML = REPO_ROOT / "music" / "index.html"
SPOTIFY_URL = "https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm"
SOUNDCLOUD_URL = "https://soundcloud.com/northstarprimenet"


def test_music_page_wires_live_spotify_artist_link_and_jsonld():
    html = MUSIC_HTML.read_text(encoding="utf-8")

    ld_match = re.search(
        r'<script type="application/ld\+json">(.*?)</script>', html, re.S
    )
    assert ld_match, "CollectionPage JSON-LD missing in music/index.html"
    data = json.loads(ld_match.group(1))
    related = data.get("relatedLink")
    assert isinstance(related, list), "relatedLink should list both Spotify and SoundCloud"
    assert SPOTIFY_URL in related
    assert SOUNDCLOUD_URL in related

    spotify_anchors = re.findall(
        r'<a\b[^>]*href="https://open\.spotify\.com/artist/3wXSg9ZVfnx8VLCaLFUtqm"[^>]*>.*?</a>',
        html,
        re.S,
    )
    assert len(spotify_anchors) >= 2, (
        "Expected Spotify artist link in both hero actions and #official-releases header"
    )
    for tag in spotify_anchors:
        assert 'target="_blank"' in tag
        assert 'rel="noopener noreferrer"' in tag


def test_music_page_spotify_buttons_render_without_overflow_across_viewports():
    playwright_sync = pytest.importorskip("playwright.sync_api")

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(REPO_ROOT), **kwargs)

        def log_message(self, format, *args):
            pass

    server = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        with playwright_sync.sync_playwright() as p:
            browser = p.chromium.launch()
            context = browser.new_context(viewport={"width": 1440, "height": 900})
            page = context.new_page()
            console_errors = []
            page.on(
                "pageerror",
                lambda err: console_errors.append(str(err)),
            )
            page.goto(f"http://127.0.0.1:{port}/music/", wait_until="domcontentloaded")
            page.wait_for_timeout(400)

            for width, height, forced in (
                (1440, 900, "none"),
                (390, 844, "none"),
                (320, 720, "none"),
                (1440, 900, "active"),
            ):
                page.set_viewport_size({"width": width, "height": height})
                page.emulate_media(forced_colors=forced)
                page.wait_for_timeout(150)
                metrics = page.evaluate(
                    """() => {
                        const links = Array.from(document.querySelectorAll('a[href="https://open.spotify.com/artist/3wXSg9ZVfnx8VLCaLFUtqm"]'));
                        return {
                            sw: document.documentElement.scrollWidth,
                            iw: window.innerWidth,
                            count: links.length,
                            visible: links.filter(a => a.getBoundingClientRect().width > 40 && a.getBoundingClientRect().height >= 36).length
                        };
                    }"""
                )
                assert metrics["sw"] <= metrics["iw"], f"Horizontal overflow at {width}x{height} ({forced}): {metrics}"
                assert metrics["count"] >= 2
                assert metrics["visible"] >= 2

            assert not console_errors, f"Unexpected page errors: {console_errors}"
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
