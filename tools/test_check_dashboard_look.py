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


if __name__ == "__main__":
    unittest.main()
