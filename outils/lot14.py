"""Capture Donjon — outils/lot14.py : les cinq légendaires, redessinés en majesté.
Langage commun : silhouette qui remplit le cadre, filigranes et couronne dorés, gemme lumineuse.
144 Quazuix : raie-couronne des glaces (ailes immenses bordées d'or, couronne de flèches de glace, aurores).
145 Pétaix : cerf-volant du tonnerre (grand losange masqué d'or, voiles latérales, crinière d'éclairs, queue à rubans).
146 Oumoark : soleil ailé (masque solaire doré, rayons-couronne, trois paires d'ailes de flammes, traînes).
150 Lupior : cerf cosmique (bois immenses constellés, croissant d'or au front, crinière d'étoiles).
151 Croo : planète-esprit (anneau d'or orné, trois lunes, halo d'étoiles, gemme)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

GOLD = dict(g='#ffd84a', gd='#c8901a', gl='#fff4b0')


def gem(s, x, y, r, col, hi='w'):
    s.ell(x, y, r, r * 1.2, col, None)
    s.px([(int(x - r * .4), int(y - r * .5))], hi)


def crown_spikes(s, cx, y, n, w, h, col='g', shade=('gd', 'gl'), jewel=None):
    for i in range(n):
        x = cx - w + i * (2 * w) / max(1, n - 1)
        hh = h * (1.25 if i == n // 2 else (1 - abs(i - (n - 1) / 2) / n * .6))
        s.poly([(x - 1.3, y), (x, y - hh), (x + 1.3, y)], col, shade)
    s.rect(cx - w - 1, y, cx + w, y + 1, col, shade)
    if jewel:
        s.px([(cx, y), (cx - 1, y)], jewel)


# ===================== 144 RAIE-COURONNE DES GLACES =====================
PI = dict(o='#0e1226', e='#0e1226', w='#ffffff', b='#8ac8f0', bd='#3a78b8', bl='#d8f4ff', i='#eafcff', id='#9ad4f0', y='#7af0ff',
          a='#7affb8', p='#ff9ae8', **GOLD)


def s144(view, f):
    s = Spr(PI); fl = [0, -1, -2, -1][f]; up = [0, 1, 2, 1][f]
    au = [(2, 22), (5, 25), (9, 27)] if f % 2 == 0 else [(3, 24), (7, 26), (11, 28)]
    if view == 'side':
        s.line([(9, 17 + fl), (4, 22 + fl), (1, 28 + fl)], 'bd', ol=True, w=1)
        s.poly([(0, 27 + fl), (3, 29 + fl), (0, 31)], 'i', ('id', None))
        s.poly([(6, 18 + fl), (17, 3 - up + fl), (28, 13 + fl), (24, 20 + fl), (14, 22 + fl)], 'b', ('bd', 'bl'), sh=(.55, .35))
        s.line([(7, 18 + fl), (17, 4 - up + fl), (27, 13 + fl)], 'g')
        s.ell(18, 17 + fl, 8, 3.6, 'b', ('bd', 'bl'))
        crown_spikes(s, 22, 12 + fl, 3, 3, 4, 'i', ('id', 'w'))
        s.px([(22, 12 + fl)], 'g')
        eye_side(s, 24, 15 + fl, 'shineA', h=2); gem(s, 25.5, 11.5 + fl, .9, 'y')
        for (x, y) in au:
            s.px([(x + 8, y - 10)], 'a')
    else:
        s.line([(16, 21 + fl), (16, 27 + fl)], 'bd', ol=True, w=1)
        s.poly([(14, 28), (16, 31), (18, 28), (16, 26)], 'i', ('id', 'w'))
        s.poly([(16, 9 + fl), (31, 13 - up + fl), (31, 16 - up + fl), (24, 21 + fl), (16, 22 + fl), (8, 21 + fl), (1, 16 - up + fl), (1, 13 - up + fl)], 'b', ('bd', 'bl'), sh=(.55, .4))
        for sd in (-1, 1):
            s.line([(16 + sd * 4, 11 + fl), (16 + sd * 15, 13 - up + fl)], 'g')
            s.line([(16 + sd * 6, 16 + fl), (16 + sd * 12, 17 - up * .5 + fl)], 'bl')
            s.px([(16 + sd * 15, 14 - up + fl), (16 + sd * 14, 15 - up + fl)], 'a' if f % 2 else 'p')
        crown_spikes(s, 16, 9 + fl, 5, 5, 6, 'i', ('id', 'w'))
        for i in range(5):
            s.px([(11 + i * 2.5, 9 + fl - (6 * (1.25 if i == 2 else 1 - abs(i - 2) / 5 * .6)))], 'g')
        s.rect(11, 9 + fl, 20, 9 + fl, 'g', None, ol=False)
        if view == 'front':
            gem(s, 16, 12 + fl, 1.2, 'y')
            eyes(s, 14 + fl, 12, 18, 'shineA', h=2)
            s.line([(14, 18 + fl), (15, 19 + fl), (16, 19 + fl), (17, 18 + fl)], 'bd')
        else:
            s.line([(16, 11 + fl), (16, 20 + fl)], 'g')
        for (x, y) in au:
            s.px([(x, y), (31 - x, y)], 'a' if (x + f) % 2 else 'p')
    return s.outline()


# ===================== 145 CERF-VOLANT DU TONNERRE =====================
PK = dict(o='#10102a', e='#10102a', w='#ffffff', b='#3a4ab0', bd='#20286e', bl='#7a8ae8', c='#7af0ff', cl='#e8ffff', r='#ff5a8a',
          rd='#c02a5a', m='#d8dcf0', **GOLD)


def bolt(s, pts, f, col='c'):
    if f % 2 == 0:
        s.line(pts, col)


def s145(view, f):
    s = Spr(PK); fl = [0, -1, -2, -1][f]; sw = [0, 1, 0, -1][f]
    tail = [(16 + math.sin(i * .8 + f) * 2.4 + sw * .3, 23 + i * 1.8) for i in range(5)]
    s.line([(16, 21 + fl)] + [(x, y + fl) for (x, y) in tail], 'g', ol=True)
    for (x, y) in tail[1::2]:
        s.poly([(x - 2.6, y - 1.4 + fl), (x, y + fl), (x - 2.6, y + 1.4 + fl)], 'r', ('rd', None))
        s.poly([(x + 2.6, y - 1.4 + fl), (x, y + fl), (x + 2.6, y + 1.4 + fl)], 'r', ('rd', None))
    if view == 'side':
        s.poly([(14, 1 + fl), (21, 11 + fl), (14, 22 + fl), (11, 11 + fl)], 'b', ('bd', 'bl'))
        s.line([(14, 1 + fl), (21, 11 + fl), (14, 22 + fl)], 'g')
        s.poly([(12, 8 + fl), (3, 4 + fl), (6, 12 + fl), (2, 17 + fl), (12, 15 + fl)], 'bl', ('b', 'w'))
        s.line([(12, 8 + fl), (3, 4 + fl)], 'g'); s.line([(12, 15 + fl), (2, 17 + fl)], 'g')
        eye_side(s, 16, 9 + fl, 'shineA', h=2); gem(s, 17, 5 + fl, 1, 'c')
        bolt(s, [(22, 6), (25, 8), (23, 10), (27, 13)], f)
    else:
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 7 + fl), (16 + sd * 15, 3 + fl), (16 + sd * 13, 10 + fl), (16 + sd * 15.5, 16 + fl), (16 + sd * 6, 15 + fl)], 'bl', ('b', 'w'), sh=(.5, .4))
            s.line([(16 + sd * 6, 7 + fl), (16 + sd * 15, 3 + fl)], 'g'); s.line([(16 + sd * 6, 15 + fl), (16 + sd * 15.5, 16 + fl)], 'g')
            s.line([(16 + sd * 8, 9 + fl), (16 + sd * 13, 8 + fl), (16 + sd * 11, 11 + fl), (16 + sd * 14, 13 + fl)], 'c' if f % 2 == 0 else 'b')
        s.poly([(16, 0 + fl), (24, 11 + fl), (16, 23 + fl), (8, 11 + fl)], 'b', ('bd', 'bl'), sh=(.5, .4))
        s.line([(16, 0 + fl), (24, 11 + fl), (16, 23 + fl), (8, 11 + fl), (16, 0 + fl)], 'g')
        for sd in (-1, 1):
            s.poly([(16 + sd * 2, 3 + fl), (16 + sd * 5, -1 + fl), (16 + sd * 4, 4 + fl)], 'c', (None, 'cl'))
        if view == 'front':
            s.poly([(11, 9 + fl), (21, 9 + fl), (19, 13 + fl), (13, 13 + fl)], 'g', ('gd', 'gl'))
            for sd in (-1, 1):
                x = 16 + sd * 3 - (1 if sd < 0 else 0)
                s.rect(x, 10 + fl, x + 1, 11 + fl, 'c', ol=False); s.px([(x + (0 if sd < 0 else 1), 10 + fl)], 'cl')
            gem(s, 16, 6 + fl, 1.2, 'c')
            s.line([(14, 16 + fl), (15, 15 + fl), (17, 16 + fl), (18, 15 + fl)], 'c')
        else:
            s.poly([(18, 3 + fl), (13, 11 + fl), (17, 11 + fl), (13, 20 + fl), (20, 9 + fl), (16, 9 + fl)], 'g', ('gd', None))
    for (x, y, r) in ((3, 27, 2.4), (7, 29, 2), (27, 27, 2.4), (24, 29, 1.8)):
        s.ell(x, y + (f % 2) * .5, r, r * .7, 'm', None)
    return s.outline()


# ===================== 146 SOLEIL AILÉ =====================
PS = dict(o='#1e0e0a', e='#1e0e0a', w='#ffffff', f='#ff7a2a', fd='#c83a14', fl='#ffd84a', y='#fff4b0', r='#e83a3a', c='#ff4a2a',
          a='#7af0ff', **GOLD)


def fire_wing(s, sd, fl, f):
    up = [0, 2, 3, 2][f]
    for i in range(5):
        y0 = 9 + i * 2.6
        L = 14 - i * 1.7
        col = ('f', 'fl', 'c', 'fl', 'f')[i]
        s.poly([(16 + sd * 6, y0 + fl), (16 + sd * (6 + L), y0 - 5 - up + i * 1.2 + fl), (16 + sd * (6 + L * .75), y0 + 1.5 + fl)], col, ('fd', 'y'), sh=(.5, .3))
    s.line([(16 + sd * 6, 9 + fl), (16 + sd * 19, 3 - up + fl)], 'g')


def s146(view, f):
    s = Spr(PS); fl = [0, -1, -2, -1][f]
    for sd in (-1, 1):
        fire_wing(s, sd, fl, f)
    for i, dx in enumerate((-3, 0, 3)):
        w = [0, 1, 0, -1][(f + i) % 4]
        s.poly([(16 + dx - 1.4, 21 + fl), (16 + dx * 1.6 + w, 31), (16 + dx + 1.4, 21 + fl)], 'f' if i != 1 else 'fl', ('fd', 'y'))
    for i in range(12):
        a = i * .5236 + f * .13
        L = 14 if i % 2 else 11
        s.poly([(16 + math.cos(a - .24) * 6, 14 + math.sin(a - .24) * 6 + fl), (16 + math.cos(a) * L, 14 + math.sin(a) * L + fl), (16 + math.cos(a + .24) * 6, 14 + math.sin(a + .24) * 6 + fl)], 'fl' if i % 2 else 'g', None)
    s.ell(16, 14 + fl, 7, 7, 'g', ('gd', 'gl'))
    s.ell(16, 14 + fl, 5, 5, 'fl', ('g', 'y'), ol=False)
    if view == 'front':
        s.poly([(10, 11 + fl), (22, 11 + fl), (20, 14 + fl), (12, 14 + fl)], 'gd', ('o', None), ol=False)
        for sd in (-1, 1):
            x = 16 + sd * 3 - (1 if sd < 0 else 0)
            s.rect(x, 12 + fl, x + 1, 12 + fl, 'y', ol=False)
        gem(s, 16, 9 + fl, 1.1, 'r', 'y')
        s.line([(14, 17 + fl), (15, 18 + fl), (17, 18 + fl), (18, 17 + fl)], 'fd')
    elif view == 'side':
        s.rect(18, 12 + fl, 21, 13 + fl, 'gd', None, ol=False); s.px([(20, 12 + fl)], 'y')
    else:
        for i in range(8):
            a = i * .785
            s.px([(16 + math.cos(a) * 4, 14 + math.sin(a) * 4 + fl)], 'gd')
        gem(s, 16, 14 + fl, 1.2, 'r', 'y')
    return s.outline()


# ===================== 150 CERF COSMIQUE =====================
PC = dict(o='#120c22', e='#120c22', w='#ffffff', b='#3a2a6a', bd='#22164a', bl='#6a5aa8', s='#fff4b0', a='#c8b8ff', ad='#8a7ad8',
          p='#ff8ae0', c='#e8dcff', **GOLD)


def big_antler(s, x, y, sd, b, f, k=.62):
    P = lambda dx, dy: (x + sd * dx * k * 1.3, y - dy * k + b)
    trunk = [P(0, 0), P(2, 4), P(3, 8), P(5, 12), P(8, 14)]
    s.line(trunk, 'a', ol=True)
    tines = [(P(2, 4), P(7, 5)), (P(3, 8), P(1, 13)), (P(3, 8), P(9, 9)), (P(5, 12), P(4, 16)), (P(7, 5), P(11, 3))]
    for (p0, p1) in tines:
        s.line([p0, p1], 'a', ol=True)
    for i, (px_, py_) in enumerate([t[1] for t in tines] + [trunk[-1]]):
        on = (f + i) % 3 == 0
        s.px([(px_, py_)], 's' if on else 'g')


def s150(view, f):
    s = Spr(PC); b = bob(f)
    stars = [(9, 18), (12, 16), (15, 19), (19, 17), (22, 19), (13, 21), (18, 21), (16, 15)]
    if view == 'side':
        for x, dx in ((6, swing(f)), (9, -swing(f)), (18, swing(f)), (21, -swing(f))):
            s.rect(x + dx, 22, x + 1 + dx, 28, 'b', ('bd', None)); s.px([(x + dx, 28), (x + 1 + dx, 28)], 'g')
        for i in range(4):
            s.ell(3 - i * .5, 17 + i * 1.6 + b, 2 - i * .3, 1.4, 'c' if i % 2 else 'p', None)
        s.ell(13, 18 + b, 9, 5.4, 'b', ('bd', 'bl'))
        s.ell(20, 13 + b, 3.2, 5.4, 'b', ('bd', 'bl'), rot=.35)
        s.ell(23, 10 + b, 3.6, 3.2, 'b', ('bd', 'bl')); s.ell(26.5, 11.5 + b, 2, 1.6, 'b', ('bd', None))
        big_antler(s, 22, 8, -1, b, f); big_antler(s, 23, 8, 1, b, f)
        eye_side(s, 23, 9 + b, 'shine', h=2); s.px([(21, 7 + b), (22, 7 + b)], 'g')
        for (x, y) in stars:
            s.px([(x - 3, y + b)], 's' if (x + f) % 3 else 'p')
        for i in range(3):
            s.px([(17 - i * 2, 13 + i + b)], 'c')
    else:
        for x in (10, 13, 18, 21):
            sd = -1 if x < 16 else 1
            s.rect(x, 22, x + 1, 28 - lift(f, sd), 'b', ('bd', None)); s.px([(x, 28 - lift(f, sd)), (x + 1, 28 - lift(f, sd))], 'g')
        s.ell(16, 19 + b, 8.4, 5.4, 'b', ('bd', 'bl'))
        s.ell(16, 15 + b, 3.4, 4.4, 'b', ('bd', 'bl'))
        for i in range(3):
            s.px([(15 + i, 14 + i * 2 + b)], 'c')
        s.ell(16, 11 + b, 4.4, 3.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            big_antler(s, 16 + sd * 2, 8, sd, b, f)
            s.ell(16 + sd * 5.6, 10 + b, 1.8, 1, 'b', ('bd', None), rot=sd * .3)
        if view == 'front':
            s.poly([(13, 7 + b), (16, 9 + b), (19, 7 + b), (16, 8 + b)], 'g', ('gd', 'gl'))
            gem(s, 16, 9 + b, .8, 'p', 'w')
            eyes(s, 10 + b, 13, 17, 'shine', h=2)
            s.ell(16, 13.5 + b, 1.6, 1, 'c', None, ol=False)
        for (x, y) in stars:
            s.px([(x, y + b)], 's' if (x + f) % 3 else 'p')
    return s.outline()


# ===================== 151 PLANÈTE-ESPRIT =====================
PP = dict(o='#160e2a', e='#160e2a', w='#ffffff', p='#ff9ad5', pd='#d45a9a', pl='#ffd8ee', m='#e8e8f8', md='#a8a8c8', s='#fff4b0',
          k='#ff6ab0', c='#c8a8ff', a='#7af0ff', **GOLD)


def s151(view, f):
    s = Spr(PP); fl = [0, -1, -2, -1][f]
    moons = []
    for i in range(3):
        a = f * math.pi / 2 + i * 2.094
        moons.append((16 + math.cos(a) * 14, 15 + math.sin(a) * 5, math.sin(a) < 0, i))
    for (x, y, back, i) in moons:
        if back:
            s.ell(x, y + fl, 1.8, 1.8, ('m', 'a', 'c')[i], ('md', None))
    s.ell(16, 16 + fl, 14, 3.6, 'g', ('gd', 'gl'))
    s.ell(16, 16 + fl, 11, 2.2, 'gd', None, ol=False)
    s.ell(16, 14 + fl, 8.4, 8.4, 'p', ('pd', 'pl'))
    s.line([(8, 17 + fl), (24, 17 + fl)], 'g', ol=True)
    for i in range(5):
        s.px([(10 + i * 3, 17 + fl)], 'gl')
    crown_spikes(s, 16, 6 + fl, 5, 4, 3.6, jewel='a')
    for (x, y) in ((11, 10), (21, 20), (20, 9)):
        s.ell(x, y + fl, 1.2, .8, 'pd', None, ol=False)
    if view == 'front':
        eyes(s, 12 + fl, 12, 18, 'shine', h=3); s.px([(15, 18 + fl), (16, 18 + fl)], 'pd'); s.px([(11, 15 + fl), (20, 15 + fl)], 'k')
        gem(s, 16, 10 + fl, .9, 'a')
    elif view == 'side':
        eye_side(s, 20, 12 + fl, 'shine', h=3)
    for (x, y, back, i) in moons:
        if not back:
            s.ell(x, y + fl, 1.8, 1.8, ('m', 'a', 'c')[i], ('md', None))
    for i, (x, y) in enumerate(((3, 4), (28, 3), (2, 26), (29, 25), (16, 29), (8, 1), (24, 1))):
        if (f + i) % 2 == 0:
            s.px([(x, y), (x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)], 's')
        else:
            s.px([(x, y)], 'c')
    return s.outline()


SPECIES = {144: (s144, PI), 145: (s145, PK), 146: (s146, PS), 150: (s150, PC), 151: (s151, PP)}
