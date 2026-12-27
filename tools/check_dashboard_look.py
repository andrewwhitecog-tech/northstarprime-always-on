#!/usr/bin/env python3
"""Rule 72 site check: no neon dashboard / telemetry-console page look (Andrew, 2026-12-21).

Andrew, about PR 763: "these fucking viuals have to go wtf they fuckign suck i want everything
luike this overhauled and never proudcred in our shp agin"; "team rule reteroaacitvelty applies".

The look: monospace UI type, nested 1px neon boxes with glow, tiny tab/chip strips, small uppercase
letter-spaced labels, readout tiles, HUD panels on a flat navy/black background.

This check scores every index.html in the repo from its inline and local CSS.
  * Rule 72 quarantine (tools/rule72_dashboard_quarantine.json) is permanently locked at 0:
    any page scoring FLAG_AT or more fails the build, and any non-empty quarantine entry
    fails immediately (the writer also refuses to re-quarantine flagged pages).
A pass here is NOT clearance. Measured on 227 judged live pages, FLAG_AT=8 caught 27 of the 47
pages judges banned. A second seat still looks at every page.

Canonical scorer: F:/NORTHSTAR_OS/Projects/NSP_HARSH_QA_GATEKEEPER/qa_gate/page_look_core.py
(`nsp_qa_gate.py page`). Keep the weights here and there the same.

Usage: python tools/check_dashboard_look.py [--write-quarantine] [--page path/index.html ...]
"""
from __future__ import annotations
import argparse, html as H, json, os, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUARANTINE = ROOT / "tools" / "rule72_dashboard_quarantine.json"
FLAG_AT = 8
SKIP_DIRS = {".git", "node_modules", ".github", "output", "tests", "tools"}

MONO = re.compile(r'font-family\s*:[^;}{]*(monospace|\bmono\b|consolas|courier|menlo|cascadia|jetbrains|plex mono|sf mono|fira code|source code)', re.I)
FONT = re.compile(r'font-family\s*:', re.I)
THIN = re.compile(r'border(-(top|bottom|left|right))?\s*:\s*1px\s+solid', re.I)
GLOW = re.compile(r'box-shadow\s*:[^;}{]*0\s+0\s+\d+px', re.I)
UPPER = re.compile(r'text-transform\s*:\s*uppercase', re.I)
SPACING = re.compile(r'letter-spacing\s*:\s*(0?\.\d+|[1-9][\d.]*)(em|px|rem)', re.I)
NEON = re.compile(r'#(0ff|00f0ff|00e5ff|00e0ff|22d3ee|00ffff|5ef2ff|67e8f9|39f|00d4ff|0ef|ff0077|f07|ff00aa|ff00ff)\b|rgba?\(\s*0\s*,\s*(2[0-5]\d|1[89]\d)\s*,\s*255|rgba?\(\s*255\s*,\s*0\s*,\s*(1[0-9]\d|2[0-5]\d)', re.I)
HEX = re.compile(r'#([0-9a-f]{6}|[0-9a-f]{3})\b', re.I)
RANGE = re.compile(r'type\s*=\s*["\']?range', re.I)
def dark_bg(css):
    n=0
    for m in re.finditer(r'background(-color)?\s*:[^;}{]*', css, re.I):
        for h in HEX.findall(m.group(0)):
            h = ''.join(c*2 for c in h) if len(h)==3 else h
            r,g,b = (int(h[i:i+2],16) for i in (0,2,4))
            if 0.2126*r+0.7152*g+0.0722*b < 22 and b >= r: n+=1
    return n

def score(page_html: str, css: str) -> dict:
    style = " ".join(re.findall(r"<style[^>]*>(.*?)</style>", page_html, re.S | re.I)) + " " + css
    inline = " ".join(re.findall(r'style\s*=\s*"([^"]*)"', page_html, re.I))
    allcss = style + " " + H.unescape(inline)
    m = dict(mono=len(MONO.findall(allcss)), fonts=len(FONT.findall(allcss)), thin_borders=len(THIN.findall(allcss)),
             glow=len(GLOW.findall(allcss)), upper=len(UPPER.findall(allcss)), spacing=len(SPACING.findall(allcss)),
             neon=len(NEON.findall(allcss)), dark_bg=dark_bg(allcss), ranges=len(RANGE.findall(page_html)))
    m["mono_share"] = round(m["mono"] / m["fonts"], 2) if m["fonts"] else 0.0
    pts = 0
    pts += 3 if m["mono"] >= 4 and m["mono_share"] >= 0.4 else (1 if m["mono"] >= 2 else 0)
    pts += 3 if m["thin_borders"] >= 8 else (1 if m["thin_borders"] >= 4 else 0)
    pts += 2 if m["glow"] >= 4 else (1 if m["glow"] >= 2 else 0)
    pts += 2 if m["upper"] >= 5 and m["spacing"] >= 5 else (1 if m["upper"] >= 3 else 0)
    pts += 1 if m["neon"] >= 3 else 0
    pts += 1 if m["dark_bg"] >= 2 else 0
    pts += 1 if m["ranges"] >= 2 else 0
    if m["mono"] >= 4 and m["mono_share"] >= 0.75 and m["thin_borders"] >= 4 and m["neon"] >= 3 and m["glow"] >= 1:
        pts += 3
    m["points"] = pts
    return m


