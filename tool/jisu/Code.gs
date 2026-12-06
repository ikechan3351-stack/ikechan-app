/**
 * 授業時数カウンター（スプレッドシート側のプログラム）
 *
 * つかい方（くわしくは README.md）
 *  1. 新しいGoogleスプレッドシートを作り、「拡張機能 → Apps Script」を開く
 *  2. このファイルの中身を「コード.gs」に、index.html を「index」という名前のHTMLファイルに貼りつける
 *  3. スプレッドシートを開きなおし、メニュー「授業時数 → はじめの準備」を実行する
 *  4. 「設定」「学級」「教科」シートを学校に合わせて書きかえる
 *  5. 「デプロイ → 新しいデプロイ → ウェブアプリ」で公開し、URLを先生方に配る
 */

const SHEET = {
  SETTING: '設定',
  CLASS: '学級',
  SUBJECT: '教科',
  BASE: '基本時間割',
  RECORD: '記録',
};
const DAYS = ['月', '火', '水', '木', '金'];
const MAX_PERIOD = 7; // 1日の校時の上限（設定シートでは 0〜7 を指定）

/* ───────── メニューと入力画面 ───────── */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('授業時数')
    .addItem('はじめの準備（シートを作る）', 'setupSheets')
    .addToUi();
}

/** ウェブアプリとして開かれたときに入力画面を返す */
function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('授業時数 入力')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/* ───────── はじめの準備：シートを作る ───────── */

function setupSheets() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const made = [];
  const skipped = [];

  const make = (name, builder) => {
    if (ss.getSheetByName(name)) { skipped.push(name); return; }
    const sh = ss.insertSheet(name);
    builder(sh);
    made.push(name);
  };

  make(SHEET.SETTING, buildSettingSheet_);
  make(SHEET.CLASS, buildClassSheet_);
  make(SHEET.SUBJECT, buildSubjectSheet_);
  make(SHEET.BASE, sh => {
    sh.appendRow(['学級', '曜日'].concat(periodHeaders_()));
    styleHeader_(sh, 2 + MAX_PERIOD);
  });
  make(SHEET.RECORD, sh => {
    sh.appendRow(['日付', '学級'].concat(periodHeaders_(), ['備考', '入力した人', '更新日時']));
    styleHeader_(sh, 2 + MAX_PERIOD + 3);
  });

  // 最初からある空の「シート1」は消す（何も書かれていないときだけ）
  const first = ss.getSheetByName('シート1') || ss.getSheetByName('Sheet1');
  if (first && first.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(first);

  let msg = '';
  if (made.length) msg += '作ったシート：' + made.join('、') + '\n';
  if (skipped.length) msg += 'すでにあったので、そのままにしたシート：' + skipped.join('、') + '\n';
  msg += '\n「設定」「学級」「教科」を学校に合わせて書きかえてください。';
  SpreadsheetApp.getUi().alert(msg);
}

function periodHeaders_() {
  const a = [];
  for (let p = 1; p <= MAX_PERIOD; p++) a.push(p + '校時');
  return a;
}

function styleHeader_(sh, cols) {
  sh.getRange(1, 1, 1, cols).setFontWeight('bold').setBackground('#cfe0ee');
  sh.setFrozenRows(1);
}

