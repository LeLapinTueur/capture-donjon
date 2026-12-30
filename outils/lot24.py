"""Capture Donjon — outils/lot24.py : génération 2, familles communes 9 à 13 (dessins à valider, pas encore dans le jeu).
Glace/Ténèbres : gloutons du grand froid. Insecte/Acier : lucanes d'atelier. Ténèbres/Combat : diables de Tasmanie. Combat/Vol : casoars casqués. Roche/Feu : bisons de basalte."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet

# ===================== GLOUTONS DU GRAND FROID =====================
PG = dict(o='#0c1022', e='#0c1022', w='#ffffff', b='#3a3f6a', bd='#242846', bl='#5c66a0', c='#c4cfea', cd='#8a98c4', i='#7ae0ff', id='#3a90c8', il='#d8faff', y='#ff5a78', n='#1a1c34')


def ice(s, x, y, dx, dy, w, b):
    """pointe de glace de base (x,y) vers (x+dx, y+dy)"""
    L = math.hypot(dx, dy) or 1; nx, ny = -dy / L * w, dx / L * w
    s.poly([(x - nx, y - ny + b), (x + dx, y + dy + b), (x + nx, y + ny + b)], 'i', ('id', 'il'))


def claws(s, x, y, n=3, d=1):
    for i in range(n):
        s.px([(x + i * 2 * d, y)], 'i'); s.px([(x + i * 2 * d, y + 1)], 'il')


def w1(v, f):
    s = Spr(PG); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(9, 22 + b), (3, 19 + b + q), (1, 13 + b + q), (5, 12 + b + q), (8, 16 + b), (12, 18 + b)], 'bd', (None, 'b')); s.px([(2, 13 + b + q), (3, 13 + b + q)], 'il')
        for x, d in ((9, q), (13, -q), (19, q)):
            s.line([(x, 25 + b), (x + d, 28)], 'n', ol=True, w=2); s.px([(x + d, 30), (x + d + 2, 30)], 'i')
        s.ell(14, 21.6 + b, 7.6, 5.4, 'b', ('bd', 'bl')); s.poly([(7, 20 + b), (14, 17.6 + b), (20, 19 + b), (20, 21 + b), (13, 20.4 + b), (8, 23 + b)], 'c', ('cd', None), ol=False)
        s.ell(17, 11.6 + b, 2.1, 2, 'b', (None, 'bl')); s.ell(20.6, 16 + b, 5.8, 5.2, 'b', ('bd', 'bl')); s.poly([(18, 12.6 + b), (24, 13 + b), (24, 15 + b), (18, 15 + b)], 'c', None, ol=False); s.ell(25, 18 + b, 3, 2.5, 'bd', (None, 'b'), ol=False); s.px([(27, 16 + b), (27, 17 + b)], 'e'); eye2(s, 22, 15 + b, 'i', 2, 3, 1); s.line([(23, 20 + b), (27, 20 + b)], 'e'); s.px([(26, 21 + b)], 'w')
    else:
        if v == 'front':
            s.poly([(21, 25 + b), (28, 23 + b), (30, 16 + b + q), (26, 15 + b + q), (25, 20 + b), (20, 22 + b)], 'bd', (None, 'b')); s.px([(28, 16 + b + q), (29, 17 + b + q)], 'il')
        feet(s, ((10, -1), (18, 1)), 25, 3, f, 'n', None, 'i'); s.ell(16, 22 + b, 7.4, 5.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 6.4, 9.4 + b, 2.6, 2.4, 'b', ('bd', 'bl')); s.px([(int(16 + sd * 6.4), 10 + b)], 'n')
        s.ell(16, 14.6 + b, 8.2, 6.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(8.6, 12 + b), (15, 9.4 + b), (17, 9.4 + b), (23.4, 12 + b), (22, 15 + b), (16, 12.6 + b), (10, 15 + b)], 'c', ('cd', 'w'), ol=False); s.ell(16, 17.4 + b, 4.4, 3, 'bd', None, ol=False); eye2(s, 10, 13 + b, 'i', 3, 3, 1); eye2(s, 19, 13 + b, 'i', 3, 3, -1); s.rect(15, 15 + b, 16, 16 + b, 'e', None, ol=False); s.line([(13, 18 + b), (18, 18 + b)], 'e'); s.px([(13, 19 + b), (18, 19 + b)], 'w'); s.poly([(12, 21 + b), (20, 21 + b), (16, 24 + b)], 'c', None, ol=False)
        else:
            s.line([(10, 12 + b), (13, 20 + b), (11, 26 + b)], 'c', w=2); s.line([(21, 12 + b), (18, 20 + b), (20, 26 + b)], 'c', w=2); s.poly([(13, 21 + b), (19, 21 + b), (20 + q, 27), (16 + q, 30), (12 + q, 27)], 'bd', (None, 'b')); s.px([(16 + q, 29), (15 + q, 28)], 'il')
    return s.outline()


def w2(v, f):
    s = Spr(PG); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(8, 22 + b), (2, 20 + b + q), (0, 12 + b + q), (3, 8 + b + q), (7, 11 + b + q), (7, 15 + b), (12, 17 + b)], 'bd', (None, 'b')); s.px([(3, 9 + b + q), (3, 10 + b + q), (4, 10 + b + q)], 'il')
        for i, x in enumerate((9, 13, 17)):
            ice(s, x, 16, -3, -6 + (i == 1) * -1.4, 1.7, b)
        for x, d in ((7, q), (12, -q), (18, q), (21, -q)):
            s.line([(x, 24 + b), (x + d, 28)], 'n', ol=True, w=3); s.px([(x + d, 30), (x + d + 2, 30)], 'i')
        s.ell(13.6, 20.6 + b, 9.2, 6.2, 'b', ('bd', 'bl')); s.poly([(4.8, 20 + b), (12, 16 + b), (21, 17 + b), (21, 19.6 + b), (12, 19.4 + b), (6, 24 + b)], 'c', ('cd', None), ol=False)
        s.ell(18.4, 9 + b, 2.3, 2.1, 'b', (None, 'bl')); s.ell(22, 14 + b, 6.2, 5.6, 'b', ('bd', 'bl')); s.poly([(18, 10.6 + b), (26, 11 + b), (26, 13 + b), (18, 13.6 + b)], 'c', None, ol=False); s.ell(27, 16 + b, 3.4, 2.9, 'bd', (None, 'b'), ol=False); s.px([(29, 14 + b), (30, 14 + b), (30, 15 + b)], 'e'); eye2(s, 23, 13 + b, 'i', 3, 3, 1); s.px([(22, 12 + b), (23, 12 + b), (24, 12 + b), (25, 13 + b)], 'o'); s.poly([(23, 18 + b), (30, 17.4 + b), (28, 21 + b), (24, 20.6 + b)], 'y', None, ol=False); s.px([(25, 18 + b), (27, 18 + b), (29, 18 + b), (26, 20 + b)], 'w')
    else:
        if v == 'front':
            s.poly([(21, 26 + b), (29, 24 + b), (31.6, 15 + b + q), (28, 11 + b + q), (25.6, 14 + b + q), (26, 19 + b), (20, 22 + b)], 'bd', (None, 'b')); s.px([(28, 12 + b + q), (29, 13 + b + q), (28, 13 + b + q)], 'il')
            for sd in (-1, 1):
                ice(s, 16 + sd * 7, 16, sd * 5, -7, 1.8, b)
        feet(s, ((8, -1), (19, 1)), 24, 4, f, 'n', None, 'i'); s.ell(16, 21 + b, 8.8, 6.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 7, 7.4 + b, 2.7, 2.5, 'b', ('bd', 'bl')); s.px([(int(16 + sd * 7), 8 + b)], 'n')
        s.ell(16, 13 + b, 8.8, 7, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(7.6, 10.4 + b), (14, 7 + b), (18, 7 + b), (24.4, 10.4 + b), (23, 14 + b), (16, 10.6 + b), (9, 14 + b)], 'c', ('cd', 'w'), ol=False); s.ell(16, 15.8 + b, 5, 3.8, 'bd', None, ol=False); eye2(s, 9, 12 + b, 'i', 3, 3, 1); eye2(s, 20, 12 + b, 'i', 3, 3, -1); s.px([(8, 10 + b), (9, 11 + b), (10, 11 + b), (11, 12 + b), (23, 10 + b), (22, 11 + b), (21, 11 + b), (20, 12 + b)], 'o'); s.rect(15, 13 + b, 16, 14 + b, 'e', None, ol=False)
            s.poly([(11.6, 16 + b), (20.4, 16 + b), (18.6, 20 + b), (13.4, 20 + b)], 'y', None, ol=True); s.px([(12, 16 + b), (14, 16 + b), (17, 16 + b), (19, 16 + b), (14, 19 + b), (17, 19 + b)], 'w'); s.poly([(12, 22 + b), (20, 22 + b), (16, 26 + b)], 'c', ('cd', None), ol=False)
        else:
            s.line([(9, 11 + b), (12, 19 + b), (10, 26 + b)], 'c', w=2); s.line([(22, 11 + b), (19, 19 + b), (21, 26 + b)], 'c', w=2)
            for y in (13, 17, 21):
                ice(s, 16, y, 0, -5, 1.8, b)
            s.poly([(12, 22 + b), (20, 22 + b), (22 + q, 27), (16 + q, 31), (10 + q, 27)], 'bd', (None, 'b')); s.px([(16 + q, 30), (15 + q, 29), (16 + q, 28)], 'il')
    return s.outline()


def w3(v, f):
    s = Spr(PG); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(7, 23 + b), (1, 21 + b + q), (0, 12 + b + q), (2, 7 + b + q), (6, 9 + b + q), (6, 14 + b), (11, 17 + b)], 'bd', (None, 'b')); s.px([(2, 8 + b + q), (3, 9 + b + q), (2, 10 + b + q), (3, 8 + b + q)], 'il')
        for i, (x, y) in enumerate(((7, 15), (10.6, 12.4), (14.6, 11), (18.4, 11))):
            ice(s, x, y, -3.4, -8 - (i in (1, 2)) * 2.4, 2.1, b)
        for x, d in ((6, q), (12, -q)):
            s.line([(x, 23 + b), (x + d, 28)], 'n', ol=True, w=4); s.px([(x + d, 30), (x + d + 2, 30)], 'i')
        s.ell(13, 18.6 + b, 10.4, 7.8, 'b', ('bd', 'bl')); s.poly([(3.6, 19 + b), (11, 13 + b), (22, 14 + b), (22, 17 + b), (12, 16.6 + b), (5, 23 + b)], 'c', ('cd', None), ol=False)
        for x, d in ((17, q), (21, -q)):
            s.line([(x, 20 + b), (x + d, 27)], 'n' if x == 17 else 'bd', ol=True, w=4)
            for i in (0, 1):
                ice(s, x + d + 1 + i * 2.4, 28.4, 1.4, 3, 1, 0)
        s.ell(19, 7 + b, 2.4, 2.2, 'b', (None, 'bl')); s.ell(23, 12.6 + b, 6.6, 6, 'b', ('bd', 'bl')); s.poly([(18, 8.6 + b), (27, 9 + b), (28, 11.4 + b), (18, 12 + b)], 'c', None, ol=False); s.ell(28, 14 + b, 3.4, 3, 'bd', (None, 'b'), ol=False); s.px([(30, 12 + b), (31, 12 + b), (31, 13 + b)], 'e'); eye2(s, 24, 11 + b, 'i', 3, 3, 1); s.px([(22, 10 + b), (23, 10 + b), (24, 10 + b), (25, 10 + b), (26, 11 + b)], 'o'); s.poly([(23, 16.6 + b), (31, 15.6 + b), (30, 20.4 + b), (25, 21 + b)], 'y', None, ol=True); s.px([(25, 17 + b), (27, 17 + b), (29, 17 + b), (30, 16 + b), (27, 20 + b), (29, 19 + b)], 'w'); s.px([(29, 18 + b), (25, 18 + b)], 'il')
    else:
        for sd in (-1, 1):
            ice(s, 16 + sd * 7, 13, sd * 7, -9, 2.2, b); ice(s, 16 + sd * 9, 17, sd * 6.4, -5, 2, b); ice(s, 16 + sd * 3.6, 9, sd * 3, -9, 2, b)
        feet(s, ((8, -1), (19, 1)), 25, 4, f, 'n', None, 'i'); s.ell(16, 20 + b, 10.4, 7.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            d = lift(f, sd); s.line([(16 + sd * 10 - 1, 17 + b), (16 + sd * 12 - 1, 23 - d)], 'bd', ol=True, w=3)
            for i in range(3):
                ice(s, 16 + sd * (10.6 + i * 1.7), 25 - d, sd * .8, 4.4, .9, 0)
        for sd in (-1, 1):
            s.ell(16 + sd * 7.4, 6.4 + b, 2.7, 2.5, 'b', ('bd', 'bl')); s.px([(int(16 + sd * 7.4), 7 + b)], 'n')
        s.ell(16, 12.4 + b, 9.2, 7.4, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(7.2, 9.4 + b), (13, 5.6 + b), (19, 5.6 + b), (24.8, 9.4 + b), (23.4, 13.4 + b), (16, 9.6 + b), (8.6, 13.4 + b)], 'c', ('cd', 'w'), ol=False); s.ell(16, 15 + b, 5.6, 4, 'bd', None, ol=False); eye2(s, 9, 11 + b, 'i', 3, 3, 1); eye2(s, 20, 11 + b, 'i', 3, 3, -1); s.px([(7, 8 + b), (8, 9 + b), (9, 10 + b), (10, 10 + b), (11, 11 + b), (24, 8 + b), (23, 9 + b), (22, 10 + b), (21, 10 + b), (20, 11 + b)], 'o'); s.rect(14, 12 + b, 17, 12 + b, 'e', None, ol=False); s.rect(15, 13 + b, 16, 13 + b, 'e', None, ol=False)
            s.poly([(10.6, 15 + b), (21.4, 15 + b), (20, 20.6 + b), (12, 20.6 + b)], 'y', None, ol=True); s.px([(11, 15 + b), (11, 16 + b), (13, 15 + b), (15, 15 + b), (16, 15 + b), (18, 15 + b), (20, 15 + b), (20, 16 + b), (13, 20 + b), (15, 20 + b), (18, 20 + b)], 'w'); s.poly([(11, 23 + b), (21, 23 + b), (16, 27 + b)], 'c', ('cd', None), ol=False)
        else:
            s.line([(8, 11 + b), (11, 19 + b), (9, 26 + b)], 'c', w=2); s.line([(23, 11 + b), (20, 19 + b), (22, 26 + b)], 'c', w=2)
            for y in (10, 14.4, 19):
                ice(s, 16, y, 0, -6.6, 2.2, b)
            s.poly([(12, 21 + b), (20, 21 + b), (22 + q, 27), (16 + q, 31.4), (10 + q, 27)], 'bd', (None, 'b')); s.px([(16 + q, 30), (15 + q, 29), (16 + q, 28), (17 + q, 29)], 'il')
    return s.outline()


# ===================== LUCANES D'ATELIER =====================
PL = dict(o='#141a20', e='#141a20', w='#ffffff', b='#3e8a6a', bd='#22544a', bl='#7ad0a0', s='#a8b4c4', sd='#64728a', sl='#e8f2fa', c='#e0803a', cd='#9a4a1c', y='#ffe06a', n='#38404e')


def bolt(s, x, y):
    s.ell(x, y, 1.3, 1.3, 'c', None, ol=False); s.px([(int(x), int(y))], 'y')


def jaw(s, x, y, sd, k, b, op=0):
    """mandibule en mâchoire d'outil, dents carrées"""
    P = [(x, y), (x + sd * 3.4 * k, y - 2 * k), (x + sd * (4.4 + op) * k, y - 6 * k), (x + sd * (3 + op) * k, y - 10 * k), (x + sd * (.4 + op) * k, y - 11 * k), (x + sd * (.8 + op) * k, y - 8.4 * k), (x + sd * (2 + op) * k, y - 6 * k), (x + sd * .8 * k, y - 3.4 * k), (x - sd * 1.4 * k, y - 1.6 * k)]
    s.poly([(a, c + b) for a, c in P], 's', ('sd', 'sl')); s.px([(int(x + sd * (1 + op) * k), int(y - 7.4 * k) + b), (int(x + sd * (.6) * k), int(y - 4.6 * k) + b)], 's')


