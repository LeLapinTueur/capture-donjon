"""Capture Donjon — outils/lot22.py : génération 2, familles communes 1 à 4 (dessins à valider, pas encore dans le jeu).
Ténèbres/Fée : chauves-souris parapluies. Acier/Vol : coqs-girouettes. Dragon/Fée : axolotls-dragons. Spectre : opossums qui font le mort."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet

# ===================== CHAUVES-SOURIS PARAPLUIES =====================
PB = dict(o='#170f26', e='#170f26', w='#ffffff', b='#4c3a78', bd='#2e2150', bl='#7c66b4', c='#e8609c', cd='#9c3468', cl='#ff9ec8', f='#b9a4d8', fd='#8672ac', g='#e8b84a', gd='#94641c', y='#ffe27a')


def bat_ears(s, x, y, k, b, tw=0, side=False):
    for sd in ((-1, 1) if not side else (-.5, .5)):
        s.poly([(x + sd * 1.5 * k, y + b), (x + sd * 6 * k, y - 6.4 * k + b + tw), (x + sd * 6.4 * k, y + 1.6 * k + b)], 'b', ('bd', 'bl'))
        s.poly([(x + sd * 3.2 * k, y - .4 * k + b), (x + sd * 5.4 * k, y - 4 * k + b + tw), (x + sd * 5.4 * k, y + .6 * k + b)], 'c', None, ol=False)


def hook(s, x, y0, y1, k=1, side=1):
    """queue en crosse de parapluie"""
    P = [(x, y0), (x, y1 - 2)] + [(x + side * (1.8 - 1.8 * math.cos(i * math.pi / 5)) * k, y1 - 2 + 1.9 * math.sin(i * math.pi / 5) * k) for i in range(6)]
    s.line(P, 'g', ol=True); s.px([(int(P[-1][0]), int(P[-1][1]))], 'y')


def p1(v, f):
    s = Spr(PB); b = bob(f); q = swing(f)
    x = 16 if v != 'side' else 15
    hook(s, x - .5, 25 + b, 29.4 + b, 1, 1)
    # ailes repliées en parapluie fermé
    s.poly([(x - 7.6, 14 + b), (x + 7.6, 14 + b), (x + 5, 21 + b), (x + 1.4, 27.4 + b), (x - 1.4, 27.4 + b), (x - 5, 21 + b)], 'b', ('bd', 'bl'))
    s.line([(x - 4, 15 + b), (x - 1.6, 25 + b)], 'bd'); s.line([(x + 3.6, 15 + b), (x + 1, 25 + b)], 'bd'); s.line([(x - .5, 17 + b), (x - .5, 26 + b)], 'bl')
    s.rect(x - 4, 21 + b, x + 3, 22 + b, 'c', ('cd', 'cl')); s.px([(x - 1, 21 + b), (x, 22 + b)], 'y')
    if v == 'side':
        [s.poly([(x + o - 2.6, 8 + b), (x + o - 1.6, .6 + b + q * .4), (x + o + 2.6, 7 + b)], c, ('bd', 'bl') if c == 'b' else None) for o, c in ((-2.4, 'bd'), (2, 'b'))]; s.line([(x + 1.4, 4 + b + q * .4), (x + 2, 6 + b)], 'c')
        s.ell(x + 1, 11 + b, 6.4, 5.6, 'b', ('bd', 'bl')); s.ell(x + 4, 12.6 + b, 3.4, 3.2, 'f', ('fd', None), ol=False); eye2(s, x + 3, 9 + b, 'y', 2, 3, 1); s.px([(x + 7, 12 + b)], 'c'); s.px([(x + 5, 15 + b)], 'w'); s.px([(x + 2, 13 + b)], 'cl')
    else:
        bat_ears(s, 16, 7.6, 1, b, q * .4)
        s.ell(16, 11 + b, 7.4, 5.8, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(13.2, 11.6 + b, 3.3, 3.4, 'f', None, ol=False); s.ell(18.8, 11.6 + b, 3.3, 3.4, 'f', None, ol=False); s.ell(16, 14 + b, 3.4, 2, 'f', ('fd', None), ol=False)
            eye2(s, 12, 10 + b, 'y', 2, 4, 1); eye2(s, 18, 10 + b, 'y', 2, 4, -1); s.px([(15, 13 + b), (16, 13 + b)], 'c'); s.px([(14, 15 + b), (17, 15 + b)], 'w'); s.px([(10, 13 + b), (21, 13 + b)], 'cl')
        else:
            s.line([(12, 9 + b), (15, 8 + b)], 'bl'); s.line([(16, 12 + b), (16, 15 + b)], 'bd')
    return s.outline()


def canopy(s, cx, y, rx, ry, b, fl, n=5, k=1.0):
    """toile : les ailes grandes ouvertes, bord festonné, baleines"""
    P = [(cx - rx * math.cos(math.pi * i / 16), y - ry * math.sin(math.pi * i / 16) + b) for i in range(17)]
    w = 2 * rx / n; low = []
    for j in range(n):
        x1 = cx + rx - j * w
        for i in range(5):
            u = i / 4; low.append((x1 - u * w, y + 2.4 + fl + b - 2.6 * math.sin(math.pi * u)))
    s.poly(P + low, 'b', ('bd', 'bl'), sh=(.42, .5))
    for j in range(1, n):
        x = cx - rx + j * w; s.line([(cx + (x - cx) * .12, y - ry + 1 + b), (cx + (x - cx) * .75, y - ry * .55 + b), (x, y + 1 + fl + b)], 'bd')
    for j in range(n + 1):
        x = cx - rx + j * w; s.px([(min(31, max(0, x - .5)), y + 2 + fl + b)], 'g')


def p2(v, f):
    s = Spr(PB); b = bob(f); fl = [0, 1, 0, -1][f]; side = v == 'side'; x = 16 if not side else 15.5
    hook(s, x - .5, 25 + b, 30.6 + b * .4, 1.25, 1)
    if v == 'back':
        s.ell(16, 21.6 + b, 4.6, 5.6, 'b', ('bd', 'bl')); s.ell(16, 15.6 + b, 5.6, 4.4, 'b', ('bd', 'bl'))
    canopy(s, x, 11.4, 14.8 if not side else 13.6, 8.6, b, fl)
    s.line([(x - .5, 0 + b), (x - .5, 3 + b)], 'g', ol=True)
    if v != 'back':
        s.poly([(x - 6, 18 + b), (x + 6, 18 + b), (x + 4.6, 24 + b), (x + 1, 28 + b), (x - 1, 28 + b), (x - 4.6, 24 + b)], 'b', ('bd', 'bl')); s.ell(x, 22.4 + b, 3.2, 3.6, 'f', ('fd', None), ol=False); s.poly([(x - 1, 20.4 + b), (x - 5, 18.6 + b), (x - 5, 22.6 + b)], 'c', ('cd', 'cl')); s.poly([(x + 1, 20.4 + b), (x + 5, 18.6 + b), (x + 5, 22.6 + b)], 'c', ('cd', 'cl')); s.rect(x - 1, 20 + b, x, 21 + b, 'y', None)
        s.ell(x + (1 if side else 0), 14.4 + b, 6.6, 5, 'b', ('bd', 'bl'))
        if side:
            s.poly([(x - 2, 10 + b), (x - 3.4, 5.4 + b), (x + 2, 9.6 + b)], 'b', ('bd', 'bl')); s.ell(x + 4.6, 15.6 + b, 3.4, 2.8, 'f', ('fd', None), ol=False); eye2(s, x + 3, 12 + b, 'y', 2, 4, 1); s.px([(x + 7, 15 + b)], 'c'); s.px([(x + 5, 18 + b), (x + 7, 17 + b)], 'w'); s.px([(x + 1, 16 + b)], 'cl')
        else:
            for sd in (-1, 1):
                s.poly([(16 + sd * 2, 10.4 + b), (16 + sd * 6.4, 4.8 + b), (16 + sd * 6.8, 12 + b)], 'b', ('bd', 'bl')); s.poly([(16 + sd * 4, 10 + b), (16 + sd * 5.8, 7 + b), (16 + sd * 6, 11 + b)], 'c', None, ol=False); s.ell(16 + sd * 2.7, 14.6 + b, 3, 3.4, 'f', None, ol=False)
            s.ell(16, 17 + b, 3, 1.8, 'f', ('fd', None), ol=False); eye2(s, 12, 13 + b, 'y', 2, 4, 1); eye2(s, 18, 13 + b, 'y', 2, 4, -1); s.px([(11, 12 + b), (12, 12 + b), (19, 12 + b), (20, 12 + b)], 'o'); s.px([(15, 16 + b), (16, 16 + b)], 'c'); s.px([(14, 18 + b), (17, 18 + b)], 'w'); s.px([(10, 16 + b), (21, 16 + b)], 'cl')
    return s.outline()


# ===================== COQS-GIROUETTES =====================
PG = dict(o='#141a28', e='#141a28', w='#ffffff', b='#8ea2b8', bd='#56677e', bl='#d2e0ea', c='#c8703a', cd='#7e3e1c', cl='#f0a868', r='#e04848', rd='#98242e', v='#4ab0a0', y='#ffd24a')


def arrow(s, x0, x1, y, b, head=1):
    """flèche de girouette"""
    s.line([(x0, y + b), (x1, y + b)], 'c', ol=True); d = 1 if x1 > x0 else -1
    s.poly([(x1 + d * 3.4, y + .5 + b), (x1 - d * 1, y - 3 + b), (x1 - d * 1, y + 4 + b)], 'c', ('cd', 'cl'))
    s.poly([(x0, y + .5 + b), (x0 - d * 2, y - 3 + b), (x0 + d * 3, y - 3 + b), (x0 + d * 4.4, y + .5 + b), (x0 + d * 3, y + 4 + b), (x0 - d * 2, y + 4 + b)], 'c', ('cd', 'cl'))


def g1(v, f):
    s = Spr(PG); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((13, q), (18, -q)):
            s.line([(x, 24 + b), (x + d, 28)], 'c', ol=True); s.line([(x + d - 1, 29), (x + d + 2, 29)], 'c', ol=True)
        arrow(s, 5, 7, 17, b); s.poly([(8, 17 + b), (3, 9 + b), (10, 12 + b)], 'v', (None, 'bl')); s.poly([(9, 15 + b), (6, 6 + b), (13, 11 + b)], 'c', ('cd', 'cl'))
        s.ell(15.6, 18 + b, 8.4, 7.4, 'b', ('bd', 'bl')); s.poly([(9, 17 + b), (17, 16 + b), (16, 21 + b), (11, 23 + b)], 'bl', ('b', 'w')); s.px([(12, 21 + b), (15, 20 + b)], 'bd')
        for x, y in ((17, 7), (20, 5.8), (23, 7.4)):
            s.ell(x, y + b, 1.9, 2.4, 'r', ('rd', None))
        s.ell(20.6, 12.6 + b, 5.2, 5, 'b', ('bd', 'bl')); s.poly([(25, 11 + b), (30, 13.4 + b), (25, 15 + b)], 'y', ('c', None)); eye2(s, 22, 11 + b, 'w', 2, 3, 1); s.ell(23.6, 17.4 + b, 1.4, 1.9, 'r', None)
    else:
        for x, sd in ((12, -1), (19, 1)):
            d = lift(f, sd); s.line([(x, 25), (x, 28 - d)], 'c', ol=True); s.line([(x - 1, 29 - d), (x + 1, 29 - d)], 'c', ol=True)
        if v == 'front':
            s.poly([(12, 14 + b), (8, 3 + b), (15, 10 + b)], 'v', (None, 'bl')); s.poly([(20, 14 + b), (24, 3 + b), (17, 10 + b)], 'v', (None, 'bl'))
        s.ell(16, 17.4 + b, 9, 8.2, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 7, 15 + b), (16 + sd * 11.4, 18 + b - q * sd), (16 + sd * 10, 22 + b), (16 + sd * 7, 21 + b)], 'bl', ('b', 'w'))
        for x, y in ((13, 8), (16, 6.4), (19, 8)):
            s.ell(x, y + b, 1.9, 2.5, 'r', ('rd', None))
        if v == 'front':
            eye2(s, 11, 13 + b, 'w', 3, 4, 1); eye2(s, 18, 13 + b, 'w', 3, 4, -1); s.poly([(14, 16 + b), (18, 16 + b), (16, 20.4 + b)], 'y', ('c', None)); s.ell(14.4, 21.6 + b, 1.2, 1.8, 'r', None); s.ell(17.6, 21.6 + b, 1.2, 1.8, 'r', None); s.px([(9, 18 + b), (22, 18 + b), (10, 22 + b), (21, 22 + b)], 'bd')
        else:
            s.poly([(12, 20 + b), (8, 9 + b), (16, 15 + b)], 'v', (None, 'bl')); s.poly([(20, 20 + b), (24, 9 + b), (16, 15 + b)], 'v', (None, 'bl')); s.poly([(13, 21 + b), (16, 7 + b), (19, 21 + b)], 'c', ('cd', 'cl')); s.rect(13, 20 + b, 18, 22 + b, 'c', ('cd', 'cl'))
    return s.outline()


def plume(s, x, y, sd, L, h, col, b, w=2):
    """plume de tôle courbée"""
    P = [(x + sd * L * (1 - math.cos(i / 7 * 1.9)) * .75, y - h * math.sin(i / 7 * 2.3) + b) for i in range(8)]
    s.line(P, col, ol=True, w=w); s.px([(int(p[0]), int(p[1])) for p in P[2:5]], 'bl' if col == 'v' else 'cl' if col == 'c' else 'w')


def g2(v, f):
    s = Spr(PG); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((13, q * 1.6), (18, -q * 1.6)):
            s.line([(x, 22 + b), (x + 1, 25 + b), (x + d, 29)], 'c', ol=True, w=2); s.line([(x + d - 2, 30), (x + d + 4, 30)], 'c', ol=True); s.px([(x - 1, 26 + b)], 'cl')
        plume(s, 9, 18, -1, 7, 15, 'v', b); plume(s, 9, 19, -1, 9, 9, 'c', b); plume(s, 10, 16, -.7, 5, 14, 'b', b)
        arrow(s, 3, 7, 21, b)
        s.poly([(6, 15 + b), (14, 14 + b), (18, 6 + b), (24, 7 + b), (24, 16 + b), (20, 23 + b), (11, 24 + b)], 'b', ('bd', 'bl')); s.ell(14, 18.6 + b, 8, 5.8, 'b', ('bd', 'bl'))
        s.poly([(8, 16 + b), (18, 14.6 + b), (17, 19 + b), (12, 22.6 + b), (9, 21 + b)], 'bl', ('b', 'w')); s.line([(11, 18 + b), (15, 17.6 + b)], 'bd'); s.line([(11, 20 + b), (14, 20 + b)], 'bd')
        for x, y in ((17, 3.4), (20, 1.8), (23.4, 2.4), (25, 4.6)):
            s.ell(x, y + b, 1.9, 2.5, 'r', ('rd', None))
        s.ell(21.6, 8.2 + b, 4.9, 4.6, 'b', ('bd', 'bl')); s.poly([(25.4, 6 + b), (31, 8.6 + b), (29, 10.6 + b), (25, 10.4 + b)], 'y', ('c', None)); eye2(s, 23, 6 + b, 'w', 2, 3, 1); s.px([(22, 5 + b), (23, 5 + b), (24, 6 + b)], 'o'); s.ell(24.4, 13 + b, 1.7, 2.6, 'r', ('rd', None))
        s.px([(19, 13 + b), (21, 15 + b), (18, 11 + b)], 'c')
    else:
        for x, sd in ((11, -1), (19, 1)):
            d = lift(f, sd); s.rect(x, 24, x + 1, 28 - d, 'c', ('cd', None)); s.line([(x - 2, 29 - d), (x + 3, 29 - d)], 'c', ol=True); s.px([(x, 26 - d)], 'cl')
        if v == 'front':
            for sd in (-1, 1):
                plume(s, 16 + sd * 5, 17, sd, 6, 15, 'v', b); plume(s, 16 + sd * 6, 19, sd, 9, 9, 'c', b)
        s.ell(16, 18.4 + b, 7.8, 7.4, 'b', ('bd', 'bl'))
        s.poly([(11.4, 15 + b), (12.6, 6 + b), (19.4, 6 + b), (20.6, 15 + b), (16, 20 + b)], 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 14 + b), (16 + sd * 10.6, 16 + b - q * sd), (16 + sd * 10.4, 22 + b), (16 + sd * 6.6, 24 + b)], 'bl', ('b', 'w')); s.px([(16 + sd * 9 - (sd > 0), 19 + b), (16 + sd * 8 - (sd > 0), 21 + b)], 'bd')
        for x, y in ((11.6, 4.4), (14.4, 2.4), (17.6, 2.4), (20.4, 4.4)):
            s.ell(x, y + b, 1.8, 2.5, 'r', ('rd', None))
        s.ell(16, 8.4 + b, 5.4, 4.6, 'b', ('bd', 'bl'))
        if v == 'front':
            eye2(s, 12, 7 + b, 'w', 2, 3, 1); eye2(s, 18, 7 + b, 'w', 2, 3, -1); s.px([(11, 6 + b), (12, 6 + b), (13, 7 + b), (18, 7 + b), (19, 6 + b), (20, 6 + b)], 'o'); s.poly([(14, 9 + b), (18, 9 + b), (16, 13.4 + b)], 'y', ('c', None)); s.ell(14, 14.4 + b, 1.4, 2.4, 'r', ('rd', None)); s.ell(18, 14.4 + b, 1.4, 2.4, 'r', ('rd', None))
            # rose des vents sur le poitrail
            s.poly([(16, 16.6 + b), (17.6, 19.6 + b), (21.4, 21.2 + b), (17.6, 22.8 + b), (16, 26 + b), (14.4, 22.8 + b), (10.6, 21.2 + b), (14.4, 19.6 + b)], 'y', ('c', 'w')); s.px([(15, 21 + b), (16, 21 + b)], 'r')
        else:
            for sd in (-1, 1):
                plume(s, 16 + sd * 1, 21, sd, 8, 17, 'v', b); plume(s, 16 + sd * 1, 22, sd, 10, 9, 'c', b)
            s.poly([(13, 22 + b), (15.4, 7 + b), (16.6, 7 + b), (19, 22 + b)], 'b', ('bd', 'bl')); s.rect(12, 21 + b, 19, 24 + b, 'c', ('cd', 'cl'))
    return s.outline()


# ===================== AXOLOTLS-DRAGONS =====================
PX = dict(o='#2a1636', e='#2a1636', w='#ffffff', b='#f2a6cc', bd='#c06a9e', bl='#ffd8ec', g='#7a5ae8', gd='#4c34a8', gl='#b49cff', c='#fff0f6', t='#7af0e0', td='#2aa8a8', y='#ffe27a', h='#fff4d8')


def gills(s, x, y, b, k, q, sides=(-1, 1), n=3):
    """branchies en plumeau, comme une crinière"""
    for sd in sides:
        for i in range(n):
            a = -.95 + i * .62; L = (5.6 if i != 1 else 6.6) * k; dx, dy = math.cos(a) * sd, math.sin(a) + (.12 * q if i % 2 else -.12 * q)
            s.line([(x + sd * 3 * k, y + b + i * 1.6 * k), (x + sd * 3 * k + dx * L, y + b + i * 1.6 * k + dy * L)], 'g', ol=True, w=2)
            for u in (.55, .95):
                X, Y = x + sd * 3 * k + dx * L * u, y + b + i * 1.6 * k + dy * L * u; s.px([(int(X), int(Y))], 'gl')


def x1(v, f):
    s = Spr(PX); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(13, 20 + b), (6, 15 + b + q), (1, 17 + b + q), (2, 24 + b + q), (7, 26 + b), (14, 26 + b)], 'g', ('gd', 'gl')); s.poly([(14, 21 + b), (6, 20 + b + q), (3, 21 + b + q), (7, 23 + b), (14, 26 + b)], 'b', ('bd', 'bl'))
        for x, d in ((12, q), (17, -q)):
            s.line([(x, 25 + b), (x + d, 29)], 'b', ol=True, w=2)
        s.ell(15, 23 + b, 6, 4.6, 'b', ('bd', 'bl'))
        gills(s, 18, 13, b, .95, q, (-1,)); s.ell(21, 16.4 + b, 7.6, 6.2, 'b', ('bd', 'bl')); s.rect(23, 14 + b, 24, 17 + b, 'e', None, ol=False); s.px([(23, 14 + b)], 'w'); s.line([(23, 20 + b), (26, 20 + b), (28, 18 + b)], 'o'); s.px([(21, 19 + b), (22, 19 + b)], 'g')
    else:
        if v == 'front':
            s.poly([(22, 25 + b), (28, 22 + b + q), (30, 26 + b + q), (26, 29)], 'g', ('gd', 'gl'))
        feet(s, ((11, -1), (18, 1)), 26, 2, f, 'b', ('bd', None)); s.ell(16, 24 + b, 5.8, 4.6, 'b', ('bd', 'bl'))
        gills(s, 16, 12, b, 1.15, q); s.ell(16, 15 + b, 9.2, 7, 'b', ('bd', 'bl'))
        if v == 'front':
            for x in (10, 20):
                s.rect(x, 13 + b, x + 1, 16 + b, 'e', None, ol=False); s.px([(x, 13 + b)], 'w')
            s.line([(12, 18 + b), (14, 19 + b), (17, 19 + b), (19, 18 + b)], 'o'); s.px([(8, 18 + b), (9, 18 + b), (22, 18 + b), (23, 18 + b)], 'g'); s.ell(16, 25 + b, 3, 2.6, 'c', None, ol=False); s.px([(15, 9 + b), (16, 9 + b), (15, 10 + b), (16, 10 + b)], 'y')
        else:
            s.line([(16, 9 + b), (16, 20 + b)], 'g'); s.poly([(13, 21 + b), (19, 21 + b), (20 + q, 27), (16 + q, 31), (12 + q, 27)], 'g', ('gd', 'gl')); s.poly([(15, 21 + b), (17, 21 + b), (16.8 + q, 28), (15.4 + q, 28)], 'b', None, ol=False)
    return s.outline()


def antler(s, x, y, sd, k, b):
    """cornes de corail"""
    s.line([(x, y + b), (x + sd * 1.4 * k, y - 3 * k + b), (x + sd * 1 * k, y - 6 * k + b)], 'h', ol=True); s.line([(x + sd * 1.4 * k, y - 3 * k + b), (x + sd * 4 * k, y - 5 * k + b)], 'h', ol=True); s.px([(int(x + sd * 1 * k), int(y - 6 * k + b)), (int(x + sd * 4 * k), int(y - 5 * k + b))], 't')


def x2(v, f):
    s = Spr(PX); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(12, 16 + b), (5, 10 + b + q), (0, 11 + b + q), (2, 17 + b + q), (1, 23 + b + q), (8, 25 + b), (13, 25 + b)], 'g', ('gd', 'gl')); s.poly([(13, 18 + b), (5, 15 + b + q), (3, 16 + b + q), (6, 20 + b), (13, 25 + b)], 'b', ('bd', 'bl'))
        for x, d in ((10, q), (14, -q), (18, q)):
            s.line([(x, 23 + b), (x + d, 29)], 'b' if x != 14 else 'bd', ol=True, w=2)
        s.ell(14, 20.4 + b, 7.8, 5.6, 'b', ('bd', 'bl')); s.ell(16, 23 + b, 5, 2.6, 'c', None, ol=False)
        for x in (9, 12, 15):
            s.poly([(x - 1.6, 16.4 + b), (x, 12.6 + b), (x + 1.8, 16 + b)], 't', ('td', None))
        antler(s, 19, 7.4, -1, .9, b); gills(s, 19, 10, b, 1.1, q, (-1,)); s.ell(21.6, 12.8 + b, 7.4, 6, 'b', ('bd', 'bl')); s.ell(27, 14.6 + b, 3.4, 3, 'b', ('bd', 'bl'), ol=False); s.rect(23, 10 + b, 24, 13 + b, 'e', None, ol=False); s.px([(23, 10 + b)], 'w'); s.line([(23, 17 + b), (27, 17 + b), (30, 16 + b)], 'o'); s.px([(29, 13 + b)], 'bd'); s.px([(21, 15 + b), (22, 15 + b)], 'g')
    else:
        if v == 'front':
            s.poly([(21, 24 + b), (27, 21 + b), (28, 14 + b + q), (31, 18 + b + q), (30, 26 + b), (24, 28 + b)], 'g', ('gd', 'gl'))
        feet(s, ((9, -1), (19, 1)), 25, 3, f, 'b', ('bd', None), 'c'); s.ell(16, 22.4 + b, 7.4, 6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            antler(s, 16 + sd * 4 - (sd > 0), 7, sd, .95, b)
        gills(s, 16, 10.4, b, 1.25, q); s.ell(16, 12.8 + b, 8.8, 6.6, 'b', ('bd', 'bl'))
        if v == 'front':
            for x in (10, 20):
                s.rect(x, 10 + b, x + 1, 13 + b, 'e', None, ol=False); s.px([(x, 10 + b)], 'w')
            s.line([(12, 16 + b), (14, 17 + b), (17, 17 + b), (19, 16 + b)], 'o'); s.px([(13, 17 + b), (18, 17 + b)], 'w'); s.px([(8, 15 + b), (9, 15 + b), (22, 15 + b), (23, 15 + b)], 'g'); s.ell(16, 23.4 + b, 4, 4, 'c', None, ol=False); s.line([(14, 22 + b), (17, 22 + b)], 'bd'); s.line([(14, 25 + b), (17, 25 + b)], 'bd'); s.px([(15, 8 + b), (16, 8 + b)], 'y')
        else:
            for y in (10, 14, 18):
                s.poly([(14.4, y + 2 + b), (16, y - 1.6 + b), (17.6, y + 2 + b)], 't', ('td', None))
            s.poly([(12, 20 + b), (20, 20 + b), (22 + q, 26), (16 + q, 31), (10 + q, 26)], 'g', ('gd', 'gl')); s.poly([(14.6, 20 + b), (17.4, 20 + b), (17 + q, 28), (15 + q, 28)], 'b', None, ol=False)
    return s.outline()


def x3(v, f):
    s = Spr(PX); b = bob(f); q = swing(f)
    if v == 'side':
        P = [(11, 22), (6, 24), (2.6, 21 + q), (2.4, 16 + q), (5, 12.6 + q)]
        s.poly([(12, 19 + b), (6, 20 + b), (6, 17 + b + q), (9, 13 + b + q), (8, 8 + b + q), (3, 10 + b + q), (0, 15 + b + q), (0, 23 + b), (5, 27.6 + b), (12, 26 + b)], 'g', ('gd', 'gl')); s.line([(x, y + b) for x, y in P], 'b', w=2)
        for x, d, c in ((9, q, 'bd'), (13, -q, 'b'), (18, q, 'bd'), (21, -q, 'b')):
            s.line([(x, 24 + b), (x + d, 28)], c, ol=True, w=3); s.px([(x + d + 2, 30), (x + d, 30)], 'c')
        s.ell(15.4, 20.6 + b, 8.8, 6, 'b', ('bd', 'bl')); s.ell(18, 23.4 + b, 5.6, 2.8, 'c', None, ol=False)
        s.poly([(16.4, 20 + b), (19, 8 + b), (25, 9 + b), (24.4, 20 + b)], 'b', ('bd', 'bl'))
        # aile : nageoire en croissant de lune
        s.poly([(17, 20 + b), (12.4, 17 + b), (9.6, 11 + b - q), (10.6, 4 + b - q), (13.4, 7 + b - q), (16.4, 6.4 + b - q), (16, 10 + b - q), (18.6, 12 + b), (17.6, 15 + b)], 'g', ('gd', 'gl')); s.line([(16, 18 + b), (11.6, 7 + b - q)], 'gl'); s.line([(16, 17 + b), (15, 9 + b - q)], 'gd')
        antler(s, 20, 5, -1, .8, b); gills(s, 20.6, 7.4, b, .8, q, (-1,)); s.ell(22.6, 8.8 + b, 6.2, 5.2, 'b', ('bd', 'bl')); s.ell(28, 10.4 + b, 3.4, 2.7, 'b', ('bd', 'bl')); s.rect(26, 9 + b, 27, 11 + b, 'b', None, ol=False)
        s.rect(24, 7 + b, 25, 9 + b, 'y', None, ol=False); s.px([(25, 8 + b), (25, 9 + b)], 'e'); s.px([(24, 7 + b)], 'w'); s.px([(23, 6 + b), (24, 6 + b), (25, 6 + b)], 'o'); s.line([(24, 13 + b), (30, 12 + b)], 'o'); s.px([(27, 13 + b), (29, 13 + b)], 'w'); s.px([(30, 9 + b)], 'bd')
        s.line([(27, 13 + b), (26, 16 + b), (28, 18 + b + q)], 'gl', ol=True)
    else:
        for sd in (-1, 1):
            s.poly([(16 + sd * 5, 18 + b), (16 + sd * 10, 9 + b - q), (16 + sd * 15.4, 6 + b - q), (16 + sd * 14, 11 + b - q), (16 + sd * 15.6, 15 + b - q), (16 + sd * 12.6, 17 + b), (16 + sd * 13, 21 + b), (16 + sd * 7, 23 + b)], 'g', ('gd', 'gl')); s.line([(16 + sd * 7, 18 + b), (16 + sd * 13.4, 9 + b - q)], 'gl'); s.line([(16 + sd * 7, 19 + b), (16 + sd * 13, 15 + b - q)], 'gl')
        feet(s, ((8, -1), (19, 1)), 25, 4, f, 'b', ('bd', None), 'c'); s.ell(16, 21.4 + b, 8.6, 7, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            antler(s, 16 + sd * 3.4 - (sd > 0), 5.6, sd, .95, b)
        gills(s, 16, 8.6, b, 1.2, q); s.ell(16, 10.6 + b, 7.8, 6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 13.4 + b, 5.4, 3.2, 'b', (None, 'bl'), ol=False); s.ell(16, 22.6 + b, 5, 5, 'c', None, ol=False)
            for y in (20, 23, 26):
                s.line([(13, y + b), (18, y + b)], 'bd')
            for x, i in ((10, 1), (19, 0)):
                s.rect(x, 9 + b, x + 2, 11 + b, 'y', None, ol=False); s.px([(x + i, 9 + b), (x + i, 10 + b), (x + i, 11 + b), (x + 1, 10 + b), (x + 1, 11 + b)], 'e'); s.px([(x + (2 if i else 2), 9 + b)], 'w')
            s.px([(9, 7 + b), (10, 8 + b), (11, 8 + b), (12, 8 + b), (22, 7 + b), (21, 8 + b), (20, 8 + b), (19, 8 + b)], 'o'); s.line([(11, 14 + b), (13, 15 + b), (18, 15 + b), (20, 14 + b)], 'o'); s.px([(13, 16 + b), (18, 16 + b)], 'w'); s.px([(14, 12 + b), (17, 12 + b)], 'bd'); s.px([(15, 6 + b), (16, 6 + b), (15, 7 + b), (16, 7 + b)], 't')
            for sd in (-1, 1):
                s.line([(16 + sd * 5, 15 + b), (16 + sd * 7, 18 + b), (16 + sd * 6, 21 + b + q)], 'gl', ol=True)
        else:
            for y in (8, 12, 16):
                s.poly([(14, y + 2.4 + b), (16, y - 2 + b), (18, y + 2.4 + b)], 't', ('td', None))
            s.poly([(12, 19 + b), (20, 19 + b), (23 + q, 26), (16 + q, 31.4), (9 + q, 26)], 'g', ('gd', 'gl')); s.poly([(14.4, 19 + b), (17.6, 19 + b), (17.4 + q, 28), (14.8 + q, 28)], 'b', ('bd', None), ol=False)
    return s.outline()


# ===================== OPOSSUMS QUI FONT LE MORT =====================
PO = dict(o='#1c1a2a', e='#1c1a2a', w='#ffffff', b='#7c7890', bd='#514d66', bl='#aeaac2', c='#f4eef4', cd='#c4b8cc', p='#ff9ab4', k='#34304a', s='#8af0e4', sd='#3ab0b8', sl='#dcfffa', r='#ff6a8a', y='#ffe27a')


def tailcurl(s, x, y, sd, L, b, q, col='p'):
    P = [(x + sd * L * i / 9, y + b + math.sin(i / 9 * 4.2) * -3.4 + q * i / 9) for i in range(10)]
    s.line(P, col, ol=True, w=2)


def cross(s, x, y, col='e'):
    s.px([(x, y), (x + 2, y), (x + 1, y + 1), (x, y + 2), (x + 2, y + 2)], col)


def o1(v, f):
    s = Spr(PO); b = bob(f); q = swing(f)
    if v == 'side':
        tailcurl(s, 9, 22, -1, 8, b, q)
        for x, d in ((11, q), (15, -q), (18, q)):
            s.line([(x, 25 + b), (x + d, 29)], 'k', ol=True, w=2)
        s.ell(13, 21 + b, 7.4, 5.8, 'b', ('bd', 'bl')); s.px([(9, 17 + b), (12, 16 + b), (7, 20 + b)], 'c')
        s.ell(17.4, 9.6 + b, 2.6, 2.8, 'k', None); s.px([(17, 9 + b), (18, 10 + b)], 'p')
        s.ell(20, 15 + b, 5.8, 5.4, 'c', ('cd', 'w')); s.poly([(23, 13 + b), (30, 17 + b), (29, 19 + b), (22, 20 + b)], 'c', ('cd', 'w')); s.rect(23, 14 + b, 28, 17 + b, 'c', None, ol=False); s.px([(29, 17 + b), (30, 17 + b)], 'r'); s.ell(22, 14 + b, 1.9, 2.2, 'k', None, ol=False); s.px([(22, 13 + b)], 'w'); s.px([(27, 19 + b), (27, 20 + b)], 'r'); s.poly([(15, 12 + b), (19, 10 + b), (17, 15 + b)], 'b', None, ol=False)
    else:
        if v == 'front':
            tailcurl(s, 21, 24, 1, 9, b, q)
        feet(s, ((10, -1), (19, 1)), 25, 2, f, 'k', None, 'p'); s.ell(16, 22 + b, 7.2, 5.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 7, 9 + b, 2.9, 3.1, 'k', None); s.px([(int(16 + sd * 7), 9 + b), (int(16 + sd * 7), 10 + b)], 'p')
        if v == 'front':
            s.poly([(8, 12 + b), (11, 7.6 + b), (16, 9.6 + b), (21, 7.6 + b), (24, 12 + b), (22.6, 16.6 + b), (16, 22.4 + b), (9.4, 16.6 + b)], 'c', ('cd', 'w'), sh=(.62, .5)); s.poly([(13.4, 8 + b), (18.6, 8 + b), (16, 12.6 + b)], 'b', None, ol=False)
            s.ell(12.4, 14 + b, 2.2, 2.4, 'k', None, ol=False); s.px([(12, 13 + b)], 'w'); cross(s, 18, 13 + b, 'k'); s.px([(15, 18 + b), (16, 18 + b)], 'r'); s.line([(14, 20 + b), (17, 20 + b)], 'o'); s.rect(16, 21 + b, 17, 22 + b, 'r', None, ol=False)
        else:
            s.ell(16, 13.6 + b, 8, 6.4, 'b', ('bd', 'bl')); s.px([(12, 11 + b), (14, 10 + b), (19, 12 + b), (13, 21 + b), (19, 22 + b)], 'c'); P = [(16, 23 + b), (17 + q, 26), (15 + q, 28), (18 + q, 30)]; s.line(P, 'p', ol=True, w=2)
    return s.outline()


def ghost(s, x, y, k, f, b, side=False):
    """son propre fantôme, qui sort pour faire peur"""
    d = [0, -1, 0, 1][f]
    s.poly([(x - 5.6 * k, y + b), (x - 5 * k, y - 5 * k + b), (x, y - 7 * k + b), (x + 5 * k, y - 5 * k + b), (x + 5.6 * k, y + b), (x + 4 * k, y + 5 * k + b), (x + d, y + 12 * k + b), (x - 4 * k, y + 5 * k + b)], 's', ('sd', 'sl'))


def o2(v, f):
    s = Spr(PO); b = bob(f); q = swing(f); d = [0, -1, 0, 1][f]
    if v == 'side':
        # le fantôme s'étire hors du dos
        s.poly([(17, 22 + b), (10, 21 + b), (5, 15), (2.4 + d, 8), (5 + d, 2.6), (11 + d, 1.4), (16 + d, 3.6), (22 + d, 7), (21 + d, 9.4), (15 + d, 12), (15, 16)], 's', ('sd', 'sl')); s.ell(7 + d, 2.6, 2.2, 2.2, 's', (None, 'sl'))
        s.rect(12 + d, 5, 13 + d, 7, 'e', None, ol=False); s.px([(12 + d, 5)], 'w'); s.poly([(14 + d, 9), (21 + d, 8.4), (15 + d, 11.6)], 'e', None, ol=False); s.px([(16 + d, 9), (19 + d, 9)], 'w'); s.line([(10 + d, 12), (14 + d, 14), (16 + d, 13)], 's', ol=True, w=2); s.line([(4 + d, 11), (1 + d, 14)], 's', ol=True, w=2)
        tailcurl(s, 7, 24, -1, 7, b, q)
        for x, e in ((9, q), (13, -q), (18, q), (21, -q)):
            s.line([(x, 26 + b), (x + e, 29)], 'k', ol=True, w=2)
        s.ell(14, 23 + b, 8.6, 5.2, 'b', ('bd', 'bl')); s.px([(9, 20 + b), (13, 19 + b), (7, 22 + b), (16, 21 + b)], 'c')
        s.ell(20, 13.6 + b, 2.6, 2.6, 'k', None); s.ell(22.4, 19 + b, 5.4, 5, 'c', ('cd', 'w')); s.poly([(25, 17 + b), (31.4, 21 + b), (30, 23 + b), (24, 24 + b)], 'c', ('cd', 'w')); s.rect(25, 18 + b, 28, 21 + b, 'c', None, ol=False); cross(s, 23, 17 + b, 'k'); s.px([(30, 21 + b), (31, 21 + b)], 'r'); s.rect(28, 23 + b, 28, 25 + b, 'r', None, ol=False)
    else:
        G = lambda: (s.poly([(11, 22 + b), (8 + d, 14), (6 + d, 8), (8 + d, 3), (16 + d, .8), (24 + d, 3), (26 + d, 8), (24 + d, 14), (21, 22 + b)], 's', ('sd', 'sl')), [s.ell(16 + sd * 8 + d, 2.8, 2, 2, 's', (None, 'sl')) for sd in (-1, 1)], [s.line([(16 + sd * 8 + d, 10), (16 + sd * 12 + d, 12 - sd * d), (16 + sd * 13 + d, 9 - sd * d)], 's', ol=True, w=2) for sd in (-1, 1)])
        if v == 'front':
            G()
            for x in (11, 18):
                s.rect(x + d, 5, x + 2 + d, 7, 'e', None, ol=False); s.px([(x + d + (2 if x < 16 else 0), 5)], 's')
            s.ell(16 + d, 10.6, 2.6, 2, 'e', None, ol=False); s.px([(15 + d, 9), (17 + d, 9)], 'w')
            tailcurl(s, 22, 26, 1, 8, b, q)
        feet(s, ((8, -1), (21, 1)), 26, 2, f, 'k', None, 'p'); s.ell(16, 24 + b, 8.8, 5, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 7.6, 15.6 + b, 2.8, 2.8, 'k', None); s.px([(int(16 + sd * 7.6), 16 + b)], 'p')
        if v == 'front':
            s.poly([(7.6, 18 + b), (11, 14 + b), (16, 16 + b), (21, 14 + b), (24.4, 18 + b), (22.4, 22.4 + b), (16, 28 + b), (9.6, 22.4 + b)], 'c', ('cd', 'w'), sh=(.62, .5)); s.poly([(13.4, 14.6 + b), (18.6, 14.6 + b), (16, 18.6 + b)], 'b', None, ol=False)
            cross(s, 11, 19 + b, 'k'); cross(s, 18, 19 + b, 'k'); s.px([(15, 24 + b), (16, 24 + b)], 'r'); s.line([(13, 26 + b), (18, 26 + b)], 'o'); s.rect(16, 27 + b, 17, 28 + b, 'r', None, ol=False)
        else:
            s.ell(16, 19 + b, 8, 5.6, 'b', ('bd', 'bl')); s.px([(12, 17 + b), (19, 18 + b), (12, 25 + b), (20, 24 + b)], 'c'); G(); s.line([(16 + d, 4), (16, 18)], 'sd'); s.line([(16, 25 + b), (17 + q, 28), (19 + q, 30)], 'p', ol=True, w=2)
    return s.outline()


NOMS = {'Pébruine': (p1, PB), 'Ombrelune': (p2, PB), 'Girouin': (g1, PG), 'Cocardinal': (g2, PG), 'Axopin': (x1, PX), 'Axolys': (x2, PX), 'Dracolys': (x3, PX), 'Opossin': (o1, PO), 'Oposthume': (o2, PO)}