function buildSettingSheet_(sh) {
  const y = new Date().getFullYear() + (new Date().getMonth() >= 9 ? 1 : 0); // 10月以降なら来年度
  const rows = [
    ['項目', '値', '説明'],
    ['年度', y, '西暦で書きます（例：2027）'],
    ['学校名', '○○市立○○小学校', '入力画面の上に出ます'],
    ['1学期 はじまり', new Date(y, 3, 6), '日付で書きます'],
    ['1学期 おわり', new Date(y, 6, 20), ''],
    ['2学期 はじまり', new Date(y, 7, 26), ''],
    ['2学期 おわり', new Date(y, 11, 24), ''],
    ['3学期 はじまり', new Date(y + 1, 0, 8), ''],
    ['3学期 おわり', new Date(y + 1, 2, 24), ''],
    ['月曜の校時数', 6, 'その曜日のふだんの校時数（0〜7）'],
    ['火曜の校時数', 6, ''],
    ['水曜の校時数', 5, ''],
    ['木曜の校時数', 6, ''],
    ['金曜の校時数', 6, ''],
  ];
  sh.getRange(1, 1, rows.length, 3).setValues(rows);
  sh.getRange(4, 2, 6, 1).setNumberFormat('yyyy/m/d');
  styleHeader_(sh, 3);
  sh.setColumnWidth(1, 140);
  sh.setColumnWidth(2, 180);
  sh.setColumnWidth(3, 280);
}

function buildClassSheet_(sh) {
  const rows = [['学年', '学級名', '担任', '説明']];
  for (let g = 1; g <= 6; g++) {
    for (let c = 1; c <= 2; c++) rows.push([g, g + '年' + c + '組', '', '']);
  }
  rows.push(['', 'たんぽぽ学級', '', '学年を空らんにすると、標準時数とのくらべは出ません']);
  sh.getRange(1, 1, rows.length, 4).setValues(rows);
  styleHeader_(sh, 4);
  sh.setColumnWidth(2, 140);
  sh.setColumnWidth(4, 320);
}

/**
 * 教科と標準時数
 * 標準時数は「学校教育法施行規則 別表第一」（小学校、2020年度からのもの）。
 * 特別活動の標準時数は学級活動の時数。学校行事・クラブ・委員会は標準時数に入らないので空らん。
 */
function buildSubjectSheet_(sh) {
  const rows = [
    ['教科', '略', '色', '1年', '2年', '3年', '4年', '5年', '6年'],
    ['国語', '国', '#ef9a9a', 306, 315, 245, 245, 175, 175],
    ['社会', '社', '#ffcc80', '', '', 70, 90, 100, 105],
    ['算数', '算', '#90caf9', 136, 175, 175, 175, 175, 175],
    ['理科', '理', '#a5d6a7', '', '', 90, 105, 105, 105],
    ['生活', '生', '#c5e1a5', 102, 105, '', '', '', ''],
    ['音楽', '音', '#f48fb1', 68, 70, 60, 60, 50, 50],
    ['図画工作', '図', '#ce93d8', 68, 70, 60, 60, 50, 50],
    ['家庭', '家', '#ffe082', '', '', '', '', 60, 55],
    ['体育', '体', '#80cbc4', 102, 105, 105, 105, 90, 90],
    ['外国語', '英', '#9fa8da', '', '', '', '', 70, 70],
    ['外国語活動', '外', '#c5cae9', '', '', 35, 35, '', ''],
    ['道徳', '道', '#bcaaa4', 34, 35, 35, 35, 35, 35],
    ['総合', '総', '#b0bec5', '', '', 70, 70, 70, 70],
    ['学級活動', '学', '#ffab91', 34, 35, 35, 35, 35, 35],
    ['学校行事', '行', '#e1bee7', '', '', '', '', '', ''],
    ['クラブ・委員会', 'ク', '#d7ccc8', '', '', '', '', '', ''],
    ['自立活動', '自', '#b2dfdb', '', '', '', '', '', ''],
  ];
  sh.getRange(1, 1, rows.length, 9).setValues(rows);
  styleHeader_(sh, 9);
  sh.setColumnWidth(1, 140);
  // 色の列は、その色でぬって見やすくする
  for (let r = 2; r <= rows.length; r++) sh.getRange(r, 3).setBackground(rows[r - 1][2]);
  sh.getRange(rows.length + 2, 1).setValue(
    '※ 標準時数は学校教育法施行規則 別表第一（小学校）。行を足せば教科を増やせます。教科名は年度の途中で変えないでください（集計がずれます）。'
  );
}

/* ───────── 入力画面から呼ばれる関数 ───────── */

