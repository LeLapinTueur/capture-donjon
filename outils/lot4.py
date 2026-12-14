"""Capture Donjon — outils/lot4.py : créatures 27 à 40.
Sol : scarabées bousiers (boule de terre puis rocher).
Poison → Poison/Sol : lézards perlés venimeux (perles noires et orange, crocs qui suintent, armure de roche).
Poison → Poison/Sol : limaces toxiques (branchies frisées violettes, puis carapace de pierres).
Fée : poulains-nuages (corps de nuage, petite corne dorée, crinière lilas).
Feu : braseros vivants (vasque de fer sur trépied, flammes, yeux de braise).
Normal/Fée : alpagas pastel (long cou, toupet, ruban)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== BOUSIERS =====================
PB = dict(o='#1a120c', e='#1a120c', w='#ffffff', b='#3e5a7a', bd='#24384e', bl='#7aa0c8', d='#a8744a', dd='#7a4e2e', dl='#d4a070',
          l='#2a2a34', h='#c8b070', hd='#8a7440', s='#8a8a8a', k='#ff9ab0')


def dball(s, cx, cy, r, b, rot=0, stones=False):
    s.ell(cx, cy + b, r, r, 'd', ('dd', 'dl'))
    for i in range(4):
        a = rot + i * 1.57
        s.px([(cx + math.cos(a) * r * .55, cy + b + math.sin(a) * r * .55)], 'dd')
    if stones:
        for (dx, dy) in ((-3, -3), (3, 1), (-1, 4)):
            s.ell(cx + dx, cy + dy + b, 1.4, 1.2, 's', None, ol=True)


def s27(view, f):
    s = Spr(PB); b = bob(f); rot = f * .5
    if view == 'side':
        for x in (7, 10, 13):
            s.line([(x, 22 + b), (x - 1 + (swing(f) if x != 10 else -swing(f)), 28)], 'l')
        s.ell(10, 20 + b, 6.4, 4.6, 'b', ('bd', 'bl'))
        s.line([(4, 18 + b), (16, 18 + b)], 'bd')
        s.ell(16, 21 + b, 2.6, 2.6, 'b', ('bd', 'bl'))
        s.line([(17, 21 + b), (19, 24 + b)], 'l')
        dball(s, 23, 23, 6, 0, rot)
        eye_side(s, 16, 20 + b, h=2)
    else:
        if view == 'front':
            s.ell(16, 13 + b, 7, 5, 'b', ('bd', 'bl'))
            for sd in (-1, 1):
                s.line([(16 + sd * 5, 15 + b), (16 + sd * 9, 20 + b), (16 + sd * 7, 24)], 'l')
                s.line([(16 + sd * 2, 9 + b), (16 + sd * 4, 5 + b)], 'l')
            s.ell(16, 14 + b, 3.6, 2.6, 'b', ('bd', 'bl'))
            eyes(s, 13 + b, 13, 17, h=2)
            dball(s, 16, 23, 6.4, 0, rot)
        else:
            dball(s, 16, 23, 6.2, 0, rot)
            for sd in (-1, 1):
                s.line([(16 + sd * 5, 19 + b), (16 + sd * 9, 26)], 'l')
            s.ell(16, 16 + b, 7.4, 6, 'b', ('bd', 'bl'))
            s.line([(16, 10 + b), (16, 22 + b)], 'bd')
    return s.outline()


def s28(view, f):
    s = Spr(PB); b = bob(f); rot = f * .4
    if view == 'side':
        for x in (5, 9, 12):
            s.line([(x, 20 + b), (x - 1 + (swing(f) if x != 9 else -swing(f)), 28)], 'l', w=1)
        s.ell(9, 17 + b, 7.6, 5.6, 'b', ('bd', 'bl'))
        s.line([(2, 15 + b), (16, 15 + b)], 'bd')
        s.ell(16, 18 + b, 3.2, 3.2, 'b', ('bd', 'bl'))
        s.poly([(17, 16 + b), (21, 8 + b), (19, 16 + b)], 'h', ('hd', None))
        dball(s, 23, 21, 8, 0, rot, stones=True)
        eye_side(s, 16, 17 + b, 'angry', h=2)
    else:
        if view == 'front':
            s.ell(16, 10 + b, 8.4, 6, 'b', ('bd', 'bl'))
            for sd in (-1, 1):
                s.line([(16 + sd * 6, 12 + b), (16 + sd * 11, 17 + b), (16 + sd * 9, 22)], 'l', w=1)
            s.poly([(15, 9 + b), (16, 1 + b), (18, 9 + b)], 'h', ('hd', None))
            s.ell(16, 11 + b, 4, 3, 'b', ('bd', 'bl'))
            eyes(s, 10 + b, 13, 17, 'angry', h=2)
            dball(s, 16, 22, 8.4, 0, rot, stones=True)
        else:
            dball(s, 16, 22, 8, 0, rot, stones=True)
            for sd in (-1, 1):
                s.line([(16 + sd * 6, 16 + b), (16 + sd * 11, 25)], 'l')
            s.ell(16, 13 + b, 8.6, 7, 'b', ('bd', 'bl'))
            s.line([(16, 6 + b), (16, 20 + b)], 'bd')
            s.poly([(15, 7 + b), (16, 1 + b), (18, 7 + b)], 'h', ('hd', None))
    return s.outline()


# ===================== LÉZARDS PERLÉS =====================
PG = dict(o='#1a1014', e='#1a1014', w='#ffffff', b='#ff9a4a', bd='#d0602a', bl='#ffc890', n='#2a1e24', nl='#4a3a44', p='#a6e05a',
          pd='#5aa02a', r='#8a7a66', rd='#5a4e42', rl='#b8a890', k='#ff8a8a')


def beads(s, pts, b):
    for i, (x, y) in enumerate(pts):
        s.px([(x, y + b), (x + 1, y + b)], 'n' if i % 2 == 0 else 'nl')


def lizard_side(s, f, b, L=1.0, armor=False, club=False):
    sw = swing(f)
    for x, dx in ((8, sw), (12, -sw), (18, sw), (22, -sw)):
        s.rect(x + dx, 25, x + 1 + dx, 28, 'bd')
    s.poly([(6, 21 + b), (0, 26 + b), (1, 27 + b), (7, 25 + b)], 'b', ('bd', 'bl'))
    if club:
        s.ell(1.5, 26 + b, 2.4, 2, 'r', ('rd', 'rl'))
    s.ell(14, 22 + b, 9 * L, 4.2 * L, 'b', ('bd', 'bl'))
    beads(s, [(9, 20), (12, 19), (15, 19), (18, 20), (11, 23), (16, 23)], b)
    if armor:
        for x in (8, 12, 16, 20):
            s.ell(x, 18.5 + b, 1.8, 1.4, 'r', ('rd', 'rl'))


def s29(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        lizard_side(s, f, b)
        s.ell(25, 21 + b, 4.6, 3.2, 'b', ('bd', 'bl'))
        beads(s, [(24, 19), (27, 20)], b)
        eye_side(s, 25, 19 + b, h=2); s.line([(26, 23 + b), (29, 22 + b)], 'n')
    else:
        for sd in (-1, 1):
            s.rect(16 + sd * 7 - (1 if sd < 0 else 0), 25, 16 + sd * 7 + (0 if sd < 0 else 1), 28 - lift(f, sd), 'bd')
        if view == 'back':
            s.poly([(15, 24 + b), (16, 31), (17, 24 + b)], 'b', ('bd', None))
        s.ell(16, 19 + b, 8.4, 5, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 23 + b, 5.4, 3.6, 'b', ('bd', 'bl'))
            eyes(s, 20 + b, 12, 18, h=2)
            s.line([(14, 25 + b), (18, 25 + b)], 'n'); beads(s, [(13, 17), (16, 16), (19, 17), (9, 20), (22, 20)], b)
        else:
            beads(s, [(10, 18), (13, 17), (16, 17), (19, 17), (22, 18), (12, 21), (15, 21), (18, 21), (21, 21), (14, 24), (17, 24)], b)
    return s.outline()


def fangs(s, x1, x2, y, b, drip=True):
    for x in (x1, x2):
        s.px([(x, y + b), (x, y + 1 + b)], 'w')
        if drip:
            s.px([(x, y + 3 + b)], 'p')


def s30(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        lizard_side(s, f, b, 1.08)
        s.ell(25, 19 + b, 5, 3.6, 'b', ('bd', 'bl'))
        beads(s, [(23, 16), (26, 17), (24, 21)], b)
        eye_side(s, 25, 17 + b, 'angry', h=2); s.line([(25, 21 + b), (30, 20 + b)], 'n'); fangs(s, 28, 28, 21, b)
    else:
        for sd in (-1, 1):
            s.rect(16 + sd * 8 - (1 if sd < 0 else 0), 24, 16 + sd * 8 + (0 if sd < 0 else 1), 28 - lift(f, sd), 'bd')
        if view == 'back':
            s.poly([(14, 23 + b), (16, 31), (18, 23 + b)], 'b', ('bd', None))
        s.ell(16, 18 + b, 9.6, 5.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 22 + b, 6, 4, 'b', ('bd', 'bl'))
            eyes(s, 19 + b, 12, 18, 'angry', h=2)
            s.line([(13, 24 + b), (19, 24 + b)], 'n'); fangs(s, 14, 18, 25, b)
            beads(s, [(12, 15), (15, 14), (18, 14), (21, 15), (8, 18), (24, 18)], b)
        else:
            beads(s, [(9, 17), (12, 16), (15, 15), (18, 16), (21, 17), (11, 20), (14, 20), (17, 20), (20, 20), (13, 23), (16, 23), (19, 23)], b)
    return s.outline()


def s31(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        lizard_side(s, f, b, 1.15, armor=True, club=True)
        s.ell(25, 17 + b, 5.4, 4, 'b', ('bd', 'bl'))
        s.ell(24, 13.5 + b, 2.6, 1.6, 'r', ('rd', 'rl'))
        eye_side(s, 25, 15 + b, 'angry', h=2); s.line([(25, 19 + b), (30, 18 + b)], 'n'); fangs(s, 28, 28, 19, b)
    else:
        for sd in (-1, 1):
            s.rect(16 + sd * 9 - (2 if sd < 0 else 0), 23, 16 + sd * 9 + (0 if sd < 0 else 2), 28 - lift(f, sd), 'bd')
        if view == 'back':
            s.poly([(14, 22 + b), (16, 30), (18, 22 + b)], 'b', ('bd', None)); s.ell(16, 29, 2.6, 2, 'r', ('rd', 'rl'))
        s.ell(16, 19 + b, 11, 7.4, 'b', ('bd', 'bl'))
        for (x, y) in ((8, 14), (13, 12), (19, 12), (24, 14)):
            s.ell(x, y + b, 2.4, 1.8, 'r', ('rd', 'rl'))
        if view == 'front':
            s.ell(16, 22 + b, 6.6, 4.4, 'b', ('bd', 'bl'))
            eyes(s, 19 + b, 12, 18, 'angry', h=2)
            s.line([(13, 24 + b), (19, 24 + b)], 'n'); fangs(s, 14, 18, 25, b)
            beads(s, [(6, 18), (25, 18), (7, 21), (24, 21)], b)
        else:
            beads(s, [(10, 18), (13, 17), (16, 17), (19, 17), (22, 18), (12, 21), (15, 21), (18, 21), (21, 21), (14, 24), (17, 24)], b)
    return s.outline()


# ===================== LIMACES TOXIQUES =====================
PS = dict(o='#141028', e='#141028', w='#ffffff', b='#3ad0c0', bd='#1f8a8a', bl='#a0fff0', g='#b05ae8', gd='#6a2aa8', gl='#e0a8ff',
          y='#ffe04a', k='#ff8ac0', s='#b8fff0', r='#7a7a8a', rd='#4a4a5a', rl='#a8a8b8')


def cerata(s, pts, b, r=1.6):
    for (x, y) in pts:
        s.ell(x, y + b, r * .8, r * 1.5, 'g', ('gd', 'gl'))


def stalks2(s, pts, b):
    for (x0, y0, x1, y1) in pts:
        s.line([(x0, y0 + b), (x1, y1 + b)], 'bd'); s.px([(x1, y1 + b)], 'e')


def s32(view, f):
    s = Spr(PS); b = bob(f); st = [0, 1, 0, -1][f]
    if view == 'side':
        s.ell(15 + st * .5, 26, 11, 2.6, 'b', ('bd', 'bl'))
        cerata(s, [(7, 21), (10, 20), (13, 20), (16, 20)], b)
        s.ell(13, 24 + b, 8, 3.4, 'b', ('bd', 'bl'))
        s.ell(23, 21 + b, 3.6, 4.4, 'b', ('bd', 'bl'))
        stalks2(s, [(23, 17, 25, 13), (22, 17, 21, 14)], b)
        eye_side(s, 24, 20 + b, h=2); s.px([(26, 23 + b)], 'e'); s.px([(10, 25 + b), (16, 25 + b)], 'y')
    else:
        s.ell(16, 27, 8.6, 2.6, 'b', ('bd', 'bl'))
        cerata(s, [(9, 18), (12, 15), (16, 14), (20, 15), (23, 18)], b)
        s.ell(16, 21 + b, 6.4, 6, 'b', ('bd', 'bl'))
        if view == 'front':
            stalks2(s, [(14, 16, 12, 11), (18, 16, 20, 11)], b)
            eyes(s, 19 + b, 13, 17, h=2); s.px([(15, 23 + b), (16, 23 + b)], 'e'); s.px([(11, 22 + b), (20, 22 + b)], 'k')
        else:
            s.px([(13, 19 + b), (18, 21 + b), (15, 24 + b)], 'y')
    return s.outline()


def s33(view, f):
    s = Spr(PS); b = bob(f); st = [0, 1, 0, -1][f]
    if view == 'side':
        s.ell(15 + st * .5, 26, 13, 2.8, 'b', ('bd', 'bl'))
        cerata(s, [(4, 20), (7, 18), (10, 17), (13, 17), (16, 18)], b, 1.9)
        s.ell(12, 23 + b, 9.4, 4, 'b', ('bd', 'bl'))
        s.ell(23, 18 + b, 4.2, 5.6, 'b', ('bd', 'bl'))
        stalks2(s, [(23, 13, 26, 8), (22, 13, 20, 9)], b)
        eye_side(s, 24, 16 + b, 'angry', h=2); s.px([(27, 20 + b)], 'e'); s.px([(8, 24 + b), (13, 22 + b), (17, 25 + b)], 'y')
        s.px([(26, 24 + b), (26, 25 + b)], 's')
    else:
        s.ell(16, 27, 10, 2.8, 'b', ('bd', 'bl'))
        cerata(s, [(7, 16), (10, 12), (13, 10), (16, 9), (19, 10), (22, 12), (25, 16)], b, 1.9)
        s.ell(16, 19 + b, 7.6, 7.6, 'b', ('bd', 'bl'))
        if view == 'front':
            stalks2(s, [(13, 13, 11, 7), (19, 13, 21, 7)], b)
            eyes(s, 16 + b, 12, 18, 'angry', h=2); s.px([(14, 21 + b), (15, 22 + b), (16, 22 + b), (17, 21 + b)], 'e')
            s.px([(10, 20 + b), (21, 22 + b), (13, 25 + b), (19, 25 + b)], 'y')
        else:
            s.px([(12, 16 + b), (19, 17 + b), (15, 20 + b), (18, 23 + b), (12, 23 + b)], 'y')
    return s.outline()


def s34(view, f):
    s = Spr(PS); b = bob(f); st = [0, 1, 0, -1][f]
    if view == 'side':
        s.ell(15 + st * .5, 26, 14, 3, 'b', ('bd', 'bl'))
        s.ell(12, 22 + b, 10.4, 5, 'b', ('bd', 'bl'))
        cerata(s, [(4, 14), (9, 12), (14, 12), (19, 15)], b, 2)
        for (x, y, r) in ((6, 17, 3), (11, 15.5, 3.4), (16, 17, 3)):
            s.ell(x, y + b, r, r * .8, 'r', ('rd', 'rl'))
        s.ell(24, 16 + b, 4.6, 6, 'b', ('bd', 'bl'))
        s.poly([(24, 11 + b), (27, 5 + b), (26, 11 + b)], 'r', ('rd', 'rl'))
        eye_side(s, 25, 14 + b, 'angry', h=2); s.px([(28, 19 + b)], 'e'); s.px([(9, 24 + b), (15, 23 + b)], 'y')
    else:
        s.ell(16, 27, 11, 3, 'b', ('bd', 'bl'))
        cerata(s, [(5, 15), (27, 15), (9, 8), (23, 8)], b, 2)
        s.ell(16, 18 + b, 9.4, 8.4, 'b', ('bd', 'bl'))
        for (x, y, r) in ((10, 11, 3), (16, 9, 3.6), (22, 11, 3)):
            s.ell(x, y + b, r, r * .8, 'r', ('rd', 'rl'))
        if view == 'front':
            for sd in (-1, 1):
                s.poly([(16 + sd * 3, 9 + b), (16 + sd * 6, 2 + b), (16 + sd * 5, 9 + b)], 'r', ('rd', 'rl'))
            eyes(s, 16 + b, 11, 19, 'angry', h=2); s.px([(13, 21 + b), (14, 22 + b), (15, 22 + b), (16, 22 + b), (17, 22 + b), (18, 21 + b)], 'e')
            s.px([(9, 20 + b), (22, 21 + b), (12, 25 + b), (20, 25 + b)], 'y')
        else:
            for (x, y, r) in ((12, 18, 3), (20, 18, 3), (16, 22, 2.6)):
                s.ell(x, y + b, r, r * .8, 'r', ('rd', 'rl'))
    return s.outline()


# ===================== POULAINS-NUAGES =====================
PN = dict(o='#2a1a36', e='#2a1a36', w='#ffffff', c='#fff6fb', cd='#e6cfe6', p='#ffc8e6', pd='#e89ac8', pl='#ffe6f4', h='#ffd84a',
          hd='#d4a01a', s='#fff1a8', k='#ff8ac0', m='#c8a8ff', md='#9a7ad8', ml='#e8dcff')


def cloud(s, pts, b, col='c'):
    for (x, y, r) in pts:
        s.ell(x, y + b, r, r * .9, col, ('cd', None) if col == 'c' else ('md', 'ml'))


def hoof_legs(s, f, xs, y0, y1):
    for i, x in enumerate(xs):
        sd = -1 if x < 16 else 1
        s.rect(x, y0, x + 1, y1 - lift(f, sd), 'p', ('pd', None))
        s.px([(x, y1 - lift(f, sd)), (x + 1, y1 - lift(f, sd))], 'md')


def s35(view, f):
    s = Spr(PN); fl = [0, 1, 1, 0][f]
    if view == 'side':
        for x, dx in ((10, swing(f)), (19, -swing(f))):
            s.rect(x + dx, 24, x + 1 + dx, 28, 'p', ('pd', None))
        cloud(s, [(5, 19, 2.6)], fl, 'm')
        cloud(s, [(9, 22, 3.6), (14, 23, 4), (19, 22, 3.6), (12, 19, 3.2), (17, 19, 3.2)], fl)
        s.ell(21, 13 + fl, 5, 4.6, 'p', ('pd', 'pl'))
        s.ell(25, 15 + fl, 2.6, 2.2, 'pl', None, ol=False)
        s.poly([(19, 10 + fl), (20, 5 + fl), (21, 10 + fl)], 'p', ('pd', None))
        s.poly([(22, 9 + fl), (25, 3 + fl), (24, 9 + fl)], 'h', ('hd', None))
        cloud(s, [(17, 10, 2.6)], fl, 'm')
        eye_side(s, 22, 12 + fl, h=3); s.px([(21, 15 + fl)], 'k')
    else:
        hoof_legs(s, f, (10, 20), 24, 28)
        if view == 'back':
            cloud(s, [(16, 26, 2.4)], fl, 'm')
        cloud(s, [(10, 21, 3.6), (16, 22, 4.4), (22, 21, 3.6), (13, 18, 3.4), (19, 18, 3.4)], fl)
        s.ell(16, 12 + fl, 6, 5.4, 'p', ('pd', 'pl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 3, 8 + fl), (16 + sd * 6, 3 + fl), (16 + sd * 6, 9 + fl)], 'p', ('pd', None))
        cloud(s, [(14, 7.5, 2.4), (18, 7.5, 2.2)], fl, 'm')
        if view == 'front':
            s.poly([(15, 7 + fl), (16, 1 + fl), (17.5, 7 + fl)], 'h', ('hd', None))
            s.ell(16, 15 + fl, 3, 2, 'pl', None, ol=False)
            eyes(s, 11 + fl, 12, 18, h=3); s.px([(11, 14 + fl), (20, 14 + fl)], 'k'); s.px([(15, 16 + fl), (16, 16 + fl)], 'pd')
    return s.outline()


def s36(view, f):
    s = Spr(PN); fl = [0, 1, 1, 0][f]
    sparkle = [(4, 6), (27, 9), (6, 16)] if f % 2 == 0 else [(26, 4), (5, 11), (27, 17)]
    if view == 'side':
        for x, dx in ((9, swing(f)), (13, -swing(f)), (18, swing(f)), (21, -swing(f))):
            s.rect(x + dx, 21, x + 1 + dx, 28, 'p', ('pd', None)); s.px([(x + dx, 28), (x + dx + 1, 28)], 'md')
        cloud(s, [(4, 16, 3), (3, 20, 2.4)], fl, 'm')
        s.ell(15, 18 + fl, 8, 4.6, 'p', ('pd', 'pl'))
        cloud(s, [(10, 20, 3), (15, 21, 3.2), (20, 20, 3)], fl)
        s.ell(23, 9 + fl, 4.6, 4.2, 'p', ('pd', 'pl')); s.ell(20, 13 + fl, 2.6, 4, 'p', ('pd', 'pl'))
        s.ell(27, 11 + fl, 2.4, 2, 'pl', None, ol=False)
        s.poly([(23, 5 + fl), (27, -1 + fl), (25, 6 + fl)], 'h', ('hd', None))
        cloud(s, [(18, 6, 2.8), (17, 10, 2.6), (16, 14, 2.4)], fl, 'm')
        eye_side(s, 24, 8 + fl, h=3)
    else:
        hoof_legs(s, f, (10, 20), 21, 28); hoof_legs(s, f, (13, 17), 22, 28)
        if view == 'back':
            cloud(s, [(16, 25, 3)], fl, 'm')
        s.ell(16, 18 + fl, 8, 5, 'p', ('pd', 'pl'))
        cloud(s, [(9, 19, 3.2), (16, 20, 3.6), (23, 19, 3.2)], fl)
        s.ell(16, 9 + fl, 5.6, 5, 'p', ('pd', 'pl'))
        cloud(s, [(10, 7, 3), (22, 7, 3), (11, 12, 2.6), (21, 12, 2.6)], fl, 'm')
        for sd in (-1, 1):
            s.poly([(16 + sd * 3, 5 + fl), (16 + sd * 6, 0 + fl), (16 + sd * 6, 6 + fl)], 'p', ('pd', None))
        if view == 'front':
            s.poly([(15, 4 + fl), (16, -2 + fl), (17.5, 4 + fl)], 'h', ('hd', None))
            s.ell(16, 12 + fl, 2.8, 1.8, 'pl', None, ol=False)
            eyes(s, 8 + fl, 12, 18, h=3); s.px([(11, 11 + fl), (20, 11 + fl)], 'k')
    for (x, y) in sparkle:
        s.px([(x, y), (x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)], 's')
    return s.outline()


# ===================== BRASEROS =====================
PR = dict(o='#1a1014', e='#ffd84a', w='#ffffff', i='#5a5a6a', id='#34343e', il='#8a8a9a', f='#ff7a2a', fd='#d4401a', fl='#ffd84a',
          y='#fff4b0', c='#2a2024', r='#a05a3a', k='#ff9a7a')


def flames(s, cx, y, w, h, f, b):
    sway = [0, 1, 0, -1][f]
    pts = [(cx - w, y + b), (cx - w * .7 + sway, y - h * .6 + b), (cx - w * .35, y - h * .35 + b), (cx + sway, y - h + b), (cx + w * .35, y - h * .4 + b),
           (cx + w * .7 - sway, y - h * .7 + b), (cx + w, y + b)]
    s.poly(pts, 'f', ('fd', 'fl'), sh=(.6, .2))
    s.poly([(cx - w * .45, y + b), (cx + sway * .5, y - h * .55 + b), (cx + w * .45, y + b)], 'fl', None, ol=False)


def bowl(s, x0, x1, y0, y1, b, eyes_on=True, angry=False):
    s.poly([(x0, y0 + b), (x1, y0 + b), (x1 - 3, y1 + b), (x0 + 3, y1 + b)], 'i', ('id', 'il'))
    s.line([(x0, y0 + b), (x1, y0 + b)], 'il')
    for x in range(int(x0) + 3, int(x1) - 1, 3):
        s.px([(x, y1 - 1 + b)], 'id')
    if eyes_on:
        cx = (x0 + x1) / 2
        for sd in (-1, 1):
            x = int(cx + sd * 3 - (1 if sd < 0 else 0))
            s.px([(x, int(y0 + 3 + b)), (x + 1, int(y0 + 3 + b))], 'e')
            if angry:
                s.px([(x + (1 if sd < 0 else 0), int(y0 + 2 + b))], 'o')
        s.px([(int(cx) - 1, int(y0 + 6 + b)), (int(cx), int(y0 + 6 + b))], 'c')


def s37(view, f):
    s = Spr(PR); b = bob(f)
    if view == 'side':
        s.line([(12, 22 + b), (9 + swing(f), 29)], 'id'); s.line([(20, 22 + b), (23 - swing(f), 29)], 'id'); s.line([(16, 22 + b), (16, 29)], 'i')
        flames(s, 16, 15, 6, 10, f, b)
        bowl(s, 8, 24, 14, 22, b, eyes_on=False)
        s.px([(21, 17 + b), (22, 17 + b)], 'e'); s.ell(4, 22, 1, 1, 'c', None) if False else None
    else:
        for x0, x1 in ((12, 9), (20, 23)):
            s.line([(x0, 22 + b), (x1, 29 - (lift(f, -1) if x1 < 16 else lift(f, 1)))], 'id')
        s.line([(16, 22 + b), (16, 29)], 'i')
        flames(s, 16, 15, 6, 10, f, b)
        bowl(s, 8, 24, 14, 22, b, eyes_on=(view == 'front'))
    return s.outline()


def s38(view, f):
    s = Spr(PR); b = bob(f)
    if view == 'side':
        s.rect(12 + swing(f), 23, 14 + swing(f), 29, 'id'); s.rect(18 - swing(f), 23, 20 - swing(f), 29, 'id')
        s.ell(16, 19 + b, 6, 6, 'i', ('id', 'il'))
        s.rect(9, 6 + b, 10, 12 + b, 'i', ('id', None))
        flames(s, 16, 8, 6, 9, f, b)
        bowl(s, 8, 24, 7, 14, b, eyes_on=False)
        s.px([(21, 10 + b), (22, 10 + b)], 'e')
        s.rect(19, 17 + b, 24, 19 + b, 'i', ('id', None)); s.px([(25, 17 + b), (25, 18 + b)], 'f')
        s.px([(14, 19 + b), (15, 20 + b)], 'f'); s.ell(9, 3 + [0, -1, -2, -1][f], 1.6, 1.2, 'il', None)
    else:
        s.rect(10, 23, 12, 29 - lift(f, -1), 'id'); s.rect(19, 23, 21, 29 - lift(f, 1), 'id')
        for sd in (-1, 1):
            s.rect(16 + sd * 7 - (2 if sd < 0 else 0), 15 + b, 16 + sd * 7 + (0 if sd < 0 else 2), 22 + b, 'i', ('id', 'il'))
            s.px([(16 + sd * 8 - (1 if sd < 0 else 0), 23 + b)], 'f')
        s.ell(16, 19 + b, 6.4, 6, 'i', ('id', 'il'))
        s.ell(16, 19 + b, 2.4, 2.6, 'f', ('fd', 'fl'), ol=True)
        flames(s, 16, 8, 7, 9, f, b)
        bowl(s, 7, 25, 7, 14, b, eyes_on=(view == 'front'), angry=True)
        s.rect(22, 2 + b, 23, 7 + b, 'i', ('id', None)); s.ell(22.5, [0, -1, -2, -1][f] + 1, 1.6, 1.2, 'il', None)
    return s.outline()


# ===================== ALPAGAS =====================
PA = dict(o='#2a1e24', e='#2a1e24', w='#ffffff', f='#fff0e0', fd='#e8cfb4', s='#e8c8a8', sd='#c8a080', p='#ffb8d8', pd='#e88ab8',
          pl='#ffe0ee', u='#8ad0ff', ud='#4a9ad8', h='#6a4a3a', k='#ff8ac0', y='#ffd84a')


def fleece(s, pts, b, col='f'):
    for (x, y, r) in pts:
        s.ell(x, y + b, r, r * .9, col, ('fd', None) if col == 'f' else ('pd', 'pl'))


def alp_legs(s, f, xs, y0):
    for i, x in enumerate(xs):
        sd = -1 if x < 16 else 1
        s.rect(x, y0, x + 1, 28 - lift(f, sd), 's', ('sd', None)); s.px([(x, 28 - lift(f, sd)), (x + 1, 28 - lift(f, sd))], 'h')


def s39(view, f):
    s = Spr(PA); b = bob(f)
    if view == 'side':
        for x, dx in ((9, swing(f)), (12, -swing(f)), (17, swing(f)), (20, -swing(f))):
            s.rect(x + dx, 23, x + 1 + dx, 28, 's', ('sd', None))
        fleece(s, [(9, 20, 3.4), (14, 21, 4), (19, 20, 3.4), (12, 17, 3), (17, 17, 3), (6, 18, 2.2)], b)
        fleece(s, [(21, 13, 2.8), (21, 9, 2.6)], b)
        s.ell(23, 6 + b, 3.6, 3, 's', ('sd', None))
        s.ell(26, 7 + b, 2, 1.6, 's', ('sd', None))
        s.ell(21, 3.5 + b, 1, 2.4, 's', ('sd', None), rot=-.3)
        fleece(s, [(21, 4, 1.8)], b, 'p')
        eye_side(s, 23, 5 + b, h=2); s.px([(27, 7 + b)], 'e')
        s.rect(20, 12 + b, 23, 13 + b, 'u', ('ud', None))
    else:
        alp_legs(s, f, (10, 13, 18, 21), 24)
        fleece(s, [(10, 21, 3.6), (16, 22, 4.2), (22, 21, 3.6), (13, 18, 3.4), (19, 18, 3.4)], b)
        if view == 'back':
            fleece(s, [(16, 18, 2)], b)
        fleece(s, [(16, 14, 3), (16, 10, 2.8)], b)
        s.ell(16, 7 + b, 3.8, 3.2, 's', ('sd', None))
        for sd in (-1, 1):
            s.ell(16 + sd * 3.6, 3 + b, 1, 2.6, 's', ('sd', 'p'), rot=sd * .3)
        fleece(s, [(16, 3.5, 2.2)], b, 'p')
        s.rect(13, 13 + b, 18, 14 + b, 'u', ('ud', None)); s.px([(16, 15 + b)], 'y')
        if view == 'front':
            eyes(s, 6 + b, 13, 17, h=2); s.px([(15, 9 + b), (16, 9 + b)], 'sd'); s.px([(12, 9 + b), (19, 9 + b)], 'k')
    return s.outline()


def s40(view, f):
    s = Spr(PA); b = bob(f)
    if view == 'side':
        for x, dx in ((7, swing(f)), (11, -swing(f)), (17, swing(f)), (21, -swing(f))):
            s.rect(x + dx, 22, x + 1 + dx, 28, 's', ('sd', None))
        fleece(s, [(4, 16, 2.6)], b, 'p')
        fleece(s, [(8, 19, 4), (14, 20, 4.6), (20, 19, 4), (11, 15, 3.6), (17, 15, 3.6)], b)
        fleece(s, [(10, 21, 2), (16, 22, 2.2)], b, 'p')
        fleece(s, [(22, 11, 3.2), (22, 7, 3)], b)
        s.ell(24, 4 + b, 3.8, 3.2, 's', ('sd', None)); s.ell(27, 5 + b, 2, 1.6, 's', ('sd', None))
        fleece(s, [(22, 1.5, 2.6)], b, 'p')
        eye_side(s, 24, 3 + b, h=2); s.px([(28, 5 + b)], 'e')
        s.rect(20, 10 + b, 24, 11 + b, 'u', ('ud', None)); s.px([(22, 12 + b)], 'y')
    else:
        alp_legs(s, f, (9, 12, 19, 22), 23)
        fleece(s, [(9, 20, 4), (16, 21, 4.8), (23, 20, 4), (12, 16, 3.8), (20, 16, 3.8)], b)
        fleece(s, [(9, 23, 2), (23, 23, 2), (16, 24, 2.2)], b, 'p')
        fleece(s, [(16, 12, 3.4), (16, 8, 3.2)], b)
        s.ell(16, 5 + b, 4, 3.4, 's', ('sd', None))
        for sd in (-1, 1):
            s.ell(16 + sd * 4, 1 + b, 1, 2.6, 's', ('sd', 'p'), rot=sd * .3)
        fleece(s, [(16, 1.5, 2.6), (13, 2.5, 1.6), (19, 2.5, 1.6)], b, 'p')
        s.rect(12, 11 + b, 19, 12 + b, 'u', ('ud', None)); s.px([(15, 13 + b), (16, 13 + b)], 'y')
        if view == 'front':
            eyes(s, 4 + b, 13, 17, h=2); s.px([(15, 7 + b), (16, 7 + b)], 'sd'); s.px([(12, 7 + b), (19, 7 + b)], 'k')
    return s.outline()


SPECIES = {27: (s27, PB), 28: (s28, PB), 29: (s29, PG), 30: (s30, PG), 31: (s31, PG), 32: (s32, PS), 33: (s33, PS), 34: (s34, PS),
           35: (s35, PN), 36: (s36, PN), 37: (s37, PR), 38: (s38, PR), 39: (s39, PA), 40: (s40, PA)}
