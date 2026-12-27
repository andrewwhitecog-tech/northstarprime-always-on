"""Unit tests for tools/check_dashboard_look.py (Rule 72 permanent zero-quarantine lock)."""
from __future__ import annotations

import pathlib
import sys
import unittest

TOOLS_DIR = pathlib.Path(__file__).resolve().parent
if str(TOOLS_DIR) not in sys.path:
    sys.path.insert(0, str(TOOLS_DIR))

import check_dashboard_look as cdl  # noqa: E402


class TestCheckDashboardLook(unittest.TestCase):
    def test_zero_lock_rejects_any_quarantine_entry(self) -> None:
        scores = {"clean/index.html": {"points": 2}, "bad/index.html": {"points": 10}}
        ev = cdl.evaluate_quarantine(scores, current_q={"bad/index.html"}, base_q=set(), enforce_zero_lock=True)
        self.assertEqual(ev["locked"], ["bad/index.html"])
        self.assertEqual(ev["added"], ["bad/index.html"])

    def test_zero_lock_passes_when_empty_and_all_pages_clean(self) -> None:
        scores = {"clean/index.html": {"points": 2}, "art/index.html": {"points": 5}}
        ev = cdl.evaluate_quarantine(scores, current_q=set(), base_q=set(), enforce_zero_lock=True)
        self.assertEqual(ev["new"], [])
        self.assertEqual(ev["locked"], [])
        self.assertEqual(ev["added"], [])
        self.assertEqual(ev["stale"], [])
        self.assertEqual(ev["gone"], [])

    def test_flags_new_neon_dashboard_page(self) -> None:
        scores = {"neon/index.html": {"points": cdl.FLAG_AT}}
        ev = cdl.evaluate_quarantine(scores, current_q=set(), base_q=set(), enforce_zero_lock=True)
        self.assertEqual(ev["new"], ["neon/index.html"])


    def test_catches_void_siege_magenta_console_miss(self) -> None:
        html = """<!doctype html><html><head><style>
        :root { --bg:#07060e; --cyan:#00f0ff; --magenta:#ff0077; }
        body { background:#07060e; font-family:system-ui,sans-serif; } main { background:#000000; }
        .sub { font-family:monospace; }
        .hud { font-family:'Consolas',monospace; text-shadow:0 0 8px rgba(0,0,0,0.9); }
        .bar { font-family:monospace; border:1px solid rgba(255,255,255,0.08); }
        .key { border:1px solid rgba(0,240,255,0.3); }
        .btn { font-family:monospace; border:1px solid #00f0ff; }
        .box { border:1px solid rgba(255,0,119,0.3); box-shadow:0 0 30px rgba(255,0,119,0.3); }
        .a { border:1px solid #fff; letter-spacing:2px; }
        .b { border:1px solid #fff; letter-spacing:1px; }
        .c { border:1px solid #fff; letter-spacing:1px; }
        .d { border:1px solid #fff; letter-spacing:1px; }
        .e { border:1px solid #fff; letter-spacing:1px; }
        </style></head><body><div class="hud">SHIELD: 100%</div></body></html>"""
        m = cdl.score(html, "")
        self.assertGreaterEqual(m["points"], cdl.FLAG_AT, f"Expected Void Siege console look to flag: {m}")

    def test_catches_neon_reliquary_cyan_console_miss(self) -> None:
        html = """<!doctype html><html><head><style>
        :root { --bg:#04060c; --cyan:#00f0ff; --border:rgba(0,240,255,0.25); }
        body { background:var(--bg); font-family:system-ui,sans-serif; }
        header { border-bottom:1px solid var(--border); }
        .badge { font-family:monospace; }
        .nav a { font-family:monospace; color:var(--cyan); }
        .main-grid { border:1px solid var(--border); }
        .cover { border:2px solid var(--cyan); box-shadow:0 0 20px rgba(0,240,255,0.3); }
        .track-id { font-family:monospace; letter-spacing:1px; color:#00f0ff; }
        .specs { font-family:monospace; border:1px solid rgba(255,255,255,0.1); }
        .sub { font-family:monospace; border:1px solid rgba(0,240,255,0.25); }
        </style></head><body><div class="track-id">IDR-SGL-054 // 639 HZ</div></body></html>"""
        m = cdl.score(html, "")
        self.assertGreaterEqual(m["points"], cdl.FLAG_AT, f"Expected Neon Reliquary cyan console look to flag: {m}")

if __name__ == "__main__":
    unittest.main()
