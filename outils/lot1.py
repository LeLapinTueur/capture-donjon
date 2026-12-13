"""Capture Donjon — outils/lot1.py : créatures 1 à 9 (les trois lignées de départ).
Plante/Poison : mandragores (corps-racine, feuilles, baies toxiques violettes).
Feu : hérissons de braises (corps charbon, piquants incandescents, fissures de lave).
Eau : gouttes-carpes (corps en goutte, nageoires corail, crête de vague)."""
import math
from pixel import Spr, eyes, eye_side, bob, lift, swing

# ===================== PLANTE / POISON =====================
PP = dict(o='#1a1220', e='#1a1220', w='#ffffff', b='#f2e4c4', bd='#c9a578', bl='#fffaf0', g='#5cc45a', gd='#2f8a44', gl='#a8ea80',
          p='#9a52d0', pd='#5e2a8a', pl='#d3a0ff', k='#ff9ab0', r='#a8784a', y='#ffd84a')


def roots(s, view, f, b, x0=13, x1=18, top=26, w=1):
    if view == 'side':
        sw = swing(f)
        s.rect(x0 + sw, top + b, x0 + sw + w, 29, 'r')
        s.rect(x1 - sw, top + b, x1 - sw + w, 29, 'r')
    else:
        s.rect(x0, top + b, x0 + w, 29 - lift(f, -1), 'r')
        s.rect(x1, top + b, x1 + w, 29 - lift(f, 1), 'r')


def leaf(s, base, tip, wdt, col=('g', ('gd', 'gl'))):
    (bx, by), (tx, ty) = base, tip
    dx, dy = tx - bx, ty - by; L = math.hypot(dx, dy) or 1; nx, ny = -dy / L * wdt, dx / L * wdt
    mx, my = bx + dx * .55, by + dy * .55
    s.poly([(bx, by), (mx + nx, my + ny), (tx, ty), (mx - nx, my - ny)], col[0], col[1])
    s.line([(bx + dx * .15, by + dy * .15), (bx + dx * .8, by + dy * .8)], 'gd')


def berries(s, pts, r=1.6):
    for (x, y) in pts:
        s.ell(x, y, r, r, 'p', ('pd', 'pl'))


def s1(view, f):
    s = Spr(PP); b = bob(f)
    roots(s, view, f, b)
    if view == 'side':
        leaf(s, (15, 15 + b), (9, 7 + b), 2.4)
        s.line([(16, 15 + b), (17, 10 + b)], 'gd'); berries(s, [(17.5, 9.5 + b)])
        s.ell(16, 21 + b, 6.5, 6.6, 'b', ('bd', 'bl'))
        leaf(s, (17, 15 + b), (23, 8 + b), 2.2)
        eye_side(s, 19, 19 + b); s.px([(22, 23 + b)], 'e'); s.px([(18, 23 + b)], 'k')
        s.px([(13, 18 + b), (12, 22 + b), (14, 25 + b)], 'bd')
    else:
        s.line([(16, 15 + b), (16, 10 + b)], 'gd'); berries(s, [(15, 9 + b), (17.6, 9.8 + b)], 1.5)
        leaf(s, (15, 15 + b), (7, 8 + b), 2.4); leaf(s, (17, 15 + b), (25, 8 + b), 2.4)
        s.ell(16, 21 + b, 7, 6.8, 'b', ('bd', 'bl'))
        if view == 'front':
            eyes(s, 19 + b, 12, 18); s.px([(11, 23 + b), (20, 23 + b)], 'k'); s.px([(15, 24 + b), (16, 24 + b)], 'e')
        else:
            s.px([(12, 19 + b), (13, 22 + b), (19, 18 + b), (20, 23 + b), (16, 25 + b)], 'bd')
    return s.outline()


