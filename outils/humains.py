"""Capture Donjon — outils/humains.py
Personnages humains en pixel art 64×64, proportions réalistes (tête ≈ 1/5 de la hauteur, cou, épaules,
bras et jambes articulés), ombrage en volume (lumière en haut à gauche), visages détaillés.
Marchands : attente (4 images). Dresseurs : idle (4), walk (4), hurt (2), atk (4, propre à chacun). Cape d'admin à part.
Usage (depuis outils/) : python3 humains.py  → ../data/humains.js (compressé RLE) et /tmp/humains.png"""
import math, json, random
import pixel
pixel.W = 64
from pixel import Spr as _Spr
W = 64
DIG = '0123456789abcdefghijklmnopqrstuv'
class Spr(_Spr):
    def __init__(self, pal):
        self.names = list(pal.keys()); assert len(self.names) <= 32, len(self.names)
        self.pal = [pal[n] for n in self.names]; self.g = [[None] * W for _ in range(W)]
    def data(self):
        return ''.join('.' if v is None else DIG[v] for row in self.g for v in row)
    def has(self, n): return n in self.names

def rle(d):
    out = []; i = 0
    while i < len(d):
        j = i
        while j < len(d) and d[j] == d[i]: j += 1
        n = j - i
        out.append(d[i] + '~' + format(n, 'x') + '~' if n > 4 else d[i] * n); i = j
    return ''.join(out)

SH = (.32, .4)   # ombrage plus généreux que celui des créatures

# ---------- squelette ----------
def limb(s, x0, y0, a1, L1, a2, L2, col, w1=3, w2=3, side=1, hand='skin', hr=1.7, colD=None):
    """bras en deux segments ; a1 depuis la verticale (vers l'extérieur > 0), a2 = pliure du coude"""
    r1 = math.radians(a1); x1, y1 = x0 + side * math.sin(r1) * L1, y0 + math.cos(r1) * L1
    r2 = math.radians(a1 - a2); x2, y2 = x1 + side * math.sin(r2) * L2, y1 + math.cos(r2) * L2
    s.line([(x0, y0), (x1, y1)], col, ol=True, w=w1)
    s.line([(x1, y1), (x2, y2)], colD or col, ol=True, w=w2)
    if hand: s.ell(x2, y2 + .5, hr, hr + .2, hand, (hand + 'D' if s.has(hand + 'D') else None, None))
    return (x1, y1), (x2, y2)

def legs(s, p, b, pants='pants', boot='boot'):
    lift = (p.get('lL', 0), p.get('lR', 0))
    for k, side in enumerate((-1, 1)):
        l = lift[k]; hx = 32 + side * 3; top = 37 + b
        s.poly([(hx - 3, top), (hx + 2, top), (hx + 2, 50 - l), (hx + 1, 56 - l), (hx - 2, 56 - l), (hx - 3, 50 - l)], pants, (pants + 'D', pants + 'L'), sh=SH)
        s.poly([(hx - 3, 53 - l), (hx + 2, 53 - l), (hx + 3 if side > 0 else hx + 2, 60 - l), (hx - 3 if side > 0 else hx - 4, 60 - l)], boot, (boot + 'D', boot + 'L'), sh=SH)

def torso(s, b, top, wide=0, low=38, lean=0):
    w = 8 + wide
    pts = [(32 - w + lean, 20 + b), (32 + w + lean, 20 + b), (32 + w - 1 + lean, 25 + b), (32 + 6 + lean, low + b), (32 - 6 + lean, low + b), (32 - w + 1 + lean, 25 + b)]
    s.poly(pts, top, (top + 'D', top + 'L'), sh=SH)

def neck(s, b, lean=0):
    s.rect(30 + lean, 17 + b, 33 + lean, 20 + b, 'skin', ('skinD', None))

def head(s, p, b):
    lean = p.get('lean', 0); cx, cy = 32 + lean, 11 + b
    s.ell(cx, cy, 5.2, 6.4, 'skin', ('skinD', 'skinL'), sh=(.45, .45))
    s.px([(cx - 6, cy), (cx + 5, cy)], 'skinD')
    return cx, cy

def face(s, p, cx, cy, eye='iris', brow='hairD'):
    st = p.get('eye', 'open'); ey = cy
    L, R = cx - 3, cx + 2
    if st == 'x':
        for x in (L, R):
            s.px([(x - 1, ey - 1), (x + 1, ey + 1), (x, ey), (x + 1, ey - 1), (x - 1, ey + 1)], 'o')
    elif st == 'shut':
        s.px([(L - 1, ey), (L, ey), (R, ey), (R + 1, ey)], 'o' if not p.get('shadow') else 'shadow')
    elif st == 'glow':
        s.px([(L - 1, ey), (L, ey), (R, ey), (R + 1, ey)], 'glow')
    else:
        for x in (L, R):
            s.px([(x - 1, ey), (x, ey)], 'w'); s.px([(x, ey)], eye); s.px([(x - 1, ey + 1), (x, ey + 1)], 'skinD')
        s.px([(L - 1, ey - 1), (L, ey - 1), (R, ey - 1), (R + 1, ey - 1)], 'o')
    if st != 'glow' and not p.get('shadow'):
        if st == 'angry':
            s.px([(L - 1, ey - 3), (L, ey - 2), (L + 1, ey - 2), (R - 1, ey - 2), (R, ey - 2), (R + 1, ey - 3)], brow)
        else:
            s.px([(L - 1, ey - 3), (L, ey - 3), (L + 1, ey - 3), (R - 1, ey - 3), (R, ey - 3), (R + 1, ey - 3)], brow)
        s.px([(cx, ey + 2), (cx, ey + 3)], 'skinD')
    m = p.get('mouth', 'n'); my = cy + 4
    if m == 'o': s.px([(cx - 1, my), (cx, my), (cx - 1, my + 1), (cx, my + 1)], 'mouth')
    elif m == 'grin': s.px([(cx - 2, my - 1), (cx - 1, my), (cx, my), (cx + 1, my - 1)], 'mouth'); s.px([(cx - 1, my - 1), (cx, my - 1)], 'w')
    elif m == 'grit': s.px([(x, my) for x in range(cx - 2, cx + 2)], 'w'); s.px([(cx - 3, my), (cx + 2, my)], 'mouth')
    elif m != 'none': s.px([(cx - 1, my), (cx, my)], 'mouth')

def kibble(s, x, y):
    s.ell(x, y, 2.2, 1.8, 'kib', ('kibD', None))

