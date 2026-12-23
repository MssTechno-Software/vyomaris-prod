"""
Builds the art for the animated brand loader in index.html.

Cuts src/assets/brand/vyomaris-light.png into its moving parts (ribbons, orbit, globe, trail, star,
letters, leaves, tagline), packs them into one sprite at 1x and 2x (public/brand/loader-art-*.webp),
and rewrites the generated CSS between the `loader-art` markers in index.html: where each part sits,
and the path of the spark that draws the logo.

Run it only when the logo changes:  python scripts/build-loader-art.py   (needs pillow, numpy, opencv-python)
The outlines below are traced on the 1394 x 476 master, so a redrawn logo needs new ones.
"""
import re
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
MASTER = ROOT / 'src/assets/brand/vyomaris-light.png'
CW, CH = 1400, 480  # master padded to a 35:12 canvas
W2, H2 = 1120, 384  # the same canvas in the 2x sprite

src = np.zeros((CH, CW, 4), np.uint8)
m = np.asarray(Image.open(MASTER).convert('RGBA'))
src[: m.shape[0], : m.shape[1]] = m


# Outlines were traced on zoomed crops: v() = 3x crop from (0,125), g() = 2x crop from (470,0).
def v(*pts):
    return [(x / 3, y / 3 + 125) for x, y in pts]


def g(*pts):
    return [(x / 2 + 470, y / 2) for x, y in pts]


def poly(pts):
    mask = np.zeros((CH, CW), np.uint8)
    cv2.fillPoly(mask, [np.round(np.array(pts)).astype(np.int32)], 1)
    return mask.astype(bool)


def box(x0, y0, x1, y1):
    mask = np.zeros((CH, CW), bool)
    mask[y0:y1, x0:x1] = True
    return mask


ORBIT = v((275, 520), (200, 590), (160, 630), (136, 680), (143, 712), (172, 743), (230, 765), (300, 775), (380, 775),
          (470, 768), (600, 748), (735, 716), (780, 704), (880, 668), (960, 630), (1100, 590), (1100, 618), (1010, 655),
          (935, 693), (850, 725), (737, 757), (690, 768), (500, 811), (400, 832), (300, 840), (200, 834), (100, 812),
          (45, 775), (20, 730), (30, 680), (70, 625), (140, 570))
TRAIL = g((474, 512), (474, 502), (560, 477), (700, 440), (800, 408), (900, 368), (985, 321), (1060, 272), (1110, 224),
          (1150, 171), (1164, 146), (1172, 152), (1175, 172), (1152, 208), (1112, 254), (1062, 299), (1000, 339),
          (900, 389), (800, 434), (700, 464), (600, 489), (520, 506))
GOLD_BAND = v((464, 762), (734, 714), (732, 772), (501, 818))  # gold ribbon where the orbit crosses it

orbit, trail = poly(ORBIT), poly(TRAIL)
emblem = poly(v((0, 0), (1290, 0), (1290, 60), (1020, 380), (1110, 590), (1110, 625), (800, 760), (640, 1053), (0, 1053)))
left_of_fold = poly(v((-10, -10), (607, -10), (607, 476), (735, 718), (735, 1060), (-10, 1060)))
star = poly(g((1070, 0), (1290, 0), (1290, 180), (1190, 246), (1165, 246), (1120, 215), (1070, 110)))
leaves = box(1285, 170, 1394, 243)

taken = np.zeros((CH, CW), bool)
parts = {}


def part(name, mask):
    global taken
    layer = src.copy()
    layer[~(mask & ~taken)] = 0
    taken |= mask
    parts[name] = layer


def fill(layer, hole, hull=None):
    """Paint the parts of a layer hidden behind something else, so it holds up while it moves alone."""
    solid = (layer[..., 3] > 200) & ~hole
    need = hole if hull is None else hole & hull
    around = cv2.dilate(need.astype(np.uint8), np.ones((9, 9), np.uint8)).astype(bool)
    rgb = cv2.inpaint(layer[..., :3].copy(), (around & ~solid).astype(np.uint8), 5, cv2.INPAINT_TELEA)
    a = cv2.inpaint(layer[..., 3].copy(), (around & hole).astype(np.uint8), 5, cv2.INPAINT_TELEA)
    layer[need, :3] = rgb[need]
    layer[need, 3] = 255 if hull is not None else a[need]


part('orbit', orbit)
part('gold', emblem & left_of_fold)
part('blue', emblem & ~left_of_fold)
fill(parts['gold'], orbit, poly(GOLD_BAND))
part('leafL', leaves & poly([(1285, 160), (1326, 160), (1322, 225), (1318, 236), (1322, 250), (1285, 250)]))
part('leafR', leaves)

