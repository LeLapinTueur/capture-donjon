"""Capture Donjon — outils/humains.py
Sprites en pixel art (40×40) des personnages humains : les trois marchands et les dresseurs de la Team Croquette.
Même moteur que les créatures (pixel.py) : formes à contour propre, ombrage haut-gauche / bas-droite.
Animations : marchands = attente (4 images) ; dresseurs = idle (4), walk (4), hurt (2), atk (4, propre à chacun) ;
cape = cape rouge des admins, dessinée derrière le dresseur.
Usage (depuis outils/) : python3 humains.py  → écrit ../data/humains.js et /tmp/humains.png"""
import math, json, sys
import pixel
pixel.W = 40
from pixel import Spr as _Spr, eyes
W = 40
DIG = '0123456789abcdefghijklmnopqrstuv'
class Spr(_Spr):
    """jusqu'à 32 couleurs (un caractère base 32 par pixel)"""
    def __init__(self, pal):
        self.names = list(pal.keys()); assert len(self.names) <= 32
        self.pal = [pal[n] for n in self.names]; self.g = [[None] * W for _ in range(W)]
    def data(self):
        return ''.join('.' if v is None else DIG[v] for row in self.g for v in row)

# ---------- squelette commun ----------
def arm(s, sx, sy, ang, L, col, hand='skin', side=1, w=3, hs=2.2):
    a = math.radians(ang)
    ex, ey = sx + side * math.sin(a) * L, sy + math.cos(a) * L
    s.line([(sx - 1, sy), (ex - 1, ey)], col, ol=True, w=w)
    if hand:
        s.ell(ex, ey + .5, hs, hs, hand, None)
    return ex, ey

def legs(s, p, pants, shoe, b):
    for side, lift in ((-1, p.get('lL', 0)), (1, p.get('lR', 0))):
        x = 20 + side * 3
        s.rect(x - 2, 30 + b, x + 1, 36 - lift, pants, (pants + 'D', None))
        s.rect(x - 2, 36 - lift, x + 1, 37 - lift, shoe)

def torso(s, b, top, y0=19, y1=31, wt=7, wb=6, lean=0):
    s.poly([(20 - wt + lean, y0 + b), (20 + wt + lean, y0 + b), (20 + wb + 1, y1 + b), (20 - wb, y1 + b)], top, (top + 'D', top + 'L'))

def head(s, p, b, skin='skin', ry=7, rx=7.5):
    lean = p.get('lean', 0)
    s.ell(20 + lean, 12 + b, rx, ry, skin, (skin + 'D', None))
    return 20 + lean, 12 + b

def face(s, p, cx, cy, eye='e', style=None):
    st = style or p.get('eye', 'round')
    if st == 'x':
        for x in (cx - 4, cx + 2):
            s.px([(x, cy - 1), (x + 1, cy), (x, cy + 1), (x + 1, cy - 1), (x, cy)], eye)
    elif st == 'glow':
        s.px([(cx - 4, cy), (cx - 3, cy), (cx + 2, cy), (cx + 3, cy)], 'glow')
    else:
        eyes(s, cy - 1, cx - 4, cx + 2, st, eye, 'w', 3)
    m = p.get('mouth', 'n')
    my = cy + 4
    if m == 'o':
        s.px([(cx - 1, my), (cx, my), (cx - 1, my + 1), (cx, my + 1)], 'o')
    elif m == 'grin':
        s.px([(cx - 2, my), (cx - 1, my + 1), (cx, my + 1), (cx + 1, my)], 'o')
    elif m == 'grit':
        s.px([(x, my) for x in range(cx - 2, cx + 2)], 'w'); s.px([(cx - 3, my), (cx + 2, my)], 'o')
    elif m != 'none':
        s.px([(cx - 1, my), (cx, my)], 'o')

def kibble(s, x, y):
    s.px([(x, y), (x + 1, y), (x, y + 1), (x + 1, y + 1), (x - 1, y), (x + 2, y + 1), (x, y - 1), (x + 1, y + 2)], 'kib')
    s.px([(x, y)], 'kibD')

# ---------- poses ----------
IDLE = [dict(b=0), dict(b=0), dict(b=1), dict(b=1, eye='line')]
WALK = [dict(b=0, lL=0, lR=2, sw=12), dict(b=1, sw=0), dict(b=0, lL=2, lR=0, sw=-12), dict(b=1, sw=0)]
HURT = [dict(b=0, lean=-2, eye='x', mouth='o', hurt=1), dict(b=1, lean=-1, eye='line', mouth='o', hurt=1)]

