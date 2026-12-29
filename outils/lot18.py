"""Capture Donjon — outils/lot18.py : génération 2, starters (dessins à valider, pas encore dans le jeu).
Acier / Électrik : ornithorynques. Clapet (jouet de fer-blanc à remontoir), Ornifer (plaques boulonnées, bobine sur la queue),
Platinorynque (platine et or, queue en pile, éclairs aux ergots).
Fée / Combat : pandas roux danseurs. Pandouce (nœud rose), Pandélice (rubans aux poignets), Pandaurore (voiles d'aurore)."""
import math
from pixel import Spr, bob, lift, swing

PC = dict(o='#141826', e='#141826', w='#ffffff', b='#8ea2ba', bd='#5d6f88', bl='#cddbe8', k='#b0764c', kd='#754a30', kl='#e0ac7c',
          r='#46566c', g='#f2c14e', gd='#a87a24', y='#fff04a', c='#e6eef4', t='#7ae6ff')
PL = dict(PC, b='#c9d3e0', bd='#8793ab', bl='#f6faff', r='#6a7690', c='#ffffff')


def bolt(s, x, y, col='y'):
    s.px([(x + 1, y), (x, y + 1), (x + 1, y + 1), (x, y + 2), (x - 1, y + 3)], col)


def rivets(s, P, b):
    s.px([(x, y + b) for x, y in P], 'r')


def key(s, x, y):
    """remontoir vu de côté"""
    s.rect(x, y + 3, x, y + 5, 'gd', None)
    s.ell(x - 1.4, y + 1.6, 1.9, 1.9, 'g', None); s.ell(x + 2.4, y + 1.6, 1.9, 1.9, 'g', None)
    s.px([(x - 2, y + 1), (x + 2, y + 1)], 'o')


def eye(s, x, y, b, h=3):
    s.rect(x, y + b, x + 1, y + h - 1 + b, 'e', None, ol=False); s.px([(x, y + b)], 'w')


def c1(view, f):
    s = Spr(PC); b = bob(f); q = swing(f)
    if view == 'side':
        s.poly([(9, 21 + b), (8, 26 + b), (2, 26 + b), (0, 23 + b), (1, 20 + b), (4, 19 + b)], 'bd', (None, 'b')); s.line([(2, 21 + b), (6, 25 + b)], 'r'); s.line([(5, 20 + b), (2, 24 + b)], 'r'); s.line([(7, 21 + b), (4, 25 + b)], 'r')
        for x, d in ((9, -q), (17, q)):
            s.rect(x + d, 26, x + 2 + d, 28, 'kd')
        key(s, 11, 12 + b)
        s.ell(13.5, 22.4 + b, 8, 4.8, 'b', ('bd', 'bl')); s.line([(12, 17 + b), (12, 26 + b)], 'r')
        for x, d in ((7, q), (15, -q)):
            s.rect(x + d, 26, x + 3 + d, 29, 'k', ('kd', None))
        s.ell(20.4, 17 + b, 6.6, 6, 'b', ('bd', 'bl'))
        s.ell(27, 20.4 + b, 4.6, 1.8, 'k', ('kd', 'kl')); s.px([(26, 19 + b)], 'kd')
        eye(s, 22, 15 + b, 0); rivets(s, ((16, 16), (17, 20), (18, 13)), b)
    else:
        if view == 'front':
            pass
        for sd in (-1, 1):
            x = 9 if sd < 0 else 19
            s.rect(x, 26 - lift(f, sd), x + 3, 29 - lift(f, sd), 'k', ('kd', None))
        if view == 'front':
            key(s, 16, 1 + b)
        s.ell(16, 22.4 + b, 7.4, 5.2, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 23.6 + b, 4.2, 3.4, 'c', ('bl', None), ol=False)
        s.ell(16, 13.4 + b, 8.4, 6.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 17 + b, 6.4, 2.7, 'k', ('kd', 'kl')); s.px([(14, 16 + b), (17, 16 + b)], 'kd'); s.line([(11, 18 + b), (20, 18 + b)], 'kd')
            eye(s, 11, 11, b); eye(s, 19, 11, b); rivets(s, ((9, 15), (22, 15), (12, 8), (19, 8)), b)
        else:
            s.line([(16, 7 + b), (16, 19 + b)], 'r'); rivets(s, ((11, 11), (20, 11), (11, 16), (20, 16)), b)
            s.poly([(12.4, 21 + b), (19.6, 21 + b), (21, 27 + b), (16, 30 + b), (11, 27 + b)], 'bd', (None, 'b')); s.line([(13, 24 + b), (18, 27 + b)], 'r'); s.line([(18, 24 + b), (13, 27 + b)], 'r')
            key(s, 15, 11 + b)
    return s.outline()


