"""Capture Donjon — outils/planche.py : planche de contrôle (face / profil / dos + 4 images de marche)."""
import sys
from PIL import Image, ImageDraw


def hexrgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def tile(pal, d, k=4):
    im = Image.new('RGBA', (32, 32), (0, 0, 0, 0))
    for i, ch in enumerate(d):
        if ch != '.':
            im.putpixel((i % 32, i // 32), hexrgb(pal[int(ch, 16)]) + (255,))
    return im.resize((32 * k, 32 * k), Image.NEAREST)


def sheet(entries, path, k=3, frames=False):
    """entries : liste de (nom, pal, {front:[4], side:[4], back:[4]})"""
    cols = 12 if frames else 3
    cw = 32 * k + 6
    im = Image.new('RGB', (cw * cols + 120, (32 * k + 6) * len(entries) + 4), (40, 32, 56))
    dr = ImageDraw.Draw(im)
    for r, (name, pal, A) in enumerate(entries):
        y = 4 + r * (32 * k + 6)
        dr.text((4, y + 40), name, fill=(230, 220, 245))
        c = 0
        for dname in ('front', 'side', 'back'):
            for fi in (range(4) if frames else [0]):
                x = 120 + c * cw
                dr.rectangle([x, y, x + 32 * k, y + 32 * k], fill=(56, 44, 74))
                im.paste(tile(pal, A[dname][fi], k), (x, y), tile(pal, A[dname][fi], k))
                c += 1
    im.save(path)
