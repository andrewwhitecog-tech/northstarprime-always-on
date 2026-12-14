"""Storefront tests for VORATH Winter Vault 8x STL card & JSON-LD entry 97."""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
PRODUCT_URL = "https://andrewcog.gumroad.com/l/vorath-winter-vault-8x-stl"
COVER_REL = "static/front/store/vorath-winter-vault-8x-cover.webp"


def test_winter_vault_8x_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1200, 900)