def c2(view, f):
    s = Spr(PC); b = bob(f); q = swing(f); sp = f % 2
    if view == 'side':
        s.poly([(8, 17 + b), (8, 23 + b), (1, 20 + b), (0, 13 + b), (4, 12 + b)], 'bd', ('r', 'b'))
        s.line([(3, 13 + b), (1, 17 + b)], 'k'); s.line([(5, 14 + b), (3, 20 + b)], 'k'); s.line([(7, 16 + b), (6, 21 + b)], 'k')
        if sp:
            bolt(s, 3, 8 + b)
        for x, d in ((8, -q), (18, q)):
            s.rect(x + d, 23, x + 2 + d, 28, 'bd')
        s.ell(14, 19 + b, 9, 5.8, 'b', ('bd', 'bl')); s.line([(10, 14 + b), (10, 24 + b)], 'r'); s.line([(16, 14 + b), (16, 24 + b)], 'r'); rivets(s, ((8, 17), (13, 16), (13, 21), (18, 17)), b)
        for x, d in ((6, q), (16, -q)):
            s.rect(x + d, 22, x + 3 + d, 27, 'b', ('bd', 'bl')); s.rect(x + d, 27, x + 4 + d, 29, 'k', ('kd', None)); 
        s.ell(21, 14 + b, 6.2, 5.6, 'b', ('bd', 'bl'))
        s.poly([(15.6, 11 + b), (19, 7 + b), (25, 7.4 + b), (26.4, 11 + b)], 'r', (None, 'bd')); s.px([(18, 9 + b), (23, 9 + b)], 'g')
        s.ell(27.2, 17.4 + b, 4.4, 1.9, 'k', ('kd', 'kl')); s.px([(26, 16 + b)], 'kd')
        eye(s, 23, 12 + b, 0, 2); s.px([(18, 15 + b), (19, 16 + b), (18, 16 + b)], 'y')
    else:
        for sd in (-1, 1):
            x = 8 if sd < 0 else 20
            s.rect(x, 22, x + 3, 27 - lift(f, sd), 'b', ('bd', 'bl')); s.rect(x - (sd < 0), 27 - lift(f, sd), x + 3 + (sd > 0), 29 - lift(f, sd), 'k', ('kd', None))
        s.ell(16, 20.4 + b, 8, 6.4, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 21.6 + b, 4.8, 4.4, 'c', ('bl', None), ol=False); rivets(s, ((12, 21), (19, 21)), b); bolt(s, 15, 20 + b, 'g'); s.px([(16, 19 + b)], 'g')
        s.ell(16, 11.4 + b, 7.8, 6, 'b', ('bd', 'bl'))
        s.poly([(8.4, 8.4 + b), (11, 4 + b), (21, 4 + b), (23.6, 8.4 + b), (16, 7 + b)], 'r', (None, 'bd')); s.px([(11, 6 + b), (20, 6 + b)], 'g')
        if view == 'front':
            s.ell(16, 14.8 + b, 6.6, 2.5, 'k', ('kd', 'kl')); s.px([(14, 14 + b), (17, 14 + b)], 'kd'); s.line([(11, 16 + b), (20, 16 + b)], 'kd')
            eye(s, 11, 10, b, 2); eye(s, 19, 10, b, 2); s.px([(10, 9 + b), (11, 9 + b), (12, 9 + b), (19, 9 + b), (20, 9 + b), (21, 9 + b)], 'o'); s.px([(8, 13 + b), (9, 13 + b), (22, 13 + b), (23, 13 + b)], 'y')
            if sp:
                bolt(s, 5, 8); bolt(s, 26, 8)
        else:
            s.poly([(12, 17 + b), (20, 17 + b), (22, 25 + b), (16, 29 + b), (10, 25 + b)], 'bd', ('r', 'b'))
            for y in (19, 22, 25):
                s.line([(12, y + b), (19, y + b)], 'k')
            if sp:
                bolt(s, 24, 14)
    return s.outline()