def s2(view, f):
    s = Spr(PP); b = bob(f)
    roots(s, view, f, b, 12, 18, 26, 1)
    if view == 'side':
        leaf(s, (14, 13 + b), (7, 3 + b), 2.6)
        berries(s, [(11, 12 + b), (9.5, 14 + b)], 1.5)
        s.ell(16, 19 + b, 7, 8.2, 'b', ('bd', 'bl'))
        leaf(s, (17, 12 + b), (22, 2 + b), 2.4)
        leaf(s, (18, 20 + b), (24, 26 + b), 2.0)
        eye_side(s, 19, 17 + b, 'angry'); s.px([(22, 21 + b), (21, 22 + b)], 'e'); s.px([(18, 21 + b)], 'k')
    else:
        berries(s, [(8.5, 13 + b), (10.5, 15 + b), (23.5, 13 + b), (21.5, 15 + b)], 1.5)
        leaf(s, (14, 12 + b), (8, 3 + b), 2.4); leaf(s, (18, 12 + b), (24, 3 + b), 2.4); leaf(s, (16, 12 + b), (16, 1 + b), 2.4)
        leaf(s, (11, 20 + b), (4, 26 + b), 2.2); leaf(s, (21, 20 + b), (28, 26 + b), 2.2)
        s.ell(16, 19 + b, 7.2, 8.4, 'b', ('bd', 'bl'))
        if view == 'front':
            eyes(s, 17 + b, 12, 18, 'angry'); s.px([(11, 21 + b), (20, 21 + b)], 'k'); s.px([(14, 22 + b), (15, 23 + b), (16, 23 + b), (17, 22 + b)], 'e')
        else:
            s.px([(12, 16 + b), (13, 21 + b), (19, 15 + b), (20, 22 + b), (16, 24 + b), (15, 18 + b)], 'bd')
    return s.outline()


def flower(s, cx, cy, n=5, rr=4.0, pw=2.6, ph=1.9):
    for i in range(n):
        a = -math.pi / 2 + i * 2 * math.pi / n
        s.ell(cx + math.cos(a) * rr, cy + math.sin(a) * rr * .8, pw, ph, 'p', ('pd', 'pl'), rot=a)
    s.ell(cx, cy, 2.2, 2.0, 'y', ('r', None))


def s3(view, f):
    s = Spr(PP); b = bob(f)
    if view == 'side':
        sw = swing(f)
        for x in (11 + sw, 19 - sw):
            s.rect(x, 25 + b, x + 2, 29, 'r')
        leaf(s, (12, 18 + b), (3, 13 + b), 2.6)
        s.ell(16, 20 + b, 9.5, 8.2, 'b', ('bd', 'bl'))
        flower(s, 15, 9 + b, 5, 3.6, 2.4, 1.8)
        leaf(s, (20, 21 + b), (27, 27 + b), 2.2)
        eye_side(s, 21, 18 + b, 'angry'); s.px([(24, 22 + b), (23, 23 + b)], 'e')
        s.px([(11, 21 + b), (14, 24 + b), (12, 17 + b)], 'p')
    else:
        for sd in (-1, 1):
            x = 16 + sd * 5 - (2 if sd < 0 else 0)
            s.rect(x, 25 + b, x + 2, 29 - lift(f, sd), 'r')
        leaf(s, (9, 19 + b), (2, 26 + b), 2.4); leaf(s, (23, 19 + b), (30, 26 + b), 2.4)
        leaf(s, (11, 14 + b), (4, 9 + b), 2.4); leaf(s, (21, 14 + b), (28, 9 + b), 2.4)
        s.ell(16, 20 + b, 10, 8.4, 'b', ('bd', 'bl'))
        flower(s, 16, 8 + b)
        if view == 'front':
            eyes(s, 18 + b, 11, 19, 'angry'); s.px([(10, 22 + b), (21, 22 + b)], 'k')
            s.px([(14, 23 + b), (15, 24 + b), (16, 24 + b), (17, 23 + b)], 'e')
            s.px([(8, 23 + b), (24, 24 + b), (12, 26 + b), (20, 26 + b)], 'p')
        else:
            s.px([(10, 18 + b), (22, 17 + b), (13, 23 + b), (19, 24 + b), (16, 20 + b)], 'p')
    return s.outline()


# ===================== FEU =====================
PF = dict(o='#1a0f14', e='#1a0f14', w='#ffffff', c='#4a3a48', cd='#2c2030', cl='#6e5a6a', q='#ff8a3d', qd='#d4501f', ql='#ffd166',
          s='#f2d2a8', sd='#c9a07a', n='#2a1a22', k='#ff7a7a', y='#fff1a8')