def l1(v, f):
    s = Spr(PL); b = bob(f); q = swing(f); op = [0, .5, 0, .5][f]
    if v == 'side':
        for i, x in enumerate((9, 14, 19)):
            s.line([(x, 24 + b), (x - 1, 26 + b), (x + (q if i % 2 else -q), 29)], 'n', ol=True)
        s.ell(12.6, 20.6 + b, 8.4, 6.2, 'b', ('bd', 'bl')); s.line([(5, 21 + b), (13, 20 + b), (19, 21 + b)], 'bd'); bolt(s, 9, 17.6 + b); bolt(s, 14, 16.6 + b); s.poly([(17, 14 + b), (22, 15 + b), (22, 25 + b), (17, 25 + b)], 's', ('sd', 'sl')); s.ell(23, 19.6 + b, 4.2, 4.6, 'n', (None, 'sd')); eye2(s, 23, 18 + b, 'y', 2, 3, 1)
        s.poly([(25, 16 + b), (30, 12 + b - op), (31.6, 15 + b), (29, 15.6 + b), (28, 18 + b), (26, 18.6 + b)], 's', ('sd', 'sl')); s.poly([(25, 21 + b), (28, 20.6 + b), (30, 22 + b + op), (31.4, 21.6 + b + op), (30, 25 + b + op), (26, 24 + b)], 's', ('sd', None)); s.line([(22, 15 + b), (24, 11 + b)], 'c', ol=True)
    else:
        for sd in (-1, 1):
            for i in (0, 1, 2):
                s.line([(16 + sd * 7, 19 + b + i * 3), (16 + sd * 11, 20 + b + i * 3), (16 + sd * 12, 23 + b + i * 2.4 - lift(f, sd * (1 if i % 2 else -1)))], 'n', ol=True)
        if v == 'front':
            for sd in (-1, 1):
                jaw(s, 16 + sd * 2.4, 13, sd, .8, b, op)
        s.ell(16, 20.6 + b, 8, 7.4, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 17 + b, 6.4, 5, 'n', (None, 'sd')); eye2(s, 11, 15 + b, 'y', 3, 3, 1); eye2(s, 18, 15 + b, 'y', 3, 3, -1); s.px([(15, 19 + b), (16, 19 + b)], 'c'); s.poly([(12, 23 + b), (20, 23 + b), (19, 27 + b), (13, 27 + b)], 's', ('sd', 'sl')); bolt(s, 16, 25 + b)
        else:
            s.poly([(9, 15 + b), (12, 10.6 + b), (20, 10.6 + b), (23, 15 + b)], 's', ('sd', 'sl')); s.line([(16, 15 + b), (16, 27 + b)], 'bd'); [bolt(s, x, y + b) for x, y in ((12, 18), (20, 18), (12, 23.6), (20, 23.6))]
    return s.outline()


