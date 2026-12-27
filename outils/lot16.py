"""Capture Donjon — outils/lot16.py : personnage jouable gagné avec le Carnet des types.
158 Bigarou : petit caméléon rond, crête de trois voiles, queue en spirale, écailles qui prennent la couleur du type du moment.
Les teintes b/bd/bl (corps) et c/cl (motifs) sont remplacées en jeu par celles du type (jeu/bigarou.js)."""
import math
from pixel import Spr, eye_side, bob, lift, swing

PB = dict(o='#1c1626', e='#1c1626', w='#ffffff', b='#b8b0c8', bd='#7f7694', bl='#e2dcee', c='#f2c14e', cl='#ffe9a0', v='#fff2dc', vd='#d8c2a4', p='#ff8fa8', g='#5a5068')


def spiral(s, x, y, sd, f, k=1):
    """queue enroulée"""
    w = [0, .15, 0, -.15][f]; P = []
    for i in range(24 if k == 1 else 21):
        a = i * .4 + w - .6; r = (6.2 - i * .25) * k
        P.append((x + sd * math.cos(a) * r, y + math.sin(a) * r))
    s.ell(x + 1, y + 1, 6.8 * k, 6.8 * k, 'o', None, ol=False)
    s.line(P, 'b', w=2); s.line(P[3:12], 'bl')
    s.px([(int(P[k][0]) + 1, int(P[k][1]) + 1) for k in ((1, 6, 11, 16) if k == 1 else (2, 10))], 'c')


def sail(s, pts, f):
    s.poly(pts, 'c', (None, 'cl'), sh=(.5, .2))


def s158(view, f):
    s = Spr(PB); b = bob(f)
    if view == 'side':
        spiral(s, 5.6, 18 + b, -1, f, .84)
        for x, d in ((11, -swing(f)), (19, swing(f))):
            s.rect(x + d, 23, x + 2 + d, 28, 'bd')
        # crête
        for x, h in ((10, 3), (14, 4.6), (18, 4)):
            sail(s, [(x - 2, 14 + b), (x, 11 - h + b), (x + 3.4, 13 + b)], f)
        s.ell(14.5, 18.5 + b, 7.6, 6, 'b', ('bd', 'bl'), sh=(.5, .5))
        s.ell(15, 21.6 + b, 5, 2.4, 'v', ('vd', None), ol=False)
        s.px([(11, 16 + b), (12, 16 + b), (11, 17 + b), (15, 18 + b), (16, 18 + b), (16, 17 + b)], 'c')
        for x, d in ((9, swing(f)), (17, -swing(f))):
            s.rect(x + d, 22, x + 2 + d, 29, 'b', ('bd', None)); s.px([(x + 2 + d, 29), (x + d, 29)], 'v')
        # tête à casque
        s.poly([(16, 7 + b), (18, 3 + b), (22, 5.5 + b), (25, 9 + b), (18, 11 + b)], 'c', (None, 'cl'), sh=(.5, .2))
        s.ell(22, 13 + b, 6.6, 5.4, 'b', ('bd', 'bl'), sh=(.55, .45))
        s.line([(23, 16.6 + b), (28, 15.4 + b)], 'o')
        s.ell(22.5, 11.6 + b, 3.3, 3.3, 'bl', (None, None)); s.rect(22 + 1, 11 + b, 24, 12 + b, 'e', None, ol=False); s.px([(23, 11 + b)], 'w')
        s.px([(19, 15 + b), (20, 15 + b)], 'p')
        if f == 2:
            s.line([(28, 16 + b), (31, 17 + b)], 'p')
    else:
        lf, rf = lift(f, -1), lift(f, 1)
        if view == 'front':
            spiral(s, 24.5, 21 + b, 1, f, .84)
        for x, d in ((9, lf), (19, rf)):
            s.rect(x, 24 - d, x + 3, 29 - d, 'b', ('bd', None))
            s.px([(x, 29 - d), (x + 2, 29 - d)], 'v')
        s.ell(16, 21.5 + b, 7.2, 6, 'b', ('bd', 'bl'), sh=(.5, .5))
        if view == 'front':
            s.ell(16, 23 + b, 4.4, 4, 'v', ('vd', None), ol=False)
            # crête en éventail
            for sd in (-1, 1):
                sail(s, [(16 + sd * 2, 7 + b), (16 + sd * 7, 1.6 + b), (16 + sd * 8, 8 + b)], f)
            sail(s, [(12.6, 7 + b), (16, .6 + b), (19.4, 7 + b)], f)
            s.ell(16, 12.4 + b, 8.4, 6.6, 'b', ('bd', 'bl'), sh=(.55, .5))
            s.px([(15, 8 + b), (16, 8 + b), (15, 7 + b), (16, 7 + b), (16, 9 + b), (15, 9 + b)], 'c')
            # gros yeux tourelles, chacun regarde de son côté
            for sd in (-1, 1):
                cx = 16 + sd * 7
                s.ell(cx, 11.4 + b, 3.6, 3.6, 'bl', ('b', None))
                x = int(cx - 1 + (0 if f != 2 else sd))
                s.rect(x, 10 + b, x + 1, 12 + b, 'e', None, ol=False); s.px([(x, 10 + b)], 'w')
            s.line([(12, 16 + b), (14, 17 + b), (17, 17 + b), (19, 16 + b)], 'o')
            s.px([(10, 16 + b), (21, 16 + b)], 'p')
            if f == 2:
                s.rect(15, 18 + b, 16, 19 + b, 'p', None, ol=False)
            s.px([(11, 20 + b), (12, 21 + b), (20, 20 + b), (19, 21 + b)], 'c')
        else:
            s.ell(16, 12.4 + b, 8.4, 6.6, 'b', ('bd', 'bl'), sh=(.55, .5))
            for sd in (-1, 1):
                s.ell(16 + sd * 7.6, 11.4 + b, 3, 3.2, 'bl', ('b', None))
            for y, h in ((5, 3.4), (11, 4), (17, 3.4)):
                sail(s, [(13.6, y + 4 + b), (16, y - h + b + 1), (18.4, y + 4 + b)], f)
            spiral(s, 15.5, 23.5 + b, 1, f)
            s.px([(11, 12 + b), (12, 13 + b), (20, 12 + b), (19, 13 + b)], 'c')
    return s.outline()


SPECIES = {158: (s158, PB)}
