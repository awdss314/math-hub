/* MHF4U: a fifth question type per level, units 4-8 */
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
const RT = a => H.radTeX(a);
const piT = f => (f.n === 0 ? '0' : f.d === 1 ? `${f.n === 1 ? '' : f.n === -1 ? '-' : f.n}\\pi` : `${f.n < 0 ? '-' : ''}\\frac{${Math.abs(f.n) === 1 ? '' : Math.abs(f.n)}\\pi}{${f.d}}`);
const r4 = x => (Math.round(x * 10000) / 10000).toFixed(4);
const lg = Math.log10;
const nT = (labels, v, tol = 0.011) => ({ t: 'nums', labels, v, tol });
const PI = Math.PI;
const A_ = n => (/^(8|11|18|80|800|8000)$/.test(String(n)) ? 'An' : 'A');
const piList = fs => fs.map(f => piT(f)).join(',\\ ');

/* 4.1 */
add('4.1', 'e', r => { const n = r.i(2, 6);
  return { q: `How many radians are in ${n} complete revolutions? Give an exact answer.`, a: m(`${2 * n}\\pi`), s: [D('1\\text{ revolution} = 2\\pi'), D(`${n} \\times 2\\pi = ${2 * n}\\pi`)], c: num(2 * n * PI, 0.001) }; });
add('4.1', 'm', r => { const t = r.pick([0.8, 1.9, 2.6, 3.5, 4.2, 5.4]), d = t * 180 / PI, qd = t < PI / 2 ? 'I' : t < PI ? 'II' : t < 3 * PI / 2 ? 'III' : 'IV';
  return { q: `Convert ${t} radians to degrees (one decimal place) and state the quadrant of the angle in standard position.`, a: m(`\\approx ${d.toFixed(1)}^{\\circ}`) + `; quadrant ${qd}`, s: [D(`${t} \\times \\frac{180^{\\circ}}{\\pi}`), D(`\\approx ${d.toFixed(1)}^{\\circ}`), `This is in quadrant ${qd}.`], c: num(d, 0.06) }; });
add('4.1', 'h', r => { const r1 = r.pick([4, 5, 6, 8]), r2 = r.pick([10, 12, 15, 20]), N = r.pick([60, 90, 120, 150]), N2 = N * r1 / r2;
  return { q: `A small gear of radius ${r1} cm turns a large gear of radius ${r2} cm. The small gear turns at ${N} rpm. The teeth move at the same linear speed. How fast does the large gear turn, in rpm and in rad/s (exact)?`, a: m(`${+N2.toFixed(2)}\\text{ rpm},\\ ${piT(q(N * r1 * 2, r2 * 60))}\\text{ rad/s}`), s: [D(`v = ${r1}(${N} \\times 2\\pi)`), D(`= ${2 * N * r1}\\pi\\text{ cm/min}`), D(`\\omega_{2} = \\frac{${2 * N * r1}\\pi}{${r2}}`), D(`= ${piT(q(2 * N * r1, r2))}\\text{ rad/min}`), D(`\\text{rpm} = \\frac{${piT(q(2 * N * r1, r2))}}{2\\pi} = ${+N2.toFixed(2)}`), D(`\\text{rad/s} = ${piT(q(N * r1 * 2, r2 * 60))}`)], c: num(N2, 0.011) }; });

/* 4.2 */
add('4.2', 'e', r => { const [ref, qd] = [r.pick([2, 3, 4]), r.pick([2, 3, 4])], n = qd === 2 ? 12 - ref : qd === 3 ? 12 + ref : 24 - ref, right = H.angTeX(n);
  return { q: `Which angle in ${m('[0, 2\\pi)')} has a reference angle of ${m(H.angTeX(ref))} and lies in quadrant ${['', 'I', 'II', 'III', 'IV'][qd]}?`, a: m(right), s: [qd === 2 ? D(`\\pi - ${H.angTeX(ref)} = ${right}`) : qd === 3 ? D(`\\pi + ${H.angTeX(ref)} = ${right}`) : D(`2\\pi - ${H.angTeX(ref)} = ${right}`)], c: mc(r, right, [12 - ref, 12 + ref, 24 - ref, ref].filter(v => v !== n).slice(0, 3).map(v => H.angTeX(v))) }; });
add('4.2', 'm', r => { const n = r.pick([2, 4, 8, 10, 14, 16, 20, 22, 3, 9, 15, 21]), t = H.trigAll(n);
  return { q: `The point ${m(`\\left(${RT(t.cos)}, ${RT(t.sin)}\\right)`)} is on the unit circle. Determine the angle ${m('\\theta')} in ${m('[0, 2\\pi)')}.`, a: m(H.angTeX(n)), s: [`On the unit circle, ${m('(\\cos\\theta, \\sin\\theta)')}.`, D(`\\cos\\theta = ${RT(t.cos)},\\ \\sin\\theta = ${RT(t.sin)}`), D(`\\theta = ${H.angTeX(n)}`)], c: num(n * PI / 12, 0.001) }; });
add('4.2', 'h', r => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), X = b, Y = -a, csc = q(c, Y), cot = q(X, Y);
  return { q: `Given ${m(`\\cos\\theta = \\frac{${b}}{${c}}`)} and ${m('\\frac{3\\pi}{2} < \\theta < 2\\pi')}, determine the exact values of ${m('\\csc\\theta')} and ${m('\\cot\\theta')}.`, a: m(`\\csc\\theta = ${csc.tex()},\\ \\cot\\theta = ${cot.tex()}`), s: [`In quadrant IV, ${m(`x = ${X}`)}, ${m(`r = ${c}`)}, so ${m(`y = -\\sqrt{${c}^{2} - ${b}^{2}}`)}:`, D(`y = ${Y}`), D(`\\csc\\theta = \\frac{${c}}{${Y}}`), D(`= ${csc.tex()}`), D(`\\cot\\theta = \\frac{${X}}{${Y}}`), D(`= ${cot.tex()}`)], c: nums(['csc θ', 'cot θ'], [csc, cot]) }; });

/* 4.3 */
add('4.3', 'e', r => { const T = [['\\cos(-x) = \\cos x', 1], ['\\sin(-x) = -\\sin x', 1], ['\\cos(\\pi - x) = -\\cos x', 1], ['\\sin(\\pi - x) = \\sin x', 1], ['\\sin(-x) = \\sin x', 0], ['\\cos(\\pi - x) = \\cos x', 0], ['\\cos(-x) = -\\cos x', 0], ['\\sin(\\pi + x) = \\sin x', 0]], right = r.pick(T.filter(t => t[1]))[0];
  return { q: 'Which statement is true for all values of ' + m('x') + '?', a: m(right), s: ['Check with the unit circle or a test value such as ' + m('x = \\frac{\\pi}{6}') + '.', D(right)], c: mc(r, right, r.shuffle(T.filter(t => !t[1])).slice(0, 3).map(t => t[0])) }; });
add('4.3', 'm', r => { const pr = r.pick([['\\cos\\left(\\frac{\\pi}{2} - x\\right)\\csc x', '\\sin x \\cdot \\frac{1}{\\sin x}'], ['\\sin\\left(\\frac{\\pi}{2} - x\\right)\\sec x', '\\cos x \\cdot \\frac{1}{\\cos x}']]);
  return { q: `Simplify ${m(pr[0])}.`, a: m('1'), s: [D(`= ${pr[1]}`), D('= 1')], c: num(1) }; });
add('4.3', 'h', r => { const k = r.pick([5, 7, 9, 10, 11]), x = q(k - 2, 2 * k);
  return { q: `Determine an angle ${m('x')} in ${m('\\left(0, \\frac{\\pi}{2}\\right)')} such that ${m(`\\sin x = \\cos\\frac{\\pi}{${k}}`)}.`, a: m(`x = ${piT(x)}`), s: [D('\\sin x = \\cos\\left(\\frac{\\pi}{2} - x\\right)'), D(`\\frac{\\pi}{2} - x = \\frac{\\pi}{${k}}`), D(`x = \\frac{\\pi}{2} - \\frac{\\pi}{${k}}`), D(`= ${piT(x)}`)], c: num(x.v * PI, 0.001) }; });