IDLE = [dict(b=0), dict(b=0), dict(b=1), dict(b=1, eye='shut')]
WALK = [dict(b=0, lL=0, lR=3, sw=18), dict(b=1, sw=0), dict(b=0, lL=3, lR=0, sw=-18), dict(b=1, sw=0)]
HURT = [dict(b=0, lean=-2, eye='x', mouth='o', aL=60, aR=60, eL=40, eR=40), dict(b=1, lean=-1, eye='shut', mouth='o', aL=30, aR=30)]

BASE = {'o': '#140e18', 'w': '#f4f0ea', 'iris': '#2a1e30', 'skin': '#e8b896', 'skinD': '#b8806a', 'skinL': '#f8d8c0', 'mouth': '#8a3a3a', 'kib': '#b07a3c', 'kibD': '#6e4520'}

# ---------- dresseur générique ----------
def trainer(s, p, an, f, D):
    b = p.get('b', 0); lean = p.get('lean', 0); sw = p.get('sw', 0)
    if D.get('back'): D['back'](s, p, b, f, an)
    if D.get('skirt'): D['skirt'](s, p, b, f, an)
    else: legs(s, p, b)
    torso(s, b, 'top', D.get('wide', 0), D.get('low', 38), lean)
    if D.get('chest'): D['chest'](s, p, b, f, an, lean)
    aL, aR = p.get('aL', 10 + sw * .5), p.get('aR', 10 - sw * .5)
    eL, eR = p.get('eL', 15), p.get('eR', 15)
    sx = 8 + D.get('wide', 0)
    arm_col = D.get('arm', 'top'); fore = D.get('fore', arm_col); hand = D.get('hand', 'skin')
    _, hL = limb(s, 32 - sx + 1 + lean, 22 + b, aL, 9, eL, 9, arm_col, 4, 3, -1, hand, colD=fore)
    _, hR = limb(s, 32 + sx - 1 + lean, 22 + b, aR, 9, eR, 9, arm_col, 4, 3, 1, hand, colD=fore)
    neck(s, b, lean)
    if D.get('collar'): D['collar'](s, b, lean)
    cx, cy = head(s, p, b)
    face(s, p, cx, cy)
    D['hat'](s, cx, cy, f, an, p)
    if D.get('fx'): D['fx'](s, p, f, an, hL, hR, cx, cy, b)

P = lambda **k: k

# ----- Brutus : carrure massive, débardeur, bras nus bandés, bandeau à pans
def b_chest(s, p, b, f, an, lean):
    s.poly([(27 + lean, 20 + b), (37 + lean, 20 + b), (36 + lean, 25 + b), (28 + lean, 25 + b)], 'skin', ('skinD', None), sh=SH)
    s.rect(25 + lean, 34 + b, 39 + lean, 36 + b, 'trim', ('trimD', 'trimL'))
    kibble(s, 32 + lean, 30 + b)
def b_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 5, cy - 3), (cx - 5, cy - 6), (cx - 2, cy - 7), (cx + 3, cy - 7), (cx + 5, cy - 5), (cx + 5, cy - 3)], 'hair', ('hairD', None))
    s.rect(cx - 6, cy - 4, cx + 5, cy - 3, 'trim', ('trimD', 'trimL'))
    t = [0, 1, 2, 1][f % 4]
    s.line([(cx - 6, cy - 3), (cx - 10, cy - 1 + t), (cx - 12, cy + 3 + t)], 'trim', ol=True, w=2)
    s.px([(cx - 4, cy + 4), (cx - 3, cy + 5), (cx + 2, cy + 5), (cx + 3, cy + 4)], 'skinD')
def b_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk' and f == 2:
        s.px([(hR[0] + 3, hR[1] - 3), (hR[0] + 5, hR[1]), (hR[0] + 3, hR[1] + 3), (hR[0] + 6, hR[1] - 2)], 'trimL')
    if an == 'atk' and f == 3:
        for x in (14, 19, 45, 50): s.px([(x, 61), (x + 1, 60), (x + 2, 61)], 'dust')
BRUTE = dict(hat=b_hat, chest=b_chest, fx=b_fx, wide=3, arm='skin', fore='wrap', hand='wrap')

# ----- Pyra : chevelure de flammes, long manteau à col haut
def py_back(s, p, b, f, an):
    s.poly([(24, 22 + b), (40, 22 + b), (43, 52), (34, 50), (30, 50), (21, 52)], 'top', ('topD', 'topL'), sh=SH)
def py_chest(s, p, b, f, an, lean):
    s.line([(32 + lean, 21 + b), (32 + lean, 38 + b)], 'trim', w=1)
    s.rect(26 + lean, 32 + b, 38 + lean, 33 + b, 'trimD', None, False)
    kibble(s, 35 + lean, 25 + b)
def py_collar(s, b, lean):
    s.poly([(27 + lean, 16 + b), (37 + lean, 16 + b), (38 + lean, 21 + b), (26 + lean, 21 + b)], 'top', ('topD', 'topL'))
def py_hat(s, cx, cy, f, an, p):
    h = [0, 1, 2, 1][f % 4]
    pts = [(cx - 6, cy + 2), (cx - 8, cy - 4), (cx - 6, cy - 4), (cx - 7, cy - 10 - h), (cx - 3, cy - 7), (cx - 1, cy - 14 + h), (cx + 1, cy - 8), (cx + 4, cy - 13 - h), (cx + 5, cy - 7), (cx + 8, cy - 9 + h), (cx + 7, cy - 3), (cx + 6, cy + 2), (cx + 5, cy - 4), (cx - 5, cy - 4)]
    s.poly(pts, 'hair', ('hairD', 'hairL'), sh=(.2, .3))
    s.px([(cx - 1, cy - 11 + h), (cx + 4, cy - 10 - h // 2), (cx - 6, cy - 7 - h)], 'hairL')
def py_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk' and f in (1, 2):
        x, y = (hL[0] + hR[0]) / 2, min(hL[1], hR[1]) - 4
        s.ell(x, y, 3 + f * 1.5, 3 + f * 1.5, 'fire', ('trim', 'fireL'))
        s.px([(x - 1, y - 1), (x, y - 2)], 'w')
    if an == 'atk' and f == 3:
        s.px([(hR[0] + 3, hR[1]), (hR[0] + 5, hR[1] - 2), (hR[0] + 4, hR[1] + 2), (hR[0] + 7, hR[1])], 'fireL')
PYRA = dict(hat=py_hat, back=py_back, chest=py_chest, collar=py_collar, fx=py_fx, hand='glove')

# ----- Toxine : blouse de labo, cheveux au carré, lunettes relevées, gants
def tx_back(s, p, b, f, an):
    s.poly([(24, 22 + b), (40, 22 + b), (42, 52), (22, 52)], 'top', ('topD', 'topL'), sh=SH)
def tx_chest(s, p, b, f, an, lean):
    s.poly([(29 + lean, 20 + b), (35 + lean, 20 + b), (32 + lean, 27 + b)], 'shirt', None)
    s.rect(34 + lean, 30 + b, 37 + lean, 33 + b, 'topD', None)
    s.px([(35 + lean, 29 + b)], 'pen')
    kibble(s, 28 + lean, 27 + b)
def tx_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 6, cy + 5), (cx - 6, cy - 3), (cx - 3, cy - 7), (cx + 3, cy - 7), (cx + 6, cy - 3), (cx + 6, cy + 5), (cx + 4, cy - 2), (cx - 4, cy - 2)], 'hair', ('hairD', 'hairL'), sh=SH)
    s.rect(cx - 6, cy - 4, cx + 5, cy - 4, 'strap', None, False)
    for x in (cx - 3, cx + 2): s.ell(x, cy - 5, 1.8, 1.6, 'lens', ('trim', 'w'))
