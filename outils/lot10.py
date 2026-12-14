"""Capture Donjon — outils/lot10.py : créatures 105 à 118.
Sol : suricate sentinelle (lunettes, foulard). Combat : flamant kickboxeur ; morse sumo.
Normal : paresseux moussu. Poison : vesses-de-loup (puis grappe). Sol/Roche : tortues-forteresses (puis château).
Normal : lapine soigneuse. Plante : boule de mousse fleurie. Normal : hippopotame.
Eau : anguilles-rubans. Eau : baudroies abyssales (leurre lumineux)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing
from lot9 import PM, meerkat


def s105(view, f):
    s = Spr(PM); b = bob(f)
    s.ell(16, 28.5, 10, 1.8, 's', ('sd', None))
    meerkat(s, f, view, b, 1.2, scarf=True, goggles=True)
    return s.outline()


# ===================== FLAMANT KICKBOXEUR =====================
PF = dict(o='#1e1018', e='#1e1018', w='#ffffff', p='#ff8ab8', pd='#d45a8a', pl='#ffc0dc', y='#f4ecd8', n='#2a2024', l='#ff7aa8',
          ld='#c84a7a', r='#f4f4f4', rd='#c8c8d0', h='#4a8ad8', k='#ff9ab0')


def s106(view, f):
    s = Spr(PF); b = bob(f); kick = f in (1, 2)
    if view == 'side':
        s.line([(14, 20 + b), (14, 28)], 'l')
        s.line([(16, 20 + b), (21, 19 + b), (25, 16 + b)] if kick else [(15, 20 + b), (18, 23 + b), (15, 25 + b)], 'l')
        s.ell(13, 15 + b, 6, 4.6, 'p', ('pd', 'pl')); s.poly([(8, 13 + b), (3, 12 + b), (7, 16 + b)], 'p', ('pd', None))
        s.ell(12, 15 + b, 3.6, 2.6, 'pd', ('o', None), rot=.3)
        s.line([(17, 13 + b), (18, 8 + b), (17, 5 + b)], 'p', ol=True, w=2)
        s.ell(19, 4 + b, 2.6, 2.2, 'p', ('pd', 'pl')); s.poly([(20, 4 + b), (25, 6 + b), (21, 7 + b)], 'y'); s.px([(24, 6 + b), (25, 6 + b)], 'n')
        s.rect(17, 2 + b, 21, 2 + b, 'h', None); s.px([(20, 3 + b)], 'e')
        s.ell(18, 12 + b, 1.8, 1.6, 'r', ('rd', None))
    else:
        s.line([(15, 20 + b), (15, 28)], 'l')
        s.line([(17, 20 + b), (23, 18 + b), (27, 14 + b)] if kick else [(17, 20 + b), (19, 23 + b), (17, 25 + b)], 'l')
        for sd in (-1, 1):
            s.ell(16 + sd * 6, 14 + b, 2.6, 3.6, 'pd', ('o', None), rot=sd * .4); s.ell(16 + sd * 7.5, 11 + b, 1.8, 1.6, 'r', ('rd', None))
        s.ell(16, 15 + b, 5, 5, 'p', ('pd', 'pl'))
        s.line([(16, 10 + b), (15, 6 + b), (16, 4 + b)], 'p', ol=True, w=2)
        s.ell(16, 3 + b, 2.6, 2.2, 'p', ('pd', 'pl')); s.rect(13, 1 + b, 19, 1 + b, 'h', None)
        if view == 'front':
            s.poly([(15, 4 + b), (17, 4 + b), (16, 8 + b)], 'y'); s.px([(16, 7 + b)], 'n'); s.px([(14, 2 + b), (18, 2 + b)], 'e')
    return s.outline()


# ===================== MORSE SUMO =====================
PW = dict(o='#1a120c', e='#1a120c', w='#ffffff', b='#a87a5a', bd='#7a523a', bl='#d0a888', t='#f4ecd8', td='#c8b8a0', m='#3a5aa8',
          md='#24387a', n='#4a3020', k='#ff9ab0', c='#e8c8a8')


def s107(view, f):
    s = Spr(PW); b = bob(f)
    if view == 'side':
        s.rect(11 + swing(f), 25, 14 + swing(f), 28, 'bd'); s.rect(18 - swing(f), 25, 21 - swing(f), 28, 'bd')
        s.ell(15, 18 + b, 9, 8.6, 'b', ('bd', 'bl'))
        s.rect(7, 21 + b, 23, 24 + b, 'm', ('md', None))
        s.ell(22, 10 + b, 5, 4.4, 'b', ('bd', 'bl')); s.ell(25, 12 + b, 2.6, 2, 'c', None, ol=False)
        s.line([(24, 13 + b), (25, 18 + b)], 't', ol=True); s.ell(20, 5 + b, 2, 1.6, 'n', None)
        eye_side(s, 22, 9 + b, 'angry', h=2)
        s.ell(23, 17 + b, 2.6, 3, 'b', ('bd', 'bl'), rot=.3)
    else:
        s.rect(9, 25, 12, 28 - lift(f, -1), 'bd'); s.rect(19, 25, 22, 28 - lift(f, 1), 'bd')
        for sd in (-1, 1):
            s.ell(16 + sd * 10, 17 + b, 2.6, 4, 'b', ('bd', 'bl'), rot=sd * .4)
        s.ell(16, 18 + b, 10, 9, 'b', ('bd', 'bl'))
        s.rect(6, 21 + b, 25, 24 + b, 'm', ('md', None))
        s.ell(16, 9 + b, 5.4, 4.6, 'b', ('bd', 'bl')); s.ell(16, 4 + b, 2, 1.6, 'n', None)
        if view == 'front':
            s.rect(14, 21 + b, 17, 27 + b, 'm', ('md', None))
            s.ell(16, 11 + b, 3.4, 2.2, 'c', None, ol=False); s.px([(13, 10 + b), (18, 10 + b)], 'n')
            for sd in (-1, 1):
                s.line([(16 + sd * 2, 12 + b), (16 + sd * 2, 17 + b)], 't', ol=True)
            eyes(s, 7 + b, 13, 17, 'angry', h=2)
    return s.outline()


# ===================== PARESSEUX =====================
PY = dict(o='#1a140e', e='#1a140e', w='#ffffff', b='#9a8a70', bd='#6a5a48', bl='#c8b89a', m='#4a3a30', c='#e8dcc0', g='#6abf5a',
          gd='#3a8a2a', t='#e8e0d0', k='#ff9ab0', r='#7a5a3a')


def s108(view, f):
    s = Spr(PY); b = [0, 0, 1, 1][f]
    if view == 'side':
        s.rect(13, 25, 14, 28, 'bd'); s.rect(18, 25, 19, 28, 'bd')
        s.ell(15, 19 + b, 7, 7, 'b', ('bd', 'bl'))
        s.ell(20, 11 + b, 4.4, 4, 'b', ('bd', 'bl')); s.ell(22, 12 + b, 2.6, 2.4, 'c', None, ol=False)
        s.rect(20, 10 + b, 23, 11 + b, 'm', ol=False); s.px([(23, 13 + b)], 'm')
        s.line([(18, 17 + b), (23, 21 + b)], 'b', ol=True, w=2)
        for i in range(3):
            s.px([(24 + i * .5, 21 + i + b)], 't')
        s.ell(12, 15 + b, 2, 1.4, 'g', ('gd', None)); s.ell(10, 20 + b, 1.6, 1.2, 'g', ('gd', None))
    else:
        s.rect(11, 25, 12, 28, 'bd'); s.rect(19, 25, 20, 28, 'bd')
        for sd in (-1, 1):
            s.line([(16 + sd * 6, 17 + b), (16 + sd * 9, 22 + b), (16 + sd * 9, 25 + b)], 'b', ol=True, w=2)
            for i in range(3):
                s.px([(16 + sd * (8 + i * .7), 26 + b)], 't')
        s.ell(16, 19 + b, 7.4, 7.4, 'b', ('bd', 'bl'))
        s.ell(16, 10 + b, 5.4, 4.6, 'b', ('bd', 'bl'))
        s.ell(12, 6 + b, 2, 1.4, 'g', ('gd', None)); s.ell(21, 22 + b, 1.8, 1.2, 'g', ('gd', None))
        if view == 'front':
            s.ell(16, 11 + b, 4, 3, 'c', None, ol=False)
            for sd in (-1, 1):
                s.line([(16 + sd * 1.5, 10 + b), (16 + sd * 4.5, 11 + b)], 'm')
            s.px([(13, 10 + b), (18, 10 + b)], 'e'); s.px([(15, 12 + b), (16, 12 + b)], 'm')
            s.px([(14, 14 + b), (15, 14.5 + b), (16, 14.5 + b), (17, 14 + b)], 'r')
    return s.outline()


# ===================== VESSES-DE-LOUP =====================
PV = dict(o='#1a1410', e='#1a1410', w='#ffffff', b='#d8c8a0', bd='#a8946a', bl='#f4ecd0', s='#a6e05a', sd='#6aa03a', p='#8a5ab0',
          k='#ff9ab0', f='#8a6a42')


def puff(s, cx, cy, r, b, face=True, angry=False, f=0):
    s.ell(cx, cy + b, r, r * .9, 'b', ('bd', 'bl'))
    for i in range(5):
        a = -2.6 + i * .7
        s.px([(cx + math.cos(a) * r * .6, cy + math.sin(a) * r * .5 + b)], 'bd')
    s.ell(cx, cy - r * .85 + b, 1.4, .8, 'f', None, ol=False)
    if face:
        eyes(s, int(cy + b), int(cx - 3), int(cx + 1), 'angry' if angry else 'dot', h=2)
        s.px([(cx - 1, cy + 3 + b), (cx, cy + 3 + b)], 'e')
    for i in range(3):
        ph = (f + i) % 4
        s.ell(cx + (i - 1) * 2.4, cy - r - 2 - ph * 1.6 + b, 1 + ph * .3, 1 + ph * .3, 's', ('sd', None), ol=False)


def s109(view, f):
    s = Spr(PV); b = bob(f)
    s.rect(12, 26, 13, 28 - lift(f, -1), 'f'); s.rect(18, 26, 19, 28 - lift(f, 1), 'f')
    puff(s, 16, 20, 7.6, b, face=(view != 'back'), f=f)
    s.px([(10, 22 + b), (21, 18 + b)], 'p')
    return s.outline()


def s110(view, f):
    s = Spr(PV); b = bob(f)
    s.rect(11, 26, 13, 28 - lift(f, -1), 'f'); s.rect(18, 26, 20, 28 - lift(f, 1), 'f')
    puff(s, 7, 18, 4.6, -b, face=False, f=f + 1)
    puff(s, 25, 17, 4.6, -b, face=False, f=f + 2)
    puff(s, 16, 18, 8.6, b, face=(view != 'back'), angry=True, f=f)
    s.px([(10, 21 + b), (22, 22 + b), (14, 13 + b)], 'p')
    return s.outline()


# ===================== TORTUES-FORTERESSES =====================
PO = dict(o='#1a1410', e='#1a1410', w='#ffffff', s='#8aa86a', sd='#5a7a4a', sl='#b8d098', r='#9a8a7a', rd='#6a5e52', rl='#c8baa8',
          m='#5a9a4a', ml='#8ac86a', f='#e84a3a', fd='#a82a2a', k='#ff9ab0', y='#ffd84a')


def bricks(s, x0, y0, x1, y1):
    for y in range(int(y0) + 2, int(y1), 3):
        s.line([(x0 + 1, y), (x1 - 1, y)], 'rd')
        for x in range(int(x0) + 2 + (y % 2) * 2, int(x1) - 1, 4):
            s.px([(x, y + 1)], 'rd')


def turtle_legs(s, f, xs, view):
    for i, x in enumerate(xs):
        sd = -1 if x < 16 else 1
        dx = (swing(f) if i % 2 else -swing(f)) if view == 'side' else 0
        s.rect(x + dx, 24, x + 2 + dx, 28 - (lift(f, sd) if view != 'side' else 0), 's', ('sd', None))


def s111(view, f):
    s = Spr(PO); b = bob(f)
    if view == 'side':
        turtle_legs(s, f, (8, 11, 18, 21), view)
        s.ell(23, 20 + b, 3.6, 3.2, 's', ('sd', 'sl')); eye_side(s, 24, 19 + b, h=2)
        s.poly([(5, 24 + b), (7, 15 + b), (13, 12 + b), (19, 15 + b), (21, 24 + b)], 'r', ('rd', 'rl')); bricks(s, 5, 12 + b, 21, 24 + b)
        s.px([(9, 14 + b), (10, 13 + b), (14, 12 + b)], 'm')
    else:
        turtle_legs(s, f, (8, 11, 19, 22), view)
        s.poly([(5, 24 + b), (7, 15 + b), (16, 11 + b), (25, 15 + b), (27, 24 + b)], 'r', ('rd', 'rl')); bricks(s, 5, 11 + b, 27, 24 + b)
        s.px([(10, 14 + b), (11, 13 + b), (20, 13 + b)], 'm')
        if view == 'front':
            s.ell(16, 22 + b, 4, 3.4, 's', ('sd', 'sl')); eyes(s, 21 + b, 13, 17, 'dot'); s.px([(15, 24 + b), (16, 24 + b)], 'sd')
    return s.outline()


def tower(s, x0, x1, y0, y1):
    s.rect(x0, y0, x1, y1, 'r', ('rd', 'rl'))
    for x in range(int(x0), int(x1) + 1, 2):
        s.px([(x, y0 - 1)], 'r')
    s.rect((x0 + x1) / 2, y0 + 2, (x0 + x1) / 2, y0 + 3, 'e', ol=False)


def s112(view, f):
    s = Spr(PO); b = bob(f); wave = f % 2
    if view == 'side':
        turtle_legs(s, f, (6, 10, 19, 23), view)
        s.ell(26, 20 + b, 4, 3.6, 's', ('sd', 'sl')); eye_side(s, 27, 18 + b, 'angry', h=2)
        s.poly([(3, 25 + b), (4, 16 + b), (22, 16 + b), (24, 25 + b)], 'r', ('rd', 'rl')); bricks(s, 3, 16 + b, 24, 25 + b)
        tower(s, 5, 9, 8 + b, 16 + b); tower(s, 17, 21, 7 + b, 16 + b); tower(s, 11, 15, 10 + b, 16 + b)
        s.line([(19, 7 + b), (19, 2 + b)], 'rd'); s.poly([(19, 2 + b), (23 + wave, 3 + b), (19, 5 + b)], 'f', ('fd', None))
    else:
        turtle_legs(s, f, (6, 9, 21, 24), view)
        s.poly([(2, 25 + b), (3, 16 + b), (29, 16 + b), (30, 25 + b)], 'r', ('rd', 'rl')); bricks(s, 2, 16 + b, 30, 25 + b)
        tower(s, 4, 8, 9 + b, 16 + b); tower(s, 24, 28, 9 + b, 16 + b); tower(s, 13, 19, 6 + b, 16 + b)
        s.line([(16, 6 + b), (16, 1 + b)], 'rd'); s.poly([(16, 1 + b), (20 + wave, 2 + b), (16, 4 + b)], 'f', ('fd', None))
        if view == 'front':
            s.ell(16, 23 + b, 4.4, 3.6, 's', ('sd', 'sl')); eyes(s, 22 + b, 13, 17, 'angry', h=2)
            s.rect(14, 12 + b, 17, 15 + b, 'y', ('o', None), ol=False)
    return s.outline()


# ===================== LAPINE SOIGNEUSE =====================
PR = dict(o='#1e1418', e='#1e1418', w='#ffffff', b='#fff4f0', bd='#e0c8c8', p='#ffb8c8', pd='#e88aa0', g='#6abf5a', gd='#3a8a2a',
          s='#c8a06a', sd='#8a6a42', h='#ff5a8a', k='#ff9ab0', t='#f4f4f4')


def s113(view, f):
    s = Spr(PR); b = bob(f)
    if view == 'side':
        s.ell(13 + swing(f), 28, 3, 1.4, 'b', ('bd', None)); s.ell(19 - swing(f), 28, 3, 1.4, 'b', ('bd', None))
        s.ell(9, 21 + b, 2.4, 2.4, 'b', ('bd', None))
        s.ell(16, 21 + b, 6.4, 6.4, 'b', ('bd', None))
        s.rect(11, 19 + b, 15, 24 + b, 's', ('sd', None)); s.ell(13, 18 + b, 2, 1.2, 'g', ('gd', None))
        s.ell(19, 12 + b, 4.6, 4.4, 'b', ('bd', None))
        s.ell(16, 4 + b, 1.8, 5, 'b', ('bd', 'p'), rot=-.3); s.rect(14, 4 + b, 18, 5 + b, 't', ('bd', None))
        eye_side(s, 20, 11 + b, h=2); s.px([(23, 13 + b)], 'p'); s.px([(21, 14 + b)], 'k')
    else:
        s.ell(12, 28 - lift(f, -1), 3, 1.4, 'b', ('bd', None)); s.ell(20, 28 - lift(f, 1), 3, 1.4, 'b', ('bd', None))
        if view == 'back':
            s.ell(16, 25 + b, 2.4, 2.4, 'b', ('bd', None))
        s.ell(16, 21 + b, 6.6, 6.4, 'b', ('bd', None))
        for sd in (-1, 1):
            s.ell(16 + sd * 3, 4 + b, 1.8, 5, 'b', ('bd', 'p'), rot=sd * .2)
        s.rect(17, 3 + b, 21, 4 + b, 't', ('bd', None))
        s.ell(16, 12 + b, 5, 4.6, 'b', ('bd', None))
        if view == 'front':
            s.line([(10, 16 + b), (21, 25 + b)], 'sd'); s.rect(18, 22 + b, 22, 26 + b, 's', ('sd', None)); s.ell(20, 21 + b, 2, 1.2, 'g', ('gd', None))
            s.ell(16, 21 + b, 1.8, 1.6, 'h', None, ol=False); s.px([(15, 20 + b), (17, 20 + b)], 'h')
            eyes(s, 11 + b, 13, 17, h=2); s.px([(15, 14 + b), (16, 14 + b)], 'p'); s.px([(11, 14 + b), (20, 14 + b)], 'k')
        else:
            s.rect(10, 18 + b, 21, 24 + b, 's', ('sd', None)); s.ell(16, 17 + b, 2.6, 1.4, 'g', ('gd', None))
    return s.outline()


# ===================== BOULE DE MOUSSE =====================
PX = dict(o='#141e10', e='#141e10', w='#ffffff', g='#5aa04a', gd='#3a7a2a', gl='#8ad070', f='#ffd84a', p='#ff9ad5', v='#3a8a2a',
          k='#ff9ab0', b='#7a5a3a')


def s114(view, f):
    s = Spr(PX); b = bob(f)
    for sd in (-1, 1):
        s.line([(16 + sd * 7, 20 + b), (16 + sd * 11, 23 + b + sd * (f % 2)), (16 + sd * 12, 27)], 'v', ol=True, w=1)
    s.ell(13, 28, 2.4, 1.2, 'b', None); s.ell(19, 28 - (f % 2), 2.4, 1.2, 'b', None)
    s.ell(16, 18 + b, 9, 9, 'g', ('gd', 'gl'))
    for i in range(14):
        a = i * 2.4
        s.px([(16 + math.cos(a) * 7, 18 + math.sin(a) * 7 + b)], 'gd' if i % 2 else 'gl')
    for (x, y, c) in ((10, 12, 'f'), (21, 11, 'p'), (24, 19, 'f'), (9, 23, 'p'), (16, 9, 'p')):
        s.px([(x, y + b), (x - 1, y + b), (x + 1, y + b), (x, y - 1 + b), (x, y + 1 + b)], c); s.px([(x, y + b)], 'w')
    if view == 'front':
        s.rect(11, 16 + b, 20, 19 + b, 'gd', None, ol=False)
        s.px([(13, 17 + b), (18, 17 + b)], 'w'); s.px([(13, 18 + b), (18, 18 + b)], 'e')
    elif view == 'side':
        s.rect(18, 16 + b, 23, 19 + b, 'gd', None, ol=False); s.px([(21, 17 + b)], 'w'); s.px([(21, 18 + b)], 'e')
    return s.outline()


# ===================== HIPPOPOTAME =====================
PI = dict(o='#1a1420', e='#1a1420', w='#ffffff', b='#a89ac0', bd='#7a6a98', bl='#d0c8e8', m='#ff9ab0', md='#d45a7a', t='#f4f4ff',
          n='#5a4a78', k='#ff8ac0', c='#e8dcf4')


def s115(view, f):
    s = Spr(PI); b = bob(f)
    if view == 'side':
        for x, dx in ((6, swing(f)), (10, -swing(f)), (16, swing(f)), (20, -swing(f))):
            s.rect(x + dx, 23, x + 2 + dx, 28, 'b', ('bd', None))
        s.ell(13, 18 + b, 10, 7, 'b', ('bd', 'bl'))
        s.ell(24, 15 + b, 6, 5.4, 'b', ('bd', 'bl')); s.ell(27, 18 + b, 4, 3, 'bl', ('b', None))
        s.ell(22, 9 + b, 1.4, 1.6, 'b', ('bd', 'm')); s.px([(29, 15 + b), (29, 16 + b)], 'n')
        eye_side(s, 24, 12 + b, h=2); s.line([(25, 20 + b), (30, 19 + b)], 'md')
    else:
        for x in (7, 11, 19, 23):
            s.rect(x, 23, x + 2, 28 - lift(f, -1 if x < 16 else 1), 'b', ('bd', None))
        s.ell(16, 18 + b, 11, 7.4, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 15 + b, 7, 5.6, 'b', ('bd', 'bl'))
            for sd in (-1, 1):
                s.ell(16 + sd * 6, 9.5 + b, 1.6, 1.6, 'b', ('bd', 'm'))
            s.ell(16, 20 + b, 6.6, 4, 'bl', ('b', None))
            s.px([(13, 18 + b), (19, 18 + b)], 'n')
            s.line([(11, 22 + b), (21, 22 + b)], 'md'); s.px([(13, 23 + b), (19, 23 + b)], 't')
            eyes(s, 12 + b, 12, 18, h=2); s.px([(10, 16 + b), (22, 16 + b)], 'k')
        else:
            s.ell(16, 10 + b, 6, 3.6, 'b', ('bd', 'bl'))
            for sd in (-1, 1):
                s.ell(16 + sd * 5, 8 + b, 1.6, 1.6, 'b', ('bd', 'm'))
            s.px([(16, 26 + b)], 'bd')
    return s.outline()


# ===================== ANGUILLES-RUBANS =====================
PE = dict(o='#101428', e='#101428', w='#ffffff', b='#3a6ae8', bd='#1a3aa8', bl='#8ab0ff', y='#ffe04a', yd='#d4b01a', k='#ff9ab0')


def ribbon(s, pts, w0, w1, b):
    n = len(pts)
    for i, (x, y) in enumerate(pts):
        w = w0 + (w1 - w0) * i / max(1, n - 1)
        s.ell(x, y + b, w, w, 'b', ('bd', 'bl'), ol=(i == 0 or i == n - 1))
    for i, (x, y) in enumerate(pts[:-1]):
        if i % 2 == 0:
            s.px([(x, y - 2 + b)], 'y')


def eel_head(s, x, y, b, sd=1, big=1.0, frill=True, angry=False):
    s.ell(x, y + b, 3.4 * big, 2.6 * big, 'b', ('bd', 'bl'))
    s.poly([(x + sd * 2, y - 1 + b), (x + sd * 6 * big, y - .5 + b), (x + sd * 2, y + 1.5 + b)], 'y', ('yd', None))
    s.line([(x + sd * 3, y + .5 + b), (x + sd * 5 * big, y + .5 + b)], 'o')
    if frill:
        s.ell(x + sd * 5 * big, y - 2.4 + b, 1.2, 1.6, 'y', ('yd', None), rot=sd * .5)
    s.px([(x + sd * .5, y - 1 + b)], 'w'); s.px([(x + sd * .5, y + b)], 'e')
    if angry:
        s.px([(x - sd * .5, y - 2 + b), (x + sd * .5, y - 2 + b)], 'o')


def s116(view, f):
    s = Spr(PE); fl = [0, -1, -1, 0][f]
    ph = f * .8
    pts = [(4 + i * 1.6, 22 + math.sin(i * .7 + ph) * 3) for i in range(12)]
    s.poly([(pts[0][0] - 2, pts[0][1] + fl), (pts[0][0] - 1, pts[0][1] - 4 + fl), (pts[0][0] + 2, pts[0][1] + fl)], 'y', ('yd', None))
    ribbon(s, pts, 1.6, 2.6, fl)
    hx, hy = pts[-1][0] + 2, pts[-1][1] - 2
    eel_head(s, hx, hy, fl, 1 if view != 'back' else -1)
    return s.outline()


def s117(view, f):
    s = Spr(PE); fl = [0, -1, -1, 0][f]
    ph = f * .8
    pts = [(16 + math.cos(i * .45 + ph * .3) * (10 - i * .45), 18 + math.sin(i * .45 + ph * .3) * (8 - i * .3)) for i in range(16)]
    s.poly([(pts[0][0] - 1, pts[0][1] + fl), (pts[0][0] + 3, pts[0][1] - 4 + fl), (pts[0][0] + 3, pts[0][1] + 2 + fl)], 'y', ('yd', None))
    ribbon(s, pts, 1.8, 3, fl)
    for i in range(3):
        s.poly([(pts[3 + i * 4][0], pts[3 + i * 4][1] - 2 + fl), (pts[3 + i * 4][0] + 1, pts[3 + i * 4][1] - 5 + fl), (pts[3 + i * 4][0] + 2, pts[3 + i * 4][1] - 2 + fl)], 'y', ('yd', None))
    eel_head(s, 18, 9, fl, 1 if view != 'back' else -1, 1.25, angry=True)
    return s.outline()


# ===================== BAUDROIES =====================
PA = dict(o='#0e0a14', e='#0e0a14', w='#ffffff', b='#3a3a5a', bd='#24243a', bl='#5a5a80', t='#f4f4f4', l='#9affea', ll='#e8fffa',
          f='#5a4a8a', fd='#3a2a6a', m='#8a2a4a', k='#ff9ab0')


def lure(s, x0, y0, x1, y1, fl, f, r=1.8):
    s.line([(x0, y0 + fl), ((x0 + x1) / 2, min(y0, y1) - 2 + fl), (x1, y1 + fl)], 'bl')
    s.ell(x1, y1 + fl, r + (f % 2) * .4, r + (f % 2) * .4, 'l', (None, 'll'))


def jaws(s, cx, y, w, fl, n=5, angry=False):
    s.ell(cx, y + fl, w, 2.4, 'm', None, ol=False)
    for i in range(n):
        x = cx - w + 1 + i * (2 * w - 2) / max(1, n - 1)
        s.px([(x, y - 2 + fl), (x, y - 1 + fl)], 't'); s.px([(x + 1, y + 2 + fl)], 't')


def s118(view, f):
    s = Spr(PA); fl = [0, -1, -1, 0][f]
    if view == 'side':
        s.poly([(6, 18 + fl), (1, 13 + fl), (2, 23 + fl)], 'f', ('fd', None))
        s.ell(14, 18 + fl, 9, 7.4, 'b', ('bd', 'bl'))
        s.ell(12, 23 + fl, 3, 1.6, 'f', ('fd', None), rot=.4)
        jaws(s, 20, 21, 3.6, fl)
        lure(s, 16, 11, 24, 7, fl, f)
        eye_side(s, 17, 14 + fl, h=2)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 9, 20 + fl, 2.6, 3.4, 'f', ('fd', None), rot=sd * .5)
        s.ell(16, 18 + fl, 9, 8, 'b', ('bd', 'bl'))
        lure(s, 16, 10, 16, 3, fl, f)
        if view == 'front':
            jaws(s, 16, 21, 6, fl, 6)
            eyes(s, 14 + fl, 11, 19, 'dot')
        else:
            s.poly([(16, 24 + fl), (12, 30), (20, 30)], 'f', ('fd', None))
    return s.outline()


SPECIES = {105: (s105, PM), 106: (s106, PF), 107: (s107, PW), 108: (s108, PY), 109: (s109, PV), 110: (s110, PV), 111: (s111, PO),
           112: (s112, PO), 113: (s113, PR), 114: (s114, PX), 115: (s115, PI), 116: (s116, PE), 117: (s117, PE), 118: (s118, PA)}
