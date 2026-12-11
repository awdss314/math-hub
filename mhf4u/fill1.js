/* MHF4U: more question types (four per level) in every lesson, units 1-3 */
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
const iv = (lo, hi, lc = false, hc = false) => [lo === null ? null : fracOf(lo), hi === null ? null : fracOf(hi), lc, hc];
const fx = (a, p) => `${cf(a)}(x${sg(-p)})`;
const POW = n => (n === 1 ? 'x' : `x^{${n}}`);
const EB = (a, n) => H.ebTeX(a, n);
const EBMC = (r, a, n) => mc(r, EB(a, n), [EB(-a, n), EB(a, n + 1), EB(-a, n + 1)]);
const solveTxt = zs => zs.map(z => fracOf(z).tex()).join(',\\ ');

/* ---------- 1.1 Power Functions ---------- */
add('1.1', 'e', r => { const opts = r.pick([[`y = ${r.nz(-6, 6) * 1 || 2}x^{${r.i(2, 6)}}`, ['y = 2^{x}', 'y = x^{2} + 3x', 'y = \\sin x']], [`y = -\\frac{1}{2}x^{${r.i(2, 5)}}`, ['y = 3(2)^{x}', 'y = x^{3} - 1', 'y = \\frac{4}{x - 1}']]]);
  return { q: 'Which equation is a power function?', a: m(opts[0]), s: [`A power function has the form ${m('y = ax^{n}')}, where ${m('n')} is a whole number.`, `${m(opts[0])} has this form. The others have a variable exponent, more than one term, or are not polynomials.`], c: mc(r, opts[0], opts[1]) }; });
add('1.1', 'm', r => { const n = r.pick([3, 5]), a = r.nz(-5, 5), want = a < 0 ? 'negative' : 'positive', right = `y = ${cf(a)}x^{${n}}`;
  return { q: `Which power function is symmetric about the origin and has end behaviour ${m(EB(a, n))}?`, a: m(right), s: [`Symmetric about the origin means the degree is odd.`, `The end behaviour shows the leading coefficient is ${want}.`, D(right)], c: mc(r, right, [`y = ${cf(-a)}x^{${n}}`, `y = ${cf(a)}x^{${n + 1}}`, `y = ${cf(-a)}x^{${n + 1}}`]) }; });
add('1.1', 'h', r => { const n = r.pick([2, 3, 4]), a = r.nz(-3, 3), xs = [-2, -1, 0, 1, 2], ys = xs.map(x => a * x ** n);
  return { q: `The table shows values of a power function ${m('y = ax^{n}')}. Determine ${m('a')} and ${m('n')}.${H.tableHTML(xs, ys)}`, a: m(`a = ${a},\\ n = ${n}`), s: [`When ${m('x = 1')}, ${m(`y = a(1)^{n} = ${a}`)}, so ${m(`a = ${a}`)}.`, D(`${ys[4]} = ${a}(2)^{n}`), D(`2^{n} = ${2 ** n}`), D(`n = ${n}`), n % 2 === 0 ? `Check: the values are symmetric about the y-axis (even degree).` : `Check: ${m('f(-x) = -f(x)')} in the table (odd degree).`], c: nums(['a', 'n'], [a, n]) }; });

/* ---------- 1.2 Characteristics of Polynomial Functions ---------- */
add('1.2', 'e', r => { const n = r.i(3, 5), a = r.nz(-6, 6), terms = [[a, n], [r.i(-5, 5), n - 1], [r.nz(-5, 5), 1], [r.i(-9, 9), 0]], sh = r.shuffle(terms.slice());
  const tex = H.polyTeX(sh.filter(t => t[0] !== 0));
  return { q: `State the degree and the leading coefficient of ${m(`f(x) = ${tex}`)}.`, a: m(`\\text{degree } ${n},\\ \\text{leading coefficient } ${a}`), s: [`The term with the highest power of ${m('x')} is ${m(`${cf(a)}x^{${n}}`)}.`, `Degree: ${n}. Leading coefficient: ${a}.`], c: nums(['Degree', 'Leading coefficient'], [n, a]) }; });
add('1.2', 'm', r => { const n = r.i(2, 6), list = n % 2 ? Array.from({ length: (n + 1) / 2 }, (_, i) => 2 * i + 1) : Array.from({ length: n + 1 }, (_, i) => i);
  return { q: `A polynomial function has degree ${n}. State all the possible numbers of x-intercepts its graph could have.`, a: m(list.join(',\\ ')), s: [n % 2 ? `Odd degree: the ends go in opposite directions, so the graph crosses the x-axis at least once. With ${n} zeros at most (counting order), the possible numbers of distinct x-intercepts are ${list.join(', ')}.` : `Even degree: the ends go the same way, so the graph might not cross the x-axis at all. It can have from 0 up to ${n} x-intercepts.`, D(list.join(',\\ '))], c: set('Possible numbers', list) }; });
add('1.2', 'h', r => { const a = r.pick([2, 3, -2, -3]), b = r.nz(-5, 5), n = r.i(2, 4), fd = a ** n * [1, 1, 2, 6, 24][n];
  return { q: `For ${m(`f(x) = (${a}x${sg(b)})^{${n}}`)}, determine the degree, the leading coefficient and the value of the constant finite differences.`, a: m(`${n},\\ ${a ** n},\\ ${fd}`), s: [`Expanding, the leading term is ${m(`(${a}x)^{${n}} = ${a ** n}x^{${n}}`)}.`, D(`\\text{degree} = ${n}`), D(`\\text{leading coefficient} = ${a ** n}`), D(`\\text{constant differences} = a \\times n!`), D(`= ${a ** n} \\times ${n}!`), D(`= ${fd}`)], c: nums(['Degree', 'Leading coefficient', 'Finite differences'], [n, a ** n, fd]) }; });

/* ---------- 1.3 Polynomial Functions in Factored Form ---------- */
add('1.3', 'e', r => { const [p, s] = r.distinct(2, -6, 6), a = r.pick([1, 2, -1, -2]), right = `y = ${cf(a)}${rootFactor(p)}^{2}${rootFactor(s)}`;
  return { q: `A cubic function has a zero of order 2 at ${m(`x = ${p}`)}, a zero at ${m(`x = ${s}`)}, and ${a > 0 ? 'a positive' : 'a negative'} leading coefficient. Which equation could it be?`, a: m(right), s: [`A zero of order 2 at ${m(`x = ${p}`)} gives the factor ${m(`${rootFactor(p)}^{2}`)}.`, `A zero at ${m(`x = ${s}`)} gives ${m(rootFactor(s))}.`, D(right)], c: mc(r, right, [`y = ${cf(a)}${rootFactor(p)}${rootFactor(s)}^{2}`, `y = ${cf(-a)}${rootFactor(p)}^{2}${rootFactor(s)}`, `y = ${cf(a)}${rootFactor(-p)}^{2}${rootFactor(-s)}`]) }; });
add('1.3', 'm', r => { const [p, s] = r.distinct(2, -5, 5).filter(Boolean).length === 2 ? r.distinct(2, -5, 5) : [1, 2]; if (p === 0 || s === 0) return null; const a = r.pick([1, -1, 2]), y0 = 0;
  return { q: `Determine the x-intercepts and the y-intercept of ${m(`f(x) = ${cf(a)}x${rootFactor(p)}${rootFactor(s)}^{2}`)}.`, a: `x-intercepts ${m(solveTxt([0, p, s].sort((u, v) => u - v)))}; y-intercept ${m('0')}`, s: [`Set each factor equal to 0:`, D(`x = 0,\\ x = ${p},\\ x = ${s}`), D(`f(0) = ${cf(a)}(0)${rootFactor(p).replace('x', '(0)')}${rootFactor(s).replace('x', '(0)')}^{2}`), D('= 0')], c: set('x-intercepts', [0, p, s]) }; });
add('1.3', 'h',
  r => { const [p, s, t] = r.distinct(3, -5, 5).sort((u, v) => u - v), rel = r.pick(REL), C = chartHTML([NEG(-1), SQ(p), LF(1, -s), LF(1, -t)], [p, s, t], 'f(x)'), want = want0(rel), cl = closed0(rel), never = cl ? [] : [];
    const right = ivTeX(chartSolution(C.rows, want, cl));
    return { q: `For ${m(`f(x) = -${rootFactor(p)}^{2}${rootFactor(s)}${rootFactor(t)}`)}, use an interval chart to determine where ${m(`f(x) ${rel} 0`)}.`, a: m(right), s: [`The zeros are ${m(`${p}`)} (order 2), ${m(`${s}`)} and ${m(`${t}`)}.`, C.html, D(right)], c: ineqMC(r, right, C, want, cl) }; },
  r => { const [p, s] = r.distinct(2, -5, 5), a = r.pick([1, -1, 2, -2]), deg = 4;
    const right = 'The graph is flat at the x-axis and passes through it (it changes sign).';
    return { q: `For ${m(`f(x) = ${cf(a)}${rootFactor(p)}^{3}${rootFactor(s)}`)}, state the degree and the end behaviour, and describe the graph at ${m(`x = ${p}`)}.`, a: `Degree 4; ${m(EB(a, deg))}. ${right}`, s: [D(`\\text{degree} = 3 + 1`), D('= 4'), `Leading coefficient ${a}: ${m(EB(a, deg))}.`, `${m(`x = ${p}`)} is a zero of order 3 (odd), so the graph flattens out against the x-axis and crosses it.`], c: mc(r, right, ['The graph touches the x-axis and turns back (no sign change).', 'The graph crosses the x-axis in a straight line.', 'The graph has a vertical asymptote there.']) }; });

/* ---------- 1.4 Symmetry in Polynomial Functions ---------- */
add('1.4', 'e',
  r => { const k = r.nz(-9, 9), x0 = r.i(1, 6);
    return { q: `${m('f')} is an odd function and ${m(`f(${x0}) = ${k}`)}. Determine ${m(`f(-${x0})`)}.`, a: m(`f(-${x0}) = ${-k}`), s: [`For an odd function, ${m('f(-x) = -f(x)')}.`, D(`f(-${x0}) = -f(${x0})`), D(`= ${-k}`)], c: num(-k) }; },
  r => { const kind = r.pick(['even', 'odd']), a = r.nz(-4, 4), b = r.nz(-6, 6), xs = [-2, -1, 0, 1, 2], f = kind === 'even' ? x => a * x ** 4 + b * x * x + 3 : x => a * x ** 3 + b * x, ys = xs.map(f);
    return { q: `The table shows values of a polynomial function. Is it even, odd or neither?${H.tableHTML(xs, ys)}`, a: kind, s: [kind === 'even' ? `${m('f(-x) = f(x)')} for each pair: ${m(`f(-2) = f(2) = ${ys[4]}`)} and ${m(`f(-1) = f(1) = ${ys[3]}`)}.` : `${m('f(-x) = -f(x)')} for each pair: ${m(`f(-2) = ${ys[0]}`)}, ${m(`f(2) = ${ys[4]}`)}, and ${m('f(0) = 0')}.`, `The function is ${kind}.`], c: mc(r, kind, ['even', 'odd', 'neither'].filter(o => o !== kind)) }; });
add('1.4', 'm',
  r => { const k = r.pick([1, 4, 9, 16]), a = r.nz(-3, 3), kind = r.pick(['odd', 'even']), tex = kind === 'odd' ? `${cf(a)}x(x^{2} - ${k})` : `${cf(a)}(x^{2} - ${k})(x^{2} + 1)`;
    return { q: `Determine algebraically whether ${m(`f(x) = ${tex}`)} is even, odd or neither.`, a: kind, s: kind === 'odd' ? [D(`f(-x) = ${cf(a)}(-x)((-x)^{2} - ${k})`), D(`= -${a === 1 ? '' : a < 0 ? `(${a})` : a}x(x^{2} - ${k})`), D('= -f(x)'), 'The function is odd.'] : [D(`f(-x) = ${cf(a)}((-x)^{2} - ${k})((-x)^{2} + 1)`), D(`= ${cf(a)}(x^{2} - ${k})(x^{2} + 1)`), D('= f(x)'), 'The function is even.'], c: mc(r, kind, ['even', 'odd', 'neither'].filter(o => o !== kind)) }; },
  r => { const a = r.nz(-3, 3), b = r.nz(-5, 5), c = r.nz(-9, 9), cs = [a, b, 0, r.nz(-4, 4), c], x0 = r.i(1, 3), f1 = ev(cs, x0), f2 = ev(cs, -x0);
    return { q: `For ${m(`f(x) = ${fT(cs)}`)}, evaluate ${m(`f(${x0})`)} and ${m(`f(-${x0})`)}. Use the results to explain whether the function is even or odd.`, a: `${m(`f(${x0}) = ${f1},\\ f(-${x0}) = ${f2}`)}; neither`, s: [D(`f(${x0}) = ${f1}`), D(`f(-${x0}) = ${f2}`), `${m(`f(-${x0})`)} is not equal to ${m(`f(${x0})`)} or ${m(`-f(${x0})`)}, so the function is neither even nor odd (it has both odd and even powers).`], c: nums([`f(${x0})`, `f(-${x0})`], [f1, f2]) }; });
