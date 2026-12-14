"""Keep every "how many games" number on the site equal to the real arcade.

The number is not typed by hand. It is the number of game cards on /arcade/ (the catalog games
in arcade/catalog.json plus the large 3D worlds that sit beside them). Run with no argument to
rewrite stale numbers, or with --check to fail when one is wrong (tools/test_customer_static.py does that).
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SKIP_DIRS = {"output", ".git", "node_modules", "tests", "tools", "archive"}
WRONG = tuple(str(n) for n in range(40, 100) if n != 58)
WORDS = r"(?:original |free |browser |arcade |playable |guest |verified |offline[- ]ready |instant[- ]play |instant |html5 |pavilion )*(?:cabinets?|games?)\b"
RULES = [
    (re.compile(r"(Arcade(?: Pavilion)? \()(\d+)(\))"), None),
    (re.compile(r"(data-filter=\"all\">All \()(\d+)(\))"), None),
    (re.compile(r"(id=\"visible-count\"[^>]*>)(\d+)(</span> of )(\d+)( cabinets)"), "visible"),
    (re.compile(r"(?<![\w.#/$:-])(%s)(\+?)(?=[- ]%s)" % ("|".join(WRONG), WORDS), re.I), "plain"),
]


def catalog_count() -> int:
    return len(json.loads((ROOT / "arcade/catalog.json").read_text(encoding="utf-8"))["games"])


def card_count() -> int:
    arcade = (ROOT / "arcade/index.html").read_text(encoding="utf-8")
    total = len(re.findall(r'class="game-card', arcade))
    games = catalog_count()
    assert total >= games > 0, (total, games)
    return total


# The lab lists the catalog games only (no 3D worlds); old hub snapshots are not served as pages people read.
CATALOG_ONLY = {"arcade/lab/index.html"}
FROZEN_SNAPSHOTS = ("arcade/hub.p",)


EXTRA_FILES = ("llms.txt", "README.md", "sitemap.xml", "site.webmanifest")


def pages():
    for name in EXTRA_FILES:
        if (ROOT / name).is_file():
            yield ROOT / name
    for path in ROOT.rglob("*.html"):
        rel = path.relative_to(ROOT)
        if rel.parts[0] in SKIP_DIRS or rel.as_posix().startswith(FROZEN_SNAPSHOTS):
            continue
        yield path


def fix(text: str, n: int) -> str:
    s = str(n)
    text = RULES[0][0].sub(lambda m: m.group(1) + s + m.group(3), text)
    text = RULES[1][0].sub(lambda m: m.group(1) + s + m.group(3), text)
    text = RULES[2][0].sub(lambda m: m.group(1) + s + m.group(3) + s + m.group(5), text)
    text = RULES[3][0].sub(lambda m: s, text)
    # "(60 Instant-Play Cabinets)", "Arcade (60", "60 instant HTML5 ...", "60+ instant browser games"
    text = re.sub(r"(Arcade(?: Pavilion)? \()(\d+)(?=[ )])", lambda m: m.group(1) + s, text)
    text = re.sub(r"(\()(\d+)(?= Instant-Play)", lambda m: m.group(1) + s, text)
    text = re.sub(r"(?<![\w.#/$:-])(?:%s)\+?(?= instant\b)" % "|".join(WRONG), s, text, flags=re.I)
    text = re.sub(r"(placeholder=\"Search )(\d+)( games)", lambda m: m.group(1) + s + m.group(3), text)
    return text


def main_check() -> list[str]:
    """Pages whose game numbers are wrong (empty list when all is right)."""
    n = card_count()
    wrong = []
    for path in pages():
        rel = path.relative_to(ROOT).as_posix()
        text = path.read_text(encoding="utf-8", errors="ignore")
        if fix(text, catalog_count() if rel in CATALOG_ONLY else n) != text:
            wrong.append(rel)
    return wrong


def main() -> int:
    n = card_count()
    check = "--check" in sys.argv
    bad = []
    for path in pages():
        text = path.read_text(encoding="utf-8", errors="ignore")
        rel = path.relative_to(ROOT).as_posix()
        new = fix(text, catalog_count() if rel in CATALOG_ONLY else n)
        if new != text:
            bad.append(path.relative_to(ROOT).as_posix())
            if not check:
                path.write_bytes(new.encode("utf-8"))
    if check and bad:
        print(f"Game counts that are not {n}: {bad}")
        return 1
    print(f"{n} games on /arcade/; {'wrong in ' + str(len(bad)) + ' pages' if check else 'fixed ' + str(len(bad)) + ' pages'}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
