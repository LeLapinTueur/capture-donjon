"""Capture Donjon — outils/lot8.py : créatures 79 à 91.
Eau/Psy : nautiles méditatifs. Électrik/Acier : ampoules-araignées puis lustre.
Normal/Vol : calao (bec à casque rouge) ; géocoucous coureurs (huppe, longue queue).
Eau → Eau/Glace : narvals. Poison : sangsues. Eau → Eau/Glace : oursins puis oursin de glace."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== NAUTILES =====================
PN = dict(o='#141a2e', e='#141a2e', w='#ffffff', s='#f0e0c8', sd='#c8a888', sl='#fffaf0', t='#c86a4a', b='#8a7ad8', bd='#5a4aa8',
          bl='#c0b8f8', c='#ff8ae0', cl='#ffd0f4', k='#ff9ab0')


def nshell(s, cx, cy, r, fl, stripes=5):
    s.ell(cx, cy + fl, r, r, 's', ('sd', 'sl'))
    for i in range(stripes):
        a = -2.4 + i * .55
        s.line([(cx + math.cos(a) * r * .35, cy + math.sin(a) * r * .35 + fl), (cx + math.cos(a) * (r - .5), cy + math.sin(a) * (r - .5) + fl)], 't')
    pts = [(cx + math.cos(t * 7) * r * (.5 - t * .4), cy + math.sin(t * 7) * r * (.5 - t * .4) + fl) for t in [i / 20 for i in range(21)]]
    s.line(pts, 'sd')


def ntent(s, xs, y0, L, f, fl):
    for i, x in enumerate(xs):
        s.line([(x, y0 + fl), (x + math.sin(f + i) * 1.2, y0 + L * .6 + fl), (x + (i - len(xs) / 2) * .8, y0 + L + fl)], 'b', ol=True)


def s79(view, f):
    s = Spr(PN); fl = [0, -1, -2, -1][f]
    if view == 'side':
        nshell(s, 12, 15, 8, fl)
        s.ell(20, 18 + fl, 4.4, 3.6, 'b', ('bd', 'bl'))
        ntent(s, [20, 22, 24], 20, 7, f, fl)
        eye_side(s, 21, 16 + fl, 'line')
    else:
        ntent(s, [11, 14, 18, 21], 20, 8, f, fl)
        nshell(s, 16, 13, 8.6, fl)
        if view == 'front':
            s.ell(16, 20 + fl, 6, 3.4, 'b', ('bd', 'bl'))
            eyes(s, 18 + fl, 12, 18, 'line'); s.px([(16, 14 + fl)], 'c'); s.px([(15, 13 + fl), (17, 13 + fl)], 'cl')
    s.px([(4, 8 - (f % 2)), (27, 6 + (f % 2))], 'c')
    return s.outline()


def s80(view, f):
    s = Spr(PN); fl = [0, -1, -2, -1][f]
    for i in range(2):
        a = f * .6 + i * math.pi
        s.ell(16 + math.cos(a) * 13, 14 + math.sin(a) * 4 + fl, 1.8, 1.8, 'c', (None, 'cl'))
    if view == 'side':
        nshell(s, 11, 13, 9.6, fl, 7)
        for i in range(4):
            s.poly([(6 + i * 3, 5 + fl), (7 + i * 3, 1 + fl), (8 + i * 3, 5 + fl)], 's', ('sd', None))
        s.ell(21, 17 + fl, 5, 4.4, 'b', ('bd', 'bl'))
        ntent(s, [19, 21, 23, 25], 20, 8, f, fl)
        eye_side(s, 22, 15 + fl, 'line')
    else:
        ntent(s, [9, 12, 15, 18, 21, 24], 20, 9, f, fl)
        nshell(s, 16, 12, 10, fl, 7)
        for i in range(5):
            s.poly([(9 + i * 3.5, 4 + fl), (10 + i * 3.5, 0 + fl), (11 + i * 3.5, 4 + fl)], 's', ('sd', None))
        if view == 'front':
            s.ell(16, 20 + fl, 7, 3.6, 'b', ('bd', 'bl'))
            eyes(s, 18 + fl, 12, 18, 'line'); s.ell(16, 12 + fl, 1.6, 1.6, 'c', (None, 'cl'))
    return s.outline()


# ===================== AMPOULES-ARAIGNÉES =====================
PB = dict(o='#141418', e='#141418', w='#ffffff', g='#fff6c0', gd='#e8d070', gl='#ffffff', f='#ff9a3a', m='#8a8a9a', md='#5a5a6a',
          ml='#c8c8d8', c='#7af0ff', cl='#e8ffff', k='#ff9ab0')


def bulb(s, cx, cy, r, b, face=True, f=0, angry=False):
    s.ell(cx, cy + b, r, r * 1.05, 'g', ('gd', 'gl'), sh=(.55, .3))
    for i in range(3):
        y = cy + r * .9 + i * 1.6 + b
        s.rect(cx - r * .55, y, cx + r * .55 - 1, y + 1, 'm' if i % 2 == 0 else 'md', None)
    if face:
        s.line([(cx - 2, cy + b), (cx - 1, cy - 2 + b), (cx, cy + b), (cx + 1, cy - 2 + b), (cx + 2, cy + b)], 'f')
        s.px([(cx - 3, cy - 2 + b), (cx + 3, cy - 2 + b)] if not angry else [(cx - 3, cy - 3 + b), (cx + 3, cy - 3 + b)], 'e')
    if f % 2 == 0:
        s.px([(cx - r - 1, cy - r + b), (cx + r + 1, cy - r + 1 + b)], 'c')


def metal_legs(s, f, cx, y0, span, b):
    for i, sd in enumerate((-1, -1, 1, 1)):
        x1 = cx + sd * (span + (i % 2) * 2); y1 = 28 - lift(f, sd if i % 2 else -sd)
        s.line([(cx + sd * 2, y0 + b), (cx + sd * (span * .7), y0 - 3 + b), (x1, y1)], 'md')


def s81(view, f):
    s = Spr(PB); b = bob(f)
    if view == 'side':
        for x, dx in ((10, swing(f)), (14, -swing(f)), (18, swing(f)), (22, -swing(f))):
            s.line([(16, 22 + b), (x, 19 + b), (x + dx, 28)], 'md')
    else:
        metal_legs(s, f, 16, 23, 9, b)
    bulb(s, 16, 13, 7, b, face=(view != 'back'), f=f)
    return s.outline()


def s82(view, f):
    s = Spr(PB); b = bob(f)
    metal_legs(s, f, 16, 24, 11, b)
    s.line([(5, 14 + b), (16, 20 + b), (27, 14 + b)], 'm', ol=True, w=2)
    s.rect(15, 18 + b, 17, 25 + b, 'm', ('md', 'ml'))
    for x in (5, 27):
        bulb(s, x, 9, 3.8, b, face=False, f=f + 1)
    bulb(s, 16, 9, 6.6, b, face=(view != 'back'), f=f, angry=True)
    if f % 2:
        s.line([(10, 7 + b), (8, 4 + b), (10, 3 + b)], 'c'); s.line([(22, 7 + b), (24, 4 + b), (22, 3 + b)], 'c')
    return s.outline()


# ===================== CALAO =====================
PH = dict(o='#141218', e='#141218', w='#ffffff', b='#3a3440', bd='#24202a', bl='#5a5464', c='#f4ecd8', cd='#d0c4a8', y='#ffd84a',
          yd='#e8962a', r='#e84a3a', rd='#a82a2a', t='#8a6a5a', k='#ff9ab0')


def s83(view, f):
    s = Spr(PH); b = bob(f)
    if view == 'side':
        s.rect(13 + swing(f), 25, 13 + swing(f), 28, 't'); s.rect(17 - swing(f), 25, 17 - swing(f), 28, 't')
        s.poly([(9, 20 + b), (1, 23 + b), (2, 26 + b), (10, 24 + b)], 'b', ('bd', 'bl'))
        s.ell(15, 19 + b, 6.6, 6.4, 'b', ('bd', 'bl')); s.ell(16, 21 + b, 3.6, 3.6, 'c', ('cd', None), ol=False)
        s.ell(12, 18 + b, 4, 4.6, 'bd', ('o', None), rot=.3)
        s.ell(19, 11 + b, 4, 3.8, 'b', ('bd', 'bl'))
        s.poly([(21, 10 + b), (30, 13 + b), (29, 15 + b), (22, 14 + b)], 'y', ('yd', None))
        s.poly([(21, 9 + b), (27, 8 + b), (28, 10 + b), (22, 11 + b)], 'r', ('rd', None))
        eye_side(s, 19, 10 + b, h=2)
    else:
        s.rect(13, 25, 13, 28 - lift(f, -1), 't'); s.rect(18, 25, 18, 28 - lift(f, 1), 't')
        for sd in (-1, 1):
            s.ell(16 + sd * 6.6, 20 + b, 2.6, 4.6, 'bd', ('o', None), rot=sd * .2)
        s.ell(16, 19 + b, 6.6, 6.6, 'b', ('bd', 'bl'))
        s.ell(16, 11 + b, 4.6, 4.2, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 21 + b, 4, 4, 'c', ('cd', None), ol=False)
            s.poly([(14, 12 + b), (18, 12 + b), (17, 19 + b), (15, 19 + b)], 'y', ('yd', None))
            s.poly([(14, 11 + b), (18, 11 + b), (17, 5 + b), (15, 5 + b)], 'r', ('rd', None))
            eyes(s, 10 + b, 12, 18, 'dot')
        else:
            s.poly([(13, 22 + b), (16, 30), (19, 22 + b)], 'b', ('bd', 'bl'))
    return s.outline()


# ===================== GÉOCOUCOUS =====================
PR = dict(o='#1a120c', e='#1a120c', w='#ffffff', b='#a8845a', bd='#6a5034', bl='#d8b88a', s='#3a2a20', c='#f0e0c8', y='#4a4048',
          l='#c8a06a', u='#4aa0e0', r='#e85a3a', k='#ff9ab0')


def runner_legs(s, f, x, y0, view):
    if view == 'side':
        ph = [0, 1, 0, -1][f]
        s.line([(x, y0), (x + 2 + ph * 2, 28)], 'l'); s.line([(x + 1, y0), (x - 1 - ph * 2, 28)], 'l')
    else:
        s.line([(x - 2, y0), (x - 3, 28 - lift(f, -1))], 'l'); s.line([(x + 2, y0), (x + 3, 28 - lift(f, 1))], 'l')


def crest(s, x, y, b, n, L, col='bd'):
    for i in range(n):
        s.line([(x, y + b), (x - 2 - i * 1.4, y - L + i + b)], col)


def s84(view, f):
    s = Spr(PR); b = bob(f)
    if view == 'side':
        runner_legs(s, f, 15, 23, view)
        s.poly([(10, 18 + b), (1, 12 + b), (2, 15 + b), (10, 21 + b)], 'b', ('bd', 'bl'))
        s.ell(15, 19 + b, 6, 4.6, 'b', ('bd', 'bl'))
        for (x, y) in ((12, 17), (15, 16), (14, 20)):
            s.px([(x, y + b)], 's')
        s.ell(21, 13 + b, 3.6, 3.4, 'b', ('bd', 'bl')); crest(s, 20, 10, b, 3, 4)
        s.poly([(23, 13 + b), (29, 14 + b), (23, 15 + b)], 'y')
        s.px([(21, 12 + b), (22, 12 + b)], 'u'); s.px([(22, 12 + b)], 'e')
    else:
        runner_legs(s, f, 16, 23, view)
        if view == 'back':
            s.poly([(14, 20 + b), (16, 30), (18, 20 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 19 + b, 5.4, 5, 'b', ('bd', 'bl'))
        s.ell(16, 12 + b, 3.8, 3.6, 'b', ('bd', 'bl')); crest(s, 17, 9, b, 3, 4)
        if view == 'front':
            s.ell(16, 20 + b, 3, 3.4, 'c', None, ol=False)
            s.poly([(15, 13 + b), (17, 13 + b), (16, 17 + b)], 'y')
            eyes(s, 11 + b, 13, 17, 'dot'); s.px([(12, 11 + b), (19, 11 + b)], 'u')
    return s.outline()


def s85(view, f):
    s = Spr(PR); b = bob(f)
    lines = f % 2
    if view == 'side':
        runner_legs(s, f, 14, 22, view)
        s.poly([(10, 16 + b), (0, 6 + b), (1, 10 + b), (0, 14 + b), (10, 20 + b)], 'b', ('bd', 'bl'))
        s.ell(15, 17 + b, 7, 5.4, 'b', ('bd', 'bl'))
        for (x, y) in ((11, 15), (14, 14), (17, 16), (12, 19)):
            s.px([(x, y + b)], 's')
        s.ell(22, 10 + b, 4, 3.8, 'b', ('bd', 'bl')); crest(s, 21, 7, b, 4, 6, 'r')
        s.poly([(24, 10 + b), (31, 11 + b), (24, 12 + b)], 'y')
        s.px([(22, 9 + b), (23, 9 + b)], 'u'); s.px([(23, 9 + b)], 'e')
        if lines:
            for y in (14, 18, 22):
                s.line([(1, y), (5, y)], 'w')
    else:
        runner_legs(s, f, 16, 22, view)
        s.poly([(14, 19 + b), (11, 31), (16, 27), (21, 31), (18, 19 + b)], 'b', ('bd', 'bl')) if view == 'back' else None
        s.ell(16, 17 + b, 6.4, 6, 'b', ('bd', 'bl'))
        s.ell(16, 9 + b, 4.2, 4, 'b', ('bd', 'bl')); crest(s, 17, 6, b, 4, 6, 'r')
        if view == 'front':
            s.ell(16, 18 + b, 3.6, 4, 'c', None, ol=False)
            s.poly([(15, 10 + b), (17, 10 + b), (16, 15 + b)], 'y')
            eyes(s, 8 + b, 13, 17, 'angry', h=2); s.px([(12, 8 + b), (19, 8 + b)], 'u')
    return s.outline()


# ===================== NARVALS =====================
PW = dict(o='#141a2a', e='#141a2a', w='#ffffff', b='#7aa8d8', bd='#4a78a8', bl='#b8d8f4', c='#e8f4ff', t='#f4ecd8', td='#c8b8a0',
          s='#5a88b8', k='#ff9ab0', i='#c8f0ff', id='#8ad0f0')


def tusk(s, x0, y0, x1, y1, b):
    s.line([(x0, y0 + b), (x1, y1 + b)], 't', ol=True, w=1)
    n = int(max(abs(x1 - x0), abs(y1 - y0)))
    for j in range(1, n, 2):
        s.px([(x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n + b)], 'td')


def s86(view, f):
    s = Spr(PW); fl = [0, 1, 1, 0][f]
    if view == 'side':
        s.poly([(6, 20 + fl), (1, 15 + fl), (3, 20 + fl), (1, 25 + fl)], 'b', ('bd', 'bl'))
        s.ell(14, 20 + fl, 9, 6, 'b', ('bd', 'bl')); s.ell(15, 23 + fl, 6, 2.6, 'c', None, ol=False)
        tusk(s, 22, 18, 29, 14, fl)
        s.ell(13, 25 + fl, 3, 1.6, 'bd', None, rot=.5)
        for (x, y) in ((9, 17), (12, 16), (16, 17)):
            s.px([(x, y + fl)], 's')
        eye_side(s, 19, 18 + fl, h=2)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 8, 24 + fl, 3, 1.6, 'bd', ('o', None), rot=sd * .5)
        if view == 'back':
            s.poly([(16, 24 + fl), (11, 30), (21, 30)], 'b', ('bd', 'bl'))
        s.ell(16, 20 + fl, 8, 7, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 24 + fl, 5, 3, 'c', None, ol=False)
            tusk(s, 16, 15, 16, 7, fl)
            eyes(s, 18 + fl, 12, 18, h=2); s.px([(11, 21 + fl), (20, 21 + fl)], 'k')
        else:
            tusk(s, 16, 14, 16, 8, fl)
            s.px([(12, 18 + fl), (19, 17 + fl), (15, 21 + fl)], 's')
    return s.outline()


def s87(view, f):
    s = Spr(PW); fl = [0, 1, 1, 0][f]
    if view == 'side':
        s.poly([(5, 19 + fl), (0, 12 + fl), (2, 19 + fl), (0, 26 + fl)], 'b', ('bd', 'bl'))
        s.ell(14, 19 + fl, 10, 7, 'b', ('bd', 'bl')); s.ell(15, 23 + fl, 7, 3, 'c', None, ol=False)
        for x in (9, 13, 17):
            s.poly([(x - 1.5, 13 + fl), (x, 8 + fl), (x + 1.5, 13 + fl)], 'i', ('id', 'w'))
        tusk(s, 23, 16, 31, 9, fl)
        s.ell(13, 25 + fl, 3.6, 1.8, 'bd', None, rot=.5)
        eye_side(s, 20, 16 + fl, 'angry', h=2)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 10, 24 + fl, 3.6, 1.8, 'bd', ('o', None), rot=sd * .5)
        if view == 'back':
            s.poly([(16, 24 + fl), (10, 31), (22, 31)], 'b', ('bd', 'bl'))
        s.ell(16, 19 + fl, 10, 8, 'b', ('bd', 'bl'))
        for x in (10, 13, 19, 22):
            s.poly([(x - 1.5, 13 + fl), (x, 7 + fl + abs(x - 16) * .3), (x + 1.5, 13 + fl)], 'i', ('id', 'w'))
        if view == 'front':
            s.ell(16, 24 + fl, 6, 3, 'c', None, ol=False)
            tusk(s, 16, 13, 16, 0, fl)
            eyes(s, 17 + fl, 11, 19, 'angry', h=2)
        else:
            tusk(s, 16, 12, 16, 2, fl)
    return s.outline()


# ===================== SANGSUES =====================
PS = dict(o='#140e14', e='#140e14', w='#ffffff', b='#6a8a4a', bd='#3a5a2a', bl='#9ab87a', p='#8a4ab0', pd='#5a2a80', m='#d84a6a',
          md='#8a2a4a', s='#c0f080', k='#ff9ab0')


def segs(s, cx, y0, y1, w0, w1, b, stripe=True):
    n = int((y1 - y0) / 3) + 1
    for i in range(n):
        t = i / max(1, n - 1); y = y1 - i * 3; w = w0 + (w1 - w0) * t
        s.ell(cx + math.sin(i + b) * .4, y + b, w, 2.2, 'b', ('bd', 'bl'), ol=(i == 0))
        if stripe:
            s.px([(cx - w * .5, y + b), (cx + w * .5, y + b)], 'p')


def sucker(s, cx, y, r, b, teeth=True):
    s.ell(cx, y + b, r, r * .7, 'm', ('md', None))
    s.ell(cx, y + b, r * .5, r * .35, 'md', None, ol=False)
    if teeth:
        for i in range(6):
            a = i * 1.047
            s.px([(cx + math.cos(a) * r * .75, y + math.sin(a) * r * .5 + b)], 'w')


def s88(view, f):
    s = Spr(PS); b = [0, -1, 0, 1][f]
    s.ell(16, 27, 8, 2, 'bd', None)
    if view == 'side':
        segs(s, 15, 9, 26, 6, 4.4, b)
        s.ell(17, 9 + b, 4, 3.4, 'b', ('bd', 'bl')); sucker(s, 20, 8, 2.4, b)
        s.px([(15, 8 + b)], 'e')
    else:
        segs(s, 16, 10, 26, 6.4, 4.4, b)
        s.ell(16, 10 + b, 4.6, 3.6, 'b', ('bd', 'bl'))
        if view == 'front':
            sucker(s, 16, 8, 3, b); s.px([(12, 12 + b), (20, 12 + b)], 'e')
        else:
            s.line([(16, 12 + b), (16, 25 + b)], 'p')
    s.px([(22, 25), (9, 26)], 's')
    return s.outline()


def s89(view, f):
    s = Spr(PS); b = [0, -1, 0, 1][f]
    s.ell(16, 27, 11, 2.4, 'bd', None)
    if view == 'side':
        segs(s, 14, 6, 26, 8, 5, b)
        s.ell(17, 6 + b, 5, 4, 'b', ('bd', 'bl')); sucker(s, 21, 5, 3, b)
        s.px([(14, 5 + b), (15, 5 + b)], 'e'); s.px([(22, 9 + b), (22, 10 + b)], 's')
    else:
        segs(s, 16, 7, 26, 8.6, 5, b)
        s.ell(16, 7 + b, 6, 4.4, 'b', ('bd', 'bl'))
        if view == 'front':
            sucker(s, 16, 5, 4, b); s.px([(10, 9 + b), (22, 9 + b), (11, 8 + b), (21, 8 + b)], 'e'); s.px([(16, 10 + b), (16, 11 + b)], 's')
        else:
            s.line([(16, 9 + b), (16, 25 + b)], 'p')
    s.px([(27, 25), (4, 26), (25, 23)], 's')
    return s.outline()


# ===================== OURSINS =====================
PU = dict(o='#141428', e='#141428', w='#ffffff', b='#7a4ab0', bd='#4a2a80', bl='#b08ae0', s='#3a2a5a', sl='#8a6ac8', f='#ff9ad5',
          k='#ff9ab0', i='#c8f0ff', id='#6ab0e0', il='#ffffff', u='#4a8ad8', ud='#2a5aa8', ul='#9ac8f8')


def urchin(s, cx, cy, r, b, n, L, col='s', tip='sl', ice=False):
    for i in range(n):
        a = i * 2 * math.pi / n + .1
        x0, y0 = cx + math.cos(a) * r * .8, cy + math.sin(a) * r * .8 + b
        x1, y1 = cx + math.cos(a) * (r + L), cy + math.sin(a) * (r + L) * .9 + b
        if ice:
            s.poly([(x0 - math.sin(a) * 1.2, y0 + math.cos(a) * 1.2), (x1, y1), (x0 + math.sin(a) * 1.2, y0 - math.cos(a) * 1.2)], 'i', ('id', 'il'), sh=(.3, .2))
        else:
            s.line([(x0, y0), (x1, y1)], col); s.px([(x1, y1)], tip)


def tube_feet(s, f, xs, y):
    for i, x in enumerate(xs):
        s.px([(x, y - ((f + i) % 2)), (x, y + 1 - ((f + i) % 2))], 'f')


def s90(view, f):
    s = Spr(PU); b = bob(f)
    tube_feet(s, f, (11, 14, 17, 20), 27)
    urchin(s, 16, 19, 6.6, b, 16, 5)
    s.ell(16, 19 + b, 6.6, 6.4, 'b', ('bd', 'bl'))
    if view == 'front':
        eyes(s, 18 + b, 13, 17, h=2); s.px([(15, 22 + b), (16, 22 + b)], 'e'); s.px([(11, 21 + b), (20, 21 + b)], 'k')
    elif view == 'side':
        eye_side(s, 19, 18 + b, h=2)
    else:
        for i in range(5):
            a = i * 1.257
            s.px([(16 + math.cos(a) * 3, 19 + math.sin(a) * 3 + b)], 'bl')
    return s.outline()


def s91(view, f):
    s = Spr(PU); b = bob(f)
    tube_feet(s, f, (9, 12, 15, 18, 21, 24), 28)
    urchin(s, 16, 17, 8, b, 12, 6, ice=True)
    s.ell(16, 17 + b, 8.6, 8, 'u', ('ud', 'ul'))
    if view == 'front':
        eyes(s, 15 + b, 12, 18, 'angry', h=3); s.px([(14, 21 + b), (15, 21 + b), (16, 21 + b), (17, 21 + b)], 'e')
    elif view == 'side':
        eye_side(s, 20, 15 + b, 'angry', h=3)
    else:
        for i in range(5):
            a = i * 1.257
            s.px([(16 + math.cos(a) * 4, 17 + math.sin(a) * 4 + b)], 'ul')
    return s.outline()


SPECIES = {79: (s79, PN), 80: (s80, PN), 81: (s81, PB), 82: (s82, PB), 83: (s83, PH), 84: (s84, PR), 85: (s85, PR), 86: (s86, PW),
           87: (s87, PW), 88: (s88, PS), 89: (s89, PS), 90: (s90, PU), 91: (s91, PU)}