def l2(v, f):
    s = Spr(PL); b = bob(f); q = swing(f); op = [0, .5, 0, .5][f]
    if v == 'side':
        for i, x in enumerate((7, 12, 18)):
            s.line([(x, 23 + b), (x - 1, 26 + b), (x + (q if i % 2 else -q), 29)], 'n', ol=True, w=2)
        s.ell(12, 18.4 + b, 10.4, 7.8, 'b', ('bd', 'bl')); s.line([(2, 19 + b), (12, 17.6 + b), (20, 19 + b)], 'bd'); [bolt(s, x, y + b) for x, y in ((6, 15.4), (11, 13.4), (16, 13.6), (7, 21.6), (13, 22))]
        s.poly([(16, 9.6 + b), (22, 11 + b), (23, 17 + b), (22, 24.4 + b), (16, 25 + b)], 's', ('sd', 'sl')); s.rect(18, 15 + b, 20, 20 + b, 'c', ('cd', None)); s.ell(23.4, 17.6 + b, 4.2, 4.8, 'n', (None, 'sd')); eye2(s, 23, 15 + b, 'y', 3, 3, 1); s.px([(22, 14 + b), (23, 14 + b), (24, 15 + b)], 'o')
        s.line([(24, 13 + b), (21, 9 + b), (20, 5 + b - op), (22, 2 + b - op)], 'sd', ol=True, w=2)
        s.poly([(24, 14.6 + b), (23.6, 9 + b), (26, 4.6 + b - op), (30, 2 + b - op), (31.6, 4 + b - op), (29, 6 + b - op), (30.4, 8 + b - op), (28, 9 + b), (29, 11 + b), (27.6, 15 + b)], 's', ('sd', 'sl')); s.line([(22, 6 + b), (28, 5 + b)], 'c', ol=True); s.px([(24, 6 + b), (26, 5 + b)], 'y'); bolt(s, 26, 12.4 + b)
    else:
        for sd in (-1, 1):
            for i in (0, 1, 2):
                s.line([(16 + sd * 8, 18 + b + i * 3), (16 + sd * 12.6, 18 + b + i * 3.4), (16 + sd * 14, 22 + b + i * 3 - lift(f, sd * (1 if i % 2 else -1)))], 'n', ol=True)
        for sd in (-1, 1):
            jaw(s, 16 + sd * 3.4, 12, sd, 1.02, b, op)
        if v == 'front':
            s.line([(9, 5 + b), (22, 5 + b)], 'c', ol=True); s.px([(x, 5 + b) for x in range(10, 22, 2)], 'y')
        s.ell(16, 20 + b, 9.8, 8.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(6.6, 17 + b), (9, 10.6 + b), (23, 10.6 + b), (25.4, 17 + b), (20, 21 + b), (12, 21 + b)], 's', ('sd', 'sl')); s.ell(16, 15.4 + b, 6.8, 4.6, 'n', (None, 'sd')); eye2(s, 10, 13 + b, 'y', 3, 3, 1); eye2(s, 19, 13 + b, 'y', 3, 3, -1); s.px([(10, 12 + b), (11, 12 + b), (12, 13 + b), (21, 12 + b), (20, 12 + b), (19, 13 + b)], 'o'); s.px([(15, 17 + b), (16, 17 + b)], 'c'); s.poly([(11, 22 + b), (21, 22 + b), (19.6, 28 + b), (12.4, 28 + b)], 's', ('sd', 'sl')); [bolt(s, x, y + b) for x, y in ((13.6, 24), (18.6, 24), (16, 26.6))]; bolt(s, 8.4, 20.6 + b); bolt(s, 23.6, 20.6 + b)
        else:
            s.poly([(7, 16 + b), (10, 10 + b), (22, 10 + b), (25, 16 + b)], 's', ('sd', 'sl')); s.rect(13, 12 + b, 18, 14 + b, 'c', ('cd', None)); s.line([(16, 17 + b), (16, 28 + b)], 'bd'); [bolt(s, x, y + b) for x, y in ((11, 19), (21, 19), (10, 23), (22, 23), (13, 26), (19, 26))]
    return s.outline()


