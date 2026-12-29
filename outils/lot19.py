"""Capture Donjon — outils/lot19.py : génération 2, familles des boss 1 à 5 (dessins à valider, pas encore dans le jeu).
Ténèbres : crapauds de nuit. Acier : sangliers de ferraille aimantés. Dragon/Roche : serpents d'os fossiles.
Spectre/Feu : aigrettes à feux follets. Fée/Psy : paons à miroirs."""
import math
from pixel import Spr, bob, lift, swing


def stars(s, P, b, col='m'):
    for i, (x, y) in enumerate(P):
        s.px([(x, y + b)], 'w' if i % 3 == 0 else col)


def eye2(s, x, y, col='y', w=2, h=3, look=0, ang=0):
    """œil coloré, pupille sombre, reflet"""
    s.rect(x, y, x + w - 1, y + h - 1, col, None, ol=False)
    px = x + (w - 1 if look > 0 else 0)
    s.px([(px, yy) for yy in range(y + 1, y + h)], 'e'); s.px([(x + (0 if look > 0 else w - 1), y)], 'w')
    if ang:
        s.px([(x + i, y - 1) for i in range(-1, w + 1)], 'o')


def feet(s, xs, y, w, f, col, shade=None, toe=None):
    for x, sd in xs:
        d = lift(f, sd); s.rect(x, y, x + w, 29 - d, col, shade)
        if toe:
            s.px([(x + i, 29 - d) for i in range(0, w + 1, 2)], toe)


# ===================== 1. CRAPAUDS DE NUIT =====================
PT = dict(o='#0e0b1c', e='#0e0b1c', w='#ffffff', b='#5a508e', bd='#382f62', bl='#9084cc', k='#1d1840', kl='#3b3278', m='#fff0a8', y='#ffb04a',
          g='#d0508e', gd='#7e2858', c='#c4b8ee', t='#7ae0f0')


def t1(v, f):
    s = Spr(PT); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(12, 14 + b), (6, 13 + b + q), (1, 8 + b + q), (2, 15 + b), (1, 21 + b - q), (7, 20 + b), (12, 22 + b)], 'k', (None, 'kl')); stars(s, [(5, 14), (3, 12), (8, 17)], b)
        s.rect(15 + q, 24, 17 + q, 28, 'bd'); s.rect(19 - q, 24, 22 - q, 29, 'b', ('bd', None))
        s.ell(19, 18 + b, 8.6, 7.8, 'b', ('bd', 'bl')); s.ell(21, 22 + b, 5.4, 3, 'c', None, ol=False)
        s.ell(23, 14.4 + b, 3, 3.2, 'c', None); eye2(s, 23, 13 + b, 'y', 2, 3, 1); s.line([(23, 20 + b), (27, 19 + b)], 'o'); s.px([(20, 19 + b), (21, 19 + b)], 'g')
    else:
        if v == 'front':
            s.poly([(20, 22 + b), (27, 20 + b), (30, 13 + b + q), (31, 20 + b), (29, 26 + b), (22, 26 + b)], 'k', (None, 'kl')); stars(s, [(28, 19), (26, 23), (29, 23)], b)
        feet(s, ((10, -1), (19, 1)), 24, 3, f, 'b', ('bd', None))
        s.ell(16, 17.4 + b, 9.4, 8.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 22 + b, 5.6, 3.4, 'c', None, ol=False)
            for x, l in ((9, 1), (19, -1)):
                s.ell(x + 2, 14 + b, 3.2, 3.4, 'c', None); eye2(s, x + 1, 12 + b, 'y', 2, 4, l)
            s.line([(14, 20 + b), (15, 21 + b), (16, 21 + b), (17, 20 + b)], 'o'); s.px([(8, 19 + b), (9, 19 + b), (22, 19 + b), (23, 19 + b)], 'g')
        else:
            stars(s, [(12, 12), (19, 14), (14, 18), (21, 19), (17, 10)], b)
            s.poly([(12, 20 + b), (20, 20 + b), (22, 25 + b), (18 + q, 30), (15, 27 + b), (10, 28 + b)], 'k', (None, 'kl')); stars(s, [(14, 23), (18, 25), (16, 21)], b)
    return s.outline()


