#!/usr/bin/env python3
"""アルファベット なぞりっこ の 英語の声を Kokoro（af_heart）で作る。

つかいかた：~/kokoro-tts/bin/python tools/build-abc-voice.py [--redo]
- Kokoro は ~/kokoro-tts に 入れてある（Python 3.12 の venv。pip install kokoro soundfile）。
- 字の名前（A〜Z）と、絵の英単語（hiragana/pics-abc.js と アプリの WORDS_EN）、
  英語版 kana-tracing-en.html の ほめことば（PRAISE・EN_SAY）を
  japanese/hiragana/voice-en/<番号>.m4a と japanese/hiragana/voice-en.js にする。
- もうあるファイルは作り直さない（--redo で ぜんぶ 作り直す）。
- 読み（発音記号）を 表示するので、おかしな ものが ないか 見る。字の名前は 発音記号で 指定している。
- Kokoro の 声のデータは Apache 2.0（作った音声を 公開ページで 使ってよい）。
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro import KPipeline

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
APP = os.path.join(ROOT, 'japanese', 'ひらがななぞりっこ.html')
EN_APP = os.path.join(ROOT, 'japanese', 'kana-tracing-en.html')   # 英語版（Kana Tracing）の ほめことば
PICS = os.path.join(ROOT, 'japanese', 'hiragana', 'pics-abc.js')
OUT = os.path.join(ROOT, 'japanese', 'hiragana', 'voice-en')
JS = os.path.join(ROOT, 'japanese', 'hiragana', 'voice-en.js')
VOICE = 'af_heart'
SPEED = 0.85

# 字の名前の 発音（Kokoro / misaki の 記号）。1字だけ 渡すと 読みが ゆれるので 指定する
LETTER = {
    'A': 'ˈA', 'B': 'bˈi', 'C': 'sˈi', 'D': 'dˈi', 'E': 'ˈi', 'F': 'ˈɛf', 'G': 'ʤˈi', 'H': 'ˈAʧ', 'I': 'ˈI',
    'J': 'ʤˈA', 'K': 'kˈA', 'L': 'ˈɛl', 'M': 'ˈɛm', 'N': 'ˈɛn', 'O': 'ˈO', 'P': 'pˈi', 'Q': 'kjˈu', 'R': 'ˈɑɹ',
    'S': 'ˈɛs', 'T': 'tˈi', 'U': 'jˈu', 'V': 'vˈi', 'W': 'dˈʌbəlju', 'X': 'ˈɛks', 'Y': 'wˈI', 'Z': 'zˈi',
}

def words():
    w = []
    w += re.findall(r'"([^"]+)"', open(PICS, encoding='utf-8').read().split('{', 1)[1])
    h = open(APP, encoding='utf-8').read()
    block = h[h.index('const WORDS_EN'):]
    block = block[:block.index('};')]
    w += re.findall(r"\['[^']*', '([^']+)'\]", block)
    e = open(EN_APP, encoding='utf-8').read()
    for name in ('PRAISE', 'EN_SAY'):
        m = re.search(r'const ' + name + r' = \[([^\]]*)\]', e)
        if m: w += re.findall(r"'([^']+)'", m.group(1))
    seen, out = set(), []
    for x in w:
        x = x.lower()
        if re.fullmatch(r"[a-z][a-z ,.!?'-]+", x) and x not in seen:   # 1字（pics-abc.js の 見出し）は のぞく
            seen.add(x); out.append(x)
    return out

def main():
    pipe = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')
    os.makedirs(OUT, exist_ok=True)
    table, made = {}, 0
    items = [(k, None) for k in LETTER] + [(w, None) for w in words()]
    for text, _ in items:
        fid = hashlib.md5(('en:' + text).encode()).hexdigest()[:8]
        table[text] = fid
        path = os.path.join(OUT, fid + '.m4a')
        if os.path.exists(path) and '--redo' not in sys.argv:
            continue
        # 字の名前は [A](/ˈA/) の 書き方で 発音を 指定する
        src = f'[{text}](/{LETTER[text]}/)' if text in LETTER else text
        res = list(pipe(src, voice=VOICE, speed=SPEED))
        audio = [r.audio.numpy() for r in res]
        ph = ' '.join(r.phonemes for r in res)
        a = np.concatenate(audio)
        # まえと うしろの 無音を けずる（すぐ 聞こえるように）。少しだけ のこす
        loud = np.where(np.abs(a) > 0.01)[0]
        if len(loud): a = a[max(0, loud[0] - 1200):loud[-1] + 2400]
        tmp = path + '.wav'
        sf.write(tmp, a, 24000)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '48000', tmp, path], check=True)
        os.remove(tmp)
        made += 1
        print(f'{text:12s} /{ph}/  {len(a) / 24000:.2f}s')
    with open(JS, 'w', encoding='utf-8') as f:
        f.write('// アルファベット なぞりっこ の 英語の声（Kokoro:af_heart）。字（A〜Z）・英単語（小文字）→ voice-en/○○.m4a\n')
        f.write('// tools/build-abc-voice.py で 作る。手で なおさない\n')
        f.write('const VOICE_EN = ' + json.dumps(table, ensure_ascii=False, indent=0) + ';\n')
    print(f'{len(table)}こ（あたらしく {made}こ）')

main()
