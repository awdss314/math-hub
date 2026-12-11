/* MCV4U Units 1-3: Rates of Change and Limits, Derivatives, Curve Sketching and Optimization */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, C = M.HC;
const { Q, q, T, P, m, D, coefTeX, evalC, mulC, mc, num, nums, set, DESMOS, ivTeX, subTeX, rootFactor, fromRoots } = H;
const { trim, addP, subP, scaleP, dP, powP, PT, fx, cf, sg, lineTeX, tangentLines, signChart, signsOf, sqrtT } = C;
const ivFrom = (crit, signs, want) => { const cr = crit.map(c => Q.of(c)), out = []; for (let i = 0; i <= cr.length; i++) if (signs[i] === want) out.push([i === 0 ? null : cr[i - 1], i === cr.length ? null : cr[i], 0, 0]); return ivTeX(out); };
const ev = (A, x) => evalC(trim(A), x);
const U = {};

/* ================= UNIT 1 ================= */
U['1.1'] = {
  e: [
    r => { const [x1, x2] = r.distinct(2, -8, 8), y1 = r.i(-9, 9), y2 = r.i(-9, 9), s = q(y2 - y1, x2 - x1);
      return { q: `Determine the slope of the line through ${m(`(${x1}, ${y1})`)} and ${m(`(${x2}, ${y2})`)}.`, a: m('m = ' + s.tex()), s: [D(`m = \\frac{${y2} - ${P(y1)}}{${x2} - ${P(x1)}}`), D(`= \\frac{${y2 - y1}}{${x2 - x1}}`), D(`= ${s.tex()}`)], c: num(s) }; },
    r => { const A = [r.nz(-4, 4), r.i(-6, 6), r.i(-9, 9)], k = r.nz(-4, 4), v = ev(A, k);
      return { q: `For ${m('f(x) = ' + PT(A))}, evaluate ${m(`f(${k})`)}.`, a: m(v.tex()), s: [D(`f(${k}) = ${subTeX(A, k)}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const a = r.i(1, 9), b = r.pick([2, 3, 5, 6, 7]); const g = H.gcd(a, b); const right = `\\frac{${a / g === 1 ? '' : a / g}\\sqrt{${b}}}{${b / g}}`.replace('\\frac{\\sqrt', '\\frac{\\sqrt').replace(/\\frac\{(.*)\}\{1\}/, '$1');
      return { q: `Rationalize the denominator: ${m(`\\frac{${a}}{\\sqrt{${b}}}`)}`, a: m(right), s: [D(`\\frac{${a}}{\\sqrt{${b}}} \\times \\frac{\\sqrt{${b}}}{\\sqrt{${b}}}`), D(`= \\frac{${a}\\sqrt{${b}}}{${b}}`), ...(g > 1 ? [D(`= ${right}`)] : [])], c: mc(r, right, [`\\frac{\\sqrt{${b}}}{${a}}`, `\\frac{${a}\\sqrt{${b}}}{${b * b}}`, `${a}\\sqrt{${b}}`]) }; },
    r => { const k = r.pick([1, 2, 3, -1, -2]), c = r.nz(-8, 8), b = q(c, k); const right = k > 0 ? `x \\in [${b.tex()}, \\infty)` : `x \\in (-\\infty, ${b.tex()}]`;
      return { q: `State the domain of ${m(`f(x) = \\sqrt{${cf(k)}x${sg(-c)}}`)}.`, a: m(right), s: [D(`${cf(k)}x${sg(-c)} \\ge 0`), D(`x ${k > 0 ? '\\ge' : '\\le'} ${b.tex()}`), D(right)], c: mc(r, right, [k > 0 ? `x \\in (${b.tex()}, \\infty)` : `x \\in [${b.tex()}, \\infty)`, `x \\in [${b.neg().tex()}, \\infty)`, 'x \\in (-\\infty, \\infty)']) }; }
  ],
  h: [
    r => { const k = r.i(0, 9), right = `\\frac{1}{\\sqrt{x + h${sg(k)}} + \\sqrt{x${sg(k)}}}`;
      return { q: `Rationalize the numerator and simplify: ${m(`\\frac{\\sqrt{x + h${sg(k)}} - \\sqrt{x${sg(k)}}}{h}`)}`, a: m(right),
        s: [D(`= \\frac{\\sqrt{x + h${sg(k)}} - \\sqrt{x${sg(k)}}}{h} \\times \\frac{\\sqrt{x + h${sg(k)}} + \\sqrt{x${sg(k)}}}{\\sqrt{x + h${sg(k)}} + \\sqrt{x${sg(k)}}}`), D(`= \\frac{(x + h${sg(k)}) - (x${sg(k)})}{h\\left(\\sqrt{x + h${sg(k)}} + \\sqrt{x${sg(k)}}\\right)}`), D(`= \\frac{h}{h\\left(\\sqrt{x + h${sg(k)}} + \\sqrt{x${sg(k)}}\\right)}`), D(`= ${right}`)],
        c: mc(r, right, [`\\frac{1}{\\sqrt{x + h${sg(k)}} - \\sqrt{x${sg(k)}}}`, `\\frac{h}{\\sqrt{x + h${sg(k)}} + \\sqrt{x${sg(k)}}}`, `\\sqrt{h}`]) }; }
  ]
};
U['1.2'] = {
  e: [
    r => { const A = r.nz(-7, 7), B = r.nz(-7, 7), Cc = r.i(-9, 9), s = q(-A, B), p = q(B, A);
      return { q: `Determine the slope of a line perpendicular to ${m(`${cf(A)}x ${B > 0 ? '+' : '-'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}y${sg(Cc)} = 0`)}.`, a: m(p.tex()), s: [D(`${cf(B)}y = ${PT([-A, -Cc])}`), D(`m = ${s.tex()}`), `The perpendicular slope is the negative reciprocal:`, D(`m_{\\perp} = ${p.tex()}`)], c: num(p) }; }
  ],
  m: [
    r => { const [x1, x2] = r.distinct(2, -6, 6), s = r.nz(-4, 4), b = r.i(-8, 8), y1 = s * x1 + b, y2 = s * x2 + b;
      return { q: `Determine the equation of the line through ${m(`(${x1}, ${y1})`)} and ${m(`(${x2}, ${y2})`)}.`, a: m(lineTeX(s, b)), s: [D(`m = \\frac{${y2} - ${P(y1)}}{${x2} - ${P(x1)}}`), D(`= ${s}`), D(`y - ${P(y1)} = ${s}(x - ${P(x1)})`), D(lineTeX(s, b))], c: nums(['Slope', 'y-intercept'], [s, b]) }; }
  ],
  h: [
    r => { const c = r.nz(-4, 4), d = r.i(-6, 6), a = r.nz(-3, 3); const k = 2 * c * a + d; const right = `${k}${c > 0 ? ' + ' : ' - '}${Math.abs(c) === 1 ? '' : Math.abs(c)}h`.replace(/^0 \+ /, '').replace(/^0 - /, '-');
      return { q: `For ${m(`f(x) = ${PT([c, d, 0])}`)}, simplify ${m(`\\frac{f(${a} + h) - f(${a})}{h}`)}.`, a: m(right),
        s: [D(`f(${a} + h) = ${cf(c)}(${a} + h)^{2}${d === 0 ? '' : ` ${d < 0 ? '-' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}(${a} + h)`}`), D(`= ${PT([c, 2 * c * a + d, c * a * a + d * a], 'h')}`), D(`f(${a}) = ${c * a * a + d * a}`), D(`\\frac{f(${a} + h) - f(${a})}{h} = \\frac{${PT([c, k, 0], 'h')}}{h}`), D(`= ${right}`)],
        c: mc(r, right, [`${k}`, `${2 * c * a}${c > 0 ? ' + ' : ' - '}${Math.abs(c) === 1 ? '' : Math.abs(c)}h`, `${k + c}h`]) }; }
  ]
};
U['1.3'] = {
  e: [
    r => { const c = r.nz(-4, 4), d = r.i(-6, 6), a = r.nz(-3, 3), s = 2 * c * a + d;
      return { q: `Determine the slope of the tangent to ${m(`y = ${PT([c, d, 0])}`)} at ${m('x = ' + a)}.`, a: m('m = ' + s),
        s: [D(`m = \\lim_{h \\to 0} \\frac{f(${a} + h) - f(${a})}{h}`), D(`= \\lim_{h \\to 0} \\frac{${PT([c, s, 0], 'h')}}{h}`), D(`= \\lim_{h \\to 0} (${PT([c, s], 'h')})`), D(`= ${s}`)], c: num(s) }; }
  ],
  m: [
    r => { const n = r.i(1, 6), k = r.i(-5, 5), a = n * n - k, s = q(1, 2 * n);
      return { q: `Determine the slope of the tangent to ${m(`y = \\sqrt{x${sg(k)}}`)} at ${m('x = ' + a)}.`, a: m('m = ' + s.tex()),
        s: [D(`m = \\lim_{h \\to 0} \\frac{\\sqrt{${n * n} + h} - ${n}}{h}`), D(`= \\lim_{h \\to 0} \\frac{(${n * n} + h) - ${n * n}}{h\\left(\\sqrt{${n * n} + h} + ${n}\\right)}`), D(`= \\lim_{h \\to 0} \\frac{1}{\\sqrt{${n * n} + h} + ${n}}`), D(`= \\frac{1}{${2 * n}}`)], c: num(s) }; }
  ],
  h: [
    r => { const k = r.nz(-8, 8), p = r.i(-4, 4), a = r.i(-3, 4); if (a + p === 0) return null; const s = q(-k, (a + p) ** 2);
      return { q: `Determine the slope of the tangent to ${m(`y = \\frac{${k}}{x${sg(p)}}`)} at ${m('x = ' + a)}.`, a: m('m = ' + s.tex()),
        s: [D(`m = \\lim_{h \\to 0} \\frac{\\frac{${k}}{${a + p} + h} - \\frac{${k}}{${a + p}}}{h}`), D(`= \\lim_{h \\to 0} \\frac{${k}(${a + p}) - ${P(k)}(${a + p} + h)}{h(${a + p} + h)(${a + p})}`), D(`= \\lim_{h \\to 0} \\frac{${-k}}{(${a + p} + h)(${a + p})}`), D(`= ${s.tex()}`)], c: num(s) }; }
  ]
};
U['1.4'] = {
  e: [
    r => { const A = [r.pick([-5, -4.9, 2, 3, -3]), r.i(5, 25), r.i(0, 30)], t1 = r.i(0, 2), t2 = t1 + r.i(1, 3); const f = t => A[0] * t * t + A[1] * t + A[2], R = (f(t2) - f(t1)) / (t2 - t1);
      return { q: `The position of an object is ${m(`s(t) = ${A[0]}t^{2} + ${A[1]}t + ${A[2]}`)} metres. Determine its average velocity from ${m('t = ' + t1)} s to ${m('t = ' + t2)} s.`, a: m(+R.toFixed(2) + '\\text{ m/s}'), s: [D(`s(${t1}) = ${+f(t1).toFixed(2)}`), D(`s(${t2}) = ${+f(t2).toFixed(2)}`), D(`\\text{average velocity} = \\frac{${+f(t2).toFixed(2)} - ${+f(t1).toFixed(2)}}{${t2} - ${t1}}`), D(`= ${+R.toFixed(2)}\\text{ m/s}`)], c: num(R, 0.01) }; }
  ],
  m: [
    r => { const c = r.pick([-5, 2, 3, 4, -2]), d = r.i(2, 20), e = r.i(0, 20), a = r.i(1, 4), v = 2 * c * a + d;
      return { q: `For ${m(`s(t) = ${PT([c, d, e], 't')}`)}, determine the instantaneous velocity at ${m(`t = ${a}`)} s using a limit.`, a: m(v + '\\text{ m/s}'),
        s: [D(`v(${a}) = \\lim_{h \\to 0} \\frac{s(${a} + h) - s(${a})}{h}`), D(`= \\lim_{h \\to 0} \\frac{${PT([c, v, 0], 'h')}}{h}`), D(`= \\lim_{h \\to 0} (${PT([c, v], 'h')})`), D(`= ${v}`)], c: num(v) }; }
  ],
  h: [
    r => { const a = r.i(1, 9);
      return { q: `The velocity of an object, in metres per second, is ${m(`v(t) = t(t - ${a})^{2}`)}. At what times is the object at rest?`, a: m(`t = 0 \\text{ s and } t = ${a}\\text{ s}`), s: [D(`t(t - ${a})^{2} = 0`), D(`t = 0 \\text{ or } t = ${a}`)], c: set('Times (s)', [0, a]) }; }
  ]
};
U['1.5'] = {
  e: [
    r => { const A = [r.nz(-3, 3), r.i(-6, 6), r.i(-9, 9)], a = r.i(-4, 4), v = ev(A, a);
      return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} (${PT(A)})`)}.`, a: m(v.tex()), s: ['Substitute directly:', D(`= ${subTeX(A, a)}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const a = r.i(-3, 3), p = r.i(-5, 5), k = r.nz(-3, 3), c = r.i(-6, 6), L = a * a + p, R = k * a + c;
      const f = `f(x) = \\begin{cases} x^{2}${sg(p)}, & x < ${a} \\\\ ${PT([k, c])}, & x \\ge ${a} \\end{cases}`;
      return { q: `For ${m(f)}, determine ${m(`\\lim_{x \\to ${a}^{-}} f(x)`)} and ${m(`\\lim_{x \\to ${a}^{+}} f(x)`)}. Does ${m(`\\lim_{x \\to ${a}} f(x)`)} exist?`, a: `${m(L)} and ${m(R)}; ${L === R ? 'yes, the limit is ' + m(L) : 'no, the one-sided limits are different'}`,
        s: [D(`\\lim_{x \\to ${a}^{-}} f(x) = (${a})^{2}${sg(p)}`), D(`= ${L}`), D(`\\lim_{x \\to ${a}^{+}} f(x) = ${k}(${a})${sg(c)}`), D(`= ${R}`), L === R ? 'The one-sided limits are equal, so the limit exists.' : 'The one-sided limits are different, so the limit does not exist.'], c: nums(['Left-hand limit', 'Right-hand limit'], [L, R]) }; }
  ],
  h: [
    r => { const a = r.nz(-6, 6), cube = r.f() < 0.4;
      return cube ? { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{x^{3} - ${P(a ** 3)}}{x - ${P(a)}}`)}.`, a: m(String(3 * a * a)), s: [D(`= \\lim_{x \\to ${a}} \\frac{(x - ${P(a)})(x^{2} + ${P(a)}x + ${a * a})}{x - ${P(a)}}`), D(`= \\lim_{x \\to ${a}} (x^{2} + ${P(a)}x + ${a * a})`), D(`= ${3 * a * a}`)], c: num(3 * a * a) }
        : { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{x^{2} - ${a * a}}{x ${a > 0 ? '-' : '+'} ${Math.abs(a)}}`)}.`, a: m(String(2 * a)), s: [D(`= \\lim_{x \\to ${a}} \\frac{(x - ${Math.abs(a)})(x + ${Math.abs(a)})}{x ${a > 0 ? '-' : '+'} ${Math.abs(a)}}`), D(`= \\lim_{x \\to ${a}} (x ${a > 0 ? '+' : '-'} ${Math.abs(a)})`), D(`= ${2 * a}`)], c: num(2 * a) }; }
  ]
};
U['1.7'] = {
  e: [
    r => { const a = r.nz(-5, 5), b = r.i(-6, 6), c = r.nz(-3, 3), d = r.i(-6, 6), k = r.i(-3, 3); if (c * k + d === 0) return null; const v = q(a * k + b, c * k + d);
      return { q: `Evaluate ${m(`\\lim_{x \\to ${k}} \\frac{${PT([a, b])}}{${PT([c, d])}}`)}.`, a: m(v.tex()), s: ['The denominator is not zero at ' + m('x = ' + k) + ', so substitute:', D(`= \\frac{${a}(${k})${sg(b)}}{${c}(${k})${sg(d)}}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const [rr, s] = r.distinct(2, -6, 6); const N = fromRoots([rr, s]);
      return { q: `Evaluate ${m(`\\lim_{x \\to ${rr}} \\frac{${PT(N)}}{x${sg(-rr)}}`)}.`, a: m(String(rr - s)), s: [D(`= \\lim_{x \\to ${rr}} \\frac{${rootFactor(rr)}${rootFactor(s)}}{${rootFactor(rr)}}`), D(`= \\lim_{x \\to ${rr}} ${rootFactor(s)}`), D(`= ${rr - s}`)], c: num(rr - s) }; }
  ],
  h: [
    r => { const qq = r.i(1, 6), p = r.i(-5, 5), a = qq * qq - p, v = q(1, 2 * qq);
      return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{\\sqrt{x${sg(p)}} - ${qq}}{x${sg(-a)}}`)}.`, a: m(v.tex()), s: ['Multiply by the conjugate:', D(`= \\lim_{x \\to ${a}} \\frac{(x${sg(p)}) - ${qq * qq}}{(x${sg(-a)})\\left(\\sqrt{x${sg(p)}} + ${qq}\\right)}`), D(`= \\lim_{x \\to ${a}} \\frac{1}{\\sqrt{x${sg(p)}} + ${qq}}`), D(`= \\frac{1}{${2 * qq}}`)], c: num(v) }; },
    r => { const a = r.nz(-6, 6), v = q(-1, a * a);
      return { q: `Evaluate ${m(`\\lim_{h \\to 0} \\frac{\\frac{1}{${a} + h} - \\frac{1}{${a}}}{h}`)}.`, a: m(v.tex()), s: [D(`= \\lim_{h \\to 0} \\frac{${a} - (${a} + h)}{h(${a} + h)(${a})}`), D(`= \\lim_{h \\to 0} \\frac{-1}{(${a} + h)(${a})}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ]
};
U['1.8'] = {
  e: [
    r => { const a = r.i(-9, 9), b = r.i(1, 7); if (Math.abs(a) === b) return null;
      return { q: `At what values of ${m('x')} is ${m(`f(x) = \\frac{x${sg(a)}}{x^{2} - ${b * b}}`)} discontinuous?`, a: m(`x = ${-b} \\text{ and } x = ${b}`), s: [D(`x^{2} - ${b * b} = 0`), D(`x = \\pm ${b}`), 'The function is undefined there, so it is discontinuous at ' + m(`x = \\pm ${b}`) + '.'], c: set('x-values', [b, -b]) }; }
  ],
  m: [
    r => { const a = r.nz(-3, 3), d = r.i(-6, 6), c = r.i(-6, 6), k = r.nz(-5, 5); const dd = k * a + c - a * a; // make right side x^2 + dd equal at a
      return { q: `Determine the value of ${m('k')} that makes ${m(`f(x) = \\begin{cases} kx${sg(c)}, & x < ${a} \\\\ x^{2}${sg(dd)}, & x \\ge ${a} \\end{cases}`)} continuous.`, a: m('k = ' + k),
        s: ['The one-sided limits at ' + m('x = ' + a) + ' must be equal:', D(`k(${a})${sg(c)} = (${a})^{2}${sg(dd)}`), D(`${cf(a)}k${sg(c)} = ${a * a + dd}`), D(`${cf(a)}k = ${a * a + dd - c}`), D(`k = ${k}`)], c: num(k) }; }
  ],
  h: [
    r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), kind = r.i(0, 2); if (a === b) return null;
      const F = [[`f(x) = \\frac{(x${sg(-a)})(x${sg(-b)})}{x${sg(-a)}}`, 'Removable (a hole)', `The factor ${m(`x${sg(-a)}`)} cancels, leaving a hole at ${m('x = ' + a)}.`], [`f(x) = \\frac{${b}}{x${sg(-a)}}`, 'Infinite (a vertical asymptote)', `The denominator is zero but the numerator is not, so there is a vertical asymptote at ${m('x = ' + a)}.`], [`f(x) = \\begin{cases} x${sg(b)}, & x < ${a} \\\\ x${sg(b + 3)}, & x \\ge ${a} \\end{cases}`, 'Jump', `The one-sided limits are ${m(a + b)} and ${m(a + b + 3)}, which are different: a jump.`]][kind];
      return { q: `Classify the discontinuity of ${m(F[0])} at ${m('x = ' + a)}.`, a: F[1], s: [F[2]], c: mc(r, F[1], ['Removable (a hole)', 'Infinite (a vertical asymptote)', 'Jump']) }; }
  ]
};

/* ================= UNIT 2 ================= */
const polyDer = (A, k, name = 'f') => { const d = dP(A), v = ev(d, k); return { d, v, s: [D(`${name}'(x) = ${PT(d)}`), D(`${name}'(${k}) = ${subTeX(d, k)}`), D(`= ${v.tex()}`)] }; };
U['2.1'] = {
  e: [
    r => { const k = r.i(0, 3); const F = [[`f(x) = ${PT([r.nz(-5, 5), r.i(-5, 5), r.i(-9, 9), r.i(-9, 9)])}`, 'Polynomial'], [`g(x) = ${r.pick([2, 3, 5])}^{x}`, 'Exponential'], [`h(x) = \\frac{x${sg(r.nz(-5, 5))}}{x${sg(r.nz(-5, 5))}}`, 'Rational'], [`y = \\log_{${r.pick([2, 3, 10])}} x`, 'Logarithmic']][k];
      return { q: `Identify the type of function: ${m(F[0])}.`, a: F[1], s: [F[1] + '.'], c: mc(r, F[1], ['Polynomial', 'Exponential', 'Rational', 'Logarithmic']) }; }
  ],
  m: [
    r => { const s = q(r.nz(-6, 6), r.pick([1, 2, 3, 5])), p = q(-1).div(s);
      return { q: `State the slope of a line perpendicular to ${m(`y = ${s.v === 1 ? '' : s.v === -1 ? '-' : s.tex()}x${sg(r.i(-9, 9))}`)}.`, a: m(p.tex()), s: ['The perpendicular slope is the negative reciprocal of ' + m(s.tex()) + ':', D(`m_{\\perp} = ${p.tex()}`)], c: num(p) }; }
  ],
  h: [
    r => { const s = r.nz(-4, 4), x0 = r.i(-5, 5), y0 = r.i(-6, 6), p = q(-1, s), b = q(y0).sub(p.mul(x0));
      return { q: `Determine the equation of the line perpendicular to ${m(`y = ${cf(s)}x${sg(r.i(-9, 9))}`)} that passes through ${m(`(${x0}, ${y0})`)}.`, a: m(lineTeX(p, b)), s: [D(`m_{\\perp} = ${p.tex()}`), D(`y - ${P(y0)} = ${p.tex()}(x - ${P(x0)})`), D(lineTeX(p, b))], c: nums(['Slope', 'y-intercept'], [p, b]) }; }
  ]
};
U['2.2'] = {
  e: [
    r => { const c = r.nz(-5, 5), a = r.nz(-4, 4), v = 2 * c * a;
      return { q: `Use the first principles definition to find ${m(`f'(${a})`)} for ${m(`f(x) = ${cf(c)}x^{2}`)}.`, a: m(`f'(${a}) = ${v}`),
        s: [D(`f'(x) = \\lim_{h \\to 0} \\frac{${cf(c)}(x + h)^{2} - ${P(c)}x^{2}}{h}`), D(`= \\lim_{h \\to 0} \\frac{${2 * c}xh ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}h^{2}}{h}`), D(`= \\lim_{h \\to 0} (${2 * c}x ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}h)`), D(`= ${2 * c}x`), D(`f'(${a}) = ${2 * c}(${a})`), D(`= ${v}`)], c: num(v) }; }
  ],
  m: [
    r => { const A = [r.nz(-3, 3), r.i(-6, 6), r.i(-8, 8)], a = r.nz(-3, 3); const d = dP(A), s = ev(d, a), y0 = ev(A, a), T0 = tangentLines(a, y0, s);
      return { q: `For ${m(`f(x) = ${PT(A)}`)}, use first principles to find ${m("f'(x)")}, then determine the equation of the tangent at ${m('x = ' + a)}.`, a: `${m(`f'(x) = ${PT(d)}`)}; ${m(lineTeX(s, T0.b))}`,
        s: [D(`f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}`), D(`= \\lim_{h \\to 0} \\frac{${2 * A[0]}xh ${A[0] > 0 ? '+' : '-'} ${Math.abs(A[0]) === 1 ? '' : Math.abs(A[0])}h^{2}${A[1] === 0 ? '' : ` ${A[1] > 0 ? '+' : '-'} ${Math.abs(A[1]) === 1 ? '' : Math.abs(A[1])}h`}}{h}`), D(`= ${PT(d)}`), D(`f'(${a}) = ${s.tex()}`), D(`f(${a}) = ${y0.tex()}`), ...T0.s], c: nums(['Slope of tangent', 'y-intercept of tangent'], [s, T0.b]) }; }
  ],
  h: [
    r => { const k = r.nz(-6, 6), p = r.i(-4, 4), a = r.i(-3, 4); if (a + p === 0) return null; const v = q(-k, (a + p) ** 2); const xp = p === 0 ? 'x' : `x${sg(p)}`, xp2 = p === 0 ? 'x^{2}' : `(x${sg(p)})^{2}`, xph = `x + h${sg(p)}`;
      return { q: `Use the first principles definition to find ${m("f'(x)")} for ${m(`f(x) = \\frac{${k}}{${xp}}`)}, then evaluate ${m(`f'(${a})`)}.`, a: m(`f'(x) = \\frac{${-k}}{${xp2}};\\ f'(${a}) = ${v.tex()}`),
        s: [D(`f'(x) = \\lim_{h \\to 0} \\frac{\\frac{${k}}{${xph}} - \\frac{${k}}{${xp}}}{h}`), D(`= \\lim_{h \\to 0} \\frac{${k}(${xp}) - ${P(k)}(${xph})}{h(${xph})(${xp})}`), D(`= \\lim_{h \\to 0} \\frac{${-k}}{(${xph})(${xp})}`), D(`= \\frac{${-k}}{${xp2}}`), D(`f'(${a}) = ${v.tex()}`)], c: num(v) }; }
  ]
};
U['2.3'] = {
  e: [
    r => { const A = [r.nz(-4, 4), r.i(-6, 6), r.i(-8, 8), r.i(-9, 9)], k = r.nz(-3, 3), PD = polyDer(A, k);
      return { q: `Differentiate ${m(`f(x) = ${PT(A)}`)}, then evaluate ${m(`f'(${k})`)}.`, a: `${m(`f'(x) = ${PT(PD.d)}`)}; ${m(`f'(${k}) = ${PD.v.tex()}`)}`, s: PD.s, c: num(PD.v) }; }
  ],
  m: [
    r => { const a = r.nz(-6, 6), b = r.nz(-8, 8), c = r.i(-5, 5), k = r.pick([1, 4, 9]); const v = q(a, 2 * Math.sqrt(k)).add(q(-2 * b, k ** 3 / 1)).add(c);
      return { q: `Find ${m(`f'(${k})`)} for ${m(`f(x) = ${a}\\sqrt{x} ${b > 0 ? '+' : '-'} \\frac{${Math.abs(b)}}{x^{2}}${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x`}`)}.`, a: m(v.tex()),
        s: [D(`f(x) = ${a}x^{\\frac{1}{2}} ${b > 0 ? '+' : '-'} ${Math.abs(b)}x^{-2}${c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x`}`), D(`f'(x) = ${q(a, 2).tex()}x^{-\\frac{1}{2}} ${-2 * b > 0 ? '+' : '-'} ${Math.abs(2 * b)}x^{-3}${sg(c)}`), D(`f'(${k}) = \\frac{${a}}{2\\sqrt{${k}}} ${-2 * b > 0 ? '+' : '-'} \\frac{${Math.abs(2 * b)}}{${k}^{3}}${sg(c)}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  h: [
    r => { const A = [r.nz(-2, 2), r.i(-4, 4), r.i(-6, 6), r.i(-8, 8)], a = r.nz(-2, 2); const d = dP(A), s = ev(d, a), y0 = ev(A, a), T0 = tangentLines(a, y0, s);
      return { q: `Determine the equation of the tangent to ${m(`y = ${PT(A)}`)} at ${m('x = ' + a)}.`, a: m(lineTeX(s, T0.b)), s: [D(`y' = ${PT(d)}`), D(`y'(${a}) = ${s.tex()}`), D(`y(${a}) = ${y0.tex()}`), ...T0.s], c: nums(['Slope', 'y-intercept'], [s, T0.b]) }; },
    r => { const [p, s] = r.distinct(2, -4, 4); const k = r.pick([1, 2, -1]); const d = scaleP(fromRoots([p, s]), 3 * k); const A = [d[0].div(3), d[1].div(2), d[2], q(r.i(-9, 9))]; if (!A.every(x => x.isInt())) return null;
      return { q: `At what values of ${m('x')} does ${m(`f(x) = ${PT(A)}`)} have a horizontal tangent?`, a: m(`x = ${Math.min(p, s)} \\text{ and } x = ${Math.max(p, s)}`), s: [D(`f'(x) = ${PT(dP(A))}`), D(`${PT(dP(A))} = 0`), D(`${3 * k}${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`)], c: set('x-values', [p, s]) }; }
  ]
};
U['2.4'] = {
  e: [
    r => { const f = [r.nz(-5, 5), r.i(-8, 8)], g = [r.nz(-5, 5), r.i(-8, 8)], k = r.i(-3, 3); const v = ev(dP(f), k).mul(ev(g, k)).add(ev(f, k).mul(ev(dP(g), k)));
      return { q: `Use the product rule to find ${m(`f'(${k})`)} for ${m(`f(x) = (${PT(f)})(${PT(g)})`)}.`, a: m(v.tex()), s: [D(`f'(x) = (${f[0]})(${PT(g)}) + (${PT(f)})(${g[0]})`), D(`f'(${k}) = (${f[0]})(${ev(g, k).tex()}) + (${ev(f, k).tex()})(${g[0]})`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const f = [1, 0, r.i(-6, 6)], g = [r.nz(-4, 4), r.i(-6, 6)], k = r.nz(-3, 3); const fd = dP(f), gd = dP(g), dv = addP(mulC(fd, g), mulC(f, gd)), v = ev(dv, k);
      return { q: `Use the product rule to differentiate ${m(`f(x) = (${PT(f)})(${PT(g)})`)}, then evaluate ${m(`f'(${k})`)}.`, a: `${m(`f'(x) = ${PT(dv)}`)}; ${m(`f'(${k}) = ${v.tex()}`)}`, s: [D(`f'(x) = (${PT(fd)})(${PT(g)}) + (${PT(f)})(${PT(gd)})`), D(`= ${PT(mulC(fd, g))} + ${PT(mulC(f, gd))}`.replace('+ -', '- ')), D(`= ${PT(dv)}`), D(`f'(${k}) = ${v.tex()}`)], c: num(v) }; }
  ],
  h: [
    r => { const f = [1, r.nz(-4, 4)], g = [1, 0, r.nz(-4, 4)], a = r.nz(-2, 2); const F = mulC(f, g), d = dP(F), s = ev(d, a), y0 = ev(F, a), T0 = tangentLines(a, y0, s);
      return { q: `Determine the equation of the tangent to ${m(`y = (${PT(f)})(${PT(g)})`)} at ${m('x = ' + a)}.`, a: m(lineTeX(s, T0.b)), s: [D(`y' = (1)(${PT(g)}) + (${PT(f)})(2x)`), D(`y'(${a}) = ${s.tex()}`), D(`y(${a}) = ${y0.tex()}`), ...T0.s], c: nums(['Slope', 'y-intercept'], [s, T0.b]) }; }
  ]
};
U['2.5'] = {
  e: [
    r => { let a, b, c, d; do { a = r.nz(-5, 5); b = r.i(-6, 6); c = r.nz(-3, 3); d = r.i(-6, 6); } while (a * d - b * c === 0); const k = r.i(-3, 3); if (c * k + d === 0) return null; const v = q(a * d - b * c, (c * k + d) ** 2);
      return { q: `Use the quotient rule to find ${m(`f'(${k})`)} for ${m(`f(x) = \\frac{${PT([a, b])}}{${PT([c, d])}}`)}.`, a: m(v.tex()),
        s: [D(`f'(x) = \\frac{(${a})(${PT([c, d])}) - (${PT([a, b])})(${c})}{(${PT([c, d])})^{2}}`), D(`= \\frac{${a * d - b * c}}{(${PT([c, d])})^{2}}`), D(`f'(${k}) = \\frac{${a * d - b * c}}{(${c * k + d})^{2}}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const a = r.nz(-5, 5), k = r.i(-3, 3); if (k + a === 0) return null; const v = q(k * k + 2 * a * k, (k + a) ** 2);
      return { q: `Use the quotient rule to find ${m(`f'(${k})`)} for ${m(`f(x) = \\frac{x^{2}}{x${sg(a)}}`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{(2x)(x${sg(a)}) - x^{2}(1)}{(x${sg(a)})^{2}}`), D(`= \\frac{${PT([1, 2 * a, 0])}}{(x${sg(a)})^{2}}`), D(`f'(${k}) = \\frac{${k * k + 2 * a * k}}{(${k + a})^{2}}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  h: [
    r => { const [p, s] = r.distinct(2, -6, 6); if ((p + s) % 2) return null; const qq = (p + s) / 2, pp = -p * s;
      return { q: `At what values of ${m('x')} does ${m(`f(x) = \\frac{x^{2}${sg(pp)}}{x${sg(-qq)}}`)} have a horizontal tangent?`, a: m(`x = ${Math.min(p, s)} \\text{ and } x = ${Math.max(p, s)}`),
        s: [D(`f'(x) = \\frac{2x(x${sg(-qq)}) - (x^{2}${sg(pp)})(1)}{(x${sg(-qq)})^{2}}`), D(`= \\frac{${PT([1, -2 * qq, -pp])}}{(x${sg(-qq)})^{2}}`), D(`${PT([1, -2 * qq, -pp])} = 0`), D(`${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`)], c: set('x-values', [p, s]) }; }
  ]
};
U['2.6'] = {
  e: [
    r => { const a = r.nz(-4, 4), b = r.i(-5, 5), n = r.i(2, 5), k = r.i(-2, 2); if (a * k + b === 0) return null; const v = n * a * (a * k + b) ** (n - 1);
      return { q: `Use the chain rule to find ${m(`f'(${k})`)} for ${m(`f(x) = (${PT([a, b])})^{${n}}`)}.`, a: m(String(v)), s: [D(`f'(x) = ${n}(${PT([a, b])})^{${n - 1}}(${a})`), D(`= ${n * a}(${PT([a, b])})^{${n - 1}}`), D(`f'(${k}) = ${n * a}(${a * k + b})^{${n - 1}}`), D(`= ${v}`)], c: num(v) }; }
  ],
  m: [
    r => { const a = r.nz(1, 4), k = r.nz(-3, 3), n = r.i(2, 7); const b = n * n - a * k * k; const v = q(a * k, n);
      return { q: `Find ${m(`f'(${k})`)} for ${m(`f(x) = \\sqrt{${cf(a)}x^{2}${sg(b)}}`)}.`, a: m(v.tex()), s: [D(`f(x) = (${cf(a)}x^{2}${sg(b)})^{\\frac{1}{2}}`), D(`f'(x) = \\frac{1}{2}(${cf(a)}x^{2}${sg(b)})^{-\\frac{1}{2}}(${2 * a}x)`), D(`= \\frac{${cf(a)}x}{\\sqrt{${cf(a)}x^{2}${sg(b)}}}`), D(`f'(${k}) = \\frac{${a * k}}{\\sqrt{${n * n}}}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  h: [
    r => { const a = r.nz(-3, 3), b = r.i(-4, 4), n = r.i(2, 4), k = r.i(-2, 2); const u = a * k + b; const v = u ** n + k * n * a * u ** (n - 1);
      return { q: `Differentiate ${m(`f(x) = x(${PT([a, b])})^{${n}}`)} and evaluate ${m(`f'(${k})`)}.`, a: m(String(v)), s: [D(`f'(x) = (1)(${PT([a, b])})^{${n}} + x\\cdot${n}(${PT([a, b])})^{${n - 1}}(${a})`), D(`f'(${k}) = (${u})^{${n}} + (${k})(${n})(${u})^{${n - 1}}(${a})`), D(`= ${v}`)], c: num(v) }; }
  ]
};
U['2.7'] = {
  e: [
    r => { const A = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6), r.i(-8, 8), r.i(-9, 9)], k = r.i(-2, 2); const d2 = dP(dP(A)), v = ev(d2, k);
      return { q: `Determine ${m(`f''(${k})`)} for ${m(`f(x) = ${PT(A)}`)}.`, a: m(v.tex()), s: [D(`f'(x) = ${PT(dP(A))}`), D(`f''(x) = ${PT(d2)}`), D(`f''(${k}) = ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const a = r.nz(-3, 3), b = r.i(-4, 4), n = r.i(3, 5), k = r.i(-2, 2); const v = n * (n - 1) * a * a * (a * k + b) ** (n - 2);
      return { q: `Determine ${m(`f''(${k})`)} for ${m(`f(x) = (${PT([a, b])})^{${n}}`)}.`, a: m(String(v)), s: [D(`f'(x) = ${n * a}(${PT([a, b])})^{${n - 1}}`), D(`f''(x) = ${n * (n - 1) * a * a}(${PT([a, b])})^{${n - 2}}`), D(`f''(${k}) = ${n * (n - 1) * a * a}(${a * k + b})^{${n - 2}}`), D(`= ${v}`)], c: num(v) }; }
  ],
  h: [
    r => { const a = r.pick([1, 2, -1]), t0 = r.i(1, 5), b = -3 * a * t0, c = r.i(-10, 10), d = r.i(0, 20);
      return { q: `The position of a particle is ${m(`s(t) = ${PT([a, b, c, d], 't')}`)}. When is the acceleration zero?`, a: m(`t = ${t0}`), s: [D(`v(t) = ${PT(dP([a, b, c, d]), 't')}`), D(`a(t) = ${PT(dP(dP([a, b, c, d])), 't')}`), D(`${PT(dP(dP([a, b, c, d])), 't')} = 0`), D(`t = ${t0}`)], c: num(t0) }; }
  ]
};
U['2.8'] = {
  e: [
    r => { const v0 = r.pick([14.7, 19.6, 24.5, 29.4, 39.2]), h0 = r.i(1, 20), t = r.i(1, 3); const v = -9.8 * t + v0;
      return { q: `A flare's height, in metres, after ${m('t')} seconds is ${m(`h(t) = -4.9t^{2} + ${v0}t + ${h0}`)}. Determine its velocity and acceleration at ${m(`t = ${t}`)} s.`, a: m(`v(${t}) = ${+v.toFixed(2)}\\text{ m/s},\\ a = -9.8\\text{ m/s}^{2}`), s: [D(`v(t) = -9.8t + ${v0}`), D(`v(${t}) = -9.8(${t}) + ${v0}`), D(`= ${+v.toFixed(2)}`), D(`a(t) = -9.8`)], c: nums(['Velocity (m/s)', 'Acceleration (m/s²)'], [v, -9.8]) }; }
  ],
  m: [
    r => { const v0 = r.pick([14.7, 19.6, 24.5, 29.4, 39.2]), h0 = r.i(1, 20); const tm = v0 / 9.8, hm = -4.9 * tm * tm + v0 * tm + h0;
      return { q: `A ball's height, in metres, after ${m('t')} seconds is ${m(`h(t) = -4.9t^{2} + ${v0}t + ${h0}`)}. When does it reach its maximum height, and what is that height?`, a: m(`t = ${+tm.toFixed(2)}\\text{ s},\\ h = ${+hm.toFixed(2)}\\text{ m}`), s: [D(`v(t) = -9.8t + ${v0}`), D(`-9.8t + ${v0} = 0`), D(`t = ${+tm.toFixed(2)}`), D(`h(${+tm.toFixed(2)}) = ${+hm.toFixed(2)}`)], c: nums(['Time (s)', 'Max height (m)'], [tm, hm], 0.02) }; }
  ],
  h: [
    r => { const v0 = r.pick([14.7, 19.6, 24.5, 29.4]), h0 = r.i(2, 30); const tg = (v0 + Math.sqrt(v0 * v0 + 4 * 4.9 * h0)) / 9.8, vg = -9.8 * tg + v0;
      return { q: `A ball's height, in metres, is ${m(`h(t) = -4.9t^{2} + ${v0}t + ${h0}`)}. When does it hit the ground, and with what velocity? Round to two decimal places.`, a: m(`t \\approx ${fx(tg)}\\text{ s},\\ v \\approx ${fx(vg)}\\text{ m/s}`), s: [D(`-4.9t^{2} + ${v0}t + ${h0} = 0`), D(`t = \\frac{-${v0} - \\sqrt{${v0}^{2} - 4(-4.9)(${h0})}}{2(-4.9)}`), D(`t \\approx ${fx(tg)}`), D(`v(${fx(tg)}) = -9.8(${fx(tg)}) + ${v0}`), D(`\\approx ${fx(vg)}`)], c: { t: 'nums', labels: ['Time (s)', 'Velocity (m/s)'], v: [tg, vg], tol: 0.02 } }; },
    r => { const a = r.pick([20, 30, 40, 50]), b = r.pick([0.01, 0.02, 0.05]), x0 = r.pick([100, 200, 300, 400]); const mr = a - 2 * b * x0;
      return { q: `The demand function for a product is ${m(`p(x) = ${a} - ${b}x`)} dollars, where ${m('x')} is the number sold. Determine the marginal revenue when ${x0} are sold.`, a: m(`R'(${x0}) = ${+mr.toFixed(2)}\\text{ dollars per item}`), s: [D(`R(x) = x(${a} - ${b}x)`), D(`= ${a}x - ${b}x^{2}`), D(`R'(x) = ${a} - ${+(2 * b).toFixed(2)}x`), D(`R'(${x0}) = ${+mr.toFixed(2)}`)], c: num(mr, 0.01) }; }
  ]
};

/* ================= UNIT 3 ================= */
function cubicWithCrit(r, p, s, k) { const d = scaleP(fromRoots([p, s]), 3 * k); const A = [d[0].div(3), d[1].div(2), d[2], q(r.i(-9, 9))]; return A.every(x => x.isInt()) ? A : null; }
U['3.1'] = {
  e: [
    r => { const [p, s] = r.distinct(2, -8, 8), k = r.pick([1, 2, 3, -1]); const d = scaleP(fromRoots([p, s]), k);
      return { q: `Determine algebraically the values of ${m('x')} for which ${m(`f'(x) = ${PT(d)}`)} equals zero.`, a: m(`x = ${Math.min(p, s)} \\text{ and } x = ${Math.max(p, s)}`), s: [D(`${PT(d)} = 0`), D(`${cf(k)}${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`)], c: set('x-values', [p, s]) }; }
  ],
  m: [
    r => { const [p, s] = r.distinct(2, -5, 5).sort((a, b) => a - b), k = r.pick([1, -1, 2]); const A = cubicWithCrit(r, p, s, k); if (!A) return null; const d = dP(A), sgns = signsOf(x => ev(d, x).v, [p, s]), want = r.pick(['+', '-']); const right = ivFrom([p, s], sgns, want);
      return { q: `Find the intervals on which ${m(`f(x) = ${PT(A)}`)} is ${want === '+' ? 'increasing' : 'decreasing'}.`, a: m(right), s: [D(`f'(x) = ${PT(d)}`), D(`= ${3 * k}${rootFactor(p)}${rootFactor(s)}`), `Critical numbers: ${m(`x = ${p}`)} and ${m(`x = ${s}`)}.`, signChart([p, s], sgns), D(right)], c: mc(r, right, [ivFrom([p, s], sgns, want === '+' ? '-' : '+'), `x \\in (${p}, ${s})`, `x \\in (-\\infty, ${p}) \\cup (${s}, \\infty)`].filter(o => o !== right)) }; }
  ],
  h: [
    r => { const [p, s] = r.distinct(2, -4, 4, [0]).sort((a, b) => a - b), k = r.pick([1, 2, 4, -4]); const d = scaleP(mulC([1, 0], fromRoots([p, s])), k); // f'(x) = k x (x-p)(x-s)
      const A = [d[0].div(4), d[1].div(3), d[2].div(2), q(0), q(r.i(-9, 9))]; const crit = [p, s, 0].sort((a, b) => a - b), sgns = signsOf(x => ev(d, x).v, crit), want = r.pick(['+', '-']); const right = ivFrom(crit, sgns, want);
      return { q: `Find the intervals on which ${m(`f(x) = ${PT(A)}`)} is ${want === '+' ? 'increasing' : 'decreasing'}.`, a: m(right), s: [D(`f'(x) = ${PT(d)}`), D(`= ${k === 1 ? '' : k}x${rootFactor(p)}${rootFactor(s)}`), `Critical numbers: ${m(crit.join(',\\ '))}.`, signChart(crit, sgns), D(right)], c: mc(r, right, [ivFrom(crit, sgns, want === '+' ? '-' : '+'), `x \\in (${crit[0]}, ${crit[2]})`, `x \\in (-\\infty, ${crit[1]})`].filter(o => o !== right)) }; }
  ]
};
U['3.2'] = {
  e: [
    r => { const [p, s] = r.distinct(2, -5, 5), k = r.pick([1, -1, 2]); const A = cubicWithCrit(r, p, s, k); if (!A) return null;
      return { q: `Find the critical numbers of ${m(`f(x) = ${PT(A)}`)}.`, a: m(`x = ${Math.min(p, s)},\\ x = ${Math.max(p, s)}`), s: [D(`f'(x) = ${PT(dP(A))}`), D(`${PT(dP(A))} = 0`), D(`${3 * k}${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`)], c: set('Critical numbers', [p, s]) }; }
  ],
  m: [
    r => { const [p, s] = r.distinct(2, -3, 3).sort((a, b) => a - b), k = r.pick([1, -1]); const A = cubicWithCrit(r, p, s, k); if (!A) return null; const lo = p - r.i(1, 2), hi = s + r.i(1, 2); const pts = [lo, p, s, hi].map(x => [x, ev(A, x).v]); const mx = Math.max(...pts.map(t => t[1])), mn = Math.min(...pts.map(t => t[1]));
      return { q: `Determine the absolute maximum and minimum values of ${m(`f(x) = ${PT(A)}`)} on ${m(`x \\in [${lo}, ${hi}]`)}.`, a: `max ${m(mx)}, min ${m(mn)}`, s: [D(`f'(x) = ${PT(dP(A))}`), `Critical numbers: ${m(`x = ${p}`)} and ${m(`x = ${s}`)}. Check them and the endpoints:`, ...pts.map(([x, y]) => D(`f(${x}) = ${y}`)), `Absolute maximum ${m(mx)}, absolute minimum ${m(mn)}.`], c: nums(['Absolute maximum', 'Absolute minimum'], [mx, mn]) }; }
  ],
  h: [
    r => { const [p, s] = r.distinct(2, -4, 4).sort((a, b) => a - b), k = r.pick([1, -1, 2]); const A = cubicWithCrit(r, p, s, k); if (!A) return null; const d = dP(A), sgns = signsOf(x => ev(d, x).v, [p, s]); const xmax = sgns[0] === '+' ? p : s, xmin = xmax === p ? s : p;
      return { q: `Find the coordinates of the local maximum and local minimum of ${m(`f(x) = ${PT(A)}`)}.`, a: `local max ${m(`(${xmax}, ${ev(A, xmax).tex()})`)}, local min ${m(`(${xmin}, ${ev(A, xmin).tex()})`)}`, s: [D(`f'(x) = ${PT(d)}`), D(`= ${3 * k}${rootFactor(p)}${rootFactor(s)}`), signChart([p, s], sgns), `${m("f'(x)")} changes from + to − at ${m('x = ' + xmax)} (local maximum) and from − to + at ${m('x = ' + xmin)} (local minimum).`, D(`f(${xmax}) = ${ev(A, xmax).tex()}`), D(`f(${xmin}) = ${ev(A, xmin).tex()}`)], c: nums(['Local max y', 'Local min y'], [ev(A, xmax), ev(A, xmin)]) }; }
  ]
};
U['3.3'] = {
  e: [
    r => { const A = [r.nz(-3, 3), r.i(-6, 6), r.i(-8, 8), r.i(-9, 9)], k = r.i(-3, 3); const d2 = dP(dP(A)), v = ev(d2, k);
      return { q: `Find ${m(`f''(${k})`)} for ${m(`f(x) = ${PT(A)}`)}. Is the graph concave up or concave down there?`, a: `${m(`f''(${k}) = ${v.tex()}`)}; ${v.v > 0 ? 'concave up' : v.v < 0 ? 'concave down' : 'neither (possible point of inflection)'}`, s: [D(`f'(x) = ${PT(dP(A))}`), D(`f''(x) = ${PT(d2)}`), D(`f''(${k}) = ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const a = r.pick([1, -1, 2]), x0 = r.i(-3, 3), b = -3 * a * x0, c = r.i(-6, 6), d = r.i(-9, 9); const A = [a, b, c, d], y0 = ev(A, x0);
      return { q: `Find the point of inflection of ${m(`f(x) = ${PT(A)}`)}.`, a: m(`(${x0}, ${y0.tex()})`), s: [D(`f'(x) = ${PT(dP(A))}`), D(`f''(x) = ${PT(dP(dP(A)))}`), D(`${PT(dP(dP(A)))} = 0`), D(`x = ${x0}`), `${m("f''(x)")} changes sign at ${m('x = ' + x0)}.`, D(`f(${x0}) = ${y0.tex()}`)], c: nums(['x', 'y'], [x0, y0]) }; }
  ],
  h: [
    r => { const [p, s] = r.distinct(2, -4, 4), k = r.pick([1, -1, 2]); const A = cubicWithCrit(r, p, s, k); if (!A) return null; const x = r.pick([p, s]); const v = ev(dP(dP(A)), x); const ans = v.v < 0 ? 'Local maximum' : 'Local minimum';
      return { q: `Use the second derivative test to classify the critical point of ${m(`f(x) = ${PT(A)}`)} at ${m('x = ' + x)}.`, a: ans, s: [D(`f'(x) = ${PT(dP(A))}`), D(`f''(x) = ${PT(dP(dP(A)))}`), D(`f''(${x}) = ${v.tex()}`), v.v < 0 ? `${m(`f''(${x}) < 0`)}: concave down, so a local maximum.` : `${m(`f''(${x}) > 0`)}: concave up, so a local minimum.`], c: mc(r, ans, ['Local maximum', 'Local minimum', 'Point of inflection']) }; }
  ]
};
U['3.4'] = {
  e: [
    r => { const a = r.i(-9, 9), b = r.i(1, 6); if (Math.abs(a) === b) return null;
      return { q: `Find the equations of the vertical asymptotes of ${m(`f(x) = \\frac{x${sg(a)}}{x^{2} - ${b * b}}`)}.`, a: m(`x = ${-b} \\text{ and } x = ${b}`), s: [D(`x^{2} - ${b * b} = 0`), D(`x = \\pm ${b}`), 'The numerator is not zero there, so these are vertical asymptotes.'], c: set('x-values', [b, -b]) }; }
  ],
  m: [
    r => { const a = r.nz(-5, 5), k = r.nz(-6, 6), side = r.pick([1, -1]); const sgn = Math.sign(k) * side; const right = `f(x) \\to ${sgn > 0 ? '\\infty' : '-\\infty'}`;
      return { q: `For ${m(`f(x) = \\frac{${k}}{x${sg(-a)}}`)}, evaluate ${m(`\\lim_{x \\to ${a}^{${side > 0 ? '+' : '-'}}} f(x)`)}.`, a: m(right), s: [`As ${m(`x \\to ${a}^{${side > 0 ? '+' : '-'}}`)}, the denominator is a small ${side > 0 ? 'positive' : 'negative'} number.`, D(right)], c: mc(r, right, ['f(x) \\to \\infty', 'f(x) \\to -\\infty', 'f(x) \\to 0']) }; }
  ],
  h: [
    r => { const a = r.i(1, 6), y = q(1, 2 * a);
      return { q: `Find the local maximum point of ${m(`f(x) = \\frac{x}{x^{2} + ${a * a}}`)}.`, a: m(`\\left(${a}, ${y.tex()}\\right)`), s: [D(`f'(x) = \\frac{(1)(x^{2} + ${a * a}) - x(2x)}{(x^{2} + ${a * a})^{2}}`), D(`= \\frac{${a * a} - x^{2}}{(x^{2} + ${a * a})^{2}}`), D(`${a * a} - x^{2} = 0`), D(`x = \\pm ${a}`), signChart([-a, a], ['-', '+', '-']), `The local maximum is at ${m('x = ' + a)}:`, D(`f(${a}) = \\frac{${a}}{${2 * a * a}}`), D(`= ${y.tex()}`)], c: nums(['x', 'y'], [a, y]) }; }
  ]
};
U['3.8'] = {
  e: [
    r => { const L = r.pick([40, 60, 80, 100, 120, 200, 240]);
      return { q: `A farmer has ${L} m of fencing to enclose a rectangular field along a straight river (no fence along the river). Find the dimensions that maximize the area.`, a: `${m(`${L / 4}\\text{ m}`)} (two sides) by ${m(`${L / 2}\\text{ m}`)} (side parallel to the river)`,
        s: [`Let ${m('x')} be each side perpendicular to the river. Then the side along the river is ${m(`${L} - 2x`)}.`, D(`A(x) = x(${L} - 2x)`), D(`= ${L}x - 2x^{2}`), D(`A'(x) = ${L} - 4x`), D(`${L} - 4x = 0`), D(`x = ${L / 4}`), `The other side is ${m(`${L} - 2(${L / 4})`)} ${m(`= ${L / 2}`)} m.`], c: nums(['Perpendicular side (m)', 'Parallel side (m)'], [L / 4, L / 2]) }; }
  ],
  m: [
    r => { const k = r.pick([2, 3, 4]), F = r.pick([120, 240, 360, 480]); const len = F / 4, w = F / (2 * (k + 1));
      return { q: `A farmer has ${F} m of fencing to build a rectangular enclosure divided into ${k} equal pens by ${k - 1} fence${k - 1 > 1 ? 's' : ''} parallel to the width. Find the dimensions that maximize the total area.`, a: m(`L = ${+len.toFixed(2)}\\text{ m},\\ W = ${+w.toFixed(2)}\\text{ m}`),
        s: [D(`2L + ${k + 1}W = ${F}`), D(`L = ${F / 2} - ${+((k + 1) / 2).toFixed(1)}W`), D(`A(W) = W(${F / 2} - ${+((k + 1) / 2).toFixed(1)}W)`), D(`A'(W) = ${F / 2} - ${k + 1}W`), D(`W = ${+w.toFixed(2)}`), D(`L = ${+len.toFixed(2)}`)], c: { t: 'nums', labels: ['Length L (m)', 'Width W (m)'], v: [len, w], tol: 0.02 } }; }
  ],
  h: [
    r => { const s = r.pick([12, 18, 24, 30, 36, 60]); const x = s / 6, V = x * (s - 2 * x) ** 2;
      return { q: `An open-top box is made from a ${s} cm by ${s} cm sheet by cutting equal squares from the corners. Find the side of the squares that maximizes the volume, and the maximum volume.`, a: m(`x = ${x}\\text{ cm},\\ V = ${V}\\text{ cm}^{3}`), s: [D(`V(x) = x(${s} - 2x)^{2}`), D(`V'(x) = (${s} - 2x)^{2} - 4x(${s} - 2x)`), D(`= (${s} - 2x)(${s} - 6x)`), D(`x = ${x} \\text{ or } x = ${s / 2}`), `${m(`x = ${s / 2}`)} gives no box, so ${m(`x = ${x}`)} cm.`, D(`V(${x}) = ${V}`)], c: nums(['x (cm)', 'Volume (cm³)'], [x, V]) }; },
    r => { const V = r.pick([500, 1000, 2000, 330, 750]); const rr = Math.cbrt(V / (2 * Math.PI)), h = V / (Math.PI * rr * rr);
      return { q: `A closed cylindrical can must hold ${V} cm³. Find the radius and height that use the least material. Round to two decimal places.`, a: m(`r \\approx ${fx(rr)}\\text{ cm},\\ h \\approx ${fx(h)}\\text{ cm}`), s: [D(`h = \\frac{${V}}{\\pi r^{2}}`), D(`A(r) = 2\\pi r^{2} + 2\\pi r\\left(\\frac{${V}}{\\pi r^{2}}\\right)`), D(`= 2\\pi r^{2} + \\frac{${2 * V}}{r}`), D(`A'(r) = 4\\pi r - \\frac{${2 * V}}{r^{2}}`), D(`r^{3} = \\frac{${V}}{2\\pi}`), D(`r \\approx ${fx(rr)}`), D(`h \\approx ${fx(h)}`)], c: { t: 'nums', labels: ['Radius (cm)', 'Height (cm)'], v: [rr, h], tol: 0.02 } }; }
  ]
};

Object.assign(M.BANK, U);
C.setLessons('1', [['1.1', 'Review of Prerequisite Skills'], ['1.2', 'Review of Slope'], ['1.3', 'The Tangent Investigation'], ['1.4', 'Rates of Change'], ['1.5', 'The Limit of a Function'], ['1.7', 'Properties of Limits'], ['1.8', 'Continuity']]);
C.setLessons('2', [['2.1', 'Intro to Derivatives'], ['2.2', 'The Derivative (First Principles)'], ['2.3', 'Derivatives of Polynomial Functions'], ['2.4', 'The Product Rule'], ['2.5', 'The Quotient Rule'], ['2.6', 'The Chain Rule'], ['2.7', 'Derivatives of Derivatives'], ['2.8', 'Velocity, Acceleration and Rates of Change']]);
C.setLessons('3', [['3.1', 'Increasing and Decreasing Functions'], ['3.2', 'Maxima and Minima'], ['3.3', 'Concavity and the Second Derivative Test'], ['3.4', 'Simple Rational Functions'], ['3.8', 'Optimization Problems']]);
})();