def frames(fn, pal, anims):
    out = {}
    for name, poses in anims.items():
        out[name] = []
        for f, p in enumerate(poses):
            s = Spr(pal); fn(s, dict(p), name, f); out[name].append(s.data())
    return out

BASE = {'o': '#15101c', 'w': '#f4f0ea', 'e': '#1a1424', 'skin': '#f1c9a5', 'skinD': '#c89070', 'kib': '#b07a3c', 'kibD': '#6e4520'}

# =====================================================================
# Marchands
# =====================================================================
def gaspard(s, p, an, f):
    b = p.get('b', 0); g = f in (2, 3)
    torso(s, b, 'top', 19, 31, 8, 7)
    s.poly([(15, 22 + b), (25, 22 + b), (26, 33 + b), (14, 33 + b)], 'apron', ('apronD', 'apronL'))
    s.rect(18, 25 + b, 21, 27 + b, 'apronD', None, False)
    arm(s, 13, 21 + b, 25, 7, 'top', side=-1)
    # marteau levé puis abaissé
    ang = 150 if g else 70
    ex, ey = arm(s, 27, 21 + b, ang, 7, 'top', side=1)
    a = math.radians(ang); hx, hy = ex + math.sin(a) * 6, ey + math.cos(a) * 6
    s.line([(ex, ey), (hx, hy)], 'wood', ol=True, w=1)
    s.rect(hx - 2, hy - 2, hx + 2, hy, 'steel', ('steelD', 'steelL'))
    cx, cy = head(s, p, b)
    # barbe
    s.poly([(cx - 7, cy + 1), (cx + 7, cy + 1), (cx + 6, cy + 7), (cx + 2, cy + 10), (cx - 2, cy + 10), (cx - 6, cy + 7)], 'beard', ('beardD', None))
    face(s, p, cx, cy, style='line' if f == 3 else 'round')
    s.px([(cx - 1, cy + 2), (cx, cy + 2)], 'nose')
    s.px([(cx - 5, cy - 3), (cx - 4, cy - 3), (cx - 3, cy - 3), (cx + 2, cy - 3), (cx + 3, cy - 3), (cx + 4, cy - 3)], 'beard')
    # chapeau-cupule
    s.poly([(cx - 9, cy - 3), (cx - 8, cy - 8), (cx - 4, cy - 11), (cx + 4, cy - 11), (cx + 8, cy - 8), (cx + 9, cy - 3)], 'cap', ('capD', 'capL'))
    for yy in range(cy - 10, cy - 3):
        for xx in range(cx - 8, cx + 9):
            if (xx + yy) % 3 == 0 and s.g[yy][xx] is not None and s.g[yy][xx] != s.ci('o'):
                s.px([(xx, yy)], 'capD')
    s.line([(cx, cy - 11), (cx + 1, cy - 13), (cx + 3, cy - 14)], 'wood', ol=True)
    if g:
        s.px([(hx + 3, hy - 3), (hx + 4, hy - 4), (hx - 3, hy - 3)], 'spark')

def melisse(s, p, an, f):
    b = p.get('b', 0)
    # tresse dans le dos
    torso(s, b, 'top', 19, 32, 7, 6)
    s.rect(17, 24 + b, 23, 25 + b, 'trim', None, False)
    arm(s, 13, 21 + b, 20, 7, 'top', side=-1)
    sw = [0, 6, 14, 6][f]
    ex, ey = arm(s, 27, 21 + b, 35 + sw, 7, 'top', side=1)
    # fiole
    s.ell(ex + 1, ey + 3, 2.5, 3, 'glass', ('potion', 'w'))
    s.rect(ex, ey - 1, ex + 1, ey, 'wood', None)
    cx, cy = head(s, p, b, rx=7, ry=7)
    face(s, p, cx, cy, style='line' if f == 3 else 'shine')
    s.px([(cx - 6, cy + 2), (cx + 5, cy + 2)], 'blush')
    s.px([(cx - 1, cy + 4), (cx, cy + 4)], 'o')
    # tresse
    for k in range(4):
        s.ell(cx + 6 + (k % 2), cy + 3 + k * 3, 2, 1.8, 'hair', ('hairD', None))
    # capuche de feuilles
    s.poly([(cx - 9, cy + 2), (cx - 9, cy - 5), (cx - 5, cy - 10), (cx + 5, cy - 10), (cx + 9, cy - 5), (cx + 9, cy + 2), (cx + 6, cy - 4), (cx - 6, cy - 4)], 'hood', ('hoodD', 'hoodL'))
    for (lx, ly) in ((cx - 7, cy - 6), (cx - 2, cy - 10), (cx + 4, cy - 9), (cx + 8, cy - 4)):
        s.ell(lx, ly, 2.2, 1.4, 'leaf', None, rot=.6)
    s.px([(cx - 6, cy - 5), (cx - 5, cy - 6)], 'flower')
    s.px([(cx - 6, cy - 6)], 'w')
    if f == 2:
        s.px([(ex + 4, ey - 2), (ex + 5, ey - 4)], 'potion')

