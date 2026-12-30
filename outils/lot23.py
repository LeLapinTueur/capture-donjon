"""Capture Donjon — outils/lot23.py : génération 2, familles communes 5 à 8 (dessins à valider, pas encore dans le jeu).
Électrik/Ténèbres : porcs-épics paratonnerres. Ténèbres/Psy : ayes-ayes frappeurs. Dragon/Électrik : iguanes à plasma. Glace/Fée : hermines royales."""
import math
from pixel import Spr, bob, lift, swing
from lot19 import eye2, feet

# ===================== PORCS-ÉPICS PARATONNERRES =====================
PP = dict(o='#12101f', e='#12101f', w='#ffffff', b='#3e3a66', bd='#262245', bl='#6660a0', f='#c8b8a8', fd='#8e7c78', s='#9aa6bc', sd='#5c667e', y='#ffd84a', yd='#d08a1c', c='#7ae8ff', p='#e86a8a')


def quill(s, x0, y0, a, L, b, k=0, f=0, w=1):
    """piquant : tige sombre, acier, pointe chargée ; k = étincelle au bout"""
    x1, y1 = x0 + math.cos(a) * L, y0 + math.sin(a) * L; xm, ym = x0 + math.cos(a) * L * .45, y0 + math.sin(a) * L * .45
    s.line([(x0, y0 + b), (x1, y1 + b)], 's', ol=True, w=w); s.line([(x0, y0 + b), (xm, ym + b)], 'bd', w=w)
    X, Y = int(math.floor(x1)), int(math.floor(y1)) + b
    if k == 0:
        s.px([(X, Y)], 'y')
    else:
        r = 1.5 if k == 1 else 1.9; s.ell(x1 + .5, y1 + .5 + b, r, r, 'y', ('yd', 'w'))


def spark(s, x, y, f, i=0):
    """petit éclair entre deux pointes, une image sur deux"""
    if (f + i) % 2 == 0:
        s.px([(x, y), (x + 1, y + 1), (x, y + 2)], 'c')


def nose(s, x, y, b, side=False):
    if side:
        s.ell(x, y + b, 1.9, 1.7, 'e', None, ol=False); s.px([(int(x) - 1, int(y - 1) + b)], 'w'); return
    X, Y = int(x) - 2, int(y) + b; s.rect(X, Y, X + 3, Y, 'e', None, ol=False); s.rect(X + 1, Y + 1, X + 2, Y + 1, 'e', None, ol=False); s.px([(X, Y)], 'fd')


def e1(v, f):
    s = Spr(PP); b = bob(f); q = swing(f)
    if v == 'side':
        for i in range(6):
            quill(s, 13 - i * .7, 17 + i * .9, -1.75 - i * .27, 8.4 - (i % 2), b)
        for x, d in ((11, q), (16, -q), (20, q)):
            s.line([(x, 25 + b), (x + d, 29)], 'bd', ol=True, w=2)
        s.ell(14, 21.4 + b, 7.8, 6, 'b', ('bd', 'bl')); s.ell(20, 18.4 + b, 5.6, 5.2, 'b', ('bd', 'bl')); s.poly([(20, 16 + b), (27, 18 + b), (27.4, 21.6 + b), (20, 23 + b)], 'f', ('fd', None)); nose(s, 27, 18.6, b, True); eye2(s, 20, 15 + b, 'y', 3, 3, 1); s.ell(16.6, 14.4 + b, 1.8, 1.8, 'b', (None, 'bl')); s.px([(21, 21 + b)], 'p')
    else:
        for i in range(7):
            a = -math.pi / 2 + (i - 3) * .42; quill(s, 15.6 + (i - 3) * 1.4, 14, a, 9.4 - (i % 2) * 1.6, b)
        feet(s, ((11, -1), (18, 1)), 25, 2, f, 'bd', None, 'f'); s.ell(16, 19.6 + b, 8.6, 7.6, 'b', ('bd', 'bl'))
        if v == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 6.6, 13.4 + b, 2, 2, 'b', (None, 'bl'))
            s.ell(16, 21.6 + b, 5.6, 3.9, 'f', ('fd', None)); eye2(s, 9, 14 + b, 'y', 3, 4, 1); eye2(s, 20, 14 + b, 'y', 3, 4, -1); nose(s, 16, 19, b); s.px([(14, 22 + b), (15, 23 + b), (16, 23 + b), (17, 22 + b)], 'e'); s.px([(10, 21 + b), (21, 21 + b)], 'p')
        else:
            for r, n in ((0, 4), (1, 5), (2, 4)):
                for i in range(n):
                    quill(s, 16 + (i - (n - 1) / 2) * 3.4, 14 + r * 4, -math.pi / 2 + (i - (n - 1) / 2) * .3, 5, b)
    return s.outline()


def e2(v, f):
    s = Spr(PP); b = bob(f); q = swing(f)
    if v == 'side':
        for i in range(8):
            quill(s, 15 - i * .9, 15 + i * 1.1, -1.5 - i * .24, 11.4 - (i % 2) * 2, b, 1 if i % 3 == 1 else 0)
        spark(s, 7, 3 + b, f); spark(s, 2, 13 + b, f, 1)
        for x, d in ((9, q), (14, -q), (19, q)):
            s.line([(x, 24 + b), (x + d, 29)], 'bd', ol=True, w=3); s.px([(x + d + 2, 30)], 'f')
        s.ell(14, 20.6 + b, 8.8, 6.6, 'b', ('bd', 'bl')); s.ell(21.6, 16 + b, 6, 5.6, 'b', ('bd', 'bl')); s.poly([(22, 13.6 + b), (29.4, 16.4 + b), (29.6, 20 + b), (21, 21.6 + b)], 'f', ('fd', None)); nose(s, 29, 16.8, b, True); eye2(s, 21, 12 + b, 'y', 3, 3, 1); s.px([(20, 11 + b), (21, 11 + b), (22, 11 + b), (23, 12 + b)], 'o'); s.ell(18, 11.4 + b, 2, 2.2, 'b', (None, 'bl')); s.line([(24, 20 + b), (28, 19 + b)], 'o'); s.px([(27, 20 + b)], 'w')
    else:
        for i in range(9):
            a = -math.pi / 2 + (i - 4) * .33; quill(s, 15.6 + (i - 4) * 1.5, 14, a, 11.6 - (i % 2) * 3, b, 1 if i % 2 == 0 else 0)
        spark(s, 9, 1 + b, f); spark(s, 22, 1 + b, f, 1)
        feet(s, ((9, -1), (19, 1)), 25, 3, f, 'bd', None, 'f'); s.ell(16, 20.4 + b, 9.4, 7.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 24 + b, 5.6, 3.4, 'bl', None, ol=False); s.ell(16, 15.4 + b, 8.4, 6.6, 'b', ('bd', 'bl'))
            for sd in (-1, 1):
                s.ell(16 + sd * 7, 9.6 + b, 2.1, 2.2, 'b', (None, 'bl'))
            s.ell(16, 18.2 + b, 5.8, 3.6, 'f', ('fd', None)); eye2(s, 9, 11 + b, 'y', 3, 3, 1); eye2(s, 20, 11 + b, 'y', 3, 3, -1); s.px([(8, 9 + b), (9, 10 + b), (10, 10 + b), (11, 11 + b), (23, 9 + b), (22, 10 + b), (21, 10 + b), (20, 11 + b)], 'o'); nose(s, 16, 16, b); s.line([(13, 20 + b), (18, 20 + b)], 'o'); s.px([(14, 21 + b), (17, 21 + b)], 'w'); s.poly([(16, 22 + b), (13.6, 25.4 + b), (16, 25 + b), (15, 28 + b), (18.6, 24 + b), (16.4, 24.2 + b)], 'y', None, ol=False)
        else:
            for r, n in ((0, 5), (1, 6), (2, 5)):
                for i in range(n):
                    quill(s, 16 + (i - (n - 1) / 2) * 3.4, 13 + r * 4.4, -math.pi / 2 + (i - (n - 1) / 2) * .26, 6, b, 0)
    return s.outline()