def tx_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk' and f < 2: s.ell(hR[0], hR[1] - 4, 2, 2.6, 'glass', ('trim', 'w')); s.px([(hR[0], hR[1] - 7)], 'strap')
    elif an == 'atk' and f == 2:
        s.ell(hR[0] + 4, hR[1] - 9, 2, 2.6, 'glass', ('trim', 'w')); s.px([(hR[0] + 6, hR[1] - 13), (hR[0] + 7, hR[1] - 15)], 'trimL')
    elif an != 'atk': s.ell(hR[0] + 1, hR[1] + 3, 1.8, 2.4, 'glass', ('trim', 'w'))
TOXI = dict(hat=tx_hat, back=tx_back, chest=tx_chest, fx=tx_fx, hand='glove')

# ----- Volt : cheveux en pointes à mèches jaunes, casque-antenne, combinaison à éclairs
def vo_chest(s, p, b, f, an, lean):
    s.line([(28 + lean, 21 + b), (31 + lean, 27 + b), (29 + lean, 28 + b), (33 + lean, 36 + b)], 'trim', w=1)
    s.rect(25 + lean, 34 + b, 39 + lean, 35 + b, 'trimD', None, False)
    kibble(s, 36 + lean, 25 + b)
def vo_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 6, cy - 1), (cx - 9, cy - 5), (cx - 5, cy - 6), (cx - 6, cy - 11), (cx - 2, cy - 8), (cx, cy - 13), (cx + 2, cy - 8), (cx + 6, cy - 12), (cx + 5, cy - 6), (cx + 9, cy - 5), (cx + 6, cy - 1), (cx + 4, cy - 4), (cx - 4, cy - 4)], 'hair', ('hairD', 'hairL'), sh=SH)
    s.px([(cx - 6, cy - 10), (cx, cy - 12), (cx + 5, cy - 11)], 'trim')
    s.rect(cx + 5, cy - 2, cx + 7, cy + 2, 'steel', ('steelD', None))
    s.line([(cx + 6, cy - 2), (cx + 8, cy - 10)], 'steelD', w=1); s.px([(cx + 8, cy - 11)], 'trimL' if f % 2 else 'trim')
def vo_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk':
        s.line([(hR[0], hR[1]), (hR[0] + 1, hR[1] - 8)], 'steel', ol=True, w=1)
        for k in range(f * 2):
            a = k * 1.3 + f; r = 3 + f * 1.5
            s.px([(hR[0] + 1 + math.cos(a) * r, hR[1] - 8 + math.sin(a) * r)], 'trimL')
        if f == 3: s.line([(hR[0] + 1, hR[1] - 9), (hR[0] + 4, hR[1] - 14), (hR[0] + 1, hR[1] - 17), (hR[0] + 4, hR[1] - 23)], 'trimL', w=1)
VOLT = dict(hat=vo_hat, chest=vo_chest, fx=vo_fx, hand='glove')

# ----- Givra : longue chevelure argentée, couronne de glace, robe longue
def gv_back(s, p, b, f, an):
    s.poly([(25, 6 + b), (39, 6 + b), (42, 40 + b), (36, 44 + b), (28, 44 + b), (22, 40 + b)], 'hair', ('hairD', 'hairL'), sh=SH)
def gv_skirt(s, p, b, f, an):
    w = [0, 1, 0, -1][f % 4] if an == 'walk' else 0
    s.poly([(26, 36 + b), (38, 36 + b), (44 + w, 60), (20 + w, 60)], 'top', ('topD', 'topL'), sh=SH)
    s.line([(22 + w, 59), (42 + w, 59)], 'trim', w=1)
def gv_chest(s, p, b, f, an, lean):
    s.poly([(28 + lean, 20 + b), (36 + lean, 20 + b), (32 + lean, 26 + b)], 'trim', ('trimD', None))
    kibble(s, 32 + lean, 31 + b)
def gv_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 6, cy + 3), (cx - 6, cy - 3), (cx - 3, cy - 7), (cx + 3, cy - 7), (cx + 6, cy - 3), (cx + 6, cy + 3), (cx + 4, cy - 3), (cx - 4, cy - 3)], 'hair', ('hairD', 'hairL'), sh=SH)
    for x, h in ((-4, 3), (0, 6), (4, 3)):
        s.poly([(cx + x - 1.6, cy - 7), (cx + x, cy - 7 - h), (cx + x + 1.6, cy - 7)], 'ice', ('trim', 'w'))
def gv_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk' and f >= 1:
        for k in range(7):
            a = k * math.pi * 2 / 7 + f * .3; r = 12 + f * 4
            x, y = 32 + math.cos(a) * r, 32 + math.sin(a) * r * .75
            s.px([(x, y), (x, y - 1), (x - 1, y), (x + 1, y), (x, y + 1)], 'ice'); s.px([(x, y)], 'w')
GIVRA = dict(hat=gv_hat, back=gv_back, skirt=gv_skirt, chest=gv_chest, fx=gv_fx)

# ----- Spectra : grande cape à capuche, visage d'ombre, bas déchiqueté
def sp_skirt(s, p, b, f, an):
    pts = [(25, 34 + b), (39, 34 + b), (44, 56)]
    for k in range(7): pts.append((44 - k * 4, 60 - (k % 2) * 4 + ((f + k) % 2)))
    pts.append((20, 56))
    s.poly(pts, 'top', ('topD', 'topL'), sh=SH)
