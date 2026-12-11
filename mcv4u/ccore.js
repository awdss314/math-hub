/* MCV4U core lessons: more question types (four per level) in the lessons that matter most for tests and the exam */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, C = M.HC, B = M.BANK;
const { Q, q, P, m, D, mc, num, nums, set, DESMOS, fromRoots, rootFactor, evalC, mulC } = H;
const { PT, dP, fx, cf, sg, lineTeX, tangentLines, signChart, vT, dot, mag, cross, sqrtT, deg } = C;
const add = (L, lv, ...fns) => B[L][lv].push(...fns);
const d2 = x => fx(x, 2), d1 = x => fx(x, 1);
const nv = (labels, v, tol) => ({ t: 'nums', labels, v, tol });
const setT = (label, v, tol = 0.006) => ({ t: 'set', label, v, tol });
const ev = (A, x) => evalC(A, x);
const lin = (b, c, v = 'x') => `${cf(b)}${v}${sg(c)}`;
const iv = (lo, hi) => `(${lo === null ? '-\\infty' : Q.of(lo).tex()}, ${hi === null ? '\\infty' : Q.of(hi).tex()})`;
// intervals where the sign is `want`, from sorted critical values and their signs
const ivText = (crit, signs, want) => { const pts = [null, ...crit, null], out = []; for (let i = 0; i < signs.length; i++) if (signs[i] === want) out.push(iv(pts[i], pts[i + 1])); return out.length ? `x \\in ${out.join(' \\cup ')}` : '\\text{nowhere}'; };
const und = (html, at) => { let k = -1; return html.replace(/<td><b>0<\/b><\/td>/g, s => (++k, at.includes(k) ? '<td><b>und</b></td>' : s)); };
const signsAt = (f, crit) => { const pts = [-Infinity, ...crit.map(c => Q.of(c).v), Infinity], out = []; for (let i = 0; i < pts.length - 1; i++) { const lo = pts[i], hi = pts[i + 1], t = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2; out.push(f(t) > 0 ? '+' : '-'); } return out; };

/* ---------- 1.7 Properties of Limits ---------- */
add('1.7', 'e',
  r => { const a = r.i(-3, 3), A = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6)], Bv = [r.nz(-3, 3), r.i(-6, 6)], den = ev(Bv, a); if (den.n === 0) return null; const v = ev(A, a).div(den);
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{${PT(A)}}{${PT(Bv)}}`)}.`, a: m(v.tex()), s: ['The denominator is not 0 at this value, so substitute directly:', D(`= \\frac{${ev(A, a).tex()}}{${den.tex()}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const n = r.i(1, 8), c = r.i(-6, 6), a = n * n - c;
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\sqrt{x${sg(c)}}`)}.`, a: m(String(n)), s: [D(`= \\sqrt{${a}${sg(c)}}`), D(`= \\sqrt{${n * n}}`), D(`= ${n}`)], c: num(n) }; });
add('1.7', 'm',
  r => { const a = r.nz(-4, 4), v = 3 * a * a, a3 = a ** 3;
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{x^{3} ${a3 < 0 ? '+' : '-'} ${Math.abs(a3)}}{x${sg(-a)}}`)}.`, a: m(String(v)), s: ['Factor the difference (or sum) of cubes:', D(`= \\lim_{x \\to ${a}} \\frac{(x${sg(-a)})(x^{2}${sg(a)}x + ${a * a})}{x${sg(-a)}}`.replace(/ ([+-]) 1x/, ' $1 x')), D(`= (${a})^{2} + (${a})(${a}) + ${a * a}`), D(`= ${v}`)], c: num(v) }; },
  r => { const [a, p] = r.distinct(2, -5, 5), b = r.nz(-5, 5); if (b === a || b === p || p === -a) return null; const v = q(a - p, a - b).mul(1); const top = fromRoots([a, p]), bot = fromRoots([a, b]), val = q(a - p, a - b);
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{${PT(top)}}{${PT(bot)}}`)}.`, a: m(val.tex()), s: ['Substituting gives 0/0, so factor:', D(`= \\lim_{x \\to ${a}} \\frac{${rootFactor(a)}${rootFactor(p)}}{${rootFactor(a)}${rootFactor(b)}}`), D(`= \\lim_{x \\to ${a}} \\frac{${rootFactor(p).replace(/^\(|\)$/g, '')}}{${rootFactor(b).replace(/^\(|\)$/g, '')}}`), D(`= \\frac{${a}${sg(-p)}}{${a}${sg(-b)}}`), D(`= ${val.tex()}`)], c: num(val) }; });
add('1.7', 'h',
  r => { const n = r.i(1, 9), a = n * n;
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{x - ${a}}{\\sqrt{x} - ${n}}`)}.`, a: m(String(2 * n)), s: ['Multiply by the conjugate of the denominator:', D(`= \\lim_{x \\to ${a}} \\frac{(x - ${a})(\\sqrt{x} + ${n})}{x - ${a}}`), D(`= \\lim_{x \\to ${a}} (\\sqrt{x} + ${n})`), D(`= ${2 * n}`)], c: num(2 * n) }; });

/* ---------- 2.3 Derivatives of Polynomial Functions ---------- */
add('2.3', 'e',
  r => { const k = r.nz(-8, 8), n = r.i(1, 3), x0 = r.pick([1, -1, 2]), v = q(-n * k, x0 ** (n + 1));
    return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = \\frac{${k}}{x${n > 1 ? `^{${n}}` : ''}}`)}.`, a: m(v.tex()), s: [D(`f(x) = ${cf(k)}x^{-${n}}`), D(`f'(x) = ${-n * k}x^{-${n + 1}}`), D(`= \\frac{${-n * k}}{x^{${n + 1}}}`), D(`f'(${x0}) = \\frac{${-n * k}}{${P(x0)}^{${n + 1}}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const A = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6), r.i(-9, 9)], x0 = r.i(-3, 3), s = ev(dP(A), x0);
    return { q: `Determine the slope of the tangent to ${m(`y = ${PT(A)}`)} at ${m(`x = ${x0}`)}.`, a: m(`m = ${s.tex()}`), s: [D(`y' = ${PT(dP(A))}`), D(`y'(${x0}) = ${s.tex()}`)], c: num(s) }; });
add('2.3', 'm',
  r => { const a = r.nz(-3, 3), b = r.i(-6, 6), c = r.i(-9, 9), x0 = r.i(-4, 4), mm = 2 * a * x0 + b, y0 = a * x0 * x0 + b * x0 + c, k = r.i(-9, 9);
    return { q: `At what point on ${m(`y = ${PT([a, b, c])}`)} is the tangent parallel to the line ${m(`y = ${mm === 0 ? k : `${cf(mm)}x${sg(k)}`}`)}?`, a: m(`(${x0}, ${y0})`), s: [`Parallel lines have the same slope, ${m(mm)}.`, D(`y' = ${PT([2 * a, b])}`), D(`${PT([2 * a, b])} = ${mm}`), D(`x = ${x0}`), D(`y = ${y0}`)], c: nums(['x', 'y'], [x0, y0]) }; },
  r => { const a = r.nz(-3, 3), b = r.i(-6, 6), c = r.i(-9, 9), x0 = r.i(-3, 3), s = 2 * a * x0 + b; if (s === 0) return null; const y0 = a * x0 * x0 + b * x0 + c, n = q(-1, s), bb = Q.of(y0).sub(n.mul(x0));
    return { q: `Determine the equation of the normal line to ${m(`y = ${PT([a, b, c])}`)} at ${m(`x = ${x0}`)}. (The normal is perpendicular to the tangent.)`, a: m(lineTeX(n, bb)), s: [D(`y' = ${PT([2 * a, b])}`), D(`m_{\\text{tangent}} = ${s}`), D(`m_{\\text{normal}} = ${n.tex()}`), D(`y(${x0}) = ${y0}`), D(`y - ${P(y0)} = ${n.tex()}(x - ${P(x0)})`), D(lineTeX(n, bb))], c: nums(['Slope', 'y-intercept'], [n, bb]) }; });
add('2.3', 'h',
  r => { const a = r.nz(-4, 4), b = r.i(-6, 6), p = a + b, s = 2 * a + b;
    return { q: `The graph of ${m('f(x) = ax^{2} + bx')} passes through ${m(`(1, ${p})`)} and has a tangent with slope ${s} there. Determine ${m('a')} and ${m('b')}.`, a: m(`a = ${a},\\ b = ${b}`), s: [D(`f(1) = a + b`), D(`a + b = ${p}`), D(`f'(x) = 2ax + b`), D(`2a + b = ${s}`), 'Subtract the first equation from the second:', D(`a = ${a}`), D(`b = ${b}`)], c: nums(['a', 'b'], [a, b]) }; });

