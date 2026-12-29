"""Capture Donjon — outils/geants2.py : les sept autres boss géants de la route 2 (à valider, pas encore dans le jeu)."""
import math
from grand import Big, W, H, XX, YY, np
from geants import S4, dizzy, rivet

cos, sin, pi = math.cos, math.sin, math.pi


def cross(s, x, y, r, col):
    s.seg([(x - r, y - r), (x + r, y + r)], col); s.seg([(x + r, y - r), (x - r, y + r)], col)


def flame(s, x, y, r, f, i=0, cols=('#1e6ab8', '#3ac8e8', '#c8fbff'), core='#ff8a4a', ol=True):
    """feu follet : goutte qui danse"""
    w = S4(f + i) * r * .3
    for k, c in enumerate(cols):
        q = r * (1 - k * .28); s.poly([(x - q, y + r * .3 * k * .5), (x - q * .7, y - q * .8), (x + w * (1 - k * .2), y - q * 2.3), (x + q * .7, y - q * .7), (x + q, y + r * .3 * k * .5), (x + q * .6, y + q * .8), (x - q * .6, y + q * .8)], c, ol=ol and k == 0)
    if core:
        s.ell(x, y + r * .1, r * .3, r * .36, core, ol=False)


def butte(s, h, ramp, f, grains):
    """tas de sable ou de terre au bord du bas, d'un seul tenant"""
    P = [(0, 73)] + [(x, 72 - h * sin(x / 80 * pi) ** .6 + sin(x * .9 + f * 1.57) * .9 + sin(x * .37) * 1.3) for x in range(0, 81, 2)] + [(80, 73)]
    M = s.poly(P, ramp, bias=.06)
    for i in range(int(h * 7)):
        x, y = (i * 37 + f * 3) % 80, 72 - (i * 13) % max(3, int(h)); s.px([(x, y), (x + 1, y)], grains[i % len(grains)], M)


# ===================== ANNELOSS =====================
OB = ['#4e4038', '#7c6a56', '#ab9470', '#cdba92', '#e6d8b8', '#fff4dc', '#ffffff']
OR = ['#2c2628', '#453b3e', '#635658', '#80706c', '#a4958c']
OC = ['#5e2418', '#94402a', '#c86a4a', '#ee9a6c']


def vert(s, x, y, r, a, i, b=0):
    """une vertèbre : disque d'os, épine, pierre incrustée"""
    s.poly([(x + cos(a) * r * 1.7, y + sin(a) * r * 1.7), (x + cos(a + 1) * r * .8, y + sin(a + 1) * r * .8), (x + cos(a - 1) * r * .8, y + sin(a - 1) * r * .8)], OC if i % 3 == 0 else OB[1:5])
    s.ell(x, y, r, r * .86, OR if i % 4 == 3 else OB, bias=b); s.ell(x + r * .1, y + r * .1, r * .34, r * .3, OR[1], ol=False)


def anneloss(pose, f):
    s = Big('#1c1418'); br = S4(f); ko = pose == 'brise'; op = {'repos': .15, 'serre': .3, 'crache': 1, 'brise': .35}[pose]; b = br * .7; hy = b + (13 if ko else -2 if pose == 'crache' else 0); k = .93 if pose == 'serre' else 1
    # anneau arrière, puis queue
    for i in range(13):
        a = pi + pi * i / 12; vert(s, 40 + cos(a) * 29 * k, 48 + sin(a) * 15 + S4(f + i) * .4, 5.2, a, i, -.14)
    for i in range(6):   # bout de la queue dressé
        vert(s, 70 - i * 0.6 + S4(f) * i * .2, 42 - i * 5.4 + b, 4.2 - i * .5, 0, i + 1)
    if not ko:   # cou
        for i in range(5):
            vert(s, 40 + sin(i * .9 + f * .4) * 3, 52 - i * 4 + b, 7, -pi / 2, i + 2, -.05)
    if ko:
        skull(s, pose, f, hy, op)
    for i in range(14):   # anneau avant
        a = pi - pi * i / 13; vert(s, 40 + cos(a) * 29.6 * k, 49 + sin(a) * 14 + S4(f + i + 1) * .4, 6.2, a if abs(cos(a)) > .5 else pi / 2, i)
    if not ko:
        skull(s, pose, f, hy, op)
    else:
        dizzy(s, 40, 16, 15, f)
    return s.outline()


def skull(s, pose, f, hy, op):
    ko = pose == 'brise'; jy = 34 + hy + op * 11
    s.poly([(24, jy - 5), (56, jy - 5), (52, jy + 5), (45, jy + 8), (35, jy + 8), (28, jy + 5)], OB, bias=-.12)   # mâchoire
    M = s.poly([(26, 26 + hy), (54, 26 + hy), (52, jy + 2), (46, jy + 4), (34, jy + 4), (28, jy + 2)], '#1a0e14')
    if op > .6:
        s.ell(40, 35 + hy, 7, 6 + f % 2, ['#1e9a80', '#4af0c0', '#e0fff4'], ol=False, clip=M)
    for x in (30, 35, 45, 50):
        s.poly([(x - 1.7, jy + 3), (x + 1.7, jy + 3), (x, jy - 3)], '#fff4dc')
    for sd in (-1, 1):   # cornes
        s.tube([(40 + sd * 13, 16 + hy), (40 + sd * 20, 9 + hy), (40 + sd * 22, 2 + hy)], 3.6, .9, OC); s.tube([(40 + sd * 18, 20 + hy), (40 + sd * 26, 17 + hy), (40 + sd * 30, 12 + hy)], 2.8, .8, OC)
    s.poly([(27, 11 + hy), (40, 7 + hy), (53, 11 + hy), (61, 21 + hy), (58, 29 + hy), (50, 33 + hy), (48, 37 + hy), (32, 37 + hy), (30, 33 + hy), (22, 29 + hy), (19, 21 + hy)], OB, bias=.06)
    s.seg([(40, 8 + hy), (39, 13 + hy), (41, 17 + hy)], OB[2]); s.seg([(50, 11 + hy), (47, 15 + hy), (50, 18 + hy)], OB[1]); s.ell(29, 14 + hy, 2.4, 1.8, OR, ol=False)
    for sd in (-1, 1):   # orbites en amande
        s.poly([(40 + sd * 5, 24 + hy), (40 + sd * 15, 17 + hy), (40 + sd * 18, 22 + hy), (40 + sd * 13, 27.6 + hy), (40 + sd * 7, 27.6 + hy)], '#1c1418')
        if ko:
            cross(s, 40 + sd * 12, 23 + hy, 2, '#1e9a80')
        else:
            r = 3.4 if pose != 'repos' else 2.6; s.ell(40 + sd * 12, 23 + hy, r, r, ['#1e9a80', '#4af0c0', '#c8fff0'], ol=False); s.ell(40 + sd * 11.4, 23 + hy, .9, 2.2, '#0c2c24', ol=False)
        s.poly([(40 + sd * 1.6, 30 + hy), (40 + sd * 3.4, 28.6 + hy), (40 + sd * 4, 32 + hy)], '#1c1418', ol=False)
    for sd in (-1, 1):   # crochets
        s.tube([(40 + sd * 8, 36 + hy), (40 + sd * 8.6, 41 + hy), (40 + sd * 7.4, 46 + hy)], 2.2, .5, ['#cdba92', '#fff4dc', '#ffffff']); s.poly([(40 + sd * 2, 36.5 + hy), (40 + sd * 5, 36.5 + hy), (40 + sd * 3.4, 40 + hy)], '#fff4dc')
    if ko:
        s.seg([(40, 8 + hy), (36, 14 + hy), (39, 19 + hy), (35, 24 + hy)], '#1c1418')


