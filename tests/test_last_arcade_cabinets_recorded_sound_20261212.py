"""The last arcade cabinets that made their sound in code now play recordings.

Logic Foundry is the one cabinet folder left with tones; it is a locked page (LOCKED_SLUGS) and is not edited here.
The loose arcade/custom/*.html files are older copies nothing links to, except cascade-salmon-run.html, which plays
its own river, splash, bear, eagle and beaver recordings.
"""
from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
GAMES = (
    "container-yard", "dharma-invaders", "gem-shark", "good-news-drive", "super-arcade-archive",
    "system1-arena", "tai-chi-flow", "vorath-circus-midnight",
)
LOCKED = {"arcade/custom/logic-foundry/index.html"}


def page(slug: str) -> str:
    return (ROOT / "arcade" / "custom" / slug / "index.html").read_text(encoding="utf-8")


def test_no_other_cabinet_folder_makes_tones_in_code():
    pages = list((ROOT / "arcade" / "custom").glob("*/index.html"))
    assert len(pages) > 50
    found = {p.relative_to(ROOT).as_posix() for p in pages
             if "createOscillator" in p.read_text(encoding="utf-8", errors="replace")}
    assert found <= LOCKED


@pytest.mark.parametrize("slug", GAMES)
def test_changed_page_matches_the_freeze_manifest(slug):
    relative = f"arcade/custom/{slug}/index.html"
    data = (ROOT / relative).read_bytes().replace(b"\r\n", b"\n")
    rows = [row for row in json.loads((ROOT / "ARCADE_FREEZE_MANIFEST.json").read_text(encoding="utf-8"))["games"]
            if row.get("output_relative") == relative]
    assert len(rows) == 1
    assert rows[0]["output_bytes"] == len(data)
    assert rows[0]["output_sha256"] == hashlib.sha256(data).hexdigest()


@pytest.mark.parametrize("slug", GAMES)
def test_every_recording_named_by_the_page_exists(slug):
    text = page(slug)
    files = set(re.findall(r"'(/(?:static/games/hq/shared|arcade/custom/[\w-]+/audio)/[\w-]+\.(?:mp3|wav))'", text))
    if slug == "tai-chi-flow":
        files |= {f"/static/games/audio/{name}.mp3" for name in ("taichi_monastery", "taichi_flow", "taichi_storm")}
    assert len(files) >= 3
    assert [f for f in sorted(files) if not (ROOT / f[1:]).is_file()] == []


def test_every_cue_a_page_plays_is_one_it_loads():
    for slug in GAMES:
        text = page(slug)
        if "const GAME_SOUND = HQAudio(" not in text:
            continue
        block = re.search(r"\n  files: (\{.*\}),\n", text).group(1)
        loaded = set(re.findall(r"'(\w+)': \[", block))
        played = set(re.findall(r"GAME_SOUND\.(?:play|loop)\(\s*['\"](\w+)['\"]", text))
        assert played <= loaded, (slug, played - loaded)


def test_tribute_drive_keeps_m_for_the_memorial():
    assert "HQCabinetSound(GAME_SOUND, { press: 'press', key: false })" in page("good-news-drive")
    helper = (ROOT / "static" / "games" / "hq_cabinet_sound.js").read_text(encoding="utf-8")
    assert "if (opts.key === false ||" in helper


def test_tai_chi_waits_for_its_recording():
    text = page("tai-chi-flow")
    start = text.index("async function beginPractice()")
    body = text[start:text.index("function nextForm()", start)]
    assert body.index("await Promise.race([loadTierTrack(tierKey)") < body.index("S.running = true")


def test_games_page_offers_the_offline_packs_on_its_first_screen():
    text = (ROOT / "games" / "index.html").read_text(encoding="utf-8")
    hero = text[text.index('aria-labelledby="games-heading"'):text.index('class="hero-preview-frame"')]
    assert 'href="#gumroad-offline-vaults">Own the Games Offline, from $9' in hero
    vaults = text[text.index('id="gumroad-offline-vaults"'):]
    prices = [int(p) for p in re.findall(r">Buy [^<(]*\(\$(\d+)\)", vaults)]
    assert min(prices) == 9


def test_archive_sparks_never_draw_with_a_negative_radius():
    """A spark drawn just after its life passed zero threw in arc() and froze the game for good."""
    page = (ROOT / "arcade/custom/super-arcade-archive/index.html").read_text(encoding="utf-8")
    assert "p.r*Math.max(0,p.life)" in page
    assert "p.r*p.life" not in page


