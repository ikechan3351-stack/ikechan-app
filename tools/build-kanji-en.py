#!/usr/bin/env python3
"""漢字ガンバ英語版（Kanji Ganba）のデータ japanese/kanji-ganba/en.js を作る。

つかいかた：python3 tools/build-kanji-en.py
- 字のデータ（音読み・訓読み・ことば・絵文字・例文）と、まちがいの選択肢の表（SIMILAR・PEOPLE・LOOKALIKE）は
  日本語版 japanese/漢字ガンバ.html から そのまま とる。日本語版を直したら、これを実行しなおす。
- 英語（字の意味・ことばの意味・例文の読み・英訳）は tools/kanji-en/en1.txt〜en6.txt
- JLPT レベルは tools/kanji-en/jlpt.txt
- 各レベルの字は、日本語版の「なかま」の順（GROUPS_BY）にならべて 5字ずつに分ける（さいごが 3字より少なければ 前に くっつける）
- 作る前に tools/check-kanji-en.py で 英語データを たしかめておく。
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'japanese', '漢字ガンバ.html')
SRC = os.path.join(ROOT, 'tools', 'kanji-en')
OUT = os.path.join(ROOT, 'japanese', 'kanji-ganba', 'en.js')

h = open(APP, encoding='utf-8').read()

rows = {}
for g, name in enumerate(['RAW', 'RAW2', 'RAW3', 'RAW4', 'RAW5', 'RAW6'], 1):
    m = re.search(r'const ' + name + r' = `\n(.*?)`;', h, re.S)
    for line in m.group(1).strip().split('\n'):
        k, on, kun, word, yomi, emo, ex = line.split('|')
        rows[k] = [k, on, kun, word, yomi, emo, ex, str(g)]

en = {}
for g in range(1, 7):
    for line in open(os.path.join(SRC, f'en{g}.txt'), encoding='utf-8'):
        p = line.rstrip('\n').split('|')
        if len(p) == 5:
            en[p[0]] = p[1:]

lv = {}
for line in open(os.path.join(SRC, 'jlpt.txt'), encoding='utf-8'):
    m = re.match(r'N([1-5])\|(.+)', line.strip())
    if m:
        for c in m.group(2):
            lv[c] = int(m.group(1))

err = [k for k in rows if k not in en] + [k for k in rows if k not in lv]
if err:
    sys.exit('英語データか JLPT レベルが ない字：' + ''.join(err))

# なかまの順
gm = re.search(r'const GROUPS_BY = \{(.*?)\};', h, re.S).group(1)
order = [c for s in re.findall(r"'([^']+)'", gm) for c in s]
assert sorted(order) == sorted(rows), 'GROUPS_BY と 字の数が あわない'

groups = {}
for n in [5, 4, 3, 2, 1]:
    ks = [c for c in order if lv[c] == n]
    gs = [ks[i:i + 5] for i in range(0, len(ks), 5)]
    if len(gs) > 1 and len(gs[-1]) < 3:
        last = gs.pop()
        gs[-1] += last
    groups[n] = [''.join(x) for x in gs]

def grab(name, pat):
    m = re.search(r'const ' + name + r' = (' + pat + r');', h, re.S)
    return m.group(1)

assert sorted(c for g in groups.values() for x in g for c in x) == sorted(rows), 'まとまりの字が あわない'

lines = ['|'.join(rows[k] + [str(lv[k])] + en[k]) for k in order]
js = ['// 漢字ガンバ英語版（Kanji Ganba）のデータ。tools/build-kanji-en.py で 作る。手で なおさない',
      '// 字|音|訓|ことば|よみ|絵文字|例文|学年|JLPT|字の意味|ことばの意味|例文の読み|例文の英訳',
      'window.KANJI_EN = {',
      'raw: `',
      *lines,
      '`,',
      'groups: ' + json.dumps(groups, ensure_ascii=False) + ',',
      'similar: ' + grab('SIMILAR', r'\[.*?\]') + ',',
      'people: ' + grab('PEOPLE', r"'.*?'(?:\s*\+\s*'.*?'(?:\s*//[^\n]*)?)*") + ',',
      'lookalike: ' + grab('LOOKALIKE', r'\[.*?\]') + ',',
      '};', '']
open(OUT, 'w', encoding='utf-8').write('\n'.join(js))
print('作った：', os.path.relpath(OUT, ROOT), {f'N{n}': f'{sum(map(len, g))}字・{len(g)}まとまり' for n, g in groups.items()})
