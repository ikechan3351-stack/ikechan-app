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
  PLAN: '行事予定',
};
const DAYS = ['月', '火', '水', '木', '金'];
const MAX_PERIOD = 7; // 1日の校時の上限
const HOLIDAY_CAL = 'ja.japanese#holiday@group.v.calendar.google.com'; // Googleの「日本の祝日」カレンダー

/* 「記録」シートの列（0から数える）。1行＝1学級の1日分 */
const R = {
  DATE: 0, CLASS: 1, OFF: 2, EVENT: 3,
  SUBJ: 4,                 // 1〜7校時の教科（7列）
  MEMO: 4 + MAX_PERIOD,    // 1〜7校時のメモ（7列）
  MID: 4 + MAX_PERIOD * 2, // 中休みの行（読書タイムなど）
  HOME: 5 + MAX_PERIOD * 2,
  BRING: 6 + MAX_PERIOD * 2,
  HW: 7 + MAX_PERIOD * 2,
  USER: 8 + MAX_PERIOD * 2,
  AT: 9 + MAX_PERIOD * 2,
};
const RECORD_WIDTH = 10 + MAX_PERIOD * 2;

function recordHeader_() {
  const h = ['日付', '学級', '休み', '行事など'];
  for (let p = 1; p <= MAX_PERIOD; p++) h.push(p + '校時');
  for (let p = 1; p <= MAX_PERIOD; p++) h.push(p + '校時メモ');
  return h.concat(['中休みの行', '下校', '持ち物', '宿題', '入力した人', '更新日時']);
}

/* ───────── メニューと入力画面 ───────── */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('授業時数')
    .addItem('はじめの準備（シートを作る）', 'setupSheets')
    .addItem('学級の一覧を作りなおす（設定の学級数から）', 'rebuildClasses')
    .addToUi();
}

/**
 * メニューが出ないときに、Apps Script の画面から1回だけ実行する。
 * 「スプレッドシートを開いたら onOpen を動かす」きっかけ（トリガー）を、自分の権限でつけなおす。
 */
function installMenu() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'onOpen')
    .forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('onOpen').forSpreadsheet(ss).onOpen().create();
  Logger.log('「' + ss.getName() + '」にメニューのきっかけをつけました。スプレッドシートを再読み込みしてください。');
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
  make(SHEET.PLAN, buildPlanSheet_);
  make(SHEET.RECORD, sh => {
    sh.getRange('A:A').setNumberFormat('@'); // 日付は文字として保存する（時差でずれないように）
    sh.getRange(1, 1, 1, RECORD_WIDTH).setValues([recordHeader_()]);
    styleHeader_(sh, RECORD_WIDTH);
  });

  // 最初からある空の「シート1」は消す（何も書かれていないときだけ）
  const first = ss.getSheetByName('シート1') || ss.getSheetByName('Sheet1');
  if (first && first.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(first);

  let msg = '';
  if (made.length) msg += '作ったシート：' + made.join('、') + '\n';
  if (skipped.length) msg += 'すでにあったので、そのままにしたシート：' + skipped.join('、') + '\n';
  msg += '\n「設定」「学級」「教科」を学校に合わせて書きかえてください。学級の数は「設定」の学級数を書きかえて、メニュー「授業時数 → 学級の一覧を作りなおす」をおすと、その数だけ作られます。「行事予定」には、行事ごとの学年別の時数を書きます（説明書を見てください）。';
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
    ['1学期 はじまり', new Date(y, 3, 6), '日付で書きます。学期の外の日は「長期休業」になります'],
    ['1学期 おわり', new Date(y, 6, 20), ''],
    ['2学期 はじまり', new Date(y, 8, 1), ''],
    ['2学期 おわり', new Date(y, 11, 24), ''],
    ['3学期 はじまり', new Date(y + 1, 0, 8), ''],
    ['3学期 おわり', new Date(y + 1, 2, 24), ''],
    ['月曜の校時数', 6, 'その曜日のふだんの校時数（0〜7）'],
    ['火曜の校時数', 6, ''],
    ['水曜の校時数', 5, ''],
    ['木曜の校時数', 6, ''],
    ['金曜の校時数', 6, ''],
    ['1校時の時刻', '8:45～9:30', '週案に印刷されます'],
    ['2校時の時刻', '9:35～10:20', ''],
    ['3校時の時刻', '10:40～11:25', ''],
    ['4校時の時刻', '11:30～12:15', ''],
    ['5校時の時刻', '13:30～14:15', ''],
    ['6校時の時刻', '14:20～15:05', ''],
    ['7校時の時刻', '', ''],
    ['中休みの行の名前', '中休み', '2校時と3校時のあいだに入る行（例：読書タイム）。空らんにすると行が出ません'],
    ['ひらがな表示の学年', '1', '教科名をひらがなで印刷する学年。いくつかあるときは「1,2」のように書きます'],
    ['週案のふりかえり欄', 'あり', '「あり」にすると、週案の下に毎日のふりかえり欄を印刷します'],
  ].concat(CLASS_SETTING_ROWS);
  sh.getRange(1, 1, rows.length, 3).setValues(rows);
  sh.getRange(4, 2, 6, 1).setNumberFormat('yyyy/m/d');
  sh.getRange(15, 2, 8, 1).setNumberFormat('@');
  styleHeader_(sh, 3);
  sh.setColumnWidth(1, 160);
  sh.setColumnWidth(2, 180);
  sh.setColumnWidth(3, 420);
}