add('1.4', 'h',
  r => { const a = r.nz(-3, 3), b = r.nz(-6, 6), c = r.i(-9, 9), p1 = a + b + c, p2 = 16 * a + 4 * b + c;
    return { q: `An even quartic function ${m('f(x) = ax^{4} + bx^{2} + c')} passes through ${m(`(0, ${c})`)}, ${m(`(1, ${p1})`)} and ${m(`(-2, ${p2})`)}. Determine ${m('a')} and ${m('b')}.`, a: m(`a = ${a},\\ b = ${b}`), s: [D(`c = ${c}`), D(`a + b + ${P(c)} = ${p1}`), D(`a + b = ${a + b}`), `Since ${m('f')} is even, ${m(`f(-2) = f(2)`)}:`, D(`16a + 4b + ${P(c)} = ${p2}`), D(`16a + 4b = ${16 * a + 4 * b}`), D(`4a + b = ${4 * a + b}`), 'Subtract the equations:', D(`3a = ${3 * a}`), D(`a = ${a}`), D(`b = ${b}`)], c: nums(['a', 'b'], [a, b]) }; },
  r => { const a = r.nz(-4, 4), b = r.nz(-6, 6), k = r.nz(-5, 5), cs = [a, k, b, 0];
    return { q: `Determine the value of ${m('k')} so that ${m(`f(x) = ${cf(a)}x^{3} + (k${sg(-k)})x^{2} ${b > 0 ? '+' : '-'} ${Math.abs(b)}x`)} is an odd function. Then state the symmetry of its graph.`, a: m(`k = ${k}`) + '; symmetric about the origin', s: ['An odd polynomial has only odd powers of x, so the coefficient of the squared term must be 0.', D(`k${sg(-k)} = 0`), D(`k = ${k}`), D(`f(x) = ${cf(a)}x^{3}${sg(b).replace(/(\d+)$/, '$1x')}`), 'The graph is symmetric about the origin.'], c: num(k) }; });

/* ---------- 1.5 Transformations ---------- */
const TRD = (a, k, d, c, n) => { const L = []; if (Math.abs(a) !== 1) L.push(`vertical ${Math.abs(a) > 1 ? 'stretch' : 'compression'} by a factor of ${Math.abs(a)}`); if (a < 0) L.push('reflection in the x-axis'); if (Math.abs(k) !== 1) L.push(`horizontal ${Math.abs(k) > 1 ? 'compression' : 'stretch'} by a factor of ${fracOf(1 / Math.abs(k)).tex()}`); if (k < 0) L.push('reflection in the y-axis'); if (d) L.push(`translation ${Math.abs(d)} ${d > 0 ? 'right' : 'left'}`); if (c) L.push(`translation ${Math.abs(c)} ${c > 0 ? 'up' : 'down'}`); return L; };
add('1.5', 'e',
  r => { const a = r.pick([2, 3, -2, -3, -1]), d = r.nz(-6, 6), c = r.nz(-8, 8), n = r.pick([3, 4]), L = TRD(a, 1, d, c, n), right = L.join(', ');
    return { q: `Describe the transformations that map ${m(`y = x^{${n}}`)} onto ${m(`y = ${cf(a)}(x${sg(-d)})^{${n}}${sg(c)}`)}.`, a: right, s: [`Compare with ${m('y = a[k(x - d)]^{n} + c')}: ${m(`a = ${a}`)}, ${m(`d = ${d}`)}, ${m(`c = ${c}`)}.`, ...L.map(t => '• ' + t)], c: mc(r, right, [TRD(a, 1, -d, c, n).join(', '), TRD(a, 1, d, -c, n).join(', '), TRD(-a, 1, d, c, n).join(', ')]) }; },
  r => { const a = r.nz(-4, 4), d = r.i(-6, 6), c = r.i(-8, 8);
    return { q: `State the coordinates of the turning point (vertex) of ${m(`y = ${cf(a)}(x${sg(-d)})^{4}${sg(c)}`)}, and whether it is a maximum or a minimum.`, a: `${m(`(${d}, ${c})`)}, ${a > 0 ? 'minimum' : 'maximum'}`, s: [`The point ${m('(0, 0)')} on ${m('y = x^{4}')} maps to ${m(`(0 + ${P(d)}, ${a}(0) + ${P(c)})`)}.`, D(`(${d}, ${c})`), a > 0 ? `${m(`a = ${a} > 0`)}, so it opens up: minimum.` : `${m(`a = ${a} < 0`)}, so it opens down: maximum.`], c: nums(['x', 'y'], [d, c]) }; });
add('1.5', 'm',
  r => { const a = r.pick([2, 3, -1, -2, 4]), d = r.nz(-5, 5), c = r.nz(-9, 9), n = r.pick([3, 4]), L = TRD(a, 1, d, c, n), right = `y = ${cf(a)}(x${sg(-d)})^{${n}}${sg(c)}`;
    return { q: `The graph of ${m(`y = x^{${n}}`)} is transformed by: ${L.join('; ')}. Which equation describes the new graph?`, a: m(right), s: [`${m(`a = ${a}`)}, ${m(`d = ${d}`)}, ${m(`c = ${c}`)}.`, D(right)], c: mc(r, right, [`y = ${cf(a)}(x${sg(d)})^{${n}}${sg(c)}`, `y = ${cf(-a)}(x${sg(-d)})^{${n}}${sg(c)}`, `y = ${cf(a)}(x${sg(-d)})^{${n}}${sg(-c)}`]) }; },
  r => { const a = r.nz(-3, 3), k = r.pick([2, -2, -1]), d = r.nz(-3, 3), c = r.i(-9, 9), y0 = a * (k * -d) ** 3 + c;
    return { q: `Determine the y-intercept of ${m(`y = ${cf(a)}[${k === -1 ? '-' : k}(x${sg(-d)})]^{3}${sg(c)}`)}.`, a: m(`${y0}`), s: [D(`y = ${cf(a)}[${k}(0${sg(-d)})]^{3}${sg(c)}`), D(`= ${cf(a)}(${k * -d})^{3}${sg(c)}`), D(`= ${a}(${(k * -d) ** 3})${sg(c)}`), D(`= ${y0}`)], c: num(y0) }; });
add('1.5', 'h',
  r => { const a = r.nz(-3, 3), d = r.nz(-5, 5), c = r.i(-9, 9), x0 = d + r.pick([-2, -1, 1, 2]), y0 = a * (x0 - d) ** 4 + c;
    return { q: `The graph of ${m(`y = a(x${sg(-d)})^{4}${sg(c)}`)} passes through ${m(`(${x0}, ${y0})`)}. Determine ${m('a')} and describe the transformations of ${m('y = x^{4}')}.`, a: m(`a = ${a}`), s: [D(`${y0} = a(${x0}${sg(-d)})^{4}${sg(c)}`), D(`${y0 - c} = a(${(x0 - d) ** 4})`), D(`a = ${a}`), 'Transformations: ' + TRD(a, 1, d, c, 4).join(', ') + '.'], c: num(a) }; },
  r => { const a = r.pick([2, -2, 3, -1]), k = r.pick([2, -2, 3]), d = r.nz(-4, 4), c = r.nz(-6, 6), [x, y] = r.pick([[2, 8], [1, 1], [-1, -1], [3, 27]]), X = q(x, k).add(d), Y = a * y + c;
    return { q: `Write the mapping rule for ${m(`y = ${cf(a)}[${k}(x${sg(-d)})]^{3}${sg(c)}`)}, then use it to find the image of ${m(`(${x}, ${y})`)} on ${m('y = x^{3}')}.`, a: m(`(x, y) \\to \\left(\\frac{x}{${k}}${sg(d)}, ${a}y${sg(c)}\\right);\\ (${X.tex()}, ${Y})`), s: [D(`(x, y) \\to \\left(\\frac{x}{${k}}${sg(d)}, ${a}y${sg(c)}\\right)`), D(`(${x}, ${y}) \\to \\left(\\frac{${x}}{${k}}${sg(d)}, ${a}(${y})${sg(c)}\\right)`), D(`= \\left(${X.tex()}, ${Y}\\right)`)], c: nums(['x', 'y'], [X, Y]) }; });

/* ---------- 2.1 The Remainder Theorem (division) ---------- */
add('2.1', 'e',
  r => { const p = r.nz(-5, 5), b = r.i(-6, 6), R = r.i(-9, 9), qc = [1, b], cs = H.mulC([1, -p], qc).map(x => x.v); cs[cs.length - 1] += R;
    return { q: `Use synthetic division to divide ${m(fT(cs))} by ${m(`x${sg(-p)}`)}. State the quotient and the remainder.`, a: m(`Q(x) = ${lin(1, b)},\\ R = ${R}`), s: [D(H.synthTeX(cs, p)), D(`Q(x) = ${lin(1, b)}`), D(`R = ${R}`)], c: nums(['Constant term of the quotient', 'Remainder'], [b, R]) }; },
  r => { const p = r.nz(-5, 5), cs = [1, r.i(-6, 6), r.i(-9, 9), r.i(-12, 12)], R = ev(cs, p), yes = r.i(0, 1); if (yes) cs[3] -= R; const R2 = ev(cs, p), ans = R2 === 0 ? 'Yes' : 'No';
    return { q: `Divide ${m(`P(x) = ${fT(cs)}`)} by ${m(`x${sg(-p)}`)}. Is ${m(`x${sg(-p)}`)} a factor of ${m('P(x)')}?`, a: `${ans} (remainder ${R2})`, s: [D(H.synthTeX(cs, p)), D(`R = ${R2}`), R2 === 0 ? 'The remainder is 0, so it is a factor.' : 'The remainder is not 0, so it is not a factor.'], c: mc(r, ans, [ans === 'Yes' ? 'No' : 'Yes']) }; });
add('2.1', 'm',
  r => { const a = r.pick([2, 3]), b = r.nz(-5, 5), qc = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6)], R = r.i(-8, 8), cs = H.mulC([a, b], qc).map(x => x.v); cs[3] += R; const rt = q(-b, a);
    return { q: `Divide ${m(`P(x) = ${fT(cs)}`)} by ${m(`${a}x${sg(b)}`)}. Write the division statement.`, a: m(`P(x) = (${a}x${sg(b)})(${fT(qc)})${sg(R)}`), s: [`Divide by ${m(`x - \\left(${rt.tex()}\\right)`)} using synthetic division, then divide the quotient by ${a}.`, D(H.synthTeX(cs, rt)), D(`Q(x) = \\frac{1}{${a}}(${fT(qc.map(c => c * a))})`), D(`= ${fT(qc)}`), D(`P(x) = (${a}x${sg(b)})(${fT(qc)})${sg(R)}`)], c: nums(['Leading coefficient of Q(x)', 'Remainder'], [qc[0], R]) }; },
  r => { const p = r.nz(-6, 6), w = r.i(1, 8), b = r.i(1, 9), cs = H.mulC([1, -p > 0 ? -p : r.i(1, 6)], [1, w]).map(x => x.v);
    const s1 = -p > 0 ? -p : null; if (s1 === null) return null; const A = fT(cs);
    return { q: `The area of a rectangle is ${m(`A(x) = ${A}`)} square units and its width is ${m(`x + ${s1}`)}. Use division to determine the length.`, a: m(`x + ${w}`), s: [D(H.synthTeX(cs, -s1)), D(`Q(x) = x + ${w}`), D('R = 0'), `The length is ${m(`x + ${w}`)}.`], c: num(w) }; });
