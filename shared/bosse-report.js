/* Practice progress report: a one-page summary of a student's Practice progress on this device, to save as a PDF
   and hand in (OneNote or the Hub). No name is typed on the website: the report has a blank Name line.
   The QR code holds the same progress with a check value, so the teacher page can confirm the report was not edited.
   Needs window.__mhf (the course page) and shared/qrcode.js. Also used by the teacher page's report check. */
(function () {
'use strict';
const X = window.__mhf; if (!X) return;
const { C, esc } = X, $ = id => document.getElementById(id), CK = C.code.toLowerCase();
const LK = 'bosse-' + CK + '-levels', LVN = ['Easy', 'Medium', 'Hard'], REV = [7, 14, 30, 60], DAY = 864e5;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const EPOCH = Date.UTC(2025, 0, 1), SALT = 'bosse-progress-report-1';
const dayNo = t => Math.floor((t - EPOCH) / DAY), dayDate = n => new Date(EPOCH + n * DAY);
const shortD = d => MON[d.getUTCMonth()] + ' ' + d.getUTCDate(), longD = d => shortD(d) + ', ' + d.getUTCFullYear();
const localDay = (t = Date.now()) => { const d = new Date(t); return dayNo(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); };

function hash(s) { // FNV-1a, twice with different starts, as 10 base-36 characters
  let a = 0x811c9dc5, b = 0x01000193 ^ 0x5bd1e995;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = Math.imul(b ^ c, 2246822519) >>> 0; b = (b ^ (b >>> 13)) >>> 0; }
  return (a.toString(36).padStart(7, '0').slice(-5) + b.toString(36).padStart(7, '0').slice(-5)).toUpperCase();
}
const lessons = () => [].concat(...C.units.map(u => u.lessons.map(([id, nm]) => ({ id, nm, u }))));

// progress on this device -> { day, rows: {lid: {st: 'e'|'m'|'h'|'M'|'R', d}} }   (R = mastered, review due)
function current() {
  let L = {}; try { L = JSON.parse(localStorage.getItem(LK) || '{}') || {}; } catch (e) { L = {}; }
  const today = localDay(), rows = {};
  for (const { id } of lessons()) {
    const o = L[id]; if (!o) continue;
    if (o.done) {
      const due = Date.now() - (o.at || 0) >= REV[Math.min(o.rev || 0, REV.length - 1)] * DAY;
      rows[id] = { st: due ? 'R' : 'M', d: localDay(o.md || o.at || Date.now()) };
    } else rows[id] = { st: 'emh'[Math.max(0, Math.min(2, o.lv || 0))] };
  }
  return { course: C.code, day: today, rows };
}
// the text inside the QR code, kept short so the code stays easy to read from a photo:
// BR2|MHF4U|day|lesson-list check|one letter per lesson in course order (- e m h, or M/R + 2-character days before the report)|check
const listKey = () => hash(lessons().map(l => l.id).join(',')).slice(0, 4);
function encode(p) {
  const body = lessons().map(({ id }) => { const r = p.rows[id]; if (!r) return '-'; return r.st + (r.d != null ? Math.max(0, Math.min(1295, p.day - r.d)).toString(36).padStart(2, '0') : ''); }).join('');
  const core = `BR2|${p.course}|${p.day.toString(36)}|${listKey()}|${body}`;
  return core + '|' + hash(SALT + core);
}
function decode(text) {
  text = String(text || '').trim();
  const m = text.match(/^BR2\|([A-Z0-9]+)\|([0-9a-z]+)\|([0-9A-Z]{4})\|([-emhMR0-9a-z]*)\|([0-9A-Z]{10})$/);
  if (!m) return { ok: false, why: 'This is not a progress report QR code.' };
  const core = text.slice(0, text.lastIndexOf('|'));
  const p = { course: m[1], day: parseInt(m[2], 36), rows: {}, code: m[5] };
  if (m[1] !== C.code) return p;
  if (m[3] !== listKey()) return { ok: false, why: 'This report was made before the lessons on this page changed, so it cannot be checked here.' };
  const ls = lessons(), re = /-|[emh]|[MR][0-9a-z]{2}/y; let k = 0, t;
  while (k < ls.length && (t = re.exec(m[4]))) { if (t[0] !== '-') p.rows[ls[k].id] = t[0].length > 1 ? { st: t[0][0], d: p.day - parseInt(t[0].slice(1), 36) } : { st: t[0] }; k++; }
  if (k !== ls.length || re.lastIndex !== m[4].length) return { ok: false, why: 'The QR code could not be read correctly.' };
  p.ok = hash(SALT + core) === m[5]; if (!p.ok) p.why = 'The check value does not match: this report was changed.';
  return p;
}
const shortCode = c => c.slice(0, 5) + '-' + c.slice(5);

function stats(p) {
  const ls = lessons(); let ms = 0, ip = 0, due = 0;
  for (const { id } of ls) { const r = p.rows[id]; if (!r) continue; if (r.st === 'M' || r.st === 'R') { ms++; if (r.st === 'R') due++; } else ip++; }
  return { total: ls.length, ms, ip, due, ns: ls.length - ms - ip };
}
function statusHTML(r) {
  if (!r) return ['—', '<span class="rns">Not started</span>'];
  if (r.st === 'M' || r.st === 'R') return ['<span class="rlv h">Hard</span>', `<span class="rok">✓</span> ${shortD(dayDate(r.d))}${r.st === 'R' ? ' <span class="rdue">↻ due</span>' : ''}`];
  const k = 'emh'.indexOf(r.st); return [`<span class="rlv ${r.st}">${LVN[k]}</span>`, 'In progress'];
}
// the units split into two columns with about the same number of rows, keeping unit order
function columns() {
  const us = C.units.filter(u => u.lessons.length), size = u => u.lessons.length + 1.3, tot = us.reduce((s, u) => s + size(u), 0);
  let best = 1, bd = 1e9, acc = 0;
  for (let i = 1; i < us.length; i++) { acc += size(us[i - 1]); const d = Math.abs(tot - 2 * acc); if (d < bd) { bd = d; best = i; } }
  return [us.slice(0, best), us.slice(best)];
}
function tableHTML(units, p) {
  return `<table class="rt"><tr><th>Lesson</th><th>Topic</th><th>Level</th><th>Status</th></tr>${units.map(u => `<tr class="ru"><td colspan="4">Unit ${esc(u.label || u.id)}: ${esc(u.name)}</td></tr>` +
    u.lessons.map(([id, nm]) => { const [lv, st] = statusHTML(p.rows[id]); return `<tr><td>${esc(id)}</td><td>${esc(nm)}</td><td>${lv}</td><td>${st}</td></tr>`; }).join('')).join('')}</table>`;
}
function qrSVG(text) {
  if (!window.qrcode) return '';
  const q = window.qrcode(0, 'L'); q.addData(text); q.make();
  return q.createSvgTag({ cellSize: 2, margin: 0, scalable: true });
}
// the page itself (the teacher check passes verified = true/false to show a banner instead of the QR code)
function pageHTML(p, verified) {
  const s = stats(p), [c1, c2] = columns(), d = dayDate(p.day), text = verified == null ? encode(p) : '';
  const code = verified == null ? text.slice(-10) : p.code;
  return `<div class="prp"><div class="rhd"><h1>${esc(C.code)} | Practice Progress Report</h1><div>${esc(C.name)}<br>Report date: ${longD(d)}</div></div>
    ${verified == null ? '<div class="rnm"><span class="rl">Name:</span><span class="rln"></span><span class="rl">Class / Period:</span><span class="rln short"></span></div>' : `<div class="rver ${verified ? 'ok' : 'bad'}">${verified ? '✓ Verified: this is the progress the student\'s report was made from. Compare it with the PDF.' : '✗ ' + esc(p.why || 'Not verified')}</div>`}
    <div class="rsum"><span>Lessons mastered: <b>${s.ms} of ${s.total}</b></span><span>In progress: <b>${s.ip}</b></span><span>Reviews due: <b>${s.due}</b></span><span>Not started: <b>${s.ns}</b></span></div>
    <div class="rtwo">${tableHTML(c1, p)}${tableHTML(c2, p)}</div>
    <div class="rft"><div>✓ date = mastered on that date (passed the Hard level)<br>↻ due = a quick review of that lesson is due<br>Levels: Easy → Medium → Hard → Mastered</div>
    <div class="rqr">${verified == null ? `<div class="rqrc">${qrSVG(text)}</div>` : ''}<div>Report code<br><b>${esc(shortCode(code))}</b></div></div></div></div>`;
}
const CSS = `.prwrap{overflow:hidden;margin:14px 0}
.prp{box-sizing:border-box;width:215.9mm;height:276mm;padding:10mm 13mm;background:#fff;color:#111;font:8.6pt/1.22 Helvetica,Arial,sans-serif;box-shadow:0 1px 6px rgba(0,0,0,.25);overflow:hidden;display:flex;flex-direction:column;transform-origin:0 0}
.prp *{box-sizing:border-box}
.prp .rhd{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #111;padding-bottom:4px;text-align:right;font-size:1.15em}
.prp .rhd h1{font:700 15pt Helvetica,Arial,sans-serif;margin:0;text-align:left}
.prp .rnm{display:flex;align-items:flex-end;gap:8px;margin:9px 0 7px;font-size:1.2em}.prp .rln{flex:1;border-bottom:1px solid #000;height:1.2em}.prp .rln.short{flex:.45}
.prp .rver{margin:8px 0 6px;padding:6px 10px;border-radius:6px;font-weight:700;font-size:1.1em}.prp .rver.ok{background:#dff3e0;color:#135c27}.prp .rver.bad{background:#fbdcdc;color:#8a1313}
.prp .rsum{background:#eee;border:1px solid #999;padding:5px 10px;margin-bottom:7px;display:flex;gap:24px;flex-wrap:wrap}.prp .rsum b{font-size:1.35em}
.prp .rtwo{display:flex;gap:14px;align-items:flex-start}
.prp table.rt{width:50%;border-collapse:collapse}.prp .rt td,.prp .rt th{padding:2.2px 4px;border:0;border-bottom:1px solid #ddd;text-align:left;vertical-align:top}
.prp .rt th{border-bottom:1.5px solid #111;font-size:.95em}.prp .rt td:first-child{width:2.6em}.prp .rt td:nth-child(3){width:4.9em}.prp .rt td:nth-child(4){width:6.9em;white-space:nowrap}
.prp tr.ru td{background:#e6e6e6;font-weight:700;border-bottom:1px solid #999;padding-top:3px}
.prp .rlv{font-size:.95em;padding:0 6px;border-radius:8px}.prp .rlv.e{background:#dff3e0}.prp .rlv.m{background:#fff1c9}.prp .rlv.h{background:#fbdcdc}
.prp .rok{color:#1a7f37;font-weight:700}.prp .rdue{color:#b35c00;font-size:.95em}.prp .rns{color:#888}
.prp .rft{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;margin-top:auto;padding-top:6px;font-size:.95em;color:#333}
.prp .rqr{display:flex;align-items:flex-end;gap:8px;text-align:right}.prp .rqr b{font:700 10.5pt ui-monospace,Menlo,monospace;color:#111}
.prp .rqrc{width:32mm;height:32mm;flex:none}.prp .rqrc svg{width:100%;height:100%;display:block}
@media print{.prwrap{overflow:visible;margin:0!important;height:auto!important}.prp{zoom:1!important;transform:none!important;box-shadow:none;width:215.9mm;height:276mm}
 body.prprint main>*:not(#sheet){display:none!important}}`;
function addCSS() { if ($('prCSS')) return; const st = document.createElement('style'); st.id = 'prCSS'; st.textContent = CSS; document.head.appendChild(st); }
// smaller type until everything fits on the page, then scale the page to the screen width
function fit(root) {
  const pg = root.querySelector('.prp'); if (!pg) return;
  let fs = 8.6; const over = () => pg.scrollHeight > pg.clientHeight + 1;
  while (over() && fs > 6) { fs -= 0.2; pg.style.fontSize = fs.toFixed(1) + 'pt'; }
  const w = root.clientWidth || pg.offsetWidth, k = Math.min(1, w / pg.offsetWidth);
  pg.style.transform = k < 1 ? `scale(${k})` : ''; root.style.height = k < 1 ? Math.ceil(pg.offsetHeight * k) + 'px' : '';
}
function show(target, html) {
  addCSS(); target.innerHTML = `<div class="prwrap">${html}</div>`;
  const w = target.querySelector('.prwrap'); fit(w); return w;
}
window.BosseReport = { current, encode, decode, pageHTML, show, fit, stats, longD, dayDate };

/* ---------- the button on the Practice tab ---------- */
const btn = $('pRep'); if (!btn) return;
let oldTitle = null;
btn.onclick = () => {
  const p = current(), sheet = $('sheet');
  if (!Object.keys(p.rows).length) { X.toast('Practise at least one lesson first: the report shows your Practice progress on this device.', 4000); return; }
  sheet.className = '';
  const w = show(sheet, pageHTML(p));
  sheet.insertAdjacentHTML('beforeend', `<div class="row no-print" style="margin-top:4px"><button class="btn go" id="pRepPr" type="button">Print or save as PDF</button></div>
    <p class="tip no-print">Choose <b>Save as PDF</b>, then put the PDF in OneNote (Insert → File Printout) and write your name on it there. The report shows only the progress saved in this browser on this device.</p>`);
  $('pRepPr').onclick = () => { if (oldTitle === null) oldTitle = document.title; document.title = `${C.code}-Progress-Report-${dayDate(p.day).toISOString().slice(0, 10)}`; document.body.classList.add('prprint'); setTimeout(() => window.print(), 50); };
  w.scrollIntoView({ behavior: 'smooth' });
};
window.addEventListener('afterprint', () => { document.body.classList.remove('prprint'); if (oldTitle !== null) { document.title = oldTitle; oldTitle = null; } });
window.addEventListener('resize', () => { const w = document.querySelector('#sheet .prwrap'); if (w) fit(w); });
})();