/* 「設定」シートの、学級の数を決める行（はじめの準備・学級の一覧を作りなおす で使う） */
const CLASS_SETTING_ROWS = [
  ['1年の学級数', 2, '各学年の学級数（特別支援学級はふくめない）。書きかえたら、メニュー「授業時数 → 学級の一覧を作りなおす」をおします'],
  ['2年の学級数', 2, ''],
  ['3年の学級数', 2, ''],
  ['4年の学級数', 2, ''],
  ['5年の学級数', 2, ''],
  ['6年の学級数', 2, ''],
  ['1学級の学年の名前', '組なし', '学級数が1の学年の名前。「組なし」なら「1年」、「組あり」なら「1年1組」にします'],
  ['特別支援学級の名前', 'なかよし1組', 'いくつかあるときは「なかよし1組、なかよし2組、くりのみ学級」のように「、」で区切ります。ないときは空らん'],
];

/** 「設定」シートを { 項目: 値 } にする */
function settingMap_(ss) {
  const v = {};
  ss.getSheetByName(SHEET.SETTING).getDataRange().getValues().slice(1).forEach(r => {
    if (r[0] !== '') v[String(r[0]).trim()] = r[1];
  });
  return v;
}

/** 設定の学級数から、学級の一覧 [{grade, name}] を作る */
function classListFromSetting_(v) {
  const half = x => String(x == null ? '' : x).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).trim();
  const list = [];
  for (let g = 1; g <= 6; g++) {
    const raw = half(v[g + '年の学級数']);
    const n = raw === '' ? 0 : Math.max(0, Math.min(20, Math.floor(Number(raw)) || 0));
    const noKumi = n === 1 && half(v['1学級の学年の名前']) !== '組あり';
    for (let c = 1; c <= n; c++) list.push({ grade: g, name: noKumi ? g + '年' : g + '年' + c + '組' });
  }
  String(v['特別支援学級の名前'] == null ? '' : v['特別支援学級の名前'])
    .split(/[、,，\n]+/).map(x => x.trim()).filter(Boolean)
    .forEach(name => list.push({ grade: '', name: name }));
  return list;
}

/** 学級シートを書く（担任は、同じ学級名なら前の内容を残す） */
function writeClassSheet_(sh, list, keep) {
  const rows = [['学年', '学級名', '担任', '説明']];
  list.forEach(c => rows.push([c.grade, c.name, keep[c.name] || '', c.grade === '' ? '特別支援学級（学年が空らんの学級は、標準時数とのくらべは出ません）' : '']));
  sh.clear();
  sh.getRange(1, 1, rows.length, 4).setValues(rows);
  styleHeader_(sh, 4);
  sh.setColumnWidth(2, 140);
  sh.setColumnWidth(4, 320);
}