def t2(v, f):
    s = Spr(PT); b = bob(f); q = swing(f)
    if v == 'side':
        s.ell(7 - q * .5, 25, 5.4, 3.6, 'bd', None); s.rect(3 - q, 27, 9 - q, 29, 'b', ('bd', None))
        s.ell(14, 19.6 + b, 11, 8, 'b', ('bd', 'bl')); s.ell(18, 22.6 + b, 7, 5, 'k', (None, 'kl'), ol=False); stars(s, [(15, 23), (18, 21), (21, 24), (18, 25)], b)
        s.rect(20 + q, 24, 23 + q, 29, 'b', ('bd', None)); s.px([(24 + q, 29), (25 + q, 29)], 'b')
        s.poly([(14, 16 + b), (18, 11 + b), (27, 12 + b), (30, 16 + b), (27, 19 + b), (17, 19 + b)], 'b', ('bd', 'bl')); s.line([(18, 17 + b), (30, 16 + b)], 'o'); s.line([(19, 18 + b), (27, 18 + b)], 'g')
        s.ell(20.4, 9.4 + b, 3.4, 3.4, 'b', ('bd', 'bl')); eye2(s, 20, 8 + b, 'y', 3, 3, 1)
        s.px([(6, 15 + b), (9, 13 + b), (12, 15 + b), (8, 18 + b)], 'bl')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 9, 24, 4.2, 4.4, 'bd', None); x = 3 if sd < 0 else 23
            s.rect(x, 27, x + 5, 29, 'b', ('bd', None))
        s.ell(16, 19.6 + b, 11, 8.4, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 23 + b, 7, 5, 'k', (None, 'kl')); stars(s, [(12, 23), (15, 21), (18, 25), (20, 22), (14, 26), (17, 23)], b)
            for x, l in ((8, 1), (20, -1)):
                s.ell(x + 2, 10 + b, 3.8, 3.8, 'b', ('bd', 'bl')); eye2(s, x + 1, 9 + b, 'y', 3, 3, l)
            s.line([(7, 15 + b), (10, 17 + b), (21, 17 + b), (24, 15 + b)], 'o'); s.line([(11, 18 + b), (20, 18 + b)], 'g')
            feet(s, ((9, -1), (20, 1)), 25, 2, f, 'b', ('bd', None))
        else:
            for sd in (-1, 1):
                s.ell(16 + sd * 6, 10.6 + b, 3.6, 3.4, 'b', ('bd', 'bl'))
            s.px([(11, 15 + b), (16, 14 + b), (20, 16 + b), (13, 20 + b), (18, 21 + b), (22, 20 + b), (9, 20 + b)], 'bl'); stars(s, [(14, 17), (19, 18), (16, 24)], b)
    return s.outline()


def t3(v, f):
    s = Spr(PT); b = bob(f); q = swing(f)
    if v == 'side':
        s.ell(7 - q * .5, 24, 6.6, 5, 'bd', None); s.rect(1 - q, 27, 9 - q, 29, 'b', ('bd', None))
        s.ell(13.4, 18 + b, 12.6, 10, 'b', ('bd', 'bl')); s.ell(17, 21.6 + b, 9.4, 6.8, 'k', (None, 'kl')); stars(s, [(11, 22), (14, 19), (17, 24), (20, 20), (22, 23), (14, 26), (18, 17)], b)
        s.line([(14, 22 + b), (17, 20 + b), (20, 21 + b), (19, 23 + b), (16, 23 + b)], 't')
        s.poly([(10, 13 + b), (16, 5 + b), (27, 7 + b), (31.4, 13 + b), (31, 16 + b), (12, 16 + b)], 'b', ('bd', 'bl'))
        s.poly([(13, 14 + b), (31.4, 13 + b), (30, 18 + b), (24, 20 + b), (15, 18 + b)], 'gd', (None, 'g')); s.px([(17, 14 + b), (21, 14 + b), (25, 14 + b), (29, 14 + b), (19, 18 + b), (24, 19 + b), (17, 15 + b), (21, 15 + b), (25, 15 + b), (29, 15 + b)], 'w')
        s.ell(19, 4.8 + b, 4, 3.8, 'b', ('bd', 'bl')); eye2(s, 19, 3 + b, 'y', 3, 4, 1, 1)
        s.rect(21 + q, 25, 25 + q, 29, 'b', ('bd', None)); s.px([(4, 13 + b), (7, 10 + b), (5, 17 + b), (10, 9 + b)], 'bl')
        s.poly([(11, 7 + b), (13, 1 + b), (15, 6 + b)], 'k', (None, 'kl')); s.poly([(6, 10 + b), (6, 4 + b), (10, 8 + b)], 'k', (None, 'kl'))
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 11, 23.4, 4.4, 5.4, 'bd', None); x = 0 if sd < 0 else 25
            s.rect(x, 27, x + 6, 29, 'b', ('bd', None))
        s.ell(16, 17.6 + b, 13.6, 10.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 2, 7 + b), (16 + sd * 4, .6 + b), (16 + sd * 6, 7 + b)], 'k', (None, 'kl'))
            s.ell(16 + sd * 9, 6.6 + b, 4.2, 4.2, 'b', ('bd', 'bl'))
        if v == 'front':
            for x, l in ((6, 1), (23, -1)):
                eye2(s, x, 5 + b, 'y', 3, 4, l, 1)
            s.poly([(4, 11.6 + b), (28, 11.6 + b), (25, 17 + b), (16, 19 + b), (7, 17 + b)], 'gd', (None, None)); s.ell(16, 16.6 + b, 5, 1.8, 'g', None, ol=False)
            for x in (7, 11, 15, 19, 23):
                s.px([(x, 12 + b), (x + 1, 12 + b), (x, 13 + b)], 'w')
            s.px([(10, 17 + b), (21, 17 + b), (10, 16 + b), (21, 16 + b)], 'w')
            s.ell(16, 23.4 + b, 9.4, 5, 'k', (None, 'kl')); stars(s, [(9, 23), (12, 21), (12, 26), (20, 21), (23, 23), (20, 26), (16, 27)], b)
            s.line([(13, 24 + b), (15, 22 + b), (18, 22 + b), (19, 24 + b), (17, 25 + b), (15, 24 + b)], 't')
            feet(s, ((7, -1), (21, 1)), 26, 3, f, 'b', ('bd', None))
        else:
            s.ell(16, 18 + b, 9, 7, 'k', (None, 'kl')); stars(s, [(10, 17), (13, 14), (15, 19), (19, 15), (22, 19), (18, 22), (12, 21), (16, 12)], b); s.line([(13, 18 + b), (16, 16 + b), (19, 18 + b), (17, 20 + b)], 't')
    return s.outline()