# ===================== FOLLAIGRETTE =====================
AB = ['#4a4e80', '#6a72a8', '#8892c0', '#aab6dc', '#c8d2ec', '#e6ecfa', '#ffffff']
AG = ['#2a2a3c', '#3c3e54', '#54586e', '#70748a', '#8c90a4', '#a8acbc']
AK = ['#28243e', '#4a4470', '#6e6898']


def follaigrette(pose, f):
    et = pose == 'eteint'; R = AG if et else AB; s = Big('#1a1a34'); br = S4(f); up = {'repos': 0, 'feux': 1, 'souffle': .45, 'eteint': -.55}[pose]; b = br * .7 + (3 if et else 0); hx = 0 if not et else 5; hy = b + (12 if et else 2 if pose == 'souffle' else 0)
    for sd in (-1, 1):   # traîne et pattes
        for k in range(3):
            if not et:
                flame(s, 40 + sd * (3 + k * 4), 58 + k - 0 + b * .4, 3, f, k + sd, core=None)
        s.tube([(40 + sd * 4, 54), (40 + sd * 5, 62), (40 + sd * 4.4, 68)], 1.4, 1.1, AK, bias=.2); s.seg([(40 + sd * 4 - 4, 69), (40 + sd * 4 + 4, 69)], AK[2]); s.seg([(40 + sd * 4 - 4, 70), (40 + sd * 4 + 4, 70)], AK[0])
    for sd in (-1, 1):   # ailes : cinq grandes rémiges
        sx, sy = 40 + sd * 8, 38 + b
        for k in range(6):
            a = -.15 + k * .3 - up * 1.05 + S4(f) * .05 * (1 if not et else 0); L_ = 29 - abs(k - 1.6) * 2.2; ex, ey = sx + sd * cos(a) * L_, sy + sin(a) * L_
            ey = min(67, max(3, ey)); s.tube([(sx, sy), (sx + sd * cos(a - .12) * L_ * .55, sy + sin(a - .12) * L_ * .55), (ex, ey)], 4, 2.4, R, bias=-.12 + k * .02)
            if not et:
                s.tube([(sx + sd * cos(a) * L_ * .84, sy + sin(a) * L_ * .84), (ex, ey)], 2.2, 1.6, ['#1e6ab8', '#3ac8e8', '#a8f4ff'], ol=False, bias=.1)
        s.tube([(sx - sd * 2, sy), (sx + sd * cos(-up) * 13, sy - sin(up) * 13 + 1)], 5.4, 3.4, R, bias=.08)
    s.ell(40, 46 + b, 11.4, 12.4, R, bias=.02)
    for k, (x, y) in enumerate(((35, 48), (40, 50), (45, 48), (37, 53), (43, 53), (40, 56))):
        s.seg([(x - 2, y + b), (x, y + 2 + b), (x + 2, y + b)], R[2])
    # cou en S
    s.tube([(40, 40 + b), (44, 34 + b * .9), (41, 27 + hy * .8), (37 + hx, 22 + hy), (40 + hx, 15 + hy)], 5, 3.5, R, bias=.06)
    # aigrette de flammes
    if not et:
        for k, (dx, r) in enumerate(((-9, 2.8), (-4.6, 3.6), (0, 4.4), (4.6, 3.6), (9, 2.8))):
            flame(s, 40 + dx, 10 + abs(dx) * .5 + hy, r * (1.15 if pose == 'feux' else 1), f, k, core=None)
    else:
        for sd in (-1, 1):
            s.tube([(40 + hx + sd * 3, 10 + hy), (40 + hx + sd * 9, 13 + hy), (40 + hx + sd * 11, 20 + hy)], 1.8, .8, AG)
    X = 40 + hx; s.ell(X, 15 + hy, 8.6, 7.4, R, bias=.05)
    for sd in (-1, 1):   # masque et yeux
        s.poly([(X + sd * 1.4, 17 + hy), (X + sd * 3, 13 + hy), (X + sd * 9, 10.6 + hy), (X + sd * 6, 17 + hy)], AK, ol=False, bias=-.2)
        if et:
            s.seg([(X + sd * 3, 15 + hy), (X + sd * 6, 14 + hy)], '#a8acbc')
        else:
            s.ell(X + sd * 4.6, 14.4 + hy, 1.8, 1.7, '#ff8a4a', ol=False); s.px([(X + sd * 4.4, 14 + hy)], '#fff4c0')
    g = 5 if pose == 'souffle' else 0; Y = ['#7a4418', '#c07a2a', '#ffc04a', '#ffe49a'] if not et else ['#4a4038', '#6e6050', '#94846a', '#b0a088']
    if g:
        s.poly([(X - 3, 19 + hy), (X + 3, 19 + hy), (X + 1, 32 + hy), (X - 1, 32 + hy)], Y, bias=-.15); s.ell(X, 23 + hy, 2.6, 4, ['#1e6ab8', '#3ac8e8', '#ffffff'], ol=False)
        s.poly([(X - 3.6, 17 + hy), (X + 3.6, 17 + hy), (X + 1.6, 22 + hy), (X - 1.6, 22 + hy)], Y, bias=.1)
    else:
        s.poly([(X - 3.4, 17 + hy), (X + 3.4, 17 + hy), (X + .7, 33 + hy), (X - .7, 33 + hy)], Y, bias=.06); s.seg([(X, 19 + hy), (X, 29 + hy)], Y[1])
    if et:
        for k in range(5):
            s.ell(14 + k * 13, 12 + (k * 7 + f * 2) % 9, 1.8, 1.4, ['#54586e', '#8c90a4'], ol=False)
    elif pose == 'feux':
        for sd in (-1, 1):
            s.seg([(40 + sd * 3, 40 + b), (40 + sd * 3, 43 + b)], '#c8fbff')
        flame(s, 40, 46 + b, 4, f, 1, ol=False)
    return s.outline()