# ===================== DIABLES DE TASMANIE =====================
PD = dict(o='#120c14', e='#120c14', w='#ffffff', b='#3c3040', bd='#241b28', bl='#665268', r='#e84a5a', rd='#96283c', p='#ff8c9a', c='#f0e8dc', cd='#b8a898', y='#ffd84a', n='#5a4a5c')


def band(s, x, y, w, h, b=0):
    """bandes de boxeur"""
    s.rect(x, y + b, x + w, y + h + b, 'c', ('cd', 'w')); s.px([(x + i, y + b + (i % (h + 1))) for i in range(w + 1)], 'cd')


def maw(s, x, y, w, h, b):
    """gueule énorme"""
    s.poly([(x - w, y + b), (x + w, y + b), (x + w * .8, y + h + b), (x, y + h * 1.16 + b), (x - w * .8, y + h + b)], 'rd', None); s.ell(x, y + h * .84 + b, w * .55, h * .3, 'p', None, ol=False)
    for i in range(int(-w + 1), int(w), 2):
        s.px([(x + i, y + b)], 'w')
    s.px([(int(x - w), int(y) + 1 + b), (int(x + w - 1), int(y) + 1 + b), (int(x - w * .5), int(y + h) - 1 + b), (int(x + w * .5) - 1, int(y + h) - 1 + b)], 'w')


