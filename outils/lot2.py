"""Capture Donjon — outils/lot2.py : créatures 10 à 18.
Insecte → Vol : lucioles (ver luisant, chrysalide qui brille, luciole-lanterne).
Insecte/Poison : mantes orchidées (faux crème, capuche de pétales roses).
Normal/Vol : chouettes effraies (disque facial en cœur, aigrettes, ailes-cape étoilées)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== LUCIOLES =====================
PL = dict(o='#141a10', e='#141a10', w='#ffffff', b='#8bbf4a', bd='#5a8a2e', bl='#c4e67a', y='#fff27a', yd='#ffc23f', yl='#ffffe8',
          a='#3a2a1a', g='#cfe8ff', gd='#8fb0d8', c='#8a7a3a', cd='#5a4a20', cl='#b8a860', k='#ff9ab0')


def glow(s, x, y, r):
    s.ell(x, y, r, r, 'y', ('yd', 'yl'), sh=(.55, .2))


def s10(view, f):
    s = Spr(PL); b = bob(f)
    if view == 'side':
        for i, x in enumerate((8, 12, 16, 20)):
            s.px([(x + (swing(f) if i % 2 else -swing(f)), 27), (x + (swing(f) if i % 2 else -swing(f)), 28)], 'a')
        glow(s, 4.5, 16 + b, 2.8)
        s.ell(8, 20 + b, 3.2, 3.2, 'b', ('bd', 'bl')); s.ell(12.5, 22 + b, 3.6, 3.8, 'b', ('bd', 'bl'))
        s.ell(20, 21 + b, 6, 5.8, 'b', ('bd', 'bl'))
        s.line([(21, 15 + b), (23, 10 + b)], 'a'); s.px([(23, 9 + b), (24, 9 + b)], 'y')
        eye_side(s, 22, 19 + b); s.px([(25, 23 + b), (26, 24 + b)], 'a')
    else:
        for i, x in enumerate((11, 14, 17, 20)):
            s.rect(x, 27, x, 28 - lift(f, -1 if i < 2 else 1), 'a')
        back = view == 'back'
        s.ell(22, 15 + b, 3.4, 3, 'b', ('bd', 'bl')); s.ell(24.5, 11 + b, 3, 2.6, 'b', ('bd', 'bl'))
        glow(s, 25.5, 7 + b, 2.8)
        s.ell(15, 21 + b, 7, 6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(15 + sd * 3, 16 + b), (15 + sd * 6, 10 + b)], 'a'); s.px([(15 + sd * 6, 9 + b)], 'y')
        if not back:
            eyes(s, 19 + b, 11, 17); s.px([(10, 23 + b), (20, 23 + b)], 'k'); s.px([(14, 24 + b), (15, 24 + b)], 'a')
        else:
            s.line([(10, 21 + b), (20, 21 + b)], 'bd')
    return s.outline()


def s11(view, f):
    s = Spr(PL); fl = [0, 1, 1, 0][f]
    s.line([(16, 0), (16, 5)], 'g')
    if view == 'side':
        s.poly([(12, 6 + fl), (20, 7 + fl), (22, 16 + fl), (19, 27 + fl), (14, 28 + fl), (10, 18 + fl)], 'c', ('cd', 'cl'))
        s.line([(13, 12 + fl), (16, 15 + fl), (14, 19 + fl)], 'y'); s.line([(18, 20 + fl), (16, 24 + fl)], 'y')
        s.rect(18, 12 + fl, 21, 13 + fl, 'o'); s.px([(20, 12 + fl)], 'y')
        s.line([(11, 9 + fl), (20, 10 + fl)], 'cd'); s.line([(10, 20 + fl), (20, 22 + fl)], 'cd')
    else:
        s.ell(16, 17 + fl, 7, 11, 'c', ('cd', 'cl'))
        for y in (10, 20, 24):
            s.line([(10, y + fl), (22, y + fl)], 'cd')
        s.poly([(16, 28 + fl), (13, 30), (19, 30)], 'c', ('cd', None))
        if view == 'front':
            s.rect(11, 13 + fl, 20, 15 + fl, 'o'); s.px([(12, 14 + fl), (13, 14 + fl), (18, 14 + fl), (19, 14 + fl)], 'y')
            s.line([(12, 18 + fl), (15, 21 + fl), (13, 23 + fl)], 'y'); s.line([(20, 17 + fl), (18, 22 + fl)], 'y')
        else:
            s.line([(16, 9 + fl), (16, 26 + fl)], 'y'); s.line([(13, 16 + fl), (19, 18 + fl)], 'y')
    return s.outline()


def s12(view, f):
    s = Spr(PL); b = bob(f); fw = [0, 1, 2, 1][f]
    if view == 'side':
        s.ell(10, 9 + fw, 7, 3, 'g', ('gd', None), rot=-.6); s.ell(9, 14 + fw, 6, 2.4, 'g', ('gd', None), rot=-.2)
        glow(s, 9, 21 + b, 5)
        s.line([(6, 19 + b), (11, 17 + b)], 'yd'); s.line([(6, 23 + b), (12, 21 + b)], 'yd')
        s.ell(16, 16 + b, 4, 3.6, 'cd', ('o', 'c'))
        s.ell(21, 12 + b, 4, 3.6, 'b', ('bd', 'bl'))
        s.line([(22, 8 + b), (25, 3 + b)], 'a'); s.px([(25, 2 + b), (26, 2 + b)], 'y')
        eye_side(s, 22, 11 + b, 'shine', h=2)
        for x in (15, 17):
            s.line([(x, 19 + b), (x + 1, 24 + b)], 'a')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 8, 11 - fw, 7, 3.2, 'g', ('gd', None), rot=sd * (.5 + fw * .08))
            s.ell(16 + sd * 7, 17 - fw * .5, 5.5, 2.4, 'g', ('gd', None), rot=sd * -.3)
        glow(s, 16, 23 + b, 5.2)
        for y in (21, 24):
            s.line([(12, y + b), (20, y + b)], 'yd')
        s.ell(16, 16 + b, 4.2, 3.4, 'cd', ('o', 'c'))
        s.ell(16, 11 + b, 4.4, 3.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 2, 8 + b), (16 + sd * 5, 3 + b)], 'a'); s.px([(16 + sd * 5, 2 + b)], 'y')
            s.line([(16 + sd * 3, 18 + b), (16 + sd * 5, 21 + b)], 'a')
        if view == 'front':
            eyes(s, 10 + b, 13, 17, 'shine', h=2); s.px([(15, 13 + b), (16, 13 + b)], 'a')
    return s.outline()


# ===================== MANTES ORCHIDÉES =====================
PM = dict(o='#1a1024', e='#1a1024', w='#ffffff', b='#a066d8', bd='#6a3a9a', bl='#d0a8ff', p='#ff9ad5', pd='#d4609a', pl='#ffd0ea',
          s='#f0e6ff', sd='#b8a8d8', g='#b8ff6a', gd='#5ac02a', k='#ff7ab0')


def mhead(s, cx, cy, sc, b, view):
    s.poly([(cx - 6 * sc, cy - 3 * sc + b), (cx + 6 * sc, cy - 3 * sc + b), (cx, cy + 4 * sc + b)], 'b', ('bd', 'bl'))
    if view != 'back':
        for sd in (-1, 1):
            s.ell(cx + sd * 4.6 * sc, cy - 2.4 * sc + b, 2.2 * sc, 2.4 * sc, 'g', ('gd', None))
            s.px([(cx + sd * 4.6 * sc - (1 if sd < 0 else 0), cy - 2 * sc + b)], 'e')
        s.px([(cx - 1, cy + 2 * sc + b), (cx, cy + 2 * sc + b)], 'o')


def scythe(s, sd, x, y, L, up=False):
    if up:
        s.poly([(x, y), (x + sd * 2, y - L), (x + sd * 4, y - L + 1), (x + sd * 3, y - 2), (x + sd * 1, y + 1)], 's', ('sd', None))
        s.px([(x + sd * 3, y - L + 2), (x + sd * 3, y - L + 4)], 'sd')
    else:
        s.poly([(x, y), (x + sd * L, y - 2), (x + sd * (L + 1), y + 2), (x + sd * (L - 2), y + 1), (x + sd * 2, y + 3)], 's', ('sd', None))


def legs6(s, f, y0, xs, y1=29):
    for i, x in enumerate(xs):
        sd = -1 if x < 16 else 1
        s.line([(16 + sd * 2, y0), (x, y1 - lift(f, sd))], 'bd')


def s13(view, f):
    s = Spr(PM); b = bob(f)
    if view == 'side':
        for x in (11, 15, 19):
            s.line([(15, 23), (x + swing(f) * (1 if x != 15 else -1), 29)], 'bd')
        s.ell(12, 23 + b, 5, 3.4, 'b', ('bd', 'bl'), rot=.2)
        s.ell(17, 20 + b, 2.4, 3, 'b', ('bd', 'bl'))
        s.poly([(17, 13 + b), (25, 12 + b), (22, 19 + b)], 'b', ('bd', 'bl'))
        s.ell(22, 13.5 + b, 2.2, 2.2, 'g', ('gd', None)); s.px([(23, 14 + b)], 'e')
        s.line([(20, 12 + b), (17, 6 + b)], 'bd')
        scythe(s, 1, 18, 20 + b, 6)
    else:
        legs6(s, f, 24 + b, [9, 23, 11, 21])
        s.ell(16, 25 + b, 4.4, 3.4, 'b', ('bd', 'bl'))
        s.ell(16, 20.5 + b, 2.8, 2.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 2, 12 + b), (16 + sd * 6, 5 + b)], 'bd')
            scythe(s, sd, 16 + sd * 2, 20 + b, 6)
        mhead(s, 16, 14, 1.0, b, view)
    return s.outline()


def s14(view, f):
    s = Spr(PM); b = bob(f)
    if view == 'side':
        for x in (10, 14, 18):
            s.line([(14, 23), (x + swing(f) * (1 if x != 14 else -1), 29)], 'bd')
        s.ell(11, 21 + b, 5.6, 3.6, 'b', ('bd', 'bl'), rot=.3)
        s.ell(15, 10 + b, 3, 6, 'p', ('pd', 'pl'), rot=-.5)
        s.ell(17, 18 + b, 2.6, 4, 'b', ('bd', 'bl'))
        s.poly([(17, 9 + b), (26, 8 + b), (23, 15 + b)], 'b', ('bd', 'bl'))
        s.ell(23, 9.5 + b, 2.2, 2.2, 'g', ('gd', None)); s.px([(24, 10 + b)], 'e')
        scythe(s, 1, 18, 17 + b, 8)
    else:
        legs6(s, f, 24 + b, [8, 24, 10, 22])
        for sd in (-1, 1):
            s.ell(16 + sd * 7, 9 + b, 3, 6, 'p', ('pd', 'pl'), rot=sd * .5)
        s.ell(16, 24 + b, 5, 4, 'b', ('bd', 'bl'))
        s.ell(16, 18.5 + b, 3, 3.4, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            scythe(s, sd, 16 + sd * 2, 18 + b, 8)
        mhead(s, 16, 11, 1.1, b, view)
    return s.outline()


def s15(view, f):
    s = Spr(PM); b = bob(f)
    if view == 'side':
        for x in (9, 13, 17):
            s.line([(13, 24), (x + swing(f) * (1 if x != 13 else -1), 29)], 'bd')
        for i, (x, y, r) in enumerate(((7, 12, -.9), (6, 18, -.3))):
            s.ell(x, y + b, 3.4, 7, 'p', ('pd', 'pl'), rot=r)
        s.ell(11, 22 + b, 6, 3.8, 'b', ('bd', 'bl'), rot=.3)
        s.ell(16, 15 + b, 3, 6, 'b', ('bd', 'bl'), rot=.2)
        s.poly([(17, 5 + b), (27, 4 + b), (24, 11 + b)], 'b', ('bd', 'bl'))
        s.ell(24, 5.5 + b, 2.2, 2.2, 'g', ('gd', None)); s.px([(25, 6 + b)], 'e')
        s.ell(19, 3 + b, 1.6, 2.6, 'p', ('pd', 'pl'), rot=-.4)
        scythe(s, 1, 19, 15 + b, 9, up=True)
    else:
        legs6(s, f, 25 + b, [8, 24, 11, 21])
        for sd in (-1, 1):
            s.ell(16 + sd * 9, 12 + b, 3.6, 8, 'p', ('pd', 'pl'), rot=sd * .35)
            s.ell(16 + sd * 8, 21 + b, 3, 6, 'p', ('pd', 'pl'), rot=sd * -.4)
        s.ell(16, 24 + b, 4.6, 4.4, 'b', ('bd', 'bl'))
        s.ell(16, 16.5 + b, 3.2, 4.4, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            scythe(s, sd, 16 + sd * 3, 16 + b, 10, up=True)
        mhead(s, 16, 8, 1.1, b, view)
        s.ell(16, 2.5 + b, 1.6, 2.4, 'p', ('pd', 'pl'))
    return s.outline()


# ===================== CHOUETTES EFFRAIES =====================
PO = dict(o='#1e140e', e='#1e140e', w='#ffffff', b='#d9b285', bd='#a87a4e', bl='#f2dcb8', f='#fff4e6', fd='#e6cfae', r='#8a5a32',
          k='#ff9f43', kd='#c86a1a', t='#e8a050', s='#6e4a2a', st='#fff1a8')


def face_disc(s, cx, cy, rx, ry, b):
    for sd in (-1, 1):
        s.ell(cx + sd * rx * .55, cy + b, rx * .62, ry, 'r', None, ol=False)
    for sd in (-1, 1):
        s.ell(cx + sd * rx * .55, cy + .4 + b, rx * .5, ry - .9, 'f', ('fd', None), ol=False)
    s.px([(cx - 1, cy - ry + 1 + b), (cx, cy - ry + 1 + b)], 'r')


def owl_eyes(s, cx, cy, b, gap=3, big=3):
    for sd in (-1, 1):
        x = cx + sd * gap - (big - 1 if sd < 0 else 0) - (0 if sd < 0 else 0)
        x = int(cx - gap - big + 1) if sd < 0 else int(cx + gap - 1)
        s.rect(x, cy + b, x + big - 1, cy + big - 1 + b, 'e', ol=False); s.px([(x, cy + b)], 'w')


def beak(s, cx, y, b):
    s.px([(cx - 1, y + b), (cx, y + b)], 'k'); s.px([(cx - 1, y + 1 + b)], 'kd'); s.px([(cx, y + 1 + b)], 'kd')


def talons(s, f, y=28, xs=(12, 18)):
    for i, x in enumerate(xs):
        sd = -1 if i == 0 else 1
        s.rect(x, y - lift(f, sd), x + 1, y + 1 - lift(f, sd), 't', ol=True)


def s16(view, f):
    s = Spr(PO); b = bob(f)
    if view == 'side':
        talons(s, f, 28, (14 + swing(f), 17 - swing(f)))
        s.poly([(10, 24 + b), (6, 28 + b), (11, 27 + b)], 'bd')
        s.ell(16, 21 + b, 7.6, 7.6, 'b', ('bd', 'bl'))
        s.ell(13, 22 + b, 3.4, 4.6, 'bd', ('s', None), rot=.2)
        s.ell(20, 19 + b, 3.4, 4.4, 'r', None, ol=False); s.ell(20.5, 19.4 + b, 2.6, 3.6, 'f', ('fd', None), ol=False)
        s.rect(21, 18 + b, 22, 20 + b, 'e', ol=False); s.px([(21, 18 + b)], 'w'); s.px([(23, 21 + b), (23, 22 + b)], 'k')
    else:
        talons(s, f)
        for sd in (-1, 1):
            s.ell(16 + sd * 7.6, 22 + b, 2.2, 4, 'bd', ('s', None), rot=sd * .2)
        s.ell(16, 21 + b, 8, 7.8, 'b', ('bd', 'bl'))
        if view == 'front':
            face_disc(s, 16, 19, 8, 5, b); owl_eyes(s, 16, 17, b, 2, 3); beak(s, 16, 21, b)
            s.px([(13, 25 + b), (18, 25 + b), (15, 26 + b)], 'bd')
        else:
            s.px([(12, 16 + b), (19, 15 + b), (16, 19 + b), (13, 23 + b), (20, 24 + b)], 'bd')
    return s.outline()


def tufts(s, cx, y, b, sc=1.0):
    for sd in (-1, 1):
        s.poly([(cx + sd * 3 * sc, y + 2 + b), (cx + sd * 7 * sc, y - 4 * sc + b), (cx + sd * 6 * sc, y + 3 + b)], 'b', ('bd', 'bl'))


def s17(view, f):
    s = Spr(PO); b = bob(f)
    if view == 'side':
        talons(s, f, 28, (13 + swing(f), 17 - swing(f)))
        s.poly([(9, 23 + b), (3, 28 + b), (10, 27 + b)], 'bd')
        s.poly([(17, 11 + b), (19, 4 + b), (21, 11 + b)], 'b', ('bd', 'bl'))
        s.ell(16, 19 + b, 7.4, 8.6, 'b', ('bd', 'bl'))
        s.poly([(18, 16 + b), (5, 17 + b), (8, 24 + b), (15, 26 + b)], 'bd', ('s', None))
        s.ell(20, 15 + b, 3.4, 4.2, 'r', None, ol=False); s.ell(20.5, 15.4 + b, 2.6, 3.4, 'f', ('fd', None), ol=False)
        s.rect(21, 14 + b, 22, 16 + b, 'e', ol=False); s.px([(21, 14 + b)], 'w'); s.px([(23, 17 + b), (23, 18 + b)], 'k')
    else:
        talons(s, f)
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 15 + b), (16 + sd * 13, 18 + b), (16 + sd * 12, 22 + b), (16 + sd * 7, 25 + b)], 'bd', ('s', None))
        tufts(s, 16, 9, b)
        s.ell(16, 19 + b, 7.8, 8.8, 'b', ('bd', 'bl'))
        if view == 'front':
            face_disc(s, 16, 15, 8, 5, b); owl_eyes(s, 16, 13, b, 2, 3); beak(s, 16, 17, b)
            for (x, y) in ((12, 22), (15, 24), (18, 22), (20, 25), (13, 26), (17, 27)):
                s.px([(x, y + b)], 's')
        else:
            for (x, y) in ((12, 14), (19, 13), (16, 18), (13, 22), (20, 23), (16, 25)):
                s.px([(x, y + b)], 's')
    return s.outline()


def s18(view, f):
    s = Spr(PO); b = bob(f); fw = [0, 1, 0, 1][f]
    if view == 'side':
        talons(s, f, 28, (13 + swing(f), 17 - swing(f)))
        s.poly([(17, 9 + b), (20, 1 + b), (22, 9 + b)], 'b', ('bd', 'bl'))
        s.poly([(16, 12 + b), (1, 6 + fw), (3, 14 + fw), (0, 18 + fw), (6, 22 + b), (13, 26 + b)], 'bd', ('s', None))
        for (x, y) in ((5, 10), (8, 15), (4, 17), (10, 20)):
            s.px([(x, y + fw)], 'st')
        s.ell(16, 18 + b, 7.6, 9.4, 'b', ('bd', 'bl'))
        s.ell(20, 13 + b, 3.6, 4.4, 'r', None, ol=False); s.ell(20.5, 13.4 + b, 2.8, 3.6, 'f', ('fd', None), ol=False)
        s.rect(21, 12 + b, 22, 14 + b, 'e', ol=False); s.px([(21, 12 + b)], 'w'); s.px([(23, 15 + b), (23, 16 + b)], 'k')
    else:
        talons(s, f)
        for sd in (-1, 1):
            s.poly([(16 + sd * 5, 12 + b), (16 + sd * 15.5, 4 + fw), (16 + sd * 14, 10 + fw), (16 + sd * 15.5, 14 + fw), (16 + sd * 13, 19 + fw), (16 + sd * 14, 23 + fw), (16 + sd * 7, 26 + b)], 'bd', ('s', None))
            for (x, y) in ((12, 8), (10, 14), (13, 18), (9, 20)):
                s.px([(16 + sd * x, y + fw)], 'st')
        tufts(s, 16, 7, b, 1.2)
        s.ell(16, 18 + b, 8, 9.6, 'b', ('bd', 'bl'))
        if view == 'front':
            face_disc(s, 16, 13, 8.4, 5.4, b); owl_eyes(s, 16, 11, b, 2, 3); beak(s, 16, 15, b)
            s.px([(11, 11 + b), (12, 10 + b), (20, 11 + b), (19, 10 + b)], 'e')
            for (x, y) in ((12, 21), (15, 23), (18, 21), (20, 24), (13, 25), (17, 26), (16, 20)):
                s.px([(x, y + b)], 'st' if (x + y) % 3 == 0 else 's')
        else:
            for (x, y) in ((12, 13), (19, 12), (16, 17), (13, 21), (20, 22), (16, 25)):
                s.px([(x, y + b)], 'st' if (x + y) % 3 == 0 else 's')
    return s.outline()


SPECIES = {10: (s10, PL), 11: (s11, PL), 12: (s12, PL), 13: (s13, PM), 14: (s14, PM), 15: (s15, PM), 16: (s16, PO), 17: (s17, PO), 18: (s18, PO)}
