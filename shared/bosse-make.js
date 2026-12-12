/* Bossé course pages, Teacher Mode: Test maker and Hub assignment maker.
   Test maker: a paper test in the same layout as Mr. Bossé's unit tests (course | title header, Version, Name/Date/Mark line,
   shaded instructions box, Page X of Y), at most 4 pages (MAP4C 3), at least 40 marks, questions in rising difficulty
   with a difficult last question, and a solutions copy with a red ✓ for every mark.
   Hub assignment: a multiple-choice question pool ZIP for the HWDSB Hub (Brightspace/Blackboard pool format, diagrams as JPG)
   and a printable answers and solutions copy. Everything runs in the browser. */
(function () {
'use strict';
const X = window.__mhf, MC = window.BosseMC;
if (!X || !MC || !X.M) return;
const { M, C, R, K, esc, chosen, lessonName, toast } = X;
const $ = id => document.getElementById(id);
const CODE = C.code, MAXP = CODE === 'MAP4C' ? 3 : 4;
const LVI = { e: 0, m: 1, h: 2 };
const DIFF = {
  easy: { name: 'Easy', mix: [0.6, 0.3, 0.1] },
  medium: { name: 'Medium', mix: [0.35, 0.45, 0.2] },
  difficult: { name: 'Difficult', mix: [0.15, 0.45, 0.4] },
  very: { name: 'Very difficult', mix: [0.05, 0.35, 0.6], combo: 1 },
  extreme: { name: 'Extremely difficult', mix: [0, 0.15, 0.85], combo: 1 }
};
const DKEYS = Object.keys(DIFF), DCODE = 'EMDVX';
const TICK = '<span class="tk" aria-label="1 mark">✓</span>';
const INSTR = 'Show all work for full marks. Unsupported answers receive no credit. Provide exact answers unless otherwise specified. Calculators are permitted.';

/* ---------- styles ---------- */
const css = `
.mkgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;align-items:end;margin-bottom:12px}
.mkgrid label{display:block}.mkgrid input[type=text]{width:100%}
.mkinfo{margin:12px 0 0;font-weight:700}.mkinfo .okc{color:var(--green)}.mkinfo .badc2{color:var(--red)}
.tset{overflow-x:auto;padding-bottom:6px}
.tsetl{font-family:var(--display);font-weight:800;font-size:20px;margin:18px 0 8px}
.tp{width:187.9mm;height:248mm;background:#fff;color:#000;margin:0 auto 18px;padding:0;position:relative;display:flex;flex-direction:column;
 font:11pt/1.38 Helvetica,Arial,"Liberation Sans",sans-serif;box-shadow:0 0 0 1px #9aa5b8,6px 6px 0 rgba(22,35,63,.25);box-sizing:content-box}
.tph{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid #000;padding:0 0 3px;font-size:10pt;flex:none}
.tpb{flex:1;overflow:hidden;padding-top:6px}
.tpf{display:flex;justify-content:space-between;font-size:9pt;flex:none;padding-top:3px}
.tpf .tid{color:#777;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:8pt}
.tnl{display:flex;gap:16px;align-items:flex-end;margin:4px 0 8px;font-size:11pt}
.tnl span{display:flex;align-items:flex-end;gap:4px}.tnl span:first-child{flex:1}
.tnl i{display:inline-block;border-bottom:1px solid #000;min-width:28mm;height:1.1em}.tnl span:first-child i{flex:1}
.tnl .sbig{font-size:16pt;font-weight:800}
.tins{background:#e3e3e3;border:1px solid #000;padding:5px 8px;font-size:10pt;margin:0 0 4px}
.tkey{color:#d00000;font-weight:700;font-size:10pt;margin:0 0 6px;height:16px}.tkey.hide{visibility:hidden}
.tq{padding:4px 0 2px;break-inside:avoid}
.tqh{display:grid;grid-template-columns:7mm 1fr auto;gap:2px 6px;align-items:start}
.tqn{font-weight:700}.tqm{font-weight:700;white-space:nowrap;padding-left:6px}
.tqp{display:grid;grid-template-columns:7mm 1fr;gap:0 6px;margin-top:2px}
.tqp .tpl{font-weight:700}
.tq{display:flow-root}.tqf{float:right;margin:0 0 4px 12px}.tqf .fig{margin:0}.tqf svg{height:34mm;width:auto;max-width:66mm;display:block}.tqt .katex-display{margin:4px 0}
.topts{display:grid;grid-template-columns:1fr 1fr;gap:2px 14px;margin:3px 0 0}
.tws{margin-left:13mm}
.tsl{margin-left:13mm;color:#000}
.tsl .ln{display:flex;align-items:center;gap:8px;margin:1px 0}
.tsl .ln>div{min-width:0}
.tsl .katex-display{margin:1px 0;text-align:left}.tsl .katex-display>.katex{text-align:left}
.tsl .ln.ans{font-weight:700}
.tk{color:#d00000;font-weight:900;font-size:13pt;line-height:1;flex:none}
.tp table.vt{margin:3px 0;font-size:10pt}.tp table.vt th,.tp table.vt td{border-color:#000;padding:1px 8px}
.tp .katex{font-size:1.06em}
.hubk{background:#fff;color:#000;border:2px solid var(--ink);border-radius:6px;padding:24px 30px;font:11pt/1.4 Helvetica,Arial,sans-serif}
.hubk h3{font-size:18pt;margin:0 0 4px}.hubk .sub{color:#444;margin:0 0 10px}
.hubk .ak{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:2px 10px;margin:8px 0 16px;font-weight:700}
.hubq{break-inside:avoid;border-top:1px solid #bbb;padding:8px 0}
.hubq .hq{display:grid;grid-template-columns:30px 1fr;gap:6px}
.hubq{display:flow-root}.hubq .hf{float:right;margin:0 0 4px 12px}.hubq .hf svg{height:32mm;width:auto;max-width:60mm;display:block}.hubq .hf .fig{margin:0}
.hubq ol{list-style:none;margin:4px 0 4px 36px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,max-content));gap:1px 28px}
.hubq ol li{margin:1px 0}.hubq ol li.ok{font-weight:700}
.hubq .sl{margin:4px 0 0 36px}.hubq .sl .katex-display{margin:2px 0;text-align:left}.hubq .sl .katex-display>.katex{text-align:left}
.hubq .lvt{font-size:9pt;color:#555;font-weight:700}
@media print{
 #sheet.pr-blank .tset:not([data-set=blank]),#sheet.pr-sol .tset:not([data-set=sol]),#sheet.pr-blankB .tset:not([data-set=blankB]),#sheet.pr-solB .tset:not([data-set=solB]),#sheet .tsetl{display:none!important}
 .tset{overflow:visible;padding:0}
 .tp{box-shadow:none;margin:0;break-after:page;page-break-after:always}
 .tp:last-child{break-after:auto;page-break-after:auto}
 .hubk{border:0;padding:0}
}`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* ---------- tabs and panels ---------- */
const tabs = document.querySelector('.tabs');
tabs.insertAdjacentHTML('beforeend', '<button class="tab tonly" role="tab" id="tMk" aria-selected="false">Test maker</button><button class="tab tonly" role="tab" id="tHub" aria-selected="false">Hub assignment</button>');
const dOpts = sel => DKEYS.map(k => `<option value="${k}"${k === sel ? ' selected' : ''}>${DIFF[k].name}</option>`).join('');
$('kPanel').insertAdjacentHTML('afterend', `
<section class="card no-print tonly" id="mkPanel" hidden>
  <h2>2. Make a test</h2>
  <p class="tip" style="margin:0 0 12px">Written test in your usual layout: at most ${MAXP} pages, at least 40 marks, each question harder than the one before, and the last question always difficult. The solutions copy has a red ✓ for every mark.</p>
  <div class="mkgrid">
    <label style="grid-column:1/-1"><span class="lbl">Test title (the header reads ${esc(CODE)} | title)</span><input type="text" id="mkTitle" data-auto="1"></label>
    <label><span class="lbl">Version</span><select id="mkVer"><option value="">No version</option><option value="AB">Versions A and B together</option>${'ABCDEF'.split('').map(v => `<option value="${v}">Version ${v}</option>`).join('')}</select></label>
    <label><span class="lbl">Difficulty</span><select id="mkDiff">${dOpts('medium')}</select></label>
    <label><span class="lbl">Maximum pages</span><select id="mkPages">${[2, 3, 4].map(n => `<option${n === MAXP ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label><span class="lbl">Marks (at least)</span><select id="mkMarks">${[40, 45, 50, 60].map(n => `<option${n === 40 ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
  </div>
  <label class="row"><input type="checkbox" id="mkDes"> <span>Allow questions that need Desmos</span></label>
  <div class="row" style="margin-top:14px"><button class="btn go" id="mkGo" type="button">Make test</button><button class="btn" id="mkPT" type="button" hidden>Print test</button><button class="btn" id="mkPS" type="button" hidden>Print solutions</button><button class="btn" id="mkPTB" type="button" hidden>Print Version B</button><button class="btn" id="mkPSB" type="button" hidden>Print Version B solutions</button></div>
  <p class="mkinfo" id="mkInfo"></p>
  <details style="margin-top:12px"><summary class="tip" style="cursor:pointer">Rebuild a test from its ID (bottom left of the solutions pages)</summary>
    <div class="row" style="margin-top:8px"><input type="text" id="mkId" placeholder="e.g. TK7Q2-MA440-1:12345A" style="font-family:ui-monospace,Menlo,monospace;text-transform:uppercase;flex:1;max-width:380px"><button class="btn" id="mkRe" type="button">Rebuild</button></div></details>
  <p class="tip"><b>Versions A and B together:</b> Version B has the same kinds of questions as Version A, in the same order and worth the same marks, but with different numbers, so no question appears on both.</p>
  <p class="tip">Print test and Print solutions open the print window: choose <b>Save as PDF</b> to keep a copy. Make test again for a new set of questions.</p>
</section>
<section class="card no-print tonly" id="hbPanel" hidden>
  <h2>2. Make a Hub assignment</h2>
  <p class="tip" style="margin:0 0 12px">A multiple-choice question pool for the Hub, in the same ZIP format as your ExamView pools, with diagrams as pictures. Questions go from easier to harder. You also get an answers and solutions copy to print or save as PDF.</p>
  <div class="mkgrid">
    <label style="grid-column:1/-1"><span class="lbl">Assignment name (shown in the Hub)</span><input type="text" id="hbTitle" data-auto="1"></label>
    <label><span class="lbl">Number of questions</span><select id="hbN">${[5, 10, 15, 20, 25, 30, 40, 50, 75, 100].map(n => `<option${n === 15 ? ' selected' : ''}>${n}</option>`).join('')}</select></label>
    <label><span class="lbl">Difficulty</span><select id="hbDiff">${dOpts('medium')}</select></label>
  </div>
  <label class="row"><input type="checkbox" id="hbDes"> <span>Allow questions that need Desmos</span></label>
  <div class="row" style="margin-top:14px"><button class="btn go" id="hbGo" type="button">Make Hub file (.zip)</button><button class="btn" id="hbDl" type="button" hidden>Download the .zip again</button><button class="btn" id="hbPr" type="button" hidden>Print answers and solutions</button></div>
  <p class="mkinfo" id="hbInfo"></p>
  <p class="tip">In the Hub: Question Library → Import → Upload a File, and choose the .zip. Each question is worth 1 mark; the Hub shuffles the choices, so the answer copy gives the correct answer, not just a letter.</p>
</section>`);
const myTabs = [['tMk', 'mkPanel'], ['tHub', 'hbPanel']];
let mine = '';
function showMine(t) {
  mine = t;
  tabs.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-selected', b.id === t ? 'true' : 'false'));
  ['pPanel', 'tPanel', 'wPanel', 'kPanel'].forEach(id => { $(id).hidden = true; });
  myTabs.forEach(([b, p]) => { $(p).hidden = b !== t; });
  $('pick').hidden = false; $('sheet').innerHTML = ''; $('sheet').className = '';
  autoTitles();
}
myTabs.forEach(([b]) => { $(b).onclick = () => showMine(b); });
// the page's own tabs hide these panels
['tPrac', 'tTest', 'tWs', 'tKey'].forEach(id => $(id).addEventListener('click', () => { if (!mine) return; mine = ''; myTabs.forEach(([b, p]) => { $(p).hidden = true; $(b).setAttribute('aria-selected', 'false'); }); $('sheet').className = ''; }));
// Teacher Mode turned off: back to Practice
new MutationObserver(() => { if (document.body.classList.contains('student') && mine) $('tPrac').click(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

/* ---------- titles from the chosen lessons ---------- */
function unitsOf(ls) { const seen = []; for (const l of ls) { const u = C.units.find(x => x.id === l.split('.')[0]); if (u && !seen.includes(u)) seen.push(u); } return seen; }
const ulabel = u => u.label || u.id;
function testTitle(ls) {
  const us = unitsOf(ls); if (!us.length) return 'Unit Test';
  if (us.length === 1) return `Unit ${ulabel(us[0])} Test: ${us[0].name}`;
  if (us.length === 2) return `Units ${ulabel(us[0])} and ${ulabel(us[1])} Test: ${us[0].name} and ${us[1].name}`;
  return `Units ${us.map(ulabel).join(', ')} Test`;
}
function hubTitle(ls) {
  const us = unitsOf(ls); if (!us.length) return `${CODE} Assignment`;
  if (us.length === 1) return `Unit ${ulabel(us[0])} ${us[0].name} Assignment`;
  return `Units ${us.map(ulabel).join(', ')} Assignment`;
}
function autoTitles() { const ls = chosen(); if ($('mkTitle').dataset.auto) $('mkTitle').value = testTitle(ls); if ($('hbTitle').dataset.auto) $('hbTitle').value = hubTitle(ls); }
['mkTitle', 'hbTitle'].forEach(id => $(id).addEventListener('input', () => { delete $(id).dataset.auto; if (!$(id).value.trim()) { $(id).dataset.auto = '1'; autoTitles(); } }));
$('units').addEventListener('change', autoTitles);
['allBtn', 'noneBtn'].forEach(id => $(id).addEventListener('click', () => setTimeout(autoTitles)));

/* ---------- shared: drawing questions ---------- */
const seedNew = () => { const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 4; i++) s += a[Math.floor(Math.random() * a.length)]; return s; };
const hasErr = html => /katex-error|NaN|undefined|Infinity/.test(html);
// the order of levels for n questions, easiest first (the counts follow the difficulty mix)
function levelPlan(n, mix) {
  const cnt = mix.map(p => Math.floor(p * n)); let left = n - cnt.reduce((a, b) => a + b, 0);
  mix.map((p, i) => [p * n - cnt[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0 && mix[i] > 0) { cnt[i]++; left--; } });
  for (let i = 2; left > 0; i = (i + 2) % 3) { cnt[i]++; left--; }
  return [].concat(...cnt.map((c, i) => Array(c).fill(M.LV[i])));
}
// the order to draw levels in, mixed so that every level is represented early (e, m, h, e, m, ...)
function drawOrder(n, mix) {
  const have = [0, 0, 0], out = [];
  for (let k = 0; k < n; k++) { let bi = 0, bv = -1e9; for (let i = 0; i < 3; i++) { if (!mix[i]) continue; const v = mix[i] * (k + 1) - have[i]; if (v > bv + 1e-9) { bv = v; bi = i; } } have[bi]++; out.push(M.LV[bi]); }
  return out;
}
// a question source: cycles through the chosen lessons; never repeats a question type until every type has been used
function source(seed, ls, ok) {
  const rng = M.RNG(seed + '|src'), order = rng.shuffle(ls.slice()), pos = { e: 0, m: 0, h: 0 }, idx = {}, tries = {};
  return lv => {
    for (let k = 0; k < order.length * 3; k++) {
      const lid = order[(pos[lv]++) % order.length], key = lid + lv;
      const L = M.BANK[lid] && M.BANK[lid][lv]; if (!L || !L.length) continue;
      for (let t = 0; t < L.length + 2; t++) {
        const i = idx[key] = (idx[key] || 0) + 1;
        let qq; try { qq = M.make(seed, lid, lv, i - 1, false); } catch (e) { continue; }
        tries[key] = (tries[key] || 0) + 1;
        if (ok(qq, i - 1 >= L.length * 2)) return qq;
      }
    }
    return null;
  };
}

/* ---------- test maker ---------- */
let TEST = null;
const isDesmos = qq => /Use Desmos/.test(qq.q);
function solLines(qq) {
  const lines = qq.s.slice(), a = String(qq.a), last = lines.length ? String(lines[lines.length - 1]) : '';
  const am = a.match(/⟪([\s\S]*?)⟫/), core = am ? am[1].replace(/^[a-zA-Z]+(\([a-z]\))?\s*=\s*/, '') : a;
  const shown = core && (last.includes(core) || (lines.join(' ').includes(core) && core.length > 3));
  return { lines, ans: shown ? null : a };
}
// which lines earn a mark: lines with a worked step (display math, a chart or a diagram), and the final answer
function tickPlan(qq, cap) {
  const { lines, ans } = solLines(qq);
  const all = lines.map((l, i) => [i, /⟦|<table|<svg/.test(l) ? 2 : /⟪/.test(l) ? 1 : 0]);
  let cand = all.filter(x => x[1] === 2).map(x => x[0]);
  if (ans != null) cand.push(lines.length);
  if (cand.length < 2) cand = cand.concat(all.filter(x => x[1] === 1).map(x => x[0])).sort((a, b) => a - b);
  if (!cand.length) cand = [ans != null ? lines.length : lines.length - 1];
  const fin = ans != null ? lines.length : cand[cand.length - 1];
  let pick = cand;
  if (cand.length > cap) { pick = []; for (let j = 0; j < cap; j++) pick.push(cand[Math.round(j * (cand.length - 1) / (cap - 1 || 1))]); pick = [...new Set(pick)]; }
  if (!pick.includes(fin)) pick[pick.length - 1] = fin;
  return { lines, ans, ticks: new Set(pick) };
}
const boldTeX = s => String(s).replace(/⟪([\s\S]*?)⟫/g, (_, t) => `⟪\\boldsymbol{${t}}⟫`);
function partSolHTML(qq, tp) {
  let h = tp.lines.map((l, i) => `<div class="ln"><div>${R(l)}</div>${tp.ticks.has(i) ? TICK : ''}</div>`).join('');
  if (tp.ans != null) h += `<div class="ln ans"><div>${R(boldTeX(tp.ans))}</div>${tp.ticks.has(tp.lines.length) ? TICK : ''}</div>`;
  else if (tp.lines.length) { // bold the final line
    h = h.replace(/<div class="ln"><div>((?:(?!<div class="ln">)[\s\S])*)<\/div>(<span class="tk"[^>]*>✓<\/span>)?<\/div>$/, (all, inner, tk) => `<div class="ln ans"><div>${R(boldTeX(tp.lines[tp.lines.length - 1]))}</div>${tk || ''}</div>`);
  }
  return h;
}
const FIG = /<div class="fig">[\s\S]*?<\/svg>\s*<\/div>/g;
const figsOf = qq => (String(qq.q).match(FIG) || []).join('');
function qTextHTML(qq) {
  let h = R(qq.q.replace(FIG, '').replace(/<b>Use Desmos\.<\/b>\s*/, '<b>Use Desmos.</b> '));
  if (qq.c && qq.c.t === 'mc') h += `<div class="topts">${qq.c.opts.map((o, i) => `<div>(${'abcd'[i]}) ${MC.isTeX(o) ? K(o) : esc(o)}</div>`).join('')}</div>`;
  return h;
}
const CAPS = [[3, 5, 7], [4, 6, 8], [5, 8, 10]];
// one test question: one part, or two parts (a), (b) for the combined last question of a very or extremely difficult test
function makeItem(parts, boost) {
  const tps = parts.map(qq => tickPlan(qq, CAPS[boost][LVI[qq.lvl]]));
  const marks = tps.reduce((s, tp) => s + tp.ticks.size, 0);
  return { parts, tps, marks, lv: Math.max(...parts.map(p => LVI[p.lvl])), size: parts.reduce((s, p) => s + p.s.length + p.q.length / 160, 0) };
}
function itemHTML(it, n, mode, ws) {
  const one = it.parts.length === 1;
  const head = `<div class="tqh"><span class="tqn">${n}.</span><div class="tqt">${one ? qTextHTML(it.parts[0]) : 'Answer both parts.'}</div><span class="tqm">[${it.marks}]</span></div>`;
  const body = it.parts.map((qq, j) => {
    const area = mode === 'measure' ? `<div class="tsl">${partSolHTML(qq, it.tps[j])}</div>`
      : mode === 'blank' ? `<div class="tws" style="height:${ws[j]}px"></div>` : `<div class="tsl" style="min-height:${ws[j]}px">${partSolHTML(qq, it.tps[j])}</div>`;
    const fg = figsOf(qq);
    return (one ? '' : `<div class="tqp"><span class="tpl">(${'ab'[j]})</span><div class="tqt">${qTextHTML(qq)}</div></div>`) + (fg ? `<div class="tqf">${fg}</div>` : '') + area + (fg && !one ? '<div style="clear:both"></div>' : '');
  }).join('');
  return `<div class="tq">${head}${body}</div>`;
}
const MMPX = (() => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;width:100mm;height:100mm'; document.body.appendChild(d); const v = d.offsetHeight / 100; d.remove(); return v || 3.7795; })();
let meas = null;
function measurer() {
  if (meas) return meas;
  meas = document.createElement('div'); meas.className = 'tp'; meas.setAttribute('aria-hidden', 'true');
  meas.style.cssText = 'position:absolute;left:-10000px;top:0;visibility:hidden;height:auto;box-shadow:none';
  meas.innerHTML = '<div class="tph"><span>x</span><span>x</span></div><div class="tpb" id="mkMb"></div><div class="tpf"><span>x</span><span>Page 1 of 4</span></div>';
  document.body.appendChild(meas); return meas;
}
function hOf(html) { const b = measurer().querySelector('#mkMb'); b.innerHTML = html; const h = b.firstElementChild ? b.firstElementChild.getBoundingClientRect().height : 0; return h; }
function capacity() { const m = measurer(); const hh = m.querySelector('.tph').getBoundingClientRect().height + m.querySelector('.tpf').getBoundingClientRect().height; return 248 * MMPX - hh - 6 - 4; }
function firstBlock(total, sol) {
  return `<div class="tfirst"><div class="tnl"><span><b>Name:</b>${sol ? ' <b class="sbig">Solutions</b>' : '<i></i>'}</span><span><b>Date:</b> <i></i></span><span><b>Mark:</b> <i style="min-width:16mm"></i>&nbsp;/&nbsp;${total}</span></div>
    <div class="tins">${INSTR}</div><div class="tkey${sol ? '' : ' hide'}">Marking key: each ✓ is worth 1 mark.</div></div>`;
}
// heights of one item: question text and solution for each part
function measureItem(it) {
  if (it.h) return it.h;
  const sols = it.parts.map((qq, j) => Math.ceil(hOf(`<div class="tsl">${partSolHTML(qq, it.tps[j])}</div>`)) + 4);
  it.h = { sols, bh: {} };
  return it.h;
}
// height of an item when each work area is the solution height times sc (handwriting needs more room than print)
function blockAt(it, sc) { measureItem(it); const k = String(sc); if (!it.h.bh[k]) it.h.bh[k] = Math.ceil(hOf(itemHTML(it, 9, 'sol', it.h.sols.map(x => Math.round(x * sc))))) + 2; return it.h.bh[k]; }
function pack(items, pages, sc = 1) {
  const cap = capacity(), first = hOf(firstBlock(60, true)) + 2, out = [[]]; let used = first;
  for (const it of items) {
    const bh = blockAt(it, sc);
    if (bh > cap - 10) return null;
    if (used + bh > cap) { out.push([]); used = 0; if (out.length > pages) return null; }
    out[out.length - 1].push(it); used += bh;
  }
  return { pages: out, cap, first, sc };
}
// easiest first; the last question is the combined one, or else the biggest difficult question
function orderItems(list, last) {
  const all = last && last.parts.length === 1 ? list.concat([last]) : list.slice();
  const s = all.sort((a, b) => a.lv - b.lv || a.marks - b.marks || a.size - b.size);
  return last && last.parts.length > 1 ? s.concat([last]) : s;
}
const okFor = spec => (qq, late) => { if (!qq || !qq.s || !qq.s.length) return false; if (!spec.desmos && isDesmos(qq)) return false; if (qq.c && qq.c.t === 'mc' && !late) return false;
  const h = R(qq.q) + qq.s.map(R).join('') + R(String(qq.a)); return !hasErr(h); };
function buildTest(spec) {
  const D = DIFF[spec.diff], ls = spec.ls, okQ = okFor(spec);
  let best = null;
  for (let att = 0; att < 6; att++) {
    const seed = spec.seed + (att ? String(att) : '');
    for (let boost = 0; boost < 3; boost++) {
      const src = source(seed, ls, okQ), take = makeLastFn(src, D, boost); if (!take) break;
      const last = take.last, items = [], plan = drawOrder(40, D.mix); let pi = 0, res = null, marks = last.marks;
      while (pi < plan.length) {
        const qq = src(plan[pi++]); if (!qq) continue;
        const it = makeItem([qq], boost), trial = orderItems(items.concat([it]), last), pk = pack(trial, spec.pages);
        if (!pk) { if (marks >= spec.min) break; continue; }
        items.push(it); marks += it.marks; res = { items: trial, pk, marks };
        if (marks >= spec.min) break;
      }
      if (!res) { const pk = pack([last], spec.pages); if (pk) res = { items: [last], pk, marks: last.marks }; }
      if (res && (!best || (best.marks < spec.min && res.marks > best.marks))) best = Object.assign(res, { seed, boost });
      if (best && best.marks >= spec.min) return best;
    }
  }
  return best;
}
// the last question: the hardest question available (two hard questions together for very and extremely difficult)
function makeLastFn(src, D, boost) {
  const cands = []; for (let i = 0; i < 4; i++) { const qq = src('h'); if (qq) cands.push(qq); }
  if (!cands.length) return null;
  cands.sort((a, b) => (b.s.length + b.q.length / 160) - (a.s.length + a.q.length / 160));
  let parts = [cands[0]];
  if (D.combo && cands.length > 1) { const other = cands.slice(1).find(c => c.lesson !== cands[0].lesson) || cands[1]; parts = [other, cands[0]]; }
  return { last: makeItem(parts, boost) };
}
// Version B: for each question of Version A, the same kind of question (same lesson, level and question type) with
// different numbers and the same marks; never a question that is on Version A. Same order, same pages.
const qKey = qq => String(qq.q).replace(/\s+/g, '') + '|' + String(qq.a).replace(/\s+/g, '');
function mirrorTest(res, spec) {
  const okQ = okFor(spec), capOf = qq => CAPS[res.boost][LVI[qq.lvl]], marksOf = qq => tickPlan(qq, capOf(qq)).ticks.size;
  let best = null;
  for (let att = 0; att < 6; att++) {
    const used = new Set(), items = []; let same = true, fail = false;
    res.items.forEach(it => it.parts.forEach(p => used.add(qKey(p))));
    res.items.forEach((it, i) => {
      if (fail) return;
      const parts = it.parts.map((qa, j) => {
        if (fail) return null;
        const want = it.tps[j].ticks.size, late = !!(qa.c && qa.c.t === 'mc'), L = M.BANK[qa.lesson][qa.lvl];
        let pick = null, near = null;
        const tryQ = (type, key) => { let qq; try { qq = M.makeType(key, qa.lesson, qa.lvl, type, false); } catch (e) { return; } if (!okQ(qq, late) || used.has(qKey(qq))) return; if (marksOf(qq) === want) pick = qq; else if (!near) near = qq; };
        for (let t = 0; t < 40 && !pick; t++) tryQ(qa.type, `${spec.seed}B${att}.${i}.${j}.${t}`);
        for (let ty = 0; ty < L.length && !pick; ty++) if (ty !== qa.type) for (let t = 0; t < 6 && !pick; t++) tryQ(ty, `${spec.seed}B${att}.${i}.${j}.o${ty}.${t}`);
        const q = pick || near; if (!q) { fail = true; return null; }
        if (!pick) same = false;
        used.add(qKey(q)); return q;
      });
      if (!fail) items.push(makeItem(parts, res.boost));
    });
    if (fail) continue;
    const pk = pack(items, spec.pages), marks = items.reduce((s2, it) => s2 + it.marks, 0);
    const cand = { items, pk, marks, boost: res.boost, same: same && marks === res.marks };
    if (pk && cand.same) return cand;
    if (pk && (!best || Math.abs(marks - res.marks) < Math.abs(best.marks - res.marks))) best = cand;
  }
  return best;
}
// spread the free space on each page over its questions, as extra room to work
function finishLayout(res, maxPages) {
  // more room to work: the biggest work areas that still fit on the allowed pages
  for (const sc of [2, 1.75, 1.5, 1.3, 1.15]) { const pk2 = pack(res.items, maxPages, sc); if (pk2) { res.pk = pk2; break; } }
  const { pk } = res, sc = pk.sc || 1;
  pk.pages.forEach((pg, pi) => {
    const used = (pi === 0 ? pk.first : 0) + pg.reduce((s, it) => s + blockAt(it, sc), 0), free = Math.max(0, pk.cap - used - 8), mk = pg.reduce((s, it) => s + it.marks, 0) || 1;
    pg.forEach(it => { const extra = free * it.marks / mk, parts = it.h.sols.length; it.ws = it.h.sols.map(sh => Math.floor(sh * sc + extra / parts)); });
    // a diagram beside the work area can take some of the extra room: shrink back if the page would overflow
    for (let k = 0; k < 6; k++) { const tot = (pi === 0 ? pk.first : 0) + pg.reduce((s2, it) => s2 + hOf(itemHTML(it, 9, 'sol', it.ws)) + 2, 0); if (tot <= pk.cap - 4) break; const over = tot - pk.cap + 6; pg.forEach(it => { it.ws = it.ws.map((w, j) => Math.max(it.h.sols[j], Math.floor(w - over / pg.length / it.ws.length))); }); }
  });
}
function renderTest(res, spec, id, tag = '') {
  finishLayout(res, spec.pages);
  const total = res.marks, n = res.pk.pages.length;
  const head = `<div class="tph"><span>${esc(CODE)} | ${esc(spec.title)}</span><span>${spec.ver ? `<b>Version ${esc(spec.ver)}</b>` : ''}</span></div>`;
  const set = mode => { let qn = 0; return res.pk.pages.map((pg, pi) => `<div class="tp">${head}<div class="tpb">${pi === 0 ? firstBlock(total, mode === 'sol') : ''}${pg.map(it => itemHTML(it, ++qn, mode, it.ws)).join('')}</div><div class="tpf"><span class="tid">${mode === 'sol' ? esc(id) : ''}</span><span>Page ${pi + 1} of ${n}</span></div></div>`).join(''); };
  const vl = spec.ver ? `Version ${esc(spec.ver)} ` : '';
  return `<div class="tsetl no-print">${vl ? vl + 'test' : 'Test'}</div><div class="tset" data-set="blank${tag}">${set('blank')}</div><div class="tsetl no-print">${vl ? vl + 'solutions' : 'Solutions'}</div><div class="tset" data-set="sol${tag}">${set('sol')}</div>`;
}
// test ID: T + seed - difficulty, version, pages, marks, D if Desmos is allowed - unit:lessons
function testId(spec) {
  const g = {}; for (const l of spec.ls) { const [u, k] = l.split('.'); (g[u] = g[u] || []).push(k); }
  return `T${spec.seed}-${DCODE[DKEYS.indexOf(spec.diff)]}${spec.ver || '0'}${spec.pages}${spec.min}${spec.desmos ? 'D' : ''}${spec.pair ? 'P' : ''}-` + Object.keys(g).map(u => u + ':' + g[u].join('')).join(',');
}
function parseTestId(s) {
  const mm = String(s).trim().toUpperCase().replace(/\s+/g, '').match(/^T([A-Z0-9]{4})-([EMDVX])([0A-F])([2-4])(\d{2})(D?)(P?)-(.+)$/); if (!mm) return null;
  const ls = [];
  for (const grp of mm[8].split(',')) { const g = grp.match(/^(\d):([\dA]+)$/); if (!g) return null; for (const k of g[2]) { const lid = g[1] + '.' + k; if (!M.BANK[lid]) return null; ls.push(lid); } }
  return { seed: mm[1], diff: DKEYS[DCODE.indexOf(mm[2])], ver: mm[3] === '0' ? '' : mm[3], pages: +mm[4], min: +mm[5], desmos: !!mm[6], pair: !!mm[7], ls };
}
async function runTest(spec) {
  if (!spec.ls.length) { toast('Choose at least one lesson first'); return; }
  $('mkInfo').textContent = 'Making the test…'; $('mkGo').disabled = true;
  try {
    hOf(`<div>${R('⟪x^{2} + \\frac{1}{2}\\sqrt{3}\\pi⟫ ⟦\\boldsymbol{y = \\dfrac{a}{b}}⟧')}</div>`); // load the math fonts before measuring
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    await new Promise(r => setTimeout(r, 60));
    await new Promise(r => setTimeout(r, 20));
    if (spec.pair) spec.ver = 'A';
    const res = buildTest(spec);
    if (!res) { $('mkInfo').innerHTML = '<span class="badc2">Those lessons do not have enough questions that fit. Choose more lessons or allow more pages.</span>'; return; }
    let resB = null, specB = null;
    if (spec.pair) {
      resB = mirrorTest(res, spec); specB = Object.assign({}, spec, { ver: 'B' });
      if (!resB) { $('mkInfo').innerHTML = '<span class="badc2">A Version B with different questions did not fit on the pages. Choose more lessons or allow more pages.</span>'; return; }
    }
    const id = testId(spec), idB = spec.pair ? testId(specB) : '';
    $('sheet').innerHTML = renderTest(res, spec, id) + (spec.pair ? renderTest(resB, specB, idB, 'B') : ''); $('sheet').className = '';
    const bad = [...$('sheet').querySelectorAll('.katex-error')].length;
    const desc = r => `${r.items.length} questions, <b>${r.marks} marks</b>, ${r.pk.pages.length} page${r.pk.pages.length > 1 ? 's' : ''}`;
    const lvls = res.items.map(it => M.LV[it.lv]).join(' ');
    const rising = res.items.every((it, i) => i === 0 || it.lv >= res.items[i - 1].lv);
    let pairOk = true, pairMsg = '';
    if (spec.pair) {
      const keysA = new Set(res.items.flatMap(it => it.parts.map(qKey))), shared = resB.items.some(it => it.parts.some(q => keysA.has(qKey(q))));
      const sameMarks = resB.items.length === res.items.length && resB.items.every((it, i) => it.marks === res.items[i].marks);
      pairOk = !shared && sameMarks;
      pairMsg = shared ? '<span class="badc2">A question appears on both versions: make the test again. </span>' : sameMarks ? '' : '<span class="badc2">Some questions are worth different marks on the two versions. </span>';
    }
    $('mkInfo').innerHTML = (spec.pair ? `Version A: ${desc(res)}. Version B: ${desc(resB)}. ` : `${desc(res)}. `) + `Levels in order: ${lvls}. ` +
      (res.marks >= spec.min ? '' : `<span class="badc2">Only ${res.marks} marks fit on ${spec.pages} pages with these lessons. </span>`) + pairMsg +
      (!bad && rising && pairOk ? `<span class="okc">✓ Checked: every answer and step displays correctly, levels rise to a difficult last question${spec.pair ? ', no question is on both versions, and each question is worth the same marks on both' : ''}.</span>` : '<span class="badc2">Check the layout below.</span>');
    TEST = { spec, id, specB }; $('mkPT').hidden = $('mkPS').hidden = false; $('mkPTB').hidden = $('mkPSB').hidden = !spec.pair;
    $('mkPT').textContent = spec.pair ? 'Print Version A' : 'Print test'; $('mkPS').textContent = spec.pair ? 'Print Version A solutions' : 'Print solutions';
    $('sheet').scrollIntoView({ behavior: 'smooth' });
  } finally { $('mkGo').disabled = false; }
}
function specFromForm() { const v = $('mkVer').value; return { seed: seedNew(), ls: chosen(), diff: $('mkDiff').value, ver: v === 'AB' ? 'A' : v, pair: v === 'AB', pages: +$('mkPages').value, min: +$('mkMarks').value, desmos: $('mkDes').checked, title: $('mkTitle').value.trim() || testTitle(chosen()) }; }
$('mkGo').onclick = () => runTest(specFromForm());
$('mkRe').onclick = () => {
  const sp = parseTestId($('mkId').value); if (!sp) { toast('That test ID was not recognized'); return; }
  $('mkDiff').value = sp.diff; $('mkVer').value = sp.pair ? 'AB' : sp.ver; $('mkPages').value = sp.pages; if ([...$('mkMarks').options].some(o => +o.value === sp.min)) $('mkMarks').value = sp.min; $('mkDes').checked = sp.desmos;
  document.querySelectorAll('[data-lesson]').forEach(c => { c.checked = sp.ls.includes(c.dataset.lesson); }); document.querySelectorAll('[data-lesson]')[0].dispatchEvent(new Event('change', { bubbles: true }));
  sp.title = $('mkTitle').dataset.auto ? testTitle(sp.ls) : ($('mkTitle').value.trim() || testTitle(sp.ls)); runTest(sp);
};
// the PDF file name comes from the page title while printing: MHF4U-Test-Unit 1-Polynomial Functions-Version A(-Solutions)
function fileName(spec, sol) {
  const t = (spec.title || '').trim(), mm = t.match(/^(Units? .+?) Test:\s*(.+)$/) || t.match(/^(Units? .+?) Test$/);
  const parts = [CODE, 'Test'].concat(mm ? [mm[1], mm[2] || ''] : [t.replace(/\s*Test\s*:?\s*/, ' ').trim()]);
  if (spec.ver) parts.push('Version ' + spec.ver);
  if (sol) parts.push('Solutions');
  return parts.filter(Boolean).join('-').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
}
let oldTitle = null;
const printAs = (cls, sol, b) => {
  $('sheet').className = cls;
  if (TEST) { if (oldTitle === null) oldTitle = document.title; document.title = fileName(b && TEST.specB ? TEST.specB : TEST.spec, sol); }
  setTimeout(() => { window.print(); }, 50);
};
$('mkPT').onclick = () => printAs('pr-blank', false); $('mkPS').onclick = () => printAs('pr-sol', true);
$('mkPTB').onclick = () => printAs('pr-blankB', false, true); $('mkPSB').onclick = () => printAs('pr-solB', true, true);
window.addEventListener('afterprint', () => { if (oldTitle !== null) { document.title = oldTitle; oldTitle = null; } if (mine === 'tMk') $('sheet').className = ''; });

/* ---------- Hub assignment ---------- */
let HUB = null;
const xmlEsc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fixTeX = t => t.replace(/\\frac/g, '\\dfrac').replace(/\\ddfrac/g, '\\dfrac').replace(/</g, '\\lt ').replace(/>/g, '\\gt ');
// page markup -> Hub HTML (math as \( \footnotesize ... \), diagrams as JPG pictures)
function hubHTML(s, pics, name, qn) {
  let h = String(s);
  h = h.replace(/<div class="fig">\s*(<svg[\s\S]*?<\/svg>)\s*<\/div>|(<svg[\s\S]*?<\/svg>)/g, (all, a, b) => {
    const svg = a || b, k = pics.filter(p => p.q === qn).length + 1, file = `mc${String(qn).padStart(3, '0')}-${k}.jpg`;
    const w = +(svg.match(/\swidth="([\d.]+)"/) || [])[1] || 260, hh = +(svg.match(/\sheight="([\d.]+)"/) || [])[1] || 180;
    pics.push({ q: qn, file, svg, w, h: hh });
    return `<br><img width="${w}" height="${hh}" align="bottom" alt="${file}" src="ppg/examview/${name}/00001_res/${file}" border="0"><br>`;
  });
  h = h.replace(/⟦([\s\S]*?)⟧/g, (_, t) => `<br>\\( \\footnotesize ${fixTeX(t)} \\)<br>`).replace(/⟪([\s\S]*?)⟫/g, (_, t) => `\\( \\footnotesize ${fixTeX(t)} \\)`);
  h = h.replace(/<table class="vt[^"]*"/g, '<table style="border-collapse:collapse" border="1" cellpadding="4"').replace(/ class="[^"]*"/g, '');
  return h;
}
const optHub = o => (/⟪|⟦|<svg/.test(o) ? o : MC.isTeX(o) ? `⟪${o}⟫` : o);
function buildHub(spec) {
  const D = DIFF[spec.diff], out = [], seen = new Set();
  const okQ = (qq, late) => { if (!qq || !qq.c || qq.c.t === 'self') return false; if (!spec.desmos && isDesmos(qq)) return false; if (M.BANK[qq.lesson][qq.lvl][qq.type] && M.BANK[qq.lesson][qq.lvl][qq.type].ws) return false;
    const key = qq.q + '|' + qq.a; if (seen.has(key)) return false;
    const mc = MC.toMC(qq, spec.seed + qq.lesson + qq.lvl + qq.n); if (!mc || mc.opts.length < 2) return false;
    if (new Set(mc.opts).size !== mc.opts.length) return false;
    const h = R(qq.q) + mc.opts.map(o => R(optHub(o))).join('') + qq.s.map(R).join(''); if (hasErr(h)) return false;
    qq.mc = mc; seen.add(key); return true; };
  const src = source(spec.seed, spec.ls, okQ), plan = levelPlan(spec.n, D.mix);
  for (const lv of plan) { let qq = src(lv); if (!qq) qq = src(lv === 'h' ? 'm' : lv === 'e' ? 'm' : 'e'); if (qq) out.push(qq); }
  // easier first; inside a level, shorter solutions first
  out.sort((a, b) => LVI[a.lvl] - LVI[b.lvl] || a.s.length - b.s.length);
  // stagger the correct letters a, b, c, d
  const rng = M.RNG(spec.seed + '|letters');
  let pos = [];
  out.forEach((qq, i) => { if (!pos.length) pos = rng.shuffle([0, 1, 2, 3]); const want = pos.shift() % qq.mc.opts.length; if (want !== qq.mc.k) { const o = qq.mc.opts.slice(); [o[want], o[qq.mc.k]] = [o[qq.mc.k], o[want]]; qq.mc = { opts: o, k: want }; } });
  return out;
}
function itemXML(i, stem, opts, k, kw) {
  const id = i + 1, labs = opts.map((o, j) => `
         <flow_label class="Block">
          <response_label ident="answer_${j + 1}" rarea="Ellipse" rrange="Exact" shuffle="Yes">
           <flow_mat class="FORMATTED_TEXT_BLOCK">
            <material>
             <mat_extension>
              <mat_formattedtext type="SMART_TEXT">${xmlEsc(o)}</mat_formattedtext>
             </mat_extension>
            </material>
           </flow_mat>
          </response_label>
         </flow_label>`).join('');
  const conds = opts.map((_, j) => `
     <respcondition>
      <conditionvar>
       <varequal case="No" respident="answer_${j + 1}"/>
      </conditionvar>
      <setvar action="Set" variablename="SCORE">0.0</setvar>
      <displayfeedback feedbacktype="Response" linkrefid="answer_${j + 1}"/>
     </respcondition>`).join('');
  const fbs = opts.map((_, j) => `
    <itemfeedback ident="answer_${j + 1}" view="All">
     <solution feedbackstyle="Complete" view="All">
      <solutionmaterial>
       <flow_mat class="Block"/>
      </solutionmaterial>
     </solution>
    </itemfeedback>`).join('');
  return `
   <item maxattempts="0">
    <itemmetadata>
     <bbmd_asi_object_id>question_${id}_1</bbmd_asi_object_id>
     <bbmd_asitype>Item</bbmd_asitype>
     <bbmd_keywords>${xmlEsc(kw)}</bbmd_keywords>
     <bbmd_assessmenttype>Test</bbmd_assessmenttype>
     <bbmd_sectiontype>Subsection</bbmd_sectiontype>
     <bbmd_questiontype>Multiple Choice</bbmd_questiontype>
     <bbmd_is_from_cartridge>false</bbmd_is_from_cartridge>
     <bbmd_numbertype>letter_lower</bbmd_numbertype>
     <bbmd_partialcredit>false</bbmd_partialcredit>
     <bbmd_orientationtype>vertical</bbmd_orientationtype>
     <bbmd_is_extracredit>false</bbmd_is_extracredit>
     <qmd_absolutescore_max>1.0</qmd_absolutescore_max>
     <qmd_weighting>0.0</qmd_weighting>
    </itemmetadata>
    <presentation>
     <flow class="Block">
      <flow class="QUESTION_BLOCK">
       <flow class="FORMATTED_TEXT_BLOCK">
        <material>
         <mat_extension>
          <mat_formattedtext type="SMART_TEXT">${xmlEsc(stem)}</mat_formattedtext>
         </mat_extension>
        </material>
       </flow>
      </flow>
      <flow class="RESPONSE_BLOCK">
       <response_lid ident="response" rcardinality="Single" rtiming="No">
        <render_choice maxnumber="0" minnumber="0" shuffle="Yes">${labs}
        </render_choice>
       </response_lid>
      </flow>
     </flow>
    </presentation>
    <resprocessing scoremodel="SumOfScores">
     <outcomes>
      <decvar defaultval="0.0" maxvalue="1.0" minvalue="0.0" varname="SCORE" vartype="Decimal"/>
     </outcomes>
     <respcondition title="correct">
      <conditionvar>
       <varequal case="No" respident="response">answer_${k + 1}</varequal>
      </conditionvar>
      <setvar action="Set" variablename="SCORE">SCORE.max</setvar>
      <displayfeedback feedbacktype="Response" linkrefid="correct"/>
     </respcondition>
     <respcondition title="incorrect">
      <conditionvar>
       <other/>
      </conditionvar>
      <setvar action="Set" variablename="SCORE">0.0</setvar>
      <displayfeedback feedbacktype="Response" linkrefid="incorrect"/>
     </respcondition>${conds}
    </resprocessing>
    <itemfeedback ident="correct" view="All">
     <flow_mat class="Block"/>
    </itemfeedback>
    <itemfeedback ident="incorrect" view="All">
     <flow_mat class="Block"/>
    </itemfeedback>${fbs}
   </item>`;
}
const META = t => `
   <bbmd_asi_object_id>${t}</bbmd_asi_object_id>
   <bbmd_asitype>${t === 'assessment_1' ? 'Assessment' : 'Section'}</bbmd_asitype>
   <bbmd_assessmenttype>Test</bbmd_assessmenttype>
   <bbmd_sectiontype>Subsection</bbmd_sectiontype>
   <bbmd_questiontype>Multiple Choice</bbmd_questiontype>
   <bbmd_is_from_cartridge>false</bbmd_is_from_cartridge>
   <bbmd_numbertype>none</bbmd_numbertype>
   <bbmd_partialcredit/>
   <bbmd_orientationtype>vertical</bbmd_orientationtype>
   <bbmd_is_extracredit>false</bbmd_is_extracredit>
   <qmd_absolutescore_max>0.0</qmd_absolutescore_max>
   <qmd_weighting>0.0</qmd_weighting>`;
const EMPTYFLOW = `
    <flow_mat class="Block">
     <material>
      <mat_extension>
       <mat_formattedtext type="HTML"/>
      </mat_extension>
     </material>
    </flow_mat>`;
function questionsDat(title, items) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<questestinterop>
 <assessment title="${xmlEsc(title).replace(/"/g, '&quot;')}">
  <assessmentmetadata>${META('assessment_1')}
  </assessmentmetadata>
  <rubric view="All">${EMPTYFLOW}
  </rubric>
  <presentation_material>${EMPTYFLOW}
  </presentation_material>
  <section>
   <sectionmetadata>${META('section_0').replace(/\n   /g, '\n    ')}
   </sectionmetadata>${items.join('')}
  </section>
 </assessment>
</questestinterop>
`;
}
function categoriesDat(cats) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<CATEGORIES>${cats.map((c, i) => `
 <CATEGORY id="category_${i + 1}_1">
  <TITLE>${xmlEsc(c.title)}</TITLE>
  <TYPE>${c.type}</TYPE>
  <COURSEID value="settings_1"/>
 </CATEGORY>`).join('')}
</CATEGORIES>
`;
}
function itemCatsDat(links) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<ITEMCATEGORIES>${links.map(([c, q], i) => `
 <ITEMCATEGORY id="itemcategory_${i + 1}_1">
  <CATEGORYID value="category_${c}_1"/>
  <QUESTIONID value="question_${q}_1"/>
 </ITEMCATEGORY>`).join('')}
</ITEMCATEGORIES>
`;
}
const SETTINGS = `<?xml version="1.0" encoding="UTF-8"?>
<ASSESSMENTCREATIONSETTINGS>
 <ASSESSMENTCREATIONSETTING id="settings_1">
  <QTIASSESSMENTID value="assessment_1"/>
  <ANSWERFEEDBACKENABLED>true</ANSWERFEEDBACKENABLED>
  <QUESTIONATTACHMENTSENABLED>false</QUESTIONATTACHMENTSENABLED>
  <ANSWERATTACHMENTSENABLED>false</ANSWERATTACHMENTSENABLED>
  <QUESTIONMETADATAENABLED>true</QUESTIONMETADATAENABLED>
  <DEFAULTPOINTVALUEENABLED>true</DEFAULTPOINTVALUEENABLED>
  <DEFAULTPOINTVALUE>1.0</DEFAULTPOINTVALUE>
  <ANSWERPARTIALCREDITENABLED>true</ANSWERPARTIALCREDITENABLED>
  <ANSWERRANDOMORDERENABLED>true</ANSWERRANDOMORDERENABLED>
  <ANSWERORIENTATIONENABLED>true</ANSWERORIENTATIONENABLED>
  <ANSWERNUMBEROPTIONSENABLED>true</ANSWERNUMBEROPTIONSENABLED>
 </ASSESSMENTCREATIONSETTING>
</ASSESSMENTCREATIONSETTINGS>
`;
const manifest = title => `<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="man00001" xmlns:bb="http://www.blackboard.com/content-packaging/">
 <organizations default="toc00001">
  <organization identifier="toc00001"/>
 </organizations>
 <resources>
  <resource bb:file="00001_categories.dat" bb:title="Categories" identifier="00001_categories" type="course/x-bb-category" xml:base="00001_categories"/>
  <resource bb:file="00001_questions.dat" bb:title="${xmlEsc(title).replace(/"/g, '&quot;')}" identifier="00001_questions" type="assessment/x-bb-qti-test" xml:base="00001_questions"/>
  <resource bb:file="00001_itemcategories.dat" bb:title="Item Categories" identifier="00001_itemcategories" type="course/x-bb-itemcategory" xml:base="00001_itemcategories"/>
  <resource bb:file="00001_settings.dat" bb:title="Assessment Creation Settings" identifier="00001_settings" type="course/x-bb-courseassessmentcreationsettings" xml:base="00001_settings"/>
 </resources>
</manifest>
`;
const crlf = s => s.replace(/\r?\n/g, '\r\n');
// a diagram (SVG) as a JPG picture on a white background, drawn at 2x for sharp printing
function svgToJpg(svg, w, h) {
  return new Promise((resolve, reject) => {
    const box = document.createElement('div'); box.innerHTML = svg; const el = box.querySelector('svg');
    el.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); el.setAttribute('width', w); el.setAttribute('height', h); el.removeAttribute('style');
    const xml = new XMLSerializer().serializeToString(el), img = new Image(), sc = 2;
    img.onload = () => { const cv = document.createElement('canvas'); cv.width = Math.round(w * sc); cv.height = Math.round(h * sc); const g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(img, 0, 0, cv.width, cv.height); cv.toBlob(b => (b ? b.arrayBuffer().then(a => resolve(new Uint8Array(a))) : reject(new Error('picture'))), 'image/jpeg', 0.92); };
    img.onerror = () => reject(new Error('picture'));
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
  });
}
/* ZIP (stored, no compression) */
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u) { let c = 0xffffffff; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function makeZip(files) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
  const d = new Date(), dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(), tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  for (const f of files) {
    const name = enc.encode(f.name), data = typeof f.data === 'string' ? enc.encode(f.data) : f.data, crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0, true); lh.setUint16(8, 0, true); lh.setUint16(10, tm, true); lh.setUint16(12, dt, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    parts.push(new Uint8Array(lh.buffer), name, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0, true); ch.setUint16(10, 0, true); ch.setUint16(12, tm, true); ch.setUint16(14, dt, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
    ch.setUint32(42, off, true);
    cen.push(new Uint8Array(ch.buffer), name);
    off += 30 + name.length + data.length;
  }
  const cs = cen.reduce((s, p) => s + p.length, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cs, true); end.setUint32(16, off, true);
  return new Blob([...parts, ...cen, new Uint8Array(end.buffer)], { type: 'application/zip' });
}
const safeName = t => (t.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, '') || 'Assignment').slice(0, 80);
async function hubFiles(title, qs) {
  const name = safeName(title), pics = [], items = [], cats = [], links = [], catId = {};
  const cat = (title2, type) => { const k = type + '|' + title2; if (!catId[k]) { cats.push({ title: title2, type }); catId[k] = cats.length; } return catId[k]; };
  qs.forEach((qq, i) => {
    const stem = hubHTML(qq.q, pics, name, i + 1), opts = qq.mc.opts.map(o => hubHTML(optHub(o), pics, name, i + 1));
    items.push(itemXML(i, stem, opts, qq.mc.k, lessonName(qq.lesson)));
    links.push([cat('Knowledge and Understanding', 'category'), i + 1], [cat(String(LVI[qq.lvl] + 1), 'level_of_difficulty'), i + 1], [cat(`${qq.lesson} ${lessonName(qq.lesson)}`, 'learning_objective'), i + 1]);
  });
  const files = [
    { name: '00001_categories.dat', data: crlf(categoriesDat(cats)) },
    { name: '00001_itemcategories.dat', data: crlf(itemCatsDat(links)) },
    { name: '00001_questions.dat', data: crlf(questionsDat(title, items)) },
    { name: '00001_settings.dat', data: crlf(SETTINGS) }
  ];
  for (const p of pics) files.push({ name: `ppg/examview/${name}/00001_res/${p.file}`, data: await svgToJpg(p.svg, p.w, p.h) });
  files.push({ name: 'imsmanifest.xml', data: crlf(manifest(title)) }, { name: '.bb-package-info', data: 'cx.package.info.version=6.0\r\n' });
  return { files, name, pics: pics.length };
}
function hubKeyHTML(title, qs) {
  const L = 'abcd';
  return `<div class="hubk"><h3>${esc(title)}: Answers and Solutions</h3><p class="sub">${esc(CODE)} · ${qs.length} multiple-choice questions, 1 mark each. Choices are listed as in the file; the Hub shuffles them, so match the answer, not the letter.</p>
    <div class="ak">${qs.map((qq, i) => `<span>${i + 1}. ${L[qq.mc.k]}</span>`).join('')}</div>
    ${qs.map((qq, i) => `<div class="hubq">${figsOf(qq) ? `<div class="hf">${figsOf(qq)}</div>` : ''}<div class="hq"><b>${i + 1}.</b><div>${R(qq.q.replace(FIG, ''))} <span class="lvt">(${qq.lesson}, ${({ e: 'easy', m: 'medium', h: 'difficult' })[qq.lvl]})</span>
      <ol>${qq.mc.opts.map((o, j) => `<li class="${j === qq.mc.k ? 'ok' : ''}">${L[j]}) ${R(optHub(o))}${j === qq.mc.k ? ' ' + TICK : ''}</li>`).join('')}</ol></div></div>
      <div class="sl">${qq.s.map(l => `<div>${R(l)}</div>`).join('')}<div><b>Answer: ${L[qq.mc.k]})</b> ${R(boldTeX(optHub(qq.mc.opts[qq.mc.k])))}</div></div></div>`).join('')}</div>`;
}
function download(blob, file) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
// double check: every question has one correct choice, all choices differ, none of the wrong choices is accepted as correct, and everything displays
function checkHub(qs) {
  const probs = [];
  qs.forEach((qq, i) => {
    const o = qq.mc.opts;
    if (new Set(o).size !== o.length) probs.push(`${i + 1}: repeated choice`);
    if (qq.c.t === 'mc') { if (o[qq.mc.k] !== `⟪${qq.c.opts[qq.c.k]}⟫` && o[qq.mc.k] !== esc(qq.c.opts[qq.c.k])) probs.push(`${i + 1}: answer`); }
    else if (o[qq.mc.k] !== qq.a) probs.push(`${i + 1}: answer`);
    if (hasErr(R(qq.q) + o.map(x => R(optHub(x))).join(''))) probs.push(`${i + 1}: display`);
  });
  return probs;
}
async function runHub() {
  const ls = chosen(); if (!ls.length) { toast('Choose at least one lesson first'); return; }
  const title = $('hbTitle').value.trim() || hubTitle(ls), spec = { seed: seedNew(), ls, n: +$('hbN').value, diff: $('hbDiff').value, title, desmos: $('hbDes').checked };
  $('hbInfo').textContent = 'Making the questions…'; $('hbGo').disabled = true;
  try {
    await new Promise(r => setTimeout(r, 20));
    const qs = buildHub(spec);
    if (!qs.length) { $('hbInfo').innerHTML = '<span class="badc2">No questions could be made from those lessons.</span>'; return; }
    const probs = checkHub(qs);
    const out = await hubFiles(title, qs), blob = makeZip(out.files), file = out.name + '.zip';
    HUB = { blob, file, title, qs };
    $('sheet').innerHTML = hubKeyHTML(title, qs); $('sheet').className = '';
    download(blob, file);
    const lv = { e: 0, m: 0, h: 0 }; qs.forEach(q => lv[q.lvl]++);
    $('hbInfo').innerHTML = `${qs.length} questions (${lv.e} easy, ${lv.m} medium, ${lv.h} difficult)${out.pics ? `, ${out.pics} diagram${out.pics > 1 ? 's' : ''}` : ''}. Saved <b>${esc(file)}</b>. ` +
      (qs.length < spec.n ? `<span class="badc2">Only ${qs.length} different questions were available from those lessons. </span>` : '') +
      (probs.length ? `<span class="badc2">Check: ${esc(probs.join('; '))}</span>` : '<span class="okc">✓ Checked: one correct choice per question, no repeated choices, every answer matches its worked solution.</span>');
    $('hbDl').hidden = $('hbPr').hidden = false;
    $('sheet').scrollIntoView({ behavior: 'smooth' });
  } catch (e) { $('hbInfo').innerHTML = `<span class="badc2">Something went wrong: ${esc(e.message)}</span>`; }
  finally { $('hbGo').disabled = false; }
}
$('hbGo').onclick = runHub;
$('hbDl').onclick = () => { if (HUB) download(HUB.blob, HUB.file); };
// MHF4U-Assignment-Unit 1-Polynomial Functions-Solutions
function hubFileName(title) {
  const t = (title || '').trim().replace(/\s+Assignment$/i, ''), mm = t.match(/^(Units? [\d\s,\-–]*\d(?:\s+and\s+\d+)?)\s*(.*)$/);
  const parts = [CODE, 'Assignment'].concat(mm ? [mm[1].trim(), mm[2].trim()] : [t], ['Solutions']);
  return parts.filter(Boolean).join('-').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim();
}
$('hbPr').onclick = () => { $('sheet').className = ''; if (HUB) { if (oldTitle === null) oldTitle = document.title; document.title = hubFileName(HUB.title); } setTimeout(() => window.print(), 50); };

window.__bosseMake = { fileName, hubFileName, buildTest, buildHub, hubFiles, makeZip, parseTestId, testId, runTest, checkHub, levelPlan, specFromForm };
})();
