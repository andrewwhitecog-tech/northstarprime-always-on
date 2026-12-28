#!/usr/bin/env python3
"""Stamp the NorthStar Golden Record into a built Pages artifact (last step before upload).

PNG, JPEG and WebP files get the record inside the file; every HTML page gets a link to it.
The pictures' own pixels are never touched. Skipped on purpose: anything whose SHA-256 is quoted
in the artifact (pinned releases, download manifests) and everything under chronosphere/.
Standard library only. Running it twice changes nothing.
"""
from __future__ import annotations
import argparse, base64, hashlib, html, json, re, struct, zlib
from pathlib import Path

PAGE = "https://northstarprime.net/golden-record/"
KEY = "NorthStar Golden Record"
LINK = ('<link rel="alternate" type="application/json" title="NorthStar Golden Record" '
        'href="/golden-record/record.json">')
TEXT = {".html", ".js", ".mjs", ".css", ".json", ".txt", ".xml", ".webmanifest", ".md", ".sha256"}
SHORT = ("maker", "story", "greeting", "symbols", "for_whoever_finds_this", "rights")
FULL_FROM = 60_000  # smaller pictures carry the short record, so pages stay quick


def payload(master: dict, rel: str, size: int) -> bytes:
    body = master if size >= FULL_FROM else {k: master[k] for k in SHORT if k in master}
    body = {"record": KEY, "file": rel, "full_record": PAGE, **{k: v for k, v in body.items() if k != "title"}}
    return json.dumps(body, ensure_ascii=False, separators=(",", ":")).encode("utf-8")


def xmp(data: bytes) -> bytes:
    text = html.escape(data.decode("utf-8"), quote=False)
    return ('<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/">'
            '<rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" '
            'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:exif="http://ns.adobe.com/exif/1.0/">'
            f'<dc:source>{PAGE}</dc:source><exif:UserComment><rdf:Alt><rdf:li xml:lang="x-default">{text}</rdf:li>'
            '</rdf:Alt></exif:UserComment></rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="r"?>').encode("utf-8")


def stamp_png(b: bytes, data: bytes) -> bytes:
    if b[:8] != b"\x89PNG\r\n\x1a\n" or b[12:16] != b"IHDR":
        raise ValueError("not a PNG")
    body = KEY.encode() + b"\0\0\0\0\0" + data
    chunk = struct.pack(">I", len(body)) + b"iTXt" + body + struct.pack(">I", zlib.crc32(b"iTXt" + body))
    return b[:33] + chunk + b[33:]


def stamp_jpeg(b: bytes, data: bytes) -> bytes:
    if b[:2] != b"\xff\xd8":
        raise ValueError("not a JPEG")
    at = 2
    while b[at] == 0xFF and 0xE0 <= b[at + 1] <= 0xEF:  # keep JFIF, Exif and colour profile first
        at += 2 + struct.unpack(">H", b[at + 2:at + 4])[0]
    body = KEY.encode() + b"\n" + data
    if len(body) > 65000:
        raise ValueError("record too long")
    return b[:at] + b"\xff\xfe" + struct.pack(">H", len(body) + 2) + body + b[at:]


def webp_chunks(b: bytes):
    if b[:4] != b"RIFF" or b[8:12] != b"WEBP":
        raise ValueError("not a WebP")
    at, out = 12, []
    while at + 8 <= len(b):
        n = struct.unpack("<I", b[at + 4:at + 8])[0]
        out.append((b[at:at + 4], b[at + 8:at + 8 + n]))
        at += 8 + n + (n & 1)
    return out


def stamp_webp(b: bytes, data: bytes) -> bytes:
    parts = webp_chunks(b)
    first, body = parts[0]
    if first == b"VP8X":
        if any(k == b"XMP " for k, _ in parts):
            raise ValueError("already has its own XMP")
        head = bytes([body[0] | 0x04]) + body[1:]
        parts = parts[1:]
    else:
        if first == b"VP8 ":
            w, h = (v & 0x3FFF for v in struct.unpack("<HH", body[6:10])); alpha = 0
        elif first == b"VP8L":
            v = struct.unpack("<I", body[1:5])[0]
            w, h, alpha = (v & 0x3FFF) + 1, ((v >> 14) & 0x3FFF) + 1, (v >> 28) & 1
        else:
            raise ValueError("unknown WebP kind")
        head = bytes([0x04 | (0x10 if alpha else 0), 0, 0, 0]) + (w - 1).to_bytes(3, "little") + (h - 1).to_bytes(3, "little")
    parts = [(b"VP8X", head), *parts, (b"XMP ", xmp(data))]
    out = b"WEBP" + b"".join(k + struct.pack("<I", len(v)) + v + (b"\0" if len(v) & 1 else b"") for k, v in parts)
    return b"RIFF" + struct.pack("<I", len(out)) + out


