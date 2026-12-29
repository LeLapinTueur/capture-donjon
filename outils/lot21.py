"""Capture Donjon — outils/lot21.py : génération 2, trois familles sans boss (dessins à valider, pas encore dans le jeu).
Acier : cloportes-cadenas (l'œil est dans le trou de la serrure). Spectre/Fée : agneaux de brume. Spectre/Insecte : papillon de nuit né d'un livre."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet, stars

PK = dict(o='#12141f', e='#12141f', w='#ffffff', b='#7f93a8', bd='#4d5c72', bl='#c4d4e0', g='#e0a83c', gd='#966420', gl='#ffe08a', s='#aab4c4', sd='#6a7488', k='#1c1a2c', t='#6affd8', td='#2aa890')


def keyhole(s, x, y, k, b, f=0, look=0):
    """trou de serrure, avec un œil au fond"""
    s.ell(x, y + b, 2.6 * k, 2.6 * k, 'k', None, ol=False); s.poly([(x - 1.2 * k, y + 1.4 * k + b), (x + 1.2 * k, y + 1.4 * k + b), (x + 2 * k, y + 5 * k + b), (x - 2 * k, y + 5 * k + b)], 'k', None, ol=False)
    s.ell(x + look, y + b, 1.5 * k, 1.5 * k, 't', ('td', None), ol=False); s.px([(int(x + look), int(y) + b)], 'e'); s.px([(int(x + look) - 1, int(y - 1) + b)], 'w')


def shackle(s, x, y, w, h, b, op=0):
    """anse du cadenas"""
    P = [(x + math.cos(math.pi * (1 + i / 14)) * w, y + math.sin(math.pi * (1 + i / 14)) * h + b - op) for i in range(15)]
    s.line([(P[0][0], y + 2 + b)] + P + [(P[-1][0], y + (2 if not op else -1) + b)], 's', ol=True, w=2)
    s.px([(int(p[0]), int(p[1])) for p in P[3:7]], 'w')


def k1(v, f):
    s = Spr(PK); b = bob(f); q = swing(f)
    if v == 'side':
        for i, x in enumerate((9, 13, 17, 21)):
            s.line([(x, 25 + b), (x + (q if i % 2 else -q), 29)], 'bd', ol=True)
        shackle(s, 14.5, 13, 5, 6, b); s.ell(15, 20 + b, 9, 7, 'g', ('gd', 'gl'))
        for x in (10, 14, 18):
            s.line([(x, 14 + b), (x + 1, 20 + b), (x, 26 + b)], 'gd')
        s.ell(23, 21 + b, 4.4, 4.8, 'b', ('bd', 'bl')); s.ell(24.6, 20 + b, 1.8, 2, 'k', None, ol=False); s.px([(24, 19 + b), (25, 19 + b), (24, 20 + b), (25, 20 + b)], 't'); s.px([(24, 19 + b)], 'w'); s.line([(25, 16 + b), (28, 13 + b)], 'b', ol=True)
    else:
        for sd in (-1, 1):
            for i in (0, 1):
                s.line([(16 + sd * 7, 22 + b + i * 3), (16 + sd * 11, 24 + b + i * 3 - lift(f, sd * (1 - 2 * i)))], 'bd', ol=True)
        shackle(s, 15.5, 11, 5, 7, b); s.ell(16, 19.4 + b, 9, 8.6, 'g', ('gd', 'gl'))
        if v == 'front':
            keyhole(s, 16, 17.4, 1.15, b); s.px([(10, 21 + b), (21, 21 + b)], 'gl')
            for sd in (-1, 1):
                s.line([(16 + sd * 6, 12 + b), (16 + sd * 9, 8 + b)], 'b', ol=True)
        else:
            for y in (14, 18, 22, 26):
                s.line([(9, y + b), (16, y + 1 + b), (22, y + b)], 'gd')
    return s.outline()


def k2(v, f):
    s = Spr(PK); b = bob(f); q = swing(f)
    if v == 'side':
        for i, x in enumerate((6, 11, 16, 21)):
            s.line([(x, 24 + b), (x - 1, 26 + b), (x + (q if i % 2 else -q), 29)], 'bd', ol=True, w=2)
        shackle(s, 12.5, 11, 6.4, 8, b)
        s.ell(13.6, 18 + b, 12, 9, 'b', ('bd', 'bl'))
        for i, x in enumerate((4, 9, 14)):
            s.poly([(x, 10.6 + b - (i == 1)), (x + 4.4, 9.8 + b), (x + 6, 18 + b), (x + 4.4, 26 + b), (x, 25.6 + b), (x + 1.4, 18 + b)], 'b', ('bd', 'bl')); s.px([(x + 3, 13 + b), (x + 3, 23 + b)], 'gl')
        s.poly([(20, 11 + b), (28, 12 + b), (30.4, 17 + b), (29, 25 + b), (20, 26 + b)], 'g', ('gd', 'gl')); s.ell(27, 17 + b, 2, 2.6, 'k', None, ol=False); s.rect(27, 16 + b, 28, 18 + b, 't', None, ol=False); s.px([(27, 16 + b)], 'w'); s.px([(28, 17 + b)], 'e'); s.rect(26, 20 + b, 28, 22 + b, 'k', None, ol=False)
        s.line([(26, 11 + b), (30, 7 + b)], 's', ol=True)
    else:
        for sd in (-1, 1):
            for i in (0, 1, 2):
                s.line([(16 + sd * 9, 17 + b + i * 3.4), (16 + sd * 13, 18 + b + i * 3.6), (16 + sd * 14, 21 + b + i * 3.4 - lift(f, sd * (1 if i % 2 else -1)))], 'bd', ol=True)
        shackle(s, 15.5, 9, 7, 8, b); s.ell(16, 18 + b, 11.4, 10, 'b', ('bd', 'bl'))
        if v == 'front':
            for sd in (-1, 1):
                s.line([(16 + sd * 8, 11 + b), (16 + sd * 12, 6 + b), (16 + sd * 13, 8 + b)], 's', ol=True)
            s.poly([(8.4, 12 + b), (23.6, 12 + b), (24.6, 18 + b), (22, 26 + b), (16, 28 + b), (10, 26 + b), (7.4, 18 + b)], 'g', ('gd', 'gl')); keyhole(s, 16, 17, 1.7, b)
            s.px([(10, 14 + b), (21, 14 + b), (11, 24 + b), (20, 24 + b)], 'gd'); s.line([(10, 12 + b), (13, 13 + b)], 'o'); s.line([(21, 12 + b), (18, 13 + b)], 'o')
        else:
            for y in (11, 15, 19, 23):
                s.poly([(6, y + b), (16, y - 1.4 + b), (26, y + b), (25, y + 4 + b), (16, y + 3.4 + b), (7, y + 4 + b)], 'b', ('bd', 'bl')); s.px([(9, y + 2 + b), (22, y + 2 + b)], 'gl')
    return s.outline()


# ===================== AGNEAUX DE BRUME =====================
PN = dict(o='#241c3c', e='#241c3c', w='#ffffff', b='#d6cdf4', bd='#9a8cd0', bl='#fbf8ff', k='#463a70', kl='#6c5ea0', p='#ff9ad4', pd='#c45a9c', t='#8af4e4', h='#f0d8a0', hd='#b08c54')


def fluff(s, P, b=0):
    """toison : boules de brume qui se chevauchent"""
    for x, y, r in P:
        s.ell(x, y + b, r + .9, r + .9, 'o', None, ol=False)
    for x, y, r in P:
        s.ell(x, y + b, r, r, 'b', ('bd', 'bl'), ol=False, sh=(.45, .3))


def mist(s, x, y, w, f):
    """pas de pattes : la brume traîne au sol"""
    for i in range(int(w)):
        X = x - w / 2 + i; h = 1.6 + math.sin(i * 1.1 + f * 1.57) * 1.2; e = abs(i - w / 2) / (w / 2)
        if (i + f) % 5 or e < .5:
            s.rect(X, y - h * (1 - e * .6), X, y, 'bd' if i % 3 else 'b', None, ol=False)


def lights(s, P, b, f):
    for i, (x, y) in enumerate(P):
        s.px([(x, y + b)], ('t', 'p', 'w')[(i + f) % 3])


def horns(s, x, y, k, b, side=False):
    """cornes enroulées"""
    for sd in ((1,) if side else (-1, 1)):
        P = []
        for i in range(int(13 * k)):
            a = -1.2 + i * .42; r = (3.6 - i * .16) * (k if side else k * .92)
            P.append((x + sd * (r * math.cos(a) + (0 if side else 5.2 + 2.6 * k)), y + r * math.sin(a) + b))
        s.line(P, 'h', ol=True, w=2); s.px([(int(p[0]), int(p[1])) for p in P[::3]], 'hd')


def n1(v, f):
    s = Spr(PN); b = bob(f); q = swing(f); mist(s, 16, 29, 18, f)
    if v == 'side':
        fluff(s, [(7, 20, 3.4), (10, 23, 4), (16, 23, 4.2), (10, 17.6, 4.4), (15, 17, 4.6)], b); lights(s, [(8, 21), (13, 19), (11, 24)], b, f)
        s.ell(21, 15 + b, 4.8, 4.6, 'k', (None, 'kl')); fluff(s, [(18, 11, 2.8), (21, 10, 2.8)], b); s.poly([(17, 14 + b), (13, 15.6 + b), (16, 17.4 + b)], 'k', (None, 'kl')); s.rect(22, 14 + b, 23, 16 + b, 't', None, ol=False); s.px([(23, 15 + b), (23, 16 + b)], 'e'); s.px([(22, 14 + b)], 'w'); s.px([(21, 18 + b), (20, 18 + b)], 'p')
    else:
        fluff(s, [(10, 22, 3.8), (22, 22, 3.8), (13, 25, 3.6), (19, 25, 3.6), (16, 21, 5)], b); lights(s, [(10, 23), (21, 24), (16, 25)], b, f)
        for sd in (-1, 1):
            s.poly([(16 + sd * 5, 12 + b), (16 + sd * 10.4, 13.6 + b), (16 + sd * 6, 16.4 + b)], 'k', (None, 'kl'))
        if v == 'front':
            s.ell(16, 14.6 + b, 6, 5.4, 'k', (None, 'kl')); fluff(s, [(12, 9.6, 2.8), (20, 9.6, 2.8), (16, 8.4, 3.6)], b)
            for x, i in ((12, 1), (18, 0)):
                s.rect(x, 13 + b, x + 1, 15 + b, 't', None, ol=False); s.px([(x + i, 14 + b), (x + i, 15 + b)], 'e'); s.px([(x + 1 - i, 13 + b)], 'w')
            s.px([(11, 17 + b), (12, 17 + b), (19, 17 + b), (20, 17 + b)], 'p'); s.px([(15, 17 + b), (16, 17 + b)], 'pd')
        else:
            fluff(s, [(12, 12, 4), (20, 12, 4), (16, 10, 4.4), (16, 15, 4.4)], b); lights(s, [(13, 11), (18, 14)], b, f); s.ell(16, 22 + b, 2, 2, 'bl', None)
    return s.outline()


def n2(v, f):
    s = Spr(PN); b = bob(f); q = swing(f); mist(s, 16, 30, 24, f)
    if v == 'side':
        fluff(s, [(5, 18, 3.6), (7, 23, 4), (13, 24, 4.4), (18, 23, 4), (8, 15, 4.6), (13.6, 14.6, 5), (17, 17, 4.4), (12, 19, 5)], b); lights(s, [(6, 20), (10, 15), (13, 21), (16, 18), (9, 24)], b, f)
        s.ell(23, 13 + b, 5, 5, 'k', (None, 'kl')); s.ell(26, 15.4 + b, 3, 2.6, 'k', (None, 'kl'), ol=False); fluff(s, [(19, 8.4, 3), (22.6, 7.4, 3)], b); horns(s, 19.6, 12.6, .8, b, True); s.rect(24, 12 + b, 25, 13 + b, 't', None, ol=False); s.px([(25, 13 + b)], 'e'); s.px([(24, 12 + b)], 'w'); s.px([(28, 15 + b)], 'pd'); s.px([(23, 16 + b)], 'p')
    else:
        fluff(s, [(8, 21, 4.2), (24, 21, 4.2), (11, 25, 4), (21, 25, 4), (16, 24, 5), (16, 18, 6)], b); lights(s, [(8, 22), (23, 20), (13, 25), (19, 26), (16, 22)], b, f)
        if v == 'front':
            s.ell(16, 12.6 + b, 5.8, 5.8, 'k', (None, 'kl')); s.ell(16, 16.4 + b, 3.6, 2.6, 'kl', None, ol=False); fluff(s, [(12, 7, 3), (20, 7, 3), (16, 5.6, 3.8)], b); horns(s, 16, 12, .9, b)
            for x, i in ((12, 1), (18, 0)):
                s.rect(x, 11 + b, x + 1, 13 + b, 't', None, ol=False); s.px([(x + i, 12 + b), (x + i, 13 + b)], 'e'); s.px([(x + 1 - i, 11 + b)], 'w')
            s.px([(15, 16 + b), (16, 16 + b)], 'p')
        else:
            horns(s, 16, 11, .9, b); fluff(s, [(12, 10, 4.2), (20, 10, 4.2), (16, 7, 4.4), (16, 13, 4.6)], b); lights(s, [(13, 9), (18, 12)], b, f)
    return s.outline()


def n3(v, f):
    s = Spr(PN); b = bob(f); q = swing(f); mist(s, 16, 31, 30, f)
    if v == 'side':
        for i, (x, y) in enumerate(((1, 12), (3, 7), (7, 3))):
            s.ell(x, y + b + [0, .6, 0, -.6][(f + i) % 4], 1.6, 1.6, 't' if i % 2 else 'p', (None, 'w'))
        fluff(s, [(4, 19, 4), (6, 24, 4.4), (12, 25.6, 4.6), (18, 24.6, 4.4), (7, 14, 5), (13, 12.6, 5.6), (18, 15, 5), (12, 19, 6.4), (18, 20, 4.6)], b); lights(s, [(4, 20), (8, 14), (12, 11), (15, 18), (9, 22), (17, 23), (13, 26), (19, 17)], b, f)
        s.ell(23.4, 11.6 + b, 5.2, 5.4, 'k', (None, 'kl')); s.poly([(24, 10 + b), (30.6, 13.6 + b), (29.6, 17.4 + b), (23, 17 + b)], 'k', (None, 'kl')); fluff(s, [(19, 6.4, 3.4), (23, 5.4, 3.2)], b); horns(s, 19.4, 11.6, 1.25, b, True); s.rect(25, 10 + b, 27, 11 + b, 't', None, ol=False); s.px([(26, 11 + b), (26, 10 + b)], 'e'); s.px([(29, 14 + b)], 'p'); s.line([(24, 9 + b), (27, 9 + b)], 'o')
        fluff(s, [(24, 19, 2.4)], b)
    else:
        for i, sd in enumerate((-1, 1)):
            s.ell(16 + sd * 13.6, 7 + b + [0, .6, 0, -.6][(f + i) % 4], 1.6, 1.6, 't' if i else 'p', (None, 'w'))
        fluff(s, [(6, 19, 4.6), (26, 19, 4.6), (7, 25, 4.4), (25, 25, 4.4), (12.6, 26, 4.6), (19.4, 26, 4.6), (16, 20, 7)], b); lights(s, [(5, 20), (26, 18), (8, 25), (24, 26), (12, 27), (19, 25), (22, 21), (10, 21)], b, f)
        if v == 'front':
            s.ell(16, 11.6 + b, 6, 6.2, 'k', (None, 'kl')); s.ell(16, 16.6 + b, 4, 3, 'kl', None, ol=False); fluff(s, [(11, 5.6, 3), (21, 5.6, 3), (16, 4.4, 4)], b); horns(s, 16, 11.4, 1.25, b)
            for x, i in ((11, 1), (18, 1)):
                s.rect(x, 11 + b, x + 2, 12 + b, 't', None, ol=False); s.px([(x + i, 11 + b), (x + i, 12 + b)], 'e')
            s.px([(11, 10 + b), (12, 10 + b), (13, 10 + b), (18, 10 + b), (19, 10 + b), (20, 10 + b)], 'o'); s.px([(15, 16 + b), (16, 16 + b)], 'p'); fluff(s, [(16, 21, 3)], b); s.px([(16, 21 + b)], 't')
        else:
            horns(s, 16, 11, 1.25, b); fluff(s, [(11, 9, 4.6), (21, 9, 4.6), (16, 5.6, 4.6), (16, 13, 5.4)], b); lights(s, [(12, 8), (19, 12), (16, 5)], b, f)
    return s.outline()


# ===================== PAPILLON-LIVRE =====================
PL = dict(o='#1c1220', e='#1c1220', w='#ffffff', b='#6a4a86', bd='#432c5c', bl='#9c78bc', c='#7a2e3c', cd='#4c1a28', cl='#b0525a', p='#f2e6c8', pd='#c4b08a', i='#6a5a5a', g='#e8b84a', t='#8affc8')


def lines(s, x0, x1, y0, n, b=0):
    """lignes d'écriture"""
    for k in range(n):
        s.line([(x0, y0 + k * 2 + b), (x1 - (k % 2), y0 + k * 2 + b)], 'i')