add('2.1', 'h',
  r => { const [a, b, c] = r.distinct(3, 1, 7), cs = fromRoots([-a, -b, -c]).map(x => x.v);
    return { q: `The volume of a box is ${m(`V(x) = ${fT(cs)}`)}. The length is ${m(`x + ${a}`)} and the width is ${m(`x + ${b}`)}. Determine the height.`, a: m(`x + ${c}`), s: [`Divide by ${m(`x + ${a}`)}:`, D(H.synthTeX(cs, -a)), `Divide the quotient by ${m(`x + ${b}`)}:`, D(H.synthTeX(H.synth(cs, -a).q, -b)), `The height is ${m(`x + ${c}`)}.`], c: num(c) }; },
  r => { const p = r.nz(-4, 4), qc = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6)], R = r.i(-9, 9), cs = H.mulC([1, -p], qc).map(x => x.v); cs[3] += R; const x0 = r.pick([2, -1, 3]), v = ev(cs, x0);
    return { q: `When ${m('P(x)')} is divided by ${m(`x${sg(-p)}`)}, the quotient is ${m(fT(qc))} and the remainder is ${m(String(R))}. Determine ${m('P(x)')}, then evaluate ${m(`P(${x0})`)}.`, a: m(`P(x) = ${fT(cs)},\\ P(${x0}) = ${v}`), s: [D(`P(x) = (x${sg(-p)})(${fT(qc)})${sg(R)}`), D(`= ${fT(cs)}`), D(`P(${x0}) = ${v}`)], c: num(v) }; });

/* ---------- 2.2 The Remainder Theorem ---------- */
add('2.2', 'e',
  r => { const p = r.nz(-6, 6), right = `P(${p})`;
    return { q: `Which value is equal to the remainder when ${m('P(x)')} is divided by ${m(`x${sg(-p)}`)}?`, a: m(right), s: [`By the remainder theorem, dividing by ${m('x - a')} leaves remainder ${m('P(a)')}.`, D(`x${sg(-p)} = x - (${p})`), `The remainder is ${m(right)}.`], c: mc(r, right, [`P(${-p})`, 'P(0)', `-P(${p})`]) }; },
  r => { const p = r.nz(-5, 5), cs = fromRoots([p, r.nz(-5, 5), r.i(-5, 5)]).map(x => x.v), x0 = r.nz(-4, 4), R = ev(cs, x0);
    return { q: `Use the remainder theorem to determine the remainder when ${m(`P(x) = ${fT(cs)}`)} is divided by ${m(`x${sg(-x0)}`)}. Is ${m(`x${sg(-x0)}`)} a factor?`, a: m(`R = ${R}`) + (R === 0 ? '; yes' : '; no'), s: [D(`P(${x0}) = ${R}`), R === 0 ? 'The remainder is 0, so it is a factor.' : 'The remainder is not 0, so it is not a factor.'], c: num(R) }; });
add('2.2', 'm',
  r => { const p = r.nz(-5, 5), R = r.i(-9, 9), c = r.nz(-9, 9), k = r.pick([2, 3, -2]);
    return { q: `When ${m('P(x)')} is divided by ${m(`x${sg(-p)}`)}, the remainder is ${R}. Determine the remainder when each is divided by ${m(`x${sg(-p)}`)}: (a) ${m(`P(x)${sg(c)}`)} (b) ${m(`${k}P(x)`)}`, a: m(`(a)\\ ${R + c}\\ (b)\\ ${k * R}`), s: [D(`P(${p}) = ${R}`), D(`(a)\\ P(${p})${sg(c)} = ${R}${sg(c)}`), D(`= ${R + c}`), D(`(b)\\ ${k}P(${p}) = ${k}(${R})`), D(`= ${k * R}`)], c: nums(['(a)', '(b)'], [R + c, k * R]) }; },
  r => { const p = r.nz(-3, 3), x1 = r.nz(-3, 3), k = r.nz(-6, 6), cs = [1, -2, k, 4]; if (p === x1) return null; const R1 = ev(cs, p), R2 = ev(cs, x1);
    return { q: `When ${m('P(x) = x^{3} - 2x^{2} + kx + 4')} is divided by ${m(`x${sg(-p)}`)}, the remainder is ${R1}. Determine ${m('k')}, then the remainder when ${m('P(x)')} is divided by ${m(`x${sg(-x1)}`)}.`, a: m(`k = ${k},\\ R = ${R2}`), s: [D(`P(${p}) = (${p})^{3} - 2(${p})^{2} + k(${p}) + 4`), D(`${R1} = ${p ** 3 - 2 * p * p + 4} + ${P(p)}k`), D(`k = ${k}`), D(`P(${x1}) = (${x1})^{3} - 2(${x1})^{2} + ${P(k)}(${x1}) + 4`), D(`= ${R2}`)], c: nums(['k', 'Remainder'], [k, R2]) }; });
add('2.2', 'h',
  r => { const k = r.nz(-6, 6), a = r.nz(-3, 3), b = r.nz(-3, 3); if (a === b) return null; const A = [1, k, 2, -3], Bc = [1, 1, -k, 5], x0 = r.pick([2, -2, 1, 3]);
    const lhs = x0 ** 3 + 2 * x0 - 3, rhs = x0 ** 3 + x0 * x0 + 5, kk = q(rhs - lhs, x0 * x0 + x0); if (x0 * x0 + x0 === 0) return null;
    return { q: `${m('x^{3} + kx^{2} + 2x - 3')} and ${m('x^{3} + x^{2} - kx + 5')} have the same remainder when divided by ${m(`x${sg(-x0)}`)}. Determine ${m('k')}.`, a: m(`k = ${kk.tex()}`), s: [D(`(${x0})^{3} + k(${x0})^{2} + 2(${x0}) - 3 = (${x0})^{3} + (${x0})^{2} - k(${x0}) + 5`), D(`${lhs} + ${x0 * x0}k = ${rhs} ${-x0 > 0 ? '+' : '-'} ${Math.abs(x0)}k`), D(`${x0 * x0 + x0}k = ${rhs - lhs}`), D(`k = ${kk.tex()}`)], c: num(kk) }; },
  r => { const n = r.pick([10, 20, 50, 100]), m1 = r.pick([3, 5, 7]), a = r.nz(-5, 5), c = r.i(-9, 9), Rp = 1 + a + c, Rm = 1 - a + c;
    return { q: `Determine the remainder when ${m(`P(x) = x^{${n}}${sg(a).replace(/(\d+)$/, `$1x^{${m1}}`)}${sg(c)}`)} is divided by (a) ${m('x - 1')} (b) ${m('x + 1')}.`, a: m(`(a)\\ ${Rp}\\ (b)\\ ${Rm}`), s: [D(`P(1) = 1^{${n}}${sg(a)}(1)^{${m1}}${sg(c)}`), D(`= ${Rp}`), D(`P(-1) = (-1)^{${n}}${sg(a)}(-1)^{${m1}}${sg(c)}`), D(`= 1${sg(-a)}${sg(c)}`), D(`= ${Rm}`)], c: nums(['(a)', '(b)'], [Rp, Rm]) }; });

/* ---------- 2.4 Factoring Polynomials ---------- */
add('2.4', 'e',
  r => { const a = r.pick([1, 2, 3, 4, 5]), b = r.i(1, 5), plus = r.i(0, 1), A = a ** 3, Bv = b ** 3;
    const tex = plus ? `(${a === 1 ? '' : a}x + ${b})(${a * a === 1 ? '' : a * a}x^{2} - ${a * b}x + ${b * b})` : `(${a === 1 ? '' : a}x - ${b})(${a * a === 1 ? '' : a * a}x^{2} + ${a * b}x + ${b * b})`;
    return { q: `Factor ${m(`${A === 1 ? '' : A}x^{3} ${plus ? '+' : '-'} ${Bv}`)}.`, a: m(tex), s: [D(`${A === 1 ? '' : A}x^{3} ${plus ? '+' : '-'} ${Bv} = (${a === 1 ? '' : a}x)^{3} ${plus ? '+' : '-'} ${b}^{3}`), plus ? D('a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})') : D('a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})'), D(`= ${tex}`)], c: mc(r, tex, [plus ? tex.replace(' - ', ' + ') : tex.replace(' + ', ' - '), `(${a === 1 ? '' : a}x ${plus ? '+' : '-'} ${b})^{3}`, tex.replace(/(\d*)x\^\{2\} ([+-]) (\d+)x/, (s0, c0, o) => `${c0}x^{2} ${o === '+' ? '-' : '+'} ${s0.split(' ').pop()}`)]) }; },
  r => { const k = r.pick([2, 3, 5, -2]), p = r.i(1, 6), tex = `${k}x(x - ${p})(x + ${p})`;
    return { q: `Factor fully: ${m(`${k}x^{3} ${-k * p * p > 0 ? '+' : '-'} ${Math.abs(k * p * p)}x`)}`, a: m(tex), s: [D(`${k}x^{3} ${-k * p * p > 0 ? '+' : '-'} ${Math.abs(k * p * p)}x = ${k}x(x^{2} - ${p * p})`), 'Difference of squares:', D(`= ${tex}`)], c: mc(r, tex, [`${k}x(x - ${p})^{2}`, `${k}x(x^{2} + ${p * p})`, `${k}(x - ${p})(x + ${p})`]) }; });
add('2.4', 'm',
  r => { const zs = r.distinct(3, -5, 5); if (zs.includes(0)) return null; const cs = fromRoots(zs), F = H.factorSteps(cs, [zs[0]]);
    return { q: `Factor ${m(`P(x) = ${fT(cs)}`)} fully using the factor theorem.`, a: m(F.finalTex), s: F.s, c: set('Zeros', zs) }; },
  r => { const [a, b] = r.distinct(2, 1, 4).sort((u, v) => u - v), tex = `(x - ${a})(x + ${a})(x - ${b})(x + ${b})`;
    return { q: `Factor fully: ${m(`x^{4} - ${a * a + b * b}x^{2} + ${a * a * b * b}`)}`, a: m(tex), s: [`Let ${m('k = x^{2}')}:`, D(`k^{2} - ${a * a + b * b}k + ${a * a * b * b} = (k - ${a * a})(k - ${b * b})`), D(`= (x^{2} - ${a * a})(x^{2} - ${b * b})`), D(`= ${tex}`)], c: set('Zeros', [a, -a, b, -b]) }; });
add('2.4', 'h',
  r => { const zs = r.distinct(4, -4, 4); if (zs.includes(0)) return null; const cs = fromRoots(zs), F = H.factorSteps(cs, zs.slice(0, 2));
    return { q: `Factor ${m(`P(x) = ${fT(cs)}`)} fully.`, a: m(F.finalTex), s: F.s, c: set('Zeros', zs) }; },
  r => { const d = r.pick([2, 3]), n = r.nz(-3, 3), rq = q(n, d); if (Math.abs(n) % d === 0) return null; const [s, t] = r.distinct(2, -4, 4), cs = fromRoots([rq, s, t]);
    return { q: `Factor ${m(`P(x) = ${fT(cs)}`)} fully. (Test values of the form ${m('\\pm\\frac{p}{q}')}.)`, a: m(H.factorSteps(cs, [s]).finalTex), s: H.factorSteps(cs, [s]).s, c: set('Zeros', [rq.v, s, t]) }; });

/* ---------- 2.6 Families of Polynomial Functions ---------- */
add('2.6', 'e',
  r => { const [p, s] = r.distinct(2, -6, 6), k = r.pick([2, 3, -1, -4]), right = `y = ${k}${rootFactor(p)}${rootFactor(s)}`;
    return { q: `Which function belongs to the same family as ${m(`y = ${rootFactor(p)}${rootFactor(s)}`)}?`, a: m(right), s: ['A family of polynomial functions has the same zeros; only the value of ' + m('k') + ' changes.', `${m(right)} has the zeros ${m(`${p}`)} and ${m(`${s}`)}.`], c: mc(r, right, [`y = ${k}${rootFactor(-p)}${rootFactor(-s)}`, `y = ${rootFactor(p)}${rootFactor(s)} + ${Math.abs(k)}`, `y = ${k}${rootFactor(p)}^{2}`]) }; },
  r => { const zs = r.distinct(3, -6, 6).sort((u, v) => u - v), right = `y = k${zs.map(rootFactor).join('')}`;
    return { q: `Write an equation for the family of cubic functions with zeros ${m(zs.join(',\\ '))}.`, a: m(right + ',\\ k \\ne 0'), s: ['Each zero gives a factor. The family uses ' + m('k') + ' for the vertical stretch.', D(right)], c: mc(r, right, [`y = k${zs.map(z => rootFactor(-z)).join('')}`, `y = ${zs.map(rootFactor).join('')} + k`, `y = kx${zs.slice(1).map(rootFactor).join('')}`]) }; });
