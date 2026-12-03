#!/usr/bin/env python3
"""漢字ガンバ英語版（Kanji Ganba）の英語データを たしかめる。

つかいかた：python3 tools/check-kanji-en.py
- tools/kanji-en/en1.txt〜en6.txt（字|字の意味|ことばの意味|例文の読み|例文の英訳）を読む。
- 漢字ガンバ.html の字と くらべて、ぬけ・だぶり・形のおかしい行を 警告する。
- 読みは 文節ごとに あけ、助詞（が・を・は…）も はなして書く。助詞でない「は・へ」は ^は のように ^ をつける。
  地名・人の名前は *とうきょう のように * をつける（ローマ字の 頭を 大文字に する）。
- 例文の読み（ひらがな）を、読み上げ音声を作ったときの読み（tools/kanji-voice-kana.tsv）と くらべ、
  ちがう文を 一覧で出す（音声のほうが まちがっていることも あるので、目で たしかめる）。
"""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'japanese', '漢字ガンバ.html')
DIR = os.path.join(ROOT, 'tools', 'kanji-en')
TSV = os.path.join(ROOT, 'tools', 'kanji-voice-kana.tsv')

h = open(APP, encoding='utf-8').read()
rows = {}
for g, name in enumerate(['RAW', 'RAW2', 'RAW3', 'RAW4', 'RAW5', 'RAW6'], 1):
    m = re.search(r'const ' + name + r' = `\n(.*?)`;', h, re.S)
    for line in m.group(1).strip().split('\n'):
        p = line.split('|')
        rows[p[0]] = dict(k=p[0], ex=p[6], g=g)

voice = {}
for line in open(TSV, encoding='utf-8'):
    p = line.rstrip('\n').split('\t')
    if len(p) >= 3:
        voice[p[0]] = p[2]

ROWS = ['アカサタナハマヤラワガザダバパァャ', 'イキシチニヒミリギジヂビピィ', 'ウクスツヌフムユルグズヅブプゥュ',
        'エケセテネヘメレゲゼデベペェ', 'オコソトノホモヨロヲゴゾドボポォョ']
VOW = {c: 'アイウエオ'[i] for i, r in enumerate(ROWS) for c in r}

def kata(s):
    return ''.join(chr(ord(c) + 0x60) if 'ぁ' <= c <= 'ゖ' else c for c in s)

def norm(s):
    """よみかたを 発音の 形に そろえる（くらべるため）"""
    s = re.sub(r"[ '/_、。！？!?「」・\s]", '', s).replace('ヲ', 'オ').replace('ニッポン', 'ニホン').replace('ヅ', 'ズ').replace('ヂ', 'ジ')
    out = []
    for c in s:
        p = out[-1] if out else ''
        if c == 'ー' and p in VOW: c = VOW[p]
        elif c == 'ウ' and VOW.get(p) == 'オ': c = 'オ'
        elif c == 'イ' and VOW.get(p) == 'エ': c = 'エ'
        out.append(c)
    return ''.join(out)

def mine(kana):
    toks = [ {'は': 'ワ', 'へ': 'エ', 'を': 'オ'}.get(t, t) for t in kana.split() ]
    toks = [t.lstrip('^*') for t in toks]
    return norm(kata(''.join(toks)))

# 音声の読みのほうが ちがう（または どちらでもよい）と たしかめた字
OK = {'七', '笛', '係', '辺', '以', '採'}

seen, warn, diff = {}, [], []
for g in range(1, 7):
    f = os.path.join(DIR, f'en{g}.txt')
    if not os.path.exists(f):
        continue
    for n, line in enumerate(open(f, encoding='utf-8'), 1):
        line = line.rstrip('\n')
        if not line.strip():
            continue
        p = line.split('|')
        where = f'en{g}.txt:{n}'
        if len(p) != 5 or not all(x.strip() for x in p):
            warn.append(f'{where} 形がおかしい：{line}'); continue
        k, mean, wen, kana, exen = p
        if k not in rows:
            warn.append(f'{where} 漢字ガンバに ない字：{k}'); continue
        if k in seen:
            warn.append(f'{where} だぶり：{k}（{seen[k]}）')
        seen[k] = where
        if rows[k]['g'] != g:
            warn.append(f'{where} {k} は {rows[k]["g"]}年の字')
        if re.search(r'[㐀-鿿々]', kana) or re.search(r'[^ぁ-んァ-ヶー、。！？ ^*]', kana):
            warn.append(f'{where} 読みに 漢字や 使えない 字が ある：{kana}')
        v = voice.get(''.join(rows[k]['ex'].split()))
        if v is None:
            warn.append(f'{where} 音声の読みが 見つからない：{rows[k]["ex"]}')
        elif mine(kana) != norm(v) and k not in OK:
            diff.append(f'{where} {k}  {rows[k]["ex"]}\n    わたしの読み：{kana}\n    音声の読み　：{v}')

done_g = {r['g'] for k, r in rows.items() if k in seen}
for k, r in rows.items():
    if r['g'] in done_g and k not in seen:
        warn.append(f'ぬけ：{r["g"]}年の {k}')

print(f'{len(seen)}字 たしかめた')
for w in warn: print('⚠️ ', w)
if diff:
    print(f'\n読みが 音声と ちがう文：{len(diff)}')
    for d in diff: print(d)
if not warn and not diff:
    print('✅ もんだい なし')