def l1(v, f):
    s = Spr(PL); b = bob(f); q = [0, 1, 0, -1][f]
    if v == 'side':
        # chenille qui porte son livre comme une coquille
        for i, x in enumerate((6, 10, 14, 18)):
            s.ell(x, 26 - (1 if (i + f) % 4 == 1 else 0), 2.9, 2.6, 'b' if i % 2 else 'bd', (None, 'bl'))
        s.poly([(4, 23 + b), (6, 8 + b), (18, 10 + b), (17, 24 + b)], 'c', ('cd', 'cl')); s.poly([(5, 24.6 + b), (17, 25.6 + b), (17, 23 + b), (5, 22 + b)], 'p', ('pd', None)); s.rect(9, 13 + b, 13, 17 + b, 'g', None); s.px([(11, 15 + b), (10, 15 + b), (12, 15 + b), (11, 14 + b), (11, 16 + b)], 'c')
        s.ell(22, 20 + b, 5.4, 5, 'b', ('bd', 'bl')); s.rect(23, 19 + b, 24, 21 + b, 't', None, ol=False); s.px([(24, 20 + b), (24, 21 + b)], 'e'); s.px([(23, 19 + b)], 'w'); s.line([(22, 15 + b), (24, 11 + b + q), (27, 11 + b + q)], 'p', ol=True)
    else:
        s.poly([(6, 7 + b), (26, 7 + b), (27, 24 + b), (5, 24 + b)], 'c', ('cd', 'cl')); 
        if v == 'front':
            s.rect(7, 9 + b, 24, 11 + b, 'p', ('pd', None), ol=False)
            for i, (x, y) in enumerate(((22, 26), (16, 26.6), (10, 26))):
                s.ell(x, y, 3, 2.6, 'bd' if i % 2 else 'b', (None, 'bl'))
            s.ell(16, 18.4 + b, 7, 6.2, 'b', ('bd', 'bl')); eye2(s, 11, 16 + b, 't', 2, 4, 1); eye2(s, 19, 16 + b, 't', 2, 4, -1); s.px([(15, 22 + b), (16, 22 + b)], 'e'); s.px([(10, 21 + b), (21, 21 + b)], 'cl')
            for sd in (-1, 1):
                s.line([(16 + sd * 3, 12 + b), (16 + sd * 5, 6 + b), (16 + sd * (8 + q * .4), 5 + b)], 'p', ol=True)
        else:
            s.line([(16, 8 + b), (16, 23 + b)], 'cd'); s.rect(12, 12 + b, 19, 18 + b, 'g', None); s.rect(13, 13 + b, 18, 17 + b, 'cd', None, ol=False); s.px([(15, 15 + b), (16, 15 + b), (15, 14 + b), (16, 16 + b)], 't')
            for i, (x, y) in enumerate(((22, 26), (16, 26.6), (10, 26))):
                s.ell(x, y, 3, 2.6, 'bd' if i % 2 else 'b', (None, 'bl'))
    return s.outline()