def c3(view, f):
    s = Spr(PL); b = bob(f); q = swing(f); sp = f % 2
    if view == 'side':
        s.poly([(8, 15 + b), (9, 22 + b), (2, 19 + b), (0, 9 + b), (2, 5 + b), (6, 6 + b)], 'b', ('bd', 'bl'))
        for i, (x, y) in enumerate(((2, 8), (3, 12), (5, 16))):
            s.rect(x, y + b, x + 2, y + 1 + b, 'g' if (i + f) % 3 else 'y', None, ol=False)
        if sp:
            bolt(s, 8, 4 + b); bolt(s, 5, 1)
        for x, d in ((8, -q), (19, q)):
            s.rect(x + d, 22, x + 2 + d, 28, 'bd')
        s.ell(14, 17.6 + b, 10, 6.6, 'b', ('bd', 'bl'))
        s.poly([(7, 12.6 + b), (13, 10.4 + b), (19, 12 + b), (17, 15.4 + b), (10, 16 + b)], 'bl', ('b', 'w')); s.line([(8, 14 + b), (17, 14 + b)], 'g')
        s.line([(11, 21 + b), (20, 21 + b)], 'g'); rivets(s, ((12, 18), (16, 18), (20, 17)), b)
        for x, d in ((5, q), (16, -q)):
            s.rect(x + d, 20, x + 4 + d, 26, 'b', ('bd', 'bl')); s.rect(x + d, 24, x + 4 + d, 24, 'g', None, ol=False); s.rect(x + d, 27, x + 5 + d, 29, 'k', ('kd', 'kl'))
        bolt(s, 4 + q, 24, 'y')
        s.ell(21.4, 12 + b, 6.2, 5.6, 'b', ('bd', 'bl'))
        s.poly([(15, 11 + b), (17, 5.4 + b), (21, 2 + b), (26, 6.6 + b), (26.6, 9 + b), (20, 8.6 + b)], 'bl', ('b', 'w')); s.line([(17, 9 + b), (20, 8 + b), (26, 9 + b)], 'g'); s.px([(21, 5 + b), (21, 6 + b)], 't')
        s.ell(27.4, 15.4 + b, 4.4, 2, 'k', ('kd', 'kl')); s.px([(26, 14 + b)], 'kd')
        s.rect(23, 10 + b, 25, 10 + b, 'e', None, ol=False); s.rect(23, 11 + b, 25, 12 + b, 't', None, ol=False); s.px([(24, 11 + b), (24, 12 + b)], 'e')
    else:
        if view == 'front':
            pass
        for sd in (-1, 1):
            x = 7 if sd < 0 else 20
            s.rect(x, 20, x + 4, 26 - lift(f, sd), 'b', ('bd', 'bl')); s.rect(x, 24 - lift(f, sd), x + 4, 24 - lift(f, sd), 'g', None, ol=False)
            s.rect(x - (sd < 0), 27 - lift(f, sd), x + 4 + (sd > 0), 29 - lift(f, sd), 'k', ('kd', 'kl'))
        s.ell(16, 19 + b, 8.8, 7.2, 'b', ('bd', 'bl'))
        # épaulières
        for sd in (-1, 1):
            s.ell(16 + sd * 8.2, 15.6 + b, 3.6, 3, 'bl', ('b', 'w')); s.px([(16 + sd * 8 - (sd > 0), 15 + b), (16 + sd * 9 - (sd > 0), 15 + b)], 'g')
        if view == 'front':
            s.ell(16, 21 + b, 5, 4.6, 'c', ('bl', None)); s.ell(16, 21 + b, 2, 2, 'g', ('gd', None)); s.px([(15, 20 + b), (16, 21 + b), (15, 21 + b)], 'y')
        s.ell(16, 11 + b, 7.6, 5.8, 'b', ('bd', 'bl'))
        s.poly([(7.6, 9.6 + b), (9, 4.6 + b), (13.4, 5.4 + b), (16, 1.6 + b), (18.6, 5.4 + b), (23, 4.6 + b), (24.4, 9.6 + b), (16, 7.4 + b)], 'bl', ('b', 'w')); s.line([(9, 8 + b), (15, 7 + b)], 'g'); s.line([(22, 8 + b), (16, 7 + b)], 'g'); s.px([(15, 4 + b), (16, 4 + b), (15, 5 + b), (16, 5 + b)], 't')
        if view == 'front':
            s.ell(16, 15.4 + b, 6.8, 2.4, 'k', ('kd', 'kl')); s.px([(14, 15 + b), (17, 15 + b)], 'kd'); s.line([(11, 16 + b), (20, 16 + b)], 'kd')
            for x, i in ((10, 1), (19, 1)):
                s.rect(x, 10 + b, x + 2, 12 + b, 'e', None, ol=False); s.rect(x, 11 + b, x + 2, 12 + b, 't', None, ol=False); s.px([(x + i, 11 + b), (x + i, 12 + b)], 'e')
            if sp:
                bolt(s, 3, 20); bolt(s, 28, 20)
        else:
            s.poly([(12, 15 + b), (20, 15 + b), (23, 24 + b), (20, 29 + b), (12, 29 + b), (9, 24 + b)], 'b', ('bd', 'bl'))
            for i, y in enumerate((18, 21, 24)):
                s.rect(12, y + b, 19, y + 1 + b, 'g' if (i + f) % 3 else 'y', None, ol=False)
            if sp:
                bolt(s, 25, 24); bolt(s, 5, 24)
    return s.outline()