def sp_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 8, cy + 8), (cx - 8, cy - 2), (cx - 5, cy - 8), (cx, cy - 11), (cx + 5, cy - 8), (cx + 8, cy - 2), (cx + 8, cy + 8), (cx + 5, cy + 3), (cx + 5, cy - 3), (cx - 5, cy - 3), (cx - 5, cy + 3)], 'hood', ('hoodD', 'hoodL'), sh=SH)
    s.ell(cx, cy + 1, 4.6, 5, 'shadow', None, False)
    face(s, {'eye': 'glow', 'mouth': 'none'}, cx, cy)
def sp_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk':
        keep = [1, .55, .25, .7][f]; R = random.Random(7 + f)
        for y in range(W):
            for x in range(W):
                if s.g[y][x] is not None and R.random() > keep: s.g[y][x] = None
        if f in (1, 2):
            for k in range(10): s.px([(R.randint(14, 50), R.randint(6, 58))], 'glow')
SPECTRA = dict(hat=sp_hat, skirt=sp_skirt, fx=sp_fx, hand='hood')

# ----- Bombix : casque de mineur à lampe, salopette à bretelles, ceinture de bombes
def bo_chest(s, p, b, f, an, lean):
    s.poly([(27 + lean, 27 + b), (37 + lean, 27 + b), (38 + lean, 38 + b), (26 + lean, 38 + b)], 'pants', ('pantsD', 'pantsL'), sh=SH)
    for x in (28, 36): s.line([(x + lean, 21 + b), (x + lean, 27 + b)], 'pants', w=1); s.px([(x + lean, 27 + b)], 'steel')
    s.rect(25 + lean, 35 + b, 39 + lean, 36 + b, 'belt', None)
    for x in (27, 31, 35): s.ell(x + lean, 37 + b, 1.4, 1.4, 'bomb', None)
    kibble(s, 32 + lean, 31 + b)
def bo_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 7, cy - 2), (cx - 6, cy - 6), (cx - 3, cy - 8), (cx + 3, cy - 8), (cx + 6, cy - 6), (cx + 7, cy - 2)], 'helmet', ('helmetD', 'helmetL'), sh=SH)
    s.rect(cx - 8, cy - 3, cx + 7, cy - 2, 'helmetD', None)
    s.ell(cx, cy - 6, 1.6, 1.6, 'lamp', ('helmetD', 'w'))
    s.px([(cx - 4, cy + 5), (cx - 3, cy + 6), (cx + 2, cy + 6), (cx + 3, cy + 5)], 'hair')
def bo_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk':
        bx, by = (hR[0] + 1, hR[1] - 4) if f < 3 else (hR[0] + 6, hR[1] - 10)
        s.ell(bx, by, 3, 3, 'bomb', ('o', 'steel')); s.line([(bx + 1, by - 3), (bx + 2, by - 5)], 'belt', w=1)
        if f >= 1: s.px([(bx + 3, by - 6), (bx + 2, by - 7), (bx + 4, by - 5)], 'trimL')
BOMBIX = dict(hat=bo_hat, chest=bo_chest, fx=bo_fx, hand='glove')

# ----- Croc : capuche à oreilles de chien, gilet de cuir, foulard, sifflet
def cr_chest(s, p, b, f, an, lean):
    s.poly([(27 + lean, 20 + b), (37 + lean, 20 + b), (36 + lean, 25 + b), (28 + lean, 25 + b)], 'scarf', ('scarfD', None))
    s.line([(32 + lean, 25 + b), (32 + lean, 38 + b)], 'topD', w=1)
    s.px([(31 + lean, 26 + b), (31 + lean, 27 + b)], 'steel')
    kibble(s, 36 + lean, 30 + b)
def cr_hat(s, cx, cy, f, an, p):
    for sx in (-1, 1):
        s.poly([(cx + sx * 2, cy - 6), (cx + sx * 8, cy - 13), (cx + sx * 7, cy - 3)], 'hood', ('hoodD', 'hoodL'))
        s.px([(cx + sx * 6, cy - 9), (cx + sx * 6, cy - 8)], 'inner')
    s.poly([(cx - 7, cy + 5), (cx - 7, cy - 3), (cx - 3, cy - 8), (cx + 3, cy - 8), (cx + 7, cy - 3), (cx + 7, cy + 5), (cx + 5, cy - 2), (cx - 5, cy - 2)], 'hood', ('hoodD', 'hoodL'), sh=SH)
def cr_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk' and f in (1, 2):
        s.rect(cx - 1, cy + 4, cx + 2, cy + 5, 'steel', None)
        for k in range(f + 1): s.px([(cx + 6 + k * 2, cy + 2 - k), (cx + 6 + k * 2, cy + 6 + k)], 'w')
    if an == 'atk' and f == 3: s.px([(hR[0] + 3, hR[1]), (hR[0] + 5, hR[1]), (hR[0] + 7, hR[1])], 'trimL')
CROC = dict(hat=cr_hat, chest=cr_chest, fx=cr_fx, hand='glove')

# ----- Le Grand Croquetteur : redingote noire à galons d'or, épaulettes, cape, couronne, sceptre
def ch_back(s, p, b, f, an):
    fl = 3 if an == 'atk' and f in (1, 2) else [0, 1, 0, 1][f % 4]
    s.poly([(23, 20 + b), (41, 20 + b), (46 + fl, 61), (32, 58), (18 - fl, 61)], 'cape', ('capeD', 'capeL'), sh=SH)
def ch_chest(s, p, b, f, an, lean):
    for x in (30, 34): s.line([(x + lean, 21 + b), (x + lean, 38 + b)], 'trim', w=1)
    for y in (24, 28, 32): s.px([(29 + lean, y + b), (35 + lean, y + b)], 'trimL')
    for sx in (-1, 1): s.ell(32 + sx * 8 + lean, 21 + b, 3, 1.6, 'trim', ('trimD', 'trimL'))
    kibble(s, 32 + lean, 35 + b)
def ch_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 5, cy - 1), (cx - 5, cy - 5), (cx + 5, cy - 5), (cx + 5, cy - 1)], 'hair', ('hairD', None))
    for x, h in ((-4, 3), (-2, 4), (0, 6), (2, 4), (4, 3)):
        s.poly([(cx + x - 1.2, cy - 6), (cx + x, cy - 6 - h), (cx + x + 1.2, cy - 6)], 'trim', ('trimD', 'trimL'))
    s.rect(cx - 5, cy - 7, cx + 4, cy - 6, 'trim', ('trimD', None)); s.px([(cx, cy - 7)], 'gem')
    s.px([(cx - 3, cy + 3), (cx - 2, cy + 3), (cx + 1, cy + 3), (cx + 2, cy + 3), (cx - 3, cy + 4), (cx + 2, cy + 4)], 'hair')
