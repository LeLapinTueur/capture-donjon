"""Capture Donjon — outils/lot5.py : créatures 41 à 52.
Poison/Vol : méduses aériennes (cloche lilas, tentacules qui ondulent, bulles de gaz vert).
Plante/Poison : amanites violettes à pois jaunes (puis anneau, puis lamelles qui luisent).
Insecte/Plante : phasmes-feuilles (corps en feuille nervurée, pattes-brindilles, fleur).
Insecte/Poison : araignées-paons (gros yeux, éventail coloré sur l'abdomen).
Sol : taupes à nez étoilé (étoile rose au bout du nez, griffes de fouisseur, cristal-lampe).
Normal : raton laveur (masque, queue annelée, galet brillant)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== MÉDUSES AÉRIENNES =====================
PJ = dict(o='#1a1028', e='#1a1028', w='#ffffff', j='#c07af0', jd='#8a4ac8', jl='#f0d0ff', t='#e090d0', td='#a05a98', g='#a6e05a',
          gd='#5aa02a', k='#ff8ac0', y='#fff0a0')


def bell(s, cx, cy, rx, ry, fl, frills=6):
    s.ell(cx, cy + fl, rx, ry, 'j', ('jd', 'jl'))
    s.rect(cx - rx, cy + fl + 1, cx + rx - 1, cy + ry + fl, None) if False else None
    for i in range(frills):
        x = cx - rx + 1.5 + i * (2 * rx - 3) / max(1, frills - 1)
        s.ell(x, cy + ry - .3 + fl, 1.6, 1.3, 'jl', ('j', None), ol=False)


def tentacles(s, xs, y0, L, f, fl, tip=False):
    for i, x in enumerate(xs):
        pts = [(x + math.sin((k + f * 1.5 + i) * .9) * 1.2, y0 + k + fl) for k in range(0, L + 1, 2)]
        s.line(pts, 't' if i % 2 else 'td')
        if tip:
            s.px([(int(pts[-1][0]), int(pts[-1][1]) + 1)], 'g')


def gas(s, pts, f):
    for i, (x, y, r) in enumerate(pts):
        s.ell(x, y - (f + i) % 3, r, r, 'g', ('gd', None))


def s41(view, f):
    s = Spr(PJ); fl = [0, -1, -2, -1][f]
    xs = [11, 14, 17, 20] if view != 'side' else [10, 13, 16, 19]
    tentacles(s, xs, 18, 9, f, fl)
    bell(s, 16, 12, 8, 7, fl)
    if view == 'front':
        eyes(s, 11 + fl, 12, 18, h=3); s.px([(15, 15 + fl), (16, 15 + fl)], 'e'); s.px([(11, 14 + fl), (20, 14 + fl)], 'k')
    elif view == 'side':
        eye_side(s, 20, 10 + fl, h=3)
    s.px([(12, 8 + fl), (19, 7 + fl), (16, 6 + fl)], 'y')
    gas(s, [(25, 8, 1.4), (6, 11, 1.2)], f)
    return s.outline()


def s42(view, f):
    s = Spr(PJ); fl = [0, -1, -2, -1][f]
    xs = [8, 11, 14, 18, 21, 24] if view != 'side' else [8, 11, 14, 17, 20]
    tentacles(s, xs, 17, 12, f, fl, tip=True)
    for sd in (-1, 1):
        s.ell(16 + sd * 7, 6 + fl, 2.4, 3.4, 'jl', ('j', None), rot=sd * .5)
    bell(s, 16, 11, 10, 8, fl, 8)
    s.ell(16, 4 + fl, 3, 2.4, 'jl', ('j', None))
    if view == 'front':
        eyes(s, 9 + fl, 11, 19, 'angry', h=3); s.px([(14, 14 + fl), (15, 15 + fl), (16, 15 + fl), (17, 14 + fl)], 'e')
    elif view == 'side':
        eye_side(s, 21, 9 + fl, 'angry', h=3)
    s.px([(10, 8 + fl), (22, 8 + fl), (13, 5 + fl), (19, 5 + fl)], 'y')
    gas(s, [(28, 10, 1.6), (4, 9, 1.6), (27, 3, 1.2), (4, 2, 1.1)], f)
    return s.outline()


# ===================== AMANITES =====================
PM = dict(o='#1e1020', e='#1e1020', w='#ffffff', c='#a04ad0', cd='#6a2a98', cl='#d08af0', y='#ffe680', s='#f4ead8', sd='#cfc0a0',
          g='#e8d8c0', l='#5cc45a', ld='#2f8a44', k='#ff8ac0', r='#b0906a', u='#fff4a0')


def cap(s, cx, cy, rx, ry, b, dots, gills=False):
    s.poly([(cx - rx, cy + 1 + b), (cx - rx * .8, cy - ry * .6 + b), (cx - rx * .4, cy - ry + b), (cx + rx * .4, cy - ry + b), (cx + rx * .8, cy - ry * .6 + b), (cx + rx, cy + 1 + b)], 'c', ('cd', 'cl'), sh=(.45, .35))
    s.line([(cx - rx + 1, cy + 1 + b), (cx + rx - 1, cy + 1 + b)], 'u' if gills else 'g')
    for (x, y) in dots:
        s.px([(x, y + b), (x + 1, y + b)], 'y')


def s43(view, f):
    s = Spr(PM); b = bob(f)
    if view == 'side':
        s.rect(13 + swing(f), 27, 14 + swing(f), 28, 'r'); s.rect(17 - swing(f), 27, 18 - swing(f), 28, 'r')
        s.ell(16, 22 + b, 4.6, 5.6, 's', ('sd', None))
        cap(s, 15, 15, 9, 7, b, [(11, 10), (16, 9), (19, 12), (9, 13)])
        eye_side(s, 18, 19 + b, h=2); s.px([(20, 23 + b)], 'e'); s.px([(17, 22 + b)], 'k')
    else:
        s.rect(12, 27, 13, 28 - lift(f, -1), 'r'); s.rect(18, 27, 19, 28 - lift(f, 1), 'r')
        s.ell(16, 22 + b, 5.4, 5.6, 's', ('sd', None))
        cap(s, 16, 15, 9.4, 7, b, [(10, 12), (14, 9), (19, 10), (22, 13), (16, 12)])
        if view == 'front':
            eyes(s, 19 + b, 13, 17, h=2); s.px([(15, 23 + b), (16, 23 + b)], 'e'); s.px([(12, 22 + b), (19, 22 + b)], 'k')
        else:
            s.px([(14, 21 + b), (18, 24 + b)], 'sd')
    return s.outline()


def s44(view, f):
    s = Spr(PM); b = bob(f)
    if view == 'side':
        s.rect(13 + swing(f), 26, 14 + swing(f), 28, 'r'); s.rect(17 - swing(f), 26, 18 - swing(f), 28, 'r')
        s.ell(16, 20 + b, 5, 7, 's', ('sd', None))
        s.poly([(10, 18 + b), (22, 18 + b), (21, 21 + b), (11, 21 + b)], 'g', ('sd', None))
        s.line([(19, 20 + b), (24, 23 + b)], 's')
        cap(s, 15, 11, 11, 8, b, [(9, 8), (14, 5), (19, 6), (22, 9), (7, 10)])
        eye_side(s, 18, 14 + b, 'angry', h=2); s.px([(20, 17 + b)], 'e')
        for (x, y) in ((4, 14), (26, 16)):
            s.px([(x, y + (f % 2))], 'cl')
    else:
        s.rect(12, 26, 13, 28 - lift(f, -1), 'r'); s.rect(18, 26, 19, 28 - lift(f, 1), 'r')
        for sd in (-1, 1):
            s.line([(16 + sd * 5, 20 + b), (16 + sd * 8, 23 + b)], 's', ol=True)
        s.ell(16, 20 + b, 5.6, 7, 's', ('sd', None))
        s.poly([(9, 18 + b), (23, 18 + b), (22, 21 + b), (10, 21 + b)], 'g', ('sd', None))
        cap(s, 16, 11, 12, 8.4, b, [(8, 8), (13, 5), (19, 5), (24, 8), (16, 8), (11, 10), (21, 10)])
        if view == 'front':
            eyes(s, 14 + b, 13, 17, 'angry', h=2); s.px([(14, 17 + b), (15, 17 + b), (16, 17 + b), (17, 17 + b)], 'e')
        for (x, y) in ((4, 15), (27, 13), (6, 6)):
            s.px([(x, y + (f % 2))], 'cl')
    return s.outline()


def s45(view, f):
    s = Spr(PM); b = bob(f)
    babies = [(5, 26), (27, 27)] if view != 'side' else [(4, 27)]
    for (x, y) in babies:
        s.rect(x - 1, y - 1, x, y + 1, 's', ('sd', None)); s.ell(x - .5, y - 2, 2.4, 1.6, 'c', ('cd', 'cl')); s.px([(x - 1, y - 3)], 'y')
    if view == 'side':
        s.rect(12 + swing(f), 25, 14 + swing(f), 28, 'r'); s.rect(18 - swing(f), 25, 20 - swing(f), 28, 'r')
        s.ell(16, 19 + b, 6.4, 8, 's', ('sd', None))
        s.poly([(9, 16 + b), (23, 16 + b), (22, 20 + b), (10, 20 + b)], 'g', ('sd', None))
        s.line([(20, 19 + b), (26, 22 + b)], 's', ol=True); s.line([(26, 14 + b), (26, 28)], 'r'); s.ell(26, 13 + b, 1.6, 1.6, 'u', ('y', None))
        cap(s, 15, 9, 13, 8, b, [(6, 7), (11, 3), (17, 3), (22, 5), (9, 7)], gills=True)
        for x in range(5, 25, 3):
            s.px([(x, 11 + b), (x, 12 + b)], 'u')
        eye_side(s, 19, 13 + b, 'angry', h=2)
    else:
        s.rect(11, 25, 13, 28 - lift(f, -1), 'r'); s.rect(18, 25, 20, 28 - lift(f, 1), 'r')
        for sd in (-1, 1):
            s.line([(16 + sd * 6, 18 + b), (16 + sd * 10, 22 + b)], 's', ol=True)
        s.ell(16, 19 + b, 7, 8, 's', ('sd', None))
        s.poly([(8, 16 + b), (24, 16 + b), (23, 20 + b), (9, 20 + b)], 'g', ('sd', None))
        cap(s, 16, 9, 15, 8.6, b, [(6, 6), (11, 3), (16, 2), (21, 3), (26, 6), (9, 7), (16, 6), (23, 7)], gills=True)
        if view == 'front':
            for x in range(4, 29, 3):
                s.px([(x, 11 + b), (x, 12 + b)], 'u')
            eyes(s, 13 + b, 12, 18, 'angry', h=2)
            for x in range(13, 20, 2):
                s.px([(x, 17 + b), (x, 18 + b)], 'sd')
    return s.outline()


# ===================== PHASMES-FEUILLES =====================
PH = dict(o='#141e10', e='#141e10', w='#ffffff', b='#7acb4a', bd='#3f8a2a', bl='#b8f08a', v='#2f6a1e', l='#5a8a3a', y='#ffd84a',
          k='#ff9ab0', f='#ff9ad5', fd='#d4609a', fl='#ffd0ea')


def leafbody(s, pts, vein, b):
    s.poly([(x, y + b) for (x, y) in pts], 'b', ('bd', 'bl'), sh=(.45, .35))
    s.line([(x, y + b) for (x, y) in vein], 'v')


def twig_legs(s, f, specs, b):
    for (x0, y0, x1, y1, sd) in specs:
        mx, my = (x0 + x1) / 2 + sd * 2, (y0 + y1) / 2 - 2
        s.line([(x0, y0 + b), (mx, my + b), (x1, y1 - lift(f, sd))], 'l')


def s46(view, f):
    s = Spr(PH); b = bob(f)
    if view == 'side':
        twig_legs(s, f, [(9, 21, 6 + swing(f), 28, -1), (14, 21, 13 - swing(f), 28, 1), (19, 21, 21 + swing(f), 28, -1)], b)
        leafbody(s, [(3, 19), (10, 14), (19, 16), (22, 20), (12, 23)], [(4, 19), (21, 19)], b)
        s.ell(24, 17 + b, 3, 2.6, 'b', ('bd', 'bl'))
        s.line([(25, 15 + b), (29, 9 + b)], 'l'); s.px([(25, 16 + b), (26, 16 + b)], 'y'); s.px([(26, 17 + b)], 'e')
    else:
        twig_legs(s, f, [(13, 15, 6, 20, -1), (19, 15, 26, 20, 1), (12, 20, 6, 28, -1), (20, 20, 26, 28, 1)], b)
        leafbody(s, [(16, 10), (23, 17), (21, 24), (16, 28), (11, 24), (9, 17)], [(16, 11), (16, 27)], b)
        for y in (15, 19, 23):
            s.px([(15, y + b), (14, y + 1 + b), (17, y + b), (18, y + 1 + b)], 'v')
        s.ell(16, 8 + b, 3.4, 2.8, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.line([(16 + sd * 1, 6 + b), (16 + sd * 5, 1 + b)], 'l')
        if view == 'front':
            s.px([(14, 8 + b), (18, 8 + b)], 'y'); s.px([(14, 9 + b), (18, 9 + b)], 'e')
    return s.outline()


def s47(view, f):
    s = Spr(PH); b = bob(f); fw = [0, 1, 0, -1][f]
    if view == 'side':
        twig_legs(s, f, [(8, 20, 4 + swing(f), 28, -1), (14, 20, 13 - swing(f), 28, 1), (19, 20, 22 + swing(f), 28, -1)], b)
        leafbody(s, [(6, 10 + fw), (12, 3 + fw), (17, 8 + fw), (12, 14)], [(7, 10 + fw), (15, 6 + fw)], b)
        leafbody(s, [(1, 19), (9, 13), (20, 15), (23, 19), (11, 23)], [(2, 19), (22, 18)], b)
        s.ell(25, 15 + b, 3.2, 2.8, 'b', ('bd', 'bl'))
        s.ell(25, 11 + b, 2, 1.6, 'f', ('fd', 'fl')); s.px([(25, 11 + b)], 'y')
        s.px([(26, 14 + b), (27, 14 + b)], 'y'); s.px([(27, 15 + b)], 'e')
        s.line([(27, 17 + b), (31, 20 + b)], 'l')
    else:
        twig_legs(s, f, [(12, 16, 4, 22, -1), (20, 16, 28, 22, 1), (12, 21, 5, 28, -1), (20, 21, 27, 28, 1)], b)
        for sd in (-1, 1):
            leafbody(s, [(16 + sd * 3, 12), (16 + sd * 13, 4 + fw), (16 + sd * 14, 11 + fw), (16 + sd * 5, 17)], [(16 + sd * 4, 13), (16 + sd * 12, 7 + fw)], b)
        leafbody(s, [(16, 8), (24, 16), (22, 25), (16, 29), (10, 25), (8, 16)], [(16, 9), (16, 28)], b)
        for y in (14, 18, 22):
            s.px([(15, y + b), (14, y + 1 + b), (17, y + b), (18, y + 1 + b)], 'v')
        s.ell(16, 6 + b, 3.6, 3, 'b', ('bd', 'bl'))
        s.ell(16, 2 + b, 2.6, 1.8, 'f', ('fd', 'fl')); s.px([(16, 2 + b)], 'y')
        if view == 'front':
            s.px([(14, 6 + b), (18, 6 + b)], 'y'); s.px([(14, 7 + b), (18, 7 + b)], 'e')
            s.line([(13, 8 + b), (10, 10 + b)], 'l'); s.line([(19, 8 + b), (22, 10 + b)], 'l')
    return s.outline()


# ===================== ARAIGNÉES-PAONS =====================
PC = dict(o='#140e1a', e='#140e1a', w='#ffffff', b='#3a3448', bd='#22202c', bl='#5e5870', f='#3ab0ff', fd='#1a6ab0', r='#ff5a3a',
          y='#ffd84a', g='#5ae07a', h='#e8e8f0', k='#ff8ac0')


def spider_legs(s, f, cx, cy, span, b, up=False):
    for i in range(4):
        for sd in (-1, 1):
            a0 = cy + b - 1 + i * 1.2
            kx = cx + sd * (span * .55 + i * .5); ky = a0 - 4 + i * 1.5
            fx = cx + sd * (span + i * .6); fy = 28 - (lift(f, sd) if i % 2 == 0 else lift(f, -sd))
            if up and i == 0:
                fx = cx + sd * (span * .7); fy = cy + b - 9 - (f % 2) * 2
            s.line([(cx + sd * 3, a0), (kx, ky), (fx, fy)], 'bd')


def fan(s, cx, cy, r, b, full=False):
    s.ell(cx, cy + b, r, r * (.9 if full else .55), 'f', ('fd', None))
    s.ell(cx, cy + b + (1 if not full else 0), r * .7, r * (.62 if full else .38), 'r', None, ol=False)
    s.ell(cx, cy + b + (1 if not full else 0), r * .42, r * (.38 if full else .22), 'y', None, ol=False)
    if full:
        for i in range(5):
            a = math.pi + i * math.pi / 4
            s.px([(cx + math.cos(a) * r * .85, cy + b + math.sin(a) * r * .8)], 'g')


def big_eyes(s, cx, y, b, gap=3):
    for sd in (-1, 1):
        x = cx + sd * gap - (2 if sd < 0 else 0)
        s.rect(x, y + b, x + 2, y + 2 + b, 'e', ol=False); s.px([(x + (2 if sd < 0 else 0), y + b)], 'w')
    s.px([(cx - 1, y - 1 + b), (cx, y - 1 + b)], 'e')


def s48(view, f):
    s = Spr(PC); b = bob(f)
    if view == 'side':
        for x, dx in ((10, swing(f)), (13, -swing(f)), (17, swing(f)), (20, -swing(f))):
            s.line([(x + 2, 22 + b), (x, 19 + b), (x - 1 + dx, 28)], 'bd')
        fan(s, 8, 17, 5, b)
        s.ell(9, 20 + b, 5, 4, 'b', ('bd', 'bl'))
        s.ell(18, 22 + b, 5, 4.4, 'b', ('bd', 'bl'))
        s.rect(20, 20 + b, 22, 22 + b, 'e', ol=False); s.px([(22, 20 + b)], 'w'); s.px([(19, 19 + b)], 'e')
        s.px([(14, 24 + b), (16, 25 + b)], 'h')
    else:
        spider_legs(s, f, 16, 22, 9, b)
        if view == 'front':
            fan(s, 16, 14, 6, b)
        else:
            fan(s, 16, 17, 7, b, full=True)
        s.ell(16, 21 + b, 6, 5, 'b', ('bd', 'bl'))
        if view == 'front':
            big_eyes(s, 16, 19, b); s.px([(15, 24 + b), (16, 24 + b)], 'h'); s.px([(10, 22 + b), (21, 22 + b)], 'h')
    return s.outline()


def s49(view, f):
    s = Spr(PC); b = bob(f)
    if view == 'side':
        for x, dx in ((9, swing(f)), (13, -swing(f)), (17, swing(f)), (21, -swing(f))):
            s.line([(x + 2, 22 + b), (x, 18 + b), (x - 1 + dx, 28)], 'bd')
        s.line([(22, 20 + b), (26, 14 + b - (f % 2) * 2), (28, 10 + b - (f % 2) * 2)], 'bd')
        fan(s, 9, 11, 8, b, full=True)
        s.ell(10, 19 + b, 5, 4.4, 'b', ('bd', 'bl'))
        s.ell(19, 21 + b, 5.4, 4.8, 'b', ('bd', 'bl'))
        s.rect(21, 18 + b, 23, 20 + b, 'e', ol=False); s.px([(23, 18 + b)], 'w'); s.px([(20, 17 + b)], 'e')
    else:
        spider_legs(s, f, 16, 22, 10, b, up=True)
        fan(s, 16, 10, 11, b, full=True)
        s.ell(16, 21 + b, 6.6, 5.4, 'b', ('bd', 'bl'))
        if view == 'front':
            big_eyes(s, 16, 19, b); s.px([(14, 24 + b), (15, 25 + b), (16, 25 + b), (17, 24 + b)], 'h')
    return s.outline()


# ===================== TAUPES À NEZ ÉTOILÉ =====================
PT = dict(o='#1a1014', e='#1a1014', w='#ffffff', b='#5a4a62', bd='#3a2e42', bl='#8a7a96', n='#ff8ab0', nd='#d45a8a', c='#f0e0c8',
          cd='#c0a888', d='#a8744a', dd='#7a4e2e', y='#ffe066', yl='#fff8c0', k='#ff8ab0')


def star_nose(s, cx, cy, b, r=2.6, n=10):
    for i in range(n):
        a = i * 2 * math.pi / n
        s.px([(cx + math.cos(a) * r, cy + math.sin(a) * r * .9 + b)], 'n' if i % 2 else 'nd')
    s.ell(cx + .5, cy + .5 + b, 1.2, 1.2, 'n', None, ol=False)


def claws(s, x, y, sd, b, big=1.0):
    s.ell(x, y + b, 2.6 * big, 2.2 * big, 'b', ('bd', 'bl'))
    for i in range(3):
        s.line([(x + sd * 2 * big, y - 1.5 + i * 1.4 + b), (x + sd * 4.4 * big, y - 2 + i * 1.8 + b)], 'c')


def mound(s, cx, w, f):
    s.ell(cx, 28.5, w, 2.6, 'd', ('dd', None))
    s.px([(cx - w + 2 + f, 26), (cx + w - 3 - f, 26)], 'dd')


def s50(view, f):
    s = Spr(PT); b = bob(f)
    mound(s, 16, 11, f % 2)
    if view == 'side':
        s.ell(13, 21 + b, 8.4, 6.4, 'b', ('bd', 'bl'))
        s.ell(21, 20 + b, 4, 3.6, 'b', ('bd', 'bl'))
        star_nose(s, 26, 20, b, 2.4, 8)
        claws(s, 19, 25, 1, b)
        s.px([(21, 18 + b)], 'e')
    else:
        s.ell(16, 20 + b, 8.6, 7, 'b', ('bd', 'bl'))
        if view == 'front':
            claws(s, 8, 23, -1, b); claws(s, 24, 23, 1, b)
            s.px([(13, 17 + b), (19, 17 + b)], 'e')
            star_nose(s, 16, 21, b)
            s.px([(11, 20 + b), (21, 20 + b)], 'k')
        else:
            s.px([(13, 17 + b), (19, 18 + b), (16, 22 + b)], 'bd')
    return s.outline()


def s51(view, f):
    s = Spr(PT); b = bob(f)
    mound(s, 16, 13, f % 2)
    glow = 'yl' if f % 2 == 0 else 'y'
    if view == 'side':
        s.ell(13, 19 + b, 9.6, 7.6, 'b', ('bd', 'bl'))
        s.ell(22, 17 + b, 4.6, 4.2, 'b', ('bd', 'bl'))
        s.poly([(17, 12 + b), (26, 12 + b), (25, 15 + b), (18, 15 + b)], 'dd', ('o', 'd'))
        s.ell(24, 12 + b, 1.8, 1.8, glow, ('y', None))
        star_nose(s, 28, 18, b, 2.6, 10)
        claws(s, 20, 24, 1, b, 1.3)
        s.px([(22, 16 + b)], 'e')
    else:
        s.ell(16, 18 + b, 10, 8.4, 'b', ('bd', 'bl'))
        s.poly([(8, 12 + b), (24, 12 + b), (22, 8 + b), (10, 8 + b)], 'dd', ('o', 'd'))
        if view == 'front':
            s.ell(16, 9 + b, 2.2, 2.2, glow, ('y', None))
            claws(s, 6, 21, -1, b, 1.3); claws(s, 26, 21, 1, b, 1.3)
            s.px([(12, 15 + b), (20, 15 + b)], 'e'); s.px([(11, 14 + b), (21, 14 + b)], 'e')
            star_nose(s, 16, 20, b, 3, 12)
        else:
            s.px([(13, 17 + b), (19, 18 + b), (16, 22 + b), (11, 21 + b)], 'bd')
    return s.outline()


# ===================== RATON LAVEUR =====================
PK = dict(o='#1a1416', e='#1a1416', w='#ffffff', b='#9a9aa8', bd='#6a6a7a', bl='#c8c8d4', m='#3a3440', c='#f0e6dc', t='#4a4452',
          n='#1a1416', k='#ff8ac0', g='#6ad0ff', gd='#2a8ac0')


def ringtail(s, pts, b):
    for i, (x, y, r) in enumerate(pts):
        s.ell(x, y + b, r, r, 'b' if i % 2 == 0 else 't', ('bd', 'bl') if i % 2 == 0 else None)


def s52(view, f):
    s = Spr(PK); b = bob(f)
    if view == 'side':
        s.rect(11 + swing(f), 26, 12 + swing(f), 28, 'm'); s.rect(17 - swing(f), 26, 18 - swing(f), 28, 'm')
        ringtail(s, [(9, 22, 2.6), (6.5, 20, 2.6), (4.5, 17, 2.4), (3.5, 13.5, 2.2), (4, 10.5, 2)], b)
        s.ell(14, 22 + b, 6, 5, 'b', ('bd', 'bl'))
        s.ell(15, 23 + b, 3, 3, 'c', None, ol=False)
        s.ell(19, 14 + b, 5.4, 4.8, 'b', ('bd', 'bl'))
        s.poly([(16, 10 + b), (17, 5 + b), (20, 9 + b)], 'b', ('bd', None))
        s.rect(18, 12 + b, 24, 14 + b, 'm', ol=False)
        s.ell(23, 16 + b, 2.6, 1.8, 'c', None, ol=False); s.px([(25, 15 + b)], 'n')
        s.rect(21, 12 + b, 22, 13 + b, 'w', ol=False); s.px([(22, 13 + b)], 'e')
        s.ell(19, 22 + b, 1.8, 1.8, 'g', ('gd', None))
    else:
        s.rect(12, 26, 13, 28 - lift(f, -1), 'm'); s.rect(18, 26, 19, 28 - lift(f, 1), 'm')
        if view == 'front':
            ringtail(s, [(22, 23, 2.6), (24.5, 21, 2.6), (26, 18, 2.4), (26.5, 14.5, 2.2), (26, 11.5, 2)], b)
        s.ell(16, 22 + b, 6.4, 5.4, 'b', ('bd', 'bl'))
        s.ell(16, 13 + b, 7, 5.6, 'b', ('bd', 'bl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 3, 9 + b), (16 + sd * 6, 3 + b), (16 + sd * 7, 10 + b)], 'b', ('bd', 'm'))
        if view == 'front':
            s.ell(16, 23 + b, 3.6, 3.6, 'c', None, ol=False)
            s.rect(10, 11 + b, 21, 13 + b, 'm', ol=False)
            for x in (12, 18):
                s.rect(x, 11 + b, x + 1, 12 + b, 'w', ol=False); s.px([(x + (1 if x < 16 else 0), 12 + b)], 'e')
            s.ell(16, 16 + b, 3, 2, 'c', None, ol=False); s.px([(15, 15 + b), (16, 15 + b)], 'n'); s.px([(11, 15 + b), (20, 15 + b)], 'k')
            s.ell(16, 21 + b, 1.8, 1.8, 'g', ('gd', None))
            for sd in (-1, 1):
                s.px([(16 + sd * 2 - (1 if sd < 0 else 0), 22 + b)], 'm')
        else:
            ringtail(s, [(16, 24, 2.6), (16, 21, 2.6), (16, 18, 2.4), (16, 15, 2.2)], b)
    return s.outline()


SPECIES = {41: (s41, PJ), 42: (s42, PJ), 43: (s43, PM), 44: (s44, PM), 45: (s45, PM), 46: (s46, PH), 47: (s47, PH), 48: (s48, PC),
           49: (s49, PC), 50: (s50, PT), 51: (s51, PT), 52: (s52, PK)}
