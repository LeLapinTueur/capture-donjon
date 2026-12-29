"""Capture Donjon — outils/grand.py : pinceaux pour les boss géants (80×72 pixels, affichés ×3, sur la grille de 3 px du jeu).
Volumes ombrés sur une rampe de couleurs (de la plus sombre à la plus claire), avec un léger tramage entre deux tons."""
import math
import numpy as np
from PIL import Image

W, H = 80, 72
YY, XX = np.mgrid[0:H, 0:W] + .5
BAY = np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) / 16 - .47
BAY = np.tile(BAY, (H // 4 + 1, W // 4 + 1))[:H, :W]
L = np.array([-.48, -.68, .56]); L = L / np.linalg.norm(L)


def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


class Big:
    def __init__(self, ol='#0e0b1c'):
        self.c = np.zeros((H, W, 3), np.uint8); self.a = np.zeros((H, W), bool); self.o = rgb(ol)

    def grow(self, M):
        G = M.copy(); G[1:] |= M[:-1]; G[:-1] |= M[1:]; G[:, 1:] |= M[:, :-1]; G[:, :-1] |= M[:, 1:]; return G

    def put(self, M, ramp, U=None, V=None, ol=True, dith=.34, bias=0, clip=None):
        """remplit le masque M ; U,V : position dans le volume (-1..1)"""
        if clip is not None:
            M = M & clip
        if not M.any():
            return M
        if ol:
            R = self.grow(M) & ~M
            if clip is not None:
                R &= clip
            self.c[R] = self.o; self.a |= R
        if isinstance(ramp, str):
            self.c[M] = rgb(ramp)
        else:
            if U is None:
                y, x = np.where(M); U = (XX - (x.min() + x.max() + 1) / 2) / max(1, (x.max() - x.min() + 1) / 2); V = (YY - (y.min() + y.max() + 1) / 2) / max(1, (y.max() - y.min() + 1) / 2)
            Z = np.sqrt(np.clip(1 - U * U - V * V, 0, 1)); k = (U * L[0] + V * L[1] + Z * L[2]) * .56 + .42 + bias
            n = len(ramp); I = np.clip(np.floor(k * n + BAY * dith), 0, n - 1).astype(int); T = np.array([rgb(r) for r in ramp], np.uint8); self.c[M] = T[I[M]]
        self.a |= M
        return M

    def mell(self, cx, cy, rx, ry, rot=0):
        dx, dy = XX - cx, YY - cy; ca, sa = math.cos(rot), math.sin(rot); u = (dx * ca + dy * sa) / rx; v = (-dx * sa + dy * ca) / ry
        return u * u + v * v <= 1, dx / max(rx, 1), dy / max(ry, 1)

    def ell(self, cx, cy, rx, ry, ramp, rot=0, **k):
        M, U, V = self.mell(cx, cy, rx, ry, rot); return self.put(M, ramp, U, V, **k)

    def mpoly(self, P):
        M = np.zeros((H, W), bool); j = len(P) - 1
        for i in range(len(P)):
            (xi, yi), (xj, yj) = P[i], P[j]; M ^= ((yi > YY) != (yj > YY)) & (XX < (xj - xi) * (YY - yi) / (yj - yi + 1e-9) + xi); j = i
        return M

    def poly(self, P, ramp, **k):
        return self.put(self.mpoly(P), ramp, **k)

    def tube(self, P, r0, r1, ramp, **k):
        """trait épais qui s'affine, de r0 à r1"""
        M = np.zeros((H, W), bool); N = np.full((H, W), 9e9); U = np.zeros((H, W)); V = np.zeros((H, W)); n = len(P) - 1
        for i in range(n):
            (x0, y0), (x1, y1) = P[i], P[i + 1]; dx, dy = x1 - x0, y1 - y0; t = np.clip(((XX - x0) * dx + (YY - y0) * dy) / (dx * dx + dy * dy + 1e-9), 0, 1)
            r = r0 + (r1 - r0) * (i + t) / n; ex, ey = XX - x0 - t * dx, YY - y0 - t * dy; d = np.hypot(ex, ey) / r; B = d < N; N = np.where(B, d, N); U = np.where(B, ex / r, U); V = np.where(B, ey / r, V); M |= d <= 1
        return self.put(M, ramp, U, V, **k)

    def px(self, P, col, clip=None):
        for x, y in P:
            x, y = int(math.floor(x)), int(math.floor(y))
            if 0 <= x < W and 0 <= y < H and (clip is None or clip[y, x]):
                self.c[y, x] = rgb(col); self.a[y, x] = True

    def seg(self, P, col, clip=None):
        for (x0, y0), (x1, y1) in zip(P, P[1:]):
            n = int(max(abs(x1 - x0), abs(y1 - y0)) * 1.5) + 1; self.px([(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n) for i in range(n + 1)], col, clip)

    def outline(self):
        R = self.grow(self.a) & ~self.a; self.c[R] = self.o; self.a |= R; return self

    def img(self, k=1):
        im = Image.fromarray(np.dstack([self.c, self.a.astype(np.uint8) * 255]), 'RGBA'); return im.resize((W * k, H * k), Image.NEAREST) if k > 1 else im