def e3(v, f):
    s = Spr(PP); b = bob(f); q = swing(f)
    if v == 'side':
        for i in range(9):
            quill(s, 15 - i * .8, 13 + i * 1.3, -1.42 - i * .22, 13.6 - (i % 2) * 3.4, b, 2 if i % 2 == 0 else 0, w=2 if i % 2 == 0 else 1)
        spark(s, 8, 5 + b, f); spark(s, 3, 9 + b, f, 1); spark(s, 13, 3 + b, f, 1)
        for x, d in ((7, q), (12, -q), (18, q), (21, -q)):
            s.line([(x, 23 + b), (x + d, 28)], 'bd' if x in (7, 18) else 'b', ol=True, w=3); s.px([(x + d, 30), (x + d + 2, 30)], 's')
        s.ell(13.6, 19.6 + b, 9.8, 7.4, 'b', ('bd', 'bl')); s.ell(22, 14.4 + b, 6.6, 6.2, 'b', ('bd', 'bl')); s.poly([(22, 12.4 + b), (30.4, 15 + b), (31, 19.4 + b), (28, 21 + b), (21, 21 + b)], 'f', ('fd', None)); nose(s, 30, 15.6, b, True); eye2(s, 21, 10 + b, 'y', 3, 3, 1); s.px([(20, 9 + b), (21, 9 + b), (22, 9 + b), (23, 10 + b)], 'o'); s.ell(18.6, 9.4 + b, 2, 2.4, 'b', (None, 'bl')); s.line([(23, 19 + b), (29, 18 + b)], 'o'); s.px([(28, 19 + b), (26, 19 + b)], 'w')
        s.poly([(14, 17 + b), (10, 21.6 + b), (13, 21.4 + b), (11.4, 26 + b), (17, 20 + b), (14, 20.4 + b)], 'y', ('yd', None), ol=False)
    else:
        for i in range(11):
            a = -math.pi / 2 + (i - 5) * .27; quill(s, 15.4 + (i - 5) * 1.6, 14, a, 13 - (i % 2) * 4, b, 2 if i % 2 == 1 and False else (2 if i % 2 == 0 else 0), w=1)
        spark(s, 7, 3 + b, f); spark(s, 24, 3 + b, f, 1); spark(s, 12, 0 + b, f, 1); spark(s, 19, 0 + b, f)
        feet(s, ((7, -1), (20, 1)), 24, 4, f, 'bd', None, 's'); s.ell(16, 20.4 + b, 10.6, 8, 'b', ('bd', 'bl'))
        if v == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 7.6, 8.4 + b, 2.2, 2.4, 'b', (None, 'bl'))
            s.ell(16, 13.8 + b, 8.8, 7, 'b', ('bd', 'bl')); s.ell(16, 17 + b, 6.4, 3.8, 'f', ('fd', None)); eye2(s, 9, 10 + b, 'y', 3, 3, 1); eye2(s, 20, 10 + b, 'y', 3, 3, -1); s.px([(8, 8 + b), (9, 9 + b), (10, 9 + b), (11, 10 + b), (23, 8 + b), (22, 9 + b), (21, 9 + b), (20, 10 + b)], 'o'); nose(s, 16, 14.6, b)
            s.line([(12, 18 + b), (14, 19 + b), (17, 19 + b), (19, 18 + b)], 'o'); s.px([(12, 19 + b), (19, 19 + b), (12, 20 + b), (19, 20 + b)], 'w')
            s.poly([(17, 21 + b), (12, 25.4 + b), (15.4, 25.2 + b), (13.6, 29 + b), (20, 24 + b), (16.4, 24.2 + b)], 'y', ('yd', None), ol=True)
        else:
            for r, n in ((0, 5), (1, 6), (2, 6), (3, 4)):
                for i in range(n):
                    quill(s, 16 + (i - (n - 1) / 2) * 3.6, 12 + r * 4.4, -math.pi / 2 + (i - (n - 1) / 2) * .24, 6.4, b, 1 if (i + r) % 3 == 1 else 0)
    return s.outline()


# ===================== AYES-AYES FRAPPEURS =====================
PA = dict(o='#160f1c', e='#160f1c', w='#ffffff', b='#54404e', bd='#33242f', bl='#8a7280', f='#d8c8c0', fd='#a08c8c', y='#ff9a3a', yl='#ffd07a', p='#e8629e', m='#b06aff', ml='#e4c4ff', g='#e0ae4c', gd='#8e5c1c')


def aeyes(s, x, y, r, b, look=0):
    """yeux ronds immenses"""
    s.ell(x, y + b, r + .9, r + .9, 'e', None, ol=False); s.ell(x, y + b, r, r, 'y', (None, 'yl'), ol=False); X, Y = int(math.floor(x + look + .5)) - 1, int(math.floor(y + .5)) - 1 + b; s.rect(X, Y, X + 1, Y + (1 if r < 2.9 else 2), 'e', None, ol=False); s.px([(X, Y - 1), (X - 1, Y - 1)], 'w')