def t1(v, f):
    s = Spr(PD); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(9, 22 + b), (3, 19 + b + q), (1, 15 + b + q), (5, 17 + b), (11, 19 + b)], 'b', ('bd', 'bl'))
        for x, d in ((9, q), (14, -q), (19, q)):
            s.line([(x, 25 + b), (x + d, 29)], 'bd', ol=True, w=2)
        band(s, 18 + q, 26, 2, 1); s.ell(13.6, 21.6 + b, 7, 5.2, 'b', ('bd', 'bl')); s.poly([(16, 19 + b), (18, 19 + b), (19, 25 + b), (16, 25 + b)], 'c', None, ol=False); s.ell(18, 9.4 + b, 2.6, 3.2, 'b', None); s.ell(18.2, 9.8 + b, 1.4, 2, 'r', None, ol=False); s.ell(20.6, 15.4 + b, 6.4, 5.8, 'b', ('bd', 'bl')); s.poly([(22, 13 + b), (28.6, 14 + b), (28, 17 + b), (22, 17 + b)], 'b', None, ol=False); s.px([(28, 13 + b), (29, 14 + b), (28, 14 + b)], 'p'); s.poly([(21, 17 + b), (28.6, 16.6 + b), (27, 21 + b), (22, 20.6 + b)], 'rd', None); s.px([(22, 17 + b), (24, 17 + b), (26, 17 + b), (28, 17 + b), (24, 20 + b), (26, 20 + b)], 'w'); eye2(s, 22, 13 + b, 'y', 2, 3, 1)
    else:
        if v == 'front':
            s.poly([(20, 25 + b), (26, 24 + b), (29, 19 + b + q), (28, 25 + b), (22, 28 + b)], 'b', ('bd', 'bl'))
        feet(s, ((10, -1), (19, 1)), 25, 2, f, 'bd', None); s.ell(16, 22 + b, 6.8, 5.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 6.6, 7.6 + b, 2.9, 3.4, 'b', ('bd', None)); s.ell(16 + sd * 6.6, 8 + b, 1.6, 2.2, 'r' if v == 'front' else 'bd', None, ol=False)
        s.ell(16, 13.6 + b, 8.4, 6.8, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 13.6 + b, 3.6, 2, 'n', None, ol=False); s.px([(15, 12 + b), (16, 12 + b)], 'p'); eye2(s, 10, 10 + b, 'y', 3, 3, 1); eye2(s, 19, 10 + b, 'y', 3, 3, -1); s.px([(10, 9 + b), (11, 9 + b), (12, 10 + b), (21, 9 + b), (20, 9 + b), (19, 10 + b)], 'o'); maw(s, 16, 15, 5, 4, b); s.poly([(10, 21 + b), (22, 21 + b), (16, 24.6 + b)], 'c', ('cd', None), ol=False)
            for sd in (-1, 1):
                s.line([(16 + sd * 6, 21 + b), (16 + sd * 8, 23 + b)], 'b', ol=True, w=2); s.ell(16 + sd * 8.4, 23.4 + b - lift(f, sd), 2, 1.9, 'c', ('cd', 'w'))
        else:
            s.px([(13, 10 + b), (19, 12 + b), (14, 15 + b)], 'bl'); s.line([(12, 25 + b), (19, 25 + b)], 'c', w=2); s.poly([(14, 22 + b), (18, 22 + b), (18 + q, 28), (16 + q, 31), (14 + q, 28)], 'b', ('bd', 'bl'))
    return s.outline()


def t2(v, f):
    s = Spr(PD); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(10, 23 + b), (3, 22 + b + q), (0, 16 + b + q), (5, 18 + b), (11, 18 + b)], 'b', ('bd', 'bl'))
        for x, d in ((10, q * 1.4), (15, -q * 1.4)):
            s.line([(x, 23 + b), (x + d, 28)], 'bd' if x == 10 else 'b', ol=True, w=4); s.rect(x + d, 29, x + d + 5, 30, 'bd', None)
        s.poly([(9, 24 + b), (10, 14 + b), (20, 12 + b), (22, 20 + b), (19, 26 + b), (12, 27 + b)], 'b', ('bd', 'bl')); s.poly([(19, 15 + b), (22, 19 + b), (18, 24 + b), (17, 20 + b)], 'c', ('cd', None), ol=False); s.rect(10, 23 + b, 20, 24 + b, 'r', ('rd', None)); s.line([(11, 25 + b), (9 - q, 28 + b)], 'r', ol=True, w=2)
        s.ell(17, 4.6 + b, 2.9, 3.6, 'b', None); s.ell(17.2, 5 + b, 1.6, 2.3, 'r', None, ol=False); s.ell(20.4, 10.4 + b, 7, 6.2, 'b', ('bd', 'bl')); s.poly([(22, 7 + b), (30, 8.4 + b), (30, 11 + b), (22, 12 + b)], 'b', ('bd', 'bl')); s.rect(22, 8 + b, 26, 11 + b, 'b', None, ol=False); s.px([(29, 8 + b), (30, 8 + b), (30, 9 + b)], 'p'); s.poly([(20, 12 + b), (30, 11.4 + b), (28.4, 17 + b), (22, 16.6 + b)], 'rd', None); s.ell(25, 15.4 + b, 3, 1.1, 'p', None, ol=False); s.px([(21, 12 + b), (23, 12 + b), (25, 12 + b), (27, 12 + b), (29, 12 + b), (29, 13 + b), (24, 16 + b), (27, 16 + b)], 'w'); eye2(s, 22, 7 + b, 'y', 3, 3, 1); s.px([(21, 6 + b), (22, 6 + b), (23, 6 + b), (24, 7 + b)], 'o')
        s.line([(16, 18 + b), (20, 21 + b), (24 + q, 20 + b)], 'b', ol=True, w=3); s.ell(27 + q, 20.6 + b, 3.2, 3, 'c', ('cd', 'w')); s.px([(26 + q, 19 + b), (27 + q, 21 + b), (28 + q, 20 + b)], 'cd')
    else:
        feet(s, ((8, -1), (19, 1)), 25, 4, f, 'b', ('bd', None), 'cd')
        if v == 'front':
            s.poly([(21, 26 + b), (28, 26 + b), (31, 21 + b + q), (31, 27 + b), (24, 29 + b)], 'b', ('bd', 'bl'))
        s.poly([(8, 15 + b), (24, 15 + b), (23.4, 23 + b), (21, 27 + b), (11, 27 + b), (8.6, 23 + b)], 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 7.6, 4.8 + b, 3.1, 3.8, 'b', ('bd', None)); s.ell(16 + sd * 7.6, 5.2 + b, 1.7, 2.5, 'r' if v == 'front' else 'bd', None, ol=False)
        s.ell(16, 11 + b, 9.2, 7, 'b', ('bd', 'bl')); s.rect(9, 23 + b, 22, 24 + b, 'r', ('rd', None))
        if v == 'front':
            s.poly([(9, 18 + b), (23, 18 + b), (16, 22 + b)], 'c', ('cd', None), ol=False); s.ell(16, 10.4 + b, 4, 2.2, 'n', None, ol=False); s.px([(15, 9 + b), (16, 9 + b)], 'p'); eye2(s, 9, 7 + b, 'y', 3, 3, 1); eye2(s, 20, 7 + b, 'y', 3, 3, -1); s.px([(8, 5 + b), (9, 6 + b), (10, 6 + b), (11, 7 + b), (23, 5 + b), (22, 6 + b), (21, 6 + b), (20, 7 + b)], 'o'); maw(s, 16, 12, 7, 5.6, b); s.line([(21, 9 + b), (23, 12 + b)], 'p'); s.line([(17, 25 + b), (18 + q, 28 + b)], 'r', ol=True, w=2)
            for sd in (-1, 1):
                d = lift(f, sd) * 2; s.line([(16 + sd * 9 - 1, 17 + b), (16 + sd * 12 - 1, 20 + b - d)], 'b', ol=True, w=3); s.ell(16 + sd * 12, 20.6 + b - d, 3.3, 3.2, 'c', ('cd', 'w')); s.px([(int(16 + sd * 12) - 1, 19 + b - d), (int(16 + sd * 12), 21 + b - d), (int(16 + sd * 12) + 1, 20 + b - d)], 'cd')
        else:
            s.px([(12, 7 + b), (19, 9 + b), (14, 13 + b), (20, 18 + b), (12, 19 + b)], 'bl'); s.line([(12, 21 + b), (19, 21 + b)], 'c'); s.line([(15, 25 + b), (13 - q, 28 + b)], 'r', ol=True, w=2); s.poly([(15, 25 + b), (20, 25 + b), (21 + q, 29), (18 + q, 31.6), (16 + q, 29)], 'b', ('bd', 'bl'))
            for sd in (-1, 1):
                d = lift(f, sd) * 2; s.ell(16 + sd * 11, 20.6 + b - d, 3, 3.1, 'c', ('cd', 'w'))
    return s.outline()