def orsin(s, p, an, f):
    b = p.get('b', 0)
    # gros sac
    s.ell(20, 18 + b, 12, 10, 'bag', ('bagD', 'bagL'))
    s.ell(10, 13 + b, 2.5, 2.5, 'pot', None); s.ell(30, 12 + b, 2, 2.5, 'scroll', None)
    torso(s, b, 'top', 19, 33, 8, 8)
    s.line([(18, 21 + b), (17, 33 + b)], 'trim', w=1); s.line([(22, 21 + b), (23, 33 + b)], 'trim', w=1)
    arm(s, 12, 21 + b, 20, 7, 'top', hand='glove', side=-1)
    # lanterne qui se balance
    sw = [-8, 0, 8, 0][f]
    ex, ey = arm(s, 28, 21 + b, 30, 6, 'top', hand='glove', side=1)
    lx, ly = ex + 1 + sw * .15, ey + 4
    s.line([(ex, ey), (lx, ly - 2)], 'steelD', w=1)
    s.rect(lx - 2, ly - 2, lx + 2, ly + 3, 'steelD', None)
    s.rect(lx - 1, ly - 1, lx + 1, ly + 2, 'flame' if f != 1 else 'flameL', None, False)
    # capuche et visage dans l'ombre
    cx, cy = 20, 12 + b
    s.poly([(cx - 9, cy + 6), (cx - 9, cy - 3), (cx - 6, cy - 9), (cx, cy - 11), (cx + 6, cy - 9), (cx + 9, cy - 3), (cx + 9, cy + 6)], 'top', ('topD', 'topL'))
    s.ell(cx, cy + 1, 6, 5.5, 'shadow', None, False)
    st = 'line' if f == 3 else 'glow'
    face(s, {'mouth': 'none'}, cx, cy + 1, style=st)
    s.line([(cx - 5, cy - 7), (cx, cy - 9), (cx + 5, cy - 7)], 'trim', w=1)

MERCHANTS = {
 'm0': (gaspard, dict(BASE, top='#6a4a2a', topD='#4a3018', topL='#8a6a3a', apron='#b07a40', apronD='#7a4e26', apronL='#d8a868', beard='#f4f0ea', beardD='#c8c0b8',
        nose='#e07a6a', cap='#c08a3a', capD='#6a4a1a', capL='#f2c878', wood='#6a4a1a', steel='#a8b4c4', steelD='#5a6474', steelL='#e8eef8', spark='#fff6a0')),
 'm1': (melisse, dict(BASE, top='#2f7a42', topD='#1e5a2e', topL='#4fa05a', trim='#d8b860', glass='#e0e8f0', potion='#ff7ab0', wood='#8a5a2e', blush='#ff9a9a',
        hair='#c86a3a', hairD='#8a4420', hood='#3e9a52', hoodD='#2a6e3a', hoodL='#6fcf6a', leaf='#7ad15a', flower='#ff9ad5')),
 'm2': (orsin, dict(BASE, top='#4a2e6a', topD='#2e1a44', topL='#6a4a8a', trim='#d8b860', bag='#6a4a2a', bagD='#4a3018', bagL='#8a6a3a', pot='#c87aff', scroll='#e8d8b0',
        glove='#3a2a20', steelD='#3a3440', flame='#ffcf6a', flameL='#fff0a0', shadow='#1a1024', glow='#ffd86a')),
}

# =====================================================================
# Dresseurs de la Team Croquette
# =====================================================================
def trainer(s, p, an, f, D):
    """D : réglages du personnage ; p : pose. Dessin : (dos) → jambes → buste → bras → tête → coiffe → effets."""
    b = p.get('b', 0); lean = p.get('lean', 0); sw = p.get('sw', 0)
    if D.get('back'): D['back'](s, p, b, f, an)
    legs(s, p, 'pants', 'shoe', b)
    torso(s, b, 'top', 19, 31 if not D.get('coat') else 34, 7, 6 if not D.get('coat') else 8, lean)
    s.rect(13 + lean, 28 + b, 27 + lean, 29 + b, 'trim', None, False)
    kibble(s, 19 + lean, 23 + b)
    aL, aR = p.get('aL', 12 + sw), p.get('aR', 12 - sw)
    hand = D.get('hand', 'skin')
    eL = arm(s, 13 + lean, 21 + b, aL, D.get('arm', 7), 'top', hand, side=-1, hs=D.get('hs', 2.2))
    eR = arm(s, 27 + lean, 21 + b, aR, D.get('arm', 7), 'top', hand, side=1, hs=D.get('hs', 2.2))
    cx, cy = head(s, p, b)
    if D.get('hairBack'): D['hairBack'](s, cx, cy, f, an)
    face(s, p, cx, cy)
    D['hat'](s, cx, cy, f, an, p)
    if D.get('fx'): D['fx'](s, p, f, an, eL, eR, cx, cy)

