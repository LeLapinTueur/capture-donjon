"""Fabrique data/geants.js : les boss géants déjà codés, 4 poses × 4 images chacun. Usage : python3 outils/geants_vers_jeu.py"""
import base64, io, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from PIL import Image
from geants import GEANTS
from geants2 import GEANTS2
JEU = ('Gloutombre', 'Enclumor', 'Miroitelle', 'Follaigrette', 'Anneloss', 'Givrecorne', 'Racinoire', 'Tisseruine', 'Carillonde', 'Sablombre')
out = []
for nom in JEU:
    fn, P = (GEANTS | GEANTS2)[nom]; o = Image.new('RGBA', (320, 288))
    for a, (p, _) in enumerate(P):
        for f in range(4):
            o.paste(fn(p, f).img(), (f * 80, a * 72))
    b = io.BytesIO(); q = o.quantize(255, method=Image.Quantize.FASTOCTREE, dither=0)
    (q if q.convert('RGBA').tobytes() == o.tobytes() else o).save(b, 'PNG', optimize=True)
    out.append(f" {nom.lower()}:'data:image/png;base64,{base64.b64encode(b.getvalue()).decode()}'")
open(os.path.join(os.path.dirname(__file__), '..', 'data', 'geants.js'), 'w').write("/* Capture Donjon — data/geants.js : boss géants, 4 poses (lignes) × 4 images (colonnes), cases de 80×72. Fabriqué par outils/geants_vers_jeu.py. */\nconst GEANT_PNG={\n" + ",\n".join(out) + "};\n")
