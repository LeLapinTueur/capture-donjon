"""Capture Donjon — outils/lot26.py : génération 2, les douze créatures sans évolution (dessins, pas encore dans le jeu)."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet


def brows(s, y, xl, xr, b=0):
    """sourcils froncés : œil gauche xl..xl+2, œil droit xr..xr+2"""
    s.px([(xl - 1, y - 1 + b), (xl, y + b), (xl + 1, y + b), (xl + 2, y + 1 + b), (xr + 3, y - 1 + b), (xr + 2, y + b), (xr + 1, y + b), (xr, y + 1 + b)], 'o')


# ---------- 1. épouvantail vivant (Plante / Ténèbres) ----------
P1 = dict(o='#1a1220', e='#1a1220', w='#ffffff', s='#e8c460', sd='#a87a2c', sl='#ffeaa0', h='#4a3a5e', hd='#2c2040', hl='#7a648e', t='#c88a54', td='#855230', g='#8aff6a', r='#c04848', rd='#7a2a34', k='#2a2438')


def straw(s, x, y, sd, b, n=4):
    for i in range(n):
        s.line([(x, y + b), (x + sd * 3.4, y - 2 + i * 1.5 + b)], 's' if i % 2 else 'sl')


def crow(s, x, y, b, f):
    s.ell(x, y + b, 2.2, 1.9, 'k', None); s.px([(int(x) + 2, int(y) - 1 + b), (int(x) + 3, int(y) - 1 + b)], 's'); s.px([(int(x), int(y) - 1 + b)], 'g')
    if f % 2:
        s.line([(x - 1, y + b), (x - 4, y - 2 + b)], 'k', ol=True)


def s1(v, f):
    s = Spr(P1); b = bob(f); q = swing(f); side = v == 'side'; x = 16 if not side else 15
    s.line([(x - .5, 24 + b), (x - .5, 30)], 't', ol=True, w=2)
    if not side:
        s.line([(4, 17 + b + q), (27, 17 + b - q)], 't', ol=True, w=2); straw(s, 5, 18 + q, -1, b); straw(s, 27, 18 - q, 1, b)
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 14.6 + b), (16 + sd * 10, 15 + b - sd * q), (16 + sd * 11, 21 + b - sd * q), (16 + sd * 8, 20 + b), (16 + sd * 4, 21 + b)], 'r', ('rd', None))
    s.poly([(x - 5, 14 + b), (x + 5, 14 + b), (x + 6.6, 25 + b), (x + 3, 24 + b), (x, 26.6 + b), (x - 3, 24 + b), (x - 6.6, 25 + b)], 'r', ('rd', None)); s.line([(x - 5, 20 + b), (x + 4, 20 + b)], 's', w=1)
    straw(s, x - 1, 15, -1, b, 3); straw(s, x, 15, 1, b, 3)
    if side:
        s.line([(14, 17 + b), (21, 18 + b + q)], 'r', ol=True, w=3); straw(s, 23, 19 + q, 1, b)
    s.ell(x + (1 if side else 0), 10 + b, 6, 5.4, 't', ('td', 's')); s.ell(x, 6.6 + b, 10, 1.9, 'h', ('hd', 'hl')); s.poly([(x - 5, 6 + b), (x - 3, 1 + b), (x + 2, .4 + b), (x + 6, -.6 + b), (x + 5, 6 + b)], 'h', ('hd', 'hl')); s.line([(x - 5, 5 + b), (x + 4, 5 + b)], 's')
    if v == 'front':
        s.poly([(10, 9 + b), (14, 10.4 + b), (13, 12.6 + b), (11, 12 + b)], 'k', None, ol=False); s.poly([(22, 9 + b), (18, 10.4 + b), (19, 12.6 + b), (21, 12 + b)], 'k', None, ol=False); s.px([(12, 11 + b), (19, 11 + b)], 'g'); s.line([(11, 13 + b), (12, 14 + b), (19, 14 + b), (20, 13 + b)], 'k'); s.px([(13, 13 + b), (16, 13 + b), (18, 13 + b), (14, 15 + b), (17, 15 + b)], 'k'); crow(s, 5, 14 + q, b, f)
    elif side:
        s.poly([(17, 9 + b), (21, 10 + b), (20, 12.4 + b), (18, 12 + b)], 'k', None, ol=False); s.px([(19, 11 + b)], 'g'); s.line([(17, 14 + b), (21, 14 + b)], 'k'); s.px([(18, 13 + b), (20, 13 + b)], 'k')
    else:
        s.line([(16, 15 + b), (16, 23 + b)], 'rd'); crow(s, 25, 14 - q, b, f)
    return s.outline()


# ---------- 2. gargouille de cathédrale (Roche / Ténèbres) ----------
P2 = dict(o='#15141e', e='#15141e', w='#ffffff', b='#7a7c90', bd='#4c4e64', bl='#aeb2c4', k='#363650', m='#5a9a6a', r='#ff6a4a', y='#ffd25a', c='#c4c8d4')


def s2(v, f):
    s = Spr(P2); b = bob(f); q = swing(f)
    if v == 'side':
        s.rect(6, 27, 23, 30, 'b', ('bd', None)); s.line([(7, 28), (22, 28)], 'bl'); s.poly([(13, 17 + b), (7, 6 + b - q), (1, 4 + b - q), (3, 9 + b - q), (0, 12 + b - q), (4, 14 + b - q), (4, 19 + b), (11, 21 + b)], 'k', (None, 'bd')); s.line([(12, 17 + b), (3, 6 + b - q)], 'b'); s.line([(12, 18 + b), (3, 12 + b - q)], 'b')
        s.line([(8, 23 + b), (4, 24 + b), (2, 21 + b + q)], 'b', ol=True, w=2); s.ell(13, 20.6 + b, 6.6, 6, 'b', ('bd', 'bl')); s.rect(15, 23, 19, 26, 'b', ('bd', 'bl')); s.rect(8, 24, 12, 26, 'bd', None); s.poly([(15, 8 + b), (13, 2 + b), (18, 6 + b)], 'c', None); s.ell(19.4, 12 + b, 6, 5.6, 'b', ('bd', 'bl')); s.poly([(21, 11 + b), (28.4, 13 + b), (28, 16.4 + b), (21, 17.4 + b)], 'b', ('bd', 'bl')); s.rect(21, 12 + b, 24, 15 + b, 'b', None, ol=False); eye2(s, 21, 10 + b, 'r', 3, 3, 1); s.px([(20, 9 + b), (21, 9 + b), (22, 9 + b), (23, 10 + b)], 'o'); s.line([(22, 16 + b), (27, 15 + b)], 'e'); s.px([(26, 14 + b), (23, 15 + b)], 'w'); s.px([(11, 17 + b), (12, 18 + b), (10, 22 + b), (17, 8 + b)], 'm')
    else:
        s.rect(6, 27, 25, 30, 'b', ('bd', None)); s.line([(7, 28), (24, 28)], 'bl')
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 17 + b), (16 + sd * 9, 6 + b - q), (16 + sd * 14.6, 3 + b - q), (16 + sd * 14, 8 + b - q), (16 + sd * 15.8, 12 + b - q), (16 + sd * 12.4, 14 + b), (16 + sd * 12, 19 + b), (16 + sd * 6, 22 + b)], 'k', (None, 'bd')); s.line([(16 + sd * 6, 17 + b), (16 + sd * 13, 5 + b - q)], 'b'); s.line([(16 + sd * 6, 18 + b), (16 + sd * 14, 12 + b - q)], 'b')
        s.ell(16, 21 + b, 7, 6.4, 'b', ('bd', 'bl'))
        for x in (9, 18):
            s.rect(x, 23 - 0, x + 4, 26, 'b', ('bd', 'bl')); s.px([(x, 26), (x + 2, 26), (x + 4, 26)], 'c')
        for sd in (-1, 1):
            s.poly([(16 + sd * 3, 7.6 + b), (16 + sd * 7.6, 1 + b), (16 + sd * 7, 9.6 + b)], 'c', ('b', None)); s.poly([(16 + sd * 6, 10 + b), (16 + sd * 10.4, 9.6 + b), (16 + sd * 7, 14 + b)], 'b', ('bd', None))
        s.ell(16, 12.4 + b, 7.4, 6.2, 'b', ('bd', 'bl'))
        if v == 'front':
            eye2(s, 10, 10 + b, 'r', 3, 3, 1); eye2(s, 19, 10 + b, 'r', 3, 3, -1); brows(s, 9, 10, 19, b); s.px([(15, 13 + b), (16, 13 + b)], 'bd'); s.poly([(12, 15 + b), (20, 15 + b), (18, 18 + b), (14, 18 + b)], 'k', None); s.px([(12, 15 + b), (19, 15 + b), (14, 17 + b), (17, 17 + b)], 'w'); s.px([(12, 21 + b), (13, 22 + b), (20, 20 + b), (18, 7 + b), (19, 8 + b), (11, 24 + b)], 'm'); s.line([(19, 21 + b), (17, 23 + b), (18, 25 + b)], 'bd')
        else:
            s.px([(12, 11 + b), (13, 12 + b), (19, 9 + b), (13, 21 + b), (18, 20 + b)], 'm'); s.line([(16, 18 + b), (16, 24 + b)], 'bd'); s.line([(16, 23 + b), (19 + q, 26), (22 + q, 25)], 'b', ol=True, w=2)
    return s.outline()


# ---------- 3. loup de brume (Spectre / Glace) ----------
P3 = dict(o='#1a2440', e='#1a2440', w='#ffffff', b='#9ab8dc', bd='#5e7cb0', bl='#dceefc', m='#c8dcf4', i='#7ae8ff', y='#ffe27a', n='#33466e')


def s3(v, f):
    s = Spr(P3); b = bob(f); q = swing(f)
    for i in range(24 if v == 'side' else 20):
        x = (4 if v == 'side' else 6) + i; h = 1.6 + math.sin(i * .9 + f * 1.57) * 1.5; s.rect(x, 30 - h, x, 30, 'm' if i % 3 else 'bd', None, ol=False)
    if v == 'side':
        s.poly([(9, 21 + b), (4, 17 + b + q), (0, 9 + b + q), (3, 11 + b + q), (3, 5 + b + q), (7, 10 + b + q), (9, 14 + b), (13, 16 + b)], 'b', ('bd', 'bl'))
        for x, d in ((8, q), (12, -q), (18, q), (21, -q)):
            s.line([(x, 22 + b), (x + d, 28)], 'bd' if x in (8, 18) else 'b', ol=True, w=2)
        s.ell(14, 19 + b, 8.4, 5, 'b', ('bd', 'bl')); s.poly([(14, 21 + b), (15, 10 + b), (22, 8 + b), (24, 16 + b), (21, 24 + b), (19, 21 + b), (17, 24 + b)], 'bl', ('b', 'w'))
        s.poly([(17, 7 + b), (17, 0 + b), (21, 5 + b)], 'b', ('bd', 'bl')); s.ell(21, 9.4 + b, 5.2, 4.8, 'b', ('bd', 'bl')); s.poly([(22, 8 + b), (30, 10.6 + b), (29.6, 13 + b), (22, 13.6 + b)], 'bl', ('b', None)); s.px([(29, 10 + b), (30, 11 + b)], 'e'); s.rect(22, 8 + b, 24, 9 + b, 'i', None, ol=False); s.px([(24, 9 + b), (24, 8 + b)], 'e'); s.line([(21, 7 + b), (24, 7 + b)], 'o'); s.px([(20, 6 + b), (21, 5 + b)], 'i')
    else:
        if v == 'front':
            s.poly([(21, 24 + b), (27, 21 + b), (30, 12 + b + q), (27, 14 + b + q), (27, 8 + b + q), (23, 14 + b), (21, 19 + b)], 'b', ('bd', 'bl'))
        for x, sd in ((11, -1), (18, 1)):
            s.line([(x, 23), (x, 28 - lift(f, sd))], 'b', ol=True, w=3)
        s.ell(16, 20.6 + b, 7, 5.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 2.4, 8 + b), (16 + sd * 6.6, .6 + b), (16 + sd * 8, 9.4 + b)], 'b', ('bd', 'bl')); s.poly([(16 + sd * 4.6, 7 + b), (16 + sd * 6.2, 3.6 + b), (16 + sd * 6.8, 8 + b)], 'n', None, ol=False)
        s.poly([(8, 14 + b), (24, 14 + b), (23, 20 + b), (19.4, 19.6 + b), (16, 25.4 + b), (12.6, 19.6 + b), (9, 20 + b)], 'bl', ('b', 'w')); s.poly([(7.4, 11 + b), (11, 6.6 + b), (21, 6.6 + b), (24.6, 11 + b), (20, 16 + b), (16, 19 + b), (12, 16 + b)], 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(13, 12.6 + b), (19, 12.6 + b), (17.4, 17.6 + b), (14.6, 17.6 + b)], 'bl', None, ol=False); s.rect(15, 15 + b, 16, 16 + b, 'e', None, ol=False); eye2(s, 10, 10 + b, 'i', 3, 2, 1); eye2(s, 19, 10 + b, 'i', 3, 2, -1); s.px([(9, 9 + b), (10, 9 + b), (11, 9 + b), (12, 10 + b), (22, 9 + b), (21, 9 + b), (20, 9 + b), (19, 10 + b)], 'o'); s.px([(15, 8 + b), (16, 8 + b), (15, 9 + b), (16, 9 + b), (15, 7 + b), (16, 10 + b)], 'i')
        else:
            s.line([(16, 8 + b), (16, 15 + b)], 'bl'); s.poly([(14, 21 + b), (18, 21 + b), (21 + q, 26), (16 + q, 30), (12 + q, 26)], 'b', ('bd', 'bl'))
    return s.outline()


# ---------- 4. casse-noisette à remontoir (Acier / Fée) ----------
P4 = dict(o='#1c1424', e='#1c1424', w='#ffffff', r='#d8405a', rd='#8c2040', rl='#ff8a98', s='#a8b4cc', sd='#64708e', sl='#e6eefa', g='#f2c14e', gd='#a06a20', p='#ffb8d8', k='#2a3058', f='#f4dcc8')


def s4(v, f):
    s = Spr(P4); b = bob(f); q = swing(f); key = [0, .8, 1.57, 2.36][f]
    if v == 'side':
        s.line([(8, 19 + b), (4, 19 + b)], 'g', ol=True); r = abs(math.cos(key)) * 3 + 1; s.ell(3.4, 19 + b - r * .7, 1.3, r * .7, 'g', ('gd', None)); s.ell(3.4, 19 + b + r * .7, 1.3, r * .7, 'g', ('gd', None))
        for x, d in ((11, q), (15, -q)):
            s.line([(x, 23 + b), (x + d, 27)], 's', ol=True, w=3); s.rect(x + d, 28, x + d + 4, 29, 'k', None)
        s.rect(9, 15 + b, 18, 23 + b, 'r', ('rd', 'rl')); s.rect(9, 20 + b, 18, 21 + b, 'w', None, ol=False); s.line([(14, 17 + b), (18 + q, 21 + b)], 'r', ol=True, w=2); s.ell(19.6 + q, 22 + b, 1.7, 1.7, 'w', None)
        s.rect(9, 7 + b, 18, 14 + b, 'f', ('p', 'w')); s.rect(15, 11 + b, 20, 12 + b, 'w', None); s.rect(15, 14 + b + (f % 2), 19, 15 + b + (f % 2), 's', ('sd', None)); s.rect(8, 1 + b, 18, 6 + b, 'k', None); s.rect(8, 5 + b, 20, 6 + b, 'g', None); s.ell(10, .6 + b, 1.6, 1.6, 'p', None); s.rect(16, 8 + b, 17, 10 + b, 'e', None, ol=False); s.px([(16, 8 + b)], 'w'); s.px([(14, 10 + b)], 'rl')
    else:
        if v == 'back':
            pass
        for x, sd in ((11, -1), (18, 1)):
            d = lift(f, sd); s.rect(x, 24, x + 3, 27 - d, 's', ('sd', 'sl')); s.rect(x - 1, 28 - d, x + 3, 29 - d, 'k', None)
        s.rect(10, 15 + b, 21, 24 + b, 'r', ('rd', 'rl')); s.rect(10, 21 + b, 21, 22 + b, 'w', None, ol=False)
        for sd in (-1, 1):
            d = lift(f, sd); s.line([(16 + sd * 8 - 1, 16 + b), (16 + sd * 8.6 - 1, 21 + b - d)], 'r', ol=True, w=2); s.ell(16 + sd * 8.6, 23 + b - d, 1.8, 1.8, 'w', ('s', None)); s.rect(16 + sd * 8 - 2, 15 + b, 16 + sd * 8 + 1, 16 + b, 'g', ('gd', None))
        s.rect(10, 6 + b, 21, 14 + b, 'f' if v == 'front' else 'w', ('p', 'w')); s.rect(9, 0 + b, 22, 6 + b, 'k', None); s.rect(9, 5 + b, 22, 6 + b, 'g', None)
        if v == 'front':
            s.poly([(16, .6 + b), (17.4, 2.4 + b), (16, 4.6 + b), (14.6, 2.4 + b)], 'p', None, ol=False)
            for x in (11, 18):
                s.rect(x, 8 + b, x + 2, 10 + b, 'e', None, ol=False); s.px([(x, 8 + b)], 'w')
            s.px([(11, 11 + b), (20, 11 + b)], 'rl'); s.poly([(16, 11 + b), (9.6, 10 + b), (12, 13 + b)], 'w', None); s.poly([(16, 11 + b), (22.4, 10 + b), (20, 13 + b)], 'w', None); s.rect(13, 13 + b + (f % 2), 18, 15 + b + (f % 2), 's', ('sd', None)); s.px([(14, 13 + b + (f % 2)), (16, 13 + b + (f % 2)), (18, 13 + b + (f % 2))], 'w'); s.px([(15, 17 + b), (15, 19 + b), (16, 17 + b), (16, 19 + b)], 'g'); s.line([(11, 16 + b), (14, 20 + b)], 'g'); s.line([(20, 16 + b), (17, 20 + b)], 'g')
        else:
            r = abs(math.cos(key)) * 4 + 1.4; s.ell(16 - r * .7, 18.6 + b, r * .7, 2.4, 'g', ('gd', None)); s.ell(16 + r * .7, 18.6 + b, r * .7, 2.4, 'g', ('gd', None)); s.ell(16, 18.6 + b, 1.2, 1.2, 'gd', None)
    return s.outline()


# ---------- 5. dragon de papier plié (Dragon / Psy) ----------
P5 = dict(o='#22203e', e='#22203e', w='#ffffff', b='#f0ecfa', bd='#b4acd8', bl='#ffffff', a='#e86a9a', ad='#a83a6e', al='#ffa8c4', v='#7a6ae0', vd='#4a3ca8', g='#f2c14e')


def fold(s, P, a, b=0):
    """facette de papier : une couleur unie par pli"""
    s.poly([(x, y + b) for x, y in P], a, None)


def s5(v, f):
    s = Spr(P5); b = bob(f); q = swing(f); w = [0, 2, 0, -2][f]
    if v == 'side':
        fold(s, [(11, 20), (4, 23), (0, 15 + q)], 'bd', b); fold(s, [(4, 23), (0, 15 + q), (1, 12 + q)], 'a', b)
        for x, d in ((10, q), (17, -q)):
            fold(s, [(x, 21), (x + 4, 21), (x + 1 + d, 30 - b)], 'bd', b)
        fold(s, [(7, 21), (13, 15), (21, 17), (19, 24), (11, 25)], 'b', b); fold(s, [(7, 21), (19, 24), (11, 25)], 'bd', b)
        fold(s, [(17, 18), (22, 6), (25, 9), (21, 20)], 'b', b); fold(s, [(17, 18), (22, 6), (20, 17)], 'bd', b)
        fold(s, [(20, 7), (25, 3), (31.6, 9), (25, 11)], 'b', b); fold(s, [(22, 9), (31.6, 9), (25, 11.6)], 'a', b); fold(s, [(21, 6), (17, 1), (24, 4)], 'v', b); s.rect(25, 6 + b, 26, 7 + b, 'e', None, ol=False); s.px([(25, 6 + b)], 'g')
        fold(s, [(16, 18), (12, 3 - w), (4, 6 - w)], 'v', b); fold(s, [(16, 18), (4, 6 - w), (6, 14)], 'vd', b); fold(s, [(12, 3 - w), (4, 6 - w), (8, 7 - w * .6)], 'a', b)
    else:
        if v == 'back' or True:
            for sd in (-1, 1):
                fold(s, [(16 + sd * 4, 18), (16 + sd * 11, 3 - w), (16 + sd * 15.8, 9 - w)], 'v', b); fold(s, [(16 + sd * 4, 18), (16 + sd * 15.8, 9 - w), (16 + sd * 14, 16 - w * .5)], 'vd', b); fold(s, [(16 + sd * 11, 3 - w), (16 + sd * 15.8, 9 - w), (16 + sd * 11.6, 8.6 - w * .7)], 'a', b)
        for x, sd in ((12, -1), (20, 1)):
            d = lift(f, sd); fold(s, [(x - 3, 22), (x + 3, 22), (x + sd, 30 - d - b)], 'bd', b)
        fold(s, [(16, 12), (23, 20), (16, 27), (9, 20)], 'b', b); fold(s, [(16, 12), (23, 20), (16, 27)], 'bd', b)
        if v == 'front':
            fold(s, [(16, 17), (19, 20.6), (16, 24), (13, 20.6)], 'a', b)
        fold(s, [(12, 6), (9, -.4), (15.6, 4)], 'v', b); fold(s, [(20, 6), (23, -.4), (16.4, 4)], 'v', b)
        fold(s, [(16, 2), (23, 8), (16, 16), (9, 8)], 'b', b); fold(s, [(16, 2), (23, 8), (16, 16)], 'bd', b)
        if v == 'front':
            fold(s, [(16, 9), (18.8, 11.6), (16, 16), (13.2, 11.6)], 'a', b); s.poly([(11, 7 + b), (14.6, 8.4 + b), (13, 10 + b)], 'e', None, ol=False); s.poly([(21, 7 + b), (17.4, 8.4 + b), (19, 10 + b)], 'e', None, ol=False); s.px([(13, 8 + b), (18, 8 + b)], 'g')
        else:
            s.line([(16, 3 + b), (16, 26 + b)], 'vd'); fold(s, [(16, 21), (19, 25), (16 + q, 31 - b), (13, 25)], 'a', b)
    return s.outline()


# ---------- 6. lézard à collerette de feu (Dragon / Feu) ----------
P6 = dict(o='#1e1014', e='#1e1014', w='#ffffff', b='#9a5a34', bd='#5e3220', bl='#cc8a54', r='#ff5a2a', rd='#b02a1c', y='#ffd040', yl='#fff2a0', c='#f0d8a8', g='#6af0c8')


def frill(s, x, y, R, b, f, a0=0, a1=6.283, n=14):
    """collerette en flammes"""
    for col, k in (('rd', 1.0), ('r', .82), ('y', .52)):
        P = []
        for i in range(n * 2 + 1):
            a = a0 + (a1 - a0) * i / (n * 2); r = R * k * (1 if i % 2 else .76) * (1 + .07 * math.sin(i * 1.7 + f * 1.57)); P.append((x + math.cos(a) * r, y + math.sin(a) * r + b))
        s.poly(P if a1 - a0 > 6 else P + [(x, y + b)], col, None, ol=col == 'rd')


def s6(v, f):
    s = Spr(P6); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(10, 22 + b), (5, 24 + b), (1, 21 + b + q), (1, 16 + b + q)], 'b', ol=True, w=2); s.ell(2, 14.6 + b + q, 1.8, 2.4, 'r', ('rd', 'y'))
        for x, d in ((10, q * 1.5), (15, -q * 1.5)):
            s.line([(x, 22 + b), (x - 1, 25 + b), (x + d, 29)], 'bd' if x == 10 else 'b', ol=True, w=2); s.line([(x + d, 30), (x + d + 4, 30)], 'c')
        s.ell(12.6, 20 + b, 6.6, 5, 'b', ('bd', 'bl')); s.line([(8, 17 + b), (9, 21 + b)], 'bd'); s.line([(11, 16 + b), (12, 20 + b)], 'bd'); s.poly([(13, 21 + b), (17, 9 + b), (21, 12 + b), (18, 23 + b)], 'c', None); frill(s, 18, 11, 10.6, b, f, 1.7, 4.9, 8); s.ell(20.6, 10 + b, 5.4, 4.6, 'b', ('bd', 'bl')); s.poly([(22, 7.4 + b), (29.6, 9.6 + b), (29, 12.4 + b), (22, 13.6 + b)], 'b', ('bd', 'bl')); s.rect(22, 8 + b, 24, 11 + b, 'b', None, ol=False); eye2(s, 21, 8 + b, 'g', 3, 3, 1); s.line([(22, 12 + b), (29, 12 + b)], 'e'); s.px([(24, 13 + b), (27, 13 + b)], 'w'); s.line([(18, 18 + b), (21, 20 + b)], 'b', ol=True)
    else:
        feet(s, ((11, -1), (18, 1)), 24, 3, f, 'b', ('bd', None), 'c')
        if v == 'front':
            s.line([(20, 26 + b), (25, 27 + b), (28, 24 + b + q)], 'b', ol=True, w=2); s.ell(29.4, 22 + b + q, 1.7, 2.2, 'r', ('rd', 'y'))
        s.ell(16, 22 + b, 6, 5.4, 'b', ('bd', 'bl')); 
        if v == 'front':
            s.ell(16, 23 + b, 3.4, 3.6, 'c', None, ol=False)
        frill(s, 16, 12, 13, b, f); s.ell(16, 12 + b, 6, 5.4, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 14.6 + b, 3.6, 2.4, 'bl', None, ol=False); eye2(s, 11, 10 + b, 'g', 3, 3, 1); eye2(s, 18, 10 + b, 'g', 3, 3, -1); s.px([(15, 13 + b), (16, 13 + b)], 'bd'); s.line([(13, 16 + b), (18, 16 + b)], 'e'); s.px([(14, 17 + b), (17, 17 + b)], 'w')
        else:
            s.px([(14, 9 + b), (18, 11 + b), (15, 14 + b)], 'bd'); s.line([(16, 23 + b), (17 + q, 26), (15 + q, 29)], 'b', ol=True, w=2)
            for sd in (-1, 1):
                s.line([(16 + sd * 3, 19 + b), (16 + sd * 4, 23 + b)], 'bd')
    return s.outline()


# ---------- 7. cygne ballerine (Glace / Fée) ----------
P7 = dict(o='#26244a', e='#26244a', w='#ffffff', b='#f4f6ff', bd='#b4bce4', i='#94e4ff', id='#4c9cd4', il='#e6fbff', p='#ffa0c8', pd='#cc5c94', pl='#ffd6e8', k='#383460', y='#ffb04a')


def tutu(s, x, y, w, b, f):
    for j, (c, dy, k) in enumerate((('pd', 1.6, 1), ('p', 0, .94), ('pl', -1.6, .74))):
        P = [(x - w * k * .5, y - 2.4 + dy + b)]; n = 8
        for i in range(n * 2 + 1):
            u = i / (n * 2); X = x - w * k + 2 * w * k * u; P.append((X, y + dy + (1.6 if i % 2 else 0) + math.sin(u * math.pi) * 1.6 + math.sin(i + f * 1.57) * .4 + b))
        P.append((x + w * k * .5, y - 2.4 + dy + b)); s.poly(P, c, None, ol=j == 0)


def s7(v, f):
    s = Spr(P7); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((13, q), (16, -q)):
            s.line([(x, 23 + b), (x + d, 29)], 'p', ol=True); s.px([(x + d, 30), (x + d + 1, 30)], 'pd')
        s.poly([(10, 19 + b), (3, 14 + b + q), (1, 9 + b + q), (5, 11 + b), (6, 7 + b), (10, 13 + b)], 'i', ('id', 'il')); s.ell(13, 18.6 + b, 6.4, 4.8, 'b', ('bd', None)); tutu(s, 13, 21.4, 11, b, f)
        s.line([(17, 17 + b), (21, 13 + b), (20, 8 + b), (18, 5 + b), (20, 3 + b)], 'b', ol=True, w=3); s.ell(21.6, 5 + b, 3.6, 3, 'b', ('bd', None)); s.poly([(24, 4 + b), (29, 6 + b), (24, 7.4 + b)], 'y', None); s.px([(23, 5 + b), (24, 5 + b)], 'k'); s.rect(22, 4 + b, 22, 5 + b, 'e', None, ol=False)
        for x, h in ((19, 3), (21, 4), (23, 3)):
            s.poly([(x - 1, 2 + b), (x, 2 - h + b), (x + 1, 2 + b)], 'i', (None, 'il'))
        s.poly([(8, 17 + b), (11, 7 + b - q), (16, 5 + b - q), (15, 11 + b), (17, 13 + b), (14, 18 + b)], 'b', ('bd', None)); s.px([(12, 9 + b - q), (13, 12 + b)], 'i')
    else:
        for x, sd in ((14, -1), (17, 1)):
            d = lift(f, sd); s.line([(x, 23), (x, 29 - d)], 'p', ol=True); s.px([(x, 30 - d)], 'pd')
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 18 + b), (16 + sd * 7, 9 + b - q * .6), (16 + sd * 13, 4 + b - q), (16 + sd * 12, 9 + b - q), (16 + sd * 15, 10 + b - q), (16 + sd * 11, 14 + b), (16 + sd * 12, 17 + b), (16 + sd * 6, 20 + b)], 'b', ('bd', None)); s.px([(int(16 + sd * 11), int(8 + b - q)), (int(16 + sd * 9), 12 + b)], 'i')
        s.ell(16, 17.6 + b, 5, 5, 'b', ('bd', None)); tutu(s, 16, 21.4, 12.4, b, f); s.rect(14, 10 + b, 17, 16 + b, 'b', ('bd', None)); s.ell(16, 8.4 + b, 5.6, 4.4, 'b', ('bd', None))
        for x, h in ((12.6, 3), (16, 4.6), (19.4, 3)):
            s.poly([(x - 1.4, 4.4 + b), (x, 4 - h + b), (x + 1.4, 4.4 + b)], 'i', ('id', 'il'))
        if v == 'front':
            for x in (12, 18):
                s.rect(x, 7 + b, x + 1, 9 + b, 'e', None, ol=False); s.px([(x, 7 + b)], 'w')
            s.poly([(14.4, 9 + b), (17.6, 9 + b), (16, 12.6 + b)], 'y', None, ol=False); s.px([(11, 10 + b), (20, 10 + b)], 'p'); s.px([(15, 16 + b), (16, 16 + b), (15, 17 + b), (16, 17 + b)], 'i')
        else:
            s.poly([(14, 19 + b), (18, 19 + b), (19, 14 + b), (16, 11.6 + b), (13, 14 + b)], 'i', ('id', 'il')); s.poly([(16, 19 + b), (11, 17 + b), (11, 22 + b)], 'p', ('pd', None)); s.poly([(16, 19 + b), (21, 17 + b), (21, 22 + b)], 'p', ('pd', None))
    return s.outline()


# ---------- 8. homard en armure (Acier / Combat) ----------
P8 = dict(o='#161422', e='#161422', w='#ffffff', b='#5a78a8', bd='#34486e', bl='#9ab8dc', r='#d84a3a', rd='#8a2424', rl='#ff8a6a', g='#e8b84a', gd='#946020', k='#262c46', y='#ffe27a')


def gant(s, x, y, sd, k, b, op=0):
    """pince-gantelet"""
    s.ell(x, y + b, 3.6 * k, 3.2 * k, 'r', ('rd', 'rl')); s.poly([(x - sd * 1 * k, y - 2 * k + b), (x + sd * (2 + op) * k, y - 7.6 * k + b), (x + sd * 4 * k, y - 1 * k + b)], 'r', ('rd', 'rl')); s.poly([(x - sd * 3 * k, y - 1.6 * k + b), (x - sd * (2.4 + op) * k, y - 6.4 * k + b), (x - sd * .2 * k, y - 2.4 * k + b)], 'r', ('rd', 'rl')); s.rect(x - 2.6 * k, y + 2 * k + b, x + 2 * k, y + 3 * k + b, 'g', ('gd', None))


def s8(v, f):
    s = Spr(P8); b = bob(f); q = swing(f); op = [0, .5, 0, .5][f]
    if v == 'side':
        for i, x in enumerate((10, 14, 18)):
            s.line([(x, 23 + b), (x + (q if i % 2 else -q), 29)], 'rd', ol=True, w=2)
        for i, (x, y) in enumerate(((2.6, 25), (5, 23), (8, 21))):
            s.ell(x, y + b + q * .3, 3.2, 3.2, 'b', ('bd', 'bl')); 
        s.poly([(3, 26 + b), (0, 22 + b + q), (0, 29 + b)], 'r', ('rd', None)); s.ell(14, 18 + b, 7, 7.4, 'b', ('bd', 'bl')); s.line([(9, 17 + b), (19, 15 + b)], 'g'); s.line([(9, 21 + b), (19, 20 + b)], 'bd'); s.poly([(13, 13 + b), (12, 6 + b), (18, 3 + b), (23, 6 + b), (23, 13 + b)], 'b', ('bd', 'bl')); s.rect(18, 8 + b, 23, 10 + b, 'k', None, ol=False); s.rect(20, 8 + b, 21, 9 + b, 'y', None, ol=False); s.line([(13, 6 + b), (9, 2 + b), (3, 2 + b + q)], 'r', ol=True); s.line([(17, 5 + b), (22, 1 + b), (28, 1 + b + q)], 'r', ol=True); s.line([(18, 16 + b), (23, 19 + b)], 'rd', ol=True, w=2); gant(s, 26, 18, 1, 1.05, b, op)
    else:
        for sd in (-1, 1):
            for i in (0, 1):
                s.line([(16 + sd * 5, 23 + b + i * 2), (16 + sd * 9, 24 + b + i * 2), (16 + sd * 10, 28 + i - lift(f, sd * (1 if i else -1)))], 'rd', ol=True)
        s.poly([(12, 26 + b), (20, 26 + b), (22, 30), (10, 30)], 'r', ('rd', 'rl')); s.ell(16, 19.6 + b, 7.4, 7.4, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 3, 6 + b), (16 + sd * 7, 1.4 + b), (16 + sd * 13, 1 + b + q * sd)], 'r', ol=True); s.ell(16 + sd * 7.6, 14.4 + b, 3, 2.6, 'b', ('bd', 'bl')); s.line([(16 + sd * 9, 16 + b), (16 + sd * 11.4, 18 + b)], 'rd', ol=True, w=2); gant(s, 16 + sd * 11.6, 13.4, sd, 1.05, b, op)
        s.poly([(10, 13 + b), (10, 6 + b), (16, 2.4 + b), (22, 6 + b), (22, 13 + b), (16, 15.6 + b)], 'b', ('bd', 'bl'))
        if v == 'front':
            s.rect(11, 8 + b, 20, 10 + b, 'k', None, ol=False); eye2(s, 12, 8 + b, 'y', 2, 2, 1); eye2(s, 18, 8 + b, 'y', 2, 2, -1); s.line([(16, 3 + b), (16, 14 + b)], 'g')
            for y in (17, 20, 23):
                s.line([(11, y + b), (20, y + b)], 'bd' if y != 17 else 'g')
            s.poly([(16, 18 + b), (18.4, 20.4 + b), (16, 24 + b), (13.6, 20.4 + b)], 'g', ('gd', None))
        else:
            for y in (15, 18.4, 21.8, 25):
                s.poly([(10, y + b), (22, y + b), (21, y + 3 + b), (11, y + 3 + b)], 'b', ('bd', 'bl'))
    return s.outline()


# ---------- 9. autruche de foudre (Électrik / Sol) ----------
P9 = dict(o='#1c1812', e='#1c1812', w='#ffffff', b='#4a4038', bd='#2c2620', bl='#7e7060', y='#ffd634', yd='#d08a1c', yl='#fff6b0', p='#e8a884', pd='#b06c50', s='#d8b070', c='#7af0ff')


def zig(s, x, y, a, L, b, w=1):
    """plume en éclair"""
    dx, dy = math.cos(a), math.sin(a); nx, ny = -dy, dx
    P = [(x, y), (x + dx * L * .4 + nx * 1.6, y + dy * L * .4 + ny * 1.6), (x + dx * L * .45 - nx * 1.2, y + dy * L * .45 - ny * 1.2), (x + dx * L, y + dy * L)]
    s.line([(X, Y + b) for X, Y in P], 'y', ol=True, w=w); s.px([(int(P[-1][0]), int(P[-1][1]) + b)], 'yl')


def s9(v, f):
    s = Spr(P9); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((11, q * 2), (15, -q * 2)):
            s.line([(x, 20 + b), (x + 1 + d * .4, 24 + b), (x + d, 29)], 'p' if x == 15 else 'pd', ol=True, w=2); s.line([(x + d, 30), (x + d + 4, 30)], 'pd', ol=True)
        for a, L in ((3.5, 9), (3.05, 10), (2.6, 8)):
            zig(s, 7, 15, a, L * .75, b, 2)
        s.ell(12, 16 + b, 8, 6, 'b', ('bd', 'bl'))
        for a, L, x in ((-2.4, 7, 9), (-1.9, 7, 12)):
            zig(s, x, 13, a, L, b)
        s.poly([(6, 16 + b), (14, 14 + b), (15, 19 + b), (9, 21 + b)], 'bl', ('b', 'w')); s.line([(18, 14 + b), (21, 10 + b), (21, 5 + b)], 'p', ol=True, w=2); s.ell(22.4, 4.6 + b, 3.6, 3, 'p', ('pd', None)); s.poly([(25, 4 + b), (30.4, 5.6 + b), (25, 7 + b)], 's', None); eye2(s, 23, 3 + b, 'c', 2, 2, 1); zig(s, 21, 2, -2, 3.4, b * 0); 
        if f % 2:
            s.px([(3 , 28), (4, 27), (19, 28), (20, 27)], 'c')
    else:
        for x, sd in ((12, -1), (18, 1)):
            d = lift(f, sd) * 2; s.line([(x, 20), (x, 28 - d)], 'p', ol=True, w=2); s.line([(x - 1, 29 - d), (x + 2, 29 - d)], 'pd', ol=True)
        if v == 'front':
            for a in (-2.7, -2.1, -1.04, -.44):
                zig(s, 16 + math.cos(a) * 6, 14 + math.sin(a) * 4, a, 9, b, 2)
        s.ell(16, 17 + b, 8.4, 6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 13 + b), (16 + sd * 12, 16 + b - q * sd), (16 + sd * 9.6, 18 + b), (16 + sd * 11, 21 + b), (16 + sd * 6, 21.6 + b)], 'bl', ('b', 'w'))
        if v == 'back':
            for a in (-2.5, -2, -1.57, -1.14, -.64):
                zig(s, 16, 19, a, 12.6, b, 2)
        s.line([(15, 14 + b), (15, 6 + b)], 'p', ol=True, w=2); s.ell(16, 5.4 + b, 4.2, 3.6, 'p', ('pd', None))
        if v == 'front':
            eye2(s, 12, 4 + b, 'c', 3, 3, 1); eye2(s, 17, 4 + b, 'c', 3, 3, -1); s.poly([(14, 7 + b), (18, 7 + b), (16, 9.6 + b)], 's', None); s.poly([(15, 15 + b), (17.6, 15 + b), (16.4, 17.4 + b), (18, 17.4 + b), (14.6, 21.6 + b), (15.4, 18.6 + b), (14, 18.6 + b)], 'y', None, ol=False)
        zig(s, 16, 2.4, -1.9, 3.2, 0)
    return s.outline()


# ---------- 10. chat des toits aux yeux de lanterne (Ténèbres / Feu) ----------
P10 = dict(o='#100c18', e='#100c18', w='#ffffff', b='#322a48', bd='#1e1830', bl='#584c7a', y='#ffc23a', yl='#fff4b0', yd='#e0701c', r='#d8503a', rd='#8a2a28', g='#8a94a8')


def lant(s, x, y, r, b):
    s.ell(x, y + b, r + .8, r + .9, 'yd', None, ol=False); s.ell(x, y + b, r, r + .1, 'y', None, ol=False); s.ell(x - .3, y - .3 + b, r * .5, r * .6, 'yl', None, ol=False); s.line([(x, y - r + .6 + b), (x, y + r - 1 + b)], 'e')


def s10(v, f):
    s = Spr(P10); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(9, 21 + b), (4, 20 + b), (2, 14 + b + q), (5, 9 + b + q), (3, 6 + b + q)], 'b', ol=True, w=2); s.ell(4, 4.4 + b + q, 2, 2.6, 'y', ('yd', 'yl'))
        for x, d in ((9, q), (13, -q), (19, q), (22, -q)):
            s.line([(x, 22 + b), (x + d, 29)], 'bd' if x in (9, 19) else 'b', ol=True, w=2)
        s.poly([(7, 22 + b), (9, 16 + b), (14, 14 + b), (20, 16 + b), (24, 20 + b), (22, 24 + b), (10, 24 + b)], 'b', ('bd', 'bl')); s.poly([(17, 9 + b), (17, 2 + b), (21, 7 + b)], 'b', ('bd', 'bl')); s.ell(21.6, 12 + b, 6, 5.4, 'b', ('bd', 'bl')); s.poly([(25, 12 + b), (28.6, 14 + b), (25, 16.4 + b)], 'b', None); lant(s, 23, 11, 2.2, b); s.px([(28, 14 + b)], 'r'); s.rect(17, 17 + b, 22, 18 + b, 'r', None); s.ell(22, 20 + b, 1.4, 1.6, 'y', ('yd', None)); s.line([(24, 15 + b), (27, 16 + b)], 'e'); s.line([(27, 13 + b), (31, 12 + b)], 'g')
    else:
        if v == 'front':
            s.line([(21, 26 + b), (27, 25 + b), (29, 19 + b + q), (26, 14 + b + q), (28, 10 + b + q)], 'b', ol=True, w=2); s.ell(29, 8 + b + q, 2, 2.6, 'y', ('yd', 'yl'))
        feet(s, ((11, -1), (18, 1)), 25, 3, f, 'b', ('bd', None)); s.poly([(12, 17 + b), (20, 17 + b), (23, 24 + b), (21, 28 + b), (11, 28 + b), (9, 24 + b)], 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 2, 7 + b), (16 + sd * 7.6, -.4 + b), (16 + sd * 8.4, 10 + b)], 'b', ('bd', 'bl')); s.poly([(16 + sd * 4.6, 6.6 + b), (16 + sd * 7, 2.6 + b), (16 + sd * 7.2, 8 + b)], 'rd' if v == 'front' else 'bd', None, ol=False)
        s.ell(16, 12 + b, 8.4, 6.4, 'b', ('bd', 'bl')); s.rect(11, 18 + b, 20, 19 + b, 'r', None)
        if v == 'front':
            lant(s, 12, 11.4, 2.6, b); lant(s, 20, 11.4, 2.6, b); s.px([(15, 14 + b), (16, 14 + b)], 'r'); s.px([(14, 16 + b), (15, 15 + b), (16, 15 + b), (17, 16 + b)], 'e'); s.px([(13, 16 + b), (18, 16 + b)], 'w'); s.ell(16, 21 + b, 1.7, 2, 'y', ('yd', 'yl'))
            for sd in (-1, 1):
                s.line([(16 + sd * 7, 14 + b), (16 + sd * 11.6, 13 + b)], 'g'); s.line([(16 + sd * 7, 15 + b), (16 + sd * 11, 16 + b)], 'g')
        else:
            s.line([(16, 24 + b), (19 + q, 27), (17 + q, 30)], 'b', ol=True, w=2)
    return s.outline()


# ---------- 11. scolopendre-train (Insecte / Électrik) ----------
P11 = dict(o='#161622', e='#161622', w='#ffffff', b='#3a8a8a', bd='#20525c', bl='#7ad0c4', r='#c8503a', rd='#7e2a24', y='#ffe05a', yl='#fffbd0', s='#8a90a4', sd='#50566c', c='#7ae8ff', k='#2a2c40')


def wagon(s, x, y, w, h, b, f, i, col='b'):
    s.rect(x, y + b, x + w, y + h + b, col, (col + 'd', 'bl' if col == 'b' else 'y')); s.rect(x + 1, y + 1.6 + b, x + w - 1, y + 3 + b, 'y' if (i + f) % 3 else 'yl', None, ol=False)
    for k in (0, 1):
        s.line([(x + 1 + k * (w - 2), y + h + 1 + b), (x + 1 + k * (w - 2) + (1 if (f + i + k) % 2 else -1), 29)], 'sd', ol=True)


def s11(v, f):
    s = Spr(P11); b = bob(f); q = swing(f); d = lambda i: 1 if (f + i) % 4 == 1 else 0
    if v == 'side':
        s.line([(3, 19), (1, 15), (0, 13)], 'r', ol=True)
        for i, x in enumerate((1, 7, 13)):
            wagon(s, x, 18 - d(i), 5, 7, 0, f, i); s.px([(x + 6, 23)], 's')
        s.poly([(19, 25), (19, 14), (22, 11), (28, 12), (31, 18), (31, 25)], 'r', ('rd', 'y')); s.poly([(27, 13), (30, 17), (30, 18), (25, 18), (25, 13)], 'c', None); s.rect(20, 14, 23, 17, 'c', None); s.ell(29.4, 21.6, 1.8, 1.8, 'y', (None, 'yl')); s.rect(26, 25, 31, 27, 's', ('sd', None))
        for k in (20, 24, 28):
            s.line([(k, 27), (k + (1 if (f + k) % 2 else -1), 29)], 'sd', ol=True)
        s.line([(23, 11), (25, 6), (30, 5 + q)], 's', ol=True); s.line([(21, 11), (20, 6), (16, 3 + q)], 's', ol=True); s.px([(30, 5 + q), (16, 3 + q)], 'c'); s.line([(20, 21), (26, 21)], 'y')
    else:
        # corps qui ondule derrière la motrice
        if v == 'front':
            for i, (x, y) in enumerate(((20, 1.6), (21, 5), (18, 8))):
                s.rect(x - 4, y, x + 4, y + 4, 'b', ('bd', 'bl')); s.line([(x - 5, y + 3), (x - 7, y + 5 - d(i))], 'sd', ol=True); s.line([(x + 5, y + 3), (x + 7, y + 5 - d(i + 1))], 'sd', ol=True)
        for sd in (-1, 1):
            for k in (0, 1, 2):
                s.line([(16 + sd * 7, 19 + k * 3), (16 + sd * 11, 20 + k * 3), (16 + sd * 12, 23 + k * 2.6 - lift(f, sd * (1 if k % 2 else -1)))], 'sd', ol=True)
        if v == 'front':
            for sd in (-1, 1):
                s.line([(16 + sd * 3, 12 + b), (16 + sd * 7, 8 + b), (16 + sd * 12, 9 + b + q * sd)], 's', ol=True); s.px([(int(16 + sd * 12), int(9 + b + q * sd))], 'c')
            s.poly([(9, 28), (8, 17 + b), (11, 11 + b), (21, 11 + b), (24, 17 + b), (23, 28)], 'r', ('rd', 'y')); s.poly([(10.6, 18 + b), (12, 13 + b), (20, 13 + b), (21.4, 18 + b)], 'c', None); s.line([(12, 15 + b), (15, 14 + b)], 'w'); eye2(s, 12, 15 + b, 'k', 2, 3, 1); eye2(s, 18, 15 + b, 'k', 2, 3, -1)
            for sd in (-1, 1):
                s.ell(16 + sd * 4.6, 22.6 + b, 2.2, 2.2, 'y', (None, 'yl'))
            s.rect(14, 21 + b, 17, 22 + b, 'k', None, ol=False); s.poly([(10, 26 + b), (22, 26 + b), (19, 29.6), (13, 29.6)], 's', ('sd', 'w'))
        else:
            s.rect(9, 6 + b, 22, 14 + b, 'r', ('rd', None)); s.rect(8, 13 + b, 23, 20 + b, 'b', ('bd', 'bl')); s.rect(8, 20 + b, 23, 28, 'b', ('bd', 'bl')); s.rect(11, 22 + b, 20, 25 + b, 'y' if f % 2 else 'yl', None); s.line([(16, 26), (17 + q, 29), (15 + q, 31)], 'r', ol=True)
            for sd in (-1, 1):
                s.line([(16 + sd * 3, 6 + b), (16 + sd * 7, 1 + b)], 's', ol=True)
    return s.outline()


# ---------- 12. masque de théâtre hanté (Spectre / Combat) ----------
P12 = dict(o='#1a1022', e='#1a1022', w='#ffffff', b='#f0e4d0', bd='#b89c8c', r='#d83a4e', rd='#8a1e38', k='#2c2040', kl='#5a4480', m='#8a5ae0', ml='#c8a0ff', g='#f2c14e', gd='#9a661e', t='#7affd8')


def fist(s, x, y, b, r=3):
    """poing d'ombre"""
    s.ell(x, y + b, r, r, 'm', ('k', 'ml')); s.px([(int(x) - 1, int(y) + b), (int(x) + 1, int(y) + b)], 'kl')