/* 4.4 */
add('4.4', 'e', r => { const [a, b] = r.pick([[3, 1], [4, 2], [2, 1], [4, 1]]), s = a - b, tx = s === 2 ? '\\frac{\\pi}{6}' : s === 3 ? '\\frac{\\pi}{4}' : s === 1 ? '\\frac{\\pi}{12}' : '\\frac{\\pi}{4}', A = H.angTeX(a), Bt = H.angTeX(b);
  const n = a - b, val = H.trigAll(n).cos;
  return { q: `Write ${m(`\\cos${A}\\cos${Bt} + \\sin${A}\\sin${Bt}`)} as a single trigonometric function and evaluate it exactly.`, a: m(`\\cos${H.angTeX(n)} = ${RT(val)}`), s: [D('\\cos a\\cos b + \\sin a\\sin b = \\cos(a - b)'), D(`= \\cos\\left(${A} - ${Bt}\\right)`), D(`= \\cos${H.angTeX(n)}`), D(`= ${RT(val)}`)], c: num(H.radV(val), 0.001) }; });
add('4.4', 'm', r => { const pr = r.pick([['\\tan\\frac{\\pi}{12}', '\\frac{\\pi}{3} - \\frac{\\pi}{4}', '\\frac{\\sqrt{3} - 1}{1 + \\sqrt{3}}', '2 - \\sqrt{3}', 2 - Math.sqrt(3)], ['\\tan\\frac{5\\pi}{12}', '\\frac{\\pi}{6} + \\frac{\\pi}{4}', '\\frac{\\frac{\\sqrt{3}}{3} + 1}{1 - \\frac{\\sqrt{3}}{3}}', '2 + \\sqrt{3}', 2 + Math.sqrt(3)]]);
  return { q: `Use a compound angle formula to determine the exact value of ${m(pr[0])}.`, a: m(pr[3]), s: [D(`${pr[0]} = \\tan\\left(${pr[1]}\\right)`), D('\\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a\\tan b}'), D(`= ${pr[2]}`), D(`= ${pr[3]}`)], c: num(pr[4], 0.001) }; });
add('4.4', 'h', r => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]), s = q(a, c), co = q(b, c), s2 = s.mul(co).mul(2), c2 = co.mul(co).sub(s.mul(s));
  return { q: `Given ${m(`\\sin x = ${s.tex()}`)} and ${m('0 < x < \\frac{\\pi}{2}')}, determine the exact values of ${m('\\sin 2x')} and ${m('\\cos 2x')}.`, a: m(`\\sin 2x = ${s2.tex()},\\ \\cos 2x = ${c2.tex()}`), s: [D(`\\cos x = ${co.tex()}`), D(`\\sin 2x = 2\\left(${s.tex()}\\right)\\left(${co.tex()}\\right)`), D(`= ${s2.tex()}`), D(`\\cos 2x = \\left(${co.tex()}\\right)^{2} - \\left(${s.tex()}\\right)^{2}`), D(`= ${c2.tex()}`)], c: nums(['sin 2x', 'cos 2x'], [s2, c2]) }; });

/* 4.5 */
add('4.5', 'e', r => { const pr = r.pick([['\\sec x\\cot x', '\\csc x', '\\frac{1}{\\cos x} \\cdot \\frac{\\cos x}{\\sin x}'], ['\\csc x\\tan x', '\\sec x', '\\frac{1}{\\sin x} \\cdot \\frac{\\sin x}{\\cos x}'], ['\\cos x\\tan x', '\\sin x', '\\cos x \\cdot \\frac{\\sin x}{\\cos x}']]);
  return { q: `Simplify ${m(pr[0])} to a single trigonometric function.`, a: m(pr[1]), s: [D(`= ${pr[2]}`), D(`= ${pr[1]}`)], c: mc(r, pr[1], ['\\sin x', '\\cos x', '\\tan x', '\\csc x', '\\sec x', '\\cot x'].filter(o => o !== pr[1]).slice(0, 3)) }; });
add('4.5', 'm', r => { const right = '\\tan x';
  return { q: `Simplify ${m('\\frac{1 - \\cos^{2}x}{\\sin x\\cos x}')}.`, a: m(right), s: [D('= \\frac{\\sin^{2}x}{\\sin x\\cos x}'), D('= \\frac{\\sin x}{\\cos x}'), D('= \\tan x')], c: mc(r, right, ['\\cot x', '\\sin x', '\\sec x']) }; });
add('4.5', 'h', r => { const right = '\\tan x';
  return { q: `Simplify ${m('\\frac{\\sin 2x}{1 + \\cos 2x}')}.`, a: m(right), s: [D('= \\frac{2\\sin x\\cos x}{1 + (2\\cos^{2}x - 1)}'), D('= \\frac{2\\sin x\\cos x}{2\\cos^{2}x}'), D('= \\frac{\\sin x}{\\cos x}'), D('= \\tan x')], c: mc(r, right, ['\\cot x', '2\\sin x', '\\sin x']) }; });

/* 5.1 */
add('5.1', 'e', r => { const a = r.nz(-6, 6), fn = r.pick([['\\sin', 'x = \\frac{\\pi}{2}', 1], ['\\cos', 'x = \\pi', -1], ['\\sin', 'x = \\frac{3\\pi}{2}', -1], ['\\cos', 'x = 0', 1]]);
  return { q: `Evaluate ${m(`y = ${cf(a)}${fn[0]} x`)} at ${m(fn[1])}.`, a: m(String(a * fn[2])), s: [D(`y = ${a}(${fn[2]})`), D(`= ${a * fn[2]}`)], c: num(a * fn[2]) }; });
add('5.1', 'm', r => { const k = r.pick([2, 3, 4]), zs = []; for (let n = 0; n < 2 * k; n++) { const v = q(2 * n + 1, 2 * k); if (v.v <= 1 + 1e-9) zs.push(v); }
  return { q: `Determine the zeros of ${m(`y = \\cos(${k}x)`)} on the interval ${m('x \\in [0, \\pi]')}.`, a: m(`x = ${piList(zs)}`), s: [D(`${k}x = \\frac{\\pi}{2},\\ \\frac{3\\pi}{2},\\ \\frac{5\\pi}{2},\\ \\ldots`), D(`x = ${piList(zs)}`)], c: setT('Zeros', zs.map(z => z.v * PI), 0.011) }; });
add('5.1', 'h', r => { const a = r.nz(-5, 5), k = r.i(2, 5), c = r.i(-4, 4);
  return { q: `How many maximum points does the graph of ${m(`y = ${cf(a)}\\sin(${k}x)${sg(c)}`)} have on ${m('x \\in [0, 2\\pi)')}? What is the maximum value?`, a: m(`${k},\\ ${Math.abs(a) + c}`), s: [D(`\\text{period} = \\frac{2\\pi}{${k}}`), `There are ${k} complete cycles in ${m('[0, 2\\pi)')}, each with one maximum.`, D(`\\max = ${Math.abs(a)} + ${P(c)}`), D(`= ${Math.abs(a) + c}`)], c: nums(['Number', 'Maximum'], [k, Math.abs(a) + c]) }; });

/* 5.2 */
add('5.2', 'e', r => { const pr = r.pick([['\\sec\\frac{\\pi}{2}', ['\\csc\\frac{\\pi}{2}', '\\sec\\pi', '\\cot\\frac{\\pi}{4}']], ['\\csc\\pi', ['\\sec\\pi', '\\csc\\frac{\\pi}{2}', '\\cot\\frac{\\pi}{4}']], ['\\cot 0', ['\\sec 0', '\\csc\\frac{\\pi}{2}', '\\cot\\frac{\\pi}{2}']]]);
  return { q: 'Which value is not defined?', a: m(pr[0]), s: [`${m(pr[0])} would need division by 0.`], c: mc(r, pr[0], pr[1]) }; });
add('5.2', 'm', r => { const n = r.pick([2, 3, 4, 8, 9, 10]), fn = r.pick(['csc', 'sec']), base = H.trigAll(n)[fn === 'csc' ? 'sin' : 'cos'], v = 1 / H.radV(base) ** 2, f = q(Math.round(v * 3), 3);
  return { q: `Determine the exact value of ${m(`\\${fn}^{2}${H.angTeX(n)}`)}.`, a: m(f.tex()), s: [D(`\\${fn}${H.angTeX(n)} = \\frac{1}{${RT(base)}}`), D(`\\${fn}^{2}${H.angTeX(n)} = ${f.tex()}`)], c: num(f) }; });
