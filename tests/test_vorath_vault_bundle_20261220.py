"""Verification tests for /vorath-vault/ (Uncle Vorath: The Two-Season Vault)."""
from pathlib import Path
import re

REPO = Path(__file__).resolve().parents[1]
PAGE = REPO / "vorath-vault" / "index.html"
SITEMAP = REPO / "sitemap.xml"


def test_vorath_vault_exists_and_has_rule60_63_69_structure():
    assert PAGE.exists(), "Missing vorath-vault/index.html"
    html = PAGE.read_text(encoding="utf-8")

    # Rule 60: zero forbidden grey words or mid-grey hex in CSS
    style = html.split("<style>")[1].split("</style>")[0]
    assert not re.findall(r"\b(gray|grey|slate|beige|taupe|khaki|ecru|oatmeal|silver)\b", style, re.I)
    for hx in re.findall(r"#([0-9a-fA-F]{6})\b", style):
        r, g, b = int(hx[0:2], 16), int(hx[2:4], 16), int(hx[4:6], 16)
        assert not (r == g == b and 20 <= r <= 235), f"Forbidden mid-grey #{hx}"

    # Rule 63: bespoke hand-painted plates & zero default <audio controls>
    assert "<audio controls" not in html
    assert "painted_cosmic_oil_backdrop.jpg" in html
    assert "painted_hardware_instrument_panel.jpg" in html
    assert "painted_spectrum_oscilloscope_frame.jpg" in html
    assert "painted_cmdbar_header_frieze.jpg" in html

    # Truthful release preview (no unlaunched Gumroad/Stripe checkout URLs, no literal markdown backticks in body)
    assert "gumroad.com" not in html.lower()
    assert "stripe.com" not in html.lower()
    main_html = html.split("<main")[1].split("</main>")[0]
    assert "`" not in main_html, "Found raw Markdown backtick inside <main> HTML"
    assert "c3c8fbc4e66722257ec130dd42b9d4e5dbe4fa30dcc283de22b3a4afad0b2529" in html
    assert "9b4700c5d634d8039cbd4b6333e353b0e4756f8fc6d867ffc7624521a90d08e6" in html
    assert "1862c1c34f078505dc536d35b4a317c73dac6a294cd3e56fe21adea9bb3e464e" in html
    assert "7cc27028e124293e0cd59b74a0fec65d4faa2c964040fb617012299144cf8f18" in html
    assert "/vorath-vault/assets/vorath_trilogy_cover_630x500.webp" in html
    assert "/vorath-vault/assets/vorath_trilogy_banner_1920x1080.webp" in html
    assert "https://andrewwhitecog-tech.itch.io/uncle-vorath-the-complete-trilogy-companion-kit-minecraft-1211-15-cipher-arg" in html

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

    # Every local /cosmic-yule/assets/ui/..., /vorath-vault/assets/..., and /static/... path must exist on disk
    for rel in set(re.findall(r"['\"](/cosmic-yule/assets/ui/[^'\"]+|/vorath-vault/assets/[^'\"]+|/static/[^'\"]+|/favicon\.svg)['\"]", html)):
        target = REPO / rel.lstrip("/")
        assert target.exists(), f"Missing referenced asset: {rel}"

    # Route links must exist as directories with index.html
    for route in ("/", "/dream-court/", "/links/", "/realm/", "/music/", "/cosmic-yule/", "/contact/", "/privacy/", "/terms/"):
        assert f'href="{route}"' in html
        tdir = REPO / route.strip("/")
        assert (tdir / "index.html").exists(), f"Missing target route: {route}"

    # Registered in sitemap.xml
    assert "https://northstarprime.net/vorath-vault/" in SITEMAP.read_text(encoding="utf-8")