def ch_fx(s, p, f, an, hL, hR, cx, cy, b):
    up = an == 'atk' and f in (1, 2)
    top = (hR[0] + 1, hR[1] - (12 if up else 9))
    s.line([(hR[0], hR[1] + (4 if not up else 1)), top], 'trimD', ol=True, w=1)
    s.ell(top[0], top[1] - 1, 2.4, 2.4, 'gem', ('trimD', 'w'))
    if up:
        for k in range(8): a = k * math.pi / 4 + f; s.px([(top[0] + math.cos(a) * 5, top[1] - 1 + math.sin(a) * 5)], 'trimL')
CHEF = dict(hat=ch_hat, back=ch_back, chest=ch_chest, fx=ch_fx, hand='glove', wide=1)

# ----- sbire
def gr_chest(s, p, b, f, an, lean):
    s.rect(25 + lean, 34 + b, 39 + lean, 35 + b, 'trim', None); kibble(s, 32 + lean, 27 + b)
def gr_hat(s, cx, cy, f, an, p):
    s.poly([(cx - 6, cy - 2), (cx - 5, cy - 6), (cx, cy - 8), (cx + 5, cy - 6), (cx + 6, cy - 2)], 'top', ('topD', 'topL'))
    s.rect(cx - 1, cy - 3, cx + 9, cy - 2, 'topD', None); kibble(s, cx - 1, cy - 5)
def gr_fx(s, p, f, an, hL, hR, cx, cy, b):
    if an == 'atk' and f >= 2: s.px([(hR[0] + 3, hR[1]), (hR[0] + 5, hR[1] - 1)], 'trimL')
GRUNT = dict(hat=gr_hat, chest=gr_chest, fx=gr_fx, hand='glove')

ATKS = {
 'brute': [P(b=1, lean=-1, aL=165, eL=30, aR=165, eR=30, mouth='grit', eye='angry'), P(lean=1, aL=50, eL=60, aR=95, eR=10, mouth='grit', eye='angry'), P(lean=2, aL=30, eL=60, aR=88, eR=0, mouth='o', eye='angry'), P(b=1, aL=20, eL=0, aR=20, eR=0, mouth='grit', eye='angry')],
 'pyra': [P(aL=70, eL=60, aR=70, eR=60, mouth='grin'), P(aL=120, eL=50, aR=120, eR=50, mouth='grin', eye='angry'), P(b=1, aL=150, eL=30, aR=150, eR=30, mouth='o', eye='angry'), P(lean=1, aL=30, aR=95, eR=0, mouth='grin')],
 'toxi': [P(aR=60, eR=60, mouth='grin'), P(lean=-1, aR=160, eR=40, mouth='grin'), P(lean=1, aR=110, eR=0, mouth='o'), P(aR=40, eR=20, mouth='grin')],
 'volt': [P(aR=100, eR=60, mouth='grin'), P(aR=165, eR=10, mouth='grin', eye='angry'), P(b=1, aR=172, eR=0, mouth='o', eye='angry'), P(aR=172, eR=0, mouth='grin', eye='angry')],
 'givra': [P(aL=50, eL=30, aR=50, eR=30), P(aL=95, eL=10, aR=95, eR=10, eye='angry'), P(aL=115, eL=0, aR=115, eR=0, mouth='o', eye='angry'), P(aL=80, eL=20, aR=80, eR=20)],
 'spectra': [P(aL=40, aR=40), P(aL=60, aR=60), P(aL=80, aR=80), P(aL=30, aR=30)],
 'bombix': [P(aR=60, eR=70, mouth='grin'), P(aR=90, eR=80, mouth='grin'), P(lean=-1, aR=165, eR=50, mouth='grin', eye='angry'), P(lean=1, aR=105, eR=0, mouth='o')],
 'croc': [P(aR=90, eR=110), P(aR=100, eR=150, mouth='none', eye='shut'), P(aR=100, eR=150, mouth='none', eye='shut'), P(lean=1, aR=92, eR=0, mouth='grin', eye='angry')],
 'chef': [P(aR=60, eR=40, mouth='grin'), P(aR=150, eR=20, mouth='grin', eye='angry'), P(b=1, aR=165, eR=10, mouth='o', eye='angry'), P(aR=90, eR=10, mouth='grin')],
 'grunt': [P(aR=70, eR=40), P(aR=100, eR=20, eye='angry'), P(lean=1, aR=92, eR=0, mouth='o'), P(aR=40, eR=20)],
}
def C(**k): return dict(BASE, **k)
TPAL = {
 'brute': C(top='#2e2420', topD='#1a1210', topL='#4a3a30', trim='#e0703a', trimD='#a04a20', trimL='#ffb070', hair='#2a1a14', hairD='#120a06', pants='#2a2634', pantsD='#1a1622', pantsL='#3e384a', boot='#3a2618', bootD='#22140a', bootL='#5a3e28', wrap='#ece2d2', wrapD='#b8ac98', dust='#c8a070', skin='#d8a07a', skinD='#a06a4a', skinL='#f0c098'),
 'pyra': C(top='#7a1e22', topD='#4a1014', topL='#a83430', trim='#ff9f43', trimD='#c86a1a', hair='#ff7a3d', hairD='#c83a1a', hairL='#ffe066', pants='#2a1a1e', pantsD='#180e12', pantsL='#3e2a30', boot='#1e1214', bootD='#0e080a', bootL='#3a2228', glove='#2e1a1a', gloveD='#180c0c', fire='#ff7a3d', fireL='#fff0a0'),
 'toxi': C(top='#e8e2f0', topD='#a898c0', topL='#ffffff', shirt='#4a2a6a', trim='#7a3aa8', trimL='#c87aff', hair='#5a2a7a', hairD='#341448', hairL='#8a4ab0', strap='#2a1c34', lens='#d8b8ff', glass='#9af0a0', pen='#ff5a7a', pants='#2a1c34', pantsD='#180e22', pantsL='#3e2e4a', boot='#1e1424', bootD='#0e0a14', bootL='#34283e', glove='#7ad18a', gloveD='#3e8a4a'),
 'volt': C(top='#262a3a', topD='#141824', topL='#3e4660', trim='#ffd23f', trimD='#b08a10', trimL='#fff6a0', hair='#34343e', hairD='#1c1c24', hairL='#5a5a6a', steel='#a8b4c4', steelD='#5a6474', pants='#1e2230', pantsD='#10121c', pantsL='#2e3446', boot='#141620', bootD='#08090e', bootL='#2a2e3e', glove='#ffd23f', gloveD='#b08a10'),
 'givra': C(top='#1e3a5e', topD='#102440', topL='#3a62a0', trim='#8ad0f0', trimD='#4a90b8', hair='#d8f0ff', hairD='#8ab8d8', hairL='#ffffff', ice='#bdefff', skin='#f2d8cc', skinD='#c0a098', skinL='#fff0ea', iris='#3a7ab0'),
 'spectra': C(hairD='#160f28', top='#2a1f44', topD='#160f28', topL='#46366e', hood='#2e224a', hoodD='#160f28', hoodL='#4e3e7a', shadow='#0a0612', glow='#c8a8ff'),
 'bombix': C(top='#c8b898', topD='#8a7a5a', topL='#e8dcc0', trim='#e0524a', trimL='#fff0a0', helmet='#e8c040', helmetD='#a07a18', helmetL='#fff0a0', lamp='#fff6c0', bomb='#2a2a34', steel='#9a9aaa', belt='#5a3a1a', hair='#6a4a2a', hairD='#3a2410', pants='#3a5a8a', pantsD='#24385a', pantsL='#5a7ab0', boot='#3a2414', bootD='#1e1208', bootL='#5a3a22', glove='#7a5a3a', gloveD='#4a3418'),
 'croc': C(top='#6a4a2e', topD='#40281a', topL='#8a6a48', scarf='#c83a3a', scarfD='#7a1e1e', trimL='#fff0c0', hood='#c8a060', hoodD='#8a6a3a', hoodL='#ecd4a4', inner='#e0a0a0', steel='#d8d8e4', pants='#3a3024', pantsD='#221a12', pantsL='#544636', boot='#2a1a10', bootD='#140c06', bootL='#4a3020', glove='#4a3020', gloveD='#2a1a10', hairD='#8a6a3a'),
 'chef': C(top='#16101c', topD='#08060c', topL='#2e2238', trim='#f2c14e', trimD='#a07a18', trimL='#fff0a0', hair='#2a1a2a', hairD='#120a12', cape='#6a1838', capeD='#3a0a1e', capeL='#9a2a58', gem='#ff4d6a', pants='#16101c', pantsD='#08060c', pantsL='#2e2238', boot='#0e0a12', bootD='#040306', bootL='#2a2030', glove='#e8e0d0', gloveD='#a8a090'),
 'grunt': C(top='#4a3478', topD='#2a1c4e', topL='#6a52a8', trim='#b07a3c', trimL='#fff0a0', pants='#2b2340', pantsD='#18122a', pantsL='#40365a', boot='#1b1530', bootD='#0c0918', bootL='#30284a', glove='#2a2236', gloveD='#141020', hairD='#3a2a20'),
}
TDEF = {'brute': BRUTE, 'pyra': PYRA, 'toxi': TOXI, 'volt': VOLT, 'givra': GIVRA, 'spectra': SPECTRA, 'bombix': BOMBIX, 'croc': CROC, 'chef': CHEF, 'grunt': GRUNT}

