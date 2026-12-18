/**
 * 図書室 本さがし（小学校向け）… Google スプレッドシートにつけて使うプログラム
 *
 * 使うシート（メニュー「本さがし → はじめの準備」で自動で作られる）
 *   蔵書          … 1 行目が見出し、2 行目から 1 冊 1 行。列の順番を変えたり、列を足したりしてもよい
 *   棚            … 1 行に 1 つの棚。分類（例：E、457、460-489）と見取り図の場所
 *   ブックリスト  … 先生が作った本のリスト
 *   設定          … 学校名・先生のメールアドレス・専用URLのかぎ・ラベルの色
 *   前の状態      … 取りこみの直前の「蔵書」（「1つ前にもどす」で使う）
 */

var SHEET_BOOKS = '蔵書';
var SHEET_SHELVES = '棚';
var SHEET_LISTS = 'ブックリスト';
var SHEET_SETTINGS = '設定';
var SHEET_PREV = '前の状態';

// [プログラムの中の名前, シートの見出し]
var BOOK_FIELDS = [
  ['id', '登録番号'], ['t', '書名'], ['y', 'よみがな'], ['a', '著者'], ['ay', '著者よみ'], ['n', '分類'], ['m', '図書記号'],
  ['g', '対象学年'], ['j', 'ジャンル'], ['k', 'キーワード'], ['s', '配架場所'], ['st', '状態'],
  ['p', '出版社'], ['yr', '出版年'], ['isbn', 'ISBN']
];
var KIDS_KEYS = ['id', 't', 'y', 'a', 'ay', 'n', 'm', 'g', 'j', 'k', 's'];   // 子どもの画面に送る列（これだけ）
var TEACHER_KEYS = ['y', 'ay', 'g', 'j', 'k', 's'];                          // 先生が直した内容を、取りこみで消さない列
var SHELF_FIELDS = [
  ['name', '棚の名前'], ['yomi', 'よみがな'], ['ndc', '分類'], ['kind', '種類'], ['color', '色'],
  ['x', '横'], ['y', '縦'], ['w', 'はば'], ['h', 'たかさ']
];
var LIST_FIELDS = [
  ['id', '番号'], ['name', '名前'], ['yomi', 'よみがな'], ['lv', '学年'], ['memo', 'メモ'], ['pub', '子どもに見せる'], ['ids', '本の登録番号']
];
var SET_SCHOOL = '学校名', SET_TEACHERS = '先生のメールアドレス', SET_LABELS = 'ラベルの色', SET_UPDATED = '最終更新', SET_PREV = '前の状態の日時', SET_KEY = '専用URLのかぎ';

// 最初に入れておく棚（横12ます × 縦8ます）。先生の画面の「棚の地図」で直す
var FIRST_SHELVES = [
  ['絵本', 'えほん', 'E', '', '', 1, 1, 3, 2],
  ['物語', 'ものがたり', '9', '', '', 5, 1, 8, 1],
  ['歴史・地図', 'れきし・ちず', '2', '', '', 5, 3, 2, 1],
  ['社会・仕事', 'しゃかい・しごと', '3、6', '', '', 5, 5, 2, 1],
  ['自然・科学', 'しぜん・かがく', '4', '', '', 8, 3, 2, 1],
  ['技術・料理', 'ぎじゅつ・りょうり', '5', '', '', 8, 5, 2, 1],
  ['芸術・スポーツ', 'げいじゅつ・スポーツ', '7', '', '', 12, 3, 1, 3],
  ['言葉・辞典', 'ことば・じてん', '0、1、8', '', '', 9, 8, 4, 1],
  ['入り口', 'いりぐち', '', '入り口', '', 1, 8, 2, 1],
  ['カウンター', 'カウンター', '', 'つくえ', '', 4, 8, 3, 1]
];

/* ---------- スプレッドシートのメニュー ---------- */

