"""Capture Donjon — outils/lot27.py : génération 2, douze nouvelles évolutions de créatures de la génération 1 (dessins, pas encore dans le jeu).
Chacune garde les couleurs et l'idée de la créature d'origine (numéro entre parenthèses)."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet
from lot26 import brows

# ---------- Droion (20) → Droiblinde (Normal / Acier) ----------
Q1 = dict(o='#1c1a18', e='#1c1a18', w='#ffffff', b='#f0b09a', bd='#b87864', bl='#ffd8c8', a='#a8a088', ad='#6c6654', al='#dcd4b8', s='#98a6b8', sd='#566274', sl='#dce6f0', p='#ff8aa0', g='#e0b048')


def plate(s, P, b, col='s'):
    s.poly([(x, y + b) for x, y in P], col, (col + 'd', col + 'l'))


def d1(v, f):
    s = Spr(Q1); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(7, 23 + b), (3, 24 + b), (0, 20 + b + q)], 'a', ol=True, w=2)
        for x, d in ((7, q), (12, -q), (19, q)):
            s.line([(x, 23 + b), (x + d, 28)], 'bd' if x != 12 else 'b', ol=True, w=3); s.px([(x + d, 30), (x + d + 2, 30)], 'w')
        s.ell(12.6, 18 + b, 10.6, 8, 'a', ('ad', 'al'))
        for i, x in enumerate((1.4, 5.4, 9.4, 13.4)):
            h = (3.4, 7.4, 8.8, 8)[i]; plate(s, [(x, 19), (x + 1, 19 - h), (x + 5, 18.4 - h), (x + 6, 19), (x + 5, 24), (x + 1, 24)], b, 's' if i % 2 else 'a'); s.poly([(x + 1, 18.6 - h + b), (x + 2.6, 14.4 - h + b), (x + 4.4, 18.4 - h + b)], 's', (None, 'sl'))
        s.poly([(18, 8 + b), (19, 2 + b), (22, 8 + b)], 'b', None); s.px([(20, 5 + b), (20, 6 + b)], 'p'); s.ell(22.4, 14.6 + b, 6, 5.6, 'b', ('bd', 'bl')); s.poly([(25, 13 + b), (31.4, 17.4 + b), (30, 19 + b), (24, 19.6 + b)], 'b', ('bd', None)); s.px([(30, 17 + b), (31, 18 + b)], 'e'); plate(s, [(17, 14), (18, 8.6), (25, 8), (28, 12.4), (23, 12)], b); eye2(s, 23, 13 + b, 'g', 3, 3, 1)
    else:
        if v == 'front':
            s.line([(23, 25 + b), (28, 26 + b), (31, 22 + b + q)], 'a', ol=True, w=2)
        for sd in (-1, 1):
            for i in (0, 1, 2):
                s.poly([(16 + sd * 9, 12 + i * 5 + b), (16 + sd * 14.6, 10 + i * 5.4 + b), (16 + sd * 10, 16 + i * 5 + b)], 's', ('sd', 'sl'))
        feet(s, ((8, -1), (19, 1)), 25, 4, f, 'b', ('bd', None), 'w'); s.ell(16, 18.6 + b, 11, 9.4, 'a', ('ad', 'al'))
        if v == 'front':
            plate(s, [(5, 16), (8, 8), (16, 5), (24, 8), (27, 16), (22, 14), (16, 12), (10, 14)], b)
            for sd in (-1, 1):
                s.poly([(16 + sd * 4, 9 + b), (16 + sd * 7.4, 1 + b), (16 + sd * 9.4, 10 + b)], 'b', ('bd', None)); s.poly([(16 + sd * 5.6, 8.6 + b), (16 + sd * 7.2, 4 + b), (16 + sd * 8, 9 + b)], 'p', None, ol=False)
            s.ell(16, 17 + b, 7.4, 6.6, 'b', ('bd', 'bl')); plate(s, [(9, 14), (11, 9.6), (21, 9.6), (23, 14), (17.4, 13), (16, 16.4), (14.6, 13)], b); eye2(s, 10, 15 + b, 'g', 3, 3, 1); eye2(s, 19, 15 + b, 'g', 3, 3, -1); s.ell(16, 20 + b, 3, 2.3, 'bl', ('bd', None)); s.px([(15, 20 + b), (17, 20 + b)], 'e'); s.line([(13, 23 + b), (18, 23 + b)], 'e')
        else:
            for i, y in enumerate((8, 12.4, 16.8, 21.2)):
                w = (7, 10, 11, 10)[i]; plate(s, [(16 - w, y + 3), (16 - w * .8, y), (16, y - 1.4), (16 + w * .8, y), (16 + w, y + 3), (16, y + 4.4)], b, 's' if i % 2 else 'a')
                s.poly([(14.6, y + b), (16, y - 4 + b), (17.4, y + b)], 's', (None, 'sl'))
    return s.outline()


# ---------- Kagoeur (53) → Kagombre (Normal / Ténèbres) ----------
Q2 = dict(o='#12101a', e='#12101a', w='#ffffff', b='#9a9cb0', bd='#5c5e74', bl='#d4d6e4', n='#2e2c40', c='#3c2a5c', cd='#241838', cl='#6a4c9a', r='#e04848', rd='#8c2430', y='#ffd84a', t='#b8783c', td='#74461e', i='#7ae8ff')


def d2(v, f):
    s = Spr(Q2); b = bob(f); q = swing(f)
    if v == 'side':
        for i, (x, y) in enumerate(((7, 24), (3.6, 21), (2.6, 16.6), (4.4, 12.6))):
            s.ell(x, y + b + q * .4, 3.4, 3.1, 'n' if i % 2 else 'b', None)
        for x, d in ((12, q * 1.4), (16, -q * 1.4)):
            s.line([(x, 24 + b), (x + d, 28)], 'n', ol=True, w=3); s.rect(x + d, 29, x + d + 4, 29, 'n', None)
        s.ell(15, 20 + b, 6, 6.6, 'b', ('bd', 'bl')); s.poly([(16, 12 + b), (10, 14 + b), (4, 26 + b + q), (8, 25 + b), (10, 28 + b + q), (13, 25 + b), (15, 27 + b), (17, 18 + b)], 'c', ('cd', 'cl')); s.poly([(12, 13 + b), (22, 13 + b), (21, 17 + b), (13, 17 + b)], 'r', ('rd', None)); s.line([(17, 19 + b), (22, 19 + b + q)], 'n', ol=True, w=2); s.poly([(24, 15 + b), (26, 18 + b + q), (24, 21 + b + q), (22.4, 18 + b)], 'i', None); s.ell(20, 9.6 + b, 5.6, 4.8, 'b', ('bd', 'bl')); s.poly([(22, 9 + b), (28.6, 11 + b), (27, 13.4 + b), (21, 14 + b)], 'bl', None); s.px([(28, 11 + b)], 'e'); s.poly([(17, 8 + b), (25, 7.4 + b), (25, 10.6 + b), (18, 11 + b)], 'n', None, ol=False); eye2(s, 22, 8 + b, 'y', 2, 2, 1); s.ell(19, 4.8 + b, 7.4, 1.6, 'c', ('cd', 'cl')); s.poly([(15, 4.6 + b), (16, .4 + b), (22, .4 + b), (23, 4.6 + b)], 'c', ('cd', 'cl')); s.line([(15, 4 + b), (22, 4 + b)], 'r')
    else:
        if v == 'front':
            for i, (x, y) in enumerate(((23, 26), (27, 24), (29, 20), (28.6, 16))):
                s.ell(x, y + b + q * .4, 3.2, 3, 'n' if i % 2 else 'b', None)
        s.poly([(9, 14 + b), (23, 14 + b), (27, 27 + b), (23, 26 + b), (20, 29 + b), (16, 27 + b), (12, 29 + b), (9, 26 + b), (5, 27 + b)], 'c', ('cd', 'cl'))
        feet(s, ((11, -1), (18, 1)), 26, 3, f, 'n', None)
        if v == 'front':
            s.ell(16, 21 + b, 5.6, 6, 'b', ('bd', 'bl')); s.ell(16, 22 + b, 3.6, 4, 'bl', None, ol=False); s.poly([(9, 14.6 + b), (23, 14.6 + b), (20, 18 + b), (12, 18 + b)], 'r', ('rd', None)); s.px([(15, 16 + b), (16, 16 + b)], 'y')
            s.line([(8, 19 + b), (6, 22 + b)], 'n', ol=True, w=2); s.poly([(5, 17 + b), (7.4, 20 + b), (5, 23.6 + b), (2.6, 20 + b)], 'i', (None, 'w'))
            s.ell(24.4, 22.4 + b, 3.4, 3.4, 't', ('td', None)); s.px([(24, 22 + b), (24, 21 + b), (23, 22 + b), (25, 22 + b)], 'y')
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 6 + b), (16 + sd * 8.4, 3 + b), (16 + sd * 8.4, 9 + b)], 'b', ('bd', None))
        s.ell(16, 10.6 + b, 7.8, 5.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.poly([(8.6, 9 + b), (23.4, 9 + b), (22, 13 + b), (17, 12 + b), (15, 12 + b), (10, 13 + b)], 'n', None, ol=False); eye2(s, 11, 10 + b, 'y', 3, 2, 1); eye2(s, 18, 10 + b, 'y', 3, 2, -1); s.ell(16, 13.6 + b, 3, 1.9, 'bl', None, ol=False); s.px([(15, 12 + b), (16, 12 + b)], 'e'); s.px([(17, 14 + b), (18, 14 + b)], 'e')
        s.ell(16, 5.8 + b, 11, 1.7, 'c', ('cd', 'cl')); s.poly([(10.6, 5.6 + b), (11.6, 0 + b), (20.4, 0 + b), (21.4, 5.6 + b)], 'c', ('cd', 'cl')); s.rect(11, 4 + b, 20, 4 + b, 'r', None, ol=False)
    return s.outline()


# ---------- Lutaax (83) → Lutombre (Ténèbres / Vol) ----------
Q3 = dict(o='#0e0c16', e='#0e0c16', w='#ffffff', b='#2e2c3e', bd='#1a1826', bl='#5a5874', c='#f0e8d4', cd='#b0a48c', r='#e8483a', rd='#94242a', y='#ffc83a', yl='#fff0a0', m='#8a6ad8', p='#8c7060')


def d3(v, f):
    s = Spr(Q3); b = bob(f); q = swing(f)
    if v == 'side':
        for x, d in ((12, q), (16, -q)):
            s.line([(x, 25 + b), (x + d, 29)], 'p', ol=True); s.line([(x + d - 1, 30), (x + d + 2, 30)], 'p')
        s.poly([(9, 18 + b), (2, 24 + b + q), (0, 30), (4, 28.6 + b), (6, 31), (12, 25 + b)], 'b', ('bd', 'bl')); s.ell(13.6, 18.6 + b, 7, 7.6, 'b', ('bd', 'bl')); s.poly([(16, 14 + b), (21, 16 + b), (18, 24 + b), (15, 22 + b)], 'c', ('cd', None), ol=False); s.poly([(14, 13 + b), (6, 17 + b), (4, 24 + b - q), (8, 23 + b), (9, 26 + b - q), (14, 22 + b)], 'bl', ('b', 'm')); s.ell(16.6, 9 + b, 5.6, 5, 'b', ('bd', 'bl'))
        s.poly([(19, 10 + b), (20, 5.6 + b), (26, 6 + b), (31.6, 11 + b), (31, 15 + b), (27, 11.6 + b), (20, 12.4 + b)], 'y', ('r', 'yl')); s.poly([(14, 5 + b), (16, 0 + b), (24, 0.6 + b), (26, 3.6 + b), (21, 6 + b)], 'r', ('rd', 'y')); eye2(s, 17, 8 + b, 'm', 2, 3, 1); s.px([(17, 7 + b), (18, 7 + b)], 'w'); s.line([(20, 10 + b), (27, 10 + b)], 'rd')
    else:
        for x, sd in ((13, -1), (18, 1)):
            d = lift(f, sd); s.line([(x, 25), (x, 28 - d)], 'p', ol=True); s.line([(x - 1, 29 - d), (x + 1, 29 - d)], 'p', ol=True)
        for sd in (-1, 1):
            s.poly([(16 + sd * 5, 12 + b), (16 + sd * 11, 14 + b), (16 + sd * 14.6, 24 + b - q * sd), (16 + sd * 11.4, 23 + b), (16 + sd * 11, 28 + b - q * sd), (16 + sd * 7.6, 25 + b), (16 + sd * 5, 27 + b)], 'bl', ('b', 'm'))
        s.ell(16, 19 + b, 7.6, 7.8, 'b', ('bd', 'bl')); s.ell(16, 9.6 + b, 6.6, 5.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 21 + b, 4.6, 5.4, 'c', ('cd', None), ol=False)
            for i in range(3):
                s.px([(14 + i, 19 + b + i * 2), (16 + (i % 2), 20 + b + i * 2)], 'cd')
            s.ell(11.6, 9.4 + b, 2, 2.3, 'w', None, ol=False); s.ell(20.4, 9.4 + b, 2, 2.3, 'w', None, ol=False); eye2(s, 11, 8 + b, 'm', 2, 3, 1); eye2(s, 19, 8 + b, 'm', 2, 3, -1); s.poly([(12.6, 8 + b), (19.4, 8 + b), (18.6, 14 + b), (16, 19.4 + b), (13.4, 14 + b)], 'y', ('r', 'yl')); s.line([(16, 10 + b), (16, 17 + b)], 'rd'); s.poly([(13, 7.4 + b), (12, 1.6 + b), (16, -.6 + b), (20, 1.6 + b), (19, 7.4 + b)], 'r', ('rd', 'y'))
        else:
            s.poly([(13.4, 6 + b), (12.6, 1.4 + b), (16, -.6 + b), (19.4, 1.4 + b), (18.6, 6 + b)], 'r', ('rd', None)); s.line([(12, 16 + b), (13, 21 + b)], 'bl'); s.line([(19, 15 + b), (18, 21 + b)], 'bl'); s.poly([(13, 22 + b), (19, 22 + b), (20 + q, 30), (16 + q, 28), (12 + q, 30)], 'b', ('bd', 'bl'))
    return s.outline()


# ---------- Moloeur (97) → Molosiècle (Psy / Acier) ----------
Q4 = dict(o='#1c1216', e='#1c1216', w='#ffffff', b='#8c5a30', bd='#553218', bl='#c08a54', g='#f0c04a', gd='#a0681c', gl='#fff0a0', c='#f6eedc', cd='#c8b498', p='#ff7ac0', s='#8c9ab0', sd='#525e74', sl='#d8e2ee')


def dial(s, x, y, r, b, f):
    """cadran hypnotique : spirale qui tourne"""
    s.ell(x, y + b, r + 1.4, r + 1.4, 'g', ('gd', 'gl')); s.ell(x, y + b, r, r, 'c', ('cd', 'w'))
    for i in range(int(r * 5)):
        a = i * .42 + f * 1.57; k = i / (r * 5) * (r - .6); s.px([(int(math.floor(x + math.cos(a) * k)), int(math.floor(y + math.sin(a) * k)) + b)], 'p')


def cog(s, x, y, r, b, f):
    for i in range(6):
        a = i * 1.047 + f * .26; s.ell(x + math.cos(a) * r, y + math.sin(a) * r + b, 1.1, 1.1, 's', None)
    s.ell(x, y + b, r, r, 's', ('sd', 'sl')); s.ell(x, y + b, r * .35, r * .35, 'e', None, ol=False)


def d4(v, f):
    s = Spr(Q4); b = bob(f); q = swing(f); side = v == 'side'; x0, x1 = (8, 23) if not side else (9, 20)
    for x, sd in (((10, -1), (18, 1)) if not side else ((10, -1), (16, 1))):
        d = lift(f, sd); s.rect(x, 27, x + 3, 29 - d, 's', ('sd', None))
    s.poly([(x0 - 2, 27 + b), (x0, 24 + b), (x1 + 1, 24 + b), (x1 + 3, 27 + b)], 'b', ('bd', 'bl')); s.rect(x0 + 1, 12 + b, x1 - 1, 24 + b, 'b', ('bd', 'bl')); s.poly([(x0 - 2, 5 + b), ((x0 + x1) / 2 + .5, 0 + b), (x1 + 3, 5 + b), (x1 + 1, 14 + b), (x0, 14 + b)], 'b', ('bd', 'bl'))
    if v == 'front':
        s.rect(11, 16 + b, 20, 23 + b, 'e', None); s.line([(16, 15 + b), (16 + q * 2, 20 + b)], 'g'); s.ell(16 + q * 2, 21 + b, 2, 2, 'g', ('gd', 'gl')); dial(s, 16, 8.4, 5.4, b, f); eye2(s, 12, 7 + b, 'e', 2, 3, 1); eye2(s, 18, 7 + b, 'e', 2, 3, -1)
        for sd in (-1, 1):
            cog(s, 16 + sd * 9.6, 14.6, 2, b, f * sd); X = 16 + sd * 11; s.line([(X, 16 + b), (X + sd * 2 + q * .6, 23 + b)], 's', ol=True); s.ell(X + sd * 2.4 + q * .8, 25 + b, 2.3, 2.6, 'g', ('gd', 'gl'))
    elif side:
        dial(s, 18.6, 8.4, 5, b, f); eye2(s, 19, 7 + b, 'e', 2, 3, 1); cog(s, 14, 16, 2.2, b, f); s.line([(14, 18 + b), (19 + q, 23 + b)], 's', ol=True); s.ell(20 + q, 24.6 + b, 2.4, 2.6, 'g', ('gd', 'gl')); s.line([(10, 20 + b), (10, 23 + b)], 'bd')
    else:
        s.rect(12, 5 + b, 19, 12 + b, 'bd', None); cog(s, 14, 8, 1.7, b, f); cog(s, 18, 10, 1.4, b, -f); s.line([(12, 16 + b), (12, 22 + b)], 'bd'); s.line([(19, 16 + b), (19, 22 + b)], 'bd')
        for sd in (-1, 1):
            X = 16 + sd * 11; s.line([(X - sd, 15 + b), (X + sd * 2 + q * .6, 23 + b)], 's', ol=True); s.ell(X + sd * 2.4 + q * .8, 25 + b, 2.3, 2.6, 'g', ('gd', 'gl'))
    s.poly([((x0 + x1) / 2 - 1, 1.4 + b), ((x0 + x1) / 2 + .5, -1.4 + b), ((x0 + x1) / 2 + 2, 1.4 + b)], 'g', None)
    return s.outline()


# ---------- Luniol (106) → Luniora (Combat / Fée) ----------
Q5 = dict(o='#2a1230', e='#2a1230', w='#ffffff', b='#ff8ab8', bd='#c84a86', bl='#ffc8de', m='#e85aa8', md='#94286e', u='#4a8ae8', ud='#2a4a9c', y='#ffd86a', c='#fff2f6', cd='#d8b8cc', k='#3a2a4a', t='#8af0e8')


def d5(v, f):
    s = Spr(Q5); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(13, 22 + b), (13, 30)], 'm', ol=True); s.px([(14, 30), (15, 30)], 'm'); s.line([(15, 22 + b), (19 + q, 24 + b), (16 + q, 27)], 'm', ol=True)
        for i, a in enumerate((-2.9, -2.45, -2.0, -1.6)):
            L = 11.4 - abs(i - 1.5); s.poly([(10, 18 + b), (10 + math.cos(a - .16) * L, 17 + math.sin(a - .16) * L + b + q * .5), (10 + math.cos(a) * (L + 1.6), 17 + math.sin(a) * (L + 1.6) + b + q * .5), (10 + math.cos(a + .16) * L, 17 + math.sin(a + .16) * L + b + q * .5)], 'm' if i % 2 else 'b', ('md' if i % 2 else 'bd', 'bl')); s.px([(int(10 + math.cos(a) * L), int(17 + math.sin(a) * L + b + q * .5))], 't')
        s.ell(13.4, 18.4 + b, 6.6, 5, 'b', ('bd', 'bl')); s.line([(17, 17 + b), (21, 13 + b), (20, 9 + b), (18, 6 + b), (20, 3.6 + b)], 'b', ol=True, w=2); s.ell(21.6, 5 + b, 3.6, 3, 'b', ('bd', 'bl')); s.poly([(24, 4 + b), (28.6, 5 + b), (28, 8.4 + b), (25, 7 + b)], 'c', None); s.px([(28, 7 + b), (27, 7 + b)], 'k'); s.rect(18, 3 + b, 24, 3 + b, 'u', None); s.line([(18, 3 + b), (14, 5 + b + q)], 'u', ol=True); s.px([(22, 5 + b), (22, 6 + b)], 'e'); s.line([(16, 19 + b), (22, 20 + b + q)], 'b', ol=True, w=2); s.ell(24, 20 + b + q, 2.6, 2.4, 'c', ('cd', None)); s.rect(8, 21 + b, 17, 22 + b, 'u', ('ud', None))
    else:
        for i, a in enumerate((-2.95, -2.55, -2.15, -.99, -.59, -.19)):
            L = 13.4; m = i in (0, 2, 3, 5); s.poly([(16, 17 + b), (16 + math.cos(a - .15) * L, 16 + math.sin(a - .15) * L + b), (16 + math.cos(a) * (L + 1.8), 16 + math.sin(a) * (L + 1.8) + b), (16 + math.cos(a + .15) * L, 16 + math.sin(a + .15) * L + b)], 'md' if m else 'm', None); s.px([(int(16 + math.cos(a) * L), int(16 + math.sin(a) * L + b))], 't')
        s.line([(15, 22 + b), (15, 29)], 'm', ol=True); s.line([(14, 30), (17, 30)], 'm'); s.line([(18, 22 + b), (22, 24 + b), (18, 27 + b * .5)], 'm', ol=True)
        s.ell(16, 19 + b, 6, 5, 'b', ('bd', 'bl')); s.rect(11, 22 + b, 20, 23 + b, 'u', ('ud', None))
        for sd in (-1, 1):
            s.line([(16 + sd * 5, 17 + b), (16 + sd * 9, 19 + b)], 'b', ol=True, w=2); s.ell(16 + sd * 11, 18.6 + b - lift(f, sd) * 2, 2.8, 2.7, 'c', ('cd', None))
        s.rect(14, 10 + b, 17, 16 + b, 'b', ('bd', None)); s.ell(16, 7.4 + b, 5.6, 4.8, 'b', ('bd', 'bl')); s.rect(11, 3 + b, 20, 4 + b, 'u', ('ud', None))
        if v == 'front':
            for x in (12, 18):
                s.rect(x, 6 + b, x + 1, 8 + b, 'e', None, ol=False); s.px([(x, 6 + b)], 'w')
            s.poly([(14.4, 9 + b), (17.6, 9 + b), (16.8, 13.4 + b), (15.2, 13.4 + b)], 'c', None, ol=False); s.px([(15, 12 + b), (16, 12 + b)], 'k'); s.px([(16, 22 + b)], 'y')
        else:
            s.line([(16, 4 + b), (12, 9 + b + q)], 'u', ol=True); s.line([(16, 4 + b), (19, 10 + b - q)], 'u', ol=True)
    return s.outline()


# ---------- Salriik (107) → Salriglace (Combat / Glace) ----------
Q6 = dict(o='#181420', e='#181420', w='#ffffff', b='#a8785a', bd='#6a4636', bl='#d8a884', u='#3a62c8', ud='#22387c', i='#8ae4ff', id='#3e94d0', il='#e4fbff', k='#3a2a26', c='#f0dcc8', y='#ffe27a')


def tusk(s, x, y, L, b, dx=0):
    s.poly([(x - 1.5, y + b), (x + 1.6, y + b), (x + dx, y + L + b)], 'i', ('id', 'il'))


def d6(v, f):
    s = Spr(Q6); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(6, 24 + b), (0, 25 + b + q), (1, 29), (8, 28 + b)], 'b', ('bd', None))
        for x, d in ((9, q), (16, -q)):
            s.line([(x, 25 + b), (x + d, 28)], 'bd', ol=True, w=4)
        s.ell(13, 18.6 + b, 10.4, 9, 'b', ('bd', 'bl')); s.poly([(3, 20 + b), (22, 21 + b), (21, 24.4 + b), (4, 24 + b)], 'u', ('ud', None))
        for x, y, h in ((4, 14, 5), (8, 10.4, 6.4), (12.6, 9, 6)):
            s.poly([(x - 1.8, y + b), (x - 1.6, y - h + b), (x + 2, y - .4 + b)], 'i', ('id', 'il'))
        s.ell(21.4, 11 + b, 6.4, 6, 'b', ('bd', 'bl')); s.poly([(17, 6 + b), (18, 2 + b), (21, 4.4 + b), (23, 1.4 + b), (25, 6 + b)], 'k', None); s.ell(26, 13 + b, 4, 3.4, 'c', ('bl', 'w')); s.px([(28, 11 + b), (29, 11 + b)], 'e'); eye2(s, 22, 8 + b, 'i', 3, 3, 1); s.px([(21, 7 + b), (22, 7 + b), (23, 7 + b), (24, 8 + b)], 'o'); tusk(s, 26.6, 15, 10, b, 1.6); s.line([(14, 18 + b), (20, 23 + b)], 'b', ol=True, w=4); s.ell(23 + q, 23.6 + b, 3.4, 3, 'i', ('id', 'il'))
    else:
        feet(s, ((8, -1), (19, 1)), 26, 4, f, 'bd', None); s.ell(16, 19.4 + b, 11.4, 8.6, 'b', ('bd', 'bl')); s.poly([(5, 21 + b), (27, 21 + b), (25.4, 25.4 + b), (6.6, 25.4 + b)], 'u', ('ud', None))
        for sd in (-1, 1):
            d = lift(f, sd) * 2
            for i, (x, y, h) in enumerate(((7, 11.4, 5), (10.4, 13.4, 5))):
                s.poly([(16 + sd * (x - 1.6), y + b), (16 + sd * (x + 1.4), y - h + b), (16 + sd * (x + 2), y + 1 + b)], 'i', ('id', 'il'))
            s.line([(16 + sd * 11 - 1.5, 16 + b), (16 + sd * 12.4 - 1.5, 20 + b - d)], 'b', ol=True, w=4); s.ell(16 + sd * 12.4, 23 + b - d, 3.3, 3.2, 'i', ('id', 'il'))
        s.ell(16, 11 + b, 7.6, 6.8, 'b', ('bd', 'bl')); s.poly([(11, 6 + b), (12, 1.6 + b), (14.6, 4 + b), (16, .6 + b), (17.6, 4 + b), (20, 1.6 + b), (21, 6 + b)], 'k', None)
        if v == 'front':
            eye2(s, 10, 8 + b, 'i', 3, 3, 1); eye2(s, 19, 8 + b, 'i', 3, 3, -1); brows(s, 7, 10, 19, b); s.ell(13.4, 13.4 + b, 3.2, 2.6, 'c', ('bl', 'w')); s.ell(18.6, 13.4 + b, 3.2, 2.6, 'c', ('bl', 'w')); s.rect(15, 10 + b, 16, 11 + b, 'e', None, ol=False); s.px([(12, 13 + b), (13, 14 + b), (18, 14 + b), (19, 13 + b)], 'k'); tusk(s, 12.6, 15.4, 9, b, -.6); tusk(s, 19.4, 15.4, 9, b, .6); s.poly([(16, 22 + b), (18, 24 + b), (16, 26 + b), (14, 24 + b)], 'y', None)
        else:
            s.px([(13, 9 + b), (18, 11 + b), (12, 17 + b), (20, 18 + b)], 'bl'); s.poly([(15, 25 + b), (12, 30 + b * .5), (15, 30)], 'u', ('ud', None)); s.poly([(17, 25 + b), (20, 30), (17, 30)], 'u', ('ud', None))
    return s.outline()


# ---------- Quaraard (123) → Quaradrac (Insecte / Dragon) ----------
Q7 = dict(o='#0e1a2c', e='#0e1a2c', w='#ffffff', b='#2a9ab0', bd='#185a74', bl='#6adcd8', a='#d4ecff', ad='#8ab4e4', g='#8ae84a', gd='#3e9a2e', gl='#dcffa8', c='#f4e4b0', y='#ffd050', r='#e85a6a')


def lwing(s, x, y, a, L, b, w=2.6):
    dx, dy = math.cos(a), math.sin(a); nx, ny = -dy, dx
    P = [(x, y), (x + dx * L * .5 + nx * w, y + dy * L * .5 + ny * w), (x + dx * L * .9 + nx * w * .8, y + dy * L * .9 + ny * w * .8), (x + dx * L, y + dy * L), (x + dx * L * .55 - nx * w * .7, y + dy * L * .55 - ny * w * .7)]
    s.poly([(X, Y + b) for X, Y in P], 'a', ('ad', 'w')); s.line([(x, y + b), (x + dx * L * .9, y + dy * L * .9 + b)], 'ad'); s.px([(int(x + dx * L * .86 + nx), int(y + dy * L * .86 + ny) + b)], 'b')


def d7(v, f):
    s = Spr(Q7); b = bob(f); w = [0, .16, 0, -.16][f]; q = swing(f)
    if v == 'side':
        for i, (x, y) in enumerate(((12, 19), (9, 21.6), (5.6, 23), (2.6, 21.6 + q * .6), (1.8, 18.4 + q))):
            s.ell(x, y + b, 2.8 - i * .3, 2.5 - i * .3, 'b' if i % 2 else 'bl', ('bd', None))
        s.poly([(0, 18 + b + q), (1, 13.4 + b + q), (3.6, 17 + b + q)], 'c', None); lwing(s, 14, 14, -2.5 + w, 14, b, 3); lwing(s, 16, 13, -1.95 + w, 13, b, 3); s.ell(16, 17.4 + b, 4.8, 4.4, 'b', ('bd', 'bl')); s.line([(15, 21 + b), (14, 26 + b), (17, 28 + b)], 'bd', ol=True); s.line([(18, 21 + b), (19, 25 + b), (22, 27 + b)], 'bd', ol=True); s.px([(18, 28 + b), (23, 27 + b)], 'c')
        s.line([(20, 8 + b), (16, 5 + b), (14, 2 + b)], 'c', ol=True, w=2); s.ell(22, 12.6 + b, 5, 4.6, 'b', ('bd', 'bl')); s.poly([(23, 11 + b), (31, 13.4 + b), (30.4, 16.4 + b), (23, 17 + b)], 'b', ('bd', 'bl')); s.rect(23, 12 + b, 26, 15 + b, 'b', None, ol=False); s.ell(22, 11 + b, 3, 3.2, 'g', ('gd', 'gl')); s.px([(23, 11 + b), (23, 12 + b)], 'e'); s.line([(24, 16 + b), (30, 15 + b)], 'e'); s.px([(26, 17 + b), (29, 16 + b)], 'w'); s.px([(30, 13 + b)], 'bd')
    else:
        for sd in (-1, 1):
            for a, L in ((-.42 - w, 14.6), (.12 + w, 13.4)):
                aa = a if sd > 0 else math.pi - a; lwing(s, 16 + sd * 2, 14 + (a > 0) * 2, aa, L, b, 2.6 * sd)
        if v == 'front':
            for i, (x, y) in enumerate(((17, 22), (19, 25), (22.4, 27), (26, 26.4 + q * .5))):
                s.ell(x, y + b, 2.8 - i * .35, 2.5 - i * .3, 'b' if i % 2 else 'bl', ('bd', None))
            s.poly([(27, 27 + b + q * .5), (30.6, 23.4 + b + q * .5), (28.6, 28.4 + b + q * .5)], 'c', None)
        s.ell(16, 18 + b, 5, 5, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 3, 20 + b), (16 + sd * 6.4, 23 + b), (16 + sd * 5, 26 + b)], 'bd', ol=True); s.line([(16 + sd * 2.6, 6 + b), (16 + sd * 5, 2.6 + b), (16 + sd * 8, .6 + b)], 'c', ol=True, w=2)
        s.ell(16, 11 + b, 6, 5.2, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 19 + b, 2.8, 3.6, 'c', None, ol=False); s.line([(14, 18 + b), (17, 18 + b)], 'y'); s.line([(14, 20 + b), (17, 20 + b)], 'y')
            for sd in (-1, 1):
                s.ell(16 + sd * 4.6, 8.8 + b, 3.4, 3.4, 'g', ('gd', 'gl')); X = int(16 + sd * 3.6) - (sd < 0) * 0; s.rect(X, 8 + b, X, 10 + b, 'e', None, ol=False)
            s.poly([(12.4, 12 + b), (19.6, 12 + b), (18, 16.4 + b), (14, 16.4 + b)], 'bl', ('b', None)); s.px([(14, 13 + b), (17, 13 + b)], 'bd'); s.line([(14, 15 + b), (17, 15 + b)], 'e'); s.px([(14, 16 + b), (17, 16 + b)], 'w')
        else:
            for i, (x, y) in enumerate(((16, 21), (16.4, 24), (16 + q * .5, 27), (15 + q, 29.4))):
                s.ell(x, y + b * .5, 2.8 - i * .35, 2.2, 'b' if i % 2 else 'bl', ('bd', None))
            for sd in (-1, 1):
                s.ell(16 + sd * 4.8, 8.4 + b, 2.6, 2.6, 'g', ('gd', None))
    return s.outline()


# ---------- Kabayne (124) → Kabayrion (Glace / Spectre) ----------
Q8 = dict(o='#16204a', e='#16204a', w='#ffffff', b='#e2f4ff', bd='#9ac0ec', i='#7ad4fa', id='#3a80cc', il='#d8f8ff', v='#7a6ae0', vd='#40359a', vl='#b8a8ff', p='#ff9ad0')


def flake(s, x, y, R, b, a0, k=0):
    """six branches de givre"""
    for i in range(6):
        a = a0 + i * math.pi / 3; dx, dy = math.cos(a), math.sin(a); s.line([(x, y + b), (x + dx * R, y + dy * R + b)], 'i', ol=True, w=2)
        for u in (.55, .8):
            for t in (-1, 1):
                s.line([(x + dx * R * u, y + dy * R * u + b), (x + dx * R * u + math.cos(a + t * .9) * R * .26, y + dy * R * u + math.sin(a + t * .9) * R * .26 + b)], 'i', ol=True)
        s.px([(int(x + dx * R), int(y + dy * R) + b), (int(x + dx * R * .6), int(y + dy * R * .6) + b)], 'w')


def d8(v, f):
    s = Spr(Q8); b = bob(f); q = swing(f); side = v == 'side'; x = 16 if not side else 15; flake(s, x, 14, 14.4, b, math.pi / 6 + math.pi / 3 * .5 + f * .06)
    # voile spectral
    s.poly([(x - 7, 15 + b), (x + 7, 15 + b), (x + 8, 23 + b), (x + 5 + q, 30), (x + 2.6, 25.6 + b), (x + q, 31), (x - 2.6, 25.6 + b), (x - 5 + q, 30), (x - 8, 23 + b)], 'v', ('vd', 'vl')); s.ell(x, 13.6 + b, 7.6, 7, 'b', ('bd', 'w'))
    if v == 'front':
        for X in (11, 18):
            s.rect(X, 12 + b, X + 2, 14 + b, 'v', None, ol=False); s.rect(X + (1 if X < 16 else 0), 13 + b, X + 1, 14 + b, 'e', None, ol=False); s.px([(X + 2 if X < 16 else X + 2, 12 + b)], 'w')
        s.px([(10, 16 + b), (21, 16 + b)], 'p'); s.px([(14, 17 + b), (15, 18 + b), (16, 18 + b), (17, 17 + b)], 'e'); s.poly([(16, 6 + b), (18, 8.6 + b), (16, 11 + b), (14, 8.6 + b)], 'i', ('id', 'il')); s.poly([(16, 20 + b), (17.6, 22 + b), (16, 24.6 + b), (14.4, 22 + b)], 'il', None, ol=False)
    elif side:
        s.rect(18, 12 + b, 20, 14 + b, 'v', None, ol=False); s.rect(19, 13 + b, 20, 14 + b, 'e', None, ol=False); s.px([(18, 12 + b)], 'w'); s.px([(17, 16 + b)], 'p'); s.px([(20, 17 + b), (21, 17 + b)], 'e'); s.poly([(19, 6 + b), (21, 8.6 + b), (19, 11 + b), (17.6, 8.6 + b)], 'i', ('id', 'il'))
    else:
        s.poly([(16, 8 + b), (20, 13 + b), (16, 18 + b), (12, 13 + b)], 'i', ('id', 'il'))
    return s.outline()


# ---------- Zetao (125) → Zetaor (Électrik / Fée) ----------
Q9 = dict(o='#0e2430', e='#0e2430', w='#ffffff', b='#3ad08a', bd='#1c7a5c', bl='#a0f8c0', c='#7af4f8', cd='#36a8c8', cl='#e0ffff', p='#ff6a9a', pd='#b03468', y='#ffe04a', yd='#d89020', k='#2c3440')


def d9(v, f):
    s = Spr(Q9); b = bob(f); q = swing(f); w = [0, 2.4, 0, -2][f]

    def tail(x, y, sd, L, i):
        P = [(x, y), (x + sd * L * .4, y + L * .35), (x + sd * L * .25, y + L * .5), (x + sd * L * .7, y + L * .85 + (f + i) % 2)]
        s.line([(X, Y + b) for X, Y in P], 'y', ol=True); s.ell(P[-1][0], P[-1][1] + b, 1.6, 1.6, 'p' if i % 2 else 'c', None)
    if v == 'side':
        for i, (sd, L) in enumerate(((-1, 13), (-.5, 14), (-1.3, 9.6))):
            tail(9, 17, sd, L, i)
        s.poly([(14, 14 + b), (9, 7 + b - w), (2, 3 + b - w), (3, 8 + b - w), (0, 10 + b - w * .8), (5, 13 + b - w * .5), (4, 16 + b), (12, 17 + b)], 'c', ('cd', 'cl')); s.ell(13, 16 + b, 6.4, 4.8, 'b', ('bd', 'bl'), rot=-.3); s.ell(18.6, 10.6 + b, 4.6, 4.2, 'b', ('bd', 'bl')); s.poly([(17, 13 + b), (22, 13 + b), (18, 18.4 + b)], 'p', ('pd', None)); s.line([(22, 10 + b), (31, 12 + b)], 'k', ol=True); s.poly([(15, 7.4 + b), (14, 2.4 + b), (17, 5 + b), (19, 1 + b), (20, 5 + b), (22.4, 3 + b), (21.6, 7.4 + b)], 'y', ('yd', 'w')); s.rect(19, 9 + b, 20, 11 + b, 'e', None, ol=False); s.px([(19, 9 + b)], 'w')
    else:
        for i, (sd, L) in enumerate(((-1, 12), (1, 12), (-.3, 12.6), (.4, 12.6))):
            tail(16, 18, sd, L, i)
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 14 + b), (16 + sd * 8, 7 + b - w), (16 + sd * 15.6, 3 + b - w), (16 + sd * 14.4, 8 + b - w), (16 + sd * 15.8, 11 + b - w * .7), (16 + sd * 12, 13 + b - w * .5), (16 + sd * 12, 16.6 + b), (16 + sd * 5, 18 + b)], 'c', ('cd', 'cl')); s.line([(16 + sd * 5, 15 + b), (16 + sd * 13, 6 + b - w)], 'cl')
        s.ell(16, 16.4 + b, 5.4, 6, 'b', ('bd', 'bl')); s.ell(16, 9.4 + b, 5.8, 4.8, 'b', ('bd', 'bl')); s.poly([(11.6, 6 + b), (10.6, .6 + b), (14, 3.6 + b), (16, -.4 + b), (18, 3.6 + b), (21.4, .6 + b), (20.4, 6 + b)], 'y', ('yd', 'w'))
        if v == 'front':
            for x in (12, 18):
                s.rect(x, 7 + b, x + 1, 9 + b, 'e', None, ol=False); s.px([(x, 7 + b)], 'w')
            s.poly([(12, 12.6 + b), (20, 12.6 + b), (16, 19 + b)], 'p', ('pd', None)); s.poly([(14.4, 10.4 + b), (17.6, 10.4 + b), (16, 15 + b)], 'y', ('yd', None), ol=False)
        else:
            s.line([(16, 8 + b), (16, 18 + b)], 'bd')
    return s.outline()


# ---------- Tiraette (126) → Tiraspectre (Feu / Spectre) ----------
Q10 = dict(o='#1e0e18', e='#1e0e18', w='#ffffff', r='#e0483a', rd='#8c1e2e', rl='#ff8a62', y='#ffd040', yd='#c8842a', yl='#fff6b8', t='#6af0e0', td='#2aa0a8', k='#34182c', g='#e8b84a', gd='#94601c')


def flame(s, x, y, r, b, f, col='t'):
    d = [0, .6, 0, -.6][f]; s.poly([(x - r, y + b), (x - r * .9, y - r * .8 + b), (x + d, y - r * 2.6 + b), (x + r * .8, y - r * .8 + b), (x + r, y + b), (x, y + r * .9 + b)], col, (col + 'd', 'w'))


def d10(v, f):
    s = Spr(Q10); b = bob(f); q = swing(f); side = v == 'side'; x = 16
    s.line([(16, 0 + b), (16, 3 + b)], 'g', ol=True); s.rect(11, 3 + b, 20, 5 + b, 'g', ('gd', 'y'))
    for i in range(4):
        u = i - 1.5; s.line([(16 + u * 3, 25 + b), (16 + u * 3.4 + q * .8, 30)], 'g', ol=True)
    s.ell(x, 15 + b, 11 if not side else 9.6, 10, 'r', ('rd', 'rl')); s.rect(11, 24 + b, 20, 26 + b, 'g', ('gd', 'y'))
    for u in (-.75, -.35, .35, .75):
        W = 11 if not side else 9.6; s.line([(16 + u * 5, 6 + b), (16 + u * W, 15 + b), (16 + u * 5, 23 + b)], 'rd')
    for i, sd in enumerate((-1, 1)):
        flame(s, 16 + sd * 13, 13 + [0, 1, 0, -1][(f + i * 2) % 4], 2.1, 0, (f + i) % 4)
    if v == 'front':
        # déchirure : gueule et yeux de lumière
        s.poly([(8, 10 + b), (14, 12.4 + b), (13, 15 + b), (9, 14 + b)], 'k', None); s.poly([(24, 10 + b), (18, 12.4 + b), (19, 15 + b), (23, 14 + b)], 'k', None); s.rect(11, 12 + b, 12, 13 + b, 't', None, ol=False); s.rect(19, 12 + b, 20, 13 + b, 't', None, ol=False)
        s.poly([(7.6, 17 + b), (10, 18.4 + b), (12, 17 + b), (14, 18.6 + b), (16, 17 + b), (18, 18.6 + b), (20, 17 + b), (22, 18.4 + b), (24.4, 17 + b), (21, 22.4 + b), (18, 21 + b), (16, 23 + b), (14, 21 + b), (11, 22.4 + b)], 'k', None); s.px([(12, 20 + b), (15, 19 + b), (16, 20 + b), (17, 19 + b), (19, 20 + b), (15, 20 + b), (16, 19 + b)], 't'); s.px([(15, 7 + b), (16, 7 + b), (15, 8 + b), (16, 8 + b)], 'y')
    elif side:
        s.poly([(18, 10 + b), (23.6, 12 + b), (22.6, 15 + b), (18.6, 14 + b)], 'k', None); s.rect(21, 12 + b, 22, 13 + b, 't', None, ol=False); s.poly([(16, 17 + b), (18, 18.6 + b), (20, 17 + b), (22, 18.6 + b), (24.6, 17 + b), (22.6, 21.6 + b), (20, 20.6 + b), (18, 22 + b)], 'k', None); s.px([(19, 19 + b), (21, 19 + b), (20, 20 + b)], 't')
    else:
        s.ell(16, 15 + b, 4.4, 5, 'y', ('yd', 'yl')); flame(s, 16, 16.4, 2.2, b, f)
    return s.outline()


# ---------- Bripio (137) → Bripior (Acier / Électrik) ----------
Q11 = dict(o='#14161e', e='#14161e', w='#ffffff', s='#b8c0d0', sd='#6c7488', sl='#eef2fa', u='#3a78c8', ud='#1e4684', ul='#7ab0f0', r='#e84a3a', rd='#942222', y='#ffd83a', yl='#fff8c0', k='#2a2e3c', g='#5ae88a')


def d11(v, f):
    s = Spr(Q11); b = bob(f); q = swing(f); L = f % 2
    if v == 'side':
        s.line([(8, 17 + b), (4, 17 + b)], 'y', ol=True); r = 1.4 + abs([1, .3, 1, .3][f]) * 1.8; s.ell(3, 17 - r + b, 1.4, r * .8, 'y', None); s.ell(3, 17 + r + b, 1.4, r * .8, 'y', None)
        for x, d in ((10, q * 1.4), (16, -q * 1.4)):
            s.rect(x + d * .5, 24, x + 3 + d * .5, 27, 'sd' if x == 10 else 's', None); s.rect(x + d - 1, 28, x + d + 5, 30, 'u', ('ud', 'ul'))
        s.rect(8, 13 + b, 20, 24 + b, 'u', ('ud', 'ul')); s.rect(17, 15 + b, 21, 22 + b, 's', ('sd', 'sl')); s.px([(19, 17 + b)], 'g' if L else 'y'); s.px([(19, 20 + b)], 'r'); s.rect(9, 3 + b, 20, 12 + b, 's', ('sd', 'sl')); s.rect(16, 6 + b, 21, 8 + b, 'k', None); s.rect(18, 6 + b, 20, 8 + b, 'y', None, ol=False); s.line([(17, 11 + b), (20, 11 + b)], 'k'); s.line([(13, 2 + b), (13, 0 + b)], 's', ol=True); s.ell(13.4, 0 + b, 1.7, 1.6, 'r', None); s.ell(13, 16 + b, 3, 3, 's', ('sd', 'sl')); s.line([(13, 18 + b), (19, 21 + b + q)], 's', ol=True, w=2); s.ell(23, 21.6 + b + q, 3.2, 3, 'r', ('rd', None)); s.px([(26, 21 + b + q), (27, 20 + b + q)], 'yl' if L else 'y')
    else:
        for x, sd in ((9, -1), (18, 1)):
            d = lift(f, sd); s.rect(x + 1, 24, x + 3, 27 - d, 's', ('sd', None)); s.rect(x - 1, 28 - d, x + 5, 30 - d, 'u', ('ud', 'ul'))
        s.rect(8, 13 + b, 23, 24 + b, 'u', ('ud', 'ul'))
        for sd in (-1, 1):
            d = lift(f, sd) * 2; s.ell(16 + sd * 10, 15 + b, 3, 2.8, 's', ('sd', 'sl')); s.line([(16 + sd * 11.6 - 1, 17 + b), (16 + sd * 12 - 1, 20 + b - d)], 'sd', ol=True, w=2); s.ell(16 + sd * 12, 23.4 + b - d, 3.3, 3.2, 'r', ('rd', None)); s.px([(int(16 + sd * 12) - 1, 22 + b - d)], 'w')
        s.rect(9, 3 + b, 22, 12 + b, 's', ('sd', 'sl')); s.line([(11, 2 + b), (9, -1 + b)], 's', ol=True); s.line([(20, 2 + b), (22, -1 + b)], 's', ol=True); s.ell(9, .4 + b, 1.6, 1.5, 'r', None); s.ell(23, .4 + b, 1.6, 1.5, 'r', None)
        if L:
            s.px([(12, 0 + b), (14, 1 + b), (16, 0 + b), (18, 1 + b), (20, 0 + b)], 'yl')
        if v == 'front':
            s.rect(10, 5 + b, 21, 8 + b, 'k', None); s.rect(12, 6 + b, 13, 8 + b, 'y', None, ol=False); s.rect(18, 6 + b, 19, 8 + b, 'y', None, ol=False); s.px([(12, 6 + b), (18, 6 + b)], 'w'); s.rect(13, 10 + b, 18, 11 + b, 'k', None, ol=False); s.px([(14, 10 + b), (16, 10 + b), (18, 10 + b)], 'sl')
            s.rect(11, 15 + b, 20, 22 + b, 's', ('sd', 'sl')); s.poly([(17, 15.6 + b), (13, 19 + b), (15.6, 19 + b), (14.6, 22 + b), (19, 18 + b), (16.4, 18 + b)], 'y', None, ol=False); s.px([(12, 21 + b), (20, 16 + b)], 'g' if L else 'r')
        else:
            s.rect(12, 15 + b, 19, 21 + b, 'ud', None); s.ell(13.4, 18 + b, 2.2, 1.8, 'y', None); s.ell(18.6, 18 + b, 2.2, 1.8, 'y', None); s.rect(15, 17 + b, 16, 18 + b, 'yl', None, ol=False)
    return s.outline()


# ---------- Grigoon (142) → Grigodrac (Roche / Dragon) ----------
Q12 = dict(o='#1a1410', e='#1a1410', w='#ffffff', b='#8c7c64', bd='#54483a', bl='#c4b494', c='#e8dcc0', cd='#a89878', r='#e0703a', rd='#8e3a1e', y='#ffd05a', g='#6a6e7c', gl='#a4aab8')


def stonewing(s, x, y, sd, b, w, k=1):
    """aile : os et pennes de pierre"""
    T = (x + sd * 12.4 * k, y - 10 * k - w)
    for i in range(4):
        u = i / 3; px, py = x + sd * (4 + 8.4 * (1 - u)) * k, y - (9 - 8 * u) * k - w * (1 - u); s.poly([(px - sd * 2.4 * k, py + b), (px + sd * 1.8 * k, py + b), (px + sd * 2.6 * k, py + 7.6 * k + b), (px - sd * .4 * k, py + 6 * k + b)], 'r' if i % 2 else 'b', ('rd' if i % 2 else 'bd', 'bl'))
    s.line([(x, y + b), (x + sd * 6 * k, y - 8 * k - w * .6 + b), (T[0], T[1] + b)], 'c', ol=True, w=2); s.px([(int(T[0]), int(T[1]) + b)], 'w')


def d12(v, f):
    s = Spr(Q12); b = bob(f); q = swing(f); w = [0, 2, 0, -1.6][f]
    if v == 'side':
        for i, (x, y) in enumerate(((8, 21), (5, 22.4), (2.4, 21 + q * .6), (1.4, 17.6 + q))):
            s.ell(x, y + b, 2.7 - i * .3, 2.3, 'b' if i % 2 else 'c', ('bd' if i % 2 else 'cd', None))
        s.poly([(0, 16 + b + q), (2, 11.6 + b + q), (4, 16.6 + b + q)], 'r', ('rd', None))
        for x, d in ((11, q * 1.5), (16, -q * 1.5)):
            s.line([(x, 22 + b), (x - 1, 25 + b), (x + d, 28)], 'c' if x == 16 else 'cd', ol=True, w=2); s.line([(x + d - 1, 29), (x + d + 4, 29)], 'c', ol=True)
        s.ell(13.4, 18.6 + b, 7.4, 5.6, 'b', ('bd', 'bl'))
        for x in (11, 14, 17):
            s.line([(x, 18 + b), (x + 1, 22 + b)], 'c')
        s.poly([(16, 18 + b), (18, 8 + b), (23, 8 + b), (21, 19 + b)], 'b', ('bd', 'bl')); stonewing(s, 13, 15, -1, b, w * .8, .95)
        s.poly([(20, 7 + b), (15, 4 + b), (13, 0 + b), (19, 2 + b), (23, 5 + b)], 'r', ('rd', None)); s.ell(22, 8 + b, 4.8, 4.2, 'c', ('cd', 'w')); s.poly([(24, 6 + b), (31.6, 9 + b), (30, 11.4 + b), (24, 12 + b)], 'c', ('cd', 'w')); s.rect(23, 7 + b, 25, 10 + b, 'c', None, ol=False); s.ell(23, 7.6 + b, 1.8, 1.8, 'e', None, ol=False); s.px([(23, 7 + b)], 'y'); s.line([(24, 11 + b), (30, 11 + b)], 'e'); s.px([(26, 12 + b), (28, 12 + b), (30, 11 + b)], 'w')
    else:
        for sd in (-1, 1):
            stonewing(s, 16 + sd * 4, 15, sd, b, w)
        if v == 'front':
            for i, (x, y) in enumerate(((20, 25), (23, 27), (26.4, 27 + q * .5))):
                s.ell(x, y + b, 2.4 - i * .3, 2, 'b' if i % 2 else 'c', ('bd' if i % 2 else 'cd', None))
            s.poly([(27, 28 + b + q * .5), (31, 24.6 + b + q * .5), (29, 29 + b * .5)], 'r', ('rd', None))
        for x, sd in ((12, -1), (18, 1)):
            d = lift(f, sd); s.line([(x, 24), (x, 28 - d)], 'c', ol=True, w=2); s.line([(x - 1, 29 - d), (x + 3, 29 - d)], 'c', ol=True)
        s.ell(16, 19 + b, 6.6, 6.4, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 2, 6 + b), (16 + sd * 5, 0 + b), (16 + sd * 7, 8 + b)], 'r', ('rd', None))
        if v == 'front':
            for y in (17, 19, 21, 23):
                s.line([(13, y + b), (15, y + 1 + b)], 'c'); s.line([(18, y + b), (16, y + 1 + b)], 'c')
            s.poly([(9.6, 8 + b), (12, 4.6 + b), (20, 4.6 + b), (22.4, 8 + b), (20, 12 + b), (18, 17 + b), (14, 17 + b), (12, 12 + b)], 'c', ('cd', 'w'))
            for sd in (-1, 1):
                s.ell(16 + sd * 3.4, 8.8 + b, 1.9, 2, 'e', None, ol=False); s.px([(int(16 + sd * 3.4) - (sd < 0) * 0, 8 + b), (int(16 + sd * 3.4), 9 + b)], 'y')
            s.px([(15, 13 + b), (16, 13 + b)], 'e'); s.line([(14, 15 + b), (17, 15 + b)], 'e'); s.px([(14, 16 + b), (17, 16 + b)], 'w')
        else:
            s.ell(16, 9.4 + b, 6, 5, 'b', ('bd', 'bl'))
            for y in (8, 12, 16, 20):
                s.poly([(14.4, y + 2 + b), (16, y - 1.6 + b), (17.6, y + 2 + b)], 'c', ('cd', None))
            s.line([(16, 24 + b), (17 + q, 27), (15 + q, 30)], 'b', ol=True, w=2)
    return s.outline()


NOMS = {'Droiblinde': (d1, Q1), 'Kagombre': (d2, Q2), 'Lutombre': (d3, Q3), 'Molosiècle': (d4, Q4), 'Luniora': (d5, Q5), 'Salriglace': (d6, Q6),
        'Quaradrac': (d7, Q7), 'Kabayrion': (d8, Q8), 'Zetaor': (d9, Q9), 'Tiraspectre': (d10, Q10), 'Bripior': (d11, Q11), 'Grigodrac': (d12, Q12)}