function buildClassSheet_(sh) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const v = ss.getSheetByName(SHEET.SETTING) ? settingMap_(ss) : {};
  const list = classListFromSetting_(Object.assign({}, ...CLASS_SETTING_ROWS.map(r => ({ [r[0]]: r[1] })), v));
  writeClassSheet_(sh, list, {});
}

/** メニュー：「設定」の学級数と特別支援学級の名前から、「学級」シートを作りなおす */
function rebuildClasses() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const ui = SpreadsheetApp.getUi();
  const st = ss.getSheetByName(SHEET.SETTING);
  if (!st) { ui.alert('「設定」シートがありません。先に「はじめの準備」をおしてください。'); return; }
  // 前の版で作った「設定」シートには学級数の行がないので、足す
  const v = settingMap_(ss);
  const missing = CLASS_SETTING_ROWS.filter(r => !(r[0] in v));
  if (missing.length) {
    st.getRange(st.getLastRow() + 1, 1, missing.length, 3).setValues(missing);
    ui.alert('「設定」シートの下に、学級数を書く行を足しました。学年ごとの学級数と特別支援学級の名前を書きかえてから、もう一度このメニューをおしてください。');
    return;
  }
  const list = classListFromSetting_(v);
  if (!list.length) { ui.alert('学級が1つもありません。「設定」シートの学級数を書いてください。'); return; }

  const sh = ss.getSheetByName(SHEET.CLASS) || ss.insertSheet(SHEET.CLASS);
  const keep = {};
  const old = [];
  if (sh.getLastRow() > 1) {
    sh.getDataRange().getValues().slice(1).forEach(r => {
      const n = String(r[1]).trim();
      if (n) { keep[n] = String(r[2]).trim(); old.push(n); }
    });
  }
  // 一覧から消える学級に記録があれば、知らせる（記録そのものは消さない）
  const names = list.map(c => c.name);
  const gone = old.filter(n => names.indexOf(n) < 0);
  const rec = ss.getSheetByName(SHEET.RECORD);
  const used = {};
  if (rec && rec.getLastRow() > 1) rec.getDataRange().getValues().slice(1).forEach(r => { used[String(r[R.CLASS])] = true; });
  const goneUsed = gone.filter(n => used[n]);

  let msg = '「学級」シートを、次の ' + list.length + ' 学級で作りなおします。\n\n' + names.join('、') + '\n\n担任の名前は、同じ学級名なら残ります。';
  if (gone.length) msg += '\n\n一覧から消える学級：' + gone.join('、');
  if (goneUsed.length) msg += '\n※ ' + goneUsed.join('、') + ' には入力ずみの記録があります。記録は消えませんが、一覧から消えると入力画面や集計に出なくなります。';
  msg += '\n\nよろしいですか？';
  if (ui.alert('学級の一覧を作りなおす', msg, ui.ButtonSet.YES_NO) !== ui.Button.YES) return;
  writeClassSheet_(sh, list, keep);
  ui.alert('「学級」シートを作りなおしました（' + list.length + ' 学級）。担任の名前を書いてください。');
}

/**
 * 行事予定：授業時間を使う行事と、学年ごとの予定時数。
 * 集計で、時間割に「行事」と入れたコマの数とくらべる。
 */
function buildPlanSheet_(sh) {
  const head = ['日付', '行事名', '1年', '2年', '3年', '4年', '5年', '6年', 'メモ'];
  sh.getRange(1, 1, 1, head.length).setValues([head]);
  styleHeader_(sh, head.length);
  sh.getRange('A:A').setNumberFormat('yyyy/m/d');
  sh.setColumnWidth(1, 110);
  sh.setColumnWidth(2, 200);
  sh.setColumnWidth(9, 260);
  sh.getRange(2, 11, 4, 1).setValues([
    ['← 授業時間を使う行事を1行ずつ書きます'],
    ['1年〜6年の列：その行事に使う授業時数（何校時分か）。参加しない学年は空らん'],
    ['土日・長期休業中の行事や、放課後の行事は書きません'],
    ['学校の行事予定表から、ジェミニに下書きを作ってもらうこともできます（説明書を見てください）'],
  ]).setFontColor('#607d8b');
}

