#!/usr/bin/env python3
"""VORATH DNA §7bk & BRAND_LINES.md v2.0 site check: Brand House Firewalls & Cast Canon.

Owner directives (Andrew):
  * BRAND_LINES.md v2.0 (2026-12-07): Five Canonical Brand Houses with strict firewalls
    (RenalShield plain clinical, Little Light Library bedtime all-ages, SpaceCash non-monetary,
    NorthStar Minecraft zero pay-to-win / zero Sovereign, zero retired labels or COOGI trademark).
  * Cast Canon Locks (2026-12-13 / 2026-12-19 / CR-23..CR-26): Uncle Vorath is the Purple Velvet
    Wizard (never a puppet, not canonically a Black elder); companion is Carmine Dusk (never
    'Aunt Vorath', 'Mrs. Vorath', or retired 'Sable Vael'); minions are rainbow-anodized oil-slick
    titanium skeletons (never ivory bone).
  * VORATH_DNA_MASTER.md §7bk (2026-12-27): Policy-as-Code enforcement so DNA & Brand Firewalls
    stick across all past, present, and future pages.

Like tools/check_dashboard_look.py (Rule 72) and tools/check_human_copy.py (Rule 74), any
pre-existing live offenders sit in a monotonically shrinking quarantine list
(tools/dna_firewall_quarantine.json):
  * Any NEW failing page fails the build (exit 1).
  * Any PR adding a page to tools/dna_firewall_quarantine.json fails the build (exit 1).
  * Any quarantined page that now passes (or is removed) fails too so its entry gets deleted.
A pass here is an entry ticket, never clearance; an independent second seat still reviews every PR.

Usage: python tools/check_dna_firewalls.py [--write-quarantine] [--page path/index.html ...] [--base-ref REF]
"""
from __future__ import annotations

import argparse
import html as H
import json
import os
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUARANTINE = ROOT / "tools" / "dna_firewall_quarantine.json"
SKIP_DIRS = {".git", "node_modules", ".github", "output", "tests", "tools"}

_SCRIPT_STYLE_RE = re.compile(r"<(?:script|style|noscript)\b[^>]*>.*?</(?:script|style|noscript)>", re.I | re.S)
_COMMENT_RE = re.compile(r"<!--.*?-->", re.S)
_TAG_RE = re.compile(r"<[^>]+>")
_TITLE_RE = re.compile(r"<title\b[^>]*>(.*?)</title>", re.I | re.S)
_META_RE = re.compile(r"<meta\b([^>]+)>", re.I)
_ATTR_RE = re.compile(r'([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|\'([^\']*)\')')

NEGATION_HINTS: tuple[str, ...] = (
    "never ", "zero ", "zero-", "ban ", "banned", "retired", "must_never",
    "not ", "no ", "forbid", "strip ", "remove ", "superseded", "unofficial parody",
    "distinct from", "separate from", "replaces ", "formerly ", "previously ",
)