# ===================== 2. SANGLIERS DE FERRAILLE =====================
PS = dict(o='#14151f', e='#14151f', w='#ffffff', b='#8b93a6', bd='#565d70', bl='#c9d1de', r='#c0683c', rd='#7c3c24', rl='#ee9c62', a='#3e4558', al='#6a748c',
          m='#e8484c', md='#9c2432', y='#ffd24a', t='#8af0ff')


def magnet(s, x, y, sd=1, k=1):
    """défense en fer à cheval : rouge, bouts blancs"""
    s.line([(x, y), (x + sd * 2 * k, y + 1), (x + sd * 3 * k, y - 1), (x + sd * 3 * k, y - 3 * k)], 'm', ol=True, w=2)
    s.rect(x + sd * 3 * k, y - 4 * k, x + sd * 3 * k + 1, y - 3 * k, 'w', None, ol=False)


def s1(v, f):
    s = Spr(PS); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(6, 19 + b), (3, 17 + b), (4, 14 + b), (2, 13 + b)], 'al', ol=True)
        for x, d in ((9, -q), (18, q)):
            s.rect(x + d, 24, x + 1 + d, 28, 'a')
        s.ell(13.5, 20 + b, 8, 6, 'r', ('rd', 'rl')); s.poly([(9, 15 + b), (17, 14 + b), (18, 24 + b), (10, 25 + b)], 'b', ('bd', 'bl')); s.px([(11, 17 + b), (16, 16 + b), (11, 23 + b), (16, 22 + b)], 'a')
        for x, d in ((7, q), (16, -q)):
            s.rect(x + d, 24, x + 2 + d, 29, 'b', ('bd', None)); s.px([(x + i + d, 29) for i in range(3)], 'a')
        s.poly([(15, 13 + b), (15.6, 8 + b), (19.6, 11.6 + b)], 'r', ('rd', 'rl'))
        s.ell(21, 17 + b, 6.4, 5.8, 'b', ('bd', 'bl')); s.rect(25, 16 + b, 29, 20 + b, 'a', (None, 'al')); s.px([(29, 17 + b), (29, 19 + b)], 'o')
        eye2(s, 21, 14 + b, 'y', 2, 3, 1); s.rect(24, 20 + b, 25, 22 + b, 'm', None); s.px([(24, 20 + b), (25, 20 + b)], 'w')
    else:
        feet(s, ((9, -1), (20, 1)), 24, 2, f, 'b', ('bd', None), 'a')
        s.ell(16, 21.6 + b, 7.6, 5.4, 'r', ('rd', 'rl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 9 + b), (16 + sd * 8.4, 4 + b), (16 + sd * 8.4, 11.6 + b)], 'r', ('rd', 'rl'))
        s.ell(16, 14 + b, 8.4, 7, 'b', ('bd', 'bl'))
        if v == 'front':
            s.rect(12, 16 + b, 19, 20 + b, 'a', (None, 'al')); s.px([(14, 18 + b), (17, 18 + b), (14, 17 + b), (17, 17 + b)], 'o')
            eye2(s, 9, 11 + b, 'y', 2, 3, 1); eye2(s, 21, 11 + b, 'y', 2, 3, -1)
            for x in (9, 21):
                s.rect(x, 19 + b, x + 1, 21 + b, 'm', None); s.px([(x, 19 + b), (x + 1, 19 + b)], 'w')
            s.px([(13, 8 + b), (18, 8 + b)], 'a'); s.line([(16, 7 + b), (16, 11 + b)], 'bd')
        else:
            s.line([(16, 7 + b), (16, 20 + b)], 'bd'); s.px([(12, 11 + b), (19, 11 + b), (12, 17 + b), (19, 17 + b)], 'a'); s.line([(16, 21 + b), (18, 23 + b), (16 + q, 26 + b)], 'al', ol=True)
    return s.outline()


def s2(v, f):
    s = Spr(PS); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(4, 17 + b), (1, 14 + b), (2, 10 + b)], 'al', ol=True)
        for x, d in ((7, -q), (18, q)):
            s.rect(x + d, 23, x + 2 + d, 28, 'a')
        s.ell(12.6, 16.6 + b, 10.4, 8.4, 'b', ('bd', 'bl'))
        s.poly([(3, 12 + b), (8, 9 + b), (9, 21 + b), (4, 21 + b)], 'r', ('rd', 'rl')); s.line([(13, 9 + b), (13, 24 + b)], 'bd'); s.px([(11, 12 + b), (11, 21 + b), (15, 11 + b), (15, 22 + b), (6, 14 + b), (6, 19 + b)], 'a')
        # crinière de clous
        for x, h in ((6, 4), (9, 2), (12, 1), (15, 1), (18, 2)):
            s.poly([(x - 1.4, 9 + b), (x - 2, h + b), (x + 1.6, 9 + b)], 'a', (None, 'al'))
        for x, d in ((4, q), (15, -q)):
            s.rect(x + d, 22, x + 4 + d, 26, 'b', ('bd', 'bl')); s.rect(x + d, 27, x + 4 + d, 29, 'a', (None, 'al'))
        s.ell(21, 15 + b, 7.4, 7, 'b', ('bd', 'bl')); s.poly([(15, 11 + b), (15, 5 + b), (20, 9 + b)], 'r', ('rd', 'rl'))
        # groin en enclume
        s.poly([(23, 13.6 + b), (31.6, 13.6 + b), (29.6, 16.6 + b), (28, 18 + b), (30, 21 + b), (23, 21 + b), (24.4, 18 + b)], 'a', (None, 'al'))
        magnet(s, 23, 21 + b, 1, 1); eye2(s, 21, 11 + b, 'y', 3, 3, 1, 1)
        if f % 2:
            s.px([(29, 9 + b), (30, 10 + b), (29, 11 + b)], 't')
    else:
        feet(s, ((7, -1), (20, 1)), 23, 4, f, 'b', ('bd', 'bl'))
        for x, sd in ((7, -1), (20, 1)):
            s.rect(x, 27 - lift(f, sd), x + 4, 29 - lift(f, sd), 'a', (None, 'al'))
        s.ell(16, 18.6 + b, 10.4, 7.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 7, 12 + b), (16 + sd * 11.6, 14 + b), (16 + sd * 10, 22 + b), (16 + sd * 7, 21 + b)], 'r', ('rd', 'rl'))
        for x, h in ((9, 4), (12.6, 1.4), (16, .4), (19.4, 1.4), (23, 4)):
            s.poly([(x - 1.8, 9 + b), (x, h + b), (x + 1.8, 9 + b)], 'a', (None, 'al'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 8 + b), (16 + sd * 11.4, 5 + b), (16 + sd * 9.4, 12 + b)], 'r', ('rd', 'rl'))
        s.ell(16, 13.4 + b, 9, 7.4, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(8.6, 15 + b), (23.4, 15 + b), (21, 18 + b), (19.6, 19.4 + b), (21.4, 23 + b), (10.6, 23 + b), (12.4, 19.4 + b), (11, 18 + b)], 'a', (None, 'al')); s.px([(14, 17 + b), (17, 17 + b), (14, 18 + b), (17, 18 + b)], 'o')
            magnet(s, 10, 22 + b, -1); magnet(s, 20, 22 + b, 1)
            eye2(s, 9, 10 + b, 'y', 3, 3, 1, 1); eye2(s, 20, 10 + b, 'y', 3, 3, -1, 1); s.line([(16, 7 + b), (16, 13 + b)], 'bd')
        else:
            s.line([(16, 7 + b), (16, 25 + b)], 'bd'); s.px([(12, 12 + b), (19, 12 + b), (12, 20 + b), (19, 20 + b)], 'a'); s.line([(16, 20 + b), (18, 22 + b), (16 + q, 26 + b)], 'al', ol=True)
    return s.outline()