add('5.2', 'h', r => { const pr = r.pick([['\\sec x = 2', [4, 20]], ['\\csc x = 2', [2, 10]], ['\\sec x = -2', [8, 16]], ['\\csc x = -\\sqrt{2}', [15, 21]]]);
  return { q: `Solve ${m(pr[0])} for ${m('x \\in [0, 2\\pi]')}.`, a: m(`x = ${pr[1].map(n => H.angTeX(n)).join(',\\ ')}`), s: [`Rewrite with the reciprocal: ${m(pr[0].replace('\\sec x', '\\cos x').replace('\\csc x', '\\sin x').replace('= 2', '= \\frac{1}{2}').replace('= -2', '= -\\frac{1}{2}').replace('-\\sqrt{2}', '-\\frac{\\sqrt{2}}{2}'))}.`, D(`x = ${pr[1].map(n => H.angTeX(n)).join(',\\ ')}`)], c: setT('x', pr[1].map(n => n * PI / 12), 0.011) }; });

/* 5.3 */
add('5.3', 'e', r => { const a = r.i(2, 6), k = r.pick([2, 4]), right = `y = ${a}\\sin(${k}x)`;
  return { q: `Which equation has amplitude ${a} and period ${m(piT(q(2, k)))}?`, a: m(right), s: [D(`k = \\frac{2\\pi}{${piT(q(2, k))}}`), D(`= ${k}`), D(right)], c: mc(r, right, [`y = ${k}\\sin(${a}x)`, `y = ${a}\\sin\\left(\\frac{1}{${k}}x\\right)`, `y = ${a}\\sin(${2 * k}x)`]) }; });
add('5.3', 'm', r => { const M = r.i(4, 12), mn = M - 2 * r.i(1, 4), d = r.pick([1, 2, 3]), per = r.pick([4, 6, 8, 12]), a = (M - mn) / 2, c = (M + mn) / 2, k = q(2, per);
  return { q: `A sinusoidal function has a maximum at ${m(`(${d}, ${M})`)}, a minimum value of ${mn} and a period of ${per}. Write an equation using cosine.`, a: m(`y = ${cf(a)}\\cos\\left[${piT(k)}(x - ${d})\\right] + ${c}`), s: [D(`a = \\frac{${M} - ${P(mn)}}{2}`), D(`= ${a}`), D(`c = \\frac{${M} + ${P(mn)}}{2}`), D(`= ${c}`), D(`k = \\frac{2\\pi}{${per}}`), D(`= ${piT(k)}`), `Cosine starts at a maximum, so ${m(`d = ${d}`)}.`], c: nums(['a', 'c', 'd'], [a, c, d]) }; });
add('5.3', 'h', r => { const k = r.pick([2, 3, 4]), p = r.pick([1, 2, 3]), dq = q(p, 1).sub(q(1, 2 * k)), dd = dq;
  return { q: `The graph of ${m(`y = \\sin[${k}(x - d)]`)} has a maximum at ${m(`x = ${p}\\pi`)}. Determine the smallest positive value of ${m('d')}.`, a: m(`d = ${piT(fracOf(((dq.v % (2 / k)) + 2 / k) % (2 / k)))}`), s: [`The maximum of ${m('\\sin\\theta')} is at ${m('\\theta = \\frac{\\pi}{2}')}:`, D(`${k}(${p}\\pi - d) = \\frac{\\pi}{2} + 2n\\pi`), D(`d = ${p}\\pi - \\frac{\\pi}{${2 * k}} - \\frac{2n\\pi}{${k}}`), `The smallest positive value is:`, D(`d = ${piT(fracOf(((dq.v % (2 / k)) + 2 / k) % (2 / k)))}`)], c: num((((dq.v % (2 / k)) + 2 / k) % (2 / k)) * PI, 0.001) }; });

/* 5.4 */
add('5.4', 'e', r => { const pr = r.pick([['\\cos x = -1', [12]], ['\\sin x = 1', [6]], ['\\tan x = \\sqrt{3}', [4, 16]], ['\\tan x = -1', [9, 21]], ['\\cos x = 0', [6, 18]]]);
  return { q: `Solve ${m(pr[0])} for ${m('x \\in [0, 2\\pi]')}.`, a: m(`x = ${pr[1].map(n => H.angTeX(n)).join(',\\ ')}`), s: ['Use the unit circle:', D(`x = ${pr[1].map(n => H.angTeX(n)).join(',\\ ')}`)], c: setT('x', pr[1].map(n => n * PI / 12), 0.011) }; });
add('5.4', 'm', r => { const pr = r.pick([['2\\sin^{2}x - 1 = 0', '\\sin x = \\pm\\frac{\\sqrt{2}}{2}', [3, 9, 15, 21]], ['4\\cos^{2}x - 3 = 0', '\\cos x = \\pm\\frac{\\sqrt{3}}{2}', [2, 10, 14, 22]], ['3\\tan^{2}x - 1 = 0', '\\tan x = \\pm\\frac{\\sqrt{3}}{3}', [2, 10, 14, 22]]]);
  return { q: `Solve ${m(pr[0])} for ${m('x \\in [0, 2\\pi]')}.`, a: m(`x = ${pr[2].map(n => H.angTeX(n)).join(',\\ ')}`), s: [D(pr[1]), 'There is one solution in each quadrant:', D(`x = ${pr[2].map(n => H.angTeX(n)).join(',\\ ')}`)], c: setT('x', pr[2].map(n => n * PI / 12), 0.011) }; });
add('5.4', 'h', r => { const pr = r.pick([['\\cos 2x = \\frac{1}{2}', '2x = \\frac{\\pi}{3},\\ \\frac{5\\pi}{3},\\ \\frac{7\\pi}{3},\\ \\frac{11\\pi}{3}', [2, 10, 14, 22]], ['\\sin 2x = \\frac{\\sqrt{3}}{2}', '2x = \\frac{\\pi}{3},\\ \\frac{2\\pi}{3},\\ \\frac{7\\pi}{3},\\ \\frac{8\\pi}{3}', [2, 4, 14, 16]], ['\\cos 2x = 0', '2x = \\frac{\\pi}{2},\\ \\frac{3\\pi}{2},\\ \\frac{5\\pi}{2},\\ \\frac{7\\pi}{2}', [3, 9, 15, 21]]]);
  return { q: `Solve ${m(pr[0])} for ${m('x \\in [0, 2\\pi]')}.`, a: m(`x = ${pr[2].map(n => H.angTeX(n)).join(',\\ ')}`), s: [`Since ${m('x \\in [0, 2\\pi]')}, ${m('2x \\in [0, 4\\pi]')}:`, D(pr[1]), D(`x = ${pr[2].map(n => H.angTeX(n)).join(',\\ ')}`)], c: setT('x', pr[2].map(n => n * PI / 12), 0.011) }; });

/* 5.5 */
add('5.5', 'e', r => { const a = r.pick([2.5, 3, 3.5, 4]), c = r.pick([11.8, 12.2, 12.5]);
  return { q: `Daylight, in hours, is ${m(`L(t) = ${a}\\cos\\left[\\frac{2\\pi}{365}(t - 172)\\right] + ${c}`)}. State the most and the fewest hours of daylight and the day of the year with the most.`, a: m(`${+(a + c).toFixed(1)}\\text{ h},\\ ${+(c - a).toFixed(1)}\\text{ h},\\ \\text{day } 172`), s: [D(`\\max = ${c} + ${a}`), D(`= ${+(a + c).toFixed(1)}`), D(`\\min = ${c} - ${a}`), D(`= ${+(c - a).toFixed(1)}`), 'The cosine is greatest when ' + m('t - 172 = 0') + ': day 172.'], c: nums(['Most (h)', 'Fewest (h)', 'Day'], [fracOf(+(a + c).toFixed(1)), fracOf(+(c - a).toFixed(1)), 172]) }; });