HOUSE_RULES: dict[str, list[tuple[re.Pattern[str], str]]] = {
    "house5a_renalshield": [
        (re.compile(r"\bvorath\b", re.I), "House 5A RenalShield firewall breach: 'VORATH' branding"),
        (re.compile(r"\balchemy\b", re.I), "House 5A RenalShield firewall breach: occult 'alchemy' term"),
        (re.compile(r"\bgrimoire\b", re.I), "House 5A RenalShield firewall breach: occult 'grimoire' term"),
        (re.compile(r"\brelic\b", re.I), "House 5A RenalShield firewall breach: occult 'relic' term"),
        (re.compile(r"\britual\b", re.I), "House 5A RenalShield firewall breach: occult 'ritual' term"),
        (re.compile(r"\bsovereign\b", re.I), "House 5A RenalShield firewall breach: banned 'Sovereign' label"),
        (re.compile(r"\bdialysis\s+recovery\b", re.I), "House 5A RenalShield clinical claim breach: 'dialysis recovery'"),
        (re.compile(r"\boil[- ]?slick\s+skeleton", re.I), "House 5A RenalShield firewall breach: VORATH skeleton cast"),
        (re.compile(r"\bblazin['’]?\s+beaver\b", re.I), "House 5A RenalShield firewall breach: 18+ Blazin' Beaver cast"),
    ],
    "house5b_little_light": [
        (re.compile(r"\bvorath\b", re.I), "House 5B Little Light firewall breach: 'VORATH' branding"),
        (re.compile(r"\boccult\b", re.I), "House 5B Little Light firewall breach: 'occult' reference"),
        (re.compile(r"\bblazin['’]?\s+beaver\b", re.I), "House 5B Little Light firewall breach: 18+ Blazin' Beaver"),
        (re.compile(r"\bgrim[- ]?jack\b", re.I), "House 5B Little Light firewall breach: horror host Grim-Jack"),
        (re.compile(r"\bhorrorcore\b", re.I), "House 5B Little Light firewall breach: 'horrorcore' genre"),
        (re.compile(r"\bdeath\s+metal\b", re.I), "House 5B Little Light firewall breach: 'death metal' genre"),
        (re.compile(r"\b(?:cannabis|420)\b", re.I), "House 5B Little Light firewall breach: 18+ cannabis/420 reference"),
    ],
    "house5d_spacecash": [
        (re.compile(r"\bbullion\b", re.I), "House 5D SpaceCash firewall breach: 'bullion' claim"),
        (re.compile(r"\bsovereign\s+wealth\b", re.I), "House 5D SpaceCash firewall breach: 'sovereign wealth'"),
        (re.compile(r"\bstan\s+(?:&|and)\s+randy\s+marsh\b", re.I), "House 5D SpaceCash firewall breach: unlicensed 3P characters"),
        (re.compile(r"\binvestment\s+advice\b", re.I), "House 5D SpaceCash firewall breach: 'investment advice'"),
        (re.compile(r"\bguaranteed\s+returns?\b", re.I), "House 5D SpaceCash firewall breach: 'guaranteed returns'"),
    ],
    "house4_minecraft": [
        (re.compile(r"\bsovereign\b", re.I), "House 4 Minecraft firewall breach: banned 'Sovereign' label"),
        (re.compile(r"\bpay[- ]?to[- ]?win\b", re.I), "House 4 Minecraft firewall breach: 'pay-to-win'"),
        (re.compile(r"\bdonor\s+perks?\b", re.I), "House 4 Minecraft firewall breach: 'donor perks'"),
    ],
    "house3_streetwear": [
        (re.compile(r"\bmaison\s+gooch\b", re.I), "House 3 Streetwear retired label: 'Maison Gooch'"),
        (re.compile(r"\bbad\s+manners\b", re.I), "House 3 Streetwear retired label: 'Bad Manners'"),
        (re.compile(r"\bcoogi\b", re.I), "BRAND_LINES §3 trademark ban: public 'COOGI' wording"),
        (re.compile(r"\btactiboo\b", re.I), "BRAND_LINES §3 retired label: 'Tactiboo' (use NightPrism)"),
        (re.compile(r"\bgolden\s+pheasant\b", re.I), "BRAND_LINES §3 client collision: 'Golden Pheasant' (use Prism Pheasant)"),
        (re.compile(r"\bsovereign\s+(?:guild|merch|edition)\b", re.I), "BRAND_LINES §3 retired label: 'Sovereign Guild/Merch/Edition'"),
    ],
    "client_brand": [
        (re.compile(r"\bvorath\b", re.I), "Client Brand firewall breach: 'VORATH' bleed"),
        (re.compile(r"\boil[- ]?slick\s+skeleton", re.I), "Client Brand firewall breach: VORATH skeleton cast"),
        (re.compile(r"\bcoogi\b", re.I), "Client Brand firewall breach: 'COOGI' trademark"),
        (re.compile(r"\bgrimoire\b", re.I), "Client Brand firewall breach: 'grimoire'"),
    ],
}