# ===================== CASOARS CASQUÉS =====================
PC = dict(o='#10141e', e='#10141e', w='#ffffff', b='#38324a', bd='#221d30', bl='#645a80', t='#3a9ad8', td='#24609c', tl='#8ad4f4', r='#e84a4a', g='#d8a03c', gd='#8a5a1c', gl='#ffe08a', c='#c8a888', cd='#86684e', y='#ffd040')


def casque(s, x, y, k, b, side=False):
    """casque de bronze, fente et cimier"""
    if side:
        s.poly([(x - 4.4 * k, y + 3 * k + b), (x - 4 * k, y - 1.4 * k + b), (x, y - 4 * k + b), (x + 4 * k, y - 1.6 * k + b), (x + 5 * k, y + 1.4 * k + b), (x, y + 1.6 * k + b), (x - 1 * k, y + 4.4 * k + b)], 'g', ('gd', 'gl')); s.poly([(x - 5 * k, y - 1 * k + b), (x - 4 * k, y - 6 * k + b), (x + 1 * k, y - 7.4 * k + b), (x + 2.4 * k, y - 3.4 * k + b)], 'r', None)
    else:
        s.poly([(x - 5 * k, y + 1.6 * k + b), (x - 4.4 * k, y - 2.4 * k + b), (x, y - 4.6 * k + b), (x + 4.4 * k, y - 2.4 * k + b), (x + 5 * k, y + 1.6 * k + b), (x + 1 * k, y + .6 * k + b), (x, y + 3 * k + b), (x - 1 * k, y + .6 * k + b)], 'g', ('gd', 'gl')); s.poly([(x - 1.2 * k, y - 3.6 * k + b), (x - 1.6 * k, y - 8 * k + b), (x + 1.6 * k, y - 8 * k + b), (x + 1.2 * k, y - 3.6 * k + b)], 'r', None)


def talon(s, x, y, d=1):
    s.line([(x - 1, y), (x + 3 * d, y)], 'c', ol=True); s.px([(x + 3 * d, y), (x - 1, y)], 'w')


def c1(v, f):
    s = Spr(PC); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((12, q), (16, -q)):
            s.line([(x, 23 + b), (x + d, 28)], 'c', ol=True, w=2); talon(s, x + d, 29)
        s.ell(13, 19.4 + b, 7.6, 5.8, 'b', ('bd', 'bl')); s.poly([(8, 16 + b), (3, 18 + b + q), (5, 20 + b), (2, 22.6 + b + q), (8, 24 + b)], 'b', ('bd', None)); s.line([(9, 18 + b), (12, 21 + b)], 'bl'); s.line([(13, 17 + b), (15, 21 + b)], 'bl'); s.poly([(16, 20 + b), (17.6, 12 + b), (22, 12 + b), (21, 20 + b)], 't', ('td', 'tl')); s.ell(21, 11.4 + b, 4.8, 4.4, 't', ('td', 'tl')); s.poly([(25, 10.4 + b), (30.6, 12 + b), (25, 14 + b)], 'c', ('cd', None)); casque(s, 20.6, 8.6, .95, b, True); eye2(s, 22, 10 + b, 'y', 2, 3, 1); s.ell(22, 17.4 + b, 1.3, 2, 'r', None)
    else:
        for x, sd in ((12, -1), (18, 1)):
            d = lift(f, sd); s.line([(x, 24), (x, 28 - d)], 'c', ol=True, w=2); s.line([(x - 1, 29 - d), (x + 2, 29 - d)], 'c', ol=True)
        s.ell(16, 20 + b, 7.8, 6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 17 + b), (16 + sd * 10.4, 21 + b - q * sd), (16 + sd * 8, 21.4 + b), (16 + sd * 8.6, 25 + b), (16 + sd * 5, 24 + b)], 'b', ('bd', None))
        s.rect(14, 15 + b, 17, 18 + b, 't', ('td', 'tl')); s.ell(16, 12 + b, 6.4, 5.4, 't', ('td', 'tl')); casque(s, 16, 9, 1.15, b)
        if v == 'front':
            eye2(s, 11, 11 + b, 'y', 3, 3, 1); eye2(s, 18, 11 + b, 'y', 3, 3, -1); s.poly([(14, 13 + b), (18, 13 + b), (16, 17 + b)], 'c', ('cd', None)); s.ell(14, 18.4 + b, 1.2, 1.9, 'r', None); s.ell(18, 18.4 + b, 1.2, 1.9, 'r', None)
        else:
            s.rect(11, 9 + b, 20, 12 + b, 'g', ('gd', 'gl'), ol=False); [s.line([(x, 19 + b), (x, 23 + b)], 'bl') for x in (12, 16, 20)]
    return s.outline()


