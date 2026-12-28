"""Verification tests for /spacecash/beacon/ (The Forge Beacon — Rule 72 Art-First Folio)."""
from __future__ import annotations

import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BEACON_DIR = ROOT / "spacecash" / "beacon"

_SECRET_PATTERNS = [
    re.compile(r"\b192\.168\.\d{1,3}\.\d{1,3}\b"),
    re.compile(r"\b100\.(?:6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d{1,3}\.\d{1,3}\b"),
    re.compile(r"\b(?:[0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}\b"),
    re.compile(r"\bawhi4130\b", re.IGNORECASE),
    re.compile(r"\bHYT3[0-9A-Z]{8,}\b"),
]


def _sha256d(data: bytes) -> bytes:
    return hashlib.sha256(hashlib.sha256(data).digest()).digest()


def _btc_merkle(leaves: list[str]) -> str:
    level = [_sha256d(s.encode("utf-8")) for s in leaves]
    while len(level) > 1:
        if len(level) % 2 == 1:
            level.append(level[-1])
        level = [_sha256d(level[i] + level[i + 1]) for i in range(0, len(level), 2)]
    return level[0].hex()


def test_forge_beacon_files_and_assets_present():
    for rel in [
        "index.html",
        "beacon.css",
        "beacon.js",
        "beacon_latest.json",
        "assets/conservation_dome_hero.webp",
        "assets/kaleido_eye_forge.webp",
        "assets/pisano_eye_crest.webp",
    ]:
        p = BEACON_DIR / rel
        assert p.is_file() and p.stat().st_size > 100, f"Missing or empty: {rel}"


def test_forge_beacon_zero_pii_and_rule72_hygiene():
    for fname in ("index.html", "beacon.css", "beacon.js", "beacon_latest.json"):
        txt = (BEACON_DIR / fname).read_text(encoding="utf-8")
        for pat in _SECRET_PATTERNS:
            assert not pat.search(txt), f"Sensitive token matched {pat.pattern} in {fname}"
    css = (BEACON_DIR / "beacon.css").read_text(encoding="utf-8")
    assert "monospace" not in css.lower(), "Rule 72: zero monospace UI typography allowed"
    assert "text-transform: uppercase" not in css.lower(), "Rule 72: zero uppercase label strips"


def test_forge_beacon_cryptographic_sha256d_merkle_and_seed_match():
    doc = json.loads((BEACON_DIR / "beacon_latest.json").read_text(encoding="utf-8"))
    assert doc["schema"] == "spacecash.pow_entropy_beacon.v1"
    assert doc["public_safe_sanitized"] is True

    anchors = doc["merkle_anchors"]
    btc = doc["bitcoin_anchor"]
    out = doc["beacon_outputs"]

    calc_merkle = _btc_merkle(anchors["leaves"])
    assert calc_merkle == anchors["bitcoin_sha256d_merkle_root"]

    canonical = (
        f"SPACECASH-POW-BEACON-v1|{doc['epoch_id']}|{btc['height']}|{btc['tip_hash']}|"
        f"{anchors['vorath_merkle_root']}|{anchors['conservation_proof_commitment']}"
    ).encode("utf-8")
    assert _sha256d(canonical).hex() == out["beacon_seed_sha256d"]

    motif = out["minecraft_daily_beacon"]["motif"]
    for banned in ("obsidian prism", "velvet clockwork", "solar loom", "echoes of the"):
        assert banned not in motif.lower(), f"Rule 70 banned title fragment found: {motif}"
    assert doc.get("treasury_summary", {}).get("cash_redemption_value") == 0


def test_spacecash_root_links_to_forge_beacon_and_keeps_rule72_hygiene():
    root_html = (ROOT / "spacecash" / "index.html").read_text(encoding="utf-8")
    low = root_html.lower()
    assert 'href="/spacecash/beacon/"' in root_html
    assert "/spacecash/beacon/beacon_latest.json" in root_html
    assert "closed-loop, non-monetary" in low
    assert "apache-2.0" in low
    style_blocks = re.findall(r"<style[^>]*>(.*?)</style>", root_html, flags=re.DOTALL | re.IGNORECASE)
    combined_css = "\n".join(style_blocks).lower()
    assert "monospace" not in combined_css, "Rule 72: zero monospace UI typography on /spacecash/"
    for pat in _SECRET_PATTERNS:
        assert not pat.search(root_html), f"Sensitive token matched {pat.pattern} in spacecash/index.html"




def test_forge_beacon_uses_domain_separated_pseudonyms_not_mac_lookalikes():
    doc = json.loads((BEACON_DIR / "beacon_latest.json").read_text(encoding="utf-8"))
    unit_leaves = [lf for lf in doc["merkle_anchors"]["leaves"] if lf.startswith("UNIT|")]
    assert unit_leaves, "Expected sanitized UNIT leaves"
    for lf in unit_leaves:
        parts = lf.split("|")
        assert parts[2].startswith("pseudonym:") and len(parts[2].split(":", 1)[1]) == 16
    root_html = (ROOT / "spacecash" / "index.html").read_text(encoding="utf-8")
    assert "Published Accepted Shares" in root_html
    assert "offline fallback" in root_html


def test_minecraft_and_beacon_pages_document_live_forge_altar():
    beacon_html = (BEACON_DIR / "index.html").read_text(encoding="utf-8")
    mc_html = (ROOT / "minecraft" / "index.html").read_text(encoding="utf-8")
    assert "450, 67, -98" in beacon_html
    assert "450, 67, -98" in mc_html
    assert 'href="/spacecash/beacon/"' in mc_html
    assert "/trigger nsp_beacon set 1" in mc_html
    for pat in _SECRET_PATTERNS:
        assert not pat.search(mc_html), f"Sensitive token matched {pat.pattern} in minecraft/index.html"
