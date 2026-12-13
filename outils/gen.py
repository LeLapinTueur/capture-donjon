"""Capture Donjon — outils/gen.py : génère les sprites d'un lot et la planche de contrôle."""
import sys, json, importlib
from planche import sheet
NAMES = {}
def build(mods):
    out = {}
    for m in mods:
        M = importlib.import_module(m)
        for i, (fn, pal) in M.SPECIES.items():
            A = {}
            for v in ('front', 'side', 'back'):
                A[v] = []
                for f in range(4):
                    s = fn(v, f); A[v].append(s.data()); P = s.pal
            out[i] = (P, A)
    return out
if __name__ == '__main__':
    mods = sys.argv[1].split(','); out = build(mods)
    sheet([(str(i), P, A) for i, (P, A) in sorted(out.items())], '/tmp/lot.png', k=3)
    sheet([(str(i), P, A) for i, (P, A) in sorted(out.items())], '/tmp/lot_frames.png', k=2, frames=True)
    json.dump({i: {'pal': P, 'A': A} for i, (P, A) in out.items()}, open('/tmp/lot.json', 'w'))
    print('ok', sorted(out))
