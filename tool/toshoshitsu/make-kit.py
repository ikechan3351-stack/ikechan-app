#!/usr/bin/env python3
"""「学校に渡す用」フォルダー（手順書PDF・貼りつけ用テキスト2つ）を作り直す。
Code.gs・index.html・manual.html を直したら実行する： python3 tool/toshoshitsu/make-kit.py
"""
import re, shutil, subprocess, tempfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
OUT = HERE / '学校に渡す用'
GS, HTML, PDF = '2_コード.gsに貼る中身.txt', '3_indexに貼る中身.txt', '1_手順書.pdf'
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'

OUT.mkdir(exist_ok=True)
shutil.copyfile(HERE / 'Code.gs', OUT / GS)
shutil.copyfile(HERE / 'index.html', OUT / HTML)

def swap(text, old, new):
    assert text.count(old) == 1, f'手順書の文が変わっています: {old}'
    return text.replace(old, new)

m = (HERE / 'manual.html').read_text()
m = swap(m, '<b>Code.gs の中身</b>', f'<b>「{GS}」の中身</b>')
m = swap(m, '<b>index.html の中身</b>', f'<b>「{HTML}」の中身</b>')
m, n = re.subn(r'<div class="copybox">.*?</div>\s*<div class="tip">.*?</div>',
    '<div class="tip"><b>中身のコピーのしかた</b>：テキストファイルをパソコンにダウンロードし、Windowsは「メモ帳」、Chromebookは「テキスト」などで開きます。'
    '<b>Ctrl＋A</b>（すべて選ぶ）→ <b>Ctrl＋C</b>（コピー）→ Apps Script の画面で <b>Ctrl＋V</b>（貼りつけ）の順におします。Macは Ctrl の代わりに ⌘ です。'
    'ドライブのプレビュー画面からコピーすると、とちゅうで切れることがあります。<br>'
    '貼りつけたあと、いちばん下の行が、コード.gs は <b>}</b>、index は <b>&lt;/html&gt;</b> で終わっていれば、全部入っています。</div>', m, flags=re.S)
assert n == 1
m = m.replace(' loading="lazy"', '')

with tempfile.TemporaryDirectory() as t:
    t = Path(t)
    shutil.copytree(HERE / 'manual', t / 'manual')
    (t / 'm.html').write_text(m)
    subprocess.run([CHROME, '--headless=new', f'--user-data-dir={t}/c', '--no-pdf-header-footer',
                    f'--print-to-pdf={OUT / PDF}', (t / 'm.html').as_uri()], check=True, stderr=subprocess.DEVNULL)
print('できました:', OUT)
