/* Unit 4: Trigonometry (radians) */
(function () {
'use strict';
const M = (typeof window !== 'undefined' ? window : globalThis).MHF4U, H = M.H;
const { Q, q, T, P, m, D, mc, num, nums, W, DESMOS, dec2, RAD, radMul, radV, radTeX, radSumTeX, angTeX, trigAll, tchart } = H;
const SPECIAL = [2, 3, 4, 8, 9, 10, 14, 15, 16, 20, 21, 22]; // n*pi/12, non-quadrantal
const piFrac = (n, d) => { const f = q(n, d); if (f.n === 0) return '0'; const a = Math.abs(f.n), sg = f.n < 0 ? '-' : ''; const top = (a === 1 ? '' : a) + '\\pi'; return sg + (f.d === 1 ? top : `\\frac{${top}}{${f.d}}`); };
const fn = (f, x) => `\\${f} ${x}`;
const QUAD = { 2: ['\\frac{\\pi}{2} < \\theta < \\pi', -1, 1, 'II'], 3: ['\\pi < \\theta < \\frac{3\\pi}{2}', -1, -1, 'III'], 4: ['\\frac{3\\pi}{2} < \\theta < 2\\pi', 1, -1, 'IV'], 1: ['0 < \\theta < \\frac{\\pi}{2}', 1, 1, 'I'] };
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];

const U = {};
/* 4.1 Radian Measure */
U['4.1'] = {
  e: [
    r => { const n = r.pick([1, 2, 3, 4, 5, 6, 8, 9, 10, 14, 15, 16, 18, 20, 21, 22]), deg = 15 * n, rad = q(n, 12);
      return { q: `Determine the exact radian measure of ${m(deg + '^{\\circ}')}.`, a: m(angTeX(n)), s: [D(`${deg}^{\\circ} = ${deg} \\times \\frac{\\pi}{180}`), D(`= \\frac{${deg}\\pi}{180}`), D(`= ${angTeX(n)}`)], c: num(rad.v * Math.PI) }; },
    r => { const n = r.pick([1, 2, 3, 4, 5, 6, 8, 9, 10, 14, 15, 16, 18, 20, 21, 22]), deg = 15 * n;
      return { q: `Convert ${m(angTeX(n))} to degrees.`, a: m(deg + '^{\\circ}'), s: [D(`${angTeX(n)} = ${angTeX(n)} \\times \\frac{180^{\\circ}}{\\pi}`), D(`= ${deg}^{\\circ}`)], c: num(deg) }; }
  ],
  m: [
    r => { const deg = r.i(10, 350), rad = deg * Math.PI / 180;
      return { q: `Determine the approximate radian measure of ${m(deg + '^{\\circ}')}, to the nearest hundredth.`, a: m(`\\approx ${dec2(rad)}`), s: [D(`${deg}^{\\circ} = ${deg} \\times \\frac{\\pi}{180}`), D(`\\approx ${dec2(rad)}`)], c: num(rad, 0.006) }; },
    r => { const rr = r.i(3, 20), n = r.pick([2, 3, 4, 6, 8, 9]), th = q(n, 12), arc = th.mul(rr);
      return { q: `A circle has radius ${rr} cm. Determine the length of the arc subtended by a central angle of ${m(angTeX(n))}, exactly and to one decimal place.`, a: m(`a = ${piFrac(arc.n, arc.d)}\\text{ cm} \\approx ${(arc.v * Math.PI).toFixed(1)}\\text{ cm}`),
        s: [D('a = r\\theta'), D(`= ${rr}\\left(${angTeX(n)}\\right)`), D(`= ${piFrac(arc.n, arc.d)}`), D(`\\approx ${(arc.v * Math.PI).toFixed(1)}\\text{ cm}`)], c: num(arc.v * Math.PI, 0.06) }; }
  ],
  h: [
    r => { const rr = r.i(4, 15), a = r.i(3, 30); const th = a / rr, deg = th * 180 / Math.PI;
      return { q: `An arc of length ${a} cm is on a circle of radius ${rr} cm. Determine the central angle in radians (to two decimal places) and in degrees (to one decimal place).`, a: `${m(`\\theta \\approx ${dec2(th)}`)} rad, ${m(`\\approx ${deg.toFixed(1)}^{\\circ}`)}`,
        s: [D('\\theta = \\frac{a}{r}'), D(`= \\frac{${a}}{${rr}}`), D(`\\approx ${dec2(th)}`), D(`${dec2(th)} \\times \\frac{180^{\\circ}}{\\pi} \\approx ${deg.toFixed(1)}^{\\circ}`)], c: { t: 'nums', labels: ['Radians', 'Degrees'], v: [th, deg], tol: 0.06 } }; },
    r => { const rpm = r.pick([15, 30, 33, 45, 60, 90, 120, 150, 300]), w = q(rpm * 2, 60);
      return { q: `A wheel turns at ${rpm} revolutions per minute. Determine its angular velocity in radians per second, exactly and to two decimal places.`, a: m(`${piFrac(w.n, w.d)}\\text{ rad/s} \\approx ${dec2(w.v * Math.PI)}\\text{ rad/s}`),
        s: ['One revolution is ' + m('2\\pi') + ' radians and one minute is 60 seconds.', D(`\\omega = \\frac{${rpm}(2\\pi)}{60}`), D(`= ${piFrac(w.n, w.d)}\\text{ rad/s}`), D(`\\approx ${dec2(w.v * Math.PI)}\\text{ rad/s}`)], c: num(w.v * Math.PI, 0.006) }; }
  ]
};

/* 4.2 Trig Ratios and Special Angles */
U['4.2'] = {
  e: [
    r => { const n = r.pick(SPECIAL), f = r.pick(['sin', 'cos', 'tan']); const t = trigAll(n), v = t[f];
      const ref = (() => { const a = n % 12, rr = a <= 6 ? a : 12 - a; return angTeX(rr); })();
      return { q: `Use the unit circle to determine the exact value of ${m(fn(f, angTeX(n)))}.`, a: m(radTeX(v)),
        s: [`The reference angle is ${m(ref)}. Use the special triangle and the CAST rule for the quadrant of ${m(angTeX(n))}.`, D(`${fn(f, angTeX(n))} = ${radTeX(v)}`)], c: num(radV(v), 0.002) }; }
  ],
  m: [
    r => { const n = r.pick(SPECIAL), f = r.pick(['csc', 'sec', 'cot']); const t = trigAll(n), v = t[f]; const base = { csc: 'sin', sec: 'cos', cot: 'tan' }[f];
      return { q: `Determine the exact value of ${m(fn(f, angTeX(n)))}.`, a: m(radTeX(v)), s: [D(`${fn(base, angTeX(n))} = ${radTeX(t[base])}`), D(`${fn(f, angTeX(n))} = \\frac{1}{${radTeX(t[base])}}`), D(`= ${radTeX(v)}`)], c: num(radV(v), 0.002) }; },
    r => { const x = +(r.i(10, 600) / 100).toFixed(2), f = r.pick(['sin', 'cos', 'tan', 'sec', 'csc', 'cot']); const v = { sin: Math.sin, cos: Math.cos, tan: Math.tan, sec: t => 1 / Math.cos(t), csc: t => 1 / Math.sin(t), cot: t => 1 / Math.tan(t) }[f](x); if (Math.abs(v) > 50) return null;
      return { q: `${DESMOS}Evaluate ${m(fn(f, x))} to four decimal places (radians).`, a: m(`\\approx ${v.toFixed(4)}`), s: [['sec', 'csc', 'cot'].includes(f) ? `Use ${m({ sec: '\\frac{1}{\\cos x}', csc: '\\frac{1}{\\sin x}', cot: '\\frac{1}{\\tan x}' }[f])} with the calculator in radian mode.` : 'Use the calculator in radian mode.', D(`${fn(f, x)} \\approx ${v.toFixed(4)}`)], c: num(v, 0.0002) }; }
  ],
  h: [
    r => { const [a, b, c] = r.pick(TRIPLES), qd = r.pick([2, 3, 4]); const [txt, cs, ss] = QUAD[qd]; const cosv = q(cs * a, c), sinv = q(ss * b, c), tanv = sinv.div(cosv);
      return { q: `Given ${m(`\\cos\\theta = ${cosv.tex()}`)} and ${m(txt)}, determine the exact values of ${m('\\sin\\theta')} and ${m('\\tan\\theta')}.`, a: m(`\\sin\\theta = ${sinv.tex()},\\ \\tan\\theta = ${tanv.tex()}`),
        s: [`Use ${m('x = ' + cs * a)} and ${m('r = ' + c)}. Then`, D(`y^{2} = ${c}^{2} - ${P(cs * a)}^{2}`), D(`y^{2} = ${b * b}`), D(`y = ${ss > 0 ? '' : '-'}${b}`), `${m('y')} is ${ss > 0 ? 'positive' : 'negative'} in quadrant ${QUAD[qd][3]}.`, D(`\\sin\\theta = ${sinv.tex()}`), D(`\\tan\\theta = ${tanv.tex()}`)], c: nums(['sin θ', 'tan θ'], [sinv, tanv]) }; }
  ]
};

/* 4.3 Equivalent Trigonometric Expressions */
const EQV = [['\\sin\\left(\\frac{\\pi}{2} - x\\right)', '\\cos x'], ['\\cos\\left(\\frac{\\pi}{2} - x\\right)', '\\sin x'], ['\\sin(\\pi - x)', '\\sin x'], ['\\cos(\\pi - x)', '-\\cos x'], ['\\sin(\\pi + x)', '-\\sin x'], ['\\cos(\\pi + x)', '-\\cos x'],
  ['\\sin(2\\pi - x)', '-\\sin x'], ['\\cos(2\\pi - x)', '\\cos x'], ['\\sin\\left(\\frac{\\pi}{2} + x\\right)', '\\cos x'], ['\\cos\\left(\\frac{\\pi}{2} + x\\right)', '-\\sin x'], ['\\sin\\left(\\frac{3\\pi}{2} - x\\right)', '-\\cos x'], ['\\cos\\left(\\frac{3\\pi}{2} - x\\right)', '-\\sin x'], ['\\sin\\left(\\frac{3\\pi}{2} + x\\right)', '-\\cos x'], ['\\cos\\left(\\frac{3\\pi}{2} + x\\right)', '\\sin x'], ['\\tan(\\pi + x)', '\\tan x'], ['\\tan(\\pi - x)', '-\\tan x']];
const eqvCheck = (lhs) => { // verify numerically and show the compound angle expansion
  return lhs; };
U['4.3'] = {
  e: [
    r => { const [L, R] = r.pick(EQV);
      return { q: `Write ${m(L)} as an equivalent expression in terms of ${m('\\sin x')}, ${m('\\cos x')} or ${m('\\tan x')}.`, a: m(L + ' = ' + R), s: ['Use the unit circle (or a compound angle formula):', D(`${L} = ${R}`)], c: mc(r, R, ['\\sin x', '-\\sin x', '\\cos x', '-\\cos x', '\\tan x'].filter(o => o !== R).slice(0, 3)) }; }
  ],
  m: [
    r => { const d = r.pick([5, 7, 8, 9, 10, 12]), p = 1, useSin = r.f() < 0.5; const a = Math.PI / d, v = useSin ? Math.sin(a) : Math.cos(a); const comp = piFrac(d - 2, 2 * d);
      return { q: `Given ${m(`${useSin ? '\\sin' : '\\cos'}\\frac{\\pi}{${d}} \\approx ${v.toFixed(4)}`)}, use an equivalent trigonometric expression to find ${m(`${useSin ? '\\cos' : '\\sin'}${comp}`)}.`, a: m(`\\approx ${v.toFixed(4)}`),
        s: [D(`\\frac{\\pi}{2} - \\frac{\\pi}{${d}} = ${comp}`), D(`${useSin ? '\\cos' : '\\sin'}${comp} = ${useSin ? '\\cos' : '\\sin'}\\left(\\frac{\\pi}{2} - \\frac{\\pi}{${d}}\\right)`), D(`= ${useSin ? '\\sin' : '\\cos'}\\frac{\\pi}{${d}}`), D(`\\approx ${v.toFixed(4)}`)], c: num(v, 0.0002) }; }
  ],
  h: [
    r => { const s = +(r.i(10, 95) / 100).toFixed(2), [L1, R1] = r.pick(EQV.filter(e => /sin x$/.test(e[1]))), [L2, R2] = r.pick(EQV.filter(e => /sin x$/.test(e[1]) && e[0] !== L1));
      const val = (R1.startsWith('-') ? -s : s) + (R2.startsWith('-') ? -s : s);
      return { q: `If ${m(`\\sin x = ${s}`)}, evaluate ${m(`${L1} + ${L2}`)}.`, a: m(String(+val.toFixed(2))), s: [D(`${L1} = ${R1}`), D(`${L2} = ${R2}`), D(`${L1} + ${L2} = ${R1} ${R2.startsWith('-') ? R2.replace(/^-/, '- ') : '+ ' + R2}`), D(`= ${+val.toFixed(2)}`)], c: num(val) }; }
  ]
};

/* 4.4 Compound Angle Formulas */
const sumOK = n => ((n % 24) + 24) % 24 % 2 === 0 || ((n % 24) + 24) % 24 % 3 === 0;
function compound(f, a, b, plus) { // exact sin/cos(A ± B) with A = a*pi/12, B = b*pi/12
  const A = trigAll(a), B = trigAll(b);
  if (f === 'sin') { const t1 = radMul(A.sin, B.cos), t2 = radMul(A.cos, B.sin); return { terms: [t1, plus ? t2 : { c: t2.c.neg(), s: t2.s }], form: `\\sin A\\cos B ${plus ? '+' : '-'} \\cos A\\sin B`, sub: `\\left(${radTeX(A.sin)}\\right)\\left(${radTeX(B.cos)}\\right) ${plus ? '+' : '-'} \\left(${radTeX(A.cos)}\\right)\\left(${radTeX(B.sin)}\\right)`, prods: [radTeX(t1), radTeX(t2)] }; }
  const t1 = radMul(A.cos, B.cos), t2 = radMul(A.sin, B.sin); return { terms: [t1, plus ? { c: t2.c.neg(), s: t2.s } : t2], form: `\\cos A\\cos B ${plus ? '-' : '+'} \\sin A\\sin B`, sub: `\\left(${radTeX(A.cos)}\\right)\\left(${radTeX(B.cos)}\\right) ${plus ? '-' : '+'} \\left(${radTeX(A.sin)}\\right)\\left(${radTeX(B.sin)}\\right)`, prods: [radTeX(t1), radTeX(t2)] };
}
U['4.4'] = {
  e: [
    r => { let a, b, plus; do { a = r.pick([2, 3, 4]); b = r.pick([2, 3, 4]); plus = r.f() < 0.6; } while (!sumOK(plus ? a + b : a - b) || (!plus && a <= b)); const f = r.pick(['sin', 'cos']); const n = plus ? a + b : a - b; const v = trigAll(n)[f];
      const ex = f === 'cos' ? `\\cos${angTeX(a)}\\cos${angTeX(b)} ${plus ? '-' : '+'} \\sin${angTeX(a)}\\sin${angTeX(b)}` : `\\sin${angTeX(a)}\\cos${angTeX(b)} ${plus ? '+' : '-'} \\cos${angTeX(a)}\\sin${angTeX(b)}`;
      return { q: `Write ${m(ex)} as a single trigonometric function, then determine its exact value.`, a: m(`\\${f}${angTeX(n)} = ${radTeX(v)}`),
        s: [`This is the ${f === 'sin' ? 'sine' : 'cosine'} ${plus ? 'sum' : 'difference'} formula.`, D(`${ex} = \\${f}\\left(${angTeX(a)} ${plus ? '+' : '-'} ${angTeX(b)}\\right)`), D(`= \\${f}${angTeX(n)}`), D(`= ${radTeX(v)}`)], c: num(radV(v), 0.002) }; }
  ],
  m: [
    r => { const [n, a, b, plus] = r.pick([[1, 4, 3, false], [5, 2, 3, true], [7, 4, 3, true], [11, 8, 3, true], [1, 3, 2, false], [5, 8, 3, false]]); const f = r.pick(['sin', 'cos']); const C = compound(f, a, b, plus); const val = C.terms.reduce((s, t) => s + radV(t), 0);
      return { q: `Use a compound angle formula to determine the exact value of ${m(`\\${f}${angTeX(n)}`)}.`, a: m(radSumTeX(C.terms)),
        s: [D(`${angTeX(n)} = ${angTeX(a)} ${plus ? '+' : '-'} ${angTeX(b)}`), D(`\\${f}${angTeX(n)} = \\${f}\\left(${angTeX(a)} ${plus ? '+' : '-'} ${angTeX(b)}\\right)`), D(`= ${C.sub}`), D(`= ${radTeX(C.terms[0])} ${C.terms[1].c.n < 0 ? '-' : '+'} ${radTeX({ c: C.terms[1].c.abs(), s: C.terms[1].s })}`), D(`= ${radSumTeX(C.terms)}`)], c: num(val, 0.002) }; },
    r => { const [a, b, c] = r.pick(TRIPLES), qd = r.pick([1, 2]); const [txt, cs] = QUAD[qd]; const s = q(a, c), co = q(cs * b, c); const s2 = s.mul(co).mul(2), c2 = co.mul(co).sub(s.mul(s));
      return { q: `Given ${m(`\\sin x = ${s.tex()}`)} and ${m(txt.replace(/\\theta/g, 'x'))}, determine the exact values of ${m('\\sin 2x')} and ${m('\\cos 2x')}.`, a: m(`\\sin 2x = ${s2.tex()},\\ \\cos 2x = ${c2.tex()}`),
        s: [D(`\\cos x = ${co.tex()}`), `(${m('\\cos x')} is ${cs > 0 ? 'positive' : 'negative'} in quadrant ${QUAD[qd][3]}.)`, D(`\\sin 2x = 2\\sin x\\cos x`), D(`= 2\\left(${s.tex()}\\right)\\left(${co.tex()}\\right)`), D(`= ${s2.tex()}`), D(`\\cos 2x = \\cos^{2}x - \\sin^{2}x`), D(`= \\left(${co.tex()}\\right)^{2} - \\left(${s.tex()}\\right)^{2}`), D(`= ${c2.tex()}`)], c: nums(['sin 2x', 'cos 2x'], [s2, c2]) }; }
  ],
  h: [
    r => { const [T1, T2] = r.shuffle(TRIPLES).slice(0, 2); const sa = q(T1[0], T1[2]), ca = q(T1[1], T1[2]), cb = q(T2[0], T2[2]), sb = q(T2[1], T2[2]); const f = r.pick(['sin+', 'sin-', 'cos+', 'cos-']);
      const res = { 'sin+': sa.mul(cb).add(ca.mul(sb)), 'sin-': sa.mul(cb).sub(ca.mul(sb)), 'cos+': ca.mul(cb).sub(sa.mul(sb)), 'cos-': ca.mul(cb).add(sa.mul(sb)) }[f];
      const form = { 'sin+': '\\sin a\\cos b + \\cos a\\sin b', 'sin-': '\\sin a\\cos b - \\cos a\\sin b', 'cos+': '\\cos a\\cos b - \\sin a\\sin b', 'cos-': '\\cos a\\cos b + \\sin a\\sin b' }[f];
      const sub = { 'sin+': `\\left(${sa.tex()}\\right)\\left(${cb.tex()}\\right) + \\left(${ca.tex()}\\right)\\left(${sb.tex()}\\right)`, 'sin-': `\\left(${sa.tex()}\\right)\\left(${cb.tex()}\\right) - \\left(${ca.tex()}\\right)\\left(${sb.tex()}\\right)`, 'cos+': `\\left(${ca.tex()}\\right)\\left(${cb.tex()}\\right) - \\left(${sa.tex()}\\right)\\left(${sb.tex()}\\right)`, 'cos-': `\\left(${ca.tex()}\\right)\\left(${cb.tex()}\\right) + \\left(${sa.tex()}\\right)\\left(${sb.tex()}\\right)` }[f];
      const name = `\\${f.slice(0, 3)}(a ${f[3]} b)`;
      return { q: `Angles ${m('a')} and ${m('b')} are both in the interval ${m('\\left(0, \\frac{\\pi}{2}\\right)')}, with ${m(`\\sin a = ${sa.tex()}`)} and ${m(`\\cos b = ${cb.tex()}`)}. Determine the exact value of ${m(name)}.`, a: m(`${name} = ${res.tex()}`),
        s: [D(`\\cos a = ${ca.tex()}`), D(`\\sin b = ${sb.tex()}`), '(Both are positive in quadrant I, from the Pythagorean theorem.)', D(`${name} = ${form}`), D(`= ${sub}`), D(`= ${res.tex()}`)], c: num(res) }; }
  ]
};

/* 4.5 Prove Trig Identities (T-chart). Practice uses "simplify" questions; proofs appear on worksheets. */
const ID = {
  e: [[['\\cos(x + \\pi)', '\\cos x\\cos\\pi - \\sin x\\sin\\pi', '\\cos x(-1) - \\sin x(0)', '-\\cos x'], ['-\\cos x']],
      [['\\sin(\\pi - x)', '\\sin\\pi\\cos x - \\cos\\pi\\sin x', '(0)\\cos x - (-1)\\sin x', '\\sin x'], ['\\sin x']],
      [['\\cos\\left(\\frac{3\\pi}{2} - x\\right)', '\\cos\\frac{3\\pi}{2}\\cos x + \\sin\\frac{3\\pi}{2}\\sin x', '(0)\\cos x + (-1)\\sin x', '-\\sin x'], ['-\\sin x']],
      [['\\sin x'], ['\\tan x\\cos x', '\\frac{\\sin x}{\\cos x}\\cdot\\cos x', '\\sin x']],
      [['\\sin\\left(x + \\frac{\\pi}{2}\\right)', '\\sin x\\cos\\frac{\\pi}{2} + \\cos x\\sin\\frac{\\pi}{2}', '\\sin x(0) + \\cos x(1)', '\\cos x'], ['\\cos x']],
      [['(1 + \\tan^{2}x)\\cos^{2}x', '\\sec^{2}x\\cos^{2}x', '\\frac{1}{\\cos^{2}x}\\cdot\\cos^{2}x', '1'], ['1']]],
  m: [[['(\\sin x + \\cos x)^{2}', '\\sin^{2}x + 2\\sin x\\cos x + \\cos^{2}x', '1 + 2\\sin x\\cos x', '1 + \\sin 2x'], ['1 + \\sin 2x']],
      [['1 - \\cos x'], ['\\cos x(\\sec x - 1)', '\\cos x\\sec x - \\cos x', '\\cos x\\cdot\\frac{1}{\\cos x} - \\cos x', '1 - \\cos x']],
      [['(1 - \\cos^{2}x)(1 + \\cot^{2}x)', '\\sin^{2}x\\csc^{2}x', '\\sin^{2}x\\cdot\\frac{1}{\\sin^{2}x}', '1'], ['1']],
      [['\\frac{\\sin^{2}x}{1 - \\cos x}', '\\frac{1 - \\cos^{2}x}{1 - \\cos x}', '\\frac{(1 - \\cos x)(1 + \\cos x)}{1 - \\cos x}', '1 + \\cos x'], ['1 + \\cos x']],
      [['\\tan x + \\cot x', '\\frac{\\sin x}{\\cos x} + \\frac{\\cos x}{\\sin x}', '\\frac{\\sin^{2}x + \\cos^{2}x}{\\sin x\\cos x}', '\\frac{1}{\\sin x\\cos x}'], ['\\sec x\\csc x', '\\frac{1}{\\cos x}\\cdot\\frac{1}{\\sin x}', '\\frac{1}{\\sin x\\cos x}']]],
  h: [[['\\cos 2x', '\\cos^{2}x - \\sin^{2}x'], ['\\frac{1 - \\tan^{2}x}{1 + \\tan^{2}x}', '\\frac{1 - \\frac{\\sin^{2}x}{\\cos^{2}x}}{\\sec^{2}x}', '\\left(\\frac{\\cos^{2}x - \\sin^{2}x}{\\cos^{2}x}\\right)\\cos^{2}x', '\\cos^{2}x - \\sin^{2}x']],
      [['\\sin 2x', '2\\sin x\\cos x'], ['\\frac{2\\tan x}{1 + \\tan^{2}x}', '\\frac{2\\tan x}{\\sec^{2}x}', '2\\cdot\\frac{\\sin x}{\\cos x}\\cdot\\cos^{2}x', '2\\sin x\\cos x']],
      [['\\sin^{4}x - \\cos^{4}x', '(\\sin^{2}x - \\cos^{2}x)(\\sin^{2}x + \\cos^{2}x)', '(\\sin^{2}x - \\cos^{2}x)(1)', '\\sin^{2}x - \\cos^{2}x'], ['\\sin^{2}x - \\cos^{2}x']],
      [['\\cos^{4}x - \\sin^{4}x', '(\\cos^{2}x - \\sin^{2}x)(\\cos^{2}x + \\sin^{2}x)', '\\cos^{2}x - \\sin^{2}x', '\\cos 2x'], ['\\cos 2x']],
      [['\\frac{1}{1 - \\sin x} + \\frac{1}{1 + \\sin x}', '\\frac{(1 + \\sin x) + (1 - \\sin x)}{(1 - \\sin x)(1 + \\sin x)}', '\\frac{2}{1 - \\sin^{2}x}', '\\frac{2}{\\cos^{2}x}', '2\\sec^{2}x'], ['2\\sec^{2}x']]]
};
const SIMP = {
  e: [['\\sin x\\cot x', '\\cos x'], ['\\cos x\\tan x', '\\sin x'], ['\\sec x\\cos x', '1'], ['1 - \\sin^{2}x', '\\cos^{2}x'], ['\\csc x\\sin x', '1'], ['1 - \\cos^{2}x', '\\sin^{2}x']],
  m: [['\\tan x\\csc x', '\\sec x'], ['\\cot x\\sec x', '\\csc x'], ['1 + \\tan^{2}x', '\\sec^{2}x'], ['2\\sin x\\cos x', '\\sin 2x'], ['\\cos^{2}x - \\sin^{2}x', '\\cos 2x'], ['1 + \\cot^{2}x', '\\csc^{2}x']],
  h: [['(\\sec^{2}x - 1)\\cos^{2}x', '\\sin^{2}x'], ['\\frac{\\sin 2x}{2\\cos x}', '\\sin x'], ['\\frac{1 - \\cos^{2}x}{\\sin x\\cos x}', '\\tan x'], ['\\sin(x + \\pi)', '-\\sin x'], ['\\cos\\left(\\frac{\\pi}{2} - x\\right)\\csc x', '1'], ['1 - 2\\sin^{2}x', '\\cos 2x']]
};
const SIMP_SOL = {
  '\\sin x\\cot x': ['\\sin x\\cdot\\frac{\\cos x}{\\sin x}', '\\cos x'], '\\cos x\\tan x': ['\\cos x\\cdot\\frac{\\sin x}{\\cos x}', '\\sin x'], '\\sec x\\cos x': ['\\frac{1}{\\cos x}\\cdot\\cos x', '1'], '1 - \\sin^{2}x': ['\\cos^{2}x'], '\\csc x\\sin x': ['\\frac{1}{\\sin x}\\cdot\\sin x', '1'], '1 - \\cos^{2}x': ['\\sin^{2}x'],
  '\\tan x\\csc x': ['\\frac{\\sin x}{\\cos x}\\cdot\\frac{1}{\\sin x}', '\\frac{1}{\\cos x}', '\\sec x'], '\\cot x\\sec x': ['\\frac{\\cos x}{\\sin x}\\cdot\\frac{1}{\\cos x}', '\\frac{1}{\\sin x}', '\\csc x'], '1 + \\tan^{2}x': ['\\sec^{2}x'], '2\\sin x\\cos x': ['\\sin 2x'], '\\cos^{2}x - \\sin^{2}x': ['\\cos 2x'], '1 + \\cot^{2}x': ['\\csc^{2}x'],
  '(\\sec^{2}x - 1)\\cos^{2}x': ['\\tan^{2}x\\cos^{2}x', '\\frac{\\sin^{2}x}{\\cos^{2}x}\\cdot\\cos^{2}x', '\\sin^{2}x'], '\\frac{\\sin 2x}{2\\cos x}': ['\\frac{2\\sin x\\cos x}{2\\cos x}', '\\sin x'], '\\frac{1 - \\cos^{2}x}{\\sin x\\cos x}': ['\\frac{\\sin^{2}x}{\\sin x\\cos x}', '\\frac{\\sin x}{\\cos x}', '\\tan x'], '\\sin(x + \\pi)': ['\\sin x\\cos\\pi + \\cos x\\sin\\pi', '\\sin x(-1) + \\cos x(0)', '-\\sin x'], '\\cos\\left(\\frac{\\pi}{2} - x\\right)\\csc x': ['\\sin x\\cdot\\frac{1}{\\sin x}', '1'], '1 - 2\\sin^{2}x': ['\\cos 2x']
};
const ALLS = [...new Set(Object.values(SIMP).flat().map(p => p[1]))];
const proof = lv => W(r => { const [L, Rs] = r.pick(ID[lv]); const lhs = L[0], rhs = Rs[0];
  return { q: `Prove that ${m(lhs + ' = ' + rhs)}.`, a: 'See the T-chart proof.', s: [tchart(L, Rs)], c: H.self() }; });
const simp = lv => r => { const [e, ans] = r.pick(SIMP[lv]);
  return { q: `Simplify ${m(e)} to a single term.`, a: m(ans), s: [D(e), ...SIMP_SOL[e].map(t => D('= ' + t))], c: mc(r, ans, r.shuffle(ALLS.filter(o => o !== ans)).slice(0, 3)) }; };
U['4.5'] = { e: [proof('e'), simp('e')], m: [proof('m'), simp('m')], h: [proof('h'), simp('h')] };

Object.assign(M.BANK, U);
M.COURSE.units.find(u => u.id === '4').lessons = [['4.1', 'Radian Measure'], ['4.2', 'Trig Ratios and Special Angles'], ['4.3', 'Equivalent Trigonometric Expressions'], ['4.4', 'Compound Angle Formulas'], ['4.5', 'Prove Trig Identities']];
})();