def s12(v, f):
    s = Spr(P12); b = bob(f); q = swing(f); j = f % 2
    if v == 'side':
        s.poly([(8, 8 + b), (18, 6 + b), (19, 22 + b), (15, 27), (12 + q, 30), (10, 26), (6 + q, 29), (6, 22 + b), (3, 24 + b + q), (5, 14 + b)], 'k', (None, 'kl')); s.px([(8, 18 + b), (11, 23 + b), (7, 24 + b)], 'm')
        s.poly([(16, 4 + b), (22, 3 + b), (25, 9 + b), (28, 12 + b), (24.6, 14 + b), (24, 20 + b), (17, 22 + b), (19, 13 + b)], 'b', ('bd', 'w')); s.poly([(17, 4 + b), (14, -1 + b), (21, 3 + b)], 'g', ('gd', None)); s.px([(22, 9 + b), (23, 9 + b), (22, 8 + b)], 'e'); s.px([(23, 9 + b)], 't'); s.poly([(20, 16 + b), (24, 16 + b), (23, 19 + b + j), (20, 19 + b + j)], 'rd', None, ol=False); s.line([(20, 6 + b), (23, 6 + b)], 'r'); s.px([(21, 12 + b), (22, 12 + b)], 'r'); fist(s, 26 + q, 24, b, 3.4); fist(s, 11 - q, 20, b, 2.8)
    else:
        s.poly([(8, 8 + b), (24, 8 + b), (26, 18 + b), (24, 25 + b), (22 + q, 30), (19, 26), (16 + q, 31), (13, 26), (10 + q, 30), (8, 25 + b), (6, 18 + b)], 'k', (None, 'kl'))
        if v == 'front':
            for sd in (-1, 1):
                s.poly([(16 + sd * 4, 5 + b), (16 + sd * 9.6, -1 + b), (16 + sd * 8.4, 7 + b)], 'g', ('gd', None))
            s.poly([(7.6, 5 + b), (16, 3 + b), (24.4, 5 + b), (24.6, 14 + b), (21, 21 + b), (16, 24 + b), (11, 21 + b), (7.4, 14 + b)], 'b', ('bd', 'w')); s.poly([(9, 9 + b), (14.4, 11 + b), (13, 13.6 + b), (10, 12.6 + b)], 'e', None, ol=False); s.poly([(23, 9 + b), (17.6, 11 + b), (19, 13.6 + b), (22, 12.6 + b)], 'e', None, ol=False); s.px([(12, 11 + b), (12, 12 + b), (19, 11 + b), (19, 12 + b)], 't')
            s.line([(9, 7 + b), (13, 9 + b)], 'r', w=2); s.line([(22, 7 + b), (18, 9 + b)], 'r', w=2); s.poly([(11, 16 + b), (21, 16 + b), (19, 20 + b + j), (13, 20 + b + j)], 'rd', None); s.px([(12, 16 + b), (14, 16 + b), (17, 16 + b), (19, 16 + b), (14, 19 + b + j), (17, 19 + b + j)], 'w'); s.px([(9, 15 + b), (22, 15 + b), (10, 16 + b), (21, 16 + b)], 'r'); s.px([(15, 5 + b), (16, 5 + b), (15, 6 + b), (16, 6 + b)], 'g')
        else:
            s.ell(16, 12 + b, 8, 7.6, 'k', (None, 'kl')); s.line([(9, 11 + b), (22, 11 + b)], 'r', ol=True); s.poly([(16, 11 + b), (12, 16 + b + q), (14, 18 + b + q)], 'r', ('rd', None)); s.poly([(16, 11 + b), (20, 16 + b - q), (18, 18 + b - q)], 'r', ('rd', None)); s.px([(12, 21 + b), (19, 23 + b), (15, 25 + b)], 'm')
        for sd in (-1, 1):
            fist(s, 16 + sd * 12.4, 20 - q * sd * 1.4, b, 3.3)
    return s.outline()


NOMS = {'Pailletrouille': (s1, P1), 'Gargouillis': (s2, P2), 'Loubrouillard': (s3, P3), 'Croquenoix': (s4, P4), 'Origadrac': (s5, P5), 'Collerflamme': (s6, P6),
        'Cygivre': (s7, P7), 'Homarmure': (s8, P8), 'Autrufoudre': (s9, P9), 'Chalumière': (s10, P10), 'Scolorail': (s11, P11), 'Mascarage': (s12, P12)}