SITEWIDE_CANON_RULES: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"(?:uncle\s+vorath|vorath)[^.\n]{0,60}(?:felt[- ]?puppet|sock[- ]?puppet|muppet|black\s+elder\s+wizard|canonically\s+black)", re.I), "Cast Canon CR-23: Uncle Vorath is Purple Velvet Wizard (never puppet / not canonically Black)"),
    (re.compile(r"\b(?:aunt\s+vorath|mrs\.?\s+vorath|sable\s+vael)\b", re.I), "Cast Canon CR-24: companion is Carmine Dusk (never 'Aunt Vorath', 'Mrs. Vorath', or 'Sable Vael')"),
    (re.compile(r"\b(?:ivory\s+bone\s+skeleton|bleached\s+white\s+skeleton|plain\s+white\s+bone\s+skeleton)\b", re.I), "Cast Canon CR-26: skeletons must be rainbow-anodized oil-slick titanium (never ivory bone)"),
    (re.compile(r"\binfinite\s+drift\s+(?:records|cinema|games|literature|library|radio)\b", re.I), "BRAND_LINES §3 retired alias: 'Infinite Drift ...' (use Interdimensional Records/Cinema/Games/Library)"),
    (re.compile(r"\bsovereign\s+(?:guild|arcade|merch|edition|tcg)\b", re.I), "BRAND_LINES §3 banned studio/merch imprint: 'Sovereign Guild/Arcade/Merch/Edition/TCG'"),
    (re.compile(r"\bcoogi\b", re.I), "BRAND_LINES §3 trademark ban: zero public 'COOGI' wording"),
    (re.compile(r"\btactiboo\b", re.I), "BRAND_LINES §3 retired label: 'Tactiboo' (use NightPrism)"),
    (re.compile(r"\bcloutbones\b", re.I), "BRAND_LINES §3 retired public title: 'CLOUTBONES' (use ALREADY DEAD)"),
]


def classify_house(rel_posix: str) -> str:
    low = rel_posix.lower().strip("/")
    first = low.split("/")[0] if "/" in low else ""
    if first in ("renalshield", "ckd-kitchen", "mastercook"):
        return "house5a_renalshield"
    if first in ("little-light-library", "family"):
        return "house5b_little_light"
    if first in ("spacecash",):
        return "house5d_spacecash"
    if first in ("minecraft", "minecraft-commissions", "realm"):
        return "house4_minecraft"
    if first in ("merch", "store", "shop", "stickerforge", "stickers", "rich-yn", "sovereign-merch", "maison-gooch"):
        return "house3_streetwear"
    if first.startswith(("client-", "andy-white", "shades-of-rose", "golden-pheasant")):
        return "client_brand"
    return "house2_vorath"


def extract_visible_text(page_html: str) -> str:
    parts: list[str] = []
    m_t = _TITLE_RE.search(page_html)
    if m_t:
        parts.append(H.unescape(_TAG_RE.sub(" ", m_t.group(1))))
    for m_meta in _META_RE.finditer(page_html):
        attrs = {k.lower(): (v1 or v2) for k, v1, v2 in _ATTR_RE.findall(m_meta.group(1))}
        key = (attrs.get("name") or attrs.get("property") or "").lower()
        if key in ("description", "og:title", "og:description", "twitter:title", "twitter:description"):
            parts.append(H.unescape(attrs.get("content", "")))
    body = _SCRIPT_STYLE_RE.sub(" ", page_html)
    body = _COMMENT_RE.sub(" ", body)
    body = H.unescape(_TAG_RE.sub("\n", body))
    parts.append(body)
    return "\n".join(parts)


def _has_negation_context(text: str, start: int, end: int) -> bool:
    line_start = text.rfind("\n", 0, start) + 1
    line_end = text.find("\n", end)
    if line_end == -1:
        line_end = len(text)
    line = text[line_start:line_end].lower()
    return any(neg in line for neg in NEGATION_HINTS)


def audit_html(page_html: str, rel_posix: str) -> list[str]:
    house = classify_house(rel_posix)
    visible = extract_visible_text(page_html)
    findings: list[str] = []

    for pat, msg in HOUSE_RULES.get(house, []):
        for m in pat.finditer(visible):
            if not _has_negation_context(visible, m.start(), m.end()):
                findings.append(f"[{house}] {msg} (matched {m.group(0)!r})")
                break

    for pat, msg in SITEWIDE_CANON_RULES:
        for m in pat.finditer(visible):
            if not _has_negation_context(visible, m.start(), m.end()):
                findings.append(f"[canon] {msg} (matched {m.group(0)!r})")
                break

    return list(dict.fromkeys(findings))