# ===================== PANDAS ROUX =====================
PP = dict(o='#24101c', e='#24101c', w='#ffffff', b='#e2743c', bd='#a9482c', bl='#ffa866', c='#fff1e2', cd='#e8c8b4', k='#5a2c38', kd='#3a1a28',
          p='#ff7fc0', pd='#c84a90', pl='#ffc4e4', t='#7af0d8', v='#a890ff')


def ptail(s, P, w, f=0):
    """grosse queue annelée"""
    for i, (x, y) in enumerate(P):
        s.ell(x, y, w, w, 'o', None, ol=False)
    for i, (x, y) in enumerate(P):
        s.ell(x, y, w - .9, w - .9, 'bl' if i % 2 else 'b', None, ol=False)
    x, y = P[-1]; s.ell(x, y, w - 1, w - 1, 'k', None, ol=False)


def phead(s, x, y, rx, ry, view, b, ear=3.2, look='round'):
    for sd in (-1, 1):
        s.ell(x + sd * (rx - 1.6), y - ry + .6 + b, ear, ear, 'c', ('cd', None))
        if view == 'front':
            s.ell(x + sd * (rx - 1.6), y - ry + 1.2 + b, ear * .5, ear * .5, 'k', None, ol=False)
    s.ell(x, y + b, rx, ry, 'b', ('bd', 'bl'))
    if view != 'front':
        return
    Y = int(y)
    for sd in (-1, 1):
        s.ell(x + sd * (rx - 2.4), y + 2 + b, 2.6, 2.2, 'c', ('cd', None), ol=False)
        s.px([(int(x + sd * 4) - (sd > 0), Y - 3 + b), (int(x + sd * 3) - (sd > 0), Y - 3 + b)], 'c')
    s.ell(x, y + 2.6 + b, 3, 2.1, 'c', None, ol=False)
    s.px([(int(x) - 1, Y + 1 + b), (int(x), Y + 1 + b)], 'e'); s.px([(int(x) - 2, Y + 3 + b), (int(x) - 1, Y + 4 + b), (int(x), Y + 4 + b), (int(x) + 1, Y + 3 + b)], 'k')
    for sd in (-1, 1):
        X = int(x) - 5 if sd < 0 else int(x) + 3
        if look == 'round':
            s.rect(X, Y - 1 + b, X + 1, Y + 1 + b, 'e', None, ol=False); s.px([(X, Y - 1 + b)], 'w')
        else:
            s.px([(X, Y + b), (X + 1, Y + b), (X, Y + 1 + b), (X + 1, Y + 1 + b)], 'e'); s.px([(X, Y + b)], 'w'); s.px([(X - (sd < 0), Y - 1 + b), (X + (sd > 0) + 0, Y - 1 + b), (X + (1 if sd < 0 else 2), Y - 1 + b)], 'pd')


