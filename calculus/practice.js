/* Practice mode and Worksheet maker for the Bossé Calculus Solver.
   Everything here runs on the device with the calculus engine: no internet, no AI, no cost. */
(function () {
const E = window.CalcEngine, $ = id => document.getElementById(id);
if (!E || !$('pPanel')) return;
const K = (t, d) => { try { return katex.renderToString(t, { throwOnError: false, displayMode: !!d, strict: 'ignore' }); } catch (e) { return '<code>' + t + '</code>'; } };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- random question makers ---------- */
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nz = (a, b) => { let v; do v = ri(a, b); while (!v); return v; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const X = (c, p) => { // one term c·x^p as typed text
  if (!c) return '';
  const a = Math.abs(c), cs = a === 1 && p ? '' : String(a), xs = p === 0 ? '' : p === 1 ? 'x' : 'x^' + (p < 0 || String(p).includes('/') ? '(' + p + ')' : p);
  return (c < 0 ? '-' : '+') + cs + xs;
};
const join = ts => { const s = ts.filter(Boolean).join(' ').replace(/^\+/, '').replace(/ ?([+-])/g, ' $1 ').trim(); return s.replace(/^- /, '-'); };
const poly = cs => join(cs.map(([c, p]) => X(c, p)));
const lin = () => poly([[nz(1, 5), 1], [nz(-9, 9), 0]]);
const quad = () => poly([[nz(1, 4), 2], [ri(-6, 6), 1], [nz(-9, 9), 0]]);
const G = {
  power: [
    () => poly([[nz(-6, 6), ri(3, 5)], [ri(-8, 8), 2], [ri(-9, 9), 1], [ri(-9, 9), 0]]),
    () => `${nz(2, 9)}/x^${ri(2, 4)}`,
    () => poly([[nz(2, 8), '1/2'], [nz(-6, 6), 1]]).replace('x^(1/2)', 'sqrt(x)'),
    () => poly([[nz(-6, 6), pick(['2/3', '3/4', '5/2', '-1/3', '4/3'])], [nz(-5, 5), 2]]),
    () => `${nz(2, 9)}/x + ${nz(2, 6)}x^${ri(2, 4)}`.replace('+ -', '- ')
  ],
  product: [
    () => `(${lin()})(${quad()})`,
    () => `(${poly([[nz(-4, 4), 2], [nz(-6, 6), 0]])})(${poly([[nz(-4, 4), 3], [nz(-6, 6), 1]])})`,
    () => `x^${ri(2, 4)} sqrt(x)`,
    () => `(${lin()})(${lin()})^${ri(2, 3)}`
  ],
  quotient: [
    () => { let a, b, c, d; do { a = nz(-5, 5); b = ri(-9, 9); c = nz(1, 4); d = nz(-9, 9); } while (a * d - b * c === 0); return `(${poly([[a, 1], [b, 0]])})/(${poly([[c, 1], [d, 0]])})`; },
    () => `(x^2 ${pick(['+', '-'])} ${ri(1, 9)})/(x ${pick(['+', '-'])} ${ri(1, 9)})`,
    () => `${nz(2, 9)}x/(x^2 + ${ri(1, 9)})`,
    () => `(${quad()})/(${poly([[1, 2], [nz(1, 9), 0]])})`
  ],
  chain: [
    () => `(${poly([[nz(-5, 5), 2], [nz(-9, 9), 0]])})^${ri(3, 6)}`,
    () => `sqrt(${poly([[nz(1, 6), 2], [nz(1, 9), 0]])})`,
    () => `${nz(2, 9)}/(${lin()})^${ri(2, 4)}`,
    () => `(${quad()})^${ri(2, 5)}`,
    () => `cbrt(${poly([[nz(1, 5), 3], [nz(-9, 9), 0]])})`
  ],
  explog: [
    () => `e^(${nz(-6, 6)}x)`,
    () => `${nz(2, 7)}e^(x^2)`,
    () => `${pick([2, 3, 5, 10])}^x`,
    () => `ln(${poly([[nz(1, 6), 1], [nz(-9, 9), 0]])})`,
    () => `x^${ri(2, 3)} e^(${nz(-4, 4)}x)`,
    () => `ln(x^2 + ${ri(1, 9)})`,
    () => `e^x/x`,
    () => `x ln(x)`,
    () => `log_${pick([2, 3, 5])}(${nz(2, 7)}x)`,
    () => `${pick([2, 3])}^(${nz(2, 5)}x)`
  ],
  trig: [
    () => `sin(${nz(2, 7)}x)`,
    () => `cos(x^${ri(2, 3)})`,
    () => `tan(${poly([[nz(2, 5), 1], [nz(-5, 5), 0]])})`,
    () => `x^${ri(2, 3)} cos(x)`,
    () => `sin^2(x)`,
    () => `${nz(2, 6)}sin(x) - ${nz(2, 6)}cos(${nz(2, 4)}x)`,
    () => `sec(${nz(2, 5)}x)`,
    () => `sin(x)/x`,
    () => `cos^${ri(2, 4)}(x)`,
    () => `sin(x)cos(x)`
  ],
  limits: [
    () => { const r = nz(-6, 6); let s; do s = nz(-6, 6); while (s === r); const b = -(r + s), c = r * s; return { f: `(x^2 ${b < 0 ? '-' : '+'} ${Math.abs(b)}x ${c < 0 ? '-' : '+'} ${Math.abs(c)})/(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})`.replace(/\+ 0x |\- 0x /, '').replace(/ \+ 1x/, ' + x').replace(/ \- 1x/, ' - x'), a: String(r), dir: 0 }; },
    () => { const r = nz(1, 5); return { f: `(x^2 - ${r * r})/(x - ${r})`, a: String(r), dir: 0 }; },
    () => { const r = nz(1, 3); return { f: `(x^3 - ${r ** 3})/(x - ${r})`, a: String(r), dir: 0 }; },
    () => { const b = ri(1, 4), a = ri(1, 9), c = b * b - a; return { f: `(sqrt(x + ${a}) - ${b})/(x ${c < 0 ? '+' : '-'} ${Math.abs(c)})`.replace('(x - 0)', 'x').replace('/(x + 0)', '/x'), a: String(c), dir: 0 }; },
    () => { const n = ri(1, 3), m = pick([n, n, n + 1, n - 1 || 1]); return { f: `(${poly([[nz(1, 7), n], [nz(-9, 9), 0]])})/(${poly([[nz(1, 7), m], [nz(-9, 9), 1]])})`, a: pick(['inf', 'inf', '-inf']), dir: 0 }; },
    () => { const r = nz(-5, 5); return { f: `${nz(1, 6)}/(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})`, a: String(r), dir: pick([-1, 1]) }; },
    () => ({ f: poly([[nz(-4, 4), 2], [nz(-6, 6), 1], [nz(-9, 9), 0]]), a: String(nz(-4, 4)), dir: 0 }),
    () => { const r = nz(-4, 4); return { f: `(x ${r < 0 ? '+' : '-'} ${Math.abs(r)})/(x^2 - ${r * r})`, a: String(r), dir: 0 }; }
  ]
};
const TOPICS = [['power', 'Power rule'], ['product', 'Product rule'], ['quotient', 'Quotient rule'], ['chain', 'Chain rule'], ['explog', 'Exponential and log'], ['trig', 'Trig'], ['limits', 'Limits']];
const HINT = { power: 'Use the power rule on each term: bring the exponent down and subtract 1. Rewrite roots and fractions as powers of x first.', product: 'Product rule: (fg)′ = f′g + fg′.', quotient: 'Quotient rule: (f/g)′ = (f′g − fg′)/g².', chain: 'Chain rule: derivative of the outside, times the derivative of the inside.',
  explog: 'd/dx eˣ = eˣ, d/dx aˣ = aˣ ln a, d/dx ln x = 1/x. Use the chain rule if the exponent or the inside is not just x.', trig: 'd/dx sin x = cos x, d/dx cos x = −sin x, d/dx tan x = sec² x. Watch for the chain and product rules.', limits: 'Substitute first. If you get 0/0, factor or rationalize and cancel. For x → ∞, divide by the highest power of x in the denominator.' };

function make(topic) {
  for (let k = 0; k < 40; k++) {
    try {
      const g = pick(G[topic])();
      if (topic === 'limits') {
        const q = typeof g === 'string' ? { f: g } : g, L = E.limit(q.f, q.a, q.dir || 0);
        if (!L || !L.result) continue;
        const fT = E.tex(L.fExpr || E.parse(q.f), { v: L.v || 'x' });
        return { topic, kind: 'l', f: q.f, a: q.a, dir: q.dir || 0, L, qTex: (L.limTex || '\\lim_{x\\to ' + q.a + '}').replace(/\s*$/, '') + ' ' + fT, ansTex: L.answerTex };
      }
      const r = E.derivative(g, 1, {}), d = r.exprs[1];
      let fx; try { fx = E.tex(E.tidy(E.parse(g), { v: r.v }), { v: r.v }); } catch (e) { fx = E.tex(r.exprs[0], { v: r.v }); }
      const pts = [0.37, 0.81, 1.23, 1.71, 2.29, 2.83, -0.57, -1.31];
      if (pts.filter(x => isFinite(E.evalN(d, { [r.v]: x }))).length < 3) continue;
      return { topic, kind: 'd', f: g, r, v: r.v, qTex: fx, ansTex: E.tex(d, { v: r.v }) };
    } catch (e) { /* try another */ }
  }
  return null;
}
function lTex(q) { return q.qTex; }

/* ---------- answer checking ---------- */
function checkD(q, s) {
  s = s.replace(/^\s*(f\s*['′]\s*\(\s*x\s*\)|y\s*['′]|dy\s*\/\s*dx|d\/dx[^=]*)\s*=\s*/i, '').trim();
  if (!s) return { ok: false, msg: 'Type your answer first.' };
  let p; try { p = E.parse(s); } catch (e) { return { ok: false, msg: 'I can’t read that. Check the brackets and symbols.' }; }
  const ex = p.expr || p, d = q.r.exprs[1];
  let n = 0;
  for (const x of [0.37, 0.81, 1.23, 1.71, 2.29, 2.83, -0.57, -1.31, 3.4, -2.6]) {
    const a = E.evalN(d, { [q.v]: x }); if (!isFinite(a)) continue;
    const b = E.evalN(ex, { [q.v]: x }); if (!isFinite(b) || Math.abs(a - b) > 1e-6 * (1 + Math.abs(a))) return { ok: false };
    n++;
  }
  return n >= 3 ? { ok: true } : { ok: false };
}
function checkL(q, s) {
  const t = s.trim().toLowerCase().replace(/\s+/g, '');
  if (!t) return { ok: false, msg: 'Type your answer first. Use inf for ∞, -inf for −∞, or dne if the limit does not exist.' };
  const R = q.L.result;
  if (/^(dne|doesnotexist|undefined|nolimit)$/.test(t)) return { ok: R.kind === 'dne' };
  if (/^(\+?inf|\+?infinity|\+?∞)$/.test(t)) return { ok: R.kind === 'inf' && R.sign > 0 };
  if (/^(-inf|-infinity|-∞|−∞|−inf)$/.test(t)) return { ok: R.kind === 'inf' && R.sign < 0 };
  if (R.kind !== 'finite') return { ok: false };
  let v; try { const p = E.parse(s); v = E.evalN(p.expr || p, {}); } catch (e) { return { ok: false, msg: 'I can’t read that number.' }; }
  return { ok: isFinite(v) && Math.abs(v - R.val) <= 1e-7 * (1 + Math.abs(R.val)) };
}

/* ---------- tabs ---------- */
const panels = { p: $('pPanel'), w: $('wPanel') };
function show(which) {
  for (const id of ['tD', 'tL', 'tP', 'tW']) { const b = $(id); if (b) b.setAttribute('aria-selected', String(id === { p: 'tP', w: 'tW' }[which])); }
  $('dPanel').hidden = true; $('lPanel').hidden = true; panels.p.hidden = which !== 'p'; panels.w.hidden = which !== 'w';
  document.body.classList.add('pmode'); $('out').innerHTML = '';
  if (which === 'p' && !cur) next(); if (which === 'w' && !WS) build();
}
$('tP').onclick = () => show('p'); $('tW').onclick = () => show('w');
for (const id of ['tD', 'tL']) $(id).addEventListener('click', () => { panels.p.hidden = true; panels.w.hidden = true; document.body.classList.remove('pmode'); $('tP').setAttribute('aria-selected', 'false'); $('tW').setAttribute('aria-selected', 'false'); });

/* ---------- practice ---------- */
const PK = 'bosse-practice';
let ST = { topics: ['power', 'product', 'quotient', 'chain'], right: 0, tried: 0, streak: 0, best: 0 };
try { const o = JSON.parse(localStorage.getItem(PK) || 'null'); if (o && Array.isArray(o.topics)) ST = Object.assign(ST, o); } catch (e) {}
const keep = () => { try { localStorage.setItem(PK, JSON.stringify(ST)); } catch (e) {} };
function chips(box, sel, onchange) {
  box.innerHTML = TOPICS.map(([k, n]) => `<button type="button" data-t="${k}" aria-pressed="${sel.includes(k)}">${n}</button>`).join('');
  box.onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; const k = b.dataset.t, i = sel.indexOf(k);
    if (i >= 0) { if (sel.length === 1) return; sel.splice(i, 1); } else sel.push(k); b.setAttribute('aria-pressed', String(i < 0)); onchange(); };
}
chips($('pTopics'), ST.topics, () => { keep(); next(); });
let cur = null, tries = 0, done = false;
function score() { $('pScore').innerHTML = `Correct: <b>${ST.right}</b> of ${ST.tried}` + (ST.streak > 1 ? ` · Streak: <b>${ST.streak}</b> 🔥` : '') + (ST.best > 1 ? ` · Best streak: ${ST.best}` : ''); }
function next() {
  cur = make(pick(ST.topics)); tries = 0; done = false;
  const box = $('pQ'), inp = $('pIn');
  if (!cur) { box.innerHTML = '<p class="err">Something went wrong making a question. Press New question.</p>'; return; }
  if (cur.kind === 'd') { $('pAsk').textContent = 'Find the derivative.'; box.innerHTML = K('f(x) = ' + cur.qTex, true); $('pLab').textContent = 'f′(x) ='; inp.placeholder = 'Type the derivative'; }
  else { $('pAsk').textContent = 'Evaluate the limit.'; box.innerHTML = K(cur.qTex, true); $('pLab').textContent = 'Limit ='; inp.placeholder = 'A number, inf, -inf, or dne'; }
  inp.value = ''; $('pPrev').innerHTML = ''; $('pFb').innerHTML = ''; $('pAns').hidden = true; $('pSol').hidden = true; inp.focus({ preventScroll: true }); score();
}
$('pIn').addEventListener('input', () => {
  const s = $('pIn').value.trim(), pv = $('pPrev');
  if (!s || !cur || cur.kind === 'l' && /^(dne|-?inf)/i.test(s)) { pv.innerHTML = ''; pv.classList.remove('bad'); return; }
  try { const p = E.parse(s.replace(/^\s*(f\s*['′]\s*\(\s*x\s*\)|y\s*['′]|dy\s*\/\s*dx)\s*=\s*/i, '')); pv.innerHTML = K(E.tex(p.expr || p, { v: cur.v || 'x' })); pv.classList.remove('bad'); }
  catch (e) { pv.textContent = 'Keep typing…'; pv.classList.add('bad'); }
});
function check() {
  if (!cur) return; if (done) { next(); return; }
  const s = $('pIn').value, r = cur.kind === 'd' ? checkD(cur, s) : checkL(cur, s), fb = $('pFb');
  if (r.msg) { fb.innerHTML = `<div class="fb"><p style="margin:0">${esc(r.msg)}</p></div>`; return; }
  tries++;
  if (r.ok) {
    if (tries === 1) { ST.right++; ST.streak++; ST.best = Math.max(ST.best, ST.streak); } ST.tried += tries === 1 ? 1 : 0; done = true; keep(); score();
    fb.innerHTML = `<div class="fb ok"><h3>✅ Correct!</h3><p style="margin:0">${tries === 1 ? 'First try. ' : ''}Press <b>Next question</b> (or Enter) for another.</p></div>`;
    $('pSol').hidden = false; $('pGo').textContent = 'Next question';
  } else {
    if (tries === 1) { ST.tried++; ST.streak = 0; keep(); score(); }
    fb.innerHTML = `<div class="fb bad"><h3>Not quite. Try again.</h3><p style="margin:0">${tries >= 2 ? esc(HINT[cur.topic]) : 'Check each step. Tap <b>Show the answer</b> if you’re stuck.'}</p></div>`;
    $('pAns').hidden = false; $('pSol').hidden = false;
  }
}
$('pGo').onclick = () => check();
$('pIn').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
$('pNew').onclick = () => { $('pGo').textContent = 'Check'; next(); };
$('pAns').onclick = () => { if (!cur) return; $('pFb').innerHTML = `<div class="fb"><h3>Answer</h3><div class="ln">${K((cur.kind === 'd' ? 'f\'(x) = ' : '') + cur.ansTex, true)}</div><p style="margin:0">Tap <b>See the full solution</b> for every step, or <b>New question</b>.</p></div>`; done = true; $('pGo').textContent = 'Next question'; };
$('pSol').onclick = () => {
  if (!cur) return;
  if (cur.kind === 'd') { $('dIn').value = cur.f; $('dOrd').value = '1'; $('dAt').value = ''; $('tD').click(); }
  else { $('lIn').value = cur.f; $('lAt').value = cur.a; const b = document.querySelector(`[data-dir="${cur.dir}"]`); if (b) b.click(); $('tL').click(); }
  setTimeout(() => { const o = $('out'); if (o) o.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
};
$('pReset').onclick = () => { ST.right = ST.tried = ST.streak = 0; keep(); score(); };
const _next = next; next = function () { $('pGo').textContent = 'Check'; _next(); };

/* ---------- worksheet maker ---------- */
const WK = 'bosse-worksheet';
let W = { title: 'MCV4U Practice: Derivatives', topics: ['power', 'product', 'quotient', 'chain'], n: 12, space: 'm', key: 'ans' };
try { const o = JSON.parse(localStorage.getItem(WK) || 'null'); if (o && Array.isArray(o.topics)) W = Object.assign(W, o); } catch (e) {}
const wkeep = () => { try { localStorage.setItem(WK, JSON.stringify(W)); } catch (e) {} };
$('wTitle').value = W.title; $('wN').value = String(W.n); $('wSpace').value = W.space; if (W.key === true) W.key = 'ans'; if (W.key === false) W.key = 'none'; $('wKey').value = W.key;
chips($('wTopics'), W.topics, () => { wkeep(); build(); });
$('wTitle').addEventListener('input', () => { W.title = $('wTitle').value; wkeep(); const h = document.querySelector('#wSheet .wsh h2'); if (h) h.textContent = W.title || 'Practice'; });
$('wN').onchange = () => { W.n = +$('wN').value; wkeep(); build(); };
$('wSpace').onchange = () => { W.space = $('wSpace').value; wkeep(); render(); };
$('wKey').onchange = () => { W.key = $('wKey').value; wkeep(); render(); };
let WS = null;
function build() {
  const qs = [], seen = new Set();
  // spread the questions evenly over the chosen topics, in topic order
  const per = W.topics.map((t, i) => Math.floor(W.n / W.topics.length) + (i < W.n % W.topics.length ? 1 : 0));
  W.topics.forEach((t, i) => { let made = 0, guard = 0; while (made < per[i] && guard++ < 60) { const q = make(t); if (!q || seen.has(q.f + '|' + (q.a || ''))) continue; seen.add(q.f + '|' + (q.a || '')); qs.push(q); made++; } });
  WS = qs; render();
}
function render() {
  if (!WS) return;
  const hasD = WS.some(q => q.kind === 'd'), hasL = WS.some(q => q.kind === 'l');
  const inst = hasD && hasL ? 'Find the derivative of each function, or evaluate each limit. Show your work.' : hasL ? 'Evaluate each limit. Show your work.' : 'Find the derivative of each function. Show your work.';
  const q = (x, i) => `<li><span class="wn">${i + 1}.</span><div class="wq">${K('\\displaystyle ' + (x.kind === 'd' ? 'f(x) = ' + x.qTex : x.qTex))}</div></li>`;
  const a = (x, i) => `<li><span class="wn">${i + 1}.</span><div class="wq">${K('\\displaystyle ' + (x.kind === 'd' ? 'f\'(x) = ' : '') + x.ansTex)}</div></li>`;
  const sol = (x, i) => {
    let rows = [], fin = '';
    try {
      if (x.kind === 'd') { const r = E.derivative(x.f, 1, {}), o = r.orders[0]; rows = o.rows; fin = o.lhs + ' = ' + o.resultTex; }
      else { rows = x.L.rows; }
    } catch (e) {}
    const st = window.CalcSteps && rows.length ? window.CalcSteps.stepsHtml(rows) : '';
    return `<div class="wsol"><h3><span class="wn">${i + 1}.</span>${K('\\displaystyle ' + (x.kind === 'd' ? 'f(x) = ' + x.qTex : x.qTex))}</h3>${st}<div class="wfin">Answer: ${K('\\displaystyle ' + (x.kind === 'd' ? fin : x.qTex + ' = ' + x.ansTex))}</div></div>`;
  };
  const blue = (x, i) => {
    let rows = [];
    try { rows = x.kind === 'd' ? E.derivative(x.f, 1, {}).orders[0].rows : x.L.rows; } catch (e) {}
    const lines = rows.map(r => r.aside ? r.aside : (r.rhs === null || r.rhs === undefined) ? r.lhs : (r.lhs ? r.lhs + ' = ' : '= ') + r.rhs).filter(Boolean);
    if (!lines.length) lines.push((x.kind === 'd' ? "f'(x) = " : '= ') + x.ansTex);
    return `<li><span class="wn">${i + 1}.</span><div class="wq">${K('\\displaystyle ' + (x.kind === 'd' ? 'f(x) = ' + x.qTex : x.qTex))}<div class="bsteps">${lines.map(t => '<div>' + K('\\displaystyle ' + t) + '</div>').join('')}</div></div></li>`;
  };
  $('wSheet').innerHTML = `<div class="wpage"><div class="wsh"><div><h2>${esc(W.title || 'Practice')}</h2><p>${inst}</p></div><div class="wname">Name: <span></span><br>Date: <span></span></div></div><ol class="wlist sp-${W.space}">${WS.map(q).join('')}</ol></div>`
    + (W.key === 'ans' ? `<div class="wpage wkey"><div class="wsh"><div><h2>${esc(W.title || 'Practice')}: Answer Key</h2><p>Answers in simplified form. Equivalent forms are also correct.</p></div></div><ol class="wlist sp-s">${WS.map(a).join('')}</ol></div>` : '')
    + (W.key === 'blue' ? `<div class="wpage wkey wblue"><div class="wsh"><div><h2>${esc(W.title || 'Practice')}: Solutions</h2><p>${inst.replace(' Show your work.', '')}</p></div><div class="wname">Name: <span></span><br>Date: <span></span></div></div><ol class="wlist sp-${W.space}">${WS.map(blue).join('')}</ol></div>` : '')
    + (W.key === 'full' ? `<div class="wpage wkey"><div class="wsh"><div><h2>${esc(W.title || 'Practice')}: Full Solutions</h2><p>Every step, with the rule used. Equivalent forms of the answers are also correct.</p></div></div>${WS.map(sol).join('')}</div>` : '');
  if (W.key === 'blue') requestAnimationFrame(fitBlue);
}
// Shrink a long line of working so it fits its column, on screen and on paper (a printed column is about 310 px wide).
function fitBlue() { document.querySelectorAll('#wSheet .bsteps>div').forEach(d => { d.style.fontSize = ''; const k = Math.min(d.clientWidth, 300) / d.scrollWidth; if (k < 1) d.style.fontSize = Math.max(0.5, k * 0.97) + 'em'; }); }
window.addEventListener('beforeprint', fitBlue); window.addEventListener('afterprint', () => requestAnimationFrame(fitBlue)); window.addEventListener('resize', () => { if (W.key === 'blue') fitBlue(); });
$('wNew').onclick = build;
$('wPrint').onclick = () => { document.body.classList.add('wsprint'); setTimeout(() => { window.print(); setTimeout(() => document.body.classList.remove('wsprint'), 400); }, 50); };
window.addEventListener('afterprint', () => document.body.classList.remove('wsprint'));
})();