# ===================== GIVRECORNE =====================
RB = ['#3a2620', '#5a3c30', '#7c5844', '#a07a5c', '#c09a78', '#dcbe9a']
RI = ['#1e5a9c', '#3a8cd0', '#6ec4f0', '#aeeaff', '#ecfcff']
RR = ['#5e1420', '#94202c', '#cc3a3c', '#f07058']
RG = ['#2c2424', '#46393a', '#645254', '#867274']


def tufts(s, x0, x1, y, n, h, ramp, f=0, b=0):
    for i in range(n):
        x = x0 + (x1 - x0) * i / (n - 1); s.poly([(x - 3, y), (x + 3, y), (x + sin(i * 2.3 + f * .8), y + h * (1 if i % 2 else .7))], ramp, bias=b, ol=False)


def givrecorne(pose, f):
    s = Big('#1c1214'); br = S4(f); ko = pose == 'sonne'; low = {'repos': 0, 'gratte': 7, 'charge': 12, 'sonne': 9}[pose]; b = br * .7; hy = b + low; run = pose == 'charge'
    for sd in (-1, 1):   # pattes
        up = 5 if (run and (f % 2 == (sd > 0))) or (pose == 'gratte' and sd > 0 and f % 2) else 0
        s.tube([(40 + sd * 19, 46), (40 + sd * 20, 62 - up)], 8, 7.4, RB, bias=-.12); s.poly([(40 + sd * 20 - 7.6, 54 - up), (40 + sd * 20 + 7.6, 54 - up), (40 + sd * 20 + 7.6, 58 - up), (40 + sd * 20 - 7.6, 58 - up)], RR)
        s.ell(40 + sd * 20, 65.6 - up, 8.6, 4.6, RG, bias=.05)
        for t in (-5, 0, 5):
            s.ell(40 + sd * 20 + t, 67.4 - up, 2.3, 2.2, ['#a49890', '#e0d8cc', '#ffffff'])
    s.ell(40, 37 + b * .6, 29, 22, RB, bias=-.04)
    for i in range(7):   # glaçons du dos
        x = 40 + (i - 3) * 8; h = 12 - abs(i - 3) * 2; y = 17 + abs(i - 3) ** 2 * .9 + b; s.poly([(x - 3.6, y + 3), (x + (i - 3) * 1.3, y - h), (x + 3.6, y + 3)], RI)
    tufts(s, 16, 64, 53 + b * .6, 11, 8, RB, f, -.05)
    for sd in (-1, 1):   # épaules givrées
        s.ell(40 + sd * 24, 33 + b, 9.6, 11, RB, bias=.02)
        for k, (dx, dy, L_) in enumerate(((3, -7, 9), (8, -2, 9), (9, 5, 7))):
            X, Y = 40 + sd * (24 + dx * .7), 33 + dy + b; s.poly([(X - 2.6, Y + 2), (X + sd * L_, Y - 5), (X + 2.6, Y + 3)], RI)
    s.tube([(20, 25 + b), (40, 40 + b), (60, 47 + b)], 2.4, 2.4, RR, ol=True)   # ceinture en écharpe
    for sd in (-1, 1):   # oreilles
        s.poly([(40 + sd * 9, 17 + hy), (40 + sd * 15, 7 + hy + br * .5), (40 + sd * 18, 18 + hy)], RB); s.poly([(40 + sd * 11.6, 16 + hy), (40 + sd * 14.6, 10.6 + hy), (40 + sd * 15.6, 17 + hy)], RB[0], ol=False)
    s.ell(40, 26 + hy, 18, 14, RB, bias=.04); tufts(s, 28, 52, 14 + hy, 6, 4, RB, f, .1)
    s.poly([(22, 17 + hy), (58, 17 + hy), (58, 20.6 + hy), (22, 20.6 + hy)], RR, clip=s.mell(40, 26 + hy, 19, 15)[0])
    s.tube([(57, 19 + hy), (63, 22 + hy + br), (67, 28 + hy - br)], 2, 1, RR)
    s.ell(40, 37 + hy, 14, 9.4, RB, bias=.12)   # mufle
    for sd in (-1, 1):
        s.ell(40 + sd * 8, 38 + hy, 2.2, 1.7, RB[0], ol=False)
        ex, ey = 40 + sd * 11, 26 + hy; s.ell(ex, ey, 3.8, 3, RB[0], ol=False)
        if ko:
            cross(s, ex, ey, 2, '#aeeaff')
        else:
            s.ell(ex, ey + .4, 2.8, 2, '#ffffff' if run else '#aeeaff', ol=False); s.ell(ex - sd * .5, ey + .5, 1, 1.6, '#12305c', ol=False); s.poly([(ex - sd * 5, ey), (ex + sd * 5, ey - 3.4), (ex + sd * 5, ey - 6), (ex - sd * 5, ey - 3)], RB, bias=.08)
        if pose == 'gratte' or run:   # souffle de buée
            for i in range(3):
                s.ell(40 + sd * (13 + i * 5 + f % 2), 41 + hy + i * 1.4, 3 - i * .6, 2.2 - i * .4, ['#9cc8e0', '#ffffff'], ol=False)
    s.seg([(32, 44 + hy), (36, 45 + hy), (44, 45 + hy), (48, 44 + hy)], RB[0])
    # la corne de glace
    if ko:
        s.poly([(33, 35 + hy), (34.6, 23 + hy), (38, 19 + hy), (40, 23 + hy), (43, 18 + hy), (46, 25 + hy), (47, 35 + hy)], RI); s.seg([(38, 20 + hy), (40, 27 + hy), (37, 33 + hy)], '#1e5a9c'); s.poly([(62, 60), (70, 51), (72, 62)], RI)
        dizzy(s, 40, 12, 16, f)
    else:
        L_ = 34 if not run else 30; s.poly([(32, 36 + hy), (34.6, 22 + hy), (39.4, 36 + hy - L_), (42, 24 + hy), (48, 36 + hy)], RI, bias=.05); s.seg([(37, 32 + hy), (39, 14 + hy)], '#ffffff'); s.seg([(43, 34 + hy), (41, 20 + hy)], '#3a8cd0'); s.poly([(35, 40 + hy), (40, 31.6 + hy), (45, 40 + hy)], RI, bias=.05)
        if f == 1:
            s.px([(39, 10 + hy), (38, 11 + hy), (40, 11 + hy), (39, 12 + hy)], '#ffffff')
    return s.outline()


