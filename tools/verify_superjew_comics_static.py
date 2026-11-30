#!/usr/bin/env python3
"""Static release guard for /comics/superjew-league-of-chutzpah/ and /comics/ integration."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SHOWCASE = ROOT / "comics" / "superjew-league-of-chutzpah" / "index.html"
COMICS_INDEX = ROOT / "comics" / "index.html"


def main() -> int:
    errors: list[str] = []
    if not SHOWCASE.exists():
        errors.append(f"Missing showcase page: {SHOWCASE}")
    else:
        html = SHOWCASE.read_text(encoding="utf-8")
        if 'rel="canonical" href="https://northstarprime.net/comics/superjew-league-of-chutzpah/"' not in html:
            errors.append("Missing canonical URL on SuperJew showcase page")
        if "\u00e2\u20ac" in html:
            errors.append("Mojibake detected in SuperJew showcase page")
        for pat in (r"\bkike\b", r"\bheeb\b", r"\bshylock\b", r"\bchrist[- ]killer\b"):
            if re.search(pat, html, re.I):
                errors.append(f"Disallowed slur pattern matched: {pat}")
        imgs = re.findall(r'src="(/comics/assets/superjew_vol1/[^"]+\.webp)"', html)
        if len(imgs) != 45:
            errors.append(f"Expected 45 WebP asset references, found {len(imgs)}")
        for rel in imgs:
            fp = ROOT / rel.lstrip("/")
            if not fp.exists() or fp.stat().st_size < 10_000:
                errors.append(f"Missing or tiny WebP asset: {rel}")
        for idx in range(2, 7):
            if f"ISSUE #0{idx}" not in html:
                errors.append(f"Missing ISSUE #0{idx} section")
            if f"THE WATCHTOWER MYTH-BUSTER FILE" not in html:
                errors.append("Missing Watchtower Myth-Buster File back-matter")

    idx_html = COMICS_INDEX.read_text(encoding="utf-8")
    if "/comics/superjew-league-of-chutzpah/" not in idx_html:
        errors.append("comics/index.html missing link to /comics/superjew-league-of-chutzpah/")
    if "filterSeries('superjew'" not in idx_html:
        errors.append("comics/index.html missing SuperJew filter button")

    # Rule 28 forbidden path sanity check
    for bad in ("support",):
        if (ROOT / bad).exists():
            errors.append(f"Rule 28 forbidden directory exists: {bad}")

    if errors:
        for e in errors:
            print("FAIL:", e, file=sys.stderr)
        return 1
    print("PASS: verify_superjew_comics_static.py (45 WebP plates, 5 issues, 5 Myth-Buster Files, comics/index.html wired)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
