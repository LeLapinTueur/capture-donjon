"""Capture Donjon — outils/planche_familles.py : planche à montrer (face et profil, une famille par ligne).
python3 planche_familles.py lot23 sortie.png "Type A:Nom1,Nom2" "Type B:Nom3,Nom4"
Sans étiquette de ligne : ":Nom1~Type,Nom2~Type" """
import sys, importlib
from PIL import Image, ImageDraw, ImageFont
from planche import tile
L = importlib.import_module(sys.argv[1]); F = [(a.split(':')[0], a.split(':')[1].split(',')) for a in sys.argv[3:]]
f = lambda z: ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', z)
K = 5; w = 32 * K; C = max(len(n) for _, n in F); M = 190 if any(t for t, _ in F) else 12; im = Image.new('RGB', (M + C * (2 * w + 34), len(F) * (w + 46) + 16), (29, 22, 40)); d = ImageDraw.Draw(im)
for r, (t, N) in enumerate(F):
    y = 36 + r * (w + 46); d.text((16, y + w / 2 - 8), t, font=f(15 if len(t) < 18 else 14), fill=(190, 176, 214))
    for i, n in enumerate(N):
        x = M + i * (2 * w + 34); d.text((x + w, y - 14), n.replace('~', '  ·  '), font=f(17 if '~' not in n else 13), fill=(255, 244, 224), anchor='mm'); fn, P = L.NOMS[n.split('~')[0]]
        for j, v in enumerate(('front', 'side')):
            X = x + j * (w + 6); d.rectangle([X, y, X + w - 1, y + w - 1], fill=(58, 44, 76)); q = tile(list(P.values()), fn(v, 0).data(), K); im.paste(q, (X, y), q)
im.save(sys.argv[2])