/** 入力画面を開いたときに、設定・学級・教科をまとめて返す */
function getInitData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const need = [SHEET.SETTING, SHEET.CLASS, SHEET.SUBJECT, SHEET.BASE];
  const missing = need.filter(n => !ss.getSheetByName(n));
  if (missing.length) {
    throw new Error('シートが見つかりません：' + missing.join('、') + '。スプレッドシートのメニュー「授業時数 → はじめの準備」を実行してください。');
  }
  return {
    settings: readSettings_(ss),
    classes: readClasses_(ss),
    subjects: readSubjects_(ss),
    user: Session.getActiveUser().getEmail(),
  };
}

function readSettings_(ss) {
  const tz = ss.getSpreadsheetTimeZone();
  const v = {};
  ss.getSheetByName(SHEET.SETTING).getDataRange().getValues().slice(1).forEach(r => {
    if (r[0] !== '') v[String(r[0]).trim()] = r[1];
  });
  const date = x => (x instanceof Date ? Utilities.formatDate(x, tz, 'yyyy-MM-dd') : '');
  const periods = DAYS.map(d => {
    const raw = v[d + '曜の校時数'];
    const n = Number(raw);
    return raw === '' || raw == null || isNaN(n) ? 6 : Math.max(0, Math.min(MAX_PERIOD, n));
  });
  return {
    year: v['年度'] || '',
    school: v['学校名'] || '',
    terms: [1, 2, 3].map(t => ({ start: date(v[t + '学期 はじまり']), end: date(v[t + '学期 おわり']) })),
    periods: periods,
    maxPeriod: MAX_PERIOD,
  };
}

function readClasses_(ss) {
  return ss.getSheetByName(SHEET.CLASS).getDataRange().getValues().slice(1)
    .filter(r => String(r[1]).trim() !== '')
    .map(r => ({ grade: r[0] === '' ? null : Number(r[0]), name: String(r[1]).trim(), teacher: String(r[2]).trim() }));
}

function readSubjects_(ss) {
  return ss.getSheetByName(SHEET.SUBJECT).getDataRange().getValues().slice(1)
    .filter(r => String(r[0]).trim() !== '' && String(r[0]).indexOf('※') !== 0)
    .map(r => ({
      name: String(r[0]).trim(),
      short: String(r[1]).trim() || String(r[0]).trim().charAt(0),
      color: String(r[2]).trim() || '#e0e0e0',
      standard: r.slice(3, 9).map(x => (x === '' ? null : Number(x))),
    }));
}

/** 学級の基本時間割を返す：{ 月: ['国語','算数',...], 火: [...], ... } */
function getBase(className) {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET.BASE);
  const out = {};
  DAYS.forEach(d => { out[d] = new Array(MAX_PERIOD).fill(''); });
  sh.getDataRange().getValues().slice(1).forEach(r => {
    if (String(r[0]) === className && out[r[1]]) {
      out[r[1]] = r.slice(2, 2 + MAX_PERIOD).map(x => String(x));
    }
  });
  return out;
}

/** 学級の基本時間割を保存する（その学級の5行を書きかえる） */
function saveBase(className, data) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000); // 2人が同時に保存してもこわれないように順番待ち
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET.BASE);
    const values = sh.getDataRange().getValues();
    DAYS.forEach(d => {
      const cells = (data[d] || []).slice(0, MAX_PERIOD);
      while (cells.length < MAX_PERIOD) cells.push('');
      const row = [className, d].concat(cells);
      let idx = -1;
      for (let i = 1; i < values.length; i++) {
        if (String(values[i][0]) === className && values[i][1] === d) { idx = i; break; }
      }
      if (idx >= 0) {
        sh.getRange(idx + 1, 1, 1, row.length).setValues([row]);
      } else {
        sh.appendRow(row);
        values.push(row);
      }
    });
    return { ok: true, savedAt: Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'H:mm') };
  } finally {
    lock.releaseLock();
  }
}