# ===================== 3. SERPENTS D'OS =====================
PV = dict(o='#1c1418', e='#1c1418', w='#ffffff', b='#e6d8b8', bd='#ab9470', bl='#fff8e6', r='#80706c', rd='#544846', rl='#aa9a92', t='#4af0c0', td='#1e9a80', k='#3c3032', h='#c86a4a')


def seg(s, P, r0, r1, f=0, rock=0):
    """colonne vertébrale : chaque vertèbre est un os, une sur « rock » est prise dans la pierre"""
    n = len(P)
    for i, (x, y) in enumerate(P):
        r = r0 + (r1 - r0) * i / max(1, n - 1)
        if rock and i % rock == rock - 1:
            s.ell(x, y, r + .5, r + .5, 'r', ('rd', 'rl'))
        else:
            s.ell(x, y, r, r * .9, 'b', ('bd', 'bl'))


def skull(s, x, y, k, v, b, horn=0):
    """crâne : museau vers la droite de profil"""
    if v == 'side':
        for h in range(horn):
            s.poly([(x - 3 * k, y - 2 * k + h * 3 + b), (x - (7 + h) * k, y - (6 - 2 * h) * k + b), (x - 1 * k, y - 4 * k + h * 2 + b)], 'h' if horn > 1 else 'bd', None)
        s.poly([(x, y + 1 * k + b), (x + 6.4 * k, y + 1.4 * k + b), (x + 5.4 * k, y + 3.6 * k + b), (x - 1 * k, y + 3.6 * k + b)], 'bd', None)
        s.ell(x, y - .6 * k + b, 4.4 * k, 3.8 * k, 'b', ('bd', 'bl')); s.poly([(x, y - 3 * k + b), (x + 5 * k, y - 1.4 * k + b), (x + 7 * k, y + .6 * k + b), (x + 6.4 * k, y + 1.8 * k + b), (x, y + 2 * k + b)], 'b', ('bd', 'bl'))
        s.ell(x + .8 * k, y - .8 * k + b, 1.9 * k, 1.9 * k, 'k', None, ol=False); s.rect(x + .4 * k, y - 1 * k + b, x + 1 * k + (k > 1), y - 0 * k + b, 't', None, ol=False); s.px([(x + 6 * k, y + b)], 'k')
        s.px([(x + (2 + i * 1.7) * k, y + 2 * k + b) for i in range(3)], 'w')
    else:
        for h in range(horn):
            for sd in (-1, 1):
                s.poly([(x + sd * 3 * k, y - (2 - h) * k + b), (x + sd * (6 + h) * k, y - (7 - 4 * h) * k + b), (x + sd * 4.6 * k, y - (0 - h) * k + b)], 'h' if horn > 1 else 'bd', None)
        s.ell(x, y - .2 * k + b, 5.9 * k, 3.7 * k, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(x, y + 2.8 * k + b, 4.4 * k, 2.4 * k, 'b', ('bd', 'bl'), ol=False)
            for sd in (-1, 1):
                s.ell(x + sd * 3.4 * k, y - .4 * k + b, 1.7 * k, 1.6 * k, 'k', None, ol=False); X = int(x + sd * 3.4 * k); s.px([(X, y + b), (X - 1, y + b), (X, y - 1 + b), (X - 1, y - 1 + b)], 't')
            s.px([(x - 1, y + 2 * k + b), (x, y + 2 * k + b)], 'k'); s.line([(x - 3 * k, y + 4 * k + b), (x + 2.6 * k, y + 4 * k + b)], 'k'); s.px([(x - 2 * k, y + 4 * k + b), (x, y + 4 * k + b), (x + 1.8 * k, y + 4 * k + b)], 'w')
        else:
            s.line([(x, y - 4 * k + b), (x, y + 3 * k + b)], 'bd'); s.px([(x - 2 * k, y - 1 + b), (x + 2 * k, y - 1 + b)], 'bd')


def v1(v, f):
    s = Spr(PV); b = bob(f); q = swing(f)
    if v == 'side':
        seg(s, [(4 - q * .6, 25), (6.6, 27), (10, 26.6 + q * .5), (13, 24.6), (16, 23.4), (19, 21.6 + b)], 1.6, 2.9); skull(s, 20, 16, 1, v, b)
    else:
        if v == 'front':
            seg(s, [(25 + q * .6, 21), (25, 24.4), (21.6, 26.8), (17, 27.2), (12.4, 26), (12, 22.6), (16, 21 + b)], 1.6, 3); skull(s, 16, 14, 1.35, v, b)
        else:
            skull(s, 16, 14, 1.35, v, b); seg(s, [(25 + q * .6, 20), (25, 23.4), (21.6, 25.8), (17, 26.6), (12.4, 25.4), (12, 22), (16, 20.6 + b)], 1.6, 3)
    return s.outline()


def v2(v, f):
    s = Spr(PV); b = bob(f); q = swing(f)
    if v == 'side':
        for x in (8, 11.6, 15):
            s.line([(x, 24), (x - 1, 28.6)], 'bd', ol=True)
        seg(s, [(1.6, 19 + q), (3, 22.6), (5.6, 25), (9, 25.4), (12.6, 24.4), (15.6, 21.8), (16.4, 18), (17, 14 + b)], 1.6, 3.4, f, 3); skull(s, 19.4, 9.6, 1.15, v, b, 1)
    else:
        P = [(28 + q * .5, 15), (28, 19), (26, 23), (22, 26), (16.6, 27), (11, 26), (7.6, 23.4), (10, 20.4), (15, 20.4), (16, 17 + b)]
        if v == 'front':
            seg(s, P, 1.6, 3.4, f, 3); skull(s, 16, 10, 1.3, v, b, 1)
        else:
            skull(s, 16, 10, 1.3, v, b, 1); seg(s, P, 1.6, 3.4, f, 3)
    return s.outline()


def v3(v, f):
    s = Spr(PV); b = bob(f); q = swing(f)
    if v == 'side':
        seg(s, [(3, 9 + q), (1.8, 13), (3, 17.4), (6, 20.4)], 1.4, 2.6, f, 0)
        seg(s, [(6, 24), (10, 26.4), (15, 27), (20, 26.4), (24, 24), (24.6, 20.6), (21, 18.6), (16, 19), (11.6, 20), (8.6, 17.4), (9, 13), (12, 10 + b)], 3, 4, f, 3)
        for x, y in ((9, 21), (14, 22), (19, 22)):
            s.poly([(x, y), (x + 1.4, y - 4), (x + 3, y)], 'rd', (None, 'r'))
        skull(s, 17, 8.4, 1.5, v, b, 2)
    else:
        P = [(29, 6 + q), (30, 10), (29, 14), (28, 19), (26, 24), (21, 27), (16, 27.6), (10, 27), (5.6, 24), (4.6, 19.6), (8, 16.6), (13, 18), (16, 16 + b)]
        if v == 'front':
            seg(s, P, 1.6, 4.3, f, 3)
            for x, y, d in ((3, 18, -1), (6, 25, -1), (27, 21, 1), (24, 26, 1)):
                s.poly([(x, y - 1.6), (x + d * 4, y), (x, y + 1.6)], 'rd', (None, 'r'))
            skull(s, 16, 10, 1.7, v, b, 2)
        else:
            skull(s, 16, 10, 1.7, v, b, 2); seg(s, P, 1.6, 4.3, f, 3)
    return s.outline()


# ===================== 4. AIGRETTES À FEUX FOLLETS =====================
PE = dict(o='#1a1a34', e='#1a1a34', w='#ffffff', b='#c8d2ec', bd='#8892c0', bl='#f6f9ff', k='#4a4470', y='#ffc04a', yd='#c07a2a', f='#3ac8e8', fl='#c8fbff', h='#ff8a4a', v='#7a6ae0')


def wisp(s, x, y, r, f, i=0):
    """feu follet : goutte bleue, cœur orange"""
    d = ((f + i) % 4) * .5 - .75
    s.poly([(x - r, y), (x - r * .5 + d, y - r * 1.6), (x + d * 1.6, y - r * 2.7), (x + r * .7 + d, y - r * 1.2), (x + r, y), (x, y + r)], 'f', (None, 'fl')); s.ell(x, y - r * .1, r * .5, r * .6, 'h', None, ol=False)


def e1(v, f):
    s = Spr(PE); b = bob(f); q = swing(f)
    if v == 'side':
        wisp(s, 5, 12 + b - q, 2.2, f)
        for x, d in ((14, -q), (18, q)):
            s.line([(x, 24 + b), (x + d, 29)], 'k', ol=True); s.px([(x + 1 + d, 29), (x + 2 + d, 29)], 'k')
        s.poly([(9, 19 + b), (3, 20 + b), (8, 23 + b)], 'bd', (None, 'b')); s.ell(14.6, 20 + b, 7, 5.6, 'b', ('bd', 'bl')); s.poly([(8, 18 + b), (16, 17 + b), (15, 22 + b), (9, 23.6 + b)], 'bd', (None, 'b'))
        s.ell(19, 12 + b, 6.2, 6, 'b', ('bd', 'bl')); s.poly([(24, 11 + b), (31, 13.4 + b), (24, 14.6 + b)], 'y', ('yd', None)); s.line([(16, 7 + b), (12, 4 + b), (10, 5 + b)], 'v', ol=True); s.line([(17, 6 + b), (15, 2 + b)], 'v', ol=True)
        s.rect(20, 10 + b, 21, 12 + b, 'e', None, ol=False); s.px([(20, 10 + b)], 'w')
    else:
        wisp(s, 27, 14 + b - q, 2.2, f)
        for x, sd in ((13, -1), (18, 1)):
            d = lift(f, sd); s.line([(x, 25), (x, 29 - d)], 'k', ol=True); s.px([(x - 1, 29 - d), (x + 1, 29 - d)], 'k')
        s.ell(16, 20.6 + b, 7, 5.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 4.6, 16.6 + b), (16 + sd * 8.6, 20 + b), (16 + sd * 6, 25 + b)], 'bd', (None, 'b'))
        s.line([(15, 6 + b), (12, 2 + b)], 'v', ol=True); s.line([(16, 6 + b), (17, 1 + b)], 'v', ol=True); s.line([(17, 6 + b), (21, 3 + b)], 'v', ol=True)
        s.ell(16, 11.6 + b, 7, 6.2, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(13.6, 12 + b), (18.4, 12 + b), (16, 17.6 + b)], 'y', ('yd', None))
            for x in (11, 20):
                s.rect(x, 9 + b, x + 1, 11 + b, 'e', None, ol=False); s.px([(x, 9 + b)], 'w')
            s.px([(10, 13 + b), (11, 13 + b), (20, 13 + b), (21, 13 + b)], 'h')
        else:
            s.poly([(12, 22 + b), (20, 22 + b), (16, 28 + b)], 'bd', (None, 'b'))
    return s.outline()


