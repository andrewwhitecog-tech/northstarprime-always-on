"""Static & integrity tests for Rule 69 Wave 5 Creative Hubs (6 hubs) + STEM Trilogy Portal & Shared Passport (2026-12-20)."""
from __future__ import annotations

import pathlib
import re

REPO_ROOT = pathlib.Path(__file__).resolve().parents[1]

WAVE5_HUBS = [
    ("play", "/play/play-bespoke.css"),
    ("games", "/games/games-bespoke.css"),
    ("coloring-studio", "/coloring-studio/coloring-bespoke.css"),
    ("stickerforge", "/stickerforge/stickerforge-bespoke.css"),
    ("memeforge", "/memeforge/memeforge-bespoke.css"),
    ("warband", "/warband/warband-bespoke.css"),
]


def test_wave5_hubs_link_distinct_bespoke_css_and_existing_kit_assets():
    kit_dir = REPO_ROOT / "static" / "vorath_kit"
    assert kit_dir.is_dir()
    for hub, css_href in WAVE5_HUBS:
        html = (REPO_ROOT / hub / "index.html").read_text(encoding="utf-8")
        css_path = REPO_ROOT / css_href.lstrip("/")
        assert css_path.is_file(), f"Missing {css_path}"
        assert css_href in html, f"/{hub}/index.html missing link to {css_href}"
        css = css_path.read_text(encoding="utf-8")
        refs = re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", css)
        assert len(refs) >= 2, f"{css_href} should reference >=2 painted kit plates"
        for fname in refs:
            assert (kit_dir / fname).is_file(), f"Missing kit asset: {fname}"


def test_stem_trilogy_portal_and_shared_passport_wiring():
    passport = REPO_ROOT / "static" / "stem-passport.js"
    assert passport.is_file()
    p_js = passport.read_text(encoding="utf-8")
    assert "NspStemPassport" in p_js and "nsp_stem_trilogy_passport_v1" in p_js
    assert "createOscillator" not in p_js

    trilogy_html = (REPO_ROOT / "stem-trilogy" / "index.html").read_text(encoding="utf-8")
    trilogy_css = (REPO_ROOT / "stem-trilogy" / "styles.css").read_text(encoding="utf-8")
    for route in ("/math-playground/", "/science-observatory/", "/cs-observatory/", "/static/stem-passport.js"):
        assert route in trilogy_html, f"stem-trilogy missing link to {route}"
    for fname in re.findall(r"/static/vorath_kit/([A-Za-z0-9_.-]+\.webp)", trilogy_css):
        assert (REPO_ROOT / "static" / "vorath_kit" / fname).is_file()

    # Science & CS observatories must both wire stem-passport.js
    for obs in ("science-observatory", "cs-observatory"):
        oh = (REPO_ROOT / obs / "index.html").read_text(encoding="utf-8")
        assert "/static/stem-passport.js" in oh, f"/{obs}/ missing /static/stem-passport.js"
