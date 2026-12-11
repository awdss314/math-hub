/* Bossé MHF4U Worksheets: question bank.
   Every question is made from a template with random numbers, on the device. No internet, no cost.
   A question maker gets a seeded random source r and returns
   { q: question, a: final answer, s: [solution lines], c: answer check }.
   Math is written between ⟪ ⟫ (inline) or ⟦ ⟧ (on its own line) and drawn with KaTeX. */
(function (root) {
'use strict';

/* ---------- seeded random numbers ---------- */
function hashStr(s) { let h = 2166136261 >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; }
function RNG(seed) {
  let a = (typeof seed === 'string' ? hashStr(seed) : seed) >>> 0;
  const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = {
    f,
    i: (lo, hi) => lo + Math.floor(f() * (hi - lo + 1)),
    nz: (lo, hi) => { let v; do v = r.i(lo, hi); while (v === 0); return v; },
    pick: a => a[Math.floor(f() * a.length)],
    sign: () => (f() < 0.5 ? -1 : 1),
    shuffle: a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; },
    distinct: (n, lo, hi, avoid) => { const out = []; let g = 0; while (out.length < n && g++ < 500) { const v = r.i(lo, hi); if (!out.includes(v) && !(avoid || []).includes(v)) out.push(v); } return out; }
  };
  return r;
}

/* ---------- exact fractions ---------- */
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
class Q {
  constructor(n, d = 1) { if (n instanceof Q) { d = n.d; n = n.n; } if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); this.n = n / g; this.d = d / g; if (Object.is(this.n, -0)) this.n = 0; }
  static of(x) { return x instanceof Q ? x : new Q(x, 1); }
  add(b) { b = Q.of(b); return new Q(this.n * b.d + b.n * this.d, this.d * b.d); }
  sub(b) { b = Q.of(b); return new Q(this.n * b.d - b.n * this.d, this.d * b.d); }
  mul(b) { b = Q.of(b); return new Q(this.n * b.n, this.d * b.d); }
  div(b) { b = Q.of(b); return new Q(this.n * b.d, this.d * b.n); }
  neg() { return new Q(-this.n, this.d); }
  abs() { return new Q(Math.abs(this.n), this.d); }
  get v() { return this.n / this.d; }
  isInt() { return this.d === 1; }
  tex() { return this.d === 1 ? String(this.n) : (this.n < 0 ? '-' : '') + `\\frac{${Math.abs(this.n)}}{${this.d}}`; }
  ptex() { return this.n < 0 ? `(${this.tex()})` : this.tex(); } // in brackets when negative
}
const q = (n, d) => new Q(n, d);
const T = x => Q.of(x).tex();
const P = x => Q.of(x).ptex();

/* ---------- writing math ---------- */
// terms: [[coefficient, power], ...] in the order to show; v is the variable
function polyTeX(terms, v = 'x') {
  let s = '';
  for (const [c0, p] of terms) {
    const c = Q.of(c0); if (c.n === 0) continue;
    const first = s === '', neg = c.n < 0, m = c.abs();
    const cs = m.n === 1 && m.d === 1 && p > 0 ? '' : m.tex();
    const xs = p === 0 ? '' : p === 1 ? v : `${v}^{${p}}`;
    s += (first ? (neg ? '-' : '') : (neg ? ' - ' : ' + ')) + cs + xs;
  }
  return s || '0';
}
// coefficients high to low: [a_n, ..., a_0]
const coefTeX = (cs, v = 'x') => polyTeX(cs.map((c, i) => [c, cs.length - 1 - i]), v);
const evalC = (cs, x) => cs.reduce((acc, c) => acc.mul(x).add(c), q(0));
const mulC = (A, B) => { const out = Array(A.length + B.length - 1).fill(0).map(() => q(0)); A.forEach((a, i) => B.forEach((b, j) => { out[i + j] = out[i + j].add(Q.of(a).mul(b)); })); return out; };
const linF = (b, r) => { // factor (bx - r) as TeX, b > 0
  const bs = b === 1 ? 'x' : b + 'x';
  return r === 0 ? bs : `${bs} ${r > 0 ? '-' : '+'} ${Math.abs(r)}`;
};
const powF = (b, r, m) => { const f = linF(b, r); if (r === 0 && b === 1) return m > 1 ? `x^{${m}}` : 'x'; return m > 1 ? `(${f})^{${m}}` : `(${f})`; };
const lead = a => (a === 1 ? '' : a === -1 ? '-' : String(a));
const INF = '\\infty', NINF = '-\\infty';
function ebTeX(a, n) { // end behaviour of a polynomial with leading coefficient sign a and degree n
  const right = a > 0 ? INF : NINF, left = n % 2 === 0 ? right : (a > 0 ? NINF : INF);
  return `\\text{as } x \\to -\\infty,\\ y \\to ${left} \\text{ and as } x \\to \\infty,\\ y \\to ${right}`;
}
const ALL_EB = [[1, 2], [-1, 2], [1, 3], [-1, 3]].map(([a, n]) => ebTeX(a, n));
const ebDesc = (a, n) => `The degree is ${n % 2 === 0 ? 'even' : 'odd'} and the leading coefficient is ${a > 0 ? 'positive' : 'negative'}.`;
// intervals: [[lo, hi, loClosed, hiClosed], ...] with null for infinity
function ivTeX(list) {
  if (!list.length) return '\\varnothing';
  return 'x \\in ' + list.map(([lo, hi, lc, hc]) => (lo === null ? '(-\\infty' : (lc ? '[' : '(') + T(lo)) + ', ' + (hi === null ? '\\infty)' : T(hi) + (hc ? ']' : ')'))).join(' \\cup ');
}
const ivOnly = ([lo, hi, lc, hc]) => (lo === null ? '(-\\infty' : (lc ? '[' : '(') + T(lo)) + ', ' + (hi === null ? '\\infty)' : T(hi) + (hc ? ']' : ')'));
const m = t => '⟪' + t + '⟫';   // inline math
const D = t => '⟦' + t + '⟧';   // math on its own line
const dec = (x, p = 6) => { const s = (+x.toFixed(p)).toString(); return s.replace('-', '-'); };

// multiple choice: correct first, shuffled with r
function mc(r, right, wrong) {
  const seen = new Set([right]); const w = wrong.filter(o => !seen.has(o) && seen.add(o));
  const opts = r.shuffle([right, ...w]);
  return { t: 'mc', opts, k: opts.indexOf(right) };
}
const num = (v, tol) => ({ t: 'num', v: Q.of(v).v, tol });
const nums = (labels, vals, tol) => ({ t: 'nums', labels, v: vals.map(x => Q.of(x).v), tol });
const set = (label, vals) => ({ t: 'set', label, v: vals.map(x => Q.of(x).v) });

/* =====================================================================
   UNIT 1: POLYNOMIAL FUNCTIONS
   ===================================================================== */
const U1 = {};

