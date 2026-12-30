"""Capture Donjon — outils/lot25.py : génération 2, familles communes 14 à 17 (dessins, pas encore dans le jeu).
Spectre/Psy : tapirs marchands de sable. Plante/Psy : koalas somnambules. Glace/Combat : manchots de glace taillée. Sol/Acier : scorpions à dard d'aimant."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet

# ===================== TAPIRS MARCHANDS DE SABLE =====================
PT = dict(o='#181228', e='#181228', w='#ffffff', b='#3a3260', bd='#241e42', bl='#5e5494', c='#e6def4', cd='#a89cc8', s='#f4cc6a', sd='#c08a34', sl='#fff0b0', m='#8a6ae8', ml='#c8b0ff', p='#ff9ac0', n='#5a4a8a')


def zed(s, x, y, f):
    """petit z de sommeil"""
    y -= [0, 1, 2, 1][f]; s.px([(x, y), (x + 1, y), (x + 2, y), (x + 1, y + 1), (x, y + 2), (x + 1, y + 2), (x + 2, y + 2)], 'ml')


def wisps(s, x, w, y, f):
    for i in range(int(w)):
        h = 1.4 + math.sin(i * 1.2 + f * 1.57) * 1.3; s.rect(x - w / 2 + i, y - h, x - w / 2 + i, y, 'm' if i % 3 else 'ml', None, ol=False)


def bag(s, x, y, r, b, f):
    """sac de sable d'étoiles"""
    s.ell(x, y + b, r, r * 1.05, 's', ('sd', 'sl')); s.rect(x - 1.4, y - r - 1.6 + b, x + .6, y - r + b, 'sd', None); s.px([(int(x) - 1, int(y) + b), (int(x) + 1, int(y) + 1 + b)], 'w' if f % 2 else 'sd')


def ta1(v, f):
    s = Spr(PT); b = bob(f); q = swing(f); wisps(s, 15, 17, 30, f)
    if v == 'side':
        s.ell(9, 21 + b, 5.4, 5.4, 'b', ('bd', 'bl')); s.ell(13.6, 21 + b, 6, 5.8, 'c', ('cd', 'w')); s.ell(20, 16.6 + b, 6, 5.6, 'b', ('bd', 'bl')); s.ell(17, 10.6 + b, 1.8, 2.2, 'b', None); s.px([(17, 10 + b)], 'p'); s.line([(24, 18 + b), (27, 20 + b), (27, 23 + b + (q > 0))], 'b', ol=True, w=3); s.px([(28, 25 + b)], 'p'); s.line([(21, 16 + b), (23, 16 + b)], 'w'); s.px([(21, 18 + b)], 'p'); zed(s, 25, 9, f)
    else:
        s.ell(16, 22.6 + b, 7.6, 5.8, 'c' if v == 'front' else 'c', ('cd', 'w'))
        for sd in (-1, 1):
            s.ell(16 + sd * 6.4, 9.6 + b, 2.3, 2.8, 'b', None); s.px([(int(16 + sd * 6.4), 9 + b), (int(16 + sd * 6.4), 10 + b)], 'p' if v == 'front' else 'bd')
        s.ell(16, 14.6 + b, 7.8, 6.4, 'b', ('bd', 'bl'))
        if v == 'front':
            s.line([(10, 14 + b), (12, 14 + b)], 'w'); s.line([(19, 14 + b), (21, 14 + b)], 'w'); s.px([(9, 13 + b), (22, 13 + b)], 'w'); s.rect(14, 15 + b, 17, 21 + b + (q > 0), 'n', ('b', 'bl')); s.px([(14, 21 + b), (17, 21 + b)], 'p'); s.px([(10, 17 + b), (21, 17 + b)], 'p'); zed(s, 25, 7, f)
        else:
            s.poly([(8, 25 + b), (24, 25 + b), (22, 28 + b), (10, 28 + b)], 'b', None, ol=False)
    return s.outline()


def cap(s, x, y, b, q, side=False):
    """bonnet de nuit"""
    s.poly([(x - 6, y + b), (x - 4, y - 4 + b), (x + 1, y - 6 + b), (x + 7, y - 5 + b), (x + 9.4, y - 1 + b + q * .5), (x + 5, y - 2 + b), (x + 6, y + b)], 'm', ('n', 'ml')); s.rect(x - 6, y - .5 + b, x + 5, y + b, 'c', ('cd', None)); s.ell(x + 9.6, y + .8 + b + q * .5, 1.6, 1.6, 's', ('sd', 'sl'))