# =====================================================================
# Marchands (vus derrière leur comptoir : le haut du corps compte)
# =====================================================================
def gaspard(s, p, an, f):
    b = p.get('b', 0); g = f in (2, 3)
    legs(s, p, b)
    torso(s, b, 'top', 3, 38)
    s.poly([(26, 24 + b), (38, 24 + b), (39, 42 + b), (25, 42 + b)], 'apron', ('apronD', 'apronL'), sh=SH)
    s.rect(29, 31 + b, 34, 34 + b, 'apronD', None)
    limb(s, 22, 22 + b, 15, 9, 30, 8, 'top', 4, 3, -1, 'skin', 2, colD='skin')
    a1 = 140 if g else 60; a2 = 60 if g else 70
    e, h = limb(s, 42, 22 + b, a1, 9, a2, 8, 'top', 4, 3, 1, 'skin', 2, colD='skin')
    hx2, hy2 = h[0] + (5 if g else 4), h[1] - (6 if g else -2)
    s.line([h, (hx2, hy2)], 'wood', ol=True, w=1)
    s.rect(hx2 - 2, hy2 - 2, hx2 + 2, hy2, 'steel', ('steelD', 'steelL'))
    if f == 3: s.px([(hx2 + 3, hy2 - 3), (hx2 + 4, hy2 - 5), (hx2 - 3, hy2 - 3)], 'spark')
    neck(s, b)
    cx, cy = head(s, p, b)
    s.poly([(cx - 6, cy + 1), (cx + 6, cy + 1), (cx + 6, cy + 6), (cx + 3, cy + 11), (cx, cy + 12), (cx - 3, cy + 11), (cx - 6, cy + 6)], 'beard', ('beardD', 'w'), sh=SH)
    face(s, dict(p, mouth='none'), cx, cy, brow='beard')
    s.px([(cx - 1, cy + 2), (cx, cy + 2), (cx - 1, cy + 3), (cx, cy + 3)], 'nose')
    s.poly([(cx - 7, cy - 2), (cx - 7, cy - 6), (cx - 4, cy - 9), (cx + 4, cy - 9), (cx + 7, cy - 6), (cx + 7, cy - 2)], 'cap', ('capD', 'capL'), sh=SH)
    for yy in range(cy - 9, cy - 2):
        for xx in range(cx - 7, cx + 8):
            if (xx + yy) % 3 == 0 and s.g[yy][xx] not in (None, s.ci('o')): s.px([(xx, yy)], 'capD')
    s.line([(cx, cy - 9), (cx + 1, cy - 12), (cx + 3, cy - 13)], 'wood', ol=True)