def aears(s, x, y, k, b, q, sides=(-1, 1)):
    for sd in sides:
        s.ell(x + sd * 6.6 * k, y - 1.6 * k + b, 3.4 * k, 4.4 * k, 'bd', None, rot=sd * .55 + .06 * q); s.ell(x + sd * 6.8 * k, y - 1.4 * k + b, 1.9 * k, 2.9 * k, 'p', None, ol=False, rot=sd * .55)


def finger(s, P, f, b):
    """le long doigt qui frappe : bout lumineux"""
    s.line([(x, y + b) for x, y in P], 'fd', ol=True); x, y = P[-1]; s.ell(x + .5, y + .5 + b, 1.5, 1.5, 'm', (None, 'ml'))


def ring(s, x, y, r, b):
    """heurtoir de porte"""
    s.line([(x + math.cos(i / 12 * 6.283) * r, y + math.sin(i / 12 * 6.283) * r + b) for i in range(13)], 'g', ol=True); s.px([(int(x - r * .6), int(y - r * .6) + b)], 'yl'); s.ell(x + .4, y - r + b, 1.5, 1.3, 'g', ('gd', 'yl'))


def shag(s, x, y, w, n, b, h=3, col='bd'):
    """bas de fourrure en mèches"""
    for i in range(n):
        X = x - w / 2 + w * i / n; s.poly([(X, y + b), (X + w / n, y + b), (X + w / n * .4, y + h + (i % 2) + b)], col, None, ol=False)


def a1(v, f):
    s = Spr(PA); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(11, 24 + b), (5, 22 + b + q), (2, 15 + b + q), (6, 13 + b + q), (8, 18 + b), (13, 20 + b)], 'bd', (None, 'b'))
        for x, d in ((12, q), (17, -q)):
            s.line([(x, 25 + b), (x + d, 29)], 'b', ol=True, w=2)
        s.ell(14.6, 21.6 + b, 6.4, 5.6, 'b', ('bd', 'bl')); aears(s, 19, 10.4, .95, b, q, (-1,)); s.ell(19.6, 14 + b, 6.6, 5.8, 'b', ('bd', 'bl')); s.ell(23.6, 16.4 + b, 3.6, 3, 'f', ('fd', None), ol=False); aeyes(s, 22, 12.6, 2.3, b); s.px([(26, 15 + b)], 'p'); s.px([(24, 18 + b), (25, 18 + b)], 'e')
        finger(s, [(19, 22), (23, 21), (26, 23 - abs(q))], f, b)
    else:
        if v == 'front':
            s.poly([(21, 26 + b), (27, 25 + b), (29, 19 + b + q), (26, 17 + b + q), (25, 21 + b), (21, 23 + b)], 'bd', (None, 'b'))
        feet(s, ((11, -1), (18, 1)), 26, 2, f, 'bd', None, 'fd'); s.ell(16, 22.4 + b, 6.4, 5.6, 'b', ('bd', 'bl')); aears(s, 16, 10.6, 1.15, b, q); s.ell(16, 14 + b, 8, 6.4, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 17 + b, 4, 2.8, 'f', ('fd', None), ol=False); aeyes(s, 12, 13, 2.7, b); aeyes(s, 20, 13, 2.7, b); s.px([(15, 16 + b), (16, 16 + b)], 'p'); s.px([(15, 18 + b), (16, 18 + b)], 'e'); s.ell(16, 23.4 + b, 3.2, 3, 'f', ('fd', None), ol=False); finger(s, [(10, 21), (7, 22), (5.4, 19 - abs(q))], f, b)
        else:
            s.px([(13, 10 + b), (18, 11 + b), (15, 13 + b), (14, 21 + b), (18, 22 + b)], 'bl'); s.poly([(13, 23 + b), (19, 23 + b), (20 + q, 28), (16 + q, 31), (12 + q, 28)], 'bd', (None, 'b'))
    return s.outline()


def a2(v, f):
    s = Spr(PA); b = bob(f); q = swing(f)
    if v == 'side':
        s.poly([(10, 24 + b), (3, 21 + b + q), (0, 13 + b + q), (3, 6 + b + q), (8, 6 + b + q), (6, 12 + b + q), (8, 17 + b), (13, 19 + b)], 'bd', (None, 'b')); s.px([(4, 9 + b + q), (3, 13 + b + q), (5, 17 + b)], 'bl')
        for x, d in ((11, q), (16, -q)):
            s.line([(x, 24 + b), (x + d, 29)], 'b', ol=True, w=3)
        s.ell(14, 20.6 + b, 7.4, 6.6, 'b', ('bd', 'bl')); shag(s, 14, 25, 11, 5, b); aears(s, 19, 7.6, 1.05, b, q, (-1,)); s.ell(20, 11.6 + b, 7, 6.2, 'b', ('bd', 'bl')); s.poly([(16, 6.6 + b), (17, 3 + b), (20, 5.6 + b), (22, 3 + b), (23, 6.6 + b)], 'b', (None, 'bl')); s.ell(25, 14 + b, 3.8, 3.2, 'f', ('fd', None), ol=False); aeyes(s, 23, 10, 2.5, b, -.2); s.px([(28, 13 + b)], 'p'); s.line([(24, 16 + b), (27, 16 + b)], 'e'); s.px([(26, 17 + b)], 'w')
        finger(s, [(18, 20), (23, 19), (27, 21), (28, 24 - abs(q) * 2)], f, b); ring(s, 17, 22.6, 2.4, b)
    else:
        if v == 'front':
            s.poly([(21, 26 + b), (28, 24 + b), (31, 17 + b + q), (29, 10 + b + q), (25, 11 + b + q), (26, 17 + b), (21, 21 + b)], 'bd', (None, 'b')); s.px([(28, 14 + b + q), (28, 19 + b)], 'bl')
        feet(s, ((9, -1), (19, 1)), 25, 3, f, 'bd', None, 'fd'); s.ell(16, 21.4 + b, 7.8, 6.4, 'b', ('bd', 'bl')); shag(s, 16, 26, 13, 6, b); aears(s, 16, 8.6, 1.3, b, q); s.ell(16, 12 + b, 8.6, 6.8, 'b', ('bd', 'bl')); s.poly([(11, 6.4 + b), (12, 2.6 + b), (14.6, 5 + b), (16, 1.6 + b), (17.6, 5 + b), (20, 2.6 + b), (21, 6.4 + b)], 'b', (None, 'bl'))
        if v == 'front':
            s.ell(16, 15.4 + b, 4.4, 2.9, 'f', ('fd', None), ol=False); aeyes(s, 11.6, 11, 3, b); aeyes(s, 20.4, 11, 3, b); s.px([(15, 14 + b), (16, 14 + b)], 'p'); s.line([(14, 16 + b), (17, 16 + b)], 'e'); s.px([(15, 17 + b), (16, 17 + b)], 'w'); ring(s, 15.6, 22.6, 2.9, b); finger(s, [(9, 20), (5, 21), (3, 17), (4, 14 - abs(q) * 2)], f, b)
        else:
            s.px([(12, 9 + b), (18, 8 + b), (15, 12 + b), (20, 13 + b), (12, 20 + b), (19, 22 + b)], 'bl'); s.poly([(12, 21 + b), (20, 21 + b), (23 + q, 27), (16 + q, 31.6), (9 + q, 27)], 'bd', (None, 'b')); s.px([(15 + q, 26), (18 + q, 28)], 'bl')
    return s.outline()