def e2(v, f):
    s = Spr(PE); b = bob(f); q = swing(f)
    if v == 'side':
        wisp(s, 4, 9 - q, 2.4, f); wisp(s, 28, 22 + q, 2, f, 1); wisp(s, 10, 4 + q * .5, 1.7, f, 2)
        for x, d in ((13, -q * 1.6), (16, q * 1.6)):
            s.line([(x, 21 + b), (x + d * .5 + 1, 25), (x + d, 29)], 'k', ol=True); s.px([(x + 1 + d, 29), (x + 2 + d, 29)], 'k')
        # traîne de plumes en flammes
        for i, (x, y) in enumerate(((1, 24), (2, 20), (4, 27))):
            s.poly([(9, 15 + b), (x - q * .4, y + b), (12, 20 + b)], 'v' if i % 2 else 'f', (None, 'fl'))
        s.ell(13, 17.6 + b, 7.4, 4.8, 'b', ('bd', 'bl')); s.poly([(6, 15 + b), (16, 14 + b), (14, 20 + b), (4, 21.6 + b)], 'bd', (None, 'b')); s.line([(6, 18 + b), (13, 17 + b)], 'bl')
        s.line([(18, 16 + b), (21, 13 + b), (18, 10 + b), (18, 6 + b)], 'b', ol=True, w=3); s.line([(18, 15 + b), (21, 12 + b), (18, 9 + b)], 'bl')
        s.ell(20.4, 5 + b, 3.8, 3.2, 'b', ('bd', 'bl')); s.poly([(23.4, 3.6 + b), (31.8, 6.4 + b), (23.4, 7 + b)], 'y', ('yd', None))
        s.line([(18, 3 + b), (14, 1 + b), (11, 10 + b)], 'v', ol=True) if False else None
        s.poly([(18, 2.4 + b), (12, 1 + b - q * .4), (14, 6 + b), (19, 4.6 + b)], 'f', (None, 'fl')); s.px([(21, 4 + b), (21, 5 + b)], 'e'); s.px([(22, 4 + b)], 'h')
    else:
        wisp(s, 4, 12 - q, 2.3, f); wisp(s, 28, 9 + q, 2.3, f, 1); wisp(s, 27, 24 - q * .5, 1.8, f, 2); wisp(s, 5, 25 + q * .5, 1.7, f, 3)
        for x, sd in ((13, -1), (18, 1)):
            d = lift(f, sd); s.line([(x, 22), (x, 29 - d)], 'k', ol=True); s.px([(x - 1, 29 - d), (x + 1, 29 - d)], 'k')
        if v == 'back':
            for i, x in enumerate((9, 13, 19, 23)):
                s.poly([(13, 16 + b), (x + q * .3, 28 - abs(x - 16) * .2 + b), (19, 16 + b)], 'v' if i % 2 else 'f', (None, 'fl'))
        s.ell(16, 18.6 + b, 6.4, 5.4, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 3.6, 14.4 + b), (16 + sd * 9, 17 + b), (16 + sd * 8, 25 + b), (16 + sd * 5, 21 + b)], 'bd', (None, 'b'))
        s.rect(15, 8 + b, 16, 15 + b, 'b', ('bd', 'bl')); s.rect(14, 12 + b, 17, 15 + b, 'bl', None, ol=False)
        for sd in (-1, 1):
            s.poly([(16 + sd * 1, 3 + b), (16 + sd * 7, .6 + b - q * sd * .4), (16 + sd * 4, 5 + b)], 'f', (None, 'fl'))
        s.ell(16, 5.6 + b, 4.4, 3.8, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(14.4, 6 + b), (17.6, 6 + b), (16, 12.6 + b)], 'y', ('yd', None)); s.px([(13, 5 + b), (13, 4 + b), (18, 5 + b), (18, 4 + b)], 'e'); s.px([(12, 6 + b), (19, 6 + b)], 'h')
    return s.outline()