def melisse(s, p, an, f):
    b = p.get('b', 0)
    s.poly([(24, 20 + b), (40, 20 + b), (43, 60), (21, 60)], 'cloak', ('cloakD', 'cloakL'), sh=SH)
    torso(s, b, 'top', 0, 38)
    s.rect(26, 30 + b, 38, 31 + b, 'trim', None)
    s.line([(27, 21 + b), (37, 31 + b)], 'strap', w=1); s.ell(38, 33 + b, 3, 2.5, 'bag', ('bagD', None))
    limb(s, 25, 22 + b, 15, 9, 40, 8, 'top', 3, 3, -1, 'skin', 1.8)
    sw = [0, 8, 16, 8][f]
    e, h = limb(s, 39, 22 + b, 40 + sw, 9, 50, 8, 'top', 3, 3, 1, 'skin', 1.8)
    s.ell(h[0] + 1, h[1] + 3, 2.4, 3, 'glass', ('potion', 'w')); s.rect(h[0], h[1] - 1, h[0] + 1, h[1], 'wood', None)
    if f == 2: s.px([(h[0] + 4, h[1] - 2), (h[0] + 5, h[1] - 4)], 'potion')
    neck(s, b)
    cx, cy = head(s, p, b)
    face(s, dict(p, mouth='n' if f != 2 else 'grin'), cx, cy)
    s.px([(cx - 5, cy + 2), (cx + 4, cy + 2)], 'blush')
    for k in range(5): s.ell(cx + 5 + (k % 2), cy + 4 + k * 3, 1.8, 1.7, 'hair', ('hairD', None))
    s.poly([(cx - 5, cy - 1), (cx - 4, cy - 5), (cx + 4, cy - 5), (cx + 5, cy - 1), (cx + 2, cy - 3), (cx - 2, cy - 3)], 'hair', ('hairD', None))
    s.poly([(cx - 8, cy + 4), (cx - 8, cy - 4), (cx - 5, cy - 9), (cx + 5, cy - 9), (cx + 8, cy - 4), (cx + 8, cy + 4), (cx + 6, cy - 3), (cx - 6, cy - 3)], 'cloak', ('cloakD', 'cloakL'), sh=SH)
    for (lx, ly) in ((cx - 7, cy - 5), (cx - 3, cy - 9), (cx + 3, cy - 9), (cx + 7, cy - 5), (cx, cy - 10)):
        s.ell(lx, ly, 2.2, 1.3, 'leaf', ('leafD', None), rot=.6)
    s.px([(cx - 6, cy - 4), (cx - 5, cy - 5)], 'flower'); s.px([(cx - 6, cy - 5)], 'w')

def orsin(s, p, an, f):
    b = p.get('b', 0)
    s.poly([(17, 14 + b), (47, 14 + b), (48, 40 + b), (16, 40 + b)], 'bag', ('bagD', 'bagL'), sh=SH)
    s.rect(17, 24 + b, 47, 25 + b, 'strapD', None)
    s.ell(19, 12 + b, 3, 3, 'pot', ('potD', None)); s.ell(45, 11 + b, 2, 4, 'scroll', None); s.rect(43, 16 + b, 46, 19 + b, 'steelD', None)
    s.poly([(23, 20 + b), (41, 20 + b), (44, 60), (20, 60)], 'top', ('topD', 'topL'), sh=SH)
    for x in (29, 35): s.line([(x, 22 + b), (x - (1 if x < 32 else -1), 58)], 'trim', w=1)
    s.poly([(26, 19 + b), (38, 19 + b), (37, 24 + b), (27, 24 + b)], 'scarf', ('scarfD', None))
    limb(s, 24, 22 + b, 15, 9, 50, 8, 'top', 4, 3, -1, 'glove', 1.8)
    sw = [-10, 0, 10, 0][f]
    e, h = limb(s, 40, 22 + b, 25, 9, 40, 7, 'top', 4, 3, 1, 'glove', 1.8)
    lx, ly = h[0] + 1 + sw * .2, h[1] + 5
    s.line([h, (lx, ly - 3)], 'steelD', w=1)
    s.rect(lx - 2, ly - 3, lx + 2, ly + 3, 'steelD', None); s.rect(lx - 1, ly - 2, lx + 1, ly + 2, 'flame' if f != 1 else 'flameL', None, False)
    cx, cy = 32, 11 + b
    s.poly([(cx - 8, cy + 8), (cx - 8, cy - 2), (cx - 5, cy - 8), (cx, cy - 11), (cx + 5, cy - 8), (cx + 8, cy - 2), (cx + 8, cy + 8), (cx + 5, cy + 3), (cx + 5, cy - 3), (cx - 5, cy - 3), (cx - 5, cy + 3)], 'top', ('topD', 'topL'), sh=SH)
    s.ell(cx, cy + 1, 4.6, 5, 'shadow', None, False)
    face(s, {'eye': 'shut' if f == 3 else 'glow', 'mouth': 'none', 'shadow': 1}, cx, cy)
    s.line([(cx - 4, cy - 7), (cx, cy - 9), (cx + 4, cy - 7)], 'trim', w=1)

def barnabe(s, p, an, f):
    b = p.get('b', 0)
    # grand sac de toile dans le dos
    s.poly([(18, 12 + b), (46, 12 + b), (49, 44 + b), (15, 44 + b)], 'sack', ('sackD', 'sackL'), sh=SH)
    s.line([(22, 12 + b), (24, 8 + b), (40, 8 + b), (42, 12 + b)], 'sackD', ol=True, w=1)
    s.rect(30, 9 + b, 34, 12 + b, 'rope', ('ropeD', None))
    for (px_, py_) in ((20, 30), (44, 22), (21, 18)): s.px([(px_, py_ + b), (px_ + 1, py_ + b)], 'sackD')
    legs(s, p, b)
    torso(s, b, 'top', 2, 39)
    for yy in range(22, 38, 3): s.px([(32, yy + b)], 'btn')
    s.line([(32, 21 + b), (32, 38 + b)], 'topD', w=1)
    # bras qui bercent une petite créature endormie
    sw = [0, 1, 2, 1][f]
    limb(s, 23, 22 + b, 20, 8, 95, 8, 'top', 4, 3, -1, 'skin', 1.9, colD='top')
    limb(s, 41, 22 + b, 20, 8, 95, 8, 'top', 4, 3, 1, 'skin', 1.9, colD='top')
    cy0 = 32 + b + sw * .5
    s.ell(32, cy0, 5, 3.4, 'mon', ('monD', 'monL'), sh=SH)
    s.ell(29, cy0 - 3, 1.6, 2.2, 'mon', ('monD', None)); s.ell(35, cy0 - 3, 1.6, 2.2, 'mon', ('monD', None))
    s.px([(30, cy0), (31, cy0), (33, cy0), (34, cy0)], 'monD')
    if f == 2: s.px([(38, cy0 - 6), (39, cy0 - 7)], 'z')
    neck(s, b)
    cx, cy = head(s, p, b)
    # barbe et cheveux blancs en broussaille
    s.poly([(cx - 6, cy + 1), (cx + 6, cy + 1), (cx + 6, cy + 5), (cx + 3, cy + 9), (cx, cy + 10), (cx - 3, cy + 9), (cx - 6, cy + 5)], 'beard', ('beardD', 'w'), sh=SH)
    face(s, dict(p, mouth='none', eye='shut' if f == 3 else p.get('eye')), cx, cy, brow='beard')
    s.px([(cx - 1, cy + 2), (cx, cy + 2)], 'nose')
    for (gx, gy) in ((cx - 3, cy), (cx + 2, cy)):
        s.px([(gx - 1, gy - 1), (gx, gy - 1), (gx + 1, gy - 1), (gx - 1, gy + 1), (gx, gy + 1), (gx + 1, gy + 1), (gx - 2, gy), (gx + 2, gy)], 'glass')
    s.px([(cx - 1, cy), (cx, cy)], 'glass')
    for k in range(7):
        s.ell(cx - 6 + k * 2, cy - 6 - (1 if k % 2 else 0), 2.2, 1.8, 'beard', ('beardD', None))
    s.ell(cx - 7, cy - 1, 1.8, 2.6, 'beard', ('beardD', None)); s.ell(cx + 6, cy - 1, 1.8, 2.6, 'beard', ('beardD', None))

