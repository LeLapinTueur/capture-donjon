"""Capture Donjon — outils/lot3.py : créatures 19 à 26.
Normal : tatous (carapace à bandes, grandes oreilles, queue-massue).
Normal/Vol : écureuils volants à chapeau de gland (grosse queue en volute, cape de feuilles).
Poison : grenouilles venimeuses (violet à pois jaunes, pustules qui luisent).
Électrik : escargots dynamo (coquille-bobine en cuivre, antennes à étincelles)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== TATOUS =====================
PT = dict(o='#1e1410', e='#1e1410', w='#ffffff', h='#b0a088', hd='#7a6a58', hl='#d8cbb0', s='#e8b8a0', sd='#c08870', sl='#ffd8c8',
          n='#5a3a3a', k='#ff8a9a', c='#8a7a66')


def bands(s, cx, y0, y1, rx, b, vertical=False):
    for y in range(y0, y1 + 1, 3):
        if vertical:
            s.line([(y, cx - rx), (y, cx + rx)], 'hd')
        else:
            s.line([(cx - rx, y + b), (cx + rx, y + b)], 'hd')


def s19(view, f):
    s = Spr(PT); b = bob(f)
    if view == 'side':
        for x in (9, 13, 18):
            s.rect(x + (swing(f) if x != 13 else -swing(f)), 26, x + 1 + (swing(f) if x != 13 else -swing(f)), 28, 'sd')
        s.poly([(7, 22 + b), (2, 25 + b), (7, 24 + b)], 's', ('sd', None))
        P = s.ell(13, 20 + b, 7.6, 6.6, 'h', ('hd', 'hl'))
        for x in (9, 12, 15, 18):
            s.line([(x, 15 + b), (x + 1, 25 + b)], 'hd')
        s.ell(21, 13 + b, 1.6, 4.2, 's', ('sd', None), rot=.3)
        s.ell(22, 21 + b, 4, 3.6, 's', ('sd', 'sl'))
        s.poly([(24, 20 + b), (29, 22 + b), (24, 24 + b)], 's', ('sd', None)); s.px([(29, 22 + b)], 'n')
        eye_side(s, 22, 19 + b, h=2)
    else:
        s.rect(10, 27, 11, 28 - lift(f, -1), 'sd'); s.rect(20, 27, 21, 28 - lift(f, 1), 'sd')
        s.ell(16, 19 + b, 9.4, 7.6, 'h', ('hd', 'hl'))
        bands(s, 16, 15, 24, 9, b)
        if view == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 5, 14 + b, 1.8, 4.4, 's', ('sd', 'k'), rot=sd * .35)
            s.ell(16, 22 + b, 5, 4.4, 's', ('sd', 'sl'))
            s.ell(16, 26 + b, 2, 1.8, 's', ('sd', None)); s.px([(15, 26 + b), (16, 26 + b)], 'n')
            eyes(s, 20 + b, 13, 17, 'dot'); s.px([(12, 23 + b), (19, 23 + b)], 'k')
        else:
            s.poly([(15, 24 + b), (16, 30), (17, 24 + b)], 's', ('sd', None))
    return s.outline()


def spikes(s, cx, cy, r, a0, a1, n, b, L=3):
    for i in range(n):
        a = math.radians(a0 + (a1 - a0) * i / max(1, n - 1))
        p = (cx + math.cos(a) * r, cy + math.sin(a) * r * .85 + b)
        s.poly([(p[0] - 1.4, p[1] + .6), (p[0] + math.cos(a) * L, p[1] + math.sin(a) * L), (p[0] + 1.4, p[1] + .6)], 'hl', ('hd', None))


def club(s, x, y):
    s.ell(x, y, 3, 2.6, 'h', ('hd', 'hl'))
    s.px([(x - 3, y - 2), (x + 2, y - 3), (x + 3, y + 1)], 'hl')


def s20(view, f):
    s = Spr(PT); b = bob(f)
    if view == 'side':
        for x in (8, 12, 18):
            s.rect(x + (swing(f) if x != 12 else -swing(f)), 25, x + 2 + (swing(f) if x != 12 else -swing(f)), 28, 'sd')
        s.line([(6, 21 + b), (2, 18 + b)], 's', w=2); club(s, 3, 16 + b)
        s.ell(13, 18 + b, 8.6, 7.6, 'h', ('hd', 'hl'))
        spikes(s, 13, 18, 8, 200, 330, 6, b)
        for x in (8, 11, 14, 17):
            s.line([(x, 12 + b), (x + 1, 24 + b)], 'hd')
        s.ell(21, 10 + b, 1.8, 4.4, 's', ('sd', None), rot=.3)
        s.ell(22, 19 + b, 4.4, 4, 's', ('sd', 'sl'))
        s.poly([(25, 18 + b), (30, 20 + b), (25, 22 + b)], 's', ('sd', None)); s.px([(30, 20 + b)], 'n')
        eye_side(s, 22, 17 + b, 'angry', h=2)
    else:
        s.rect(9, 26, 11, 28 - lift(f, -1), 'sd'); s.rect(20, 26, 22, 28 - lift(f, 1), 'sd')
        if view == 'front':
            s.line([(24, 22 + b), (28, 17 + b)], 's', w=2); club(s, 28, 15 + b)
        s.ell(16, 18 + b, 10.4, 8.4, 'h', ('hd', 'hl'))
        spikes(s, 16, 18, 10, 195, 345, 7, b)
        bands(s, 16, 13, 24, 10, b)
        if view == 'front':
            for sd in (-1, 1):
                s.ell(16 + sd * 5.4, 12 + b, 1.9, 4.6, 's', ('sd', 'k'), rot=sd * .35)
            s.ell(16, 21 + b, 5.6, 4.8, 's', ('sd', 'sl'))
            s.ell(16, 25.5 + b, 2.2, 2, 's', ('sd', None)); s.px([(15, 26 + b), (16, 26 + b)], 'n')
            eyes(s, 19 + b, 13, 17, 'angry', h=2)
        else:
            s.line([(16, 24 + b), (16, 28 + b)], 's', w=2); club(s, 16.5, 29)
    return s.outline()


# ===================== ÉCUREUILS VOLANTS =====================
PV = dict(o='#1e140e', e='#1e140e', w='#ffffff', b='#b07850', bd='#7a4e2e', bl='#d8a678', c='#f2dcbc', a='#7a4a22', ad='#4e2c12',
          al='#a8703a', g='#6abf4a', gd='#3a8a2a', gl='#a8e07a', k='#ff9aa0', n='#3a2216')


def acorn(s, cx, cy, rx, ry, b, leaf=False):
    s.ell(cx, cy + b, rx, ry, 'a', ('ad', 'al'))
    for x in range(int(cx - rx) + 1, int(cx + rx), 2):
        s.px([(x, int(cy + b))], 'ad')
    s.rect(int(cx), int(cy - ry - 1 + b), int(cx), int(cy - ry + b), 'ad', ol=False)
    if leaf:
        s.ell(cx + 3, cy - ry - .5 + b, 2.6, 1.4, 'g', ('gd', 'gl'), rot=-.4)


def curl_tail(s, cx, cy, rx, ry, b, rot=.3):
    s.ell(cx, cy + b, rx, ry, 'b', ('bd', 'bl'), rot=rot)
    s.ell(cx - .8, cy - 1 + b, rx * .45, ry * .45, 'bl', None, ol=False, rot=rot)
    s.px([(int(cx - 1), int(cy - 1 + b))], 'bd')


def s21(view, f):
    s = Spr(PV); b = bob(f)
    if view == 'side':
        s.rect(12 + swing(f), 26, 13 + swing(f), 28, 'bd'); s.rect(17 - swing(f), 26, 18 - swing(f), 28, 'bd')
        curl_tail(s, 7, 15, 5, 7.4, b, -.3)
        s.ell(15, 22 + b, 6, 5.6, 'b', ('bd', 'bl'))
        s.ell(17, 23 + b, 3, 3.4, 'c', None, ol=False)
        s.poly([(12, 21 + b), (9, 26 + b), (16, 25 + b)], 'bd')
        s.ell(19, 15 + b, 5, 4.6, 'b', ('bd', 'bl'))
        acorn(s, 18.5, 11, 4.6, 2.4, b)
        s.ell(22, 17 + b, 2.4, 2, 'c', None, ol=False); s.px([(24, 16 + b)], 'n')
        eye_side(s, 20, 13 + b, h=3)
    else:
        s.rect(12, 26, 13, 28 - lift(f, -1), 'bd'); s.rect(18, 26, 19, 28 - lift(f, 1), 'bd')
        if view == 'front':
            curl_tail(s, 24, 14, 5, 7.6, b, .3)
        for sd in (-1, 1):
            s.poly([(16 + sd * 5, 20 + b), (16 + sd * 10, 24 + b), (16 + sd * 6, 26 + b)], 'bd')
        s.ell(16, 22 + b, 6.2, 5.8, 'b', ('bd', 'bl'))
        s.ell(16, 15 + b, 5.6, 5, 'b', ('bd', 'bl'))
        acorn(s, 16, 10.5, 5.2, 2.6, b)
        if view == 'front':
            s.ell(16, 23 + b, 3.6, 3.8, 'c', None, ol=False)
            s.ell(16, 17.5 + b, 2.6, 1.8, 'c', None, ol=False); s.px([(15, 17 + b), (16, 17 + b)], 'n')
            eyes(s, 13 + b, 12, 18, h=3); s.px([(11, 17 + b), (20, 17 + b)], 'k')
        else:
            curl_tail(s, 16, 19, 5.4, 7.6, b, 0)
    return s.outline()


def cape(s, sd, b, fw):
    pts = [(16 + sd * 4, 14 + b), (16 + sd * 14, 12 + fw), (16 + sd * 15.5, 16 + fw), (16 + sd * 14, 20 + fw), (16 + sd * 15, 24 + fw), (16 + sd * 6, 27 + b)]
    s.poly(pts, 'b', ('bd', 'bl'), sh=(.35, .5))
    for (x, y) in ((14.5, 15), (15, 20), (14.5, 24)):
        s.ell(16 + sd * x, y + fw, 1.8, 1.2, 'g', ('gd', 'gl'), ol=False, rot=sd * .5)


def s22(view, f):
    s = Spr(PV); b = bob(f); fw = [0, 1, 0, 1][f]
    if view == 'side':
        s.rect(12 + swing(f), 26, 13 + swing(f), 28, 'bd'); s.rect(17 - swing(f), 26, 18 - swing(f), 28, 'bd')
        curl_tail(s, 6, 13, 5.6, 8.6, b, -.3)
        s.poly([(14, 15 + b), (3, 22 + fw), (6, 26 + fw), (16, 27 + b)], 'bd', ('ad', None))
        s.ell(5, 23 + fw, 1.8, 1.2, 'g', ('gd', 'gl'), ol=False)
        s.ell(16, 21 + b, 6.4, 6.4, 'b', ('bd', 'bl'))
        s.ell(18, 22 + b, 3.4, 4, 'c', None, ol=False)
        s.ell(20, 12 + b, 5.4, 4.8, 'b', ('bd', 'bl'))
        acorn(s, 19.5, 7.5, 5, 2.6, b, leaf=True)
        s.ell(23, 14 + b, 2.6, 2, 'c', None, ol=False); s.px([(25, 13 + b)], 'n')
        eye_side(s, 21, 10 + b, 'angry', h=3)
    else:
        s.rect(12, 26, 13, 28 - lift(f, -1), 'bd'); s.rect(18, 26, 19, 28 - lift(f, 1), 'bd')
        if view == 'front':
            curl_tail(s, 25, 9, 5, 7.6, b, .4)
        cape(s, -1, b, fw); cape(s, 1, b, fw)
        s.ell(16, 21 + b, 6.4, 6.4, 'b', ('bd', 'bl'))
        s.ell(16, 13 + b, 5.8, 5.2, 'b', ('bd', 'bl'))
        acorn(s, 16, 8, 5.6, 2.8, b, leaf=True)
        if view == 'front':
            s.ell(16, 22 + b, 3.8, 4.4, 'c', None, ol=False)
            s.ell(16, 15.5 + b, 2.8, 1.8, 'c', None, ol=False); s.px([(15, 15 + b), (16, 15 + b)], 'n')
            eyes(s, 11 + b, 12, 18, 'angry', h=3)
        else:
            curl_tail(s, 16, 18, 5.6, 8, b, 0)
    return s.outline()


# ===================== GRENOUILLES VENIMEUSES =====================
PG = dict(o='#160c1e', e='#160c1e', w='#ffffff', b='#7a3ac8', bd='#4e1e8a', bl='#b07af0', y='#ffd23f', yd='#d4a00f', g='#9cff5a',
          gd='#4ac02a', m='#2a0e3a', k='#ff7aa8', u='#e8d0ff')


def bulge_eyes(s, cx, cy, gap, r, b, style='round'):
    for sd in (-1, 1):
        s.ell(cx + sd * gap, cy + b, r, r, 'b', ('bd', 'bl'))
        x = int(cx + sd * gap) - 1
        s.rect(x, int(cy - 1 + b), x + 1, int(cy + b), 'y', ol=False); s.px([(x + (1 if sd < 0 else 0), int(cy + b))], 'e')
        if style == 'angry':
            s.px([(x - 1, int(cy - 2 + b)), (x, int(cy - 2 + b)), (x + 1, int(cy - 2 + b)), (x + 2, int(cy - 2 + b))], 'o')


def frog_feet(s, f, y, xs):
    for i, x in enumerate(xs):
        sd = -1 if x < 16 else 1
        yy = y - lift(f, sd)
        s.px([(x - 1, yy), (x, yy), (x + 1, yy), (x - 1, yy - 1), (x + 1, yy - 1)], 'bl')


def spots(s, pts, b, col='y'):
    for (x, y) in pts:
        s.px([(x, y + b), (x + 1, y + b)], col)


def s23(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        s.ell(10, 24 + b, 4.4, 3.4, 'b', ('bd', 'bl'))
        s.rect(7 + swing(f), 28, 9 + swing(f), 28, 'bl'); s.rect(19 - swing(f), 28, 20 - swing(f), 28, 'bl')
        s.ell(15, 23 + b, 8.6, 5.4, 'b', ('bd', 'bl'))
        s.ell(19, 18 + b, 3, 3, 'b', ('bd', 'bl'))
        s.rect(19, 17 + b, 20, 18 + b, 'y', ol=False); s.px([(20, 18 + b)], 'e')
        s.line([(17, 24 + b), (23, 23 + b)], 'm'); s.line([(19, 26 + b), (20, 28)], 'bd')
        spots(s, [(10, 19), (14, 18), (8, 22), (13, 22)], b)
    else:
        frog_feet(s, f, 29, (8, 24) if view == 'front' else (9, 23))
        s.ell(16, 23 + b, 10, 6, 'b', ('bd', 'bl'))
        bulge_eyes(s, 16, 17.5, 5, 3, b)
        if view == 'front':
            s.line([(10, 24 + b), (13, 25 + b), (19, 25 + b), (22, 24 + b)], 'm'); s.px([(9, 23 + b), (23, 23 + b)], 'k')
            spots(s, [(8, 21), (22, 21), (12, 27)], b)
        else:
            spots(s, [(10, 21), (15, 22), (20, 20), (12, 25), (19, 25), (16, 19)], b)
    return s.outline()


def warts(s, pts, b):
    for (x, y) in pts:
        s.ell(x, y + b, 1.4, 1.4, 'g', ('gd', None), ol=True)


def s24(view, f):
    s = Spr(PG); b = bob(f)
    if view == 'side':
        s.ell(9, 22 + b, 5.6, 4.6, 'b', ('bd', 'bl'))
        s.rect(5 + swing(f), 28, 8 + swing(f), 28, 'bl'); s.rect(20 - swing(f), 28, 22 - swing(f), 28, 'bl')
        s.ell(15, 21 + b, 9.6, 7, 'b', ('bd', 'bl'))
        s.ell(22, 24 + b, 3.2, 2.6, 'u', None, ol=True)
        s.ell(20, 14 + b, 3.4, 3.4, 'b', ('bd', 'bl'))
        s.rect(20, 13 + b, 21, 14 + b, 'y', ol=False); s.px([(21, 14 + b)], 'e'); s.px([(19, 11 + b), (20, 11 + b), (21, 11 + b)], 'o')
        s.line([(18, 21 + b), (25, 20 + b)], 'm'); s.line([(20, 24 + b), (21, 28)], 'bd')
        warts(s, [(9, 15), (13, 13), (7, 19), (12, 18), (16, 16)], b)
    else:
        frog_feet(s, f, 29, (7, 25) if view == 'front' else (8, 24))
        s.ell(16, 21 + b, 11.4, 7.6, 'b', ('bd', 'bl'))
        bulge_eyes(s, 16, 14, 6, 3.4, b, 'angry')
        if view == 'front':
            s.ell(16, 26 + b, 4, 2.4, 'u', None, ol=True)
            s.line([(8, 22 + b), (12, 23 + b), (20, 23 + b), (24, 22 + b)], 'm')
            warts(s, [(16, 12), (5.5, 19), (26.5, 19), (9, 16), (23, 16)], b)
        else:
            warts(s, [(16, 15), (11, 18), (21, 18), (8, 22), (24, 22), (16, 23), (13, 26), (19, 26)], b)
    return s.outline()


# ===================== ESCARGOTS DYNAMO =====================
PZ = dict(o='#1a1408', e='#1a1408', w='#ffffff', s='#d08a3a', sd='#8a4f1e', sl='#ffc070', b='#ffe066', bd='#d4a91f', bl='#fff4b0',
          c='#7af0ff', cl='#e8ffff', k='#ff9a7a', m='#5a3a10', u='#b06a2a')


def spiral(s, cx, cy, r, b, col='sd', turns=1.6):
    pts = []
    for i in range(40):
        t = i / 39; a = t * turns * 2 * math.pi; rr = r * (1 - t * .85)
        pts.append((cx + math.cos(a) * rr, cy + math.sin(a) * rr + b))
    s.line(pts, col)


def spark(s, x, y, f, big=False):
    if f % 2 == 0:
        s.px([(x, y), (x + 1, y - 1), (x - 1, y + 1)], 'c')
        if big:
            s.px([(x + 2, y - 2), (x - 2, y + 2), (x + 2, y), (x - 2, y)], 'cl')
    else:
        s.px([(x, y - 1), (x, y + 1), (x - 1, y), (x + 1, y)], 'c')
        if big:
            s.px([(x, y - 2), (x, y + 2)], 'cl')


def stalks(s, pts, b, f):
    for (x0, y0, x1, y1) in pts:
        s.line([(x0, y0 + b), (x1, y1 + b)], 'bd')
        s.ell(x1, y1 + b - 1, 1.8, 1.8, 'w', None)
        s.px([(int(x1), int(y1 + b - 1))], 'e')
        spark(s, int(x1) + (1 if x1 > 16 else -2), int(y1 + b - 4), f)


def s25(view, f):
    s = Spr(PZ); b = bob(f)
    if view == 'side':
        sw = swing(f)
        s.ell(17 + sw * .3, 26, 10, 2.8, 'b', ('bd', 'bl'))
        s.ell(12, 17 + b, 7.4, 7.4, 's', ('sd', 'sl'))
        spiral(s, 12, 17, 6, b)
        s.ell(24, 21 + b, 3.4, 4.4, 'b', ('bd', 'bl'))
        stalks(s, [(24, 18, 26, 11), (23, 18, 22, 12)], b, f)
        s.px([(27, 23 + b)], 'm'); s.px([(25, 23 + b)], 'k')
        spark(s, 5, 12 + b, f + 1)
    else:
        s.ell(16, 26, 9, 3, 'b', ('bd', 'bl'))
        s.ell(16, 14 + b, 8.4, 8.4, 's', ('sd', 'sl'))
        spiral(s, 16, 14, 7, b, turns=1.7)
        if view == 'front':
            s.ell(16, 22 + b, 5.6, 4.6, 'b', ('bd', 'bl'))
            stalks(s, [(14, 19, 11, 11), (18, 19, 21, 11)], b, f)
            eyes(s, 21 + b, 13, 17, 'dot'); s.px([(15, 24 + b), (16, 24 + b)], 'm'); s.px([(12, 23 + b), (19, 23 + b)], 'k')
        else:
            stalks(s, [(14, 9, 11, 3), (18, 9, 21, 3)], b, f)
        spark(s, 6, 8 + b, f + 1); spark(s, 26, 18 + b, f)
    return s.outline()


def coil(s, cx, y_top, y_bot, w0, w1, b):
    n = 0
    y = y_bot
    while y > y_top:
        t = (y_bot - y) / (y_bot - y_top); w = w0 + (w1 - w0) * t
        s.rect(cx - w, y - 2 + b, cx + w - 1, y + b, 'u' if n % 2 else 's', ('sd', 'sl'))
        y -= 3; n += 1
    s.ell(cx, y_top - 1 + b, 3.2, 3.2, 'c', (None, 'cl'))


def s26(view, f):
    s = Spr(PZ); b = bob(f)
    arcs = [[(13, 4), (10, 7), (12, 9), (8, 12)], [(19, 4), (23, 6), (21, 9), (25, 11)]]
    if view == 'side':
        sw = swing(f)
        s.ell(16 + sw * .3, 26, 12, 3, 'b', ('bd', 'bl'))
        coil(s, 11, 6, 24, 7, 2.5, b)
        s.ell(24, 19 + b, 4, 5.4, 'b', ('bd', 'bl'))
        stalks(s, [(25, 15, 27, 8), (23, 15, 21, 9)], b, f)
        eye_side(s, 25, 18 + b, 'angry', h=2) if False else None
        s.px([(27, 21 + b)], 'm')
        s.line([(p[0] - 2, p[1] + b) for p in arcs[f % 2]], 'c')
    else:
        s.ell(16, 26, 11, 3.2, 'b', ('bd', 'bl'))
        coil(s, 16, 6, 23, 8, 2.8, b)
        if view == 'front':
            s.ell(16, 22 + b, 6.4, 5, 'b', ('bd', 'bl'))
            stalks(s, [(13, 18, 9, 11), (19, 18, 23, 11)], b, f)
            eyes(s, 20 + b, 13, 17, 'dot'); s.px([(14, 24 + b), (15, 25 + b), (16, 25 + b), (17, 24 + b)], 'm')
        s.line([(p[0], p[1] + b) for p in arcs[f % 2]], 'c'); s.line([(32 - p[0], p[1] + b) for p in arcs[(f + 1) % 2]], 'c')
    return s.outline()


SPECIES = {19: (s19, PT), 20: (s20, PT), 21: (s21, PV), 22: (s22, PV), 23: (s23, PG), 24: (s24, PG), 25: (s25, PZ), 26: (s26, PZ)}
