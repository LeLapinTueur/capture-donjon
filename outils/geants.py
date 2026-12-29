"""Capture Donjon — outils/geants.py : boss géants de la route 2, dessinés en grand avec leurs poses (à valider, pas encore dans le jeu).
Chaque boss : fonction (pose, f) ; f = image 0..3 de l'animation. POSES donne la liste des poses et leur sens en combat."""
import math
from grand import Big, W, H, XX, YY, np, rgb

S4 = lambda f: math.sin(f * math.pi / 2)


def dizzy(s, x, y, r, f, col='#fff0a8'):
    """étoiles qui tournent au-dessus de la tête"""
    for i in range(4):
        a = i * math.pi / 2 + f * math.pi / 8; X, Y = x + math.cos(a) * r, y + math.sin(a) * r * .28
        s.px([(X, Y), (X - 1, Y), (X + 1, Y), (X, Y - 1), (X, Y + 1)], col); s.px([(X, Y)], '#ffffff')


# ===================== GLOUTOMBRE =====================
GB = ['#241c48', '#352b62', '#4c4180', '#665aa4', '#8678c8', '#a99ce4', '#cdc4fa']
GN = ['#0c0a22', '#141030', '#1e1848', '#2a2362']


def gloutombre(pose, f):
    s = Big(); br = S4(f); gav = pose == 'gave'; op = {'repos': .16, 'avale': 1, 'crache': .72, 'gave': .3}[pose]
    b = br * .8 + (3 if gav else 0); rec = -2 if pose == 'crache' and f % 2 else 0; hy = b + rec + (-2 if pose == 'avale' else 0); by = 0 if not gav else 1
    for sd in (-1, 1):   # cuisses et pieds arrière
        s.ell(40 + sd * 25, 53 + b * .3, 12, 14, GB, rot=sd * .3, bias=-.1); s.ell(40 + sd * 27, 67, 10, 3.6, GB)
        for t in (-7, -2, 3):
            s.ell(40 + sd * 27 + t + sd * 2, 68.6, 2.2, 1.6, GB, bias=.1)
    s.ell(40, 46 + b * .5, 28 + (3 if gav else 0) + br * .4, 22, GB)
    # ventre : une nuit entière
    rx, ry = (24, 17) if gav else (19 + br * .4, 14.5); cy = 53 + b * .3
    M = s.ell(40, cy, rx, ry, GN, bias=.05)
    neb = np.sin(XX * .31 + f * .4) * np.cos(YY * .37 - XX * .1) + np.sin((XX + YY) * .19)
    s.put(M & (neb > 1.05), '#3a2f86', ol=False); s.put(M & (neb > 1.42), '#5a3f9e', ol=False); s.put(M & (neb < -1.25), '#16305c', ol=False)
    for i in range(34):
        x = 40 + math.sin(i * 12.9) * rx * .9; y = cy + math.cos(i * 7.7) * ry * .86
        if (i + f) % 6:
            s.px([(x, y)], ('#fff0a8', '#ffffff', '#9ad8ff', '#8a7ad0')[i % 4], M)
    g = 1.5 if gav else 1   # galaxie qui tourne
    for arm in (0, math.pi):
        for i in range(26):
            r = i * .34 * g; a = arm + i * .21 + f * math.pi / 8; s.px([(40 + math.cos(a) * r * 1.25, cy + math.sin(a) * r * .72)], '#eafcff' if i < 7 else '#7ae0f0' if i < 18 else '#3a8ac0', M)
    if gav:              # le ventre s'ouvre : point faible
        s.ell(40, cy, 6.5, 5, ['#7ae0f0', '#c8fbff', '#ffffff'], ol=False); s.ell(40, cy, 3, 2.4, '#ffffff', ol=False)
        for a in range(8):
            t = a * math.pi / 4 + f * .2; s.seg([(40 + math.cos(t) * 8, cy + math.sin(t) * 6), (40 + math.cos(t) * (13 + f % 2 * 2), cy + math.sin(t) * (9 + f % 2))], '#c8fbff', M)
    for sd in (-1, 1):   # pattes avant
        ec = 7 if gav else 0; s.tube([(40 + sd * (24 + ec * .3), 42 + b * .5), (40 + sd * (26 + ec * .7), 54), (40 + sd * (20 + ec), 64)], 6.4 - ec * .2, 5, GB); s.ell(40 + sd * (18 + ec), 66.6, 8, 3.4, GB)
        for t in (-6, -2, 2, 6):
            s.ell(40 + sd * (18 + ec) + t, 68.4, 2, 1.7, GB, bias=.12)
    # crête d'encre
    for i, x in enumerate((-8, -3, 3, 8)):
        s.poly([(40 + x - 2.6, 15 + hy), (40 + x * 1.3 + S4(f + i) * .8, 4.4 + abs(x) * .5 + hy), (40 + x + 2.6, 15 + hy)], GN[1:])
    s.ell(40, 27 + hy, 27, 14.5, GB)
    # gueule
    my = 30 + hy; mh = 3 + 17 * op; mw = 22 - 3 * (pose == 'avale'); jaw = s.ell(40, my + mh * .42 + 2, mw + 3.4, mh * .72 + 5, GB, bias=.02)
    A, U, V = s.mell(40, my + mh * .3, mw, mh * .72 + 1.2); A = A & (YY > my - 3 - 2 * op)
    s.put(A, ['#1a0818', '#3a0f2c', '#5e1a40'][::-1], None, None, dith=.8)
    if op > .3 and not gav:
        s.ell(40, my + mh * .42, mw * .62, mh * .42, GN[0], ol=False, clip=A)
        for i in range(20):   # ce qu'il aspire tourne dans sa gorge
            r = ((i * .37 - f * .25 * (1 if pose == 'avale' else -1)) % 1); a = i * 2.4 + r * 3; s.px([(40 + math.cos(a) * mw * .72 * r, my + mh * .42 + math.sin(a) * mh * .5 * r)], ('#7ae0f0', '#ffffff', '#b59cff')[i % 3], A)
    s.ell(40, my + mh + 1.4, mw * .66, 3 + 3.4 * op, ['#7e2858', '#a83c74', '#d0508e', '#ee7cb0'], clip=A)
    for sd in (-1, 1):
        for i in range(4):
            x = 40 + sd * (3 + i * 5); d = (abs(x - 40) / mw) ** 2 * mh * .28; h = 4 if i in (1, 3) else 3
            s.poly([(x - 2, my - 3 - 1.4 * op + d * .2), (x + 2, my - 3 - 1.4 * op + d * .2), (x, my - 1 + h * .8 + d * .2)], ['#b8b0d8', '#ffffff', '#ffffff'], clip=A)
            if op > .2 and i < 3:
                yb = my + mh * 1.02 + 1 - (abs(x - 40) / mw) ** 2 * mh * .5; s.poly([(x - 1.8, yb + 2.4), (x + 1.8, yb + 2.4), (x, yb - 2)], ['#b8b0d8', '#ffffff'], clip=A)
    s.px([(36, 21 + hy), (43, 21 + hy), (36, 22 + hy), (43, 22 + hy)], GB[0])
    for x, y in ((-20, 24), (20, 24), (-23, 28), (23, 29), (-12, 20), (12, 20)):
        s.ell(40 + x, y + hy, 1.5, 1.2, GB[5], ol=False)
    for x, y, r in ((-27, 40, 2), (-23, 46, 1.4), (28, 42, 1.8), (25, 36, 1.3)):
        s.ell(40 + x, y + b * .5, r, r * .8, GB[5], ol=False)
    # yeux en boule
    for sd in (-1, 1):
        ex, ey = 40 + sd * 17, 13.6 + hy; s.ell(ex, ey, 9, 9, GB); s.ell(ex, ey + .6, 6.4, 6.4, ['#c25a1e', '#e8862e', '#ffb04a', '#ffd884', '#fff4c0'])
        if gav:
            for i in range(26):
                r = i * .2; a = i * .5 + f * .8 * sd; s.px([(ex + math.cos(a) * r, ey + .6 + math.sin(a) * r)], '#3a1408')
        else:
            lx = -sd * 1.2; s.ell(ex + lx, ey + 1, 1.7 if pose != 'avale' else 2.6, 5 if pose != 'avale' else 3.6, '#14081c', ol=False); s.px([(ex - 3, ey - 2), (ex - 2, ey - 2), (ex - 3, ey - 1)], '#ffffff')
            s.poly([(ex - sd * 9, ey - 1.4 + (0 if pose != 'crache' else 1)), (ex + sd * 9, ey - 5.6), (ex + sd * 8, ey - 10), (ex - sd * 8, ey - 10)], GB, bias=.12, clip=s.mell(ex, ey, 9, 9)[0])
    if gav:
        dizzy(s, 40, 9, 7, f)
    return s.outline()