add('2.6', 'm',
  r => { const zs = r.distinct(4, -4, 4), k = r.nz(-3, 3), x0 = r.pick([5, -5, 0].filter(v => !zs.includes(v))), y0 = k * zs.reduce((a, z) => a * (x0 - z), 1); if (y0 === 0) return null;
    return { q: `A quartic function has zeros ${m(zs.join(',\\ '))} and passes through ${m(`(${x0}, ${y0})`)}. Determine its equation in factored form.`, a: m(`y = ${cf(k)}${zs.map(rootFactor).join('')}`), s: [D(`y = k${zs.map(rootFactor).join('')}`), D(`${y0} = k${zs.map(z => `(${x0}${sg(-z)})`).join('')}`), D(`${y0} = ${zs.reduce((a, z) => a * (x0 - z), 1)}k`), D(`k = ${k}`), D(`y = ${cf(k)}${zs.map(rootFactor).join('')}`)], c: num(k) }; },
  r => { const [p, s] = r.distinct(2, -5, 5).filter(z => z !== 0).length === 2 ? r.distinct(2, -5, 5) : [2, -3]; if (!p || !s) return null; const k = r.nz(-3, 3), y1 = k * (1 - p) * (1 - s); if (y1 === 0) return null;
    return { q: `A cubic function has zeros ${m(`0,\\ ${p},\\ ${s}`)} and ${m(`f(1) = ${y1}`)}. Determine its equation.`, a: m(`f(x) = ${cf(k)}x${rootFactor(p)}${rootFactor(s)}`), s: [D(`f(x) = kx${rootFactor(p)}${rootFactor(s)}`), D(`${y1} = k(1)(1${sg(-p)})(1${sg(-s)})`), D(`${y1} = ${(1 - p) * (1 - s)}k`), D(`k = ${k}`)], c: num(k) }; });
add('2.6', 'h',
  r => { const p = r.nz(-4, 4), kq = r.pick([2, 3, 5, 7]), k = r.nz(-3, 3), y0 = k * -p * -kq; // (x - p)(x^2 - kq)
    return { q: `A cubic function has zeros ${m(`${p}`)} and ${m(`\\pm\\sqrt{${kq}}`)}, and its y-intercept is ${m(String(y0))}. Determine its equation in expanded form.`, a: m(`y = ${fT([k, -k * p, -k * kq, k * p * kq])}`), s: [D(`y = k(x${sg(-p)})(x - \\sqrt{${kq}})(x + \\sqrt{${kq}})`), D(`= k(x${sg(-p)})(x^{2} - ${kq})`), D(`${y0} = k(${-p})(${-kq})`), D(`k = ${k}`), D(`y = ${cf(k)}(x^{3}${sg(-p)}x^{2} - ${kq}x${sg(p * kq)})`), D(`= ${fT([k, -k * p, -k * kq, k * p * kq])}`)], c: num(k) }; },
  r => { const zs = r.distinct(3, -4, 4), k1 = r.nz(-3, 3), k2 = r.nz(-3, 3); if (zs.includes(0) || zs.includes(2) || k1 === k2) return null; const base = x => zs.reduce((a, z) => a * (x - z), 1), y1 = k1 * base(0), y2 = k2 * base(2);
    return { q: `Two members of the family ${m(`y = k${zs.map(rootFactor).join('')}`)} are shown: one passes through ${m(`(0, ${y1})`)} and the other passes through ${m(`(2, ${y2})`)}. Determine the value of ${m('k')} for each.`, a: m(`k = ${k1},\\ k = ${k2}`), s: [D(`${y1} = k(${base(0)})`), D(`k = ${k1}`), D(`${y2} = k(${base(2)})`), D(`k = ${k2}`)], c: nums(['First k', 'Second k'], [k1, k2]) }; });

/* ---------- 2.7 Solve Inequalities Using Technology ---------- */
add('2.7', 'e',
  r => { const [p, s] = r.distinct(2, -6, 6).sort((u, v) => u - v), rel = r.pick(['>', '\\ge']), cl = rel === '\\ge', C = chartHTML([NEG(-1), LF(1, -p), LF(1, -s)], [p, s], 'f(x)'), right = ivTeX(chartSolution(C.rows, 1, cl));
    return { q: `The graph of ${m(`y = f(x)`)} is a parabola that opens down with x-intercepts ${m(`${p}`)} and ${m(`${s}`)}. Solve ${m(`f(x) ${rel} 0`)}.`, a: m(right), s: [`It opens down, so it is above the x-axis between the intercepts.`, D(right)], c: ineqMC(r, right, C, 1, cl) }; },
  r => { const [p, s] = r.distinct(2, -5, 5).sort((u, v) => u - v), C = chartHTML([SQ(p), LF(1, -s)], [p, s].sort((u, v) => u - v), 'f(x)'), right = ivTeX(chartSolution(C.rows, 1, false));
    return { q: `A cubic function ${m('y = f(x)')} has a positive leading coefficient, a zero of order 2 at ${m(`x = ${p}`)} (the graph touches the x-axis there) and a zero at ${m(`x = ${s}`)}. Solve ${m('f(x) > 0')}.`, a: m(right), s: ['The graph is above the x-axis to the right of the simple zero, except at the point where it touches.', C.html, D(right)], c: ineqMC(r, right, C, 1, false) }; });
add('2.7', 'm',
  r => { const cs = [1, r.i(-3, 3), r.i(-12, -4), r.i(-6, 6), r.i(-5, 5)], z = roots(x => ev(cs, x), -12, 12, 0.001); if (z.length !== 2 && z.length !== 4) return null; const rel = r.pick(['\\le', '<']);
    const f = x => ev(cs, x), pts = [null, ...z, null], ivs = []; for (let i = 0; i < pts.length - 1; i++) { const lo = pts[i], hi = pts[i + 1], t = lo === null ? hi - 1 : hi === null ? lo + 1 : (lo + hi) / 2; if (f(t) < 0) ivs.push([lo, hi]); }
    const tx = ivs.map(([a, b]) => `${rel === '<' ? '(' : '['}${d2(a)}, ${d2(b)}${rel === '<' ? ')' : ']'}`).join(' \\cup ');
    return { q: `${DESMOS}Solve ${m(`${fT(cs)} ${rel} 0`)}. Round to two decimal places.`, a: m(`x \\in ${tx}`), s: [`Graph ${m(`y = ${fT(cs)}`)} and find the x-intercepts:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`), `The graph is below the x-axis on:`, D(`x \\in ${tx}`)], c: setT('Endpoints', z, 0.011) }; },
  r => { const a = r.pick([1, -1]), c = r.i(-6, 6), mm = r.i(1, 5), b = r.i(-3, 3), f = x => a * x ** 3 + c * x - (mm * x + b), z = roots(f, -12, 12, 0.001); if (z.length < 1) return null;
    const pts = [null, ...z, null], ivs = []; for (let i = 0; i < pts.length - 1; i++) { const lo = pts[i], hi = pts[i + 1], t = lo === null ? hi - 1 : hi === null ? lo + 1 : (lo + hi) / 2; if (f(t) < 0) ivs.push([lo, hi]); }
    const tx = ivs.map(([u, v]) => `${u === null ? '(-\\infty' : '[' + d2(u)}, ${v === null ? '\\infty)' : d2(v) + ']'}`).join(' \\cup '), cub = `${cf(a)}x^{3}${sg(c).replace(/(\d+)$/, '$1x')}`;
    return { q: `${DESMOS}Solve ${m(`${cub} \\le ${cf(mm)}x${sg(b)}`)}. Round to two decimal places.`, a: m(`x \\in ${tx}`), s: [`Graph ${m(`y = ${cub}`)} and ${m(`y = ${cf(mm)}x${sg(b)}`)}. They intersect at:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`), 'The cubic is on or below the line on:', D(`x \\in ${tx}`)], c: setT('Intersection x-values', z, 0.011) }; });
add('2.7', 'h',
  r => { const k = r.i(18, 24), T = t => -0.5 * t * t * t / 10 + 2 * t * t / 2 * 0 + 0; const a = r.pick([0.05, 0.1]), b = r.i(1, 3), c = r.i(5, 15), F = t => -a * t ** 3 + b * t * t + c, z = roots(t => F(t) - k, 0, 24, 0.001); if (z.length !== 2) return null;
    return { q: `${DESMOS}The temperature, in degrees Celsius, ${m('t')} hours after midnight is ${m(`T(t) = -${a}t^{3} + ${b === 1 ? '' : b}t^{2} + ${c}`)}, ${m('0 \\le t \\le 24')}. During what times is the temperature above ${k}°C? Round to two decimal places.`, a: m(`t \\in (${d2(z[0])}, ${d2(z[1])})`), s: [`Graph ${m(`y = -${a}x^{3} + ${b === 1 ? '' : b}x^{2} + ${c}`)} and ${m(`y = ${k}`)} on ${m('0 \\le x \\le 24')}. The intersections are:`, D(`t \\approx ${d2(z[0])},\\ ${d2(z[1])}`), D(`t \\in (${d2(z[0])}, ${d2(z[1])})`)], c: nums(['Start (h)', 'End (h)'], z, 0.011) }; },
  r => { const P0 = r.i(80, 160), c = r.pick([2, 3]), Fn = x => -c * x ** 3 + 30 * x * x - 100 * x, k = r.i(50, 150), z = roots(x => Fn(x) - k, 0, 12, 0.0005); if (z.length !== 2) return null;
    return { q: `${DESMOS}A company's profit, in thousands of dollars, for ${m('x')} thousand items is ${m(`P(x) = -${c}x^{3} + 30x^{2} - 100x`)}, ${m('x \\ge 0')}. For what production levels is the profit at least $${k} thousand? Round to two decimal places.`, a: m(`x \\in [${d2(z[0])}, ${d2(z[1])}]`), s: [`Graph ${m('y = P(x)')} and ${m(`y = ${k}`)}:`, D(`x \\approx ${d2(z[0])},\\ ${d2(z[1])}`), D(`x \\in [${d2(z[0])}, ${d2(z[1])}]`)], c: nums(['From', 'To'], z, 0.011) }; });

/* ---------- 2.9 Solve Problems With Polynomial Equations ---------- */
add('2.9', 'e',
  r => { const n = r.i(2, 12), S = n * n + (n + 1) ** 2 + (n + 2) ** 2;
    return { q: `The sum of the squares of three consecutive positive integers is ${S}. Determine the integers.`, a: m(`${n},\\ ${n + 1},\\ ${n + 2}`), s: [D(`x^{2} + (x + 1)^{2} + (x + 2)^{2} = ${S}`), D(`3x^{2} + 6x + 5 = ${S}`), D(`3x^{2} + 6x - ${S - 5} = 0`), D(`x^{2} + 2x - ${(S - 5) / 3} = 0`), D(`(x - ${n})(x + ${n + 2}) = 0`), `Since the integers are positive, ${m(`x = ${n}`)}.`], c: set('Integers', [n, n + 1, n + 2]) }; },
  r => { const n = r.i(3, 9), N = n ** 3 - n, F = H.factorSteps([1, 0, -1, -N], [n], 'P');
    return { q: `When a positive number is cubed and the number is subtracted, the result is ${N}. Determine the number.`, a: m(`${n}`), s: [D(`x^{3} - x = ${N}`), D(`x^{3} - x - ${N} = 0`), ...F.s, `The quadratic factor has no real zeros, so ${m(`x = ${n}`)}.`], c: num(n) }; });
add('2.9', 'm',
  r => { const x = r.i(2, 8), a = r.i(1, 5), V = x * x * (x + a);
    return { q: `A cylinder has radius ${m('x')} cm and height ${m(`x + ${a}`)} cm. Its volume is ${m(`${V}\\pi`)} cm³. Determine the radius and height.`, a: m(`r = ${x}\\text{ cm},\\ h = ${x + a}\\text{ cm}`), s: [D(`\\pi x^{2}(x + ${a}) = ${V}\\pi`), D(`x^{3} + ${a}x^{2} - ${V} = 0`), ...H.factorSteps([1, a, 0, -V], [x], 'P').s, `The only real solution is ${m(`x = ${x}`)}.`], c: nums(['Radius (cm)', 'Height (cm)'], [x, x + a]) }; },
  r => { const w = r.i(3, 8), b = r.i(1, 4), c = r.i(1, 3); if (w - c < 1) return null; const V = w * (w + b) * (w - c), cs = fromRoots([0, -b, c]).map(t => t.v); cs[3] -= V;
    return { q: `A box has width ${m('x')} cm, length ${b} cm more than the width and height ${c} cm less than the width. Its volume is ${V} cm³. Determine the dimensions.`, a: m(`${w},\\ ${w + b},\\ ${w - c}\\text{ cm}`), s: [D(`x(x + ${b})(x - ${c}) = ${V}`), D(`${fT(cs)} = 0`), ...H.factorSteps(cs, [w], 'P').s, `The dimensions are ${w} cm, ${w + b} cm and ${w - c} cm.`], c: set('Dimensions', [w, w + b, w - c]) }; });