# ===================== 5. PAONS À MIROIRS =====================
PM = dict(o='#2a1236', e='#2a1236', w='#ffffff', b='#f08ac8', bd='#b04a90', bl='#ffc8ea', g='#f2c14e', gd='#a8762a', t='#a8ecff', td='#5aa8dc', v='#8a6ae8', vd='#5a40ac', k='#6a3a5a')


def mirror(s, x, y, r, f=0, i=0):
    """plume-miroir : cadre d'or, reflet qui glisse"""
    s.ell(x, y, r + .9, r + 1.2, 'g', ('gd', None)); s.ell(x, y, r, r + .2, 't', ('td', None), ol=False)
    d = (f + i) % 4 - 1; s.px([(int(x - 1 + d * .6), int(y - 1)), (int(x + d * .6), int(y - 2 if r > 2 else y - 1))], 'w')


def m1(v, f):
    s = Spr(PM); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(9, 20 + b), (6, 16 + b)], 'v', ol=True, w=2); mirror(s, 5, 12.6 + b - q * .4, 2.4, f)
        for x, d in ((14, -q), (17, q)):
            s.line([(x, 24 + b), (x + d, 29)], 'k', ol=True); s.px([(x + 1 + d, 29)], 'k')
        s.ell(14.4, 20.6 + b, 7, 5.4, 'b', ('bd', 'bl')); s.poly([(9, 19 + b), (17, 18 + b), (14, 24 + b)], 'v', ('vd', None))
        s.ell(20, 12.6 + b, 6.2, 5.8, 'b', ('bd', 'bl')); s.poly([(25, 11.6 + b), (29.6, 13.4 + b), (25, 15 + b)], 'g', ('gd', None))
        s.line([(19, 6 + b), (18, 3 + b)], 'k'); s.ell(18, 2.4 + b, 1.4, 1.4, 't', None); s.rect(21, 11 + b, 22, 13 + b, 'e', None, ol=False); s.px([(21, 11 + b)], 'w'); s.px([(19, 15 + b), (20, 15 + b)], 'bd')
    else:
        if v == 'front':
            for sd in (-1, 0, 1):
                s.line([(16, 20 + b), (16 + sd * 8, 11 + b)], 'v', ol=True); mirror(s, 16 + sd * 10.6, (4.4 if sd == 0 else 12) + b, 2.3, f, sd)
        for x, sd in ((13, -1), (18, 1)):
            d = lift(f, sd); s.line([(x, 25), (x, 29 - d)], 'k', ol=True); s.px([(x - 1, 29 - d), (x + 1, 29 - d)], 'k')
        s.ell(16, 21.6 + b, 6.6, 5, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 4.4, 18 + b), (16 + sd * 8, 21 + b), (16 + sd * 5.6, 25 + b)], 'v', ('vd', None))
        s.ell(16, 14 + b, 7.2, 6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(14, 14 + b), (18, 14 + b), (16, 18 + b)], 'g', ('gd', None))
            for x in (11, 20):
                s.rect(x, 12 + b, x + 1, 14 + b, 'e', None, ol=False); s.px([(x, 12 + b)], 'w')
            s.px([(10, 16 + b), (11, 16 + b), (20, 16 + b), (21, 16 + b)], 'bd')
        else:
            s.line([(16, 20 + b), (16, 24 + b)], 'v', ol=True, w=2); mirror(s, 16.5, 24 + b, 2.6, f)
    return s.outline()