add('5.5', 'm', r => { const a = r.i(2, 5), c = a + r.i(4, 8), [t1, t2] = [r.pick([0, 1, 2]), r.pick([3, 4, 5])], f = t => a * Math.cos(PI / 6 * t) + c, A = (f(t2) - f(t1)) / (t2 - t1);
  return { q: `The depth of water is ${m(`d(t) = ${a}\\cos\\left(\\frac{\\pi}{6}t\\right) + ${c}`)} metres, ${m('t')} hours after midnight. Determine the average rate of change from ${m(`t = ${t1}`)} to ${m(`t = ${t2}`)}, to two decimal places.`, a: m(`\\approx ${d2(A)}\\text{ m/h}`), s: [D(`d(${t2}) \\approx ${d2(f(t2))}`), D(`d(${t1}) \\approx ${d2(f(t1))}`), D(`\\text{AROC} = \\frac{${d2(f(t2))} - ${d2(f(t1))}}{${t2 - t1}}`), D(`\\approx ${d2(A)}\\text{ m/h}`)], c: num(A, 0.011) }; });
add('5.5', 'h', r => { const a = r.i(2, 5), c = a + r.i(4, 8), lev = c - r.pick([1, 2]), f = t => a * Math.cos(PI / 6 * t) + c - lev, z = roots(f, 0, 12, 0.0005);
  return { q: `${DESMOS}The depth of water is ${m(`d(t) = ${a}\\cos\\left(\\frac{\\pi}{6}t\\right) + ${c}`)} metres, ${m('t')} hours after midnight. When does the depth first fall to ${lev} m? Round to two decimal places.`, a: m(`t \\approx ${d2(z[0])}\\text{ h}`), s: [`Graph ${m('y = d(t)')} and ${m(`y = ${lev}`)}; the first intersection is:`, D(`t \\approx ${d2(z[0])}`)], c: num(z[0], 0.011) }; });

/* 6.1 */
add('6.1', 'e', r => { const k = r.i(1, 4), v = 10 ** -k;
  return { q: `Evaluate ${m(`\\log ${v.toFixed(k)}`)}.`, a: m(String(-k)), s: [D(`${v.toFixed(k)} = 10^{-${k}}`), D(`\\log 10^{-${k}} = -${k}`)], c: num(-k) }; });
add('6.1', 'm', r => { const [b, x] = r.pick([[8, 2], [27, 3], [16, 2], [9, 3], [125, 5], [32, 2]]), n = Math.round(Math.log(b) / Math.log(x)), v = q(1, n);
  return { q: `Evaluate ${m(`\\log_{${b}} ${x}`)}.`, a: m(v.tex()), s: [D(`${b}^{y} = ${x}`), D(`(${x}^{${n}})^{y} = ${x}^{1}`), D(`${n}y = 1`), D(`y = ${v.tex()}`)], c: num(v) }; });
add('6.1', 'h', r => { const [b, n, d] = r.pick([[9, 3, 2], [4, 3, 2], [8, 2, 3], [16, 3, 4], [25, 3, 2]]), v = Math.round(b ** (n / d));
  return { q: `Solve ${m(`\\log_{x} ${v} = \\frac{${n}}{${d}}`)}.`, a: m(`x = ${b}`), s: [D(`x^{\\frac{${n}}{${d}}} = ${v}`), D(`x = ${v}^{\\frac{${d}}{${n}}}`), D(`= ${b}`)], c: num(b) }; });

/* 6.2 */
add('6.2', 'e', r => { const n = r.i(2, 7), right = `${n}\\log x`;
  return { q: `Use the power law to write ${m(`\\log x^{${n}}`)} in another form.`, a: m(right), s: [D('\\log_{b} x^{n} = n\\log_{b} x'), D(`\\log x^{${n}} = ${right}`)], c: mc(r, right, [`(\\log x)^{${n}}`, `\\log ${n}x`, `x\\log ${n}`]) }; });
add('6.2', 'm', r => { const [b, x, f] = r.pick([[4, 32, q(5, 2)], [8, 4, q(2, 3)], [9, 27, q(3, 2)], [27, 9, q(2, 3)], [4, 8, q(3, 2)]]);
  return { q: `Evaluate ${m(`\\log_{${b}} ${x}`)} exactly using a common base.`, a: m(f.tex()), s: [D(`${b}^{y} = ${x}`), `Write both as powers of the same base and equate the exponents:`, D(`y = ${f.tex()}`)], c: num(f) }; });
add('6.2', 'h', r => { const c = r.pick([2.5, 3.2, 4.7, 6.3, 8.1]), e = r.i(3, 8), H0 = c * 10 ** -e, pH = -lg(H0);
  return { q: `The pH of a solution is ${m('\\text{pH} = -\\log[\\text{H}^{+}]')}. Determine the pH if ${m(`[\\text{H}^{+}] = ${c} \\times 10^{-${e}}`)} mol/L. Round to two decimal places.`, a: m(`\\approx ${d2(pH)}`), s: [D(`\\text{pH} = -\\log(${c} \\times 10^{-${e}})`), D(`= -(\\log ${c} - ${e})`), D(`\\approx ${d2(pH)}`)], c: num(pH, 0.011) }; });

/* 6.3 */
add('6.3', 'e', r => { const b = r.pick([2, 3, 5]), n = r.i(1, b === 2 ? 5 : 3);
  return { q: `Write ${m(`\\frac{1}{${b ** n}}`)} as a power of ${b}.`, a: m(`${b}^{-${n}}`), s: [D(`\\frac{1}{${b ** n}} = \\frac{1}{${b}^{${n}}}`), D(`= ${b}^{-${n}}`)], c: num(-n) }; });
add('6.3', 'm', r => { const [v, b, e] = r.pick([[8, 2, q(3, 2)], [32, 2, q(5, 2)], [27, 3, q(3, 2)], [4, 2, q(2, 3)], [9, 3, q(2, 3)]]), rt = r.pick([e.d]);
  return { q: `Write ${m(`\\sqrt${rt === 2 ? '' : `[${rt}]`}{${v}}`)} as a power of ${b}.`, a: m(`${b}^{${e.tex()}}`), s: [D(`${v} = ${b}^{${e.n}}`), D(`\\sqrt${rt === 2 ? '' : `[${rt}]`}{${b}^{${e.n}}} = ${b}^{${e.tex()}}`)], c: num(e) }; });
add('6.3', 'h', r => { const b = r.pick([2, 3]), k = r.i(1, 3), x = Math.sqrt(k + 1); if (!Number.isInteger(x)) return null; const v = b ** k;
  return { q: `Solve ${m(`${b}^{x^{2} - 1} = ${v}`)}.`, a: m(`x = \\pm ${x}`), s: [D(`${b}^{x^{2} - 1} = ${b}^{${k}}`), D(`x^{2} - 1 = ${k}`), D(`x^{2} = ${k + 1}`), D(`x = \\pm ${x}`)], c: set('x', [x, -x]) }; });

/* 6.4 */
add('6.4', 'e', r => { const v = r.pick([30, 50, 200, 500, 750]), x = lg(v);
  return { q: `Solve ${m(`10^{x} = ${v}`)}. Round to two decimal places.`, a: m(`x = \\log ${v} \\approx ${d2(x)}`), s: [D(`x = \\log ${v}`), D(`\\approx ${d2(x)}`)], c: num(x, 0.006) }; });
add('6.4', 'm', r => { const a = r.pick([2, 3, 5]), b = r.pick([3, 4, 7]), c = r.i(1, 9), v = a * r.pick([6, 9, 10, 18]) + c, x = Math.log((v - c) / a) / Math.log(b);
  return { q: `Solve ${m(`${a}(${b})^{x} + ${c} = ${v}`)}. Round to two decimal places.`, a: m(`x \\approx ${d2(x)}`), s: [D(`${a}(${b})^{x} = ${v - c}`), D(`${b}^{x} = ${+((v - c) / a).toFixed(4)}`), D(`x = \\frac{\\log ${+((v - c) / a).toFixed(4)}}{\\log ${b}}`), D(`\\approx ${d2(x)}`)], c: num(x, 0.011) }; });
add('6.4', 'h', r => { const k = r.i(1, 3), p = 2 ** k, s = r.i(1, 3), B0 = p - s, C0 = p * s; // (2^x)^2 - (p - s)2^x - ps = 0 -> 2^x = p
  return { q: `Solve ${m(`4^{x}${sg(-B0).replace(/(\d+)$/, '$1(2^{x})')} - ${C0} = 0`.replace(' - 1(2^{x})', ' - 2^{x}').replace(' + 1(2^{x})', ' + 2^{x}').replace(' + 0(2^{x})', ''))}.`, a: m(`x = ${k}`), s: [`Let ${m('m = 2^{x}')}, so ${m('4^{x} = m^{2}')}:`, D(`m^{2}${sg(-B0).replace(/(\d+)$/, '$1m')} - ${C0} = 0`.replace(' 1m', ' m').replace(' + 0m', '')), D(`(m - ${p})(m + ${s}) = 0`), D(`2^{x} = ${p} \\text{ or } 2^{x} = -${s}`), `${m(`2^{x} > 0`)}, so reject the negative value:`, D(`x = ${k}`)], c: num(k) }; });