/* ----- 1.1 Power Functions ----- */
U1['1.1'] = {
  e: [
    r => { const a = r.pick([-9, -7, -5, -4, -3, -2, 2, 3, 4, 5, 6, 8]), n = r.i(2, 7);
      return { q: `State the degree and the leading coefficient of ${m('y = ' + lead(a) + `x^{${n}}`)}.`,
        a: `Degree ${m(n)}, leading coefficient ${m(a)}`,
        s: [`The exponent of ${m('x')} is ${m(n)}, so the degree is ${m(n)}.`, `The coefficient of ${m(`x^{${n}}`)} is ${m(a)}, so the leading coefficient is ${m(a)}.`],
        c: nums(['Degree', 'Leading coefficient'], [n, a]) }; },
    r => { const a = r.nz(-6, 6), n = r.i(2, 7);
      return { q: `Which statement gives the end behaviour of ${m('y = ' + lead(a) + `x^{${n}}`)}?`,
        a: m(ebTeX(a, n)),
        s: [ebDesc(a, n), D(ebTeX(a, n))],
        c: mc(r, ebTeX(a, n), ALL_EB) }; },
    r => { const k = r.i(0, 5), a = r.nz(-8, 8), n = r.i(2, 6);
      const C = [
        [`y = ${lead(a)}x^{${n}}`, true, `It has the form ${m('y = ax^n')} with ${m('n = ' + n)}, a whole number.`],
        [`y = ${Math.abs(a) + 1}^{x}`, false, `The variable is in the exponent, so it is not of the form ${m('y = ax^n')}.`],
        [`y = ${lead(a)}x^{${n}} + ${r.i(1, 9)}`, false, `It has two terms. A power function has only one term, ${m('y = ax^n')}.`],
        [`y = \\frac{${Math.abs(a) + 1}}{x^{${n}}}`, false, `This is ${m(`y = ${Math.abs(a) + 1}x^{-${n}}`)}. The exponent is negative, not a whole number.`],
        [`y = ${lead(a)}x`, true, `It has the form ${m('y = ax^n')} with ${m('n = 1')}.`],
        [`y = \\sqrt{x}`, false, `This is ${m('y = x^{\\frac{1}{2}}')}. The exponent is not a whole number.`]
      ][k];
      return { q: `Is ${m(C[0])} a power function?`, a: C[1] ? 'Yes' : 'No', s: [C[2], C[1] ? 'Yes, it is a power function.' : 'No, it is not a power function.'], c: mc(r, C[1] ? 'Yes' : 'No', [C[1] ? 'No' : 'Yes']) }; }
  ],
  m: [
    r => { const a = r.nz(-7, 7), n = r.i(2, 7), even = n % 2 === 0;
      const rng = !even ? [null, null, 0, 0] : a > 0 ? [0, null, 1, 0] : [null, 0, 0, 1];
      const opts = ['(-\\infty, \\infty)', '[0, \\infty)', '(-\\infty, 0]', '(0, \\infty)'];
      const right = ivOnly(rng);
      return { q: `State the range of ${m('y = ' + lead(a) + `x^{${n}}`)} in interval notation.`,
        a: m('y \\in ' + right),
        s: [even ? `The degree is even, so the graph has a ${a > 0 ? 'minimum' : 'maximum'} value of ${m('0')} at the origin and opens ${a > 0 ? 'up' : 'down'}.` : 'The degree is odd, so the graph covers every y-value.', D('y \\in ' + right)],
        c: mc(r, right, opts) }; },
    r => { const a = r.nz(-7, 7), n = r.i(2, 7), even = n % 2 === 0;
      const right = even ? 'Line symmetry about the y-axis' : 'Point symmetry about the origin';
      return { q: `What kind of symmetry does the graph of ${m('y = ' + lead(a) + `x^{${n}}`)} have?`,
        a: right, s: [`The degree, ${m(n)}, is ${even ? 'even' : 'odd'}.`, even ? `Even-degree power functions have line symmetry about the y-axis.` : `Odd-degree power functions have point symmetry about the origin.`],
        c: mc(r, right, ['Line symmetry about the y-axis', 'Point symmetry about the origin', 'Both kinds of symmetry', 'No symmetry']) }; },
    r => { const a = r.pick([-5, -4, -3, -2, 2, 3, 4, 5]), n = r.i(2, 5), x = r.pick([-3, -2, -1, 2, 3]), y = a * Math.pow(x, n);
      return { q: `Evaluate ${m(`f(x) = ${a}x^{${n}}`)} at ${m('x = ' + x)}.`,
        a: m(`f(${x}) = ${y}`),
        s: [D(`f(${x}) = ${a}(${x})^{${n}}`), D(`= ${a}(${Math.pow(x, n)})`), D(`= ${y}`)],
        c: num(y) }; }
  ],
  h: [
    r => { const a = r.nz(-6, 6), n = r.i(2, 5), x = r.pick([-3, -2, 2, 3]), y = a * Math.pow(x, n);
      return { q: `The power function ${m(`y = ax^{${n}}`)} passes through the point ${m(`(${x}, ${y})`)}. Determine the value of ${m('a')}, then state the end behaviour.`,
        a: `${m('a = ' + a)}, so ${m('y = ' + lead(a) + `x^{${n}}`)}; ${m(ebTeX(a, n))}`,
        s: [D(`${y} = a(${x})^{${n}}`), D(`${y} = ${Math.pow(x, n)}a`), D(`a = ${a}`), ebDesc(a, n), D(ebTeX(a, n))],
        c: num(a) }; },
    r => { const a = r.pick([2, 3, 4, 5, -2, -3]), n = r.i(3, 7), y = a * Math.pow(2, n);
      return { q: `The power function ${m(`y = ${a}x^{n}`)} passes through ${m(`(2, ${y})`)}. Determine the degree ${m('n')}.`,
        a: m('n = ' + n),
        s: [D(`${y} = ${a}(2)^{n}`), D(`${y / a} = 2^{n}`), D(`2^{${n}} = 2^{n}`), D(`n = ${n}`)],
        c: num(n) }; },
    r => { const a = r.nz(-5, 5), n = r.i(2, 5), y2 = a * Math.pow(2, n);
      return { q: `A power function ${m('y = ax^{n}')} passes through ${m(`(1, ${a})`)} and ${m(`(2, ${y2})`)}. Determine ${m('a')} and ${m('n')}, and state the end behaviour.`,
        a: `${m(`a = ${a},\\ n = ${n}`)}; ${m(ebTeX(a, n))}`,
        s: [`Substitute ${m(`(1, ${a})`)}:`, D(`${a} = a(1)^{n}`), D(`a = ${a}`), `Substitute ${m(`(2, ${y2})`)}:`, D(`${y2} = ${a}(2)^{n}`), D(`${y2 / a} = 2^{n}`), D(`n = ${n}`), ebDesc(a, n), D(ebTeX(a, n))],
        c: nums(['a', 'n'], [a, n]) }; }
  ]
};

/* ----- 1.2 Characteristics of Polynomial Functions ----- */
function randPoly(r, n, lc) { const cs = [lc]; for (let i = 0; i < n; i++) cs.push(r.i(-9, 9)); return cs; }
function diffRows(ys) { const rows = [ys]; while (rows[rows.length - 1].length > 1) { const p = rows[rows.length - 1]; rows.push(p.slice(1).map((v, i) => v - p[i])); if (rows[rows.length - 1].every(v => v === rows[rows.length - 1][0]) && rows[rows.length - 1].length > 1) break; } return rows; }
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const ORD = ['', 'First', 'Second', 'Third', 'Fourth', 'Fifth'];
function tableHTML(xs, ys, xl = 'x', yl = 'y') {
  return `<table class="vt"><tr><th>${m(xl)}</th>${xs.map(x => `<td>${m(T(x))}</td>`).join('')}</tr><tr><th>${m(yl)}</th>${ys.map(y => `<td>${m(T(y))}</td>`).join('')}</tr></table>`;
}
function fdQuestion(r, n, lcPool) {
  const a = r.pick(lcPool), cs = randPoly(r, n, a), xs = []; for (let x = -3; x <= 3; x++) xs.push(x);
  const use = n <= 3 ? xs.slice(1) : xs; const ys = use.map(x => evalC(cs, x).v);
  const rows = diffRows(ys), d = rows[n][0];
  const s = [];
  for (let k = 1; k <= n; k++) s.push(`${ORD[k]} differences: ${m(rows[k].join(',\\ '))}`);
  s.push(`The ${ORD[n].toLowerCase()} differences are constant, so the degree is ${m(n)}.`);
  s.push(D(`a = \\frac{${d}}{${n}!}`)); s.push(D(`a = \\frac{${d}}{${fact(n)}}`)); s.push(D(`a = ${a}`));
  return { q: `The table shows values of a polynomial function. Use finite differences to determine the degree and the leading coefficient.${tableHTML(use, ys)}`,
    a: `Degree ${m(n)}, leading coefficient ${m(a)}`, s, c: nums(['Degree', 'Leading coefficient'], [n, a]) };
}
U1['1.2'] = {
  e: [
    r => { const n = r.i(2, 5), cs = randPoly(r, n, r.nz(-6, 6));
      return { q: `For ${m('f(x) = ' + coefTeX(cs))}, state the degree, the greatest number of turning points, and the greatest number of x-intercepts.`,
        a: `Degree ${m(n)}; at most ${m(n - 1)} turning points; at most ${m(n)} x-intercepts`,
        s: [`The highest power is ${m(`x^{${n}}`)}, so the degree is ${m(n)}.`, `A polynomial of degree ${m('n')} has at most ${m('n - 1')} turning points: ${m(`${n} - 1 = ${n - 1}`)}.`, `It has at most ${m('n')} x-intercepts: ${m(n)}.`],
        c: nums(['Degree', 'Turning points (max)', 'x-intercepts (max)'], [n, n - 1, n]) }; },
    r => { const n = r.i(2, 5), a = r.nz(-6, 6), cs = randPoly(r, n, a);
      return { q: `Which statement gives the end behaviour of ${m('f(x) = ' + coefTeX(cs))}?`,
        a: m(ebTeX(a, n)), s: [`The leading term is ${m(polyTeX([[a, n]]))}.`, ebDesc(a, n), D(ebTeX(a, n))],
        c: mc(r, ebTeX(a, n), ALL_EB) }; },
    r => { const n = r.i(2, 5), a = r.nz(-5, 5), d = a * fact(n);
      return { q: `A polynomial function of degree ${m(n)} has leading coefficient ${m(a)}. What is the value of its constant finite differences?`,
        a: m(String(d)), s: [`The constant differences are the ${ORD[n].toLowerCase()} differences.`, D(`\\text{constant difference} = a \\cdot n!`), D(`= ${P(a)}(${n}!)`), D(`= ${P(a)}(${fact(n)})`), D(`= ${d}`)],
        c: num(d) }; }
  ],
  m: [
    r => fdQuestion(r, r.pick([2, 3]), [-4, -3, -2, -1, 1, 2, 3, 4]),
    r => { const n = r.i(3, 5), a = r.nz(-6, 6), cs = randPoly(r, n, a);
      const terms = cs.map((c, i) => [c, n - i]).filter(t => t[0] !== 0); const sh = r.shuffle(terms); if (sh[0][1] === n) sh.push(sh.shift());
      return { q: `Which statement gives the end behaviour of ${m('f(x) = ' + polyTeX(sh))}?`,
        a: m(ebTeX(a, n)), s: [`The term with the highest power is ${m(polyTeX([[a, n]]))}, so the leading coefficient is ${m(a)} and the degree is ${m(n)}.`, ebDesc(a, n), D(ebTeX(a, n))],
        c: mc(r, ebTeX(a, n), ALL_EB) }; },
    r => { const n = r.i(2, 5), a = r.nz(-5, 5), d = a * fact(n);
      return { q: `A polynomial function has constant ${ORD[n].toLowerCase()} differences of ${m(d)}. State the degree and determine the leading coefficient.`,
        a: `Degree ${m(n)}, ${m('a = ' + a)}`, s: [`The ${ORD[n].toLowerCase()} differences are constant, so the degree is ${m(n)}.`, D(`a = \\frac{${d}}{${n}!}`), D(`a = \\frac{${d}}{${fact(n)}}`), D(`a = ${a}`)],
        c: nums(['Degree', 'Leading coefficient'], [n, a]) }; }
  ],
  h: [
    r => fdQuestion(r, 4, [-2, -1, 1, 2]),
    r => { const k = r.nz(-3, 3), fs = r.shuffle([[r.i(1, 3), r.nz(-6, 6)], [r.i(1, 3), r.nz(-6, 6)], [1, r.nz(-6, 6)]]);
      const n = 3, lc = k * fs.reduce((p, f) => p * f[0], 1), d = lc * 6;
      return { q: `For ${m(`f(x) = ${lead(k)}${fs.map(f => `(${linF(f[0], f[1])})`).join('')}`)}, state the degree and the value of the constant finite differences.`,
        a: `Degree ${m(3)}; constant third differences of ${m(d)}`,
        s: [`Multiplying the ${m('x')}-terms gives the leading term: ${m(`${P(k)}${fs.map(f => `(${f[0] === 1 ? 'x' : f[0] + 'x'})`).join('')}`)}`, D(`= ${polyTeX([[lc, 3]])}`), 'The degree is 3, so the third differences are constant.', D(`\\text{constant difference} = ${P(lc)}(3!)`), D(`= ${P(lc)}(6)`), D(`= ${d}`)],
        c: nums(['Degree', 'Constant difference'], [n, d]) }; },
    r => { const n = r.pick([3, 4]), a = r.nz(-3, 3), dlt = a * fact(n), b = r.nz(-5, 5);
      return { q: `A polynomial function ${m(`f(x) = ax^{${n}} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}x + c`)} has constant ${ORD[n].toLowerCase()} differences of ${m(dlt)} and ${m(`f(0) = ${r.i(-9, 9) || 4}`)}. Determine ${m('a')}.`,
        a: m('a = ' + a), s: [`The ${ORD[n].toLowerCase()} differences are constant, so ${m(`${dlt} = a \\cdot ${n}!`)}.`, D(`${dlt} = ${fact(n)}a`), D(`a = ${a}`)],
        c: num(a) }; }
  ]
};