/** "2027/4/7" や "2027-04-07" を "2027-04-07" にそろえる（読めなければ空） */
function normDate_(t) {
  const m = String(t).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).match(/^(\d{4})[\/\-.年](\d{1,2})[\/\-.月](\d{1,2})/);
  return m ? m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2) : '';
}

/** 年度（from 以上 to 未満）の行事予定 [{ date, name, hours:[1年..6年] }] */
function readPlan_(ss, from, to) {
  const sh = ss.getSheetByName(SHEET.PLAN);
  if (!sh) return [];
  const tz = ss.getSpreadsheetTimeZone();
  const toNum = x => {
    const n = Number(String(x).replace(/[０-９．]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)));
    return x === '' || x == null || isNaN(n) ? 0 : n;
  };
  return sh.getDataRange().getValues().slice(1)
    .map(r => ({ date: normDate_(cellDate_(r[0], tz)), name: String(r[1]).trim(), hours: r.slice(2, 8).map(toNum) }))
    .filter(p => p.name && /^\d{4}-\d{2}-\d{2}$/.test(p.date) && p.date >= from && p.date < to);
}

/**
 * 教科と標準時数
 * 標準時数は「学校教育法施行規則 別表第一」（小学校、2020年度からのもの）。
 * 書写は国語の、保健は体育の「内数」（その教科の中にふくまれる時数）。
 * 国語・体育の標準時数は、書写・保健をふくんだ数を書く。
 * 特別活動の標準時数は学級活動（学活）の時数。行事・クラブ・委員会は標準時数がないので空らん。
 */
function buildSubjectSheet_(sh) {
  const rows = [
    ['教科', '略', '色', '内数（どの教科の中か）', 'ひらがな', '1年', '2年', '3年', '4年', '5年', '6年'],
    ['国語', '国', '#ef9a9a', '', 'こくご', 306, 315, 245, 245, 175, 175],
    ['書写', '書', '#f8bbd0', '国語', 'しょしゃ', '', '', 30, 30, 30, 30],
    ['社会', '社', '#ffcc80', '', 'しゃかい', '', '', 70, 90, 100, 105],
    ['算数', '算', '#90caf9', '', 'さんすう', 136, 175, 175, 175, 175, 175],
    ['理科', '理', '#a5d6a7', '', 'りか', '', '', 90, 105, 105, 105],
    ['生活', '生', '#c5e1a5', '', 'せいかつ', 102, 105, '', '', '', ''],
    ['音楽', '音', '#f48fb1', '', 'おんがく', 68, 70, 60, 60, 50, 50],
    ['図工', '図', '#ce93d8', '', 'ずこう', 68, 70, 60, 60, 50, 50],
    ['家庭', '家', '#ffe082', '', 'かてい', '', '', '', '', 60, 55],
    ['体育', '体', '#80cbc4', '', 'たいいく', 102, 105, 105, 105, 90, 90],
    ['保健', '保', '#b2ebf2', '体育', 'ほけん', '', '', 4, 4, 8, 8],
    ['外国語', '英', '#9fa8da', '', 'がいこくご', '', '', '', '', 70, 70],
    ['外国語活動', '外', '#c5cae9', '', 'がいこくご', '', '', 35, 35, '', ''],
    ['道徳', '道', '#bcaaa4', '', 'どうとく', 34, 35, 35, 35, 35, 35],
    ['学活', '学', '#ffab91', '', 'がっかつ', 34, 35, 35, 35, 35, 35],
    ['総合', '総', '#b0bec5', '', 'そうごう', '', '', 70, 70, 70, 70],
    ['行事', '行', '#e1bee7', '', 'ぎょうじ', '', '', '', '', '', ''],
    ['クラブ', 'ク', '#d7ccc8', '', 'クラブ', '', '', '', '', '', ''],
    ['委員会', '委', '#cfd8dc', '', 'いいんかい', '', '', '', '', '', ''],
    ['自立活動', '自', '#b2dfdb', '', 'じりつかつどう', '', '', '', '', '', ''],
  ];
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  styleHeader_(sh, rows[0].length);
  sh.setColumnWidth(1, 120);
  sh.setColumnWidth(4, 170);
  for (let r = 2; r <= rows.length; r++) sh.getRange(r, 3).setBackground(rows[r - 1][2]);
  sh.getRange(rows.length + 2, 1).setValue(
    '※ 標準時数は学校教育法施行規則 別表第一（小学校）。国語・体育は書写・保健をふくんだ時数です。行を足せば教科を増やせます。教科名は年度の途中で変えないでください（集計がずれます）。'
  );
}