def local_css(page_path: pathlib.Path, page: str) -> str:
    seen: set[pathlib.Path] = set()
    parts: list[str] = []
    for href in re.findall(r'<link[^>]+href=["\']([^"\'?#]+\.css)', page, re.I):
        if href.startswith(("http:", "https:", "//")):
            continue
        p = (ROOT / href.lstrip("/")) if href.startswith("/") else (page_path.parent / href)
        try:
            rp = p.resolve()
        except OSError:
            continue
        if rp in seen or not rp.is_file():
            continue
        seen.add(rp)
        parts.append(rp.read_text(encoding="utf-8", errors="replace"))
    return "".join(parts)


def pages() -> list[pathlib.Path]:
    out = []
    for p in ROOT.rglob("index.html"):
        rel = p.relative_to(ROOT)
        if rel.parts and rel.parts[0] in SKIP_DIRS:
            continue
        out.append(p)
    return sorted(out)


def score_page(p: pathlib.Path) -> dict:
    page = p.read_text(encoding="utf-8", errors="replace")
    return score(page, local_css(p, page))


def load_base_quarantine(base_ref: str) -> set[str] | None:
    """Load tools/rule72_dashboard_quarantine.json from a base git ref (e.g. origin/main), or None if absent."""
    ref = str(base_ref or "").strip()
    if not ref:
        return None
    try:
        p = subprocess.run(
            ["git", "-C", str(ROOT), "show", f"{ref}:tools/rule72_dashboard_quarantine.json"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            timeout=15,
        )
    except Exception:
        return None
    if p.returncode != 0 or not p.stdout.strip():
        return None
    try:
        data = json.loads(p.stdout)
        return set(data.get("pages") or [])
    except Exception:
        return None


def evaluate_quarantine(
    scores: dict[str, dict],
    current_q: set[str],
    base_q: set[str] | None = None,
    *,
    enforce_zero_lock: bool = True,
) -> dict[str, list[str]]:
    """Evaluate Rule 72 quarantine state; enforces permanent zero-quarantine lock once cleared."""
    flagged = sorted(k for k, v in scores.items() if v["points"] >= FLAG_AT)
    new = [k for k in flagged if k not in current_q]
    stale = sorted(k for k in current_q if k in scores and scores[k]["points"] < FLAG_AT)
    gone = sorted(k for k in current_q if k not in scores)
    added = sorted(current_q - base_q) if base_q is not None else []
    locked = sorted(current_q) if (enforce_zero_lock and current_q) else []
    return {"flagged": flagged, "new": new, "stale": stale, "gone": gone, "added": added, "locked": locked}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--write-quarantine", action="store_true")
    ap.add_argument("--page", action="append")
    ap.add_argument("--base-ref", default="", help="Git ref to enforce non-growing quarantine against (default: origin/main if present)")
    a = ap.parse_args()
    if a.page:
        rc = 0
        for p in a.page:
            s = score_page(ROOT / p)
            print(p, json.dumps(s))
            if s["points"] >= FLAG_AT:
                rc = 1
        return rc
    scores = {p.relative_to(ROOT).as_posix(): score_page(p) for p in pages()}
    flagged = sorted(k for k, v in scores.items() if v["points"] >= FLAG_AT)
    if a.write_quarantine:
        if flagged:
            print(f"RULE72 LOCK REFUSED: quarantine is permanently locked at 0; fix {len(flagged)} flagged page(s) instead of re-quarantining: {flagged}")
            return 1
        QUARANTINE.write_text(json.dumps({
            "rule": "Rule 72 (Andrew, 2026-12-21): cleared to 0 across the entire site. Permanently locked at 0; never add an entry.",
            "flag_at": FLAG_AT,
            "pages": []}, indent=2) + "\n", encoding="utf-8")
        print("wrote 0 quarantined pages (Rule 72 permanently locked at 0)")
        return 0
    q = set(json.loads(QUARANTINE.read_text(encoding="utf-8"))["pages"]) if QUARANTINE.exists() else set()
    base_ref = a.base_ref or (f"origin/{os.environ['GITHUB_BASE_REF']}" if os.environ.get("GITHUB_BASE_REF") else "origin/main")
    base_q = load_base_quarantine(base_ref)
    ev = evaluate_quarantine(scores, q, base_q=base_q, enforce_zero_lock=True)
    for k in ev["new"]:
        print(f"RULE72 FAIL {k}: {scores[k]['points']} points {json.dumps({x: scores[k][x] for x in ('mono','thin_borders','glow','upper','neon','dark_bg')})}")
    for k in ev["locked"]:
        print(f"RULE72 ZERO-LOCK FAIL {k}: tools/rule72_dashboard_quarantine.json is permanently locked at 0; rebuild the page instead of re-quarantining it")
    for k in ev["added"]:
        print(f"RULE72 QUARANTINE GROWTH {k}: cannot add a page to tools/rule72_dashboard_quarantine.json")
    for k in ev["stale"] + ev["gone"]:
        print(f"RULE72 STALE {k}: no longer flagged or gone; remove it from tools/rule72_dashboard_quarantine.json")
    print(f"Rule 72 check: {len(scores)} pages, {len(ev['flagged'])} flagged, {len(q)} quarantined, {len(ev['new'])} new, {len(ev['added'])} added, {len(ev['locked'])} locked, {len(ev['stale']) + len(ev['gone'])} stale")
    return 1 if (ev["new"] or ev["added"] or ev["locked"] or ev["stale"] or ev["gone"]) else 0


if __name__ == "__main__":
    sys.exit(main())