/* ----- 1.3 Graphs of Polynomial Functions (factored form) ----- */
function factored(r, mults, maxLead, noZero) {
  const a = r.nz(-maxLead, maxLead), zs = r.distinct(mults.length, -5, 5, noZero ? [0] : []);
  const tex = `${lead(a)}${mults.map((k, i) => powF(1, zs[i], k)).join('')}`;
  let yint = q(a); mults.forEach((k, i) => { yint = yint.mul(Math.pow(-zs[i], k)); });
  const deg = mults.reduce((s, k) => s + k, 0);
  return { a, zs, mults, tex, yint, deg };
}
function signIntervals(a, zs, mults, want) { // want = +1 positive, -1 negative
  const pts = zs.map((z, i) => [z, mults[i]]).sort((u, v) => u[0] - v[0]);
  const deg = mults.reduce((s, k) => s + k, 0);
  let sg = a > 0 ? 1 : -1; // sign at +infinity
  const ivs = []; // from right to left
  for (let i = pts.length; i >= 0; i--) {
    const lo = i === 0 ? null : pts[i - 1][0], hi = i === pts.length ? null : pts[i][0];
    if (sg === want) ivs.unshift([lo, hi, 0, 0]);
    if (i > 0 && pts[i - 1][1] % 2 === 1) sg = -sg;
  }
  // merge touching intervals (a double zero inside)
  const out = []; for (const iv of ivs) { const last = out[out.length - 1]; if (last && last[1] !== null && iv[0] === last[1] && false) last[1] = iv[1]; else out.push(iv.slice()); }
  return out;
}
U1['1.3'] = {
  e: [
    r => { const F = factored(r, [1, 1, 1], 4);
      return { q: `Determine the zeros of ${m('f(x) = ' + F.tex)}.`, a: m('x = ' + F.zs.slice().sort((u, v) => u - v).join(',\\ ')),
        s: ['Set each factor equal to zero.', ...F.zs.flatMap(z => z === 0 ? [D('x = 0')] : [D(`${linF(1, z)} = 0`), D(`x = ${z}`)])],
        c: set('Zeros (separate with commas)', F.zs) }; },
    r => { const F = factored(r, [1, 1, 1], 4, true);
      return { q: `Determine the y-intercept of ${m('f(x) = ' + F.tex)}.`, a: m('y = ' + F.yint.tex()),
        s: [D(`f(0) = ${lead(F.a)}${F.zs.map(z => `(0 ${z > 0 ? '-' : '+'} ${Math.abs(z)})`).join('')}`), D(`= ${F.a === 1 ? '' : P(F.a)}${F.zs.map(z => `(${-z})`).join('')}`), D(`= ${F.yint.tex()}`)],
        c: num(F.yint) }; },
    r => { const F = factored(r, [1, 1, 1], 4);
      return { q: `For ${m('f(x) = ' + F.tex)}, state the degree and the end behaviour.`, a: `Degree ${m(3)}; ${m(ebTeX(F.a, 3))}`,
        s: [`There are three linear factors, so the degree is ${m(3)}. The leading coefficient is ${m(F.a)}.`, ebDesc(F.a, 3), D(ebTeX(F.a, 3))],
        c: mc(r, ebTeX(F.a, 3), ALL_EB) }; }
  ],
  m: [
    r => { const ms = r.shuffle([2, 1, r.pick([1, 2])]); const F = factored(r, ms, 3, true);
      return { q: `For ${m('f(x) = ' + F.tex)}, state the degree and the y-intercept.`, a: `Degree ${m(F.deg)}; y-intercept ${m(F.yint.tex())}`,
        s: [`Add the exponents of the factors: ${m(ms.join(' + ') + ' = ' + F.deg)}, so the degree is ${m(F.deg)}.`, D(`f(0) = ${F.a === 1 ? '' : P(F.a)}${F.zs.map((z, i) => `(${-z})${ms[i] > 1 ? '^{' + ms[i] + '}' : ''}`).join('')}`), D(`= ${F.yint.tex()}`)],
        c: nums(['Degree', 'y-intercept'], [F.deg, F.yint]) }; },
    r => { const k = r.pick([1, 2, 3]), F = factored(r, r.shuffle([k, r.pick([1, 2])]), 3); const i = F.mults.indexOf(k), z = F.zs[i];
      const O = ['The graph crosses the x-axis (like a line)', 'The graph touches the x-axis and turns back', 'The graph crosses the x-axis and flattens out there'];
      return { q: `For ${m('f(x) = ' + F.tex)}, describe the graph at the zero ${m('x = ' + z)}.`, a: O[k - 1],
        s: [`The factor ${m(powF(1, z, k))} has order ${m(k)}.`, k === 1 ? 'Order 1: the graph crosses the x-axis.' : k === 2 ? 'Order 2: the graph touches the x-axis and turns back (bounces).' : 'Order 3: the graph crosses the x-axis and flattens out near the zero.'],
        c: mc(r, O[k - 1], O) }; },
    r => { const F = factored(r, [1, 1, 1], 3), want = r.pick([1, -1]);
      const right = ivTeX(signIntervals(F.a, F.zs, F.mults, want)), other = ivTeX(signIntervals(F.a, F.zs, F.mults, -want));
      const flip = ivTeX(signIntervals(-F.a, F.zs.map(z => -z), F.mults, want));
      const zsrt = F.zs.slice().sort((u, v) => u - v), wrong2 = ivTeX([[zsrt[0], zsrt[2], 0, 0]]);
      return { q: `On which intervals is ${m('f(x) = ' + F.tex)} ${want > 0 ? 'positive' : 'negative'}?`, a: m(right),
        s: [`The zeros are ${m(zsrt.join(',\\ '))}, each of order 1, so the sign changes at each zero.`, ebDesc(F.a, 3) + ` As ${m('x \\to \\infty')}, ${m('f(x)')} is ${F.a > 0 ? 'positive' : 'negative'}; work leftward, switching sign at each zero.`, D(right)],
        c: mc(r, right, [other, flip, wrong2]) }; }
  ],
  h: [
    r => { const ms = r.shuffle([2, 1, 1].slice(0, r.pick([2, 3]))); const zs = r.distinct(ms.length, -4, 4); const a = r.pick([-3, -2, -1, 1, 2, 3, q(1, 2), q(-1, 2)].map(Q.of));
      let x0, prod; do { x0 = r.i(-3, 4); prod = zs.reduce((p, z, i) => p * Math.pow(x0 - z, ms[i]), 1); } while (!prod || zs.includes(x0) || Math.abs(prod) > 60);
      const y0 = a.mul(prod); const fx = ms.map((k, i) => powF(1, zs[i], k)).join('');
      return { q: `A polynomial function has ${zs.map((z, i) => `a zero at ${m('x = ' + z)}${ms[i] === 2 ? ' (order 2)' : ''}`).join(', ')}, and its graph passes through ${m(`(${x0}, ${y0.tex()})`)}. Determine the value of ${m('a')} in ${m('f(x) = a' + fx)}.`,
        a: `${m('a = ' + a.tex())}, so ${m('f(x) = ' + (a.isInt() ? lead(a.n) : a.tex()) + fx)}`,
        s: [D(`f(x) = a${fx}`), D(`${y0.tex()} = a${zs.map((z, i) => `(${x0 - z})${ms[i] > 1 ? '^{' + ms[i] + '}' : ''}`).join('')}`), D(`${y0.tex()} = ${prod}a`), D(`a = ${a.tex()}`)],
        c: num(a) }; },
    r => { const k = r.nz(-3, 3), f1 = [r.i(1, 3), r.nz(-5, 5)], f2 = [r.i(1, 2), r.nz(-5, 5)], m1 = r.pick([1, 2]), m2 = r.pick([2, 3]);
      const deg = 1 + m1 + m2, lc = k * Math.pow(f1[0], m1) * Math.pow(f2[0], m2);
      return { q: `For ${m(`f(x) = ${lead(k)}x${powF(f1[0], f1[1], m1)}${powF(f2[0], f2[1], m2)}`)}, state the degree, the leading coefficient and the end behaviour.`,
        a: `Degree ${m(deg)}; leading coefficient ${m(lc)}; ${m(ebTeX(lc, deg))}`,
        s: [`Degree: ${m(`1 + ${m1} + ${m2} = ${deg}`)}`, `Leading coefficient: ${m(`${P(k)}(${f1[0]})^{${m1}}(${f2[0]})^{${m2}}`)}`, D(`= ${lc}`), ebDesc(lc, deg), D(ebTeX(lc, deg))],
        c: nums(['Degree', 'Leading coefficient'], [deg, lc]) }; }
  ]
};