def P(**k): return k

# --- Brutus le Cogneur : costaud, bandeau, poings bandés ; charge et coup de poing
def brute_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 7, cy - 3), (cx - 6, cy - 6), (cx, cy - 8), (cx + 6, cy - 6), (cx + 7, cy - 3)], 'hair', ('hairD', None))
    s.rect(cx - 8, cy - 4, cx + 7, cy - 3, 'trim', None)
    t = [0, 1, 0, -1][f % 4]
    s.line([(cx - 8, cy - 4), (cx - 12, cy - 3 + t), (cx - 13, cy + t)], 'trim', ol=True, w=1)
    s.px([(cx - 3, cy - 2), (cx - 2, cy - 2), (cx + 1, cy - 2), (cx + 2, cy - 2)], 'hairD')
def brute_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk' and f == 2:
        s.px([(eR[0] + 3, eR[1] - 2), (eR[0] + 4, eR[1]), (eR[0] + 3, eR[1] + 2), (eR[0] + 5, eR[1] - 1)], 'trimL')
    if an == 'atk' and f == 3:
        for x in (6, 9, 31, 34):
            s.px([(x, 37), (x + 1, 36)], 'dust')
BRUTE = dict(hat=brute_hat, fx=brute_fx, hand='wrap', hs=3, arm=7)

# --- Pyra l'Incendiaire : cheveux de flammes, manteau ; boule de feu entre les mains
def pyra_hair(s, cx, cy, f, an, p):
    h = [0, 1, 2, 1][f % 4]
    pts = [(cx - 8, cy - 1), (cx - 9, cy - 7), (cx - 6, cy - 6), (cx - 6, cy - 12 - h), (cx - 2, cy - 8), (cx, cy - 14 + h), (cx + 2, cy - 8), (cx + 6, cy - 12 - h), (cx + 6, cy - 6), (cx + 9, cy - 7), (cx + 8, cy - 1), (cx + 5, cy - 5), (cx - 5, cy - 5)]
    s.poly(pts, 'hair', ('hairD', 'hairL'))
    s.px([(cx - 2, cy - 10 + h // 2), (cx + 3, cy - 9)], 'hairL')
def pyra_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk' and f in (1, 2):
        x, y = (eL[0] + eR[0]) / 2, min(eL[1], eR[1]) - 3
        s.ell(x, y, 3 + f, 3 + f, 'fire', ('trim', 'fireL'))
    if an == 'atk' and f == 3:
        s.px([(eR[0] + 2, eR[1]), (eR[0] + 4, eR[1] - 1), (eR[0] + 3, eR[1] + 2)], 'fireL')
PYRA = dict(hat=pyra_hair, fx=pyra_fx, coat=True, hand='glove')

# --- Toxine la Chimiste : blouse, lunettes sur le front ; lance une fiole
def toxi_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 8, cy + 3), (cx - 8, cy - 4), (cx - 4, cy - 8), (cx + 4, cy - 8), (cx + 8, cy - 4), (cx + 8, cy + 3), (cx + 6, cy - 3), (cx - 6, cy - 3)], 'hair', ('hairD', 'hairL'))
    s.rect(cx - 8, cy - 5, cx + 7, cy - 4, 'strap', None, False)
    for x in (cx - 5, cx + 2):
        s.ell(x + 1, cy - 5, 2.3, 2, 'lens', ('trim', 'w'))
def toxi_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk' and f < 2:
        s.ell(eR[0], eR[1] - 3, 2, 2.5, 'glass', ('trim', 'w')); s.px([(eR[0], eR[1] - 6)], 'strap')
    if an == 'atk' and f == 2:
        s.ell(eR[0] + 3, eR[1] - 7, 2, 2.5, 'glass', ('trim', 'w'))
        s.px([(eR[0] + 5, eR[1] - 10), (eR[0] + 6, eR[1] - 12)], 'trimL')
    if an != 'atk':
        s.ell(eR[0] + 1, eR[1] + 2, 1.8, 2.2, 'glass', ('trim', 'w'))
TOXI = dict(hat=toxi_hat, fx=toxi_fx, coat=True)

