"""Draws icon-192.png and icon-512.png (same vinyl disc as icon.svg). No dependencies.
Run: python3 make_icons.py
"""
import math, struct, zlib

BG = (0x0b, 0x0a, 0x0f)
C1 = (0xff, 0x6b, 0x3d)
C2 = (0xff, 0xb5, 0x47)
SS = 4  # supersampling per axis


def mix(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))


def color_at(x, y):
    """Colour at a point in the 64x64 SVG coordinate space (full-bleed bg so it works as maskable)."""
    dx, dy = x - 32, y - 32
    d = math.hypot(dx, dy)
    if d <= 5:
        return BG
    if d <= 22:
        c = mix(C1, C2, max(0.0, min(1.0, (x + y) / 128)))
        if abs(d - 15) <= 0.75:  # groove ring, 35% bg
            c = mix(c, BG, 0.35)
        return c
    return BG


def render(size):
    rows = []
    step = 64 / size
    for py in range(size):
        row = bytearray([0])
        for px in range(size):
            acc = [0.0, 0.0, 0.0]
            for sy in range(SS):
                for sx in range(SS):
                    c = color_at((px + (sx + 0.5) / SS) * step, (py + (sy + 0.5) / SS) * step)
                    for i in range(3):
                        acc[i] += c[i]
            row += bytes(int(round(v / (SS * SS))) for v in acc)
        rows.append(bytes(row))
    raw = b"".join(rows)

    def chunk(tag, data):
        return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data) & 0xFFFFFFFF)

    return (b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", size, size, 8, 2, 0, 0, 0))
            + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


for s in (192, 512):
    with open(f"icon-{s}.png", "wb") as f:
        f.write(render(s))
    print("wrote", f"icon-{s}.png")