def c2(v, f):
    s = Spr(PC); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((11, q * 1.6), (16, -q * 1.6)):
            s.line([(x, 20 + b), (x + 1, 24 + b), (x + d, 28)], 'c', ol=True, w=2); s.line([(x + d - 2, 29), (x + d + 4, 29)], 'c', ol=True); s.px([(x + d + 4, 29), (x + d + 3, 28), (x + d - 2, 29)], 'w'); s.px([(x + 1, 24 + b)], 'cd')
        for i, y in enumerate((13, 16.4, 20)):
            s.poly([(8, y - 2 + b), (0 + i, y + 2 + b + q), (3, y + 2.4 + b), (1 + i, y + 5 + b + q), (9, y + 4 + b)], 'b', ('bd', None))
        s.ell(12.6, 17 + b, 9, 6.8, 'b', ('bd', 'bl'))
        for x, y in ((7, 14), (10, 17), (13, 13), (15, 18), (9, 20)):
            s.line([(x, y + b), (x + 2, y + 3 + b)], 'bl')
        s.poly([(15, 19 + b), (17, 7 + b), (23, 7 + b), (21.6, 18 + b)], 't', ('td', 'tl')); s.poly([(14, 16 + b), (22.6, 15 + b), (21, 20 + b), (15, 21 + b)], 'g', ('gd', 'gl')); s.ell(22, 7.6 + b, 5, 4.4, 't', ('td', 'tl')); s.poly([(26, 6 + b), (31.8, 8 + b), (30, 10 + b), (26, 10 + b)], 'c', ('cd', None)); casque(s, 21.4, 5.4, 1.05, b, True); eye2(s, 23, 6 + b, 'y', 2, 3, 1); s.px([(22, 5 + b), (23, 5 + b), (24, 6 + b)], 'o'); s.ell(23.6, 12.6 + b, 1.5, 2.6, 'r', None)
        s.poly([(8, 13 + b), (15, 13 + b), (12, 20 + b - abs(q)), (5, 21 + b - abs(q))], 'bd', (None, 'bl'))
    else:
        for x, sd in ((10, -1), (19, 1)):
            d = lift(f, sd); s.line([(x, 22), (x, 27 - d)], 'c', ol=True, w=3); s.line([(x - 2, 29 - d), (x + 4, 29 - d)], 'c', ol=True); s.px([(x - 2, 29 - d), (x + 1, 29 - d), (x + 4, 29 - d)], 'w'); s.px([(x, 24)], 'cd')
        s.ell(16, 19 + b, 9.6, 6.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 14 + b), (16 + sd * 14, 17 + b - q * sd), (16 + sd * 11.4, 18.4 + b), (16 + sd * 14.6, 22 + b - q * sd), (16 + sd * 11, 22 + b), (16 + sd * 12, 26 + b), (16 + sd * 6, 24 + b)], 'b', ('bd', 'bl'))
        s.rect(13, 11 + b, 18, 16 + b, 't', ('td', 'tl'))
        if v == 'front':
            s.poly([(9.6, 16 + b), (22.4, 16 + b), (20.6, 22.6 + b), (16, 25.4 + b), (11.4, 22.6 + b)], 'g', ('gd', 'gl')); s.line([(16, 17 + b), (16, 24 + b)], 'gd'); s.px([(12, 18 + b), (19, 18 + b)], 'gd')
        s.ell(16, 9.2 + b, 6.6, 5.2, 't', ('td', 'tl')); s.poly([(14, 4 + b), (12.4, .4), (16, 1.4), (19.6, .4), (18, 4 + b)], 'r', None); casque(s, 16, 7, 1.2, b)
        for sd in (-1, 1):
            s.poly([(16 + sd * 5, 7 + b), (16 + sd * 7.6, 6 + b), (16 + sd * 7, 12.6 + b), (16 + sd * 5, 11 + b)], 'g', ('gd', None))
        if v == 'front':
            eye2(s, 11, 9 + b, 'y', 3, 3, 1); eye2(s, 18, 9 + b, 'y', 3, 3, -1); s.px([(11, 8 + b), (12, 8 + b), (13, 9 + b), (20, 8 + b), (19, 8 + b), (18, 9 + b)], 'o'); s.poly([(14, 11 + b), (18, 11 + b), (16, 15.4 + b)], 'c', ('cd', None)); s.ell(13.6, 15.4 + b, 1.4, 2.5, 'r', None); s.ell(18.4, 15.4 + b, 1.4, 2.5, 'r', None)
        else:
            s.rect(10, 6 + b, 21, 10 + b, 'g', ('gd', 'gl'), ol=False); s.line([(16, 5 + b), (16, 10 + b)], 'gd'); [s.line([(x, y + b), (x, y + 4 + b)], 'bl') for x, y in ((9, 17), (12, 19), (16, 18), (20, 19), (22, 17))]
    return s.outline()


# ===================== BISONS DE BASALTE =====================
PB = dict(o='#140e12', e='#140e12', w='#ffffff', b='#5a4a4e', bd='#372c34', bl='#8c7878', k='#46424e', kd='#2a2730', kl='#7a7686', l='#ff7a2a', ld='#c83a1c', y='#ffd45a', h='#e8dcc4', hd='#a08c78')


