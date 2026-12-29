"""Capture Donjon — outils/revue.py : planche de relecture. python3 revue.py lot19 sortie.png [colonnes] [marche]"""
import sys, importlib
from PIL import Image, ImageDraw
from planche import tile
L = importlib.import_module(sys.argv[1]); C = int(sys.argv[3]) if len(sys.argv) > 3 else 2; walk = len(sys.argv) > 4
K = 3 if walk else 6; N = 12 if walk else 3; w = 32 * K + 6; items = list(L.NOMS.items()); R = -(-len(items) // C)
im = Image.new('RGB', (C * (N * w + 14), R * (w + 14)), (29, 22, 40)); d = ImageDraw.Draw(im)
for i, (n, (fn, P)) in enumerate(items):
    X = i // R * (N * w + 14); Y = i % R * (w + 14); d.text((X + 4, Y), n, fill=(242, 193, 78))
    for c in range(N):
        v = ('front', 'side', 'back')[c // 4 if walk else c]; t = tile(list(P.values()), fn(v, c % 4 if walk else 0).data(), K); x = X + c * w; d.rectangle([x, Y + 12, x + w - 6, Y + 12 + w - 6], fill=(56, 44, 74)); im.paste(t, (x, Y + 12), t)
im.save(sys.argv[2])