# ===================== TISSERUINE =====================
TB = ['#2c1a3e', '#4c3264', '#643e7e', '#7c5494', '#9a70b2', '#b88ed0', '#dab8ee']
TQ = ['#34303e', '#4e485a', '#6c6678', '#8c8698', '#aeaab8', '#ccc8d2']
TS = ['#4c5470', '#7c86a0', '#a4aec4', '#ccd4e4', '#ffffff']
TO = ['#6a4418', '#a8742a', '#d8a24a', '#f8d488']
FIL = '#ffd9f0'


def tisseruine(pose, f):
    s = Big('#160e20'); br = S4(f); ko = pose == 'nouee'; b = br * .7 + (4 if ko else 0); hy = b
    op = {'repos': .35 + .1 * br, 'tisse': .5, 'coupe': .22 if f % 2 else .82, 'nouee': .1}[pose]
    # queue-ciseaux dressée derrière la tête
    for k in range(5):
        s.ell(40 + sin(k * .8) * 4, 44 - k * 5 + b, 7 - k * .5, 4.6, TB, bias=-.14)
    cy = 24 + b - (4 if pose == 'coupe' else 0)
    for sd in (-1, 1):
        a = .2 + op * .72; B_ = lambda r, da=0: (40 + sd * sin(a + da) * r, cy - cos(a + da) * r)
        s.poly([(40 - sd * 1.6, cy + 2), B_(9, .3), B_(17, .24), B_(22, .02), B_(22.6, -.1), B_(17, -.02), B_(8, -.12)], TS, bias=-.02); s.seg([B_(8, .02), B_(16, .08), B_(20, -.02)], '#ffffff')
    s.ell(40, cy + 1, 3, 3, TO)
    for sd in (-1, 1):   # pattes
        for k, (y, w) in enumerate(((50, 17), (55, 11))):
            s.tube([(40 + sd * 7, y), (40 + sd * w, y + 1), (40 + sd * (w + 3), 68 - (2 if (f + k) % 4 == (1 if sd > 0 else 3) else 0))], 2.6, 1.6, TB, bias=-.1)
    s.ell(40, 56 + b * .4, 12, 11.4, TB, bias=-.03)
    for y in (53, 58, 63):
        s.seg([(31, y + b * .4), (40, y + 2 + b * .4), (49, y + b * .4)], TB[1])
    # manteau de ruines : blocs cousus
    for sd in (-1, 1):
        for k, (dx, dy, w, h) in enumerate(((17, 38, 7, 6), (21, 46, 6, 6), (12, 45, 6, 5.4), (17, 54, 6, 5.4), (24, 55, 4.6, 5))):
            X, Y = 40 + sd * dx, dy + b * .7; s.poly([(X - w, Y - h + (k % 2)), (X + w * .9, Y - h), (X + w, Y + h * .8), (X - w * .8, Y + h)], TQ, bias=.06 - k * .03)
            if k in (0, 3):
                s.seg([(X - 3, Y - 2), (X, Y), (X - 1, Y + 3)], TQ[0])
            if k == 1:
                s.ell(X, Y, 2.4, 2.4, TQ[1], ol=False); s.ell(X, Y, 1.2, 1.2, TQ[4], ol=False)
        for k in range(6):   # points de couture
            y = 34 + k * 5 + b * .7; s.seg([(40 + sd * 14.6, y), (40 + sd * 17, y + 1.6)], FIL)
    s.ell(40, 40 + b, 9, 8, TB); s.poly([(35, 37 + b), (45, 37 + b), (43, 43 + b), (37, 43 + b)], TO); s.ell(40, 40 + b, 1.6, 1.8, '#ff5a6a', ol=False)
    # bras : aiguille et bobine
    ra = {'repos': 0, 'tisse': 1, 'coupe': .5, 'nouee': -.7}[pose]
    for sd in (-1, 1):
        hx, hy2 = 40 + sd * (27 + ra * 4), 40 - ra * 15 + b + br * sd; s.tube([(40 + sd * 9, 38 + b), (40 + sd * 20, 42 + b - ra * 4), (hx, hy2)], 3, 2.2, TB, bias=.06); s.ell(hx, hy2, 2.9, 2.9, TB, bias=.12)
        if sd > 0:
            s.tube([(hx + 1, hy2 + 13), (hx + 2, max(2, hy2 - 17))], 1.5, .6, TS, bias=.1); s.px([(hx + 1, hy2 + 11), (hx + 1, hy2 + 10)], '#160e20')
        else:
            s.poly([(hx - 5, hy2 - 5), (hx + 4, hy2 - 5), (hx + 4, hy2 + 5), (hx - 5, hy2 + 5)], TO); s.poly([(hx - 4, hy2 - 3), (hx + 3, hy2 - 3), (hx + 3, hy2 + 3), (hx - 4, hy2 + 3)], ['#c890b4', '#ffd9f0', '#ffffff'], ol=False); [s.seg([(hx - 4, hy2 + q), (hx + 2, hy2 + q)], '#c890b4') for q in (-2, 0, 2)]
        if pose == 'tisse':
            s.seg([(hx, hy2), (40 + sd * 14, 30 + b), (40, 34 + b), (40 - sd * 8, 46 + b)], FIL)
    # tête
    Y = 28 + hy
    for sd in (-1, 1):
        s.tube([(40 + sd * 7, Y - 7), (40 + sd * 17, Y - 14), (40 + sd * 26, Y - 13 + br), (40 + sd * 29, Y - 7 + br)], 1.6, .8, TB, bias=.2)
        s.poly([(40 + sd * 4, Y + 8), (40 + sd * 9, Y + 9), (40 + sd * 4, Y + 14)], TS)
    s.ell(40, Y, 14, 11, TB, bias=.05); s.seg([(40, Y - 10), (40, Y - 4)], TB[2]); s.poly([(35, Y + 6), (45, Y + 6), (43, Y + 10), (37, Y + 10)], TB[1:4], ol=False)
    for sd in (-1, 1):
        ex, ey = 40 + sd * 7, Y + .4; s.ell(ex, ey, 4.8, 4.8, '#160e20', ol=False)
        if ko:
            for i in range(20):
                r = i * .2; a = i * .6 + f * .8 * sd; s.px([(ex + cos(a) * r, ey + sin(a) * r)], '#ff9aa8')
        else:
            s.ell(ex, ey, 4, 4, ['#94203a', '#d83a56', '#ff5a6a', '#ffa0a4']); s.ell(ex - sd, ey + .6, 1, 2.4, '#30081c', ol=False); s.px([(ex - 2, ey - 2), (ex - 1, ey - 2)], '#ffffff'); s.poly([(ex - sd * 5, ey - .6), (ex + sd * 6, ey - 4), (ex + sd * 5, ey - 6), (ex - sd * 5, ey - 4)], TB, bias=.1)
    s.seg([(48, Y - 9), (52, Y - 5)], FIL); s.px([(48, Y - 6), (51, Y - 9)], FIL)
    if ko:   # prise dans ses propres fils
        for i in range(9):
            y = 24 + i * 4.6 + b; w = 15 + 9 * sin(i * .42); s.seg([(40 - w, y + (3 if i % 2 else -2)), (40, y + 1), (40 + w, y + (-3 if i % 2 else 2))], FIL if i % 2 else '#ffffff')
        dizzy(s, 40, 9, 12, f)
    return s.outline()