STAMP = {".png", ".jpg", ".jpeg", ".webp"}


SIZE_LIMIT = 500_000_000  # same as verify_pages_artifact.py


def stamper(b: bytes):
    """Go by what the file is, not by its name: a few .png files are really JPEG or WebP."""
    if b[:8] == b"\x89PNG\r\n\x1a\n":
        return stamp_png
    if b[:2] == b"\xff\xd8":
        return stamp_jpeg
    if b[:4] == b"RIFF" and b[8:12] == b"WEBP":
        return stamp_webp
    raise ValueError("not a PNG, JPEG or WebP inside")


def pinned_hashes(root: Path) -> set[str]:
    found: set[str] = set()
    for p in root.rglob("*"):
        if p.is_file() and p.suffix.lower() in TEXT:
            t = p.read_text(encoding="utf-8", errors="ignore")
            found.update(x.lower() for x in re.findall(r"\b[0-9a-fA-F]{64}\b", t))
            found.update(base64.b64decode(x).hex() for x in re.findall(r"sha256-([A-Za-z0-9+/]{43}=)", t))
    return found


def stamp_bytes(rel: str, b: bytes, master: dict) -> bytes:
    """The published bytes of one page or picture. Release checks call this too, so both agree."""
    if not rel.lower().endswith(".html"):
        return stamper(b)(b, payload(master, rel, len(b)))
    m = re.search(rb"</head\s*>", b, re.I)
    if not m:
        raise ValueError("no head")
    return b[:m.start()] + LINK.encode() + b"\n" + b[m.start():]


def published_bytes(source_root: Path, rel: str, b: bytes) -> bytes:
    """What the public site serves for one built file. For release checks on files whose hash is not
    quoted in the site: stamp() leaves quoted files alone, and only a full build can know those."""
    if Path(rel).suffix.lower() not in STAMP | {".html"} or rel.startswith("chronosphere/"):
        return b
    return stamp_bytes(rel, b, json.loads((source_root / "golden-record/record.json").read_text(encoding="utf-8")))


def stamp(root: Path) -> dict:
    master = json.loads((root / "golden-record/record.json").read_text(encoding="utf-8"))
    pinned = pinned_hashes(root)
    n = dict(pictures=0, pages=0, already=0, pinned=0, left_alone=0, bytes_added=0)
    for p in sorted(root.rglob("*")):
        ext = p.suffix.lower()
        if not p.is_file() or (ext not in STAMP and ext != ".html"):
            continue
        rel, b = p.relative_to(root).as_posix(), p.read_bytes()
        if (KEY.encode() in b and ext != ".html") or (ext == ".html" and LINK.encode() in b):
            n["already"] += 1; continue
        if rel.startswith("chronosphere/") or hashlib.sha256(b).hexdigest() in pinned:
            n["pinned"] += 1; continue
        try:
            new = stamp_bytes(rel, b, master)
        except (ValueError, IndexError, struct.error) as e:
            n["left_alone"] += 1; print(f"left alone: {rel}: {e}"); continue
        p.write_bytes(new)
        n["pages" if ext == ".html" else "pictures"] += 1; n["bytes_added"] += len(new) - len(b)
    return n


if __name__ == "__main__":
    a = argparse.ArgumentParser(description=__doc__); a.add_argument("--artifact", required=True, type=Path)
    root = a.parse_args().artifact.resolve(); result = stamp(root)
    # verify_pages_artifact.py measured the site before this step, so hold the stamped site to the same limit.
    result["total_bytes"] = sum(p.stat().st_size for p in root.rglob("*") if p.is_file())
    print(json.dumps(result))
    if result["total_bytes"] > SIZE_LIMIT:
        raise SystemExit(f"stamped site is {result['total_bytes']} bytes; limit is {SIZE_LIMIT}")
    if not result["pictures"] + result["already"]:
        raise SystemExit("nothing was stamped")
