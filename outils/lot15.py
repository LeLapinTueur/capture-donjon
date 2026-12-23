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


# ===================== 153 RENARD GIVRE ET BRAISE =====================
PR = dict(o='#141020', e='#141020', w='#ffffff', i='#a8dcf4', id='#5a94c8', il='#eafaff', k='#4a3644', kd='#2c1e2c', kl='#7a5a68',
          f='#ff6a24', y='#ffd84a', yl='#fff6b0', c='#7af0ff')


def _tail(s, x, y, sd, hot, f, k=1.0):
    """queue en panache : flamme ou cristal"""
    w = [0, 1, 0, -1][f] * .8
    A = [(x, y), (x + sd * 5 * k, y + 1), (x + sd * 9 * k, y - 4 * k), (x + sd * 8.5 * k + w, y - 11 * k), (x + sd * 6 * k + w, y - 14.5 * k), (x + sd * 5 * k, y - 9 * k), (x + sd * 2 * k, y - 7 * k), (x + sd * 1.5 * k, y - 4 * k)]
    if hot:
        s.poly(A, 'k', ('kd', 'kl'))
        s.poly([(x + sd * 5.5 * k, y - 4 * k), (x + sd * 8.6 * k, y - 5 * k), (x + sd * 8.5 * k + w, y - 11 * k), (x + sd * 6 * k + w, y - 14.5 * k), (x + sd * 5 * k, y - 9 * k)], 'f', (None, 'y'), ol=False, sh=(.5, .1))
        s.px([(x + sd * 6.6 * k + w, y - 11 * k), (x + sd * 7 * k, y - 8 * k)], 'yl')
    else:
        s.poly(A, 'i', ('id', 'il'))
        s.px([(x + sd * 6 * k + w, y - 14 * k), (x + sd * 7.6 * k, y - 8 * k), (x + sd * 4 * k, y - 3 * k)], 'w'); s.px([(x + sd * 8.6 * k + w, y - 12 * k)], 'c')