MERCHANTS = {
 'm0': (gaspard, C(top='#6a4a2a', topD='#40281a', topL='#8a6a48', apron='#a8743c', apronD='#6e4820', apronL='#d0a060', beard='#f0ece6', beardD='#b8b0a8', nose='#d87a6a', cap='#c08a3a', capD='#6a4a1a', capL='#f2c878',
        wood='#6a4a1a', steel='#a8b4c4', steelD='#5a6474', steelL='#e8eef8', spark='#fff6a0', pants='#3a3028', pantsD='#221a14', pantsL='#544638', boot='#2a1a10', bootD='#140c06', bootL='#4a3020', hairD='#d0c8c0')),
 'm1': (melisse, C(top='#e8dcc0', topD='#b0a080', topL='#fff6e0', cloak='#2f7a42', cloakD='#1a4e28', cloakL='#4fa05a', trim='#b07a3c', strap='#6a4a2a', bag='#8a6a3a', bagD='#5a4220', glass='#e0e8f0', potion='#ff7ab0', wood='#8a5a2e',
        blush='#f09a9a', hair='#c8603a', hairD='#8a3c1c', leaf='#7ad15a', leafD='#3e8a3a', flower='#ff9ad5', iris='#3a7a4a')),
 'm2': (orsin, C(top='#4a2e6a', topD='#2a1844', topL='#6a4a8e', trim='#d8b860', scarf='#8a2a3a', scarfD='#5a1a24', bag='#6a4a2a', bagD='#40281a', bagL='#8a6a48', strapD='#3a2414', pot='#c87aff', potD='#7a3aa8', scroll='#e8d8b0',
        glove='#3a2a20', gloveD='#20160e', steelD='#3a3440', flame='#ffcf6a', flameL='#fff0a0', shadow='#120a1a', glow='#ffd86a')),
 'm3': (barnabe, C(top='#4a6a3a', topD='#2e4424', topL='#6a8a52', btn='#d8b860', sack='#c8b088', sackD='#8a7450', sackL='#e8d8b0', rope='#8a5a2e', ropeD='#5a3a1a',
        beard='#f4f0ea', beardD='#c0b8ae', nose='#d88a7a', glass='#3a3a48', mon='#ffd0a0', monD='#c89060', monL='#fff0d8', z='#bfe8ff',
        pants='#5a4a3a', pantsD='#3a2e22', pantsL='#7a6650', boot='#3a2618', bootD='#20140a', bootL='#5a3e28', hairD='#c0b8ae'))
}

def cape(s, p, an, f):
    b = p.get('b', 0); fl = [0, 1, 2, 1][f % 4]
    s.poly([(23, 20 + b), (41, 20 + b), (45 + fl, 60), (32, 57), (19 - fl, 60)], 'cape', ('capeD', 'capeL'), sh=SH)
CAPE_PAL = dict(o='#140e18', cape='#a0303a', capeD='#621820', capeL='#d04a50')

def frames(fn, pal, anims):
    out = {}
    for name, poses in anims.items():
        out[name] = []
        for f, p in enumerate(poses):
            s = Spr(pal); fn(s, dict(p), name, f); out[name].append(s.data())
    return out

def build():
    out = {}
    for k, (fn, pal) in MERCHANTS.items():
        pal = {a: v for a, v in pal.items() if a not in ('kib', 'kibD')}
        out[k] = {'pal': list(pal.values()), 'A': frames(fn, pal, {'idle': IDLE})}
    for k, D in TDEF.items():
        pal = TPAL[k]; fn = lambda s, p, an, f, D=D: trainer(s, p, an, f, D)
        out[k] = {'pal': list(pal.values()), 'A': frames(fn, pal, {'idle': IDLE, 'walk': WALK, 'hurt': HURT, 'atk': ATKS[k]})}
    out['cape'] = {'pal': list(CAPE_PAL.values()), 'A': frames(cape, CAPE_PAL, {'idle': IDLE, 'walk': WALK, 'hurt': HURT, 'atk': IDLE})}
    return out

def sheet(out, path, k=2):
    from PIL import Image, ImageDraw
    def hx(h): h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))
    rows = list(out.items()); cw = W * k + 4
    im = Image.new('RGB', (90 + cw * 14, (W * k + 4) * len(rows)), (40, 32, 56)); dr = ImageDraw.Draw(im)
    for r, (name, D) in enumerate(rows):
        y = r * (W * k + 4); dr.text((4, y + 60), name, fill=(230, 220, 245)); c = 0
        for an in ('idle', 'walk', 'hurt', 'atk'):
            for d in D['A'].get(an, []):
                t = Image.new('RGBA', (W, W), (0, 0, 0, 0))
                for i, ch in enumerate(d):
                    if ch != '.': t.putpixel((i % W, i // W), hx(D['pal'][DIG.index(ch)]) + (255,))
                t = t.resize((W * k, W * k), Image.NEAREST); x = 90 + c * cw
                dr.rectangle([x, y, x + W * k, y + W * k], fill=(56, 44, 74)); im.paste(t, (x, y), t); c += 1
    im.save(path)

if __name__ == '__main__':
    out = build()
    sheet(out, '/tmp/humains.png')
    enc = {k: {'pal': D['pal'], 'A': {a: [rle(x) for x in L] for a, L in D['A'].items()}} for k, D in out.items()}
    js = '/* Capture Donjon — data/humains.js (généré par outils/humains.py, ne pas modifier à la main) ; 64×64, RLE « c~n~ » */\nconst HUMW=64,HUMS=' + json.dumps(enc, separators=(',', ':')) + ';\n'
    open('../data/humains.js', 'w').write(js)
    print('ok', len(js))