# --- Volt le Survolté : cheveux en pointes, casque-antenne ; lève la tige, étincelles
def volt_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 8, cy - 1), (cx - 10, cy - 6), (cx - 6, cy - 7), (cx - 6, cy - 11), (cx - 2, cy - 8), (cx + 1, cy - 12), (cx + 3, cy - 8), (cx + 7, cy - 11), (cx + 7, cy - 6), (cx + 10, cy - 5), (cx + 8, cy - 1), (cx + 5, cy - 5), (cx - 5, cy - 5)], 'hair', ('hairD', 'hairL'))
    s.rect(cx + 6, cy - 3, cx + 8, cy + 1, 'steel', None)
    s.line([(cx + 7, cy - 3), (cx + 8, cy - 9)], 'steel', w=1)
    s.px([(cx + 8, cy - 10)], 'trimL' if f % 2 else 'trim')
def volt_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk':
        s.line([(eR[0], eR[1]), (eR[0] + 1, eR[1] - 6)], 'steel', ol=True, w=1)
        if f >= 1:
            for k in range(f + 2):
                a = k * 1.7 + f
                x, y = eR[0] + 1 + math.cos(a) * (3 + f), eR[1] - 6 + math.sin(a) * (3 + f)
                s.px([(x, y), (x + 1, y - 1)], 'trimL')
        if f == 3:
            s.line([(eR[0] + 1, eR[1] - 7), (eR[0] + 3, eR[1] - 11), (eR[0] + 1, eR[1] - 13), (eR[0] + 3, eR[1] - 17)], 'trimL', w=1)
VOLT = dict(hat=volt_hat, fx=volt_fx, hand='glove')

# --- Givra la Glaciale : longs cheveux, couronne de glace ; bras écartés, éclats
def givra_back(s, p, b, f, an):
    s.poly([(12, 9 + b), (28, 9 + b), (30, 30 + b), (10, 30 + b)], 'hair', ('hairD', 'hairL'))
def givra_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 8, cy + 2), (cx - 8, cy - 4), (cx - 4, cy - 7), (cx + 4, cy - 7), (cx + 8, cy - 4), (cx + 8, cy + 2), (cx + 5, cy - 4), (cx - 5, cy - 4)], 'hair', ('hairD', 'hairL'))
    for x, h in ((-5, 3), (0, 5), (5, 3)):
        s.poly([(cx + x - 2, cy - 7), (cx + x, cy - 7 - h), (cx + x + 2, cy - 7)], 'ice', ('trim', 'w'))
def givra_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk' and f >= 1:
        for k in range(6):
            a = k * math.pi / 3 + f * .3
            r = 9 + f * 3
            x, y = 20 + math.cos(a) * r, 22 + math.sin(a) * r * .8
            s.px([(x, y), (x, y - 1), (x - 1, y)], 'ice')
    if an == 'atk' and f == 2:
        s.px([(cx, cy - 13), (cx - 1, cy - 12), (cx + 1, cy - 12)], 'w')
GIVRA = dict(hat=givra_hat, fx=givra_fx, back=givra_back, coat=True)

# --- Spectra l'Ombre : grande capuche, visage dans l'ombre ; se dissout puis réapparaît
def spectra_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 9, cy + 6), (cx - 9, cy - 3), (cx - 6, cy - 9), (cx, cy - 12), (cx + 6, cy - 9), (cx + 9, cy - 3), (cx + 9, cy + 6), (cx + 6, cy + 1), (cx + 6, cy - 4), (cx - 6, cy - 4), (cx - 6, cy + 1)], 'hood', ('hoodD', 'hoodL'))
    s.ell(cx, cy + 1, 5.5, 5, 'shadow', None, False)
    s.px([(cx - 3, cy), (cx - 2, cy), (cx + 2, cy), (cx + 3, cy)], 'glow')
def spectra_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk':
        keep = [1, .6, .3, .75][f]
        import random
        R = random.Random(7 + f)
        for y in range(W):
            for x in range(W):
                if s.g[y][x] is not None and R.random() > keep:
                    s.g[y][x] = None
        if f in (1, 2):
            for k in range(5):
                s.px([(R.randint(8, 32), R.randint(4, 36))], 'glow')
SPECTRA = dict(hat=spectra_hat, fx=spectra_fx, coat=True, hand='hood')

# --- Bombix le Dynamiteur : casque de mineur à lampe, salopette ; allume et lance une bombe
def bombix_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 9, cy - 2), (cx - 8, cy - 7), (cx - 4, cy - 10), (cx + 4, cy - 10), (cx + 8, cy - 7), (cx + 9, cy - 2)], 'helmet', ('helmetD', 'helmetL'))
    s.rect(cx - 10, cy - 3, cx + 9, cy - 2, 'helmetD', None)
    s.ell(cx, cy - 7, 2, 2, 'lamp', ('helmetD', 'w'))
