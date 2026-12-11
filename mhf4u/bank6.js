/* Unit 6-7: Logarithmic and Exponential Functions (no e) */
(function () {
'use strict';
const M = (typeof window !== 'undefined' ? window : globalThis).MHF4U, H = M.H;
const { Q, q, T, P, m, D, mc, num, nums, set, W, DESMOS, dec2 } = H;
const lg = b => (b === 10 ? '\\log' : `\\log_{${b}}`);
const pw = (b, n) => Q.of(b).v ** n;
const BASES = [2, 3, 4, 5, 10];
const money = v => '\\$' + v.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

const U = {};
/* 6.1 Logarithms */
U['6.1'] = {
  e: [
    r => { const b = r.pick(BASES), n = r.i(b === 10 ? -3 : -2, b >= 5 ? 4 : 6), Mv = q(1).mul(n >= 0 ? b ** n : 1).div(n < 0 ? b ** -n : 1);
      return { q: `Evaluate ${m(`${lg(b)} ${Mv.tex()}`)}.`, a: m(n), s: [`Write ${m(Mv.tex())} as a power of ${m(b)}:`, D(`${Mv.tex()} = ${b}^{${n}}`), D(`${lg(b)} ${Mv.tex()} = ${n}`)], c: num(n) }; },
    r => { const b = r.pick([2, 3, 5, 7, 10]), n = r.i(-2, 4), Mv = n >= 0 ? q(b ** n) : q(1, b ** -n); const right = `${lg(b)} ${Mv.tex()} = ${n}`;
      return { q: `Rewrite ${m(`${b}^{${n}} = ${Mv.tex()}`)} in logarithmic form.`, a: m(right), s: [`${m('b^{y} = x')} is the same as ${m('\\log_{b} x = y')}.`, D(right)], c: mc(r, right, [`${lg(b)} ${n} = ${Mv.tex()}`, `\\log_{${Mv.tex()}} ${b} = ${n}`, `${lg(b)} ${b} = ${Mv.tex()}`]) }; }
  ],
  m: [
    r => { const b = r.pick([2, 3, 4, 5, 10]), p = r.i(1, 5), k = r.pick([2, 3]), neg = r.f() < 0.4; const val = q(neg ? -p : p, k);
      const ex = neg ? `\\frac{1}{\\sqrt${k === 2 ? '' : `[${k}]`}{${b}^{${p}}}}` : `\\sqrt${k === 2 ? '' : `[${k}]`}{${b}^{${p}}}`;
      return { q: `Evaluate ${m(`${lg(b)} ${ex}`)}.`, a: m(val.tex()), s: [D(`${ex} = ${b}^{${val.tex()}}`), D(`${lg(b)} ${ex} = ${val.tex()}`)], c: num(val) }; },
    r => { const b = r.pick([2, 3, 4, 5, 10]), n = r.i(-2, 4), x = n >= 0 ? q(b ** n) : q(1, b ** -n);
      return { q: `Solve ${m(`${lg(b)} x = ${n}`)}.`, a: m('x = ' + x.tex()), s: [D(`x = ${b}^{${n}}`), D(`x = ${x.tex()}`)], c: num(x) }; }
  ],
  h: [
    r => { const x = r.pick([2, 3, 4, 5, 6]), n = r.pick([2, 3, 4]), Mv = x ** n; if (Mv > 1500) return null;
      return { q: `Solve ${m(`\\log_{x} ${Mv} = ${n}`)}.`, a: m('x = ' + x), s: [D(`x^{${n}} = ${Mv}`), D(`x = \\sqrt[${n}]{${Mv}}`.replace('\\sqrt[2]', '\\sqrt')), D(`x = ${x}`)], c: num(x) }; },
    r => { const c = r.pick([2, 3]), p = r.i(2, 3), qq = r.i(1, 7); if (qq % p === 0) return null; const b = c ** p, Mv = c ** qq, val = q(qq, p);
      return { q: `Evaluate ${m(`\\log_{${b}} ${Mv}`)}.`, a: m(val.tex()), s: [`Write both as powers of ${m(c)}: ${m(`${b} = ${c}^{${p}}`)} and ${m(`${Mv} = ${c}^{${qq}}`)}.`, D(`(${c}^{${p}})^{y} = ${c}^{${qq}}`), D(`${p}y = ${qq}`), D(`y = ${val.tex()}`)], c: num(val) }; }
  ]
};

/* 6.2 Power Law of Logarithms */
U['6.2'] = {
  e: [
    r => { const c = r.pick([2, 3, 5, 10]), p = r.i(1, 3), k = r.i(2, 5), b = c, base = c ** p;
      return { q: `Evaluate ${m(`${lg(b)} ${base}^{${k}}`)}.`, a: m(String(p * k)), s: [D(`${lg(b)} ${base}^{${k}} = ${k}${lg(b)} ${base}`), D(`= ${k}(${p})`), D(`= ${p * k}`)], c: num(p * k) }; }
  ],
  m: [
    r => { const b = r.pick([2, 3, 1.5, 1.08, 1.12, 5]), A = r.i(3, 200); const t = Math.log10(A) / Math.log10(b);
      return { q: `Solve ${m(`${A} = ${b}^{t}`)} for ${m('t')}, to two decimal places.`, a: m(`t \\approx ${dec2(t)}`), s: [D(`\\log ${A} = \\log ${b}^{t}`), D(`\\log ${A} = t\\log ${b}`), D(`t = \\frac{\\log ${A}}{\\log ${b}}`), D(`t \\approx ${dec2(t)}`)], c: num(t, 0.006) }; },
    r => { const c = r.pick([2, 3, 5]), p = r.i(1, 5), k = r.pick([2, 3, 4]); if (p % k === 0) return null; const val = q(p, k);
      return { q: `Evaluate ${m(`\\log_{${c}} \\sqrt${k === 2 ? '' : `[${k}]`}{${c ** p}}`)}.`, a: m(val.tex()), s: [D(`\\sqrt${k === 2 ? '' : `[${k}]`}{${c ** p}} = ${c}^{\\frac{${p}}{${k}}}`), D(`\\log_{${c}} ${c}^{\\frac{${p}}{${k}}} = \\frac{${p}}{${k}}\\log_{${c}} ${c}`), D(`= ${val.tex()}`)], c: num(val) }; }
  ],
  h: [
    r => { const a = r.pick([20, 50, 100, 250, 400]), b = r.pick([1.03, 1.05, 1.06, 1.08, 1.1]), k = r.i(2, 5) * a, t = Math.log10(k / a) / Math.log10(b);
      return { q: `Solve ${m(`${k} = ${a}(${b})^{t}`)} for ${m('t')}, to two decimal places.`, a: m(`t \\approx ${dec2(t)}`), s: [D(`${k / a} = ${b}^{t}`), D(`\\log ${k / a} = t\\log ${b}`), D(`t = \\frac{\\log ${k / a}}{\\log ${b}}`), D(`t \\approx ${dec2(t)}`)], c: num(t, 0.006) }; }
  ]
};

/* 6.3 Equivalent Exponential Expressions */
const POWS = { 2: [4, 8, 16, 32], 3: [9, 27, 81], 5: [25, 125] };
const lg2 = (c, b) => Math.round(Math.log(b) / Math.log(c));
U['6.3'] = {
  e: [
    r => { const c = r.pick([2, 3, 5]), b = r.pick(POWS[c]), n = r.i(2, 6), p = lg2(c, b);
      return { q: `Write ${m(`${b}^{${n}}`)} as a power of ${m(c)}.`, a: m(`${c}^{${p * n}}`), s: [D(`${b}^{${n}} = (${c}^{${p}})^{${n}}`), D(`= ${c}^{${p * n}}`)], c: num(p * n) }; }
  ],
  m: [
    r => { const c = r.pick([2, 3]), [b1, b2] = r.shuffle(POWS[c]).slice(0, 2), a = r.i(1, 5), k = r.i(1, 4), j = r.i(1, 4); const e1 = a, e2 = lg2(c, b1) * k, e3 = lg2(c, b2) * j, tot = e1 + e2 - e3;
      return { q: `Write ${m(`\\frac{${c}^{${a}} \\times ${b1}^{${k}}}{${b2}^{${j}}}`)} as a single power of ${m(c)}.`, a: m(`${c}^{${tot}}`), s: [D(`= \\frac{${c}^{${e1}} \\times ${c}^{${e2}}}{${c}^{${e3}}}`), D(`= ${c}^{${e1} + ${e2} - ${e3}}`), D(`= ${c}^{${tot}}`)], c: num(tot) }; }
  ],
  h: [
    r => { const c = r.pick([2, 3]), [b1, b2] = r.shuffle(POWS[c]).slice(0, 2), p1 = lg2(c, b1), p2 = lg2(c, b2), a = r.nz(-4, 4), b = r.nz(-4, 4); if (p1 === p2) return null; const X = q(p2 * b - p1 * a, p1 - p2);
      return { q: `Solve ${m(`${b1}^{x ${a > 0 ? '+' : '-'} ${Math.abs(a)}} = ${b2}^{x ${b > 0 ? '+' : '-'} ${Math.abs(b)}}`)}.`, a: m('x = ' + X.tex()),
        s: [D(`(${c}^{${p1}})^{x ${a > 0 ? '+' : '-'} ${Math.abs(a)}} = (${c}^{${p2}})^{x ${b > 0 ? '+' : '-'} ${Math.abs(b)}}`), D(`${p1}(x ${a > 0 ? '+' : '-'} ${Math.abs(a)}) = ${p2}(x ${b > 0 ? '+' : '-'} ${Math.abs(b)})`), D(`${p1}x ${p1 * a > 0 ? '+' : '-'} ${Math.abs(p1 * a)} = ${p2}x ${p2 * b > 0 ? '+' : '-'} ${Math.abs(p2 * b)}`), D(`${p1 - p2}x = ${p2 * b - p1 * a}`), D(`x = ${X.tex()}`)], c: num(X) }; }
  ]
};

/* 6.4 Techniques for Exponential Equations */
U['6.4'] = {
  e: [
    r => { const b = r.pick([1.04, 1.05, 1.06, 1.09, 1.12]), A = r.pick([2, 3, 4, 5]), t = Math.log10(A) / Math.log10(b);
      return { q: `Solve ${m(`${A} = ${b}^{t}`)}. Round to two decimal places.`, a: m(`t \\approx ${dec2(t)}`), s: [D(`\\log ${A} = t\\log ${b}`), D(`t = \\frac{\\log ${A}}{\\log ${b}}`), D(`t \\approx ${dec2(t)}`)], c: num(t, 0.006) }; }
  ],
  m: [
    r => { const b = r.pick([1.05, 1.09, 1.3, 2, 3]), A = r.pick([4, 6, 10, 0.4, 20]), s = r.nz(-3, 3); const t = Math.log10(A) / Math.log10(b) - s;
      return { q: `Solve ${m(`${A} = ${b}^{t ${s > 0 ? '+' : '-'} ${Math.abs(s)}}`)}. Round to two decimal places.`, a: m(`t \\approx ${dec2(t)}`), s: [D(`\\log ${A} = (t ${s > 0 ? '+' : '-'} ${Math.abs(s)})\\log ${b}`), D(`t ${s > 0 ? '+' : '-'} ${Math.abs(s)} = \\frac{\\log ${A}}{\\log ${b}}`), D(`t ${s > 0 ? '+' : '-'} ${Math.abs(s)} \\approx ${(Math.log10(A) / Math.log10(b)).toFixed(4)}`), D(`t \\approx ${dec2(t)}`)], c: num(t, 0.006) }; }
  ],
  h: [
    r => { const b = r.pick([2, 3]), s = r.pick([1, 2, 3]), x = r.i(0, 4), N = b ** x * (b ** s - 1);
      return { q: `Solve ${m(`${b}^{x + ${s}} - ${b}^{x} = ${N}`)}.`, a: m('x = ' + x), s: ['Factor out the common power:', D(`${b}^{x}(${b}^{${s}} - 1) = ${N}`), D(`${b}^{x}(${b ** s - 1}) = ${N}`), D(`${b}^{x} = ${N / (b ** s - 1)}`), D(`x = ${x}`)], c: num(x) }; },
    r => { const b = r.pick([2, 3]), [x1, x2] = r.distinct(2, 0, 3), p = b ** x1, qv = b ** x2;
      return { q: `Solve ${m(`${b}^{2x} - ${p + qv}(${b}^{x}) + ${p * qv} = 0`)}.`, a: m(`x = ${Math.min(x1, x2)} \\text{ or } x = ${Math.max(x1, x2)}`),
        s: [`Let ${m(`k = ${b}^{x}`)}:`, D(`k^{2} - ${p + qv}k + ${p * qv} = 0`), D(`(k - ${p})(k - ${qv}) = 0`), D(`${b}^{x} = ${p} \\text{ or } ${b}^{x} = ${qv}`), D(`x = ${x1} \\text{ or } x = ${x2}`)], c: set('Solutions', [x1, x2]) }; }
  ]
};

/* 6.5 Log Laws */
const pairsTo = (b, n, r) => { const T0 = b ** n; const divs = []; for (let d = 2; d < T0; d++) if (T0 % d === 0 && d % b !== 0 && (T0 / d) % b !== 0) divs.push(d); return divs.length ? r.pick(divs) : null; };
U['6.5'] = {
  e: [
    r => { const b = r.pick([2, 3, 4, 6, 10]), n = r.i(2, 4); if (b ** n > 2000) return null; let a = pairsTo(b, n, r); if (!a) { a = b; } const c = b ** n / a;
      return { q: `Evaluate ${m(`${lg(b)} ${a} + ${lg(b)} ${c}`)}.`, a: m(String(n)), s: [D(`${lg(b)} ${a} + ${lg(b)} ${c} = ${lg(b)}(${a} \\times ${c})`), D(`= ${lg(b)} ${b ** n}`), D(`= ${n}`)], c: num(n) }; },
    r => { const b = r.pick([2, 3, 5, 10]), n = r.i(1, 4), c = r.i(2, 9), a = c * b ** n;
      return { q: `Evaluate ${m(`${lg(b)} ${a} - ${lg(b)} ${c}`)}.`, a: m(String(n)), s: [D(`${lg(b)} ${a} - ${lg(b)} ${c} = ${lg(b)} \\frac{${a}}{${c}}`), D(`= ${lg(b)} ${b ** n}`), D(`= ${n}`)], c: num(n) }; }
  ],
  m: [
    r => { const [x, y, n] = r.pick([[5, 4, 2], [2, 25, 2], [4, 625, 4], [2, 250, 3], [5, 8, 3], [3, 1000 / 27, 0]]); if (!n) return null;
      return { q: `Evaluate ${m(`2\\log ${x} + \\log ${y}`)}.`, a: m(String(n)), s: [D(`2\\log ${x} + \\log ${y} = \\log ${x}^{2} + \\log ${y}`), D(`= \\log(${x * x} \\times ${y})`), D(`= \\log ${x * x * y}`), D(`= ${n}`)], c: num(n) }; },
    r => { const b = r.pick([2, 3, 6]), n = r.i(2, 4); const T0 = b ** n; const a = pairsTo(b, n, r); if (!a) return null; const rest = T0 / a; const d2 = [...Array(rest).keys()].slice(2).filter(d => rest % d === 0 && d < rest); if (!d2.length) return null; const c = r.pick(d2), e = rest / c;
      return { q: `Evaluate ${m(`${lg(b)} ${a} + ${lg(b)} ${c} + ${lg(b)} ${e}`)}.`, a: m(String(n)), s: [D(`= ${lg(b)}(${a} \\times ${c} \\times ${e})`), D(`= ${lg(b)} ${T0}`), D(`= ${n}`)], c: num(n) }; }
  ],
  h: [
    r => { const a = r.i(2, 5), b = r.i(2, 4), c = r.i(2, 5); const right = `\\log\\frac{x^{${a}}y^{${b}}}{z^{${c}}}`;
      return { q: `Write ${m(`${a}\\log x + ${b}\\log y - ${c}\\log z`)} as a single logarithm. State the restrictions.`, a: `${m(right)}, ${m('x > 0,\\ y > 0,\\ z > 0')}`, s: [D(`= \\log x^{${a}} + \\log y^{${b}} - \\log z^{${c}}`), D(`= ${right}`), `Restrictions: ${m('x > 0,\\ y > 0,\\ z > 0')}`], c: mc(r, right, [`\\log(x^{${a}} + y^{${b}} - z^{${c}})`, `\\log\\frac{${a}x \\cdot ${b}y}{${c}z}`, `\\log(x^{${a}}y^{${b}}z^{${c}})`]) }; }
  ]
};

/* 6.6 Solving Log Equations */
const PAIRS10 = [[5, 2, 1], [10, 1, 1], [20, 5, 2], [25, 4, 2], [50, 2, 2], [100, 1, 2], [4, 25, 2]];
U['6.6'] = {
  e: [
    r => { const b = r.pick([2, 3, 4, 5, 10]), n = r.i(1, b === 10 ? 3 : 4), a = r.nz(-9, 9), x = b ** n + a;
      return { q: `Solve ${m(`${lg(b)}(x ${a > 0 ? '-' : '+'} ${Math.abs(a)}) = ${n}`)}.`, a: m('x = ' + x), s: [D(`x ${a > 0 ? '-' : '+'} ${Math.abs(a)} = ${b}^{${n}}`), D(`x ${a > 0 ? '-' : '+'} ${Math.abs(a)} = ${b ** n}`), D(`x = ${x}`)], c: num(x) }; }
  ],
  m: [
    r => { const [p, qq, n] = r.pick(PAIRS10); const a = p - qq; if (a <= 0) return null; // x(x - a) = 10^n, roots p and -qq
      return { q: `Solve ${m(`\\log x + \\log(x - ${a}) = ${n}`)}. Reject any extraneous roots.`, a: m('x = ' + p),
        s: [D(`\\log[x(x - ${a})] = ${n}`), D(`x(x - ${a}) = ${10 ** n}`), D(`x^{2} - ${a}x - ${10 ** n} = 0`), D(`(x - ${p})(x + ${qq}) = 0`), D(`x = ${p} \\text{ or } x = ${-qq}`), `${m('x = ' + -qq)} makes ${m('\\log x')} undefined, so reject it. The solution is ${m('x = ' + p)}.`], c: num(p) }; },
    r => { const k = r.pick([2, 3, 4, 5, 10]), c = r.i(1, 9), X = c + r.i(1, 5); const a = k * (X - c) - X; if (a === 0) return null; // (x + a)/(x - c) = k  (base k, n = 1)
      return { q: `Solve ${m(`${lg(k)}(x ${a > 0 ? '+' : '-'} ${Math.abs(a)}) = 1 + ${lg(k)}(x - ${c})`)}.`, a: m('x = ' + X),
        s: [D(`${lg(k)}(x ${a > 0 ? '+' : '-'} ${Math.abs(a)}) - ${lg(k)}(x - ${c}) = 1`), D(`${lg(k)}\\frac{x ${a > 0 ? '+' : '-'} ${Math.abs(a)}}{x - ${c}} = 1`), D(`\\frac{x ${a > 0 ? '+' : '-'} ${Math.abs(a)}}{x - ${c}} = ${k}`), D(`x ${a > 0 ? '+' : '-'} ${Math.abs(a)} = ${k}x - ${k * c}`), D(`${k * c + a} = ${k - 1}x`), D(`x = ${X}`), `Check: both logarithms are defined at ${m('x = ' + X)}.`], c: num(X) }; }
  ],
  h: [
    r => { const n = r.pick([3, 4, 5, 6]), T0 = 2 ** n; const fs = []; for (let d = 1; d <= T0; d++) if (T0 % d === 0) fs.push(d); const d = r.pick(fs.filter(v => v > 1)), e = T0 / d; // (x + a)(x - c) = 2^n with x + a = d, x - c = e
      const X = r.i(e + 1, e + 6), c = X - e, a = d - X; if (c <= 0 || a === -c) return null;
      const s2 = a + (-c), p0 = -a * c - T0; const roots = [X, -a + (-c) - X + 0].map(v => v); // other root
      const other = (-(a - c)) - X; if (other === 0) return null;
      return { q: `Solve ${m(`\\log_{2}(x ${a >= 0 ? '+' : '-'} ${Math.abs(a)}) + \\log_{2}(x - ${c}) = ${n}`)}. Reject any extraneous roots.`.replace('x + 0', 'x'), a: m('x = ' + X),
        s: [D(`\\log_{2}[(x ${a >= 0 ? '+' : '-'} ${Math.abs(a)})(x - ${c})] = ${n}`.replace('(x + 0)', 'x')), D(`(x ${a >= 0 ? '+' : '-'} ${Math.abs(a)})(x - ${c}) = ${T0}`.replace('(x + 0)', 'x')), D(`${H.coefTeX([1, a - c, -a * c - T0])} = 0`), D(`(x - ${X})(x ${other > 0 ? '-' : '+'} ${Math.abs(other)}) = 0`), D(`x = ${X} \\text{ or } x = ${other}`), `${m('x = ' + other)} makes ${m(`\\log_{2}(x - ${c})`)} undefined, so reject it.`], c: num(X) }; }
  ]
};

/* 6.7 Modelling with Exponentials */
U['6.7'] = {
  e: [
    r => { const Pv = r.pick([500, 1000, 2500, 4000, 8000]), rate = r.pick([3, 4, 5, 6, 8]), per = r.pick([[1, 'annually'], [2, 'semi-annually'], [4, 'quarterly'], [12, 'monthly']]), t = r.i(2, 10); const i = rate / 100 / per[0], n = per[0] * t, A = Pv * (1 + i) ** n;
      return { q: `${money(Pv).replace('\\$', '$')} is invested at ${rate}% per year, compounded ${per[1]}. Determine its value after ${t} years.`, a: m(`A \\approx ${money(A)}`), s: [D(`A = P(1 + i)^{n}`), D(`i = \\frac{${rate / 100}}{${per[0]}}`), D(`n = ${per[0]}(${t})`), D(`A = ${Pv}\\left(1 + ${+(i).toFixed(6)}\\right)^{${n}}`), D(`\\approx ${money(A)}`)], c: num(A, 0.01) }; }
  ],
  m: [
    r => { const rate = r.pick([3, 4, 5, 6, 8]), per = r.pick([[12, 'monthly'], [4, 'quarterly'], [1, 'annually']]); const i = rate / 100 / per[0], n = Math.log10(2) / Math.log10(1 + i), yrs = n / per[0];
      return { q: `How long will it take an investment to double at ${rate}% per year, compounded ${per[1]}? Give the answer in years, to two decimal places.`, a: m(`\\approx ${dec2(yrs)}\\text{ years}`), s: [D(`2P = P(1 + ${+i.toFixed(6)})^{n}`), D(`2 = ${+(1 + i).toFixed(6)}^{n}`), D(`n = \\frac{\\log 2}{\\log ${+(1 + i).toFixed(6)}}`), D(`n \\approx ${dec2(n)}`), D(`\\text{years} \\approx \\frac{${dec2(n)}}{${per[0]}}`), D(`\\approx ${dec2(yrs)}`)], c: num(yrs, 0.011) }; },
    r => { const A0 = r.pick([50, 80, 100, 200, 500]), h = r.pick([5, 8, 12, 30]), t = r.i(3, 60); const A = A0 * 0.5 ** (t / h);
      return { q: `A substance has a half-life of ${h} days. How much of a ${A0}-mg sample remains after ${t} days? Round to two decimal places.`, a: m(`\\approx ${A.toFixed(2)}\\text{ mg}`), s: [D(`A(t) = A_{0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{h}}`), D(`A(${t}) = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{${t}}{${h}}}`), D(`\\approx ${A.toFixed(2)}`)], c: num(A, 0.01) }; }
  ],
  h: [
    r => { const P0 = r.pick([8000, 12000, 25000, 50000]), rate = r.pick([2, 3, 4, 5]), k = r.pick([1.5, 2, 3]); const T0 = P0 * k, t = Math.log10(k) / Math.log10(1 + rate / 100);
      return { q: `A town has a population of ${P0.toLocaleString('en-CA')} that grows by ${rate}% per year. How many years will it take to reach ${T0.toLocaleString('en-CA')}? Round to two decimal places.`, a: m(`\\approx ${dec2(t)}\\text{ years}`), s: [D(`${T0} = ${P0}(1.${String(rate).padStart(2, '0')})^{t}`), D(`${k} = 1.${String(rate).padStart(2, '0')}^{t}`), D(`t = \\frac{\\log ${k}}{\\log 1.${String(rate).padStart(2, '0')}}`), D(`t \\approx ${dec2(t)}`)], c: num(t, 0.006) }; },
    r => { const A0 = r.pick([100, 200, 400]), h = r.pick([4, 6, 8, 10]), t = r.pick([3, 5, 7, 9, 12]); const A = +(A0 * 0.5 ** (t / h)).toFixed(1), hh = t * Math.log10(0.5) / Math.log10(A / A0);
      return { q: `A ${A0}-mg sample of a radioactive substance decays to ${A} mg in ${t} hours. Determine its half-life, to one decimal place.`, a: m(`h \\approx ${hh.toFixed(1)}\\text{ h}`), s: [D(`${A} = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{${t}}{h}}`), D(`${+(A / A0).toFixed(4)} = 0.5^{\\frac{${t}}{h}}`), D(`\\frac{${t}}{h} = \\frac{\\log ${+(A / A0).toFixed(4)}}{\\log 0.5}`), D(`h \\approx ${hh.toFixed(1)}`)], c: num(hh, 0.06) }; }
  ]
};

/* 6.8 Transformations of Logarithmic Functions: y = a log[k(x - d)] + c */
const logT = (a, k, d, c) => `y = ${a === 1 ? '' : a === -1 ? '-' : a}\\log${k === 1 && d === 0 ? ' x' : `\\left[${k === 1 ? '' : k === -1 ? '-' : k}${d === 0 ? 'x' : `(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})`}\\right]`}${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`}`;
U['6.8'] = {
  e: [
    r => { const d = r.nz(-6, 6), c = r.i(-5, 5);
      return { q: `State the equation of the vertical asymptote and the domain of ${m(`y = \\log(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`}`)}.`, a: `${m('x = ' + d)}; ${m(`x \\in (${d}, \\infty)`)}`, s: [`The graph of ${m('y = \\log x')} is translated ${Math.abs(d)} units ${d > 0 ? 'right' : 'left'}, so the asymptote moves to ${m('x = ' + d)}.`, D(`x - ${P(d)} > 0`), D(`x > ${d}`), D(`x \\in (${d}, \\infty)`)], c: num(d) }; },
    r => { const d = r.nz(-6, 6), c = r.nz(-5, 5); const right = `${Math.abs(d)} units ${d > 0 ? 'right' : 'left'} and ${Math.abs(c)} units ${c > 0 ? 'up' : 'down'}`;
      return { q: `Describe the transformations that map ${m('f(x) = \\log x')} onto ${m(`g(x) = \\log(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})${c > 0 ? ' + ' : ' - '}${Math.abs(c)}`)}.`, a: 'A translation ' + right, s: ['A translation ' + right + '.'], c: mc(r, 'A translation ' + right, ['A translation ' + `${Math.abs(d)} units ${d > 0 ? 'left' : 'right'} and ${Math.abs(c)} units ${c > 0 ? 'up' : 'down'}`, 'A translation ' + `${Math.abs(c)} units ${c > 0 ? 'right' : 'left'} and ${Math.abs(d)} units ${d > 0 ? 'up' : 'down'}`, 'A translation ' + `${Math.abs(d)} units ${d > 0 ? 'right' : 'left'} and ${Math.abs(c)} units ${c > 0 ? 'down' : 'up'}`]) }; }
  ],
  m: [
    r => { const a = r.pick([-3, -2, -1, 2, 3, 4]), k = r.pick([1, 2, 5, -1, 10]), d = r.i(-5, 5), c = r.i(-5, 5); const [px, py] = r.pick([[1, 0], [10, 1], [100, 2]]); const X = q(px, k).add(d), Y = a * py + c;
      return { q: `The point ${m(`(${px}, ${py})`)} is on ${m('y = \\log x')}. Determine its image on ${m(logT(a, k, d, c))}.`, a: m(`(${X.tex()}, ${Y})`), s: [`Mapping rule: ${m(`(x, y) \\to \\left(\\frac{x}{${k}} ${d < 0 ? '-' : '+'} ${Math.abs(d)},\\ ${a}y ${c < 0 ? '-' : '+'} ${Math.abs(c)}\\right)`)}`, D(`x' = \\frac{${px}}{${k}} ${d < 0 ? '-' : '+'} ${Math.abs(d)}`), D(`= ${X.tex()}`), D(`y' = ${a}(${py}) ${c < 0 ? '-' : '+'} ${Math.abs(c)}`), D(`= ${Y}`)], c: nums(['x', 'y'], [X, Y]) }; },
    r => { const k = r.pick([1, -1, 2, -2]), d = r.nz(-6, 6), c = r.i(-4, 4); const right = k > 0 ? `x \\in (${d}, \\infty)` : `x \\in (-\\infty, ${d})`;
      return { q: `State the domain of ${m(logT(1, k, d, c))}.`, a: m(right), s: [D(`${k === 1 ? '' : k === -1 ? '-' : k}(x - ${P(d)}) > 0`), D(k > 0 ? `x > ${d}` : `x < ${d}`), D(right)], c: mc(r, right, [k > 0 ? `x \\in (-\\infty, ${d})` : `x \\in (${d}, \\infty)`, `x \\in (${-d}, \\infty)`, 'x \\in (-\\infty, \\infty)']) }; }
  ],
  h: [
    r => { const d = r.nz(-6, 6), c = r.nz(-5, 5); const right = `y = 10^{x ${c > 0 ? '-' : '+'} ${Math.abs(c)}} ${d > 0 ? '+' : '-'} ${Math.abs(d)}`;
      return { q: `Determine the inverse of ${m(`f(x) = \\log(x ${d > 0 ? '-' : '+'} ${Math.abs(d)}) ${c > 0 ? '+' : '-'} ${Math.abs(c)}`)}.`, a: m(right),
        s: ['Interchange ' + m('x') + ' and ' + m('y') + ':', D(`x = \\log(y ${d > 0 ? '-' : '+'} ${Math.abs(d)}) ${c > 0 ? '+' : '-'} ${Math.abs(c)}`), D(`x ${c > 0 ? '-' : '+'} ${Math.abs(c)} = \\log(y ${d > 0 ? '-' : '+'} ${Math.abs(d)})`), D(`10^{x ${c > 0 ? '-' : '+'} ${Math.abs(c)}} = y ${d > 0 ? '-' : '+'} ${Math.abs(d)}`), D(right)],
        c: mc(r, right, [`y = 10^{x ${c > 0 ? '+' : '-'} ${Math.abs(c)}} ${d > 0 ? '-' : '+'} ${Math.abs(d)}`, `y = 10^{x ${d > 0 ? '-' : '+'} ${Math.abs(d)}} ${c > 0 ? '+' : '-'} ${Math.abs(c)}`, `y = \\log(x ${c > 0 ? '-' : '+'} ${Math.abs(c)}) ${d > 0 ? '+' : '-'} ${Math.abs(d)}`]) }; }
  ]
};

Object.assign(M.BANK, U);
M.COURSE.units.find(u => u.id === '6').lessons = [['6.1', 'Logarithms'], ['6.2', 'Power Law of Logarithms'], ['6.3', 'Equivalent Exponential Expressions'], ['6.4', 'Techniques for Exponential Equations'], ['6.5', 'Log Laws'], ['6.6', 'Solving Log Equations'], ['6.7', 'Modelling with Exponentials'], ['6.8', 'Transformations of Logarithmic Functions']];
})();
