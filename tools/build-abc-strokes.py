#!/usr/bin/env python3
"""アルファベット なぞりっこ の書き順データ（japanese/hiragana/strokes-abc.js）を作る。

使い方：python3 tools/build-abc-strokes.py

- KanjiVG にはアルファベットがないので、線の形をここで数字で決めて作る（自作のデータ）。
- 座標は ひらがなと同じ 109×109 のます。英語ノートの 4本線 を次の高さに引く：
    1本め（いちばん上）y=12、2本め y=40、3本め（基線・赤い線）y=68、4本め y=96
  大文字は 1本め〜3本め、小文字は 2本め〜3本め（b d f h k l t は上へ、g j p q y は下へ のびる）。
- 書き順は、小学校の外国語の教科書でよく使われるもの（小文字は「まる」と「ぼう」に分ける書き方）。
- 1画の書き方：('M',x,y) で書きはじめ、('L',x,y) まっすぐ、('C',x1,y1,x2,y2,x,y) カーブ、
  ('arc',cx,cy,rx,ry,a0,a1) だ円の一部（角度は度。0＝右、90＝上。a0→a1 が ふえると 左まわり）。
  ('dot',x,y) は i・j の 点。
- 1字を直したいときは、下の LETTERS の その字の行を直して、もう一度 実行する。
"""
import json
import math
from pathlib import Path

T, X, B, D = 12, 40, 68, 96          # 4本線の高さ
C = 54.5                             # まんなか

def arc(cx, cy, rx, ry, a0, a1):
    return ('arc', cx, cy, rx, ry, a0, a1)

def M(x, y): return ('M', x, y)
def L(x, y): return ('L', x, y)
def Cv(x1, y1, x2, y2, x, y): return ('C', x1, y1, x2, y2, x, y)
def dot(x, y): return ('dot', x, y)

# 小文字の「まる」（中心 y=54、よこ 13・たて 14）
def bowl_ccw(cx, start=45):          # 右上から 左まわりに 1しゅう（a d g q）
    return [arc(cx, 54, 13, 14, start, start + 360)]

def bowl_from_stem(cx):              # たてぼうから 右へ ふくらむ まる（b p）
    return [arc(cx, 54, 13, 14, 160, -190)]

def hump(x0, x1):                    # n h m の 山
    w = x1 - x0
    return [M(x0, 49), Cv(x0 + w * .14, 43, x0 + w * .36, 40, x0 + w * .5, 40),
            Cv(x0 + w * .82, 40, x1, 43, x1, 50), L(x1, B)]

