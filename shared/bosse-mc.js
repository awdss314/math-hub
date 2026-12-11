/* Bossé makers: shared helpers for turning a question into multiple choice and checking that its answer is consistent.
   Used by the Hub assignment maker and the test maker, and by the offline checks. */
(function (root) {
'use strict';

const near = (a, b, t) => Math.abs(a - b) <= (t == null ? 1e-9 : t);
// a fraction p/q equal to x (q up to 1000), or null
function ratOf(x) {
  for (let d = 1; d <= 1000; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) { const g = gcd(Math.abs(n), d); return [n / g, d / g]; } }
  return null;
}
function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a || 1; }
const withCommas = s => s.replace(/^(-?)(\d+)/, (_, sg, d) => sg + d.replace(/\B(?=(\d{3})+(?!\d))/g, ','));

// the ways a number can be written in the answer text
function forms(v) {
  const out = [];
  const r = ratOf(v);
  if (r && r[1] === 1) { const n = r[0]; out.push({ s: String(n), st: { k: 'int' } }); if (Math.abs(n) >= 1000) out.push({ s: withCommas(String(n)), st: { k: 'int', comma: 1 } }, { s: withCommas(String(n)).replace(/,/g, '\\,'), st: { k: 'int', comma: 2 } }); }
  if (r && r[1] > 1) {
    const [n, d] = r; out.push({ s: `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${d}}`, st: { k: 'frac' } }, { s: `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n)}}{${d}}`, st: { k: 'frac', df: 1 } }, { s: `\\frac{${n}}{${d}}`, st: { k: 'frac' } });
  }
  // multiples of pi: 2\pi, \frac{5\pi}{3}, -\frac{\pi}{4}
  const rp = Math.abs(v) > 1e-9 ? ratOf(v / Math.PI) : null;
  if (rp && rp[1] <= 12) { const t = piTeX(rp[0], rp[1]); out.push({ s: t, st: { k: 'pi' } }); }
  for (let k = 0; k <= 4; k++) {
    const s = v.toFixed(k); if (+s === 0 && Math.abs(v) > 1e-9) continue;
    out.push({ s, st: { k: 'dec', d: k } });
    if (Math.abs(v) >= 1000) out.push({ s: withCommas(s), st: { k: 'dec', d: k, comma: 1 } }, { s: withCommas(s).replace(/,/g, '\\,'), st: { k: 'dec', d: k, comma: 2 } });
    if (s.startsWith('-')) out.push({ s: '−' + s.slice(1), st: { k: 'dec', d: k, uni: 1 } });
  }
  // a negative number written after a binary minus: "2x - 4" holds -4
  if (v < 0) for (const f of out.slice()) if (!/^[-−]/.test(f.s) || f.st.k === 'frac' && !f.s.startsWith('-\\')) continue; else { const ab = f.s.replace(/^[-−]/, ''); out.push({ s: '- ' + ab, st: Object.assign({}, f.st, { bin: 1 }) }); }
  // longest first, so 12.35 is found before 12.3 or 12
  const seen = new Set(); return out.filter(f => !seen.has(f.s) && seen.add(f.s)).sort((a, b) => b.s.length - a.s.length);
}
// all places where number v is written in a (not inside an exponent or subscript)
function findAll(a, v) {
  const hits = [];
  for (const f of forms(v)) {
    let i = -1;
    while ((i = a.indexOf(f.s, i + 1)) >= 0) {
      const pre = a.slice(Math.max(0, i - 2), i), nx = a[i + f.s.length] || '', pv = a[i - 1] || '';
      if (/[\d.]/.test(pv) || /\d/.test(nx) || (nx === '.' && /\d/.test(a[i + f.s.length + 1] || ''))) continue;
      if (/[\^_]\{$/.test(pre) || /[\^_]$/.test(pv)) continue;
      if (f.st.k !== 'frac' && (pv === '-' || /-\s$/.test(pre)) && v >= 0) continue; // "-3" or "x - 3" does not show 3
      if (f.st.bin && !/[\w})\]]\s?$/.test(a.slice(Math.max(0, i - 3), i))) continue; // "- 4" only after a term
      if (f.st.k !== 'frac' && /\{$/.test(pre) && /\\frac\{|\\dfrac\{/.test(a.slice(Math.max(0, i - 8), i))) continue; // inside a fraction
      if (hits.some(h => i < h.i + h.len && h.i < i + f.s.length)) continue;
      hits.push({ i, len: f.s.length, st: f.st });
    }
  }
  return hits.sort((x, y) => x.i - y.i);
}
function piTeX(n, d) { const sg = n < 0 ? '-' : '', a = Math.abs(n), c = a === 1 ? '' : a; return d === 1 ? `${sg}${c}\\pi` : `${sg}\\frac{${c}\\pi}{${d}}`; }
// write w in the same style as the number it replaces
function fmt(w, st) {
  if (st.k === 'pi') { const r = ratOf(w / Math.PI); if (!r || r[1] > 12 || r[0] === 0) return null; return piTeX(r[0], r[1]); }
  if (!isFinite(w)) return null;
  if (st.k === 'int') { if (!near(w, Math.round(w), 1e-9)) return null; let s = String(Math.round(w)); if (st.comma) s = withCommas(s); if (st.comma === 2) s = s.replace(/,/g, '\\,'); return s; }
  if (st.k === 'frac') { const r = ratOf(w); if (!r) return null; if (r[1] === 1) return String(r[0]); return `${r[0] < 0 ? '-' : ''}\\${st.df ? 'd' : ''}frac{${Math.abs(r[0])}}{${r[1]}}`; }
  let s = w.toFixed(st.d); if (st.comma) s = withCommas(s); if (st.comma === 2) s = s.replace(/,/g, '\\,'); if (st.uni) s = s.replace('-', '−'); return s;
}
// coef: the number is a coefficient (a letter, a bracket or a function follows), so 1 and -1 are not written and 0 is not allowed
function fmtAny(w, st, coef) {
  if (coef && near(w, 0, 1e-12)) return null;
  const one = s => (coef && s === '1' ? '' : s);
  if (!st.bin) { const s = fmt(w, st); if (s == null) return null; return coef && s === '-1' ? '-' : one(s); }
  const s = fmt(Math.abs(w), Object.assign({}, st, { bin: 0 })); return s == null ? null : (w < 0 ? '- ' : '+ ') + one(s);
}
// is the checked value written in the answer?
function valueShown(a, v) { return findAll(a, v).length > 0; }
function consistent(qq) {
  const c = qq.c; if (!c) return true;
  const a = String(qq.a);
  if (c.t === 'num') return valueShown(a, c.v);
  if (c.t === 'nums' || c.t === 'set') return c.v.every(v => valueShown(a, v));
  if (c.t === 'mc') return c.k >= 0 && c.k < c.opts.length && new Set(c.opts).size === c.opts.length;
  return true;
}

// changed values that a student could reach by a common mistake
function wrongValues(v, st, rng, noNeg) {
  const L = [];
  const add = w => { if (isFinite(w) && !near(w, v, Math.max(1e-9, Math.abs(v) * 1e-6)) && !(noNeg && v > 0 && w <= 0)) L.push(w); };
  if (st.k === 'pi') { // angles stay in the same range as the answer
    [Math.PI - v, 2 * Math.PI - v, v + Math.PI, v / 2, v * 2, v - Math.PI, -v, v + Math.PI / 2].forEach(add);
    const inR = v > 0 && v <= 2 * Math.PI + 1e-9, K = inR ? L.filter(w => w > 1e-9 && w <= 2 * Math.PI + 1e-9) : L;
    const r0 = rng ? Math.floor(rng.f() * Math.min(3, K.length)) : 0; return K.slice(r0).concat(K.slice(0, r0)); }
  if (st.k === 'int') { if (v) add(-v); add(v + 1); add(v - 1); add(v * 2); if (v % 2 === 0) add(v / 2); add(v + 2); add(v - 2); add(v + 10); }
  else if (st.k === 'frac') { add(-v); if (v) add(1 / v); add(v * 2); add(v / 2); add(v + 1); add(v - 1); }
  else { if (v) add(-v); add(v * 2); add(v / 2); add(v * 1.1); add(v * 0.9); add(v * 1.25); if (v) add(1 / v); }
  // decimals: never so close that a rounding difference could land on a wrong choice
  if (st.k === 'dec') { const gap = Math.max(0.04 * Math.abs(v), 3 * Math.pow(10, -st.d)); for (let i = L.length - 1; i >= 0; i--) if (Math.abs(L[i] - v) < gap) L.splice(i, 1); }
  // the usual mistakes first, in a rotated order so the options vary
  if (!rng || !L.length) return L; const r0 = Math.floor(rng.f() * Math.min(4, L.length)); return L.slice(r0).concat(L.slice(0, r0));
}
const rngOf = seed => { let s = 0; for (const ch of String(seed)) s = (s * 31 + ch.charCodeAt(0)) >>> 0; const f = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; return { f, shuffle: a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } }; };