/* ───────── 入力画面から呼ばれる関数 ───────── */

/** 入力画面を開いたときに、設定・学級・教科をまとめて返す */
function getInitData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const need = [SHEET.SETTING, SHEET.CLASS, SHEET.SUBJECT, SHEET.BASE, SHEET.RECORD];
  const missing = need.filter(n => !ss.getSheetByName(n));
  if (missing.length) {
    throw new Error('シートが見つかりません：' + missing.join('、') + '。スプレッドシートのメニュー「授業時数 → はじめの準備」を実行してください。');
  }
  checkRecordHeader_(ss);
  return {
    settings: readSettings_(ss),
    classes: readClasses_(ss),
    subjects: readSubjects_(ss),
    user: Session.getActiveUser().getEmail(),
  };
}

/** 「記録」シートの見出しが今のプログラムと合っているか確かめる（古い形なら、空のときだけ作りなおす） */
function checkRecordHeader_(ss) {
  const sh = ss.getSheetByName(SHEET.RECORD);
  const want = recordHeader_();
  const have = sh.getRange(1, 1, 1, RECORD_WIDTH).getValues()[0].map(String);
  if (have.join('|') === want.join('|')) return;
  if (sh.getLastRow() <= 1) {
    sh.clear();
    sh.getRange('A:A').setNumberFormat('@');
    sh.getRange(1, 1, 1, RECORD_WIDTH).setValues([want]);
    styleHeader_(sh, RECORD_WIDTH);
    return;
  }
  throw new Error('「記録」シートの見出しの形が合いません。見出しの行（1行目）を書きかえていないか確かめてください。');
}

function readSettings_(ss) {
  const tz = ss.getSpreadsheetTimeZone();
  const v = {};
  ss.getSheetByName(SHEET.SETTING).getDataRange().getValues().slice(1).forEach(r => {
    if (r[0] !== '') v[String(r[0]).trim()] = r[1];
  });
  const date = x => (x instanceof Date ? Utilities.formatDate(x, tz, 'yyyy-MM-dd') : '');
  const text = x => (x instanceof Date ? Utilities.formatDate(x, tz, 'H:mm') : String(x == null ? '' : x).trim());
  const periods = DAYS.map(d => {
    const raw = v[d + '曜の校時数'];
    const n = Number(raw);
    return raw === '' || raw == null || isNaN(n) ? 6 : Math.max(0, Math.min(MAX_PERIOD, n));
  });
  const times = [];
  for (let p = 1; p <= MAX_PERIOD; p++) times.push(text(v[p + '校時の時刻']));
  const kanaGrades = String(v['ひらがな表示の学年'] == null ? '' : v['ひらがな表示の学年'])
    .replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
    .split(/[,、，\s]+/).map(Number).filter(n => n >= 1 && n <= 6);
  return {
    year: v['年度'] || '',
    school: v['学校名'] || '',
    terms: [1, 2, 3].map(t => ({ start: date(v[t + '学期 はじまり']), end: date(v[t + '学期 おわり']) })),
    periods: periods,
    times: times,
    midName: v['中休みの行の名前'] === undefined ? '中休み' : text(v['中休みの行の名前']),
    kanaGrades: kanaGrades,
    reflection: text(v['週案のふりかえり欄']) !== 'なし',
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
      parent: String(r[3]).trim(),
      kana: String(r[4]).trim(),
      standard: r.slice(5, 11).map(x => (x === '' || isNaN(Number(x)) ? null : Number(x))),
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
    return { ok: true, savedAt: nowHM_() };
  } finally {
    lock.releaseLock();
  }
}