LETTERS = {
    # ───── 大文字 ─────
    'A': [[M(C, T), L(32, B)], [M(C, T), L(77, B)], [M(40, 50), L(69, 50)]],
    'B': [[M(36, T), L(36, B)],
          [M(36, T), L(53, T), Cv(70, T, 70, X, 53, X), L(36, X), L(56, X), Cv(75, X, 75, B, 56, B), L(36, B)]],
    'C': [[arc(57, X, 25, 28, 45, 315)]],
    'D': [[M(36, T), L(36, B)], [M(36, T), L(47, T), arc(47, X, 27, 28, 90, -90), L(36, B)]],
    'E': [[M(37, T), L(37, B)], [M(37, T), L(73, T)], [M(37, X), L(69, X)], [M(37, B), L(73, B)]],
    'F': [[M(38, T), L(38, B)], [M(38, T), L(74, T)], [M(38, X), L(70, X)]],
    'G': [[arc(57, X, 25, 28, 45, 330), L(78.7, 43)], [M(62, 43), L(78.7, 43)]],
    'H': [[M(35, T), L(35, B)], [M(74, T), L(74, B)], [M(35, X), L(74, X)]],
    'I': [[M(C, T), L(C, B)]],
    'J': [[M(66, T), L(66, 52), arc(52, 52, 14, 16, 0, -165)]],
    'K': [[M(37, T), L(37, B)], [M(73, T), L(37, 45)], [M(49, 34), L(75, B)]],
    'L': [[M(39, T), L(39, B), L(72, B)]],
    'M': [[M(30, T), L(30, B)], [M(30, T), L(C, 58)], [M(C, 58), L(79, T)], [M(79, T), L(79, B)]],
    'N': [[M(35, T), L(35, B)], [M(35, T), L(74, B)], [M(74, T), L(74, B)]],
    'O': [[arc(C, X, 25, 28, 90, 450)]],
    'P': [[M(37, T), L(37, B)], [M(37, T), L(52, T), arc(52, 26, 18, 14, 90, -90), L(37, X)]],
    'Q': [[arc(C, X, 25, 28, 90, 450)], [M(59, 54), L(79, 72)]],
    'R': [[M(37, T), L(37, B)], [M(37, T), L(52, T), arc(52, 26, 18, 14, 90, -90), L(37, X), L(73, B)]],
    'S': [[arc(55, 26, 19, 14, 35, 270), arc(55, 54, 20, 14, 90, -150)]],
    'T': [[M(31, T), L(78, T)], [M(C, T), L(C, B)]],
    'U': [[M(33, T), L(33, 47), arc(C, 47, 21.5, 21, 180, 360), L(76, T)]],
    'V': [[M(32, T), L(C, B), L(77, T)]],
    'W': [[M(25, T), L(39.5, B), L(C, T), L(69.5, B), L(84, T)]],
    'X': [[M(33, T), L(76, B)], [M(76, T), L(33, B)]],
    'Y': [[M(33, T), L(C, X)], [M(76, T), L(C, X)], [M(C, X), L(C, B)]],
    'Z': [[M(33, T), L(76, T), L(33, B), L(77, B)]],
    # ───── 小文字 ─────
    'a': [bowl_ccw(52), [M(65, X), L(65, B)]],
    'b': [[M(44, T), L(44, B)], bowl_from_stem(57)],
    'c': [[arc(56, 54, 13, 14, 45, 315)]],
    'd': [bowl_ccw(52), [M(65, T), L(65, B)]],
    'e': [[M(42, 54), L(68, 54), arc(55, 54, 13, 14, 0, 320)]],
    'f': [[arc(60, 20, 8, 8, 30, 180), L(52, B)], [M(43, X), L(64, X)]],
    'g': [bowl_ccw(52), [M(65, X), L(65, 86), arc(56, 86, 9, 10, 0, -160)]],
    'h': [[M(44, T), L(44, B)], hump(44, 66)],
    'i': [[M(C, X), L(C, B)], [dot(C, 27)]],
    'j': [[M(58, X), L(58, 86), arc(49, 86, 9, 10, 0, -160)], [dot(58, 27)]],
    'k': [[M(44, T), L(44, B)], [M(64, X), L(45, 56)], [M(51, 51), L(66, B)]],
    'l': [[M(C, T), L(C, B)]],
    'm': [[M(36, X), L(36, B)], hump(36, 55), hump(55, 74)],
    'n': [[M(44, X), L(44, B)], hump(44, 66)],
    'o': [[arc(C, 54, 13, 14, 90, 450)]],
    'p': [[M(44, X), L(44, D)], bowl_from_stem(57)],
    'q': [bowl_ccw(52), [M(65, X), L(65, D)]],
    'r': [[M(47, X), L(47, B)], [M(47, 52), Cv(50, 44, 55, X, 61, X), Cv(64, X, 66, 41, 67, 42)]],
    's': [[arc(55, 47, 10, 7, 30, 270), arc(55, 61, 11, 7, 90, -150)]],
    't': [[M(52, 22), L(52, 62), Cv(52, 66, 55, B, 58, B), Cv(61, B, 63, 67, 64, 65)], [M(43, X), L(62, X)]],
    'u': [[M(42, X), L(42, 56), Cv(42, 64, 47, B, 54, B), Cv(61, B, 66, 64, 66, 56), L(66, X)], [M(66, X), L(66, B)]],
    'v': [[M(40, X), L(C, B), L(69, X)]],
    'w': [[M(34, X), L(44, B), L(C, 44), L(65, B), L(75, X)]],
    'x': [[M(42, X), L(67, B)], [M(67, X), L(42, B)]],
    'y': [[M(42, X), L(57.5, B)], [M(68, X), L(47, D)]],
    'z': [[M(42, X), L(67, X), L(42, B), L(68, B)]],
}

def f(v):
    return format(round(v, 2), 'g')

def pt(cx, cy, rx, ry, a):
    r = math.radians(a)
    return cx + rx * math.cos(r), cy - ry * math.sin(r)