add('2.9', 'h',
  r => { const x = r.i(3, 9), k = r.pick([1, 2]), dV = (x + k) ** 3 - x ** 3;
    return { q: `When each edge of a cube is increased by ${k} cm, the volume increases by ${dV} cm³. Determine the original edge length.`, a: m(`${x}\\text{ cm}`), s: [D(`(x + ${k})^{3} - x^{3} = ${dV}`), D(`${3 * k}x^{2} + ${3 * k * k}x + ${k ** 3} = ${dV}`), D(`${3 * k}x^{2} + ${3 * k * k}x - ${dV - k ** 3} = 0`), D(`x^{2} + ${k}x - ${(dV - k ** 3) / (3 * k)} = 0`), D(`(x - ${x})(x + ${x + k}) = 0`), `The length is positive, so ${m(`x = ${x}`)} cm.`], c: num(x) }; },
  r => { const zs = r.distinct(2, 2, 9), c = r.i(1, 4), x0 = zs[0], cs = fromRoots([zs[0], zs[1], -c]).map(t => t.v).map(v => -v), target = -cs[3]; cs[3] = 0; const F = H.factorSteps([...cs.slice(0, 3), -target].map((v, i) => i === 3 ? v : v), [zs[0]]);
    return { q: `A company's profit, in thousands of dollars, from selling ${m('x')} thousand items is ${m(`P(x) = ${fT(cs)}`)}. For what values of ${m('x')} is the profit equal to $${target} thousand?`, a: m(`x = ${zs.sort((a, b) => a - b).join(',\\ ')}`), s: [D(`${fT(cs)} = ${target}`), D(`${fT([...cs.slice(0, 3), -target])} = 0`), ...F.s, `Reject the negative solution: ${m(`x = ${zs.join(',\\ ')}`)} thousand items.`], c: set('x', zs) }; });

/* ---------- 3.1 Reciprocal of a Linear Function ---------- */
add('3.1', 'e',
  r => { const a = r.nz(-9, 9), p = r.nz(-6, 6), y0 = q(a, -p);
    return { q: `Determine the y-intercept of ${m(`f(x) = \\frac{${a}}{x${sg(-p)}}`)}.`, a: m(y0.tex()), s: [D(`f(0) = \\frac{${a}}{0${sg(-p)}}`), D(`= ${y0.tex()}`)], c: num(y0) }; },
  r => { const a = r.nz(-9, 9), p = r.nz(-6, 6), right = 'y gets closer and closer to 0';
    return { q: `For ${m(`f(x) = \\frac{${a}}{x${sg(-p)}}`)}, what happens to ${m('y')} as ${m('x \\to \\infty')}?`, a: right + ` (from ${a > 0 ? 'above' : 'below'})`, s: [`As ${m('x')} gets very large, the denominator gets very large, so the fraction approaches 0.`, `The horizontal asymptote is ${m('y = 0')}.`], c: mc(r, right, ['y increases without bound', 'y gets closer to ' + p, 'y gets closer to ' + a]) }; });
add('3.1', 'm',
  r => { const a = r.nz(-9, 9), k = r.pick([1, 2, 3, -2]), b = r.nz(-8, 8), va = q(-b, k), right = `x \\in (-\\infty, ${va.tex()}) \\cup (${va.tex()}, \\infty)`;
    return { q: `For ${m(`f(x) = \\frac{${a}}{${k === 1 ? '' : k === -1 ? '-' : k}x${sg(b)}}`)}, state the domain and the range in interval notation.`, a: m(`D: ${right};\\ R: y \\in (-\\infty, 0) \\cup (0, \\infty)`), s: [D(`${k}x${sg(b)} = 0`), D(`x = ${va.tex()}`), `Domain: ${m(right)}`, `The function is never 0 (the numerator is a constant), so the range is ${m('y \\in (-\\infty, 0) \\cup (0, \\infty)')}.`], c: num(va) }; },
  r => { const a = r.nz(-9, 9), p = r.nz(-6, 6), inc = a < 0, right = `${inc ? 'increasing' : 'decreasing'} on ${m(`x \\in (-\\infty, ${p}) \\cup (${p}, \\infty)`)}`;
    return { q: `On which intervals is ${m(`f(x) = \\frac{${a}}{x${sg(-p)}}`)} increasing or decreasing?`, a: right, s: [`The vertical asymptote is ${m(`x = ${p}`)}.`, a > 0 ? 'The numerator is positive: as x increases, the graph goes down on each branch.' : 'The numerator is negative (a reflection): as x increases, the graph goes up on each branch.', right], c: mc(r, inc ? 'increasing' : 'decreasing', [inc ? 'decreasing' : 'increasing', 'increasing then decreasing', 'decreasing then increasing']) }; });
add('3.1', 'h',
  r => { const p = r.nz(-6, 6), x0 = p + r.pick([-3, -2, -1, 1, 2, 4]), y0 = r.pick([2, 3, -2, -4, 1, -1]), k = y0 * (x0 - p);
    return { q: `Write an equation of the form ${m('f(x) = \\frac{k}{x - p}')} with a vertical asymptote at ${m(`x = ${p}`)} that passes through ${m(`(${x0}, ${y0})`)}.`, a: m(`f(x) = \\frac{${k}}{x${sg(-p)}}`), s: [D(`p = ${p}`), D(`${y0} = \\frac{k}{${x0}${sg(-p)}}`), D(`k = ${y0}(${x0 - p})`), D(`= ${k}`)], c: num(k) }; },
  r => { const a = r.nz(-12, 12), p = r.nz(-6, 6), c = r.pick([1, 2, 3, -1, -2, 4]), x = q(a, c).add(p);
    return { q: `Solve ${m(`\\frac{${a}}{x${sg(-p)}} = ${c}`)}.`, a: m(`x = ${x.tex()}`), s: [D(`${a} = ${c}(x${sg(-p)})`), D(`${a} = ${c}x${sg(-c * p)}`), D(`${c}x = ${a + c * p}`), D(`x = ${x.tex()}`)], c: num(x) }; });

/* ---------- 3.3 Rational Functions (holes and asymptotes) ---------- */
add('3.3', 'e',
  r => { const [a, b, c] = r.distinct(3, -6, 6);
    return { q: `State the equations of the vertical asymptotes of ${m(`f(x) = \\frac{${lin(1, -a)}}{${rootFactor(b)}${rootFactor(c)}}`)}.`, a: m(`x = ${b},\\ x = ${c}`), s: [`The denominator is 0 when ${m(`x = ${b}`)} or ${m(`x = ${c}`)}, and these do not cancel with the numerator.`, D(`x = ${b},\\ x = ${c}`)], c: set('Vertical asymptotes x =', [b, c]) }; },
  r => { const [a, b, c] = r.distinct(3, -6, 6).filter(v => v !== 0).length === 3 ? r.distinct(3, -6, 6) : [1, 2, 3]; if (!a || !b || !c) return null; const y0 = q(-a * 2, b * c);
    return { q: `Determine the y-intercept of ${m(`f(x) = \\frac{2${rootFactor(a)}}{${rootFactor(b)}${rootFactor(c)}}`)}.`, a: m(y0.tex()), s: [D(`f(0) = \\frac{2(0${sg(-a)})}{(0${sg(-b)})(0${sg(-c)})}`), D(`= \\frac{${-2 * a}}{${b * c}}`), D(`= ${y0.tex()}`)], c: num(y0) }; });
add('3.3', 'm',
  r => { const a = r.nz(-6, 6), b = r.i(1, 6); if (Math.abs(a) === b) return null; const right = `x \\in (-\\infty, ${-b}) \\cup (${-b}, ${b}) \\cup (${b}, \\infty)`;
    return { q: `State the domain of ${m(`f(x) = \\frac{${lin(1, a)}}{x^{2} - ${b * b}}`)} in interval notation.`, a: m(right), s: [D(`x^{2} - ${b * b} = 0`), D(`(x - ${b})(x + ${b}) = 0`), D(`x = \\pm ${b}`), D(right)], c: mc(r, right, [`x \\in (-\\infty, ${b}) \\cup (${b}, \\infty)`, `x \\in (-${b}, ${b})`, `x \\in (-\\infty, ${-a}) \\cup (${-a}, \\infty)`]) }; },
  r => { const a = r.nz(-6, 6), b = r.pick([1, 2, 3, 4]), p = r.i(-5, 5), c = r.i(-9, 9), ha = q(a, b);
    return { q: `Determine the equation of the horizontal asymptote of ${m(`f(x) = \\frac{${fT([a, p, c])}}{${fT([b, 0, -r.i(1, 9)])}}`)}.`, a: m(`y = ${ha.tex()}`), s: ['The numerator and denominator have the same degree, so the horizontal asymptote is the ratio of the leading coefficients.', D(`y = \\frac{${a}}{${b}}`), D(`= ${ha.tex()}`)], c: num(ha) }; });
add('3.3', 'h',
  r => { const p = r.nz(-6, 6), k = r.nz(-4, 4), qz = r.nz(-6, 6); if (qz === p) return null; const right = `f(x) = \\frac{${k}(x${sg(-qz)})}{x${sg(-p)}}`;
    return { q: `Which rational function has a vertical asymptote at ${m(`x = ${p}`)}, a horizontal asymptote at ${m(`y = ${k}`)} and an x-intercept at ${m(`${qz}`)}?`, a: m(right), s: [`The factor ${m(`x${sg(-p)}`)} in the denominator gives the vertical asymptote.`, `The factor ${m(`x${sg(-qz)}`)} in the numerator gives the x-intercept.`, `The ratio of leading coefficients is ${k}, giving ${m(`y = ${k}`)}.`, D(right)], c: mc(r, right, [`f(x) = \\frac{${k}(x${sg(-p)})}{x${sg(-qz)}}`, `f(x) = \\frac{x${sg(-qz)}}{${k}(x${sg(-p)})}`, `f(x) = \\frac{${k}(x${sg(qz)})}{x${sg(p)}}`]) }; },
  r => { const [h, a, b] = r.distinct(3, -5, 5); if (a === 0 || b === 0) return null; const num0 = fromRoots([h, a]).map(t => t.v), den = fromRoots([h, b]).map(t => t.v), hy = q(h - a, h - b), y0 = q(a, b);
    return { q: `For ${m(`f(x) = \\frac{${fT(num0)}}{${fT(den)}}`)}, determine the hole, the vertical asymptote, the horizontal asymptote, the x-intercept and the y-intercept.`, a: m(`\\text{hole } (${h}, ${hy.tex()}),\\ x = ${b},\\ y = 1,\\ x\\text{-int } ${a},\\ y\\text{-int } ${y0.tex()}`), s: [D(`f(x) = \\frac{${rootFactor(h)}${rootFactor(a)}}{${rootFactor(h)}${rootFactor(b)}}`), D(`= \\frac{${lin(1, -a)}}{${lin(1, -b)}},\\ x \\ne ${h}`), D(`\\text{hole: } y = \\frac{${h}${sg(-a)}}{${h}${sg(-b)}}`), D(`= ${hy.tex()}`), `Vertical asymptote ${m(`x = ${b}`)}; horizontal asymptote ${m('y = 1')}; x-intercept ${m(`${a}`)}; y-intercept ${m(`\\frac{${-a}}{${-b}} = ${y0.tex()}`)}.`], c: nums(['Hole x', 'Hole y', 'Vertical asymptote x =', 'x-intercept'], [h, hy, b, a]) }; });