def ta2(v, f):
    s = Spr(PT); b = bob(f); q = swing(f); wisps(s, 15, 23, 31, f)
    if v == 'side':
        s.ell(7.4, 20.6 + b, 6.4, 7, 'b', ('bd', 'bl')); s.ell(13.4, 20 + b, 7.4, 7.2, 'c', ('cd', 'w')); s.ell(20.6, 14 + b, 7, 6.4, 'b', ('bd', 'bl')); s.ell(15.6, 9.4 + b, 2, 2.6, 'b', None); s.px([(15, 9 + b), (15, 10 + b)], 'p'); s.line([(25, 15 + b), (28, 18 + b), (28, 22 + b), (26, 25 + b + (q > 0))], 'b', ol=True, w=3); s.px([(26, 27 + b), (27, 27 + b)], 'p'); s.rect(21, 13 + b, 24, 14 + b, 's', None, ol=False); s.px([(23, 13 + b), (23, 14 + b)], 'e'); s.line([(20, 12 + b), (24, 12 + b)], 'o'); cap(s, 20, 8.4, b, q); bag(s, 12, 23, 4, b, f); zed(s, 2, 6, f)
        for i, (x, y) in enumerate(((28, 29), (25, 30), (30, 27))):
            s.px([(x, y - (i + f) % 3)], 'sl' if (i + f) % 2 else 's')
    else:
        s.ell(16, 21.4 + b, 10, 8, 'c', ('cd', 'w'))
        for sd in (-1, 1):
            s.ell(16 + sd * 9, 21 + b, 3, 5, 'b', ('bd', 'bl')); s.ell(16 + sd * 8, 10 + b, 2.4, 3, 'b', None); s.px([(int(16 + sd * 8), 10 + b), (int(16 + sd * 8), 11 + b)], 'p' if v == 'front' else 'bd')
        s.ell(16, 13.4 + b, 8.8, 7, 'b', ('bd', 'bl'))
        if v == 'front':
            for x, i in ((9, 2), (19, 1)):
                s.rect(x, 12 + b, x + 3, 13 + b, 's', None, ol=False); s.px([(x + i, 12 + b), (x + i, 13 + b)], 'e'); s.line([(x, 11 + b), (x + 3, 11 + b)], 'o')
            s.rect(14, 14 + b, 17, 22 + b + (q > 0), 'n', ('b', 'bl')); s.line([(14, 17 + b), (17, 17 + b)], 'b'); s.line([(14, 20 + b), (17, 20 + b)], 'b'); s.px([(14, 23 + b), (17, 23 + b)], 'p'); s.px([(9, 16 + b), (22, 16 + b)], 'p'); bag(s, 24.6, 23.4, 3.6, b, f)
        else:
            s.poly([(6, 24 + b), (26, 24 + b), (23, 29 + b), (9, 29 + b)], 'b', ('bd', None), ol=False)
        cap(s, 15, 7.6, b, q); zed(s, 1, 5, f)
    return s.outline()


# ===================== KOALAS SOMNAMBULES =====================
PK = dict(o='#16202a', e='#16202a', w='#ffffff', b='#8296a6', bd='#566a7e', bl='#b6c8d2', c='#eaf2f0', n='#2e3444', g='#5ab870', gd='#2e7a50', gl='#a4e49a', p='#e88ad0', pl='#ffc8f0', t='#9a6a3e', td='#664224', y='#fff4a0')


def leaf(s, x, y, a, L, b=0, w=1.7, col='g'):
    dx, dy = math.cos(a) * L, math.sin(a) * L; nx, ny = -math.sin(a) * w, math.cos(a) * w
    s.poly([(x, y + b), (x + dx * .45 + nx, y + dy * .45 + ny + b), (x + dx, y + dy + b), (x + dx * .45 - nx, y + dy * .45 - ny + b)], col, ('gd', 'gl')); 


def kear(s, x, y, r, b, front=True):
    s.ell(x, y + b, r, r, 'b', ('bd', 'bl')); 
    if front:
        s.ell(x, y + .5 + b, r * .55, r * .6, 'p', None, ol=False)


def bubble(s, x, y, f, r=2.2):
    """bulle de sommeil au nez"""
    k = r * (.7 + .3 * [0, .5, 1, .5][f]); s.ell(x, y, k, k, 'pl', ('p', 'w'))