def arc_to_cubics(cx, cy, rx, ry, a0, a1):
    """だ円の一部を、90度いかの こまぎれの 3次ベジェ曲線にする"""
    n = max(1, math.ceil(abs(a1 - a0) / 90))
    out = []
    for i in range(n):
        s, e = a0 + (a1 - a0) * i / n, a0 + (a1 - a0) * (i + 1) / n
        k = 4 / 3 * math.tan(math.radians(e - s) / 4)
        (x0, y0), (x3, y3) = pt(cx, cy, rx, ry, s), pt(cx, cy, rx, ry, e)
        rs, re_ = math.radians(s), math.radians(e)
        # 接線（y は下むきが プラス）
        d0 = (-rx * math.sin(rs), -ry * math.cos(rs))
        d1 = (-rx * math.sin(re_), -ry * math.cos(re_))
        out.append((x0 + k * d0[0], y0 + k * d0[1], x3 - k * d1[0], y3 - k * d1[1], x3, y3))
    return out

def build_stroke(ops):
    d, cur, first, second = [], None, None, None
    for op in ops:
        kind = op[0]
        if kind == 'dot':
            x, y = op[1], op[2]
            d.append(f'M{f(x)},{f(y)}L{f(x)},{f(y + 1)}')
            cur = first = (x, y)
        elif kind == 'M':
            d.append(f'M{f(op[1])},{f(op[2])}'); cur = first = (op[1], op[2])
        elif kind == 'L':
            d.append(f'L{f(op[1])},{f(op[2])}'); cur = (op[1], op[2])
        elif kind == 'C':
            d.append('C' + ','.join(f(v) for v in op[1:])); cur = (op[5], op[6])
        elif kind == 'arc':
            start = pt(*op[1:6])
            if cur is None:
                d.append(f'M{f(start[0])},{f(start[1])}'); cur = first = start
            elif math.dist(cur, start) > .05:
                d.append(f'L{f(start[0])},{f(start[1])}')
            for c in arc_to_cubics(*op[1:]):
                d.append('C' + ','.join(f(v) for v in c)); cur = (c[4], c[5])
        if second is None and first is not None and cur is not None and cur != first:
            second = cur
    return ''.join(d), first, second

def num_pos(first, second, used):
    """書き順の番号を、書きはじめの点の「書く向きと反対がわ」に おく。
    前の番号と かさなるときは、書きはじめの点の まわりで あいている ところへ ずらす"""
    x, y = first
    if second is None or math.dist(first, second) < .5:
        dx, dy = 1, -1
    else:
        dx, dy = second[0] - x, second[1] - y
    base = math.atan2(-dy, -dx)
    for turn in (0, 45, -45, 90, -90, 135, -135, 180):
        a = base + math.radians(turn)
        nx, ny = x + math.cos(a) * 7.5, y + math.sin(a) * 7.5
        nx, ny = min(max(nx - 2, 1), 103), min(max(ny + 2.5, 7), 107)
        if all(math.dist((nx, ny), q) >= 7 for q in used):
            break
    return [round(nx, 1), round(ny, 1)]

data = {}
for k, strokes in LETTERS.items():
    s, n = [], []
    for ops in strokes:
        d, first, second = build_stroke(ops)
        s.append(d); n.append(num_pos(first, second, n))
    data[k] = {'s': s, 'n': n}

out = Path(__file__).resolve().parent.parent / 'japanese' / 'hiragana' / 'strokes-abc.js'
body = ('// アルファベット なぞりっこ 書き順データ（大文字26字・小文字26字）\n'
        '// tools/build-abc-strokes.py で作成。手で直さない（直すときは そのプログラムを直して 実行し直す）\n'
        '// 座標は 109×109 の中。4本線は y=12・40・68・96。s＝筆画の線（順番が書き順）、n＝書き順の番号を置く位置。\n'
        'window.KANA_STROKES = Object.assign(window.KANA_STROKES || {}, {\n'
        + ',\n'.join(f'{json.dumps(k)}:{json.dumps(v, separators=(",", ":"))}' for k, v in data.items())
        + '\n});\n')
out.write_text(body, encoding='utf-8')
print(f'✅ {len(data)}字の 書き順データを 作りました: {out}')