/* 6.5 */
add('6.5', 'e', r => { const [a, b, v] = r.pick([[50, 2, 2], [25, 4, 2], [500, 2, 3], [250, 4, 3], [20, 5, 2]]);
  return { q: `Evaluate ${m(`\\log ${a} + \\log ${b}`)}.`, a: m(String(v)), s: [D(`= \\log(${a} \\times ${b})`), D(`= \\log ${a * b}`), D(`= ${v}`)], c: num(v) }; });
add('6.5', 'm', r => { const n = r.i(2, 4), right = `${n}\\log x + \\log y - \\log z`;
  return { q: `Write ${m(`\\log\\frac{x^{${n}}y}{z}`)} as a sum or difference of logarithms.`, a: m(right), s: [D(`= \\log x^{${n}} + \\log y - \\log z`), D(`= ${right}`)], c: mc(r, right, [`\\log ${n}x + \\log y - \\log z`, `${n}\\log x \\cdot \\log y - \\log z`, `${n}\\log x - \\log y + \\log z`]) }; });
add('6.5', 'h', r => { const p = r.pick([0.356, 0.431, 0.301]), q0 = r.pick([0.565, 0.683, 0.477]), [a, b] = r.pick([[1, 2], [2, 1], [3, 1], [1, 3]]), v = a * p + b * q0, n = 2 ** a * 3 ** b;
  return { q: `If ${m(`\\log_{b} 2 = ${p}`)} and ${m(`\\log_{b} 3 = ${q0}`)}, evaluate ${m(`\\log_{b} ${n}`)}.`, a: m(String(+v.toFixed(3))), s: [D(`\\log_{b} ${n} = ${a === 1 ? '' : a}\\log_{b} 2 + ${b === 1 ? '' : b}\\log_{b} 3`), D(`= ${a}(${p}) + ${b}(${q0})`), D(`= ${+v.toFixed(3)}`)], c: num(v, 0.0006) }; });

/* 6.6 */
add('6.6', 'e', r => { const b = r.pick([2, 3, 5]), k = r.i(2, 4);
  return { q: `Solve ${m(`\\log_{${b}} x = ${k}`)}.`, a: m(`x = ${b ** k}`), s: [D(`x = ${b}^{${k}}`), D(`= ${b ** k}`)], c: num(b ** k) }; });
add('6.6', 'm', r => { const x = r.i(3, 8), a = r.i(1, 3), prod = (x + a) * (x - 2); if (prod !== 10) { const ok = [[4, 1]]; } const pair = r.pick([[4, 1, 2], [3, 2, 1], [5, 0, 3]]);
  const [xx, aa, bb] = pair, target = (xx + aa) * (xx - bb); const L = lg(target); if (Math.abs(L - Math.round(L)) > 1e-9) return null; const other = -aa + bb - xx;
  return { q: `Solve ${m(`\\log(x${sg(aa)}) + \\log(x${sg(-bb)}) = ${Math.round(L)}`.replace('(x + 0)', 'x'))}. Reject any extraneous roots.`, a: m(`x = ${xx}`), s: [D(`\\log[(x${sg(aa)})(x${sg(-bb)})] = ${Math.round(L)}`.replace('(x + 0)', 'x')), D(`(x${sg(aa)})(x${sg(-bb)}) = ${target}`.replace('(x + 0)', 'x')), D(`(x - ${xx})(x${sg(-other)}) = 0`), `${m(`x = ${other}`)} makes a logarithm undefined, so reject it.`, D(`x = ${xx}`)], c: num(xx) }; });
add('6.6', 'h', r => { const x = r.pick([6, 9, 12]), b = 3, k = x * x / (x + 6) === Math.round(x * x / (x + 6)) ? x * x / (x + 6) : null; if (!k) return null; const L = Math.log(k) / Math.log(3); if (Math.abs(L - Math.round(L)) > 1e-9) return null; const other = -(k * 6) / x;
  return { q: `Solve ${m(`2\\log_{3} x - \\log_{3}(x + 6) = ${Math.round(L)}`)}. Reject any extraneous roots.`, a: m(`x = ${x}`), s: [D(`\\log_{3}\\frac{x^{2}}{x + 6} = ${Math.round(L)}`), D(`\\frac{x^{2}}{x + 6} = ${k}`), D(`x^{2} - ${k}x - ${6 * k} = 0`), D(`(x - ${x})(x + ${-other}) = 0`), `${m(`x = ${other}`)} is negative, so reject it.`, D(`x = ${x}`)], c: num(x) }; });

/* 6.7 */
add('6.7', 'e', r => { const P0 = r.pick([20000, 50000, 80000]), d = r.pick([1, 2, 3]), t = r.i(3, 10), P = P0 * (1 - d / 100) ** t;
  return { q: `A town of ${P0} people decreases by ${d}% per year. What is the population after ${t} years?`, a: m(`\\approx ${Math.round(P)}`), s: [D(`P = ${P0}(${1 - d / 100})^{${t}}`), D(`\\approx ${Math.round(P)}`)], c: num(Math.round(P), 1.5) }; });
add('6.7', 'm', r => { const A0 = r.pick([80, 160, 320]), k = r.i(2, 3), T = r.pick([6, 12, 18, 24]), hl = T / k;
  return { q: `${A_(A0)} ${A0} mg sample decays to ${A0 / 2 ** k} mg in ${T} days. Determine the half-life.`, a: m(`${hl}\\text{ days}`), s: [D(`${A0 / 2 ** k} = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{${T}}{h}}`), D(`\\left(\\frac{1}{2}\\right)^{${k}} = \\left(\\frac{1}{2}\\right)^{\\frac{${T}}{h}}`), D(`\\frac{${T}}{h} = ${k}`), D(`h = ${hl}`)], c: num(hl) }; });
add('6.7', 'h', r => { const P0 = r.pick([5000, 8000]), P1 = P0 * r.pick([1.4, 1.6, 1.8]), y = r.pick([5, 6, 8]), g = (P1 / P0) ** (1 / y) - 1;
  return { q: `A population grew from ${P0} to ${P1} in ${y} years. Determine the annual growth rate as a percent, to two decimal places.`, a: m(`\\approx ${d2(g * 100)}\\%`), s: [D(`${P1} = ${P0}(1 + r)^{${y}}`), D(`(1 + r)^{${y}} = ${P1 / P0}`), D(`1 + r = ${P1 / P0}^{\\frac{1}{${y}}}`), D(`r \\approx ${r4(g)}`), D(`\\approx ${d2(g * 100)}\\%`)], c: num(g * 100, 0.011) }; });

/* 6.8 */
add('6.8', 'e', r => { const c = r.i(-5, 5);
  return { q: `Determine the y-intercept of ${m(`y = \\log(x + 10)${sg(c)}`)}.`, a: m(String(1 + c)), s: [D(`y = \\log 10${sg(c)}`), D(`= 1${sg(c)}`), D(`= ${1 + c}`)], c: num(1 + c) }; });
add('6.8', 'm', r => { const a = r.pick([2, 3]), d = r.nz(-5, 5), c = r.nz(-4, 4), right = `vertical stretch by a factor of ${a}, reflection in the x-axis, translation ${Math.abs(d)} ${d > 0 ? 'right' : 'left'} and ${Math.abs(c)} ${c > 0 ? 'up' : 'down'}`;
  return { q: `Describe the transformations that map ${m('y = \\log x')} onto ${m(`y = -${a}\\log(x${sg(-d)})${sg(c)}`)}.`, a: right, s: [`${m(`a = -${a}`)}: stretch by ${a} and reflect in the x-axis.`, `${m(`d = ${d}`)}, ${m(`c = ${c}`)}: translations.`], c: mc(r, right, [right.replace(' right', ' X').replace(' left', ' right').replace(' X', ' left'), right.replace(', reflection in the x-axis', ', reflection in the y-axis'), right.replace(' up', ' Y').replace(' down', ' up').replace(' Y', ' down')]) }; });