# Letters: connected shapes between the globe and the tagline, grouped by position.
n, lab, stats, _ = cv2.connectedComponentsWithStats((src[..., 3] > 40).astype(np.uint8) * (~taken & ~trail), connectivity=8)
LETTERS = {'v': (340, 452), 'y': (462, 592), 'o': (582, 702), 'm': (730, 912), 'a': (915, 1068), 'r': (1070, 1196), 'i': (1196, 1240), 's': (1240, 1360)}
shapes = {k: np.zeros((CH, CW), np.uint8) for k in [*LETTERS, 'chevron']}
for i in range(1, n):
    x, y, w, h, area = stats[i]
    cx, cy = x + w / 2, y + h / 2
    if not (270 < cy < 385) or area < 60:
        continue
    key = min(LETTERS, key=lambda k: abs(cx - sum(LETTERS[k]) / 2))
    if key == 'a' and y > 315:
        key = 'chevron'
    shapes[key] |= (lab == i).astype(np.uint8)
for k, s in shapes.items():
    part(k, cv2.dilate(s, np.ones((5, 5), np.uint8)).astype(bool) & box(0, 240, CW, 390))

part('star', star & ~trail)
part('trail', trail)
part('globe', box(470, 0, 1150, 250))
fill(parts['globe'], trail & box(740, 60, 1110, 245))
part('tag', box(270, 400, 1394, 450))

# ── Sprite ────────────────────────────────────────────────────────────────────────────────────────
def shrink(layer):
    f = layer.astype(np.float32) / 255
    f[..., :3] *= f[..., 3:]
    f = cv2.resize(f, (W2, H2), interpolation=cv2.INTER_AREA)
    f[..., :3] = np.where(f[..., 3:] > 0, f[..., :3] / np.maximum(f[..., 3:], 1e-6), 0)
    return (np.clip(f, 0, 1) * 255 + 0.5).astype(np.uint8)


rects, tiles = {}, {}
for name, layer in parts.items():
    s = shrink(layer)
    ys, xs = np.where(s[..., 3] > 3)
    x0, y0 = max(0, (xs.min() - 2) // 2 * 2), max(0, (ys.min() - 2) // 2 * 2)
    x1, y1 = min(W2, (xs.max() + 4) // 2 * 2), min(H2, (ys.max() + 4) // 2 * 2)
    rects[name], tiles[name] = (int(x0), int(y0), int(x1 - x0), int(y1 - y0)), s[y0:y1, x0:x1]

AW, x, y, row, place = 1124, 0, 0, 0, {}
for name in sorted(tiles, key=lambda k: -rects[k][3]):
    w, h = rects[name][2:]
    if x + w > AW:
        x, y, row = 0, y + row + 4, 0
    place[name] = (x, y)
    x, row = x + w + 4, max(row, h)
AH = (y + row + 1) // 2 * 2
atlas = np.zeros((AH, AW, 4), np.uint8)
for name, (x, y) in place.items():
    w, h = rects[name][2:]
    atlas[y : y + h, x : x + w] = tiles[name]
big = Image.fromarray(atlas)
big.save(ROOT / 'public/brand/loader-art-2x.webp', quality=86, alpha_quality=90, method=6)
pm = big.convert('RGBa').resize((AW // 2, AH // 2), Image.LANCZOS).convert('RGBA')
pm.save(ROOT / 'public/brand/loader-art-1x.webp', quality=88, alpha_quality=92, method=6)

# ── CSS: part positions ───────────────────────────────────────────────────────────────────────────
pc = lambda n: f'{n:.3f}'.rstrip('0').rstrip('.') + '%'
css = []
for name, (x, y, w, h) in rects.items():
    ax, ay = place[name]
    css.append(
        f'.vy-{name} {{ left: {pc(x / W2 * 100)}; top: {pc(y / H2 * 100)}; width: {pc(w / W2 * 100)}; height: {pc(h / H2 * 100)}; '
        f'--p: {pc(ax / (AW - w) * 100)} {pc(ay / (AH - h) * 100)}; --z: {pc(AW / w * 100)} {pc(AH / h * 100)}; }}'
    )

# ── CSS: the spark's journey ──────────────────────────────────────────────────────────────────────
ring = v((258, 534), (165, 600), (100, 655), (84, 705), (108, 755), (180, 790), (300, 803), (400, 800), (500, 787),
         (620, 765), (740, 735), (860, 697), (960, 655), (1085, 605))
arc = g((480, 508), (600, 482), (700, 450), (800, 418), (900, 373), (985, 325), (1060, 278), (1110, 232), (1150, 185), (1177, 138))
knots = np.array(ring + arc)


def spline(p, per=40):
    q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]])
    out = []
    for i in range(1, len(q) - 2):
        t = np.linspace(0, 1, per, endpoint=False)[:, None]
        a, b, c, d = q[i - 1 : i + 3]
        out.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3))
    return np.vstack([*out, p[-1:]])