/* ---------- 3.4 Reciprocal of a Quadratic Function ---------- */
add('3.4', 'e',
  r => { const k = r.nz(-9, 9), [a, b] = r.distinct(2, -5, 5); if (a === 0 || b === 0) return null; const y0 = q(k, a * b);
    return { q: `Determine the y-intercept of ${m(`f(x) = \\frac{${k}}{${rootFactor(a)}${rootFactor(b)}}`)}.`, a: m(y0.tex()), s: [D(`f(0) = \\frac{${k}}{(${-a})(${-b})}`), D(`= ${y0.tex()}`)], c: num(y0) }; },
  r => { const k = r.nz(-8, 8), kind = r.pick([0, 1, 2]), p = r.nz(-5, 5), c = r.i(1, 9), den = [`x^{2} + ${c}`, `${rootFactor(p)}^{2}`, `x^{2} - ${c * c}`][kind], ans = String(kind);
    return { q: `How many vertical asymptotes does ${m(`f(x) = \\frac{${k}}{${den}}`)} have?`, a: ans, s: [[`${m(`x^{2} + ${c} > 0`)} for all x, so the denominator is never 0: no vertical asymptotes.`, `The denominator is 0 only at ${m(`x = ${p}`)}: one vertical asymptote.`, `${m(`x^{2} - ${c * c} = 0`)} at ${m(`x = \\pm ${c}`)}: two vertical asymptotes.`][kind]], c: mc(r, ans, ['0', '1', '2', '3'].filter(o => o !== ans)) }; });
add('3.4', 'm',
  r => { const k = r.nz(-6, 6), [a, b] = r.distinct(2, -5, 5).sort((u, v) => u - v), C = chartHTML([NEG(k), LF(1, -a), LF(1, -b)], [a, b], 'f(x)'), right = ivTeX(chartSolution(C.rows, 1, false));
    return { q: `Use an interval chart to determine where ${m(`f(x) = \\frac{${k}}{${rootFactor(a)}${rootFactor(b)}}`)} is positive.`, a: m(right), s: [`The vertical asymptotes are ${m(`x = ${a}`)} and ${m(`x = ${b}`)}.`, C.html, D(right)], c: ineqMC(r, right, C, 1, false) }; },
  r => { const k = r.nz(-9, 9), p = r.i(1, 9), top = q(k, p), right = k > 0 ? `y \\in (0, ${top.tex()}]` : `y \\in [${top.tex()}, 0)`;
    return { q: `State the range of ${m(`f(x) = \\frac{${k}}{x^{2} + ${p}}`)} in interval notation.`, a: m(right), s: [`The denominator is smallest at ${m('x = 0')}, where ${m(`f(0) = ${top.tex()}`)}.`, `As ${m('x \\to \\pm\\infty')}, ${m('f(x) \\to 0')} but never reaches 0.`, D(right)], c: num(top) }; });
add('3.4', 'h',
  r => { const k = r.pick([1, 2, 4, -1, -3]), p = r.nz(-5, 5), right = k > 0 ? `\\text{increasing on } x \\in (-\\infty, ${p}),\\ \\text{decreasing on } x \\in (${p}, \\infty)` : `\\text{decreasing on } x \\in (-\\infty, ${p}),\\ \\text{increasing on } x \\in (${p}, \\infty)`;
    return { q: `For ${m(`f(x) = \\frac{${k}}{${rootFactor(p)}^{2}}`)}, state the intervals of increase and decrease.`, a: m(right), s: [`The vertical asymptote is ${m(`x = ${p}`)}. The function is ${k > 0 ? 'positive' : 'negative'} on both sides.`, k > 0 ? 'Both branches rise toward the asymptote: increasing on the left, decreasing on the right.' : 'Both branches fall toward the asymptote: decreasing on the left, increasing on the right.', D(right)], c: mc(r, right, [right.includes('increasing on x \\in (-') ? right.replace('increasing', 'X').replace('decreasing', 'increasing').replace('X', 'decreasing') : right.replace('decreasing', 'X').replace('increasing', 'decreasing').replace('X', 'increasing'), `\\text{increasing on } x \\in (-\\infty, \\infty)`, `\\text{decreasing on } x \\in (-\\infty, ${p}) \\cup (${p}, \\infty)`]) }; },
  r => { const [a, b] = r.distinct(2, -5, 5), x0 = r.pick([a + 1, b - 1, 0].filter(v => v !== a && v !== b)), k = r.nz(-6, 6) * 1, y0 = q(k, (x0 - a) * (x0 - b));
    return { q: `A function ${m('f(x) = \\frac{k}{(x - a)(x - b)}')} has vertical asymptotes ${m(`x = ${a}`)} and ${m(`x = ${b}`)} and passes through ${m(`\\left(${x0}, ${y0.tex()}\\right)`)}. Determine ${m('k')}.`, a: m(`k = ${k}`), s: [D(`f(x) = \\frac{k}{${rootFactor(a)}${rootFactor(b)}}`), D(`${y0.tex()} = \\frac{k}{(${x0 - a})(${x0 - b})}`), D(`k = ${y0.tex()}(${(x0 - a) * (x0 - b)})`), D(`= ${k}`)], c: num(k) }; });

/* ---------- 3.5 Rational Functions of the Form (ax + b)/(cx + d) ---------- */
const RL = (a, b, c, d) => `\\frac{${lin(a, b)}}{${lin(c, d)}}`;
add('3.5', 'e',
  r => { const p = r.nz(-6, 6), k = r.nz(-5, 5), right = `y = \\frac{${k}x + 1}{x${sg(-p)}}`;
    return { q: `Which function has a vertical asymptote at ${m(`x = ${p}`)} and a horizontal asymptote at ${m(`y = ${k}`)}?`, a: m(right), s: [`${m(`x${sg(-p)} = 0`)} gives ${m(`x = ${p}`)}.`, `The leading coefficients give ${m(`y = \\frac{${k}}{1} = ${k}`)}.`], c: mc(r, right, [`y = \\frac{${k}x + 1}{x${sg(p)}}`, `y = \\frac{x + 1}{${k}x${sg(-k * p)}}`, `y = \\frac{x${sg(-p)}}{${k}x + 1}`]) }; },
  r => { const a = r.nz(-6, 6), b = r.i(-9, 9), c = r.pick([1, 2, 3]), d = r.nz(-8, 8), L = q(a, c);
    return { q: `For ${m(`y = ${RL(a, b, c, d)}`)}, what value does ${m('y')} approach as ${m('x \\to \\infty')}?`, a: m(L.tex()), s: ['For large x, the constants matter less and less:', D(`y \\approx \\frac{${a}x}{${c}x}`), D(`= ${L.tex()}`), `The horizontal asymptote is ${m(`y = ${L.tex()}`)}.`], c: num(L) }; });
add('3.5', 'm',
  r => { const a = r.nz(-5, 5), b = r.i(-9, 9), d = r.nz(-6, 6), k = r.nz(-4, 4); if (a === k || a * d === b) return null; const x = q(k * d - b, a - k);
    return { q: `Solve ${m(`${RL(a, b, 1, d)} = ${k}`)}.`, a: m(`x = ${x.tex()}`), s: [D(`${lin(a, b)} = ${k}(${lin(1, d)})`), D(`${lin(a, b)} = ${lin(k, k * d)}`), D(`${a - k}x = ${k * d - b}`), D(`x = ${x.tex()}`)], c: num(x) }; },
  r => { const a = r.nz(-5, 5), b = r.i(-9, 9), c = r.pick([1, 2]), d = r.nz(-8, 8); if (a * d === b * c) return null; const va = q(-d, c), ha = q(a, c), right = `D: x \\in (-\\infty, ${va.tex()}) \\cup (${va.tex()}, \\infty);\\ R: y \\in (-\\infty, ${ha.tex()}) \\cup (${ha.tex()}, \\infty)`;
    return { q: `State the domain and the range of ${m(`y = ${RL(a, b, c, d)}`)} in interval notation.`, a: m(right), s: [D(`\\text{VA: } x = ${va.tex()}`), D(`\\text{HA: } y = ${ha.tex()}`), D(right)], c: nums(['Excluded x', 'Excluded y'], [va, ha]) }; });
add('3.5', 'h',
  r => { const a = r.nz(-5, 5), b = r.i(-9, 9), d = r.nz(-6, 6), det = a * d - b; if (det === 0) return null; const va = -d, inc = det > 0, right = `${inc ? 'increasing' : 'decreasing'} on x \\in (-\\infty, ${va}) \\cup (${va}, \\infty)`;
    return { q: `${DESMOS}Graph ${m(`y = ${RL(a, b, 1, d)}`)} and state the intervals on which it is increasing or decreasing.`, a: m(`\\text{${inc ? 'increasing' : 'decreasing'} on } x \\in (-\\infty, ${va}) \\cup (${va}, \\infty)`), s: [`The vertical asymptote is ${m(`x = ${va}`)} and the horizontal asymptote is ${m(`y = ${a}`)}.`, `From the graph, each branch ${inc ? 'rises' : 'falls'} from left to right.`, D(`\\text{${inc ? 'increasing' : 'decreasing'} on } x \\in (-\\infty, ${va}) \\cup (${va}, \\infty)`)], c: mc(r, inc ? 'increasing' : 'decreasing', [inc ? 'decreasing' : 'increasing', 'increasing, then decreasing', 'decreasing, then increasing']) }; },
  r => { const d = r.nz(-6, 6), a = r.nz(-5, 5), b = r.i(-9, 9); if (a * d === b) return null; const x0 = r.pick([0, 1, -1, 2].filter(v => v !== -d)), y0 = q(a * x0 + b, x0 + d);
    return { q: `The function ${m('y = \\frac{ax + b}{x + d}')} has a vertical asymptote at ${m(`x = ${-d}`)}, a horizontal asymptote at ${m(`y = ${a}`)} and passes through ${m(`\\left(${x0}, ${y0.tex()}\\right)`)}. Determine ${m('a')}, ${m('b')} and ${m('d')}.`, a: m(`a = ${a},\\ b = ${b},\\ d = ${d}`), s: [D(`d = ${d}`), D(`a = ${a}`), D(`${y0.tex()} = \\frac{${a}(${x0}) + b}{${x0}${sg(d)}}`), D(`${y0.mul(x0 + d).tex()} = ${a * x0} + b`), D(`b = ${b}`)], c: nums(['a', 'b', 'd'], [a, b, d]) }; });

/* ---------- 3.8 Solve Problems Involving Rational Models ---------- */
add('3.8', 'e',
  r => { const k = r.pick([20, 30, 40, 50]), c = r.pick([10, 20, 50]), t = r.i(2, 20), C = k * t / (t + c);
    return { q: `Salt water flows into a tank. The concentration of salt, in g/L, after ${m('t')} minutes is ${m(`C(t) = \\frac{${k}t}{t + ${c}}`)}. Determine the concentration after ${t} minutes. Round to two decimal places.`, a: m(`${d2(C)}\\text{ g/L}`), s: [D(`C(${t}) = \\frac{${k}(${t})}{${t} + ${c}}`), D(`= \\frac{${k * t}}{${t + c}}`), D(`\\approx ${d2(C)}\\text{ g/L}`)], c: num(+d2(C), 0.011) }; },
  r => { const a = r.pick([500, 1000, 2000]), b = r.pick([20, 40, 60]), c = r.pick([0.1, 0.2, 0.5]), L = b / c;
    return { q: `A fish population is modelled by ${m(`P(t) = \\frac{${a} + ${b}t}{1 + ${c}t}`)}, where ${m('t')} is in years. Determine the initial population and the value the population approaches in the long run.`, a: m(`${a},\\ ${L}`), s: [D(`P(0) = \\frac{${a} + 0}{1 + 0}`), D(`= ${a}`), `As ${m('t \\to \\infty')}, ${m('P(t)')} approaches the ratio of the leading coefficients:`, D(`\\frac{${b}}{${c}} = ${L}`)], c: nums(['Initial', 'Long run'], [a, L]) }; });
