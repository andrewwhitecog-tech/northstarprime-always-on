"""Regression tests for IDG arcade accessibility, pinch-zoom, touch, audio, and /idg/ redirect."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LOCKED_SLUGS = {"side-street", "logic-foundry", "ladder", "kosher-lines"}


def _settings_block(code: str, at: int) -> str:
    """The {...} that opens at or after `at`; braces inside quotes do not count."""
    start = i = code.index("{", at)
    depth, quote = 0, ""
    while i < len(code):
        ch = code[i]
        if quote:
            if ch == "\\":
                i += 1
            elif ch == quote:
                quote = ""
        elif ch in "'\"`":
            quote = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if not depth:
                return code[start:i + 1]
        i += 1
    raise AssertionError("Player settings never close")


def _is_mp3(f: Path) -> bool:
    """A real MP3 stream: an optional ID3 tag, then an MPEG Layer III frame header."""
    if not f.is_file() or f.stat().st_size <= 500:
        return False
    b = f.read_bytes()
    at = 10 + (b[6] << 21 | b[7] << 14 | b[8] << 7 | b[9]) if b[:3] == b"ID3" else 0
    return len(b) > at + 4 and b[at] == 0xFF and b[at + 1] & 0xE6 == 0xE2 and b[at + 2] >> 4 not in (0, 15)


def _recorded_sounds(page: Path, txt: str) -> dict[str, Path]:
    """Every sound a page (or a script beside it) names to the shared player, hq_audio.js, and the file it will ask for."""
    code = txt + "".join((page.parent / n).read_text(encoding="utf-8")
                         for n in re.findall(r'<script src="([\w.-]+\.js)', txt) if (page.parent / n).is_file())
    word = r"""['"]([\w./-]+)['"]"""
    cues: dict[str, Path] = {}
    for m in re.finditer(r"\bHQAudio\(\s*(?=\{)", code):
        opts = _settings_block(code, m.end())
        base = re.search(r"\bbase:\s*(?:" + word + r"|(\w+))", opts)
        folder = base.group(1) if base else "audio/"   # the player's own default
        if not folder:
            named = re.search(r"\b" + base.group(2) + r"\s*=\s*" + word, code)
            assert named, f"Sound folder {base.group(2)} is never set in {page}"
            folder = named.group(1)
        files = _settings_block(opts, re.search(r"\bfiles:\s*", opts).end())
        names = set(re.findall(word, " ".join(re.findall(r"\[(.*?)\]", files, re.S))))
        tracks = re.search(r"\btracks:\s*\[(.*?)\]", opts, re.S)
        names |= set(re.findall(word, tracks.group(1))) if tracks else set()
        names |= set(re.findall(r"\bmusic:\s*" + word, opts))
        urls = dict(re.findall(word + r"\s*:\s*" + word, _settings_block(opts, opts.index("urls:")))) if "urls:" in opts else {}
        for n in names:
            url = urls.get(n, f"{folder}{n}.mp3")
            cues[n] = ROOT / url.lstrip("/") if url.startswith("/") else page.parent / url
    return cues


def _lost_plain_sounds(page: Path, txt: str) -> list[str]:
    """Sound files a page names outright, in new Audio('x.mp3') or <audio src="x.mp3">, that are not on the site."""
    named = re.findall(r"""new Audio\(\s*['"`]([^'"`$]+)['"`]""", txt)
    for tag in re.findall(r"<audio\b[^>]*/>|<audio\b.*?</audio>", txt, re.S | re.I):
        named += re.findall(r"""\bsrc=["']([^"']+)["']""", tag)
    lost = []
    for url in named:
        if re.match(r"(?:https?:)?//|data:|blob:", url):
            continue
        path = url.split("?")[0].split("#")[0]
        f = ROOT / path.lstrip("/") if path.startswith("/") else page.parent / path
        if not f.is_file() or f.stat().st_size <= 500 or (f.suffix == ".mp3" and not _is_mp3(f)):
            lost.append(url)
    return sorted(set(lost))


def test_a_named_sound_file_that_is_missing_is_caught(tmp_path):
    page = tmp_path / "index.html"
    (tmp_path / "fake.mp3").write_bytes(b"not a recording " * 60)
    txt = """<audio><source src="gone.ogg"></audio><script>new Audio('missing.mp3'); new Audio("fake.mp3"); new Audio(`${x}.mp3`)</script>"""
    assert _lost_plain_sounds(page, txt) == ["fake.mp3", "gone.ogg", "missing.mp3"]


def test_all_eligible_arcade_games_pass_a11y_touch_audio_and_zoom():
    manifest = json.loads((ROOT / "ARCADE_FREEZE_MANIFEST.json").read_text(encoding="utf-8"))
    targets = [ROOT / g["output_relative"] for g in manifest["games"] if g["slug"] not in LOCKED_SLUGS]
    for extra in ("chrono-blade-2049", "prism-runner-2049", "void-siege"):
        p = ROOT / "arcade" / "custom" / extra / "index.html"
        assert p.is_file(), f"Missing {p}"
        targets.append(p)

    for p in targets:
        txt = p.read_text(encoding="utf-8")
        low = txt.lower()
        assert "user-scalable=no" not in low, f"Zoom disabled in {p}"
        assert "maximum-scale=1" not in low, f"Zoom capped in {p}"
        if "<canvas" in low:
            assert re.search(r"<canvas[^>]*(aria-label|aria-labelledby|title)=", low), f"Canvas missing aria-label in {p}"
            assert ("touchstart" in low or "pointerdown" in low), f"Missing touch/pointer controls in {p}"
        if '<script src="/static/games/hq_audio.js">' in txt:
            cues = _recorded_sounds(p, txt)
            assert cues, f"Recorded-sound player that names no sounds in {p}"
            lost = sorted(n for n, f in cues.items() if not _is_mp3(f))
            assert not lost, f"Sounds named but missing or not MP3 in {p}: {lost}"
        else:
            assert ("audiocontext" in low or "webaudio" in low or "<audio" in low or "new audio(" in low), f"Missing audio support in {p}"
            lost = _lost_plain_sounds(p, txt)
            assert not lost, f"Sounds named but missing in {p}: {lost}"


def test_idg_transit_redirect_exists():
    idg = ROOT / "idg" / "index.html"
    assert idg.is_file()
    txt = idg.read_text(encoding="utf-8")
    assert 'http-equiv="refresh"' in txt
    assert "/arcade/" in txt