def bombix_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk':
        bx, by = (eR[0] + 1, eR[1] - 3) if f < 3 else (eR[0] + 4, eR[1] - 8)
        s.ell(bx, by, 3, 3, 'bomb', ('o', 'steel'))
        s.line([(bx + 1, by - 3), (bx + 2, by - 5)], 'wood', w=1)
        if f >= 1:
            s.px([(bx + 3, by - 6), (bx + 2, by - 7), (bx + 4, by - 5)], 'trimL')
    else:
        s.ell(eR[0] + 1, eR[1] + 2, 2.2, 2.2, 'bomb', ('o', 'steel'))
BOMBIX = dict(hat=bombix_hat, fx=bombix_fx, hand='glove')

# --- Croc le Maître-chien : capuche à oreilles, sifflet ; siffle et pointe la meute
def croc_hat(s, cx, cy, f, an, p):
    for sx in (-1, 1):
        s.poly([(cx + sx * 3, cy - 6), (cx + sx * 9, cy - 13), (cx + sx * 8, cy - 3)], 'hood', ('hoodD', 'hoodL'))
        s.px([(cx + sx * 7, cy - 9), (cx + sx * 7, cy - 8)], 'inner')
    s.poly([(cx - 8, cy + 3), (cx - 8, cy - 4), (cx - 4, cy - 8), (cx + 4, cy - 8), (cx + 8, cy - 4), (cx + 8, cy + 3), (cx + 6, cy - 3), (cx - 6, cy - 3)], 'hood', ('hoodD', 'hoodL'))
def croc_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk' and f in (1, 2):
        s.rect(cx - 1, cy + 4, cx + 2, cy + 5, 'steel', None)
        for k in range(f):
            s.px([(cx + 6 + k * 2, cy + 2 - k), (cx + 6 + k * 2, cy + 6 + k)], 'w')
    if an == 'atk' and f == 3:
        s.px([(eR[0] + 3, eR[1]), (eR[0] + 5, eR[1])], 'trimL')
    s.px([(cx - 1, cy + 9), (cx, cy + 10)], 'steel')
CROC = dict(hat=croc_hat, fx=croc_fx)

# --- Le Grand Croquetteur : grand manteau royal, couronne dorée, sceptre ; lève le sceptre
def chef_back(s, p, b, f, an):
    fl = 1 if an == 'atk' and f in (1, 2) else 0
    s.poly([(12, 19 + b), (28, 19 + b), (31 + fl * 3, 37), (9 - fl * 3, 37)], 'cape', ('capeD', 'capeL'))
def chef_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 7, cy - 2), (cx - 6, cy - 6), (cx + 6, cy - 6), (cx + 7, cy - 2)], 'hair', ('hairD', None))
    for x, h in ((-6, 3), (-3, 5), (0, 7), (3, 5), (6, 3)):
        s.poly([(cx + x - 1.5, cy - 6), (cx + x, cy - 6 - h), (cx + x + 1.5, cy - 6)], 'trim', ('trimD', 'trimL'))
    s.rect(cx - 7, cy - 7, cx + 6, cy - 6, 'trim', ('trimD', None))
    s.px([(cx, cy - 7)], 'gem')
def chef_fx(s, p, f, an, eL, eR, cx, cy):
    up = an == 'atk' and f in (1, 2)
    top = (eR[0] + 1, eR[1] - (9 if up else 6))
    s.line([(eR[0], eR[1] + (2 if not up else 0)), top], 'trimD', ol=True, w=1)
    s.ell(top[0], top[1] - 1, 2.2, 2.2, 'gem', ('trimD', 'w'))
    if up:
        for k in range(6):
            a = k * math.pi / 3 + f
            s.px([(top[0] + math.cos(a) * 4, top[1] - 1 + math.sin(a) * 4)], 'trimL')
CHEF = dict(hat=chef_hat, fx=chef_fx, back=chef_back, coat=True, hand='glove')

# --- sbire de la Team Croquette
def grunt_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 8, cy - 2), (cx - 7, cy - 7), (cx, cy - 9), (cx + 7, cy - 7), (cx + 8, cy - 2)], 'top', ('topD', 'topL'))
    s.rect(cx - 1, cy - 4, cx + 11, cy - 3, 'topD', None)
    kibble(s, cx - 2, cy - 7)