function onOpen() {
  SpreadsheetApp.getUi().createMenu('本さがし')
    .addItem('はじめの準備（シートを作る）', 'setup')
    .addItem('シートで直した内容を、すぐ画面に出す', 'refreshNow')
    .addToUi();
}

// 足りないシートと見出しだけを足す。もう入っている中身は消さないので、何度おしてもよい
function setup() {
  var b = sheet_(SHEET_BOOKS), s = sheet_(SHEET_SHELVES), l = sheet_(SHEET_LISTS), c = sheet_(SHEET_SETTINGS);
  addHeads_(b, BOOK_FIELDS);
  addHeads_(l, LIST_FIELDS);
  if (s.getLastRow() < 2) {
    addHeads_(s, SHELF_FIELDS);
    putTable_(s, SHELF_FIELDS, FIRST_SHELVES.map(function (r) {
      var o = {};
      SHELF_FIELDS.forEach(function (f, i) { o[f[0]] = r[i]; });
      return o;
    }));
  }
  if (!getSetting_(SET_SCHOOL)) setSetting_(SET_SCHOOL, '');
  if (!getSetting_(SET_TEACHERS)) setSetting_(SET_TEACHERS, Session.getEffectiveUser().getEmail());
  if (!hasSetting_(SET_KEY)) setSetting_(SET_KEY, makeKey_());   // 空にしてあるときは「かぎを使わない」なので、作り直さない
  changed_();
  try { SpreadsheetApp.getUi().alert('準備ができました。「設定」シートに、学校名と先生のメールアドレスを書いてください。'); } catch (e) { /* 画面がないときは出さない */ }
}

function refreshNow() {
  changed_();
  try { SpreadsheetApp.getUi().alert('次に子どもの画面を開いたときから、今のシートの内容になります。'); } catch (e) { /* 同上 */ }
}

// シートを手で直したとき、子どもの画面のデータを作り直させる
function onEdit() { bumpCache_(); }

/* ---------- ウェブアプリ ---------- */

function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('としょしつ 本さがし')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// 子どもの画面のデータ。先生か、専用URLのかぎが合う人だけに渡す。1 クラスがいっせいに開いてもよいように、作ったものをしばらく取っておく
function getKidsData(key) {
  var teacher = isTeacher_();
  if (!teacher && !keyOk_(key)) return { locked: true };
  var json = readCache_();
  if (!json) {
    var lock = LockService.getScriptLock();
    var got = lock.tryLock(25000);       // 最初の 1 人が作る間、ほかの人は待つ
    try {
      json = readCache_();
      if (!json) {
        var ver = cacheVersion_();
        json = JSON.stringify(kidsData_());
        writeCache_(json, ver);
      }
    } finally { if (got) lock.releaseLock(); }
  }
  return { json: json, teacher: teacher };
}

function kidsData_() {
  var books = readBooks_().filter(function (b) { return !/除籍|廃棄|紛失/.test(b.st || ''); }).map(function (b) {
    var o = {};
    KIDS_KEYS.forEach(function (k) { if (b[k]) o[k] = b[k]; });
    return o;
  });
  return { books: books, shelves: readTable_(sheet_(SHEET_SHELVES), SHELF_FIELDS), labels: labels_(), lists: readLists_().filter(function (l) { return l.pub; }) };
}

/* ---------- 先生の画面（どれも、先生かどうかをここで確かめる） ---------- */

function getTeacherData() {
  needTeacher_();
  return JSON.stringify({
    books: readBooks_(), shelves: readTable_(sheet_(SHEET_SHELVES), SHELF_FIELDS), labels: labels_(), lists: readLists_(),
    school: getSetting_(SET_SCHOOL), teachers: getSetting_(SET_TEACHERS), me: Session.getActiveUser().getEmail(),
    key: getSetting_(SET_KEY), appUrl: appUrl_(),
    updated: getSetting_(SET_UPDATED), prev: getSetting_(SET_PREV), url: SpreadsheetApp.getActiveSpreadsheet().getUrl()
  });
}