def a3(v, f):
    s = Spr(PA); b = bob(f); q = swing(f); t = abs(q)
    if v == 'side':
        s.poly([(9, 25 + b), (2, 21 + b + q), (0, 12 + b + q), (2, 4 + b + q), (8, 1 + b + q), (11, 4 + b + q), (7, 8 + b + q), (6, 14 + b), (12, 18 + b)], 'bd', (None, 'b')); s.px([(4, 6 + b + q), (2, 11 + b + q), (4, 17 + b), (6, 4 + b + q)], 'bl')
        for x, d in ((9, q), (15, -q)):
            s.line([(x, 24 + b), (x + d, 28)], 'b', ol=True, w=4); s.px([(x + d + 3, 30), (x + d + 1, 30)], 'fd')
        s.poly([(8, 20 + b), (12, 13 + b), (21, 13 + b), (23, 21 + b), (20, 27 + b), (10, 27 + b)], 'b', ('bd', 'bl')); shag(s, 15, 25.6, 13, 6, b, 3.4)
        aears(s, 18.6, 6, 1.2, b, q, (-1,)); s.ell(20.4, 10 + b, 7.6, 6.6, 'b', ('bd', 'bl')); s.poly([(14, 6 + b), (14.6, 1 + b), (18, 4 + b), (20.6, 0 + b), (22, 4 + b), (25, 2 + b), (25, 6 + b)], 'b', (None, 'bl')); s.ell(26, 12.6 + b, 4, 3.4, 'f', ('fd', None), ol=False); aeyes(s, 23.6, 8.2, 2.8, b, -.2); s.px([(29, 11 + b)], 'p'); s.line([(24, 15 + b), (29, 14 + b)], 'e'); s.px([(26, 16 + b), (28, 15 + b)], 'w')
        ring(s, 16.6, 20.6, 3.4, b); finger(s, [(20, 18), (25, 18), (29, 21), (29, 26 - t * 3)], f, b); s.line([(20, 21 + b), (24, 24 + b)], 'fd', ol=True)
        if t:
            s.px([(27, 26), (31, 26), (29, 29)], 'ml')
    else:
        if v == 'front':
            s.poly([(21, 27 + b), (28, 25 + b), (31.6, 18 + b + q), (31, 8 + b + q), (26, 5 + b + q), (25, 9 + b + q), (27, 14 + b), (21, 20 + b)], 'bd', (None, 'b')); s.px([(29, 9 + b + q), (29, 15 + b + q), (27, 21 + b)], 'bl')
        feet(s, ((8, -1), (19, 1)), 25, 4, f, 'bd', None, 'fd'); s.poly([(9, 14 + b), (23, 14 + b), (25.4, 21 + b), (23, 27.4 + b), (9, 27.4 + b), (6.6, 21 + b)], 'b', ('bd', 'bl')); shag(s, 16, 26, 15, 7, b, 3.4)
        aears(s, 16, 7, 1.45, b, q); s.ell(16, 10.4 + b, 9, 7, 'b', ('bd', 'bl')); s.poly([(9.6, 5.4 + b), (10, 1 + b), (13, 3.4 + b), (16, -.4 + b), (19, 3.4 + b), (22, 1 + b), (22.4, 5.4 + b)], 'b', (None, 'bl'))
        if v == 'front':
            s.ell(16, 14 + b, 5, 3.2, 'f', ('fd', None), ol=False); aeyes(s, 11.4, 9.4, 3.3, b); aeyes(s, 20.6, 9.4, 3.3, b); s.px([(8, 6 + b), (9, 6 + b), (10, 7 + b), (23, 6 + b), (22, 6 + b), (21, 7 + b)], 'o'); s.px([(15, 12 + b), (16, 12 + b)], 'p'); s.line([(12, 15 + b), (19, 15 + b)], 'e'); s.px([(13, 16 + b), (15, 16 + b), (16, 16 + b), (18, 16 + b)], 'w'); ring(s, 15.6, 22, 3.8, b)
            finger(s, [(8, 18), (4, 20), (1.6, 15), (3, 10 - t * 2)], f, b); s.line([(24, 19 + b), (27, 23 + b), (25, 26 + b)], 'fd', ol=True)
            if t:
                s.px([(1, 6), (6, 7), (4, 4)], 'ml')
        else:
            s.px([(11, 7 + b), (18, 6 + b), (14, 11 + b), (21, 12 + b), (11, 19 + b), (20, 21 + b), (15, 18 + b)], 'bl'); s.poly([(12, 19 + b), (20, 19 + b), (25 + q, 25), (20 + q, 31), (12 + q, 31), (7 + q, 25)], 'bd', (None, 'b')); s.px([(14 + q, 24), (18 + q, 27), (13 + q, 28)], 'bl')
    return s.outline()


# ===================== IGUANES À PLASMA =====================
PI = dict(o='#0f1a30', e='#0f1a30', w='#ffffff', b='#2c7a9a', bd='#1c4a6c', bl='#5cc0cc', c='#c8f0d8', cd='#86bcb0', y='#fff06a', yd='#ffa02a', p='#e05ae0', pd='#8a34b4', pl='#ffb4ff', h='#e8e4c8')


