"""Capture Donjon — outils/lot13.py : créatures 144 à 151 (légendaires et lignée dragon).
Glace/Vol : raie de givre. Électrik/Vol : cerf-volant d'orage (losange, rubans, éclairs).
Feu/Vol : soleil ailé. Dragon : dragonneaux à cornes de cristal, puis grand dragon ailé.
Psy : cerf cosmique (corps de nuit étoilé, bois de cristal). Psy : petite planète-esprit (anneau, lune)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== RAIE DE GIVRE =====================
PI = dict(o='#101428', e='#101428', w='#ffffff', b='#8ac8f0', bd='#4a88c0', bl='#d0f0ff', i='#e8fbff', id='#a8d8f0', y='#7af0ff',
          k='#ff9ab0', s='#ffffff')


def s144(view, f):
    s = Spr(PI); fl = [0, -1, -2, -1][f]; up = [0, 1, 2, 1][f]
    if view == 'side':
        s.line([(10, 17 + fl), (4, 21 + fl), (0, 27 + fl)], 'bd', ol=True); s.poly([(0, 26 + fl), (2, 29 + fl), (-1, 30 + fl)], 'i', ('id', None))
        s.poly([(8, 17 + fl), (20, 6 - up + fl), (27, 15 + fl), (22, 19 + fl)], 'b', ('bd', 'bl'))
        s.ell(17, 17 + fl, 7, 3.4, 'b', ('bd', 'bl'))
        s.poly([(23, 15 + fl), (29, 13 + fl), (26, 18 + fl)], 'bl', ('b', None))
        eye_side(s, 22, 15 + fl, h=2); s.px([(23, 16 + fl)], 'y')
    else:
        s.line([(16, 20 + fl), (16, 26 + fl), (15, 30)], 'bd', ol=True)
        s.poly([(14, 29), (16, 31), (18, 29), (16, 27)], 'i', ('id', None))
        s.poly([(16, 8 + fl), (31, 14 - up + fl), (24, 19 + fl), (16, 21 + fl), (8, 19 + fl), (1, 14 - up + fl)], 'b', ('bd', 'bl'), sh=(.55, .35))
        for sd in (-1, 1):
            s.line([(16 + sd * 3, 12 + fl), (16 + sd * 11, 15 - up + fl)], 'bl')
            s.poly([(16 + sd * 4, 9 + fl), (16 + sd * 6, 4 + fl), (16 + sd * 7, 10 + fl)], 'i', ('id', 'w'))
        if view == 'front':
            eyes(s, 12 + fl, 12, 18, h=2); s.px([(12, 12 + fl), (19, 12 + fl)], 'y')
            s.line([(14, 17 + fl), (18, 17 + fl)], 'bd')
    for (x, y) in (((3, 4), (28, 6), (6, 26)) if f % 2 == 0 else ((5, 2), (27, 25), (2, 20))):
        s.px([(x, y), (x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)], 's')
    return s.outline()


# ===================== CERF-VOLANT D'ORAGE =====================
PK = dict(o='#141428', e='#141428', w='#ffffff', b='#3a4ab0', bd='#22307a', bl='#7a8ae8', y='#ffd84a', yd='#d4a01a', c='#7af0ff',
          cl='#e8ffff', r='#ff5a8a', rd='#c02a5a', g='#d8dcf0', k='#ff9ab0')


def bolt_edge(s, x0, y0, x1, y1, f):
    if f % 2 == 0:
        mx, my = (x0 + x1) / 2, (y0 + y1) / 2
        s.line([(x0, y0), (mx + 2, my - 1), (mx - 1, my + 1), (x1, y1)], 'c')


def s145(view, f):
    s = Spr(PK); fl = [0, -1, -2, -1][f]; sw = [0, 1, 0, -1][f]
    tail = [(16 + math.sin(i * .8 + f) * 2.6 + sw * .3, 20 + i * 2.2) for i in range(5)]
    s.line([(16, 18 + fl)] + [(x, y + fl) for (x, y) in tail], 'g', ol=True)
    for (x, y) in tail[1::2]:
        s.poly([(x - 2.5, y - 1.5 + fl), (x, y + fl), (x - 2.5, y + 1.5 + fl)], 'r', ('rd', None)); s.poly([(x + 2.5, y - 1.5 + fl), (x, y + fl), (x + 2.5, y + 1.5 + fl)], 'r', ('rd', None))
    if view == 'side':
        s.poly([(14, 2 + fl), (20, 11 + fl), (14, 20 + fl), (12, 11 + fl)], 'b', ('bd', 'bl'))
        s.line([(14, 3 + fl), (14, 19 + fl)], 'yd')
        eye_side(s, 15, 9 + fl, 'angry', h=2)
    else:
        s.poly([(16, 1 + fl), (29, 11 + fl), (16, 20 + fl), (3, 11 + fl)], 'b', ('bd', 'bl'), sh=(.5, .4))
        s.line([(16, 2 + fl), (16, 19 + fl)], 'bd'); s.line([(4, 11 + fl), (28, 11 + fl)], 'bd')
        s.poly([(18, 3 + fl), (14, 10 + fl), (17, 10 + fl), (13, 17 + fl), (19, 8 + fl), (16, 8 + fl)], 'y', ('yd', None)) if view == 'back' else None
        if view == 'front':
            for sd in (-1, 1):
                x = 16 + sd * 4 - (1 if sd < 0 else 0)
                s.rect(x, 9 + fl, x + 1, 10 + fl, 'y', ol=False); s.px([(x + (1 if sd < 0 else 0), 10 + fl)], 'e'); s.px([(x + (1 if sd < 0 else 0), 8 + fl), (x + (0 if sd < 0 else 1), 8 + fl)], 'o')
            s.line([(14, 14 + fl), (15, 13 + fl), (17, 14 + fl), (18, 13 + fl)], 'y')
        bolt_edge(s, 29, 11 + fl, 22, 2 + fl, f); bolt_edge(s, 3, 11 + fl, 10, 20 + fl, f + 1)
    for (x, y, r) in ((4, 25, 2.4), (8, 27, 2), (26, 24, 2.4)):
        s.ell(x, y + (f % 2), r, r * .7, 'g', None)
    return s.outline()


# ===================== SOLEIL AILÉ =====================
PS = dict(o='#1e1010', e='#1e1010', w='#ffffff', f='#ff7a2a', fd='#d4401a', fl='#ffd84a', y='#fff4b0', g='#ffd84a', gd='#c89a1a',
          r='#e83a3a', k='#ff9ab0')


def flame_wing(s, sd, fl, f):
    up = [0, 2, 3, 2][f]
    for i in range(4):
        y0 = 12 + i * 2.6
        L = 13 - i * 1.6
        s.poly([(16 + sd * 6, y0 + fl), (16 + sd * (6 + L), y0 - 4 - up + i + fl), (16 + sd * (6 + L * .7), y0 + 2 + fl)], 'f' if i % 2 == 0 else 'fl', ('fd', 'y'), sh=(.5, .3))


def s146(view, f):
    s = Spr(PS); fl = [0, -1, -2, -1][f]
    for sd in (-1, 1):
        flame_wing(s, sd, fl, f)
    s.poly([(14, 23 + fl), (16, 31), (18, 23 + fl)], 'f', ('fd', 'fl'))
    for i in range(10):
        a = i * .628 + f * .16
        L = 14 if i % 2 else 11.5
        s.poly([(16 + math.cos(a - .28) * 6, 15 + math.sin(a - .28) * 6 + fl), (16 + math.cos(a) * L, 15 + math.sin(a) * L + fl), (16 + math.cos(a + .28) * 6, 15 + math.sin(a + .28) * 6 + fl)], 'fl' if i % 2 else 'f', None)
    s.ell(16, 15 + fl, 6.6, 6.6, 'g', ('gd', 'y'))
    s.ell(16, 15 + fl, 7.6, 7.6, 'g', None, ol=False) if False else None
    if view == 'front':
        eyes(s, 13 + fl, 12, 18, 'angry', h=2); s.line([(14, 18 + fl), (15, 19 + fl), (17, 19 + fl), (18, 18 + fl)], 'fd')
        s.px([(11, 17 + fl), (20, 17 + fl)], 'r')
    elif view == 'side':
        eye_side(s, 19, 13 + fl, 'angry', h=2)
    else:
        for i in range(6):
            a = i * 1.047
            s.px([(16 + math.cos(a) * 4, 15 + math.sin(a) * 4 + fl)], 'gd')
    return s.outline()


# ===================== DRAGONS DE CRISTAL =====================
PD = dict(o='#141020', e='#141020', w='#ffffff', b='#7a5ad8', bd='#4a2aa8', bl='#b8a0f8', c='#f0e0c8', h='#7af0ff', hd='#3ab0d0',
          hl='#e8ffff', k='#ff9ab0', y='#ffd84a', m='#3ad0c0', md='#1f8a8a')


def crystal(s, x, y, h, w, b, rot=0):
    s.poly([(x - w, y + b), (x + math.sin(rot) * h, y - h + b), (x + w, y + b)], 'h', ('hd', 'hl'), sh=(.35, .25))


def dragon_head_side(s, x, y, b, sc=1.0, angry=False):
    s.ell(x, y + b, 4 * sc, 3.4 * sc, 'b', ('bd', 'bl'))
    s.ell(x + 3.6 * sc, y + 1 + b, 2.6 * sc, 2 * sc, 'b', ('bd', 'bl'))
    s.px([(x + 5.6 * sc, y + b)], 'o')
    eye_side(s, x, y - 1 + b, 'angry' if angry else 'round', h=2); s.px([(x + 1, y - 1 + b)], 'y')
    crystal(s, x - 2, y - 2, 4 * sc, 1.2, b, -.5)


def s147(view, f):
    s = Spr(PD); b = bob(f)
    if view == 'side':
        for x, dx in ((9, swing(f)), (12, -swing(f)), (17, swing(f)), (20, -swing(f))):
            s.rect(x + dx, 24, x + 1 + dx, 28, 'b', ('bd', None))
        s.poly([(9, 20 + b), (2, 22 + b), (1, 25 + b), (9, 23 + b)], 'b', ('bd', 'bl')); crystal(s, 2, 22, 2.6, 1, b, -.6)
        s.ell(15, 21 + b, 7, 4.6, 'b', ('bd', 'bl')); s.ell(16, 23 + b, 4.4, 2, 'c', None, ol=False)
        for x in (11, 14, 17):
            crystal(s, x, 17, 2.4, 1, b, -.3)
        dragon_head_side(s, 22, 15, b)
    else:
        for x in (10, 13, 18, 21):
            s.rect(x, 24, x + 1, 28 - lift(f, -1 if x < 16 else 1), 'b', ('bd', None))
        if view == 'back':
            s.poly([(15, 23 + b), (16, 30), (18, 23 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 21 + b, 7.4, 5, 'b', ('bd', 'bl'))
        s.ell(16, 13 + b, 5.4, 4.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            crystal(s, 16 + sd * 3, 10, 5, 1.3, b, sd * .4)
            s.poly([(16 + sd * 5, 13 + b), (16 + sd * 8, 11 + b), (16 + sd * 6, 15 + b)], 'm', ('md', None))
        if view == 'front':
            s.ell(16, 22 + b, 4.4, 3, 'c', None, ol=False)
            s.ell(16, 15.5 + b, 3, 2, 'bl', None, ol=False); s.px([(15, 15 + b), (17, 15 + b)], 'o')
            eyes(s, 12 + b, 12, 18, h=2); s.px([(12, 12 + b), (19, 12 + b)], 'y')
    return s.outline()


def s148(view, f):
    s = Spr(PD); b = bob(f)
    if view == 'side':
        s.rect(11 + swing(f), 23, 13 + swing(f), 28, 'b', ('bd', None)); s.rect(17 - swing(f), 23, 19 - swing(f), 28, 'b', ('bd', None))
        s.poly([(10, 20 + b), (1, 24 + b), (0, 28), (4, 27), (11, 23 + b)], 'b', ('bd', 'bl')); crystal(s, 1, 25, 3, 1.2, b, -.6)
        s.ell(15, 18 + b, 6, 7, 'b', ('bd', 'bl')); s.ell(17, 20 + b, 3, 4.6, 'c', None, ol=False)
        for (x, y) in ((10, 13), (11, 17), (11, 21)):
            crystal(s, x, y, 3, 1.2, b, -.9)
        dragon_head_side(s, 21, 9, b, 1.2, angry=True)
        s.line([(18, 15 + b), (23, 17 + b)], 'b', ol=True, w=2); s.px([(24, 17 + b), (24, 18 + b)], 'hl')
    else:
        s.rect(10, 23, 12, 28 - lift(f, -1), 'b', ('bd', None)); s.rect(19, 23, 21, 28 - lift(f, 1), 'b', ('bd', None))
        if view == 'back':
            s.poly([(14, 22 + b), (16, 31), (18, 22 + b)], 'b', ('bd', 'bl'))
            for y in (12, 16, 20):
                crystal(s, 16, y, 3, 1.4, b)
        for sd in (-1, 1):
            s.line([(16 + sd * 5, 15 + b), (16 + sd * 8, 19 + b)], 'b', ol=True, w=2)
        s.ell(16, 18 + b, 6.6, 7, 'b', ('bd', 'bl'))
        s.ell(16, 9 + b, 5.4, 4.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            crystal(s, 16 + sd * 3, 6, 6, 1.4, b, sd * .5)
            s.poly([(16 + sd * 5, 9 + b), (16 + sd * 9, 7 + b), (16 + sd * 6, 11 + b)], 'm', ('md', None))
        if view == 'front':
            s.ell(16, 19 + b, 3.6, 5, 'c', None, ol=False)
            s.ell(16, 11.5 + b, 3, 2, 'bl', None, ol=False); s.px([(15, 11 + b), (17, 11 + b)], 'o')
            eyes(s, 8 + b, 12, 18, 'angry', h=2); s.px([(12, 8 + b), (19, 8 + b)], 'y')
    return s.outline()


def dwing(s, sd, b, f, big=1.0):
    up = [0, 2, 3, 2][f]
    pts = [(16 + sd * 5, 12 + b), (16 + sd * 15, 1 - up + b), (16 + sd * 15.5, 8 - up + b), (16 + sd * 13, 13 + b), (16 + sd * 14, 17 + b), (16 + sd * 9, 19 + b)]
    s.poly(pts, 'm', ('md', 'h'), sh=(.45, .5))
    s.line([(16 + sd * 5, 12 + b), (16 + sd * 15, 1 - up + b)], 'b', ol=True)
    s.line([(16 + sd * 10, 7 - up * .5 + b), (16 + sd * 13, 13 + b)], 'md')


def s149(view, f):
    s = Spr(PD); b = bob(f)
    if view == 'side':
        s.rect(11 + swing(f), 23, 13 + swing(f), 28, 'b', ('bd', None)); s.rect(17 - swing(f), 23, 19 - swing(f), 28, 'b', ('bd', None))
        up = [0, 2, 3, 2][f]
        s.poly([(13, 12 + b), (2, 0 - up + b), (3, 8 + b), (0, 12 + b), (5, 16 + b), (10, 19 + b)], 'm', ('md', 'h'))
        s.poly([(10, 20 + b), (1, 23 + b), (0, 28), (5, 27), (11, 24 + b)], 'b', ('bd', 'bl'))
        s.ell(15, 18 + b, 7, 7.6, 'b', ('bd', 'bl')); s.ell(17, 19 + b, 3.4, 5, 'c', None, ol=False)
        s.ell(17, 17 + b, 1.6, 1.8, 'h', (None, 'hl'))
        dragon_head_side(s, 22, 8, b, 1.3, angry=True)
    else:
        s.rect(10, 23, 12, 28 - lift(f, -1), 'b', ('bd', None)); s.rect(19, 23, 21, 28 - lift(f, 1), 'b', ('bd', None))
        dwing(s, -1, b, f); dwing(s, 1, b, f)
        if view == 'back':
            s.poly([(14, 22 + b), (16, 31), (18, 22 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 18 + b, 7, 7.4, 'b', ('bd', 'bl'))
        s.ell(16, 8 + b, 5.6, 4.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            crystal(s, 16 + sd * 3, 5, 6, 1.4, b, sd * .5)
        if view == 'front':
            s.ell(16, 19 + b, 4, 5.4, 'c', None, ol=False); s.ell(16, 17 + b, 2, 2.2, 'h', (None, 'hl'))
            s.ell(16, 10.5 + b, 3, 2, 'bl', None, ol=False); s.px([(15, 10 + b), (17, 10 + b)], 'o')
            eyes(s, 7 + b, 12, 18, 'angry', h=2); s.px([(12, 7 + b), (19, 7 + b)], 'y')
    return s.outline()


# ===================== CERF COSMIQUE =====================
PC = dict(o='#140e24', e='#140e24', w='#ffffff', b='#3a2a6a', bd='#24184a', bl='#6a5aa8', s='#fff4b0', a='#c8b8ff', ad='#8a7ad8',
          al='#ffffff', g='#ff8ae0', k='#ff9ab0', c='#e8dcff')


def antlers(s, x, y, sd, b, f):
    pts = [(x, y + b), (x + sd * 3, y - 4 + b), (x + sd * 4, y - 8 + b), (x + sd * 6, y - 11 + b)]
    s.line(pts, 'a', ol=True)
    for (bx, by, dx, dy) in ((x + sd * 3, y - 4, sd * 3, -1), (x + sd * 4, y - 8, -sd * 1, -3), (x + sd * 5, y - 10, sd * 3, 0)):
        s.line([(bx, by + b), (bx + dx, by + dy + b)], 'a', ol=True)
        s.px([(bx + dx, by + dy + b)], 's' if (f + int(bx)) % 2 else 'al')


def starry(s, pts, b, f):
    for i, (x, y) in enumerate(pts):
        s.px([(x, y + b)], 's' if (f + i) % 3 else 'g')


def s150(view, f):
    s = Spr(PC); b = bob(f)
    if view == 'side':
        for x, dx in ((7, swing(f)), (10, -swing(f)), (18, swing(f)), (21, -swing(f))):
            s.rect(x + dx, 21, x + 1 + dx, 28, 'b', ('bd', None)); s.px([(x + dx, 28), (x + 1 + dx, 28)], 'a')
        s.ell(4, 16 + b, 2, 1.6, 'c', None)
        s.ell(14, 17 + b, 9, 5, 'b', ('bd', 'bl'))
        s.ell(21, 11 + b, 3, 5, 'b', ('bd', 'bl'), rot=.4)
        s.ell(24, 7 + b, 3.6, 3, 'b', ('bd', 'bl')); s.ell(27, 8 + b, 2, 1.6, 'b', ('bd', None))
        antlers(s, 23, 4, -1, b, f); antlers(s, 25, 4, 1, b, f)
        eye_side(s, 24, 6 + b, h=2); s.px([(25, 6 + b)], 'g')
        starry(s, [(9, 15), (13, 14), (17, 16), (11, 19), (15, 18), (20, 15)], b, f)
    else:
        for x in (10, 13, 18, 21):
            s.rect(x, 21, x + 1, 28 - lift(f, -1 if x < 16 else 1), 'b', ('bd', None)); s.px([(x, 28 - lift(f, -1 if x < 16 else 1)), (x + 1, 28 - lift(f, -1 if x < 16 else 1))], 'a')
        s.ell(16, 18 + b, 8, 5.4, 'b', ('bd', 'bl'))
        s.ell(16, 11 + b, 3, 4, 'b', ('bd', 'bl'))
        s.ell(16, 7 + b, 4, 3.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            antlers(s, 16 + sd * 2, 4, sd, b, f)
            s.ell(16 + sd * 5, 6 + b, 1.8, 1, 'b', ('bd', None), rot=sd * .3)
        if view == 'front':
            eyes(s, 6 + b, 13, 17, h=2); s.px([(13, 7 + b), (18, 7 + b)], 'g'); s.ell(16, 9.5 + b, 1.6, 1, 'c', None, ol=False)
        starry(s, [(10, 17), (13, 15), (19, 15), (22, 18), (15, 20), (18, 19), (16, 12)], b, f)
    return s.outline()


# ===================== PLANÈTE-ESPRIT =====================
PP = dict(o='#1a1030', e='#1a1030', w='#ffffff', p='#ff9ad5', pd='#d45a9a', pl='#ffd0ea', r='#ffd84a', rd='#c89a1a', m='#e8e8f8',
          md='#a8a8c8', s='#fff4b0', k='#ff6ab0', c='#c8a8ff')


def s151(view, f):
    s = Spr(PP); fl = [0, -1, -2, -1][f]
    a = f * math.pi / 2
    mx, my = 16 + math.cos(a) * 12, 14 + math.sin(a) * 4
    back = math.sin(a) < 0
    if back:
        s.ell(mx, my + fl, 2.2, 2.2, 'm', ('md', None))
    s.ell(16, 15 + fl, 13, 3.4, 'r', ('rd', None))
    s.ell(16, 15 + fl, 10, 2, 'r', None, ol=False) if False else None
    s.ell(16, 14 + fl, 7.6, 7.6, 'p', ('pd', 'pl'))
    s.line([(9, 16 + fl), (23, 16 + fl)], 'r', ol=True)
    for (x, y) in ((12, 10), (19, 18), (20, 10)):
        s.ell(x, y + fl, 1.2, .8, 'pd', None, ol=False)
    if view == 'front':
        eyes(s, 12 + fl, 12, 18, h=3); s.px([(15, 18 + fl), (16, 18 + fl)], 'pd'); s.px([(11, 15 + fl), (20, 15 + fl)], 'k')
    elif view == 'side':
        eye_side(s, 19, 12 + fl, h=3)
    if not back:
        s.ell(mx, my + fl, 2.2, 2.2, 'm', ('md', None))
    for i, (x, y) in enumerate(((4, 5), (27, 4), (3, 24), (28, 23), (16, 27))):
        if (f + i) % 2 == 0:
            s.px([(x, y), (x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)], 's')
        else:
            s.px([(x, y)], 'c')
    return s.outline()


SPECIES = {144: (s144, PI), 145: (s145, PK), 146: (s146, PS), 147: (s147, PD), 148: (s148, PD), 149: (s149, PD), 150: (s150, PC), 151: (s151, PP)}