/* ───────── 週ごとの記録 ───────── */

/** "2027-04-05" に n 日足した日付の文字 */
function addDays_(ymd, n) {
  const p = ymd.split('-').map(Number);
  const d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
  return d.getUTCFullYear() + '-' + ('0' + (d.getUTCMonth() + 1)).slice(-2) + '-' + ('0' + d.getUTCDate()).slice(-2);
}

function cellDate_(x, tz) {
  return x instanceof Date ? Utilities.formatDate(x, tz, 'yyyy-MM-dd') : String(x).trim();
}

function nowHM_() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'H:mm');
}

/** from 以上 to 未満の祝日 { '2027-04-29': '昭和の日' } （とれないときは空）。日付は 'yyyy-MM-dd' */
function holidaysBetween_(from, to) {
  const out = {};
  try {
    const cal = CalendarApp.getCalendarById(HOLIDAY_CAL);
    if (!cal) return out;
    const a = from.split('-').map(Number);
    const b = to.split('-').map(Number);
    const tz = Session.getScriptTimeZone();
    cal.getEvents(new Date(a[0], a[1] - 1, a[2]), new Date(b[0], b[1] - 1, b[2])).forEach(e => {
      out[Utilities.formatDate(e.getAllDayStartDate(), tz, 'yyyy-MM-dd')] = e.getTitle();
    });
  } catch (err) {
    // カレンダーが使えなくても、入力や集計はできるようにする
  }
  return out;
}

/** 月曜日 monday から5日分の祝日 */
function holidays_(monday) {
  return holidaysBetween_(monday, addDays_(monday, 5));
}

/** 1学級の1週間分（月〜金）の記録を返す。まだ記録がない日は null */
function getWeek(className, monday) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tz = ss.getSpreadsheetTimeZone();
  const dates = [0, 1, 2, 3, 4].map(i => addDays_(monday, i));
  const recs = {};
  ss.getSheetByName(SHEET.RECORD).getDataRange().getValues().slice(1).forEach(r => {
    const d = cellDate_(r[R.DATE], tz);
    if (String(r[R.CLASS]) === className && dates.indexOf(d) >= 0) recs[d] = rowToDay_(r);
  });
  return {
    days: dates.map(d => ({ date: d, rec: recs[d] || null })),
    holidays: holidays_(monday),
  };
}

/** 全学級の1週間分（週案一覧用）。records: { 学級名: { 日付: 記録 } } */
function getWeekAll(monday) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tz = ss.getSpreadsheetTimeZone();
  const dates = [0, 1, 2, 3, 4].map(i => addDays_(monday, i));
  const records = {};
  ss.getSheetByName(SHEET.RECORD).getDataRange().getValues().slice(1).forEach(r => {
    const d = cellDate_(r[R.DATE], tz);
    if (dates.indexOf(d) < 0) return;
    const c = String(r[R.CLASS]);
    (records[c] = records[c] || {})[d] = rowToDay_(r);
  });
  return { dates: dates, records: records, holidays: holidays_(monday) };
}

function rowToDay_(r) {
  const s = x => String(x == null ? '' : x);
  return {
    off: r[R.OFF] === true || s(r[R.OFF]) === '休' || s(r[R.OFF]).toUpperCase() === 'TRUE',
    event: s(r[R.EVENT]),
    subjects: r.slice(R.SUBJ, R.SUBJ + MAX_PERIOD).map(s),
    memos: r.slice(R.MEMO, R.MEMO + MAX_PERIOD).map(s),
    mid: s(r[R.MID]),
    home: s(r[R.HOME]),
    bring: s(r[R.BRING]),
    homework: s(r[R.HW]),
  };
}

