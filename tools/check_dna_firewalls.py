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

Scope & Limits:
  * Scans all static ``*.html`` files (visible body, ``<noscript>``, ``<title>``, ``<meta>``,
    JSON-LD ``name``/``description``, and visible ``alt``/``aria-label``/``title``/``placeholder``
    attributes). Text rendered dynamically by client JavaScript or drawn inside raster images is
    out of scope for this static HTML check.
  * Pre-existing live offenders sit in a monotonically shrinking quarantine file
    (``tools/dna_firewall_quarantine.json``):
      - Any NEW failing page or NEW finding on a quarantined page fails the build (exit 1).
      - Any PR adding a page/finding to ``tools/dna_firewall_quarantine.json`` fails (exit 1).
      - Any quarantined entry that now passes (or is removed) fails so it gets deleted.
      - An unreadable explicit ``--base-ref`` or damaged base quarantine JSON fails closed (exit 1).
A pass here is an entry ticket, never clearance; an independent second seat still reviews every PR.

Usage: python tools/check_dna_firewalls.py [--write-quarantine] [--page path/file.html ...] [--base-ref REF]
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
from typing import Any

ROOT = pathlib.Path(__file__).resolve().parent.parent
QUARANTINE = ROOT / "tools" / "dna_firewall_quarantine.json"
SKIP_DIRS = {".git", "node_modules", ".github", "output", "tests", "tools"}

_JSONLD_RE = re.compile(
    r"<script\b[^>]*type\s*=\s*(?:\"application/ld\+json\"|'application/ld\+json'|application/ld\+json)[^>]*>(.*?)</script>",
    re.I | re.S,
)
_SCRIPT_STYLE_RE = re.compile(r"<(?:script|style)\b[^>]*>.*?</(?:script|style)>", re.I | re.S)
_COMMENT_RE = re.compile(r"<!--.*?-->", re.S)
_TITLE_RE = re.compile(r"<title\b[^>]*>(.*?)</title>", re.I | re.S)
_META_RE = re.compile(r"<meta\b([^>]+)>", re.I)
_ATTR_RE = re.compile(r'([a-zA-Z_:][\w:.-]*)\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'=<>`]+))')
_VISIBLE_ATTR_RE = re.compile(
    r'\b(?:alt|aria-label|title|placeholder)\s*=\s*(?:"([^"]*)"|\'([^\']*)\'|([^\s"\'=<>`]+))',
    re.I,
)
_INLINE_TAG_RE = re.compile(
    r"</?(?:a|abbr|b|bdi|bdo|cite|code|data|del|dfn|em|i|ins|kbd|mark|q|s|samp|small|span|strong|sub|sup|time|u|var|wbr)\b[^>]*>",
    re.I,
)
_ANY_TAG_RE = re.compile(r"<[^>]+>")
_WS_HORIZ_RE = re.compile(r"[ \t\f\v]+")
_SENTENCE_SPLIT_RE = re.compile(r"[\n.!?;]")

_NEGATION_WORD_RE = re.compile(
    r"(?:\b(?:no|not|never|zero|without|nothing|against|ban|banned|forbid|forbidden|"
    r"retired|superseded|formerly|previously|replaces|free\s+of|distinct\s+from|"
    r"separate\s+from|unofficial\s+parody)\b|[a-z]+n['’]t\b)",
    re.I,
)