add('3.8', 'm',
  r => { const [a, b] = r.pick([[3, 6], [4, 12], [6, 12], [10, 15], [5, 20], [12, 24]]), t = q(a * b, a + b);
    return { q: `One painter can paint a room in ${a} hours and another can paint it in ${b} hours. How long does it take them working together?`, a: m(`${t.tex()}\\text{ h}`), s: [D(`\\frac{1}{${a}} + \\frac{1}{${b}} = \\frac{1}{t}`), D(`\\frac{${b} + ${a}}{${a * b}} = \\frac{1}{t}`), D(`t = \\frac{${a * b}}{${a + b}}`), D(`= ${t.tex()}\\text{ h}`)], c: num(t, 0.011) }; },
  r => { const k = r.pick([5, 10, 20]), c = r.pick([1, 4, 9]), tm = Math.sqrt(c), Cm = k * tm / (tm * tm + c);
    return { q: `${DESMOS}The concentration of a drug in the blood, in mg/L, ${m('t')} hours after it is taken is ${m(`C(t) = \\frac{${k}t}{t^{2} + ${c}}`)}. Determine the maximum concentration and when it occurs. Round to two decimal places.`, a: m(`${d2(Cm)}\\text{ mg/L at } t = ${d2(tm)}\\text{ h}`), s: [`Graph ${m(`y = \\frac{${k}x}{x^{2} + ${c}}`)} for ${m('x \\ge 0')} and click the maximum:`, D(`(${d2(tm)}, ${d2(Cm)})`)], c: nums(['Time (h)', 'Max (mg/L)'], [+d2(tm), +d2(Cm)], 0.011) }; });
add('3.8', 'h',
  r => { const R0 = r.pick([6, 8, 12]), T = r.pick([2, 3, 4].filter(t => t < R0)), xm = q(T * R0, R0 - T);
    return { q: `A resistor of ${m('x')} ohms is connected in parallel with a ${R0}-Ω resistor. The total resistance is ${m(`R(x) = \\frac{${R0}x}{x + ${R0}}`)}. For what values of ${m('x')} is the total resistance at least ${T} Ω?`, a: m(`x \\in [${xm.tex()}, \\infty)`), s: [D(`\\frac{${R0}x}{x + ${R0}} \\ge ${T}`), `Since ${m('x > 0')}, ${m(`x + ${R0} > 0`)}, so multiply both sides by it:`, D(`${R0}x \\ge ${T}x + ${T * R0}`), D(`${R0 - T}x \\ge ${T * R0}`), D(`x \\ge ${xm.tex()}`), D(`x \\in [${xm.tex()}, \\infty)`)], c: num(xm) }; },
  r => { const d = r.pick([120, 150, 180, 240]), w = r.pick([10, 20, 30]), T = r.pick([3, 4, 5, 6]); const v = (d + Math.sqrt(d * d + T * T * w * w)) / T; if (!Number.isFinite(v)) return null;
    return { q: `${DESMOS}A boat travels ${d} km upstream and ${d} km back downstream. The current flows at ${w} km/h, and the round trip takes ${T} hours. Determine the speed of the boat in still water, to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ km/h}`), s: [D(`\\frac{${d}}{v - ${w}} + \\frac{${d}}{v + ${w}} = ${T}`), `Graph ${m(`y = \\frac{${d}}{x - ${w}} + \\frac{${d}}{x + ${w}}`)} and ${m(`y = ${T}`)} and find the intersection with ${m(`x > ${w}`)}:`, D(`v \\approx ${d2(v)}\\text{ km/h}`)], c: num(+d2(v), 0.02) }; });

/* ---------- 3.9 Rates of Change in Rational Functions ---------- */
add('3.9', 'e',
  r => { const k = r.nz(-12, 12), [x1, x2] = [r.i(1, 3), r.i(4, 6)], f = x => q(k, x * x), A = f(x2).sub(f(x1)).div(x2 - x1);
    return { q: `Determine the average rate of change of ${m(`f(x) = \\frac{${k}}{x^{2}}`)} from ${m(`x = ${x1}`)} to ${m(`x = ${x2}`)}.`, a: m(`\\text{AROC} = ${A.tex()}`), s: [D(`f(${x1}) = ${f(x1).tex()}`), D(`f(${x2}) = ${f(x2).tex()}`), D(`\\text{AROC} = \\frac{${f(x2).tex()} - ${f(x1).ptex ? f(x1).ptex() : `(${f(x1).tex()})`}}{${x2} - ${x1}}`), D(`= ${A.tex()}`)], c: num(A) }; },
  r => { const xs = [0, 1, 2, 3, 4], k = r.pick([12, 24, 60]), ys = xs.map(x => q(k, x + 1)), [i, j] = r.distinct(2, 0, 4).sort((a, b) => a - b), A = ys[j].sub(ys[i]).div(xs[j] - xs[i]);
    return { q: `The table shows values of ${m(`f(x) = \\frac{${k}}{x + 1}`)}. Determine the average rate of change from ${m(`x = ${xs[i]}`)} to ${m(`x = ${xs[j]}`)}.${H.tableHTML(xs, ys)}`, a: m(`\\text{AROC} = ${A.tex()}`), s: [D(`\\text{AROC} = \\frac{${ys[j].tex()} - ${ys[i].tex()}}{${xs[j]} - ${xs[i]}}`), D(`= ${A.tex()}`)], c: num(A) }; });
add('3.9', 'm',
  r => { const k = r.nz(-9, 9), p = r.nz(-5, 5), x0 = p + r.pick([-3, -2, -1, 1, 2, 3]), f = x => k / (x - p), est = (f(x0 + 0.001) - f(x0 - 0.001)) / 0.002;
    return { q: `Estimate the instantaneous rate of change of ${m(`f(x) = \\frac{${k}}{x${sg(-p)}}`)} at ${m(`x = ${x0}`)} using a centred interval with ${m('h = 0.001')}. Round to two decimal places.`, a: m(`\\text{IROC} \\approx ${d2(est)}`), s: [D(`\\text{IROC} \\approx \\frac{f(${x0 + 0.001}) - f(${x0 - 0.001})}{0.002}`), D(`= \\frac{${f(x0 + 0.001).toFixed(5)} - (${f(x0 - 0.001).toFixed(5)})}{0.002}`), D(`\\approx ${d2(est)}`)], c: num(+d2(est), 0.02) }; },
  r => { const a = r.nz(-5, 5), b = r.i(-9, 9), d = r.nz(-6, 6); if (a * d === b) return null; const x0 = r.pick([0, 1, 2, -1].filter(v => v !== -d && Math.abs(v + d) > 0.5)), f = x => (a * x + b) / (x + d), est = (f(x0 + 0.001) - f(x0)) / 0.001;
    return { q: `Estimate the instantaneous rate of change of ${m(`f(x) = ${RL(a, b, 1, d)}`)} at ${m(`x = ${x0}`)} using the interval ${m(`${x0} \\le x \\le ${x0 + 0.001}`)}. Round to two decimal places.`, a: m(`\\text{IROC} \\approx ${d2(est)}`), s: [D(`\\text{IROC} \\approx \\frac{f(${x0 + 0.001}) - f(${x0})}{0.001}`), D(`= \\frac{${f(x0 + 0.001).toFixed(5)} - ${P(+f(x0).toFixed(5))}}{0.001}`), D(`\\approx ${d2(est)}`)], c: num(+d2(est), 0.02) }; });
add('3.9', 'h',
  r => { const k = r.nz(-12, 12), p = r.nz(-4, 4), a1 = p + 1, a2 = p + 3, a3 = p + 5, f = x => q(k, x - p), A1 = f(a2).sub(f(a1)).div(2), A2 = f(a3).sub(f(a2)).div(2);
    return { q: `For ${m(`f(x) = \\frac{${k}}{x${sg(-p)}}`)}, determine the average rate of change on ${m(`[${a1}, ${a2}]`)} and on ${m(`[${a2}, ${a3}]`)}. What do the results show about the graph as ${m('x')} moves away from the vertical asymptote?`, a: m(`${A1.tex()},\\ ${A2.tex()}`) + '; the rate of change gets closer to 0, so the graph levels off', s: [D(`\\text{AROC}_{1} = \\frac{${f(a2).tex()} - \\left(${f(a1).tex()}\\right)}{2}`), D(`= ${A1.tex()}`), D(`\\text{AROC}_{2} = \\frac{${f(a3).tex()} - \\left(${f(a2).tex()}\\right)}{2}`), D(`= ${A2.tex()}`), 'The rates get closer to 0: the graph flattens out toward the horizontal asymptote.'], c: nums(['First AROC', 'Second AROC'], [A1, A2]) }; },
  r => { const k = r.pick([4, 6, 10]), c = r.pick([1, 4]), t0 = r.pick([0.5, 1, 3, 4]), f = t => k * t / (t * t + c), est = (f(t0 + 0.001) - f(t0)) / 0.001;
    return { q: `The concentration of a medicine, in mg/L, ${m('t')} hours after it is taken is ${m(`C(t) = \\frac{${k}t}{t^{2} + ${c}}`)}. Estimate the instantaneous rate of change at ${m(`t = ${t0}`)} h. Is the concentration increasing or decreasing then? Round to two decimal places.`, a: `${m(`\\text{IROC} \\approx ${d2(est)}\\text{ mg/L per h}`)}; ${est > 0 ? 'increasing' : 'decreasing'}`, s: [D(`\\text{IROC} \\approx \\frac{C(${t0 + 0.001}) - C(${t0})}{0.001}`), D(`\\approx ${d2(est)}`), est > 0 ? 'Positive: the concentration is increasing.' : 'Negative: the concentration is decreasing.'], c: num(+d2(est), 0.02) }; });

/* ---------- Applications 1.A, 2.A, 3.A ---------- */
add('1.A', 'e',
  r => { const k = r.pick([2, 3]), f = r.pick([2, 3]), n = 3;
    return { q: `The volume of a cube is ${m('V = s^{3}')}. If the edge length is multiplied by ${f}, by what factor is the volume multiplied?`, a: m(`${f ** 3}`), s: [D(`V_{\\text{new}} = (${f}s)^{3}`), D(`= ${f ** 3}s^{3}`), `The volume is multiplied by ${f ** 3}.`], c: num(f ** 3) }; },
  r => { const L = r.pick([20, 24, 30]), W = r.pick([12, 16, 20]), x = r.i(1, 4), V = x * (L - 2 * x) * (W - 2 * x);
    return { q: `An open-top box is made from a ${L} cm by ${W} cm sheet by cutting squares of side ${m('x')} cm from each corner. Write ${m('V(x)')} and determine the volume when ${m(`x = ${x}`)}. State a reasonable domain.`, a: m(`V(${x}) = ${V}\\text{ cm}^{3},\\ x \\in (0, ${W / 2})`), s: [D(`V(x) = x(${L} - 2x)(${W} - 2x)`), D(`V(${x}) = ${x}(${L - 2 * x})(${W - 2 * x})`), D(`= ${V}\\text{ cm}^{3}`), `All dimensions must be positive, so ${m(`0 < x < ${W / 2}`)}: ${m(`x \\in (0, ${W / 2})`)}.`], c: num(V) }; });
add('1.A', 'm',
  r => { const a = 0.1, b = r.i(1, 3), c = r.i(10, 20), T = t => -a * t ** 3 + b * t * t + c, [t1, t2] = [r.i(0, 3), r.i(4, 8)], A = (T(t2) - T(t1)) / (t2 - t1);
    return { q: `The temperature, in °C, ${m('t')} hours after 6:00 a.m. is ${m(`T(t) = -${a}t^{3} + ${b === 1 ? '' : b}t^{2} + ${c}`)}. Determine the average rate of change of the temperature from ${m(`t = ${t1}`)} to ${m(`t = ${t2}`)}, with units.`, a: m(`${d2(A)}\\text{ °C/h}`), s: [D(`T(${t2}) = ${d2(T(t2))}`), D(`T(${t1}) = ${d2(T(t1))}`), D(`\\text{AROC} = \\frac{${d2(T(t2))} - ${d2(T(t1))}}{${t2} - ${t1}}`), D(`\\approx ${d2(A)}\\text{ °C/h}`)], c: num(+d2(A), 0.011) }; },
  r => { const [p, s] = [r.i(1, 4), r.i(6, 10)], k = r.pick([0.1, 0.2, 0.5]), h = x => -k * x * (x - p) * (x - s);
    return { q: `A section of a hiking trail's elevation, in metres, is modelled by ${m(`h(x) = -${k}x(x - ${p})(x - ${s})`)}, where ${m('x')} is the horizontal distance in kilometres, ${m(`0 \\le x \\le ${s}`)}. State where the trail is at elevation 0, and on which interval it is below 0 (a valley).`, a: m(`x = 0,\\ ${p},\\ ${s};\\ x \\in (0, ${p})`), s: [D(`h(x) = 0 \\text{ at } x = 0,\\ ${p},\\ ${s}`), `Test ${m(`x = ${p / 2}`)}: ${m(`h(${p / 2}) \\approx ${d2(h(p / 2))}`)} (negative).`, `Test ${m(`x = ${(p + s) / 2}`)}: ${m(`h \\approx ${d2(h((p + s) / 2))}`)} (positive).`, D(`x \\in (0, ${p})`)], c: set('Zeros', [0, p, s]) }; });
