"""Capture Donjon — outils/lot9.py : créatures 92 à 104.
Spectre/Poison : fantômes en bocal (bocal, puis bocal fendu, puis armure d'éclats et bouchon-couronne).
Roche/Sol : stèle vivante (pierres empilées, runes, mousse). Psy : horloges hypnotiques.
Eau : bernard-l'hermite (tasse de thé, puis théière). Électrik : piles vivantes.
Plante/Psy : bonsaïs méditatifs. Sol : suricate."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== FANTÔMES EN BOCAL =====================
PG = dict(o='#140e1e', e='#140e1e', w='#ffffff', g='#b8f0d8', gd='#6ac0a0', gl='#ffffff', j='#a8d8f0', jd='#6aa0c0', jl='#e8f8ff',
          c='#a8744a', cd='#7a4e2e', p='#b05ae8', pl='#e0a8ff', k='#ff9ab0')


def ghost(s, cx, cy, rx, ry, fl, f, face=True, angry=False, arms=False):
    s.ell(cx, cy + fl, rx, ry, 'g', ('gd', 'gl'))
    for i in range(3):
        x = cx - rx * .6 + i * rx * .6
        s.ell(x, cy + ry * .8 + fl + ((f + i) % 2), rx * .32, 1.6, 'g', ('gd', None), ol=False)
    if face:
        for sd in (-1, 1):
            x = int(cx + sd * rx * .4 - (1 if sd < 0 else 0))
            s.rect(x, int(cy - 1 + fl), x + 1, int(cy + 1 + fl), 'e', ol=False)
            if angry:
                s.px([(x + (1 if sd < 0 else 0), int(cy - 2 + fl))], 'e')
        s.px([(int(cx) - 1, int(cy + 3 + fl)), (int(cx), int(cy + 3 + fl))], 'e')
    if arms:
        for sd in (-1, 1):
            s.ell(cx + sd * (rx + 2), cy + 1 + fl, 2.4, 1.6, 'g', ('gd', None), rot=sd * .5)


def jar(s, x0, y0, x1, y1, crack=False):
    s.rect(x0, y0, x1, y1, 'j', ('jd', 'jl'), ol=True)
    s.rect(x0 + 1, y0 - 1, x1 - 1, y0, 'jd', None, ol=False)
    s.line([(x0 + 1, y0 + 2), (x0 + 1, y1 - 2)], 'jl')
    if crack:
        s.line([(x1 - 3, y0 + 1), (x1 - 5, y0 + 4), (x1 - 3, y0 + 6), (x1 - 5, y0 + 9)], 'o')


def mist(s, pts, f):
    for i, (x, y, r) in enumerate(pts):
        s.ell(x, y - (f + i) % 3, r, r * .8, 'p', (None, 'pl'), ol=False)


def s92(view, f):
    s = Spr(PG); hop = [0, -1, 0, 0][f]; fl = [0, -1, -1, 0][f]
    jar(s, 9, 12 + hop, 22, 28 + hop)
    s.rect(11, 8 + hop, 20, 11 + hop, 'c', ('cd', None))
    ghost(s, 15.5, 19 + hop, 5, 4.4, fl, f, face=(view != 'back'))
    s.rect(10, 14 + hop, 21, 27 + hop, 'j', None, ol=False) if False else None
    s.px([(10, 15 + hop), (10, 16 + hop), (21, 24 + hop)], 'jl')
    mist(s, [(25, 9, 1.4)], f)
    return s.outline()


def s93(view, f):
    s = Spr(PG); fl = [0, -1, -2, -1][f]
    jar(s, 8, 17, 23, 29, crack=True)
    s.poly([(8, 17), (11, 14), (13, 17), (16, 13), (19, 17), (23, 15), (23, 17)], 'j', ('jd', 'jl'))
    ghost(s, 15.5, 11, 7, 6, fl, f, face=(view != 'back'), arms=True)
    s.ell(15.5, 21 + fl * 0, 4, 3, 'g', ('gd', None), ol=False)
    mist(s, [(26, 8, 1.6), (4, 12, 1.4), (27, 20, 1.2)], f)
    return s.outline()


def s94(view, f):
    s = Spr(PG); fl = [0, -1, -2, -1][f]
    mist(s, [(5, 24, 2.4), (27, 24, 2.4), (9, 28, 2), (23, 28, 2), (16, 29, 2.2)], f)
    ghost(s, 16, 13, 10, 9, fl, f, face=(view != 'back'), angry=True, arms=False)
    for sd in (-1, 1):
        s.ell(16 + sd * 12, 16 + fl, 3.4, 2.4, 'g', ('gd', 'gl'), rot=sd * .6)
        s.px([(16 + sd * 14, 15 + fl), (16 + sd * 14, 17 + fl)], 'gd')
    for (x, y, w, h) in ((3, 18, 4, 4), (24, 19, 4, 3), (9, 21, 3, 3), (19, 21, 3, 3)):
        s.rect(x, y + fl, x + w, y + h + fl, 'j', ('jd', 'jl'))
    s.rect(12, 1 + fl, 20, 4 + fl, 'c', ('cd', None))
    for x in (12, 16, 20):
        s.px([(x, fl)], 'c')
    return s.outline()


# ===================== STÈLE VIVANTE =====================
PT = dict(o='#141418', e='#141418', w='#ffffff', r='#8a8a8a', rd='#5a5a64', rl='#b8b8c0', m='#5a9a4a', ml='#8ac86a', c='#7af0ff',
          cl='#e8ffff', k='#ff9ab0')


def stone(s, x0, y0, x1, y1, moss=None):
    s.poly([(x0 + 1, y0), (x1 - 1, y0 + .5), (x1, y0 + 2), (x1 - .5, y1), (x0 + .5, y1), (x0, y0 + 2)], 'r', ('rd', 'rl'))
    if moss:
        for x in range(int(x0 + 1), int(x0 + 1 + moss)):
            s.px([(x, y0), (x, y0 + (x % 2))], 'm' if x % 2 else 'ml')


def s95(view, f):
    s = Spr(PT); b = bob(f); fl = [0, -1, -2, -1][f]
    stone(s, 9, 23, 23, 29, 4)
    stone(s, 11, 16 + b, 21, 23 + b, 3)
    stone(s, 10, 9 + b, 22, 16 + b)
    stone(s, 12, 3 + b, 20, 9 + b, 5)
    for sd in (-1, 1):
        stone(s, 16 + sd * 9 - 2, 12 + fl, 16 + sd * 9 + 2, 16 + fl)
    if view != 'back':
        if view == 'front':
            s.rect(13, 12 + b, 14, 13 + b, 'c', ol=False); s.rect(18, 12 + b, 19, 13 + b, 'c', ol=False)
            s.line([(14, 19 + b), (16, 21 + b), (18, 19 + b)], 'c')
        else:
            s.rect(19, 12 + b, 20, 13 + b, 'c', ol=False)
    else:
        s.line([(14, 18 + b), (18, 18 + b)], 'c'); s.line([(16, 17 + b), (16, 21 + b)], 'c')
    return s.outline()


# ===================== HORLOGES HYPNOTIQUES =====================
PC = dict(o='#1a1420', e='#1a1420', w='#ffffff', b='#a8744a', bd='#7a4e2e', bl='#d4a070', f='#f4ecd8', fd='#c8b8a0', g='#ffd84a',
          gd='#c89a1a', c='#ff8ae0', cl='#ffd0f4', k='#ff9ab0')


def dial(s, cx, cy, r, b, f, spiral=False):
    s.ell(cx, cy + b, r, r, 'f', ('fd', None))
    s.ell(cx, cy + b, r + .6, r + .6, 'g', None, ol=False) if False else None
    for i in range(4):
        a = i * math.pi / 2
        s.px([(cx + math.cos(a) * (r - 1), cy + math.sin(a) * (r - 1) + b)], 'bd')
    if spiral:
        pts = [(cx + math.cos(t * 9 + f) * r * .8 * (1 - t), cy + math.sin(t * 9 + f) * r * .8 * (1 - t) + b) for t in [i / 24 for i in range(25)]]
        s.line(pts, 'c')
    else:
        a = f * math.pi / 2
        s.line([(cx, cy + b), (cx + math.cos(a) * r * .7, cy + math.sin(a) * r * .7 + b)], 'e')
        s.line([(cx, cy + b), (cx, cy - r * .5 + b)], 'e')


def pendulum(s, cx, y0, L, f, b):
    a = [-.35, 0, .35, 0][f]
    x1, y1 = cx + math.sin(a) * L, y0 + math.cos(a) * L
    s.line([(cx, y0 + b), (x1, y1 + b)], 'gd'); s.ell(x1, y1 + b, 2, 2, 'g', ('gd', None))


def s96(view, f):
    s = Spr(PC); b = bob(f)
    s.rect(11, 26, 12, 28 - lift(f, -1), 'bd'); s.rect(19, 26, 20, 28 - lift(f, 1), 'bd')
    s.rect(9, 17 + b, 22, 26 + b, 'b', ('bd', 'bl'))
    s.rect(10, 18 + b, 21, 25 + b, 'bd', None, ol=False)
    pendulum(s, 15.5, 18, 5, f, b)
    s.poly([(8, 17 + b), (15.5, 3 + b), (23, 17 + b)], 'b', ('bd', 'bl'))
    if view != 'back':
        dial(s, 15.5, 12, 4.6, b, f)
        s.px([(13, 11 + b), (18, 11 + b)], 'e') if view == 'front' else None
    s.px([(15, 2 + b), (16, 2 + b)], 'g')
    return s.outline()


def s97(view, f):
    s = Spr(PC); b = bob(f)
    s.rect(11, 27, 13, 29 - lift(f, -1), 'bd'); s.rect(18, 27, 20, 29 - lift(f, 1), 'bd')
    for sd in (-1, 1):
        s.line([(16 + sd * 6, 14 + b), (16 + sd * 10, 18 + b), (16 + sd * 9, 21 + b)], 'b', ol=True, w=2)
    s.rect(10, 14 + b, 21, 27, 'b', ('bd', 'bl'))
    s.rect(12, 16 + b, 19, 25, 'bd', None, ol=False)
    pendulum(s, 15.5, 16, 7, f, b)
    s.ell(15.5, 8 + b, 8, 7.4, 'b', ('bd', 'bl'))
    s.poly([(10, 3 + b), (15.5, -1 + b), (21, 3 + b)], 'g', ('gd', None))
    if view != 'back':
        dial(s, 15.5, 8, 5.6, b, f, spiral=True)
        if view == 'front':
            s.px([(12, 6 + b), (19, 6 + b)], 'e')
    if f % 2 == 0:
        s.px([(3, 6), (28, 10)], 'c')
    return s.outline()


# ===================== BERNARD-L'HERMITE =====================
PH = dict(o='#1a1014', e='#1a1014', w='#ffffff', r='#ff7a5a', rd='#c04a3a', rl='#ffb8a0', t='#f4f4ff', td='#c8c8e0', tl='#ffffff',
          p='#4a8ad8', pd='#2a5aa8', k='#ff9ab0', y='#c8a46a', g='#ffd84a')


def claw(s, x, y, sd, b, big=1.0):
    s.ell(x, y + b, 2.2 * big, 1.8 * big, 'r', ('rd', 'rl'))
    s.poly([(x + sd * 1.5 * big, y - 1 + b), (x + sd * 4 * big, y - 2.5 * big + b), (x + sd * 2.5 * big, y + b)], 'r', ('rd', None))


def crab_eyes(s, pts, b):
    for (x0, y0, x1, y1) in pts:
        s.line([(x0, y0 + b), (x1, y1 + b)], 'rd'); s.ell(x1, y1 + b, 1.3, 1.3, 'w', None); s.px([(int(x1), int(y1 + b))], 'e')


def s98(view, f):
    s = Spr(PH); b = bob(f)
    if view == 'side':
        for x in (17, 20, 23):
            s.line([(x - 2, 23 + b), (x + (swing(f) if x != 20 else -swing(f)), 28)], 'rd')
        s.poly([(4, 14), (19, 14), (17, 26), (6, 26)], 't', ('td', 'tl'))
        s.line([(5, 18), (18, 18)], 'p'); s.px([(8, 21), (12, 21), (16, 21)], 'p')
        s.ell(3.5, 19, 2, 3, 't', ('td', None)) if False else s.line([(4, 16), (1, 18), (4, 22)], 't', ol=True)
        crab_eyes(s, [(19, 17, 21, 11), (20, 17, 24, 12)], b); claw(s, 23, 20, 1, b)
    else:
        for sd in (-1, 1):
            for i in range(2):
                s.line([(16 + sd * 5, 24), (16 + sd * (9 + i * 2), 28 - lift(f, sd * (1 if i else -1)))], 'rd')
        crab_eyes(s, [(14, 16, 12, 9), (18, 16, 20, 9)], b)
        for sd in (-1, 1):
            claw(s, 16 + sd * 9, 18, sd, b)
        s.poly([(8, 14), (24, 14), (22, 26), (10, 26)], 't', ('td', 'tl'))
        s.line([(9, 18), (23, 18)], 'p')
        for x in (12, 16, 20):
            s.px([(x, 21), (x + 1, 22)], 'p')
        s.line([(24, 16), (27, 18), (24, 22)], 't', ol=True)
        s.rect(10, 13, 21, 13, 'td', None, ol=False)
    return s.outline()


def s99(view, f):
    s = Spr(PH); b = bob(f)
    for sd in (-1, 1):
        for i in range(2):
            s.line([(16 + sd * 6, 25), (16 + sd * (11 + i * 2), 28 - lift(f, sd * (1 if i else -1)))], 'rd')
    if view == 'side':
        s.ell(12, 18, 9, 8, 't', ('td', 'tl'))
        s.line([(4, 15), (0, 11), (1, 9)], 't', ol=True, w=2)
        s.line([(4, 19), (20, 19)], 'p'); s.ell(12, 9, 3, 1.6, 't', ('td', None)); s.ell(12, 7.5, 1.2, 1.2, 'g', None)
        crab_eyes(s, [(20, 16, 22, 9), (21, 16, 25, 10)], b); claw(s, 25, 20, 1, b, 1.4)
    else:
        crab_eyes(s, [(13, 15, 10, 7), (19, 15, 22, 7)], b)
        for sd in (-1, 1):
            claw(s, 16 + sd * 11, 18, sd, b, 1.4)
        s.ell(16, 19, 9, 8, 't', ('td', 'tl'))
        s.line([(25, 17), (29, 13), (30, 11)], 't', ol=True, w=2) if view == 'front' else None
        s.line([(7, 19), (25, 19)], 'p')
        for x in (10, 14, 18, 22):
            s.px([(x, 22), (x + 1, 23)], 'p')
        s.ell(16, 11, 4, 1.8, 't', ('td', None)); s.ell(16, 9, 1.4, 1.4, 'g', None)
    return s.outline()


# ===================== PILES VIVANTES =====================
PB = dict(o='#141418', e='#141418', w='#ffffff', b='#3a3a44', bd='#24242c', bl='#5a5a68', y='#ffd84a', yd='#c89a1a', c='#d08a3a',
          cl='#ffc070', s='#7af0ff', sl='#e8ffff', k='#ff9ab0', g='#6ae07a')


def battery(s, x0, y0, x1, y1, b, face=True, angry=False, bars=0):
    s.rect(x0, y0 + b, x1, y1 + b, 'b', ('bd', 'bl'))
    cx = (x0 + x1) / 2
    s.rect(cx - 2, y0 - 2 + b, cx + 1, y0 - 1 + b, 'c', ('o', 'cl'))
    s.rect(x0, y0 + 4 + b, x1, y0 + 9 + b, 'y', ('yd', None), ol=False)
    if face:
        for sd in (-1, 1):
            x = int(cx + sd * 3 - (1 if sd < 0 else 0))
            s.rect(x, int(y0 + 5 + b), x + 1, int(y0 + 6 + b), 'e', ol=False)
            if angry:
                s.px([(x + (1 if sd < 0 else 0), int(y0 + 4 + b))], 'e')
        s.px([(int(cx) - 1, int(y0 + 8 + b)), (int(cx), int(y0 + 8 + b))], 'e')
    for i in range(bars):
        s.rect(x0 + 2 + i * 3, y1 - 3 + b, x0 + 3 + i * 3, y1 - 2 + b, 'g', None, ol=False)


def bolt(s, x, y, f):
    if f % 2 == 0:
        s.line([(x, y), (x + 2, y + 2), (x, y + 3), (x + 2, y + 5)], 's')


def s100(view, f):
    s = Spr(PB); b = bob(f)
    s.rect(12, 26, 13, 28 - lift(f, -1), 'bd'); s.rect(18, 26, 19, 28 - lift(f, 1), 'bd')
    for sd in (-1, 1):
        s.line([(16 + sd * 6, 18 + b), (16 + sd * 8, 21 + b)], 'bd', ol=True)
    battery(s, 10, 10, 21, 26, b, face=(view != 'back'))
    bolt(s, 4, 8, f); bolt(s, 25, 14, f + 1)
    return s.outline()


def s101(view, f):
    s = Spr(PB); b = bob(f)
    s.rect(11, 27, 13, 29 - lift(f, -1), 'bd'); s.rect(18, 27, 20, 29 - lift(f, 1), 'bd')
    for sd in (-1, 1):
        s.line([(16 + sd * 7, 16 + b), (16 + sd * 11, 12 + b), (16 + sd * 12, 9 + b)], 'bd', ol=True, w=2)
        s.ell(16 + sd * 12, 8 + b, 1.6, 1.6, 's', (None, 'sl'))
    battery(s, 9, 15, 22, 27, b, face=False, bars=3)
    battery(s, 10, 4, 21, 14, b, face=(view != 'back'), angry=True)
    bolt(s, 3, 3, f); bolt(s, 26, 2, f + 1); bolt(s, 26, 20, f)
    return s.outline()


# ===================== BONSAÏS =====================
PZ = dict(o='#1a1410', e='#1a1410', w='#ffffff', p='#c8643a', pd='#8a3a1e', pl='#e8946a', t='#8a5a3a', td='#5a3a22', g='#5cc45a',
          gd='#2f8a44', gl='#a8ea80', c='#ff8ae0', cl='#ffd0f4', k='#ff9ab0', r='#8a8a8a')


def pot(s, x0, x1, y0, y1, b, face=True):
    s.poly([(x0, y0 + b), (x1, y0 + b), (x1 - 2, y1 + b), (x0 + 2, y1 + b)], 'p', ('pd', 'pl'))
    s.rect(x0 - 1, y0 - 1 + b, x1, y0 + b, 'p', ('pd', 'pl'))
    if face:
        cx = (x0 + x1) / 2
        s.px([(cx - 3, y0 + 3 + b), (cx + 2, y0 + 3 + b)], 'e'); s.px([(cx - 1, y0 + 5 + b), (cx, y0 + 5 + b)], 'pd')
        s.px([(cx - 5, y0 + 4 + b), (cx + 4, y0 + 4 + b)], 'k')


def foliage(s, pts, b):
    for (x, y, r) in pts:
        s.ell(x, y + b, r, r * .75, 'g', ('gd', 'gl'))


def s102(view, f):
    s = Spr(PZ); b = bob(f); fl = [0, -1, -2, -1][f]
    pot(s, 9, 23, 20, 28, 0, face=(view != 'back'))
    s.line([(16, 20), (15, 15), (17, 11)], 't', ol=True, w=2)
    foliage(s, [(12, 13, 4), (20, 11, 4.4), (16, 8, 3.6)], 0)
    s.ell(26, 6 + fl, 1.6, 1, 'g', ('gd', None), rot=.5); s.ell(5, 10 - fl, 1.4, 1, 'g', ('gd', None), rot=-.5)
    if f % 2 == 0:
        s.px([(16, 3), (15, 4), (17, 4)], 'c')
    return s.outline()


def s103(view, f):
    s = Spr(PZ); fl = [0, -1, -2, -1][f]
    pot(s, 7, 25, 21, 29, 0, face=(view != 'back'))
    s.line([(16, 21), (13, 17), (17, 13), (14, 9)], 't', ol=True, w=2); s.line([(17, 13), (22, 11)], 't', ol=True)
    foliage(s, [(9, 10, 4.6), (22, 9, 4.6), (14, 6, 4.4), (19, 4, 3.4)], 0)
    for (x, y) in ((3, 14), (28, 16), (27, 4)):
        s.ell(x, y + fl, 1.6, 1.2, 'r', None)
    s.ell(16, 20 + fl * .5, 3, 1.2, 'c', (None, 'cl'), ol=False)
    s.px([(5, 5 + fl), (6, 4 + fl)], 'g')
    return s.outline()


# ===================== SURICATE =====================
PM = dict(o='#1a120c', e='#1a120c', w='#ffffff', b='#c8a070', bd='#8a6a42', bl='#e8c898', c='#f0e0c8', m='#4a3a30', n='#2a1e1a',
          k='#ff9ab0', s='#e0c080', sd='#b8984a', r='#d84a4a', u='#7ad0ff')


def meerkat(s, f, view, b, sc=1.0, scarf=False, goggles=False):
    cx = 16
    if view == 'side':
        s.rect(13 + swing(f), 26, 14 + swing(f), 28, 'bd'); s.rect(17 - swing(f), 26, 18 - swing(f), 28, 'bd')
        s.line([(13, 26), (8, 27), (5, 25)], 'b', ol=True, w=2); s.px([(5, 25)], 'm')
        s.ell(16, 20 + b, 4.6 * sc, 7 * sc, 'b', ('bd', 'bl')); s.ell(17, 21 + b, 2.4, 4.6, 'c', None, ol=False)
        hy = 20 - 9 * sc
        s.ell(17, hy + b, 3.8, 3.4, 'b', ('bd', 'bl')); s.poly([(19, hy - 1 + b), (24, hy + 1 + b), (19, hy + 2 + b)], 'b', ('bd', 'bl'))
        s.px([(24, hy + 1 + b)], 'n'); s.rect(17, hy - 1 + b, 19, hy + b, 'm', ol=False); s.px([(18, hy - 1 + b)], 'e')
        s.px([(15, hy - 3 + b)], 'm'); s.line([(18, 16 + b), (20, 18 + b)], 'bd')
        if goggles:
            s.rect(16, hy - 3 + b, 20, hy - 2 + b, 'u', ('o', None))
        if scarf:
            s.rect(14, hy + 3 + b, 20, hy + 4 + b, 'r', None); s.line([(14, hy + 4 + b), (11, hy + 7 + b)], 'r')
    else:
        s.rect(13, 26, 14, 28 - lift(f, -1), 'bd'); s.rect(18, 26, 19, 28 - lift(f, 1), 'bd')
        if view == 'back':
            s.line([(16, 25), (17, 29), (20, 29)], 'b', ol=True, w=2)
        s.ell(cx, 20 + b, 5 * sc, 7 * sc, 'b', ('bd', 'bl'))
        hy = 20 - 9 * sc
        s.ell(cx, hy + b, 4.4, 3.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.px([(cx + sd * 4 - (1 if sd < 0 else 0), hy - 2 + b)], 'm')
        if view == 'front':
            s.ell(cx, 21 + b, 2.8, 5, 'c', None, ol=False)
            for sd in (-1, 1):
                x = int(cx + sd * 2 - (1 if sd < 0 else 0))
                s.rect(x - (1 if sd < 0 else 0), int(hy - 1 + b), x + (0 if sd < 0 else 1), int(hy + b), 'm', ol=False); s.px([(x, int(hy - 1 + b))], 'e')
            s.ell(cx, hy + 2.4 + b, 1.8, 1.2, 'c', None, ol=False); s.px([(cx - 1, hy + 2 + b), (cx, hy + 2 + b)], 'n')
            for sd in (-1, 1):
                s.line([(cx + sd * 3, 16 + b), (cx + sd * 2, 19 + b)], 'bd')
            if goggles:
                s.rect(cx - 4, hy - 4 + b, cx + 3, hy - 3 + b, 'u', ('o', None))
        if scarf:
            s.rect(cx - 4, hy + 4 + b, cx + 3, hy + 5 + b, 'r', None); s.line([(cx + 3, hy + 5 + b), (cx + 5, hy + 9 + b)], 'r')


def s104(view, f):
    s = Spr(PM); b = bob(f)
    s.ell(16, 28.5, 9, 1.8, 's', ('sd', None))
    meerkat(s, f, view, b)
    return s.outline()


SPECIES = {92: (s92, PG), 93: (s93, PG), 94: (s94, PG), 95: (s95, PT), 96: (s96, PC), 97: (s97, PC), 98: (s98, PH), 99: (s99, PH),
           100: (s100, PB), 101: (s101, PB), 102: (s102, PZ), 103: (s103, PZ), 104: (s104, PM)}