add('6.8', 'h', r => { const k = r.i(1, 6), right = `x \\in (-\\infty, -${k}) \\cup (${k}, \\infty)`;
  return { q: `State the domain of ${m(`y = \\log(x^{2} - ${k * k})`)} in interval notation.`, a: m(right), s: [D(`x^{2} - ${k * k} > 0`), D(`(x - ${k})(x + ${k}) > 0`), D(right)], c: set('Boundary values', [k, -k]) }; });

/* 8.1 */
add('8.1', 'e', r => { const k = r.nz(-8, 8), right = `translation ${Math.abs(k)} units ${k > 0 ? 'up' : 'down'}`;
  return { q: `Let ${m('f(x) = x^{2}')} and ${m(`g(x) = ${k}`)}. How is the graph of ${m('y = (f + g)(x)')} related to the graph of ${m('f')}?`, a: right, s: [D(`(f + g)(x) = x^{2}${sg(k)}`), `Adding a constant translates the graph vertically: ${right}.`], c: mc(r, right, [`translation ${Math.abs(k)} units ${k > 0 ? 'down' : 'up'}`, `translation ${Math.abs(k)} units ${k > 0 ? 'right' : 'left'}`, `vertical stretch by a factor of ${Math.abs(k)}`]) }; });
add('8.1', 'm', r => { const [p, s] = r.distinct(2, -6, 6), cs = fromRoots([p, s]).map(x => x.v), b = r.nz(-5, 5), fq = [1, cs[1] - b, cs[2] - r.i(0, 0)];
  return { q: `Let ${m(`f(x) = x^{2}${sg(cs[1] - b).replace(/(\d+)$/, '$1x')}${sg(cs[2])}`.replace(' 1x', ' x'))} and ${m(`g(x) = ${b === 1 ? '' : b === -1 ? '-' : b}x`)}. Solve ${m('(f + g)(x) = 0')}.`, a: m(`x = ${zl([p, s])}`), s: [D(`(f + g)(x) = ${fT(cs)}`), D(`= ${rootFactor(p)}${rootFactor(s)}`), D(`x = ${zl([p, s])}`)], c: set('x', [p, s]) }; });
add('8.1', 'h', r => { const a = r.pick([1, 2, 3]), v = a * Math.SQRT2;
  return { q: `${DESMOS}Let ${m(`f(x) = ${a === 1 ? '' : a}\\sin x`)} and ${m(`g(x) = ${a === 1 ? '' : a}\\cos x`)}. Graph ${m('y = (f + g)(x)')} and state its maximum value (two decimal places) and the first ${m('x')}-value where it occurs.`, a: m(`\\approx ${d2(v)} \\text{ at } x = \\frac{\\pi}{4}`), s: [`From the graph, the sum is a sinusoid with its first maximum at ${m('x = \\frac{\\pi}{4} \\approx 0.79')}.`, D(`y = ${a === 1 ? '' : a}\\left(\\frac{\\sqrt{2}}{2} + \\frac{\\sqrt{2}}{2}\\right)`), D(`= ${a === 1 ? '' : a}\\sqrt{2} \\approx ${d2(v)}`)], c: nT(['Maximum', 'x'], [v, PI / 4], 0.011) }; });

/* 8.2 */
add('8.2', 'e', r => { const pr = r.pick([['\\frac{\\pi}{2}', PI / 2, 1, '\\frac{\\pi}{2}'], ['\\frac{3\\pi}{2}', 3 * PI / 2, -1, '-\\frac{3\\pi}{2}'], ['\\pi', PI, 0, '0']]);
  return { q: `Let ${m('f(x) = x')} and ${m('g(x) = \\sin x')}. Evaluate ${m(`(fg)\\left(${pr[0]}\\right)`)}.`, a: m(pr[3]), s: [D(`(fg)\\left(${pr[0]}\\right) = ${pr[0]}\\sin ${pr[0]}`), D(`= ${pr[0]}(${pr[2]})`), D(`= ${pr[3]}`)], c: num(pr[1] * pr[2], 0.001) }; });
add('8.2', 'm', r => { const pr = r.pick([['x^{2}', 'x', 'odd'], ['x^{3}', 'x', 'even'], ['x^{2}', '\\cos x', 'even'], ['x', '\\sin x', 'even'], ['x^{3}', '\\cos x', 'odd']]);
  return { q: `Let ${m(`f(x) = ${pr[0]}`)} and ${m(`g(x) = ${pr[1]}`)}. Is ${m('y = (fg)(x)')} even, odd or neither?`, a: pr[2], s: [D(`(fg)(-x) = f(-x)g(-x)`), `Even × even and odd × odd give even; even × odd gives odd.`, `So ${m('fg')} is ${pr[2]}.`], c: mc(r, pr[2], ['even', 'odd', 'neither'].filter(o => o !== pr[2])) }; });
add('8.2', 'h', r => { const a = r.pick([40, 60, 80]), b = r.pick([2, 4]), x = a / (2 * b), R = x * (a - b * x);
  return { q: `The price of an item is ${m(`p(x) = ${a} - ${b}x`)} dollars when ${m('x')} hundred items are sold. Revenue is ${m('R(x) = x \\cdot p(x)')}. Find the number of items that maximizes revenue and the maximum revenue (in hundreds of dollars).`, a: m(`x = ${fracOf(x).tex()},\\ R = ${fracOf(R).tex()}`), s: [D(`R(x) = ${a}x - ${b}x^{2}`), 'The zeros are 0 and ' + m(`${fracOf(a / b).tex()}`) + '; the maximum is halfway between:', D(`x = ${fracOf(x).tex()}`), D(`R = ${fracOf(R).tex()}`)], c: nums(['x', 'R'], [fracOf(x), fracOf(R)]) }; });

/* 8.3 */
add('8.3', 'e', r => { const f = [r.nz(-5, 5), r.i(-9, 9)], g = [r.nz(-5, 5), r.i(-9, 9)], x0 = r.i(-3, 3), fx0 = f[0] * x0 + f[1], v = g[0] * fx0 + g[1];
  return { q: `Let ${m(`f(x) = ${lin(f[0], f[1])}`)} and ${m(`g(x) = ${lin(g[0], g[1])}`)}. Evaluate ${m(`g(f(${x0}))`)}.`, a: m(String(v)), s: [D(`f(${x0}) = ${fx0}`), D(`g(${fx0}) = ${v}`)], c: num(v) }; });
add('8.3', 'm', r => { const d = r.nz(-6, 6), right = fT([1, -2 * d, d * d]);
  return { q: `Let ${m('f(x) = x^{2}')} and ${m(`g(x) = x${sg(-d)}`)}. Determine ${m('f(g(x))')} in expanded form.`, a: m(right), s: [D(`f(g(x)) = (x${sg(-d)})^{2}`), D(`= ${right}`)], c: mc(r, right, [fT([1, 0, -d]), fT([1, 0, d * d]), fT([1, 2 * d, d * d])]) }; });
add('8.3', 'h', r => { const a = r.pick([2, 3, 4, 5]), b = r.nz(-9, 9), x0 = r.i(-5, 9);
  return { q: `Let ${m(`f(x) = ${lin(a, b)}`)}. Determine ${m('f^{-1}(x)')} and verify that ${m(`f(f^{-1}(${x0})) = ${x0}`)}.`, a: m(`f^{-1}(x) = \\frac{x${sg(-b)}}{${a}}`), s: [D(`x = ${a}y${sg(b)}`), D(`y = \\frac{x${sg(-b)}}{${a}}`), D(`f^{-1}(${x0}) = ${q(x0 - b, a).tex()}`), D(`f\\left(${q(x0 - b, a).tex()}\\right) = ${a}\\left(${q(x0 - b, a).tex()}\\right)${sg(b)}`), D(`= ${x0}`)], c: num(q(x0 - b, a)) }; });

/* 8.5 */
add('8.5', 'e', r => { const z = roots(x => x * x - 2 ** x, -3, 6, 0.0005);
  return { q: `${DESMOS}Solve ${m('x^{2} = 2^{x}')} graphically. Round to two decimal places where needed.`, a: m(`x \\approx ${z.map(d2).join(',\\ ')}`), s: [`Graph ${m('y = x^{2}')} and ${m('y = 2^{x}')}. They intersect at:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`)], c: setT('x', z, 0.011) }; });