# ===================== CARILLONDE =====================
CB = ['#4a2a10', '#7a4a16', '#a86e22', '#d09434', '#eebc54', '#ffe08c', '#fffbe0']
CK = ['#1c1620', '#302832', '#4a3e4c', '#685a6a', '#8c7e8e']
CW = ['#2e6eac', '#5aa4d8', '#8ed0f4', '#c4eeff', '#ffffff']


def bolt(s, P, seed=0, col='#fff36a'):
    Q = [P[0]]
    for i in range(1, 6):
        t = i / 6; Q.append((P[0][0] + (P[1][0] - P[0][0]) * t + ((i * 5 + seed * 3) % 5 - 2) * 1.3, P[0][1] + (P[1][1] - P[0][1]) * t + ((i * 3 + seed * 7) % 5 - 2) * 1.3))
    Q.append(P[1]); s.seg([(x + 1, y) for x, y in Q], '#d0942a'); s.seg(Q, col)


def carillonde(pose, f):
    s = Big('#1a1014'); br = S4(f); ko = pose == 'felee'; so = pose == 'sonne'; vi = pose == 'vibre'; b = br * .9 + (4 if ko else -1); sw = (6, 0, -6, 0)[f] if so else 0
    for sd in (-1, 1):   # deux paires d'ailes
        for k, (a, L_, w) in enumerate(((-.5, 34, 7.4), (.12, 30, 6.4))):
            a += (.75 if ko else 0) + (S4(f * 2 + 1 + k) * .16 if vi else br * .05) - (.12 if so else 0); x0, y0 = 40 + sd * 8, 27 + b; x1, y1 = x0 + sd * cos(a) * L_, y0 + sin(a) * L_
            n = (-sin(a) * sd, cos(a)); P = [(x0, y0 - 2), ((x0 + x1) / 2 - abs(n[0]) * 0 + n[0] * -w * .8, (y0 + y1) / 2 - n[1] * w), (x1, y1 - w * .5), (x1 + sd * 2, y1 + 1), (x1 - sd * 3, y1 + w * .7), ((x0 + x1) / 2 + n[0] * w * .8, (y0 + y1) / 2 + n[1] * w), (x0, y0 + 3)]
            M = s.poly(P, CW if k == 0 else CW[:4], bias=.02)
            for t in (-.5, .1, .6):
                s.seg([(x0, y0), ((x0 + x1) / 2 + n[0] * w * t, (y0 + y1) / 2 + n[1] * w * t), (x1, y1 + t * 3)], '#3a7cb8', M)
    # cloche
    cx = 40 + sw * .5; T = 34 + b; Bm = 62 + b * .7
    P = [(33, T), (47, T), (51 + sw * .2, T + 5), (53 + sw * .5, T + 15), (59 + sw, Bm - 3), (61 + sw, Bm), (19 + sw, Bm), (21 + sw, Bm - 3), (27 + sw * .5, T + 15), (29 + sw * .2, T + 5)]
    s.ell(40 + sw * 1.5, Bm + 3, 4, 3.6, CB[:5]); M = s.poly(P, CB, bias=.04)
    for y, c in ((T + 7, CB[1]), (T + 8, CB[5]), (Bm - 8, CB[1]), (Bm - 7, CB[5]), (Bm - 2, CB[2])):
        s.seg([(10, y), (70, y)], c, M)
    X, Y = 40 + sw * .6, T + 14; Z = [(X + 2, Y - 5), (X - 3, Y + 1), (X, Y + 1), (X - 2, Y + 6), (X + 4, Y - 1), (X + 1, Y - 1)]; s.poly(Z, '#fff8c0' if not ko else CB[1], ol=False)
    for k in (-1, 1):
        s.ell(X + k * 9, Y + 1, 1.8, 2.2, CB[2:], ol=False)
    if ko:
        s.seg([(52, Bm), (48, Bm - 7), (51, Bm - 12), (46, Bm - 18), (48, T + 4)], '#1a1014', M); s.seg([(48, Bm - 7), (44, Bm - 9)], '#1a1014', M); s.seg([(53, Bm), (49, Bm - 7), (52, Bm - 12)], '#1a1014', M)
    for sd in (-1, 1):   # pattes
        s.tube([(40 + sd * 8, 31 + b), (40 + sd * 15, 36 + b), (40 + sd * 12, 43 + b)], 1.9, 1.2, CK, bias=.1)
    s.ell(40, 30 + b, 10.4, 6.6, CK, bias=.05); s.seg([(33, 31 + b), (37, 33 + b), (43, 33 + b), (47, 31 + b)], CB[4])
    # tête large de cigale, couronne de bronze
    hy = b
    for sd in (-1, 1):
        s.tube([(40 + sd * 4, 12 + hy), (40 + sd * 9, 5 + hy), (40 + sd * 14, 4 + hy + br)], 1.4, .8, CK, bias=.2); s.ell(40 + sd * 14, 4 + hy + br, 2, 2, ['#d0942a', '#fff36a', '#ffffff'])
    s.poly([(25, 17 + hy), (32, 12 + hy), (48, 12 + hy), (55, 17 + hy), (53, 24 + hy), (46, 29 + hy), (34, 29 + hy), (27, 24 + hy)], CK, bias=.08)
    s.poly([(31, 14 + hy), (32, 8 + hy), (36, 11.6 + hy), (40, 6 + hy), (44, 11.6 + hy), (48, 8 + hy), (49, 14 + hy)], CB, bias=.1); s.ell(40, 12 + hy, 1.6, 1.6, '#ff6a4a', ol=False)
    s.poly([(36, 18 + hy), (44, 18 + hy), (42, 24 + hy), (38, 24 + hy)], CK, bias=.2, ol=False); s.tube([(40, 25 + hy), (40, 31 + hy)], 1.4, .8, CB)
    for sd in (-1, 1):
        ex, ey = 40 + sd * 14, 19 + hy; s.ell(ex, ey, 6, 6, ['#6e1420', '#b02a2c', '#f04a3e', '#ff8a6c', '#ffd0b8'] if not ko else ['#3a2228', '#5a363a', '#7c4e4e'])
        if ko:
            cross(s, ex, ey, 2, '#ffd0b8')
        else:
            s.ell(ex - sd * 1.4, ey + .8, 1.5, 2.6, '#2a0810', ol=False); s.seg([(ex - sd * 6, ey - 2), (ex + sd * 5, ey - 5)], '#1a1014'); s.seg([(ex - sd * 6, ey - 3), (ex + sd * 5, ey - 6)], CK[3])
    if so or vi:
        for sd in (-1, 1):
            bolt(s, [(40 + sd * 14, 5 + hy), (40 + sd * (28 + f % 2 * 4), 18 + hy)], f + sd)
            bolt(s, [(40 + sd * 18, 60), (40 + sd * 33, 52 + f % 2 * 8)], f + 2 + sd)
    if ko:
        dizzy(s, 40, 5, 14, f)
    return s.outline()


