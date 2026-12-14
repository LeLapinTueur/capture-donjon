"""Capture Donjon — outils/lot11.py : créatures 119 à 133.
Eau : baudroie géante. Eau → Eau/Psy : anémones (puis orbe psychique). Psy/Fée : fée-bulle de savon.
Insecte/Vol : libellule. Glace/Psy : esprit-flocon. Électrik : colibri d'orage. Feu : lanterne de papier.
Insecte : fourmilion. Normal : yack. Eau → Eau/Vol : poissons volants. Eau/Glace : baleine-banquise.
Normal : caméléon. Normal : loir (base de trois évolutions)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing
from lot10 import PA, lure, jaws


def s119(view, f):
    s = Spr(PA); fl = [0, -1, -1, 0][f]
    if view == 'side':
        s.poly([(4, 17 + fl), (0, 10 + fl), (0, 24 + fl)], 'f', ('fd', None))
        s.ell(14, 17 + fl, 11, 9, 'b', ('bd', 'bl'))
        jaws(s, 21, 21, 5, fl, 6)
        lure(s, 15, 8, 26, 3, fl, f, 2.2); lure(s, 12, 9, 6, 2, fl, f + 1, 1.4)
        eye_side(s, 18, 12 + fl, 'angry', h=2)
        for (x, y) in ((8, 14), (11, 20), (6, 20)):
            s.px([(x, y + fl)], 'l')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 11, 19 + fl, 3, 4, 'f', ('fd', None), rot=sd * .5)
        s.ell(16, 17 + fl, 11, 9.6, 'b', ('bd', 'bl'))
        lure(s, 14, 8, 9, 1, fl, f, 2.2); lure(s, 18, 8, 23, 2, fl, f + 1, 1.6)
        if view == 'front':
            jaws(s, 16, 21, 8, fl, 8); eyes(s, 12 + fl, 10, 20, 'angry', h=2)
        for (x, y) in ((7, 16), (25, 15), (8, 21)):
            s.px([(x, y + fl)], 'l')
    return s.outline()


# ===================== ANÉMONES =====================
PN = dict(o='#1a1020', e='#1a1020', w='#ffffff', b='#ff8a5a', bd='#c85a3a', bl='#ffc0a0', t='#ff5aa8', tl='#ffb0d8', c='#7af0ff',
          cl='#e8ffff', k='#ff9ab0', s='#e8d8c0')


def tentacle_crown(s, cx, y, n, L, spread, f, b):
    for i in range(n):
        a = -math.pi / 2 + (i - (n - 1) / 2) * spread
        pts = [(cx + math.cos(a) * k2 + math.sin(k2 * .6 + f + i) * .8, y + math.sin(a) * k2 * .9 + b) for k2 in range(0, L + 1)]
        s.line(pts, 't' if i % 2 else 'tl', ol=True)


def s120(view, f):
    s = Spr(PN); b = bob(f)
    s.ell(16, 28, 7, 1.8, 's', None)
    tentacle_crown(s, 16, 14, 7, 7, .38, f, b)
    s.rect(10, 15 + b, 21, 27, 'b', ('bd', 'bl'))
    s.ell(15.5, 15 + b, 5.6, 2, 'bd', None, ol=False)
    if view == 'front':
        eyes(s, 19 + b, 12, 18, h=2); s.px([(15, 23 + b), (16, 23 + b)], 'bd'); s.px([(11, 22 + b), (20, 22 + b)], 'k')
    elif view == 'side':
        eye_side(s, 18, 19 + b, h=2)
    for y in (22, 25):
        s.px([(11, y), (20, y)], 'bl')
    return s.outline()


def s121(view, f):
    s = Spr(PN); b = bob(f)
    s.ell(16, 28, 9, 2, 's', None)
    tentacle_crown(s, 16, 12, 11, 9, .3, f, b)
    s.ell(16, 7 + b - (f % 2), 2.6, 2.6, 'c', (None, 'cl'))
    for r in (5,):
        for i in range(10):
            a = i * .628 + f * .3
            s.px([(16 + math.cos(a) * r, 7 + math.sin(a) * r * .6 + b)], 'c')
    s.rect(9, 13 + b, 22, 27, 'b', ('bd', 'bl'))
    s.ell(15.5, 13 + b, 6.6, 2, 'bd', None, ol=False)
    if view == 'front':
        eyes(s, 17 + b, 11, 19, 'angry', h=2); s.px([(14, 22 + b), (15, 22 + b), (16, 22 + b), (17, 22 + b)], 'bd')
    elif view == 'side':
        eye_side(s, 19, 17 + b, 'angry', h=2)
    return s.outline()


# ===================== FÉE-BULLE =====================
PB = dict(o='#2a2040', e='#2a2040', w='#ffffff', b='#d8f0ff', bd='#a8c8f0', r='#ff9ad5', y='#ffe880', g='#a8f0c8', c='#a8c8ff',
          k='#ff9ab0', t='#c8a8ff')


def bubble(s, cx, cy, r, fl, rain=True):
    s.ell(cx, cy + fl, r, r, 'b', ('bd', 'w'), sh=(.6, .5))
    if rain:
        for i, col in enumerate(('r', 'y', 'g', 'c')):
            a0 = 3.4 + i * .35
            for k2 in range(5):
                a = a0 + k2 * .12
                s.px([(cx + math.cos(a) * (r - 1.5), cy + math.sin(a) * (r - 1.5) + fl)], col)


def s122(view, f):
    s = Spr(PB); fl = [0, -1, -2, -1][f]
    for i, (x, y, r) in enumerate(((5, 9, 1.6), (26, 12, 2), (24, 4, 1.2))):
        bubble(s, x, y - (f + i) % 3, r, 0, False)
    bubble(s, 16, 16, 9, fl)
    s.ell(12, 26 + fl, 1.6, 2.4, 'b', ('bd', None)); s.ell(20, 26 + fl, 1.6, 2.4, 'b', ('bd', None))
    for sd in (-1, 1):
        s.ell(16 + sd * 10, 12 + fl, 2.4, 3.4, 't', ('c', 'w'), rot=sd * .5)
    if view == 'front':
        eyes(s, 15 + fl, 12, 18, h=3); s.px([(15, 20 + fl), (16, 20 + fl)], 'r'); s.px([(10, 19 + fl), (21, 19 + fl)], 'k')
    elif view == 'side':
        eye_side(s, 20, 15 + fl, h=3)
    s.line([(24, 20 + fl), (28, 16 + fl)], 'bd'); s.px([(28, 15 + fl), (29, 16 + fl), (28, 17 + fl), (27, 16 + fl)], 'y')
    return s.outline()


# ===================== LIBELLULE =====================
PD = dict(o='#0e1420', e='#0e1420', w='#ffffff', b='#2ab0c8', bd='#1a7a90', bl='#8ae8f8', g='#d8f0ff', gd='#a8c8e8', y='#7ae060',
          yd='#3a9a30', k='#ff9ab0', l='#1a3a4a')


def s123(view, f):
    s = Spr(PD); fl = [0, -1, -1, 0][f]; fw = f % 2
    if view == 'side':
        for i in range(2):
            s.ell(15 - i * 5, 8 - fw * 2 + fl, 6, 2.2, 'g', ('gd', None), rot=-.5 + i * .2)
        for i in range(7):
            s.ell(12 - i * 1.6, 16 + i * .6 + fl, 1.8, 1.6, 'b' if i % 2 else 'bd', ('bd', 'bl'), ol=(i == 6))
        s.ell(17, 15 + fl, 3, 2.6, 'b', ('bd', 'bl'))
        s.ell(21, 14 + fl, 2.6, 2.6, 'y', ('yd', 'w'))
        for x in (16, 18):
            s.line([(x, 17 + fl), (x + 1, 21 + fl)], 'l')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 8, 11 - fw + fl, 7, 2.4, 'g', ('gd', None), rot=sd * (-.25 - fw * .15))
            s.ell(16 + sd * 7, 16 + fw + fl, 6, 2, 'g', ('gd', None), rot=sd * .25)
        for i in range(6):
            s.ell(16, 18 + i * 1.8 + fl, 1.6, 1.2, 'b' if i % 2 else 'bd', ('bd', 'bl'), ol=(i == 5))
        s.ell(16, 13 + fl, 2.6, 3, 'b', ('bd', 'bl'))
        if view == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 2.6, 8.5 + fl, 2.4, 2.4, 'y', ('yd', 'w'))
            s.px([(15, 10 + fl), (16, 10 + fl)], 'l')
        else:
            s.ell(16, 9 + fl, 3, 2.4, 'b', ('bd', None))
    return s.outline()


# ===================== ESPRIT-FLOCON =====================
PS = dict(o='#14182a', e='#14182a', w='#ffffff', i='#c8f0ff', id='#7ac8f0', il='#ffffff', c='#ff8ae0', b='#e8f8ff', k='#ff9ab0')


def flake(s, cx, cy, R, fl, rot=0):
    for i in range(6):
        a = rot + i * math.pi / 3
        x1, y1 = cx + math.cos(a) * R, cy + math.sin(a) * R + fl
        s.line([(cx, cy + fl), (x1, y1)], 'i', ol=True, w=1)
        for t in (.5, .75):
            bx, by = cx + math.cos(a) * R * t, cy + math.sin(a) * R * t + fl
            for d in (-1, 1):
                s.line([(bx, by), (bx + math.cos(a + d * .9) * 2.4, by + math.sin(a + d * .9) * 2.4)], 'id')
        s.px([(x1, y1)], 'il')


def s124(view, f):
    s = Spr(PS); fl = [0, -1, -2, -1][f]
    flake(s, 16, 15, 12, fl, f * .08)
    s.ell(16, 15 + fl, 5.6, 5.4, 'b', ('id', 'il'))
    if view == 'front':
        eyes(s, 14 + fl, 13, 17, h=2); s.px([(15, 18 + fl), (16, 18 + fl)], 'id'); s.px([(12, 17 + fl), (19, 17 + fl)], 'k')
        s.px([(16, 11 + fl)], 'c')
    elif view == 'side':
        eye_side(s, 18, 14 + fl, h=2)
    else:
        s.px([(16, 15 + fl), (15, 14 + fl), (17, 16 + fl)], 'c')
    return s.outline()


# ===================== COLIBRI D'ORAGE =====================
PH = dict(o='#0e1a14', e='#0e1a14', w='#ffffff', b='#4ae0a0', bd='#2a9a6a', bl='#a0f8d0', y='#ffd84a', c='#7af0ff', cl='#e8ffff',
          g='#ff5a8a', n='#3a3440', k='#ff9ab0')


def s125(view, f):
    s = Spr(PH); fl = [0, -1, 0, 1][f]
    blur = f % 2
    if view == 'side':
        s.poly([(8, 18 + fl), (1, 22 + fl), (3, 18 + fl), (1, 14 + fl)], 'bd', ('o', None))
        s.ell(13, 17 + fl, 5.6, 4.4, 'b', ('bd', 'bl'))
        s.ell(13, 10 - blur * 2 + fl, 6, 2 + blur, 'cl' if blur else 'c', ('c', None), rot=-.4)
        s.ell(18, 13 + fl, 3.4, 3.2, 'b', ('bd', 'bl')); s.ell(17, 16 + fl, 2, 1.4, 'g', None, ol=False)
        s.line([(21, 13 + fl), (29, 14 + fl)], 'n'); eye_side(s, 18, 12 + fl, h=2)
        s.line([(3, 22 + fl), (5, 25 + fl), (3, 27 + fl)], 'y')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 8, 12 - blur + fl, 6, 2 + blur, 'cl' if blur else 'c', ('c', None), rot=sd * (-.3 - blur * .2))
        s.poly([(14, 22 + fl), (16, 29 + fl), (18, 22 + fl)], 'bd', ('o', None))
        s.ell(16, 18 + fl, 4.6, 5, 'b', ('bd', 'bl')); s.ell(16, 19 + fl, 2.4, 2, 'g', None, ol=False)
        s.ell(16, 11 + fl, 3.6, 3.4, 'b', ('bd', 'bl'))
        if view == 'front':
            s.line([(16, 13 + fl), (16, 17 + fl)], 'n'); eyes(s, 10 + fl, 13, 17, h=2)
        s.line([(22, 25 + fl), (24, 27 + fl), (22, 29 + fl)], 'y') if blur else s.line([(9, 25 + fl), (7, 27 + fl), (9, 29 + fl)], 'y')
    return s.outline()


# ===================== LANTERNE DE PAPIER =====================
PL = dict(o='#1e1014', e='#1e1014', w='#ffffff', r='#e84a3a', rd='#a82a2a', rl='#ff8a6a', g='#ffd84a', gd='#c89a1a', f='#ffd84a',
          fl='#fff4b0', k='#ff9ab0', s='#ffe0c8')


def s126(view, f):
    s = Spr(PL); fl = [0, -1, -2, -1][f]
    s.line([(16, 25 + fl), (16 + [0, 1, 0, -1][f], 30)], 'g')
    s.ell(16, 16 + fl, 9, 9, 'r', ('rd', 'rl'))
    for x in (10, 13, 16, 19, 22):
        s.line([(x, 8 + fl), (x, 24 + fl)], 'rd')
    s.ell(16, 16 + fl, 4.4, 5, 'fl' if f % 2 else 'f', None, ol=False)
    s.rect(11, 5 + fl, 20, 7 + fl, 'g', ('gd', None)); s.rect(11, 24 + fl, 20, 26 + fl, 'g', ('gd', None))
    s.line([(16, 1 + fl), (16, 4 + fl)], 'gd')
    if view == 'front':
        for sd in (-1, 1):
            x = int(16 + sd * 2.6 - (1 if sd < 0 else 0))
            s.rect(x, 14 + fl, x + 1, 15 + fl, 'e', ol=False)
        s.px([(15, 18 + fl), (16, 18 + fl)], 'e'); s.px([(11, 17 + fl), (20, 17 + fl)], 'k')
    elif view == 'side':
        s.rect(19, 14 + fl, 20, 15 + fl, 'e', ol=False)
    for sd in (-1, 1):
        s.ell(16 + sd * 11, 13 + fl + (f % 2), 1, 1.6, 'f', None)
    return s.outline()


# ===================== FOURMILION =====================
PF = dict(o='#1a140e', e='#1a140e', w='#ffffff', b='#c8a060', bd='#8a6a3a', bl='#e8c890', m='#4a3a30', s='#e0c080', sd='#b8984a',
          k='#ff9ab0', h='#f0e0c0')


def mandibles(s, cx, y, L, b, f):
    op = 1 if f in (1, 2) else 0
    for sd in (-1, 1):
        pts = [(cx + sd * 2, y + b), (cx + sd * (4 + op), y - L * .6 + b), (cx + sd * (2 - op), y - L + b)]
        s.line(pts, 'm', ol=True, w=2)
        s.px([(cx + sd * (3 + op), y - L * .5 + b)], 'h')


def s127(view, f):
    s = Spr(PF); b = bob(f)
    s.ell(16, 27, 14, 3.4, 's', ('sd', None))
    for i in range(3):
        for sd in (-1, 1):
            s.line([(16 + sd * 6, 21 + i * 2), (16 + sd * (10 + i), 24 + i - lift(f, sd * (1 if i % 2 else -1)))], 'bd')
    if view == 'side':
        s.ell(12, 20 + b, 7.6, 6.4, 'b', ('bd', 'bl'))
        s.ell(20, 17 + b, 4, 3.6, 'b', ('bd', 'bl'))
        s.line([(22, 15 + b), (28, 10 + b), (26, 8 + b)], 'm', ol=True, w=2)
        eye_side(s, 20, 15 + b, 'angry', h=2)
        for (x, y) in ((8, 16), (11, 15), (14, 17)):
            s.px([(x, y + b), (x, y - 1 + b)], 'h')
    else:
        s.ell(16, 20 + b, 8, 6.4, 'b', ('bd', 'bl'))
        for (x, y) in ((10, 16), (13, 15), (19, 15), (22, 16)):
            s.px([(x, y + b), (x, y - 1 + b)], 'h')
        if view == 'front':
            mandibles(s, 16, 16, 10, b, f)
            eyes(s, 17 + b, 12, 18, 'angry', h=2)
    return s.outline()


# ===================== YACK =====================
PY = dict(o='#1a120e', e='#1a120e', w='#ffffff', b='#6a5444', bd='#4a3830', bl='#9a8070', h='#e8dcc0', hd='#b8a890', c='#3a2a22',
          y='#ffd84a', yd='#c89a1a', k='#ff9ab0', n='#8a6a5a', r='#c84a3a')


def shag(s, x0, x1, y, b):
    for x in range(int(x0), int(x1) + 1, 2):
        s.line([(x, y + b), (x + .5, y + 3 + b + (x % 3) * .5)], 'b', ol=True)


def s128(view, f):
    s = Spr(PY); b = bob(f)
    if view == 'side':
        for x, dx in ((6, swing(f)), (10, -swing(f)), (17, swing(f)), (21, -swing(f))):
            s.rect(x + dx, 23, x + 1 + dx, 28, 'c')
        s.ell(13, 17 + b, 10, 7, 'b', ('bd', 'bl')); shag(s, 4, 22, 21, b)
        s.ell(13, 12 + b, 6, 3, 'bl', None, ol=False)
        s.ell(24, 15 + b, 4.4, 4.4, 'b', ('bd', 'bl')); s.ell(27, 17 + b, 2.4, 2, 'c', None)
        s.line([(23, 11 + b), (20, 9 + b), (21, 5 + b)], 'h', ol=True, w=2)
        s.rect(21, 19 + b, 23, 21 + b, 'y', ('yd', None)); eye_side(s, 25, 13 + b, h=2)
    else:
        for x in (8, 11, 20, 23):
            s.rect(x, 23, x + 1, 28 - lift(f, -1 if x < 16 else 1), 'c')
        s.ell(16, 17 + b, 11, 7, 'b', ('bd', 'bl')); shag(s, 5, 27, 21, b)
        for sd in (-1, 1):
            s.line([(16 + sd * 4, 9 + b), (16 + sd * 9, 7 + b), (16 + sd * 10, 2 + b)], 'h', ol=True, w=2)
        s.ell(16, 12 + b, 5.4, 5, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 15 + b, 3, 2.2, 'c', None, ol=False); s.px([(15, 15 + b), (17, 15 + b)], 'n')
            s.rect(11, 9 + b, 20, 10 + b, 'b', ('bd', None), ol=False)
            eyes(s, 11 + b, 12, 18, 'dot')
            s.rect(15, 18 + b, 17, 20 + b, 'y', ('yd', None)); s.rect(11, 17 + b, 20, 17 + b, 'r', None, ol=False)
    return s.outline()


# ===================== POISSONS VOLANTS =====================
PV = dict(o='#101828', e='#101828', w='#ffffff', b='#5a9ae0', bd='#2a5aa8', bl='#a8d0ff', s='#e0ecf8', f='#ff9a5a', fd='#c8643a',
          fl='#ffc8a0', k='#ff9ab0', u='#e8fbff')


def wingfin(s, x, y, sd, L, fl, f, up=0):
    tip = (x + sd * L, y - 3 - up + fl)
    s.poly([(x, y + fl), tip, (x + sd * L * .8, y + 2 + fl), (x + sd * 2, y + 3 + fl)], 'f', ('fd', 'fl'))
    for k2 in range(1, 3):
        s.line([(x, y + fl), (x + sd * L * k2 / 3, y - (3 + up) * k2 / 3 + 1 + fl)], 'fd')


def s129(view, f):
    s = Spr(PV); fl = [0, -2, -3, -2][f]; up = [0, 2, 3, 2][f]
    if view == 'side':
        s.poly([(6, 18 + fl), (1, 13 + fl), (3, 18 + fl), (1, 23 + fl)], 'b', ('bd', 'bl'))
        s.ell(14, 18 + fl, 8, 4.4, 'b', ('bd', 'bl')); s.ell(15, 20 + fl, 6, 2, 's', None, ol=False)
        wingfin(s, 13, 17, -1, 9, fl, f, up)
        s.px([(22, 19 + fl), (21, 20 + fl)], 'e'); eye_side(s, 18, 16 + fl, h=2)
    else:
        for sd in (-1, 1):
            wingfin(s, 16 + sd * 4, 16, sd, 11, fl, f, up)
        s.ell(16, 18 + fl, 5, 5, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 20 + fl, 3.4, 2.4, 's', None, ol=False)
            eyes(s, 15 + fl, 12, 18, h=3); s.ell(16, 21 + fl, 1.4, 1.2, 'o', None, ol=False)
        else:
            s.poly([(16, 22 + fl), (12, 28 + fl), (20, 28 + fl)], 'b', ('bd', 'bl'))
    s.ell(4, 27, 1, 1, 'u', None); s.ell(27, 26 - (f % 2), 1, 1, 'u', None)
    return s.outline()


def s130(view, f):
    s = Spr(PV); fl = [0, -2, -3, -2][f]; up = [0, 2, 4, 2][f]
    if view == 'side':
        s.poly([(5, 17 + fl), (0, 9 + fl), (2, 17 + fl), (0, 25 + fl)], 'b', ('bd', 'bl'))
        s.ell(15, 17 + fl, 10, 5.6, 'b', ('bd', 'bl')); s.ell(16, 20 + fl, 8, 2.4, 's', None, ol=False)
        wingfin(s, 14, 15, -1, 13, fl, f, up)
        s.poly([(14, 12 + fl), (19, 4 + fl), (21, 12 + fl)], 'f', ('fd', 'fl'))
        s.line([(23, 18 + fl), (26, 19 + fl)], 'o'); eye_side(s, 20, 14 + fl, 'angry', h=2)
    else:
        for sd in (-1, 1):
            wingfin(s, 16 + sd * 5, 15, sd, 15, fl, f, up)
        s.poly([(14, 11 + fl), (16, 3 + fl), (18, 11 + fl)], 'f', ('fd', 'fl'))
        s.ell(16, 17 + fl, 6.6, 6.6, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 20 + fl, 4.4, 3, 's', None, ol=False)
            eyes(s, 14 + fl, 12, 18, 'angry', h=2); s.line([(14, 21 + fl), (18, 21 + fl)], 'o')
        else:
            s.poly([(16, 22 + fl), (11, 30), (21, 30)], 'b', ('bd', 'bl'))
    return s.outline()


# ===================== BALEINE-BANQUISE =====================
PW = dict(o='#101428', e='#101428', w='#ffffff', b='#4a6ab0', bd='#2a3a78', bl='#8aa8e0', c='#d8e4f4', i='#e8f8ff', id='#a8d8f0',
          k='#ff9ab0', u='#7ad0ff')


def iceberg(s, pts, fl):
    s.poly([(x, y + fl) for (x, y) in pts], 'i', ('id', 'w'), sh=(.4, .3))


def s131(view, f):
    s = Spr(PW); fl = [0, 1, 1, 0][f]
    if view == 'side':
        s.poly([(4, 20 + fl), (0, 14 + fl), (2, 20 + fl), (0, 26 + fl)], 'b', ('bd', 'bl'))
        s.ell(15, 20 + fl, 12, 7, 'b', ('bd', 'bl')); s.ell(16, 24 + fl, 9, 3, 'c', None, ol=False)
        for x in range(8, 26, 3):
            s.line([(x, 22 + fl), (x, 26 + fl)], 'bl')
        iceberg(s, [(7, 14), (10, 7), (13, 9), (16, 4), (20, 9), (23, 14)], fl)
        s.ell(15, 27 + fl, 3.6, 1.6, 'bd', None, rot=.4)
        eye_side(s, 22, 18 + fl, h=2); s.line([(23, 22 + fl), (27, 21 + fl)], 'bd')
        if f % 2 == 0:
            s.px([(27, 10), (28, 8), (26, 8)], 'u')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 12, 23 + fl, 3.6, 1.8, 'bd', ('o', None), rot=sd * .5)
        s.ell(16, 20 + fl, 12, 8, 'b', ('bd', 'bl'))
        iceberg(s, [(6, 15), (9, 8), (13, 10), (16, 3), (20, 9), (24, 7), (26, 15)], fl)
        if view == 'front':
            s.ell(16, 24 + fl, 8, 3.6, 'c', None, ol=False)
            eyes(s, 18 + fl, 10, 20, h=2); s.line([(12, 22 + fl), (20, 22 + fl)], 'bd'); s.px([(8, 21 + fl), (23, 21 + fl)], 'k')
    return s.outline()


# ===================== CAMÉLÉON =====================
PC = dict(o='#141e10', e='#141e10', w='#ffffff', b='#7ad05a', bd='#4a9a3a', bl='#b8f08a', p='#ff8ad0', y='#ffd84a', u='#7ab0ff',
          r='#8a5a3a', rd='#5a3a22', k='#ff9ab0', g='#c8a06a')


def s132(view, f):
    s = Spr(PC); b = bob(f)
    s.line([(1, 27), (31, 26)], 'r', ol=True, w=2)
    patch = [('p', 'y', 'u'), ('y', 'u', 'p'), ('u', 'p', 'y'), ('y', 'u', 'p')][f]
    if view == 'side':
        for x, dx in ((10, swing(f)), (19, -swing(f))):
            s.line([(x, 21 + b), (x + dx, 25)], 'bd')
        s.ell(6, 20 + b, 3, 3, 'b', ('bd', 'bl')); s.ell(6, 20 + b, 1.4, 1.4, 'bd', None, ol=False)
        s.line([(8, 18 + b), (9, 19 + b)], 'b', ol=True, w=2)
        s.ell(15, 17 + b, 7, 4.6, 'b', ('bd', 'bl'))
        s.poly([(10, 13 + b), (15, 11 + b), (20, 13 + b)], 'b', ('bd', 'bl'))
        for i, c in enumerate(patch):
            s.ell(12 + i * 3, 17 + b, 1.2, 1.2, c, None, ol=False)
        s.ell(23, 15 + b, 4, 3.4, 'b', ('bd', 'bl')); s.poly([(20, 12 + b), (24, 9 + b), (23, 13 + b)], 'b', ('bd', 'bl'))
        s.ell(23, 14 + b, 1.8, 1.8, 'bl', ('b', None)); s.px([(24 if f % 2 else 23, 14 + b)], 'e')
        s.line([(25, 17 + b), (27, 17 + b)], 'bd')
    else:
        for sd in (-1, 1):
            s.line([(16 + sd * 4, 20 + b), (16 + sd * 6, 25)], 'bd')
        if view == 'back':
            s.ell(16, 24, 2.4, 2.4, 'b', ('bd', 'bl'))
        s.ell(16, 18 + b, 6, 5, 'b', ('bd', 'bl'))
        for i, c in enumerate(patch):
            s.ell(13 + i * 3, 19 + b, 1.2, 1.2, c, None, ol=False)
        s.ell(16, 11 + b, 4.4, 3.6, 'b', ('bd', 'bl')); s.poly([(13, 9 + b), (16, 4 + b), (19, 9 + b)], 'b', ('bd', 'bl'))
        if view == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 4, 11 + b, 1.8, 1.8, 'bl', ('b', None))
            s.px([(11 + (f % 2), 11 + b), (20 + (f % 2), 11 + b)], 'e'); s.line([(14, 13 + b), (17, 13 + b)], 'bd')
    return s.outline()


# ===================== LOIR =====================
PDL = dict(o='#1a120e', e='#1a120e', w='#ffffff', b='#c8a888', bd='#8a6a52', bl='#ecd8c0', c='#f8ecdc', k='#ff9ab0', n='#3a2420',
          p='#ffb8c8')


def big_tail(s, cx, cy, rx, ry, b, rot=.3):
    s.ell(cx, cy + b, rx, ry, 'b', ('bd', 'bl'), rot=rot)
    s.ell(cx - 1, cy - 1 + b, rx * .5, ry * .5, 'bl', None, ol=False, rot=rot)


def s133(view, f):
    s = Spr(PDL); b = bob(f)
    if view == 'side':
        s.rect(12 + swing(f), 26, 13 + swing(f), 28, 'bd'); s.rect(17 - swing(f), 26, 18 - swing(f), 28, 'bd')
        big_tail(s, 7, 16, 5, 8, b, -.3)
        s.ell(15, 22 + b, 6, 5, 'b', ('bd', 'bl')); s.ell(16, 23 + b, 3, 3, 'c', None, ol=False)
        s.ell(19, 15 + b, 4.6, 4.2, 'b', ('bd', 'bl')); s.ell(18, 10 + b, 3, 3, 'b', ('bd', 'p'))
        s.px([(23, 16 + b)], 'n'); eye_side(s, 20, 13 + b, h=3)
    else:
        s.rect(12, 26, 13, 28 - lift(f, -1), 'bd'); s.rect(18, 26, 19, 28 - lift(f, 1), 'bd')
        if view == 'front':
            big_tail(s, 24, 15, 5, 8, b, .3)
        s.ell(16, 22 + b, 6, 5.4, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 5, 9 + b, 3.4, 3.4, 'b', ('bd', 'p'))
        s.ell(16, 14 + b, 5.6, 4.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 23 + b, 3.4, 3.4, 'c', None, ol=False)
            eyes(s, 12 + b, 12, 18, h=3); s.px([(15, 16 + b), (16, 16 + b)], 'n'); s.px([(11, 16 + b), (20, 16 + b)], 'k')
        else:
            big_tail(s, 16, 18, 5.6, 8, b, 0)
    return s.outline()


SPECIES = {119: (s119, PA), 120: (s120, PN), 121: (s121, PN), 122: (s122, PB), 123: (s123, PD), 124: (s124, PS), 125: (s125, PH),
           126: (s126, PL), 127: (s127, PF), 128: (s128, PY), 129: (s129, PV), 130: (s130, PV), 131: (s131, PW), 132: (s132, PC), 133: (s133, PDL)}