/** 1学級の1週間分を保存する。days は月〜金の5つ */
function saveWeek(className, monday, days) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const tz = ss.getSpreadsheetTimeZone();
    const sh = ss.getSheetByName(SHEET.RECORD);
    const values = sh.getDataRange().getValues();
    const user = Session.getActiveUser().getEmail();
    const stamp = Utilities.formatDate(new Date(), tz, 'yyyy/MM/dd HH:mm');
    const where = {};
    for (let i = 1; i < values.length; i++) {
      if (String(values[i][R.CLASS]) === className) where[cellDate_(values[i][R.DATE], tz)] = i + 1;
    }
    const appends = [];
    days.forEach((day, i) => {
      const date = addDays_(monday, i);
      const fix = (a) => { const x = (a || []).slice(0, MAX_PERIOD).map(v => String(v || '')); while (x.length < MAX_PERIOD) x.push(''); return x; };
      const row = [date, className, day.off ? '休' : '', day.event || '']
        .concat(fix(day.subjects), fix(day.memos), [day.mid || '', day.home || '', day.bring || '', day.homework || '', user, stamp]);
      if (where[date]) sh.getRange(where[date], 1, 1, RECORD_WIDTH).setValues([row]);
      else appends.push(row);
    });
    if (appends.length) {
      const start = sh.getLastRow() + 1;
      sh.getRange(start, 1, appends.length, 1).setNumberFormat('@');
      sh.getRange(start, 1, appends.length, RECORD_WIDTH).setValues(appends);
    }
    return { ok: true, savedAt: nowHM_() };
  } finally {
    lock.releaseLock();
  }
}


/* ───────── 集計 ───────── */

/**
 * 1学級の1年度分の記録をまとめて返す（数えるのは入力画面の側で行う）。
 * records: [{ date, off, subjects }]、holidays: 年度中の祝日
 */
function getSummary(className) {
  const all = summaryData_(className);
  return { year: all.year, records: all.records[className] || [], holidays: all.holidays, plan: all.plan };
}

/** 全学級の1年度分の記録と基本時間割（全学級の集計用） */
function getSummaryAll() {
  const all = summaryData_(null);
  const bases = {};
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const empty = () => { const o = {}; DAYS.forEach(d => { o[d] = new Array(MAX_PERIOD).fill(''); }); return o; };
  readClasses_(ss).forEach(c => { bases[c.name] = empty(); });
  ss.getSheetByName(SHEET.BASE).getDataRange().getValues().slice(1).forEach(r => {  // 基本時間割は1回だけ読む
    const b = bases[String(r[0])];
    if (b && b[r[1]]) b[r[1]] = r.slice(2, 2 + MAX_PERIOD).map(x => String(x));
  });
  all.bases = bases;
  return all;
}

/** 年度（4/1〜3/31）の記録を学級ごとにまとめる。className を渡すとその学級だけ */
function summaryData_(className) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const tz = ss.getSpreadsheetTimeZone();
  const st = readSettings_(ss);
  const now = new Date();
  const y = Number(st.year) || (now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1);
  const from = y + '-04-01';
  const to = (y + 1) + '-04-01';
  const records = {};
  ss.getSheetByName(SHEET.RECORD).getDataRange().getValues().slice(1).forEach(r => {
    const c = String(r[R.CLASS]);
    if (className && c !== className) return;
    const d = cellDate_(r[R.DATE], tz);
    if (d < from || d >= to) return;
    const day = rowToDay_(r);
    (records[c] = records[c] || []).push({ date: d, off: day.off, subjects: day.subjects });
  });
  return { year: y, records: records, holidays: holidaysBetween_(from, to), plan: readPlan_(ss, from, to) };
}