// 本を直す。patches = [{ id, was（直す前の書名。行のとりちがえを防ぐ）, set: { 列: 値 } }]
function saveBooks(patches) {
  return locked_(function () {
    var sh = sheet_(SHEET_BOOKS), cols = addHeads_(sh, BOOK_FIELDS);
    var values = sh.getDataRange().getDisplayValues(), row = {}, missed = [], saved = 0;
    for (var r = 1; r < values.length; r++) {
      var key = rowId_(values[r], cols, r) + '\n' + String(values[r][cols.t]).trim();
      if (!row[key]) row[key] = r + 1;
    }
    patches.forEach(function (p) {
      var at = row[p.id + '\n' + p.was];
      if (!at) { missed.push(p.was); return; }
      for (var k in p.set) if (cols[k] != null && k !== 'id') sh.getRange(at, cols[k] + 1).setNumberFormat('@').setValue(safe_(p.set[k]));
      saved++;
    });
    return { saved: saved, missed: missed };
  });
}

/*
 * 図書システムの本を取りこむ。
 *   add     … 同じ本は新しい内容にし、なかった本を足す
 *   replace … ファイルにない本は「蔵書」からはずす
 * どちらも、先生が直した列（よみがな・対象学年・ジャンルなど）は残し、空いているところだけうめる。
 */
function importBooks(items, mode) {
  return locked_(function () {
    if (!items || !items.length) throw new Error('取りこむ本がありません');
    var sh = sheet_(SHEET_BOOKS), cols = addHeads_(sh, BOOK_FIELDS);
    var values = sh.getDataRange().getDisplayValues();
    putValues_(sheet_(SHEET_PREV), values);
    var now = new Date().toISOString();
    setSetting_(SET_PREV, now);

    var seq = 0;
    values.forEach(function (r) { var m = /^かり(\d+)$/.exec(clean_(r[cols.id])); if (m) seq = Math.max(seq, +m[1]); });
    function nextId() { return 'かり' + (++seq); }
    var head = values[0], rows = values.slice(1).filter(function (r) { return String(r[cols.t]).trim(); });
    var at = {}, used = {}, added = 0, updated = 0, same = 0;
    rows.forEach(function (r, i) {
      var id = clean_(r[cols.id]);
      (id ? keysOf_({ id: id }) : []).concat(keysOf_({ t: r[cols.t], a: r[cols.a], n: r[cols.n] })).forEach(function (k) { if (at[k] == null) at[k] = i; });
    });
    items.forEach(function (it) {
      if (!String(it.t || '').trim()) return;
      var ks = keysOf_(it), i = null;
      ks.forEach(function (k) { if (i == null && at[k] != null) i = at[k]; });
      if (i == null) {
        i = rows.length;
        rows.push(head.map(function () { return ''; }));
        ks.forEach(function (k) { at[k] = i; });
        if (!clean_(it.id)) rows[i][cols.id] = nextId();   // 登録番号のない本には、かりの番号をつける
        added++;
      } else if (used[i]) same++; else updated++;
      used[i] = true;
      for (var k in it) {
        if (cols[k] == null) continue;
        var v = String(it[k] == null ? '' : it[k]).trim(), old = String(rows[i][cols[k]] || '').trim();
        if (!v || (old && TEACHER_KEYS.indexOf(k) >= 0)) continue;
        rows[i][cols[k]] = v;
      }
    });
    var removed = 0;
    if (mode === 'replace') rows = rows.filter(function (r, i) { if (!used[i]) removed++; return used[i]; });
    putValues_(sh, [head].concat(rows));
    return { added: added, updated: updated, same: same, removed: removed, total: rows.length };
  });
}