def s153(view, f):
    s = Spr(PR); b = bob(f); sp = f % 2
    if view == 'side':
        _tail(s, 6, 21 + b, -.55, False, (f + 1) % 4, 1.0)
        _tail(s, 8, 21 + b, -.95, True, f, .95)
        for x, d, c, cd in ((9, -swing(f), 'kd', None), (19, swing(f), 'id', None)):
            s.rect(x + d, 22, x + 1 + d, 28, c)
        s.ell(14, 19 + b, 8, 4.8, 'k', ('kd', 'kl'))
        s.ell(17.5, 19 + b, 4.8, 4.8, 'i', ('id', 'il'), ol=False)
        s.px([(12, 17 + b), (13, 18 + b), (12, 20 + b), (13, 21 + b)], 'i'); s.px([(9, 18 + b), (10, 20 + b), (8, 20 + b)], 'f')
        for x, d, c, cd in ((7, swing(f), 'k', 'kd'), (17, -swing(f), 'i', 'id')):
            s.rect(x + d, 22, x + 2 + d, 29, c, (cd, None))
            s.rect(x + d, 28, x + 2 + d, 29, 'f' if c == 'k' else 'w', None, ol=False)
        s.poly([(14, 15 + b), (22, 14 + b), (22, 20 + b), (18, 23 + b), (15, 20 + b)], 'il', ('i', 'w'))
        s.poly([(16, 9 + b), (17, 1 + b + sp), (21, 7 + b)], 'k', ('kd', None)); s.px([(17, 4 + b + sp), (18, 5 + b), (17, 3 + b + sp)], 'f')
        s.poly([(19, 8 + b), (22, 1 + b + sp), (24, 8 + b)], 'i', ('id', 'il')); s.px([(22, 5 + b), (22, 6 + b)], 'c')
        s.ell(21, 11 + b, 5, 4.4, 'i', ('id', 'il'))
        s.poly([(24, 11 + b), (30, 13.4 + b), (25, 15 + b), (22, 15 + b)], 'il', ('i', 'w')); s.px([(29, 13 + b), (30, 13 + b)], 'o')
        eye_side(s, 22, 10 + b, 'shineA', h=2)
    else:
        for sd, hot in ((-1, view == 'back'), (1, view != 'back')):
            _tail(s, 16 + sd * 4, 24 + b, sd, hot, f, 1.0)
        hotR = view == 'front'
        for sd in (-1, 1):
            hot = (sd > 0) == hotR; x = 16 + sd * 3.5 - 1.5; d = lift(f, sd)
            s.rect(x, 22 - d, x + 2, 29 - d, 'k' if hot else 'i', ('kd' if hot else 'id', None))
            s.rect(x, 28 - d, x + 2, 29 - d, 'f' if hot else 'w', None, ol=False)
        P = s.ell(16, 20 + b, 6, 5.6, 'i', ('id', 'il'))
        for (x, y) in P:
            if (x >= 16) == hotR:
                s.px([(x, y)], 'kd' if (x - 16) * .4 + (y - 20 - b) * .9 > 2.6 else 'k')
        if view == 'front':
            s.poly([(11, 17 + b), (21, 17 + b), (19, 22 + b), (16, 25 + b), (13, 22 + b)], 'il', ('i', 'w'), ol=False)
            for x, y in ((16, 24), (17, 22), (18, 21), (19, 20), (20, 18), (18, 19)):
                s.px([(x, y + b)], 'f' if (x + y) % 2 else 'y')
        for sd in (-1, 1):
            hot = (sd > 0) == hotR
            s.poly([(16 + sd * 2, 7 + b), (16 + sd * 8, -.5 + b + sp), (16 + sd * 9, 9 + b)], 'k' if hot else 'i', ('kd' if hot else 'id', None if hot else 'il'))
            if view == 'front':
                s.poly([(16 + sd * 4.6, 6.6 + b), (16 + sd * 7.4, 2.6 + b + sp), (16 + sd * 7.8, 8 + b)], 'f' if hot else 'c', None, ol=False)
            if hot:
                s.px([(16 + sd * 8 - (sd < 0), 1 + b + sp), (16 + sd * 8 - (sd < 0), b + sp)], 'y')
        P = s.poly([(8, 7 + b), (13, 5 + b), (19, 5 + b), (24, 7 + b), (25, 12 + b), (20, 16 + b), (16, 19 + b), (12, 16 + b), (7, 12 + b)], 'i', ('id', 'il'), sh=(.7, .5))
        for (x, y) in P:
            if (x >= 16) == hotR:
                s.px([(x, y)], 'kl' if y < 8 + b else 'k')
        if view == 'front':
            s.poly([(12, 14 + b), (20, 14 + b), (16, 18.6 + b)], 'il', None, ol=False)
            s.px([(15, 17 + b), (16, 17 + b)], 'o'); s.px([(15, 6 + b), (16, 7 + b), (15, 8 + b), (16, 9 + b)], 'c'); s.px([(16, 6 + b), (16, 8 + b)], 'y')
            s.px([(10, 10 + b), (11, 10 + b), (12, 11 + b), (20, 10 + b), (21, 10 + b), (19, 11 + b)], 'o')
            s.px([(10, 11 + b), (11, 11 + b), (10, 12 + b)], 'c'); s.px([(11, 12 + b), (12, 12 + b)], 'o')
            s.px([(20, 11 + b), (21, 11 + b), (21, 12 + b)], 'y'); s.px([(19, 12 + b), (20, 12 + b)], 'o')
        else:
            for y in range(6, 26):
                s.px([(15 + (y % 2), y + b)], 'c' if y % 3 else 'y')
    return s.outline()


# ===================== 154 HIPPOCAMPE D'ORAGE =====================
PH = dict(o='#0e1428', e='#0e1428', w='#ffffff', b='#2a8a9c', bd='#17506e', bl='#6ad8d0', v='#dcf4d8', vd='#92c8b0', y='#ffd84a', yd='#d8921e',
          yl='#fff6b0', c='#c87838', cd='#84441e', a='#a8f4ff')