def pside(s, x, y, rx, ry, b, ear=3, look='round'):
    s.ell(x - 3.6, y - ry + 1 + b, ear, ear, 'c', ('cd', None)); s.ell(x - 3.4, y - ry + 1.6 + b, ear * .5, ear * .5, 'k', None, ol=False)
    s.ell(x, y + b, rx, ry, 'b', ('bd', 'bl'))
    s.ell(x + rx - 1.8, y + 2 + b, 2.8, 2, 'c', ('cd', None), ol=False); s.ell(x - 1, y + 2.4 + b, 2, 1.8, 'c', None, ol=False)
    X, Y = int(x + 1.4), int(y); s.px([(int(x + rx), Y + 1 + b), (int(x + rx) - 1, Y + 1 + b)], 'e'); s.px([(X, Y - 3 + b), (X + 1, Y - 3 + b)], 'c')
    if look == 'round':
        s.rect(X, Y - 1 + b, X + 1, Y + 1 + b, 'e', None, ol=False); s.px([(X, Y - 1 + b)], 'w')
    else:
        s.px([(X, Y + b), (X + 1, Y + b), (X, Y + 1 + b), (X + 1, Y + 1 + b)], 'e'); s.px([(X, Y + b)], 'w'); s.px([(X, Y - 1 + b), (X + 1, Y - 1 + b), (X + 2, Y - 1 + b)], 'pd')


def bow(s, x, y, k=1):
    for sd in (-1, 1):
        s.poly([(x, y), (x + sd * 4 * k, y - 2.4 * k), (x + sd * 4 * k, y + 2.4 * k)], 'p', ('pd', 'pl'))
    s.rect(x - 1, y - 1, x, y, 'pl', None)


def ribbon(s, P, c='p', w=1):
    s.line(P, c, ol=True, w=w)


def p1(view, f):
    s = Spr(PP); b = bob(f); q = swing(f)
    if view == 'side':
        ptail(s, [(8, 23 + b), (5.4, 21 + b), (4, 18 + b), (4 + q * .4, 14.6 + b)], 3.3)
        for x, d in ((11, -q), (18, q)):
            s.rect(x + d, 25, x + 1 + d, 28, 'kd')
        s.ell(14, 22.6 + b, 6.4, 4.4, 'b', ('bd', 'bl'))
        for x, d in ((9, q), (16, -q)):
            s.rect(x + d, 25, x + 2 + d, 29, 'k', ('kd', None))
        pside(s, 20, 14.4, 7.2, 6.2, b); bow(s, 14, 9 + b, .8)
    else:
        if view == 'front':
            ptail(s, [(22, 25 + b), (25, 23.4 + b), (27, 20.4 + b), (27.4 + q * .4, 17 + b)], 3.2)
        for sd in (-1, 1):
            x = 10 if sd < 0 else 19
            s.rect(x, 25, x + 2, 29 - lift(f, sd), 'k', ('kd', None))
        s.ell(16, 23 + b, 6, 4.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 24 + b, 3.4, 3.2, 'k', None, ol=False)
        phead(s, 16, 14, 8.4, 6.6, view, b); bow(s, 22, 8 + b, .85) if view == 'front' else bow(s, 11, 8 + b, .85)
        if view == 'back':
            ptail(s, [(16, 23 + b), (18, 25 + b), (22, 24.4 + b), (24.6 + q * .4, 21 + b)], 3.2)
    return s.outline()


