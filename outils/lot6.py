"""Capture Donjon — outils/lot6.py : créatures 53 à 65.
Normal : raton laveur adulte (bandit : foulard, sacoche qui brille).
Eau : lamantins (gros museau, nageoires, couronne d'algues).
Combat : pangolins karatékas (écailles en tuiles, poings bandés, ceinture).
Feu : bouquetins de braise (laine crème, cornes qui brûlent).
Eau → Eau/Combat : crevettes-mantes (yeux sur pédoncules, bandes de couleurs, massues).
Psy : pieuvres psychiques (troisième œil, orbes de cristal en orbite)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing
from lot5 import PK, ringtail

# ===================== RATON ADULTE =====================
PK2 = {k2: v for k2, v in PK.items() if k2 != 'k'}; PK2.update(r='#d84a4a', rd='#a02a2a', s='#a8744a', y='#ffd84a')


def s53(view, f):
    s = Spr(PK2); b = bob(f)
    if view == 'side':
        s.rect(11 + swing(f), 25, 13 + swing(f), 28, 'm'); s.rect(17 - swing(f), 25, 19 - swing(f), 28, 'm')
        ringtail(s, [(9, 21, 3), (6, 19, 3), (4, 16, 2.8), (2.6, 12.5, 2.6), (2.6, 9, 2.4), (3.6, 6, 2.2)], b)
        s.ell(15, 19 + b, 6.6, 7, 'b', ('bd', 'bl'))
        s.ell(16, 21 + b, 3.4, 4, 'c', None, ol=False)
        s.rect(8, 18 + b, 12, 24 + b, 's', ('o', None)); s.px([(10, 20 + b)], 'y')
        s.ell(19, 9 + b, 5.6, 5, 'b', ('bd', 'bl'))
        s.poly([(16, 5 + b), (17, 0 + b), (20, 4 + b)], 'b', ('bd', None))
        s.rect(18, 7 + b, 24, 9 + b, 'm', ol=False)
        s.ell(23, 11 + b, 2.8, 1.8, 'c', None, ol=False); s.px([(25, 10 + b)], 'n')
        s.rect(21, 7 + b, 22, 8 + b, 'w', ol=False); s.px([(22, 8 + b)], 'e')
        s.poly([(15, 13 + b), (22, 13 + b), (20, 16 + b), (16, 15 + b)], 'r', ('rd', None))
        s.rect(19, 18 + b, 23, 19 + b, 'b', ('bd', None)); s.ell(24, 18.5 + b, 1.6, 1.6, 'g', ('gd', None))
    else:
        s.rect(11, 25, 13, 28 - lift(f, -1), 'm'); s.rect(18, 25, 20, 28 - lift(f, 1), 'm')
        if view == 'front':
            ringtail(s, [(22, 23, 3), (25, 21, 3), (27, 18, 2.8), (28, 14.5, 2.6), (27.5, 11, 2.4), (26, 8, 2.2)], b)
        for sd in (-1, 1):
            s.rect(16 + sd * 7 - (1 if sd < 0 else 0), 16 + b, 16 + sd * 7 + (0 if sd < 0 else 1), 21 + b, 'b', ('bd', None))
            s.px([(16 + sd * 7 - (1 if sd < 0 else 0), 22 + b), (16 + sd * 7 + (0 if sd < 0 else 1), 22 + b)], 'm')
        s.ell(16, 19 + b, 6.8, 7, 'b', ('bd', 'bl'))
        s.ell(16, 9 + b, 7, 5.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 3, 5 + b), (16 + sd * 6, -1 + b), (16 + sd * 7, 6 + b)], 'b', ('bd', 'm'))
        if view == 'front':
            s.ell(16, 21 + b, 3.8, 4.4, 'c', None, ol=False)
            s.line([(10, 15 + b), (22, 24 + b)], 's', w=1); s.rect(18, 21 + b, 22, 25 + b, 's', ('o', None)); s.px([(20, 23 + b)], 'y')
            s.rect(10, 7 + b, 21, 9 + b, 'm', ol=False)
            for x in (12, 18):
                s.rect(x, 7 + b, x + 1, 8 + b, 'w', ol=False); s.px([(x + (1 if x < 16 else 0), 8 + b)], 'e')
            s.px([(11, 6 + b), (12, 5 + b), (19, 5 + b), (20, 6 + b)], 'm')
            s.ell(16, 12 + b, 3, 2, 'c', None, ol=False); s.px([(15, 11 + b), (16, 11 + b)], 'n')
            s.poly([(10, 14 + b), (22, 14 + b), (18, 17 + b), (16, 18 + b), (14, 17 + b)], 'r', ('rd', None))
        else:
            ringtail(s, [(16, 25, 3), (16, 21.5, 3), (16, 18, 2.8), (16, 14.5, 2.6)], b)
            s.poly([(10, 14 + b), (22, 14 + b), (20, 16 + b), (12, 16 + b)], 'r', ('rd', None)); s.poly([(15, 15 + b), (13, 20 + b), (17, 19 + b)], 'r', ('rd', None))
    return s.outline()


# ===================== LAMANTINS =====================
PL = dict(o='#141a2a', e='#141a2a', w='#ffffff', b='#8aa8c8', bd='#5a7a9a', bl='#c0d8ec', s='#d8e8f4', n='#7a8aa0', k='#ff9ab0',
          g='#4ab07a', gd='#2a7a4a', gl='#8ae0a8', u='#e8fbff', c='#d8d0c0')


def s54(view, f):
    s = Spr(PL); fl = [0, 1, 1, 0][f]
    if view == 'side':
        s.ell(4, 20 + fl, 3, 4, 'b', ('bd', 'bl'))
        s.ell(14, 20 + fl, 10, 6.4, 'b', ('bd', 'bl'))
        s.ell(15, 23 + fl, 7, 3, 's', None, ol=False)
        s.ell(23, 21 + fl, 3.6, 3, 'bl', ('b', None))
        s.px([(26, 20 + fl)], 'n'); eye_side(s, 21, 17 + fl, h=2)
        s.ell(17, 25 + fl, 3, 1.6, 'bd', None, rot=.5)
        s.ell(25, 12 - (f % 2), 1, 1, 'u', None)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 9, 23 + fl, 3, 1.8, 'bd', ('o', None), rot=sd * .6)
        if view == 'back':
            s.ell(16, 28, 5, 2, 'b', ('bd', 'bl'))
        s.ell(16, 20 + fl, 9, 7.6, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 24 + fl, 6, 3.4, 's', None, ol=False)
            s.ell(16, 21 + fl, 5, 3, 'bl', ('b', None))
            s.px([(14, 21 + fl), (18, 21 + fl)], 'n'); s.px([(15, 23 + fl), (16, 23 + fl)], 'bd')
            eyes(s, 16 + fl, 12, 18, 'dot'); s.px([(10, 20 + fl), (21, 20 + fl)], 'k')
        s.ell(24, 8 - (f % 2), 1, 1, 'u', None)
    return s.outline()


def seaweed(s, pts, b):
    for (x0, y0, x1, y1) in pts:
        s.line([(x0, y0 + b), ((x0 + x1) / 2 + 1, (y0 + y1) / 2 + b), (x1, y1 + b)], 'g', ol=True)


def s55(view, f):
    s = Spr(PL); fl = [0, 1, 1, 0][f]
    if view == 'side':
        s.ell(3, 18 + fl, 3, 5, 'b', ('bd', 'bl'))
        s.ell(14, 19 + fl, 11, 7.6, 'b', ('bd', 'bl'))
        s.ell(15, 23 + fl, 8, 3.4, 's', None, ol=False)
        s.ell(24, 20 + fl, 4.4, 3.6, 'bl', ('b', None))
        seaweed(s, [(17, 12, 15, 6), (20, 12, 21, 5), (14, 13, 11, 8)], fl)
        s.px([(28, 19 + fl)], 'n'); eye_side(s, 21, 15 + fl, h=2)
        s.px([(24, 22 + fl), (25, 23 + fl), (26, 22 + fl)], 'bd')
        s.ell(18, 26 + fl, 3.4, 1.8, 'bd', None, rot=.5)
        s.px([(9, 15 + fl), (12, 17 + fl)], 'c')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 11, 22 + fl, 3.6, 2, 'bd', ('o', None), rot=sd * .6)
        if view == 'back':
            s.ell(16, 28, 6, 2.2, 'b', ('bd', 'bl'))
        s.ell(16, 19 + fl, 11, 9, 'b', ('bd', 'bl'))
        seaweed(s, [(11, 12, 9, 5), (16, 11, 16, 3), (21, 12, 23, 5), (13, 11, 12, 6), (19, 11, 20, 6)], fl)
        if view == 'front':
            s.ell(16, 24 + fl, 7, 4, 's', None, ol=False)
            s.ell(16, 20 + fl, 6, 3.6, 'bl', ('b', None))
            s.px([(14, 20 + fl), (18, 20 + fl)], 'n'); s.px([(15, 22 + fl), (16, 22 + fl)], 'bd')
            s.px([(9, 21 + fl), (10, 22 + fl), (22, 21 + fl), (21, 22 + fl)], 'bd')
            eyes(s, 15 + fl, 11, 19, 'dot'); s.px([(8, 23 + fl), (23, 18 + fl)], 'c')
        else:
            s.px([(10, 17 + fl), (21, 22 + fl), (14, 24 + fl)], 'c')
    return s.outline()


# ===================== PANGOLINS KARATÉKAS =====================
PP = dict(o='#1e1410', e='#1e1410', w='#ffffff', b='#c89a5a', bd='#8a6232', bl='#e8c08a', s='#f0d8b8', sd='#c8a888', r='#f4f4f4',
          rd='#c8c8d0', m='#2a2024', h='#d84a4a', hd='#a02a2a', k='#ff9ab0')


def scales(s, cx, cy, rx, ry, b, rows=3):
    for j in range(rows):
        y = cy - ry + 2 + j * (2 * ry - 3) / max(1, rows - 1)
        for i in range(-3, 4):
            x = cx + i * 2.6 + (j % 2) * 1.3
            if ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < .8:
                s.px([(x, y + b), (x + 1, y + b)], 'bd')


def fist(s, x, y, b, big=1.0):
    s.ell(x, y + b, 2.2 * big, 2 * big, 'r', ('rd', None))
    s.px([(x - 1, y + b)], 'rd')


def s56(view, f):
    s = Spr(PP); b = bob(f)
    if view == 'side':
        s.rect(12 + swing(f), 25, 13 + swing(f), 28, 'sd'); s.rect(17 - swing(f), 25, 18 - swing(f), 28, 'sd')
        s.poly([(10, 20 + b), (3, 24 + b), (1, 28), (6, 27), (12, 24 + b)], 'b', ('bd', 'bl'))
        s.ell(15, 19 + b, 5.6, 6.6, 'b', ('bd', 'bl')); scales(s, 14, 19, 5, 6, b)
        s.ell(17, 21 + b, 2.6, 4, 's', None, ol=False)
        s.ell(20, 11 + b, 3.6, 3.4, 'b', ('bd', 'bl')); s.poly([(21, 10 + b), (27, 12 + b), (21, 14 + b)], 's', ('sd', None))
        s.px([(27, 12 + b)], 'e'); eye_side(s, 21, 10 + b, h=2)
        s.line([(18, 17 + b), (23, 15 + b)], 's'); fist(s, 24, 15, b)
    else:
        s.rect(12, 25, 13, 28 - lift(f, -1), 'sd'); s.rect(18, 25, 19, 28 - lift(f, 1), 'sd')
        if view == 'back':
            s.poly([(13, 22 + b), (16, 30), (19, 22 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 19 + b, 6.4, 7, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 20 + b, 3.4, 5, 's', None, ol=False)
        scales(s, 16, 19, 6, 7, b, 4 if view == 'back' else 3)
        s.ell(16, 10 + b, 4.6, 4, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 12 + b, 2.6, 2.6, 's', ('sd', None), ol=False); s.px([(15, 14 + b), (16, 14 + b)], 'e')
            eyes(s, 9 + b, 13, 17, h=2)
            for sd in (-1, 1):
                s.line([(16 + sd * 5, 17 + b), (16 + sd * 7, 14 + b)], 's'); fist(s, 16 + sd * 7, 13, b)
        else:
            scales(s, 16, 10, 4, 3.6, b, 2)
    return s.outline()


def s57(view, f):
    s = Spr(PP); b = bob(f)
    if view == 'side':
        s.rect(11 + swing(f), 24, 13 + swing(f), 28, 'sd'); s.rect(17 - swing(f), 24, 19 - swing(f), 28, 'sd')
        s.poly([(9, 19 + b), (1, 22 + b), (0, 28), (6, 27), (12, 23 + b)], 'b', ('bd', 'bl'))
        s.ell(15, 17 + b, 6.6, 7.6, 'b', ('bd', 'bl')); scales(s, 14, 17, 6, 7, b, 4)
        s.ell(17, 19 + b, 3, 4.6, 's', None, ol=False)
        s.rect(9, 21 + b, 21, 22 + b, 'm', ol=False); s.px([(8, 22 + b), (7, 23 + b)], 'm')
        s.ell(20, 8 + b, 4, 3.6, 'b', ('bd', 'bl')); s.poly([(21, 7 + b), (28, 9 + b), (21, 11 + b)], 's', ('sd', None))
        s.rect(17, 5 + b, 23, 6 + b, 'h', ('hd', None)); s.line([(17, 6 + b), (14, 9 + b)], 'h')
        s.px([(28, 9 + b)], 'e'); eye_side(s, 21, 7 + b, 'angry', h=2)
        s.line([(18, 14 + b), (24, 12 + b)], 's', w=1); fist(s, 25, 12, b, 1.3)
    else:
        s.rect(11, 24, 13, 28 - lift(f, -1), 'sd'); s.rect(18, 24, 20, 28 - lift(f, 1), 'sd')
        if view == 'back':
            s.poly([(12, 21 + b), (16, 30), (20, 21 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 17 + b, 7.4, 8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 18 + b, 3.8, 5.6, 's', None, ol=False)
        scales(s, 16, 17, 7, 8, b, 4)
        s.rect(9, 21 + b, 22, 22 + b, 'm', ol=False)
        s.ell(16, 7 + b, 5, 4.2, 'b', ('bd', 'bl'))
        s.rect(11, 4 + b, 20, 5 + b, 'h', ('hd', None))
        if view == 'front':
            s.px([(14, 23 + b), (17, 23 + b)], 'm')
            s.ell(16, 9 + b, 2.8, 2.6, 's', ('sd', None), ol=False); s.px([(15, 11 + b), (16, 11 + b)], 'e')
            eyes(s, 6 + b, 13, 17, 'angry', h=2)
            for sd in (-1, 1):
                s.line([(16 + sd * 6, 15 + b), (16 + sd * 9, 11 + b)], 's', w=1); fist(s, 16 + sd * 9, 10, b, 1.3)
        else:
            s.line([(19, 5 + b), (22, 9 + b)], 'h'); scales(s, 16, 7, 4, 3.6, b, 2)
    return s.outline()


# ===================== BOUQUETINS DE BRAISE =====================
PQ = dict(o='#1e1416', e='#1e1416', w='#ffffff', b='#f0e6dc', bd='#c8b8a8', bl='#ffffff', t='#c89a6a', td='#8a6a42', h='#ff8a3d',
          hd='#d4501f', hl='#ffd166', s='#4a3a3a', k='#ff9ab0', n='#c87a6a', y='#fff4b0')


def horn(s, x, y, sd, L, b, curl=False):
    if curl:
        pts = [(x + sd * math.cos(a) * L * (1 - a / 9) + sd * 1, y - math.sin(a) * L * (1 - a / 9) * 1.1 + b) for a in [i * .35 for i in range(0, 14)]]
        s.line(pts, 'h', ol=True, w=2)
        s.px([(int(pts[-1][0]), int(pts[-1][1]))], 'hl')
        s.px([(int(pts[3][0]), int(pts[3][1]) - 1), (int(pts[6][0]), int(pts[6][1]) - 1)], 'hl')
    else:
        s.poly([(x - 1, y + b), (x + sd * 2, y - L + b), (x + sd * 3, y - L + 1 + b), (x + 1, y + 1 + b)], 'h', ('hd', 'hl'))
        s.px([(x + sd * 2, y - L - 1 + b)], 'hl')


def goat_legs(s, f, xs, y0, view):
    for i, x in enumerate(xs):
        sd = -1 if i < len(xs) / 2 else 1
        dx = (swing(f) if i % 2 else -swing(f)) if view == 'side' else 0
        y1 = 28 - (lift(f, sd) if view != 'side' else 0)
        s.rect(x + dx, y0, x + 1 + dx, y1, 't', ('td', None)); s.px([(x + dx, y1), (x + dx + 1, y1)], 's')


def s58(view, f):
    s = Spr(PQ); b = bob(f)
    if view == 'side':
        goat_legs(s, f, (9, 12, 17, 20), 22, view)
        s.ell(15, 19 + b, 8, 5, 'b', ('bd', 'bl'))
        s.ell(7.5, 17 + b, 1.6, 1.6, 'h', ('hd', 'hl'))
        s.ell(22, 12 + b, 4, 3.6, 't', ('td', None)); s.ell(25, 14 + b, 2, 1.8, 't', ('td', None))
        horn(s, 21, 9, -1, 5, b); s.ell(19, 12 + b, 1.6, 1, 't', ('td', None), rot=.5)
        s.poly([(23, 16 + b), (22, 20 + b), (24, 17 + b)], 'h', ('hd', 'hl'))
        eye_side(s, 22, 11 + b, h=2); s.px([(26, 14 + b)], 'n')
    else:
        goat_legs(s, f, (10, 13, 18, 21), 23, view)
        s.ell(16, 20 + b, 7.6, 5.4, 'b', ('bd', 'bl'))
        s.ell(16, 12 + b, 4.6, 4.4, 't', ('td', None))
        for sd in (-1, 1):
            horn(s, 16 + sd * 2, 9, sd, 5, b)
            s.ell(16 + sd * 6, 12 + b, 2, 1, 't', ('td', None), rot=sd * .3)
        if view == 'front':
            s.ell(16, 15 + b, 2.6, 1.8, 'bl', None, ol=False); s.px([(15, 15 + b), (16, 15 + b)], 'n')
            s.poly([(15, 16 + b), (16, 20 + b), (17, 16 + b)], 'h', ('hd', 'hl'))
            eyes(s, 11 + b, 13, 17, h=2)
        else:
            s.ell(16, 24 + b, 1.6, 1.6, 'h', ('hd', 'hl'))
    return s.outline()


def s59(view, f):
    s = Spr(PQ); b = bob(f)
    if view == 'side':
        goat_legs(s, f, (8, 11, 18, 21), 21, view)
        s.ell(15, 18 + b, 9, 5.6, 't', ('td', None)); s.ell(17, 17 + b, 5, 4.6, 'b', ('bd', 'bl'))
        s.ell(23, 10 + b, 4.4, 3.8, 't', ('td', None)); s.ell(26.5, 12 + b, 2.2, 2, 't', ('td', None))
        horn(s, 21, 8, -1, 8, b, curl=True)
        s.poly([(24, 14 + b), (22, 21 + b), (26, 16 + b)], 'h', ('hd', 'hl'))
        eye_side(s, 23, 9 + b, 'angry', h=2); s.px([(28, 12 + b)], 'n')
        s.px([(6, 15 + b), (7, 14 + b)], 'h')
    else:
        goat_legs(s, f, (9, 12, 19, 22), 22, view)
        s.ell(16, 19 + b, 8.6, 6, 't', ('td', None)); s.ell(16, 17 + b, 6, 4.4, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            horn(s, 16 + sd * 2, 8, sd, 9, b, curl=True)
        s.ell(16, 10 + b, 4.6, 4.6, 't', ('td', None))
        if view == 'front':
            s.ell(16, 13 + b, 2.6, 1.8, 'bl', None, ol=False); s.px([(15, 13 + b), (16, 13 + b)], 'n')
            s.poly([(14, 14 + b), (16, 21 + b), (18, 14 + b)], 'h', ('hd', 'hl'))
            eyes(s, 9 + b, 13, 17, 'angry', h=2)
    return s.outline()


# ===================== CREVETTES-MANTES =====================
PC = dict(o='#101824', e='#101824', w='#ffffff', b='#3ad0a0', bd='#1f8a6a', bl='#a0ffd8', r='#ff5a5a', rd='#c02a3a', y='#ffd84a',
          u='#4a8aff', ud='#2a4ac0', ul='#a8c8ff', k='#ff9ab0', c='#ffb070')


def stalk_eyes(s, pts, b):
    for (x0, y0, x1, y1) in pts:
        s.line([(x0, y0 + b), (x1, y1 + b)], 'bd')
        s.ell(x1, y1 + b, 1.8, 1.4, 'u', ('ud', 'ul')); s.px([(int(x1), int(y1 + b))], 'y')


def club(s, x, y, sd, b, big=1.0):
    s.ell(x, y + b, 2.2 * big, 2.6 * big, 'r', ('rd', 'c'))
    s.line([(x - sd * 2 * big, y + 2 * big + b), (x - sd * 4 * big, y + 4 * big + b)], 'r', ol=True)


def s60(view, f):
    s = Spr(PC); b = bob(f); fl = [0, -1, -1, 0][f]
    if view == 'side':
        for i, x in enumerate((8, 11, 14)):
            s.line([(x, 22 + fl), (x - 1 + (i % 2) * 2, 26 + fl)], 'bd')
        s.ell(4, 18 + fl, 2.6, 2, 'r', ('rd', None))
        for i, (x, r) in enumerate(((7, 3), (11, 3.6), (15, 4))):
            s.ell(x, 19 + fl, r, r * .9, 'b' if i % 2 else 'bl', ('bd', None))
        s.ell(20, 18 + fl, 4, 3.6, 'b', ('bd', 'bl'))
        stalk_eyes(s, [(21, 15, 22, 11)], fl)
        s.px([(23, 19 + fl), (23, 20 + fl)], 'r')
    else:
        for sd in (-1, 1):
            s.line([(16 + sd * 3, 22 + fl), (16 + sd * 7, 26 + fl)], 'bd')
        s.ell(16, 25 + fl, 2.6, 2, 'r', ('rd', None))
        s.ell(16, 19 + fl, 5.6, 5, 'b', ('bd', 'bl'))
        s.line([(11, 19 + fl), (21, 19 + fl)], 'u')
        stalk_eyes(s, [(14, 15, 12, 10), (18, 15, 20, 10)], fl)
        if view == 'front':
            s.px([(14, 21 + fl), (15, 22 + fl), (16, 22 + fl), (17, 21 + fl)], 'e')
            for sd in (-1, 1):
                s.px([(16 + sd * 4, 22 + fl)], 'r')
    return s.outline()


def s61(view, f):
    s = Spr(PC); b = bob(f)
    if view == 'side':
        for x in (9, 12, 15):
            s.line([(x, 23 + b), (x + (swing(f) if x != 12 else -swing(f)), 28)], 'bd')
        s.poly([(2, 18 + b), (6, 14 + b), (7, 22 + b)], 'r', ('rd', 'c'))
        for i, (x, r, c) in enumerate(((7, 3.4, 'u'), (11, 4, 'b'), (15, 4.4, 'u'))):
            s.ell(x, 19 + b, r, r * .9, c, ('bd' if c == 'b' else 'ud', None))
        s.ell(20, 16 + b, 4.4, 4.4, 'b', ('bd', 'bl'))
        stalk_eyes(s, [(21, 12, 23, 7), (19, 12, 18, 7)], b)
        club(s, 24, 21, 1, b)
    else:
        for sd in (-1, 1):
            s.line([(16 + sd * 3, 23 + b), (16 + sd * 7, 28 - lift(f, sd))], 'bd')
        s.ell(16, 20 + b, 6.4, 6.4, 'b', ('bd', 'bl'))
        for y in (17, 21):
            s.line([(11, y + b), (21, y + b)], 'u')
        s.line([(11, 23 + b), (21, 23 + b)], 'r')
        stalk_eyes(s, [(14, 15, 11, 8), (18, 15, 21, 8)], b)
        if view == 'front':
            for sd in (-1, 1):
                club(s, 16 + sd * 8, 19, sd, b)
            s.px([(15, 19 + b), (16, 19 + b)], 'e')
    return s.outline()


def s62(view, f):
    s = Spr(PC); b = bob(f)
    if view == 'side':
        s.rect(10 + swing(f), 24, 12 + swing(f), 28, 'bd'); s.rect(16 - swing(f), 24, 18 - swing(f), 28, 'bd')
        s.poly([(3, 21 + b), (6, 14 + b), (9, 22 + b)], 'r', ('rd', 'c'))
        s.ell(13, 18 + b, 6.6, 7.4, 'b', ('bd', 'bl'))
        for y, c in ((13, 'u'), (17, 'r'), (21, 'u')):
            s.line([(8, y + b), (18, y + b)], c)
        s.ell(18, 8 + b, 4.6, 4.2, 'b', ('bd', 'bl'))
        stalk_eyes(s, [(19, 4, 21, 0), (17, 4, 16, 0)], b)
        club(s, 24, 15, 1, b, 1.5)
        s.px([(22, 10 + b), (22, 11 + b)], 'r')
    else:
        s.rect(10, 24, 12, 28 - lift(f, -1), 'bd'); s.rect(19, 24, 21, 28 - lift(f, 1), 'bd')
        s.ell(16, 18 + b, 7.6, 8, 'b', ('bd', 'bl'))
        for y, c in ((13, 'u'), (17, 'r'), (21, 'u')):
            s.line([(10, y + b), (22, y + b)], c)
        s.ell(16, 8 + b, 5, 4.4, 'b', ('bd', 'bl'))
        stalk_eyes(s, [(14, 5, 11, 0), (18, 5, 21, 0)], b)
        for sd in (-1, 1):
            club(s, 16 + sd * 10, 14, sd, b, 1.5)
        if view == 'front':
            s.px([(14, 10 + b), (15, 11 + b), (16, 11 + b), (17, 10 + b)], 'e'); s.px([(13, 8 + b), (18, 8 + b)], 'y')
    return s.outline()


# ===================== PIEUVRES PSYCHIQUES =====================
PO = dict(o='#1a1030', e='#1a1030', w='#ffffff', b='#e07ad0', bd='#a04aa0', bl='#ffc0f0', c='#7af0ff', cd='#3ab0d0', cl='#e8ffff',
          y='#ffe066', yd='#d4a01a', k='#ff8ac0', s='#ffffff')


def tent(s, n, cx, y0, L, spread, f, fl, curl=1):
    for i in range(n):
        x0 = cx + (i - (n - 1) / 2) * spread
        pts = []
        for k in range(0, L + 1):
            pts.append((x0 + math.sin(k * .5 + f * 1.2 + i) * 1.1 + (k / L) ** 2 * (i - (n - 1) / 2) * curl * 2, y0 + k + fl))
        s.line(pts, 'b', ol=True, w=2)
        s.px([(int(pts[-1][0]), int(pts[-1][1]) - 1)], 'bl')


def orbs(s, n, cx, cy, r, f, sz=1.6):
    for i in range(n):
        a = f * .5 + i * 2 * math.pi / n
        s.ell(cx + math.cos(a) * r, cy + math.sin(a) * r * .45, sz, sz, 'c', ('cd', 'cl'))


def third_eye(s, x, y, fl, big=1.0):
    s.ell(x, y + fl, 1.8 * big, 1.4 * big, 'y', ('yd', None)); s.px([(int(x), int(y + fl))], 'e')


def s63(view, f):
    s = Spr(PO); fl = [0, -1, -2, -1][f]
    tent(s, 4, 16, 17, 9, 3, f, fl)
    s.ell(16, 12 + fl, 7, 7, 'b', ('bd', 'bl'))
    if view == 'front':
        third_eye(s, 16, 8, fl)
        eyes(s, 12 + fl, 12, 18, 'line'); s.px([(15, 15 + fl), (16, 15 + fl)], 'bd'); s.px([(11, 14 + fl), (20, 14 + fl)], 'k')
    elif view == 'side':
        third_eye(s, 20, 8, fl); eye_side(s, 20, 12 + fl, 'line')
    else:
        s.px([(13, 10 + fl), (18, 12 + fl), (15, 15 + fl)], 'bl')
    s.px([(4, 6 + (f % 2)), (27, 10 - (f % 2))], 'c')
    return s.outline()


def s64(view, f):
    s = Spr(PO); fl = [0, -1, -2, -1][f]
    orbs(s, 2, 16, 13 + fl, 13, f + 2)
    tent(s, 6, 16, 17, 10, 2.6, f, fl)
    s.ell(16, 11 + fl, 8, 7.6, 'b', ('bd', 'bl'))
    for (x, y) in ((11, 7), (21, 8), (19, 4)):
        s.px([(x, y + fl)], 's')
    if view == 'front':
        third_eye(s, 16, 6, fl, 1.2)
        eyes(s, 11 + fl, 12, 18, h=2); s.px([(15, 15 + fl), (16, 15 + fl)], 'bd')
    elif view == 'side':
        third_eye(s, 21, 6, fl); eye_side(s, 21, 10 + fl, h=2)
    return s.outline()


def s65(view, f):
    s = Spr(PO); fl = [0, -1, -2, -1][f]
    orbs(s, 3, 16, 14 + fl, 14, f, 2)
    for sd in (-1, 1):
        pts = [(16 + sd * (4 + k * .8), 8 - k * .9 + fl + math.sin(k + f) * .4) for k in range(7)]
        s.line(pts, 'b', ol=True, w=2); s.px([(int(pts[-1][0]), int(pts[-1][1]))], 'y')
    tent(s, 6, 16, 18, 11, 2.8, f, fl, 1.4)
    s.ell(16, 12 + fl, 9, 8, 'b', ('bd', 'bl'))
    s.ell(16, 4 + fl, 3, 2, 'b', ('bd', 'bl'))
    s.px([(16, 1 + fl), (15, 2 + fl), (17, 2 + fl)], 'y')
    if view == 'front':
        third_eye(s, 16, 7, fl, 1.4)
        eyes(s, 12 + fl, 11, 19, 'angry', h=2)
        for x in (13, 15, 17, 19):
            s.line([(x, 17 + fl), (x, 21 + fl)], 'bd')
    elif view == 'side':
        third_eye(s, 22, 7, fl, 1.2); eye_side(s, 22, 11 + fl, 'angry', h=2)
    return s.outline()


SPECIES = {53: (s53, PK2), 54: (s54, PL), 55: (s55, PL), 56: (s56, PP), 57: (s57, PP), 58: (s58, PQ), 59: (s59, PQ), 60: (s60, PC),
           61: (s61, PC), 62: (s62, PC), 63: (s63, PO), 64: (s64, PO), 65: (s65, PO)}
