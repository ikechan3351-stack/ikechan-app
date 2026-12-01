#!/usr/bin/env python3
"""まとめ絵（横3×たて2のマス）を 6まいの 絵に 切り分ける（Pillow を つかう版。Mac 以外でも うごく）。

使い方：
  python3 tools/slice-pics.py <まとめ絵の画像> <名前6つを , で区切る> --out <保存先フォルダ>
  例）python3 tools/slice-pics.py 1回目.jpg a1,a2,a3,b1,b2,b3 --out japanese/hiragana/img/abc

- マスの 区切り線（灰色の 線）を 自動で 見つける。見つからない ときは 3等分・2等分にする
- 線の すぐ内がわから、マスの まん中を 正方形に 切りぬく
- 400×400、256色に へらした PNG で 保存する（ひらがなの 絵と 同じ 形）
"""
import sys
from pathlib import Path

from PIL import Image

SIZE, INSET = 400, 8

src, names = Path(sys.argv[1]), sys.argv[2].split(',')
out = Path(sys.argv[sys.argv.index('--out') + 1]) if '--out' in sys.argv else Path('.')
out.mkdir(parents=True, exist_ok=True)
assert len(names) == 6, '名前は 6つ 書いてください'

im = Image.open(src).convert('RGB')
w, h = im.size
gray = im.convert('L')
px = gray.load()


def line_groups(n, total, dark_count):
    """暗い 点が 80％いじょう ならんでいる 列（行）を、となりどうし まとめる"""
    hits = [i for i in range(n) if dark_count(i) > total * 0.8]
    groups = []
    for i in hits:
        if groups and i - groups[-1][1] <= 2:
            groups[-1][1] = i
        else:
            groups.append([i, i])
    return groups


def bounds(n, groups, parts):
    """区切り線から、マスの はんい（はじめ, おわり）を parts こ つくる"""
    inner = [g for g in groups if 5 < g[0] and g[1] < n - 6]   # はしっこの わくは のぞく
    if len(inner) != parts - 1:
        step = n / parts
        return [(round(step * i), round(step * (i + 1)) - 1) for i in range(parts)]
    edges = [(-1, -1)] + [tuple(g) for g in inner] + [(n, n)]
    # 外がわの わく線が あれば その内がわから
    for g in groups:
        if g[1] <= 5:
            edges[0] = tuple(g)
        if g[0] >= n - 6:
            edges[-1] = tuple(g)
    return [(edges[i][1] + 1, edges[i + 1][0] - 1) for i in range(parts)]


cols = bounds(w, line_groups(w, h, lambda x: sum(1 for y in range(h) if px[x, y] < 235)), 3)
rows = bounds(h, line_groups(h, w, lambda y: sum(1 for x in range(w) if px[x, y] < 235)), 2)

i = 0
for (y0, y1) in rows:
    for (x0, x1) in cols:
        x0i, x1i, y0i, y1i = x0 + INSET, x1 - INSET, y0 + INSET, y1 - INSET
        side = min(x1i - x0i, y1i - y0i)
        cx, cy = (x0i + x1i) // 2, (y0i + y1i) // 2
        box = (cx - side // 2, cy - side // 2, cx - side // 2 + side, cy - side // 2 + side)
        cell = im.crop(box).resize((SIZE, SIZE), Image.LANCZOS)
        cell = cell.quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
        path = out / f'{names[i]}.png'
        cell.save(path, optimize=True)
        print(f'{names[i]}: {box} → {path}')
        i += 1
