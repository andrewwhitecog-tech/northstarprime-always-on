"""Write arcade/sitemap_arcade.xml from arcade/catalog.json so it never lists a game that is gone.

Run with --check to fail when the file is out of step with the catalog or points at a missing page.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://northstarprime.net"
OUT = ROOT / "arcade/sitemap_arcade.xml"
EXTRA = ["/arcade/", "/arcade/lab/"]


def wanted() -> list[str]:
    games = json.loads((ROOT / "arcade/catalog.json").read_text(encoding="utf-8"))["games"]
    paths = EXTRA + [g["route"] for g in games]
    seen, out = set(), []
    for p in paths:
        if p not in seen:
            seen.add(p)
            out.append(p)
    return sorted(out, key=lambda p: (p not in EXTRA, p))


def page_exists(path: str) -> bool:
    rel = path.lstrip("/")
    target = ROOT / rel
    return (target / "index.html").is_file() if path.endswith("/") else target.is_file() or (ROOT / (rel + "/index.html")).is_file()


def build() -> str:
    old = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
    lastmod = dict(re.findall(r"<loc>([^<]+)</loc><lastmod>([^<]+)</lastmod>", old))
    lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for p in wanted():
        url = SITE + p
        stamp = lastmod.get(url, "2026-12-14")
        lines.append(f"  <url><loc>{url}</loc><lastmod>{stamp}</lastmod></url>")
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


def main_check() -> str:
    """Empty string when the file is right, otherwise the problem."""
    missing = [p for p in wanted() if not page_exists(p)]
    if missing:
        return f"Catalog routes without a page: {missing}"
    if OUT.read_text(encoding="utf-8") != build():
        return "arcade/sitemap_arcade.xml is out of step with arcade/catalog.json"
    return ""


def main() -> int:
    missing = [p for p in wanted() if not page_exists(p)]
    if missing:
        print("Catalog routes without a page:", missing)
        return 1
    text = build()
    if "--check" in sys.argv:
        if OUT.read_text(encoding="utf-8") != text:
            print("arcade/sitemap_arcade.xml is out of step with arcade/catalog.json")
            return 1
        return 0
    OUT.write_text(text, encoding="utf-8", newline="\n")
    print(f"{len(wanted())} urls written")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