def p2(view, f):
    s = Spr(PP); b = bob(f); q = [0, 1, 0, -1][f]
    if view == 'side':
        ptail(s, [(10, 24 + b), (7, 24 + b), (4.4, 21.6 + b), (3.6, 18 + b), (4.4 + q * .4, 14.4 + b)], 3.3)
        s.rect(17 + q, 23, 19 + q, 28, 'kd')
        ribbon(s, [(20, 17 + b), (24, 18 + b), (27, 21 + b + q), (30, 20 + b)], 'pd')
        s.ell(15, 19.4 + b, 4.8, 6, 'b', ('bd', 'bl')); s.ell(17, 20 + b, 2.6, 4.4, 'k', None, ol=False)
        s.rect(11, 22 + b, 19, 22 + b, 'p', None)
        s.rect(13 - q, 24, 15 - q, 29, 'k', ('kd', None)); s.px([(16 - q, 29)], 'k')
        s.line([(14, 16 + b), (18, 18 + b), (21, 16 + b - q)], 'k', ol=True, w=2); s.rect(20, 15 + b - q, 21, 17 + b - q, 'p', None)
        ribbon(s, [(21, 18 + b - q), (18, 21 + b), (20, 25 + b + q)], 'p')
        pside(s, 18.4, 9.6, 6.4, 5.4, b, 2.8, 'fier'); bow(s, 12, 6 + b, .8)
    else:
        if view == 'front':
            ptail(s, [(20, 25 + b), (24, 25 + b), (27, 22 + b), (28, 18 + b), (27 + q * .4, 14.4 + b)], 3.2)
        for sd in (-1, 1):
            x = 11 if sd < 0 else 18
            s.rect(x, 24, x + 2, 29 - lift(f, sd), 'k', ('kd', None))
        s.ell(16, 20 + b, 5.6, 6, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 20 + b, 3.2, 4.6, 'k', None, ol=False)
        s.rect(11, 22 + b, 20, 22 + b, 'p', None)
        if view == 'front':
            s.px([(15, 22 + b), (16, 22 + b)], 'pl')
        # bras en garde de danse : un levé, un ouvert
        s.line([(11, 17 + b), (7, 18 + b), (6, 14 + b + q)], 'k', ol=True, w=2); s.line([(20, 17 + b), (24, 19 + b), (25, 21 + b - q)], 'k', ol=True, w=2)
        s.rect(6, 15 + b + q, 7, 16 + b + q, 'p', None); s.rect(24, 19 + b, 25, 20 + b, 'p', None)
        ribbon(s, [(6, 17 + b + q), (3, 20 + b), (5, 24 + b), (3, 27 + b)], 'p')
        phead(s, 16, 10.4, 7.4, 5.6, view, b, 2.9, 'fier'); bow(s, 21.6, 5.4 + b, .85) if view == 'front' else bow(s, 11, 5.4 + b, .85)
        if view == 'back':
            ptail(s, [(16, 23 + b), (19, 25 + b), (23, 25 + b), (26, 21.6 + b), (26 + q * .4, 17.6 + b)], 3.2)
    return s.outline()


def veil(s, P, f):
    """voile d'aurore : trois bandes de couleur, sans contour noir pour rester léger"""
    for c, d in (('v', 2), ('t', 1), ('p', 0)):
        s.line([(x, y + d) for x, y in P], c, w=1)


