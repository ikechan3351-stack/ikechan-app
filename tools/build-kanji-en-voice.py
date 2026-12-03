#!/usr/bin/env python3
"""漢字ガンバ英語版（Kanji Ganba）の 英語の声（ことばの意味）を Kokoro（af_heart）で作る。

つかいかた：~/kokoro-tts/bin/python tools/build-kanji-en-voice.py [--redo]
- 先に python3 tools/build-kanji-en.py で japanese/kanji-ganba/en.js を作っておく。
- en.js の「ことばの意味」（mountain・one (thing) など）を 読む文に して（かっこを とり、; を , に）、
  japanese/kanji-ganba/voice-en/<番号>.m4a と japanese/kanji-ganba/voice-en.js にする。
  アプリの enSay() と 同じ きまりで 文を 作る（かえるときは 両方 かえる）。
- もうあるファイルは作り直さない（--redo で ぜんぶ 作り直す）。
- Kokoro は ~/kokoro-tts（Python 3.12 の venv）。声のデータは Apache 2.0。
"""
import hashlib, json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from kokoro import KPipeline

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EN = os.path.join(ROOT, 'japanese', 'kanji-ganba', 'en.js')
OUT = os.path.join(ROOT, 'japanese', 'kanji-ganba', 'voice-en')
JS = os.path.join(ROOT, 'japanese', 'kanji-ganba', 'voice-en.js')
VOICE = 'af_heart'
SPEED = 0.9

def en_say(wen):
    return re.sub(r'\s+', ' ', wen.replace('(', '').replace(')', '').replace(';', ',')).strip()

def texts():
    raw = open(EN, encoding='utf-8').read().split('raw: `', 1)[1].split('`', 1)[0]
    out = []
    for line in raw.strip().split('\n'):
        t = en_say(line.split('|')[10])
        if t not in out:
            out.append(t)
    return out

def main():
    pipe = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')
    os.makedirs(OUT, exist_ok=True)
    table, made = {}, 0
    for text in texts():
        fid = hashlib.md5(('en:' + text).encode()).hexdigest()[:8]
        table[text] = fid
        path = os.path.join(OUT, fid + '.m4a')
        if os.path.exists(path) and '--redo' not in sys.argv:
            continue
        res = list(pipe(text, voice=VOICE, speed=SPEED))
        a = np.concatenate([r.audio.numpy() for r in res])
        ph = ' '.join(r.phonemes for r in res)
        loud = np.where(np.abs(a) > 0.01)[0]
        if len(loud): a = a[max(0, loud[0] - 1200):loud[-1] + 2400]
        tmp = path + '.wav'
        sf.write(tmp, a, 24000)
        subprocess.run(['afconvert', '-f', 'm4af', '-d', 'aac', '-b', '48000', tmp, path], check=True)
        os.remove(tmp)
        made += 1
        print(f'{text:28s} /{ph}/  {len(a) / 24000:.2f}s', flush=True)
    with open(JS, 'w', encoding='utf-8') as f:
        f.write('// 漢字ガンバ英語版の 英語の声（Kokoro:af_heart）。ことばの意味 → voice-en/○○.m4a\n')
        f.write('// tools/build-kanji-en-voice.py で 作る。手で なおさない\n')
        f.write('const VOICE_EN = ' + json.dumps(table, ensure_ascii=False, indent=0) + ';\n')
    print(f'{made}こ 作った（ぜんぶで {len(table)}こ）')

if __name__ == '__main__':
    main()