def pages() -> list[pathlib.Path]:
    out = []
    for p in ROOT.rglob("index.html"):
        rel = p.relative_to(ROOT)
        if rel.parts and rel.parts[0] in SKIP_DIRS:
            continue
        out.append(p)
    return sorted(out)


def audit_page(p: pathlib.Path) -> list[str]:
    rel = p.relative_to(ROOT).as_posix()
    return audit_html(p.read_text(encoding="utf-8", errors="replace"), rel)


def load_base_quarantine(base_ref: str) -> set[str] | None:
    ref = str(base_ref or "").strip()
    if not ref:
        return None
    try:
        p = subprocess.run(
            ["git", "-C", str(ROOT), "show", f"{ref}:tools/dna_firewall_quarantine.json"],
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
    results: dict[str, list[str]],
    current_q: set[str],
    base_q: set[str] | None = None,
) -> dict[str, list[str]]:
    flagged = sorted(k for k, v in results.items() if v)
    new = [k for k in flagged if k not in current_q]
    stale = sorted(k for k in current_q if k in results and not results[k])
    gone = sorted(k for k in current_q if k not in results)
    added = sorted(current_q - base_q) if base_q is not None else []
    return {"flagged": flagged, "new": new, "stale": stale, "gone": gone, "added": added}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--write-quarantine", action="store_true")
    ap.add_argument("--page", action="append")
    ap.add_argument("--base-ref", default="", help="Git ref to enforce non-growing quarantine against (default: origin/main if present)")
    a = ap.parse_args()
    if a.page:
        rc = 0
        for p in a.page:
            fl = audit_page(ROOT / p)
            print(p, json.dumps(fl, ensure_ascii=False))
            if fl:
                rc = 1
        return rc
    results = {p.relative_to(ROOT).as_posix(): audit_page(p) for p in pages()}
    flagged = sorted(k for k, v in results.items() if v)
    if a.write_quarantine:
        QUARANTINE.write_text(
            json.dumps(
                {
                    "rule": "VORATH DNA §7bk & BRAND_LINES v2.0 (2026-12-27): pre-existing pages with Brand House firewall, retired-label, or Cast Canon drift. Remove an entry when fixed; never add one.",
                    "pages": flagged,
                },
                indent=1,
            ) + "\n",
            encoding="utf-8",
        )
        print(f"wrote {len(flagged)} quarantined pages")
        for k in flagged:
            print(f"  - {k}: {results[k]}")
        return 0
    q = set(json.loads(QUARANTINE.read_text(encoding="utf-8"))["pages"]) if QUARANTINE.exists() else set()
    base_ref = a.base_ref or (f"origin/{os.environ['GITHUB_BASE_REF']}" if os.environ.get("GITHUB_BASE_REF") else "origin/main")
    base_q = load_base_quarantine(base_ref)
    ev = evaluate_quarantine(results, q, base_q=base_q)
    for k in ev["new"]:
        print(f"DNA FIREWALL FAIL {k}: {results[k]}")
    for k in ev["added"]:
        print(f"DNA FIREWALL QUARANTINE GROWTH {k}: cannot add a new page to tools/dna_firewall_quarantine.json (quarantine may only shrink)")
    for k in ev["stale"] + ev["gone"]:
        print(f"DNA FIREWALL STALE {k}: no longer flagged or gone; remove it from tools/dna_firewall_quarantine.json")
    print(
        f"DNA Firewall check (§7bk): {len(results)} pages, {len(ev['flagged'])} flagged, {len(q)} quarantined, "
        f"{len(ev['new'])} new, {len(ev['added'])} added, {len(ev['stale']) + len(ev['gone'])} stale"
    )
    return 1 if (ev["new"] or ev["added"] or ev["stale"] or ev["gone"]) else 0


if __name__ == "__main__":
    sys.exit(main())
