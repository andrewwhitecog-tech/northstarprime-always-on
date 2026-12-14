"""Storefront tests for VORATH Ancient Arts Maker Vault v5 card & JSON-LD entry 99."""
from __future__ import annotations

import json
import re
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parents[1]
PRODUCT_URL = "https://andrewcog.gumroad.com/l/vorath-ancient-arts-maker-vault-v5"
COVER_REL = "static/front/store/vorath-ancient-arts-maker-vault-v5-cover.webp"


def test_ancient_arts_v5_cover_webp_dimensions() -> None:
    p = REPO_ROOT / COVER_REL
    assert p.is_file(), f"Missing cover: {COVER_REL}"
    with Image.open(p) as im:
        assert im.format == "WEBP"
        assert im.size == (1200, 900)