/* ----- 1.4 Symmetry in Polynomial Functions ----- */
function symPoly(r, kind) { // kind: 'even' | 'odd' | 'neither' | 'oddc' (odd powers plus a constant)
  const pows = kind === 'even' ? r.shuffle([6, 4, 2]).slice(0, 2).concat([0]) : kind === 'odd' ? r.shuffle([7, 5, 3, 1]).slice(0, 3) : kind === 'oddc' ? r.shuffle([5, 3, 1]).slice(0, 2).concat([0]) : [r.pick([4, 2]), r.pick([3, 1]), r.pick([5, 0])];
  pows.sort((a, b) => b - a);
  return pows.map(p => [r.nz(-9, 9), p]);
}
function symSol(terms) {
  const ft = terms.map(([c, p]) => [c * (p % 2 ? -1 : 1), p]);
  const even = terms.every(([c, p]) => p % 2 === 0), odd = terms.every(([c, p]) => p % 2 === 1);
  const sub = terms.map(([c, p]) => `${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 && p ? '' : Math.abs(c)}${p === 0 ? '' : p === 1 ? '(-x)' : `(-x)^{${p}}`}`).join(' ').replace(/^\+ /, '').replace(/^- /, '-');
  const s = [D(`f(-x) = ${sub}`), D(`f(-x) = ${polyTeX(ft)}`)];
  if (even) s.push(`${m('f(-x) = f(x)')}, so the function is even.`);
  else { s.push(D(`-f(x) = ${polyTeX(terms.map(([c, p]) => [-c, p]))}`)); s.push(odd ? `${m('f(-x) = -f(x)')}, so the function is odd.` : `${m('f(-x) \\ne f(x)')} and ${m('f(-x) \\ne -f(x)')}, so the function is neither even nor odd.`); }
  return { s, ans: even ? 'Even' : odd ? 'Odd' : 'Neither' };
}
U1['1.4'] = {
  e: [
    r => { const t = symPoly(r, r.pick(['even', 'odd', 'neither'])), S = symSol(t);
      return { q: `Determine algebraically whether ${m('f(x) = ' + polyTeX(t))} is even, odd or neither.`, a: S.ans, s: S.s, c: mc(r, S.ans, ['Even', 'Odd', 'Neither']) }; },
    r => { const odd = r.f() < 0.5, x = r.i(1, 6), y = r.nz(-12, 12);
      return { q: `${m('f')} is an ${odd ? 'odd' : 'even'} function and ${m(`f(${x}) = ${y}`)}. Determine ${m(`f(-${x})`)}.`, a: m(`f(-${x}) = ${odd ? -y : y}`),
        s: [odd ? `For an odd function, ${m('f(-x) = -f(x)')}.` : `For an even function, ${m('f(-x) = f(x)')}.`, ...(odd ? [D(`f(-${x}) = -(${y})`)] : []), D(`f(-${x}) = ${odd ? -y : y}`)], c: num(odd ? -y : y) }; }
  ],
  m: [
    r => { const t = symPoly(r, r.pick(['oddc', 'even', 'odd'])), S = symSol(t);
      return { q: `Determine algebraically whether ${m('f(x) = ' + polyTeX(t))} is even, odd or neither.`, a: S.ans, s: S.s, c: mc(r, S.ans, ['Even', 'Odd', 'Neither']) }; },
    r => { const kind = r.pick(['even', 'odd', 'oddc']), t = symPoly(r, kind), S = symSol(t);
      const A = { Even: 'Line symmetry about the y-axis', Odd: 'Point symmetry about the origin', Neither: 'Neither of these symmetries' }[S.ans];
      return { q: `What symmetry does the graph of ${m('f(x) = ' + polyTeX(t))} have?`, a: A, s: [...S.s, A + '.'], c: mc(r, A, ['Line symmetry about the y-axis', 'Point symmetry about the origin', 'Neither of these symmetries']) }; }
  ],
  h: [
    r => { const c = r.nz(-8, 8), b = r.nz(-7, 7), d = r.nz(-9, 9);
      return { q: `Determine the value of ${m('k')} so that ${m(`f(x) = ${polyTeX([[b, 4]])} + (k ${c < 0 ? '+' : '-'} ${Math.abs(c)})x^{3} ${d < 0 ? '-' : '+'} ${Math.abs(d)}x^{2} + 1`)} is an even function.`, a: m('k = ' + c),
        s: ['An even function has only even powers of x, so the coefficient of the odd power must be zero.', D(`k ${c < 0 ? '+' : '-'} ${Math.abs(c)} = 0`), D(`k = ${c}`)], c: num(c) }; },
    r => { const c = r.nz(-8, 8), b = r.nz(-7, 7), d = r.nz(-9, 9);
      return { q: `Determine the value of ${m('k')} so that ${m(`f(x) = ${polyTeX([[b, 5], [d, 3]])} + 2k ${c < 0 ? '+' : '-'} ${Math.abs(2 * c)}`)} is an odd function.`, a: m('k = ' + c),
        s: ['An odd function has only odd powers of x, so the constant term must be zero.', D(`2k ${c < 0 ? '+' : '-'} ${Math.abs(2 * c)} = 0`), D(`2k = ${2 * c}`), D(`k = ${c}`)], c: num(c) }; }
  ]
};