def ko1(v, f):
    s = Spr(PK); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((11, q), (16, -q)):
            s.line([(x, 25 + b), (x + d, 29)], 'bd', ol=True, w=3)
        s.ell(13.4, 22 + b, 6.4, 5.8, 'b', ('bd', 'bl')); s.line([(17, 21 + b), (22, 21 + b)], 'b', ol=True, w=2); kear(s, 14.6, 10.4, 3.6, b); s.ell(18.6, 14.6 + b, 6.8, 6, 'b', ('bd', 'bl')); s.ell(24, 15.6 + b, 1.8, 2.4, 'n', None); s.line([(20, 14 + b), (22, 14 + b)], 'e'); s.px([(20, 17 + b)], 'p'); leaf(s, 18, 9, -1.2, 5.6, b); bubble(s, 28, 17 + b, f)
    else:
        feet(s, ((11, -1), (18, 1)), 26, 2, f, 'bd', None); s.ell(16, 22.6 + b, 6.6, 5.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            kear(s, 16 + sd * 8, 10, 4, b, v == 'front')
        s.ell(16, 14.6 + b, 8, 6.6, 'b', ('bd', 'bl')); leaf(s, 16, 9, -1.9, 5.4, b); leaf(s, 16, 9, -1.1, 6.4, b)
        if v == 'front':
            s.ell(16, 24 + b, 3.6, 3.4, 'c', None, ol=False); s.ell(16, 15.6 + b, 1.9, 2.6, 'n', None); s.px([(15, 14 + b)], 'w'); s.line([(10, 14 + b), (12, 15 + b)], 'e'); s.line([(19, 15 + b), (21, 14 + b)], 'e'); s.px([(10, 17 + b), (21, 17 + b)], 'p'); bubble(s, 20.4, 18.4 + b, f, 2)
            for sd in (-1, 1):
                s.line([(16 + sd * 5, 21 + b), (16 + sd * 8, 20 + b)], 'b', ol=True, w=2)
    return s.outline()


def ko2(v, f):
    s = Spr(PK); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((9, q * 1.4), (15, -q * 1.4)):
            s.line([(x, 24 + b), (x + d, 28)], 'bd', ol=True, w=4)
        s.ell(12.4, 19.6 + b, 8, 7.6, 'b', ('bd', 'bl'))
        for a, L, x, y in ((3.6, 6, 7, 14), (3.1, 6.4, 6, 18), (2.6, 6, 7, 22), (4.2, 6, 10, 12.6)):
            leaf(s, x, y, a, L, b, 2)
        kear(s, 14, 6.6, 4.2, b); s.ell(19.4, 11.6 + b, 7.6, 6.8, 'b', ('bd', 'bl')); s.ell(25.4, 12.6 + b, 2.1, 2.9, 'n', None); s.px([(25, 11 + b)], 'w'); s.line([(20, 11 + b), (23, 11 + b)], 'e'); s.px([(20, 14 + b), (21, 14 + b)], 'p')
        for a, L in ((-2.2, 5.6), (-1.6, 7), (-1, 6)):
            leaf(s, 19, 5.6, a, L, b)
        s.ell(20, 5.6 + b, 1.3, 1.3, 'pl', None); s.line([(16, 18 + b), (21, 18 + b), (24, 16 + b)], 'b', ol=True, w=3); s.line([(26, 22 + b), (27, 9 + b)], 't', ol=True); leaf(s, 27, 10, -.6, 4.4, b); leaf(s, 27, 8, -1.8, 5, b); bubble(s, 29, 14.6 + b, f, 2.6)
    else:
        feet(s, ((9, -1), (18, 1)), 26, 4, f, 'bd', None); s.ell(16, 21 + b, 8.4, 7, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            for a, L, y in ((.5, 6, 17), (.1, 6.4, 20), (-.4, 6, 15)):
                aa = a if sd > 0 else math.pi - a; leaf(s, 16 + sd * 7, y, aa, L, b, 2)
            kear(s, 16 + sd * 9.4, 6.8, 4.6, b, v == 'front')
        s.ell(16, 11.8 + b, 9, 7.2, 'b', ('bd', 'bl'))
        for a, L in ((-2.5, 6), (-2, 6.6), (-1.57, 6.6), (-1.1, 6.6), (-.64, 6)):
            leaf(s, 16, 6.4, a, L, b)
        for x in (12.6, 16, 19.4):
            s.ell(x, 5.6 + b, 1.2, 1.2, 'pl', None)
        if v == 'front':
            s.ell(16, 22 + b, 4.8, 4.8, 'c', None, ol=False); s.ell(16, 13 + b, 2.2, 3.2, 'n', None); s.px([(15, 11 + b)], 'w'); s.line([(9, 11 + b), (10, 12 + b), (12, 12 + b)], 'e'); s.line([(19, 12 + b), (21, 12 + b), (22, 11 + b)], 'e'); s.px([(9, 14 + b), (10, 14 + b), (21, 14 + b), (22, 14 + b)], 'p'); bubble(s, 21, 16.6 + b, f, 2.5)
            s.line([(26, 27 + b), (26, 14 + b)], 't', ol=True); leaf(s, 26, 15, -1.1, 5, b); leaf(s, 26, 17, -.3, 4.6, b)
            for sd in (-1, 1):
                s.line([(16 + sd * 7 - 1, 18 + b), (16 + sd * 9 - 1, 21 + b)], 'b', ol=True, w=3)
        else:
            for a, y in ((2.2, 16), (.94, 16), (1.57, 17), (2.2, 21), (.94, 21)):
                leaf(s, 16, y, a, 6, b, 2)
    return s.outline()


# ===================== MANCHOTS DE GLACE TAILLÉE =====================
PM = dict(o='#101a34', e='#101a34', w='#ffffff', b='#2e4a8a', bd='#1c2e5e', bl='#5a80c8', c='#eef6ff', cd='#a8c0e8', i='#86e0ff', id='#3c96d2', il='#e2faff', y='#ffb43a', yd='#d0701c', r='#e8485a')


def facet(s, P, b=0):
    """bloc de glace taillé à facettes"""
    s.poly([(x, y + b) for x, y in P], 'i', ('id', 'il')); cx = sum(p[0] for p in P) / len(P); cy = sum(p[1] for p in P) / len(P)
    s.line([(P[0][0], P[0][1] + b), (cx, cy + b)], 'w'); s.line([(cx, cy + b), (P[len(P) // 2][0], P[len(P) // 2][1] + b)], 'il')


def ma1(v, f):
    s = Spr(PM); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((13, q), (17, -q)):
            s.poly([(x - 1 + d, 29), (x + 4 + d, 29), (x + 2, 26)], 'y', ('yd', None))
        s.ell(14.6, 20 + b, 6.6, 7.6, 'b', ('bd', 'bl')); s.ell(17.4, 21 + b, 4, 6, 'c', ('cd', None), ol=False); s.ell(17, 11 + b, 5.8, 5.2, 'b', ('bd', 'bl')); s.ell(19.4, 12.4 + b, 3.4, 3.2, 'c', None, ol=False); s.poly([(22, 11 + b), (27, 13 + b), (22, 14.6 + b)], 'y', ('yd', None)); s.rect(19, 10 + b, 20, 12 + b, 'e', None, ol=False); s.px([(19, 10 + b)], 'w'); s.line([(12, 7 + b), (21, 7 + b)], 'r', ol=True, w=1); s.line([(12, 7 + b), (9, 9 + b + q)], 'r', ol=True); facet(s, [(12, 17), (16, 16), (18 + q, 22), (15 + q, 26), (11 + q, 22)], b)
    else:
        for x, sd in ((12, -1), (19, 1)):
            d = lift(f, sd); s.poly([(x - 2.4, 30 - d), (x + 3, 30 - d), (x + .4, 26 - d)], 'y', ('yd', None))
        s.ell(16, 20.4 + b, 7.4, 7.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 21.4 + b, 5, 6, 'c', ('cd', None), ol=False)
        for sd in (-1, 1):
            d = lift(f, sd); facet(s, [(16 + sd * 6, 16), (16 + sd * 10, 17 - d), (16 + sd * 12, 22 - d), (16 + sd * 9, 25 - d), (16 + sd * 7, 21)], b)
        s.ell(16, 11.4 + b, 7, 6, 'b', ('bd', 'bl')); s.rect(9, 7 + b, 22, 7 + b, 'r', None)
        if v == 'front':
            s.ell(13, 12.4 + b, 3, 3.2, 'c', None, ol=False); s.ell(19, 12.4 + b, 3, 3.2, 'c', None, ol=False)
            for x in (12, 18):
                s.rect(x, 11 + b, x + 1, 13 + b, 'e', None, ol=False); s.px([(x, 11 + b)], 'w')
            s.poly([(14, 13 + b), (18, 13 + b), (16, 16.4 + b)], 'y', ('yd', None))
        else:
            s.line([(16, 8 + b), (13, 12 + b)], 'r', ol=True); s.line([(16, 8 + b), (18, 13 + b)], 'r', ol=True)
    return s.outline()


def ma2(v, f):
    s = Spr(PM); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((11, q * 1.5), (16, -q * 1.5)):
            s.poly([(x - 1 + d, 30), (x + 6 + d, 30), (x + 3, 26)], 'y', ('yd', None))
        s.poly([(7, 24 + b), (4, 28 + b), (10, 27 + b)], 'b', ('bd', None)); s.ell(13, 18 + b, 7.8, 9.4, 'b', ('bd', 'bl')); s.ell(16.6, 19.4 + b, 4.6, 7.4, 'c', ('cd', None), ol=False); s.line([(9, 24 + b), (20, 24 + b)], 'r', ol=True)
        s.ell(17, 7.8 + b, 6, 5.2, 'b', ('bd', 'bl')); s.ell(19.6, 9.4 + b, 3.4, 3, 'c', None, ol=False); s.poly([(22, 7.4 + b), (28.4, 10 + b), (22, 11.6 + b)], 'y', ('yd', None)); eye2(s, 19, 6 + b, 'i', 3, 3, 1); s.px([(18, 5 + b), (19, 5 + b), (20, 5 + b), (21, 6 + b)], 'o'); facet(s, [(11, 6), (12, .6), (15, 3), (18, .4), (19, 4), (15, 5)], b)
        facet(s, [(9, 13), (14, 12), (18, 15), (17, 18), (11, 19)], b); facet(s, [(17, 15 - q), (23, 13 - q), (28, 15 - q), (29, 20 - q), (24, 23 - q), (18, 20 - q)], b)
    else:
        for x, sd in ((11, -1), (20, 1)):
            d = lift(f, sd); s.poly([(x - 3.6, 30.6 - d), (x + 4, 30.6 - d), (x + .4, 26 - d)], 'y', ('yd', None))
        s.ell(16, 18.8 + b, 9, 9, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 20 + b, 6, 7, 'c', ('cd', None), ol=False)
        s.rect(8, 23 + b, 23, 24 + b, 'r', None)
        if v == 'front':
            s.poly([(15, 23 + b), (19, 28 + b + q), (15, 28 + b + q)], 'r', None)
        for sd in (-1, 1):
            d = lift(f, sd) * 2; facet(s, [(16 + sd * 5, 13), (16 + sd * 9, 11), (16 + sd * 12.6, 14), (16 + sd * 10, 17), (16 + sd * 6, 16)], b); facet(s, [(16 + sd * 9, 16 - d), (16 + sd * 13.6, 16 - d), (16 + sd * 15.4, 20 - d), (16 + sd * 13, 24 - d), (16 + sd * 9.4, 22 - d)], b)
        s.ell(16, 8.6 + b, 7, 5.8, 'b', ('bd', 'bl')); facet(s, [(9.4, 5.6), (9, 0), (12.6, 2.4), (16, -.6), (19.4, 2.4), (23, 0), (22.6, 5.6), (16, 4.6)], b)
        if v == 'front':
            s.ell(12.8, 9.6 + b, 3.2, 3, 'c', None, ol=False); s.ell(19.2, 9.6 + b, 3.2, 3, 'c', None, ol=False); eye2(s, 11, 8 + b, 'i', 3, 3, 1); eye2(s, 18, 8 + b, 'i', 3, 3, -1); s.px([(10, 6 + b), (11, 7 + b), (12, 7 + b), (13, 8 + b), (21, 6 + b), (20, 7 + b), (19, 7 + b), (18, 8 + b)], 'o'); s.poly([(14, 10 + b), (18, 10 + b), (16, 14 + b)], 'y', ('yd', None))
        else:
            facet(s, [(12, 15), (16, 13), (20, 15), (18, 20), (14, 20)], b)
    return s.outline()


# ===================== SCORPIONS À DARD D'AIMANT =====================
PS = dict(o='#1a1210', e='#1a1210', w='#ffffff', b='#c08a4a', bd='#7e5228', bl='#ecc07c', s='#8a94a6', sd='#525c70', sl='#d4dee8', r='#e84646', rd='#98222c', u='#3a7ae0', y='#7af0ff', n='#4a3626')


def magnet(s, x, y, k, b, a=0, f=0):
    """aimant en fer à cheval, pôles rouge et bleu"""
    P = [(x + math.cos(a + math.pi * (1 + i / 10)) * 3.6 * k, y + math.sin(a + math.pi * (1 + i / 10)) * 3.6 * k + b) for i in range(11)]
    dx, dy = -math.sin(a), math.cos(a); A = [(P[0][0] + dx * 3 * k, P[0][1] + dy * 3 * k)] + P[:6]; B = P[5:] + [(P[-1][0] + dx * 3 * k, P[-1][1] + dy * 3 * k)]
    s.line(A, 'r', ol=True, w=2); s.line(B, 'u', ol=True, w=2); s.line([A[0], (A[0][0] + dx * .8, A[0][1] + dy * .8)], 'sl', w=2); s.line([B[-1], (B[-1][0] + dx * .8, B[-1][1] + dy * .8)], 'sl', w=2)
    if f % 2:
        X, Y = x + dx * 5.4 * k, y + dy * 5.4 * k + b; s.px([(int(X), int(Y)), (int(X) + 1, int(Y) + 1)], 'y')


def pince(s, x, y, sd, k, b, op=0):
    s.ell(x, y + b, 2.8 * k, 2.3 * k, 's', ('sd', 'sl')); s.poly([(x - 1 * k, y - 1.4 * k + b), (x + sd * 1.4 * k, y - 5.6 * k + b), (x + sd * 2.6 * k, y - 1 * k + b)], 's', ('sd', 'sl')); s.poly([(x - sd * 2.4 * k, y - 1 * k + b), (x - sd * (2 + op) * k, y - 5 * k + b), (x - sd * .2 * k, y - 1.4 * k + b)], 's', ('sd', 'sl'))


def sc1(v, f):
    s = Spr(PS); b = bob(f); q = swing(f); op = [0, .6, 0, .6][f]
    if v == 'side':
        for i, x in enumerate((9, 13, 17)):
            s.line([(x, 24 + b), (x - 1, 26 + b), (x + (q if i % 2 else -q), 29)], 'n', ol=True)
        for x, y in ((5, 21), (3.4, 17.4), (4.4, 13.6)):
            s.ell(x, y + b, 2.3, 2.2, 'b', ('bd', 'bl'))
        magnet(s, 9.6, 9, .72, b, -.5, f); s.ell(13, 22 + b, 7.6, 4.8, 'b', ('bd', 'bl')); s.line([(11, 18 + b), (11, 25 + b)], 'bd'); s.line([(15, 18 + b), (15, 25 + b)], 'bd'); s.ell(20, 20.6 + b, 4.4, 4.4, 'b', ('bd', 'bl')); eye2(s, 21, 18 + b, 'y', 2, 3, 1); s.line([(22, 24 + b), (25, 24 + b)], 'b', ol=True); pince(s, 27, 22.6, 1, .9, b, op)
    else:
        for sd in (-1, 1):
            for i in (0, 1, 2):
                s.line([(16 + sd * 6, 21 + b + i * 2), (16 + sd * 10, 21 + b + i * 3), (16 + sd * 11, 24 + b + i * 2 - lift(f, sd * (1 if i % 2 else -1)))], 'n', ol=True)
        for x, y in ((16, 14), (16.6, 11), (16, 8.4)):
            s.ell(x, y + b, 2.3, 2, 'b', ('bd', 'bl'))
        magnet(s, 15.4, 4.8, .8, b, 0, f); s.ell(16, 21 + b, 7.4, 5.8, 'b', ('bd', 'bl'))
        if v == 'front':
            eye2(s, 11, 18 + b, 'y', 3, 3, 1); eye2(s, 18, 18 + b, 'y', 3, 3, -1); s.line([(14, 23 + b), (17, 23 + b)], 'e'); s.px([(13, 22 + b), (18, 22 + b)], 's')
            for sd in (-1, 1):
                pince(s, 16 + sd * 10, 18, sd, .95, b, op)
        else:
            s.line([(10, 19 + b), (21, 19 + b)], 'bd'); s.line([(10, 23 + b), (21, 23 + b)], 'bd')
            for x, y in ((16, 17), (16, 14)):
                s.ell(x, y + b, 2.5, 2.1, 'b', ('bd', 'bl'))
    return s.outline()


def sc2(v, f):
    s = Spr(PS); b = bob(f); q = swing(f); op = [0, .6, 0, .6][f]
    if v == 'side':
        for i, x in enumerate((8, 12, 17, 20)):
            s.line([(x, 23 + b), (x - 1, 26 + b), (x + (q if i % 2 else -q), 29)], 'n', ol=True, w=2)
        for x, y, r in ((4.4, 20, 3), (2.8, 15.6, 2.9), (3.4, 11, 2.7), (6.6, 7.4, 2.5)):
            s.ell(x, y + b, r, r - .2, 'b', ('bd', 'bl')); s.px([(int(x) - 1, int(y) + b)], 'sl')
        magnet(s, 12.4, 7, 1.15, b, -.35, f); s.ell(12.6, 20.4 + b, 9, 6, 'b', ('bd', 'bl'))
        for x in (6, 10, 14):
            s.poly([(x, 15.4 + b), (x + 4, 15 + b), (x + 4, 20 + b), (x, 20 + b)], 's', ('sd', 'sl'))
        s.ell(20.6, 18.6 + b, 5.2, 5.2, 's', ('sd', 'sl')); s.ell(22, 19.6 + b, 3.4, 3.2, 'n', None, ol=False); eye2(s, 22, 17 + b, 'y', 3, 3, 1); s.px([(21, 16 + b), (22, 16 + b), (23, 16 + b), (24, 17 + b)], 'o'); s.line([(20, 23 + b), (24, 25 + b)], 'b', ol=True, w=2); pince(s, 27, 22.4, 1, 1.4, b, op)
    else:
        for sd in (-1, 1):
            for i in (0, 1, 2):
                s.line([(16 + sd * 7, 20 + b + i * 2.4), (16 + sd * 11.6, 21 + b + i * 3), (16 + sd * 12.6, 25 + b + i * 2.4 - lift(f, sd * (1 if i % 2 else -1)))], 'n', ol=True)
        for x, y, r in ((16, 13.4, 3), (16, 10, 2.7), (16, 7.6, 2.4)):
            s.ell(x, y + b, r, r - .3, 'b', ('bd', 'bl'))
        magnet(s, 15.4, 5, 1.2, b, 0, f); s.ell(16, 20.4 + b, 8.8, 6.8, 'b', ('bd', 'bl')); s.poly([(8, 18 + b), (11, 13.6 + b), (21, 13.6 + b), (24, 18 + b), (20, 20 + b), (12, 20 + b)], 's', ('sd', 'sl'))
        if v == 'front':
            s.ell(16, 20 + b, 6.4, 4, 'n', None); eye2(s, 10, 18 + b, 'y', 3, 3, 1); eye2(s, 19, 18 + b, 'y', 3, 3, -1); s.px([(9, 16 + b), (10, 17 + b), (11, 17 + b), (12, 18 + b), (22, 16 + b), (21, 17 + b), (20, 17 + b), (19, 18 + b)], 'o'); s.poly([(13, 22 + b), (15, 22 + b), (14.4, 25.4 + b)], 'sl', None); s.poly([(17, 22 + b), (19, 22 + b), (17.6, 25.4 + b)], 'sl', None)
            for sd in (-1, 1):
                s.line([(16 + sd * 8 - 1, 23 + b), (16 + sd * 10 - 1, 20 + b)], 'b', ol=True, w=2); pince(s, 16 + sd * 11.4, 15.6, sd, 1.35, b, op)
        else:
            for y in (18, 21.6, 25):
                s.poly([(9.6, y + b), (22.4, y + b), (21, y + 3 + b), (11, y + 3 + b)], 's', ('sd', 'sl'))
            for y in (18, 14.4):
                s.ell(16, y + b, 2.9, 2.5, 'b', ('bd', 'bl'))
    return s.outline()


NOMS = {'Tapioupi': (ta1, PT), 'Tapirêve': (ta2, PT), 'Koadodo': (ko1, PK), 'Somnalyptus': (ko2, PK), 'Manchoc': (ma1, PM), 'Manchampion': (ma2, PM), 'Scorpiron': (sc1, PS), 'Dardaimant': (sc2, PS)}