# ===================== RACINOIRE =====================
NB = ['#1e1614', '#33261f', '#4a382c', '#665040', '#866c56', '#a88c70']
NW = ['#8a7c6a', '#b8aa94', '#e2d8c4', '#fffaee']
NR = ['#3a1e10', '#60341a', '#8a5026', '#b47034', '#d89a56']
NG = ['#2a6a2c', '#4a9a3c', '#7ad15a', '#c4f49a']


def leaf(s, x, y, sd, r=3):
    s.poly([(x, y), (x + sd * r, y - r * .8), (x + sd * r * 2, y - r * .2), (x + sd * r, y + r * .7)], NG, bias=.08)


def racinoire(pose, f):
    s = Big('#140e0c'); br = S4(f); ko = pose == 'coeur'; bu = pose == 'terre'; ra = pose == 'racines'; b = br * .7 + (2 if ko else 0); dy = 25 if bu else 0; hy = b + dy + (3 if ko else 0)
    # racines du dos
    for i, (x, tx, ty) in enumerate(((-16, -31, 12), (-9, -20, 3), (9, 21, 4), (16, 32, 13), (-20, -36, 28), (20, 36, 30))):
        w = S4(f + i) * 1.2; k = 1 if not ko else .8; ex, ey = 40 + tx, (ty if not ko else ty + 14) + dy + b; s.tube([(40 + x, 34 + dy + b), (40 + (x + tx) * .55 - w, (34 + ty) * .5 + 3 + dy + b), (ex + w, ey)], 3.6, 1.1, NR, bias=.02)
        if not ko:
            leaf(s, ex + w, ey, 1 if tx > 0 else -1, 2.4 if abs(tx) < 34 else 2)
    if not bu:
        for sd in (-1, 1):
            s.ell(40 + sd * 16, 64, 10.6, 6, NB, bias=-.05)
            for t in (-6, -1, 4):
                s.poly([(40 + sd * (16 + t) - 1.6, 65), (40 + sd * (16 + t) + 1.6, 65), (40 + sd * (17 + t), 70)], NW)
        s.ell(40, 47 + b * .5, 25, 20, NB, bias=-.03); tufts(s, 20, 60, 60 + b * .4, 9, 6, NB, f)
        # racines qui serrent le ventre, et le cœur vert
        o = 1 if ko else 0
        for sd in (-1, 1):
            for k in range(4):
                y = 42 + k * 6 + b * .5; s.tube([(40 + sd * 23, y - 2), (40 + sd * 14, y + 2), (40 + sd * (5 + o * 7 + k % 2 * 2), y + 1 + (k - 1.5) * o * 3)], 2.2, 1, NR, bias=.04)
        g = 7.6 if ko else 4.4 + br * .3; s.ell(40, 52 + b * .5, g + 2, g + 2, '#123a24'); s.ell(40, 52 + b * .5, g, g, ['#1e8a50', '#4ae08a', '#a8ffca', '#ffffff'])
        if ko:
            for a in range(8):
                t = a * pi / 4 + f * .2; s.seg([(40 + cos(t) * 10, 52 + sin(t) * 9), (40 + cos(t) * (13 + f % 2 * 2), 52 + sin(t) * (12 + f % 2))], '#a8ffca')
    # bras aux longues griffes
    for sd in (-1, 1):
        if bu:
            hx, hh = 40 + sd * 25, 56 + br * .5
        elif ra:
            hx, hh = 40 + sd * 30, 24 + br * 1.5
        else:
            hx, hh = 40 + sd * (28 if not ko else 31), 55 + b * .5 + (5 if ko else 0)
        s.tube([(40 + sd * 18, 40 + dy + b * .6), (40 + sd * 29, 44 + dy * .5 - (6 if ra else 0)), (hx, hh)], 7, 5.6, NB, bias=.02); s.ell(hx, hh, 6.4, 5.4, NB, bias=.06)
        for t in (-4.4, 0, 4.4):
            q = -1 if ra else 1; s.poly([(hx + t - 1.8, hh + q * 3), (hx + t + 1.8, hh + q * 3), (hx + t * 1.3 + sd * .6, hh + q * 10)], NW)
        if ra:
            for k in range(2):
                s.tube([(hx + sd * 2, hh + 6), (hx + sd * (6 - k * 9), hh + 15), (hx + sd * (3 - k * 5), hh + 24)], 1.6, .8, NR)
    # tête de blaireau
    for sd in (-1, 1):
        s.ell(40 + sd * 14, 16 + hy, 4.6, 4.6, NB, bias=.04); s.ell(40 + sd * 14, 16.6 + hy, 2.2, 2.4, NW[1], ol=False)
    s.poly([(26, 16 + hy), (33, 11 + hy), (47, 11 + hy), (54, 16 + hy), (57, 26 + hy), (52, 34 + hy), (46, 42 + hy), (34, 42 + hy), (28, 34 + hy), (23, 26 + hy)], NB, bias=.05)
    s.poly([(37, 11 + hy), (43, 11 + hy), (45, 24 + hy), (45.4, 34 + hy), (34.6, 34 + hy), (35, 24 + hy)], NW, bias=.1)
    for sd in (-1, 1):
        s.poly([(40 + sd * 13.4, 20 + hy), (40 + sd * 16.4, 26 + hy), (40 + sd * 12, 34 + hy), (40 + sd * 7, 40 + hy), (40 + sd * 7, 35 + hy), (40 + sd * 11.4, 28 + hy)], NW, ol=False)
        ex, ey = 40 + sd * 9, 25 + hy; s.ell(ex, ey, 3.8, 3, '#0a0806', ol=False)
        if ko:
            s.seg([(ex - 2, ey - 1), (ex, ey + 1), (ex + 2, ey - 1)], '#a8ffca')
        else:
            s.ell(ex, ey + .3, 2.5, 1.9, '#4ae08a' if not ra else '#d4ffe2', ol=False); s.px([(ex - sd, ey), (ex - sd, ey + 1)], '#0a2a18'); s.poly([(ex - sd * 5, ey + .4), (ex + sd * 5, ey - 3), (ex + sd * 4, ey - 6), (ex - sd * 4, ey - 3)], NB, bias=.02, ol=False)
    s.ell(40, 36 + hy, 5, 3.4, ['#140e0c', '#33261f', '#7a6858']); s.px([(38, 34 + hy), (39, 34 + hy)], '#e2d8c4')
    if ra:
        s.poly([(33, 40 + hy), (47, 40 + hy), (44, 47 + hy), (36, 47 + hy)], '#3a0f14')
        for x in (34.6, 45.4):
            s.poly([(x - 1.5, 40 + hy), (x + 1.5, 40 + hy), (x, 45 + hy)], '#fffaee')
    else:
        s.seg([(34, 42 + hy), (37, 40.6 + hy), (43, 40.6 + hy), (46, 42 + hy)], '#140e0c')
        for x in (35.6, 44.4):
            s.poly([(x - 1.4, 41 + hy), (x + 1.4, 41 + hy), (x, 45 + hy)], '#fffaee')
    if bu:   # il s'enfonce : bourrelet de terre
        butte(s, 11, NR[:4], f, (NR[0], NR[3], NB[4]))
        for i in range(7):
            s.ell(10 + i * 10, 48 + (i * 11 + f * 5) % 13, 1.5, 1.3, NR[1], ol=False)
    if ko:
        dizzy(s, 40, 9, 15, f)
    return s.outline()