/* ----- 1.5 Transformations of Power Functions ----- */
function tfTeX(a, k, d, c, n) {
  const kv = Q.of(k), ks = kv.v === -1 ? '-' : kv.tex();
  const inner = ks + (d === 0 ? 'x' : `(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})`);
  const body = Q.of(k).v === 1 && d !== 0 ? `(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})^{${n}}` : Q.of(k).v === 1 ? `x^{${n}}` : `[${inner}]^{${n}}`;
  const av = Q.of(a); const as = av.v === 1 ? '' : av.v === -1 ? '-' : av.tex();
  return `y = ${as}${body}${c === 0 ? '' : (c > 0 ? ' + ' : ' - ') + Math.abs(c)}`;
}
U1['1.5'] = {
  e: [
    r => { const n = r.i(2, 5), d = r.nz(-6, 6), c = r.i(-8, 8);
      return { q: `The point ${m('(0, 0)')} is on ${m(`y = x^{${n}}`)}. To which point does it move on ${m(tfTeX(1, 1, d, c, n))}?`, a: m(`(${d}, ${c})`),
        s: [`Mapping rule: ${m('(x, y) \\to (x + d,\\ y + c)')}`, D(`(0, 0) \\to (0 ${d < 0 ? '-' : '+'} ${Math.abs(d)},\\ 0 ${c < 0 ? '-' : '+'} ${Math.abs(c)})`), D(`= (${d}, ${c})`)],
        c: nums(['x', 'y'], [d, c]) }; },
    r => { const n = r.i(2, 5), a = r.pick([-4, -3, -2, 2, 3, 4, 5]), c = r.i(-8, 8), p = r.pick([1, 2, -1]), y0 = Math.pow(p, n);
      return { q: `The point ${m(`(${p}, ${y0})`)} is on ${m(`y = x^{${n}}`)}. To which point does it move on ${m(tfTeX(a, 1, 0, c, n))}?`, a: m(`(${p}, ${a * y0 + c})`),
        s: [`Mapping rule: ${m(`(x, y) \\to (x,\\ ${a}y ${c < 0 ? '-' : '+'} ${Math.abs(c)})`)}`, D(`(${p}, ${y0}) \\to (${p},\\ ${a}(${y0}) ${c < 0 ? '-' : '+'} ${Math.abs(c)})`), D(`= (${p}, ${a * y0 + c})`)],
        c: nums(['x', 'y'], [p, a * y0 + c]) }; }
  ],
  m: [
    r => { const n = r.i(2, 4), a = r.pick([-3, -2, -1, 2, 3, q(1, 2)].map(Q.of)), k = r.pick([2, 3, -2, q(1, 2), q(1, 3)].map(Q.of)), d = r.nz(-5, 5), c = r.i(-6, 6), p = r.pick([1, 2, -1]), y0 = Math.pow(p, n);
      const X = q(p).div(k).add(d), Y = a.mul(y0).add(c);
      return { q: `Use a mapping rule to find the image of the point ${m(`(${p}, ${y0})`)} on ${m(`y = x^{${n}}`)} for ${m(tfTeX(a, k, d, c, n))}.`, a: m(`(${X.tex()}, ${Y.tex()})`),
        s: [`Mapping rule: ${m(`(x, y) \\to \\left(\\frac{x}{k} + d,\\ ay + c\\right)`)}`, D(`(x, y) \\to \\left(\\frac{x}{${k.tex()}} ${d < 0 ? '-' : '+'} ${Math.abs(d)},\\ ${a.v === 1 ? '' : a.v === -1 ? '-' : a.tex()}y ${c < 0 ? '-' : '+'} ${Math.abs(c)}\\right)`), D(`x' = \\frac{${p}}{${k.tex()}} ${d < 0 ? '-' : '+'} ${Math.abs(d)}`), D(`x' = ${X.tex()}`), D(`y' = ${a.ptex()}(${y0}) ${c < 0 ? '-' : '+'} ${Math.abs(c)}`), D(`y' = ${Y.tex()}`)],
        c: nums(['x', 'y'], [X, Y]) }; },
    r => { const n = r.pick([2, 4]), a = r.pick([-3, -2, -1, 2, 3, 4]), k = r.pick([1, 2, 3, -2]), d = r.nz(-5, 5), c = r.nz(-8, 8);
      const right = a > 0 ? ivOnly([c, null, 1, 0]) : ivOnly([null, c, 0, 1]);
      return { q: `State the range of ${m(tfTeX(a, k, d, c, n))}.`, a: m('y \\in ' + right),
        s: [`The degree is even and ${m('a = ' + a)} is ${a > 0 ? 'positive' : 'negative'}, so the graph opens ${a > 0 ? 'up' : 'down'} with a ${a > 0 ? 'minimum' : 'maximum'} at the vertex ${m(`(${d}, ${c})`)}.`, D('y \\in ' + right)],
        c: mc(r, right, [ivOnly([c, null, 1, 0]), ivOnly([null, c, 0, 1]), ivOnly([d, null, 1, 0]), '(-\\infty, \\infty)']) }; }
  ],
  h: [
    r => { const n = r.i(2, 5), a = r.pick([-4, -3, -2, 2, 3, 5]), k = r.pick([2, 3, q(1, 2), q(1, 3), -2, q(-1, 2)].map(Q.of)), d = r.nz(-6, 6), c = r.nz(-8, 8);
      const W = [];
      W.push(`a vertical stretch by a factor of ${m(Math.abs(a))}`); if (a < 0) W.push('a reflection in the x-axis');
      const kk = k.abs(); W.push(kk.v > 1 ? `a horizontal compression by a factor of ${m(q(1).div(kk).tex())}` : `a horizontal stretch by a factor of ${m(q(1).div(kk).tex())}`); if (k.v < 0) W.push('a reflection in the y-axis');
      W.push(`a translation ${m(Math.abs(d))} units ${d > 0 ? 'right' : 'left'} and ${m(Math.abs(c))} units ${c > 0 ? 'up' : 'down'}`);
      return { q: `The graph of ${m(`y = x^{${n}}`)} is transformed by ${W.slice(0, -1).join(', ')}, and ${W[W.length - 1]}. Determine ${m('a')}, ${m('k')}, ${m('d')} and ${m('c')} in ${m(`y = a[k(x - d)]^{${n}} + c`)}, and write the equation.`,
        a: `${m(`a = ${a},\\ k = ${k.tex()},\\ d = ${d},\\ c = ${c}`)}; ${m(tfTeX(a, k, d, c, n))}`,
        s: [`Vertical stretch by ${m(Math.abs(a))}${a < 0 ? ' and reflection in the x-axis' : ''}: ${m('a = ' + a)}`, `Horizontal ${kk.v > 1 ? 'compression' : 'stretch'} by ${m(q(1).div(kk).tex())}${k.v < 0 ? ' and reflection in the y-axis' : ''}: ${m('k = ' + k.tex())}`, `${m('d = ' + d)} and ${m('c = ' + c)}`, D(tfTeX(a, k, d, c, n))],
        c: nums(['a', 'k', 'd', 'c'], [a, k, d, c]) }; },
    r => { const n = r.i(2, 4), a = r.pick([-3, -2, 2, 3, 4]), k = r.pick([2, 3, -2, q(1, 2)].map(Q.of)), d = r.nz(-5, 5), c = r.i(-6, 6), p = r.pick([1, 2, -1, -2]), y0 = Math.pow(p, n);
      const X = q(p).div(k).add(d), Y = q(a * y0 + c);
      return { q: `The point ${m(`(${X.tex()}, ${Y.tex()})`)} is on the graph of ${m(tfTeX(a, k, d, c, n))}. Which point on ${m(`y = x^{${n}}`)} does it come from?`, a: m(`(${p}, ${y0})`),
        s: [`Undo the mapping rule ${m(`(x, y) \\to \\left(\\frac{x}{k} + d,\\ ay + c\\right)`)}.`, D(`x = ${k.ptex()}\\left(${X.tex()} ${d < 0 ? '+' : '-'} ${Math.abs(d)}\\right)`), D(`x = ${p}`), D(`y = \\frac{${Y.tex()} ${c < 0 ? '+' : '-'} ${Math.abs(c)}}{${a}}`), D(`y = ${y0}`)],
        c: nums(['x', 'y'], [p, y0]) }; }
  ]
};

