#!/usr/bin/env python3
"""Rule 70 / Rule 73 / Rule 74 site check: creative, personable, human-first naming & copy.

Owner directives (Andrew):
  * Rule 70 (2026-12-20): "getting better at naming things people hatethings that sound like ai
    so sugar on the singal shoudl be something liek sweet soujndwaves"
  * Rule 74 (2026-12-26): "rukles aginast animgn things poorly and desbring things verabitm with
    in image text and or captikons beiong more creative moer personable less robotic"

Checks every index.html in the repo for:
  1. AI-slop, literal/inventory, raw-slug, or dry museum-wing catalog <title> / og:title values
  2. Stiff/robotic AI-copy clichés in <meta description>, og:description, twitter:description, and <h1>
  3. Verbatim alt-text mirrored word-for-word inside the same <figure>'s <figcaption>

Like tools/check_dashboard_look.py (Rule 72), pre-existing live offenders sit in a monotonically
shrinking quarantine list (tools/rule74_copy_quarantine.json):
  * Any NEW failing page fails the build (exit 1).
  * Any quarantined page that now passes (or is removed) fails too so its entry gets deleted.
A pass here is an entry ticket, never clearance; a second seat still reviews every page.

Usage: python tools/check_human_copy.py [--write-quarantine] [--page path/index.html ...]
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
QUARANTINE = ROOT / "tools" / "rule74_copy_quarantine.json"
SKIP_DIRS = {".git", "node_modules", ".github", "output", "tests", "tools"}

SITE_SUFFIX_RE = re.compile(
    r"\s*(?:[\u2014\u2013|·]\s*(?:NorthStar(?:\s+Prime|\s+Digital|\s+IDG\s+Arcade|\s+IDR|\s+Open-Science\s+Archive)?|StickerForge|RenalShield)\b.*)$",
    re.I,
)

AI_TITLE_BUZZWORDS: frozenset[str] = frozenset({
    "obsidian", "prism", "velvet", "clockwork", "signal", "frequencies",
    "loom", "overdrive", "afterglow", "nexus", "aether", "pulse", "echoes",
    "whispers", "tapestry", "ethereal", "luminous", "celestial", "quantum",
    "cyber", "neon", "glitch", "hyper", "chromatic", "void", "censer",
    "alchemical", "sovereign", "cathedral", "synth", "euphoria", "cybernetic",
})

TITLE_PATTERNS: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"\bon\s+the\s+signal\b", re.I), "AI-cliche 'on the signal' title"),
    (re.compile(r"\b(?:whispers|echoes|symphony|tapestry|nexus|labyrinth|chronicles|odyssey)\s+of\s+(?:the\s+)?[a-z]+\b", re.I), "AI 'Echoes/Whispers/Symphony of the ...' title formula"),
    (re.compile(r"(?:->|\u2192)"), "Pipeline arrow ('->') in public title"),
    (re.compile(r"\b\d{2,3}\s*bpm\b", re.I), "BPM spec in public title"),
    (re.compile(r"\b\d{3}\s*hz\b", re.I), "Hz frequency spec in public title"),
    (re.compile(r"(?:_[a-z0-9]+){2,}", re.I), "Raw internal underscore slug in public title"),
    (re.compile(r"\b(?:cross[- ]?genre|thin[- ]?film|metallurgy\s+study|helmet\s+study)\b", re.I), "Dry technical/catalog study label in public title"),
    (re.compile(r"^the\s+[a-z0-9,\s&'-]+\b(?:atelier|conservatory|pavilion|observatory|pantry|cabinet|parlor)\b", re.I), "Dry museum-wing catalog title ('The ... Conservatory/Atelier/Pavilion/Observatory/Pantry')"),
    (re.compile(r"^\s*(?:a\s+|an\s+|the\s+)?(?:still\s+image|image|photo(?:graph)?|picture|render(?:ing)?|3d\s+(?:model|render)|painting|illustration|artwork|video\s+clip|clip|scene|shot)\s+(?:of|showing|featuring|depicting|with)\b", re.I), "Literal scene description used as title"),
    (re.compile(r"^\s*(?:untitled|test\s+(?:post|video|image|track|render|carousel)|demo\s+(?:asset|scene|video|still|track)|placeholder)\b", re.I), "Placeholder/robotic file label used as title"),
    (re.compile(r"\b(?:promo\s+video|promo\s+still|social\s+(?:post|card|still|carousel)|carousel\s+(?:pack|deck|set|0?\d+)|track\s+0?\d+|video\s+clip\s+0?\d+|still\s+0?\d+|asset\s+0?\d+|render\s+0?\d+|3d\s+render|concept\s+art|product\s+shot|artwork\s+plate|still[- ]life\s+study|key\s+art\s+plate)\b", re.I), "Generic production/inventory label in public title"),
]

ALLOWED_PARENS_RE = re.compile(
    r"^(?:instrumental|acoustic|live|remix|radio\s+edit|extended|deluxe|demo|clean|explicit|18\+|21\+|"
    r"feat\.?\s+.+|ft\.?\s+.+|vol\.?\s*\d+|volumes?\s+[ivx\d&\s-]+|part\s+\d+|pt\.?\s*\d+|"
    r"unofficial\s+parody|remastered(?:\s+\d{4})?|\d{4}(?:\s*[\u2013\u2014-]\s*\d{4})?)$",
    re.I,
)

ROBOTIC_COPY_PATTERNS: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"\b(?:dive\s+into\s+(?:the\s+world\s+of|this\s+world|a\s+world\s+of)|step\s+into\s+a\s+world\s+(?:of|where))\b", re.I), "Robotic AI cliche ('Dive/Step into a world of...')"),
    (re.compile(r"\b(?:in\s+this\s+(?:stunning|breathtaking|captivating|mesmerizing|vibrant|intricate)|a\s+(?:stunning|breathtaking|captivating|mesmerizing)\s+(?:blend|fusion|mix|showcase|tribute|depiction)\s+of)\b", re.I), "Robotic AI art-critic filler ('In this stunning...' / 'A breathtaking blend of...')"),
    (re.compile(r"\b(?:crafted\s+with\s+(?:precision|care|meticulous)|a\s+masterclass\s+in|capturing\s+the\s+essence\s+of|a\s+visual\s+journey\s+through|a\s+testament\s+to)\b", re.I), "Robotic press-release AI cliche ('Crafted with precision' / 'Capturing the essence of')"),
    (re.compile(r"\b(?:elevate\s+your|unleash\s+the\s+(?:power|magic|spirit)\s+of|discover\s+the\s+(?:magic|art|beauty|world)\s+of|experience\s+the\s+(?:magic|fusion|blend|thrill)\s+of)\b", re.I), "Robotic ad-bot cliche ('Elevate your' / 'Unleash/Discover the magic of')"),
    (re.compile(r"^\s*(?:here'?s\s+a\s+(?:closer\s+)?look\s+at|check\s+out\s+this\s+(?:stunning|amazing|incredible|cool|new)\s+(?:image|still|painting|render|artwork|piece|illustration))\b", re.I), "Robotic tour-guide opener ('Here's a look at...' / 'Check out this stunning...')"),
    (re.compile(r"^\s*where\s+[a-z0-9' -]{2,35}\s+meets\s+[a-z0-9' -]{2,35}(?:[.!\u2014\u2013-]|$)", re.I), "Formulaic AI tagline ('Where X meets Y')"),
    (re.compile(r"^\s*(?:we\s+wondered\s+what\s+happens\s+when|built\s+for\s+(?:anyone\s+who|the\s+hour\s+when))\b", re.I), "Generic AI promo opener ('We wondered what happens when...' / 'Built for anyone who...')"),
    (re.compile(r"^\s*(?:(?:hand-?painted|widescreen|illustrated|museum|still-?life)\s+){1,3}(?:illustration|painting|portrait|artwork|render|sculpture\s+study)\b[^.!?]{0,40}\b(?:featuring|showing|depicting|with|of)\b", re.I), "Alt-text scene description used as public copy"),
]

_TAG_RE = re.compile(r"<[^>]+>")
_TITLE_RE = re.compile(r"<title[^>]*>(.*?)</title>", re.I | re.S)
_H1_RE = re.compile(r"<h1[^>]*>(.*?)</h1>", re.I | re.S)
_META_TAG_RE = re.compile(r"<meta\b[^>]*>", re.I)
_ATTR_RE = re.compile(r"""([a-zA-Z0-9_:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')""")
_FIGURE_RE = re.compile(r"<figure\b[^>]*>(.*?)</figure>", re.I | re.S)
_IMG_RE = re.compile(r"<img\b[^>]*>", re.I)
_FIGCAP_RE = re.compile(r"<figcaption[^>]*>(.*?)</figcaption>", re.I | re.S)


def _clean(raw: str) -> str:
    return re.sub(r"\s+", " ", H.unescape(_TAG_RE.sub(" ", raw or ""))).strip()


def _norm_words(raw: str) -> list[str]:
    return re.findall(r"[a-z0-9']+", _clean(raw).lower())


def check_title(title: str) -> list[str]:
    t = SITE_SUFFIX_RE.sub("", _clean(title)).strip()
    if not t:
        return []
    flags: list[str] = []
    for rx, reason in TITLE_PATTERNS:
        if rx.search(t):
            flags.append(reason)
    for inner_raw in re.findall(r"\(([^()]*)\)", t):
        inner = inner_raw.strip()
        if not inner:
            flags.append("Empty parentheses in title")
            continue
        if not ALLOWED_PARENS_RE.match(inner):
            if (
                "/" in inner
                or "+" in inner
                or re.search(r"\s+x\s+", inner, re.I)
                or re.search(r"\b(?:webgl|playable|standalone|wiki|wikis|electro|synth|bounce|flip|dub|fixed\s+scope)\b", inner, re.I)
                or len(inner.split()) >= 4
            ):
                flags.append(f"Parenthetical spec/prompt dump '({inner})' in title")
    words = [w.lower() for w in re.findall(r"[A-Za-z]+", t)]
    hits = sorted({w for w in words if w in AI_TITLE_BUZZWORDS})
    if len(hits) >= 2:
        flags.append(f"Stacked AI-slop buzzwords {hits} in title")
    return list(dict.fromkeys(flags))


def check_copy(text: str) -> list[str]:
    t = _clean(text)
    if not t:
        return []
    flags: list[str] = []
    for rx, reason in ROBOTIC_COPY_PATTERNS:
        if rx.search(t):
            flags.append(reason)
    return list(dict.fromkeys(flags))


def _meta_contents(page_html: str) -> dict[str, str]:
    out: dict[str, str] = {}
    for m in _META_TAG_RE.finditer(page_html):
        attrs = {k.lower(): (v1 or v2) for k, v1, v2 in _ATTR_RE.findall(m.group(0))}
        key = (attrs.get("name") or attrs.get("property") or "").strip().lower()
        val = (attrs.get("content") or "").strip()
        if key and val and key not in out:
            out[key] = H.unescape(val)
    return out


def audit_html(page_html: str) -> list[str]:
    findings: list[str] = []
    m_t = _TITLE_RE.search(page_html)
    if m_t:
        for fl in check_title(m_t.group(1)):
            findings.append(f"<title>: {fl}")
    metas = _meta_contents(page_html)
    for key in ("og:title", "twitter:title"):
        if key in metas:
            for fl in check_title(metas[key]):
                findings.append(f"meta[{key}]: {fl}")
    for key in ("description", "og:description", "twitter:description"):
        if key in metas:
            for fl in check_copy(metas[key]):
                findings.append(f"meta[{key}]: {fl}")
    for m_h1 in _H1_RE.finditer(page_html):
        h1_txt = _clean(m_h1.group(1))
        for fl in check_copy(h1_txt):
            findings.append(f"<h1>: {fl}")
    for m_fig in _FIGURE_RE.finditer(page_html):
        block = m_fig.group(1)
        m_cap = _FIGCAP_RE.search(block)
        m_img = _IMG_RE.search(block)
        if not (m_cap and m_img):
            continue
        attrs = {k.lower(): (v1 or v2) for k, v1, v2 in _ATTR_RE.findall(m_img.group(0))}
        alt_w = _norm_words(attrs.get("alt", ""))
        cap_w = _norm_words(m_cap.group(1))
        if len(alt_w) >= 5 and len(cap_w) >= 5 and alt_w == cap_w:
            findings.append("figure: <figcaption> repeats <img alt> verbatim")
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
    return audit_html(p.read_text(encoding="utf-8", errors="replace"))


def load_base_quarantine(base_ref: str) -> set[str] | None:
    """Load tools/rule74_copy_quarantine.json from a base git ref (e.g. origin/main), or None if absent on base."""
    ref = str(base_ref or "").strip()
    if not ref:
        return None
    try:
        p = subprocess.run(
            ["git", "-C", str(ROOT), "show", f"{ref}:tools/rule74_copy_quarantine.json"],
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
    """Return dict of violation buckets: new (unquarantined), stale, gone, and added (quarantine growth)."""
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
                    "rule": "Rule 74 (Andrew, 2026-12-26): pre-existing pages with AI-slop/catalog titles or robotic/verbatim copy. Remove an entry when fixed; never add one.",
                    "pages": flagged,
                },
                indent=1,
            ) + "\n",
            encoding="utf-8",
        )
        print(f"wrote {len(flagged)} quarantined pages")
        return 0
    q = set(json.loads(QUARANTINE.read_text(encoding="utf-8"))["pages"]) if QUARANTINE.exists() else set()
    base_ref = a.base_ref or (f"origin/{os.environ['GITHUB_BASE_REF']}" if os.environ.get("GITHUB_BASE_REF") else "origin/main")
    base_q = load_base_quarantine(base_ref)
    ev = evaluate_quarantine(results, q, base_q=base_q)
    for k in ev["new"]:
        print(f"RULE74 FAIL {k}: {results[k]}")
    for k in ev["added"]:
        print(f"RULE74 QUARANTINE GROWTH {k}: cannot add a new page to tools/rule74_copy_quarantine.json (quarantine may only shrink)")
    for k in ev["stale"] + ev["gone"]:
        print(f"RULE74 STALE {k}: no longer flagged or gone; remove it from tools/rule74_copy_quarantine.json")
    print(
        f"Rule 74 check: {len(results)} pages, {len(ev['flagged'])} flagged, {len(q)} quarantined, "
        f"{len(ev['new'])} new, {len(ev['added'])} added, {len(ev['stale']) + len(ev['gone'])} stale"
    )
    return 1 if (ev["new"] or ev["added"] or ev["stale"] or ev["gone"]) else 0


if __name__ == "__main__":
    sys.exit(main())
