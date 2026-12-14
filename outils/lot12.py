"""Capture Donjon — outils/lot12.py : créatures 134 à 143.
Les trois évolutions du loir : eau (oreilles-nageoires, queue-vague), électrik (antennes, queue-ressort),
feu (oreilles et queue de braise). Normal : jouet mécanique à clé. Roche/Eau : poissons cuirassés ;
tortues fossiles. Roche/Vol : oiseau-fossile à dents. Normal : wombat géant endormi."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing
from lot11 import big_tail

PMW = dict(o='#101828', e='#101828', w='#ffffff', b='#7ab8e8', bd='#3a78b8', bl='#c0e4ff', c='#e8f6ff', k='#ff9ab0', n='#1a3a5a',
           p='#ffb8c8', a='#3ad0c0', ad='#1f8a8a', al='#a0fff0', u='#e8fbff')
PME = dict(o='#18142a', e='#18142a', w='#ffffff', b='#c8b8f0', bd='#8a7ac8', bl='#ece4ff', c='#f8f4ff', k='#ff9ab0', n='#2a2048',
           p='#ffb8c8', a='#ffd84a', ad='#c89a1a', al='#fff4b0', u='#7af0ff')
PMF = dict(o='#1e1010', e='#1e1010', w='#ffffff', b='#d86a3a', bd='#9a3a1e', bl='#f8a070', c='#ffe0c0', k='#ff9ab0', n='#3a1a10',
           p='#ffb8c8', a='#ffd84a', ad='#ff7a2a', al='#fff4b0', u='#ffd84a')


def evo_dormouse(view, f, pal, kind):
    s = Spr(pal); b = bob(f)

    def tail(cx, cy, rot):
        if kind == 'eau':
            s.poly([(cx - 3, cy + 6 + b), (cx - 5, cy - 4 + b), (cx, cy - 8 + b), (cx + 5, cy - 6 + b), (cx + 3, cy - 3 + b), (cx + 1, cy - 4 + b), (cx + 2, cy + 6 + b)], 'a', ('ad', 'al'))
            s.px([(cx + 5, cy - 9 + b + (f % 2))], 'u')
        elif kind == 'elec':
            pts = [(cx + math.cos(t * 9) * (3 - t * 1.5), cy + 6 - t * 14 + b) for t in [i / 20 for i in range(21)]]
            s.line(pts, 'a', ol=True, w=2); s.px([(int(pts[-1][0]), int(pts[-1][1]) - 1)], 'u')
            if f % 2 == 0:
                s.px([(cx + 4, cy - 7 + b), (cx + 5, cy - 8 + b)], 'u')
        else:
            big_tail(s, cx, cy, 5, 8, b, rot)
            sw = [0, 1, 0, -1][f]
            s.poly([(cx - 3, cy - 5 + b), (cx + sw, cy - 13 + b), (cx + 3, cy - 5 + b)], 'a', ('ad', 'al'), sh=(.6, .2))

    def ears(cx, y):
        for sd in (-1, 1):
            if kind == 'eau':
                s.poly([(cx + sd * 3, y + 3 + b), (cx + sd * 9, y - 3 + b), (cx + sd * 6, y + 4 + b)], 'a', ('ad', 'al'))
            elif kind == 'elec':
                s.ell(cx + sd * 5, y + b, 3, 3, 'b', ('bd', 'p'))
                s.line([(cx + sd * 3, y - 2 + b), (cx + sd * 5, y - 7 + b)], 'bd'); s.ell(cx + sd * 5, y - 7.5 + b, 1.2, 1.2, 'a', ('ad', 'al'))
            else:
                s.ell(cx + sd * 5, y + b, 3.4, 3.4, 'b', ('bd', 'p'))
                s.poly([(cx + sd * 4, y - 2 + b), (cx + sd * 6 + [0, 1, 0, -1][f] * .5, y - 7 + b), (cx + sd * 7, y - 2 + b)], 'a', ('ad', 'al'))

    if view == 'side':
        s.rect(12 + swing(f), 26, 13 + swing(f), 28, 'bd'); s.rect(17 - swing(f), 26, 18 - swing(f), 28, 'bd')
        tail(7, 16, -.3)
        s.ell(15, 22 + b, 6, 5, 'b', ('bd', 'bl')); s.ell(16, 23 + b, 3, 3, 'c', None, ol=False)
        ears(18, 10)
        s.ell(19, 15 + b, 4.6, 4.2, 'b', ('bd', 'bl'))
        s.px([(23, 16 + b)], 'n'); eye_side(s, 20, 13 + b, h=3)
    else:
        s.rect(12, 26, 13, 28 - lift(f, -1), 'bd'); s.rect(18, 26, 19, 28 - lift(f, 1), 'bd')
        if view == 'front':
            tail(24, 15, .3)
        s.ell(16, 22 + b, 6, 5.4, 'b', ('bd', 'bl'))
        ears(16, 9)
        s.ell(16, 14 + b, 5.6, 4.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 23 + b, 3.4, 3.4, 'c', None, ol=False)
            eyes(s, 12 + b, 12, 18, h=3); s.px([(15, 16 + b), (16, 16 + b)], 'n'); s.px([(11, 16 + b), (20, 16 + b)], 'k')
            if kind == 'feu':
                s.px([(11, 16 + b), (20, 16 + b)], 'a')
            if kind == 'elec':
                s.px([(10, 15 + b), (21, 15 + b)], 'a')
        else:
            tail(16, 20, 0)
    return s.outline()


def s134(v, f): return evo_dormouse(v, f, PMW, 'eau')
def s135(v, f): return evo_dormouse(v, f, PME, 'elec')
def s136(v, f): return evo_dormouse(v, f, PMF, 'feu')


# ===================== JOUET MÉCANIQUE =====================
PJ = dict(o='#141418', e='#141418', w='#ffffff', m='#c8c8d8', md='#8a8a9a', ml='#f0f0f8', r='#e84a3a', rd='#a82a2a', u='#4a8ad8',
          ud='#2a5aa8', y='#ffd84a', yd='#c89a1a', k='#ff9ab0', g='#6ae07a')


def key(s, x, y, f, sd=1):
    s.line([(x, y), (x + sd * 3, y)], 'yd')
    if f % 2 == 0:
        s.ell(x + sd * 4.5, y - 2, 1.4, 1.8, 'y', ('yd', None)); s.ell(x + sd * 4.5, y + 2, 1.4, 1.8, 'y', ('yd', None))
    else:
        s.ell(x + sd * 4.5, y, 1.4, 3.6, 'y', ('yd', None))


def s137(view, f):
    s = Spr(PJ); b = [0, 1, 0, 1][f]
    s.rect(11, 25, 14, 28 - lift(f, -1), 'md', ('o', 'm')); s.rect(17, 25, 20, 28 - lift(f, 1), 'md', ('o', 'm'))
    for sd in (-1, 1):
        s.line([(16 + sd * 6, 17 + b), (16 + sd * 9, 20 + b - sd * (f % 2))], 'md', ol=True, w=2)
        s.ell(16 + sd * 9.5, 21 + b - sd * (f % 2), 1.6, 1.6, 'r', ('rd', None))
    s.rect(9, 14 + b, 22, 25 + b, 'u', ('ud', None))
    s.rect(11, 16 + b, 20, 23 + b, 'm', ('md', 'ml'))
    for (x, c) in ((13, 'r'), (16, 'y'), (19, 'g')):
        s.px([(x, 19 + b)], c)
    s.rect(10, 4 + b, 21, 13 + b, 'm', ('md', 'ml'))
    s.line([(15.5, 4 + b), (15.5, 1 + b)], 'md'); s.ell(15.5, 0.5 + b, 1.2, 1.2, 'r', None)
    if view == 'side':
        key(s, 9, 19 + b, f, -1)
        s.rect(18, 7 + b, 20, 9 + b, 'e', ol=False); s.px([(19, 7 + b)], 'w')
    elif view == 'front':
        for x in (12, 18):
            s.rect(x, 7 + b, x + 1, 9 + b, 'e', ol=False); s.px([(x, 7 + b)], 'w')
        s.line([(13, 11 + b), (18, 11 + b)], 'md')
    else:
        key(s, 15.5, 19 + b, f, 1)
    return s.outline()


# ===================== POISSONS CUIRASSÉS =====================
PA = dict(o='#141418', e='#141418', w='#ffffff', r='#8a8070', rd='#5a5246', rl='#b8ae9a', b='#4a7a8a', bd='#2a4a5a', bl='#7aa8b8',
          t='#f4ecd8', k='#ff9ab0', y='#ffd84a')


def armor_head(s, cx, cy, rx, ry, fl, view, angry=False, big=1.0):
    s.ell(cx, cy + fl, rx, ry, 'r', ('rd', 'rl'))
    s.line([(cx - rx + 2, cy - 1 + fl), (cx + rx - 2, cy - 1 + fl)], 'rd')
    if view == 'front':
        s.rect(cx - rx * .6, cy + ry * .4 + fl, cx + rx * .6 - 1, cy + ry * .4 + 1 + fl, 'o', None, ol=False)
        for i in range(int(rx)):
            s.px([(cx - rx * .6 + i * 1.3, cy + ry * .4 - 1 + fl)], 't')
        for sd in (-1, 1):
            x = int(cx + sd * rx * .45 - (1 if sd < 0 else 0))
            s.rect(x, int(cy - 3 + fl), x + 1, int(cy - 2 + fl), 'y', ol=False); s.px([(x + (1 if sd < 0 else 0), int(cy - 2 + fl))], 'e')
            if angry:
                s.px([(x + (1 if sd < 0 else 0), int(cy - 4 + fl))], 'o')


def s138(view, f):
    s = Spr(PA); fl = [0, -1, -1, 0][f]
    if view == 'side':
        s.poly([(5, 17 + fl), (0, 11 + fl), (1, 17 + fl), (0, 23 + fl)], 'b', ('bd', 'bl'))
        s.ell(12, 17 + fl, 7, 4.6, 'b', ('bd', 'bl'))
        s.ell(20, 16 + fl, 6, 5.4, 'r', ('rd', 'rl'))
        s.line([(22, 19 + fl), (26, 19 + fl)], 'o'); s.px([(23, 18 + fl), (25, 20 + fl)], 't')
        s.rect(20, 13 + fl, 21, 14 + fl, 'y', ol=False); s.px([(21, 14 + fl)], 'e')
        s.ell(13, 21 + fl, 2.4, 1.4, 'bd', None, rot=.5)
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 8, 21 + fl, 2.6, 1.6, 'bd', ('o', None), rot=sd * .5)
        if view == 'back':
            s.ell(16, 20 + fl, 5, 5, 'b', ('bd', 'bl')); s.poly([(16, 23 + fl), (12, 29 + fl), (20, 29 + fl)], 'b', ('bd', 'bl'))
        armor_head(s, 16, 16, 7.6, 6.6, fl, view)
    return s.outline()


def s139(view, f):
    s = Spr(PA); fl = [0, -1, -1, 0][f]
    if view == 'side':
        s.poly([(4, 17 + fl), (0, 7 + fl), (2, 17 + fl), (0, 27 + fl)], 'b', ('bd', 'bl'))
        s.ell(11, 17 + fl, 8, 6, 'b', ('bd', 'bl'))
        for x in (7, 11):
            s.poly([(x - 2, 12 + fl), (x, 8 + fl), (x + 2, 12 + fl)], 'r', ('rd', 'rl'))
        s.ell(21, 16 + fl, 8, 7, 'r', ('rd', 'rl'))
        s.poly([(23, 19 + fl), (31, 18 + fl), (30, 23 + fl), (23, 22 + fl)], 'o')
        for x in (24, 26, 28):
            s.px([(x, 19 + fl), (x + 1, 22 + fl)], 't')
        s.rect(22, 12 + fl, 23, 13 + fl, 'y', ol=False); s.px([(23, 13 + fl)], 'e'); s.px([(21, 11 + fl), (22, 11 + fl)], 'o')
    else:
        for sd in (-1, 1):
            s.ell(16 + sd * 11, 21 + fl, 3.4, 2, 'bd', ('o', None), rot=sd * .5)
            s.poly([(16 + sd * 6, 8 + fl), (16 + sd * 9, 3 + fl), (16 + sd * 9, 9 + fl)], 'r', ('rd', 'rl'))
        if view == 'back':
            s.ell(16, 20 + fl, 7, 6, 'b', ('bd', 'bl')); s.poly([(16, 24 + fl), (10, 31), (22, 31)], 'b', ('bd', 'bl'))
        armor_head(s, 16, 15, 10, 8.4, fl, view, angry=True)
    return s.outline()


# ===================== TORTUES FOSSILES =====================
PT = dict(o='#141410', e='#141410', w='#ffffff', s='#8a9a6a', sd='#5a6a44', sl='#b8c898', r='#a89a80', rd='#7a6e58', g='#6aa0a0',
          gd='#3a7070', gl='#a0d0d0', k='#ff9ab0', y='#f4ecd8')


def flippers(s, f, cx, y, span, fl, big=1.0):
    a = [0, .3, .5, .3][f]
    for sd in (-1, 1):
        s.ell(cx + sd * span, y + fl, 4 * big, 1.8 * big, 'g', ('gd', 'gl'), rot=sd * (.5 + a))


def fshell(s, cx, cy, rx, ry, fl, spikes=False):
    s.ell(cx, cy + fl, rx, ry, 's', ('sd', 'sl'))
    for i in range(-1, 2):
        s.ell(cx + i * rx * .55, cy - ry * .15 + fl, rx * .25, ry * .35, 'r', ('rd', None), ol=True)
    if spikes:
        for i in range(-2, 3):
            s.poly([(cx + i * rx * .35 - 1, cy - ry + 1 + fl), (cx + i * rx * .35, cy - ry - 2 + fl), (cx + i * rx * .35 + 1, cy - ry + 1 + fl)], 'r', ('rd', None))


def s140(view, f):
    s = Spr(PT); fl = [0, -1, -1, 0][f]
    if view == 'side':
        s.ell(10, 21 + fl, 3, 1.4, 'g', ('gd', None), rot=-.3)
        s.ell(21, 21 + fl, 4, 1.6, 'g', ('gd', 'gl'), rot=.4 + [0, .3, .5, .3][f])
        fshell(s, 15, 17, 8, 5.4, fl)
        s.ell(24, 16 + fl, 3.6, 3, 'g', ('gd', 'gl')); s.poly([(26, 16 + fl), (29, 17 + fl), (26, 18 + fl)], 'y')
        eye_side(s, 24, 15 + fl, h=2)
    else:
        flippers(s, f, 16, 21, 9, fl)
        fshell(s, 16, 18, 9, 6.6, fl)
        if view == 'front':
            s.ell(16, 23 + fl, 3.6, 3, 'g', ('gd', 'gl'))
            eyes(s, 22 + fl, 13, 17, 'dot'); s.px([(15, 25 + fl), (16, 25 + fl)], 'y')
    return s.outline()


def s141(view, f):
    s = Spr(PT); fl = [0, -1, -1, 0][f]
    if view == 'side':
        s.ell(7, 22 + fl, 4, 1.8, 'g', ('gd', None), rot=-.3)
        s.ell(22, 22 + fl, 6, 2.2, 'g', ('gd', 'gl'), rot=.4 + [0, .3, .5, .3][f])
        fshell(s, 14, 16, 11, 7, fl, spikes=True)
        s.ell(26, 15 + fl, 4.4, 3.6, 'g', ('gd', 'gl')); s.poly([(28, 14 + fl), (31, 17 + fl), (28, 18 + fl)], 'y')
        eye_side(s, 26, 13 + fl, 'angry', h=2)
    else:
        flippers(s, f, 16, 22, 12, fl, 1.4)
        fshell(s, 16, 17, 12, 8, fl, spikes=True)
        if view == 'front':
            s.ell(16, 24 + fl, 4.6, 3.6, 'g', ('gd', 'gl'))
            eyes(s, 22 + fl, 12, 18, 'angry', h=2); s.poly([(14, 25 + fl), (18, 25 + fl), (16, 28 + fl)], 'y')
    return s.outline()


# ===================== OISEAU-FOSSILE =====================
PR = dict(o='#141210', e='#141210', w='#ffffff', b='#8a7a6a', bd='#5a4e44', bl='#b8a896', f='#c86a3a', fd='#8a3a1e', t='#f4ecd8',
          c='#e8dcc0', k='#ff9ab0', y='#ffd84a')


def rock_wing(s, x, y, sd, L, fl, f):
    up = [0, 2, 4, 2][f]
    pts = [(x, y + fl), (x + sd * L * .5, y - 6 - up + fl), (x + sd * L, y - 3 - up + fl), (x + sd * L * .9, y + 1 + fl), (x + sd * L * .7, y + 4 + fl), (x + sd * L * .4, y + 3 + fl)]
    s.poly(pts, 'b', ('bd', 'bl'))
    for i in range(3):
        s.line([(x + sd * L * (.4 + i * .2), y - 2 - up * .6 + fl), (x + sd * L * (.45 + i * .2), y + 3 + fl)], 'f')
    s.px([(x + sd * L * .5, y - 7 - up + fl), (x + sd * L * .5 + sd, y - 8 - up + fl)], 'c')


def s142(view, f):
    s = Spr(PR); fl = [0, -1, -2, -1][f]
    if view == 'side':
        s.poly([(10, 18 + fl), (1, 22 + fl), (2, 25 + fl), (11, 21 + fl)], 'b', ('bd', 'bl'))
        for x in (3, 6):
            s.px([(x, 23 + fl)], 'f')
        rock_wing(s, 14, 15, -1, 12, fl, f)
        s.ell(15, 18 + fl, 5, 4, 'b', ('bd', 'bl'))
        s.ell(21, 12 + fl, 3.4, 3, 'b', ('bd', 'bl')); s.poly([(23, 12 + fl), (30, 13 + fl), (23, 15 + fl)], 'b', ('bd', None))
        for x in (24, 26, 28):
            s.px([(x, 13 + fl)], 't')
        s.poly([(19, 9 + fl), (16, 6 + fl), (20, 10 + fl)], 'f', ('fd', None))
        eye_side(s, 21, 11 + fl, 'angry', h=2)
        s.line([(15, 22 + fl), (14, 26 + fl)], 'c'); s.line([(17, 22 + fl), (18, 26 + fl)], 'c')
    else:
        for sd in (-1, 1):
            rock_wing(s, 16 + sd * 3, 15, sd, 13, fl, f)
        s.poly([(14, 21 + fl), (16, 29 + fl), (18, 21 + fl)], 'b', ('bd', 'bl'))
        s.ell(16, 17 + fl, 5, 5, 'b', ('bd', 'bl'))
        s.ell(16, 10 + fl, 3.6, 3.4, 'b', ('bd', 'bl'))
        s.poly([(15, 7 + fl), (16, 3 + fl), (17, 7 + fl)], 'f', ('fd', None))
        if view == 'front':
            s.poly([(14, 12 + fl), (18, 12 + fl), (16, 17 + fl)], 'b', ('bd', None)); s.px([(15, 13 + fl), (17, 13 + fl)], 't')
            eyes(s, 9 + fl, 13, 17, 'angry', h=2)
    return s.outline()


# ===================== WOMBAT GÉANT =====================
PW = dict(o='#1a140e', e='#1a140e', w='#ffffff', b='#8a7a68', bd='#5a4e42', bl='#b8a896', c='#c8b8a0', n='#2a1e1a', z='#c8d8ff',
          k='#ff9ab0', m='#d8a0a0')


def zzz(s, f):
    for i in range(3):
        ph = (f + i) % 4
        x, y = 22 + i * 3, 9 - i * 3 - ph * .5
        s.px([(x, y), (x + 1, y), (x + 1, y + 1), (x, y + 2), (x + 1, y + 2)], 'z')


def s143(view, f):
    s = Spr(PW); br = [0, 1, 1, 0][f]
    if view == 'side':
        s.ell(9, 27, 4, 2, 'bd', None); s.ell(20, 27, 4, 2, 'bd', None)
        s.ell(14, 18, 12, 10 + br * .5, 'b', ('bd', 'bl'))
        s.ell(24, 14, 6, 5.4, 'b', ('bd', 'bl')); s.ell(28, 15, 2.6, 2.4, 'c', ('o', None))
        s.ell(21, 9, 1.6, 2, 'b', ('bd', 'm'))
        s.line([(24, 13), (26, 13)], 'o')
    else:
        s.ell(9, 27, 4.4, 2, 'bd', None); s.ell(23, 27, 4.4, 2, 'bd', None)
        s.ell(16, 18, 13, 10 + br * .5, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.ell(16 + sd * 7, 6, 2, 2.4, 'b', ('bd', 'm'))
        if view == 'front':
            s.ell(16, 21, 8, 6.4, 'c', None, ol=False)
            s.ell(16, 12, 3.4, 2.4, 'c', ('o', None)); s.px([(15, 12), (17, 12)], 'n')
            for sd in (-1, 1):
                s.line([(16 + sd * 3, 9), (16 + sd * 6, 9)], 'o')
            s.px([(15, 15), (16, 15 + br * .5)], 'm')
    zzz(s, f)
    return s.outline()


SPECIES = {134: (s134, PMW), 135: (s135, PME), 136: (s136, PMF), 137: (s137, PJ), 138: (s138, PA), 139: (s139, PA), 140: (s140, PT),
           141: (s141, PT), 142: (s142, PR), 143: (s143, PW)}