def quills(s, cx, cy, a0, a1, n, r0, r1, wd=.32, jitter=None):
    for i in range(n):
        a = math.radians(a0 + (a1 - a0) * i / max(1, n - 1))
        rr = r1 * (jitter[i % len(jitter)] if jitter else 1)
        ca, sa = math.cos(a), math.sin(a)
        p1 = (cx + math.cos(a - wd) * r0, cy + math.sin(a - wd) * r0)
        p2 = (cx + math.cos(a + wd) * r0, cy + math.sin(a + wd) * r0)
        s.poly([p1, (cx + ca * rr, cy + sa * rr), p2], 'q', ('qd', 'ql'), sh=(.35, .3))


def feet(s, xs, y, col, b=0, f=0, w=2):
    for i, x in enumerate(xs):
        sd = -1 if i == 0 else 1
        s.rect(x, y + b - 0, x + w - 1, y + 1 - lift(f, sd), col)


def s4(view, f):
    s = Spr(PF); b = bob(f)
    if view == 'side':
        sw = swing(f)
        s.rect(11 + sw, 27, 12 + sw, 29, 'cd'); s.rect(18 - sw, 27, 19 - sw, 29, 'cd')
        quills(s, 14, 21 + b, 140, 290, 6, 5, 11, jitter=[1, .9, 1.05])
        s.ell(15, 22 + b, 8, 6.4, 'c', ('cd', 'cl'))
        s.ell(22, 24 + b, 3.6, 2.6, 's', ('sd', None))
        s.px([(25, 23 + b), (25, 24 + b)], 'n')
        eye_side(s, 18, 20 + b, 'shine', h=2)
        s.px([(10, 22 + b), (11, 23 + b), (13, 25 + b)], 'q')
    else:
        s.rect(11, 27, 13, 29 - lift(f, -1), 'cd'); s.rect(18, 27, 20, 29 - lift(f, 1), 'cd')
        quills(s, 16, 21 + b, 190 if view == 'front' else 170, 350 if view == 'front' else 370, 8 if view == 'front' else 10, 5.5, 13, jitter=[1, .88, 1.1, .94], wd=.3)
        s.ell(16, 22 + b, 8.2, 6.8, 'c', ('cd', 'cl'))
        if view == 'front':
            s.ell(16, 24.5 + b, 5, 3.4, 's', ('sd', None), ol=False)
            s.px([(15, 23 + b), (16, 23 + b)], 'n'); s.px([(15, 26 + b), (16, 26 + b)], 'sd')
            eyes(s, 19 + b, 12, 18, 'shine', h=2)
            s.px([(9, 22 + b), (10, 23 + b), (22, 21 + b), (23, 22 + b)], 'q')
        else:
            s.px([(12, 22 + b), (13, 23 + b), (19, 21 + b), (20, 24 + b), (16, 25 + b)], 'q')
    return s.outline()


def s5(view, f):
    s = Spr(PF); b = bob(f)
    if view == 'side':
        sw = swing(f)
        s.rect(12 + sw, 25, 14 + sw, 29, 'cd'); s.rect(18 - sw, 25, 20 - sw, 29, 'cd')
        quills(s, 13, 17 + b, 120, 300, 8, 5, 13, jitter=[1, .85, 1.1, .95])
        s.ell(15, 18 + b, 7.5, 8.2, 'c', ('cd', 'cl'))
        s.ell(17, 21 + b, 4, 4.5, 's', ('sd', None), ol=False)
        s.ell(22, 15 + b, 3.4, 2.4, 's', ('sd', None)); s.px([(25, 14 + b), (25, 15 + b)], 'n')
        eye_side(s, 18, 12 + b, 'shineA', h=2)
        s.rect(18, 19 + b, 23, 20 + b, 'c'); s.px([(24, 19 + b), (24, 20 + b)], 'ql')
        s.px([(9, 19 + b), (10, 20 + b), (11, 23 + b)], 'q')
    else:
        s.rect(11, 25, 13, 29 - lift(f, -1), 'cd'); s.rect(18, 25, 20, 29 - lift(f, 1), 'cd')
        quills(s, 16, 17 + b, 170 if view == 'front' else 150, 370 if view == 'front' else 390, 9 if view == 'front' else 11, 5.5, 13.5, jitter=[1, .85, 1.12, .95, 1.05])
        s.ell(16, 18 + b, 8, 8.4, 'c', ('cd', 'cl'))
        for sd in (-1, 1):
            x = 16 + sd * 9
            s.rect(min(x, x - sd * 2), 19 + b, max(x, x - sd * 2), 22 + b, 'c')
            s.px([(x, 23 + b), (x - sd, 23 + b)], 'ql')
        if view == 'front':
            s.ell(16, 21 + b, 4.5, 4.6, 's', ('sd', None), ol=False)
            s.ell(16, 15.5 + b, 3.6, 2.2, 's', None, ol=False); s.px([(15, 15 + b), (16, 15 + b)], 'n')
            eyes(s, 11 + b, 12, 18, 'shineA', h=3)
            s.px([(9, 17 + b), (10, 18 + b), (22, 16 + b), (23, 17 + b), (16, 24 + b)], 'q')
        else:
            s.px([(12, 15 + b), (13, 18 + b), (19, 14 + b), (20, 19 + b), (16, 22 + b)], 'q')
    return s.outline()