# ===================== SABLOMBRE =====================
DB = ['#6e3c18', '#9a5e26', '#c4843a', '#e4b056', '#f6d282', '#ffeeb4', '#fffbe2']
DR = ['#5e1c14', '#94301e', '#cc4e2e', '#f0784a', '#ffae7c']
DS = ['#8a6428', '#b8883c', '#d8ac58', '#f0d084']


def sablombre(pose, f):
    s = Big('#26140e'); br = S4(f); ko = pose == 'ensable'; pl = pose == 'plonge'; to = pose == 'tourbillon'; b = br * .7 + (3 if ko else 0); dy = 29 if pl else 0; hy = b + dy; op = {'repos': .25, 'tourbillon': 1, 'plonge': 0, 'ensable': .4}[pose]
    fr = {'repos': 1, 'tourbillon': 1.12, 'plonge': .9, 'ensable': .72}[pose]
    # collerette
    for sd in (-1, 1):
        Q = [(-1.02, 30), (-.62, 34), (-.2, 35.5), (.24, 34), (.66, 30)]; T = [(40 + sd * cos(a) * r * fr, 32 + sin(a) * r * fr * .95 + hy + S4(f + i) * .6 + (6 if ko else 0)) for i, (a, r) in enumerate(Q)]; P = [(40 + sd * 9, 14 + hy)]
        for i, t in enumerate(T):
            P.append(t)
            if i < 4:
                P.append((40 + (((t[0] + T[i + 1][0]) / 2) - 40) * .87, 32 + hy + ((t[1] + T[i + 1][1]) / 2 - 32 - hy) * .87))
        P.append((40 + sd * 12, 48 + hy)); M = s.poly(P, DR, bias=.02)
        for t in T:
            s.tube([(40 + sd * 12, 30 + hy), t], 1.6, .8, DB[1:5], ol=False, bias=.05)
        for i in range(4):
            s.ell((T[i][0] + T[i + 1][0]) / 2 * .8 + 8, (T[i][1] + T[i + 1][1]) / 2, 1.8, 1.8, DR[0], ol=False, clip=M)
    if not pl:
        s.ell(40, 56 + b * .5, 22, 14, DB, bias=-.05); s.poly([(29, 46), (51, 46), (54, 66), (26, 66)], DB[3:], ol=False)
        for y in (50, 54, 58, 62):
            s.seg([(28, y + b * .4), (40, y + 1.4 + b * .4), (52, y + b * .4)], DB[2])
        for sd in (-1, 1):
            s.tube([(40 + sd * 20, 48 + b * .5), (40 + sd * 27, 56), (40 + sd * 24, 64)], 6, 5, DB, bias=.02)
            for t in (-5, 0, 5):
                s.poly([(40 + sd * 24 + t - 2, 63), (40 + sd * 24 + t + 2, 63), (40 + sd * 25 + t, 70)], ['#c8b490', '#fff4dc', '#ffffff'])
    for sd in (-1, 1):   # cornes
        s.tube([(40 + sd * 10, 13 + hy), (40 + sd * 15, 6 + hy), (40 + sd * 13, 1.4 + hy)], 3, .8, ['#3e2014', '#64381e', '#94602e', '#c48e50'])
    for i, x in enumerate((-5, 0, 5)):
        s.poly([(40 + x - 2.6, 13 + hy), (40 + x * 1.2, 3 + abs(x) * .5 + hy), (40 + x + 2.6, 13 + hy)], DR)
    jy = 36 + hy + op * 16
    s.poly([(20, 28 + hy), (60, 28 + hy), (58, jy), (50, jy + 7), (30, jy + 7), (22, jy)], DB, bias=-.05)
    if op:
        A = s.poly([(23, 29 + hy), (57, 29 + hy), (54, jy), (47, jy + 3.4), (33, jy + 3.4), (26, jy)], ['#8e2a28', '#64181e', '#3a0c14'][::-1], dith=.3)
        if to:   # gorge en tourbillon de sable
            s.ell(40, 39 + hy, 11, 8, '#1c0a0c', ol=False, clip=A)
            for i in range(44):
                r = i / 44; a = i * .42 - f * pi / 6; s.px([(40 + cos(a) * r * 12, 39 + hy + sin(a) * r * 8.6)], DS[2] if i % 3 else '#ffeeb4', A)
        s.ell(40, jy + 3.4, 9, 3.6 + op * 2, ['#a83a4a', '#e0606a', '#ff9a94'], clip=A)
        if ko:
            s.tube([(42, jy + 1), (46, jy + 7), (47, jy + 13)], 3, 2.4, ['#a83a4a', '#e0606a', '#ff9a94'])
        for x in (27, 32, 37, 43, 48, 53):
            s.poly([(x - 2, 28 + hy), (x + 2, 28 + hy), (x, 34 + hy)], '#fffbe2', clip=A); s.poly([(x - 1.8, jy + 4), (x + 1.8, jy + 4), (x, jy - 1.4)], '#fffbe2', clip=A)
    s.poly([(24, 15 + hy), (33, 10 + hy), (47, 10 + hy), (56, 15 + hy), (62, 24 + hy), (60, 30 + hy), (50, 32 + hy), (30, 32 + hy), (20, 30 + hy), (18, 24 + hy)], DB, bias=-.03)
    for sd in (-1, 1):
        s.ell(40 + sd * 4, 27 + hy, 1.4, 1, DB[0], ol=False); s.seg([(40 + sd * 15, 13 + hy), (40 + sd * 19, 17 + hy)], DB[1]); s.seg([(40 + sd * 4, 12 + hy), (40 + sd * 5, 16 + hy)], DB[1]); s.px([(40 + sd * 14, 28 + hy), (40 + sd * 18, 26 + hy)], DB[1])
        ex, ey = 40 + sd * 12, 21 + hy; s.ell(ex, ey, 5, 3.6, '#26140e', ol=False)
        if ko:
            for i in range(20):
                r = i * .19; a = i * .6 + f * .8 * sd; s.px([(ex + cos(a) * r, ey + sin(a) * r)], '#7af0e0')
        else:
            s.ell(ex, ey + .3, 4, 2.7, ['#1e8a90', '#4ad0cc', '#a8fff4'], ol=False); s.ell(ex - sd * .6, ey + .3, .9, 2.4, '#0a2428', ol=False); s.px([(ex - 2, ey - 1)], '#ffffff'); s.poly([(ex - sd * 6, ey), (ex + sd * 7, ey - 3.4), (ex + sd * 6, ey - 7), (ex - sd * 6, ey - 3.4)], DB, bias=.12)
    # bourrelet de sable
    butte(s, 9 if pl else 5, DS, f, (DS[0], DS[3], DB[6]))
    for i in range(10 if to or pl else 4):
        s.px([(6 + (i * 17 + f * 3) % 70, 60 - (i * 13 + f * 4) % (30 if to else 14))], DS[3])
    if ko:
        dizzy(s, 40, 7, 14, f)
    return s.outline()