// 取りこみの直前にもどす（もう一度おすと、取りこんだあとにもどる）
function undoImport() {
  return locked_(function () {
    var sh = sheet_(SHEET_BOOKS), pv = sheet_(SHEET_PREV);
    var a = sh.getDataRange().getDisplayValues(), b = pv.getDataRange().getDisplayValues();
    if (!getSetting_(SET_PREV)) throw new Error('もどせる状態がありません');
    putValues_(sh, b);
    putValues_(pv, a);
    return { total: b.length - 1 };
  });
}

function saveShelves(shelves) {
  return locked_(function () {
    putTable_(sheet_(SHEET_SHELVES), SHELF_FIELDS, shelves);
    return { saved: shelves.length };
  });
}

function saveList(list) {
  return locked_(function () {
    var lists = readLists_(), i = -1;
    lists.forEach(function (l, n) { if (l.id === list.id) i = n; });
    if (i < 0) lists.push(list); else lists[i] = list;
    putLists_(lists);
    return { id: list.id };
  });
}

function deleteList(id) {
  return locked_(function () {
    putLists_(readLists_().filter(function (l) { return l.id !== id; }));
    return { id: id };
  });
}

function saveSettings(s) {
  return locked_(function () {
    if (s.labels) setSetting_(SET_LABELS, JSON.stringify(s.labels));
    if (s.school != null) setSetting_(SET_SCHOOL, s.school);
    if (s.teachers != null) setSetting_(SET_TEACHERS, s.teachers);
    if (s.key === 'new') setSetting_(SET_KEY, makeKey_());
    if (s.key === 'off') setSetting_(SET_KEY, '');
    return { key: getSetting_(SET_KEY) };
  });
}

/*
 * ISBN から、国立国会図書館サーチでよみがなをしらべる。送るのは ISBN だけ。
 * こみあっているときは busy:true を返す（画面が少し待ってからやり直す）。
 */
function findReadings(isbns) {
  needTeacher_();
  var out = {}, busy = false;
  isbns.slice(0, 5).forEach(function (isbn, i) {
    if (busy) return;
    if (i) Utilities.sleep(1000);        // 相手のサーバーに負担をかけない
    var res = UrlFetchApp.fetch('https://ndlsearch.ndl.go.jp/api/opensearch?cnt=30&isbn=' + encodeURIComponent(isbn), { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) { busy = true; return; }
    out[isbn] = reading_(res.getContentText('UTF-8'));
  });
  return { found: out, busy: busy };
}

// 返ってきた本の [{ t: 書名, y: よみ, ay: 著者よみ }]
function reading_(xml) {
  function pick(item, tag) {
    var m = item.match(new RegExp('<' + tag + '[^>]*>([^<]+)<'));
    return m ? m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim() : '';
  }
  return xml.split(/<item[ >]/).slice(1).map(function (it) {
    return {
      t: pick(it, 'dc:title'), y: pick(it, 'dcndl:titleTranscription'),
      ay: pick(it, 'dcndl:creatorTranscription').split(/[／\/]{2}|;/)[0].replace(/[,、]?\s*\d{4}-.*$/, '').replace(/[／\/,、]\s*/g, ' ').trim()
    };
  }).filter(function (x) { return x.t && x.y; });
}

/* ---------- 先生かどうか ---------- */

function isTeacher_() {
  var me = String(Session.getActiveUser().getEmail() || '').toLowerCase();
  if (!me) return false;
  if (me === String(Session.getEffectiveUser().getEmail() || '').toLowerCase()) return true;   // 公開した先生
  return String(getSetting_(SET_TEACHERS)).toLowerCase().split(/[\s,、，;]+/).indexOf(me) >= 0;
}

/*
 * 専用URLのかぎ。児童には「…/exec?key=かぎ」の形のURLを配る。
 * 「設定」シートのかぎが空なら、公開範囲の中の人はだれでも開ける。
 */
function keyOk_(key) {
  var now = getSetting_(SET_KEY);
  return !now || String(key == null ? '' : key) === now;
}

function makeKey_() { return Utilities.getUuid().replace(/-/g, ''); }

function appUrl_() {
  try { return ScriptApp.getService().getUrl() || ''; } catch (e) { return ''; }
}

function needTeacher_() {
  if (!isTeacher_()) throw new Error('先生用の画面です。「設定」シートの「先生のメールアドレス」に書いてある人だけが使えます。');
}

function locked_(fn) {
  needTeacher_();
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var r = fn();
    changed_();
    SpreadsheetApp.flush();
    return r;
  } finally { lock.releaseLock(); }
}

