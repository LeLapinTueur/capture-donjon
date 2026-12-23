"""Capture Donjon — outils/lot15.py : les créatures exclusives à la fusion.
152 Mastobus (Feu/Électrik) : éléphant d'acier noirci, trompe-canon cerclée de cuivre, oreilles à éclair, défenses-électrodes."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== 152 ÉLÉPHANT-CANON =====================
PM = dict(o='#140e1c', e='#140e1c', w='#ffffff', b='#54485f', bd='#352b42', bl='#83738e', c='#d8803a', cd='#96481e', cl='#ffc07a',
          f='#ff6a24', y='#ffd84a', yl='#fff6b0', t='#f2ead8', td='#bfae98', r='#8a2f2a')


def bolt(s, x, y, sd=1, col='y'):
    """éclair de 5 px de haut"""
    s.px([(x + 2 * sd, y), (x + sd, y + 1), (x, y + 2), (x + sd, y + 2), (x + 2 * sd, y + 2), (x + sd, y + 3), (x, y + 4)], col)


def s152(view, f):
    s = Spr(PM); b = bob(f); sp = f % 2
    if view == 'side':
        # queue-mèche
        s.line([(4, 15 + b), (2, 18 + b), (2, 21 + b)], 'bd', ol=True)
        s.px([(2, 22 + b), (1, 23 + b), (3, 23 + b), (2, 23 + b)], 'f'); s.px([(2, 22 + b + sp)], 'y')
        # pattes du fond
        for x, d in ((7, -swing(f)), (16, swing(f))):
            s.rect(x + d, 22, x + 3 + d, 28, 'bd')
        # corps
        s.ell(11.5, 16.5 + b, 9, 7.6, 'b', ('bd', 'bl'), sh=(.5, .5))
        # selle de cuivre rivetée
        s.poly([(6, 9 + b), (15, 9 + b), (16, 15 + b), (6, 15 + b)], 'r', ('bd', None), ol=False)
        s.line([(6, 15 + b), (16, 15 + b)], 'c'); s.px([(7, 11 + b), (11, 11 + b), (15, 11 + b)], 'cl')
        for x, d in ((4, swing(f)), (13, -swing(f))):
            s.rect(x + d, 21, x + 4 + d, 29, 'b', ('bd', None))
            s.rect(x + d, 26, x + 4 + d, 27, 'c', ('cd', None), ol=False); s.px([(x + 1 + d, 29), (x + 3 + d, 29)], 't')
        # tête
        s.ell(18.5, 12.5 + b, 6.4, 6.8, 'b', ('bd', 'bl'), sh=(.55, .45))
        # trompe-canon
        s.poly([(22, 13 + b), (29, 11 + b), (29, 18 + b), (22, 18 + b)], 'c', ('cd', 'cl'), sh=(.4, .45))
        for x in (24, 27):
            s.rect(x, 12 + b, x, 17 + b, 'cd', None, ol=False)
        s.rect(29, 10 + b, 30, 19 + b, 'c', ('cd', 'cl'))
        s.rect(30, 12 + b, 30, 17 + b, 'f', None, ol=False); s.px([(30, 14 + b), (30, 15 + b)], 'y' if sp else 'yl')
        # défense-électrode
        s.poly([(20, 18.5 + b), (22.5, 18.5 + b), (25, 21 + b), (29, 20.5 + b), (26, 23.2 + b), (22, 22 + b)], 't', ('td', 'w'), sh=(.4, .5)); s.px([(29, 21 + b)] if sp else [(28, 23 + b)], 'y')
        # oreille
        s.ell(13, 13.5 + b, 4.4, 6.4 - sp * .4, 'b', ('bd', 'bl'), rot=.12, sh=(.45, .5)); s.ell(12.6, 13.6 + b, 2.6, 4.4 - sp * .4, 'r', ('bd', None), ol=False, rot=.12); bolt(s, 11, 11 + b)
        eye_side(s, 20, 9 + b, 'shineA', h=3)
        s.poly([(12, 8 + b), (13, 4.5 + b), (17, 2.5 + b), (22, 4 + b), (24.5, 8 + b), (18, 7 + b)], 'c', ('cd', 'cl'), sh=(.5, .4)); s.px([(17, 4 + b), (18, 4 + b)], 'yl')
    else:
        lf, rf = lift(f, -1), lift(f, 1)
        for x, d in ((8, lf), (19, rf)):
            s.rect(x, 22 - d, x + 4, 29 - d, 'b', ('bd', None))
            s.rect(x, 26 - d, x + 4, 27 - d, 'c', ('cd', None), ol=False)
            if view == 'front':
                s.px([(x, 29 - d), (x + 2, 29 - d), (x + 4, 29 - d)], 't')
        s.ell(16, 18.5 + b, 9.4, 7.4, 'b', ('bd', 'bl'), sh=(.5, .5))
        # oreilles
        for sd in (-1, 1):
            P = s.poly([(16 + sd * 5, 6 + b), (16 + sd * 11, 3 + b + sp), (16 + sd * 15.5, 8 + b + sp), (16 + sd * 14, 16 + b), (16 + sd * 9, 18 + b), (16 + sd * 5, 15 + b)], 'b', ('bd', 'bl'), sh=(.5, .4))
            if view == 'front':
                s.poly([(16 + sd * 7, 7 + b), (16 + sd * 11, 5.5 + b + sp), (16 + sd * 13.6, 9 + b + sp), (16 + sd * 12, 14.5 + b), (16 + sd * 8.5, 15.5 + b)], 'r', ('bd', None), ol=False)
                x = 16 + sd * 10 - (1 if sd < 0 else 0); bolt(s, x, 8 + b, sd)
        # tête
        s.ell(16, 11 + b, 7.4, 7.2, 'b', ('bd', 'bl'), sh=(.6, .45))
        # casque de cuivre
        s.poly([(10, 7 + b), (12, 3 + b), (16, 1.5 + b), (20, 3 + b), (22, 7 + b), (16, 8.5 + b)], 'c', ('cd', 'cl'), sh=(.5, .4))
        s.px([(16, 3 + b), (15, 3 + b)], 'yl'); s.px([(12, 6 + b), (19, 6 + b)], 'cd')
        if view == 'front':
            s.px([(x, y + b) for x in (10, 11, 20, 21) for y in (10, 11, 12)], 'w'); s.px([(x, y + b) for x in (11, 20) for y in (11, 12)] + [(x, 10 + b) for x in (10, 11, 20, 21)], 'o'); s.px([(10, 13 + b), (21, 13 + b)], 'bl')
            # défenses
            for sd in (-1, 1):
                m = lambda x: x if sd < 0 else 31 - x
                cells = {(m(x), y + b) for x, y in ((9, 16), (10, 16), (8, 17), (9, 17), (10, 17), (7, 18), (8, 18), (9, 18), (7, 19), (8, 19), (7, 20), (8, 20), (7, 21))}
                s._paint(cells, 't', None, True); s.px([(m(8), 17 + b), (m(7), 18 + b)], 'w'); s.px([(m(9), 18 + b), (m(8), 20 + b)], 'td')
                s.px([(m(7), 22 + b)] if (sp == (sd > 0)) else [(m(6), 21 + b)], 'y')
            # trompe-canon de face : anneaux et bouche rougeoyante
            s.rect(13, 12 + b, 18, 15 + b, 'c', ('cd', 'cl')); s.rect(13, 14 + b, 18, 14 + b, 'cd', None, ol=False)
            s.ell(16, 19.5 + b, 4.8, 4.8, 'c', ('cd', 'cl'), sh=(.5, .4))
            s.ell(16, 19.5 + b, 3.2, 3.2, 'o', None, ol=False); s.ell(16, 19.8 + b, 2.4, 2.4, 'f', None, ol=False)
            s.px([(15, 19 + b), (16, 19 + b), (15, 20 + b), (16, 20 + b)], 'yl' if sp else 'y')
        else:
            s.poly([(9, 15 + b), (23, 15 + b), (24, 21 + b), (8, 21 + b)], 'r', ('bd', None), ol=False)
            s.line([(8, 21 + b), (23, 21 + b)], 'c'); s.line([(9, 15 + b), (22, 15 + b)], 'c')
            bolt(s, 15, 16 + b); s.px([(10, 17 + b), (21, 17 + b), (10, 19 + b), (21, 19 + b)], 'cl')
            s.line([(16, 22 + b), (16 + swing(f), 25 + b)], 'bd', ol=True); s.px([(16 + swing(f), 26 + b), (15 + swing(f), 27 + b), (17 + swing(f), 27 + b)], 'f'); s.px([(16 + swing(f), 27 + b)], 'y')
    return s.outline()


SPECIES = {152: (s152, PM)}