def column(s, x, y0, y1, w, b, hot=0):
    """orgue de basalte : colonne à dessus plat, braise au sommet"""
    s.rect(x, y0 + b, x + w, y1 + b, 'k', None); s.line([(x, y0 + 1 + b), (x, y1 + b)], 'kl'); s.line([(x + w, y0 + 1 + b), (x + w, y1 + b)], 'kd'); s.line([(x, y0 + b), (x + w, y0 + b)], 'l' if hot else 'kl')
    if hot:
        s.px([(x + w // 2, y0 + b)], 'y')


def cracks(s, L, b, f):
    for i, P in enumerate(L):
        s.line([(x, y + b) for x, y in P], 'l'); x, y = P[len(P) // 2]; s.px([(int(x), int(y) + b)], 'y' if (i + f) % 2 else 'l')


def bhorn(s, x, y, sd, k, b):
    s.line([(x, y + b), (x + sd * 3 * k, y + .4 + b), (x + sd * 4.4 * k, y - 2.4 * k + b), (x + sd * 3.6 * k, y - 4.6 * k + b)], 'h', ol=True, w=2); s.px([(int(x), int(y) + b), (int(x + sd * 1.4 * k), int(y + .4) + b)], 'hd')


def z1(v, f):
    s = Spr(PB); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(7, 19 + b), (4, 21 + b), (3 + q, 24 + b)], 'b', ol=True); s.px([(3 + q, 25 + b), (2 + q, 25 + b)], 'l')
        for x, d in ((8, q), (13, -q), (18, q)):
            s.line([(x, 24 + b), (x + d, 28)], 'bd', ol=True, w=2); s.line([(x + d, 29), (x + d + 1, 29)], 'e')
        column(s, 12, 10, 18, 2, b); column(s, 15, 8, 18, 2, b, 1); column(s, 18, 11, 18, 1, b); s.ell(13, 20 + b, 7.6, 5.6, 'b', ('bd', 'bl')); s.ell(20.6, 18 + b, 6, 6, 'k', ('kd', 'kl')); cracks(s, [[(8, 18), (10, 20), (9, 22)], [(13, 20), (15, 22)]], b, f); s.ell(23.6, 20.4 + b, 4, 3.6, 'b', ('bd', 'bl'), ol=False); eye2(s, 21, 16 + b, 'y', 3, 3, 1); s.px([(26, 20 + b)], 'e'); bhorn(s, 18, 13, 1, .9, b); s.poly([(21, 23 + b), (25, 23.6 + b), (22, 27 + b)], 'k', ('kd', None))
    else:
        feet(s, ((10, -1), (19, 1)), 25, 2, f, 'bd', None); s.ell(16, 21.6 + b, 7.6, 5.8, 'b', ('bd', 'bl'))
        column(s, 11, 7, 12, 2, b); column(s, 18, 7, 12, 2, b); column(s, 14, 4, 12, 3, b, 1)
        for sd in (-1, 1):
            bhorn(s, 16 + sd * 7 - (sd > 0), 13, sd, .95, b)
        s.ell(16, 15.6 + b, 8, 6.8, 'k', ('kd', 'kl'))
        if v == 'front':
            s.ell(16, 18.8 + b, 5, 4, 'b', ('bd', 'bl'), ol=False); eye2(s, 10, 14 + b, 'y', 3, 3, 1); eye2(s, 19, 14 + b, 'y', 3, 3, -1); s.px([(14, 19 + b), (17, 19 + b)], 'e'); s.line([(14, 21 + b), (17, 21 + b)], 'bd'); s.poly([(13.6, 23 + b), (18.4, 23 + b), (16, 27 + b)], 'k', ('kd', None)); cracks(s, [[(16, 10), (15, 12), (16, 14)]], b, f)
        else:
            cracks(s, [[(12, 18), (14, 20), (13, 23)], [(19, 17), (18, 20), (20, 22)]], b, f); s.line([(16, 22 + b), (16 + q, 26)], 'b', ol=True); s.px([(16 + q, 27), (15 + q, 27)], 'l')
    return s.outline()


def z2(v, f):
    s = Spr(PB); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(5, 17 + b), (2, 20 + b), (1 + q, 24 + b)], 'b', ol=True); s.px([(1 + q, 25 + b), (0 + q, 25 + b), (1 + q, 26 + b)], 'l'); s.px([(1 + q, 25 + b)], 'y')
        for x, d in ((6, q), (11, -q), (18, q), (22, -q)):
            s.line([(x, 23 + b), (x + d, 27)], 'bd' if x in (6, 18) else 'b', ol=True, w=3); s.rect(x + d, 29, x + d + 2, 30, 'kd', None)
        for i, (x, y, w) in enumerate(((8, 10, 2), (11, 6, 2), (14, 2, 3), (18, 4, 2), (21, 7, 1))):
            column(s, x, y, 18, w, b, i in (1, 2))
        s.ell(11.4, 19 + b, 9.4, 6.4, 'b', ('bd', 'bl')); s.ell(20.4, 16.6 + b, 7.8, 8, 'k', ('kd', 'kl')); cracks(s, [[(4, 17), (6, 19), (5, 22)], [(9, 16), (11, 19), (10, 22)], [(15, 14), (16, 18), (15, 21)]], b, f)
        s.ell(25.4, 18.4 + b, 4.8, 4.6, 'b', ('bd', 'bl')); eye2(s, 23, 14 + b, 'y', 3, 3, 1); s.px([(22, 13 + b), (23, 13 + b), (24, 13 + b), (25, 14 + b)], 'o'); s.px([(29, 18 + b), (28, 18 + b)], 'e'); s.line([(25, 21 + b), (28, 21 + b)], 'bd'); bhorn(s, 20, 11.6, 1, 1.5, b); s.poly([(21, 22 + b), (27, 23 + b), (25, 26 + b), (24, 25.4 + b), (22.6, 28 + b)], 'k', ('kd', None))
        if f % 2:
            s.px([(30, 17), (31, 16)], 'l')
    else:
        feet(s, ((7, -1), (20, 1)), 24, 4, f, 'b', ('bd', None)); 
        for x, sd in ((7, -1), (20, 1)):
            d = lift(f, sd); s.rect(x, 28 - d, x + 4, 29 - d, 'kd', None, ol=False)
        s.ell(16, 20 + b, 10.4, 7.4, 'b', ('bd', 'bl'))
        for i, (x, y, w) in enumerate(((7, 7, 2), (10, 4, 2), (13, 1, 5), (19, 4, 2), (22, 7, 2))):
            column(s, x, y, 13, w, b, i in (1, 2, 3))
        for sd in (-1, 1):
            bhorn(s, 16 + sd * 8.4 - (sd > 0), 13, sd, 1.35, b)
        s.ell(16, 14.4 + b, 9.4, 8, 'k', ('kd', 'kl'))
        if v == 'front':
            s.ell(16, 18.2 + b, 5.8, 5, 'b', ('bd', 'bl'), ol=False); eye2(s, 9, 12 + b, 'y', 3, 3, 1); eye2(s, 20, 12 + b, 'y', 3, 3, -1); s.px([(8, 10 + b), (9, 11 + b), (10, 11 + b), (11, 12 + b), (23, 10 + b), (22, 11 + b), (21, 11 + b), (20, 12 + b)], 'o'); s.px([(13, 18 + b), (14, 18 + b), (17, 18 + b), (18, 18 + b)], 'e'); s.line([(13, 21 + b), (18, 21 + b)], 'bd'); s.poly([(11.6, 23 + b), (20.4, 23 + b), (18, 26.4 + b), (16, 29 + b), (14, 26.4 + b)], 'k', ('kd', 'kl')); cracks(s, [[(16, 7), (15, 10), (17, 12), (16, 15)], [(12, 8), (13, 10)], [(20, 8), (19, 10)]], b, f)
        else:
            cracks(s, [[(10, 12), (12, 15), (11, 19)], [(21, 11), (19, 15), (21, 19)], [(16, 9), (15, 13), (17, 17)], [(9, 21), (12, 23)], [(23, 21), (20, 24)]], b, f); s.line([(16, 21 + b), (16 + q, 26)], 'b', ol=True); s.px([(16 + q, 27), (15 + q, 27), (16 + q, 28)], 'l')
    return s.outline()


NOMS = {'Gloutin': (w1, PG), 'Frimajou': (w2, PG), 'Carcanuit': (w3, PG), 'Lucanin': (l1, PL), 'Lucétau': (l2, PL), 'Tasmignon': (t1, PD), 'Tasmauvais': (t2, PD),
        'Casquin': (c1, PC), 'Casogriffe': (c2, PC), 'Bisonceau': (z1, PB), 'Basaltaure': (z2, PB)}