/* ----- 1.6 Slopes of Secants (AROC) ----- */
function arocSol(fname, cs, x1, x2, v = 'x', unit = '') {
  const y1 = evalC(cs, x1), y2 = evalC(cs, x2), R = y2.sub(y1).div(q(x2).sub(x1));
  const sub = (x) => coefTeX(cs, v).replace(new RegExp(v, 'g'), `(${T(x)})`);
  return { R, s: [D(`${fname}(${T(x1)}) = ${sub(x1)}`), D(`= ${y1.tex()}`), D(`${fname}(${T(x2)}) = ${sub(x2)}`), D(`= ${y2.tex()}`), D(`\\text{AROC} = \\frac{${fname}(${T(x2)}) - ${fname}(${T(x1)})}{${T(x2)} - ${P(x1)}}`), D(`= \\frac{${y2.tex()} - ${y1.ptex()}}{${q(x2).sub(x1).tex()}}`), D(`= ${R.tex()}${unit}`)] };
}
U1['1.6'] = {
  e: [
    r => { const cs = [r.nz(-4, 4), r.i(-8, 8), r.i(-9, 9)], x1 = r.i(-4, 2), x2 = x1 + r.i(1, 5); const S = arocSol('f', cs, x1, x2);
      return { q: `Determine the average rate of change (AROC) of ${m('f(x) = ' + coefTeX(cs))} from ${m('x = ' + x1)} to ${m('x = ' + x2)}.`, a: m('\\text{AROC} = ' + S.R.tex()), s: S.s, c: num(S.R) }; },
    r => { const cs = [r.nz(-3, 3), r.i(-6, 6), r.i(-9, 9)], xs = [0, 1, 2, 3, 4, 5], ys = xs.map(x => evalC(cs, x).v); const [i1, i2] = r.distinct(2, 0, 5).sort((u, v) => u - v);
      const R = q(ys[i2] - ys[i1], xs[i2] - xs[i1]);
      return { q: `Use the table to determine the average rate of change from ${m('x = ' + xs[i1])} to ${m('x = ' + xs[i2])}.${tableHTML(xs, ys)}`, a: m('\\text{AROC} = ' + R.tex()),
        s: [D(`\\text{AROC} = \\frac{\\Delta y}{\\Delta x}`), D(`= \\frac{${ys[i2]} - ${ys[i1] < 0 ? '(' + ys[i1] + ')' : ys[i1]}}{${xs[i2]} - ${xs[i1]}}`), D(`= \\frac{${ys[i2] - ys[i1]}}{${xs[i2] - xs[i1]}}`), D(`= ${R.tex()}`)], c: num(R) }; }
  ],
  m: [
    r => { const cs = [r.nz(-2, 2), r.i(-5, 5), r.i(-8, 8), r.i(-9, 9)], x1 = r.i(-3, 1), x2 = x1 + r.i(1, 4); const S = arocSol('f', cs, x1, x2);
      return { q: `Determine the average rate of change of ${m('f(x) = ' + coefTeX(cs))} on the interval ${m(`[${x1}, ${x2}]`)}.`, a: m('\\text{AROC} = ' + S.R.tex()), s: S.s, c: num(S.R) }; },
    r => { const v = r.i(15, 30), h0 = r.i(2, 40), t1 = r.i(0, 2), t2 = t1 + r.i(1, 2), cs = [-5, v, h0]; const S = arocSol('h', cs, t1, t2, 't', '\\text{ m/s}');
      return { q: `A ball is thrown upward. Its height, in metres, after ${m('t')} seconds is ${m('h(t) = ' + coefTeX(cs, 't'))}. Determine the average rate of change of height from ${m('t = ' + t1)} s to ${m('t = ' + t2)} s. What does it represent?`,
        a: `${m('\\text{AROC} = ' + S.R.tex() + '\\text{ m/s}')}, the average velocity of the ball over that time`, s: [...S.s, `The ball's average velocity from ${t1} s to ${t2} s is ${m(S.R.tex() + '\\text{ m/s}')}.`], c: num(S.R) }; }
  ],
  h: [
    r => { const a = r.nz(-3, 3), c = r.nz(-9, 9), x1 = r.i(-3, 1), x2 = x1 + r.i(2, 4), k = r.nz(-8, 8), R = a * (x1 + x2) + k, A = a * (x2 * x2 - x1 * x1), kt = x => (x === 0 ? '' : ` ${x < 0 ? '-' : '+'} ${Math.abs(x) === 1 ? '' : Math.abs(x)}k`);
      return { q: `For ${m(`f(x) = ${polyTeX([[a, 2]])} + kx ${c < 0 ? '-' : '+'} ${Math.abs(c)}`)}, the average rate of change from ${m('x = ' + x1)} to ${m('x = ' + x2)} is ${m(R)}. Determine ${m('k')}.`, a: m('k = ' + k),
        s: [D(`f(${x1}) = ${a * x1 * x1 + c}${kt(x1)}`), D(`f(${x2}) = ${a * x2 * x2 + c}${kt(x2)}`), D(`\\frac{f(${x2}) - f(${x1})}{${x2} - ${P(x1)}} = ${R}`), D(`\\frac{${A ? A + ' + ' : ''}${x2 - x1}k}{${x2 - x1}} = ${R}`), D(`${A ? A + ' + ' : ''}${x2 - x1}k = ${R * (x2 - x1)}`), D(`${x2 - x1}k = ${R * (x2 - x1) - a * (x2 * x2 - x1 * x1)}`), D(`k = ${k}`)],
        c: num(k) }; },
    r => { const cs = [r.pick([1, 2]), r.i(-9, -3), r.i(5, 20), r.i(100, 400)], t1 = r.i(0, 2), t2 = t1 + r.i(3, 6); const S = arocSol('P', cs, t1, t2, 't', '\\text{ people per year}');
      return { q: `The population of a town, in people, is modelled by ${m('P(t) = ' + coefTeX(cs, 't'))}, where ${m('t')} is the number of years after 2020. Determine the average rate of change of the population from ${m(2020 + t1)} to ${m(2020 + t2)}.`,
        a: m(S.R.tex() + '\\text{ people per year}'), s: S.s, c: num(S.R) }; }
  ]
};

/* ----- 1.7 Slopes of Tangents (IROC) ----- */
const dC = cs => cs.slice(0, -1).map((c, i) => Q.of(c).mul(cs.length - 1 - i)); // derivative coefficients (used only to check the estimate)
function irocSol(fname, cs, a, v = 'x', unit = '') {
  const h = 0.001, x2 = a + h, y1 = evalC(cs, a).v, y2 = cs.reduce((acc, c) => acc * x2 + Q.of(c).v, 0), est = (y2 - y1) / h, exact = evalC(dC(cs), a);
  const r2 = Math.round(est * 100) / 100;
  return { exact, est: r2, s: [`Use a point very close to ${m(`${v} = ${a}`)}.`, D(`${v}_1 = ${a}`), D(`${v}_2 = ${dec(x2, 3)}`), D(`${fname}(${a}) = ${dec(y1)}`), D(`${fname}(${dec(x2, 3)}) = ${dec(y2)}`), D(`\\text{IROC} \\approx \\frac{${fname}(${dec(x2, 3)}) - ${fname}(${a})}{${dec(x2, 3)} - ${P(a)}}`), D(`\\approx \\frac{${dec(y2 - y1)}}{0.001}`), D(`\\approx ${dec(r2, 2)}${unit}`), `So the instantaneous rate of change is about ${m(exact.tex() + unit)}.`] };
}
U1['1.7'] = {
  e: [
    r => { const cs = [r.nz(-4, 4), r.i(-8, 8), r.i(-9, 9)], a = r.i(-3, 4), S = irocSol('f', cs, a);
      return { q: `Estimate the instantaneous rate of change (IROC) of ${m('f(x) = ' + coefTeX(cs))} at ${m('x = ' + a)}.`, a: m('\\text{IROC} \\approx ' + S.exact.tex()), s: S.s, c: num(S.exact, 0.05) }; },
    r => { const cs = [r.nz(-3, 3), r.i(-6, 6), r.i(-9, 9)], a = r.i(-3, 3), S = irocSol('f', cs, a);
      return { q: `Estimate the slope of the tangent to ${m('f(x) = ' + coefTeX(cs))} at the point where ${m('x = ' + a)}.`, a: m('\\text{slope} \\approx ' + S.exact.tex()), s: S.s, c: num(S.exact, 0.05) }; }
  ],
  m: [
    r => { const cs = [r.nz(-2, 2), r.i(-4, 4), r.i(-6, 6), r.i(-9, 9)], a = r.i(-2, 3), S = irocSol('f', cs, a);
      return { q: `Estimate the instantaneous rate of change of ${m('f(x) = ' + coefTeX(cs))} at ${m('x = ' + a)}.`, a: m('\\text{IROC} \\approx ' + S.exact.tex()), s: S.s, c: num(S.exact, 0.05) }; },
    r => { const v = r.i(15, 30), h0 = r.i(2, 40), t = r.i(1, 3), cs = [-5, v, h0], S = irocSol('h', cs, t, 't', '\\text{ m/s}');
      return { q: `The height of a ball, in metres, after ${m('t')} seconds is ${m('h(t) = ' + coefTeX(cs, 't'))}. Estimate the instantaneous rate of change of height at ${m('t = ' + t)} s and explain what it means.`,
        a: `${m('\\text{IROC} \\approx ' + S.exact.tex() + '\\text{ m/s}')}; at ${t} s the ball is ${S.exact.v > 0 ? 'rising' : S.exact.v < 0 ? 'falling' : 'momentarily stopped'} at about ${m(S.exact.abs().tex())} m/s`, s: [...S.s, S.exact.v > 0 ? 'Positive: the ball is rising.' : S.exact.v < 0 ? 'Negative: the ball is falling.' : 'Zero: the ball is at its highest point.'], c: num(S.exact, 0.05) }; }
  ],
  h: [
    r => { const tv = r.i(1, 4), v = 10 * tv, h0 = r.i(1, 30), cs = [-5, v, h0], hmax = evalC(cs, tv);
      return { q: `The height of a ball, in metres, after ${m('t')} seconds is ${m('h(t) = ' + coefTeX(cs, 't'))}. At what time is the instantaneous rate of change of height equal to zero? What is the height of the ball then?`,
        a: `${m('t = ' + tv + '\\text{ s}')}; ${m('h = ' + hmax.tex() + '\\text{ m}')} (the maximum height)`,
        s: ['The IROC is zero at the vertex, where the ball stops rising and starts falling.', D(`t = \\frac{-b}{2a}`), D(`= \\frac{-${v}}{2(-5)}`), D(`= ${tv}`), D(`h(${tv}) = ${coefTeX(cs, 't').replace(/t/g, `(${tv})`)}`), D(`= ${hmax.tex()}`)],
        c: nums(['t (s)', 'height (m)'], [tv, hmax]) }; },
    r => { const cs = [r.nz(-2, 2), r.i(-4, 4), r.i(-6, 6), r.i(-9, 9)], a1 = r.i(-2, 0), a2 = r.i(1, 3), S1 = irocSol('f', cs, a1), S2 = irocSol('f', cs, a2);
      return { q: `For ${m('f(x) = ' + coefTeX(cs))}, estimate the instantaneous rate of change at ${m('x = ' + a1)} and at ${m('x = ' + a2)}. At which point is the graph steeper?`,
        a: `${m(`\\text{IROC at } x = ${a1} \\approx ${S1.exact.tex()}`)}; ${m(`\\text{IROC at } x = ${a2} \\approx ${S2.exact.tex()}`)}; steeper at ${m('x = ' + (Math.abs(S1.exact.v) >= Math.abs(S2.exact.v) ? a1 : a2))}`,
        s: [`At ${m('x = ' + a1)}:`, ...S1.s, `At ${m('x = ' + a2)}:`, ...S2.s, `The graph is steeper where the IROC has the greater size (absolute value).`],
        c: nums([`IROC at x = ${a1}`, `IROC at x = ${a2}`], [S1.exact, S2.exact], 0.05) }; }
  ]
};