def grunt_fx(s, p, f, an, eL, eR, cx, cy):
    if an == 'atk' and f >= 2:
        s.px([(eR[0] + 3, eR[1]), (eR[0] + 4, eR[1] - 1)], 'trimL')
GRUNT = dict(hat=grunt_hat, fx=grunt_fx)

def ATK(pp):
    return [dict(p) for p in pp]
ATKS = {
 'brute': ATK([P(b=1, lean=-1, aL=150, aR=150, mouth='grit', eye='angry'), P(b=0, lean=1, aL=60, aR=120, mouth='grit', eye='angry'), P(b=0, lean=2, aL=30, aR=95, mouth='o', eye='angry'), P(b=1, lean=0, aL=10, aR=10, mouth='grit', eye='angry')]),
 'pyra': ATK([P(aL=100, aR=100, mouth='grin'), P(aL=140, aR=140, mouth='grin', eye='angry'), P(b=1, aL=165, aR=165, mouth='o', eye='angry'), P(lean=1, aL=40, aR=95, mouth='grin')]),
 'toxi': ATK([P(aR=60, mouth='grin'), P(lean=-1, aR=165, mouth='grin'), P(lean=1, aR=110, mouth='o'), P(aR=40, mouth='grin')]),
 'volt': ATK([P(aR=120, mouth='grin'), P(aR=170, mouth='grin', eye='angry'), P(b=1, aR=175, mouth='o', eye='angry'), P(aR=175, mouth='grin', eye='angry')]),
 'givra': ATK([P(aL=60, aR=60), P(aL=110, aR=110, eye='angry'), P(aL=125, aR=125, mouth='o', eye='angry'), P(aL=90, aR=90)]),
 'spectra': ATK([P(aL=40, aR=40), P(aL=60, aR=60), P(aL=80, aR=80), P(aL=30, aR=30)]),
 'bombix': ATK([P(aR=70, mouth='grin'), P(aR=90, mouth='grin'), P(lean=-1, aR=165, mouth='grin', eye='angry'), P(lean=1, aR=110, mouth='o')]),
 'croc': ATK([P(aR=120), P(aR=165, mouth='none', eye='line'), P(aR=165, mouth='none', eye='line'), P(lean=1, aR=95, mouth='grin', eye='angry')]),
 'chef': ATK([P(aR=60, mouth='grin'), P(aR=150, mouth='grin', eye='angry'), P(b=1, aR=165, mouth='o', eye='angry'), P(aR=90, mouth='grin')]),
 'grunt': ATK([P(aR=70), P(aR=110, eye='angry'), P(lean=1, aR=95, mouth='o'), P(aR=40)]),
}
TPAL = {
 'brute': dict(BASE, top='#3a2a24', topD='#241814', topL='#5a4234', trim='#e0703a', trimL='#ffb070', hair='#2a1a14', hairD='#120a06', pants='#2a2230', pantsD='#1a1420', shoe='#1a1420', wrap='#f0e8dc', dust='#c8a070'),
 'pyra': dict(BASE, top='#6a2020', topD='#40141c', topL='#8a3030', trim='#ff9f43', hair='#ff7a3d', hairD='#c83a1a', hairL='#ffe066', pants='#2a1a1a', pantsD='#1a1010', shoe='#1a1010', glove='#3a1a14', fire='#ff7a3d', fireL='#fff0a0'),
 'toxi': dict(BASE, top='#e8e0f0', topD='#b0a0c8', topL='#ffffff', trim='#7a3aa8', trimL='#c87aff', hair='#5a2a7a', hairD='#3a1650', hairL='#8a4aa8', strap='#2a1c34', lens='#d8b8ff', glass='#9af0a0', pants='#2a1c34', pantsD='#1a1024', shoe='#1a1024'),
 'volt': dict(BASE, top='#262a3a', topD='#161a26', topL='#3a4058', trim='#ffd23f', trimL='#fff6a0', hair='#3a3a4a', hairD='#22222e', hairL='#ffd23f', steel='#a8b4c4', pants='#1e2230', pantsD='#12141e', shoe='#12141e', glove='#ffd23f'),
 'givra': dict(BASE, top='#1e3a5a', topD='#142640', topL='#2e5a8a', trim='#4a90b8', hair='#bfe8ff', hairD='#7ab8d8', hairL='#ffffff', ice='#bdefff', pants='#142640', pantsD='#0e1a2e', shoe='#0e1a2e', skin='#f4dcd0', skinD='#c8a8a0'),
 'spectra': dict(BASE, top='#2a1f44', topD='#1a1430', topL='#3e2e66', trim='#9a7aff', hood='#2a1f44', hoodD='#1a1430', hoodL='#4a3a78', shadow='#0e0a18', glow='#c8a8ff', pants='#1a1430', pantsD='#100c20', shoe='#100c20'),
 'bombix': dict(BASE, top='#7a5a34', topD='#4a3418', topL='#a07a48', trim='#e0524a', trimL='#fff0a0', helmet='#e8c040', helmetD='#a07a18', helmetL='#fff0a0', lamp='#fff6c0', bomb='#2a2a34', steel='#8a8a9a', wood='#8a6a3a', pants='#3a4a6a', pantsD='#26324a', shoe='#2a1a10', glove='#6a4a2a'),
 'croc': dict(BASE, top='#5a4430', topD='#3a2a1c', topL='#7a5e44', trim='#c8a060', trimL='#fff0c0', hood='#c8a060', hoodD='#8a6a3a', hoodL='#e8d0a0', inner='#e0a0a0', steel='#c8c8d8', pants='#2e2418', pantsD='#1e160e', shoe='#1e160e'),
 'chef': dict(BASE, top='#1a0f1c', topD='#0e0810', topL='#3a1f3a', trim='#f2c14e', trimD='#a07a18', trimL='#fff0a0', hair='#2a1a2a', hairD='#120a12', cape='#5a1838', capeD='#3a0e24', capeL='#8a2a54', gem='#ff4d6a', pants='#1a0f1c', pantsD='#0e0810', shoe='#0e0810', glove='#2a1a2a'),
 'grunt': dict(BASE, top='#4a3478', topD='#2e2050', topL='#6a4ea0', trim='#b07a3c', trimL='#fff0a0', pants='#2b2340', pantsD='#1b1530', shoe='#1b1530', hair='#3a2a20', hairD='#1a120a'),
}
TDEF = {'brute': BRUTE, 'pyra': PYRA, 'toxi': TOXI, 'volt': VOLT, 'givra': GIVRA, 'spectra': SPECTRA, 'bombix': BOMBIX, 'croc': CROC, 'chef': CHEF, 'grunt': GRUNT}