add('8.5', 'm', r => { const k = r.pick([5, 10]), f = x => lg(x) - (1 - x / k), z = roots(f, 0.01, 20, 0.0005), tx = `x \\in (0, ${d2(z[0])})`;
  return { q: `${DESMOS}Solve ${m(`\\log x < 1 - \\frac{x}{${k}}`)} graphically. Round to two decimal places.`, a: m(tx), s: [`Graph both sides. The domain of ${m('\\log x')} is ${m('x > 0')}. They intersect at ${m(`x \\approx ${d2(z[0])}`)}.`, 'The logarithm is below the line to the left of the intersection:', D(tx)], c: num(z[0], 0.011) }; });
add('8.5', 'h', r => { const k = r.pick([2, 3]), f = x => Math.cos(x) - x / k, z = roots(f, 0, 2 * PI, 0.0005), pts = [0, ...z, 2 * PI], ivs = []; for (let i = 0; i < pts.length - 1; i++) if (f((pts[i] + pts[i + 1]) / 2) >= 0) ivs.push([pts[i], pts[i + 1]]);
  const tx = ivs.map(([a, b]) => `[${a === 0 ? '0' : d2(a)}, ${b === 2 * PI ? '2\\pi' : d2(b)}]`).join(' \\cup ');
  return { q: `${DESMOS}Solve ${m(`\\cos x \\ge \\frac{x}{${k}}`)} on ${m('x \\in [0, 2\\pi]')} (radians). Round to two decimal places.`, a: m(`x \\in ${tx}`), s: [`Graph ${m('y = \\cos x')} and ${m(`y = \\frac{x}{${k}}`)}. They intersect at ${m(`x \\approx ${z.map(d2).join(',\\ ')}`)}.`, 'The cosine is on or above the line on:', D(`x \\in ${tx}`)], c: setT('Intersections', z, 0.011) }; });

/* 8.6 */
add('8.6', 'e', r => { const a = r.pick([2, 3, 4]), c = r.nz(-5, 5);
  return { q: `Let ${m('f(x) = \\sin x')} and ${m(`g(x) = ${a}x${sg(c)}`)}. Determine ${m('y = g(f(x))')}, then state its amplitude and the equation of its axis.`, a: m(`y = ${a}\\sin x${sg(c)};\\ ${a},\\ y = ${c}`), s: [D(`g(f(x)) = ${a}\\sin x${sg(c)}`), `Amplitude ${a}; axis ${m(`y = ${c}`)}.`], c: nums(['Amplitude', 'Axis y ='], [a, c]) }; });
add('8.6', 'm', r => { const right = 'a reflection in the y-axis';
  return { q: `Let ${m('f(x) = 2^{x}')} and ${m('g(x) = -x')}. Determine ${m('f(g(x))')} and describe how its graph is related to ${m('y = 2^{x}')}.`, a: m('2^{-x}') + `; ${right}`, s: [D('f(g(x)) = 2^{-x}'), 'Replacing ' + m('x') + ' with ' + m('-x') + ' reflects the graph in the y-axis.'], c: mc(r, right, ['a reflection in the x-axis', 'a translation 1 unit left', 'a vertical compression by a factor of 2']) }; });
add('8.6', 'h', r => { const d = r.nz(-5, 5), k = r.pick([2, 5, 10]), xi = q(1, k).add(d);
  return { q: `Let ${m('f(x) = \\log x')}, ${m(`g(x) = x${sg(-d)}`)} and ${m(`h(x) = ${k}x`)}. For ${m('y = f(h(g(x)))')}, state the equation, the vertical asymptote and the x-intercept.`, a: m(`y = \\log[${k}(x${sg(-d)})];\\ x = ${d};\\ x = ${xi.tex()}`), s: [D(`h(g(x)) = ${k}(x${sg(-d)})`), D(`y = \\log[${k}(x${sg(-d)})]`), D(`\\text{VA: } x = ${d}`), D(`${k}(x${sg(-d)}) = 1`), D(`x = ${xi.tex()}`)], c: nums(['VA x =', 'x-intercept'], [d, xi]) }; });

/* 8.7 */
add('8.7', 'e', r => { const right = 'y = 10(0.8)^{t}\\cos(\\pi t)';
  return { q: 'Which function best models a spring whose bounces get smaller over time?', a: m(right), s: ['An exponential decay factor times a sinusoid gives oscillations whose size shrinks.'], c: mc(r, right, ['y = 10\\cos(\\pi t)', 'y = 10(0.8)^{t}', 'y = 10 + 0.8\\cos(\\pi t)']) }; });
add('8.7', 'm', r => { const pr = r.pick([['x^{2}', 'x^{3}', 'even'], ['x^{3}', 'x^{3}', 'odd'], ['\\cos x', 'x^{3}', 'even'], ['\\sin x', 'x^{3}', 'odd']]);
  return { q: `${m(`f(x) = ${pr[0]}`)} and ${m(`g(x) = ${pr[1]}`)}. Is ${m('y = f(g(x))')} even, odd or neither?`, a: pr[2], s: [D(`f(g(-x)) = f(-g(x))`), pr[2] === 'even' ? `Since ${m('f')} is even, ${m('f(-g(x)) = f(g(x))')}: even.` : `Since ${m('f')} is odd, ${m('f(-g(x)) = -f(g(x))')}: odd.`], c: mc(r, pr[2], ['even', 'odd', 'neither'].filter(o => o !== pr[2])) }; });
add('8.7', 'h', r => { const A = r.pick([10, 20]), k = r.pick([0.8, 0.9]), L = r.pick([1, 2, 3]), t = Math.log(L / A) / Math.log(k);
  return { q: `${DESMOS}A spring's motion is ${m(`y = ${A}(${k})^{t}\\cos(\\pi t)`)} centimetres. When does the maximum displacement ${m(`${A}(${k})^{t}`)} first fall below ${L} cm? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ s}`), s: [D(`${A}(${k})^{t} = ${L}`), `Graph ${m(`y = ${A}(${k})^{x}`)} and ${m(`y = ${L}`)}; the intersection is:`, D(`t \\approx ${d2(t)}`)], c: num(t, 0.011) }; });

/* Applications 4.A 5.A 6.A 8.A */
add('4.A', 'e', r => { const R0 = r.pick([5, 8, 10]), t = r.pick([3, 4, 6]), a = R0 * PI / t;
  return { q: `A tooth on the edge of a gear of radius ${R0} cm turns through ${m(`\\frac{\\pi}{${t}}`)}. How far does it travel? Give an exact answer and a decimal to two decimal places.`, a: m(`${piT(q(R0, t))} \\approx ${d2(a)}\\text{ cm}`), s: [D('a = r\\theta'), D(`= ${R0}\\left(\\frac{\\pi}{${t}}\\right)`), D(`= ${piT(q(R0, t))}`), D(`\\approx ${d2(a)}\\text{ cm}`)], c: num(a, 0.011) }; });
add('4.A', 'm', r => { const L = r.pick([4, 8, 12]), h = L * Math.sin(5 * PI / 12);
  return { q: `A ramp ${L} m long rises at ${m('\\frac{5\\pi}{12}')} to the ground. Use ${m('\\sin\\frac{5\\pi}{12} = \\sin\\left(\\frac{\\pi}{4} + \\frac{\\pi}{6}\\right)')} to find the exact height, then a decimal to two decimal places.`, a: m(`${L / 4 === 1 ? '' : L / 4}(\\sqrt{6} + \\sqrt{2}) \\approx ${d2(h)}\\text{ m}`), s: [D('\\sin\\frac{5\\pi}{12} = \\sin\\frac{\\pi}{4}\\cos\\frac{\\pi}{6} + \\cos\\frac{\\pi}{4}\\sin\\frac{\\pi}{6}'), D('= \\frac{\\sqrt{6} + \\sqrt{2}}{4}'), D(`h = ${L}\\left(\\frac{\\sqrt{6} + \\sqrt{2}}{4}\\right)`), D(`= ${L / 4 === 1 ? '' : L / 4}(\\sqrt{6} + \\sqrt{2})`), D(`\\approx ${d2(h)}\\text{ m}`)], c: num(h, 0.011) }; });