def wing(s, side, b, big=1.0):
    sd = side
    pts = [(16 + sd * 4, 14 + b), (16 + sd * 15 * big, 3 + b), (16 + sd * 13 * big, 9 + b), (16 + sd * 15.5 * big, 11 + b),
           (16 + sd * 12.5 * big, 15 + b), (16 + sd * 14.5 * big, 18 + b), (16 + sd * 10, 19 + b), (16 + sd * 6, 21 + b)]
    s.poly(pts, 'q', ('qd', 'ql'), sh=(.25, .25))
    s.line([(16 + sd * 5, 15 + b), (16 + sd * 14 * big, 5 + b)], 'qd')


def s6(view, f):
    s = Spr(PF); b = bob(f)
    if view == 'side':
        sw = swing(f)
        s.rect(12 + sw, 24, 14 + sw, 29, 'cd'); s.rect(18 - sw, 24, 20 - sw, 29, 'cd')
        s.poly([(14, 15 + b), (2, 2 + b), (4, 9 + b), (1, 12 + b), (5, 15 + b), (2, 19 + b), (9, 20 + b)], 'q', ('qd', 'ql'), sh=(.25, .25))
        s.poly([(10, 22 + b), (3, 27 + b), (2, 24 + b)], 'cd')
        s.ell(16, 18 + b, 7, 8, 'c', ('cd', 'cl'))
        s.ell(22, 10 + b, 4.4, 3.4, 'c', ('cd', 'cl'))
        s.poly([(20, 8 + b), (17, 2 + b), (22, 7 + b)], 'q', ('qd', 'ql')); s.poly([(22, 7 + b), (22, 1 + b), (24, 7 + b)], 'q', ('qd', 'ql'))
        s.px([(26, 11 + b), (26, 12 + b)], 'n'); eye_side(s, 22, 9 + b, 'shineA', h=2)
        s.ell(18, 19 + b, 2.2, 3, 'y', ('ql', None), ol=False)
        s.line([(12, 15 + b), (14, 18 + b), (12, 22 + b)], 'q'); s.rect(19, 21 + b, 23, 22 + b, 'c')
    else:
        s.rect(11, 24, 13, 29 - lift(f, -1), 'cd'); s.rect(18, 24, 20, 29 - lift(f, 1), 'cd')
        wing(s, -1, b); wing(s, 1, b)
        s.ell(16, 18 + b, 7.4, 8.4, 'c', ('cd', 'cl'))
        s.ell(16, 9 + b, 5, 4, 'c', ('cd', 'cl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 2, 6 + b), (16 + sd * 6, 0 + b), (16 + sd * 4, 7 + b)], 'q', ('qd', 'ql'))
        if view == 'front':
            s.ell(16, 19 + b, 2.4, 3.4, 'y', ('ql', None), ol=False)
            eyes(s, 8 + b, 13, 17, 'shineA', h=2)
            s.px([(15, 11 + b), (16, 11 + b)], 'n')
            s.line([(10, 15 + b), (12, 18 + b), (11, 22 + b)], 'q'); s.line([(22, 15 + b), (20, 18 + b), (21, 22 + b)], 'q')
        else:
            s.line([(16, 11 + b), (16, 25 + b)], 'q'); s.px([(13, 16 + b), (19, 20 + b)], 'q')
            s.poly([(14, 24 + b), (16, 30), (18, 24 + b)], 'c', ('cd', None))
    return s.outline()


# ===================== EAU =====================
PE = dict(o='#0f1a2e', e='#0f1a2e', w='#ffffff', b='#3fa7ff', bd='#1f6fd0', bl='#a8e4ff', f='#ff8f6b', fd='#d45a3d', fl='#ffc4a8',
          h='#e8fbff', k='#ff9ab0', m='#123a6e')


def drop(s, cx, cy, rx, ry, tip, b, lean=0):
    s.poly([(cx - rx * .62, cy - ry * .45 + b), (cx + lean, cy - ry - tip + b), (cx + rx * .62, cy - ry * .45 + b)], 'b', ('bd', 'bl'), ol=True)
    s.ell(cx, cy + b, rx, ry, 'b', ('bd', 'bl'), ol=False)


def bubbles(s, pts):
    for (x, y, r) in pts:
        s.ell(x, y, r, r, 'h', None, ol=True)


def s7(view, f):
    s = Spr(PE); b = bob(f)
    if view == 'side':
        sw = swing(f)
        s.rect(13 + sw, 27, 14 + sw, 29, 'bd'); s.rect(18 - sw, 27, 19 - sw, 29, 'bd')
        s.poly([(10, 22 + b), (3, 16 + b), (5, 22 + b), (3, 28 + b)], 'f', ('fd', 'fl'))
        drop(s, 16, 22, 7, 6.4, 6, b, lean=-2)
        s.ell(17, 21 + b, 2.6, 3.2, 'f', ('fd', 'fl'), rot=.4)
        eye_side(s, 20, 19 + b, h=3); s.px([(23, 23 + b)], 'm')
        bubbles(s, [(17, 10 + b, 1.2), (19.5, 7.5 + b, 1)])
    else:
        s.rect(12, 27, 13, 29 - lift(f, -1), 'bd'); s.rect(18, 27, 19, 29 - lift(f, 1), 'bd')
        for sd in (-1, 1):
            s.ell(16 + sd * 8, 21 + b, 2.4, 3.6, 'f', ('fd', 'fl'), rot=sd * .6)
        if view == 'back':
            s.poly([(16, 24 + b), (12, 30), (20, 30)], 'f', ('fd', 'fl'))
        drop(s, 16, 22, 7, 6.6, 6, b)
        if view == 'front':
            eyes(s, 20 + b, 12, 18, h=3); s.px([(11, 24 + b), (20, 24 + b)], 'k'); s.px([(15, 25 + b), (16, 25 + b)], 'm')
            s.px([(13, 15 + b)], 'bl')
        else:
            s.px([(13, 20 + b), (19, 22 + b)], 'bl')
        bubbles(s, [(18.5, 11 + b, 1.2), (20.5, 8 + b, 1)])
    return s.outline()


def crest(s, x, y, sc=1.0, d=1):
    """crête de vague : boucle qui s'enroule vers l'avant"""
    s.poly([(x - 3 * sc * d, y + 3 * sc), (x - 2 * sc * d, y - 3 * sc), (x + 2 * sc * d, y - 5 * sc), (x + 5 * sc * d, y - 3 * sc), (x + 4 * sc * d, y - 1 * sc), (x + 2 * sc * d, y - 2 * sc), (x + 1 * sc * d, y + 1 * sc), (x + 3 * sc * d, y + 3 * sc)],
           'bl', ('b', 'h'), sh=(.4, .3))


def s8(view, f):
    s = Spr(PE); b = bob(f)
    if view == 'side':
        sw = swing(f)
        s.rect(12 + sw, 25, 14 + sw, 29, 'bd'); s.rect(18 - sw, 25, 20 - sw, 29, 'bd')
        s.poly([(11, 21 + b), (2, 15 + b), (4, 21 + b), (2, 27 + b)], 'f', ('fd', 'fl'))
        drop(s, 16, 19, 7, 7.6, 7, b, lean=-3)
        crest(s, 14, 8 + b, 1.0, 1)
        s.poly([(18, 19 + b), (26, 20 + b), (19, 23 + b)], 'f', ('fd', 'fl'))
        s.ell(17, 22 + b, 3.5, 4, 'bl', None, ol=False)
        eye_side(s, 20, 15 + b, 'angry', h=3); s.px([(23, 19 + b), (22, 20 + b)], 'm')
    else:
        s.rect(11, 25, 13, 29 - lift(f, -1), 'bd'); s.rect(18, 25, 20, 29 - lift(f, 1), 'bd')
        if view == 'back':
            s.poly([(16, 22 + b), (10, 30), (22, 30)], 'f', ('fd', 'fl'))
        for sd in (-1, 1):
            s.poly([(16 + sd * 6, 18 + b), (16 + sd * 14, 22 + b), (16 + sd * 7, 23 + b)], 'f', ('fd', 'fl'))
        drop(s, 16, 19, 7.2, 7.8, 7, b)
        crest(s, 15, 8 + b, 1.0, 1)
        if view == 'front':
            s.ell(16, 22.5 + b, 4, 3.8, 'bl', None, ol=False)
            eyes(s, 15 + b, 12, 18, 'angry', h=3); s.px([(15, 19 + b), (16, 19 + b), (14, 18 + b), (17, 18 + b)], 'm')
        else:
            s.px([(13, 17 + b), (19, 21 + b), (16, 23 + b)], 'bl')
    return s.outline()


def s9(view, f):
    s = Spr(PE); b = bob(f)
    if view == 'side':
        sw = swing(f)
        s.rect(10 + sw, 24, 13 + sw, 29, 'bd'); s.rect(18 - sw, 24, 21 - sw, 29, 'bd')
        s.poly([(9, 20 + b), (1, 12 + b), (3, 20 + b), (1, 28 + b)], 'f', ('fd', 'fl'))
        s.ell(15, 18 + b, 9.5, 9.5, 'b', ('bd', 'bl'))
        crest(s, 10, 8 + b, 1.2, 1); crest(s, 16, 6 + b, 1.3, 1)
        s.ell(23, 14 + b, 4.6, 4, 'b', ('bd', 'bl'))
        s.poly([(18, 17 + b), (30, 15 + b), (28, 18 + b), (19, 22 + b)], 'f', ('fd', 'fl'))
        eye_side(s, 23, 12 + b, 'angry', h=2); s.px([(27, 16 + b), (26, 17 + b)], 'm')
        s.line([(13, 19 + b), (15, 17 + b), (17, 19 + b), (15, 22 + b), (12, 20 + b)], 'bl')
    else:
        s.rect(9, 24, 12, 29 - lift(f, -1), 'bd'); s.rect(19, 24, 22, 29 - lift(f, 1), 'bd')
        for sd in (-1, 1):
            s.poly([(16 + sd * 8, 14 + b), (16 + sd * 15.5, 10 + b), (16 + sd * 15, 14 + b), (16 + sd * 9, 21 + b)], 'f', ('fd', 'fl'))
        if view == 'back':
            s.poly([(16, 20 + b), (9, 30), (23, 30)], 'f', ('fd', 'fl'))
        s.ell(16, 18 + b, 10, 9.8, 'b', ('bd', 'bl'))
        crest(s, 10, 9 + b, 1.15, -1); crest(s, 22, 9 + b, 1.15, 1); crest(s, 16, 6 + b, 1.35, 1)
        if view == 'front':
            s.line([(15, 22 + b), (17, 20 + b), (19, 22 + b), (17, 25 + b), (13, 23 + b), (14, 19 + b)], 'bl')
            eyes(s, 13 + b, 11, 19, 'angry', h=3)
            s.px([(14, 18 + b), (15, 18 + b), (16, 18 + b), (17, 18 + b)], 'm'); s.px([(14, 17 + b), (17, 17 + b)], 'w')
        else:
            s.px([(12, 15 + b), (20, 14 + b), (16, 20 + b), (13, 22 + b), (19, 23 + b)], 'bl')
    return s.outline()


SPECIES = {1: (s1, PP), 2: (s2, PP), 3: (s3, PP), 4: (s4, PF), 5: (s5, PF), 6: (s6, PF), 7: (s7, PE), 8: (s8, PE), 9: (s9, PE)}