def cape(s, p, an, f):
    b = p.get('b', 0); fl = [0, 1, 2, 1][f]
    s.poly([(12, 19 + b), (28, 19 + b), (31 + fl, 37), (20, 35), (9 - fl, 37)], 'cape', ('capeD', 'capeL'))
CAPE_PAL = dict(o='#15101c', cape='#a0303a', capeD='#6a1a24', capeL='#d04a50')

def build():
    out = {}
    for k, (fn, pal) in MERCHANTS.items():
        out[k] = {'pal': list(pal.values()), 'A': frames(fn, pal, {'idle': IDLE})}
    for k, D in TDEF.items():
        pal = TPAL[k]
        fn = lambda s, p, an, f, D=D: trainer(s, p, an, f, D)
        A = frames(fn, pal, {'idle': IDLE, 'walk': WALK, 'hurt': HURT, 'atk': ATKS[k]})
        out[k] = {'pal': list(pal.values()), 'A': A}
    out['cape'] = {'pal': list(CAPE_PAL.values()), 'A': frames(cape, CAPE_PAL, {'idle': IDLE, 'walk': WALK, 'hurt': HURT, 'atk': IDLE})}
    return out

def sheet(out, path, k=3):
    from PIL import Image, ImageDraw
    def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
    rows = list(out.items()); cw = W * k + 4
    im = Image.new('RGB', (110 + cw * 14, (W * k + 6) * len(rows)), (40, 32, 56)); dr = ImageDraw.Draw(im)
    for r, (name, D) in enumerate(rows):
        y = r * (W * k + 6); dr.text((4, y + 50), name, fill=(230, 220, 245)); c = 0
        for an in ('idle', 'walk', 'hurt', 'atk'):
            for d in D['A'].get(an, []):
                t = Image.new('RGBA', (W, W), (0, 0, 0, 0))
                for i, ch in enumerate(d):
                    if ch != '.': t.putpixel((i % W, i // W), hexrgb(D['pal'][DIG.index(ch)]) + (255,))
                t = t.resize((W * k, W * k), Image.NEAREST); x = 110 + c * cw
                dr.rectangle([x, y, x + W * k, y + W * k], fill=(56, 44, 74)); im.paste(t, (x, y), t); c += 1
    im.save(path)

if __name__ == '__main__':
    out = build()
    sheet(out, '/tmp/humains.png')
    js = '/* Capture Donjon — data/humains.js (généré par outils/humains.py, ne pas modifier à la main) */\nconst HUMS=' + json.dumps(out, separators=(',', ':')) + ';\n'
    open('../data/humains.js', 'w').write(js)
    print('ok', len(js), sorted(out))
