"""Capture Donjon — outils/lot17.py : génération 2, starters (dessins à valider, pas encore dans le jeu).
Ténèbres : fossas de nuit. Fossette (chaton tout rond, une étoile au front), Fossombre (long et souple, queue annelée),
Nocturossa (cape de nuit étoilée, croissant au front, queue qui se défait en étoiles).
Le pelage reste d'un violet moyen avec un liseré clair : il doit se voir sur les sols sombres."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

PF = dict(o='#120e22', e='#1a1230', w='#ffffff', b='#5f56a0', bd='#3f376f', bl='#9288d6', c='#d9cff6', cd='#a99bd8', y='#ffd84a',
          m='#fff2b0', n='#ff8fae', k='#2a2352', kd='#1c173a', kl='#4a4190', t='#7ae0f0')


def ears(s, cx, y, dx, r, b, back=False):
    """oreilles rondes, posées bas sur les côtés"""
    for sd in (-1, 1):
        s.ell(cx + sd * dx, y + b, r, r, 'b', ('bd', 'bl'))
        if not back:
            s.ell(cx + sd * dx + .1 * sd, y + .5 + b, r * .5, r * .55, 'n', None, ol=False)


def face(s, y, xl, xr, b, h=3, angry=False):
    """grands yeux dorés à pupille fendue"""
    for x, inner in ((xl, 1), (xr, 0)):
        s.rect(x, y + b, x + 1, y + h - 1 + b, 'y', None, ol=False)
        s.px([(x + inner, yy + b) for yy in range(y + (0 if angry else 1), y + h)], 'e')
        s.px([(x + 1 - inner, y + b)], 'w')
    if angry:
        s.px([(xl - 1, y - 2 + b), (xl, y - 1 + b), (xl + 1, y - 1 + b), (xr, y - 1 + b), (xr + 1, y - 1 + b), (xr + 2, y - 2 + b)], 'o')


def star(s, x, y, col='m', big=False):
    s.px([(x, y)], col)
    if big:
        s.px([(x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)], col); s.px([(x, y)], 'w')


def tail(s, P, w, rings=()):
    s.line(P, 'b', ol=True, w=w)
    n = len(P)
    for i in rings:
        x, y = P[min(n - 1, i)]
        s.rect(int(x), int(y), int(x) + w - 1, int(y), 'k', None, ol=False)


# ---------------- Fossette ----------------
def g1(view, f):
    s = Spr(PF); b = bob(f); q = [0, 1, 0, -1][f]
    if view == 'side':
        tail(s, [(8, 22 + b), (4, 20 + b), (3, 15 + b), (5 + q * .5, 12 + b)], 2)
        star(s, 6 + (q > 0), 11 + b, 'm', True)
        for x, d in ((10, -q), (17, q)):
            s.rect(x + d, 24, x + 1 + d, 28, 'bd')
        s.ell(13, 22 + b, 6.6, 4.4, 'b', ('bd', 'bl'))
        s.ell(14, 24.6 + b, 4, 1.6, 'c', None, ol=False)
        for x, d in ((8, q), (15, -q)):
            s.rect(x + d, 24, x + 1 + d, 29, 'b', ('bd', None)); s.px([(x + d, 29), (x + 1 + d, 29)], 'c')
        s.ell(15.5, 8 + b, 3, 3, 'b', ('bd', 'bl'))
        s.ell(20.5, 14 + b, 7.4, 6.6, 'b', ('bd', 'bl'))
        s.ell(17, 8.4 + b, 3, 3, 'b', ('bd', 'bl')); s.ell(17.2, 9 + b, 1.5, 1.6, 'n', None, ol=False)
        s.ell(25.4, 16.6 + b, 2.9, 2.2, 'c', ('cd', None), ol=False); s.px([(27, 15 + b), (28, 15 + b)], 'n')
        s.rect(22, 12 + b, 23, 15 + b, 'y', None, ol=False); s.px([(23, 13 + b), (23, 14 + b), (23, 15 + b)], 'e'); s.px([(22, 12 + b)], 'w')
        s.px([(20, 17 + b), (21, 17 + b)], 'n')
        star(s, 23, 9 + b, 'm')
        s.px([(24, 9 + b), (23, 8 + b)], 'm')
    else:
        if view == 'front':
            tail(s, [(21, 25 + b), (26, 23 + b), (28, 18 + b), (26 + q * .5, 15 + b)], 2); star(s, 27, 14 + b, 'm', True)
        for sd in (-1, 1):
            x = 16 + sd * 4 - (1 if sd < 0 else 0)
            s.rect(x - (sd > 0), 25, x + (sd < 0), 29 - lift(f, sd), 'b', ('bd', None))
            if view == 'front':
                s.px([(x - (sd > 0), 29 - lift(f, sd)), (x + (sd < 0), 29 - lift(f, sd))], 'c')
        s.ell(16, 23 + b, 5.8, 4.8, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 24 + b, 3.2, 3.2, 'c', ('cd', None), ol=False)
        ears(s, 16, 7.6, 7, 3.3, b, view == 'back')
        s.ell(16, 13.6 + b, 8.8, 7, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 17.2 + b, 4, 2.4, 'c', ('cd', None), ol=False)
            s.px([(15, 15 + b), (16, 15 + b)], 'n'); s.px([(14, 18 + b), (15, 17 + b), (16, 17 + b), (17, 18 + b)], 'e')
            face(s, 11, 10, 20, b, 4)
            s.px([(9, 16 + b), (10, 16 + b), (21, 16 + b), (22, 16 + b)], 'n')
            s.px([(15, yy + b) for yy in range(7, 12)] + [(xx, 9 + b) for xx in range(13, 18)], 'm'); s.px([(15, 9 + b)], 'w')
        else:
            for x, y in ((12, 12), (19, 10), (16, 15), (21, 15)):
                star(s, x, y + b, 'bl')
            tail(s, [(16, 25 + b), (18, 21 + b), (22 + q, 19 + b), (24 + q, 16 + b)], 2); star(s, 25 + q, 15 + b, 'm', True)
    return s.outline()


# ---------------- Fossombre ----------------
def g2(view, f):
    s = Spr(PF); b = bob(f); q = swing(f)
    if view == 'side':
        tail(s, [(6, 19 + b), (2, 17 + b), (1, 11 + b), (3, 6 + b), (7 + q * .6, 4 + b)], 2, (1, 2, 3))
        star(s, 9 + (q > 0), 4 + b, 'm', True)
        for x, d in ((8, -q), (20, q)):
            s.rect(x + d, 21, x + 1 + d, 28, 'bd')
        s.ell(13.5, 18 + b, 9, 4.6, 'b', ('bd', 'bl'))
        s.ell(15, 20.8 + b, 6, 1.5, 'c', None, ol=False)
        for x in (8, 11, 14):
            s.line([(x, 14 + b), (x + 1, 17 + b)], 'k')
        for x, d in ((6, q), (18, -q)):
            s.rect(x + d, 20, x + 2 + d, 29, 'b', ('bd', None)); s.px([(x + d, 29), (x + 1 + d, 29), (x + 2 + d, 29)], 'c')
        s.ell(20, 6 + b, 2.6, 2.8, 'b', ('bd', 'bl'))
        s.ell(23, 11 + b, 5.8, 5, 'b', ('bd', 'bl'))
        s.ell(21.4, 6.2 + b, 2.6, 2.8, 'b', ('bd', 'bl')); s.ell(21.6, 6.8 + b, 1.2, 1.5, 'n', None, ol=False)
        s.ell(27.2, 13 + b, 2.9, 1.9, 'c', ('cd', None), ol=False); s.px([(29, 12 + b), (30, 12 + b)], 'n')
        s.rect(24, 9 + b, 25, 11 + b, 'y', None, ol=False); s.px([(25, 10 + b), (25, 11 + b)], 'e'); s.px([(24, 9 + b)], 'w'); s.px([(23, 8 + b), (24, 8 + b)], 'o')
        s.px([(26, 7 + b), (27, 8 + b), (26, 8 + b)], 'm')
    else:
        if view == 'front':
            tail(s, [(21, 24 + b), (27, 22 + b), (29, 15 + b), (27, 9 + b), (25 + q * .6, 7 + b)], 2, (1, 2, 3)); star(s, 25, 6 + b, 'm', True)
        for sd in (-1, 1):
            x0 = 11 if sd < 0 else 18
            s.rect(x0, 23, x0 + 2, 29 - lift(f, sd), 'b', ('bd', None))
            if view == 'front':
                s.px([(x0 + i, 29 - lift(f, sd)) for i in range(3)], 'c')
        s.ell(16, 20.6 + b, 6, 6.2, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 21.4 + b, 3.2, 4.6, 'c', ('cd', None), ol=False)
            for sd in (-1, 1):
                s.px([(16 + sd * 5 - (sd > 0), 19 + b), (16 + sd * 5 - (sd > 0), 22 + b), (16 + sd * 4 - (sd > 0), 22 + b)], 'k')
        ears(s, 16, 5.6, 5.8, 2.9, b, view == 'back')
        s.ell(16, 11 + b, 7.2, 5.6, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 14 + b, 3.6, 2, 'c', ('cd', None), ol=False)
            s.px([(15, 12 + b), (16, 12 + b)], 'n'); s.px([(14, 15 + b), (15, 14 + b), (16, 14 + b), (17, 15 + b)], 'e')
            face(s, 9, 11, 19, b, 3, True)
            s.px([(15, yy + b) for yy in range(5, 10)] + [(xx, 7 + b) for xx in range(13, 18)], 'm'); s.px([(15, 7 + b)], 'w')
        else:
            for y in (17, 20, 23):
                s.line([(13, y + b), (18, y + b)], 'k')
            tail(s, [(16, 25 + b), (20, 22 + b), (24, 17 + b), (25 + q, 11 + b)], 2, (1, 2)); star(s, 26 + q, 9 + b, 'm', True)
    return s.outline()


# ---------------- Nocturossa ----------------
def cloak(s, pts, b, stars):
    s.poly([(x, y + b) for x, y in pts], 'k', ('kd', 'kl'), sh=(.45, .5))
    for i, (x, y) in enumerate(stars):
        star(s, x, y + b, 'm' if i % 3 else 'w')


def moon(s, x, y):
    """croissant couché, pointes vers le haut"""
    s.px([(x - 2, y), (x + 3, y), (x - 2, y + 1), (x - 1, y + 1), (x + 2, y + 1), (x + 3, y + 1), (x - 1, y + 2), (x, y + 2), (x + 1, y + 2), (x + 2, y + 2)], 'm')


def g3(view, f):
    s = Spr(PF); b = bob(f); q = swing(f)
    if view == 'side':
        tail(s, [(5, 18 + b), (1, 15 + b), (1, 8 + b), (5, 4 + b), (9, 4 + b)], 2, (1, 2, 3))
        for i, (x, y) in enumerate(((11, 3), (13, 5), (12, 1), (15, 3))):
            star(s, x + (q if i % 2 else 0), y + b, 'm' if i % 2 else 't')
        for x, d in ((6, -q), (19, q)):
            s.rect(x + d, 20, x + 2 + d, 28, 'bd')
        s.ell(12.5, 17.5 + b, 9.6, 5, 'b', ('bd', 'bl'))
        for x, d in ((3, q), (16, -q)):
            s.rect(x + d, 19, x + 3 + d, 29, 'b', ('bd', None)); s.px([(x + i + d, 29) for i in range(4)], 'c')
        cloak(s, [(24, 9), (20, 7), (13, 10), (5, 12), (2, 17 + q * .5), (6, 17), (7, 20 + q * .5), (11, 17.5), (13, 21 - q * .5), (17, 18), (20, 22), (24, 17)], b, ((8, 14), (12, 13), (15, 16), (18, 11), (20, 15), (5, 15)))
        s.poly([(18.6, 7 + b), (18.6, 1.4 + b), (22.4, 4.6 + b)], 'b', ('bd', 'bl'))
        s.ell(23.6, 9.4 + b, 5.6, 4.8, 'b', ('bd', 'bl'))
        s.poly([(20.4, 6.4 + b), (21, .6 + b), (24.6, 4.8 + b)], 'b', ('bd', 'bl')); s.px([(21, 3 + b), (22, 4 + b), (21, 4 + b)], 'n')
        s.ell(28, 11.6 + b, 2.8, 1.8, 'c', ('cd', None), ol=False); s.px([(29, 10 + b), (30, 10 + b)], 'n'); s.px([(27, 13 + b)], 'w')
        s.rect(24, 8 + b, 26, 9 + b, 'y', None, ol=False); s.px([(26, 8 + b), (26, 9 + b)], 'e'); s.px([(23, 7 + b), (24, 7 + b), (25, 7 + b)], 'o')
        s.px([(25, 5 + b), (26, 5 + b), (27, 6 + b), (27, 7 + b)], 'm')
    else:
        if view == 'front':
            tail(s, [(22, 24 + b), (28, 22 + b), (30, 14 + b), (28, 7 + b)], 2, (1, 2)); star(s, 28, 4 + b, 't'); star(s, 26 + (q > 0), 3 + b, 'm'); star(s, 29, 2 + b, 'm')
            cloak(s, [(7, 9), (25, 9), (27, 17), (26, 26 + q * .5), (23, 23), (20, 27), (12, 27), (9, 23), (6, 26 - q * .5), (5, 17)], b, ((7, 19), (8, 23), (24, 20), (25, 23)))
        for sd in (-1, 1):
            x0 = 10 if sd < 0 else 18
            s.rect(x0, 22, x0 + 3, 29 - lift(f, sd), 'b', ('bd', None))
            if view == 'front':
                s.px([(x0 + i, 29 - lift(f, sd)) for i in range(4)], 'c')
        s.ell(16, 19.6 + b, 6.2, 6.2, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 20.6 + b, 3.4, 4.6, 'c', ('cd', None), ol=False)
            # col de la cape
            s.poly([(8, 13 + b), (24, 13 + b), (21, 18 + b), (16, 20.4 + b), (11, 18 + b)], 'k', ('kd', 'kl')); star(s, 12, 16 + b, 'm'); star(s, 19, 16 + b, 'w'); star(s, 16, 18 + b, 'm')
        for sd in (-1, 1):
            s.poly([(16 + sd * 3, 6 + b), (16 + sd * 7.4, .4 + b), (16 + sd * 8, 7.6 + b)], 'b', ('bd', 'bl'))
            if view == 'front':
                s.px([(16 + sd * 6 - (sd > 0), 4 + b), (16 + sd * 6 - (sd > 0), 5 + b), (16 + sd * 7 - (sd > 0), 4 + b)], 'n')
        s.ell(16, 9.6 + b, 7.4, 5.6, 'b', ('bd', 'bl'))
        if view == 'front':
            s.ell(16, 12.6 + b, 3.8, 2, 'c', ('cd', None), ol=False)
            s.px([(15, 11 + b), (16, 11 + b)], 'n'); s.px([(14, 13 + b), (15, 13 + b), (16, 13 + b), (17, 13 + b)], 'e'); s.px([(14, 14 + b), (17, 14 + b)], 'w')
            for x, i in ((10, 2), (19, 0)):
                s.rect(x, 8 + b, x + 2, 9 + b, 'y', None, ol=False); s.px([(x + i, 8 + b), (x + i, 9 + b)], 'e'); s.px([(x + 2 - i, 8 + b)], 'w')
            s.px([(9, 6 + b), (10, 7 + b), (11, 7 + b), (12, 7 + b), (19, 7 + b), (20, 7 + b), (21, 7 + b), (22, 6 + b)], 'o')
            moon(s, 15, 4 + b)
        else:
            cloak(s, [(9, 12), (23, 12), (26, 19), (25, 26 + q * .5), (22, 23.5), (19, 27), (16, 24), (13, 27), (10, 23.5), (7, 26 - q * .5), (6, 19)], b, ((11, 16), (15, 15), (20, 17), (13, 20), (18, 21), (22, 21), (9, 21)))
            tail(s, [(16, 25 + b), (22, 24 + b), (28, 19 + b), (29, 11 + b)], 2, (1, 2)); star(s, 29, 8 + b, 't'); star(s, 27 + (q > 0), 7 + b, 'm'); star(s, 30, 5 + b, 'm')
    return s.outline()


NOMS = {'fossette': (g1, PF), 'fossombre': (g2, PF), 'nocturossa': (g3, PF)}

if __name__ == '__main__':
    import sys
    from planche import sheet
    E = []
    for n, (fn, P) in NOMS.items():
        E.append((n, list(P.values()), {v: [fn(v, f).data() for f in range(4)] for v in ('front', 'side', 'back')}))
    sheet(E, sys.argv[1] if len(sys.argv) > 1 else '/tmp/planche.png', 8); sheet(E, '/tmp/planche_f.png', 4, True)