/* ---------- shared helpers for the other units ---------- */
const W = fn => { fn.ws = true; return fn; }; // worksheet only (not auto-checked in Practice)
const self = () => ({ t: 'self' });
const DESMOS = '<b>Use Desmos.</b> ';
// substitute a value into a polynomial written with coefTeX
const subTeX = (cs, x, v = 'x') => { const xs = `(${T(x)})`; return cs.map((c, i) => [Q.of(c), cs.length - 1 - i]).filter(([c]) => c.n !== 0).map(([c, p], i) => { const neg = c.n < 0, mg = c.abs(); const cf = mg.n === 1 && mg.d === 1 && p > 0 ? '' : mg.tex(); return (i === 0 ? (neg ? '-' : '') : (neg ? ' - ' : ' + ')) + cf + (p === 0 ? '' : p === 1 ? xs : `${xs}^{${p}}`); }).join(''); };
function synth(cs, r) { r = Q.of(r); const out = [Q.of(cs[0])], prods = []; for (let i = 1; i < cs.length; i++) { const pr = out[i - 1].mul(r); prods.push(pr); out.push(Q.of(cs[i]).add(pr)); } return { q: out.slice(0, -1), R: out[out.length - 1], prods }; }
function synthTeX(cs, r) {
  const S = synth(cs, r), n = cs.length;
  return `\\begin{array}{r|${'r'.repeat(n)}} ${T(r)} & ${cs.map(c => T(c)).join(' & ')} \\\\ & & ${S.prods.map(c => T(c)).join(' & ')} \\\\ \\hline & ${S.q.map(c => T(c)).join(' & ')} & ${T(S.R)} \\end{array}`;
}
// linear factor for a rational root p/q: (qx - p)
const rootFactor = r => { r = Q.of(r); return r.n === 0 ? 'x' : `(${r.d === 1 ? '' : r.d}x ${r.n > 0 ? '-' : '+'} ${Math.abs(r.n)})`; };
const fromRoots = (rs, a = 1) => rs.reduce((acc, r) => { r = Q.of(r); return mulC(acc, [q(r.d), q(-r.n)]); }, [Q.of(a)]);
const toInt = cs => cs.map(c => Q.of(c));
function polyRoots(cs, lo = -60, hi = 60) {
  const f = x => cs.reduce((a, c) => a * x + Q.of(c).v, 0), out = []; const st = 0.005;
  let x0 = lo, f0 = f(x0);
  for (let x = lo + st; x <= hi; x += st) { const f1 = f(x); if (Math.abs(f1) < 1e-12) { out.push(x); } else if (f0 * f1 < 0) { let a = x - st, b = x; for (let k = 0; k < 60; k++) { const mdd = (a + b) / 2; if (f(a) * f(mdd) <= 0) b = mdd; else a = mdd; } out.push((a + b) / 2); } x0 = x; f0 = f1; }
  return out.filter((v, i) => i === 0 || Math.abs(v - out[i - 1]) > 1e-6);
}
const dec2 = x => (Math.round(x * 100) / 100).toFixed(2).replace(/^-0\.00$/, '0.00');
// simplest radical form of sqrt(n): [outside, inside]
function sqrtS(n) { let o = 1, i = n; for (let k = Math.floor(Math.sqrt(n)); k > 1; k--) if (i % (k * k) === 0) { o *= k; i /= k * k; } return [o, i]; }
// quadratic formula steps for ax^2 + bx + c = 0 (a, b, c integers); returns {s, roots, tex}
function quadFormula(a, b, c, v = 'x') {
  const Dd = b * b - 4 * a * c, s = [D(`${v} = \\frac{-b \\pm \\sqrt{b^{2} - 4ac}}{2a}`), D(`${v} = \\frac{${-b} \\pm \\sqrt{${P(b)}^{2} - 4(${a})(${c})}}{2(${a})}`), D(`${v} = \\frac{${-b} \\pm \\sqrt{${Dd}}}{${2 * a}}`)];
  if (Dd < 0) { s.push('The value under the square root is negative, so there are no real roots.'); return { s, roots: [], tex: [] }; }
  const [o, i] = sqrtS(Dd); const r1 = (-b - Math.sqrt(Dd)) / (2 * a), r2 = (-b + Math.sqrt(Dd)) / (2 * a);
  if (i === 1) { const A = q(-b - o, 2 * a), B = q(-b + o, 2 * a); s.push(D(`${v} = ${A.tex()} \\text{ or } ${v} = ${B.tex()}`)); return { s, roots: [A.v, B.v], tex: [A.tex(), B.tex()] }; }
  const g = gcd(gcd(Math.abs(b), o), Math.abs(2 * a)); const rad = (o / g === 1 ? '' : o / g) + `\\sqrt{${i}}`, den = 2 * a / g, nb = -b / g;
  const tex = den === 1 ? `${nb} \\pm ${rad}` : `\\frac{${nb} \\pm ${rad}}{${den}}`;
  if (o > 1 || g > 1) s.push(D(`${v} = ${tex}`));
  s.push(D(`${v} \\approx ${dec2(Math.min(r1, r2))} \\text{ or } ${v} \\approx ${dec2(Math.max(r1, r2))}`));
  return { s, roots: [r1, r2], tex: [tex] };
}
// interval chart: factors [{tex, f: x => value}], cuts sorted numbers, holes = cut values to leave open
function chartHTML(factors, cuts, label = 'f(x)', excl = []) {
  const pts = [-Infinity, ...cuts, Infinity], rows = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const lo = pts[i], hi = pts[i + 1], t = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2;
    const sg = factors.map(f => Math.sign(f.f(t))); const prod = sg.reduce((a, b) => a * b, 1);
    rows.push({ lo, hi, sg, prod });
  }
  const ivt = (lo, hi) => '⟪' + (lo === -Infinity ? '(-\\infty' : '(' + Q.of(lo.toFixed ? fracOf(lo) : lo).tex()) + ', ' + (hi === Infinity ? '\\infty)' : fracOf(hi).tex() + ')') + '⟫';
  const html = `<table class="vt chart"><tr><th>Interval</th>${factors.map(f => `<th>⟪${f.tex}⟫</th>`).join('')}<th>⟪${label}⟫</th></tr>${rows.map(r => `<tr><td>${ivt(r.lo, r.hi)}</td>${r.sg.map(x => `<td>${x > 0 ? '+' : '−'}</td>`).join('')}<td><b>${r.prod > 0 ? '+' : '−'}</b></td></tr>`).join('')}</table>`;
  return { html, rows };
}
function fracOf(x) { for (let d = 1; d <= 12; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return q(n, d); } return q(Math.round(x * 100), 100); }
// solution intervals from chart rows: want +1 or -1, closed = include zeros, open = list of cut values never included
function chartSolution(rows, want, closed, never = []) {
  const ivs = rows.filter(r => r.prod === want).map(r => [r.lo === -Infinity ? null : fracOf(r.lo), r.hi === Infinity ? null : fracOf(r.hi), closed && r.lo !== -Infinity && !never.some(v => Math.abs(v - r.lo) < 1e-9) ? 1 : 0, closed && r.hi !== Infinity && !never.some(v => Math.abs(v - r.hi) < 1e-9) ? 1 : 0]);
  // merge pieces that meet at an included point
  const out = []; for (const iv of ivs) { const l = out[out.length - 1]; if (l && l[1] !== null && iv[0] !== null && l[1].v === iv[0].v && l[3] && iv[2]) { l[1] = iv[1]; l[3] = iv[3]; } else out.push(iv.slice()); }
  return out;
}
// radicals c*sqrt(s): {c: Q, s}
const RAD = (c, s = 1) => { const [o, i] = sqrtS(s); return { c: Q.of(c).mul(o), s: i }; };
const radMul = (a, b) => RAD(a.c.mul(b.c), a.s * b.s);
const radInv = a => RAD(q(1).div(a.c.mul(a.s)), a.s);
const radV = a => a.c.v * Math.sqrt(a.s);
function radTeX(a) { if (a.c.n === 0) return '0'; if (a.s === 1) return a.c.tex(); const n = Math.abs(a.c.n), sg = a.c.n < 0 ? '-' : ''; const top = (n === 1 ? '' : n) + `\\sqrt{${a.s}}`; return sg + (a.c.d === 1 ? top : `\\frac{${top}}{${a.c.d}}`); }
function radSumTeX(terms) { // sum of radicals over a common denominator
  const G = {}; for (const t of terms) G[t.s] = G[t.s] ? G[t.s].add(t.c) : t.c;
  const L = Object.keys(G).map(k => ({ c: G[k], s: +k })).filter(t => t.c.n !== 0).sort((a, b) => a.s - b.s); if (!L.length) return '0'; if (L.length === 1) return radTeX(L[0]);
  const den = L.reduce((d, t) => d * t.c.d / gcd(d, t.c.d), 1);
  const parts = L.map((t, i) => { const n = t.c.n * den / t.c.d, an = Math.abs(n); const body = t.s === 1 ? String(an) : (an === 1 ? '' : an) + `\\sqrt{${t.s}}`; return (i === 0 ? (n < 0 ? '-' : '') : (n < 0 ? ' - ' : ' + ')) + body; }).join('');
  return den === 1 ? parts : `\\frac{${parts}}{${den}}`;
}
// angles n*pi/12
const angTeX = n => { if (n === 0) return '0'; const f = q(n, 12); const a = Math.abs(f.n); const sg = f.n < 0 ? '-' : ''; const top = (a === 1 ? '' : a) + '\\pi'; return sg + (f.d === 1 ? top : `\\frac{${top}}{${f.d}}`); };
// exact trig of n*pi/12 for n a multiple of 2 or 3
function trig12(n) {
  const a = ((n % 24) + 24) % 24, r = a % 12, ref = r <= 6 ? r : 12 - r;
  const base = { 0: [RAD(0), RAD(1)], 2: [RAD(q(1, 2)), RAD(q(1, 2), 3)], 3: [RAD(q(1, 2), 2), RAD(q(1, 2), 2)], 4: [RAD(q(1, 2), 3), RAD(q(1, 2))], 6: [RAD(1), RAD(0)] }[ref];
  const ang = a * Math.PI / 12, sg = v => (Math.abs(v) < 1e-9 ? 1 : Math.sign(v));
  return { sin: { c: base[0].c.mul(sg(Math.sin(ang))), s: base[0].s }, cos: { c: base[1].c.mul(sg(Math.cos(ang))), s: base[1].s } };
}
function trigAll(n) { const { sin, cos } = trig12(n); const div = (a, b) => (b.c.n === 0 ? null : radMul(a, radInv(b))); const inv = a => (a.c.n === 0 ? null : radInv(a)); return { sin, cos, tan: div(sin, cos), csc: inv(sin), sec: inv(cos), cot: div(cos, sin) }; }
// T-chart for identity proofs: ls and rs are arrays of TeX lines
function tchart(ls, rs, end) {
  const col = a => a.map((t, i) => `<div>⟪${i === 0 ? '' : '= '}${t}⟫</div>`).join('');
  return `<table class="vt tch"><tr><th>Left Side</th><th>Right Side</th></tr><tr><td>${col(ls)}</td><td>${col(rs)}</td></tr></table>${end || '⟪\\therefore \\text{ LS} = \\text{RS}⟫'}`;
}

