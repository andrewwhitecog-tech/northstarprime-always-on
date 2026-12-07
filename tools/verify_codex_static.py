#!/usr/bin/env python3
"""Static release verifier for /codex/ (Absurdist-Word & Cross-Language Codex)."""
from __future__ import annotations

import colorsys
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CODEX_HTML = ROOT / "codex" / "index.html"


def main() -> None:
    assert CODEX_HTML.exists(), f"Missing {CODEX_HTML}"
    html = CODEX_HTML.read_text(encoding="utf-8")

    # 1. Required SEO / OG / Canonical / JSON-LD tags
    for needle in [
        'rel="canonical" href="https://northstarprime.net/codex/"',
        'property="og:url" content="https://northstarprime.net/codex/"',
        'property="og:image" content="https://northstarprime.net/codex/og-codex-1200x630.jpg"',
        'application/ld+json',
        "floccinaucinihilipilification",
        "NULLIVOROGENIMORPHICATION",
        "IMPROVISATORI",
    ]:
        assert needle in html, f"Missing required content: {needle}"

    # 2. Zero forbidden internal ops / Rule 28 leaks
    forbidden = [
        "C:\\Users\\",
        "F:\\NORTHSTAR_OS",
        "Digital_MasterCook",
        "load_governor",
        "vorath_voice_lint",
        "Chatterbox",
        "mem0",
        "__PUBLIC_LEXICON_JSON__",
        "__ROSETTA_JSON__",
    ]
    for bad in forbidden:
        assert bad not in html, f"Forbidden internal string leaked into public /codex/: {bad}"

    # 3. Required local media files exist & stay lightweight (<1 MB total)
    media = [
        ROOT / "codex" / "og-codex-1200x630.jpg",
        ROOT / "codex" / "assets" / "gallery-01.jpg",
        ROOT / "codex" / "assets" / "gallery-02.jpg",
        ROOT / "codex" / "assets" / "gallery-03.jpg",
        ROOT / "codex" / "assets" / "gallery-04.jpg",
    ]
    total_bytes = 0
    for m in media:
        assert m.exists() and m.stat().st_size > 10_000, f"Missing or empty media: {m}"
        total_bytes += m.stat().st_size
    assert total_bytes < 1_000_000, f"/codex/ media too heavy: {total_bytes} bytes"

    # 4. Programmatic Rule 60 zero-grey / zero-beige CSS check
    style_block = html.split("<style>", 1)[1].split("</style>", 1)[0]
    violations = []
    for hx in sorted(set(re.findall(r"#[0-9A-Fa-f]{6}\b", style_block))):
        if hx.upper() == "#FFFFFF":
            continue
        r, g, b = int(hx[1:3], 16) / 255.0, int(hx[3:5], 16) / 255.0, int(hx[5:7], 16) / 255.0
        h, s, v = colorsys.rgb_to_hsv(r, g, b)
        if v <= 0.05:
            continue
        if s < 0.20:
            violations.append(f"{hx} (grey s={s:.2f})")
        elif 0.06 <= h <= 0.16 and s < 0.45 and v > 0.45:
            violations.append(f"{hx} (beige h={h:.2f}, s={s:.2f})")
    assert not violations, f"Rule 60 color violations: {violations}"

    # 5. Inline JS passes node --check
    js_part = html.split("<script>\nconst CODEX_DATA", 1)[1].rsplit("</script>", 1)[0]
    js_full = "const CODEX_DATA" + js_part
    with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as tf:
        tf.write(js_full)
        tf_path = Path(tf.name)
    try:
        res = subprocess.run(["node", "--check", str(tf_path)], capture_output=True, text=True)
        assert res.returncode == 0, f"node --check failed: {res.stderr}"
    finally:
        tf_path.unlink(missing_ok=True)

    # 6. Sitemap contains /codex/
    sm = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    assert "https://northstarprime.net/codex/" in sm, "sitemap.xml missing /codex/"

    print(f"verify_codex_static: PASS (html={len(html):,}B, media={total_bytes:,}B, 0 leaks, 0 greys, node --check OK)")


if __name__ == "__main__":
    main()