def crest(s, P, h, b, f, side=1):
    """crête de plasma : flammes qui changent de hauteur"""
    for i, (x, y) in enumerate(P):
        k = h * (1 + .22 * math.sin((i + f) * 1.57)) * (.75 + .5 * math.sin(math.pi * (i + 1) / (len(P) + 1))); s.poly([(x - 2, y + 1 + b), (x - 1.4 * side, y - k + b), (x + 2, y + 1 + b)], 'p', ('pd', 'pl')); s.px([(int(x), int(y) + b), (int(x - .5 * side), int(y - k * .4) + b)], 'y')


def i1(v, f):
    s = Spr(PI); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(11, 24 + b), (7, 26 + b), (3, 25 + b + q), (1, 21 + b + q)], 'b', ol=True, w=2); s.px([(1, 21 + b + q), (2, 21 + b + q)], 'y')
        crest(s, [(9, 20), (13, 18)], 4, b, f)
        for x, d in ((11, q), (17, -q)):
            s.line([(x, 25 + b), (x + d, 29)], 'bd' if x == 11 else 'b', ol=True, w=2)
        s.ell(14, 22.6 + b, 6.8, 4.6, 'b', ('bd', 'bl')); s.ell(15, 24.8 + b, 4.4, 1.9, 'c', None, ol=False); crest(s, [(17, 12), (20.6, 11)], 5, b, f); s.ell(20.6, 16 + b, 6.4, 5.4, 'b', ('bd', 'bl')); s.ell(25, 18 + b, 3, 2.6, 'b', ('bd', None), ol=False); s.ell(20.6, 21.6 + b, 2, 2.2, 'p', ('pd', 'pl')); eye2(s, 22, 14 + b, 'y', 2, 3, 1); s.line([(22, 19 + b), (26, 19 + b)], 'o'); s.px([(27, 16 + b)], 'bd')
    else:
        if v == 'front':
            s.line([(21, 26 + b), (26, 27 + b), (29, 24 + b + q), (28, 21 + b + q)], 'b', ol=True, w=2); s.px([(28, 21 + b + q)], 'y')
        feet(s, ((10, -1), (19, 1)), 26, 2, f, 'b', ('bd', None), 'h'); s.ell(16, 23 + b, 6.6, 5, 'b', ('bd', 'bl')); crest(s, [(12.6, 10.6), (16, 9.4), (19.4, 10.6)], 5, b, f); s.ell(16, 15.4 + b, 8.4, 6.4, 'b', ('bd', 'bl'))
        if v == 'front':
            eye2(s, 10, 13 + b, 'y', 2, 4, 1); eye2(s, 20, 13 + b, 'y', 2, 4, -1); s.ell(16, 17.4 + b, 4.6, 2.6, 'bl', None, ol=False); s.px([(14, 16 + b), (17, 16 + b)], 'bd'); s.line([(13, 19 + b), (18, 19 + b)], 'o'); s.ell(16, 22.6 + b, 2.6, 2.4, 'p', ('pd', 'pl')); s.ell(16, 26 + b, 3, 1.4, 'c', None, ol=False)
        else:
            crest(s, [(16, 14), (16, 18), (16, 22)], 4.6, b, f); s.line([(16, 25 + b), (17 + q, 28), (15 + q, 30)], 'b', ol=True, w=2)
    return s.outline()


def i2(v, f):
    s = Spr(PI); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(10, 23 + b), (5, 25 + b), (2, 22 + b + q), (2, 16 + b + q), (4, 13 + b + q)], 'b', ol=True, w=3); s.ell(5, 12.4 + b + q, 2.2, 2.2, 'p', ('pd', 'pl'))
        crest(s, [(7, 19), (10.6, 16.6), (14.6, 15)], 6, b, f)
        for x, d in ((9, q), (14, -q), (19, q)):
            s.line([(x, 24 + b), (x + d, 28)], 'bd' if x != 14 else 'b', ol=True, w=3); s.px([(x + d + 2, 30), (x + d, 30)], 'h')
        s.ell(14, 21 + b, 8.4, 5.8, 'b', ('bd', 'bl')); s.ell(15, 24 + b, 6, 2.2, 'c', ('cd', None), ol=False); crest(s, [(17, 9), (21, 7.4), (24, 8)], 6.4, b, f); s.ell(21.4, 13 + b, 6.8, 5.8, 'b', ('bd', 'bl')); s.poly([(23, 11 + b), (30, 13.4 + b), (30, 17 + b), (22, 18.6 + b)], 'b', ('bd', 'bl')); s.rect(23, 12 + b, 26, 15 + b, 'b', None, ol=False); s.poly([(19, 18 + b), (26, 18 + b), (22, 24 + b)], 'p', ('pd', 'pl')); eye2(s, 23, 10 + b, 'y', 2, 3, 1); s.px([(22, 9 + b), (23, 9 + b), (24, 10 + b)], 'o'); s.line([(23, 17 + b), (29, 16 + b)], 'o'); s.px([(28, 17 + b)], 'w'); s.px([(29, 14 + b)], 'bd'); s.ell(18.4, 15 + b, 1.5, 1.5, 'c', None, ol=False)
    else:
        if v == 'front':
            s.line([(21, 25 + b), (27, 26 + b), (30, 22 + b + q), (29, 17 + b + q)], 'b', ol=True, w=3); s.ell(30, 16 + b + q, 2, 2, 'p', ('pd', 'pl'))
        feet(s, ((8, -1), (20, 1)), 25, 3, f, 'b', ('bd', None), 'h'); s.ell(16, 21.6 + b, 7.6, 6.2, 'b', ('bd', 'bl')); crest(s, [(9.6, 9), (13, 7), (16, 6.4), (19, 7), (22.4, 9)], 6.6, b, f); s.ell(16, 12.6 + b, 8.4, 6.6, 'b', ('bd', 'bl'))
        if v == 'front':
            s.ell(16, 23.6 + b, 4.2, 3.8, 'c', ('cd', None), ol=False); s.poly([(12, 18 + b), (20, 18 + b), (16, 25 + b)], 'p', ('pd', 'pl')); s.ell(16, 15 + b, 5.4, 3.2, 'bl', ('b', None), ol=False); eye2(s, 10, 10 + b, 'y', 2, 3, 1); eye2(s, 20, 10 + b, 'y', 2, 3, -1); s.px([(9, 9 + b), (10, 9 + b), (11, 10 + b), (22, 9 + b), (21, 9 + b), (20, 10 + b)], 'o'); s.px([(14, 13 + b), (17, 13 + b)], 'bd'); s.line([(12, 16 + b), (14, 17 + b), (17, 17 + b), (19, 16 + b)], 'o'); s.px([(13, 17 + b), (18, 17 + b)], 'w'); s.px([(8, 14 + b), (23, 14 + b)], 'c')
        else:
            crest(s, [(16, 11), (16, 15), (16, 19), (16, 23)], 6, b, f); s.line([(16, 24 + b), (18 + q, 27), (16 + q, 30)], 'b', ol=True, w=3)
    return s.outline()


