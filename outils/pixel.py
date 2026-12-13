"""Capture Donjon — outils/pixel.py
Petit moteur de pixel art 32×32 pour dessiner les créatures en code.
Chaque forme peut recevoir son propre contour (ce qui sépare les parties, à la façon Donjon Mystère)
et un ombrage automatique (lumière en haut à gauche, ombre en bas à droite)."""
import math

W = 32


class Spr:
    def __init__(self, pal):
        # pal : dict nom -> '#rrggbb' ; 'o' est le contour
        self.names = list(pal.keys())
        assert len(self.names) <= 16, len(self.names)
        self.pal = [pal[n] for n in self.names]
        self.g = [[None] * W for _ in range(W)]

    def ci(self, n):
        return self.names.index(n)

    # ---------- primitives ----------
    def _paint(self, P, col, shade=None, ol=True, c=None, sh=(.5, .45)):
        if not P:
            return
        if ol:
            ring = set()
            for (x, y) in P:
                for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                    q = (x + dx, y + dy)
                    if q not in P and 0 <= q[0] < W and 0 <= q[1] < W:
                        ring.add(q)
            for (x, y) in ring:
                self.g[y][x] = self.ci('o')
        if c is None:
            xs = [p[0] for p in P]; ys = [p[1] for p in P]
            c = ((min(xs) + max(xs) + 1) / 2, (min(ys) + max(ys) + 1) / 2, max(1, (max(xs) - min(xs) + 1) / 2), max(1, (max(ys) - min(ys) + 1) / 2))
        cx, cy, rx, ry = c
        for (x, y) in P:
            k = col
            if shade:
                u = (x + .5 - cx) / rx; v = (y + .5 - cy) / ry
                d, l = shade
                if d and u * .45 + v * .9 > sh[0]:
                    k = d
                elif l and -u * .6 - v * .8 > sh[1]:
                    k = l
            self.g[y][x] = self.ci(k)

    def ell(self, cx, cy, rx, ry, col, shade=None, ol=True, rot=0, sh=(.5, .45)):
        P = set()
        ca, sa = math.cos(rot), math.sin(rot)
        for y in range(W):
            for x in range(W):
                dx, dy = x + .5 - cx, y + .5 - cy
                u = dx * ca + dy * sa; v = -dx * sa + dy * ca
                if (u / rx) ** 2 + (v / ry) ** 2 <= 1:
                    P.add((x, y))
        self._paint(P, col, shade, ol, (cx, cy, rx, ry), sh)
        return P

    def poly(self, pts, col, shade=None, ol=True, sh=(.5, .45)):
        P = set()
        n = len(pts)
        for y in range(W):
            for x in range(W):
                px, py = x + .5, y + .5
                ins = False
                j = n - 1
                for i in range(n):
                    xi, yi = pts[i]; xj, yj = pts[j]
                    if (yi > py) != (yj > py) and px < (xj - xi) * (py - yi) / (yj - yi + 1e-9) + xi:
                        ins = not ins
                    j = i
                if ins:
                    P.add((x, y))
        self._paint(P, col, shade, ol, None, sh)
        return P

    def rect(self, x0, y0, x1, y1, col, shade=None, ol=True):
        P = {(x, y) for y in range(int(y0), int(y1) + 1) for x in range(int(x0), int(x1) + 1) if 0 <= x < W and 0 <= y < W}
        self._paint(P, col, shade, ol)
        return P

    def line(self, pts, col, ol=False, w=1):
        P = set()
        for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
            n = int(max(abs(x1 - x0), abs(y1 - y0)) * 2) + 1
            for i in range(n + 1):
                t = i / n
                x = x0 + (x1 - x0) * t; y = y0 + (y1 - y0) * t
                for ox in range(w):
                    for oy in range(w):
                        xi, yi = int(math.floor(x)) + ox, int(math.floor(y)) + oy
                        if 0 <= xi < W and 0 <= yi < W:
                            P.add((xi, yi))
        self._paint(P, col, None, ol)
        return P

    def px(self, pts, col):
        for (x, y) in pts:
            x, y = int(x), int(y)
            if 0 <= x < W and 0 <= y < W:
                self.g[y][x] = None if col is None else self.ci(col)

    def outline(self):
        o = self.ci('o')
        add = []
        for y in range(W):
            for x in range(W):
                if self.g[y][x] is None:
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        X, Y = x + dx, y + dy
                        if 0 <= X < W and 0 <= Y < W and self.g[Y][X] is not None and self.g[Y][X] != o:
                            add.append((x, y)); break
        for x, y in add:
            self.g[y][x] = o
        return self

    def data(self):
        return ''.join('.' if v is None else '%x' % v for row in self.g for v in row)


# ---------- éléments récurrents ----------
def eyes(s, y, xl, xr, style='round', col='e', hi='w', h=3):
    """yeux de face : xl / xr = colonne gauche de chaque œil (2 px de large)"""
    for x in (xl, xr):
        if style == 'line':
            s.px([(x, y + 1), (x + 1, y + 1)], col)
            continue
        if style in ('shine', 'shineA'):
            s.px([(x, yy) for yy in range(y, y + h)] + [(x + 1, yy) for yy in range(y, y + h)], hi)
            inner = x + 1 if x < 16 else x
            s.px([(inner, yy) for yy in range(y + 1, y + h)], col)
            if style == 'shineA':
                s.px([(x, y), (x + 1, y)], 'o')
            continue
        if style == 'dot':
            s.px([(x, y), (x, y + 1)], col)
            continue
        s.px([(x, yy) for yy in range(y, y + h)] + [(x + 1, yy) for yy in range(y, y + h)], col)
        s.px([(x, y)], hi)
        if style == 'angry':
            s.px([(x, y - 1), (x + 1, y - 1)], col)
    if style == 'angry':
        s.px([(xl + 1, y - 2), (xr, y - 2)], col)


def eye_side(s, x, y, style='round', col='e', hi='w', h=3):
    if style == 'line':
        s.px([(x, y + 1), (x + 1, y + 1)], col); return
    if style in ('shine', 'shineA'):
        s.px([(x, yy) for yy in range(y, y + h)] + [(x + 1, yy) for yy in range(y, y + h)], hi)
        s.px([(x + 1, yy) for yy in range(y + 1, y + h)], col)
        if style == 'shineA':
            s.px([(x, y), (x + 1, y)], 'o')
        return
    s.px([(x, yy) for yy in range(y, y + h)] + [(x + 1, yy) for yy in range(y, y + h)], col)
    s.px([(x + 1, y)], hi)
    if style == 'angry':
        s.px([(x - 1, y - 1), (x, y - 1), (x + 1, y)], col)


def bob(f):
    return 1 if f in (1, 3) else 0


def lift(f, side):
    """pied levé : side -1 = gauche (image 1), +1 = droit (image 3)"""
    return 1 if (f == 1 and side < 0) or (f == 3 and side > 0) else 0


def swing(f):
    """balancement des pattes de profil : avant / arrière"""
    return [0, 1, 0, -1][f]