# ===================== ENCLUMOR =====================
EB = ['#272c3a', '#3a4152', '#545d72', '#747e94', '#98a2b6', '#bec8d6', '#e8eef4']
EK = ['#171a26', '#232838', '#343b50', '#4a546c', '#66718a']
ER = ['#4a2016', '#6e3220', '#96482a', '#c0683c', '#e08c54', '#f6b47c']


def rivet(s, P, b=0):
    for x, y in P:
        s.px([(x, y + b)], '#f4f8fc'); s.px([(x + 1, y + b), (x, y + 1 + b)], '#8a94a8'); s.px([(x + 1, y + 1 + b)], '#1c202c')


def enclumor(pose, f):
    s = Big('#10121c'); br = S4(f); st = pose == 'sonne'; at, rp = pose == 'attire', pose == 'repousse'; b = br * .7 + (4 if st else 0); hy = b + (2 if at else -2 if rp and f % 2 else 0)
    glow = '#6ac8ff' if at else '#ff7a5a'
    # crinière de barres de fer
    for i in range(9):
        a = -1.25 + i * .3125; r = 22 + (3 if i % 2 else 0) + (1.4 if at or rp else 0); s.tube([(40 + math.sin(a) * 12, 27 - math.cos(a) * 6 + b), (40 + math.sin(a) * (r + S4(f + i)), 29 - math.cos(a) * r + b)], 2.4, .9, EK if i % 2 else ER, bias=.1)
    for sd in (-1, 1):   # pattes-pistons
        x = 40 + sd * 21; s.tube([(x, 44), (x + sd, 62)], 6, 5, EK); s.poly([(x - 7, 60), (x + 7, 60), (x + 8, 69), (x - 8, 69)], EB, bias=-.05); s.seg([(x, 63), (x, 69)], '#10121c'); s.poly([(x - 6, 52), (x + 6, 52), (x + 6, 55.6), (x - 6, 55.6)], ['#8a5a1e', '#c8923a', '#f2c14e'])
    s.ell(40, 42 + b * .6, 27 + br * .3, 21, EB, bias=-.08)
    for sd in (-1, 1):   # épaulières rouillées
        s.ell(40 + sd * 24, 36 + b * .8, 11, 13, ER, rot=sd * .25); s.seg([(40 + sd * 18, 26 + b), (40 + sd * 22, 36 + b), (40 + sd * 19, 47 + b)], ER[0]); rivet(s, [(40 + sd * 27, 29), (40 + sd * 30, 36), (40 + sd * 28, 43)], b)
        s.poly([(40 + sd * 26, 38 + b), (40 + sd * 31, 40 + b), (40 + sd * 28, 45 + b), (40 + sd * 24, 43 + b)], EB[2:], ol=False)
    s.poly([(27, 52 + b * .5), (53, 52 + b * .5), (49, 62), (31, 62)], EK); 
    for x in (32, 36, 40, 44, 47):   # grille de chaudière
        s.poly([(x, 54 + b * .5), (x + 2, 54 + b * .5), (x + 2, 60), (x, 60)], '#ff9a3a' if (x + f) % 3 and not st else '#7a2e1c', ol=False)
    for sd in (-1, 1):   # oreilles
        s.poly([(40 + sd * 13, 17 + hy), (40 + sd * 24, 7 + hy + br * .5), (40 + sd * 21, 22 + hy)], ER); s.poly([(40 + sd * 16, 16 + hy), (40 + sd * 21.6, 11 + hy), (40 + sd * 20, 19 + hy)], EK[0], ol=False)
    s.ell(40, 28 + hy, 21, 17.4, EB, bias=.03)
    s.poly([(36, 11 + hy), (44, 11 + hy), (46, 26 + hy), (34, 26 + hy)], EB, bias=.12); rivet(s, [(39, 14), (39, 20)], hy)
    s.seg([(24, 21 + hy), (28, 25 + hy), (27, 32 + hy)], EB[1]); s.seg([(55, 18 + hy), (52, 23 + hy), (56, 27 + hy)], EB[1]); rivet(s, [(24, 28), (54, 31), (29, 15), (50, 15)], hy)
    for sd in (-1, 1):   # yeux de braise
        ex, ey = 40 + sd * 11, 24 + hy; s.poly([(ex - 5, ey - 2.4), (ex + 5, ey - 2.4), (ex + 4, ey + 3.4), (ex - 4, ey + 3.4)], EK[0])
        if st:
            for k in (-2, -1, 0, 1, 2):
                s.px([(ex + k, ey + k * .8 + .5), (ex + k, ey - k * .8 + .5)], '#ffb04a')
        else:
            s.ell(ex, ey + .8, 3.4, 2.2, glow if at or rp else '#ffb04a', ol=False); s.ell(ex - sd, ey + .9, 1.3, 1.6, '#ffffff' if at or rp else '#fff4c0', ol=False)
            s.poly([(ex - sd * 7, ey - .4), (ex + sd * 7, ey - 4), (ex + sd * 7, ey - 7), (ex - sd * 7, ey - 4)], EB, bias=.1)
    # défenses-aimants : partent de sous le groin et remontent
    gy = 34 + hy
    for sd in (-1, 1):
        cx, cy = 40 + sd * 23.5, gy + 4.6; P = [(cx + math.cos(t) * 8.6 * sd, cy + math.sin(t) * 11) for t in [2.9 - k * .37 for k in range(11)]]
        s.tube(P[:9], 4.2, 3.4, ['#6a1420', '#94202a', '#c8323a', '#f0564e', '#ff9a86']); s.tube(P[8:], 3.4, 2.8, ['#9aa4b8', '#d4dce8', '#ffffff', '#ffffff'])
        if at or rp:
            x, y = P[-1]
            for i in range(3):
                q = 4 + ((i * 3 + (3 - f if at else f) * 1.5) % 9); s.px([(x + math.cos(-2.4 + t * .16) * q, y - 1 + math.sin(-2.4 + t * .16) * q) for t in range(12)], glow if i % 2 else '#ffffff')
    # groin-enclume : table large, col étroit, socle
    s.poly([(29, gy + 14), (51, gy + 14), (54, gy + 19), (26, gy + 19)], EK, bias=.1); s.poly([(33, gy + 7), (47, gy + 7), (46, gy + 15), (34, gy + 15)], EK, bias=.05)
    s.poly([(22, gy), (57, gy), (62, gy + 2.6), (55, gy + 7.6), (27, gy + 7.6), (22, gy + 5)], EK, bias=.22); s.seg([(23, gy + .4), (56, gy + .4)], '#aab6cc'); s.seg([(24, gy + 1.4), (54, gy + 1.4)], '#7e8aa4')
    for sd in (-1, 1):
        s.ell(40 + sd * 5, gy + 4.6, 2.1, 1.9, '#0a0c14', ol=False)
        if rp or pose == 'repos' and f == 2:
            for i in range(3):
                s.ell(40 + sd * (9 + i * 4), gy + 14 + i * 1.6 - f * .3, 2.4 - i * .5, 1.9 - i * .4, ['#8a94a8', '#d8e0ea'], ol=False)
    if at or rp:   # arcs entre les deux aimants
        for k in range(2):
            P = [(16 + i * 6, (60 if k else 64) + ((i * 7 + f * 5 + k * 3) % 5) - 2) for i in range(9)]; s.seg(P, glow if k else '#ffffff')
    if st:
        dizzy(s, 40, 8, 17, f)
    return s.outline()