def i3(v, f):
    s = Spr(PI); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(9, 23 + b), (4, 25 + b), (1, 20 + b + q), (1, 13 + b + q), (4, 8 + b + q)], 'b', ol=True, w=3); s.poly([(3, 10 + b + q), (0, 4 + b + q), (4, 5.4 + b + q), (6.4, 1 + b + q), (7.6, 5.6 + b + q), (10, 5 + b + q), (7, 11 + b + q)], 'p', ('pd', 'pl')); s.px([(5, 6 + b + q), (5, 8 + b + q)], 'y')
        crest(s, [(7, 18), (10.6, 15), (14.6, 12.6)], 8.4, b, f)
        for x, d in ((8, q), (14, -q), (19, q)):
            s.line([(x, 23 + b), (x + d, 28)], 'bd' if x != 14 else 'b', ol=True, w=4); s.px([(x + d + 3, 30), (x + d + 1, 30)], 'h')
        s.ell(13.6, 20 + b, 9.4, 6.8, 'b', ('bd', 'bl')); s.poly([(15, 18 + b), (17, 8 + b), (25, 9 + b), (23, 21 + b)], 'b', ('bd', 'bl')); s.ell(16, 23.6 + b, 6.6, 2.6, 'c', ('cd', None), ol=False)
        crest(s, [(17.6, 7), (21, 5), (24.4, 5)], 7, b, f); s.ell(21.6, 10 + b, 6.6, 5.6, 'b', ('bd', 'bl')); s.poly([(23, 8 + b), (31, 11 + b), (31, 14.6 + b), (22, 16 + b)], 'b', ('bd', 'bl')); s.rect(23, 9 + b, 26, 13 + b, 'b', None, ol=False)
        s.poly([(18, 15 + b), (27, 15 + b), (25, 21 + b), (20, 24 + b)], 'p', ('pd', 'pl')); s.line([(21, 17 + b), (22, 20 + b)], 'y'); s.line([(24, 17 + b), (23, 20 + b)], 'y'); eye2(s, 23, 7 + b, 'y', 3, 3, 1); s.px([(22, 6 + b), (23, 6 + b), (24, 6 + b), (25, 7 + b)], 'o'); s.line([(23, 14 + b), (30, 13 + b)], 'o'); s.px([(29, 14 + b), (27, 14 + b)], 'w'); s.px([(30, 11 + b)], 'bd'); s.ell(18.6, 12 + b, 1.7, 1.7, 'c', None, ol=False)
        for x, y in ((8, 20), (11, 18), (10, 22)):
            s.px([(x, y + b)], 'bl')
    else:
        if v == 'front':
            s.line([(22, 25 + b), (28, 26 + b), (31, 21 + b + q), (29, 15 + b + q)], 'b', ol=True, w=3); s.poly([(28, 17 + b + q), (26, 11 + b + q), (29, 12.6 + b + q), (30.6, 8.6 + b + q), (31.8, 13 + b + q), (31.4, 17 + b + q)], 'p', ('pd', 'pl')); s.px([(29, 14 + b + q)], 'y')
        feet(s, ((7, -1), (20, 1)), 24, 4, f, 'b', ('bd', None), 'h'); s.ell(16, 20.6 + b, 8.8, 7.4, 'b', ('bd', 'bl'))
        crest(s, [(7.4, 9), (10.4, 6.4), (13.4, 5), (18.6, 5), (21.6, 6.4), (24.6, 9)], 7.6, b, f); crest(s, [(16, 5)], 6, b, f); s.ell(16, 11 + b, 8.8, 6.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 8, 18 + b), (16 + sd * 11, 21 + b), (16 + sd * 9, 24 + b)], 'b', ol=True, w=2)
        if v == 'front':
            s.ell(16, 23.6 + b, 5, 4, 'c', ('cd', None), ol=False); s.poly([(9.6, 16 + b), (22.4, 16 + b), (20, 21 + b), (16, 26.4 + b), (12, 21 + b)], 'p', ('pd', 'pl')); s.line([(13, 18 + b), (15, 23 + b)], 'y'); s.line([(18, 18 + b), (16, 23 + b)], 'y'); s.ell(16, 13.6 + b, 6, 3.6, 'bl', ('b', None), ol=False); eye2(s, 9, 8 + b, 'y', 3, 3, 1); eye2(s, 20, 8 + b, 'y', 3, 3, -1); s.px([(8, 6 + b), (9, 7 + b), (10, 7 + b), (11, 8 + b), (23, 6 + b), (22, 7 + b), (21, 7 + b), (20, 8 + b)], 'o'); s.px([(14, 12 + b), (17, 12 + b)], 'bd'); s.line([(11, 14 + b), (13, 15 + b), (18, 15 + b), (20, 14 + b)], 'o'); s.px([(12, 15 + b), (19, 15 + b), (14, 16 + b), (17, 16 + b)], 'w')
        else:
            crest(s, [(16, 9), (16, 13), (16, 17), (16, 21)], 7.4, b, f); s.line([(15, 23 + b), (18 + q, 26), (15 + q, 29)], 'b', ol=True, w=3); s.px([(15 + q, 30), (16 + q, 31)], 'p')
    return s.outline()


# ===================== HERMINES ROYALES =====================
PH = dict(o='#1e2444', e='#1e2444', w='#ffffff', b='#eef4ff', bd='#a8b8e0', k='#2a2c48', i='#8adcf8', id='#4a98d0', il='#d8f8ff', p='#ff9ac4', pd='#c85a90', r='#a03a7a', rd='#6a2258', g='#ffd05a')


def icy(s, x, y, h, w, b, a=0):
    """éclat de glace"""
    s.poly([(x - w, y + b), (x + a, y - h + b), (x + w, y + b)], 'i', ('id', 'il'))


def spots(s, P, b):
    """mouchetures d'hermine"""
    for x, y in P:
        s.px([(x, y + b), (x, y + 1 + b)], 'k')