def test_dream_road_starts_without_a_keyboard_and_shows_the_ride_name():
    """Phones could never pass the ride screen (Enter only), and the preview covered the name."""
    page = (ROOT / "arcade/custom/good-news-drive/index.html").read_text(encoding="utf-8")
    assert "#vehicle-select canvas {" not in page
    assert "getElementById('vs-confirm').addEventListener('click', confirmVehicleSelect)" in page
    for key in ("arrowleft", "arrowright", "arrowup", "arrowdown"):
        assert f'data-key="{key}"' in page
    for lift in ("pointerup", "pointercancel", "lostpointercapture"):
        assert f"'{lift}'" in page


SALMON = ROOT / "arcade" / "custom" / "cascade-salmon-run.html"


def test_salmon_run_plays_recordings_that_exist():
    html = SALMON.read_text(encoding="utf-8")
    assert "createOscillator" not in html and "createBuffer(" not in html
    folder = ROOT / "static" / "games" / "hq" / "cascade-salmon-run"
    names = {n for group in re.findall(r"files: \[([^\]]+)\]", html) for n in re.findall(r"'(\w+)'", group)} | {"river_loop"}
    assert len(names) == 11
    for name in names:
        assert (folder / f"{name}.mp3").stat().st_size > 5000, name
    cues = set(re.findall(r"playSound\('(\w+)'\)", html))
    assert cues <= set(re.findall(r"^        (\w+): \{ files:", html, re.M)), cues


def test_salmon_run_matches_the_freeze_manifest():
    data = SALMON.read_bytes().replace(b"\r\n", b"\n")
    rows = [r for r in json.loads((ROOT / "ARCADE_FREEZE_MANIFEST.json").read_text(encoding="utf-8"))["games"] if r["slug"] == "cascade-salmon-run"]
    assert rows[0]["output_sha256"] == hashlib.sha256(data).hexdigest() and rows[0]["output_bytes"] == len(data)


def test_start_screen_sits_above_the_arcade_hud():
    """The HUD bar covered Insert Coin on laptop-size screens."""
    shell = (ROOT / "static" / "games" / "nsp_aaa_cabinet_shell.css").read_text(encoding="utf-8")
    attract = int(re.search(r"\.nsp-aaa-attract \{[^}]*?z-index: (\d+)", shell).group(1))
    hud = (ROOT / "static" / "games" / "northstar_arcade_hud.js").read_text(encoding="utf-8")
    bar = int(re.search(r"z-index: (\d+)", hud[:hud.index("z-index: 1;")]).group(1))
    assert attract > bar


def test_start_screen_title_art_is_sized_by_height_too():
    """Width-only sizing cut the top off the painted titles on laptop windows and sideways phones."""
    shell = (ROOT / "static" / "games" / "nsp_aaa_cabinet_shell.css").read_text(encoding="utf-8")
    art = re.search(r"\.nsp-aaa-attract-art \{([^}]*)\}", shell).group(1)
    width = re.search(r"\n\s*width: ([^;]+);", art).group(1)
    assert "aspect-ratio: 16 / 9" in art and "vh" in width
    image = re.search(r"\.nsp-aaa-attract-art img \{([^}]*)\}", shell).group(1)
    assert "object-fit: contain" in image


def test_container_yard_has_a_start_button_by_the_board_on_phones():
    html = (Path(__file__).resolve().parents[1] / "arcade/custom/container-yard/index.html").read_text(encoding="utf-8")
    assert html.index('id="viewport"') < html.index('id="startPhone"') < html.index('id="touch"')
    assert '$("startPhone").addEventListener("click",()=>$("start").click())' in html
    assert '$("startPhone").classList.toggle("running",S.phase==="running")' in html


def test_published_game_pages_ask_for_sounds_where_they_are_served():
    """The builder moves sound files to the release host. Eleven live games kept a bare folder name and were silent."""
    import sys
    sys.path.insert(0, str(ROOT / "tools"))
    import build_pages_artifact as pages

    moved = pages.release_media_index()
    sounds = {p for p in moved if p.endswith((".mp3", ".ogg", ".wav", ".m4a"))}
    folders = {p.rsplit("/", 1)[0] + "/" for p in sounds}
    checked, silent = 0, []
    for source in pages.tracked_source_paths():
        if source.parts[0] not in {"arcade", "games"} or source.suffix not in {".html", ".js"} or pages.omit_unlinked_pages_payload(source):
            continue
        built = pages.rewrite_release_media_refs((ROOT / source).read_text(encoding="utf-8", errors="replace"), source, moved, "0" * 40)
        for match in re.finditer(r"(?:\bbase\s*:\s*\(?|(?:const|let|var)\s+\w+\s*=\s*)[\"'`]([^\"'`\s]*/)[\"'`]", built):
            value = match.group(1)
            checked += value.startswith("https://raw.githubusercontent.com/")
            local = value.lstrip("/") if value.startswith("/") else f"{source.parent.as_posix()}/{value}"
            if local in folders:
                silent.append((source.as_posix(), value))
    assert checked >= 30
    assert silent == []