GEANTS2 = {
    'Anneloss': (anneloss, [('repos', 'Repos'), ('serre', 'Encercle'), ('crache', 'Crache des os'), ('brise', 'Tête au sol')]),
    'Follaigrette': (follaigrette, [('repos', 'Repos'), ('feux', 'Intouchable'), ('souffle', 'Souffle'), ('eteint', 'Éteinte')]),
    'Givrecorne': (givrecorne, [('repos', 'Repos'), ('gratte', 'Prépare sa charge'), ('charge', 'Charge'), ('sonne', 'Corne brisée')]),
    'Tisseruine': (tisseruine, [('repos', 'Repos'), ('tisse', 'Tend ses fils'), ('coupe', 'Coupe'), ('nouee', 'Emmêlée')]),
    'Carillonde': (carillonde, [('repos', 'Repos'), ('sonne', 'Sonne'), ('vibre', 'Vibre'), ('felee', 'Fêlée')]),
    'Racinoire': (racinoire, [('repos', 'Repos'), ('terre', "S'enterre"), ('racines', 'Lève ses racines'), ('coeur', 'Cœur à nu')]),
    'Sablombre': (sablombre, [('repos', 'Repos'), ('tourbillon', 'Tourbillon'), ('plonge', 'Plonge'), ('ensable', 'Ensablé')]),
}

if __name__ == '__main__':
    import sys, geants
    geants.GEANTS = GEANTS2; geants.planche(sys.argv[1], sys.argv[2:] or None)