line = spline(knots)
dist = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(line, axis=0).T))])
ring_end, arc_start = dist[(len(ring) - 1) * 40], dist[len(ring) * 40]
at = lambda d: np.array([np.interp(d, dist, line[:, 0]), np.interp(d, dist, line[:, 1])])
STEPS = 28
RING_C, ARC_C = np.array([230.0, 290.0]), np.array([735.0, -190.0])  # pivots the ring and the trail are uncovered around


def angle(p, c):
    return np.degrees(np.arctan2(p[1] - c[1], p[0] - c[0]))


spark, w1, w2, prev = [], [], [], None
for i in range(STEPS + 1):
    t = i / STEPS
    e = 0.62 * t + 0.38 * (3 * t * t - 2 * t**3)  # leaves and arrives a little slower than it travels
    d = e * dist[-1]
    p = at(d)
    ahead, behind = at(min(d + 6, dist[-1])), at(max(d - 6, 0))
    a = np.degrees(np.arctan2(*(ahead - behind)[::-1]))
    if prev is not None:
        a = prev + (a - prev + 180) % 360 - 180
    prev = a
    size = np.interp(d / dist[-1], [0, 0.22, 0.45, 1], [0.45, 1.1, 0.95, 0.8])
    k = f'{t * 100:.2f}'.rstrip('0').rstrip('.') + '%'
    op = 0 if i in (0, STEPS) else 1
    spark.append(f'{k} {{ transform: translate({pc(p[0] / CW * 100)}, {pc(p[1] / CH * 100)}) rotate({a:.1f}deg) scale({size:.2f}); opacity: {op}; }}')
    r = angle(at(min(d, ring_end)), RING_C) - (8 if d >= ring_end else 0)
    s = angle(at(max(d, arc_start)), ARC_C) + (6 if d <= arc_start else 0) - (6 if i == STEPS else 0)
    w1.append((k, r))
    w2.append((k, s))


def hold(frames, name, sign):
    keep = [f for i, f in enumerate(frames) if i in (0, len(frames) - 1) or f[1] != frames[i - 1][1] or f[1] != frames[i + 1][1]]
    return f'@keyframes {name} {{ ' + ' '.join(f'{k} {{ transform: rotate({sign * a:.2f}deg); }}' for k, a in keep) + ' }'


css.append('@keyframes vy-spark { ' + ' '.join(spark) + ' }')
css += [hold(w1, 'vy-ring', 1), hold(w1, 'vy-ring-in', -1), hold(w2, 'vy-arc', 1), hold(w2, 'vy-arc-in', -1)]

html = ROOT / 'index.html'
raw = html.read_bytes().decode('utf-8')
eol = '\r\n' if '\r\n' in raw else '\n'
block = eol.join('      ' + c for c in css)
new, hits = re.subn(r'(/\* loader-art:start[^\n]*\n).*?([ \t]*/\* loader-art:end \*/)', lambda k: k[1] + block + eol + k[2], raw, flags=re.S)
if hits:
    html.write_bytes(new.encode('utf-8'))
print(f'sprite {AW}x{AH}, {len(parts)} parts, {len(block) / 1024:.1f} KB of CSS, index.html ' + ('updated' if hits else 'has no loader-art markers'))
if __import__('os').environ.get('LOADER_DEBUG'):
    dbg = Path(__import__('os').environ['LOADER_DEBUG'])
    bg = Image.new('RGBA', (AW, AH), (248, 245, 237, 255)); bg.alpha_composite(big); bg.save(dbg / 'atlas.png')
    full = np.zeros((H2, W2, 4), np.uint8); full = Image.fromarray(full)
    for nme in ['globe', 'trail', 'star', 'blue', 'gold', 'orbit', *LETTERS, 'chevron', 'leafL', 'leafR', 'tag']:
        full.alpha_composite(Image.fromarray(tiles[nme]), rects[nme][:2])
    bg = Image.new('RGBA', (W2, H2), (248, 245, 237, 255)); bg.alpha_composite(full); bg.save(dbg / 'recomposed.png')
    for nm, r in rects.items(): print(nm, r)