/* Multiple choice from any checked question.
   Returns { opts: [...], k } where each option is in the page's markup (⟪TeX⟫ for math), or null.
   The wrong options are the correct answer with one number changed by a common mistake. */
function toMC(qq, seed) {
  const c = qq.c, rng = rngOf(seed || 'x');
  if (!c || c.t === 'self') return null;
  if (c.t === 'mc') {
    let o = c.opts.map(x => (isTeX(x) ? `⟪${x}⟫` : escT(x)));
    let others = o.filter((_, i) => i !== c.k); rng.shuffle(others); others = others.slice(0, 3);
    return place([o[c.k], ...others], rng);
  }
  const a = String(qq.a), vals = c.v === undefined ? [] : (Array.isArray(c.v) ? c.v : [c.v]);
  if (!vals.length) return null;
  const spots = vals.map(v => findAll(a, v));
  if (spots.some(s => !s.length)) return generic(a, rng);
  // a measured quantity (with units, money, a percent or an angle) is not made negative
  const units = /\\text\{\s*[a-zA-Z]|\\\$|\$|\\%|%|\\circ|°/.test(a), wrong = new Set(), outs = [];
  const tryMake = (vi, w) => {
    const h = spots[vi][spots[vi].length - 1], coef = /^[a-zA-Z(\\]/.test(a.slice(h.i + h.len)) && !/^\\(text|,|;|quad|ne|le|ge|approx|pm|cdot|times|right|end|\\)/.test(a.slice(h.i + h.len)), s = fmtAny(w, h.st, coef); if (s == null) return;
    // a set must not end up with a repeated value
    if ((c.t === 'set') && vals.some((u, j) => j !== vi && near(u, w, 1e-6))) return;
    const txt = a.slice(0, h.i) + s + a.slice(h.i + h.len);
    if (txt === a || wrong.has(txt)) return;
    wrong.add(txt); outs.push(txt);
  };
  // spread the changes over the values (first wrong option changes value 1, the next value 2, ...)
  const order = vals.map((_, i) => i);
  for (let round = 0; round < 6 && outs.length < 3; round++) for (const vi of order) {
    if (outs.length >= 3) break;
    const h = spots[vi][spots[vi].length - 1], ws = wrongValues(vals[vi], h.st, rng, units);
    for (const w of ws.slice(round)) { const before = outs.length; tryMake(vi, w); if (outs.length > before) break; }
  }
  if (outs.length < 2) return null;
  return place([a, ...outs.slice(0, 3)], rng);
}
// when the values are not written as plain numbers (factored forms, multiples of pi, ±):
// change one coefficient in the math (never an exponent or a subscript)
function generic(a, rng) {
  const spots = []; const re = /\d+(\.\d+)?/g; let m;
  const math = []; a.replace(/⟪([\s\S]*?)⟫|⟦([\s\S]*?)⟧/g, (all, x, y, off) => { math.push([off, off + all.length]); return all; });
  while ((m = re.exec(a))) {
    const i = m.index, pv = a[i - 1] || '', pre = a.slice(Math.max(0, i - 2), i);
    if (!math.some(([s0, e0]) => i > s0 && i < e0)) continue;
    if (/[\^_]\{$/.test(pre) || /[\^_]$/.test(pv) || /[A-Za-z]/.test(pv) && pv !== 'x') continue;
    if (/\\(sqrt|frac|dfrac)\[?$/.test(a.slice(Math.max(0, i - 7), i)) && pv === '[') continue;
    spots.push({ i, len: m[0].length, v: +m[0], d: (m[1] || '.').length - 1 });
  }
  if (!spots.length) return null;
  const outs = new Set();
  for (let round = 0; round < 8 && outs.size < 3; round++) {
    for (const sp of rng.shuffle(spots.slice())) {
      if (outs.size >= 3) break;
      const cands = sp.d ? [sp.v * 2, sp.v / 2, sp.v + 1, sp.v * 1.1].map(w => w.toFixed(sp.d)) : [sp.v + 1, sp.v + 2, sp.v * 2, sp.v - 1].filter(w => w >= 0).map(String);
      const w = cands[(round + outs.size) % cands.length];
      if (w === a.substr(sp.i, sp.len) || (!sp.d && w === '0' && /[a-z(\\]/.test(a[sp.i + sp.len] || ''))) continue;
      const txt = a.slice(0, sp.i) + w + a.slice(sp.i + sp.len);
      if (txt !== a) outs.add(txt);
    }
  }
  if (outs.size < 2) return null;
  return place([a, ...[...outs].slice(0, 3)], rng);
}
// correct answer first in, staggered out
function place(list, rng) { const k = Math.floor(rng.f() * list.length); const o = list.slice(1); rng.shuffle(o); o.splice(k, 0, list[0]); return { opts: o, k }; }
// math (not words): TeX commands, exponents or subscripts, or only numbers, variables and operators
const isTeX = o => { o = String(o); if (/\\|^[\[(]|^x /.test(o) || /[\^_{}]/.test(o)) return true; const w = o.match(/[A-Za-z]{3,}/g) || []; return /[\dA-Za-z]/.test(o) && !/\b(or|and|at|is|to|of|in|on|by|no)\b/.test(o) && w.every(x => /^(sin|cos|tan|sec|csc|cot|log|ln|pi|sqrt)$/.test(x)); };
const escT = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

const api = { forms, findAll, fmt, consistent, valueShown, toMC, wrongValues, ratOf, rngOf, isTeX };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
root.BosseMC = api;
})(typeof window !== 'undefined' ? window : globalThis);