HOUSE_RULES: dict[str, list[tuple[re.Pattern[str], str]]] = {
    "house5a_renalshield": [
        (re.compile(r"\bvorath\b", re.I), "House 5A RenalShield firewall breach: 'VORATH' branding"),
        (re.compile(r"\balchemy\b", re.I), "House 5A RenalShield firewall breach: occult 'alchemy' term"),
        (re.compile(r"\bgrimoire\b", re.I), "House 5A RenalShield firewall breach: occult 'grimoire' term"),
        (re.compile(r"\brelic\b", re.I), "House 5A RenalShield firewall breach: occult 'relic' term"),
        (re.compile(r"\b(?:occult|arcane|dark|blood|mystic|alchemical|vorath|secret|midnight)\s+rituals?\b", re.I), "House 5A RenalShield firewall breach: occult 'ritual' phrasing"),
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
        (re.compile(r"\b(?:cannabis|marijuana|420\s*(?:friendly|blaze|smoke|vibe|edition|special))\b", re.I), "House 5B Little Light firewall breach: 18+ cannabis/420 reference"),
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
    parts = [p for p in low.split("/") if p]
    if any(
        seg in ("renalshield", "ckd-kitchen", "mastercook", "renalwise", "renalshield-kitchen", "renalshield-mastercook")
        or seg.startswith(("renalshield", "renalwise", "ckd-"))
        for seg in parts
    ):
        return "house5a_renalshield"
    if any(
        seg in ("little-light-library", "little-light", "family")
        or seg.startswith("little-light")
        for seg in parts
    ):
        return "house5b_little_light"
    if any(seg == "spacecash" or seg.startswith("spacecash-") for seg in parts):
        return "house5d_spacecash"
    if any(seg in ("minecraft", "minecraft-commissions", "realm") for seg in parts):
        return "house4_minecraft"
    if any(
        seg == "previews"
        or seg.startswith(("client-", "andy-white", "shades-of-rose", "golden-pheasant", "crown_plumbing", "crown-plumbing"))
        for seg in parts
    ):
        return "client_brand"
    if any(
        seg in ("merch", "store", "shop", "stickerforge", "stickers", "rich-yn", "sovereign-merch", "maison-gooch")
        for seg in parts
    ):
        return "house3_streetwear"
    return "house2_vorath"


def _collect_jsonld_strings(obj: Any, out: list[str]) -> None:
    if isinstance(obj, dict):
        for key in ("name", "headline", "description", "alternateName"):
            val = obj.get(key)
            if isinstance(val, str) and val.strip():
                out.append(val.strip())
        for v in obj.values():
            if isinstance(v, (dict, list)):
                _collect_jsonld_strings(v, out)
    elif isinstance(obj, list):
        for item in obj:
            _collect_jsonld_strings(item, out)


def extract_visible_text(page_html: str) -> str:
    parts: list[str] = []

    m_t = _TITLE_RE.search(page_html)
    if m_t:
        parts.append(H.unescape(_ANY_TAG_RE.sub("", m_t.group(1))))

    for m_meta in _META_RE.finditer(page_html):
        attrs = {k.lower(): (v1 or v2 or v3) for k, v1, v2, v3 in _ATTR_RE.findall(m_meta.group(1))}
        key = (attrs.get("name") or attrs.get("property") or "").lower()
        if key in ("description", "og:title", "og:description", "twitter:title", "twitter:description"):
            val = attrs.get("content", "")
            if val:
                parts.append(H.unescape(val))

    for m_ld in _JSONLD_RE.finditer(page_html):
        raw = m_ld.group(1).strip()
        if not raw:
            continue
        try:
            parsed = json.loads(raw)
        except Exception:
            continue
        _collect_jsonld_strings(parsed, parts)

    # Strip <script>, <style>, and comments while preserving <noscript>
    cleaned = _COMMENT_RE.sub(" ", _SCRIPT_STYLE_RE.sub(" ", page_html))

    # Collect visible accessibility & image attributes (alt, aria-label, title, placeholder)
    for m_attr in _VISIBLE_ATTR_RE.finditer(cleaned):
        val = (m_attr.group(1) or m_attr.group(2) or m_attr.group(3) or "").strip()
        if val:
            parts.append(H.unescape(val))

    # Collapse source line wraps inside HTML before turning block tags into newlines,
    # and strip inline tags cleanly so mid-word formatting ('CO<b>OGI</b>') or inline
    # emphasis ('<strong>not</strong>') stays on one logical line.
    body = re.sub(r"\r?\n+", " ", cleaned)
    body = _INLINE_TAG_RE.sub("", body)
    body = _ANY_TAG_RE.sub("\n", body)
    body = H.unescape(body)
    parts.append(body)

    normalized_lines: list[str] = []
    for chunk in parts:
        for line in chunk.splitlines():
            clean_line = _WS_HORIZ_RE.sub(" ", line).strip()
            if clean_line:
                normalized_lines.append(clean_line)
    return "\n".join(normalized_lines)


def _has_negation_context(text: str, start: int, end: int) -> bool:
    """True only when a whole-word negation sits shortly BEFORE the match in the same sentence."""
    window_start = max(0, start - 56)
    prefix = text[window_start:start]
    # Trim prefix to the start of the current sentence/clause
    last_break = -1
    for m in _SENTENCE_SPLIT_RE.finditer(prefix):
        last_break = m.end()
    if last_break >= 0:
        prefix = prefix[last_break:]
    return bool(_NEGATION_WORD_RE.search(prefix))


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
    for p in ROOT.rglob("*.html"):
        rel = p.relative_to(ROOT)
        if rel.parts and rel.parts[0] in SKIP_DIRS:
            continue
        out.append(p)
    return sorted(out)


def audit_page(p: pathlib.Path) -> list[str]:
    rel = p.relative_to(ROOT).as_posix()
    return audit_html(p.read_text(encoding="utf-8", errors="replace"), rel)


def _normalize_quarantine_data(raw: dict[str, Any]) -> dict[str, set[str] | None]:
    """Return mapping of page -> None (whole-page legacy) or set[str] (per-finding)."""
    entries = raw.get("findings")
    if isinstance(entries, dict):
        return {str(k): set(str(x) for x in (v or [])) for k, v in entries.items()}
    pages_field = raw.get("pages")
    if isinstance(pages_field, dict):
        return {str(k): set(str(x) for x in (v or [])) for k, v in pages_field.items()}
    if isinstance(pages_field, list):
        return {str(k): None for k in pages_field}
    raise ValueError("Invalid dna_firewall_quarantine.json structure (expected 'pages' list/dict or 'findings' dict)")


def load_base_quarantine(base_ref: str, *, explicit: bool = False) -> set[str] | None:
    ref = str(base_ref or "").strip()
    if not ref:
        return None
    rev = subprocess.run(
        ["git", "-C", str(ROOT), "rev-parse", "--verify", "--quiet", f"{ref}^{{commit}}"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=15,
    )
    if rev.returncode != 0:
        if explicit:
            raise RuntimeError(f"Unreadable --base-ref {ref!r}: git rev-parse failed")
        return None
    exists = subprocess.run(
        ["git", "-C", str(ROOT), "cat-file", "-e", f"{ref}:tools/dna_firewall_quarantine.json"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=15,
    )
    if exists.returncode != 0:
        # Ref exists cleanly, file simply did not exist yet on base commit (bootstrap PR)
        return set()
    p = subprocess.run(
        ["git", "-C", str(ROOT), "show", f"{ref}:tools/dna_firewall_quarantine.json"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        timeout=15,
    )
    if p.returncode != 0:
        raise RuntimeError(f"Failed reading tools/dna_firewall_quarantine.json at {ref!r}")
    data = json.loads(p.stdout)
    return set(_normalize_quarantine_data(data).keys())


def evaluate_quarantine(
    results: dict[str, list[str]],
    current_q: set[str] | dict[str, set[str] | None],
    base_q: set[str] | None = None,
) -> dict[str, list[str]]:
    if isinstance(current_q, set):
        q_map: dict[str, set[str] | None] = {k: None for k in current_q}
    else:
        q_map = current_q

    flagged = sorted(k for k, v in results.items() if v)
    new: list[str] = []
    for k in flagged:
        if k not in q_map:
            new.append(k)
        elif q_map[k] is not None:
            unrecorded = [msg for msg in results[k] if msg not in q_map[k]]
            if unrecorded:
                new.append(k)
    stale = sorted(k for k in q_map if k in results and not results[k])
    gone = sorted(k for k in q_map if k not in results)
    added = sorted(set(q_map.keys()) - base_q) if base_q is not None else []
    return {"flagged": flagged, "new": new, "stale": stale, "gone": gone, "added": added}


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--write-quarantine", action="store_true")
    ap.add_argument("--page", action="append")
    ap.add_argument("--base-ref", default="", help="Git ref to enforce non-growing quarantine against (fail-closed if explicit)")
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
    if QUARANTINE.exists():
        try:
            q_map = _normalize_quarantine_data(json.loads(QUARANTINE.read_text(encoding="utf-8")))
        except Exception as exc:
            print(f"DNA FIREWALL ERROR: damaged {QUARANTINE.name}: {exc}")
            return 1
    else:
        q_map = {}

    explicit_base = bool(str(a.base_ref or "").strip())
    base_ref = a.base_ref or (f"origin/{os.environ['GITHUB_BASE_REF']}" if os.environ.get("GITHUB_BASE_REF") else "origin/main")
    try:
        base_q = load_base_quarantine(base_ref, explicit=explicit_base)
    except Exception as exc:
        print(f"DNA FIREWALL BASE REF ERROR: {exc}")
        return 1

    ev = evaluate_quarantine(results, q_map, base_q=base_q)
    for k in ev["new"]:
        print(f"DNA FIREWALL FAIL {k}: {results[k]}")
    for k in ev["added"]:
        print(f"DNA FIREWALL QUARANTINE GROWTH {k}: cannot add a new page to tools/dna_firewall_quarantine.json (quarantine may only shrink)")
    for k in ev["stale"] + ev["gone"]:
        print(f"DNA FIREWALL STALE {k}: no longer flagged or gone; remove it from tools/dna_firewall_quarantine.json")
    print(
        f"DNA Firewall check (§7bk): {len(results)} pages, {len(ev['flagged'])} flagged, {len(q_map)} quarantined, "
        f"{len(ev['new'])} new, {len(ev['added'])} added, {len(ev['stale']) + len(ev['gone'])} stale"
    )
    return 1 if (ev["new"] or ev["added"] or ev["stale"] or ev["gone"]) else 0


if __name__ == "__main__":
    sys.exit(main())