add('1.A', 'h',
  r => { const a = r.pick([2, 3, 4]), b = r.i(1, 6), ts = [0, 1, 2, 3, 4, 5], ds = ts.map(t => a * t ** 3 + b * t), d1 = ds.slice(1).map((v, i) => v - ds[i]), d2a = d1.slice(1).map((v, i) => v - d1[i]), d3 = d2a.slice(1).map((v, i) => v - d2a[i]);
    return { q: `A robot's distance, in metres, is recorded each second. Use finite differences to determine the degree and leading coefficient of the polynomial model.${H.tableHTML(ts, ds, 't', 'd')}`, a: m(`\\text{degree } 3,\\ a = ${a}`), s: [`First differences: ${d1.join(', ')}`, `Second differences: ${d2a.join(', ')}`, `Third differences: ${d3.join(', ')} (constant)`, D(`a \\times 3! = ${d3[0]}`), D(`a = ${a}`)], c: nums(['Degree', 'Leading coefficient'], [3, a]) }; },
  r => { const a = r.pick([1, 2]), b = r.i(20, 40), x0 = r.i(2, 8), R = x => -a * x ** 3 + b * x * x, est = (R(x0 + 0.001) - R(x0)) / 0.001;
    return { q: `A company's revenue, in thousands of dollars, from selling ${m('x')} thousand items is ${m(`R(x) = -${cf(a)}x^{3} + ${b}x^{2}`)}. Estimate the instantaneous rate of change at ${m(`x = ${x0}`)}, and explain what it means.`, a: m(`\\text{IROC} \\approx ${d2(est)}`) + ' thousand dollars per thousand items', s: [D(`\\text{IROC} \\approx \\frac{R(${x0 + 0.001}) - R(${x0})}{0.001}`), D(`\\approx ${d2(est)}`), `At ${x0} thousand items, revenue is ${est > 0 ? 'increasing' : 'decreasing'} by about $${d2(Math.abs(est))} thousand for each extra thousand items.`], c: num(+d2(est), 0.05) }; });
add('2.A', 'e',
  r => { const n = r.i(4, 12), N = n * (n + 1) * (n + 2), F = H.factorSteps([1, 3, 2, -N], [n], 'P');
    return { q: `The product of three consecutive integers is ${N}. Use the factor theorem to determine the integers.`, a: m(`${n},\\ ${n + 1},\\ ${n + 2}`), s: [D(`x(x + 1)(x + 2) = ${N}`), D(`x^{3} + 3x^{2} + 2x - ${N} = 0`), ...F.s, `The only real solution is ${m(`x = ${n}`)}.`], c: set('Integers', [n, n + 1, n + 2]) }; },
  r => { const t1 = r.i(1, 3), t2 = t1 + r.i(2, 5), a = 5, b = a * (t1 + t2), H0 = a * t1 * t2, C = chartHTML([NEG(-1), LF(1, -t1), LF(1, -t2)], [t1, t2], 'f(t)');
    return { q: `A ball's height, in metres, is ${m(`h(t) = -5t^{2} + ${b}t`)}. During what time interval is the ball higher than ${H0} m? Use an interval chart.`, a: m(`t \\in (${t1}, ${t2})`), s: [D(`-5t^{2} + ${b}t > ${H0}`), D(`-5t^{2} + ${b}t - ${H0} > 0`), D(`-5(t - ${t1})(t - ${t2}) > 0`), C.html.replace(/⟪x/g, '⟪t'), D(`t \\in (${t1}, ${t2})`)], c: nums(['From (s)', 'To (s)'], [t1, t2]) }; });
add('2.A', 'm',
  r => { const zs = r.distinct(3, -4, 4), k = r.pick([0.5, 1, 2]), cs = fromRoots(zs).map(t => t.v * k), x0 = 5, y0 = ev(cs, x0);
    return { q: `A bridge support has a profile that belongs to the family ${m(`y = k${zs.map(rootFactor).join('')}`)}. It passes through ${m(`(${x0}, ${d2(y0).replace(/\.00$/, '')})`)}. Determine ${m('k')}.`, a: m(`k = ${k}`), s: [D(`${d2(y0).replace(/\.00$/, '')} = k${zs.map(z => `(${x0}${sg(-z)})`).join('')}`), D(`${d2(y0).replace(/\.00$/, '')} = ${zs.reduce((a, z) => a * (x0 - z), 1)}k`), D(`k = ${k}`)], c: num(k, 0.011) }; },
  r => { const x = r.i(2, 6), V = 2 * x ** 3; const F = H.factorSteps([2, 0, 0, -V], [x], 'P');
    return { q: `A storage bin is a rectangular prism with a square base of side ${m('x')} m and a height of ${m('2x')} m. Its volume is ${V} m³. Determine its dimensions.`, a: m(`${x} \\times ${x} \\times ${2 * x}\\text{ m}`), s: [D(`x(x)(2x) = ${V}`), D(`2x^{3} - ${V} = 0`), ...F.s, `The base is ${x} m by ${x} m and the height is ${2 * x} m.`], c: num(x) }; });
add('2.A', 'h',
  r => { const [a, b] = [r.i(2, 6), r.i(8, 12)], C = chartHTML([LF(1, 0), LF(1, -a), LF(1, -b)], [0, a, b], 'P(x)');
    return { q: `A company's profit, in thousands of dollars, is ${m(`P(x) = x(x - ${a})(x - ${b})`)}, where ${m('x')} is hundreds of items, ${m('x \\ge 0')}. Use an interval chart to determine when the company makes a profit (${m('P(x) > 0')}).`, a: m(`x \\in (0, ${a}) \\cup (${b}, \\infty)`), s: [C.html, D(`x \\in (0, ${a}) \\cup (${b}, \\infty)`), `Only ${m('x \\ge 0')} makes sense, so the profit is positive for fewer than ${a} hundred or more than ${b} hundred items.`], c: nums(['First zero', 'Second zero'], [a, b]) }; },
  r => { const L = r.pick([30, 40]), W = r.pick([20, 24]), x = r.i(2, 5), V = x * (L - 2 * x) * (W - 2 * x), cs = [4, -2 * (L + W), L * W, -V], F = H.factorSteps(cs, [x], 'V');
    const ok = F.zeros.filter(z => z > 0 && z < W / 2).sort((u, v) => u - v), okT = ok.map(z => (Math.abs(z - Math.round(z)) < 1e-9 ? String(Math.round(z)) : d2(z)));
    return { q: `An open-top box is made from a ${L} cm by ${W} cm sheet by cutting squares of side ${m('x')} from each corner. Its volume is ${V} cm³. Use the factor theorem to find the possible side lengths of the squares. Round to two decimal places where needed.`, a: m(`x = ${okT.join(',\\ ')}\\text{ cm}`), s: [D(`x(${L} - 2x)(${W} - 2x) = ${V}`), D(`${fT(cs)} = 0`), ...F.s, `Only values with ${m(`0 < x < ${W / 2}`)} are possible: ${m(`x = ${okT.join(',\\ ')}`)} cm.`], c: setT('Possible x', ok, 0.011) }; });
add('3.A', 'e',
  r => { const d = r.pick([120, 150, 200, 240]), v1 = r.pick([40, 50, 60]), v2 = v1 + r.pick([10, 20]), t1 = q(d, v1), t2 = q(d, v2), dt = t1.sub(t2);
    return { q: `The time to drive ${d} km at speed ${m('v')} km/h is ${m(`t(v) = \\frac{${d}}{v}`)}. How much time is saved by driving at ${v2} km/h instead of ${v1} km/h?`, a: m(`${dt.tex()}\\text{ h}`), s: [D(`t(${v1}) = ${t1.tex()}`), D(`t(${v2}) = ${t2.tex()}`), D(`${t1.tex()} - ${t2.tex()} = ${dt.tex()}\\text{ h}`)], c: num(dt) }; },
  r => { const F0 = r.pick([500, 800, 1200]), v = r.pick([4, 5, 8]), n = r.pick([50, 100, 200]), C = (F0 + v * n) / n;
    return { q: `The average cost, in dollars, to make ${m('n')} mugs is ${m(`C(n) = \\frac{${F0} + ${v}n}{n}`)}. Determine the average cost for ${n} mugs and the horizontal asymptote. What does the asymptote mean?`, a: m(`\\$${d2(C)};\\ C = ${v}`), s: [D(`C(${n}) = \\frac{${F0} + ${v}(${n})}{${n}}`), D(`= ${d2(C)}`), `The horizontal asymptote is ${m(`C = ${v}`)}: for very large orders, the cost per mug approaches $${v}.`], c: nums(['Average cost ($)', 'Asymptote'], [+d2(C), v], 0.011) }; });
add('3.A', 'm',
  r => { const a = r.pick([4, 6, 8, 12]), t = r.pick([3, 4, 6].filter(x => x < a)), b = q(a * t, a - t);
    return { q: `Hose A can fill a pool in ${a} h. With hose B also running, it takes ${t} h. How long would hose B take on its own?`, a: m(`${b.tex()}\\text{ h}`), s: [D(`\\frac{1}{${a}} + \\frac{1}{b} = \\frac{1}{${t}}`), D(`\\frac{1}{b} = \\frac{1}{${t}} - \\frac{1}{${a}}`), D(`= ${q(a - t, a * t).tex()}`), D(`b = ${b.tex()}\\text{ h}`)], c: num(b, 0.011) }; },
  r => { const k = r.pick([30, 40, 60]), V = r.pick([100, 200, 400]), Ct = r.pick([5, 10, 15].filter(c => c < k)), t = q(Ct * V, k - Ct);
    return { q: `Salt water is pumped into a tank holding ${V} L of pure water. The concentration, in g/L, after ${m('t')} minutes is ${m(`C(t) = \\frac{${k}t}{${V} + t}`)}. When will the concentration reach ${Ct} g/L?`, a: m(`t = ${t.tex()}\\text{ min}`), s: [D(`\\frac{${k}t}{${V} + t} = ${Ct}`), D(`${k}t = ${Ct * V} + ${Ct}t`), D(`${k - Ct}t = ${Ct * V}`), D(`t = ${t.tex()}`)], c: num(t, 0.011) }; });
add('3.A', 'h',
  r => { const d = r.pick([60, 80, 120]), w = r.pick([5, 10]), T = r.pick([2, 3, 4]), v = (d + Math.sqrt(d * d + T * T * w * w)) / T;
    return { q: `${DESMOS}A cyclist rides ${d} km into a ${w} km/h wind and then ${d} km back with the wind. The whole trip takes ${T * 2} h. Determine the cyclist's speed with no wind, to two decimal places.`, a: m(`\\approx ${d2((d + Math.sqrt(d * d + (2 * T) ** 2 * w * w)) / (2 * T) * 2 / 2)}\\text{ km/h}`), s: [D(`\\frac{${d}}{v - ${w}} + \\frac{${d}}{v + ${w}} = ${2 * T}`), `Graph both sides in Desmos and find the intersection with ${m(`x > ${w}`)}:`, D(`v \\approx ${d2((d + Math.sqrt(d * d + (2 * T) ** 2 * w * w)) / (2 * T))}`)], c: num(+d2((d + Math.sqrt(d * d + (2 * T) ** 2 * w * w)) / (2 * T)), 0.02) }; },
  r => { const F0 = r.pick([1000, 1500, 2400]), v = r.pick([6, 8, 10]), target = v + r.pick([2, 4, 5]), n = q(F0, target - v);
    return { q: `The average cost, in dollars, to make ${m('n')} items is ${m(`C(n) = \\frac{${F0} + ${v}n}{n}`)}, ${m('n > 0')}. Solve the inequality ${m(`C(n) \\le ${target}`)} to find how many items must be made.`, a: m(`n \\ge ${n.tex()}`), s: [D(`\\frac{${F0} + ${v}n}{n} \\le ${target}`), `Since ${m('n > 0')}, multiply both sides by ${m('n')}:`, D(`${F0} + ${v}n \\le ${target}n`), D(`${F0} \\le ${target - v}n`), D(`n \\ge ${n.tex()}`), `At least ${Math.ceil(n.v)} items must be made.`], c: num(n, 0.6) }; });
})();