def h1(v, f):
    s = Spr(PH); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(9, 23 + b), (5, 21 + b + q), (3, 17 + b + q)], 'b', ol=True, w=3); s.ell(4, 15.4 + b + q, 2.2, 2.6, 'k', None)
        for x, d in ((9, q), (13, -q), (19, q)):
            s.line([(x, 25 + b), (x + d, 29)], 'b' if x == 13 else 'bd', ol=True, w=2)
        s.ell(14, 22.6 + b, 7.6, 4.4, 'b', ('bd', 'w')); s.ell(18, 12.6 + b, 2, 2, 'b', None); s.px([(18, 12 + b)], 'p'); s.ell(20.6, 17 + b, 5.6, 5, 'b', ('bd', 'w')); s.ell(24.6, 18.6 + b, 2.6, 2.1, 'b', None, ol=False); s.rect(22, 15 + b, 23, 17 + b, 'e', None, ol=False); s.px([(22, 15 + b)], 'w'); s.px([(26, 17 + b)], 'pd'); s.px([(20, 19 + b), (21, 19 + b)], 'p'); icy(s, 21, 12.4, 3.6, 1.6, b)
    else:
        if v == 'front':
            s.line([(20, 26 + b), (25, 26 + b), (27, 22 + b + q)], 'b', ol=True, w=2); s.ell(28, 19.6 + b + q, 2, 2.6, 'k', None)
        feet(s, ((11, -1), (18, 1)), 26, 2, f, 'b', ('bd', None)); s.ell(16, 23 + b, 5.8, 5, 'b', ('bd', 'w'))
        for sd in (-1, 1):
            s.ell(16 + sd * 6, 10 + b, 2.6, 2.6, 'b', ('bd', None)); s.px([(int(16 + sd * 6) , 10 + b)], 'p' if v == 'front' else 'bd')
        s.ell(16, 15 + b, 7.8, 6.6, 'b', ('bd', 'w')); icy(s, 16, 9.6, 4.6, 2, b)
        if v == 'front':
            for x in (11, 19):
                s.rect(x, 13 + b, x + 1, 16 + b, 'e', None, ol=False); s.px([(x, 13 + b)], 'w')
            s.px([(15, 17 + b), (16, 17 + b)], 'pd'); s.px([(14, 19 + b), (15, 18 + b), (16, 18 + b), (17, 19 + b)], 'e'); s.px([(9, 17 + b), (10, 17 + b), (21, 17 + b), (22, 17 + b)], 'p')
        else:
            s.line([(16, 24 + b), (17 + q, 27)], 'b', ol=True, w=2); s.ell(17 + q, 29, 2, 2, 'k', None)
    return s.outline()


def scarf(s, x, y, w, b, q):
    """étole de givre rose"""
    s.poly([(x - w, y + b), (x + w, y + b), (x + w * .8, y + 3.6 + b), (x - w * .8, y + 3.6 + b)], 'p', ('pd', 'w')); s.poly([(x + w * .3, y + 3 + b), (x + w * .9, y + 3 + b), (x + w * .9 + q, y + 9 + b), (x + w * .2 + q, y + 8 + b)], 'p', ('pd', None))


def h2(v, f):
    s = Spr(PH); b = bob(f); q = swing(f)
    if v == 'side':
        s.line([(8, 22 + b), (4, 18 + b + q), (4, 11 + b + q)], 'b', ol=True, w=3); s.ell(5.6, 7.6 + b + q, 2.6, 3.8, 'k', None)
        for x, d in ((7, q), (11, -q), (18, q), (21, -q)):
            s.line([(x, 24 + b), (x + d, 29)], 'bd' if x in (7, 18) else 'b', ol=True, w=2)
        s.ell(13.6, 21.4 + b, 9, 4.8, 'b', ('bd', 'w')); icy(s, 8, 18, 4, 1.7, b, -1); icy(s, 12, 17.4, 5, 1.8, b, -1); s.poly([(17, 22 + b), (18, 11 + b), (24, 12 + b), (23, 23 + b)], 'b', ('bd', 'w'))
        s.poly([(16.4, 16 + b), (24.6, 16 + b), (24, 19.6 + b), (16.6, 20 + b)], 'p', ('pd', 'w')); s.poly([(17, 19 + b), (13 - q, 21 + b), (13 - q, 25 + b), (18, 22 + b)], 'p', ('pd', None)); s.ell(19, 7 + b, 2.2, 2.2, 'b', None); s.px([(19, 7 + b)], 'p'); s.ell(22, 11.6 + b, 5.8, 5, 'b', ('bd', 'w')); s.ell(26.6, 13 + b, 2.8, 2.2, 'b', ('bd', None), ol=False); s.rect(24, 10 + b, 25, 12 + b, 'e', None, ol=False); s.px([(24, 10 + b)], 'w'); s.px([(28, 12 + b)], 'pd'); s.px([(22, 14 + b), (23, 14 + b)], 'p'); icy(s, 22.4, 7, 5, 1.8, b)
    else:
        if v == 'front':
            s.line([(20, 26 + b), (26, 25 + b), (28, 19 + b + q), (27, 14 + b + q)], 'b', ol=True, w=3); s.ell(28.4, 11 + b + q, 2.5, 3.6, 'k', None)
        feet(s, ((10, -1), (19, 1)), 26, 2, f, 'b', ('bd', None)); s.poly([(11.6, 14 + b), (20.4, 14 + b), (22, 22 + b), (20, 28 + b), (12, 28 + b), (10, 22 + b)], 'b', ('bd', 'w'))
        for sd in (-1, 1):
            s.ell(16 + sd * 6, 6.6 + b, 2.6, 2.6, 'b', ('bd', None)); s.px([(int(16 + sd * 6), 6 + b)], 'p' if v == 'front' else 'bd')
        s.ell(16, 11 + b, 7.6, 6.2, 'b', ('bd', 'w')); icy(s, 16, 6, 5.4, 2, b); icy(s, 12.4, 6.6, 3.4, 1.4, b, -1); icy(s, 19.6, 6.6, 3.4, 1.4, b, 1)
        if v == 'front':
            scarf(s, 16, 16.4, 6.6, b, q)
            for x in (11, 19):
                s.rect(x, 9 + b, x + 1, 12 + b, 'e', None, ol=False); s.px([(x, 9 + b)], 'w')
            s.px([(10, 9 + b), (21, 9 + b)], 'e'); s.px([(15, 13 + b), (16, 13 + b)], 'pd'); s.line([(14, 15 + b), (17, 15 + b)], 'e'); s.px([(9, 13 + b), (22, 13 + b), (10, 13 + b), (21, 13 + b)], 'p')
        else:
            s.poly([(9.6, 16 + b), (22.4, 16 + b), (21.6, 20 + b), (10.4, 20 + b)], 'p', ('pd', 'w')); s.line([(16, 23 + b), (18 + q, 26)], 'b', ol=True, w=3); s.ell(18 + q, 29, 2.4, 2.4, 'k', None)
    return s.outline()