# ===================== MIROITELLE =====================
MB = ['#7a2a68', '#a8448a', '#d868ac', '#f08ac8', '#ffaede', '#ffd4f0', '#fff2fb']
MV = ['#2a1858', '#3e2a80', '#5a40ac', '#7a5cd8', '#9c84f0', '#c4b4ff']
MO = ['#6e4414', '#a8762a', '#d8a03a', '#f2c14e', '#ffe08a', '#fff8d4']
MT = ['#2e6aa8', '#4a94cc', '#78c4ec', '#a8ecff', '#dcfbff']


def glass(s, x, y, r, f, i, mode=''):
    """miroir ovale : cadre d'or, reflet qui glisse ; fêlé ou allumé selon la pose"""
    s.ell(x, y, r + 1.5, r * 1.12 + 1.5, MO, bias=.05); M = s.ell(x, y, r, r * 1.12, MT if mode != 'feu' else ['#a8ecff', '#dcfbff', '#ffffff'], ol=False, bias=-.05)
    if mode == 'fele':
        s.seg([(x - r, y - 1), (x - 1, y), (x + 1, y - r)], '#1c2c5c', M); s.seg([(x - 1, y), (x + 1, y + r)], '#1c2c5c', M); s.seg([(x, y), (x + r, y + 2)], '#1c2c5c', M)
    else:
        k = ((f * 2 + i * 1.7) % 7) - 3; s.put(M & (np.abs((XX - x) + (YY - y) - k * r * .32) < 1), '#ffffff', ol=False)
    s.px([(x - r * .45, y - r * .6)], '#ffffff')
    if mode == 'oeil':
        s.ell(x, y, r * .62, r * .42, '#ffffff', ol=False); s.ell(x, y, 1.2, 1.6, '#5a1a5a', ol=False)