/* ---------- course outline ---------- */
const COURSE = {
  code: 'MHF4U', name: 'Advanced Functions',
  units: [
    { id: '1', name: 'Polynomial Functions', lessons: [
      ['1.1', 'Power Functions'], ['1.2', 'Characteristics of Polynomial Functions'], ['1.3', 'Graphs of Polynomial Functions'],
      ['1.4', 'Symmetry in Polynomial Functions'], ['1.5', 'Transformations of Power Functions'], ['1.6', 'Slopes of Secants (AROC)'], ['1.7', 'Slopes of Tangents (IROC)']] },
    { id: '2', name: 'Polynomial Equations and Inequalities', lessons: [] },
    { id: '3', name: 'Rational Functions and Equations', lessons: [] },
    { id: '4', name: 'Trigonometry', lessons: [] },
    { id: '5', name: 'Trigonometric Functions and Equations', lessons: [] },
    { id: '6', label: '6-7', name: 'Logarithmic and Exponential Functions', lessons: [] },
    { id: '8', name: 'Combinations of Functions', lessons: [] }
  ]
};
const BANK = Object.assign({}, U1);

/* ---------- make a question ---------- */
const LV = ['e', 'm', 'h'];
// worksheet seed + lesson + level + number decide the question, so the same ID always rebuilds the same worksheet
function make(seed, lesson, lvl, idx, practice) {
  let L = BANK[lesson][lvl]; if (practice) { const f = L.filter(fn => !fn.ws); if (f.length) L = f; }
  const order = RNG(`${seed}|${lesson}|${lvl}|order`).shuffle(L.map((_, i) => i));
  return run(L[order[idx % L.length]], `${seed}|${lesson}|${lvl}|${idx}`, lesson, lvl, idx, order[idx % L.length]);
}
function run(maker, key, lesson, lvl, idx, type) {
  for (let tries = 0; tries < 80; tries++) {
    try { const out = maker(RNG(`${key}|${tries}`)); if (out && !/NaN|undefined|Infinity/.test(out.q + out.a)) return Object.assign(out, { lesson, lvl, n: idx + 1, type }); } catch (e) { if (tries === 79) throw e; }
  }
  throw new Error('Could not make a question for ' + lesson);
}
// practice: a question of one particular type (index among the practice question types of that level)
function practiceTypes(lesson, lvl) { const L = BANK[lesson][lvl], f = L.filter(fn => !fn.ws); return (f.length ? f : L).length; }
function makeType(seed, lesson, lvl, type, practice = true) {
  let L = BANK[lesson][lvl]; if (practice) { const f = L.filter(fn => !fn.ws); if (f.length) L = f; }
  type = ((type % L.length) + L.length) % L.length;
  return run(L[type], `${seed}|${lesson}|${lvl}|t${type}`, lesson, lvl, 0, type);
}

root.MHF4U = { RNG, Q, COURSE, BANK, LV, make, makeType, practiceTypes, hashStr,
  H: { Q, q, T, P, m, D, gcd, polyTeX, coefTeX, evalC, mulC, linF, powF, lead, ebTeX, ivTeX, ivOnly, mc, num, nums, set, tableHTML, fact, INF, NINF, dec, ALL_EB, ebDesc,
       W, self, DESMOS, subTeX, synth, synthTeX, rootFactor, fromRoots, polyRoots, dec2, sqrtS, quadFormula, chartHTML, chartSolution, fracOf, RAD, radMul, radInv, radV, radTeX, radSumTeX, angTeX, trig12, trigAll, tchart } };
})(typeof window !== 'undefined' ? window : globalThis);
