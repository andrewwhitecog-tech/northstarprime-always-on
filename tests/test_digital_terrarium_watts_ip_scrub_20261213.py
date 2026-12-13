"""Regression tests verifying Peter Watts / Rifters / Blindsight IP scrub across Digital Terrarium routes."""

from __future__ import annotations

import functools
import http.server
import json
import re
import subprocess
import tempfile
import threading
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]

FORBIDDEN_PAT = re.compile(
    r"(peter\s*watts|watts-7|\bwatts\b|\blenie\b|\bclarke\b|\brifters?\b"
    r"|\bbehemoth\b|\bseppuku\b|\bblindsight\b|\btheseus\b|\bscramblers?\b"
    r"|\brorschach\b|\bcruciform\b|\bbowinian\b)",
    re.I,
)

# Frozen asset path preserved in ARCADE_FREEZE_MANIFEST.json (never user-facing text).
ALLOWED_ASSET_PATHS = (
    "/static/games/roster/terr_rorschach.png",
    "static/games/roster/terr_rorschach.png",
)

PLAIN_TARGETS = [
    "digital-terrarium/index.html",
    "arcade/custom/digital-terrarium/index.html",
    "arcade/custom/digital-terrarium-3d/index.html",
    "arcade/custom/digital-terrarium-v1/index.html",
    "arcade/custom/digital-terrarium-v1/game.min.js",
    "arcade/custom/digital-terrarium-v2/index.html",
    "arcade/custom/vorath-census/index.html",
    "static/experiences/digital_terrarium/index.html",
    "static/experiences/digital_terrarium/hub-polish.js",
]

CHUNK_BUNDLES = [
    ("digital-terrarium", "hub-engine", "__NSP_HUB_CHUNKS", False),
    ("arcade/custom/digital-terrarium", "game", "__NSP_GAME_CHUNKS", False),
    ("arcade/custom/digital-terrarium-3d", "game", "__NSP_MOD_CHUNKS", True),
    ("arcade/custom/digital-terrarium-v2", "game", "__NSP_GAME_CHUNKS", False),
]


def _strip_allowed_asset_paths(text: str) -> str:
    out = text
    for path in ALLOWED_ASSET_PATHS:
        out = out.replace(path, "")
    return out


def _reassemble_bundle(rel_dir: str, prefix: str, varname: str) -> str:
    folder = ROOT / rel_dir
    files = sorted(
        folder.glob(f"{prefix}.p*.js"),
        key=lambda p: int(re.search(r"\.p(\d+)\.js$", p.name).group(1)),
    )
    assert files, f"No chunk files found in {rel_dir}"
    parts: list[str] = []
    for f in files:
        raw = f.read_text(encoding="utf-8")
        m = re.search(rf"window\.{varname}\.push\((\".*\")\);?\s*$", raw, re.S)
        assert m, f"Malformed chunk wrapper in {f.relative_to(ROOT)}"
        parts.append(json.loads(m.group(1)))
    return "".join(parts)


def test_zero_watts_ip_in_plain_terrarium_files() -> None:
    for rel in PLAIN_TARGETS:
        text = _strip_allowed_asset_paths((ROOT / rel).read_text(encoding="utf-8"))
        hits = sorted(set(m.group(0).lower() for m in FORBIDDEN_PAT.finditer(text)))
        assert not hits, f"Forbidden Peter Watts / Rifters / Blindsight terms in {rel}: {hits}"

    super_arcade = (ROOT / "games/super-arcade-v3/index.html").read_text(encoding="utf-8")
    assert "BLINDSIGHT TERRARIUM" not in super_arcade
    assert "Watts-7" not in super_arcade
    assert "DARKSIGHT TERRARIUM V1" in super_arcade


def test_zero_watts_ip_and_valid_js_in_chunked_engines() -> None:
    for rel_dir, prefix, varname, is_module in CHUNK_BUNDLES:
        code = _reassemble_bundle(rel_dir, prefix, varname)
        hits = sorted(
            set(m.group(0).lower() for m in FORBIDDEN_PAT.finditer(_strip_allowed_asset_paths(code)))
        )
        assert not hits, f"Forbidden terms in reassembled {rel_dir}: {hits}"
        assert "DRIFTER" in code, f"Unrelated DRIFTER species unexpectedly altered in {rel_dir}"

        suffix = ".mjs" if is_module else ".js"
        with tempfile.NamedTemporaryFile("w", suffix=suffix, encoding="utf-8", delete=False) as tf:
            tf.write(code)
            tpath = Path(tf.name)
        try:
            res = subprocess.run(["node", "--check", str(tpath)], capture_output=True, text=True)
            assert res.returncode == 0, f"JS syntax error in {rel_dir}: {res.stderr}"
        finally:
            tpath.unlink(missing_ok=True)


def test_browser_runtime_smoke_zero_watts_text_and_errors() -> None:
    playwright = pytest.importorskip("playwright.sync_api")

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, format: str, *args: object) -> None:
            return

    handler = functools.partial(QuietHandler, directory=str(ROOT))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    httpd.daemon_threads = True
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()

    routes = [
        "/digital-terrarium/",
        "/arcade/custom/digital-terrarium/",
        "/arcade/custom/digital-terrarium-3d/",
        "/arcade/custom/digital-terrarium-v1/",
        "/arcade/custom/digital-terrarium-v2/",
        "/arcade/custom/vorath-census/",
        "/static/experiences/digital_terrarium/",
    ]
    try:
        with playwright.sync_playwright() as p:
            browser = p.chromium.launch(headless=True, args=["--mute-audio", "--disable-gpu"])
            page = browser.new_page(viewport={"width": 1280, "height": 800})
            try:
                for route in routes:
                    page_errors: list[str] = []
                    failed_local: list[str] = []
                    on_err = lambda err: page_errors.append(str(err))
                    on_resp = (
                        lambda resp: failed_local.append(f"{resp.status} {resp.url}")
                        if resp.url.startswith(f"http://127.0.0.1:{port}/") and resp.status >= 400
                        else None
                    )
                    page.on("pageerror", on_err)
                    page.on("response", on_resp)
                    try:
                        resp = page.goto(f"http://127.0.0.1:{port}{route}", wait_until="domcontentloaded", timeout=20000)
                        assert resp is not None and resp.status == 200, f"{route} returned {resp and resp.status}"
                        page.wait_for_timeout(400)
                        body_text = page.inner_text("body")
                        title_text = page.title()
                    finally:
                        page.remove_listener("pageerror", on_err)
                        page.remove_listener("response", on_resp)
                    hits = sorted(
                        set(m.group(0).lower() for m in FORBIDDEN_PAT.finditer(f"{title_text}\n{body_text}"))
                    )
                    assert not hits, f"Forbidden terms rendered on {route}: {hits}"
                    assert not page_errors, f"Page errors on {route}: {page_errors}"
                    assert not failed_local, f"Broken local assets on {route}: {failed_local}"
            finally:
                page.close()
                browser.close()
    finally:
        httpd.server_close()