def miroitelle(pose, f):
    s = Big('#1e0c2c'); br = S4(f); st = pose == 'fele'; b = br * .7 + (3 if st else 0); hy = b + (-1 if pose == 'eclat' else 0)
    sp = {'repos': .92, 'reflets': 1, 'eclat': 1.03, 'fele': .8}[pose]; mode = {'repos': '', 'reflets': 'oeil', 'eclat': 'feu', 'fele': 'fele'}[pose]
    cx, cy = 40, 40 + b * .4
    out = [(-1.62 + i * .405) * sp for i in range(9)]; inn = [(-1.38 + i * .46) * sp for i in range(7)]
    drop = lambda a: 6 * abs(a) ** 2 if st else 0
    # voile de plumes
    P = [(cx + math.sin(a) * 33, cy - math.cos(a) * 33 + drop(a)) for a in [(-1.72 + i * .172) * sp for i in range(21)]] + [(cx + 8, cy + 14), (cx - 8, cy + 14)]
    s.poly(P, MV[:4], bias=-.08)
    for i, a in enumerate(out):
        x, y = cx + math.sin(a) * 31, cy - math.cos(a) * 31 + drop(a) + S4(f + i) * .5; s.tube([(cx, cy + 6), (cx + math.sin(a) * 18, cy - math.cos(a) * 18 + drop(a) * .4), (x, y)], 1.6, 4.6, MV, bias=.02)
    for i, a in enumerate(out):
        x, y = cx + math.sin(a) * 31.4, cy - math.cos(a) * 31.4 + drop(a) + S4(f + i) * .5; glass(s, min(73, max(6, x)), max(6.6, y), 4, f, i, mode)
    for i, a in enumerate(inn):
        x, y = cx + math.sin(a) * 19.5, cy - math.cos(a) * 19.5 + drop(a) * .6 + S4(f + i + 2) * .4; s.tube([(cx, cy + 4), (x, y)], 1.4, 3.6, MV, bias=.14); glass(s, x, y, 3, f, i + 4, mode if mode != 'oeil' else '')
    for sd in (-1, 1):   # pattes
        s.tube([(40 + sd * 5, 60), (40 + sd * 6, 68)], 1.3, 1.2, MO, bias=-.1); s.seg([(40 + sd * 6 - 3, 69), (40 + sd * 6 + 3, 69)], MO[2]); s.px([(40 + sd * 6 - 4, 69), (40 + sd * 6 + 4, 69)], MO[1])
    s.ell(40, 53 + b * .5, 13.6, 11.6, MB)
    for sd in (-1, 1):   # ailes
        up = {'eclat': 9, 'reflets': 3}.get(pose, 0); 
        for k, (w, c) in enumerate(((20, 1), (17, 2), (13, 3))):
            s.poly([(40 + sd * 9, 45 + b * .6 + k * 1.2), (40 + sd * (12 + w * .55), 49 + b * .6 - up + k * 3), (40 + sd * (9 + w * .5), 60 - up * .8 + b * .4 - k), (40 + sd * 10, 59 + b * .5 - k * 2)], MV[c:c + 3])
    for x, y in ((34, 56), (38, 59), (42, 59), (46, 56), (36, 60), (44, 60)):
        s.px([(x, y + b * .5), (x + 1, y + 1 + b * .5), (x + 2, y + b * .5)], MB[1])
    s.tube([(40, 48 + b * .6), (40, 40 + hy * .8), (40, 30 + hy)], 6, 4, MB)
    s.ell(40, 50 + b * .6, 5.4, 6, MO); M = s.ell(40, 50 + b * .6, 3.8, 4.4, MT, ol=False)   # miroir du cœur
    if st:
        s.seg([(37, 48 + b * .6), (40, 50 + b * .6), (43, 47 + b * .6)], '#1c2c5c', M); s.seg([(40, 50 + b * .6), (41, 55 + b * .6)], '#1c2c5c', M)
    else:
        s.px([(38, 48 + b * .6), (39, 47 + b * .6), (38, 49 + b * .6)], '#ffffff')
    for i, x in enumerate((-8, -4, 0, 4, 8)):   # couronne
        X, Y = 40 + x * 1.15, 13 + abs(x) * .45 + hy + S4(f + i) * .4; s.seg([(40 + x * .45, 21 + hy), (X, Y + 1)], MO[3]); s.ell(X, Y, 1.7, 2, ['#4a94cc', '#a8ecff', '#ffffff'])
    s.ell(40, 26.6 + hy, 9.4, 8.2, MB, bias=.03)
    for sd in (-1, 1):
        ex, ey = 40 + sd * 5, 25 + hy; s.poly([(ex - sd * 3.4, ey + 2.6), (ex - sd * 1, ey - 2.4), (ex + sd * 4.6, ey - 4), (ex + sd * 3, ey + 2.4)], MV[1:4], ol=False)
        if st:
            s.seg([(ex - 2, ey - 1), (ex + 2, ey + 2)], '#1e0c2c'); s.seg([(ex + 2, ey - 1), (ex - 2, ey + 2)], '#1e0c2c')
        elif pose == 'reflets' and f in (1, 2):
            s.seg([(ex - 2, ey), (ex, ey + 1), (ex + 2, ey)], '#1e0c2c')
        else:
            s.ell(ex, ey, 2.2, 2.6, '#ffffff' if pose != 'eclat' else '#dcfbff', ol=False); s.ell(ex - sd * .4, ey + .2, 1.2, 2.2, '#3e1a6a', ol=False); s.px([(ex - 1, ey - 1.5)], '#ffffff'); s.seg([(ex - sd * 3, ey - 1.6), (ex + sd * 3.4, ey - 3.6)], '#1e0c2c')
    s.poly([(37, 27 + hy), (43, 27 + hy), (40, 35 + hy)], MO, bias=.08); s.seg([(38, 30 + hy), (42, 30 + hy)], MO[1])
    if pose == 'eclat':   # rayons renvoyés
        for i in range(8):
            a = i * math.pi / 4 + .39; r0, r1 = 8, 11 + (f + i) % 2 * 3; s.seg([(40 + math.cos(a) * r0, 50 + b * .6 + math.sin(a) * r0), (40 + math.cos(a) * r1, 50 + b * .6 + math.sin(a) * r1)], '#ffffff')
    if st:
        dizzy(s, 40, 12, 13, f)
        for i in range(6):
            s.px([(18 + i * 9, 62 + (i * 5 + f) % 7), (19 + i * 9, 62 + (i * 5 + f) % 7)], '#a8ecff' if i % 2 else '#ffffff')
    return s.outline()


