/* MHF4U: a fifth question type per level, units 1-3 */
(function () {
'use strict';
const M = (typeof window !== 'undefined' ? window : globalThis).MHF4U, H = M.H, B = M.BANK;
const { Q, q, P, m, D, coefTeX, evalC, mc, num, nums, set, DESMOS, dec2, rootFactor, fromRoots, chartHTML, chartSolution, fracOf, ivTeX, radTeX, radV, angTeX, trigAll, quadFormula } = H;
const add = (L, lv, ...fns) => B[L][lv].push(...fns);
const cf = n => (n === 1 ? '' : n === -1 ? '-' : n);
const sg = c => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
const lin = (b, c) => `${cf(b)}x${sg(c)}`;
const LF = (b, c) => ({ tex: lin(b, c), f: x => b * x + c });
const SQ = r => ({ tex: `${rootFactor(r)}^{2}`, f: x => (x - r) ** 2 });
const NEG = k => ({ tex: String(k), f: () => k });
const d2 = x => dec2(x);
const setT = (label, v, tol = 0.006) => ({ t: 'set', label, v, tol });
const want0 = rel => (rel === '>' || rel === '\\ge' ? 1 : -1), closed0 = rel => rel === '\\ge' || rel === '\\le';
const REL = ['>', '<', '\\ge', '\\le'];
const zl = zs => zs.slice().sort((a, b) => a - b).map(z => fracOf(z).tex()).join(',\\ ');
function roots(fn, lo, hi, step = 0.002) { const out = []; let a = lo, fa = fn(a); for (let x = lo + step; x <= hi + 1e-12; x += step) { const fb = fn(x); if (fa === 0) out.push(a); else if (fa * fb < 0) { let l = a, h = x; for (let i = 0; i < 60; i++) { const mid = (l + h) / 2; if (fn(l) * fn(mid) <= 0) h = mid; else l = mid; } out.push((l + h) / 2); } a = x; fa = fb; } return out; }
const ineqMC = (r, right, C, want, closed, never = []) => mc(r, right, [ivTeX(chartSolution(C.rows, -want, closed, never)), ivTeX(chartSolution(C.rows, want, !closed, never)), ivTeX(chartSolution(C.rows, -want, !closed, never))]);
const fT = (cs, v = 'x') => coefTeX(cs, v);
const ev = (cs, x) => evalC(cs, x).v;
const EB = (a, n) => H.ebTeX(a, n);
const tbl = (xs, ys, xl = 'x', yl = 'y') => H.tableHTML(xs, ys, xl, yl);
const nT = (labels, v, tol = 0.011) => ({ t: 'nums', labels, v, tol });
const x2t = c => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}x^{2}`);
const iv2 = (a, b) => `x \\in (-\\infty, ${a}) \\cup (${a}, ${b}) \\cup (${b}, \\infty)`;

/* 1.1 */
add('1.1', 'e', r => { const a = r.nz(-6, 6), n = r.i(2, 6), right = `y = ${cf(a)}x^{${n}}`;
  return { q: `A power function has degree ${n} and leading coefficient ${a}. Which is its equation?`, a: m(right), s: [`A power function has the form ${m('y = ax^{n}')}.`, D(right)], c: mc(r, right, [`y = ${cf(n)}x^{${Math.abs(a) > 1 ? Math.abs(a) : 2}}`, `y = ${cf(a)}x + ${n}`, `y = ${a}(${n})^{x}`]) }; });
add('1.1', 'm', r => { const n = r.pick([2, 3]), k = r.pick([2, 3, 4, 5]), f = n === 2 ? ['A = \\pi r^{2}', 'area of a circle'] : ['V = \\frac{4}{3}\\pi r^{3}', 'volume of a sphere'];
  return { q: `The ${f[1]} is the power function ${m(f[0])}. If the radius is multiplied by ${k}, by what factor is the ${f[1].split(' ')[0]} multiplied?`, a: m(String(k ** n)), s: [D(`(${k}r)^{${n}} = ${k ** n}r^{${n}}`), `It is multiplied by ${k ** n}.`], c: num(k ** n) }; });
add('1.1', 'h', r => { const a = r.nz(-4, 4), n = r.i(2, 4), x = r.nz(-4, 4), v = a * x ** n, sol = n % 2 ? [x] : [Math.abs(x), -Math.abs(x)];
  return { q: `Solve ${m(`${cf(a)}x^{${n}} = ${v}`)}.`, a: m(`x = ${n % 2 ? x : `\\pm ${Math.abs(x)}`}`), s: [D(`x^{${n}} = ${v / a}`), n % 2 ? D(`x = \\sqrt[${n}]{${v / a}}`) : D(`x = \\pm\\sqrt${n === 2 ? '' : `[${n}]`}{${v / a}}`), D(`x = ${n % 2 ? x : `\\pm ${Math.abs(x)}`}`), n % 2 ? 'An odd power has one real solution.' : 'An even power has two real solutions.'], c: set('x', sol) }; });

/* 1.2 */
add('1.2', 'e', r => { const n = r.i(2, 7);
  return { q: `What is the greatest number of turning points the graph of a polynomial function of degree ${n} can have?`, a: m(String(n - 1)), s: [`A polynomial of degree ${m('n')} has at most ${m('n - 1')} turning points.`, D(`${n} - 1 = ${n - 1}`)], c: num(n - 1) }; });
add('1.2', 'm', r => { const t = r.i(2, 4), up = r.i(0, 1), deg = t + 1, even = deg % 2 === 0, right = `degree ${deg}, ${even ? (up ? 'positive' : 'negative') : (up ? 'positive' : 'negative')} leading coefficient`;
  const eb = even ? (up ? 'both ends go up' : 'both ends go down') : (up ? 'it falls to the left and rises to the right' : 'it rises to the left and falls to the right');
  return { q: `The graph of a polynomial function has ${t} turning points and ${eb}. What is the least possible degree, and what is the sign of the leading coefficient?`, a: right, s: [`${t} turning points means the degree is at least ${t} + 1 = ${deg}.`, even ? 'Both ends point the same way: even degree.' : 'The ends point opposite ways: odd degree.', up ? 'Rising on the right: positive leading coefficient.' : 'Falling on the right: negative leading coefficient.'], c: mc(r, right, [`degree ${deg}, ${up ? 'negative' : 'positive'} leading coefficient`, `degree ${t}, ${up ? 'positive' : 'negative'} leading coefficient`, `degree ${deg + 1}, ${up ? 'positive' : 'negative'} leading coefficient`]) }; });
add('1.2', 'h', r => { const a = r.nz(-3, 3), c = r.i(-9, 9), xs = [0, 1, 2, 3, 4, 5], ys = xs.map(x => a * x ** 3 + c), d1 = ys.slice(1).map((v, i) => v - ys[i]), d2a = d1.slice(1).map((v, i) => v - d1[i]), d3 = d2a.slice(1).map((v, i) => v - d2a[i]);
  return { q: `The table shows values of a function of the form ${m('f(x) = ax^{3} + c')}. Use finite differences to determine ${m('a')}, then find ${m('c')}.${tbl(xs, ys)}`, a: m(`a = ${a},\\ c = ${c}`), s: [`First differences: ${d1.join(', ')}`, `Second differences: ${d2a.join(', ')}`, `Third differences: ${d3.join(', ')}`, D(`a \\times 3! = ${d3[0]}`), D(`a = ${a}`), D(`c = f(0)`), D(`= ${c}`)], c: nums(['a', 'c'], [a, c]) }; });

/* 1.3 */
add('1.3', 'e', r => { const [p, s, t] = r.distinct(3, -6, 6), right = String(p);
  return { q: `Which zero of ${m(`f(x) = ${rootFactor(p)}^{2}${rootFactor(s)}${rootFactor(t)}`)} has order 2?`, a: m(`x = ${p}`), s: [`The factor ${m(`${rootFactor(p)}^{2}`)} is squared, so ${m(`x = ${p}`)} is a zero of order 2.`], c: mc(r, right, [String(s), String(t), String(-p)]) }; });
add('1.3', 'm', r => { const [p, s] = r.distinct(2, -6, 6), a = r.nz(-3, 3), right = `touches the x-axis at ${p}; crosses at ${s}`;
  return { q: `For ${m(`f(x) = ${cf(a)}${rootFactor(p)}^{2}${rootFactor(s)}`)}, describe the graph at each x-intercept.`, a: right, s: [`${m(`x = ${p}`)} has order 2 (even): the graph touches the axis and turns back.`, `${m(`x = ${s}`)} has order 1: the graph crosses the axis.`], c: mc(r, right, [`crosses the x-axis at ${p}; touches at ${s}`, `crosses the x-axis at both`, `touches the x-axis at both`]) }; });
add('1.3', 'h', r => { const [p, s] = r.distinct(2, -5, 5), k = r.nz(-6, 6); if (k === p || k === s) return null; const x0 = r.pick([0, 1, -1, 2].filter(v => v !== k && v !== p && v !== s)), y0 = (x0 - k) * (x0 - p) * (x0 - s);
  const A = (x0 - p) * (x0 - s); if (A === 0) return null;
  return { q: `The graph of ${m(`f(x) = (x - k)${rootFactor(p)}${rootFactor(s)}`)} passes through ${m(`(${x0}, ${y0})`)}. Determine ${m('k')} and state the zeros.`, a: m(`k = ${k};\\ x = ${zl([k, p, s])}`), s: [D(`${y0} = (${x0} - k)(${x0}${sg(-p)})(${x0}${sg(-s)})`), D(`${y0} = (${x0} - k)(${A})`), D(`${x0} - k = ${y0 / A}`), D(`k = ${k}`)], c: num(k) }; });

/* 1.4 */
add('1.4', 'e', r => { const opts = [['y = 3x^{4} - x^{2} + 5', 'even'], ['y = -2x^{6} + 7', 'even'], ['y = x^{2} + 4x', 'neither'], ['y = x^{3} - 2x', 'odd'], ['y = 5x^{5} + x', 'odd'], ['y = x^{4} + x^{3}', 'neither']], kind = r.pick(['even', 'odd']), right = r.pick(opts.filter(o => o[1] === kind))[0], wr = r.shuffle(opts.filter(o => o[1] !== kind)).slice(0, 3).map(o => o[0]);
  return { q: `Which function is ${kind}?`, a: m(right), s: [kind === 'even' ? 'An even polynomial has only even powers of x (a constant counts as even).' : 'An odd polynomial has only odd powers of x and no constant.', D(right)], c: mc(r, right, wr) }; });
add('1.4', 'm', r => { const a = r.nz(-5, 5), b = r.nz(-6, 6), c = r.nz(-9, 9), right = fT([-a, b, c]).replace(/x\^\{2\}/, 'x^{2}');
  const f = [a, b, c, 0].slice(0, 3); const fx = `${cf(a)}x^{3}${sg(b).replace(/(\d+)$/, '$1x^{2}')}${sg(c).replace(/(\d+)$/, '$1x')}`, fmx = `${cf(-a)}x^{3}${sg(b).replace(/(\d+)$/, '$1x^{2}')}${sg(-c).replace(/(\d+)$/, '$1x')}`;
  return { q: `For ${m(`f(x) = ${fx}`)}, determine ${m('f(-x)')}. Is the function even, odd or neither?`, a: m(`f(-x) = ${fmx}`) + '; neither', s: [D(`f(-x) = ${cf(a)}(-x)^{3}${sg(b)}(-x)^{2}${sg(c)}(-x)`.replace(/ ([+-]) 1\(/g, ' $1 (')), D(`= ${fmx}`), `${m('f(-x)')} is not equal to ${m('f(x)')} or ${m('-f(x)')}, so it is neither.`], c: mc(r, fmx, [`${cf(-a)}x^{3}${sg(-b).replace(/(\d+)$/, '$1x^{2}')}${sg(-c).replace(/(\d+)$/, '$1x')}`, fx, `${cf(a)}x^{3}${sg(b).replace(/(\d+)$/, '$1x^{2}')}${sg(-c).replace(/(\d+)$/, '$1x')}`]) }; });
add('1.4', 'h', r => { const a = r.nz(-3, 3), b = r.nz(-6, 6), p = a + b, q2 = 8 * a + 2 * b;
  return { q: `An odd cubic function ${m('f(x) = ax^{3} + bx')} passes through ${m(`(1, ${p})`)} and ${m(`(2, ${q2})`)}. Determine ${m('a')} and ${m('b')}, and state ${m('f(-2)')}.`, a: m(`a = ${a},\\ b = ${b},\\ f(-2) = ${-q2}`), s: [D(`a + b = ${p}`), D(`8a + 2b = ${q2}`), D(`4a + b = ${q2 / 2}`), 'Subtract the first equation:', D(`3a = ${3 * a}`), D(`a = ${a}`), D(`b = ${b}`), `Since ${m('f')} is odd, ${m(`f(-2) = -f(2) = ${-q2}`)}.`], c: nums(['a', 'b', 'f(−2)'], [a, b, -q2]) }; });

/* 1.5 */
add('1.5', 'e', r => { const a = r.pick([2, 3, -2, -1, 4]), k = r.pick([2, 3, -1, -2]), d = r.nz(-6, 6), c = r.nz(-8, 8);
  return { q: `For ${m(`y = ${cf(a)}[${k === -1 ? '-' : k}(x${sg(-d)})]^{4}${sg(c)}`)}, state the values of ${m('a')}, ${m('k')}, ${m('d')} and ${m('c')}.`, a: m(`a = ${a},\\ k = ${k},\\ d = ${d},\\ c = ${c}`), s: [`Compare with ${m('y = a[k(x - d)]^{n} + c')}.`, D(`a = ${a},\\ k = ${k},\\ d = ${d},\\ c = ${c}`)], c: nums(['a', 'k', 'd', 'c'], [a, k, d, c]) }; });
add('1.5', 'm', r => { const a = r.pick([2, 3, 4]), d = r.nz(-5, 5), c = r.nz(-6, 6), n = r.pick([3, 4]), right = `y = -${a}(x${sg(-d)})^{${n}}${sg(-c)}`;
  return { q: `The graph of ${m(`y = ${a}(x${sg(-d)})^{${n}}${sg(c)}`)} is reflected in the x-axis. Which is the equation of the new graph?`, a: m(right), s: ['A reflection in the x-axis multiplies every y-value by −1:', D(`y = -[${a}(x${sg(-d)})^{${n}}${sg(c)}]`), D(`= ${right.slice(4)}`)], c: mc(r, right, [`y = -${a}(x${sg(-d)})^{${n}}${sg(c)}`, `y = ${a}(-x${sg(-d)})^{${n}}${sg(c)}`, `y = ${a}(x${sg(d)})^{${n}}${sg(-c)}`]) }; });
add('1.5', 'h', r => { const a = r.nz(-3, 3), d = r.nz(-5, 5), c = r.i(-9, 9), x0 = d + r.pick([-2, -1, 1, 2]), y0 = a * (x0 - d) ** 4 + c;
  return { q: `A quartic of the form ${m('y = a(x - d)^{4} + c')} has its turning point at ${m(`(${d}, ${c})`)} and passes through ${m(`(${x0}, ${y0})`)}. Determine its equation.`, a: m(`y = ${cf(a)}(x${sg(-d)})^{4}${sg(c)}`), s: [`The turning point gives ${m(`d = ${d}`)} and ${m(`c = ${c}`)}.`, D(`${y0} = a(${x0}${sg(-d)})^{4}${sg(c)}`), D(`${y0 - c} = ${(x0 - d) ** 4}a`), D(`a = ${a}`)], c: nums(['a', 'd', 'c'], [a, d, c]) }; });

/* 1.6 */
add('1.6', 'e', r => { const mm = r.nz(-8, 8), b = r.i(-9, 9), [x1, x2] = r.distinct(2, -5, 8).sort((u, v) => u - v);
  return { q: `Determine the average rate of change of ${m(`f(x) = ${lin(mm, b)}`)} from ${m(`x = ${x1}`)} to ${m(`x = ${x2}`)}.`, a: m(String(mm)), s: [D(`\\text{AROC} = \\frac{f(${x2}) - f(${x1})}{${x2} - ${P(x1)}}`), D(`= \\frac{${mm * x2 + b} - ${P(mm * x1 + b)}}{${x2 - x1}}`), D(`= ${mm}`), 'For a linear function the AROC is always the slope.'], c: num(mm) }; });
add('1.6', 'm', r => { const a = r.nz(-5, 5), c = r.i(-9, 9), k = r.i(1, 6);
  return { q: `Determine the average rate of change of ${m(`f(x) = ${cf(a)}x^{2}${sg(c)}`)} from ${m(`x = -${k}`)} to ${m(`x = ${k}`)}. Explain the result using the graph.`, a: m('0'), s: [D(`f(${k}) = ${a * k * k + c}`), D(`f(-${k}) = ${a * k * k + c}`), D(`\\text{AROC} = \\frac{${a * k * k + c} - ${P(a * k * k + c)}}{${2 * k}}`), D('= 0'), 'The parabola is symmetric about the y-axis, so the two points are at the same height.'], c: num(0) }; });
add('1.6', 'h', r => { const A = [r.nz(-2, 2), r.i(-4, 4), r.i(-5, 5), r.i(-9, 9)], [a, b, c] = [r.i(-3, 0), r.i(1, 2), r.i(3, 5)], A1 = (ev(A, b) - ev(A, a)) / (b - a), A2 = (ev(A, c) - ev(A, b)) / (c - b), st = Math.abs(A1) > Math.abs(A2) ? `[${a}, ${b}]` : `[${b}, ${c}]`;
  return { q: `For ${m(`f(x) = ${fT(A)}`)}, determine the average rate of change on ${m(`[${a}, ${b}]`)} and on ${m(`[${b}, ${c}]`)}. On which interval is the graph steeper on average?`, a: m(`${fracOf(A1).tex()},\\ ${fracOf(A2).tex()};\\ ${st}`), s: [D(`\\frac{${ev(A, b)} - ${P(ev(A, a))}}{${b} - ${P(a)}} = ${fracOf(A1).tex()}`), D(`\\frac{${ev(A, c)} - ${P(ev(A, b))}}{${c} - ${b}} = ${fracOf(A2).tex()}`), `The greater absolute value is steeper: ${m(st)}.`], c: nums(['First AROC', 'Second AROC'], [fracOf(A1), fracOf(A2)]) }; });

/* 1.7 */
add('1.7', 'e', r => { const mm = r.nz(-9, 9), b = r.i(-9, 9), x0 = r.i(-5, 5);
  return { q: `What is the instantaneous rate of change of ${m(`f(x) = ${lin(mm, b)}`)} at ${m(`x = ${x0}`)}?`, a: m(String(mm)), s: ['A line has the same slope everywhere, so the IROC at any point equals the slope.', D(`\\text{IROC} = ${mm}`)], c: num(mm) }; });
add('1.7', 'm', r => { const a = r.nz(-3, 3), b = r.i(-5, 5), x0 = r.i(-3, 3), f = x => a * x * x + b * x, hs = [0.1, 0.01, 0.001], S = hs.map(h => (f(x0 + h) - f(x0)) / h), ir = 2 * a * x0 + b;
  return { q: `For ${m(`f(x) = ${fT([a, b, 0])}`)}, the slopes of secants from ${m(`x = ${x0}`)} to ${m(`x = ${x0} + h`)} are shown. Estimate the IROC at ${m(`x = ${x0}`)}.${tbl(hs, S.map(v => +v.toFixed(4)), 'h', '\\text{slope}')}`, a: m(`\\text{IROC} \\approx ${ir}`), s: [`As ${m('h')} gets smaller, the secant slopes approach ${ir}.`, D(`\\text{IROC} \\approx ${ir}`)], c: num(ir, 0.02) }; });
add('1.7', 'h', r => { const k = r.i(1, 9), a = r.i(1, 3), f = x => x ** 3 - k * x, ir = (f(a + 0.01) - f(a - 0.01)) / 0.02, ar = (f(a + 1) - f(a - 1)) / 2;
  return { q: `For ${m(`f(x) = x^{3} - ${cf(k)}x`)}, estimate the IROC at ${m(`x = ${a}`)} using a centred interval with ${m('h = 0.01')}, and compare it with the AROC on ${m(`[${a - 1}, ${a + 1}]`)}. Round to two decimal places.`, a: m(`\\text{IROC} \\approx ${d2(ir)},\\ \\text{AROC} = ${ar}`), s: [D(`\\text{IROC} \\approx \\frac{f(${a + 0.01}) - f(${a - 0.01})}{0.02}`), D(`\\approx ${d2(ir)}`), D(`\\text{AROC} = \\frac{f(${a + 1}) - f(${a - 1})}{2}`), D(`= ${ar}`), 'The wider interval gives a less accurate estimate of the slope at the point.'], c: nT(['IROC', 'AROC'], [ir, ar], 0.02) }; });

/* 2.1 */
add('2.1', 'e', r => { const p = r.nz(-5, 5), qc = [1, r.i(-5, 5)], R = r.i(-9, 9), cs = H.mulC([1, -p], qc).map(x => x.v); cs[2] += R;
  return { q: `In the division statement ${m(`${fT(cs)} = (x${sg(-p)})(${fT(qc)})${sg(R)}`)}, identify the quotient and the remainder.`, a: m(`\\text{quotient } ${fT(qc)},\\ \\text{remainder } ${R}`), s: [`Dividend = (divisor)(quotient) + remainder.`, `Divisor: ${m(`x${sg(-p)}`)}; quotient: ${m(fT(qc))}; remainder: ${m(String(R))}.`], c: nums(['Constant term of the quotient', 'Remainder'], [qc[1], R]) }; });
add('2.1', 'm', r => { const a = r.i(1, 5), right = `x^{2} + ${a === 1 ? '' : a}x + ${a * a}`;
  return { q: `Divide ${m(`x^{3} - ${a ** 3}`)} by ${m(`x - ${a}`)}.`, a: m(right), s: ['Use zeros for the missing terms:', D(H.synthTeX([1, 0, 0, -(a ** 3)], a)), D(`Q(x) = ${right}`), D('R = 0')], c: nums(['Coefficient of x', 'Constant'], [a, a * a]) }; });
add('2.1', 'h', r => { const p = r.nz(-3, 3), cs = [1, 0, r.i(-6, 6), 0, r.i(-9, 9)], S = H.synth(cs, p);
  return { q: `Divide ${m(`${fT(cs)}`)} by ${m(`x${sg(-p)}`)}. Write the quotient and the remainder.`, a: m(`Q(x) = ${fT(S.q)},\\ R = ${S.R.tex()}`), s: ['Include zeros for the missing powers:', D(H.synthTeX(cs, p)), D(`Q(x) = ${fT(S.q)}`), D(`R = ${S.R.tex()}`)], c: nums(['Remainder'], [S.R]) }; });

/* 2.2 */
add('2.2', 'e', r => { const cs = [r.nz(-4, 4), r.i(-6, 6), r.i(-6, 6), r.i(-12, 12)];
  return { q: `Determine the remainder when ${m(`P(x) = ${fT(cs)}`)} is divided by ${m('x')}.`, a: m(String(cs[3])), s: [`Dividing by ${m('x = x - 0')} leaves the remainder ${m('P(0)')}:`, D(`P(0) = ${cs[3]}`), 'It is the constant term.'], c: num(cs[3]) }; });
add('2.2', 'm', r => { const a = r.pick([2, 3]), b = r.nz(-5, 5), cs = [r.nz(-4, 4), r.i(-6, 6), r.i(-6, 6), r.i(-9, 9)], x = q(-b, a), R = cs.reduce((s0, c0) => s0.mul(x).add(c0), q(0));
  return { q: `Determine the remainder when ${m(`P(x) = ${fT(cs)}`)} is divided by ${m(`${a}x${sg(b)}`)}.`, a: m(R.tex()), s: [D(`${a}x${sg(b)} = 0`), D(`x = ${x.tex()}`), D(`P\\left(${x.tex()}\\right) = ${R.tex()}`)], c: num(R) }; });
add('2.2', 'h', r => { const b = r.i(-6, 6), c = r.i(-9, 9), R1 = 1 + b + c, R2 = 1 - b + c;
  return { q: `${m('P(x) = x^{2} + bx + c')} leaves a remainder of ${R1} when divided by ${m('x - 1')} and ${R2} when divided by ${m('x + 1')}. Determine ${m('b')} and ${m('c')}.`, a: m(`b = ${b},\\ c = ${c}`), s: [D(`1 + b + c = ${R1}`), D(`1 - b + c = ${R2}`), 'Subtract:', D(`2b = ${R1 - R2}`), D(`b = ${b}`), D(`c = ${c}`)], c: nums(['b', 'c'], [b, c]) }; });

/* 2.3 */
add('2.3', 'e', r => { const c = r.pick([6, 8, 10, 12, 15, 18]), dv = []; for (let i = 1; i <= c; i++) if (c % i === 0) dv.push(i); const right = dv.map(x => `\\pm ${x}`).join(',\\ ');
  return { q: `List the integer values that should be tested as possible zeros of ${m(`P(x) = ${fT([1, r.i(-5, 5), r.nz(-9, 9), -c])}`)}.`, a: m(right), s: [`The integer zeros must divide the constant term, ${c}.`, D(right)], c: set('Positive divisors', dv) }; });
add('2.3', 'm', r => { const a = r.pick([2, 3]), c = r.pick([3, 4, 6]), ps = [], qs = []; for (let i = 1; i <= c; i++) if (c % i === 0) ps.push(i); for (let i = 1; i <= a; i++) if (a % i === 0) qs.push(i);
  const vals = [...new Set(ps.flatMap(p0 => qs.map(q0 => q(p0, q0).tex())))];
  return { q: `List the possible rational zeros of ${m(`P(x) = ${fT([a, r.i(-5, 5), r.nz(-7, 7), -c])}`)}.`, a: m(vals.map(v => `\\pm ${v}`).join(',\\ ')), s: [`Possible zeros are ${m('\\pm\\frac{p}{q}')}, where ${m('p')} divides ${c} and ${m('q')} divides ${a}.`, D(vals.map(v => `\\pm ${v}`).join(',\\ '))], c: set('Positive values', [...new Set(ps.flatMap(p0 => qs.map(q0 => p0 / q0)))].map(v => fracOf(v))) }; });
add('2.3', 'h', r => { const [s, t] = r.distinct(2, -5, 5); if (s === 2 || t === 2) return null; const cs = fromRoots([2, s, t]).map(x => x.v), k = cs[1], F = H.factorSteps(cs, [2]);
  return { q: `${m('x - 2')} is a factor of ${m(`P(x) = x^{3} + kx^{2}${sg(cs[2]).replace(/(\d+)$/, '$1x')}${sg(cs[3])}`)}. Determine ${m('k')}, then factor ${m('P(x)')} fully.`, a: m(`k = ${k};\\ ${F.finalTex}`), s: [D(`P(2) = 8 + 4k${sg(2 * cs[2])}${sg(cs[3])}`), D(`0 = ${8 + 2 * cs[2] + cs[3]} + 4k`), D(`k = ${k}`), ...F.s], c: num(k) }; });

/* 2.4 */
add('2.4', 'e', r => { const k = r.pick([2, 3, -2]), [p, s] = r.distinct(2, -5, 5); if (p === 0 || s === 0) return null; const tri = fromRoots([p, s]).map(x => x.v), right = `${k}x${rootFactor(p)}${rootFactor(s)}`;
  return { q: `Factor fully: ${m(fT(tri.map(x => k * x).concat([0])))}`, a: m(right), s: [D(`= ${k}x(${fT(tri)})`), D(`= ${right}`)], c: set('Zeros', [0, p, s]) }; });
add('2.4', 'm', r => { const k = r.pick([2, 3, 5]), b = r.pick([1, 2, 3]), plus = r.i(0, 1), inner = plus ? `(x + ${b})(x^{2} - ${b === 1 ? '' : b}x + ${b * b})` : `(x - ${b})(x^{2} + ${b === 1 ? '' : b}x + ${b * b})`;
  return { q: `Factor fully: ${m(`${k}x^{3} ${plus ? '+' : '-'} ${k * b ** 3}`)}`, a: m(`${k}${inner}`), s: [D(`= ${k}(x^{3} ${plus ? '+' : '-'} ${b ** 3})`), plus ? D('a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})') : D('a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})'), D(`= ${k}${inner}`)], c: mc(r, `${k}${inner}`, [`${k}(x ${plus ? '+' : '-'} ${b})^{3}`, `${k}${inner.replace(plus ? '- ' : '+ ', plus ? '+ ' : '- ')}`, `(${k}x ${plus ? '+' : '-'} ${b})(x^{2} + ${b * b})`]) }; });
add('2.4', 'h', r => { const b = r.pick([1, 2]), c = b ** 3, right = `(x - ${b})(x^{2} + ${b === 1 ? '' : b}x + ${b * b})(x + ${b})(x^{2} - ${b === 1 ? '' : b}x + ${b * b})`;
  return { q: `Factor fully: ${m(`x^{6} - ${c * c}`)}`, a: m(right), s: ['Start with a difference of squares:', D(`(x^{3})^{2} - ${c}^{2} = (x^{3} - ${c})(x^{3} + ${c})`), 'Then a difference and a sum of cubes:', D(`= ${right}`)], c: set('Real zeros', [b, -b]) }; });

/* 2.5 */
add('2.5', 'e', r => { const [p, s] = r.distinct(2, -6, 6); if (!p || !s) return null; const tri = fromRoots([p, s]).map(x => x.v);
  return { q: `Solve ${m(`x(${fT(tri)}) = 0`)}.`, a: m(`x = ${zl([0, p, s])}`), s: [D(`x${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${zl([0, p, s])}`)], c: set('x', [0, p, s]) }; });
add('2.5', 'm', r => { const b = r.i(1, 5), sgn = r.pick([1, -1]);
  return { q: `Solve ${m(`x^{3} ${sgn > 0 ? '+' : '-'} ${b ** 3} = 0`)} for real values of ${m('x')}.`, a: m(`x = ${-sgn * b}`), s: [sgn > 0 ? D(`(x + ${b})(x^{2} - ${b === 1 ? '' : b}x + ${b * b}) = 0`) : D(`(x - ${b})(x^{2} + ${b === 1 ? '' : b}x + ${b * b}) = 0`), D(`x = ${-sgn * b}`), `The quadratic factor has discriminant ${m(`${b * b} - 4(${b * b}) < 0`)}, so it has no real roots.`], c: set('Real roots', [-sgn * b]) }; });
add('2.5', 'h', r => { const a = r.i(1, 5), c = r.i(1, 5), k = c * c - a * a;
  return { q: `Solve ${m(`x^{4}${sg(-k).replace(/(\d+)$/, '$1x^{2}')} - ${a * a * c * c} = 0`)} for real values of ${m('x')}.`.replace(' + 0x^{2}', '').replace(' - 0x^{2}', ''), a: m(`x = \\pm ${a}`), s: [`Let ${m('k = x^{2}')}:`, D(`(x^{2} - ${a * a})(x^{2} + ${c * c}) = 0`), D(`x^{2} = ${a * a} \\text{ or } x^{2} = -${c * c}`), `Only the first gives real roots:`, D(`x = \\pm ${a}`)], c: set('Real roots', [a, -a]) }; });

/* 2.6 */
add('2.6', 'e', r => { const [p, s] = r.distinct(2, -5, 5); if (!p || !s) return null; const k = r.nz(-4, 4), y0 = k * p * s;
  return { q: `A member of the family ${m(`y = k${rootFactor(p)}${rootFactor(s)}`)} has a y-intercept of ${y0}. Determine ${m('k')}.`, a: m(`k = ${k}`), s: [D(`${y0} = k(0${sg(-p)})(0${sg(-s)})`), D(`${y0} = ${p * s}k`), D(`k = ${k}`)], c: num(k) }; });
add('2.6', 'm', r => { const [p, s] = r.distinct(2, -5, 5), right = `y = k${rootFactor(p)}^{2}${rootFactor(s)}^{2}`;
  return { q: `Which equation represents the family of quartic functions with zeros of order 2 at ${m(`x = ${p}`)} and ${m(`x = ${s}`)}?`, a: m(right), s: ['Each zero of order 2 gives a squared factor.', D(right)], c: mc(r, right, [`y = k${rootFactor(p)}${rootFactor(s)}`, `y = k${rootFactor(-p)}^{2}${rootFactor(-s)}^{2}`, `y = ${rootFactor(p)}^{2}${rootFactor(s)}^{2} + k`]) }; });
add('2.6', 'h', r => { const p = r.nz(-3, 3), [s, t] = r.distinct(2, -4, 4); if ([s, t].includes(p)) return null; const k = r.nz(-2, 2), f = x => k * (x - p) ** 2 * (x - s) * (x - t), x0 = 0, y0 = f(0); if (y0 === 0) return null; const x1 = r.pick([1, -1, 2].filter(v => ![p, s, t].includes(v))), y1 = f(x1);
  return { q: `A quartic function has a zero of order 2 at ${m(`x = ${p}`)}, zeros at ${m(`${s}`)} and ${m(`${t}`)}, and a y-intercept of ${y0}. Determine its equation and evaluate ${m(`f(${x1})`)}.`, a: m(`f(x) = ${cf(k)}${rootFactor(p)}^{2}${rootFactor(s)}${rootFactor(t)};\\ f(${x1}) = ${y1}`), s: [D(`${y0} = k(${-p})^{2}(${-s})(${-t})`), D(`${y0} = ${p * p * s * t}k`), D(`k = ${k}`), D(`f(${x1}) = ${y1}`)], c: nums(['k', `f(${x1})`], [k, y1]) }; });

/* 2.7 */
add('2.7', 'e', r => { const [a, b, c] = r.distinct(3, -6, 6).sort((u, v) => u - v), C = chartHTML([NEG(-1), LF(1, -a), LF(1, -b), LF(1, -c)], [a, b, c], 'f(x)'), right = ivTeX(chartSolution(C.rows, -1, false));
  return { q: `A cubic function with a negative leading coefficient has x-intercepts ${m(zl([a, b, c]))}. Solve ${m('f(x) < 0')}.`, a: m(right), s: ['It rises on the left and falls on the right, and changes sign at each intercept:', C.html, D(right)], c: ineqMC(r, right, C, -1, false) }; });
add('2.7', 'm', r => { const a = r.pick([1, -1]), b = r.i(-4, 4), c = r.i(-6, 2), mm = r.i(-3, 3), k = r.i(-4, 4), f = x => a * x * x + b * x + c - (mm * x + k), z = roots(f, -15, 15, 0.001); if (z.length !== 2) return null;
  const tx = a > 0 ? `x \\in (-\\infty, ${d2(z[0])}] \\cup [${d2(z[1])}, \\infty)` : `x \\in [${d2(z[0])}, ${d2(z[1])}]`;
  return { q: `${DESMOS}Solve ${m(`${fT([a, b, c])} \\ge ${lin(mm, k) === 'x' ? 'x' : lin(mm, k)}`.replace('\\ge 0x', '\\ge ').replace('0x + ', '').replace('0x - ', '-'))}. Round to two decimal places.`, a: m(tx), s: [`Graph both sides and find where they intersect:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`), a > 0 ? 'The parabola opens up, so it is on or above the line outside the intersections:' : 'The parabola opens down, so it is on or above the line between the intersections:', D(tx)], c: setT('Intersections', z, 0.011) }; });
add('2.7', 'h', r => { const v = r.pick([30, 40, 50]), h0 = r.i(0, 20), H0 = r.pick([40, 50, 60]), f = t => -4.9 * t * t + v * t + h0 - H0, z = roots(f, 0, 15, 0.0005); if (z.length !== 2) return null;
  return { q: `${DESMOS}A rocket's height, in metres, is ${m(`h(t) = -4.9t^{2} + ${v}t${sg(h0)}`)}. For how long is it above ${H0} m? Round to two decimal places.`, a: m(`t \\in (${d2(z[0])}, ${d2(z[1])});\\ \\approx ${d2(z[1] - z[0])}\\text{ s}`), s: [`Graph ${m('y = h(t)')} and ${m(`y = ${H0}`)}:`, D(`t \\approx ${d2(z[0])},\\ ${d2(z[1])}`), D(`${d2(z[1])} - ${d2(z[0])} \\approx ${d2(z[1] - z[0])}\\text{ s}`)], c: nT(['From (s)', 'To (s)'], z, 0.011) }; });

/* 2.8 */
add('2.8', 'e', r => { const k = r.i(1, 9), rel = r.pick(['<', '\\le']), cl = rel === '\\le', C = chartHTML([LF(1, k), LF(1, -k)], [-k, k], 'f(x)'), right = ivTeX(chartSolution(C.rows, -1, cl));
  return { q: `Solve ${m(`x^{2} ${rel} ${k * k}`)} using an interval chart.`, a: m(right), s: [D(`x^{2} - ${k * k} ${rel} 0`), D(`(x + ${k})(x - ${k}) ${rel} 0`), C.html, D(right)], c: ineqMC(r, right, C, -1, cl) }; });
add('2.8', 'm', r => { const a = r.pick([2, 3]), p = r.nz(-4, 4), s = r.pick([1, 2, 3].filter(v => v % a)) * r.pick([1, -1]), rs = q(s, a); const C = chartHTML([LF(1, -p), LF(a, -s)], [p, rs.v].sort((u, v) => u - v), 'f(x)'), right = ivTeX(chartSolution(C.rows, 1, false)), tri = H.mulC([1, -p], [a, -s]).map(x => x.v);
  return { q: `Solve ${m(`${fT(tri)} > 0`)} using an interval chart.`, a: m(right), s: [D(`(${lin(1, -p)})(${lin(a, -s)}) > 0`), D(`x = ${p},\\ x = ${rs.tex()}`), C.html, D(right)], c: ineqMC(r, right, C, 1, false) }; });
add('2.8', 'h', r => { const a = r.nz(-4, 4), k = r.i(1, 3); if (Math.abs(a) === k) return null; const C = chartHTML([LF(1, -a), LF(1, k), LF(1, -k)], [a, k, -k].sort((u, v) => u - v), 'f(x)'), right = ivTeX(chartSolution(C.rows, 1, true));
  return { q: `Solve ${m(`x^{3}${x2t(-a)} \\ge ${k * k}x${sg(-a * k * k)}`)} by factoring and using an interval chart.`, a: m(right), s: [D(`x^{3}${x2t(-a)} - ${k * k}x${sg(a * k * k)} \\ge 0`), 'Factor by grouping:', D(`x^{2}(x${sg(-a)}) - ${k * k}(x${sg(-a)}) \\ge 0`), D(`(x${sg(-a)})(x - ${k})(x + ${k}) \\ge 0`), C.html, D(right)], c: ineqMC(r, right, C, 1, true) }; });

/* 2.9 */
add('2.9', 'e', r => { const n = r.i(3, 15), N = n * n + n;
  return { q: `A positive number plus its square is ${N}. Determine the number.`, a: m(String(n)), s: [D(`x^{2} + x = ${N}`), D(`x^{2} + x - ${N} = 0`), D(`(x - ${n})(x + ${n + 1}) = 0`), `The number is positive: ${m(`x = ${n}`)}.`], c: num(n) }; });
add('2.9', 'm', r => { const n = r.i(2, 9), N = n ** 3 + (n + 1) ** 3, cs = [2, 3, 3, 1 - N], F = H.factorSteps(cs, [n], 'P');
  return { q: `The sum of the cubes of two consecutive positive integers is ${N}. Determine the integers.`, a: m(`${n},\\ ${n + 1}`), s: [D(`x^{3} + (x + 1)^{3} = ${N}`), D(`2x^{3} + 3x^{2} + 3x + 1 - ${N} = 0`), ...F.s, `The integers are ${n} and ${n + 1}.`], c: set('Integers', [n, n + 1]) }; });
add('2.9', 'h', r => { const x = r.i(2, 6), V = x * x * (x + 3) / 3; if (!Number.isInteger(V)) return null; const cs = [1, 3, 0, -3 * V], F = H.factorSteps(cs, [x], 'P');
  return { q: `A cone has radius ${m('x')} cm and height ${m('x + 3')} cm. Its volume is ${m(`${V}\\pi`)} cm³. Determine the radius.`, a: m(`${x}\\text{ cm}`), s: [D(`\\frac{1}{3}\\pi x^{2}(x + 3) = ${V}\\pi`), D(`x^{3} + 3x^{2} - ${3 * V} = 0`), ...F.s, `The radius is ${x} cm.`], c: num(x) }; });

/* 3.1 */
add('3.1', 'e', r => { const a = r.nz(-5, 5), b = r.nz(-9, 9), right = `y = \\frac{1}{${lin(a, b)}}`;
  return { q: `What is the reciprocal of ${m(`f(x) = ${lin(a, b)}`)}?`, a: m(right), s: [`The reciprocal of ${m('f(x)')} is ${m('\\frac{1}{f(x)}')}.`, D(right)], c: mc(r, right, [`y = ${lin(-a, -b)}`, `y = \\frac{x}{${a}}${sg(-b)}`, `y = ${cf(a)}x${sg(b)}^{-1}`.replace('^{-1}', '') + '^{-1}']) }; });
add('3.1', 'm', r => { const a = r.pick([1, 2, -1, 3]), b = r.i(-6, 6), x1 = q(1 - b, a), x2 = q(-1 - b, a);
  return { q: `Find the invariant points (where the function and its reciprocal meet) for ${m(`f(x) = ${lin(a, b)}`)} and ${m(`y = \\frac{1}{${lin(a, b)}}`)}.`, a: m(`\\left(${x1.tex()}, 1\\right),\\ \\left(${x2.tex()}, -1\\right)`), s: ['A function and its reciprocal are equal where ' + m('f(x) = 1') + ' or ' + m('f(x) = -1') + ':', D(`${lin(a, b)} = 1`), D(`x = ${x1.tex()}`), D(`${lin(a, b)} = -1`), D(`x = ${x2.tex()}`)], c: set('x-values', [x1, x2]) }; });
add('3.1', 'h', r => { const a = r.pick([1, 2, 3, -2]), p = r.nz(-5, 5), b = -a * p, y0 = q(1, b);
  return { q: `${m('f(x) = \\frac{1}{ax + b}')} has a vertical asymptote at ${m(`x = ${p}`)} and a y-intercept of ${m(y0.tex())}. Determine ${m('a')} and ${m('b')}.`, a: m(`a = ${a},\\ b = ${b}`), s: [D(`\\frac{1}{b} = ${y0.tex()}`), D(`b = ${b}`), D(`a(${p}) + ${P(b)} = 0`), D(`a = ${a}`)], c: nums(['a', 'b'], [a, b]) }; });

/* 3.3 */
add('3.3', 'e', r => { const [h, p, s] = r.distinct(3, -6, 6), right = String(h);
  return { q: `At which value of ${m('x')} does ${m(`f(x) = \\frac{${rootFactor(h)}${rootFactor(p)}}{${rootFactor(h)}${rootFactor(s)}}`)} have a hole?`, a: m(`x = ${h}`), s: [`The factor ${m(rootFactor(h))} cancels, so there is a hole at ${m(`x = ${h}`)} (not an asymptote).`], c: mc(r, right, [String(p), String(s), String(-h)]) }; });
add('3.3', 'm', r => { const a = r.i(1, 6), b = r.nz(-6, 6); if (Math.abs(b) === a) return null;
  return { q: `Determine the x-intercepts of ${m(`f(x) = \\frac{x^{2} - ${a * a}}{x${sg(-b)}}`)}.`, a: m(`x = \\pm ${a}`), s: [D(`x^{2} - ${a * a} = 0`), D(`x = \\pm ${a}`), `Neither makes the denominator 0, so both are x-intercepts.`], c: set('x-intercepts', [a, -a]) }; });
add('3.3', 'h', r => { const [p, s] = r.distinct(2, -6, 6), right = `f(x) = \\frac{${rootFactor(p)}}{${rootFactor(p)}${rootFactor(s)}}`;
  return { q: `Which function has a hole at ${m(`x = ${p}`)}, a vertical asymptote at ${m(`x = ${s}`)} and a horizontal asymptote at ${m('y = 0')}?`, a: m(right), s: ['The factor ' + m(rootFactor(p)) + ' in both parts gives the hole; ' + m(rootFactor(s)) + ' only in the denominator gives the asymptote.', 'The denominator has the higher degree, so the horizontal asymptote is ' + m('y = 0') + '.'], c: mc(r, right, [`f(x) = \\frac{${rootFactor(s)}}{${rootFactor(p)}${rootFactor(s)}}`, `f(x) = \\frac{${rootFactor(p)}${rootFactor(s)}}{${rootFactor(p)}}`, `f(x) = \\frac{1}{${rootFactor(p)}${rootFactor(s)}}`]) }; });

/* 3.4 */
add('3.4', 'e', r => { const a = r.i(1, 7), k = r.nz(-9, 9), right = `x \\in (-\\infty, ${-a}) \\cup (${-a}, ${a}) \\cup (${a}, \\infty)`;
  return { q: `State the domain of ${m(`f(x) = \\frac{${k}}{x^{2} - ${a * a}}`)} in interval notation.`, a: m(right), s: [D(`x^{2} - ${a * a} = 0`), D(`x = \\pm ${a}`), D(right)], c: set('Excluded x', [a, -a]) }; });
add('3.4', 'm', r => { const k = r.pick([2, 3, 4, 6, 12, -6, -12]), c = r.pick([1, 2, 3, 4]), y = q(k, c);
  return { q: `Determine the ${k > 0 ? 'maximum' : 'minimum'} point of ${m(`f(x) = \\frac{${k}}{x^{2} + ${c}}`)}.`, a: m(`\\left(0, ${y.tex()}\\right)`), s: [`The denominator is smallest when ${m('x = 0')}, so ${m('|f(x)|')} is greatest there.`, D(`f(0) = \\frac{${k}}{${c}}`), ...(y.d === c && y.n === k ? [] : [D(`= ${y.tex()}`)])], c: nums(['x', 'y'], [0, y]) }; });
add('3.4', 'h', r => { const h = r.nz(-4, 4), v = r.i(1, 6), k = r.pick([2, 4, 6, 12]), b = -2 * h, c = h * h + v, top = q(k, v);
  return { q: `State the range of ${m(`f(x) = \\frac{${k}}{${fT([1, b, c])}}`)} in interval notation.`, a: m(`y \\in \\left(0, ${top.tex()}\\right]`), s: ['Complete the square in the denominator:', D(`${fT([1, b, c])} = (x${sg(-h)})^{2} + ${v}`), `Its least value is ${v}, at ${m(`x = ${h}`)}, so the greatest value of ${m('f')} is ${m(`\\frac{${k}}{${v}}`)}.`, 'As ' + m('x \\to \\pm\\infty') + ', ' + m('f(x) \\to 0') + '.', D(`y \\in \\left(0, ${top.tex()}\\right]`)], c: num(top) }; });

/* 3.5 */
add('3.5', 'e', r => { const a = r.nz(-6, 6), b = r.nz(-9, 9), d = r.nz(-8, 8); if (a * d === b) return null; const xi = q(-b, a);
  return { q: `Determine the x-intercept of ${m(`y = \\frac{${lin(a, b)}}{x${sg(d)}}`)}.`, a: m(xi.tex()), s: [D(`${lin(a, b)} = 0`), D(`x = ${xi.tex()}`)], c: num(xi) }; });
add('3.5', 'm', r => { const a = r.nz(-5, 5), b = r.i(-9, 9), d = r.nz(-6, 6), rem = b - a * d; if (rem === 0) return null;
  return { q: `Write ${m(`y = \\frac{${lin(a, b)}}{x${sg(d)}}`)} in the form ${m('y = a + \\frac{k}{x + d}')}. State ${m('a')} and ${m('k')}.`, a: m(`y = ${a} + \\frac{${rem}}{x${sg(d)}}`), s: [D(`${lin(a, b)} = ${a}(x${sg(d)})${sg(rem)}`), D(`y = \\frac{${a}(x${sg(d)})${sg(rem)}}{x${sg(d)}}`), D(`= ${a} + \\frac{${rem}}{x${sg(d)}}`), `So the horizontal asymptote is ${m(`y = ${a}`)}.`], c: nums(['a', 'k'], [a, rem]) }; });
add('3.5', 'h', r => { const a = r.nz(-5, 5), b = r.i(-9, 9), c = r.pick([1, 2, 3]), d = r.nz(-8, 8); if (a * d === b * c) return null; const va = q(-d, c), ha = q(a, c), yi = q(b, d);
  return { q: `For ${m(`y = \\frac{${lin(a, b)}}{${lin(c, d)}}`)}, state the point where the asymptotes intersect and the y-intercept.`, a: m(`\\left(${va.tex()}, ${ha.tex()}\\right),\\ ${yi.tex()}`), s: [D(`\\text{VA: } x = ${va.tex()}`), D(`\\text{HA: } y = ${ha.tex()}`), D(`y(0) = \\frac{${b}}{${d}}`), D(`= ${yi.tex()}`)], c: nums(['x', 'y', 'y-intercept'], [va, ha, yi]) }; });

/* 3.6 */
add('3.6', 'e', r => { const k = r.nz(-12, 12), c = r.nz(-6, 6), x = q(k, c);
  return { q: `Solve ${m(`\\frac{${k}}{x} = ${c}`)}.`, a: m(`x = ${x.tex()}`), s: [D(`${k} = ${c}x`), D(`x = ${x.tex()}`)], c: num(x) }; });
add('3.6', 'm', r => { const [a, b, c, d] = [r.i(-6, 6), r.nz(-6, 6), r.i(-6, 6), r.nz(-6, 6)]; if (b === d || a === c) return null; const coef = (-d + a) - (-b + c), con = c * b - a * d; if (coef === 0) return null; const x = q(-con, coef); if (x.v === b || x.v === d) return null;
  return { q: `Solve ${m(`\\frac{x${sg(a)}}{x${sg(-b)}} = \\frac{x${sg(c)}}{x${sg(-d)}}`)}.`, a: m(`x = ${x.tex()}`), s: [D(`(x${sg(a)})(x${sg(-d)}) = (x${sg(c)})(x${sg(-b)})`), D(`x^{2}${sg(a - d).replace(/(\d+)$/, '$1x')}${sg(-a * d)} = x^{2}${sg(c - b).replace(/(\d+)$/, '$1x')}${sg(-b * c)}`), D(`${coef}x = ${-con}`), D(`x = ${x.tex()}`), `Check: ${m(`x \\ne ${b}`)} and ${m(`x \\ne ${d}`)}.`], c: num(x) }; });
add('3.6', 'h', r => { const [p, s] = r.distinct(2, 1, 6), a = r.i(1, 4); const B0 = 1; // 1/x + 1/(x+a) = b with roots chosen
  const x = r.i(1, 6), b = q(2 * x + a, x * (x + a)), [A, Bq, Cq] = [b.n, b.n * a - 2 * b.d, -a * b.d], oq = q(Cq, A * x), other = oq.v;
  return { q: `Solve ${m(`\\frac{1}{x} + \\frac{1}{x + ${a}} = ${b.tex()}`)}.`, a: m(`x = ${x},\\ ${oq.tex()}`), s: [`Multiply by the common denominator ${m(`${b.d === 1 ? '' : b.d}x(x + ${a})`)}:`, D(`${b.d === 1 ? '' : b.d}(x + ${a}) + ${b.d === 1 ? '' : b.d}x = ${b.n === 1 ? '' : b.n}x(x + ${a})`), D(`${A}x^{2}${sg(Bq).replace(/(\d+)$/, '$1x')}${sg(Cq)} = 0`), ...quadFormula(A, Bq, Cq).s.slice(-2), `Neither root is 0 or ${-a}, so both are valid.`], c: setT('x', [x, other], 0.011) }; });

/* 3.7 */
add('3.7', 'e', r => { const k = r.nz(-9, 9), p = r.nz(-6, 6), right = k > 0 ? `x \\in (${p}, \\infty)` : `x \\in (-\\infty, ${p})`;
  return { q: `Solve ${m(`\\frac{${k}}{x${sg(-p)}} > 0`)}.`, a: m(right), s: [`The numerator ${k} is ${k > 0 ? 'positive' : 'negative'}, so the fraction is positive when the denominator is ${k > 0 ? 'positive' : 'negative'}:`, D(`x${sg(-p)} ${k > 0 ? '>' : '<'} 0`), D(right)], c: mc(r, right, [k > 0 ? `x \\in (-\\infty, ${p})` : `x \\in (${p}, \\infty)`, `x \\in (-\\infty, ${p}) \\cup (${p}, \\infty)`, `x \\in [${p}, \\infty)`]) }; });
add('3.7', 'm', r => { const a = r.nz(-6, 6), C = chartHTML([LF(1, -2 * a), LF(1, -a)], [a, 2 * a].sort((u, v) => u - v), 'f(x)'), right = ivTeX(chartSolution(C.rows, -1, false, [a])).replace(`[${2 * a}`, `[${2 * a}`), rr = ivTeX(chartSolution(C.rows, 1, true, [a]));
  // x/(x - a) >= 2  ->  (x - 2a)/(x - a) <= 0 times -1 => (-x + 2a)/(x - a) >= 0
  const sol = ivTeX(chartSolution(chartHTML([NEG(-1), LF(1, -2 * a), LF(1, -a)], [a, 2 * a].sort((u, v) => u - v), 'f(x)').rows, 1, true, [a]));
  return { q: `Solve ${m(`\\frac{x}{x${sg(-a)}} \\ge 2`)}.`, a: m(sol), s: [D(`\\frac{x}{x${sg(-a)}} - 2 \\ge 0`), D(`\\frac{x - 2(x${sg(-a)})}{x${sg(-a)}} \\ge 0`), D(`\\frac{-x${sg(2 * a)}}{x${sg(-a)}} \\ge 0`), chartHTML([NEG(-1), LF(1, -2 * a), LF(1, -a)], [a, 2 * a].sort((u, v) => u - v), 'f(x)').html, `${m(`x = ${a}`)} is excluded (division by 0).`, D(sol)], c: mc(r, sol, [right, rr, `x \\in (-\\infty, ${Math.min(a, 2 * a)}] \\cup [${Math.max(a, 2 * a)}, \\infty)`].filter(o => o !== sol).slice(0, 3)) }; });
add('3.7', 'h', r => { const c = r.pick([1, 2]), f = x => 1 / (x - c) - x, z = roots(x => 1 - x * (x - c), -10, 10, 0.0005).filter(x => Math.abs(x - c) > 1e-6), all = [...z, c].sort((u, v) => u - v);
  const ivs = []; const pts = [null, ...all, null]; for (let i = 0; i < pts.length - 1; i++) { const lo = pts[i], hi = pts[i + 1], t = lo === null ? hi - 1 : hi === null ? lo + 1 : (lo + hi) / 2; if (f(t) < 0) ivs.push([lo, hi]); }
  const dd = v => (Math.abs(v - c) < 1e-9 ? String(c) : d2(v)), tx = ivs.map(([a, b]) => `(${a === null ? '-\\infty' : dd(a)}, ${b === null ? '\\infty' : dd(b)})`).join(' \\cup ');
  return { q: `${DESMOS}Solve ${m(`\\frac{1}{x - ${c}} < x`)}. Round to two decimal places.`, a: m(`x \\in ${tx}`), s: [`Graph ${m(`y = \\frac{1}{x - ${c}}`)} and ${m('y = x')}. They intersect at ${m(`x \\approx ${z.map(d2).join(',\\ ')}`)}, and there is a vertical asymptote at ${m(`x = ${c}`)}.`, 'The reciprocal graph is below the line on:', D(`x \\in ${tx}`)], c: setT('Intersections', z, 0.011) }; });

/* 3.8 */
add('3.8', 'e', r => { const d = r.pick([120, 180, 240, 300]), v = r.pick([40, 60, 80]), k = r.pick([2, 3]);
  return { q: `The time to travel ${d} km is ${m(`t = \\frac{${d}}{v}`)}. At ${v} km/h the trip takes ${q(d, v).tex()} h. If the speed is multiplied by ${k}, what happens to the time?`, a: `It is divided by ${k}: ${m(q(d, v * k).tex())} h`, s: [D(`t = \\frac{${d}}{${k}(${v})}`), D(`= ${q(d, v * k).tex()}`), `Time varies inversely with speed.`], c: num(q(d, v * k)) }; });
add('3.8', 'm', r => { const f = r.pick([10, 12, 15, 20]), dO = r.pick([30, 40, 60]); if (dO <= f) return null; const di = q(f * dO, dO - f);
  return { q: `For a lens, ${m('\\frac{1}{f} = \\frac{1}{d_{o}} + \\frac{1}{d_{i}}')}. The focal length is ${f} cm and the object is ${dO} cm away. Determine the image distance.`, a: m(`${di.tex()}\\text{ cm}`), s: [D(`\\frac{1}{d_{i}} = \\frac{1}{${f}} - \\frac{1}{${dO}}`), D(`= \\frac{${dO - f}}{${f * dO}}`), D(`d_{i} = ${di.tex()}`)], c: num(di) }; });
add('3.8', 'h', r => { const v = r.pick([10, 15, 20, 25]), k = 5, d = r.pick([30, 40, 60]), T = q(d, v).add(q(d, v + k));
  return { q: `A cyclist rides ${d} km to a park at speed ${m('v')} km/h and returns ${k} km/h faster. The round trip takes ${T.tex()} h. Determine ${m('v')}.`, a: m(`${v}\\text{ km/h}`), s: [D(`\\frac{${d}}{v} + \\frac{${d}}{v + ${k}} = ${T.tex()}`), D(`${T.d}[${d}(v + ${k}) + ${d}v] = ${T.n}v(v + ${k})`), `Expand and solve the quadratic; reject the negative root:`, D(`v = ${v}`)], c: num(v) }; });

/* 3.9 */
add('3.9', 'e', r => { const k = r.nz(-12, 12), [a, b] = r.distinct(2, 1, 6).sort((u, v) => u - v), A = q(k, b).sub(q(k, a)).div(b - a);
  return { q: `Determine the average rate of change of ${m(`f(x) = \\frac{${k}}{x}`)} from ${m(`x = ${a}`)} to ${m(`x = ${b}`)}.`, a: m(A.tex()), s: [D(`\\frac{${q(k, b).tex()} - \\left(${q(k, a).tex()}\\right)}{${b} - ${a}}`), D(`= ${A.tex()}`)], c: num(A) }; });
add('3.9', 'm', r => { const k = r.nz(-12, 12), x0 = r.pick([1, 2, 3, -1, -2]), f = x => k / (x * x), est = (f(x0 + 0.001) - f(x0 - 0.001)) / 0.002;
  return { q: `Estimate the instantaneous rate of change of ${m(`f(x) = \\frac{${k}}{x^{2}}`)} at ${m(`x = ${x0}`)} using a centred interval with ${m('h = 0.001')}. Round to two decimal places.`, a: m(`\\approx ${d2(est)}`), s: [D(`\\text{IROC} \\approx \\frac{f(${x0 + 0.001}) - f(${x0 - 0.001})}{0.002}`), D(`\\approx ${d2(est)}`)], c: num(+d2(est), 0.02) }; });
add('3.9', 'h', r => { const k = r.pick([4, 6, 8, 12]), [a, b] = [r.i(1, 2), r.i(3, 5)], f = x => k / x, ea = (f(a + 0.001) - f(a - 0.001)) / 0.002, eb = (f(b + 0.001) - f(b - 0.001)) / 0.002;
  return { q: `Estimate the IROC of ${m(`f(x) = \\frac{${k}}{x}`)} at ${m(`x = ${a}`)} and at ${m(`x = ${b}`)} (centred interval, ${m('h = 0.001')}). Where is the graph steeper? Round to two decimal places.`, a: m(`${d2(ea)},\\ ${d2(eb)}`) + `; steeper at x = ${a}`, s: [D(`\\text{IROC at } ${a} \\approx ${d2(ea)}`), D(`\\text{IROC at } ${b} \\approx ${d2(eb)}`), `The graph is steeper near the vertical asymptote, at ${m(`x = ${a}`)}.`], c: nT(['IROC at first', 'IROC at second'], [ea, eb], 0.02) }; });

/* Applications 1.A 2.A 3.A */
add('1.A', 'e', r => { const [a, b] = [r.i(1, 4), r.i(5, 9)], x = r.i(1, 6), V = x * (x + a) * (x + b);
  return { q: `A shipping box has dimensions ${m('x')}, ${m(`x + ${a}`)} and ${m(`x + ${b}`)} centimetres. Write the volume function and find the volume when ${m(`x = ${x}`)}.`, a: m(`V(x) = x(x + ${a})(x + ${b});\\ ${V}\\text{ cm}^{3}`), s: [D(`V(x) = x(x + ${a})(x + ${b})`), D(`V(${x}) = ${x}(${x + a})(${x + b})`), D(`= ${V}\\text{ cm}^{3}`)], c: num(V) }; });
add('1.A', 'm', r => { const a = r.pick([0.5, 1, 2]), c = r.pick([2000, 5000]), N = c + r.pick([500, 1000, 2000]), f = t => a * t ** 3 + 20 * t + c - N, z = roots(f, 0, 40, 0.001); if (z.length !== 1) return null;
  return { q: `${DESMOS}A town's population ${m('t')} years after 2020 is ${m(`P(t) = ${a}t^{3} + 20t + ${c}`)}. When will it reach ${N}? Round to two decimal places.`, a: m(`t \\approx ${d2(z[0])}`), s: [`Graph ${m('y = P(t)')} and ${m(`y = ${N}`)}:`, D(`t \\approx ${d2(z[0])}`)], c: num(z[0], 0.011) }; });
add('1.A', 'h', r => { const [p, s] = [0, r.i(8, 20) * 2], k = r.pick([1, 2, 3]), vx = s / 2, R = x => -k * x * (x - s), x0 = r.i(2, s - 2), ir = (R(x0 + 0.001) - R(x0 - 0.001)) / 0.002;
  return { q: `Revenue, in thousands of dollars, is ${m(`R(x) = -${cf(k)}x(x - ${s})`)} for ${m('x')} hundred items. Find the number of items that gives the greatest revenue, and estimate the IROC at ${m(`x = ${x0}`)}.`, a: m(`x = ${vx};\\ \\text{IROC} \\approx ${d2(ir)}`), s: [`The zeros are 0 and ${s}; the maximum is halfway between:`, D(`x = ${vx}`), D(`\\text{IROC} \\approx \\frac{R(${x0 + 0.001}) - R(${x0 - 0.001})}{0.002}`), D(`\\approx ${d2(ir)}`), ir > 0 ? 'Positive: revenue is still increasing there.' : ir < 0 ? 'Negative: revenue is decreasing there.' : 'Zero: this is the maximum.'], c: nT(['Best x', 'IROC'], [vx, ir], 0.02) }; });
add('2.A', 'e', r => { const v = r.pick([10, 15, 20, 25]), h0 = r.pick([0, 5, 10, 20]), t = (v + Math.sqrt(v * v + 20 * h0)) / 10;
  return { q: `A ball's height is ${m(`h(t) = -5t^{2} + ${v}t${sg(h0)}`)} metres. When does it hit the ground? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ s}`), s: [D(`-5t^{2} + ${v}t${sg(h0)} = 0`), ...quadFormula(-5, v, h0).s.slice(-2), `Reject the negative root: ${m(`t \\approx ${d2(t)}`)}.`], c: num(t, 0.011) }; });
add('2.A', 'm', r => { const [p, s] = r.distinct(2, 1, 9).sort((u, v) => u - v), c = r.i(1, 3), cs = fromRoots([p, s, -c]).map(x => -x.v);
  const F = H.factorSteps(cs.map(x => -x), [p]);
  return { q: `A company's profit, in thousands of dollars, from ${m('x')} thousand items is ${m(`P(x) = ${fT(cs)}`)}. Use the factor theorem to find the break-even points (${m('P(x) = 0')}, ${m('x > 0')}).`, a: m(`x = ${p},\\ ${s}`), s: [D(`${fT(cs)} = 0`), D(`${fT(cs.map(x => -x))} = 0`), ...F.s, `Reject the negative zero: ${m(`x = ${p},\\ ${s}`)}.`], c: set('Break-even x', [p, s]) }; });
add('2.A', 'h', r => { const [a, b] = [r.i(1, 3), r.i(5, 8)], C = chartHTML([LF(1, 0), LF(1, -a), LF(1, -b)], [0, a, b], 'h(t)');
  return { q: `The water level above a marker, in centimetres, is ${m(`h(t) = t(t - ${a})(t - ${b})`)} for ${m('t \\ge 0')} hours. Use an interval chart to find when the water is below the marker (${m('h(t) < 0')}).`, a: m(`t \\in (${a}, ${b})`), s: [C.html.replace(/⟪x/g, '⟪t'), D(`t \\in (${a}, ${b})`)], c: nums(['From', 'To'], [a, b]) }; });
add('3.A', 'e', r => { const V = r.pick([9, 12, 24, 120]), R = r.pick([3, 4, 6, 8, 10]), I = q(V, R);
  return { q: `The current in a circuit is ${m('I = \\frac{V}{R}')}. Find the current for ${V} V across ${R} Ω.`, a: m(`${I.tex()}\\text{ A}`), s: [D(`I = \\frac{${V}}{${R}}`), D(`= ${I.tex()}\\text{ A}`)], c: num(I) }; });
add('3.A', 'm', r => { const v1 = r.pick([40, 60, 80]), v2 = r.pick([60, 90, 120].filter(v => v !== v1)), A = q(2 * v1 * v2, v1 + v2);
  return { q: `A driver goes to a city at ${v1} km/h and returns along the same road at ${v2} km/h. Show that the average speed for the round trip is ${m(`\\frac{2v_{1}v_{2}}{v_{1} + v_{2}}`)} and evaluate it.`, a: m(`${A.tex()}\\text{ km/h}`), s: [D(`\\text{time} = \\frac{d}{${v1}} + \\frac{d}{${v2}}`), D(`\\text{average} = \\frac{2d}{\\frac{d}{${v1}} + \\frac{d}{${v2}}}`), D(`= \\frac{2(${v1})(${v2})}{${v1} + ${v2}}`), D(`= ${A.tex()}`)], c: num(A) }; });
add('3.A', 'h', r => { const k = r.pick([10, 20]), c = 4, L = r.pick([2, 4]), disc = k * k - 4 * L * L * c; if (disc <= 0) return null; const t1 = (k - Math.sqrt(disc)) / (2 * L), t2 = (k + Math.sqrt(disc)) / (2 * L);
  return { q: `A drug's concentration is ${m(`C(t) = \\frac{${k}t}{t^{2} + ${c}}`)} mg/L. When is ${m(`C(t) \\ge ${L}`)}? Solve algebraically and round to two decimal places.`, a: m(`t \\in [${d2(t1)}, ${d2(t2)}]`), s: [`Since ${m(`t^{2} + ${c} > 0`)}, multiply both sides by it:`, D(`${k}t \\ge ${L}t^{2} + ${L * c}`), D(`${L}t^{2} - ${k}t + ${L * c} \\le 0`), ...quadFormula(L, -k, L * c).s.slice(-2), 'The parabola opens up, so it is ≤ 0 between the roots:', D(`t \\in [${d2(t1)}, ${d2(t2)}]`)], c: nT(['From (h)', 'To (h)'], [t1, t2], 0.011) }; });
})();