def l2(v, f):
    s = Spr(PL); b = bob(f); fl = [0, 1.6, 0, -1.4][f]
    if v == 'side':
        s.ell(15, 30, 7, 1, 'bd', None, ol=False)
        s.poly([(14, 13 + b), (6, 1 + b + fl), (0, 6 + b + fl), (2, 17 + b + fl), (11, 20 + b)], 'c', ('cd', 'cl')); s.poly([(14, 14 + b), (7, 3 + b + fl), (2, 7 + b + fl), (4, 16 + b + fl), (11, 19 + b)], 'p', ('pd', 'w')); lines(s, 5, 10, 8 + fl, 4, b)
        s.poly([(14, 17 + b), (4, 19 + b + fl * .6), (5, 28 + b + fl * .4), (13, 23 + b)], 'p', ('pd', 'w')); s.line([(7, 21 + b), (11, 21 + b)], 'i'); s.line([(7, 24 + b), (10, 23 + b)], 'i')
        s.ell(17, 20 + b, 4, 6.6, 'b', ('bd', 'bl'), rot=.2); s.line([(14, 21 + b), (19, 22 + b)], 'bd'); s.line([(14, 24 + b), (18, 25 + b)], 'bd')
        fl2 = [(18, 15, 2.4), (21, 16, 2.2)]
        for x, y, r in fl2:
            s.ell(x, y + b, r, r, 'p', ('pd', 'w'))
        s.ell(21, 10.4 + b, 5, 4.8, 'b', ('bd', 'bl')); s.ell(23, 10 + b, 1.9, 2.3, 't', None, ol=False); s.px([(23, 10 + b), (23, 11 + b)], 'e'); s.px([(22, 9 + b)], 'w'); s.line([(21, 5 + b), (24, 1 + b), (30, 1.6 + b)], 'p', ol=True); s.px([(26, 2 + b), (28, 3 + b)], 'pd'); s.line([(21, 19 + b), (25, 21 + b)], 'bd', ol=True)
    else:
        s.ell(16, 30, 8, 1, 'bd', None, ol=False)
        for sd in (-1, 1):
            up = [(16 + sd * 2, 14 + b), (16 + sd * 8, 4 + b + fl), (16 + sd * 15.6, 2.4 + b + fl), (16 + sd * 15.6, 16 + b + fl * .6), (16 + sd * 8, 20 + b)]
            s.poly(up, 'c', ('cd', 'cl'))
            if v == 'front':
                s.poly([(16 + sd * 3, 14 + b), (16 + sd * 8.6, 6 + b + fl), (16 + sd * 14, 4.6 + b + fl), (16 + sd * 14, 14.6 + b + fl * .6), (16 + sd * 8, 18 + b)], 'p', ('pd', 'w')); x0, x1 = (3, 8) if sd < 0 else (23, 28); lines(s, x0, x1, 7 + fl, 4, b)
            else:
                x = 16 + sd * 10.4; s.ell(x, 11 + b + fl * .8, 2.6, 2.8, 'g', None); s.ell(x, 11 + b + fl * .8, 1.4, 1.6, 'cd', None, ol=False); s.px([(int(x), int(11 + b + fl * .8))], 't')
            s.poly([(16 + sd * 3, 18 + b), (16 + sd * 12, 19 + b + fl * .6), (16 + sd * 11, 27 + b + fl * .4), (16 + sd * 4, 25 + b)], 'p', ('pd', 'w')); X = (6, 10) if sd < 0 else (21, 25); s.line([(X[0], 22 + b), (X[1], 22 + b)], 'i'); s.line([(X[0] + (sd > 0) * 0, 24 + b), (X[1] - 1, 24 + b)], 'i')
        s.ell(16, 20 + b, 4.2, 7.4, 'b', ('bd', 'bl'))
        for y in (20, 23, 25):
            s.line([(13, y + b), (18, y + b)], 'bd')
        for x in (12.4, 16, 19.6):
            s.ell(x, 15.4 + b, 2.3, 2.2, 'p', ('pd', 'w'))
        s.ell(16, 10.6 + b, 5.6, 4.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 2, 6 + b), (16 + sd * 4, 2 + b), (16 + sd * 7, .6 + b)], 'p', ol=True); s.px([(16 + sd * 5, 3 + b)], 'pd')
        if v == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 2.8, 10.4 + b, 1.9, 2.4, 't', None, ol=False); X = int(16 + sd * 2.4) - (sd > 0); s.px([(X, 10 + b), (X, 11 + b)], 'e'); s.px([(X - 1, 9 + b)], 'w')
    return s.outline()


NOMS = {'Cliquetin': (k1, PK), 'Verrouard': (k2, PK), 'Brumelin': (n1, PN), 'Brumouton': (n2, PN), 'Nébélier': (n3, PN), 'Paginou': (l1, PL), 'Grimoth': (l2, PL)}