def p3(view, f):
    s = Spr(PP); b = bob(f); q = [0, 1, 0, -1][f]
    if view == 'side':
        veil(s, [(12, 14 + b), (7, 9 + b + q), (3, 9 + b), (0, 5 + b + q)], f)
        ptail(s, [(10, 25 + b), (6.6, 24.6 + b), (3.8, 21.6 + b), (3.4, 17.6 + b), (5, 14 + b), (7.6 + q * .4, 11.6 + b)], 3.4)
        s.rect(17 + q, 23, 20 + q, 28, 'kd')
        s.ell(15, 18.6 + b, 5.2, 6.6, 'b', ('bd', 'bl')); s.ell(17.2, 18.6 + b, 2.8, 4.8, 'k', None, ol=False)
        s.poly([(9.6, 21 + b), (20.4, 21 + b), (22, 25.4 + b + q * .5), (17, 24.4 + b), (13, 26 + b), (8, 25 + b)], 'p', ('pd', 'pl')); s.line([(10, 21 + b), (20, 21 + b)], 't')
        s.rect(12 - q, 25, 15 - q, 29, 'k', ('kd', None)); s.px([(16 - q, 29)], 'k')
        s.line([(14, 15 + b), (19, 17 + b), (24, 14 + b - q)], 'k', ol=True, w=3); s.rect(24, 13 + b - q, 26, 16 + b - q, 'pl', ('p', None))
        veil(s, [(25, 17 + b - q), (28, 21 + b), (26, 25 + b), (30, 28 + b + q)], f)
        pside(s, 18, 8, 6.4, 5.4, b, 2.9, 'fier'); s.poly([(13, 4.4 + b), (14, .4 + b), (17, 2 + b), (20, 0 + b), (21, 3.6 + b)], 'pl', ('p', 'w')); s.px([(17, 3 + b)], 't')
    else:
        if view == 'front':
            veil(s, [(8, 14 + b), (4, 9 + b + q), (2, 11 + b), (0, 6 + b)], f); veil(s, [(24, 13 + b), (28, 8 + b - q), (31, 9 + b)], f)
            ptail(s, [(21, 26 + b), (25, 25.6 + b), (28, 22.6 + b), (28.4, 18.6 + b)], 3.2)
        for sd in (-1, 1):
            x = 10 if sd < 0 else 18
            s.rect(x, 24, x + 3, 29 - lift(f, sd), 'k', ('kd', None))
        s.ell(16, 19 + b, 6, 6.6, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 18.6 + b, 3.4, 4.6, 'k', None, ol=False)
        s.poly([(10, 21 + b), (22, 21 + b), (24.4, 25.6 + b + q * .5), (20, 24.6 + b), (16, 27 + b), (12, 24.6 + b), (7.6, 25.6 + b - q * .5)], 'p', ('pd', 'pl')); s.line([(10, 21 + b), (21, 21 + b)], 't')
        s.line([(10, 15 + b), (5, 17 + b), (4, 12 + b + q)], 'k', ol=True, w=3); s.line([(20, 15 + b), (25, 18 + b), (26, 20 + b - q)], 'k', ol=True, w=3)
        s.rect(4, 11 + b + q, 6, 14 + b + q, 'pl', ('p', None)); s.rect(25, 19 + b - q, 28, 21 + b - q, 'pl', ('p', None))
        veil(s, [(5, 18 + b), (2, 21 + b), (4, 25 + b), (1, 28 + b)], f)
        phead(s, 16, 9, 7.4, 5.6, view, b, 2.9, 'fier')
        s.poly([(11, 4 + b), (11.4, .6 + b), (14, 2 + b), (16, 0), (18, 2 + b), (20.6, .6 + b), (21, 4 + b)], 'pl', ('p', 'w')); s.px([(15, 2 + b), (16, 2 + b)], 't')
        if view == 'back':
            ptail(s, [(16, 22 + b), (19, 25 + b), (23, 25.6 + b), (26.6, 22.6 + b), (27, 18.4 + b), (25.4 + q * .4, 14.8 + b)], 3.3)
            veil(s, [(9, 13 + b), (4, 8 + b + q), (1, 9 + b)], f)
    return s.outline()


NOMS = {'clapet': (c1, PC), 'ornifer': (c2, PC), 'platinorynque': (c3, PL), 'pandouce': (p1, PP), 'pandelice': (p2, PP), 'pandaurore': (p3, PP)}

if __name__ == '__main__':
    import sys
    from planche import sheet
    E = [(n, list(P.values()), {v: [fn(v, f).data() for f in range(4)] for v in ('front', 'side', 'back')}) for n, (fn, P) in NOMS.items()]
    sheet(E[:3], '/tmp/pl_c.png', 8); sheet(E[3:], '/tmp/pl_p.png', 8); sheet(E, '/tmp/planche_f.png', 4, True)