def _coil(s, cx, y, n, w, sp):
    """bobine de cuivre et son étincelle"""
    for i in range(n):
        ww = w - i * .6
        s.rect(round(cx - ww), y - i * 2, round(cx + ww) - 1, y - i * 2, 'c', ('cd', None), ol=False)
    s.ell(cx, y - n * 2, 2.1, 1.8, 'y', ('yd', 'yl'))
    s.px([(cx - 4, y - n * 2 - 1), (cx + 3, y - n * 2)] if sp else [(cx - 3, y - n * 2 - 2), (cx + 4, y - n * 2 - 1)], 'a')


def s154(view, f):
    s = Spr(PH); fl = [0, -1, -1, 0][f]; sp = f % 2; w = [0, 1, 0, -1][f]
    if view == 'side':
        # nageoire dorsale en éclairs
        s.poly([(11, 10 + fl), (3, 9 + fl - w), (7, 13 + fl), (2, 15 + fl + w), (7, 17 + fl), (4, 21 + fl), (12, 19 + fl)], 'y', ('yd', 'yl'))
        # queue enroulée
        pts = [(15, 21), (13, 25), (15, 28.5), (19, 29), (21, 26.5), (19.4, 24.8)]
        for (x, y), r in zip(pts, (3.4, 2.8, 2.3, 2, 1.7, 1.2)):
            s.ell(x, y + fl, r, r, 'b', ('bd', 'bl'))
        for (x, y), r in zip(pts, (2.8, 2.2, 1.8, 1.5, 1.2, .8)):
            s.ell(x, y + fl, r, r, 'b', None, ol=False)
        s.px([(13, 24 + fl), (14, 27 + fl), (18, 28 + fl)], 'bl')
        s.ell(15, 16 + fl, 5.4, 6.8, 'b', ('bd', 'bl'))
        s.ell(14.6, 22 + fl, 2.8, 2.6, 'b', ('bd', None), ol=False)
        s.ell(18, 16.5 + fl, 2.6, 5.4, 'v', ('vd', 'w'), ol=False)
        for y in (13, 16, 19):
            s.line([(16, y + fl), (20, y + fl)], 'vd')
        s.poly([(12, 14 + fl), (7, 16 + fl + w), (12, 19 + fl)], 'bl', ('b', 'w'))
        s.ell(17, 8.5 + fl, 5, 4.6, 'b', ('bd', 'bl'))
        s.poly([(20, 8 + fl), (28, 9 + fl), (29, 8 + fl), (29, 13 + fl), (28, 12 + fl), (20, 12 + fl)], 'b', ('bd', 'bl')); s.px([(29, 10 + fl), (29, 11 + fl)], 'o')
        _coil(s, 15, 4 + fl, 1, 2.4, sp)
        eye_side(s, 18, 7 + fl, 'shineA', h=3); s.px([(15, 11 + fl), (16, 12 + fl)], 'y')
    else:
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 12 + fl), (16 + sd * 12, 8 + fl - w), (16 + sd * 10, 12 + fl), (16 + sd * 15, 13 + fl + w), (16 + sd * 11, 16 + fl), (16 + sd * 13, 20 + fl), (16 + sd * 4, 19 + fl)], 'y', ('yd', 'yl'), sh=(.5, .4))
            s.line([(16 + sd * 5, 15 + fl), (16 + sd * 11, 14 + fl)], 'yd')
        pts = [(16, 22), (15.4, 25.5), (17, 28.4), (20, 28.8), (21.4, 26.4)] if view == 'front' else [(16, 22), (16.6, 25.5), (15, 28.4), (12, 28.8), (10.6, 26.4)]
        for (x, y), r in zip(pts, (3.6, 2.9, 2.3, 1.9, 1.4)):
            s.ell(x, y + fl, r, r, 'b', ('bd', 'bl'))
        for (x, y), r in zip(pts, (3, 2.3, 1.8, 1.4, .9)):
            s.ell(x, y + fl, r, r, 'b', None, ol=False)
        s.ell(16, 16.5 + fl, 5.8, 6.4, 'b', ('bd', 'bl'))
        s.ell(16, 22.6 + fl, 2.9, 2.4, 'b', ('bd', None), ol=False)
        if view == 'front':
            s.ell(16, 17 + fl, 3.8, 5.4, 'v', ('vd', 'w'), ol=False)
            for y in (14, 17, 20):
                s.line([(13, y + fl), (18, y + fl)], 'vd')
        else:
            s.poly([(17.6, 12 + fl), (13, 17.4 + fl), (16, 17.4 + fl), (14, 22.5 + fl), (19.4, 15.8 + fl), (16.4, 15.8 + fl)], 'y', ('yd', 'yl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 4, 6 + fl), (16 + sd * 9.5, 3 + fl + sp), (16 + sd * 8, 9 + fl), (16 + sd * 5, 10 + fl)], 'bl', ('b', 'w'))
        s.ell(16, 8 + fl, 5.8, 5, 'b', ('bd', 'bl'), sh=(.6, .45))
        _coil(s, 16, 4 + fl, 1, 2.6, sp)
        if view == 'front':
            for x in (11, 19):
                s.rect(x, 7 + fl, x + 1, 9 + fl, 'w', None, ol=False)
            s.px([(12, 8 + fl), (12, 9 + fl), (19, 8 + fl), (19, 9 + fl), (11, 7 + fl), (12, 7 + fl), (19, 7 + fl), (20, 7 + fl)], 'o')
            s.ell(16, 11.4 + fl, 2.5, 2.4, 'bl', ('b', 'w')); s.px([(15, 12 + fl), (16, 12 + fl)], 'o'); s.px([(12, 11 + fl), (19, 11 + fl)], 'y')
        else:
            s.px([(13, 9 + fl), (16, 10 + fl), (18, 9 + fl)], 'y')
    return s.outline()


# ===================== 155 RAPACE AUX LAMES =====================
PF = dict(o='#10121e', e='#10121e', w='#ffffff', m='#9aa8bc', md='#56637c', ml='#e2ecf6', b='#3c4a78', bd='#222c50', bl='#6a7cb4', g='#e8b03a',
          gd='#a86a18', gl='#fff0a0', r='#e8424a', rd='#96202e')


def _saw(s, x, y, r, f):
    """lame ronde dentée : les dents tournent d'une image à l'autre"""
    s.ell(x, y, r + 1, r + 1, 'o', None, ol=False)
    for i in range(8):
        a = i * math.pi / 4 + (f % 2) * math.pi / 8
        s.px([(x + math.cos(a) * (r + .9), y + math.sin(a) * (r + .9))], 'ml')
    s.ell(x, y, r, r, 'm', ('md', 'ml'), ol=False); s.rect(int(x - .5), int(y - .5), int(x + .5), int(y + .5), 'r', None, ol=False)


def _blades(s, x, y, sd, up):
    """aile ouverte : cinq plumes-lames en éventail, du bas vers le haut"""
    for i, (dx, dy, wd) in enumerate(((6.5, 11, 2), (9, 8, 2.1), (11, 4.4, 2.1), (11.6, .4, 2.1), (11, -4, 2.2))):
        dy = dy - up * (.5 + i * .18); L = math.hypot(dx, dy); nx, ny = -dy / L * wd * .62, dx / L * wd * .62
        s.poly([(x - sd * nx * .8, y - ny * .8), (x + sd * (dx * .62 - nx), y + dy * .62 - ny), (x + sd * dx, y + dy), (x + sd * (dx * .62 + nx), y + dy * .62 + ny), (x + sd * nx * .8, y + ny * .8)], 'm' if i < 4 else 'b', ('md' if i < 4 else 'bd', 'ml' if i < 4 else 'bl'), sh=(.45, .2))


def s155(view, f):
    s = Spr(PF); fl = [0, -1, -2, -1][f]; up = [0, 2, 4, 2][f]
    if view == 'side':
        for i in range(3):
            s.poly([(8, 17 + i * 1.6 + fl), (0, 18 + i * 3 + fl), (2, 20.5 + i * 3 + fl), (9, 20 + i * 1.2 + fl)], 'm' if i % 2 else 'b', ('md', 'ml'))
        s.poly([(14, 25 + fl), (15, 29 + fl), (18, 29 + fl), (17, 25 + fl)], 'g', ('gd', None)); s.px([(19, 29 + fl), (16, 30 + fl)], 'gd')
        s.ell(15, 18 + fl, 8, 6, 'b', ('bd', 'bl'), rot=-.35)
        s.ell(18, 20 + fl, 4, 3.6, 'm', ('md', 'ml'), ol=False)
        for i in range(4):
            s.poly([(14 - i * 1.4, 14 + i * 1.6 + fl), (6 - i * 1.2, 3 - up * .7 + i * 4 + fl), (4 - i, 6 - up * .7 + i * 4 + fl), (10 - i, 18 + i + fl)], 'm' if i else 'bl', ('md', 'ml'), sh=(.5, .2))
        _saw(s, 14, 15.5 + fl, 2.6, f)
        s.ell(22, 10 + fl, 4.6, 4.4, 'b', ('bd', 'bl'))
        s.poly([(17, 9 + fl), (12, 5 + fl), (19, 5.6 + fl), (25, 6 + fl), (26, 10 + fl), (22, 10.5 + fl)], 'm', ('md', 'ml'), sh=(.5, .3))
        s.poly([(25.5, 9.5 + fl), (30, 11 + fl), (29.6, 14.6 + fl), (27.6, 12.6 + fl), (25, 13 + fl)], 'g', ('gd', 'gl'))
        s.px([(23, 10 + fl), (24, 10 + fl)], 'o'); s.px([(23, 11 + fl), (24, 11 + fl)], 'r')
    else:
        for sd in (-1, 1):
            _blades(s, 16 + sd * 4.2, 12.5 + fl, sd, up)
        s.poly([(12.5, 24 + fl), (16, 31), (19.5, 24 + fl)], 'm', ('md', 'ml')); s.poly([(11, 23 + fl), (10, 29.5 + fl), (14, 25 + fl)], 'b', ('bd', None)); s.poly([(21, 23 + fl), (22, 29.5 + fl), (18, 25 + fl)], 'b', ('bd', None))
        s.ell(16, 18 + fl, 5.8, 7, 'b', ('bd', 'bl'))
        if view == 'front':
            s.poly([(12, 15 + fl), (20, 15 + fl), (19.5, 21 + fl), (16, 24.6 + fl), (12.5, 21 + fl)], 'm', ('md', 'ml'), ol=False)
            s.line([(16, 16 + fl), (16, 23 + fl)], 'md')
            for sd in (-1, 1):
                x = 16 + sd * 3 - (sd < 0); s.line([(x, 25 + fl), (x, 27 + fl)], 'g', ol=True); s.px([(x - 1, 28 + fl), (x + 1, 28 + fl), (x, 28 + fl)], 'g')
        else:
            s.poly([(16, 12 + fl), (19, 16 + fl), (16, 24 + fl), (13, 16 + fl)], 'bl', ('b', None), ol=False); s.line([(16, 13 + fl), (16, 23 + fl)], 'bd')
        for sd in (-1, 1):
            _saw(s, 16 + sd * 7, 13 + fl, 2.2, f)
        s.ell(16, 8.4 + fl, 5, 4.8, 'b', ('bd', 'bl'))
        s.poly([(10.5, 8 + fl), (11.5, 4 + fl), (16, .4 + fl), (20.5, 4 + fl), (21.5, 8 + fl), (18, 7 + fl), (16, 8.6 + fl), (14, 7 + fl)], 'm', ('md', 'ml'), sh=(.5, .3))
        s.line([(16, 1 + fl), (16, 6 + fl)], 'r')
        if view == 'front':
            s.px([(12, 9 + fl), (13, 9 + fl), (18, 9 + fl), (19, 9 + fl)], 'r'); s.px([(13, 8 + fl), (18, 8 + fl), (12, 8 + fl), (19, 8 + fl)], 'o')
            s.poly([(14, 9.4 + fl), (18, 9.4 + fl), (17, 12 + fl), (16, 14 + fl), (15, 12 + fl)], 'g', ('gd', 'gl'))
    return s.outline()


# ===================== 156 PANTIN HANTÉ =====================
PV = dict(o='#120c20', e='#120c20', w='#ffffff', b='#5a3a9a', bd='#33205e', bl='#9474d8', m='#f0e6d6', md='#bca890', p='#ff7ac8', pd='#b03a86',
          g='#e8b03a', gd='#a86a18', c='#7af0e0', k='#241838')


def _hand(s, x, y, sd, op):
    """main gantée détachée : quatre doigts et un pouce"""
    s.ell(x, y, 2.5, 2.3, 'm', ('md', 'w'))
    for i in range(3):
        s.rect(round(x - 2.4 + i * 1.9), round(y - 4 + (0 if op else 1) + (i != 1)), round(x - 2.4 + i * 1.9), round(y - 2), 'm', None)
    s.px([(round(x - sd * 3), round(y))], 'm'); s.px([(round(x) - 1, round(y + 2)), (round(x), round(y + 2))], 'p')


def s156(view, f):
    s = Spr(PV); fl = [0, -1, -1, 0][f]; sp = f % 2; w = [0, 1, 0, -1][f]
    side = view == 'side'
    # croix de marionnettiste et fils
    cx = 17 if side else 16
    ho = [0, 1, 0, -1][(f + 1) % 4]
    hands = [(4.6, 17 + ho), (27.4, 17 - ho)] if not side else [(26.4, 17 + ho), (7, 20 - ho)]
    for hx, hy in hands:
        s.line([(cx, 1), (hx, hy - 3)], 'bl')
    s.rect(cx - 5, 1, cx + 4, 1, 'g', ('gd', None)); s.rect(cx - 1, 0, cx, 2, 'g', None, ol=False)
    # cape
    if side:
        s.poly([(13, 13 + fl), (20, 13 + fl), (23, 21 + fl), (20, 25 + fl + w), (17, 23 + fl), (13, 28 + fl - w), (10, 24 + fl), (5, 29 + fl + w), (10, 19 + fl)], 'b', ('bd', 'bl'), sh=(.55, .35))
        s.poly([(18, 14 + fl), (21, 14 + fl), (22, 19 + fl), (19, 20 + fl)], 'k', None, ol=False); s.ell(20, 17 + fl, 1.3, 1.4, 'p', ('pd', 'w'), ol=False)
        s.ell(13.6, 7.6 + fl, 5.8, 5.4, 'b', ('bd', 'bl'))
        s.poly([(10, 5 + fl), (3, 4 + fl + sp), (5, 8 + fl), (10, 10 + fl)], 'b', ('bd', 'bl')); s.ell(3, 5 + fl + sp, 1.4, 1.4, 'g', ('gd', None))
        s.poly([(16, 3.6 + fl), (21, 5 + fl), (22, 9 + fl), (20, 12.4 + fl), (16, 12 + fl)], 'm', ('md', 'w'))
        s.px([(19, 7 + fl), (20, 7 + fl), (19, 8 + fl), (20, 8 + fl)], 'o'); s.px([(20, 7 + fl)], 'c'); s.px([(19, 9 + fl), (19, 10 + fl)], 'p'); s.px([(20, 11 + fl), (21, 10 + fl)], 'o')
    else:
        s.poly([(12, 13 + fl), (20, 13 + fl), (24, 21 + fl), (25, 27 + fl + w), (21, 24.6 + fl), (18.6, 29.6 + fl - w), (16, 25.6 + fl), (13.4, 29.6 + fl + w), (11, 24.6 + fl), (7, 27 + fl - w), (8, 21 + fl)], 'b', ('bd', 'bl'), sh=(.55, .4))
        if view == 'front':
            s.poly([(14, 14 + fl), (18, 14 + fl), (19.6, 22 + fl), (16, 24.4 + fl), (12.4, 22 + fl)], 'k', None, ol=False)
            s.ell(16, 18 + fl, 1.8, 1.9, 'p', ('pd', 'w'), ol=False)
        else:
            s.poly([(16, 15 + fl), (19, 19 + fl), (16, 23 + fl), (13, 19 + fl)], 'p', ('pd', None), ol=False); s.ell(16, 19 + fl, 1, 1, 'c', None, ol=False)
        # bonnet à deux pointes
        for sd in (-1, 1):
            s.poly([(16 + sd * 2, 4 + fl), (16 + sd * 9.5, 3 + fl + sp), (16 + sd * 11, 8.6 + fl + sp), (16 + sd * 6, 8.4 + fl)], 'b' if sd < 0 else 'p', ('bd' if sd < 0 else 'pd', 'bl' if sd < 0 else None))
            s.ell(16 + sd * 11, 9.6 + fl + sp, 1.4, 1.4, 'g', ('gd', None))
        s.ell(16, 8.4 + fl, 6.2, 5.6, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 9 + fl, 5, 4.9, 'm', ('md', 'w'), ol=False, sh=(.62, .5))
            for x in (13, 17):
                s.rect(x, 7 + fl, x + 1, 9 + fl, 'o', None, ol=False)
            s.px([(13, 8 + fl), (18, 8 + fl)], 'c'); s.px([(13, 10 + fl), (13, 11 + fl)], 'p')
            s.px([(13, 12 + fl), (14, 13 + fl), (15, 13 + fl), (16, 13 + fl), (17, 13 + fl), (18, 12 + fl)], 'o'); s.px([(16, 5 + fl), (15, 5 + fl)], 'p')
        else:
            s.line([(16, 3 + fl), (16, 13 + fl)], 'bd')
    for i, (hx, hy) in enumerate(hands):
        _hand(s, hx, hy, 1 if hx < 16 else -1, (f + i) % 2)
    return s.outline()


# ===================== 157 FLEUR CARNIVORE =====================
PC2 = dict(o='#140e18', e='#140e18', w='#ffffff', v='#9a3ab8', vd='#5e1e7c', vl='#dc84ec', g='#4a9a3e', gd='#28622e', gl='#94d85c', m='#e8306a',
           md='#94163e', t='#fff4d8', y='#d8f04a', yd='#8ca01e')


def _petals(s, x, y, n, r0, r1, f, sq=1.0):
    for i in range(n):
        a = i * 2 * math.pi / n - math.pi / 2 + [0, .06, 0, -.06][f]
        s.poly([(x + math.cos(a - .42) * r0, y + math.sin(a - .42) * r0 * sq), (x + math.cos(a) * r1, y + math.sin(a) * r1 * sq), (x + math.cos(a + .42) * r0, y + math.sin(a + .42) * r0 * sq)], 'v', ('vd', 'vl'), sh=(.5, .2))


def _spores(s, f):
    for i, (x, y) in enumerate(((3, 6), (28, 5), (5, 14), (27, 15))):
        yy = y - (f + i) % 4
        s.px([(x, yy)], 'y'); s.px([(x + 1, yy + 1)] if (f + i) % 2 else [], 'yd')


def s157(view, f):
    s = Spr(PC2); b = bob(f); sp = f % 2
    if view == 'side':
        for x, d, c in ((6, -swing(f), 'gd'), (17, swing(f), 'gd')):
            s.poly([(12, 23 + b), (x + d, 25), (x - 1 + d, 30), (x + 2 + d, 30), (15, 26 + b)], c)
        for x, d in ((9, swing(f)), (20, -swing(f))):
            s.poly([(12, 22 + b), (x + d + 2, 24), (x + 3 + d, 30), (x - 1 + d, 30), (x + d, 26), (11, 26 + b)], 'g', ('gd', 'gl'))
        s.ell(13, 23 + b, 5, 3.6, 'g', ('gd', 'gl'))
        s.poly([(10, 23 + b), (2, 18 + b + sp), (1, 24 + b), (8, 26 + b)], 'g', ('gd', 'gl')); s.line([(3, 20 + b), (8, 24 + b)], 'gd')
        s.line([(13, 21 + b), (12, 17 + b)], 'g', ol=True, w=2)
        for a in (2.3, 2.95, 3.6, 4.25, 4.9):
            s.poly([(14 + math.cos(a - .45) * 6, 11 + math.sin(a - .45) * 6 + b), (14 + math.cos(a) * 12, 11 + math.sin(a) * 10.5 + b), (14 + math.cos(a + .45) * 6, 11 + math.sin(a + .45) * 6 + b)], 'v', ('vd', 'vl'), sh=(.5, .2))
        op = sp * 1.0
        s.poly([(11, 13 + b), (27, 13.5 + b + op), (24, 18 + b + op), (17, 20 + b), (11, 18 + b)], 'v', ('vd', 'vl'))
        s.poly([(14, 10 + b), (27, 9 + b), (27, 14 + b + op), (14, 14.6 + b)], 'md', None, ol=False)
        s.poly([(16, 12.4 + b), (24, 12.6 + b + op), (22, 14.4 + b + op), (16, 14.6 + b)], 'm', None, ol=False)
        s.poly([(9, 11 + b), (11, 4.4 + b), (18, 2 + b - op), (25, 4 + b - op), (28.4, 9.6 + b - op), (20, 9.4 + b), (14, 11.4 + b)], 'v', ('vd', 'vl'), sh=(.55, .4))
        s.px([(x, 10 + b - (1 if x > 21 and op else 0)) for x in (17, 20, 23, 26)] + [(x, 11 + b - (1 if x > 21 and op else 0)) for x in (17, 20, 23, 26)] + [(x, 13 + b + int(op)) for x in (18, 21, 24)] + [(x, 12 + b + int(op)) for x in (21, 24)], 't')
        s.px([(15, 6 + b), (18, 4 + b), (22, 6 + b), (12, 8 + b)], 'y'); eye_side(s, 19, 6 + b, 'shineA', h=2)
    else:
        for sd in (-1, 1):
            d = lift(f, sd)
            s.poly([(16 + sd * 2, 23 + b), (16 + sd * 9, 23 + b - d), (16 + sd * 11.6, 30 - d), (16 + sd * 8, 30 - d), (16 + sd * 7, 27 - d), (16 + sd * 3, 27 + b)], 'g', ('gd', 'gl'))
            s.poly([(16 + sd * 1, 25 + b), (16 + sd * 5, 26), (16 + sd * 5, 31 - (0 if d else 1)), (16 + sd * 2, 31 - (0 if d else 1)), (16 + sd * 1, 28)], 'g', ('gd', None))
            s.poly([(16 + sd * 4, 23 + b), (16 + sd * 12, 17.6 + b + sp), (16 + sd * 15.4, 21 + b + sp), (16 + sd * 11, 24.6 + b)], 'g', ('gd', 'gl')); s.line([(16 + sd * 6, 23 + b), (16 + sd * 13, 20.6 + b + sp)], 'gd')
        s.ell(16, 23.4 + b, 4.6, 3.6, 'g', ('gd', 'gl'))
        _petals(s, 16, 11.6 + b, 9, 7, 13.6, f, .86)
        s.ell(16, 11.8 + b, 8, 7.4, 'v', ('vd', 'vl'), sh=(.6, .5))
        if view == 'front':
            s.ell(16, 14 + b, 6, 4.2 + sp * .4, 'o', None, ol=False); s.ell(16, 14 + b, 5.2, 3.4 + sp * .4, 'md', None, ol=False); s.ell(16, 15.8 + b, 3, 1.7, 'm', None, ol=False)
            s.px([(x, 11 + b) for x in (13, 16, 18)] + [(x, 12 + b) for x in (12, 13, 16, 18, 19)] + [(12, 11 + b)] + [(x, 17 + b) for x in (12, 14, 17, 19)] + [(x, 16 + b) for x in (12, 19)], 't')
            for x in (11, 19):
                s.rect(x, 7 + b, x + 1, 8 + b, 'w', None, ol=False)
            s.px([(12, 8 + b), (19, 8 + b), (11, 6 + b), (12, 7 + b), (19, 7 + b), (20, 6 + b)], 'o'); s.px([(15, 6 + b), (16, 5 + b), (16, 8 + b), (9, 12 + b), (22, 12 + b)], 'y')
        else:
            s.ell(16, 12 + b, 4, 3.8, 'g', ('gd', 'gl'))
            for i in range(5):
                a = i * 1.257 - 1.57
                s.poly([(16 + math.cos(a - .5) * 3, 12 + math.sin(a - .5) * 3 + b), (16 + math.cos(a) * 7, 12 + math.sin(a) * 6.4 + b), (16 + math.cos(a + .5) * 3, 12 + math.sin(a + .5) * 3 + b)], 'g', ('gd', 'gl'))
    _spores(s, f)
    return s.outline()


SPECIES = {152: (s152, PM), 153: (s153, PR), 154: (s154, PH), 155: (s155, PF), 156: (s156, PV), 157: (s157, PC2)}