/* ---------- シートの読み書き ---------- */

function sheet_(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function clean_(v) { return String(v == null ? '' : v).trim(); }

// 「=」で始まる文字が計算式にならないようにする
function safe_(v) { v = String(v == null ? '' : v); return v.charAt(0) === '=' ? "'" + v : v; }

// 1 行目に足りない見出しを右に足し、{ 中の名前: 何列目か } を返す
function addHeads_(sh, fields) {
  var head = sh.getLastColumn() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getDisplayValues()[0].map(clean_) : [];
  var lack = fields.filter(function (f) { return head.indexOf(f[1]) < 0; }).map(function (f) { return f[1]; });
  if (lack.length) {
    if (sh.getMaxColumns() < head.length + lack.length) sh.insertColumnsAfter(sh.getMaxColumns(), head.length + lack.length - sh.getMaxColumns());
    sh.getRange(1, head.length + 1, 1, lack.length).setValues([lack]);
    sh.getRange(1, head.length + 1, sh.getMaxRows(), lack.length).setNumberFormat('@');
    sh.setFrozenRows(1);
    head = head.concat(lack);
  }
  var cols = {};
  fields.forEach(function (f) { cols[f[0]] = head.indexOf(f[1]); });
  return cols;
}

function rowId_(row, cols, r) { return (cols.id >= 0 && clean_(row[cols.id])) || '行' + (r + 1); }

function readBooks_() {
  var values = sheet_(SHEET_BOOKS).getDataRange().getDisplayValues(), head = (values[0] || []).map(clean_), cols = {}, out = [];
  BOOK_FIELDS.forEach(function (f) { cols[f[0]] = head.indexOf(f[1]); });
  for (var r = 1; r < values.length; r++) {
    var b = {};
    BOOK_FIELDS.forEach(function (f) { var v = cols[f[0]] >= 0 ? clean_(values[r][cols[f[0]]]) : ''; if (v) b[f[0]] = v; });
    if (!b.t) continue;
    b.id = rowId_(values[r], cols, r);
    out.push(b);
  }
  return out;
}

function readTable_(sh, fields) {
  var values = sh.getDataRange().getDisplayValues(), head = (values[0] || []).map(clean_);
  return values.slice(1).map(function (row) {
    var o = {};
    fields.forEach(function (f) { var c = head.indexOf(f[1]); o[f[0]] = c >= 0 ? clean_(row[c]) : ''; });
    return o;
  }).filter(function (o) { return o[fields[0][0]] !== '' || (o.name || '') !== ''; });
}

function putTable_(sh, fields, items) {
  putValues_(sh, [fields.map(function (f) { return f[1]; })].concat(items.map(function (it) {
    return fields.map(function (f) { return it[f[0]] == null ? '' : it[f[0]]; });
  })));
}

function putValues_(sh, rows) {
  sh.clearContents();
  if (!rows.length || !rows[0].length) return;
  if (sh.getMaxRows() < rows.length) sh.insertRowsAfter(sh.getMaxRows(), rows.length - sh.getMaxRows());
  if (sh.getMaxColumns() < rows[0].length) sh.insertColumnsAfter(sh.getMaxColumns(), rows[0].length - sh.getMaxColumns());
  var range = sh.getRange(1, 1, rows.length, rows[0].length);
  range.setNumberFormat('@');            // 「050」が「50」に変わらないよう、文字として入れる
  range.setValues(rows.map(function (r) { return r.map(safe_); }));
  sh.setFrozenRows(1);
}

function readLists_() {
  return readTable_(sheet_(SHEET_LISTS), LIST_FIELDS).map(function (l) {
    l.id = l.id || l.name;
    l.ids = l.ids ? l.ids.split(/[,、\s]+/).filter(String) : [];
    l.pub = /^(はい|○|〇|1|true)$/i.test(l.pub);
    return l;
  });
}

function putLists_(lists) {
  putTable_(sheet_(SHEET_LISTS), LIST_FIELDS, lists.map(function (l) {
    var o = {};
    for (var k in l) o[k] = l[k];
    o.ids = (l.ids || []).join(',');
    o.pub = l.pub ? 'はい' : '';
    return o;
  }));
}

// 同じ本かどうかを見るための目じるし。登録番号があれば番号だけで、なければ書名・著者・分類で見る
function keysOf_(b) {
  var id = clean_(b.id);
  if (id) return ['id:' + id];
  return ['t:' + [b.t, b.a, b.n].map(function (v) { return clean_(v).normalize('NFKC').replace(/\s/g, ''); }).join('|')];
}

function getSetting_(key) {
  var values = sheet_(SHEET_SETTINGS).getDataRange().getDisplayValues();
  for (var i = 0; i < values.length; i++) if (clean_(values[i][0]) === key) return clean_(values[i][1]);
  return '';
}

function hasSetting_(key) {
  return sheet_(SHEET_SETTINGS).getDataRange().getDisplayValues().some(function (r) { return clean_(r[0]) === key; });
}

function setSetting_(key, value) {
  var sh = sheet_(SHEET_SETTINGS), values = sh.getDataRange().getDisplayValues();
  for (var i = 0; i < values.length; i++) {
    if (clean_(values[i][0]) === key) { sh.getRange(i + 1, 2).setNumberFormat('@').setValue(safe_(value)); return; }
  }
  sh.getRange(sh.getLastRow() + 1, 1, 1, 2).setNumberFormat('@').setValues([[key, safe_(value)]]);
}

function labels_() {
  try { return JSON.parse(getSetting_(SET_LABELS) || 'null'); } catch (e) { return null; }
}

function changed_() {
  setSetting_(SET_UPDATED, new Date().toISOString());
  bumpCache_();
}

/* ---------- 子どもの画面のデータを取っておく場所（キャッシュ） ---------- */
// 1 つに 100KB までしか入らないので、ちぢめてから分けて入れる。最長 6 時間で作り直す。

var CACHE_PART = 90000;

function bumpCache_() {
  try { CacheService.getScriptCache().put('ver', String(new Date().getTime()) + Math.random(), 21600); } catch (e) { /* 次の作り直しを待つ */ }
}

function cacheVersion_() { return CacheService.getScriptCache().get('ver') || '0'; }

function readCache_() {
  try {
    var c = CacheService.getScriptCache(), meta = JSON.parse(c.get('meta') || 'null');
    if (!meta || meta.ver !== cacheVersion_()) return '';
    var keys = [];
    for (var i = 0; i < meta.n; i++) keys.push('part' + i + '_' + meta.ver);
    var got = c.getAll(keys), text = '';
    for (var j = 0; j < keys.length; j++) { if (!got[keys[j]]) return ''; text += got[keys[j]]; }
    return Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(text), 'application/x-gzip')).getDataAsString('UTF-8');
  } catch (e) { return ''; }
}

function writeCache_(json, ver) {
  try {
    var text = Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(json, 'application/json')).getBytes()), parts = {}, n = 0;
    for (var i = 0; i < text.length; i += CACHE_PART) parts['part' + (n++) + '_' + ver] = text.substr(i, CACHE_PART);
    var c = CacheService.getScriptCache();
    c.putAll(parts, 21600);
    c.put('meta', JSON.stringify({ ver: ver, n: n }), 21600);
  } catch (e) { /* 大きすぎて入らないときは、毎回シートから読む */ }
}