/* ---------- 2.4 The Product Rule ---------- */
add('2.4', 'e',
  r => { const a = r.nz(-4, 4), b = r.i(-5, 5), x0 = r.i(-2, 2), v = 3 * x0 * x0 * (a * x0 + b) + x0 ** 3 * a;
    return { q: `Use the product rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = x^{3}(${PT([a, b])})`)}.`, a: m(String(v)), s: [D(`f'(x) = 3x^{2}(${PT([a, b])}) + x^{3}(${a})`), D(`f'(${x0}) = 3(${x0})^{2}(${a * x0 + b}) + (${x0})^{3}(${a})`), D(`= ${v}`)], c: num(v) }; },
  r => { const a = r.i(-5, 5), b = r.i(-5, 5), x0 = r.i(-2, 2), v = 2 * x0 * (x0 * x0 + b) + (x0 * x0 + a) * 2 * x0;
    return { q: `Use the product rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = (${PT([1, 0, a])})(${PT([1, 0, b])})`)}.`, a: m(String(v)), s: [D(`f'(x) = 2x(${PT([1, 0, b])}) + (${PT([1, 0, a])})(2x)`), D(`f'(${x0}) = 2(${x0})(${x0 * x0 + b}) + (${x0 * x0 + a})(2)(${x0})`), D(`= ${v}`)], c: num(v) }; });