add('4.A', 'h', r => { const R0 = r.pick([0.2, 0.3, 0.5]), v = r.pick([2, 3, 5]), w = v / R0, rpm = w * 60 / (2 * PI);
  return { q: `A rope runs over a pulley of radius ${R0} m and moves at ${v} m/s. Determine the angular velocity of the pulley in rad/s and in rpm (two decimal places).`, a: m(`${d2(w)}\\text{ rad/s},\\ \\approx ${d2(rpm)}\\text{ rpm}`), s: [D(`\\omega = \\frac{v}{r}`), D(`= \\frac{${v}}{${R0}}`), D(`= ${d2(w)}\\text{ rad/s}`), D(`\\text{rpm} = \\frac{${d2(w)} \\times 60}{2\\pi}`), D(`\\approx ${d2(rpm)}`)], c: nT(['rad/s', 'rpm'], [w, rpm]) }; });
add('5.A', 'e', r => { const A = r.i(5, 20), T = r.pick([2, 4]);
  return { q: `A pendulum swings ${A} cm each side of rest and takes ${T} s for a full swing. It starts at its farthest right (positive) position. Write a cosine model ${m('d(t)')}.`, a: m(`d(t) = ${A}\\cos(${T === 2 ? '' : '\\frac{1}{2}'}\\pi t)`), s: [D(`a = ${A}`), D(`k = \\frac{2\\pi}{${T}}`), D(`= ${T === 2 ? '\\pi' : '\\frac{\\pi}{2}'}`), 'Start at the maximum: cosine with no shift.'], c: nums(['Amplitude', 'Period'], [A, T]) }; });
add('5.A', 'm', r => { const a = r.i(10, 20), c = a + 2, T = r.pick([30, 40, 60]), t = r.i(2, T / 2 - 2), h = t2 => -a * Math.cos(2 * PI / T * t2) + c, A = (h(t + 5) - h(t)) / 5;
  return { q: `A rider's height on a Ferris wheel is ${m(`h(t) = -${a}\\cos\\left(\\frac{\\pi}{${T / 2}}t\\right) + ${c}`)} metres. Determine the average rate of change from ${m(`t = ${t}`)} to ${m(`t = ${t + 5}`)} s, to two decimal places.`, a: m(`\\approx ${d2(A)}\\text{ m/s}`), s: [D(`h(${t + 5}) \\approx ${d2(h(t + 5))}`), D(`h(${t}) \\approx ${d2(h(t))}`), D(`\\frac{${d2(h(t + 5))} - ${d2(h(t))}}{5} \\approx ${d2(A)}`)], c: num(A, 0.011) }; });
add('5.A', 'h', r => { const a = r.pick([2.5, 3, 3.5]), c = 12.2, L = r.pick([13, 14]), f = t => a * Math.cos(2 * PI / 365 * (t - 172)) + c - L, z = roots(f, 1, 365, 0.01); if (z.length !== 2) return null;
  return { q: `${DESMOS}Daylight is ${m(`L(t) = ${a}\\cos\\left[\\frac{2\\pi}{365}(t - 172)\\right] + ${c}`)} hours on day ${m('t')}. For how many days is there more than ${L} h of daylight? Round to the nearest day.`, a: m(`\\approx ${Math.round(z[1] - z[0])}\\text{ days}`), s: [`Graph ${m('y = L(t)')} and ${m(`y = ${L}`)}:`, D(`t \\approx ${d2(z[0])},\\ ${d2(z[1])}`), D(`${d2(z[1])} - ${d2(z[0])} \\approx ${Math.round(z[1] - z[0])}`)], c: num(Math.round(z[1] - z[0]), 1.5) }; });
add('6.A', 'e', r => { const k = r.i(1, 4), L = 10 * k;
  return { q: `Sound level is ${m('L = 10\\log\\frac{I}{I_{0}}')}. A sound is ${10 ** k} times as intense as ${m('I_{0}')}. What is its level in decibels?`, a: m(`${L}\\text{ dB}`), s: [D(`L = 10\\log ${10 ** k}`), D(`= 10(${k})`), D(`= ${L}`)], c: num(L) }; });
add('6.A', 'm', r => { const A0 = r.pick([200, 400, 800]), f = r.pick([0.8, 0.6, 0.4]), T = r.i(3, 10), hl = T * Math.log(0.5) / Math.log(f);
  return { q: `${A_(A0)} ${A0} mg sample decays to ${A0 * f} mg in ${T} days. Determine the half-life, to two decimal places.`, a: m(`\\approx ${d2(hl)}\\text{ days}`), s: [D(`${f} = \\left(\\frac{1}{2}\\right)^{\\frac{${T}}{h}}`), D(`\\log ${f} = \\frac{${T}}{h}\\log 0.5`), D(`h = \\frac{${T}\\log 0.5}{\\log ${f}}`), D(`\\approx ${d2(hl)}`)], c: num(hl, 0.011) }; });
add('6.A', 'h', r => { const a = 2000, b = 3000, ra = r.pick([0.07, 0.08]), rb = r.pick([0.03, 0.04]), t = Math.log(b / a) / Math.log((1 + ra) / (1 + rb));
  return { q: `Ana invests $${a} at ${Math.round(ra * 100)}% per year and Ben invests $${b} at ${Math.round(rb * 100)}% per year, both compounded annually. When will their investments be equal? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ years}`), s: [D(`${a}(${1 + ra})^{t} = ${b}(${1 + rb})^{t}`), D(`\\left(\\frac{${1 + ra}}{${1 + rb}}\\right)^{t} = ${b / a}`), D(`t = \\frac{\\log ${b / a}}{\\log ${1 + ra} - \\log ${1 + rb}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });
add('8.A', 'e', r => { const f = r.pick([200, 300]), m0 = r.pick([8, 10, 12]), s0 = r.pick([2, 3]), n = r.i(50, 200), C = f + m0 * n + s0 * n;
  return { q: `Making ${m('n')} T-shirts costs ${m(`M(n) = ${f} + ${m0}n`)} for materials and setup, plus ${m(`S(n) = ${s0}n`)} for shipping. Write the total cost ${m('C(n) = (M + S)(n)')} and evaluate it for ${n} shirts.`, a: m(`C(n) = ${f} + ${m0 + s0}n;\\ \\$${C}`), s: [D(`C(n) = ${f} + ${m0}n + ${s0}n`), D(`= ${f} + ${m0 + s0}n`), D(`C(${n}) = ${C}`)], c: num(C) }; });
add('8.A', 'm', r => { const usd = r.i(20, 200), rate = r.pick([1.35, 1.37, 1.4]), C = usd * rate * 1.13;
  return { q: `A price in US dollars is converted by ${m(`f(x) = ${rate}x`)}, then 13% HST is added by ${m('g(x) = 1.13x')}. Determine ${m('g(f(x))')} and the final price, in Canadian dollars, of a US$${usd} item.`, a: m(`g(f(x)) = ${+(rate * 1.13).toFixed(4)}x;\\ \\$${d2(C)}`), s: [D(`g(f(x)) = 1.13(${rate}x)`), D(`= ${+(rate * 1.13).toFixed(4)}x`), D(`g(f(${usd})) \\approx ${d2(C)}`)], c: num(C, 0.011) }; });
add('8.A', 'h', r => { const a = r.pick([0.5, 1]), b = r.i(30, 50), c = r.i(5, 12), F = r.i(50, Math.floor((b - c) ** 2 / (4 * a) * 0.6)), Pf = x => b * x - a * x * x - (F + c * x), xm = (b - c) / (2 * a);
  return { q: `${DESMOS}Revenue is ${m(`R(x) = ${b}x - ${a === 1 ? '' : a}x^{2}`)} and cost is ${m(`C(x) = ${F} + ${c}x`)}, in dollars, for ${m('x')} items. Graph ${m('P(x) = R(x) - C(x)')} and find the maximum profit and the number of items. Round to two decimal places.`, a: m(`x = ${fracOf(xm).tex()},\\ \\$${d2(Pf(xm))}`), s: [D(`P(x) = -${a === 1 ? '' : a}x^{2} + ${b - c}x - ${F}`), 'The vertex of the graph is:', D(`(${d2(xm)}, ${d2(Pf(xm))})`)], c: nT(['Items', 'Max profit ($)'], [xm, Pf(xm)], 0.011) }; });
})();
