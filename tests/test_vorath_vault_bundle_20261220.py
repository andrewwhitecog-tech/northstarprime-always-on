"""Verification tests for /vorath-vault/ (Uncle Vorath: The Complete Trilogy Vault)."""
from pathlib import Path
import re
import subprocess
import sys

REPO = Path(__file__).resolve().parents[1]
PAGE = REPO / "vorath-vault" / "index.html"
SITEMAP = REPO / "sitemap.xml"


def test_vorath_vault_exists_and_passes_rule60_72():
    assert PAGE.exists(), "Missing vorath-vault/index.html"
    html = PAGE.read_text(encoding="utf-8")

    # Rule 60: zero forbidden grey words or mid-grey hex in CSS
    style = html.split("<style>")[1].split("</style>")[0]
    assert not re.findall(r"\b(gray|grey|slate|beige|taupe|khaki|ecru|oatmeal|silver)\b", style, re.I)
    for hx in re.findall(r"#([0-9a-fA-F]{6})\b", style):
        r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
        assert not (r == g == b and 20 <= r <= 235), f"Forbidden mid-grey #{hx}"

    # Rule 72: zero dashboard/telemetry/mono/pill-wall styling or default <audio controls>
    assert "<audio controls" not in html
    assert "JetBrains Mono" not in html
    for banned in ("status-pill", "kit-pill", "spec-tag", "sha-code", "switchboard", "painted-bezel", "painted-scope"):
        assert banned not in html, f"Rule 72 banned token still present: {banned}"

    r = subprocess.run(
        [sys.executable, str(REPO / "tools" / "check_dashboard_look.py"), "--page", str(PAGE)],
        capture_output=True, text=True, check=True,
    )
    assert '"points": 0' in (r.stdout + r.stderr), r.stdout + r.stderr

    # Truthful release preview (no unlaunched Gumroad/Stripe checkout URLs, no raw Markdown backticks in body)
    assert "gumroad.com" not in html.lower()
    assert "stripe.com" not in html.lower()
    main_html = html.split("<main")[1].split("</main>")[0]
    assert "`" not in main_html, "Found raw Markdown backtick inside <main> HTML"
    assert "/vorath-vault/assets/vorath_trilogy_cover_630x500.webp" in html
    assert "/vorath-vault/assets/vorath_trilogy_banner_1920x1080.webp" in html
    assert "Zero unlaunched checkout claims" not in html
    assert "TYPE DECODED MESSAGE" not in html
    assert "Live Now on itch.io" not in html

    # All 21 trilogy episodes present
    for i in range(1, 22):
        assert f'ep: "E{i:02d}"' in html


def test_vorath_vault_internal_assets_and_links_exist():
    html = PAGE.read_text(encoding="utf-8")
    # Closed-shop guard: zero forbidden /store/ or /merch/ links and zero internal QA spec jargon
    assert 'href="/store/"' not in html
    assert "100/100 VOICE LINT" not in html
    assert "Mastered Spec Sheet" not in html
    assert "/vorath-vault/assets/panopticon_midnight_bell_scene.webp" in html

    # Every local /vorath-vault/assets/... path must exist on disk
    for rel in set(re.findall(r"['\"](/vorath-vault/assets/[^'\"]+)['\"]", html)):
        target = REPO / rel.lstrip("/")
        assert target.exists(), f"Missing referenced asset: {rel}"

    # Registered in sitemap.xml
    assert "https://northstarprime.net/vorath-vault/" in SITEMAP.read_text(encoding="utf-8")