def crown(s, x, y, b, k=1, side=False):
    """couronne de glace"""
    X = (-4.4, -2.2, 0, 2.2, 4.4) if not side else (-3, 0, 3)
    for i, dx in enumerate(X):
        c = abs(dx) / 4.4; icy(s, x + dx * k, y, (6.4 - 3 * c) * k, 1.5, b, dx * .22)
    w = (5 if not side else 4) * k; s.rect(x - w, y - .4 + b, x + w - 1, y + b, 'g', None)


def h3(v, f):
    s = Spr(PH); b = bob(f); q = swing(f)
    if v == 'side':
        # traîne d'hermine
        s.line([(6, 25 + b), (2, 21 + b + q), (1, 14 + b + q)], 'b', ol=True, w=3); s.ell(3, 10 + b + q, 2.6, 4, 'k', None)
        for x, d in ((13, q), (19, -q)):
            s.line([(x, 24 + b), (x + d, 28)], 'b', ol=True, w=3)
        s.poly([(16, 26 + b), (17, 10 + b), (24, 11 + b), (24, 20 + b), (22, 27 + b)], 'b', ('bd', 'w'))
        s.poly([(19, 14 + b), (14, 15 + b), (8, 21 + b), (2, 29.6 + b * .4), (16, 30), (19, 24 + b)], 'r', ('rd', 'pd')); s.line([(2, 30), (6, 29), (10, 30), (15, 29.4)], 'b', ol=True, w=2); spots(s, ((5, 29), (9, 29), (13, 29)), 0)
        s.poly([(15.4, 13 + b), (25, 13 + b), (25.6, 18 + b), (15, 18.6 + b)], 'b', ('bd', 'w')); spots(s, ((17, 15), (20, 16), (23, 14)), b); s.ell(24.6, 17.4 + b, 1.6, 1.6, 'i', ('id', 'il'))
        s.ell(18.4, 6.6 + b, 2, 2, 'b', None); s.ell(22, 9.4 + b, 5.6, 4.8, 'b', ('bd', 'w')); s.ell(26.8, 10.8 + b, 2.9, 2.1, 'b', ('bd', None), ol=False); s.rect(24, 8 + b, 25, 10 + b, 'e', None, ol=False); s.px([(24, 8 + b)], 'w'); s.px([(23, 8 + b), (26, 7 + b)], 'e'); s.px([(28, 10 + b)], 'pd'); s.px([(22, 12 + b), (23, 12 + b)], 'p'); crown(s, 21.6, 5, b, .8, True); s.line([(21, 20 + b), (26, 21 + b)], 'b', ol=True, w=2)
    else:
        if v == 'front':
            s.line([(23, 27 + b), (28, 24 + b), (30, 17 + b + q)], 'b', ol=True, w=3); s.ell(30, 12.6 + b + q, 2, 4, 'k', None)
        s.poly([(10, 15 + b), (22, 15 + b), (26, 22 + b), (28.6, 29.6), (3.4, 29.6), (6, 22 + b)], 'r', ('rd', 'pd'))
        if v == 'front':
            s.poly([(12.6, 14 + b), (19.4, 14 + b), (20.6, 22 + b), (19.4, 29), (12.6, 29), (11.4, 22 + b)], 'b', ('bd', 'w')); feet(s, ((12, -1), (17, 1)), 28, 2, f, 'b', ('bd', None))
            for sd in (-1, 1):
                P = [(16 + sd * 5, 18 + b), (16 + sd * 6.6, 23 + b), (16 + sd * 8.4, 28)]; s.line(P, 'b', ol=True, w=2); spots(s, [(int(x), int(y)) for x, y in P[1:]], 0)
        else:
            s.line([(4, 29), (10, 30), (16, 29), (22, 30), (27, 29)], 'b', ol=True, w=2); spots(s, ((7, 29), (12, 29), (18, 29), (24, 29)), 0); s.line([(16, 19 + b), (16, 27)], 'rd'); s.line([(16, 25 + b), (19 + q, 27)], 'b', ol=True, w=3); s.ell(21 + q, 28.4, 3, 2, 'k', None)
        s.poly([(9.4, 14.6 + b), (22.6, 14.6 + b), (24, 18.6 + b), (16, 21 + b), (8, 18.6 + b)], 'b', ('bd', 'w')); spots(s, ((10, 16), (13, 17), (18, 17), (21, 16)), b)
        for sd in (-1, 1):
            s.ell(16 + sd * 6.6, 7 + b, 2.3, 2.3, 'b', ('bd', None)); s.px([(int(16 + sd * 6.6), 7 + b)], 'p' if v == 'front' else 'bd')
        s.ell(16, 10.6 + b, 7.2, 5.6, 'b', ('bd', 'w')); crown(s, 16, 5.6, b)
        if v == 'front':
            for x in (11, 19):
                s.rect(x, 9 + b, x + 1, 11 + b, 'e', None, ol=False); s.px([(x, 9 + b)], 'w')
            s.px([(10, 8 + b), (21, 8 + b)], 'e'); s.px([(15, 12 + b), (16, 12 + b)], 'pd'); s.line([(14, 14 + b), (17, 14 + b)], 'e'); s.px([(9, 12 + b), (10, 12 + b), (21, 12 + b), (22, 12 + b)], 'p'); s.ell(16, 19.6 + b, 1.9, 1.9, 'i', ('id', 'il'))
    return s.outline()


NOMS = {'Voltepin': (e1, PP), 'Porcarc': (e2, PP), 'Paratonnoir': (e3, PP), 'Toquin': (a1, PA), 'Tocnoir': (a2, PA), 'Huissombre': (a3, PA),
        'Iguarc': (i1, PI), 'Iguavolt': (i2, PI), 'Plasmaguan': (i3, PI), 'Hermignon': (h1, PH), 'Hermigel': (h2, PH), 'Reinhermine': (h3, PH)}