add('2.4', 'm',
  r => { const n = r.i(1, 4), x0 = n * n, a = r.nz(-4, 4), b = r.i(-6, 6), v = q(a * x0 + b, 2 * n).add(a * n);
    return { q: `Use the product rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = \\sqrt{x}(${PT([a, b])})`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{1}{2\\sqrt{x}}(${PT([a, b])}) + \\sqrt{x}(${a})`), D(`f'(${x0}) = \\frac{${a * x0 + b}}{2(${n})} + ${n}(${a})`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const [a, b] = r.distinct(2, -5, 5), cs = H.mulC([1, -a], fromRoots([b, b])).map(x => Q.of(x)), x2 = q(2 * a + b, 3); if (x2.v === b) return null;
    return { q: `At what values of ${m('x')} does ${m(`f(x) = ${rootFactor(a)}${rootFactor(b)}^{2}`)} have a horizontal tangent?`, a: m(`x = ${[Q.of(b), x2].sort((u, v) => u.v - v.v).map(z => z.tex()).join(' \\text{ and } x = ')}`), s: [D(`f'(x) = (1)${rootFactor(b)}^{2} + ${rootFactor(a)}(2)${rootFactor(b)}`), D(`= ${rootFactor(b)}[${rootFactor(b).replace(/^\(|\)$/g, '')} + 2${rootFactor(a)}]`), D(`= ${rootFactor(b)}(${PT([3, -(2 * a + b)])})`), D(`x = ${b} \\text{ or } x = ${x2.tex()}`)], c: set('x-values', [b, x2]) }; });
add('2.4', 'h',
  r => { const a = r.nz(-2, 2), b = r.i(-3, 3), x0 = r.pick([-1, 1, 2]), u = a * x0 + b, y0 = x0 * x0 * u ** 3, s = 2 * x0 * u ** 3 + x0 * x0 * 3 * u * u * a, tl = tangentLines(x0, y0, s);
    return { q: `Determine the equation of the tangent to ${m(`y = x^{2}(${PT([a, b])})^{3}`)} at ${m(`x = ${x0}`)}.`, a: m(lineTeX(s, tl.b)), s: [D(`y' = 2x(${PT([a, b])})^{3} + x^{2}(3)(${PT([a, b])})^{2}(${a})`), D(`y'(${x0}) = 2(${x0})(${u})^{3} + (${x0})^{2}(3)(${u})^{2}(${a})`), D(`= ${s}`), D(`y(${x0}) = ${y0}`), ...tl.s], c: nums(['Slope', 'y-intercept'], [s, tl.b]) }; },
  r => { const a = r.nz(-3, 3), b = r.i(-4, 4), c = r.nz(-3, 3), d = r.i(-4, 4), e0 = r.nz(-3, 3), x0 = r.i(-2, 2), f = [a, b], g = [c, d], h = [1, e0]; const v = a * (c * x0 + d) * (x0 + e0) + (a * x0 + b) * c * (x0 + e0) + (a * x0 + b) * (c * x0 + d);
    return { q: `Use the product rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = (${PT(f)})(${PT(g)})(${PT(h)})`)}.`, a: m(String(v)), s: ["For three factors, (uvw)' = u'vw + uv'w + uvw':", D(`f'(x) = ${a}(${PT(g)})(${PT(h)}) + (${PT(f)})(${c})(${PT(h)}) + (${PT(f)})(${PT(g)})(1)`), D(`f'(${x0}) = ${a}(${c * x0 + d})(${x0 + e0}) + (${a * x0 + b})(${c})(${x0 + e0}) + (${a * x0 + b})(${c * x0 + d})`), D(`= ${v}`)], c: num(v) }; });

/* ---------- 2.5 The Quotient Rule ---------- */
add('2.5', 'e',
  r => { const a = r.nz(-6, 6), b = r.nz(-5, 5), x0 = r.i(-3, 3); if (x0 === b || a === -b) return null; const v = q(-a - b, (x0 - b) ** 2);
    return { q: `Use the quotient rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = \\frac{x${sg(a)}}{x${sg(-b)}}`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{(1)(x${sg(-b)}) - (x${sg(a)})(1)}{(x${sg(-b)})^{2}}`), D(`= \\frac{${-b - a}}{(x${sg(-b)})^{2}}`), D(`f'(${x0}) = \\frac{${-b - a}}{(${x0 - b})^{2}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const a = r.nz(-9, 9), x0 = r.pick([1, -1, 2, -2, 3]), v = q(x0 * x0 - a, x0 * x0);
    return { q: `Use the quotient rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = \\frac{x^{2}${sg(a)}}{x}`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{(2x)(x) - (x^{2}${sg(a)})(1)}{x^{2}}`), D(`= \\frac{x^{2}${sg(-a)}}{x^{2}}`), D(`f'(${x0}) = \\frac{${x0 * x0 - a}}{${x0 * x0}}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('2.5', 'm',
  r => { const a = r.i(1, 9), x0 = r.i(-3, 3), v = q(4 * a * x0, (x0 * x0 + a) ** 2);
    return { q: `Use the quotient rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = \\frac{x^{2} - ${a}}{x^{2} + ${a}}`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{2x(x^{2} + ${a}) - (x^{2} - ${a})(2x)}{(x^{2} + ${a})^{2}}`), D(`= \\frac{${4 * a}x}{(x^{2} + ${a})^{2}}`), D(`f'(${x0}) = \\frac{${4 * a * x0}}{${(x0 * x0 + a) ** 2}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const a = r.i(1, 6), k = r.nz(-5, 5);
    return { q: `At what values of ${m('x')} does ${m(`f(x) = \\frac{${cf(k)}x}{x^{2} + ${a * a}}`)} have a horizontal tangent?`, a: m(`x = ${-a} \\text{ and } x = ${a}`), s: [D(`f'(x) = \\frac{${k}(x^{2} + ${a * a}) - ${cf(k)}x(2x)}{(x^{2} + ${a * a})^{2}}`), D(`= \\frac{${k}(${a * a} - x^{2})}{(x^{2} + ${a * a})^{2}}`), D(`${a * a} - x^{2} = 0`), D(`x = \\pm ${a}`)], c: set('x-values', [-a, a]) }; });
add('2.5', 'h',
  r => { const a = r.nz(-4, 4), b = r.nz(-4, 4), x0 = r.i(-3, 3); if (x0 + b === 0) return null; const s = q(a * b, (x0 + b) ** 2); if (s.n === 0) return null; const y0 = q(a * x0, x0 + b), n = q(-1).div(s), bb = y0.sub(n.mul(x0));
    return { q: `Determine the equation of the normal line to ${m(`y = \\frac{${cf(a)}x}{x${sg(b)}}`)} at ${m(`x = ${x0}`)}.`, a: m(lineTeX(n, bb)), s: [D(`y' = \\frac{${a}(x${sg(b)}) - ${cf(a)}x(1)}{(x${sg(b)})^{2}}`), D(`= \\frac{${a * b}}{(x${sg(b)})^{2}}`), D(`m_{\\text{tangent}} = ${s.tex()}`), D(`m_{\\text{normal}} = ${n.tex()}`), D(`y(${x0}) = ${y0.tex()}`), D(`y - ${y0.ptex()} = ${n.tex()}(x - ${P(x0)})`), D(lineTeX(n, bb))], c: nums(['Slope', 'y-intercept'], [n, bb]) }; },
  r => { const mm = r.pick([1, 4, 9, 16, 25]), k = r.i(2, 10), tm = Math.sqrt(mm), Cm = q(k * tm, 2 * mm);
    return { q: `The concentration of a drug in the blood, in mg/L, is ${m(`C(t) = \\frac{${k}t}{t^{2} + ${mm}}`)} after ${m('t')} hours. Find ${m("C'(t)")}, then determine when the concentration is greatest and what it is.`, a: m(`t = ${tm}\\text{ h},\\ C = ${Cm.tex()}\\text{ mg/L}`), s: [D(`C'(t) = \\frac{${k}(t^{2} + ${mm}) - ${k}t(2t)}{(t^{2} + ${mm})^{2}}`), D(`= \\frac{${k}(${mm} - t^{2})}{(t^{2} + ${mm})^{2}}`), D(`${mm} - t^{2} = 0`), D(`t = ${tm}`), `${m("C'")} changes from positive to negative there, so it is a maximum.`, D(`C(${tm}) = \\frac{${k * tm}}{${2 * mm}}`), D(`= ${Cm.tex()}`)], c: nums(['Time (h)', 'Max concentration (mg/L)'], [tm, Cm]) }; });

/* ---------- 2.6 The Chain Rule ---------- */
add('2.6', 'e',
  r => { const a = r.nz(-3, 3), b = r.i(-5, 5), n = r.i(2, 4), x0 = r.i(-2, 2), v = n * (a * x0 * x0 + b) ** (n - 1) * 2 * a * x0;
    return { q: `Use the chain rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = (${PT([a, 0, b])})^{${n}}`)}.`, a: m(String(v)), s: [D(`f'(x) = ${n}(${PT([a, 0, b])})^{${n - 1}}(${2 * a}x)`.replace('^{1}', '').replace('(1x)', '(x)')), D(`f'(${x0}) = ${n}(${a * x0 * x0 + b})^{${n - 1}}(${2 * a * x0})`.replace('^{1}', '')), D(`= ${v}`)], c: num(v) }; },
  r => { const a = r.nz(-5, 5), n = r.i(1, 6), x0 = r.i(-3, 3), b = n * n - a * x0; const v = q(a, 2 * n);
    return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = \\sqrt{${PT([a, b])}}`)}.`, a: m(v.tex()), s: [D(`f(x) = (${PT([a, b])})^{\\frac{1}{2}}`), D(`f'(x) = \\frac{1}{2}(${PT([a, b])})^{-\\frac{1}{2}}(${a})`), D(`= \\frac{${a}}{2\\sqrt{${PT([a, b])}}}`), D(`f'(${x0}) = \\frac{${a}}{2\\sqrt{${n * n}}}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('2.6', 'm',
  r => { const a = r.nz(-2, 2), b = r.i(-3, 3), c = r.nz(-2, 2), d = r.i(-3, 3), x0 = r.i(-1, 1), u = a * x0 + b, w = c * x0 + d, v = 3 * u * u * a * w * w + u ** 3 * 2 * w * c;
    return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = (${PT([a, b])})^{3}(${PT([c, d])})^{2}`)}.`, a: m(String(v)), s: [D(`f'(x) = 3(${PT([a, b])})^{2}(${a})(${PT([c, d])})^{2} + (${PT([a, b])})^{3}(2)(${PT([c, d])})(${c})`), D(`f'(${x0}) = 3(${u})^{2}(${a})(${w})^{2} + (${u})^{3}(2)(${w})(${c})`), D(`= ${v}`)], c: num(v) }; },
  r => { const n = r.i(1, 4), x0 = r.i(1, 3), a = n ** 3 - x0 * x0, v = q(2 * x0, 3 * n * n);
    return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = \\sqrt[3]{x^{2}${sg(a)}}`)}.`, a: m(v.tex()), s: [D(`f(x) = (x^{2}${sg(a)})^{\\frac{1}{3}}`), D(`f'(x) = \\frac{1}{3}(x^{2}${sg(a)})^{-\\frac{2}{3}}(2x)`), D(`f'(${x0}) = \\frac{1}{3}(${n ** 3})^{-\\frac{2}{3}}(${2 * x0})`), D(`= \\frac{${2 * x0}}{3(${n * n})}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('2.6', 'h',
  r => { const a = r.i(1, 5), x0 = r.pick([-2, -1, 1, 2]), u = x0 * x0 - a, s = 3 * u * u * 2 * x0, y0 = u ** 3, tl = tangentLines(x0, y0, s);
    return { q: `Determine the equation of the tangent to ${m(`y = (x^{2} - ${a})^{3}`)} at ${m(`x = ${x0}`)}.`, a: m(lineTeX(s, tl.b)), s: [D(`y' = 3(x^{2} - ${a})^{2}(2x)`), D(`y'(${x0}) = 3(${u})^{2}(${2 * x0})`), D(`= ${s}`), D(`y(${x0}) = ${y0}`), ...tl.s], c: nums(['Slope', 'y-intercept'], [s, tl.b]) }; },
  r => { const [x0, n] = r.pick([[3, 5], [4, 5], [5, 13], [12, 13], [6, 10], [8, 10], [1, 2], [2, 3]]); const a = n * n - x0 * x0, v = q(a, n ** 3);
    return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = \\frac{x}{\\sqrt{x^{2} + ${a}}}`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{(1)\\sqrt{x^{2} + ${a}} - x\\left(\\frac{x}{\\sqrt{x^{2} + ${a}}}\\right)}{x^{2} + ${a}}`), 'Multiply the numerator and denominator by the square root:', D(`= \\frac{(x^{2} + ${a}) - x^{2}}{(x^{2} + ${a})^{\\frac{3}{2}}}`), D(`= \\frac{${a}}{(x^{2} + ${a})^{\\frac{3}{2}}}`), D(`f'(${x0}) = \\frac{${a}}{${n * n}^{\\frac{3}{2}}}`), D(`= ${v.tex()}`)], c: num(v) }; });

/* ---------- 2.8 Velocity, Acceleration and Rates of Change ---------- */
add('2.8', 'e',
  r => { const a = r.pick([1, 2]), b = r.i(-9, -1), c = r.i(1, 12), t = r.i(1, 5), v = 3 * a * t * t + 2 * b * t + c;
    return { q: `A particle's position is ${m(`s(t) = ${PT([a, b, c, 0], 't')}`)} metres after ${m('t')} seconds. Determine its velocity at ${m(`t = ${t}`)} s. Is it moving forward or backward?`, a: `${m(`${v}\\text{ m/s}`)}, ${v > 0 ? 'forward' : v < 0 ? 'backward' : 'at rest'}`, s: [D(`v(t) = ${PT([3 * a, 2 * b, c], 't')}`), D(`v(${t}) = ${v}`), v > 0 ? 'Positive: moving forward.' : v < 0 ? 'Negative: moving backward.' : 'Zero: at rest.'], c: num(v) }; },
  r => { const p = r.pick([40, 50, 60, 80]), k = r.pick([0.1, 0.2, 0.5]), x = r.pick([20, 40, 50, 60]), MR = p - 2 * k * x;
    return { q: `The revenue from selling ${m('x')} items is ${m(`R(x) = ${p}x - ${k}x^{2}`)} dollars. Determine the marginal revenue when ${x} items are sold.`, a: m(`\\$${fx(MR)}`), s: [D(`R'(x) = ${p} - ${+(2 * k).toFixed(2)}x`), D(`R'(${x}) = ${p} - ${+(2 * k).toFixed(2)}(${x})`), D(`= ${fx(MR)}`), `Selling one more item brings in about ${'$' + fx(MR)}.`], c: num(MR, 0.011) }; });
add('2.8', 'm',
  r => { const tc = r.i(1, 4), b = -3 * tc, c = r.i(-6, 9), d = r.i(0, 10), A = [1, b, c, d], v = 3 * tc * tc + 2 * b * tc + c;
    return { q: `A particle's position is ${m(`s(t) = ${PT(A, 't')}`)} metres. When is its acceleration zero, and what is its velocity at that time?`, a: m(`t = ${tc}\\text{ s},\\ v = ${v}\\text{ m/s}`), s: [D(`v(t) = ${PT([3, 2 * b, c], 't')}`), D(`a(t) = ${PT([6, 2 * b], 't')}`), D(`${PT([6, 2 * b], 't')} = 0`), D(`t = ${tc}`), D(`v(${tc}) = ${v}`)], c: nums(['Time (s)', 'Velocity (m/s)'], [tc, v]) }; },
  r => { const F = r.pick([1000, 2000]), v = r.i(5, 20), k = r.pick([0.01, 0.02, 0.05]), x = r.pick([100, 200, 300]), Cf = t => F + v * t + k * t * t, MC = v + 2 * k * x, act = Cf(x + 1) - Cf(x);
    return { q: `The cost of producing ${m('x')} items is ${m(`C(x) = ${F} + ${v}x + ${k}x^{2}`)} dollars. Compare the marginal cost at ${m(`x = ${x}`)} with the actual cost of producing item number ${x + 1}.`, a: m(`C'(${x}) = \\$${fx(MC)},\\ C(${x + 1}) - C(${x}) = \\$${fx(act)}`), s: [D(`C'(x) = ${v} + ${+(2 * k).toFixed(2)}x`), D(`C'(${x}) = ${fx(MC)}`), D(`C(${x + 1}) - C(${x}) = ${fx(Cf(x + 1))} - ${fx(Cf(x))}`), D(`= ${fx(act)}`), 'The marginal cost is a very good estimate of the cost of the next item.'], c: nv(['Marginal cost ($)', 'Actual cost ($)'], [MC, act], 0.011) }; });
add('2.8', 'h',
  r => { const p = r.i(1, 5), T = p + r.i(1, 5), s = t => t * t - 2 * p * t, dist = Math.abs(s(p) - s(0)) + Math.abs(s(T) - s(p));
    return { q: `A particle moves along a line with position ${m(`s(t) = t^{2} - ${2 * p}t`)} metres. Determine the total distance it travels from ${m('t = 0')} to ${m(`t = ${T}`)} s.`, a: m(`${dist}\\text{ m}`), s: [D(`v(t) = 2t - ${2 * p}`), D(`v = 0 \\text{ at } t = ${p}`), `The particle changes direction at ${m(`t = ${p}`)}, so add the distances on each part:`, D(`s(0) = 0,\\ s(${p}) = ${s(p)},\\ s(${T}) = ${s(T)}`), D(`|${s(p)} - 0| + |${s(T)} - (${s(p)})|`), D(`= ${dist}\\text{ m}`)], c: num(dist) }; });

/* ---------- 3.1 Increasing and Decreasing Functions ---------- */
add('3.1', 'e',
  r => { const [a, b] = r.distinct(2, -5, 5).sort((u, v) => u - v), sq = r.pick([a, b]), other = sq === a ? b : a, sgns = signsAt(x => (x - sq) ** 2 * (x - other), [a, b]), right = ivText([a, b], sgns, '+');
    return { q: `${m(`f'(x) = ${rootFactor(other)}${rootFactor(sq)}^{2}`)}. Use a sign chart to find where ${m('f')} is increasing.`, a: m(right), s: [`Critical numbers: ${m(`x = ${a}`)} and ${m(`x = ${b}`)}. The squared factor does not change sign.`, signChart([a, b], sgns), D(right)], c: set('Critical numbers', [a, b]) }; },
  r => { const A = [r.nz(-2, 2), r.i(-4, 4), r.i(-6, 6), r.i(-5, 5)], x0 = r.i(-3, 3), s = ev(dP(A), x0); if (s.n === 0) return null;
    return { q: `Is ${m(`f(x) = ${PT(A)}`)} increasing or decreasing at ${m(`x = ${x0}`)}?`, a: `${s.v > 0 ? 'Increasing' : 'Decreasing'} (${m(`f'(${x0}) = ${s.tex()}`)})`, s: [D(`f'(x) = ${PT(dP(A))}`), D(`f'(${x0}) = ${s.tex()}`), s.v > 0 ? 'Positive, so increasing.' : 'Negative, so decreasing.'], c: mc(r, s.v > 0 ? 'Increasing' : 'Decreasing', ['Increasing', 'Decreasing']) }; });
add('3.1', 'm',
  r => { const a = r.i(1, 3), k = r.pick([1, -1]), A = [k, 0, -2 * k * a * a, 0, 0], sgns = signsAt(x => k * x * (x * x - a * a), [-a, 0, a]), right = ivText([-a, 0, a], sgns, '+');
    return { q: `Find the intervals on which ${m(`f(x) = ${PT(A)}`)} is increasing.`, a: m(right), s: [D(`f'(x) = ${PT(dP(A))}`), D(`= ${4 * k}x(x + ${a})(x - ${a})`.replace('1x', 'x')), signChart([-a, 0, a], sgns), D(right)], c: set('Critical numbers', [-a, 0, a]) }; },
  r => { const a = r.i(1, 5), sgns = ['-', '+', '-'], right = `x \\in (${-a}, ${a})`;
    return { q: `Find the interval on which ${m(`f(x) = \\frac{x}{x^{2} + ${a * a}}`)} is increasing.`, a: m(right), s: [D(`f'(x) = \\frac{(x^{2} + ${a * a}) - x(2x)}{(x^{2} + ${a * a})^{2}}`), D(`= \\frac{${a * a} - x^{2}}{(x^{2} + ${a * a})^{2}}`), D(`x = \\pm ${a}`), signChart([-a, a], sgns), D(right)], c: set('Critical numbers', [-a, a]) }; });
add('3.1', 'h',
  r => { const a = r.nz(-4, 4), sgns = signsAt(x => x * (x - 2 * a) / (x - a) ** 2, [Math.min(0, 2 * a), a, Math.max(0, 2 * a)]), crit = [Math.min(0, 2 * a), a, Math.max(0, 2 * a)], inc = ivText(crit, sgns, '+'), dec = ivText(crit, sgns, '-');
    return { q: `Find the intervals of increase and decrease of ${m(`f(x) = \\frac{x^{2}}{x${sg(-a)}}`)}.`, a: `increasing ${m(inc)}; decreasing ${m(dec)}`, s: [D(`f'(x) = \\frac{2x(x${sg(-a)}) - x^{2}(1)}{(x${sg(-a)})^{2}}`), D(`= \\frac{x(x${sg(-2 * a)})}{(x${sg(-a)})^{2}}`), `Critical numbers ${m(`x = 0`)} and ${m(`x = ${2 * a}`)}; ${m('f')} is undefined at ${m(`x = ${a}`)}.`, und(signChart(crit, sgns), [1]), D(`\\text{increasing: } ${inc}`), D(`\\text{decreasing: } ${dec}`)], c: set('Critical numbers', [0, 2 * a]) }; },
  r => { const k = r.i(1, 3), a = k * k, sgns = signsAt(x => 4 * x * (x * x - a), [-k, 0, k]), dec = ivText([-k, 0, k], sgns, '-');
    return { q: `Find the intervals on which ${m(`f(x) = (x^{2} - ${a})^{2}`)} is decreasing.`, a: m(dec), s: [D(`f'(x) = 2(x^{2} - ${a})(2x)`), D(`= 4x(x + ${k})(x - ${k})`), signChart([-k, 0, k], sgns), D(dec)], c: set('Critical numbers', [-k, 0, k]) }; });

/* ---------- 3.2 Maxima and Minima ---------- */
add('3.2', 'e',
  r => { const a = r.i(1, 5), c = r.i(-9, 9);
    return { q: `Find the critical numbers of ${m(`f(x) = x^{3} - ${3 * a * a}x${sg(c)}`)}.`, a: m(`x = ${-a} \\text{ and } x = ${a}`), s: [D(`f'(x) = 3x^{2} - ${3 * a * a}`), D(`3(x + ${a})(x - ${a}) = 0`), D(`x = \\pm ${a}`)], c: set('Critical numbers', [-a, a]) }; },
  r => { const [a, b] = r.distinct(2, -5, 5).sort((u, v) => u - v), k = r.pick([1, -1]), sgns = k > 0 ? ['+', '-', '+'] : ['-', '+', '-'];
    return { q: `${m(`f'(x) = ${k < 0 ? '-' : ''}${rootFactor(a)}${rootFactor(b)}`)}. Use a sign chart to classify each critical number as a local maximum or minimum.`, a: `${m(`x = ${a}`)}: local ${k > 0 ? 'maximum' : 'minimum'}; ${m(`x = ${b}`)}: local ${k > 0 ? 'minimum' : 'maximum'}`, s: [signChart([a, b], sgns), `At ${m(`x = ${a}`)}, ${m("f'")} changes from ${sgns[0]} to ${sgns[1]}: local ${k > 0 ? 'maximum' : 'minimum'}.`, `At ${m(`x = ${b}`)}, ${m("f'")} changes from ${sgns[1]} to ${sgns[2]}: local ${k > 0 ? 'minimum' : 'maximum'}.`], c: mc(r, k > 0 ? `max at x = ${a}, min at x = ${b}` : `min at x = ${a}, max at x = ${b}`, [`max at x = ${a}, min at x = ${b}`, `min at x = ${a}, max at x = ${b}`, 'both maxima', 'both minima']) }; });
add('3.2', 'm',
  r => { const a = r.pick([1, -1]), h = r.i(-3, 3), k = r.i(-8, 8), lo = h - r.i(1, 3), hi = h + r.i(1, 4), f = x => a * (x - h) ** 2 + k, vals = [[lo, f(lo)], [h, f(h)], [hi, f(hi)]], mx = Math.max(...vals.map(v => v[1])), mn = Math.min(...vals.map(v => v[1])), A = [a, -2 * a * h, a * h * h + k];
    return { q: `Find the absolute maximum and minimum values of ${m(`f(x) = ${PT(A)}`)} on ${m(`x \\in [${lo}, ${hi}]`)}.`, a: m(`\\text{max} = ${mx},\\ \\text{min} = ${mn}`), s: [D(`f'(x) = ${PT([2 * a, -2 * a * h])}`), D(`x = ${h}`), ...vals.map(([x, y]) => D(`f(${x}) = ${y}`)), `Absolute maximum ${m(mx)}, absolute minimum ${m(mn)}.`], c: nums(['Maximum', 'Minimum'], [mx, mn]) }; },
  r => { const a = r.i(2, 6), lo = 1, hi = a + r.i(1, 6), f = x => q(x * x + a * a, x), vals = [lo, a, hi].map(x => [x, f(x)]), mx = vals.reduce((u, v) => (v[1].v > u[1].v ? v : u)), mn = vals.reduce((u, v) => (v[1].v < u[1].v ? v : u));
    return { q: `Find the absolute maximum and minimum values of ${m(`f(x) = x + \\frac{${a * a}}{x}`)} on ${m(`x \\in [1, ${hi}]`)}.`, a: m(`\\text{max} = ${mx[1].tex()},\\ \\text{min} = ${mn[1].tex()}`), s: [D(`f'(x) = 1 - \\frac{${a * a}}{x^{2}}`), D(`x^{2} = ${a * a}`), D(`x = ${a}`), `(${m(`x = ${-a}`)} is not in the interval.)`, ...vals.map(([x, y]) => D(`f(${x}) = ${y.tex()}`)), `Absolute maximum ${m(mx[1].tex())}, absolute minimum ${m(mn[1].tex())}.`], c: nums(['Maximum', 'Minimum'], [mx[1], mn[1]]) }; });
add('3.2', 'h',
  r => { const a = r.i(1, 3), c = r.i(-5, 10), A = [1, 0, -2 * a * a, 0, c], ymin = c - a ** 4;
    return { q: `Find the local maximum and local minimum points of ${m(`f(x) = ${PT(A)}`)}.`, a: m(`\\text{max } (0, ${c});\\ \\text{min } (${-a}, ${ymin}) \\text{ and } (${a}, ${ymin})`), s: [D(`f'(x) = 4x^{3} - ${4 * a * a}x`), D(`= 4x(x + ${a})(x - ${a})`), signChart([-a, 0, a], ['-', '+', '-', '+']), D(`f(0) = ${c}`), D(`f(\\pm ${a}) = ${ymin}`)], c: nums(['Local max y', 'Local min y'], [c, ymin]) }; },
  r => { const [p, s] = r.distinct(2, -5, 5); if ((p + s) % 2) return null; const b = -3 * (p + s) / 2, c = 3 * p * s;
    return { q: `${m(`f(x) = x^{3} + bx^{2} + cx`)} has critical numbers ${m(`x = ${p}`)} and ${m(`x = ${s}`)}. Determine ${m('b')} and ${m('c')}.`, a: m(`b = ${b},\\ c = ${c}`), s: [D("f'(x) = 3x^{2} + 2bx + c"), `Since ${m(p)} and ${m(s)} are the zeros of ${m("f'")}:`, D(`f'(x) = 3${rootFactor(p)}${rootFactor(s)}`), D(`= ${PT([3, -3 * (p + s), 3 * p * s])}`), D(`2b = ${-3 * (p + s)}`), D(`b = ${b}`), D(`c = ${c}`)], c: nums(['b', 'c'], [b, c]) }; });

/* ---------- 3.8 Optimization Problems ---------- */
add('3.8', 'e',
  r => { const n = r.i(2, 15), Pp = n * n;
    return { q: `The product of two positive numbers is ${Pp}. Find the numbers whose sum is as small as possible.`, a: m(`${n} \\text{ and } ${n}`), s: [D(`S(x) = x + \\frac{${Pp}}{x}`), D(`S'(x) = 1 - \\frac{${Pp}}{x^{2}}`), D(`x^{2} = ${Pp}`), D(`x = ${n}`), `The other number is ${m(`\\frac{${Pp}}{${n}} = ${n}`)}.`], c: nums(['First number', 'Second number'], [n, n]) }; },
  r => { const d = r.i(2, 20) * 2;
    return { q: `Two numbers differ by ${d}. Find the numbers whose product is as small as possible, and that product.`, a: m(`${d / 2} \\text{ and } ${-d / 2};\\ ${-(d * d) / 4}`), s: [D(`P(x) = x(x - ${d})`), D(`P'(x) = 2x - ${d}`), D(`x = ${d / 2}`), `The other number is ${m(`${d / 2} - ${d} = ${-d / 2}`)}.`, D(`P = ${d / 2}(${-d / 2})`), D(`= ${-(d * d) / 4}`)], c: nums(['Larger number', 'Smaller number', 'Product'], [d / 2, -d / 2, -(d * d) / 4]) }; });
add('3.8', 'm',
  r => { const A = r.pick([200, 300, 384, 500, 600]), t = r.pick([2, 3, 4]), s = r.pick([1, 2, 3]), x = Math.sqrt(A * s / t), y = A / x, W = x + 2 * s, Hh = y + 2 * t;
    return { q: `A poster must have ${A} cm² of printed area, with margins of ${t} cm at the top and bottom and ${s} cm on each side. Find the dimensions of the poster that use the least paper. Round to two decimal places.`, a: m(`${d2(W)}\\text{ cm wide} \\times ${d2(Hh)}\\text{ cm tall}`), s: [`Let the printed width be ${m('x')}; the printed height is ${m(`\\frac{${A}}{x}`)}.`, D(`A(x) = (x + ${2 * s})\\left(\\frac{${A}}{x} + ${2 * t}\\right)`), D(`= ${A} + ${2 * t}x + \\frac{${2 * s * A}}{x} + ${4 * s * t}`), D(`A'(x) = ${2 * t} - \\frac{${2 * s * A}}{x^{2}}`), D(`x^{2} = ${A * s / t}`), D(`x \\approx ${d2(x)}`), D(`\\text{width} \\approx ${d2(W)},\\ \\text{height} \\approx ${d2(Hh)}`)], c: nv(['Width (cm)', 'Height (cm)'], [W, Hh], 0.02) }; },
  r => { const mm = r.nz(-4, 4), b = r.nz(-10, 10), x = q(-mm * b, 1 + mm * mm), y = x.mul(mm).add(b);
    return { q: `Find the point on the line ${m(`y = ${cf(mm)}x${sg(b)}`)} that is closest to the origin.`, a: m(`\\left(${x.tex()}, ${y.tex()}\\right)`), s: [D(`d^{2} = x^{2} + (${cf(mm)}x${sg(b)})^{2}`), D(`= ${PT([1 + mm * mm, 2 * mm * b, b * b])}`), 'Minimize the square of the distance:', D(`\\frac{d}{dx}(d^{2}) = ${PT([2 * (1 + mm * mm), 2 * mm * b])}`), D(`x = ${x.tex()}`), D(`y = ${y.tex()}`)], c: nums(['x', 'y'], [x, y]) }; });
add('3.8', 'h',
  r => { const w = r.i(1, 4) * 100, L = r.i(5, 15) * 100, a = r.pick([5, 6, 8, 10]), b = a - r.pick([2, 3, 4]); if (b <= 0) return null; const x = b * w / Math.sqrt(a * a - b * b); if (x >= L) return null; const cost = a * Math.sqrt(x * x + w * w) + b * (L - x);
    return { q: `A cable runs from a power station on one side of a ${w} m wide river to a factory on the other side, ${L} m downstream. Cable costs ${'$' + a} per metre under water and ${'$' + b} per metre on land. How far downstream from the station should the cable reach the far bank to minimize cost? Round to two decimal places.`, a: m(`x \\approx ${d2(x)}\\text{ m},\\ \\text{cost} \\approx \\$${d2(cost)}`), s: [`Let ${m('x')} be the distance downstream where the cable reaches the far bank.`, D(`C(x) = ${a}\\sqrt{x^{2} + ${w * w}} + ${b}(${L} - x)`), D(`C'(x) = \\frac{${a}x}{\\sqrt{x^{2} + ${w * w}}} - ${b}`), D(`${a}x = ${b}\\sqrt{x^{2} + ${w * w}}`), D(`${a * a}x^{2} = ${b * b}(x^{2} + ${w * w})`), D(`x^{2} = \\frac{${b * b * w * w}}{${a * a - b * b}}`), D(`x \\approx ${d2(x)}`), D(`C \\approx ${d2(cost)}`)], c: nv(['Distance (m)', 'Cost ($)'], [x, cost], 0.05) }; });

/* ---------- 4.3 Differentiation Rules for Sinusoidal Functions ---------- */
add('4.3', 'e',
  r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), k = r.i(2, 5);
    return { q: `Differentiate ${m(`y = ${cf(a)}\\cos(${k}x) ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}\\sin(${k}x)`)} and evaluate ${m("y'")} at ${m('x = 0')}.`, a: m(`y' = ${cf(-a * k)}\\sin(${k}x) ${b < 0 ? '-' : '+'} ${Math.abs(b * k)}\\cos(${k}x);\\ y'(0) = ${b * k}`), s: [D(`y' = ${a}(-\\sin(${k}x))(${k}) + ${b}\\cos(${k}x)(${k})`), D(`= ${cf(-a * k)}\\sin(${k}x) ${b < 0 ? '-' : '+'} ${Math.abs(b * k)}\\cos(${k}x)`), D(`y'(0) = ${b * k}`)], c: num(b * k) }; },
  r => { const n = r.pick([2, 3, 4, 6]), x0n = r.pick([0, 2, 4, 6, 8, 12]), arg = x0n - 12 / n * 0; const v = Math.cos((x0n * Math.PI / 12) - Math.PI / n), shift = H.angTeX(12 / n), at = H.angTeX(x0n), inner = H.angTeX(x0n - 12 / n), V = H.trigAll(x0n - 12 / n).cos;
    return { q: `Differentiate ${m(`y = \\sin\\left(x - ${shift}\\right)`)} and find the exact slope of the tangent at ${m(`x = ${at}`)}.`, a: m(`y' = \\cos\\left(x - ${shift}\\right);\\ ${H.radTeX(V)}`), s: [D(`y' = \\cos\\left(x - ${shift}\\right)(1)`), D(`y'\\left(${at}\\right) = \\cos\\left(${inner}\\right)`), D(`= ${H.radTeX(V)}`)], c: num(v, 0.006) }; });
add('4.3', 'm',
  r => { const n = r.pick([0, 2, 3, 4, 6, 8, 9, 10]), x = n * Math.PI / 12, v = -Math.sin(2 * x), V = H.trigAll(2 * n).sin;
    return { q: `Differentiate ${m('y = \\cos^{2} x')} and evaluate ${m("y'")} at ${m(`x = ${H.angTeX(n)}`)}. Give an exact answer.`, a: m(`y' = -2\\sin x\\cos x = -\\sin 2x;\\ ${H.radTeX({ c: V.c.neg(), s: V.s })}`), s: [D("y' = 2\\cos x(-\\sin x)"), D('= -2\\sin x\\cos x'), D('= -\\sin 2x'), D(`y'\\left(${H.angTeX(n)}\\right) = -\\sin ${H.angTeX(2 * n)}`), D(`= ${H.radTeX({ c: V.c.neg(), s: V.s })}`)], c: num(v, 0.006) }; });
add('4.3', 'h',
  r => { const n = r.pick([6, 12, 18]), x = n * Math.PI / 12, v = 2 * x * Math.cos(x) - x * x * Math.sin(x), at = H.angTeX(n), cx = Math.round(Math.cos(x)), sx = Math.round(Math.sin(x)), ex = cx !== 0 ? `${2 * cx === 1 ? '' : 2 * cx === -1 ? '-' : 2 * cx}${at}` : `${-sx === 1 ? '' : -sx === -1 ? '-' : -sx}\\left(${at}\\right)^{2}`;
    return { q: `Differentiate ${m('y = x^{2}\\cos x')} and evaluate ${m("y'")} at ${m(`x = ${at}`)}. Give an exact answer.`, a: m(`y' = 2x\\cos x - x^{2}\\sin x;\\ ${ex}`), s: [D("y' = 2x\\cos x + x^{2}(-\\sin x)"), D('= 2x\\cos x - x^{2}\\sin x'), D(`y'\\left(${at}\\right) = 2\\left(${at}\\right)(${cx}) - \\left(${at}\\right)^{2}(${sx})`), D(`= ${ex}`)], c: num(v, 0.006) }; },
  r => { const [n, lbl] = r.pick([[0, '0'], [6, '\\frac{\\pi}{2}'], [12, '\\pi']]), x = n * Math.PI / 12, s = Math.round(Math.cos(x) - Math.sin(x)), y0 = Math.round(Math.sin(x) + Math.cos(x)), bb = y0 - s * x;
    return { q: `Determine the equation of the tangent to ${m('y = \\sin x + \\cos x')} at ${m(`x = ${lbl}`)}.`, a: m(`y = ${cf(s)}x${n === 0 ? sg(y0) : ` ${s * -1 > 0 ? '+' : '-'} ${lbl}${sg(y0)}`}`), s: [D("y' = \\cos x - \\sin x"), D(`m = \\cos ${lbl} - \\sin ${lbl}`), D(`= ${s}`), D(`y = \\sin ${lbl} + \\cos ${lbl}`), D(`= ${y0}`), D(`y - ${P(y0)} = ${s}(x - ${lbl})`), D(`y = ${cf(s)}x${n === 0 ? sg(y0) : ` ${s * -1 > 0 ? '+' : '-'} ${lbl}${sg(y0)}`}`)], c: nv(['Slope', 'y-intercept (decimal)'], [s, bb], 0.006) }; });

/* ---------- 5.4 Derivatives of Exponential Functions, Part 1b ---------- */
add('5.4', 'e',
  r => { const a = r.pick([-2, -1, 1, 2, 3]), v = -2 * a * Math.exp(-a * a) ;
    return { q: `Find ${m(`f'(${a})`)} for ${m('f(x) = e^{-x^{2}}')}, to three decimal places.`, a: m(`\\approx ${fx(v, 3)}`), s: [D("f'(x) = e^{-x^{2}}(-2x)"), D(`f'(${a}) = ${-2 * a}e^{${-a * a}}`), D(`\\approx ${fx(v, 3)}`)], c: num(v, 0.0011) }; },
  r => { const k = r.i(2, 5), c = r.pick([2, 3, 4, 5]);
    return { q: `Find the slope of the tangent to ${m('y = e^{2x}')} at ${m(`x = \\ln ${c}`)}. Give an exact answer.`, a: m(String(2 * c * c)), s: [D("y' = 2e^{2x}"), D(`y'(\\ln ${c}) = 2e^{2\\ln ${c}}`), D(`= 2e^{\\ln ${c * c}}`), D(`= 2(${c * c})`), D(`= ${2 * c * c}`)], c: num(2 * c * c) }; });
add('5.4', 'm',
  r => { const x0 = r.pick([2, 3, -1, -2]), v = Math.exp(x0) * (x0 - 1) / (x0 * x0);
    return { q: `Differentiate ${m('y = \\frac{e^{x}}{x}')} and evaluate ${m("y'")} at ${m(`x = ${x0}`)}, to two decimal places.`, a: m(`y' = \\frac{e^{x}(x - 1)}{x^{2}};\\ \\approx ${d2(v)}`), s: [D("y' = \\frac{e^{x}(x) - e^{x}(1)}{x^{2}}"), D('= \\frac{e^{x}(x - 1)}{x^{2}}'), D(`y'(${x0}) = \\frac{e^{${x0}}(${x0 - 1})}{${x0 * x0}}`), D(`\\approx ${d2(v)}`)], c: num(v, 0.011) }; },
  r => { const a = r.nz(-6, 6), b = r.nz(-3, 3);
    return { q: `Differentiate ${m(`f(x) = (x^{2}${sg(a)})e^{${cf(b)}x}`)} and find ${m("f'(0)")}.`, a: m(`f'(0) = ${a * b}`), s: [D(`f'(x) = 2xe^{${cf(b)}x} + (x^{2}${sg(a)})(${b})e^{${cf(b)}x}`), D(`f'(0) = 0 + (${a})(${b})(1)`), D(`= ${a * b}`)], c: num(a * b) }; });
add('5.4', 'h',
  r => { const x0 = r.pick([1, 2, -1]), s = (x0 + 1) * Math.exp(x0), y0 = x0 * Math.exp(x0), bb = y0 - s * x0, ex = `${x0 + 1 === 1 ? '' : x0 + 1}e^{${x0}}`;
    return { q: `Determine the equation of the tangent to ${m('y = xe^{x}')} at ${m(`x = ${x0}`)}. Give exact values.`, a: m(`y = ${x0 + 1 === 0 ? `-e^{${x0}}` : `${ex}x - ${x0 * x0 === 1 ? '' : x0 * x0}e^{${x0}}`}`), s: [D("y' = e^{x} + xe^{x}"), D(`y'(${x0}) = ${x0 + 1}e^{${x0}}`), D(`y(${x0}) = ${x0}e^{${x0}}`), D(`y - ${x0}e^{${x0}} = ${x0 + 1}e^{${x0}}(x - ${P(x0)})`), D(`y = ${x0 + 1 === 0 ? `-e^{${x0}}` : `${ex}x - ${x0 * x0 === 1 ? '' : x0 * x0}e^{${x0}}`}`)], c: nv(['Slope (decimal)', 'y-intercept (decimal)'], [s, bb], 0.011) }; });

/* ---------- 7.3 Applications of the Dot Product ---------- */
const V3 = (r, lo = -6, hi = 6) => [r.i(lo, hi), r.i(lo, hi), r.i(lo, hi)];
add('7.3', 'e',
  r => { const a = V3(r), perp = r.f() < 0.5; let b = V3(r); if (perp) { const c = cross(a, [r.nz(-3, 3), r.i(-3, 3), r.i(-3, 3)]); if (!dot(c, c)) return null; b = c; } const d0 = dot(a, b), ans = d0 === 0 ? 'Yes' : 'No';
    return { q: `Are ${m(`\\vec{a} = ${vT(a)}`)} and ${m(`\\vec{b} = ${vT(b)}`)} perpendicular?`, a: `${ans} (${m(`\\vec{a} \\cdot \\vec{b} = ${d0}`)})`, s: [D(`\\vec{a} \\cdot \\vec{b} = (${a[0]})(${b[0]}) + (${a[1]})(${b[1]}) + (${a[2]})(${b[2]})`), D(`= ${d0}`), d0 === 0 ? 'The dot product is 0, so they are perpendicular.' : 'The dot product is not 0, so they are not perpendicular.'], c: mc(r, ans, ['Yes', 'No']) }; },
  r => { const F = V3(r, -10, 10), A = V3(r), Bp = V3(r), s = Bp.map((x, i) => x - A[i]), W = dot(F, s);
    return { q: `A force ${m(`\\vec{F} = ${vT(F)}`)} N moves an object from ${m(`A(${A.join(', ')})`)} to ${m(`B(${Bp.join(', ')})`)}, in metres. Find the work done.`, a: m(`${W}\\text{ J}`), s: [D(`\\overrightarrow{AB} = ${vT(s)}`), D(`W = \\vec{F} \\cdot \\overrightarrow{AB}`), D(`= (${F[0]})(${s[0]}) + (${F[1]})(${s[1]}) + (${F[2]})(${s[2]})`), D(`= ${W}\\text{ J}`)], c: num(W) }; });
add('7.3', 'm',
  r => { const v = V3(r); if (v.some(x => x === 0)) return null; const L = mag(v), an = v.map(x => deg(Math.acos(x / L)));
    return { q: `Find the direction angles of ${m(`\\vec{v} = ${vT(v)}`)}, to the nearest tenth of a degree.`, a: m(`\\alpha \\approx ${d1(an[0])}^{\\circ},\\ \\beta \\approx ${d1(an[1])}^{\\circ},\\ \\gamma \\approx ${d1(an[2])}^{\\circ}`), s: [D(`|\\vec{v}| = \\sqrt{${dot(v, v)}}`), D(`\\cos\\alpha = \\frac{${v[0]}}{\\sqrt{${dot(v, v)}}}`), D(`\\alpha \\approx ${d1(an[0])}^{\\circ}`), D(`\\cos\\beta = \\frac{${v[1]}}{\\sqrt{${dot(v, v)}}}`), D(`\\beta \\approx ${d1(an[1])}^{\\circ}`), D(`\\cos\\gamma = \\frac{${v[2]}}{\\sqrt{${dot(v, v)}}}`), D(`\\gamma \\approx ${d1(an[2])}^{\\circ}`)], c: nv(['α (°)', 'β (°)', 'γ (°)'], an, 0.06) }; },
  r => { const u = V3(r), v = V3(r); if (!dot(v, v) || !dot(u, v)) return null; const k = q(dot(u, v), dot(v, v)), pr = v.map(x => k.mul(x));
    return { q: `Find the vector projection of ${m(`\\vec{u} = ${vT(u)}`)} on ${m(`\\vec{v} = ${vT(v)}`)}.`, a: m(vT(pr)), s: [D(`\\text{proj}_{\\vec{v}}\\vec{u} = \\frac{\\vec{u} \\cdot \\vec{v}}{\\vec{v} \\cdot \\vec{v}}\\vec{v}`), D(`= \\frac{${dot(u, v)}}{${dot(v, v)}}${vT(v)}`), D(`= ${vT(pr)}`)], c: nums(['x', 'y', 'z'], pr) }; });
add('7.3', 'h',
  r => { const u = V3(r, -5, 5), v = V3(r, -5, 5), d1v = u.map((x, i) => x + v[i]), d2v = u.map((x, i) => x - v[i]); if (!dot(d1v, d1v) || !dot(d2v, d2v)) return null; const th = deg(Math.acos(dot(d1v, d2v) / mag(d1v) / mag(d2v)));
    return { q: `A parallelogram is formed by ${m(`\\vec{u} = ${vT(u)}`)} and ${m(`\\vec{v} = ${vT(v)}`)}. Find the angle between its diagonals, to the nearest tenth of a degree.`, a: m(`\\approx ${d1(th)}^{\\circ}`), s: [D(`\\vec{u} + \\vec{v} = ${vT(d1v)}`), D(`\\vec{u} - \\vec{v} = ${vT(d2v)}`), D(`\\cos\\theta = \\frac{${dot(d1v, d2v)}}{\\sqrt{${dot(d1v, d1v)}}\\sqrt{${dot(d2v, d2v)}}}`), D(`\\theta \\approx ${d1(th)}^{\\circ}`)], c: num(th, 0.06) }; },
  r => { const F = V3(r, -10, 10), A = V3(r), Bp = V3(r), s = Bp.map((x, i) => x - A[i]); if (!dot(s, s) || !dot(F, F)) return null; const W = dot(F, s), th = deg(Math.acos(W / mag(F) / mag(s)));
    return { q: `A force ${m(`\\vec{F} = ${vT(F)}`)} N moves an object from ${m(`A(${A.join(', ')})`)} to ${m(`B(${Bp.join(', ')})`)}. Find the work done and the angle between the force and the displacement (nearest tenth of a degree).`, a: m(`W = ${W}\\text{ J},\\ \\theta \\approx ${d1(th)}^{\\circ}`), s: [D(`\\overrightarrow{AB} = ${vT(s)}`), D(`W = ${W}\\text{ J}`), D(`\\cos\\theta = \\frac{${W}}{\\sqrt{${dot(F, F)}}\\sqrt{${dot(s, s)}}}`), D(`\\theta \\approx ${d1(th)}^{\\circ}`)], c: nv(['Work (J)', 'Angle (°)'], [W, th], 0.06) }; });

/* ---------- 8.3 Intersections of Lines and Planes ---------- */
const ln = (p0, d, v = 't') => (d === 0 ? `${p0}` : p0 === 0 ? `${cf(d)}${v}` : `${p0}${sg(d)}${v}`.replace(new RegExp(` 1${v}$`), ` ${v}`));
const plane = (n, Dd) => { let t = ''; ['x', 'y', 'z'].forEach((c, i) => { const k = n[i]; if (!k) return; t += (t ? (k < 0 ? ' - ' : ' + ') : (k < 0 ? '-' : '')) + (Math.abs(k) === 1 ? '' : Math.abs(k)) + c; }); return `${t}${sg(Dd)} = 0`; };
add('8.3', 'e',
  r => { const d = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], t0 = r.nz(-3, 3), X = [r.i(-6, 6), r.i(-6, 6), 0], P0 = X.map((x, i) => x - t0 * d[i]);
    return { q: `Where does the line ${m(`[x, y, z] = ${vT(P0)} + t${vT(d)}`)} cross the ${m('xy')}-plane (${m('z = 0')})?`, a: m(`(${X.join(', ')})`), s: [D(`${ln(P0[2], d[2])} = 0`), D(`t = ${t0}`), D(`x = ${P0[0]} + ${P(d[0])}(${t0})`), D(`= ${X[0]}`), D(`y = ${P0[1]} + ${P(d[1])}(${t0})`), D(`= ${X[1]}`)], c: nums(['x', 'y', 'z'], X) }; },
  r => { const n = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], P0 = V3(r, -4, 4), d = cross(n, [r.nz(-2, 2), r.i(-2, 2), r.i(-2, 2)]); if (!dot(d, d) || d.some(x => Math.abs(x) > 9)) return null; const inP = r.f() < 0.5, Dd = -dot(n, P0) + (inP ? 0 : r.nz(-5, 5)), ans = inP ? 'Yes' : 'No';
    return { q: `Does the line ${m(`[x, y, z] = ${vT(P0)} + t${vT(d)}`)} lie in the plane ${m(plane(n, Dd))}?`, a: ans, s: [D(`\\vec{n} \\cdot \\vec{m} = ${dot(n, d)}`), 'So the line is parallel to the plane. Check whether its point is in the plane:', D(`${n[0]}(${P0[0]}) + ${P(n[1])}(${P0[1]}) + ${P(n[2])}(${P0[2]})${sg(Dd)} = ${dot(n, P0) + Dd}`), inP ? 'The point is in the plane, so the whole line lies in the plane.' : 'The point is not in the plane, so the line is parallel to it but not in it.'], c: mc(r, ans, ['Yes', 'No']) }; });
add('8.3', 'm',
  r => { const X = [r.i(-6, 6), r.i(-6, 6)], d1v = [r.nz(-4, 4), r.nz(-4, 4)], d2v = [r.nz(-4, 4), r.nz(-4, 4)]; if (d1v[0] * d2v[1] === d1v[1] * d2v[0]) return null; const s0 = r.nz(-3, 3), t0 = r.nz(-3, 3), A = X.map((x, i) => x - s0 * d1v[i]), Bp = X.map((x, i) => x - t0 * d2v[i]);
    return { q: `Find the point of intersection of the lines ${m(`[x, y] = ${vT(A)} + s${vT(d1v)}`)} and ${m(`[x, y] = ${vT(Bp)} + t${vT(d2v)}`)}.`, a: m(`(${X.join(', ')})`), s: ['Set the components equal:', D(`${ln(A[0], d1v[0], 's')} = ${ln(Bp[0], d2v[0])}`), D(`${ln(A[1], d1v[1], 's')} = ${ln(Bp[1], d2v[1])}`), `Solve together: ${m(`s = ${s0}`)}, ${m(`t = ${t0}`)}.`, D(`${vT(A)} + ${P(s0)}${vT(d1v)} = ${vT(X)}`)], c: nums(['x', 'y'], X) }; },
  r => { const A = V3(r, -5, 5), d1v = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], d2v = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], nn = cross(d1v, d2v); if (!dot(nn, nn)) return null; const meet = r.f() < 0.5, s0 = r.nz(-2, 2), t0 = r.nz(-2, 2), X = A.map((x, i) => x + s0 * d1v[i]); let Bp = X.map((x, i) => x - t0 * d2v[i]); if (!meet) Bp = Bp.map((x, i) => x + nn[i] / Math.max(1, Math.max(...nn.map(Math.abs))) * 0 + (i === 2 ? 1 : 0)); const skew = !meet && dot(nn, Bp.map((x, i) => x - A[i])) !== 0; if (!meet && !skew) return null; const ans = meet ? `They intersect at (${X.join(', ')})` : 'They are skew (no intersection)';
    return { q: `Do the lines ${m(`[x, y, z] = ${vT(A)} + s${vT(d1v)}`)} and ${m(`[x, y, z] = ${vT(Bp)} + t${vT(d2v)}`)} intersect? If so, find the point.`, a: meet ? m(`(${X.join(', ')})`) : 'No: the lines are skew', s: ['The direction vectors are not parallel. Set the components equal:', ...[0, 1, 2].map(i => D(`${ln(A[i], d1v[i], 's')} = ${ln(Bp[i], d2v[i])}`)), meet ? `Solving two equations gives ${m(`s = ${s0}`)} and ${m(`t = ${t0}`)}, which also satisfy the third. The point is ${m(`(${X.join(', ')})`)}.` : 'Solving two of the equations gives values of s and t that do not satisfy the third, so the lines do not meet. They are skew.'], c: mc(r, meet ? 'They intersect' : 'They are skew', ['They intersect', 'They are skew', 'They are parallel']) }; });
add('8.3', 'h',
  r => { const n = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], d0 = r.nz(-3, 3), d1 = r.nz(-3, 3); if (n[2] === 0) return null; const k = q(-(n[0] * d0 + n[1] * d1), n[2]); if (k.d !== 1) return null; const P0 = V3(r, -4, 4), Dd = r.i(-9, 9);
    return { q: `For what value of ${m('k')} is the line ${m(`[x, y, z] = ${vT(P0)} + t[${d0}, ${d1}, k]`)} parallel to the plane ${m(plane(n, Dd))}?`, a: m(`k = ${k.tex()}`), s: ['The line is parallel to the plane when its direction vector is perpendicular to the normal:', D(`${vT(n)} \\cdot [${d0}, ${d1}, k] = 0`), D(`${n[0] * d0 + n[1] * d1}${sg(n[2])}k = 0`.replace(/ ([+-]) 1k/, ' $1 k')), D(`k = ${k.tex()}`)], c: num(k) }; },
  r => { const A = V3(r, -5, 5), Bp = V3(r, -5, 5), d = Bp.map((x, i) => x - A[i]), n = [r.nz(-3, 3), r.nz(-3, 3), r.nz(-3, 3)], nd = dot(n, d); if (!nd) return null; const t0 = r.i(-2, 3), X = A.map((x, i) => x + t0 * d[i]), Dd = -dot(n, X);
    return { q: `The line through ${m(`A(${A.join(', ')})`)} and ${m(`B(${Bp.join(', ')})`)} meets the plane ${m(plane(n, Dd))}. Find the point of intersection.`, a: m(`(${X.join(', ')})`), s: [D(`\\vec{m} = \\overrightarrow{AB} = ${vT(d)}`), D(`x = ${ln(A[0], d[0])},\\ y = ${ln(A[1], d[1])},\\ z = ${ln(A[2], d[2])}`), D(`${n[0]}(${ln(A[0], d[0])}) + ${P(n[1])}(${ln(A[1], d[1])}) + ${P(n[2])}(${ln(A[2], d[2])})${sg(Dd)} = 0`), D(`${cf(nd)}t${sg(dot(n, A) + Dd)} = 0`), D(`t = ${t0}`), D(`(${X.join(', ')})`)], c: nums(['x', 'y', 'z'], X) }; });
})();
