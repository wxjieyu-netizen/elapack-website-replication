#!/usr/bin/env python3
"""Embed ELAPACK copyright metadata (EXIF Copyright + Artist) into JPEG and
WebP files WITHOUT re-encoding: pixels and quality stay byte-identical; only a
small metadata block is added. Files that already carry the notice are skipped.

Usage:  python3 scripts/add-image-copyright.py public/images/products public/images/factory
"""
import struct, sys, pathlib
from PIL import Image

COPYRIGHT = "Copyright (c) 2026 Wuxi Magic Packaging Co., Ltd. (ELAPACK). All rights reserved."
ARTIST = "ELAPACK - https://elapack.com"


def tiff_block() -> bytes:
    """Little-endian TIFF/EXIF block with IFD0 holding Artist and Copyright."""
    entries = [(0x013B, ARTIST.encode() + b"\0"), (0x8298, COPYRIGHT.encode() + b"\0")]
    n = len(entries)
    ifd_size = 2 + 12 * n + 4
    data_off = 8 + ifd_size
    ifd = struct.pack("<H", n)
    payload = b""
    for tag, val in entries:
        ifd += struct.pack("<HHII", tag, 2, len(val), data_off + len(payload))
        payload += val
        if len(payload) % 2:
            payload += b"\0"
    ifd += struct.pack("<I", 0)
    return b"II*\0" + struct.pack("<I", 8) + ifd + payload


def has_notice(path: pathlib.Path) -> bool:
    try:
        return Image.open(path).getexif().get(0x8298) == COPYRIGHT
    except Exception:
        return False


def jpeg(path: pathlib.Path) -> None:
    b = path.read_bytes()
    assert b[:2] == b"\xff\xd8", "not a JPEG"
    body = b"Exif\0\0" + tiff_block()
    seg = b"\xff\xe1" + struct.pack(">H", len(body) + 2) + body
    pos = 2
    # Keep a leading JFIF APP0 first, as the JFIF spec expects.
    if b[2:4] == b"\xff\xe0":
        pos = 4 + struct.unpack(">H", b[4:6])[0]
    path.write_bytes(b[:pos] + seg + b[pos:])


def webp(path: pathlib.Path) -> None:
    b = path.read_bytes()
    assert b[:4] == b"RIFF" and b[8:12] == b"WEBP", "not a WebP"
    chunks, i = [], 12
    while i < len(b):
        fourcc, size = b[i:i + 4], struct.unpack("<I", b[i + 4:i + 8])[0]
        chunks.append([fourcc, b[i + 8:i + 8 + size]])
        i += 8 + size + (size & 1)
    if any(c[0] == b"EXIF" for c in chunks):
        return
    if chunks[0][0] != b"VP8X":
        with Image.open(path) as im:
            w, h = im.size
            alpha = im.mode in ("RGBA", "LA") or "transparency" in im.info
        flags = 0x10 if alpha else 0
        vp8x = struct.pack("<B3x", flags) + (w - 1).to_bytes(3, "little") + (h - 1).to_bytes(3, "little")
        chunks.insert(0, [b"VP8X", vp8x])
    vp8x = bytearray(chunks[0][1])
    vp8x[0] |= 0x08  # EXIF present
    chunks[0][1] = bytes(vp8x)
    exif = [b"EXIF", tiff_block()]
    xmp = next((k for k, c in enumerate(chunks) if c[0] == b"XMP "), None)
    chunks.insert(xmp if xmp is not None else len(chunks), exif)
    out = b"".join(c[0] + struct.pack("<I", len(c[1])) + c[1] + (b"\0" if len(c[1]) & 1 else b"") for c in chunks)
    path.write_bytes(b"RIFF" + struct.pack("<I", 4 + len(out)) + b"WEBP" + out)


def main(dirs):
    done = skipped = 0
    for d in dirs:
        for p in sorted(pathlib.Path(d).rglob("*")):
            ext = p.suffix.lower()
            if ext not in (".jpg", ".jpeg", ".webp"):
                continue
            if has_notice(p):
                skipped += 1
                continue
            (jpeg if ext in (".jpg", ".jpeg") else webp)(p)
            done += 1
    print(f"tagged {done}, already tagged {skipped}")


if __name__ == "__main__":
    main(sys.argv[1:] or ["public/images/products", "public/images/factory"])