def m2(v, f):
    s = Spr(PM); b = bob(f); q = swing(f)
    if v == 'side':
        for i, (x, y) in enumerate(((3.6, 24), (3.4, 17), (5.4, 10.4), (10, 5))):
            s.line([(11, 18 + b), (x + 1, y + b)], 'v' if i % 2 else 'vd', ol=True, w=2); mirror(s, x, y + b + (q * .4 if i % 2 else 0), 2.6, f, i)
        for x, d in ((14, -q * 1.4), (18, q * 1.4)):
            s.line([(x, 22 + b), (x + d, 29)], 'k', ol=True); s.px([(x + 1 + d, 29), (x + 2 + d, 29)], 'k')
        s.ell(15, 19 + b, 7, 5, 'b', ('bd', 'bl')); s.poly([(9, 17 + b), (19, 16 + b), (15, 23 + b), (8, 23 + b)], 'v', ('vd', None)); s.line([(11, 20 + b), (16, 19 + b)], 't')
        s.line([(19, 17 + b), (21, 12 + b), (21, 7 + b)], 'b', ol=True, w=3); s.line([(19, 17 + b), (21, 11 + b)], 'bl')
        s.ell(22.6, 6.6 + b, 4, 3.6, 'b', ('bd', 'bl')); s.poly([(26, 5.4 + b), (30.6, 7.4 + b), (26, 8.6 + b)], 'g', ('gd', None))
        for x, y in ((18, 1.6), (21.4, .8), (24.6, 1.6)):
            s.line([(22, 4 + b), (x, y + 1 + b)], 'g'); s.px([(x, y + b), (x, y + 1 + b)], 't')
        s.px([(23, 6 + b), (24, 6 + b), (23, 5 + b)], 'e'); s.px([(22, 5 + b), (24, 5 + b)], 'w')
    else:
        R = [(-1.5, 12.6), (-1.02, 13), (-.5, 13), (0, 12.8), (.5, 13), (1.02, 13), (1.5, 12.6)]
        fan = [(16 + math.sin(a) * r, 17.4 - math.cos(a) * r + b) for a, r in R]
        if v == 'front':
            s.ell(16, 16.4 + b, 11.6, 11.4, 'vd', (None, 'v'))
            for i, (x, y) in enumerate(fan):
                s.line([(16, 18 + b), (x, y)], 'v'); 
            for i, (x, y) in enumerate(fan):
                mirror(s, min(28.4, max(3.6, x)), max(4, y), 2.5, f, i)
        for x, sd in ((13, -1), (18, 1)):
            d = lift(f, sd); s.line([(x, 24), (x, 29 - d)], 'k', ol=True); s.px([(x - 1, 29 - d), (x + 1, 29 - d)], 'k')
        s.ell(16, 21 + b, 5.8, 5, 'b', ('bd', 'bl'))
        if v == 'front':
            s.rect(15, 13 + b, 17, 19 + b, 'b', ('bd', 'bl')); s.ell(16, 12 + b, 4.6, 4, 'b', ('bd', 'bl'))
            for x in (13, 16, 18):
                s.px([(x, 7 + b), (x, 6 + b)], 'g')
            s.poly([(14.6, 12 + b), (17.6, 12 + b), (16, 15.4 + b)], 'g', ('gd', None)); s.px([(13, 11 + b), (13, 12 + b), (18, 11 + b), (18, 12 + b)], 'e'); s.px([(12, 11 + b), (19, 11 + b)], 'w'); s.ell(16, 21.6 + b, 2, 2.2, 't', ('td', None)); s.px([(15, 20 + b)], 'w')
        else:
            s.ell(16, 8 + b, 4.4, 4, 'b', ('bd', 'bl')); s.rect(15, 11 + b, 17, 18 + b, 'b', ('bd', None))
            for i, (dx, y) in enumerate(((-9, 21), (9, 21), (-5.4, 25), (5.4, 25), (0, 26))):
                s.line([(16, 18 + b), (16 + dx, y + b)], 'v', ol=True, w=2); mirror(s, 16 + dx, y + b, 2.4, f, i)
    return s.outline()


NOMS = {'Têtombre': (t1, PT), 'Gobombre': (t2, PT), 'Gloutombre': (t3, PT), 'Boulonou': (s1, PS), 'Enclumor': (s2, PS), 'Vertébrin': (v1, PV), 'Ossillon': (v2, PV), 'Anneloss': (v3, PV),
        'Échassin': (e1, PE), 'Follaigrette': (e2, PE), 'Éclatine': (m1, PM), 'Miroitelle': (m2, PM)}
