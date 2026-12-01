#!/usr/bin/env python3
"""ひらがな なぞりっこ：絵のことば一覧 japanese/hiragana/pics.js を作る。

使い方：  python3 tools/build-hiragana-pics.py

- ことばは japanese/hiragana/絵のことば候補.md の表（◎おすすめ＋ほかの候補 2つ）から取る
- japanese/hiragana/img/字1.png〜字3.png が そろっている字だけを のせる（絵ができたら このコマンドを また実行する）
- （　）の中の 説明は けす
"""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent / 'japanese' / 'hiragana'
pics = {}
for line in (root / '絵のことば候補.md').read_text().splitlines():
    m = re.match(r'^\| (\S) \| ◎([^|]+) \| ([^|]+) \|$', line)
    if not m:
        continue
    k = m[1]
    words = [m[2]] + m[3].split('／')
    words = [re.sub(r'（[^）]*）', '', w).strip() for w in words]
    if all((root / 'img' / f'{k}{i}.png').exists() for i in (1, 2, 3)):
        pics[k] = words[:3]

body = ',\n'.join(f'  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, ensure_ascii=False)}' for k, v in pics.items())
(root / 'pics.js').write_text(
    '// ひらがな なぞりっこ：絵のある字と その3つの ことば（img/字1〜3.png）。\n'
    '// tools/build-hiragana-pics.py で 作る。手で なおさない\n'
    f'const PICS = {{\n{body}\n}};\n')
print(f'{len(pics)}字 → {root / "pics.js"}')

# ───── アルファベット（img/abc/a1.png〜a3.png。大文字と 小文字で 同じ 絵）─────
# ことばは アルファベットの絵のことば.md の表 → pics-abc.js（const PICS_ABC）
abc = {}
for line in (root / 'アルファベットの絵のことば.md').read_text().splitlines():
    m = re.match(r'^\| ([a-z]) \| ([^|]+) \| ([^|]+) \| ([^|]+) \|$', line)
    if not m:
        continue
    k = m[1]
    if all((root / 'img' / 'abc' / f'{k}{i}.png').exists() for i in (1, 2, 3)):
        abc[k] = [w.strip() for w in m.groups()[1:]]
body = ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v)}' for k, v in abc.items())
(root / 'pics-abc.js').write_text(
    '// アルファベット なぞりっこ：絵のある字（小文字）と その3つの 英単語（img/abc/字1〜3.png）。大文字も 同じ 絵を つかう\n'
    '// tools/build-hiragana-pics.py で 作る。手で なおさない\n'
    f'const PICS_ABC = {{\n{body}\n}};\n')
print(f'アルファベット {len(abc)}字 → {root / "pics-abc.js"}')
