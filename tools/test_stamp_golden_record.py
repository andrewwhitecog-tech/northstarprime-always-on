"""The stamp must be readable, must not change what a picture decodes to, and must leave pinned files alone."""
import hashlib, json, struct, tempfile, unittest, zlib
from pathlib import Path
import stamp_golden_record as s

MASTER = Path(__file__).resolve().parents[1] / "golden-record/record.json"


def png() -> bytes:
    def c(k, v): return struct.pack(">I", len(v)) + k + v + struct.pack(">I", zlib.crc32(k + v))
    return (b"\x89PNG\r\n\x1a\n" + c(b"IHDR", struct.pack(">IIBBBBB", 1, 1, 8, 2, 0, 0, 0))
            + c(b"IDAT", zlib.compress(b"\0\x10\x20\x30")) + c(b"IEND", b""))


class Stamp(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory(); self.root = Path(self.tmp.name)
        (self.root / "golden-record").mkdir()
        (self.root / "golden-record/record.json").write_bytes(MASTER.read_bytes())

    def tearDown(self): self.tmp.cleanup()

    def test_png_and_page_once(self):
        b = png(); (self.root / "a.png").write_bytes(b)
        (self.root / "index.html").write_text("<html><head><title>x</title></head><body>y</body></html>")
        n = s.stamp(self.root); new = (self.root / "a.png").read_bytes()
        self.assertEqual((n["pictures"], n["pages"]), (1, 1))
        size = struct.unpack(">I", new[33:37])[0]; text = new[41:41 + size].split(b"\0\0\0\0\0", 1)[1]
        self.assertEqual(json.loads(text)["file"], "a.png")
        self.assertEqual(new[33 + 12 + size:], b[33:])  # image data untouched
        self.assertEqual((self.root / "index.html").read_text().count(s.LINK), 1)
        again = s.stamp(self.root); self.assertEqual((again["pictures"], again["pages"]), (0, 0))

    def test_webp_keeps_its_picture_chunk(self):
        body = b"\x2f" + struct.pack("<I", (4 - 1) | ((3 - 1) << 14)) + b"\0\0\0"
        raw = b"WEBPVP8L" + struct.pack("<I", len(body)) + body
        out = dict(s.webp_chunks(s.stamp_webp(b"RIFF" + struct.pack("<I", len(raw)) + raw, b"{}")))
        self.assertEqual(out[b"VP8L"], body); self.assertEqual(out[b"VP8X"][4:], b"\3\0\0\2\0\0")

    def test_pinned_file_is_left_alone(self):
        b = png(); (self.root / "p.png").write_bytes(b)
        (self.root / "sums.txt").write_text(hashlib.sha256(b).hexdigest() + "  p.png")
        self.assertEqual(s.stamp(self.root)["pinned"], 1); self.assertEqual((self.root / "p.png").read_bytes(), b)

    def test_release_checks_expect_what_the_site_serves(self):
        files = {"g/index.html": b"<html><head></head><body>y</body></html>", "g/a.png": png(), "g/play.js": b"1;"}
        for rel, b in files.items():
            (self.root / rel).parent.mkdir(exist_ok=True); (self.root / rel).write_bytes(b)
        s.stamp(self.root)
        for rel, b in files.items():
            self.assertEqual(s.published_bytes(self.root, rel, b), (self.root / rel).read_bytes(), rel)
        self.assertEqual(s.published_bytes(self.root, "chronosphere/x.png", png()), png())


if __name__ == "__main__":
    unittest.main()
