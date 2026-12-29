"""Capture Donjon — outils/lot20.py : génération 2, familles des boss 6 à 10 (dessins à valider, pas encore dans le jeu).
Glace/Combat : rhinocéros laineux. Insecte/Ténèbres : perce-oreilles couturiers. Électrik/Acier : cigales-cloches.
Plante/Spectre : blaireaux de racines. Sol/Dragon : scinques, lézards qui nagent dans le sable."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet

# ===================== 6. RHINOCÉROS LAINEUX =====================
PR = dict(o='#1c1620', e='#1c1620', w='#ffffff', b='#94705c', bd='#5f4438', bl='#c89e80', i='#7cd8ff', id='#3f8fcc', il='#e2fbff', r='#d8464a', rd='#8c2636', k='#4a3c44', kl='#7a6a72', y='#ffd86a')


def horn(s, x, y, h, w, lean=0):
    s.poly([(x - w, y), (x + lean, y - h), (x + w, y)], 'i', ('id', 'il'), sh=(.35, .25))


def wool(s, x0, x1, y, b, n):
    """franges de laine"""
    st = (x1 - x0) / n
    for i in range(n):
        s.poly([(x0 + i * st, y + b), (x0 + (i + 1) * st, y + b), (x0 + (i + .5) * st, y + 3.4 + b)], 'b', ('bd', None), ol=False)


def r1(v, f):
    s = Spr(PR); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((9, -q), (17, q)):
            s.rect(x + d, 24, x + 2 + d, 28, 'k')
        s.ell(12, 18.6 + b, 9, 7.4, 'b', ('bd', 'bl')); wool(s, 3.6, 20, 24, b, 6)
        for x, d in ((6, q), (15, -q)):
            s.rect(x + d, 25, x + 3 + d, 29, 'k', (None, 'kl'))
        # tête longue et basse de rhinocéros, petite oreille en cornet
        s.ell(19, 17.4 + b, 6, 5.4, 'b', ('bd', 'bl')); s.poly([(20, 14.6 + b), (29.4, 18 + b), (30, 23 + b), (20, 23.4 + b)], 'bl', ('b', None)); s.poly([(16.4, 13 + b), (15.4, 8.6 + b), (18.8, 11.6 + b)], 'b', ('bd', 'bl'))
        horn(s, 28, 18 + b, 8, 2.2, 1.4); eye2(s, 20, 15 + b, 'y', 2, 3, 1); s.px([(29, 20 + b)], 'k'); s.line([(26, 22 + b), (29, 22 + b)], 'bd')
    else:
        feet(s, ((8, -1), (20, 1)), 25, 3, f, 'k', (None, 'kl'))
        s.ell(16, 19 + b, 10, 7.6, 'b', ('bd', 'bl')); wool(s, 7, 25, 24, b, 6)
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 10 + b), (16 + sd * 7.4, 5.4 + b), (16 + sd * 7.4, 11 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 14 + b, 7.2, 6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(10, 16 + b), (22, 16 + b), (23, 21 + b), (20, 23.4 + b), (12, 23.4 + b), (9, 21 + b)], 'bl', ('b', None)); s.px([(11, 20 + b), (20, 20 + b), (11, 21 + b), (20, 21 + b)], 'k'); s.line([(14, 22 + b), (17, 22 + b)], 'bd'); horn(s, 16, 20 + b, 9.6, 2.4)
            eye2(s, 10, 12 + b, 'y', 2, 3, 1); eye2(s, 20, 12 + b, 'y', 2, 3, -1)
        else:
            wool(s, 9, 23, 17, b, 5); s.line([(16, 21 + b), (17 + q, 25 + b)], 'k', ol=True)
    return s.outline()


def r2(v, f):
    s = Spr(PR); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((8, -q), (19, q)):
            s.rect(x + d, 23, x + 2 + d, 28, 'k')
        s.ell(12.6, 16.4 + b, 10, 8, 'b', ('bd', 'bl')); wool(s, 3.4, 21, 22, b, 6)
        for x, h in ((6, 4), (10, 5), (14, 4)):
            horn(s, x, 9.6 + b, h, 1.5)
        for x, d in ((5, q), (16, -q)):
            s.rect(x + d, 23, x + 3 + d, 29, 'k', (None, 'kl')); s.rect(x + d, 25, x + 3 + d, 26, 'r', None, ol=False)
        s.ell(17, 8.6 + b, 2.2, 3, 'b', ('bd', 'bl')); s.ell(21, 14.6 + b, 6.6, 6, 'b', ('bd', 'bl')); s.poly([(22, 13 + b), (30.4, 16 + b), (30, 20 + b), (22, 20.6 + b)], 'bl', ('b', None))
        horn(s, 28.4, 16 + b, 8.4, 2, 1.6); horn(s, 24, 12.6 + b, 4, 1.4, .6); eye2(s, 21, 13 + b, 'y', 2, 2, 1, 1); s.px([(29, 18 + b)], 'k'); s.line([(16, 10 + b), (26, 11 + b)], 'r'); s.line([(16, 11 + b), (13, 14 + b + q)], 'r')
    else:
        feet(s, ((7, -1), (21, 1)), 24, 3, f, 'k', (None, 'kl'))
        for x, sd in ((7, -1), (21, 1)):
            s.rect(x, 25 - lift(f, sd), x + 3, 26 - lift(f, sd), 'r', None, ol=False)
        s.ell(16, 19.4 + b, 10, 7.2, 'b', ('bd', 'bl')); wool(s, 7, 25, 24, b, 6)
        for sd in (-1, 1):
            horn(s, 16 + sd * 9, 14 + b, 4.4, 1.6, sd * 1); s.ell(16 + sd * 7.6, 7 + b, 2.2, 3, 'b', ('bd', 'bl'))
        s.ell(16, 12.4 + b, 8, 6.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.rect(8, 8 + b, 23, 9 + b, 'r', ('rd', None), ol=False); s.ell(16, 17.4 + b, 5.4, 3.4, 'bl', ('b', None)); s.px([(13, 18 + b), (18, 18 + b)], 'k'); horn(s, 16, 17 + b, 9, 2.2)
            eye2(s, 10, 11 + b, 'y', 2, 2, 1, 1); eye2(s, 20, 11 + b, 'y', 2, 2, -1, 1)
        else:
            s.rect(8, 8 + b, 23, 9 + b, 'r', ('rd', None), ol=False); s.line([(16, 9 + b), (18, 13 + b), (17 + q, 16 + b)], 'r', ol=True); wool(s, 8, 24, 18, b, 6); s.line([(16, 21 + b), (17 + q, 25 + b)], 'k', ol=True)
    return s.outline()


def r3(v, f):
    s = Spr(PR); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((7, -q), (19, q)):
            s.rect(x + d, 23, x + 3 + d, 28, 'k')
        s.ell(12, 15.6 + b, 11.4, 9.4, 'b', ('bd', 'bl')); wool(s, 1, 22, 22.4, b, 7)
        for x, h in ((3.4, 5), (7, 7), (11, 8), (15, 6)):
            horn(s, x, 9 + b + (2 if x < 5 else 0), h, 2)
        for x, d in ((3, q), (15, -q)):
            s.rect(x + d, 22, x + 4 + d, 29, 'k', (None, 'kl')); s.rect(x + d, 24, x + 4 + d, 25, 'r', None, ol=False); s.px([(x + i + d, 29) for i in (0, 2, 4)], 'il')
        s.ell(20.4, 14.4 + b, 7, 6.6, 'b', ('bd', 'bl')); s.poly([(21, 13 + b), (30, 16.4 + b), (30, 21.4 + b), (21, 21.4 + b)], 'bl', ('b', None)); s.line([(24, 20 + b), (30, 20 + b)], 'k')
        s.poly([(25, 15.6 + b), (28, 8 + b), (31.6, 1 + b), (31.2, 11 + b), (30.4, 17 + b)], 'i', ('id', 'il'), sh=(.4, .2)); s.poly([(21, 12 + b), (23.6, 5 + b), (25.4, 13 + b)], 'i', ('id', 'il'), sh=(.4, .2))
        eye2(s, 20, 13 + b, 'il', 3, 2, 1, 1); s.line([(14, 10 + b), (18, 9 + b), (23, 11 + b)], 'r'); s.line([(14, 11 + b), (11, 14 + b + q), (12, 18 + b)], 'r', w=2); s.ell(16, 7.4 + b, 2, 3, 'b', ('bd', 'bl'))
    else:
        feet(s, ((5, -1), (22, 1)), 23, 4, f, 'k', (None, 'kl'), 'il')
        for x, sd in ((5, -1), (22, 1)):
            s.rect(x, 25 - lift(f, sd), x + 4, 26 - lift(f, sd), 'r', None, ol=False)
        for x, h in ((8, 6), (12, 8), (20, 8), (24, 6)):
            horn(s, x, 11 + b, h, 2, (x - 16) * .25)
        s.ell(16, 17.4 + b, 12.6, 9, 'b', ('bd', 'bl')); wool(s, 5, 27, 23.4, b, 7)
        for sd in (-1, 1):
            s.poly([(16 + sd * 9, 15 + b), (16 + sd * 15.4, 11 + b), (16 + sd * 13, 20 + b)], 'i', ('id', 'il')); s.ell(16 + sd * 8.4, 8.4 + b, 2.2, 3, 'b', ('bd', 'bl'))
        s.ell(16, 13.6 + b, 8.6, 7.2, 'b', ('bd', 'bl'))
        if v == 'front':
            s.rect(8, 9 + b, 23, 10 + b, 'r', ('rd', None), ol=False); s.ell(16, 19.4 + b, 6.2, 3.8, 'bl', ('b', None)); s.px([(12, 20 + b), (19, 20 + b)], 'k'); s.line([(13, 22 + b), (18, 22 + b)], 'k')
            s.poly([(13, 19 + b), (14.6, 10 + b), (16, .6 + b), (17.4, 10 + b), (19, 19 + b)], 'i', ('id', 'il'), sh=(.45, .2))
            eye2(s, 9, 12 + b, 'il', 3, 2, 1, 1); eye2(s, 20, 12 + b, 'il', 3, 2, -1, 1)
        else:
            s.rect(8, 9 + b, 23, 10 + b, 'r', ('rd', None), ol=False); s.line([(16, 10 + b), (19, 14 + b), (18 + q, 19 + b)], 'r', ol=True, w=2); wool(s, 6, 26, 18, b, 7); s.line([(16, 21 + b), (17 + q, 26 + b)], 'k', ol=True)
    return s.outline()


# ===================== 7. PERCE-OREILLES COUTURIERS =====================
PO = dict(o='#160e20', e='#160e20', w='#ffffff', b='#7c5494', bd='#4c3264', bl='#b48acc', s='#ccd4e4', sd='#7c86a0', sl='#ffffff', f='#ffd9f0', y='#ff5a6a', q='#8c8698', qd='#5a5468', c='#d8a24a')


def shears(s, x, y, k, op, up=True, b=0):
    """pinces en ciseaux, ouvertes vers le haut"""
    for sd in (-1, 1):
        s.poly([(x + sd * .6 * k, y + b), (x + sd * (2.6 + op) * k, y - 3.4 * k + b), (x + sd * (2.2 + op) * k, y - 7 * k + b), (x + sd * .4 * k, y - 9 * k + b), (x + sd * (1 + op * .6) * k, y - 5 * k + b), (x - sd * .4 * k, y - 1 * k + b)], 's', ('sd', 'sl'))
    s.px([(x, y - 1 + b), (x - 1, y - 1 + b)], 'c')


def o1(v, f):
    s = Spr(PO); b = bob(f); q = swing(f); op = .4 + .4 * (f % 2)
    if v == 'side':
        for x in (13, 16, 19):
            s.line([(x, 23 + b), (x - 1 + q * (1 if x != 16 else -1), 28.6)], 'bd', ol=True)
        for i, (x, y, r) in enumerate(((6, 19, 2.8), (9, 21.4, 3.3), (13, 22, 3.8))):
            s.ell(x, y + b, r, r * .9, 'b' if i % 2 else 'bd', (None, 'bl'))
        shears(s, 5, 17, 1.35, op, b=b)
        s.ell(17.4, 21 + b, 4.6, 4, 'b', ('bd', 'bl')); s.ell(21.6, 15.6 + b, 6.2, 5.8, 'b', ('bd', 'bl')); s.line([(23, 10 + b), (26, 5 + b), (29, 6 + b)], 'bl', ol=True)
        s.ell(23.6, 15 + b, 2.2, 2.4, 'y', None, ol=False); s.px([(24, 15 + b), (24, 16 + b)], 'e'); s.px([(23, 14 + b)], 'w'); s.line([(25, 20 + b), (29, 22 + b), (28, 26 + b)], 'f')
    else:
        if v == 'front':
            shears(s, 16, 10.4, 1.15, op + .3, b=0)
        for sd in (-1, 1):
            for i, y in enumerate((20, 23)):
                s.line([(16 + sd * 5, y + b), (16 + sd * 9, y + 1 + b), (16 + sd * (9.4 + .5 * i), 28 - lift(f, sd * (1 if i else -1)))], 'bd', ol=True)
        s.ell(16, 22.6 + b, 5.6, 5, 'b', ('bd', 'bl')); s.line([(12, 22 + b), (19, 22 + b)], 'bd'); s.line([(12, 25 + b), (19, 25 + b)], 'bd')
        s.ell(16, 14.6 + b, 7.6, 6.4, 'b', ('bd', 'bl')) if v == 'front' else s.ell(16, 13 + b, 7.4, 5.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 5, 10 + b), (16 + sd * 9.6, 7 + b), (16 + sd * 12, 10 + b)], 'bl', ol=True)
        if v == 'back':
            shears(s, 16, 23, 1.3, op, b=b)
        if v == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 3.8, 14.4 + b, 2.3, 2.7, 'y', None, ol=False); X = int(16 + sd * 3.4) - (sd > 0); s.px([(X, 14 + b), (X, 15 + b), (X, 16 + b)], 'e'); s.px([(X - 1, 13 + b)], 'w')
            s.line([(14, 19 + b), (16, 20 + b), (18, 19 + b)], 'e'); s.line([(18, 20 + b), (21, 23 + b), (20, 26 + b)], 'f'); s.px([(20, 27 + b), (21, 28 + b)], 's')
    return s.outline()


def o2(v, f):
    s = Spr(PO); b = bob(f); q = swing(f); op = .5 + .6 * (f % 2)
    if v == 'side':
        shears(s, 6.4, 13, 1.35, op, b=b)
        for i, (x, y, r) in enumerate(((7, 14.6, 3), (8, 18.6, 3.8), (10.6, 22, 4.4))):
            s.ell(x, y + b, r, r * .9, 'b' if i % 2 else 'bd', (None, 'bl'))
        for x, d in ((12, -q), (16, q), (20, -q)):
            s.line([(x, 23 + b), (x - 1 + d, 28.6)], 'bd', ol=True, w=2)
        s.ell(16.4, 18.6 + b, 5.2, 6, 'b', ('bd', 'bl'))
        # manteau cousu : pierres prises dans les fils
        s.poly([(12, 13 + b), (20, 12 + b), (19, 21 + b + q * .4), (15, 19.6 + b), (12, 23 + b), (9, 19 + b)], 'qd', (None, 'q')); s.rect(12, 14 + b, 16, 17 + b, 'q', None); s.px([(18, 15 + b), (18, 17 + b), (18, 19 + b), (10, 19 + b), (12, 21 + b)], 'f')
        s.ell(21, 9.6 + b, 5.6, 5, 'b', ('bd', 'bl')); s.line([(22, 5 + b), (26, 1.4 + b), (30, 3 + b)], 'bl', ol=True); s.ell(23, 9 + b, 1.9, 2.2, 'y', None, ol=False); s.px([(23, 9 + b), (23, 10 + b)], 'e'); s.px([(22, 8 + b)], 'w')
        s.line([(19, 16 + b), (24, 18 + b), (27, 14 + b - q)], 'b', ol=True, w=2); s.line([(28, 17 + b - q), (28, 7 + b - q)], 's', ol=True); s.line([(28, 7 + b - q), (31, 12 + b), (28, 20 + b), (30, 26 + b)], 'f')
    else:
        if v == 'front':
            shears(s, 16, 8.6, 1.35, op, b=b - 1 if b else 0)
        for sd in (-1, 1):
            s.line([(16 + sd * 4, 22 + b), (16 + sd * 8, 24 + b), (16 + sd * 8.6, 28.4 - lift(f, sd))], 'bd', ol=True, w=2)
        s.ell(16, 20.4 + b, 6, 7, 'b', ('bd', 'bl')); s.line([(12, 24 + b), (19, 24 + b)], 'bd')
        s.poly([(9, 13 + b), (23, 13 + b), (25, 23 + b + q * .4), (21.6, 21 + b), (19, 17.6 + b), (13, 17.6 + b), (10.4, 21 + b), (7, 23 + b - q * .4)] if v == 'front' else [(9, 12 + b), (23, 12 + b), (25, 23 + b + q * .4), (21, 24.6 + b), (16, 22.6 + b), (11, 24.6 + b), (7, 23 + b - q * .4)], 'qd', (None, 'q'))
        for sd in (-1, 1):
            s.ell(16 + sd * 7, 14.6 + b, 3.4, 2.8, 'q', ('qd', None)); s.px([(int(16 + sd * 8.4) - (sd > 0), yy + b) for yy in (18, 20, 22)], 'f')
        s.rect(15, 16 + b, 16, 17 + b, 'c', None)
        if v == 'back':
            s.px([(12, 21 + b), (15, 20 + b), (18, 21 + b)], 'f')
        s.ell(16, 10.6 + b, 6.8, 5.4, 'b', ('bd', 'bl')) if v == 'front' else s.ell(16, 8 + b, 6.2, 5, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 4, 6 + b), (16 + sd * 9, 3 + b), (16 + sd * 12, 6 + b)], 'bl', ol=True)
        if v == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 3.4, 10.4 + b, 2.1, 2.2, 'y', None, ol=False); X = int(16 + sd * 3) - (sd > 0); s.px([(X, 10 + b), (X, 11 + b)], 'e'); s.px([(X - 1, 9 + b)], 'w')
            s.px([(11, 7 + b), (12, 8 + b), (13, 8 + b), (18, 8 + b), (19, 8 + b), (20, 7 + b)], 'o'); s.line([(14, 14 + b), (17, 14 + b)], 'e')
            s.line([(22, 18 + b), (27, 19 + b), (28, 15 + b - q)], 'b', ol=True, w=2); s.line([(29, 20 + b - q), (29, 9 + b - q)], 's', ol=True); s.line([(29, 9 + b - q), (26, 13 + b), (29, 22 + b), (26, 27 + b)], 'f')
        else:
            shears(s, 16, 19, 1.3, op, b=b)
    return s.outline()


# ===================== 8. CIGALES-CLOCHES =====================
PG = dict(o='#1e1410', e='#1e1410', w='#ffffff', b='#cc9440', bd='#84571f', bl='#ffd98a', k='#5a4a58', kd='#3a2e3c', kl='#8c7c8c', v='#a8e0ff', vd='#5a9ccc', y='#fff04a', r='#ff5a4a')


def wing(s, P, f):
    s.poly(P, 'v', ('vd', 'w'), sh=(.4, .4))


def g1(v, f):
    s = Spr(PG); b = bob(f); q = swing(f); fl = [0, 1, 0, -.8][f]
    # cigale : tête large et plate, yeux écartés, ailes repliées en toit le long du grelot
    s.ell(16, 28.8, 6, 1, 'kd', None, ol=False)
    if v == 'side':
        s.ell(13, 19.6 + b, 7, 6.6, 'b', ('bd', 'bl')); s.line([(7, 22 + b), (19, 22 + b)], 'bd'); s.line([(16, 23 + b), (16, 25 + b)], 'o')
        wing(s, [(18, 12 + b), (9, 11 + b - fl), (1, 20 + b - fl), (1.4, 24 + b - fl), (9, 20 + b)], f); s.line([(4, 21 + b - fl), (15, 14 + b)], 'vd')
        s.poly([(16, 10 + b), (24, 9 + b), (27, 13 + b), (25, 18 + b), (17, 18.6 + b)], 'k', ('kd', 'kl')); s.ell(24.4, 11.6 + b, 2.4, 2.4, 'r', None); s.px([(24, 10 + b)], 'w'); s.px([(25, 12 + b)], 'e'); s.line([(21, 9 + b), (23, 5 + b)], 'k', ol=True); s.px([(23, 4 + b), (24, 4 + b)], 'y'); s.line([(19, 13 + b), (21, 15 + b)], 'bl')
        s.line([(20, 19 + b), (22, 23 + b)], 'k', ol=True); s.line([(17, 24 + b), (18 + q, 27 + b)], 'k', ol=True)
    else:
        s.ell(16, 20 + b, 7.4, 6.6, 'b', ('bd', 'bl')); s.line([(10, 22 + b), (21, 22 + b)], 'bd')
        if v == 'front':
            s.line([(16, 23 + b), (16, 26 + b)], 'o'); s.line([(15, 23 + b), (15, 26 + b)], 'o')
        for sd in (-1, 1):
            W = [(16 + sd * 5, 13 + b), (16 + sd * 10, 14 + b - fl), (16 + sd * 13.6, 24 + b - fl), (16 + sd * 9, 23 + b), (16 + sd * 6, 18 + b)] if v == 'front' else [(16 + sd * .8, 13 + b), (16 + sd * 7, 13 + b), (16 + sd * (11 + fl), 25 + b), (16 + sd * 6, 25.6 + b), (16 + sd * 1.4, 19 + b)]
            wing(s, W, f)
        s.poly([(8, 9 + b), (12, 6.6 + b), (20, 6.6 + b), (24, 9 + b), (23, 13.6 + b), (19, 16.6 + b), (13, 16.6 + b), (9, 13.6 + b)], 'k', ('kd', 'kl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 2, 6 + b), (16 + sd * 4, 2 + b)], 'k', ol=True); s.px([(16 + sd * 4 - (sd < 0), 1 + b), (16 + sd * 4, 1 + b)], 'y'); s.ell(16 + sd * 7.6, 9.6 + b, 2.5, 2.6, 'r', None)
            if v == 'front':
                X = int(16 + sd * 7.4) - (sd > 0); s.px([(X, 9 + b), (X, 10 + b)], 'e'); s.px([(X - 1, 8 + b)], 'w')
        if v == 'front':
            s.line([(13, 10 + b), (18, 10 + b)], 'bl'); s.px([(15, 9 + b), (16, 9 + b)], 'bl'); s.line([(14, 14 + b), (17, 14 + b)], 'kl')
    return s.outline()


def bell(s, x, y, w, h, b, f, clap=True):
    """cloche de bronze"""
    s.ell(x + [0, 1.4, 0, -1.4][f], y + h + .4 + b, 2.2, 2.2, 'bd', (None, 'b'))
    s.poly([(x - w * .42, y + b), (x + w * .42, y + b), (x + w * .62, y + h * .45 + b), (x + w * .74, y + h * .8 + b), (x + w, y + h + b), (x - w, y + h + b), (x - w * .74, y + h * .8 + b), (x - w * .62, y + h * .45 + b)], 'b', ('bd', 'bl'), sh=(.55, .4))
    s.line([(x - w + 1, y + h - 1 + b), (x + w - 2, y + h - 1 + b)], 'bl'); s.line([(x - w * .6, y + h * .5 + b), (x + w * .6 - 1, y + h * .5 + b)], 'bd')


def g2(v, f):
    s = Spr(PG); b = bob(f); q = swing(f); fl = [0, 2, 0, -1.6][f]
    if v == 'side':
        s.ell(15, 29, 8, 1, 'kd', None, ol=False)
        wing(s, [(15, 10 + b), (4, 1 + b + fl), (0, 6 + b + fl), (9, 14 + b)], f); wing(s, [(14, 12 + b), (2, 10 + b + fl * .7), (1, 16 + b + fl * .7), (11, 16 + b)], f)
        bell(s, 13, 11, 9, 13.4, b, f); s.px([(12, 14 + b), (11, 15 + b), (12, 15 + b), (11, 16 + b), (10, 17 + b)], 'y')
        s.ell(21, 10 + b, 6.4, 5.4, 'k', ('kd', 'kl')); s.poly([(16, 6.4 + b), (20, 3 + b), (26, 5.4 + b), (25, 7.4 + b)], 'b', ('bd', 'bl')); s.ell(23.4, 9.8 + b, 2.7, 2.7, 'r', None); s.px([(22, 9 + b)], 'w'); s.px([(24, 10 + b), (24, 11 + b)], 'e')
        s.line([(21, 4 + b), (25, .6 + b), (29, 2 + b)], 'k', ol=True); s.px([(29, 1 + b), (30, 1 + b), (30, 2 + b)], 'y')
        s.line([(20, 15 + b), (24, 18 + b), (22, 22 + b)], 'k', ol=True)
        if f % 2:
            for a in (-.6, 0, .6):
                s.px([(int(27 + 2.6 * math.cos(a)), int(20 + 6 * math.sin(a)))], 'y')
    else:
        s.ell(16, 29, 9, 1, 'kd', None, ol=False)
        for sd in (-1, 1):
            wing(s, [(16 + sd * 3, 10 + b), (16 + sd * 11, 1 + b + fl), (16 + sd * 15.6, 5 + b + fl), (16 + sd * 9, 14 + b)], f); wing(s, [(16 + sd * 4, 13 + b), (16 + sd * 15, 13 + b + fl * .6), (16 + sd * 14.6, 19 + b + fl * .6), (16 + sd * 6, 18 + b)], f)
        bell(s, 16, 12, 9.6, 13, b, f)
        if v == 'front':
            s.px([(16, 15 + b), (15, 16 + b), (16, 16 + b), (15, 17 + b), (14, 18 + b), (15, 16 + b), (17, 16 + b)], 'y')
        else:
            s.line([(16, 13 + b), (16, 23 + b)], 'bd')
        s.ell(16, 9 + b, 7.4, 5.2, 'k', ('kd', 'kl')); s.poly([(9.6, 7 + b), (12, 2.4 + b), (20, 2.4 + b), (22.4, 7 + b), (16, 5.8 + b)], 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 3, 3 + b), (16 + sd * 6, .6 + b)], 'k', ol=True); s.px([(16 + sd * 7 - (sd > 0), 0), (16 + sd * 7, 0), (16 + sd * 7, 1)], 'y')
            if v == 'front':
                s.ell(16 + sd * 5, 9.6 + b, 2.8, 2.7, 'r', None); X = int(16 + sd * 4.6) - (sd > 0); s.px([(X, 9 + b), (X, 10 + b)], 'e'); s.px([(X - 1, 8 + b)], 'w')
    return s.outline()


# ===================== 9. BLAIREAUX DE RACINES =====================
PB = dict(o='#1a1210', e='#1a1210', w='#ffffff', b='#6c5648', bd='#42332c', bl='#9c8470', c='#f0e6d8', cd='#c4b09c', r='#9a5e30', rl='#d09458', g='#6cc85a', gd='#3a8a44', t='#a8ffc0', td='#3fbf8a')


def roots(s, P, b=0, w=1):
    for L in P:
        s.line([(x, y + b) for x, y in L], 'r', ol=True, w=w); s.px([(int(L[0][0]), int(L[0][1] + b)), (int(L[-1][0]), int(L[-1][1] + b))], 'rl')


def leaf(s, x, y, sd=1):
    s.poly([(x, y), (x + sd * 2.6, y - 2.6), (x + sd * 5, y - 1), (x + sd * 2.6, y + .8)], 'g', ('gd', None))


def bface(s, x, y, b, k=1, ang=0):
    """masque de blaireau : trois bandes claires, yeux de lueur"""
    s.rect(x - 1.4 * k, y - 6 * k + b, x + .4 * k, y + 1 * k + b, 'c', None, ol=False)
    for sd in (-1, 1):
        s.poly([(x + sd * 7 * k, y - 2 * k + b), (x + sd * 5.6 * k, y - 4 * k + b), (x + sd * 4.4 * k, y + 3.6 * k + b), (x + sd * 6 * k, y + 3 * k + b)], 'c', ('cd', None), ol=False)
        X = int(x + sd * 3 * k) - (1 if sd > 0 else 1); s.rect(X, y - 1 + b, X + 1, y + 1 + b, 'bd', None, ol=False); s.px([(X, y + b), (X + 1, y + b), (X, y + 1 + b), (X + 1, y + 1 + b)], 't'); s.px([(X + (sd < 0), y + 1 + b)], 'e')
        if ang:
            s.px([(X - (sd < 0), y - 2 + b), (X, y - 1 + b), (X + 1, y - 1 + b), (X + 1 + (sd > 0), y - 2 + b)], 'o')
    s.ell(x, y + 3.6 * k + b, 3.2 * k, 2.2 * k, 'c', ('cd', None), ol=False); s.px([(x - 1, int(y + 2 * k) + b), (x, int(y + 2 * k) + b), (x - 1, int(y + 2 * k) + 1 + b), (x, int(y + 2 * k) + 1 + b)], 'e')


def bside(s, x, y, rx, ry, b, ang=0):
    s.ell(x, y + b, rx, ry, 'b', ('bd', 'bl')); s.poly([(x + 1, y - 1 + b), (x + rx + 3, y + 2 + b), (x + rx + 2.6, y + 4.4 + b), (x + 1, y + ry - .6 + b)], 'c', ('cd', None))
    s.poly([(x - 3, y - ry + 1 + b), (x + 2, y - ry + 1 + b), (x + rx, y + b), (x + 2, y - 1 + b)], 'c', None, ol=False); s.line([(x - 2, y + 1 + b), (x + rx, y + 1.4 + b)], 'bd', w=2)
    X, Y = int(x + 2), int(y); s.px([(X, Y + b), (X + 1, Y + b), (X, Y + 1 + b), (X + 1, Y + 1 + b)], 't'); s.px([(X + 1, Y + 1 + b)], 'e'); s.px([(int(x + rx + 2), Y + 2 + b), (int(x + rx + 1), Y + 2 + b)], 'e')
    if ang:
        s.px([(X - 1, Y - 1 + b), (X, Y - 1 + b), (X + 1, Y - 1 + b), (X + 2, Y + b)], 'o')


def b1(v, f):
    s = Spr(PB); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((11, -q), (18, q)):
            s.rect(x + d, 25, x + 1 + d, 28, 'bd')
        roots(s, [[(6, 21), (3, 23), (2, 20)]], b); s.ell(13.4, 21.4 + b, 7.4, 5, 'b', ('bd', 'bl')); s.px([(9, 19 + b), (12, 20 + b), (10, 23 + b), (14, 22 + b)], 'r')
        for x, d in ((8, q), (16, -q)):
            s.rect(x + d, 25, x + 2 + d, 29, 'bd', None); s.px([(x + 2 + d, 29), (x + d, 29)], 'cd')
        s.ell(15.6, 10.6 + b, 2, 2, 'b', ('bd', 'c')); bside(s, 19.4, 15.6, 6.4, 5.8, b); s.line([(17, 10 + b), (17, 6 + b)], 'gd', ol=True); leaf(s, 17, 6 + b); leaf(s, 17, 7 + b, -1)
    else:
        feet(s, ((10, -1), (19, 1)), 25, 2, f, 'bd', None, 'cd'); s.ell(16, 22.6 + b, 6.6, 5, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 6.6, 8.8 + b, 2.2, 2.2, 'b', ('bd', 'c'))
        s.ell(16, 14 + b, 8.4, 6.6, 'b', ('bd', 'bl')); s.line([(16, 8 + b), (16, 4 + b)], 'gd', ol=True); leaf(s, 16, 4 + b); leaf(s, 16, 5 + b, -1)
        if v == 'front':
            bface(s, 16, 13, b)
        else:
            s.rect(15, 9 + b, 16, 19 + b, 'c', None, ol=False); s.px([(12, 22 + b), (18, 24 + b), (20, 21 + b)], 'r'); roots(s, [[(16, 24), (18, 27), (20 + q, 26)]], b)
    return s.outline()


def b2(v, f):
    s = Spr(PB); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((9, -q), (19, q)):
            s.rect(x + d, 24, x + 2 + d, 28, 'bd')
        s.ell(12.6, 19 + b, 9.4, 6.4, 'b', ('bd', 'bl')); roots(s, [[(5, 15), (3, 11), (0, 12)], [(9, 13), (8, 8), (5, 6)], [(14, 13), (13, 9), (15, 6)], [(4, 20), (1, 21), (1, 25)]], b); leaf(s, 5, 6 + b, -1); leaf(s, 15, 6 + b)
        s.line([(5, 18 + b), (10, 20 + b), (16, 18 + b)], 'r'); s.line([(8, 23 + b), (14, 22 + b)], 'r')
        for x, d in ((6, q), (17, -q)):
            s.rect(x + d, 23, x + 3 + d, 29, 'bd', (None, 'b')); s.px([(x + d, 29), (x + 2 + d, 29), (x + 4 + d, 29)], 'c')
        s.ell(17.4, 9.4 + b, 2, 2.2, 'b', ('bd', 'c')); bside(s, 21, 14.6, 6.2, 5.6, b, 1)
    else:
        feet(s, ((8, -1), (20, 1)), 23, 3, f, 'bd', (None, 'b'), 'c')
        roots(s, [[(8, 15), (4, 12), (2, 14)], [(24, 15), (28, 12), (30, 14)], [(11, 8), (8, 3), (5, 4)], [(21, 8), (24, 3), (27, 4)]], b); leaf(s, 5, 4 + b, -1); leaf(s, 27, 4 + b)
        s.ell(16, 20 + b, 8.4, 6.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 6.6, 6.8 + b, 2.2, 2.2, 'b', ('bd', 'c'))
        s.ell(16, 12.4 + b, 8, 6.4, 'b', ('bd', 'bl'))
        if v == 'front':
            bface(s, 16, 11, b, 1, 1); s.line([(11, 22 + b), (15, 24 + b), (20, 22 + b)], 'r')
        else:
            s.rect(15, 7 + b, 16, 17 + b, 'c', None, ol=False); s.line([(10, 18 + b), (15, 21 + b), (21, 18 + b)], 'r'); s.line([(12, 24 + b), (19, 23 + b)], 'r'); roots(s, [[(16, 23), (18, 26), (21 + q, 26)]], b)
    return s.outline()


def b3(v, f):
    s = Spr(PB); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((8, -q), (20, q)):
            s.rect(x + d, 23, x + 3 + d, 28, 'bd')
        roots(s, [[(4, 14), (1, 9), (3, 5)], [(8, 11), (6, 5), (9, 1)], [(13, 11), (13, 5), (17, 2)], [(3, 19), (0, 18)], [(4, 22), (1, 25), (0, 29)]], b, 2); leaf(s, 3, 5 + b, -1); leaf(s, 9, 2 + b); leaf(s, 18, 3 + b)
        s.ell(12.4, 17.6 + b, 11, 8, 'b', ('bd', 'bl'))
        s.line([(3, 15 + b), (8, 18 + b), (14, 14 + b), (19, 17 + b)], 'r', w=2); s.line([(4, 21 + b), (10, 22 + b), (17, 20 + b)], 'r', w=2); s.ell(11, 18 + b, 2.2, 1.8, 'td', None, ol=False); s.px([(10, 17 + b), (11, 17 + b), (11, 18 + b)], 't')
        for x, d in ((4, q), (16, -q)):
            s.rect(x + d, 22, x + 5 + d, 29, 'bd', (None, 'b')); s.px([(x + i + d, 29) for i in (0, 2, 4, 6)], 'c'); s.line([(x + d, 24), (x + 4 + d, 26)], 'r')
        s.ell(17.4, 8.4 + b, 2.4, 2.6, 'b', ('bd', 'c')); bside(s, 21, 14, 7, 6.4, b, 1); s.px([(27, 19 + b), (25, 19 + b)], 'w')
    else:
        feet(s, ((5, -1), (22, 1)), 22, 4, f, 'bd', (None, 'b'), 'c')
        roots(s, [[(7, 14), (3, 9), (4, 5)], [(25, 14), (29, 9), (28, 5)], [(12, 7), (9, 2), (11, 0)], [(20, 7), (23, 2), (21, 0)], [(5, 19), (1, 19), (0, 23)], [(27, 19), (31, 19), (31, 23)]], b, 2); leaf(s, 4, 6 + b, -1); leaf(s, 29, 6 + b); leaf(s, 9, 2 + b, -1); leaf(s, 24, 2 + b)
        s.ell(16, 18.4 + b, 11.4, 8.4, 'b', ('bd', 'bl')); s.line([(6, 18 + b), (9, 22 + b), (7, 25 + b)], 'r', w=2); s.line([(25, 18 + b), (22, 22 + b), (24, 25 + b)], 'r', w=2)
        for sd in (-1, 1):
            s.ell(16 + sd * 7.4, 7 + b, 2.6, 2.6, 'b', ('bd', 'c'))
        if v == 'front':
            s.ell(16, 24 + b, 2.6, 1.8, 'td', None, ol=False); s.px([(15, 23 + b), (16, 24 + b)], 't'); s.ell(16, 13 + b, 8.8, 7.2, 'b', ('bd', 'bl')); bface(s, 16, 12, b, 1.1, 1); s.px([(13, 18 + b), (18, 18 + b)], 'w')
        else:
            s.ell(16, 11 + b, 8, 6.4, 'b', ('bd', 'bl')); s.rect(15, 5 + b, 16, 16 + b, 'c', None, ol=False); s.line([(9, 17 + b), (15, 20 + b), (22, 17 + b)], 'r', w=2); s.line([(10, 23 + b), (16, 21 + b), (21, 24 + b)], 'r', w=2); s.ell(16, 21 + b, 2.6, 2, 'td', None, ol=False); s.px([(15, 20 + b), (16, 21 + b)], 't')
    return s.outline()


# ===================== 10. SCINQUES DE SABLE =====================
PD = dict(o='#22140e', e='#22140e', w='#ffffff', b='#e2b45c', bd='#a8763a', bl='#ffe6a8', k='#7c4a34', c='#fff3d6', f='#e0644a', fd='#96322e', fl='#ff9e74', y='#6af0e0', s='#c89a58', sl='#f0cc8c')


def sand(s, x, y, w, f):
    """vague de sable au sol"""
    for i in range(int(w)):
        X = x - w / 2 + i; h = 1.4 + math.sin(i * .9 + f * 1.57) * .8; s.rect(X, y - h, X, y, 's', None, ol=False); s.px([(X, y - h)], 'sl')


def d1(v, f):
    s = Spr(PD); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(8, 24 + b), (4, 25 + b), (1, 22 + b + q)], 'b', ol=True, w=2); s.ell(13.6, 23 + b, 7.4, 3.8, 'b', ('bd', 'bl'))
        for x in (9, 12, 15):
            s.line([(x, 20 + b), (x, 23 + b)], 'k')
        for x, d in ((9, q), (17, -q)):
            s.rect(x + d, 26, x + 1 + d, 28, 'bd', None)
        s.ell(21, 18.6 + b, 6.4, 5.2, 'b', ('bd', 'bl')); s.ell(26, 20.4 + b, 3, 2.4, 'c', None, ol=False); s.line([(23, 22 + b), (28, 21 + b)], 'k'); eye2(s, 22, 16 + b, 'y', 2, 3, 1); s.poly([(15, 15 + b), (17, 11 + b), (20, 14 + b)], 'f', ('fd', 'fl')); sand(s, 15, 30, 24, f)
    else:
        s.line([(20, 24 + b), (26, 25 + b), (28, 21 + b + q)], 'b', ol=True, w=2) if v == 'front' else None
        for sd in (-1, 1):
            s.line([(16 + sd * 5, 23 + b), (16 + sd * 9, 26 - lift(f, sd))], 'bd', ol=True, w=2)
        s.ell(16, 23.4 + b, 6, 4.6, 'b', ('bd', 'bl')); s.ell(16, 25 + b, 3.4, 2.4, 'c', None, ol=False) if v == 'front' else None
        for sd in (-1, 1):
            s.poly([(16 + sd * 5, 11 + b), (16 + sd * 10, 8.4 + b), (16 + sd * 8.4, 14 + b)], 'f', ('fd', 'fl'))
        s.ell(16, 15 + b, 8, 6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 18.4 + b, 5.6, 2.2, 'c', None, ol=False); s.line([(12, 18 + b), (19, 18 + b)], 'k'); s.px([(14, 16 + b), (17, 16 + b)], 'k'); eye2(s, 10, 13 + b, 'y', 2, 3, 1); eye2(s, 20, 13 + b, 'y', 2, 3, -1)
        else:
            for y in (11, 14, 17, 22, 25):
                s.line([(13, y + b), (18, y + b)], 'k')
        sand(s, 16, 30, 24, f)
    return s.outline()


def d2(v, f):
    s = Spr(PD); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(7, 22 + b), (3, 21 + b), (1, 16 + b + q), (3, 12 + b + q)], 'b', ol=True, w=3); s.poly([(1, 13 + b + q), (3, 6 + b + q), (7, 11 + b + q)], 'f', ('fd', 'fl'))
        for x in (8, 12, 16):
            s.poly([(x - 1.6, 17 + b), (x - 1, 12 + b), (x + 2.4, 17 + b)], 'f', ('fd', 'fl'))
        s.ell(12.6, 20.6 + b, 8.4, 5, 'b', ('bd', 'bl')); s.ell(14, 23.4 + b, 6, 1.8, 'c', None, ol=False)
        for x in (8, 11, 14):
            s.line([(x, 17 + b), (x + 1, 20 + b)], 'k')
        for x, d in ((7, q), (17, -q)):
            s.rect(x + d, 24, x + 2 + d, 28, 'b', ('bd', None))
        s.poly([(13, 12 + b), (12, 4 + b), (20, 7 + b)], 'f', ('fd', 'fl')); s.ell(20.6, 13 + b, 6.4, 5.2, 'b', ('bd', 'bl')); s.poly([(22, 10.6 + b), (30.6, 13.6 + b), (30, 17 + b), (21, 18 + b)], 'b', ('bd', 'bl')); s.line([(22, 16 + b), (30, 15 + b)], 'k'); s.px([(24, 16 + b), (27, 16 + b)], 'w'); eye2(s, 21, 11 + b, 'y', 3, 2, 1, 1); sand(s, 14, 30, 26, f)
    else:
        for sd in (-1, 1):
            x = 8 if sd < 0 else 21
            s.rect(x, 24, x + 2, 28 - lift(f, sd), 'b', ('bd', None))
        if v == 'front':
            s.line([(22, 24 + b), (27, 23 + b), (29, 17 + b + q)], 'b', ol=True, w=2); s.poly([(27, 17 + b + q), (29, 11 + b + q), (31.6, 16 + b + q)], 'f', ('fd', 'fl'))
        s.ell(16, 21.4 + b, 7, 5.6, 'b', ('bd', 'bl')); s.ell(16, 23 + b, 4.2, 3.6, 'c', None, ol=False) if v == 'front' else None
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 9 + b), (16 + sd * 12, 3 + b), (16 + sd * 12.4, 11 + b), (16 + sd * 7, 16 + b)], 'f', ('fd', 'fl')); s.line([(16 + sd * 6, 11 + b), (16 + sd * 11, 6 + b)], 'fd')
        s.ell(16, 12 + b, 7.6, 5.8, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 16 + b, 5.6, 2.8, 'b', ('bd', 'bl')); s.line([(11, 17 + b), (20, 17 + b)], 'k'); s.px([(12, 18 + b), (19, 18 + b)], 'w'); s.px([(14, 15 + b), (17, 15 + b)], 'k'); eye2(s, 9, 11 + b, 'y', 3, 2, 1, 1); eye2(s, 20, 11 + b, 'y', 3, 2, -1, 1)
        else:
            for y in (8, 12, 16, 20):
                s.poly([(14.4, y + 2 + b), (16, y - 2 + b), (17.6, y + 2 + b)], 'f', ('fd', 'fl'))
            s.line([(16, 24 + b), (20, 26 + b), (24 + q, 24 + b)], 'b', ol=True, w=2)
        sand(s, 16, 30, 26, f)
    return s.outline()


def d3(v, f):
    s = Spr(PD); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(6, 22 + b), (2, 20 + b), (1, 13 + b + q), (4, 8 + b + q)], 'b', ol=True, w=3); s.poly([(1, 9 + b + q), (2, 1 + b + q), (6, 3 + b + q), (8, 8 + b + q)], 'f', ('fd', 'fl'))
        s.poly([(8, 15 + b), (7, 5 + b), (12, 8 + b), (15, 2 + b), (18, 9 + b), (19, 15 + b)], 'f', ('fd', 'fl')); s.line([(9, 13 + b), (9, 8 + b)], 'fd'); s.line([(14, 13 + b), (15, 6 + b)], 'fd')
        s.ell(12, 20 + b, 10, 6.6, 'b', ('bd', 'bl')); s.ell(14, 23.6 + b, 7, 2.4, 'c', None, ol=False)
        for x in (6, 10, 14):
            s.line([(x, 15 + b), (x + 1, 19 + b)], 'k', w=2)
        for x, d in ((4, q), (17, -q)):
            s.rect(x + d, 23, x + 4 + d, 28, 'b', ('bd', 'bl')); s.px([(x + i + d, 28) for i in (0, 2, 4)], 'w')
        s.ell(20.4, 13.4 + b, 7, 6, 'b', ('bd', 'bl')); s.poly([(16, 9 + b), (15.4, 2 + b), (20, 7 + b)], 'k', (None, None))
        s.poly([(20, 14 + b), (30, 17 + b), (28, 23 + b), (19, 21 + b)], 'fd', (None, 'f')); s.poly([(20, 9 + b), (31.4, 11.6 + b), (31.4, 15 + b), (21, 15.6 + b)], 'b', ('bd', 'bl')); s.poly([(19, 21 + b), (28.6, 22 + b), (26, 24.6 + b), (19, 23.4 + b)], 'b', ('bd', None))
        s.px([(23, 16 + b), (26, 16 + b), (29, 16 + b), (30, 16 + b), (22, 20 + b), (25, 21 + b), (27, 21 + b)], 'w'); eye2(s, 21, 11 + b, 'y', 3, 2, 1, 1); s.px([(30, 12 + b)], 'k'); sand(s, 15, 31, 30, f)
    else:
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 16 + b), (16 + sd * 11, 5 + b), (16 + sd * 15.6, 9 + b), (16 + sd * 15, 17 + b), (16 + sd * 10, 22 + b)], 'f', ('fd', 'fl')); s.line([(16 + sd * 8, 16 + b), (16 + sd * 12, 9 + b)], 'fd'); s.line([(16 + sd * 9, 19 + b), (16 + sd * 14, 14 + b)], 'fd')
        feet(s, ((6, -1), (21, 1)), 23, 4, f, 'b', ('bd', 'bl'), 'w')
        s.ell(16, 20 + b, 9.4, 7, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 7 + b), (16 + sd * 8.4, .6 + b), (16 + sd * 8.4, 8.6 + b)], 'k', None)
        s.ell(16, 11.4 + b, 9, 6.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(8, 14 + b), (24, 14 + b), (22.6, 21 + b), (16, 23.4 + b), (9.4, 21 + b)], 'fd', None); s.ell(16, 20 + b, 4, 1.8, 'fl', None, ol=False)
            s.px([(9, 15 + b), (12, 15 + b), (15, 15 + b), (16, 15 + b), (19, 15 + b), (22, 15 + b), (9, 16 + b), (22, 16 + b), (11, 21 + b), (20, 21 + b), (11, 20 + b), (20, 20 + b)], 'w')
            s.px([(14, 12 + b), (17, 12 + b)], 'k'); eye2(s, 8, 9 + b, 'y', 3, 2, 1, 1); eye2(s, 21, 9 + b, 'y', 3, 2, -1, 1); s.line([(13, 25 + b), (18, 25 + b)], 'c', w=1)
        else:
            for y, w in ((7, 2), (12, 2.6), (17, 3), (22, 2.6)):
                s.poly([(16 - w, y + 2 + b), (16, y - 3 + b), (16 + w, y + 2 + b)], 'f', ('fd', 'fl'))
            s.line([(16, 26 + b), (21, 28 + b), (27 + q, 25 + b)], 'b', ol=True, w=2)
        sand(s, 16, 31, 30, f)
    return s.outline()


NOMS = {'Laineret': (r1, PR), 'Rhinogel': (r2, PR), 'Givrecorne': (r3, PR), 'Filandine': (o1, PO), 'Tisseruine': (o2, PO), 'Grelotin': (g1, PG), 'Carillonde': (g2, PG),
        'Radicelle': (b1, PB), 'Blairacine': (b2, PB), 'Racinoire': (b3, PB), 'Scinquet': (d1, PD), 'Dunaris': (d2, PD), 'Sablombre': (d3, PD)}