GEANTS = {
    'Gloutombre': (gloutombre, [('repos', 'Repos'), ('avale', 'Avale les tirs'), ('crache', 'Recrache tout'), ('gave', 'Gavé : point faible')]),
    'Enclumor': (enclumor, [('repos', 'Repos'), ('attire', 'Attire'), ('repousse', 'Repousse'), ('sonne', 'Sonné')]),
    'Miroitelle': (miroitelle, [('repos', 'Repos'), ('reflets', 'Appelle ses reflets'), ('eclat', 'Renvoie la lumière'), ('fele', 'Miroirs fêlés')]),
}


def planche(path, noms=None, k=3, f=0, police=None):
    from PIL import Image, ImageDraw, ImageFont
    import glob
    ft = police or [g for g in glob.glob('/usr/share/fonts/**/*.ttf', recursive=True) if 'DejaVuSans-Bold.' in g or 'LiberationSans-Bold.' in g][0]
    F = ImageFont.truetype(ft, 17); noms = noms or list(GEANTS); cw, ch = W * k + 10, H * k + 34; o = Image.new('RGB', (cw * 4 + 10, (ch + 24) * len(noms) + 6), (29, 22, 40)); d = ImageDraw.Draw(o)
    for r, n in enumerate(noms):
        fn, P = GEANTS[n]; y = 6 + r * (ch + 24); d.text((12, y + 2), n, fill=(242, 193, 78), font=F)
        for c, (p, t) in enumerate(P):
            x = 10 + c * cw; d.rectangle([x, y + 26, x + W * k, y + 26 + H * k], fill=(56, 44, 74)); m = fn(p, f).img(k); o.paste(m, (x, y + 26), m); d.text((x + W * k / 2, y + H * k + 40), t, fill=(220, 212, 232), font=F, anchor='mm')
    o.save(path)


if __name__ == '__main__':
    import sys
    planche(sys.argv[1], sys.argv[2:] or None)
