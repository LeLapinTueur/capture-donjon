"""Capture Donjon — outils/lot7.py : créatures 66 à 78.
Combat : kangourous boxeurs (grandes oreilles, gants rouges, bandeau puis ceinture de champion).
Plante/Poison : chardons (boule épineuse, houppe violette, puis armure de feuilles piquantes).
Eau/Poison : poissons-lions (rayures, éventail d'épines venimeuses).
Roche/Sol : géodes (coque de pierre fendue, cristaux violets à l'intérieur).
Feu : caracals (longues oreilles dont les pinceaux sont des flammes)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== KANGOUROUS BOXEURS =====================
PK = dict(o='#1e1410', e='#1e1410', w='#ffffff', b='#d8a070', bd='#a87040', bl='#f0c8a0', c='#f8e4c8', r='#e83a3a', rd='#a01a2a',
          rl='#ff8a8a', y='#ffd84a', yd='#c89a1a', k='#ff9ab0', n='#3a2420', h='#3a6ad8')


def glove(s, x, y, b, big=1.0):
    s.ell(x, y + b, 2.6 * big, 2.4 * big, 'r', ('rd', 'rl'))
    s.px([(int(x), int(y + 2.4 * big + b))], 'w')


def roo_ears(s, cx, y, b, L=5):
    for sd in (-1, 1):
        s.ell(cx + sd * 3, y - L / 2 + b, 1.6, L / 2 + .5, 'b', ('bd', 'k'), rot=sd * .2)


def roo_side(s, f, b, sc=1.0, top=12, belt=False, band=False, big=1.0):
    sw = swing(f)
    s.poly([(10, 21 + b), (1, 27), (3, 28), (12, 24 + b)], 'b', ('bd', 'bl'))
    s.ell(15, 25, 4.6, 2, 'bd', ('o', None)); s.ell(18 + sw, 28, 4, 1.4, 'b', ('bd', None))
    s.ell(15, 20 + b, 5.6 * sc, 6.4 * sc, 'b', ('bd', 'bl'))
    s.ell(17, 21 + b, 2.6, 4.4, 'c', None, ol=False)
    if belt:
        s.rect(9, 22 + b, 20, 23 + b, 'y', ('yd', None))
    s.ell(19, top + b, 4, 3.6, 'b', ('bd', 'bl')); s.ell(23, top + 1.5 + b, 2.2, 1.8, 'b', ('bd', 'bl'))
    s.ell(16.5, top - 4 + b, 1.4, 3, 'b', ('bd', 'k'), rot=-.3)
    s.px([(25, top + 1 + b)], 'n'); eye_side(s, 20, top - 1 + b, 'angry' if band else 'round', h=2)
    if band:
        s.rect(16, top - 2 + b, 22, top - 1 + b, 'h', None)
    glove(s, 23, top + 7, b, big)


def s66(view, f):
    s = Spr(PK); b = bob(f)
    if view == 'side':
        roo_side(s, f, b)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 4, 28 - lift(f, sd), 3, 1.4, 'b', ('bd', None))
        if view == 'back':
            s.poly([(14, 22 + b), (16, 30), (18, 22 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 21 + b, 5.6, 6, 'b', ('bd', 'bl'))
        roo_ears(s, 16, 8, b)
        s.ell(16, 11 + b, 4.6, 4, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 22 + b, 3.2, 4.4, 'c', None, ol=False)
            s.ell(16, 13 + b, 2.4, 1.6, 'bl', None, ol=False); s.px([(15, 12 + b), (16, 12 + b)], 'n')
            eyes(s, 9 + b, 13, 17, h=2)
            for sd in (-1, 1):
                glove(s, 16 + sd * 6, 16, b)
    return s.outline()


def s67(view, f):
    s = Spr(PK); b = bob(f)
    if view == 'side':
        roo_side(s, f, b, 1.12, 10, band=True, big=1.2)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 4, 28 - lift(f, sd), 3.4, 1.5, 'b', ('bd', None))
        if view == 'back':
            s.poly([(13, 21 + b), (16, 30), (19, 21 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 20 + b, 6.4, 7, 'b', ('bd', 'bl'))
        roo_ears(s, 16, 6, b, 6)
        s.ell(16, 9 + b, 5, 4.2, 'b', ('bd', 'bl'))
        s.rect(11, 6 + b, 20, 7 + b, 'h', None)
        if view == 'front':
            s.ell(16, 21 + b, 3.6, 5, 'c', None, ol=False)
            s.ell(16, 11 + b, 2.6, 1.6, 'bl', None, ol=False); s.px([(15, 10 + b), (16, 10 + b)], 'n')
            eyes(s, 8 + b, 13, 17, 'angry', h=2)
            for sd in (-1, 1):
                glove(s, 16 + sd * 7, 15, b, 1.25)
        else:
            s.line([(19, 7 + b), (22, 11 + b)], 'h')
    return s.outline()


def s68(view, f):
    s = Spr(PK); b = bob(f)
    if view == 'side':
        roo_side(s, f, b, 1.25, 8, belt=True, band=True, big=1.45)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 5, 28 - lift(f, sd), 3.6, 1.6, 'b', ('bd', None))
        if view == 'back':
            s.poly([(13, 20 + b), (16, 30), (19, 20 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 18 + b, 8, 8.4, 'b', ('bd', 'bl'))
        roo_ears(s, 16, 4, b, 6)
        s.ell(16, 7 + b, 5.2, 4.4, 'b', ('bd', 'bl'))
        s.rect(11, 4 + b, 20, 5 + b, 'h', None)
        s.rect(8, 21 + b, 23, 23 + b, 'y', ('yd', None))
        if view == 'front':
            s.ell(16, 18 + b, 4.4, 5, 'c', None, ol=False)
            s.rect(13, 20 + b, 18, 24 + b, 'y', ('yd', None)); s.px([(15, 22 + b), (16, 22 + b)], 'r')
            s.ell(16, 9 + b, 2.6, 1.6, 'bl', None, ol=False); s.px([(15, 8 + b), (16, 8 + b)], 'n')
            eyes(s, 6 + b, 13, 17, 'angry', h=2)
            for sd in (-1, 1):
                glove(s, 16 + sd * 9, 13, b, 1.5)
        else:
            s.line([(19, 5 + b), (23, 9 + b)], 'h')
    return s.outline()


# ===================== CHARDONS =====================
PT = dict(o='#141e10', e='#141e10', w='#ffffff', g='#6abf4a', gd='#3a8a2a', gl='#a8e07a', p='#c07af0', pd='#8a4ac8', pl='#e8b8ff',
          s='#e8f0c8', k='#ff8ac0', v='#a6e05a', vd='#5aa02a')


def spiny(s, cx, cy, rx, ry, b, n=14):
    for i in range(n):
        a = i * 2 * math.pi / n
        x, y = cx + math.cos(a) * (rx + 1), cy + math.sin(a) * (ry + 1) + b
        s.px([(x, y), (x + math.cos(a) * 1.2, y + math.sin(a) * 1.2)], 's')
    s.ell(cx, cy + b, rx, ry, 'g', ('gd', 'gl'))
    for i in range(6):
        a = i * 1.05 + .3
        s.px([(cx + math.cos(a) * rx * .5, cy + math.sin(a) * ry * .5 + b)], 'gd')


def tuft(s, cx, y, w, h, b, f):
    for i in range(int(w * 2) + 1):
        x = cx - w + i
        s.line([(cx, y + 2 + b), (x + math.sin(f + i) * .4, y - h + abs(i - w) * .5 + b)], 'p' if i % 2 else 'pl')
    s.ell(cx, y + 2 + b, w * .55, 1.8, 'gd', ('o', None))


def spleaf(s, x0, y0, x1, y1, b):
    s.line([(x0, y0 + b), (x1, y1 + b)], 'g', ol=True, w=2)
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    s.px([(mx, my - 2 + b), (x1, y1 - 2 + b), (mx + 1, my + 2 + b)], 's')


def s69(view, f):
    s = Spr(PT); b = bob(f)
    if view == 'side':
        s.rect(13 + swing(f), 27, 14 + swing(f), 28, 'gd'); s.rect(17 - swing(f), 27, 18 - swing(f), 28, 'gd')
        tuft(s, 15, 11, 3.5, 6, b, f)
        spiny(s, 16, 20, 6, 6, b)
        spleaf(s, 19, 21, 25, 19, b)
        eye_side(s, 19, 18 + b, h=2); s.px([(21, 22 + b)], 'e')
    else:
        s.rect(13, 27, 14, 28 - lift(f, -1), 'gd'); s.rect(18, 27, 19, 28 - lift(f, 1), 'gd')
        for sd in (-1, 1):
            spleaf(s, 16 + sd * 5, 21, 16 + sd * 11, 18, b)
        tuft(s, 16, 11, 4, 6, b, f)
        spiny(s, 16, 20, 6.4, 6.2, b)
        if view == 'front':
            eyes(s, 18 + b, 13, 17, h=2); s.px([(15, 22 + b), (16, 22 + b)], 'e'); s.px([(12, 21 + b), (19, 21 + b)], 'k')
    return s.outline()


def s70(view, f):
    s = Spr(PT); b = bob(f)
    if view == 'side':
        s.rect(12 + swing(f), 26, 14 + swing(f), 28, 'gd'); s.rect(17 - swing(f), 26, 19 - swing(f), 28, 'gd')
        tuft(s, 15, 8, 5, 7, b, f)
        spiny(s, 16, 18, 7.4, 8, b, 18)
        spleaf(s, 20, 19, 28, 15, b); spleaf(s, 12, 21, 5, 25, b)
        eye_side(s, 20, 15 + b, 'angry', h=2); s.px([(23, 20 + b), (22, 21 + b)], 'e'); s.px([(23, 23 + b)], 'v')
    else:
        s.rect(12, 26, 14, 28 - lift(f, -1), 'gd'); s.rect(18, 26, 20, 28 - lift(f, 1), 'gd')
        for sd in (-1, 1):
            spleaf(s, 16 + sd * 6, 19, 16 + sd * 13, 14, b); spleaf(s, 16 + sd * 6, 22, 16 + sd * 12, 25, b)
        tuft(s, 16, 8, 5.5, 7, b, f)
        spiny(s, 16, 18, 7.6, 8, b, 18)
        if view == 'front':
            eyes(s, 15 + b, 12, 18, 'angry', h=2); s.px([(14, 21 + b), (15, 20 + b), (16, 20 + b), (17, 21 + b)], 'e')
            s.px([(15, 23 + b)], 'v')
    return s.outline()


def s71(view, f):
    s = Spr(PT); b = bob(f)
    if view == 'side':
        s.rect(12 + swing(f), 24, 14 + swing(f), 28, 'gd'); s.rect(17 - swing(f), 24, 19 - swing(f), 28, 'gd')
        tuft(s, 15, 6, 6, 6, b, f)
        spiny(s, 15, 17, 6.6, 9, b, 20)
        for (x0, y0, x1, y1) in ((19, 14, 28, 9), (19, 19, 29, 19), (11, 16, 4, 12), (11, 21, 3, 24)):
            spleaf(s, x0, y0, x1, y1, b)
        s.line([(23, 20 + b), (24, 30)], 'gd', ol=True)
        eye_side(s, 19, 13 + b, 'angry', h=2)
    else:
        s.rect(11, 24, 13, 28 - lift(f, -1), 'gd'); s.rect(19, 24, 21, 28 - lift(f, 1), 'gd')
        for sd in (-1, 1):
            for (x0, y0, x1, y1) in ((6, 13, 15, 7), (6, 18, 15, 18), (6, 22, 14, 26)):
                spleaf(s, 16 + sd * x0, y0, 16 + sd * x1, y1, b)
        tuft(s, 16, 6, 7, 6, b, f)
        spiny(s, 16, 17, 7, 9, b, 20)
        for y in (13, 18, 23):
            s.line([(12, y + b), (20, y + b)], 'gd')
        if view == 'front':
            eyes(s, 12 + b, 12, 18, 'angry', h=2); s.px([(14, 16 + b), (15, 16 + b), (16, 16 + b), (17, 16 + b)], 'e')
    return s.outline()


# ===================== POISSONS-LIONS =====================
PF = dict(o='#1e1018', e='#1e1018', w='#ffffff', b='#ff8a6a', bd='#c04a3a', bl='#ffc8b0', s='#fff4ec', f='#ff5a8a', fd='#b02a5a',
          v='#a6e05a', vd='#5aa02a', k='#ff9ab0', u='#e8fbff')


def spines(s, cx, y, n, L, spread, b, f, tip=False):
    for i in range(n):
        a = -math.pi / 2 + (i - (n - 1) / 2) * spread
        x1, y1 = cx + math.cos(a) * L, y + math.sin(a) * L + b + (f % 2) * (i % 2)
        s.line([(cx + (i - (n - 1) / 2) * 1.2, y + b), (x1, y1)], 's' if i % 2 else 'f')
        if tip:
            s.px([(x1, y1 - 1)], 'v')


def fan_fin(s, x, y, sd, L, b, f):
    for i in range(4):
        a = (math.pi if sd < 0 else 0) + sd * (-.5 + i * .35) + (f % 2) * .08 * sd
        s.line([(x, y + b), (x + math.cos(a) * L, y + math.sin(a) * L + b)], 'f' if i % 2 else 's')


def s72(view, f):
    s = Spr(PF); fl = [0, -1, -1, 0][f]
    if view == 'side':
        spines(s, 13, 14, 6, 7, .28, fl, f)
        s.poly([(6, 18 + fl), (1, 13 + fl), (2, 23 + fl)], 'f', ('fd', None))
        s.ell(14, 18 + fl, 8, 5, 'b', ('bd', 'bl'))
        for x in (10, 13, 16):
            s.line([(x, 14 + fl), (x, 22 + fl)], 's')
        fan_fin(s, 14, 21, 1, 7, fl, f)
        eye_side(s, 18, 16 + fl, h=2); s.px([(22, 19 + fl)], 'e')
        s.ell(26, 10 - (f % 3), .8, .8, 'u', None)
    else:
        spines(s, 16, 13, 7, 8, .32, fl, f)
        for sd in (-1, 1):
            fan_fin(s, 16 + sd * 5, 20, sd, 8, fl, f)
        s.ell(16, 18 + fl, 6, 6, 'b', ('bd', 'bl'))
        for x in (12, 16, 20):
            s.line([(x, 13 + fl), (x, 23 + fl)], 's')
        if view == 'front':
            eyes(s, 16 + fl, 12, 18, h=2); s.px([(15, 21 + fl), (16, 21 + fl)], 'e')
        else:
            s.poly([(16, 23 + fl), (12, 29 + fl), (20, 29 + fl)], 'f', ('fd', None))
    return s.outline()


def s73(view, f):
    s = Spr(PF); fl = [0, -1, -1, 0][f]
    if view == 'side':
        spines(s, 13, 11, 9, 10, .22, fl, f, True)
        s.poly([(5, 17 + fl), (0, 10 + fl), (0, 25 + fl)], 'f', ('fd', None))
        s.ell(14, 17 + fl, 9.4, 6.4, 'b', ('bd', 'bl'))
        for x in (8, 11, 14, 17):
            s.line([(x, 12 + fl), (x, 22 + fl)], 's')
        fan_fin(s, 15, 21, 1, 9, fl, f); fan_fin(s, 20, 14, 1, 5, fl, f)
        eye_side(s, 20, 14 + fl, 'angry', h=2); s.px([(24, 18 + fl), (23, 19 + fl)], 'e')
    else:
        spines(s, 16, 11, 9, 10, .28, fl, f, True)
        for sd in (-1, 1):
            fan_fin(s, 16 + sd * 6, 19, sd, 10, fl, f); fan_fin(s, 16 + sd * 5, 23, sd, 7, fl, f)
        s.ell(16, 17 + fl, 7.4, 7, 'b', ('bd', 'bl'))
        for x in (11, 14, 18, 21):
            s.line([(x, 11 + fl), (x, 23 + fl)], 's')
        if view == 'front':
            eyes(s, 15 + fl, 12, 18, 'angry', h=2); s.px([(14, 20 + fl), (15, 21 + fl), (16, 21 + fl), (17, 20 + fl)], 'e')
            for sd in (-1, 1):
                s.line([(16 + sd * 3, 22 + fl), (16 + sd * 4, 25 + fl)], 'f')
        else:
            s.poly([(16, 22 + fl), (11, 30), (21, 30)], 'f', ('fd', None))
    return s.outline()


# ===================== GÉODES =====================
PG = dict(o='#1a1418', e='#1a1418', w='#ffffff', r='#8a7a6a', rd='#5a4e44', rl='#b8a896', c='#b06aff', cd='#7a3ac8', cl='#e8c8ff',
          k='#ff9ab0', y='#fff0ff')


def crystals(s, pts, b):
    for (x, y, h, w) in pts:
        s.poly([(x - w, y + b), (x - w * .6, y - h + 1 + b), (x, y - h + b), (x + w * .6, y - h + 1 + b), (x + w, y + b)], 'c', ('cd', 'cl'), sh=(.3, .2))
        s.px([(x - 1, y - h + 2 + b)], 'y')


def crack_open(s, cx, y, w, b):
    pts = [(cx - w, y + b)]
    for i in range(1, 7):
        pts.append((cx - w + i * w / 3, y + (2 if i % 2 else -1) + b))
    s.poly(pts + [(cx + w, y - 4 + b), (cx - w, y - 4 + b)], 'cd', None, ol=False)


def s74(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        s.rect(12 + swing(f), 26, 14 + swing(f), 28, 'rd'); s.rect(18 - swing(f), 26, 20 - swing(f), 28, 'rd')
        s.ell(16, 20 + b, 8, 7, 'r', ('rd', 'rl'))
        crystals(s, [(13, 15, 5, 2), (16, 14, 6, 1.6)], b)
        s.ell(16, 20 + b, 8, 7, 'r', ('rd', 'rl')) if False else None
        s.line([(9, 17 + b), (12, 16 + b), (14, 18 + b), (18, 16 + b), (22, 17 + b)], 'o')
        eye_side(s, 20, 20 + b, h=2); s.px([(23, 23 + b)], 'e')
    else:
        s.rect(11, 26, 13, 28 - lift(f, -1), 'rd'); s.rect(19, 26, 21, 28 - lift(f, 1), 'rd')
        crystals(s, [(12, 15, 5, 2), (16, 14, 7, 2), (20, 15, 5, 2)], b)
        s.poly([(8, 16 + b), (11, 17 + b), (13, 15 + b), (16, 17 + b), (19, 15 + b), (21, 17 + b), (24, 16 + b), (24, 22 + b), (20, 27 + b), (12, 27 + b), (8, 22 + b)], 'r', ('rd', 'rl'))
        if view == 'front':
            eyes(s, 20 + b, 12, 18, h=2); s.px([(15, 24 + b), (16, 24 + b)], 'e'); s.px([(11, 23 + b), (20, 23 + b)], 'k')
        else:
            s.px([(12, 21 + b), (19, 23 + b), (16, 19 + b)], 'rd')
    return s.outline()


def s75(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        s.rect(11 + swing(f), 25, 13 + swing(f), 28, 'rd'); s.rect(18 - swing(f), 25, 20 - swing(f), 28, 'rd')
        crystals(s, [(8, 14, 6, 2), (12, 12, 8, 2), (16, 13, 6, 2)], b)
        s.ell(16, 19 + b, 9, 7.6, 'r', ('rd', 'rl'))
        s.rect(21, 18 + b, 25, 22 + b, 'r', ('rd', 'rl')); crystals(s, [(24, 18, 3, 1.4)], b)
        eye_side(s, 21, 17 + b, 'angry', h=2)
    else:
        s.rect(10, 25, 12, 28 - lift(f, -1), 'rd'); s.rect(20, 25, 22, 28 - lift(f, 1), 'rd')
        crystals(s, [(9, 14, 6, 2), (13, 12, 8, 2), (19, 12, 8, 2), (23, 14, 6, 2), (16, 11, 9, 2)], b)
        for sd in (-1, 1):
            s.rect(16 + sd * 10 - (2 if sd < 0 else 0), 17 + b, 16 + sd * 10 + (0 if sd < 0 else 2), 23 + b, 'r', ('rd', 'rl'))
        s.ell(16, 19 + b, 9.4, 7.6, 'r', ('rd', 'rl'))
        if view == 'front':
            eyes(s, 17 + b, 12, 18, 'angry', h=2); s.px([(14, 22 + b), (15, 22 + b), (16, 22 + b), (17, 22 + b)], 'e')
            s.line([(9, 21 + b), (11, 24 + b)], 'c')
    return s.outline()


def s76(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        s.rect(10 + swing(f), 24, 13 + swing(f), 28, 'rd'); s.rect(18 - swing(f), 24, 21 - swing(f), 28, 'rd')
        crystals(s, [(6, 12, 7, 2), (10, 10, 9, 2.2), (14, 11, 7, 2)], b)
        s.ell(15, 17 + b, 9.6, 8.4, 'r', ('rd', 'rl'))
        s.line([(8, 15 + b), (12, 19 + b), (10, 23 + b)], 'c')
        s.ell(22, 8 + b, 4, 3.6, 'r', ('rd', 'rl')); crystals(s, [(21, 5, 4, 1.4), (23, 5, 3, 1.2)], b)
        eye_side(s, 23, 7 + b, 'angry', h=2)
        s.rect(20, 17 + b, 26, 20 + b, 'r', ('rd', 'rl')); s.ell(27, 18.5 + b, 2.6, 2.6, 'c', ('cd', 'cl'))
    else:
        s.rect(9, 24, 12, 28 - lift(f, -1), 'rd'); s.rect(20, 24, 23, 28 - lift(f, 1), 'rd')
        crystals(s, [(7, 13, 7, 2), (25, 13, 7, 2), (10, 11, 8, 2)], b); crystals(s, [(22, 11, 8, 2)], b)
        for sd in (-1, 1):
            s.rect(16 + sd * 10 - (2 if sd < 0 else 0), 15 + b, 16 + sd * 10 + (0 if sd < 0 else 2), 21 + b, 'r', ('rd', 'rl'))
            s.ell(16 + sd * 10 - (1 if sd < 0 else -1), 23 + b, 2.6, 2.6, 'c', ('cd', 'cl'))
        s.ell(16, 18 + b, 9.4, 8.4, 'r', ('rd', 'rl'))
        s.ell(16, 8 + b, 5, 4.4, 'r', ('rd', 'rl'))
        crystals(s, [(13, 5, 4, 1.4), (16, 4, 5, 1.6), (19, 5, 4, 1.4)], b)
        if view == 'front':
            eyes(s, 7 + b, 13, 17, 'angry', h=2)
            s.line([(12, 14 + b), (15, 18 + b), (13, 22 + b)], 'c'); s.line([(20, 15 + b), (18, 20 + b)], 'c')
            s.ell(16, 18 + b, 2, 2, 'c', ('cd', 'cl'))
    return s.outline()


# ===================== CARACALS =====================
PC = dict(o='#1e1410', e='#1e1410', w='#ffffff', b='#d8a060', bd='#a8703a', bl='#f0c890', c='#f8e8d0', m='#2a1e1a', f='#ff7a2a',
          fd='#d4401a', fl='#ffd84a', k='#ff9ab0', n='#c87a6a', g='#8ad05a')


def flame_tuft(s, x, y, b, f, h=4):
    sw = [0, 1, 0, -1][f] * .6
    s.poly([(x - 1.4, y + b), (x + sw, y - h + b), (x + 1.4, y + b)], 'f', ('fd', 'fl'), sh=(.6, .2))


def cat_ears(s, cx, y, w, h, b, f, tuft=4):
    for sd in (-1, 1):
        x = cx + sd * w
        s.poly([(x - 2.2, y + 2 + b), (x + sd * .5, y - h + b), (x + 2.2, y + 2 + b)], 'b', ('bd', 'm'))
        s.line([(x + sd * .5, y - h + 1 + b), (x + sd * .5, y - h + 3 + b)], 'm')
        flame_tuft(s, x + sd * .5, y - h + 1, b, f, tuft)


def s77(view, f):
    s = Spr(PC); b = bob(f)
    if view == 'side':
        for x, dx in ((9, swing(f)), (12, -swing(f)), (17, swing(f)), (20, -swing(f))):
            s.rect(x + dx, 24, x + 1 + dx, 28, 'b', ('bd', None))
        s.line([(7, 20 + b), (4, 15 + b), (5, 12 + b)], 'b', ol=True, w=2); flame_tuft(s, 5.5, 12, b, f, 3)
        s.ell(14, 21 + b, 7, 4.4, 'b', ('bd', 'bl'))
        s.ell(15, 23 + b, 4, 2, 'c', None, ol=False)
        s.ell(21, 14 + b, 4.6, 4.2, 'b', ('bd', 'bl'))
        s.poly([(18, 11 + b), (19, 4 + b), (21, 11 + b)], 'b', ('bd', 'm')); flame_tuft(s, 19, 5, b, f, 4)
        s.ell(24, 16 + b, 2.2, 1.6, 'c', None, ol=False); s.px([(26, 15 + b)], 'n')
        eye_side(s, 22, 13 + b, h=2)
    else:
        for sd in (-1, 1):
            s.rect(16 + sd * 4 - (1 if sd < 0 else 0), 24, 16 + sd * 4 + (0 if sd < 0 else 1), 28 - lift(f, sd), 'b', ('bd', None))
        if view == 'back':
            s.line([(16, 24 + b), (21, 20 + b), (22, 16 + b)], 'b', ol=True, w=2); flame_tuft(s, 22.5, 16, b, f, 3)
        s.ell(16, 21 + b, 6.4, 5.4, 'b', ('bd', 'bl'))
        cat_ears(s, 16, 9, 4, 6, b, f, 4)
        s.ell(16, 13 + b, 5.6, 4.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 22 + b, 3.4, 3.6, 'c', None, ol=False)
            s.ell(16, 15.5 + b, 2.8, 1.8, 'c', None, ol=False); s.px([(15, 15 + b), (16, 15 + b)], 'n')
            eyes(s, 12 + b, 12, 18, h=2); s.px([(12, 11 + b), (19, 11 + b)], 'm')
            s.px([(10, 15 + b), (21, 15 + b)], 'k')
    return s.outline()


def s78(view, f):
    s = Spr(PC); b = bob(f)
    if view == 'side':
        for x, dx in ((7, swing(f)), (11, -swing(f)), (18, swing(f)), (22, -swing(f))):
            s.rect(x + dx, 22, x + 1 + dx, 28, 'b', ('bd', None))
        s.line([(5, 18 + b), (2, 12 + b), (3, 8 + b)], 'b', ol=True, w=2); flame_tuft(s, 3.5, 8, b, f, 4)
        s.ell(14, 19 + b, 9, 5, 'b', ('bd', 'bl'))
        s.ell(15, 22 + b, 5, 2, 'c', None, ol=False)
        for i in range(5):
            flame_tuft(s, 16 + i * 1.6, 14 - i * .6, b, (f + i) % 4, 5)
        s.ell(23, 11 + b, 4.6, 4.2, 'b', ('bd', 'bl'))
        s.poly([(20, 8 + b), (21, 0 + b), (23, 8 + b)], 'b', ('bd', 'm')); flame_tuft(s, 21, 1, b, f, 5)
        s.ell(26, 13 + b, 2.4, 1.6, 'c', None, ol=False); s.px([(28, 12 + b)], 'n')
        eye_side(s, 24, 10 + b, 'angry', h=2)
    else:
        for sd in (-1, 1):
            s.rect(16 + sd * 5 - (1 if sd < 0 else 0), 22, 16 + sd * 5 + (0 if sd < 0 else 1), 28 - lift(f, sd), 'b', ('bd', None))
        if view == 'back':
            s.line([(16, 23 + b), (22, 19 + b), (24, 14 + b)], 'b', ol=True, w=2); flame_tuft(s, 24.5, 14, b, f, 4)
        s.ell(16, 19 + b, 7.4, 6, 'b', ('bd', 'bl'))
        for i in range(-3, 4):
            flame_tuft(s, 16 + i * 2.4, 16 - abs(i) * .5, b, (f + i) % 4, 5 - abs(i) * .4)
        cat_ears(s, 16, 6, 4.4, 7, b, f, 5)
        s.ell(16, 10 + b, 5.6, 4.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 21 + b, 3.6, 3.6, 'c', None, ol=False)
            s.ell(16, 12.5 + b, 2.8, 1.8, 'c', None, ol=False); s.px([(15, 12 + b), (16, 12 + b)], 'n')
            eyes(s, 9 + b, 12, 18, 'angry', h=2); s.px([(12, 8 + b), (19, 8 + b)], 'm')
    return s.outline()


SPECIES = {66: (s66, PK), 67: (s67, PK), 68: (s68, PK), 69: (s69, PT), 70: (s70, PT), 71: (s71, PT), 72: (s72, PF), 73: (s73, PF),
           74: (s74, PG), 75: (s75, PG), 76: (s76, PG), 77: (s77, PC), 78: (s78, PC)}
