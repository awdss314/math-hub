/* MHF4U: more question types (four per level) in every lesson, units 4-8 */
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
const tchart = H.tchart;
const numsT = (labels, v, tol = 0.011) => ({ t: 'nums', labels, v, tol });
const SPEC = [0, 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22];
const RT = a => (a === null ? 'undefined' : H.radTeX(a));
const QUADN = n => { const a = ((n % 24) + 24) % 24; return a === 0 || a === 6 || a === 12 || a === 18 ? 0 : a < 6 ? 1 : a < 12 ? 2 : a < 18 ? 3 : 4; };
const piT = f => (f.n === 0 ? '0' : f.d === 1 ? `${f.n === 1 ? '' : f.n === -1 ? '-' : f.n}\\pi` : `${f.n < 0 ? '-' : ''}\\frac{${Math.abs(f.n) === 1 ? '' : Math.abs(f.n)}\\pi}{${f.d}}`);
const r4 = x => (Math.round(x * 10000) / 10000).toFixed(4);
const lg = Math.log10;

/* ---------- 4.1 Radian Measure ---------- */
add('4.1', 'e',
  r => { const rr = r.i(3, 20), th = r.pick([0.5, 1.2, 1.5, 2, 2.4, 3]), a = rr * th;
    return { q: `A circle has a radius of ${rr} cm. Determine the arc length for a central angle of ${th} radians.`, a: m(`${+a.toFixed(2)}\\text{ cm}`), s: [D('a = r\\theta'), D(`= ${rr}(${th})`), D(`= ${+a.toFixed(2)}\\text{ cm}`)], c: num(a, 0.011) }; },
  r => { const th = r.pick([0.5, 1, 1.8, 2.5, 3.2, 4]), d = th * 180 / Math.PI;
    return { q: `Convert ${th} radians to degrees. Round to one decimal place.`, a: m(`\\approx ${d.toFixed(1)}^{\\circ}`), s: [D(`${th} \\times \\frac{180^{\\circ}}{\\pi}`), D(`\\approx ${d.toFixed(1)}^{\\circ}`)], c: num(d, 0.06) }; });
add('4.1', 'm',
  r => { const k = r.pick([5, 7, 11, 13, 17, 19, 23]), d = r.pick([6, 4, 3]), n = r.pick([1, 2]), tot = q(k, d).add(2 * n * (r.i(0, 1) ? 1 : -1)), ang = q(k, d), base = ((ang.v % 2) + 2) % 2, b = fracOf(base);
    return { q: `Determine an angle in the interval ${m('[0, 2\\pi)')} that is coterminal with ${m(piT(tot))}.`, a: m(piT(b)), s: [`Add or subtract multiples of ${m('2\\pi')} until the angle is in ${m('[0, 2\\pi)')}:`, D(`${piT(tot)} ${tot.v > base ? '-' : '+'} ${Math.round(Math.abs(tot.v - base) / 2) * 2}\\pi`), D(`= ${piT(b)}`)], c: num(b.v * Math.PI, 0.011) }; },
  r => { const th = r.pick([2, 3, 4, 5, 6]), n = r.pick([2, 3, 4, 6, 10]), w = q(th, n), rpm = th / n * 60 / (2 * Math.PI);
    return { q: `A wheel turns through ${m(`${th}\\pi`)} radians in ${n} seconds. Determine its angular velocity in radians per second (exact) and in revolutions per minute.`, a: m(`${piT(w)}\\text{ rad/s},\\ ${+(th * 60 / (2 * n)).toFixed(2)}\\text{ rpm}`), s: [D(`\\omega = \\frac{${th}\\pi}{${n}}`), D(`= ${piT(w)}\\text{ rad/s}`), `Each revolution is ${m('2\\pi')} radians:`, D(`${piT(w)} \\times 60 \\div 2\\pi = ${+(th * 60 / (2 * n)).toFixed(2)}\\text{ rpm}`)], c: num(+(th * 60 / (2 * n)).toFixed(2), 0.011) }; });
add('4.1', 'h',
  r => { const rr = r.pick([30, 32, 35, 40]), N = r.pick([500, 600, 750, 800]), v = 2 * Math.PI * rr * N * 60 / 100000;
    return { q: `A car tire has a radius of ${rr} cm and turns at ${N} revolutions per minute. Determine the speed of the car in kilometres per hour, to one decimal place.`, a: m(`\\approx ${v.toFixed(1)}\\text{ km/h}`), s: [D(`\\omega = ${N} \\times 2\\pi`), D(`= ${2 * N}\\pi\\text{ rad/min}`), D(`v = r\\omega`), D(`= ${rr}(${2 * N}\\pi)`), D(`\\approx ${(rr * 2 * N * Math.PI).toFixed(1)}\\text{ cm/min}`), D(`\\times 60 \\div 100\\,000 \\approx ${v.toFixed(1)}\\text{ km/h}`)], c: num(v, 0.11) }; },
  r => { const R0 = r.pick([6370, 6400]), lat = r.pick([0]), w = Math.PI / 12, v = R0 * w;
    return { q: `Earth turns once every 24 h. Determine its angular velocity in radians per hour (exact), and the speed of a point on the equator, where the radius is about ${R0} km. Round to the nearest km/h.`, a: m(`\\frac{\\pi}{12}\\text{ rad/h},\\ \\approx ${Math.round(v)}\\text{ km/h}`), s: [D('\\omega = \\frac{2\\pi}{24}'), D('= \\frac{\\pi}{12}\\text{ rad/h}'), D('v = r\\omega'), D(`= ${R0}\\left(\\frac{\\pi}{12}\\right)`), D(`\\approx ${Math.round(v)}\\text{ km/h}`)], c: num(Math.round(v), 1.5) }; });

/* ---------- 4.2 Trig Ratios and Special Angles ---------- */
add('4.2', 'e',
  r => { const n = r.pick(SPEC.filter(x => x)), v = H.trigAll(n).cos;
    return { q: `Use the unit circle to determine the exact value of ${m(`\\cos ${H.angTeX(n)}`)}.`, a: m(RT(v)), s: [`The terminal arm of ${m(H.angTeX(n))} is ${QUADN(n) ? `in quadrant ${['', 'I', 'II', 'III', 'IV'][QUADN(n)]}` : 'on an axis'}.`, D(`\\cos ${H.angTeX(n)} = ${RT(v)}`)], c: num(H.radV(v), 0.001) }; },
  r => { const n = r.pick([2, 3, 4, 8, 9, 10, 14, 15, 16, 20, 21, 22]), qd = QUADN(n), sgn = Math.sin(n * Math.PI / 12) > 0 ? 'positive' : 'negative', right = `Quadrant ${['', 'I', 'II', 'III', 'IV'][qd]}; ${sgn}`;
    return { q: `In which quadrant is the terminal arm of ${m(H.angTeX(n))}, and is ${m(`\\sin ${H.angTeX(n)}`)} positive or negative?`, a: right, s: [D(`${H.angTeX(n)} = ${n * 15}^{\\circ}`), `The terminal arm is in quadrant ${['', 'I', 'II', 'III', 'IV'][qd]}, where sine is ${sgn}.`], c: mc(r, right, [1, 2, 3, 4].filter(x => x !== qd).map(x => `Quadrant ${['', 'I', 'II', 'III', 'IV'][x]}; ${[1, 2].includes(x) ? 'positive' : 'negative'}`)) }; });
add('4.2', 'm',
  r => { const fn = r.pick(['sec', 'cot']), n = r.pick(SPEC.filter(x => H.trigAll(x)[fn] !== null)), v = H.trigAll(n)[fn];
    return { q: `Determine the exact value of ${m(`\\${fn} ${H.angTeX(n)}`)}.`, a: m(RT(v)), s: [D(`\\${fn} ${H.angTeX(n)} = \\frac{1}{\\${fn === 'sec' ? 'cos' : 'tan'} ${H.angTeX(n)}}`), D(`= \\frac{1}{${RT(H.trigAll(n)[fn === 'sec' ? 'cos' : 'tan'])}}`), D(`= ${RT(v)}`)], c: num(H.radV(v), 0.001) }; },
  r => { const a = r.pick(SPEC), b = r.pick([0, 4, 8, 12, 16, 20]), s2 = H.trigAll(a).sin, c = H.trigAll(b).cos, sq = s2.c.mul(s2.c).mul(s2.s), tot = sq.add(c.c);
    return { q: `Determine the exact value of ${m(`\\sin^{2}${H.angTeX(a)} + \\cos ${H.angTeX(b)}`)}.`, a: m(tot.tex()), s: [D(`\\sin ${H.angTeX(a)} = ${RT(s2)}`), D(`\\cos ${H.angTeX(b)} = ${RT(c)}`), D(`\\left(${RT(s2)}\\right)^{2} + ${c.c.v < 0 ? `\\left(${c.c.tex()}\\right)` : c.c.tex()}`), D(`= ${sq.tex()} + ${c.c.v < 0 ? `\\left(${c.c.tex()}\\right)` : c.c.tex()}`), D(`= ${tot.tex()}`)], c: num(tot) }; });
add('4.2', 'h',
  r => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), qd = r.pick([2, 3, 4]), X = qd === 2 || qd === 3 ? -b : b, Y = qd === 3 || qd === 4 ? -a : a, tn = q(Y, X), sn = q(Y, c), cs = q(X, c);
    return { q: `Given ${m(`\\tan\\theta = ${tn.tex()}`)} and the terminal arm of ${m('\\theta')} is in quadrant ${['', 'I', 'II', 'III', 'IV'][qd]}, determine the exact values of ${m('\\sin\\theta')} and ${m('\\cos\\theta')}.`, a: m(`\\sin\\theta = ${sn.tex()},\\ \\cos\\theta = ${cs.tex()}`), s: [`In quadrant ${['', 'I', 'II', 'III', 'IV'][qd]}: ${m(`x = ${X}`)}, ${m(`y = ${Y}`)}.`, D(`r = \\sqrt{(${X})^{2} + (${Y})^{2}}`), D(`= ${c}`), D(`\\sin\\theta = ${sn.tex()}`), D(`\\cos\\theta = ${cs.tex()}`)], c: nums(['sin θ', 'cos θ'], [sn, cs]) }; },
  r => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [9, 12, 15]]), X = r.pick([a, -a]), Y = r.pick([b, -b]);
    return { q: `The point ${m(`P(${X}, ${Y})`)} is on the terminal arm of angle ${m('\\theta')}. Determine ${m('r')} and the exact values of the three primary trigonometric ratios.`, a: m(`r = ${c},\\ \\sin\\theta = ${q(Y, c).tex()},\\ \\cos\\theta = ${q(X, c).tex()},\\ \\tan\\theta = ${q(Y, X).tex()}`), s: [D(`r = \\sqrt{(${X})^{2} + (${Y})^{2}}`), D(`= ${c}`), D(`\\sin\\theta = ${q(Y, c).tex()}`), D(`\\cos\\theta = ${q(X, c).tex()}`), D(`\\tan\\theta = ${q(Y, X).tex()}`)], c: nums(['r', 'sin θ', 'cos θ', 'tan θ'], [c, q(Y, c), q(X, c), q(Y, X)]) }; });

/* ---------- 4.3 Equivalent Trigonometric Expressions ---------- */
const EQV = [['\\sin\\left(\\frac{\\pi}{2} - x\\right)', '\\cos x'], ['\\cos\\left(\\frac{\\pi}{2} - x\\right)', '\\sin x'], ['\\sin(\\pi - x)', '\\sin x'], ['\\cos(\\pi - x)', '-\\cos x'], ['\\sin(-x)', '-\\sin x'], ['\\cos(-x)', '\\cos x'], ['\\sin(\\pi + x)', '-\\sin x'], ['\\cos(2\\pi - x)', '\\cos x'], ['\\sin\\left(\\frac{\\pi}{2} + x\\right)', '\\cos x'], ['\\cos\\left(\\frac{\\pi}{2} + x\\right)', '-\\sin x'], ['\\tan(\\pi - x)', '-\\tan x'], ['\\sin(2\\pi - x)', '-\\sin x']];
const EQA = ['\\sin x', '-\\sin x', '\\cos x', '-\\cos x', '\\tan x', '-\\tan x'];
add('4.3', 'e',
  r => { const [e, a] = r.pick(EQV);
    return { q: `Which expression is equivalent to ${m(e)}?`, a: m(a), s: [`Use the unit circle (or a transformation of the graph):`, D(`${e} = ${a}`)], c: mc(r, a, r.shuffle(EQA.filter(o => o !== a)).slice(0, 3)) }; },
  r => { const k = r.pick([2, 3, 4]), d = 12 / k * 0 + r.pick([5, 8, 10]), base = q(1, d), comp = q(d - 2, 2 * d), v = Math.sin(Math.PI / d);
    return { q: `Given ${m(`\\sin\\frac{\\pi}{${d}} \\approx ${r4(v)}`)}, use a cofunction identity to determine ${m(`\\cos ${comp.tex()}\\pi`)}.`.replace(`\\cos ${comp.tex()}\\pi`, `\\cos\\frac{${comp.n === 1 ? '' : comp.n}\\pi}{${comp.d}}`), a: m(`\\approx ${r4(v)}`), s: [D(`\\frac{\\pi}{2} - \\frac{\\pi}{${d}} = \\frac{${comp.n === 1 ? '' : comp.n}\\pi}{${comp.d}}`), D(`\\cos\\left(\\frac{\\pi}{2} - x\\right) = \\sin x`), D(`\\cos\\frac{${comp.n === 1 ? '' : comp.n}\\pi}{${comp.d}} = \\sin\\frac{\\pi}{${d}}`), D(`\\approx ${r4(v)}`)], c: num(v, 0.0006) }; });
add('4.3', 'm',
  r => { const d = r.pick([5, 7, 9, 10]), n = r.pick([1, 2].filter(t => 2 * t < d)), comp = q(d - 2 * n, 2 * d), right = `\\cos\\frac{${comp.n === 1 ? '' : comp.n}\\pi}{${comp.d}}`;
    return { q: `Which expression is equal to ${m(`\\sin\\frac{${n === 1 ? '' : n}\\pi}{${d}}`)}?`, a: m(right), s: [`Use ${m('\\sin x = \\cos\\left(\\frac{\\pi}{2} - x\\right)')}:`, D(`\\frac{\\pi}{2} - \\frac{${n === 1 ? '' : n}\\pi}{${d}} = \\frac{${comp.n === 1 ? '' : comp.n}\\pi}{${comp.d}}`), D(right)], c: mc(r, right, [right.replace('\\cos', '\\sin'), `\\cos\\frac{${n === 1 ? '' : n}\\pi}{${d}}`, `-${right}`]) }; },
  r => { const pr = r.pick([['\\sin(\\pi - x) + \\sin(\\pi + x)', '0', ['\\sin x', '-\\sin x + \\sin x', '0']], ['\\cos(\\pi - x) + \\cos(-x)', '0', ['-\\cos x + \\cos x', '0']], ['\\sin\\left(\\frac{\\pi}{2} - x\\right) + \\cos(\\pi + x)', '0', ['\\cos x + (-\\cos x)', '0']], ['\\cos(2\\pi - x) + \\cos(\\pi - x)', '0', ['\\cos x + (-\\cos x)', '0']], ['\\sin(\\pi - x) - \\cos\\left(\\frac{\\pi}{2} - x\\right)', '0', ['\\sin x - \\sin x', '0']], ['\\sin(-x) + \\sin(2\\pi - x)', '-2\\sin x', ['-\\sin x + (-\\sin x)', '-2\\sin x']]]);
    const steps = pr[0] === '\\sin(\\pi - x) + \\sin(\\pi + x)' ? ['\\sin x + (-\\sin x)', '0'] : pr[2];
    return { q: `Simplify ${m(pr[0])}.`, a: m(pr[1]), s: [D(pr[0]), ...steps.map(t => D('= ' + t))], c: mc(r, pr[1], ['2\\sin x', '2\\cos x', '-2\\cos x', '0', '-2\\sin x'].filter(o => o !== pr[1]).slice(0, 3)) }; });
add('4.3', 'h',
  r => { const a = r.pick([0.4, 0.75, 1.2, 2.5, -0.6]), v = 2 * a;
    return { q: `If ${m(`\\tan x = ${a}`)}, evaluate ${m('\\tan(\\pi + x) - \\tan(\\pi - x)')}.`, a: m(String(+v.toFixed(2))), s: [D('\\tan(\\pi + x) = \\tan x'), D('\\tan(\\pi - x) = -\\tan x'), D('\\tan x - (-\\tan x) = 2\\tan x'), D(`= 2(${a})`), D(`= ${+v.toFixed(2)}`)], c: num(v, 0.006) }; },
  r => { const k = r.pick([0.2, 0.35, 0.6, 0.8, -0.3]), v = 2 * k;
    return { q: `If ${m(`\\sin x = ${k}`)}, evaluate ${m('\\cos\\left(\\frac{3\\pi}{2} + x\\right) + \\sin(\\pi - x)')}.`, a: m(String(+v.toFixed(2))), s: [D('\\cos\\left(\\frac{3\\pi}{2} + x\\right) = \\cos\\frac{3\\pi}{2}\\cos x - \\sin\\frac{3\\pi}{2}\\sin x'), D('= (0)\\cos x - (-1)\\sin x'), D('= \\sin x'), D('\\sin(\\pi - x) = \\sin x'), D('\\sin x + \\sin x = 2\\sin x'), D(`= ${+v.toFixed(2)}`)], c: num(v, 0.006) }; });

/* ---------- 4.5 Prove Trig Identities ---------- */
const MCE = {
  e: [['\\tan x\\cos x', '\\sin x'], ['\\cot x\\sin x', '\\cos x'], ['\\frac{\\sin x}{\\tan x}', '\\cos x'], ['\\frac{1}{\\sec x}', '\\cos x'], ['\\sin^{2}x + \\cos^{2}x', '1'], ['\\frac{\\cos x}{\\cot x}', '\\sin x']],
  m: [['\\sec^{2}x - 1', '\\tan^{2}x'], ['\\csc^{2}x - 1', '\\cot^{2}x'], ['\\frac{\\sin x}{\\cos x\\tan x}', '1'], ['\\frac{1 - \\cos^{2}x}{\\sin x}', '\\sin x'], ['\\sin x\\sec x', '\\tan x'], ['\\frac{\\tan x}{\\sec x}', '\\sin x']],
  h: [['\\frac{\\sin 2x}{\\sin x}', '2\\cos x'], ['\\frac{\\cos 2x + 1}{2}', '\\cos^{2}x'], ['\\frac{1 - \\cos 2x}{2}', '\\sin^{2}x'], ['(\\sin x - \\cos x)^{2} + \\sin 2x', '1'], ['\\cos^{4}x - \\sin^{4}x', '\\cos 2x'], ['\\frac{2\\tan x}{1 + \\tan^{2}x}', '\\sin 2x']]
};
const MCA = ['\\sin x', '\\cos x', '\\tan x', '1', '\\sin^{2}x', '\\cos^{2}x', '\\tan^{2}x', '\\cot^{2}x', '2\\cos x', '\\cos 2x', '\\sin 2x'];
const mcId = lv => r => { const [e, a] = r.pick(MCE[lv]); return { q: `Which expression is equivalent to ${m(e)}?`, a: m(a), s: [`Rewrite in terms of ${m('\\sin x')} and ${m('\\cos x')} and simplify (Pythagorean, quotient, reciprocal or double angle identities):`, D(`${e} = ${a}`)], c: mc(r, a, r.shuffle(MCA.filter(o => o !== a)).slice(0, 3)) }; };
const NV = { e: [['\\tan x\\cos x', x => Math.tan(x) * Math.cos(x), '\\sin x', x => Math.sin(x)], ['\\sec x\\cos x', x => 1, '1', x => 1]], m: [['1 + \\tan^{2}x', x => 1 + Math.tan(x) ** 2, '\\sec^{2}x', x => 1 / Math.cos(x) ** 2], ['(\\sin x + \\cos x)^{2}', x => (Math.sin(x) + Math.cos(x)) ** 2, '1 + \\sin 2x', x => 1 + Math.sin(2 * x)]] };
add('4.5', 'e', mcId('e'),
  r => { const [L, f, R, g] = r.pick(NV.e), n = r.pick([2, 3, 4]), x = Math.PI / n, v = f(x);
    return { q: `Verify that ${m(`${L} = ${R}`)} is true for ${m(`x = \\frac{\\pi}{${n}}`)} by evaluating both sides. Round to four decimal places.`, a: m(`\\text{LS} = \\text{RS} \\approx ${r4(v)}`), s: [tchart([L, `\\approx ${r4(f(x))}`], [R, `\\approx ${r4(g(x))}`], '⟪\\therefore \\text{ LS} = \\text{RS}⟫ for this value (this checks, but does not prove, the identity).')], c: num(v, 0.0006) }; });
add('4.5', 'm', mcId('m'),
  r => { const [L, f, R, g] = r.pick(NV.m), n = r.pick([3, 4, 6]), x = Math.PI / n, v = f(x);
    return { q: `Verify that ${m(`${L} = ${R}`)} is true for ${m(`x = \\frac{\\pi}{${n}}`)} by evaluating both sides. Round to four decimal places.`, a: m(`\\text{LS} = \\text{RS} \\approx ${r4(v)}`), s: [tchart([L, `\\approx ${r4(f(x))}`], [R, `\\approx ${r4(g(x))}`], '⟪\\therefore \\text{ LS} = \\text{RS}⟫ for this value.')], c: num(v, 0.0006) }; });
add('4.5', 'h', mcId('h'),
  r => { const pick = r.pick([['\\sin 2x', '2\\sin x', x => Math.sin(2 * x), x => 2 * Math.sin(x)], ['\\cos 2x', '2\\cos x', x => Math.cos(2 * x), x => 2 * Math.cos(x)], ['\\sin(x + \\pi)', '\\sin x', x => -Math.sin(x), x => Math.sin(x)]]), x = Math.PI / 2, L = pick[2](x), Rv = pick[3](x), xs = '\\frac{\\pi}{2}';
    const xx = pick[0] === '\\cos 2x' ? 0 : x, xt = pick[0] === '\\cos 2x' ? '0' : xs, Lv = pick[2](xx), Rw = pick[3](xx);
    return { q: `Show that ${m(`${pick[0]} = ${pick[1]}`)} is not an identity by evaluating both sides at ${m(`x = ${xt}`)}.`, a: m(`\\text{LS} = ${Math.round(Lv)},\\ \\text{RS} = ${Math.round(Rw)}`), s: [tchart([pick[0].replace(/x/g, `(${xt})`), String(Math.round(Lv))], [pick[1].replace(/x/g, `(${xt})`), String(Math.round(Rw))], '⟪\\text{LS} \\ne \\text{RS}⟫, so the equation is not an identity.')], c: nums(['LS', 'RS'], [Math.round(Lv), Math.round(Rw)]) }; });

/* ---------- 5.1 Graphs of Sine, Cosine and Tangent ---------- */
add('5.1', 'e',
  r => { const a = r.nz(-6, 6), fn = r.pick(['sin', 'cos']);
    return { q: `State the amplitude of ${m(`y = ${cf(a)}\\${fn} x`)}.`, a: m(String(Math.abs(a))), s: [D(`\\text{amplitude} = |${a}|`), D(`= ${Math.abs(a)}`)], c: num(Math.abs(a)) }; },
  r => { const a = r.nz(-5, 5), c = r.i(-6, 6), y0 = a + c;
    return { q: `Determine the y-intercept of ${m(`y = ${cf(a)}\\cos x${sg(c)}`)}.`, a: m(String(y0)), s: [D(`y = ${cf(a)}\\cos 0${sg(c)}`), D(`= ${a}(1)${sg(c)}`), D(`= ${y0}`)], c: num(y0) }; });
add('5.1', 'm',
  r => { const a = r.nz(-5, 5), k = r.pick([2, 3, 4]), c = r.i(-5, 5), lo = c - Math.abs(a), hi = c + Math.abs(a), right = `y \\in [${lo}, ${hi}]`;
    return { q: `State the range of ${m(`y = ${cf(a)}\\sin(${k}x)${sg(c)}`)} in interval notation.`, a: m(right), s: [D(`\\text{max} = ${c} + ${Math.abs(a)}`), D(`= ${hi}`), D(`\\text{min} = ${c} - ${Math.abs(a)}`), D(`= ${lo}`), D(right)], c: nums(['Minimum', 'Maximum'], [lo, hi]) }; },
  r => { const k = r.pick([2, 3, 4]), zs = Array.from({ length: k + 1 }, (_, i) => q(i, k));
    const tex = zs.map(z => (z.n === 0 ? '0' : z.d === 1 ? `${z.n === 1 ? '' : z.n}\\pi` : `\\frac{${z.n === 1 ? '' : z.n}\\pi}{${z.d}}`)).join(',\\ ');
    return { q: `Determine the zeros of ${m(`y = \\sin(${k}x)`)} on the interval ${m('x \\in [0, \\pi]')}.`, a: m(`x = ${tex}`), s: [`${m('\\sin\\theta = 0')} when ${m('\\theta = 0, \\pi, 2\\pi, \\ldots')}`, D(`${k}x = n\\pi`), D(`x = \\frac{n\\pi}{${k}}`), D(`x = ${tex}`)], c: setT('Zeros', zs.map(z => z.v * Math.PI), 0.011) }; });
add('5.1', 'h',
  r => { const a = r.nz(-5, 5), k = r.pick([1, 2]), c = r.i(-4, 4), mx = c + Math.abs(a), xs = a > 0 ? (k === 1 ? [0, 2] : [0, 1, 2]) : (k === 1 ? [1] : [0.5, 1.5]), tex = xs.map(v => (v === 0 ? '0' : fracOf(v).d === 1 ? `${v === 1 ? '' : v}\\pi` : `\\frac{${fracOf(v).n === 1 ? '' : fracOf(v).n}\\pi}{${fracOf(v).d}}`)).join(',\\ ');
    return { q: `On the interval ${m('x \\in [0, 2\\pi]')}, state the maximum value of ${m(`y = ${cf(a)}\\cos(${k === 1 ? '' : k}x)${sg(c)}`)} and all the ${m('x')}-values where it occurs.`, a: m(`${mx} \\text{ at } x = ${tex}`), s: [a > 0 ? `The maximum occurs where ${m(`\\cos(${k === 1 ? '' : k}x) = 1`)}.` : `Since ${m(`a = ${a} < 0`)}, the maximum occurs where ${m(`\\cos(${k === 1 ? '' : k}x) = -1`)}.`, D(`y_{\\max} = ${Math.abs(a)} + ${P(c)}`), D(`= ${mx}`), D(`x = ${tex}`)], c: setT('x-values', xs.map(v => v * Math.PI), 0.011) }; },
  r => { const x1 = r.pick([0, 1, 2]), half = r.pick([1, 2, 3]), M = r.i(3, 12), mn = M - 2 * r.i(1, 4), per = 2 * half, amp = (M - mn) / 2;
    return { q: `A sinusoidal function has a maximum at ${m(`(${x1}, ${M})`)} and the next minimum at ${m(`(${x1 + half}, ${mn})`)}. Determine the amplitude, the period and the equation of the axis.`, a: m(`${amp},\\ ${per},\\ y = ${(M + mn) / 2}`), s: [D(`\\text{amplitude} = \\frac{${M} - ${P(mn)}}{2}`), D(`= ${amp}`), `From a maximum to the next minimum is half a cycle:`, D(`\\text{period} = 2(${half})`), D(`= ${per}`), D(`\\text{axis: } y = \\frac{${M} + ${P(mn)}}{2}`), D(`y = ${(M + mn) / 2}`)], c: nums(['Amplitude', 'Period', 'Axis y ='], [amp, per, (M + mn) / 2]) }; });

/* ---------- 5.2 Graphs of Reciprocal Trigonometric Functions ---------- */
add('5.2', 'e',
  r => { const n = r.pick(SPEC.filter(x => H.trigAll(x).cot !== null && x !== 6 && x !== 18)), v = H.trigAll(n).cot;
    return { q: `Determine the exact value of ${m(`\\cot ${H.angTeX(n)}`)}.`, a: m(RT(v)), s: [D(`\\cot ${H.angTeX(n)} = \\frac{\\cos ${H.angTeX(n)}}{\\sin ${H.angTeX(n)}}`), D(`= \\frac{${RT(H.trigAll(n).cos)}}{${RT(H.trigAll(n).sin)}}`), D(`= ${RT(v)}`)], c: num(H.radV(v), 0.001) }; },
  r => { const fn = r.pick(['sec', 'csc']), right = 'y \\in (-\\infty, -1] \\cup [1, \\infty)';
    return { q: `State the range of ${m(`y = \\${fn} x`)} in interval notation.`, a: m(right), s: [`${m(`\\${fn === 'sec' ? 'cos' : 'sin'} x`)} is between −1 and 1, so its reciprocal is at least 1 or at most −1.`, D(right)], c: mc(r, right, ['y \\in [-1, 1]', 'y \\in (-\\infty, \\infty)', 'y \\in (-1, 1)']) }; });
add('5.2', 'm',
  r => { const fn = r.pick(['csc', 'cot']), vals = [0, Math.PI, 2 * Math.PI];
    return { q: `On the interval ${m('x \\in [0, 2\\pi]')}, for which values of ${m('x')} is ${m(`y = \\${fn} x`)} not defined?`, a: m('x = 0,\\ \\pi,\\ 2\\pi'), s: [`${m(`\\${fn} x`)} has ${m('\\sin x')} in the denominator, which is 0 at:`, D('x = 0,\\ \\pi,\\ 2\\pi')], c: setT('x-values', vals, 0.011) }; },
  r => { const x = r.pick([0.5, 1.2, 2.1, 2.8, 4.3, 5.5]), fn = r.pick(['sec', 'csc', 'cot']), v = fn === 'sec' ? 1 / Math.cos(x) : fn === 'csc' ? 1 / Math.sin(x) : Math.cos(x) / Math.sin(x);
    return { q: `${DESMOS}Evaluate ${m(`\\${fn} ${x}`)} (radians) to four decimal places.`, a: m(`\\approx ${r4(v)}`), s: [D(`\\${fn} ${x} = \\frac{1}{\\${fn === 'sec' ? 'cos' : fn === 'csc' ? 'sin' : 'tan'} ${x}}`), D(`\\approx ${r4(v)}`)], c: num(v, 0.0006) }; });
add('5.2', 'h',
  r => { const k = r.pick([2, 3]), zs = Array.from({ length: k + 1 }, (_, i) => q(i, k)), tex = zs.map(z => (z.n === 0 ? '0' : z.d === 1 ? `${z.n === 1 ? '' : z.n}\\pi` : `\\frac{${z.n === 1 ? '' : z.n}\\pi}{${z.d}}`)).join(',\\ ');
    return { q: `State the equations of the vertical asymptotes of ${m(`y = \\csc(${k}x)`)} on the interval ${m('x \\in [0, \\pi]')}.`, a: m(`x = ${tex}`), s: [`The asymptotes are where ${m(`\\sin(${k}x) = 0`)}:`, D(`${k}x = n\\pi`), D(`x = \\frac{n\\pi}{${k}}`), D(`x = ${tex}`)], c: setT('x-values', zs.map(z => z.v * Math.PI), 0.011) }; },
  r => { const a = r.pick([1, 2, 3]), right = `\\text{local minima } (0, ${a}),\\ (2\\pi, ${a});\\ \\text{local maximum } (\\pi, ${-a})`;
    return { q: `For ${m(`y = ${cf(a)}\\sec x`)} on ${m('x \\in [0, 2\\pi]')}, state the coordinates of the local minimum and local maximum points.`, a: m(right), s: [`Where ${m('\\cos x = 1')} (at 0 and ${m('2\\pi')}), ${m(`y = ${a}`)}: these are local minima of the upward branches.`, `Where ${m('\\cos x = -1')} (at ${m('\\pi')}), ${m(`y = ${-a}`)}: a local maximum of the downward branch.`], c: numsT(['Local min y', 'Local max x', 'Local max y'], [a, Math.PI, -a], 0.01) }; });

/* ---------- 5.5 Solve Problems Using Trigonometric Models ---------- */
add('5.5', 'e',
  r => { const a = r.i(2, 15), c = a + r.i(1, 10), k = r.pick([6, 12, 15]);
    return { q: `The height, in metres, of a point on a wheel is ${m(`h(t) = ${a}\\sin\\left(\\frac{\\pi}{${k}}t\\right) + ${c}`)}, where ${m('t')} is in seconds. State the maximum and minimum heights and the time for one rotation.`, a: m(`${a + c}\\text{ m},\\ ${c - a}\\text{ m},\\ ${2 * k}\\text{ s}`), s: [D(`\\max = ${c} + ${a}`), D(`= ${a + c}`), D(`\\min = ${c} - ${a}`), D(`= ${c - a}`), D(`\\text{period} = \\frac{2\\pi}{\\frac{\\pi}{${k}}}`), D(`= ${2 * k}\\text{ s}`)], c: nums(['Max (m)', 'Min (m)', 'Period (s)'], [a + c, c - a, 2 * k]) }; },
  r => { const A = 2 / Math.PI;
    return { q: 'Determine the average rate of change of ' + m('y = \\sin x') + ' from ' + m('x = 0') + ' to ' + m('x = \\frac{\\pi}{2}') + '. Give an exact answer and a decimal to two decimal places.', a: m(`\\frac{2}{\\pi} \\approx ${d2(A)}`), s: [D('\\text{AROC} = \\frac{\\sin\\frac{\\pi}{2} - \\sin 0}{\\frac{\\pi}{2} - 0}'), D('= \\frac{1}{\\frac{\\pi}{2}}'), D('= \\frac{2}{\\pi}'), D(`\\approx ${d2(A)}`)], c: num(A, 0.006) }; });
add('5.5', 'm',
  r => { const H0 = r.i(6, 14), L = H0 - 2 * r.i(1, Math.floor((H0 - 1) / 2)), T0 = r.pick([0, 1, 2, 3]), per = 12, a = (H0 - L) / 2, c = (H0 + L) / 2;
    return { q: `At a harbour, high tide is ${H0} m at ${T0}:00 a.m. and the next low tide is ${L} m six hours later. Write a cosine model for the depth ${m('d')} in metres, ${m('t')} hours after midnight.`, a: m(`d(t) = ${a}\\cos\\left[\\frac{\\pi}{6}(t${sg(-T0)})\\right] + ${c}`), s: [D(`a = \\frac{${H0} - ${P(L)}}{2}`), D(`= ${a}`), D(`c = \\frac{${H0} + ${L}}{2}`), D(`= ${c}`), D('\\text{period} = 12'), D('k = \\frac{2\\pi}{12}'), D('= \\frac{\\pi}{6}'), `A cosine curve starts at a maximum, so ${m(`d = ${T0}`)}.`, D(`d(t) = ${a}\\cos\\left[\\frac{\\pi}{6}(t${sg(-T0)})\\right] + ${c}`)], c: nums(['a', 'c', 'Phase shift d'], [a, c, T0]) }; },
  r => { const a = r.i(10, 25), c = a + r.i(2, 5), T = r.pick([30, 40, 60]), t = r.i(3, T / 2 - 2), h = -a * Math.cos(2 * Math.PI / T * t) + c;
    return { q: `A rider boards a Ferris wheel at the bottom: ${m(`h(t) = -${a}\\cos\\left(\\frac{\\pi}{${T / 2}}t\\right) + ${c}`)}, with ${m('h')} in metres and ${m('t')} in seconds. Determine the rider's height after ${t} s, to two decimal places.`, a: m(`\\approx ${d2(h)}\\text{ m}`), s: [D(`h(${t}) = -${a}\\cos\\left(\\frac{${t}\\pi}{${T / 2}}\\right) + ${c}`), D(`\\approx ${d2(h)}\\text{ m}`)], c: num(+d2(h), 0.011) }; });
add('5.5', 'h',
  r => { const a = r.pick([2.5, 3, 3.5, 4]), c = r.pick([11.8, 12.2, 12.5]), t0 = r.pick([80, 100, 120, 250, 280]), f = t => a * Math.cos(2 * Math.PI / 365 * (t - 172)) + c, est = (f(t0 + 0.001) - f(t0)) / 0.001;
    return { q: `Daylight, in hours, is ${m(`L(t) = ${a}\\cos\\left[\\frac{2\\pi}{365}(t - 172)\\right] + ${c}`)}, where ${m('t')} is the day of the year. Estimate the instantaneous rate of change on day ${t0}, in minutes per day. Is the day length increasing or decreasing?`, a: `${m(`\\approx ${d2(est * 60)}\\text{ min/day}`)}; ${est > 0 ? 'increasing' : 'decreasing'}`, s: [D(`\\text{IROC} \\approx \\frac{L(${t0 + 0.001}) - L(${t0})}{0.001}`), D(`\\approx ${r4(est)}\\text{ h/day}`), D(`\\times 60 \\approx ${d2(est * 60)}\\text{ min/day}`), est > 0 ? 'Positive: the days are getting longer.' : 'Negative: the days are getting shorter.'], c: num(+d2(est * 60), 0.05) }; },
  r => { const a = r.pick([8, 10, 12]), T = r.pick([2, 3, 4]), lim = r.pick([5, 6]), f = t => a * Math.cos(2 * Math.PI / T * t), z = roots(t => Math.abs(f(t)) - lim, 0, T, 0.0005);
    if (z.length !== 4) return null; const first = [z[0], z[1]];
    return { q: `${DESMOS}A pendulum's horizontal displacement, in centimetres, is ${m(`d(t) = ${a}\\cos\\left(\\frac{2\\pi}{${T}}t\\right)`)}, ${m('t')} in seconds. During the first cycle, when is the pendulum within ${lim} cm of its rest position (${m(`|d(t)| < ${lim}`)})? Round to two decimal places.`, a: m(`t \\in (${d2(z[0])}, ${d2(z[1])}) \\cup (${d2(z[2])}, ${d2(z[3])})`), s: [`Graph ${m(`y = ${a}\\cos\\left(\\frac{2\\pi}{${T}}x\\right)`)}, ${m(`y = ${lim}`)} and ${m(`y = -${lim}`)} on ${m(`[0, ${T}]`)}.`, D(`t \\approx ${z.map(d2).join(',\\ ')}`), D(`t \\in (${d2(z[0])}, ${d2(z[1])}) \\cup (${d2(z[2])}, ${d2(z[3])})`)], c: setT('Endpoints', z, 0.011) }; });

/* ---------- 6.1 Logarithms ---------- */
add('6.1', 'e',
  r => { const b = r.pick([2, 3, 5, 10]), k = r.i(-3, 5);
    return { q: `Evaluate ${m(`\\log_{${b}} ${b}^{${k}}`)}.`, a: m(String(k)), s: [`${m(`\\log_{b} b^{k} = k`)}:`, D(`\\log_{${b}} ${b}^{${k}} = ${k}`)], c: num(k) }; },
  r => { const b = r.pick([2, 3, 4, 5]), k = r.i(2, 4), v = b ** k;
    return { q: `Rewrite ${m(`\\log_{${b}} ${v} = ${k}`)} in exponential form.`, a: m(`${b}^{${k}} = ${v}`), s: [`${m('\\log_{b} x = y')} means ${m('b^{y} = x')}:`, D(`${b}^{${k}} = ${v}`)], c: mc(r, `${b}^{${k}} = ${v}`, [`${k}^{${b}} = ${v}`, `${v}^{${k}} = ${b}`, `${b}^{${v}} = ${k}`].map(s0 => s0)) }; });
add('6.1', 'm',
  r => { const b = r.pick([2, 3, 4, 5]), k = r.i(1, 4), v = b ** k;
    return { q: `Evaluate ${m(`\\log_{${b}} \\frac{1}{${v}}`)}.`, a: m(String(-k)), s: [D(`\\frac{1}{${v}} = ${b}^{-${k}}`), D(`\\log_{${b}} ${b}^{-${k}} = -${k}`)], c: num(-k) }; },
  r => { const b = r.pick([2, 3, 4, 5, 10]), k = r.i(-2, 4), v = q(b ** Math.max(k, 0), b ** Math.max(-k, 0));
    return { q: `Solve ${m(`\\log_{${b}} x = ${k}`)}.`, a: m(`x = ${v.tex()}`), s: [D(`x = ${b}^{${k}}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('6.1', 'h',
  r => { const k = r.i(1, 5), b = r.pick([2, 3]), v = b ** k;
    return { q: `Evaluate ${m(`\\log_{\\frac{1}{${b}}} ${v}`)}.`, a: m(String(-k)), s: [D(`\\left(\\frac{1}{${b}}\\right)^{y} = ${v}`), D(`${b}^{-y} = ${b}^{${k}}`), D(`-y = ${k}`), D(`y = ${-k}`)], c: num(-k) }; },
  r => { const b = r.pick([2, 3, 5]), v = r.i(b ** 2 + 1, b ** 4 - 1), lo = Math.floor(Math.log(v) / Math.log(b)); if (b ** lo === v) return null; const right = `${lo} \\text{ and } ${lo + 1}`;
    return { q: `Between which two consecutive integers is ${m(`\\log_{${b}} ${v}`)}?`, a: m(right), s: [D(`${b}^{${lo}} = ${b ** lo}`), D(`${b}^{${lo + 1}} = ${b ** (lo + 1)}`), `${b ** lo} < ${v} < ${b ** (lo + 1)}, so ${m(`${lo} < \\log_{${b}} ${v} < ${lo + 1}`)}.`], c: mc(r, right, [`${lo - 1} \\text{ and } ${lo}`, `${lo + 1} \\text{ and } ${lo + 2}`, `${lo + 2} \\text{ and } ${lo + 3}`]) }; });

/* ---------- 6.2 Power Law of Logarithms ---------- */
add('6.2', 'e',
  r => { const k = r.i(2, 4), n = r.i(2, 5);
    return { q: `Evaluate ${m(`\\log ${10 ** k}^{${n}}`)}.`, a: m(String(k * n)), s: [D(`\\log ${10 ** k}^{${n}} = ${n}\\log ${10 ** k}`), D(`= ${n}(${k})`), D(`= ${k * n}`)], c: num(k * n) }; },
  r => { const v = r.i(2, 999), L = lg(v);
    return { q: `${DESMOS}Evaluate ${m(`\\log ${v}`)} to four decimal places.`, a: m(`\\approx ${r4(L)}`), s: [D(`\\log ${v} \\approx ${r4(L)}`)], c: num(L, 0.0006) }; });
add('6.2', 'm',
  r => { const b = r.pick([3, 5, 6, 7]), v = r.i(10, 200), L = Math.log(v) / Math.log(b);
    return { q: `Use the change of base formula to evaluate ${m(`\\log_{${b}} ${v}`)} to four decimal places.`, a: m(`\\approx ${r4(L)}`), s: [D(`\\log_{${b}} ${v} = \\frac{\\log ${v}}{\\log ${b}}`), D(`\\approx ${r4(L)}`)], c: num(L, 0.0006) }; },
  r => { const b = r.pick([2, 3, 5, 6]), v = r.i(7, 90), x = Math.log(v) / Math.log(b);
    return { q: `Solve ${m(`${b}^{x} = ${v}`)} using logarithms. Round to two decimal places.`, a: m(`x \\approx ${d2(x)}`), s: [D(`\\log ${b}^{x} = \\log ${v}`), D(`x\\log ${b} = \\log ${v}`), D(`x = \\frac{\\log ${v}}{\\log ${b}}`), D(`\\approx ${d2(x)}`)], c: num(x, 0.006) }; });
add('6.2', 'h',
  r => { const A0 = r.pick([100, 200, 500]), hl = r.pick([3, 5, 8, 12]), A = r.pick([10, 15, 30, 40]) * A0 / 100, t = hl * Math.log(A / A0) / Math.log(0.5);
    return { q: `A ${A0} mg sample has a half-life of ${hl} days: ${m(`A = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`)}. How long until ${A} mg remains? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ days}`), s: [D(`${A} = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`), D(`${A / A0} = 0.5^{\\frac{t}{${hl}}}`), D(`\\log ${A / A0} = \\frac{t}{${hl}}\\log 0.5`), D(`t = \\frac{${hl}\\log ${A / A0}}{\\log 0.5}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; },
  r => { const a = r.i(2, 5), g = r.pick([1.03, 1.05, 1.07, 1.1]), b = a + r.i(3, 15), t = Math.log(b / a) / Math.log(g);
    return { q: `Solve ${m(`${a}(${g})^{t} = ${b}`)}. Round to two decimal places.`, a: m(`t \\approx ${d2(t)}`), s: [D(`${g}^{t} = \\frac{${b}}{${a}}`), D(`t\\log ${g} = \\log\\frac{${b}}{${a}}`), D(`t = \\frac{\\log\\frac{${b}}{${a}}}{\\log ${g}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });

/* ---------- 6.3 Making Connections: Equivalent Forms ---------- */
const BASES = [[4, 2, 2], [8, 2, 3], [16, 2, 4], [9, 3, 2], [27, 3, 3], [25, 5, 2], [125, 5, 3]];
add('6.3', 'e',
  r => { const [B0, b, p] = r.pick(BASES), n = r.i(2, 5);
    return { q: `Write ${m(`${B0}^{${n}}`)} as a power of ${b}.`, a: m(`${b}^{${p * n}}`), s: [D(`${B0}^{${n}} = (${b}^{${p}})^{${n}}`), D(`= ${b}^{${p * n}}`)], c: num(p * n) }; },
  r => { const [B0, b, p] = r.pick(BASES), right = `${b}^{${p}x}`;
    return { q: `Write ${m(`${B0}^{x}`)} as a power of ${b}.`, a: m(right), s: [D(`${B0}^{x} = (${b}^{${p}})^{x}`), D(`= ${right}`)], c: mc(r, right, [`${b}^{x + ${p}}`, `${b}^{${p}}x`, `${p}^{${b}x}`]) }; });
add('6.3', 'm',
  r => { const [B0, b, p] = r.pick(BASES), n = r.i(2, 5), c = r.i(-3, 3), x = n * p - c;
    return { q: `Solve ${m(`${b}^{x${sg(c)}} = ${B0 ** n}`)}.`, a: m(`x = ${x}`), s: [D(`${B0 ** n} = ${b}^{${n * p}}`), D(`${b}^{x${sg(c)}} = ${b}^{${n * p}}`), D(`x${sg(c)} = ${n * p}`), D(`x = ${x}`)], c: num(x) }; },
  r => { const [B0, b, p] = r.pick(BASES.filter(t => t[2] === 3 || t[0] === 9 || t[0] === 25)), k = r.pick([2, 3]), x = q(-p, k);
    return { q: `Solve ${m(`${b}^{${k}x} = \\frac{1}{${B0}}`)}.`, a: m(`x = ${x.tex()}`), s: [D(`\\frac{1}{${B0}} = ${b}^{-${p}}`), D(`${k}x = -${p}`), D(`x = ${x.tex()}`)], c: num(x) }; });
add('6.3', 'h',
  r => { const n = r.i(2, 6), x = q(n - 1, 3), xx = q(n - 1, 3);
    return { q: `Solve ${m(`4^{x} \\times 2^{x + 1} = ${2 ** n}`)}.`, a: m(`x = ${xx.tex()}`), s: [D(`2^{2x} \\times 2^{x + 1} = 2^{${n}}`), D(`2^{3x + 1} = 2^{${n}}`), D(`3x + 1 = ${n}`), D(`x = ${xx.tex()}`)], c: num(xx) }; },
  r => { const c = r.i(1, 4), x = q(-2 * c, 1).neg ? null : null; const xs = q(-2 * c, -1); const X = -2 * c;
    return { q: `Solve ${m(`25^{x${sg(-c)}} = 125^{x}`)}.`, a: m(`x = ${X}`), s: [D(`(5^{2})^{x${sg(-c)}} = (5^{3})^{x}`), D(`5^{2x${sg(-2 * c)}} = 5^{3x}`), D(`2x${sg(-2 * c)} = 3x`), D(`x = ${X}`)], c: num(X) }; });

/* ---------- 6.4 Solving Exponential Equations ---------- */
add('6.4', 'e',
  r => { const b = r.pick([2, 3, 4]), v = r.pick([10, 12, 20, 30, 50].filter(t => Math.abs(Math.log(t) / Math.log(b) - Math.round(Math.log(t) / Math.log(b))) > 0.01)), x = Math.log(v) / Math.log(b);
    return { q: `Solve ${m(`${b}^{x} = ${v}`)}. Round to two decimal places.`, a: m(`x \\approx ${d2(x)}`), s: [D(`x\\log ${b} = \\log ${v}`), D(`x = \\frac{\\log ${v}}{\\log ${b}}`), D(`\\approx ${d2(x)}`)], c: num(x, 0.006) }; },
  r => { const P0 = r.pick([500, 1000, 2000]), g = r.pick([1.03, 1.04, 1.06]), A = P0 * r.pick([1.5, 1.6, 2, 2.5]), t = Math.log(A / P0) / Math.log(g);
    return { q: `Solve ${m(`${P0}(${g})^{t} = ${A}`)}. Round to two decimal places.`, a: m(`t \\approx ${d2(t)}`), s: [D(`${g}^{t} = ${A / P0}`), D(`t = \\frac{\\log ${A / P0}}{\\log ${g}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });
add('6.4', 'm',
  r => { const x = r.i(1, 5), k = r.pick([2, 3]), c = 1 + k * k, tot = c * 2 ** x;
    return { q: `Solve ${m(`2^{x + ${k}} + 2^{x} = ${tot}`)}.`, a: m(`x = ${x}`), s: [D(`2^{x}(2^{${k}} + 1) = ${tot}`), D(`2^{x}(${2 ** k + 1}) = ${tot}`), D(`2^{x} = ${tot / (2 ** k + 1)}`), D(`x = ${Math.log2(tot / (2 ** k + 1))}`)], c: num(Math.log2(tot / (2 ** k + 1))) }; },
  r => { const a = r.pick([3, 5, 7]), x = r.i(2, 6), b = a * 2 ** (x - 1);
    return { q: `Solve ${m(`${a}(2)^{x - 1} = ${b}`)}.`, a: m(`x = ${x}`), s: [D(`2^{x - 1} = ${b / a}`), D(`2^{x - 1} = 2^{${x - 1}}`), D(`x - 1 = ${x - 1}`), D(`x = ${x}`)], c: num(x) }; });
add('6.4', 'h',
  r => { const [p, s] = r.distinct(2, 0, 3).sort((u, v) => u - v), b = 3, A = 3 ** p + 3 ** s, C = 3 ** (p + s);
    return { q: `Solve ${m(`3^{2x} - ${A}(3^{x}) + ${C} = 0`)}.`, a: m(`x = ${p},\\ ${s}`), s: [`Let ${m('k = 3^{x}')}:`, D(`k^{2} - ${A}k + ${C} = 0`), D(`(k - ${3 ** p})(k - ${3 ** s}) = 0`), D(`3^{x} = ${3 ** p} \\text{ or } 3^{x} = ${3 ** s}`), D(`x = ${p} \\text{ or } x = ${s}`)], c: set('x', [p, s]) }; },
  r => { const a = r.pick([2, 5]), b = r.pick([3, 7]), c = r.i(1, 4), x = c * Math.log(b) / (Math.log(b) - Math.log(a));
    return { q: `Solve ${m(`${a}^{x} = ${b}^{x - ${c}}`)}. Round to two decimal places.`, a: m(`x \\approx ${d2(x)}`), s: [D(`x\\log ${a} = (x - ${c})\\log ${b}`), D(`x\\log ${a} - x\\log ${b} = -${c === 1 ? '' : c}\\log ${b}`), D(`x = \\frac{-${c === 1 ? '' : c}\\log ${b}}{\\log ${a} - \\log ${b}}`), D(`\\approx ${d2(x)}`)], c: num(x, 0.011) }; });

/* ---------- 6.5 Laws of Logarithms ---------- */
add('6.5', 'e',
  r => { const b = r.pick([2, 3, 5]), k = r.i(2, 4), c = r.pick([2, 3, 4, 6, 7].filter(t => t % b)), big = c * b ** k;
    return { q: `Evaluate ${m(`\\log_{${b}} ${big} - \\log_{${b}} ${c}`)}.`, a: m(String(k)), s: [D(`\\log_{${b}} \\frac{${big}}{${c}}`), D(`= \\log_{${b}} ${b ** k}`), D(`= ${k}`)], c: num(k) }; },
  r => { const a = r.i(2, 5), right = `\\log(x^{${a}}y)`;
    return { q: `Write ${m(`${a}\\log x + \\log y`)} as a single logarithm.`, a: m(right + ',\\ x > 0,\\ y > 0'), s: [D(`${a}\\log x = \\log x^{${a}}`), D(`\\log x^{${a}} + \\log y = ${right}`)], c: mc(r, right, [`\\log(${a}xy)`, `\\log(x^{${a}} + y)`, `${a}\\log(xy)`]) }; });
add('6.5', 'm',
  r => { const b = r.pick([2, 3]), k = r.i(2, 4), c = r.pick([5, 7, 10]), big = c * b ** k;
    return { q: `Evaluate ${m(`\\log_{${b}} ${big} - \\log_{${b}} ${c} + \\log_{${b}} ${b}`)}.`, a: m(String(k + 1)), s: [D(`\\log_{${b}} \\frac{${big} \\times ${b}}{${c}}`), D(`= \\log_{${b}} ${b ** (k + 1)}`), D(`= ${k + 1}`)], c: num(k + 1) }; },
  r => { const n = r.i(2, 4);
    return { q: `Evaluate ${m(`${n}\\log_{5} 2 + \\log_{5}\\frac{125}{${2 ** n}}`)}.`, a: m('3'), s: [D(`\\log_{5} 2^{${n}} + \\log_{5}\\frac{125}{${2 ** n}}`), D(`= \\log_{5}\\left(${2 ** n} \\times \\frac{125}{${2 ** n}}\\right)`), D('= \\log_{5} 125'), D('= 3')], c: num(3) }; });
add('6.5', 'h',
  r => { const [a, b] = r.pick([[2, 1], [1, 2], [2, 2], [3, 1], [1, 3]]), val = 2 ** a * 3 ** b, right = `${a === 1 ? '' : a}p + ${b === 1 ? '' : b}q`;
    return { q: `Given ${m('\\log 2 = p')} and ${m('\\log 3 = q')}, write ${m(`\\log ${val}`)} in terms of ${m('p')} and ${m('q')}.`, a: m(right), s: [D(`\\log ${val} = \\log(${a === 1 ? '2' : `2^{${a}}`} \\times ${b === 1 ? '3' : `3^{${b}}`})`), D(`= ${a === 1 ? '' : a}\\log 2 + ${b === 1 ? '' : b}\\log 3`), D(`= ${right}`)], c: mc(r, right, [`${b === 1 ? '' : b}p + ${a === 1 ? '' : a}q`, `${a * b === 1 ? '' : a * b}pq`, `${a + b}(p + q)`]) }; },
  r => { const k = r.i(1, 4), right = `\\log\\frac{x + ${k}}{x - ${k}}`;
    return { q: `Write ${m(`2\\log(x + ${k}) - \\log(x^{2} - ${k * k})`)} as a single logarithm and simplify. State the restriction.`, a: m(`${right},\\ x > ${k}`), s: [D(`\\log\\frac{(x + ${k})^{2}}{x^{2} - ${k * k}}`), D(`= \\log\\frac{(x + ${k})^{2}}{(x + ${k})(x - ${k})}`), D(`= ${right}`), `Each original logarithm needs a positive argument, so ${m(`x > ${k}`)}.`], c: mc(r, right, [`\\log\\frac{x - ${k}}{x + ${k}}`, `\\log(x + ${k})`, `2\\log\\frac{x + ${k}}{x - ${k}}`]) }; });

/* ---------- 6.8 Transformations of Logarithmic Functions ---------- */
add('6.8', 'e',
  r => { const d = r.nz(-8, 8), c = r.i(-5, 5);
    return { q: `State the equation of the vertical asymptote and the domain of ${m(`y = \\log(x${sg(-d)})${sg(c)}`)}.`, a: m(`x = ${d},\\ x \\in (${d}, \\infty)`), s: [D(`x${sg(-d)} > 0`), D(`x > ${d}`), `Vertical asymptote ${m(`x = ${d}`)}; domain ${m(`x \\in (${d}, \\infty)`)}.`], c: num(d) }; },
  r => { const d = r.nz(-8, 8);
    return { q: `Determine the x-intercept of ${m(`y = \\log(x${sg(-d)})`)}.`, a: m(String(d + 1)), s: [D(`\\log(x${sg(-d)}) = 0`), D(`x${sg(-d)} = 10^{0}`), D(`x${sg(-d)} = 1`), D(`x = ${d + 1}`)], c: num(d + 1) }; });
add('6.8', 'm',
  r => { const a = r.pick([2, 3, -1, -2]), d = r.nz(-5, 5), c = r.i(-4, 4), x0 = d + r.pick([1, 10, 100]), y0 = a * lg(x0 - d) + c;
    return { q: `Evaluate ${m(`y = ${cf(a)}\\log(x${sg(-d)})${sg(c)}`)} at ${m(`x = ${x0}`)}.`, a: m(String(y0)), s: [D(`y = ${cf(a)}\\log(${x0}${sg(-d)})${sg(c)}`), D(`= ${cf(a)}\\log ${x0 - d}${sg(c)}`), D(`= ${a}(${lg(x0 - d)})${sg(c)}`), D(`= ${y0}`)], c: num(y0) }; },
  r => { const a = r.pick([2, 3, -1]), k = r.pick([2, -1, 3]), d = r.nz(-5, 5), c = r.i(-4, 4), X = q(10, k).add(d), Y = a + c;
    return { q: `The point ${m('(10, 1)')} is on ${m('y = \\log x')}. Determine its image on ${m(`y = ${cf(a)}\\log[${k === -1 ? '-' : k}(x${sg(-d)})]${sg(c)}`)}.`, a: m(`\\left(${X.tex()}, ${Y}\\right)`), s: [D(`(x, y) \\to \\left(\\frac{x}{${k}}${sg(d)}, ${cf(a)}y${sg(c)}\\right)`), D(`(10, 1) \\to \\left(${X.tex()}, ${Y}\\right)`)], c: nums(['x', 'y'], [X, Y]) }; });
add('6.8', 'h',
  r => { const b = r.pick([2, 3, 5]), h = r.nz(-5, 5), k = r.nz(-5, 5), right = `f^{-1}(x) = \\log_{${b}}(x${sg(-k)})${sg(h)}`;
    return { q: `Determine the inverse of ${m(`f(x) = ${b}^{x${sg(-h)}}${sg(k)}`)}.`, a: m(right), s: [D(`x = ${b}^{y${sg(-h)}}${sg(k)}`), D(`x${sg(-k)} = ${b}^{y${sg(-h)}}`), D(`y${sg(-h)} = \\log_{${b}}(x${sg(-k)})`), D(`y = \\log_{${b}}(x${sg(-k)})${sg(h)}`)], c: mc(r, right, [`f^{-1}(x) = \\log_{${b}}(x${sg(k)})${sg(-h)}`, `f^{-1}(x) = \\log_{${b}}(x${sg(-h)})${sg(k)}`, `f^{-1}(x) = ${b}^{x${sg(h)}}${sg(-k)}`]) }; },
  r => { const a = r.pick([2, 3]), d = r.nz(-6, 6), c = a * r.i(1, 2), x = 10 ** (c / a) + d;
    return { q: `Determine the x-intercept of ${m(`y = ${a}\\log(x${sg(-d)}) - ${c}`)}.`, a: m(String(x)), s: [D(`${a}\\log(x${sg(-d)}) = ${c}`), D(`\\log(x${sg(-d)}) = ${c / a}`), D(`x${sg(-d)} = 10^{${c / a}}`), D(`x = ${x}`)], c: num(x) }; });

/* ---------- 8.1 Sums and Differences of Functions ---------- */
add('8.1', 'e',
  r => { const f = [r.nz(-4, 4), r.i(-6, 6), r.i(-9, 9)], g = [r.nz(-5, 5), r.i(-9, 9)], h = [f[0], f[1] + g[0], f[2] + g[1]];
    return { q: `Let ${m(`f(x) = ${fT(f)}`)} and ${m(`g(x) = ${fT(g)}`)}. Determine ${m('(f + g)(x)')}.`, a: m(`${fT(h)}`), s: [D(`(f + g)(x) = ${fT(f)} + (${fT(g)})`), D(`= ${fT(h)}`)], c: mc(r, fT(h), [fT([f[0], f[1] - g[0], f[2] - g[1]]), fT([f[0] + g[0], f[1], f[2] + g[1]]), fT([f[0], f[1] + g[0], f[2] - g[1]])]) }; },
  r => { const f = [r.nz(-3, 3), r.i(-6, 6), r.i(-9, 9)], g = [r.nz(-5, 5), r.i(-9, 9)], x0 = r.i(-3, 3), v = ev(f, x0) - ev(g, x0);
    return { q: `Let ${m(`f(x) = ${fT(f)}`)} and ${m(`g(x) = ${fT(g)}`)}. Evaluate ${m(`(f - g)(${x0})`)}.`, a: m(String(v)), s: [D(`f(${x0}) = ${ev(f, x0)}`), D(`g(${x0}) = ${ev(g, x0)}`), D(`(f - g)(${x0}) = ${ev(f, x0)} - ${P(ev(g, x0))}`), D(`= ${v}`)], c: num(v) }; });
add('8.1', 'm',
  r => { const xs = [-2, -1, 0, 1, 2], fv = xs.map(() => r.i(-6, 6)), gv = xs.map(() => r.i(-6, 6)), i = r.i(0, 4), j = r.i(0, 4), A = fv[i] + gv[i], Bv = fv[j] - gv[j];
    return { q: `Use the table to evaluate ${m(`(f + g)(${xs[i]})`)} and ${m(`(f - g)(${xs[j]})`)}.<table class="vt"><tr><th>${m('x')}</th>${xs.map(x => `<td>${m(String(x))}</td>`).join('')}</tr><tr><th>${m('f(x)')}</th>${fv.map(x => `<td>${m(String(x))}</td>`).join('')}</tr><tr><th>${m('g(x)')}</th>${gv.map(x => `<td>${m(String(x))}</td>`).join('')}</tr></table>`, a: m(`${A},\\ ${Bv}`), s: [D(`(f + g)(${xs[i]}) = ${fv[i]} + ${P(gv[i])}`), D(`= ${A}`), D(`(f - g)(${xs[j]}) = ${fv[j]} - ${P(gv[j])}`), D(`= ${Bv}`)], c: nums(['(f + g)', '(f − g)'], [A, Bv]) }; },
  r => { const a = r.i(-6, 2), b = r.i(a + 2, 9), right = `x \\in [${a}, ${b}]`;
    return { q: `Let ${m(`f(x) = \\sqrt{x${sg(-a)}}`)} and ${m(`g(x) = \\sqrt{${b} - x}`)}. State the domain of ${m('y = f(x) + g(x)')}.`, a: m(right), s: [D(`x${sg(-a)} \\ge 0`), D(`x \\ge ${a}`), D(`${b} - x \\ge 0`), D(`x \\le ${b}`), `The sum is defined where both are defined:`, D(right)], c: nums(['From', 'To'], [a, b]) }; });
add('8.1', 'h',
  r => { const n = r.pick([2, 3, 4, 6]), fn = r.pick(['sin', 'cos']), x = Math.PI / n, v = (fn === 'sin' ? Math.sin(x) : Math.cos(x)) + x;
    return { q: `Let ${m(`f(x) = \\${fn} x`)} and ${m('g(x) = x')}. Evaluate ${m(`(f + g)\\left(\\frac{\\pi}{${n}}\\right)`)} to two decimal places.`, a: m(`\\approx ${d2(v)}`), s: [D(`(f + g)\\left(\\frac{\\pi}{${n}}\\right) = \\${fn}\\frac{\\pi}{${n}} + \\frac{\\pi}{${n}}`), D(`\\approx ${d2(v)}`)], c: num(v, 0.006) }; },
  r => { const xs = [1, 2, 3, 4, 5], v = xs.map(x => 2 ** x - x * x);
    return { q: `Let ${m('f(x) = 2^{x}')} and ${m('g(x) = x^{2}')}. Evaluate ${m('(f - g)(x)')} for ${m('x = 1, 2, 3, 4, 5')}. For which of these values is ${m('f(x) > g(x)')}?`, a: m(`${v.join(',\\ ')};\\ x = 1,\\ 5`), s: [...xs.map((x, i) => D(`(f - g)(${x}) = ${2 ** x} - ${x * x}`) + D(`= ${v[i]}`)), `${m('f(x) > g(x)')} where the difference is positive: ${m('x = 1')} and ${m('x = 5')}.`], c: set('x-values', [1, 5]) }; });

/* ---------- 8.2 Products and Quotients of Functions ---------- */
add('8.2', 'e',
  r => { const f = [1, r.nz(-6, 6)], g = [r.pick([1, 2, 3]), r.nz(-6, 6)], h = H.mulC(f, g).map(t => t.v);
    return { q: `Let ${m(`f(x) = ${fT(f)}`)} and ${m(`g(x) = ${fT(g)}`)}. Determine ${m('(fg)(x)')} in expanded form.`, a: m(fT(h)), s: [D(`(fg)(x) = (${fT(f)})(${fT(g)})`), D(`= ${fT(h)}`)], c: mc(r, fT(h), [fT([h[0], -h[1], h[2]]), fT([h[0], h[1], -h[2]]), fT([f[0] * g[0], f[1] * g[1]])]) }; },
  r => { const p = r.nz(-6, 6), a = r.nz(-5, 5), right = `x \\in (-\\infty, ${p}) \\cup (${p}, \\infty)`;
    return { q: `Let ${m(`f(x) = ${lin(a, r.i(-9, 9))}`)} and ${m(`g(x) = x${sg(-p)}`)}. State the domain of ${m('y = \\frac{f(x)}{g(x)}')}.`, a: m(right), s: [`The denominator cannot be 0:`, D(`x${sg(-p)} \\ne 0`), D(`x \\ne ${p}`), D(right)], c: num(p) }; });
add('8.2', 'm',
  r => { const a = r.i(1, 9), b = r.i(10, 30), x0 = r.i(a, b - 1), v = Math.sqrt((x0 - a + 0) * (b - x0)) ;
    const fv = x0 + a, gv = b - x0, prod = Math.sqrt(fv * gv);
    return { q: `Let ${m(`f(x) = \\sqrt{x + ${a}}`)} and ${m(`g(x) = \\sqrt{${b} - x}`)}. Evaluate ${m(`(fg)(${x0})`)} to two decimal places.`, a: m(`\\approx ${d2(prod)}`), s: [D(`(fg)(${x0}) = \\sqrt{${x0} + ${a}}\\sqrt{${b} - ${x0}}`), D(`= \\sqrt{${fv}}\\sqrt{${gv}}`), D(`= \\sqrt{${fv * gv}}`), D(`\\approx ${d2(prod)}`)], c: num(prod, 0.006) }; },
  r => { const f = [r.nz(-3, 3), r.i(-6, 6), r.i(-9, 9)], g = [1, r.nz(-6, 6)], x0 = r.i(-3, 3); if (ev(g, x0) === 0) return null; const v = q(ev(f, x0), ev(g, x0));
    return { q: `Let ${m(`f(x) = ${fT(f)}`)} and ${m(`g(x) = ${fT(g)}`)}. Evaluate ${m(`\\left(\\frac{f}{g}\\right)(${x0})`)}.`, a: m(v.tex()), s: [D(`f(${x0}) = ${ev(f, x0)}`), D(`g(${x0}) = ${ev(g, x0)}`), D(`\\left(\\frac{f}{g}\\right)(${x0}) = \\frac{${ev(f, x0)}}{${ev(g, x0)}}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('8.2', 'h',
  r => { const [a, b] = r.distinct(2, -6, 6).sort((u, v) => u - v), den = fromRoots([a, b]).map(t => t.v), right = `x \\in (-\\infty, ${a}) \\cup (${a}, ${b}) \\cup (${b}, \\infty)`;
    return { q: `Let ${m(`f(x) = x${sg(r.nz(-9, 9))}`)} and ${m(`g(x) = ${fT(den)}`)}. State the domain of ${m('y = \\frac{f(x)}{g(x)}')} in interval notation.`, a: m(right), s: [D(`${fT(den)} = 0`), D(`${rootFactor(a)}${rootFactor(b)} = 0`), D(`x = ${a},\\ x = ${b}`), D(right)], c: set('Excluded x', [a, b]) }; },
  r => { const k = r.i(1, 7), s0 = r.pick([1, -1]), p = s0 * k, right = `y = x${sg(p)},\\ \\text{hole at } (${-p}, ${-2 * p})`;
    return { q: `Let ${m(`f(x) = x^{2} - ${k * k}`)} and ${m(`g(x) = x${sg(-p)}`)}. Simplify ${m('y = \\frac{f(x)}{g(x)}')} and state the coordinates of the hole.`, a: m(`y = x${sg(p)},\\ (${p}, ${2 * p})`), s: [D(`\\frac{x^{2} - ${k * k}}{x${sg(-p)}} = \\frac{(x - ${k})(x + ${k})}{x${sg(-p)}}`), D(`= x${sg(p)},\\ x \\ne ${p}`), D(`\\text{hole: } y = ${p}${sg(p)}`), D(`= ${2 * p}`), `The hole is at ${m(`(${p}, ${2 * p})`)}.`], c: nums(['Hole x', 'Hole y'], [p, 2 * p]) }; });

/* ---------- 8.3 Composite Functions ---------- */
add('8.3', 'e',
  r => { const f = [r.nz(-5, 5), r.i(-9, 9)], g = [r.nz(-5, 5), r.i(-9, 9)], h = [f[0] * g[0], f[0] * g[1] + f[1]];
    return { q: `Let ${m(`f(x) = ${fT(f)}`)} and ${m(`g(x) = ${fT(g)}`)}. Determine ${m('f(g(x))')}.`, a: m(fT(h)), s: [D(`f(g(x)) = ${f[0]}(${fT(g)})${sg(f[1])}`), D(`= ${fT(h)}`)], c: mc(r, fT(h), [fT([f[0] * g[0], g[0] * f[1] + g[1]]), fT([f[0] + g[0], f[1] + g[1]]), fT([f[0] * g[0], f[1] * g[1]])]) }; },
  r => { const xs = [-2, -1, 0, 1, 2], gv = xs.map(() => r.pick(xs)), fv = xs.map(() => r.i(-6, 6)), i = r.i(0, 4), mid = gv[i], v = fv[xs.indexOf(mid)];
    return { q: `Use the table to evaluate ${m(`f(g(${xs[i]}))`)}.<table class="vt"><tr><th>${m('x')}</th>${xs.map(x => `<td>${m(String(x))}</td>`).join('')}</tr><tr><th>${m('f(x)')}</th>${fv.map(x => `<td>${m(String(x))}</td>`).join('')}</tr><tr><th>${m('g(x)')}</th>${gv.map(x => `<td>${m(String(x))}</td>`).join('')}</tr></table>`, a: m(String(v)), s: [D(`g(${xs[i]}) = ${mid}`), D(`f(g(${xs[i]})) = f(${mid})`), D(`= ${v}`)], c: num(v) }; });
add('8.3', 'm',
  r => { const a = r.pick([2, 3, -2]), b = r.i(-9, 9), lo = q(-b, a), right = a > 0 ? `x \\in [${lo.tex()}, \\infty)` : `x \\in (-\\infty, ${lo.tex()}]`;
    return { q: `Let ${m('f(x) = \\sqrt{x}')} and ${m(`g(x) = ${lin(a, b)}`)}. Determine ${m('f(g(x))')} and its domain.`, a: m(`\\sqrt{${lin(a, b)}},\\ ${right}`), s: [D(`f(g(x)) = \\sqrt{${lin(a, b)}}`), D(`${lin(a, b)} \\ge 0`), D(`x ${a > 0 ? '\\ge' : '\\le'} ${lo.tex()}`), D(right)], c: num(lo) }; },
  r => { const a = r.nz(-4, 4), b = r.i(-9, 9), h = [a * a, a * b + b];
    return { q: `Let ${m(`f(x) = ${lin(a, b)}`)}. Determine ${m('f(f(x))')}.`, a: m(fT(h)), s: [D(`f(f(x)) = ${a === 1 ? '' : a === -1 ? '-' : a}(${lin(a, b)})${sg(b)}`), D(`= ${fT(h)}`)], c: mc(r, fT(h), [fT([a * a, b * b]), fT([2 * a, 2 * b]), fT([a * a, a * b])]) }; });
add('8.3', 'h',
  r => { const a = r.pick([2, 3, 5]), b = r.nz(-6, 6), n = r.pick([2, 3]), right = `f(x) = x^{${n}},\\ g(x) = ${lin(a, b)}`;
    return { q: `Determine functions ${m('f')} and ${m('g')} so that ${m(`h(x) = (${lin(a, b)})^{${n}}`)} is ${m('f(g(x))')}.`, a: m(right), s: ['The inner function is the expression inside the brackets; the outer function is what is done to it.', D(`g(x) = ${lin(a, b)}`), D(`f(x) = x^{${n}}`)], c: mc(r, right, [`f(x) = ${lin(a, b)},\\ g(x) = x^{${n}}`, `f(x) = x^{${n}},\\ g(x) = ${a}x`, `f(x) = ${a}x^{${n}},\\ g(x) = x${sg(b)}`]) }; },
  r => { const b = r.pick([2, 3]), n = r.i(2, 5), c = r.i(1, 6), v = b ** n;
    return { q: `Let ${m(`f(x) = ${b}^{x}`)} and ${m(`g(x) = \\log_{${b}}(x + ${c})`)}. Solve ${m(`f(g(x)) = ${v}`)}.`, a: m(`x = ${v - c}`), s: [D(`f(g(x)) = ${b}^{\\log_{${b}}(x + ${c})}`), D(`= x + ${c},\\ x > ${-c}`), D(`x + ${c} = ${v}`), D(`x = ${v - c}`)], c: num(v - c) }; });

/* ---------- 8.5 Solve Equations and Inequalities Graphically ---------- */
add('8.5', 'e',
  r => { const c = r.i(1, 5), z = roots(x => x ** 3 - 2 * x - c, -5, 5, 0.001);
    return { q: `${DESMOS}Solve ${m(`x^{3} = 2x + ${c}`)} graphically. Round to two decimal places.`, a: m(`x \\approx ${z.map(d2).join(',\\ ')}`), s: [`Graph ${m('y = x^{3}')} and ${m(`y = 2x + ${c}`)}. The intersections are at:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`)], c: setT('x', z, 0.011) }; },
  r => { const a = r.i(2, 6), z = roots(x => x * x - a - Math.sqrt(Math.max(x, 0)) * 0 - (x > -100 ? 0 : 0) - (x >= 0 ? x : x), -10, 10, 0.001); const f = x => x * x - x - a, zz = roots(f, -10, 10, 0.001);
    return { q: `${DESMOS}Solve ${m(`x^{2} > x + ${a}`)} graphically. Round to two decimal places.`, a: m(`x \\in (-\\infty, ${d2(zz[0])}) \\cup (${d2(zz[1])}, \\infty)`), s: [`Graph ${m('y = x^{2}')} and ${m(`y = x + ${a}`)}. They intersect at ${m(`x \\approx ${zz.map(d2).join(',\\ ')}`)}.`, 'The parabola is above the line outside the intersections:', D(`x \\in (-\\infty, ${d2(zz[0])}) \\cup (${d2(zz[1])}, \\infty)`)], c: setT('Endpoints', zz, 0.011) }; });
add('8.5', 'm',
  r => { const c = r.pick([1, 2]), z = roots(x => Math.log10(x) - x + c, 0.0001, 30, 0.0001);
    return { q: `${DESMOS}Solve ${m(`\\log x = x - ${c}`)} graphically. Round to two decimal places.`, a: m(`x \\approx ${z.map(d2).join(',\\ ')}`), s: [`Graph ${m('y = \\log x')} and ${m(`y = x - ${c}`)}. They intersect at:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`)], c: setT('x', z, 0.011) }; },
  r => { const k = r.pick([2, 3, 4]), z = roots(x => 2 ** x - k * x, -5, 10, 0.0005);
    return { q: `${DESMOS}Solve ${m(`2^{x} = ${k}x`)} graphically. Round to two decimal places.`, a: m(`x \\approx ${z.map(d2).join(',\\ ')}`), s: [`Graph ${m('y = 2^{x}')} and ${m(`y = ${k}x`)}. They intersect at:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`)], c: setT('x', z, 0.011) }; });
add('8.5', 'h',
  r => { const k = r.pick([1, 2, 0.5]), z = roots(x => Math.cos(x) - k * x * x, -4, 4, 0.0005);
    return { q: `${DESMOS}Solve ${m(`\\cos x = ${k === 1 ? '' : k}x^{2}`)} graphically (radians). Round to two decimal places.`, a: m(`x \\approx ${z.map(d2).join(',\\ ')}`), s: [`Graph ${m('y = \\cos x')} and ${m(`y = ${k === 1 ? '' : k}x^{2}`)}. They intersect at:`, D(`x \\approx ${z.map(d2).join(',\\ ')}`)], c: setT('x', z, 0.011) }; },
  r => { const c = r.pick([1, 2]), f = x => 2 * Math.sin(x) - (x - c), z = roots(f, 0, 2 * Math.PI, 0.0005), pts = [0, ...z, 2 * Math.PI], ivs = []; for (let i = 0; i < pts.length - 1; i++) if (f((pts[i] + pts[i + 1]) / 2) > 0) ivs.push([pts[i], pts[i + 1]]);
    const tx = ivs.map(([a, b]) => `${a === 0 ? '[0' : '(' + d2(a)}, ${b === 2 * Math.PI ? '2\\pi]' : d2(b) + ')'}`).join(' \\cup ');
    return { q: `${DESMOS}Solve ${m(`2\\sin x > x - ${c}`)} on ${m('x \\in [0, 2\\pi]')} (radians). Round to two decimal places.`, a: m(`x \\in ${tx}`), s: [`Graph ${m('y = 2\\sin x')} and ${m(`y = x - ${c}`)} on ${m('[0, 2\\pi]')}. They intersect at ${m(`x \\approx ${z.map(d2).join(',\\ ')}`)}.`, 'The sine curve is above the line on:', D(`x \\in ${tx}`)], c: setT('Intersection x', z, 0.011) }; });

/* ---------- 8.6 Modelling with Composite Functions / Transformations ---------- */
add('8.6', 'e',
  r => { const k = r.nz(-6, 6), right = `g(f(x)) = x^{2}${sg(-k)}`;
    return { q: `Let ${m('f(x) = x^{2}')} and ${m(`g(x) = x${sg(-k)}`)}. Determine ${m('g(f(x))')} and describe how it transforms ${m('y = x^{2}')}.`, a: m(right) + `; translation ${Math.abs(k)} ${k > 0 ? 'down' : 'up'}`, s: [D(`g(f(x)) = f(x)${sg(-k)}`), D(`= x^{2}${sg(-k)}`), `This is a vertical translation ${Math.abs(k)} ${k > 0 ? 'down' : 'up'}.`], c: mc(r, right, [`g(f(x)) = (x${sg(-k)})^{2}`, `g(f(x)) = x^{2}${sg(k)}`, `g(f(x)) = ${k}x^{2}`]) }; },
  r => { const k = r.pick([2, 3, 4]), fn = r.pick(['sin', 'cos']), per = q(2, k);
    return { q: `Let ${m(`f(x) = \\${fn} x`)} and ${m(`g(x) = ${k}x`)}. Determine ${m('f(g(x))')} and state its period.`, a: m(`\\${fn}(${k}x),\\ \\text{period } ${per.n === 1 ? '' : per.n}\\pi${per.d === 1 ? '' : ''}`).replace(`${per.n === 1 ? '' : per.n}\\pi`, per.d === 1 ? `${per.n === 1 ? '' : per.n}\\pi` : `\\frac{${per.n === 1 ? '' : per.n}\\pi}{${per.d}}`), s: [D(`f(g(x)) = \\${fn}(${k}x)`), D(`\\text{period} = \\frac{2\\pi}{${k}}`), D(`= ${per.d === 1 ? `${per.n === 1 ? '' : per.n}\\pi` : `\\frac{${per.n === 1 ? '' : per.n}\\pi}{${per.d}}`}`)], c: num(per.v * Math.PI, 0.001) }; });
add('8.6', 'm',
  r => { const a = r.pick([2, 3]), d = r.nz(-5, 5), right = `y = \\sqrt{${a}(x${sg(-d)})}`;
    return { q: `Let ${m('f(x) = \\sqrt{x}')} and ${m(`g(x) = ${a}(x${sg(-d)})`)}. Determine ${m('f(g(x))')} and its domain.`, a: m(`${right},\\ x \\in [${d}, \\infty)`), s: [D(`f(g(x)) = \\sqrt{${a}(x${sg(-d)})}`), D(`x${sg(-d)} \\ge 0`), D(`x \\ge ${d}`), D(`x \\in [${d}, \\infty)`)], c: num(d) }; },
  r => { const c = r.nz(-6, 6), k = r.pick([2, 3]);
    return { q: `Let ${m('f(x) = 2^{x}')} and ${m(`g(x) = ${k}x`)}. For ${m(`y = f(g(x))${sg(c)}`)}, state the equation of the horizontal asymptote and the y-intercept.`, a: m(`y = ${c},\\ ${1 + c}`), s: [D(`y = 2^{${k}x}${sg(c)}`), `The asymptote of ${m('y = 2^{x}')} moves ${Math.abs(c)} ${c > 0 ? 'up' : 'down'}: ${m(`y = ${c}`)}.`, D(`y(0) = 2^{0}${sg(c)}`), D(`= ${1 + c}`)], c: nums(['Asymptote y =', 'y-intercept'], [c, 1 + c]) }; });
add('8.6', 'h',
  r => { const d = r.nz(-6, 6), k = r.pick([2, 3, 10]), xi = q(1, 1).add(d), vk = q(k, 1);
    return { q: `Let ${m('f(x) = \\log x')} and ${m(`g(x) = ${k}(x${sg(-d)})`)}. For ${m('y = f(g(x))')}, state the vertical asymptote and the x-intercept.`, a: m(`x = ${d},\\ x\\text{-int } ${q(1, k).add(d).tex()}`), s: [D(`y = \\log[${k}(x${sg(-d)})]`), D(`\\text{VA: } x = ${d}`), D(`${k}(x${sg(-d)}) = 1`), D(`x = ${q(1, k).add(d).tex()}`)], c: nums(['VA x =', 'x-intercept'], [d, q(1, k).add(d)]) }; },
  r => { const a = r.pick([3, -2, 5]), k = r.pick([2, 4]), right = `y = ${cf(a)}\\sin(${k}x)`, per = q(2, k);
    return { q: `Let ${m('f(x) = \\sin x')}, ${m(`g(x) = ${k}x`)} and ${m(`h(x) = ${a}x`)}. Determine ${m('y = h(f(g(x)))')}, then state its amplitude and period.`, a: m(`${right},\\ ${Math.abs(a)},\\ ${per.d === 1 ? `${per.n === 1 ? '' : per.n}\\pi` : `\\frac{\\pi}{${per.d}}`}`), s: [D(`f(g(x)) = \\sin(${k}x)`), D(`h(f(g(x))) = ${cf(a)}\\sin(${k}x)`), D(`\\text{amplitude} = ${Math.abs(a)}`), D(`\\text{period} = \\frac{2\\pi}{${k}}`)], c: numsT(['Amplitude', 'Period'], [Math.abs(a), per.v * Math.PI], 0.001) }; });

/* ---------- 8.7 Modelling With Combinations of Functions ---------- */
const EOP = [['odd', 'odd', 'product', 'even'], ['even', 'even', 'product', 'even'], ['odd', 'even', 'product', 'odd'], ['odd', 'odd', 'sum', 'odd'], ['even', 'even', 'sum', 'even'], ['odd', 'even', 'sum', 'neither']];
add('8.7', 'e',
  r => { const [a, b, op, ans] = r.pick(EOP), ex = { odd: ['x^{3}', '\\sin x', 'x'], even: ['x^{2}', '\\cos x', 'x^{4}'] }, f = r.pick(ex[a]), g = r.pick(ex[b].filter(t => t !== f));
    return { q: `${m(`f(x) = ${f}`)} is ${a} and ${m(`g(x) = ${g}`)} is ${b}. Is ${m(op === 'sum' ? `y = ${f} + ${g}` : `y = (${f})(${g})`)} even, odd or neither?`, a: ans, s: [op === 'sum' ? `Check ${m('y(-x) = f(-x) + g(-x)')}.` : `Check ${m('y(-x) = f(-x)g(-x)')}.`, `${a} ${op === 'sum' ? '+' : '×'} ${b} gives ${ans}.`], c: mc(r, ans, ['even', 'odd', 'neither'].filter(o => o !== ans)) }; },
  r => { const p = r.pick([10, 15, 20, 25]), c = r.pick([4, 6, 8]), F = r.pick([100, 200, 300]), be = q(F, p - c);
    return { q: `A vendor sells hats for $${p} each: ${m(`R(x) = ${p}x`)}. The cost is ${m(`C(x) = ${F} + ${c}x`)}. Write the profit function and determine the break-even number of hats.`, a: m(`P(x) = ${p - c}x - ${F},\\ x = ${be.tex()}`), s: [D(`P(x) = ${p}x - (${F} + ${c}x)`), D(`= ${p - c}x - ${F}`), D(`${p - c}x - ${F} = 0`), D(`x = ${be.tex()}`), `About ${Math.ceil(be.v)} hats must be sold to break even.`], c: num(be, 0.6) }; });
add('8.7', 'm',
  r => { const fn = r.pick(['sin', 'cos']), kind = fn === 'sin' ? 'even' : 'odd';
    return { q: `Is ${m(`h(x) = x\\${fn} x`)} even, odd or neither? Show your reasoning.`, a: kind, s: [D(`h(-x) = (-x)\\${fn}(-x)`), fn === 'sin' ? D('= (-x)(-\\sin x)') : D('= (-x)(\\cos x)'), fn === 'sin' ? D('= x\\sin x') : D('= -x\\cos x'), fn === 'sin' ? D('= h(x)') : D('= -h(x)'), `The function is ${kind}.`], c: mc(r, kind, ['even', 'odd', 'neither'].filter(o => o !== kind)) }; },
  r => { const A0 = r.pick([10, 20]), k = r.pick([0.9, 0.95, 0.8]), t = r.i(2, 8), d = A0 * k ** t * Math.cos(Math.PI * t / 2 + 0) ;
    const v = A0 * k ** t;
    return { q: `A spring's maximum displacement, in centimetres, after ${m('t')} seconds is the product of ${m(`f(t) = ${A0}(${k})^{t}`)} and ${m('g(t) = \\cos(\\pi t)')}. Evaluate ${m('y = f(t)g(t)')} at ${m(`t = ${t}`)}. Round to two decimal places.`, a: m(`\\approx ${d2(v * Math.cos(Math.PI * t))}`), s: [D(`y(${t}) = ${A0}(${k})^{${t}}\\cos(${t}\\pi)`), D(`= ${A0}(${k})^{${t}}(${Math.round(Math.cos(Math.PI * t))})`), D(`\\approx ${d2(v * Math.cos(Math.PI * t))}`)], c: num(v * Math.cos(Math.PI * t), 0.006) }; });
add('8.7', 'h',
  r => { const a = r.pick([1, 2]), b = r.i(30, 60), c = r.i(5, 15), F = r.i(50, 200), Pf = x => -a * x * x + (b - c) * x - F, xm = (b - c) / (2 * a), z = roots(Pf, 0, 200, 0.001); if (z.length !== 2) return null;
    return { q: `A company's revenue is ${m(`R(x) = ${b}x - ${cf(a)}x^{2}`)} and its cost is ${m(`C(x) = ${F} + ${c}x`)}. Determine the profit function, the number of items that maximizes profit, and the break-even points to two decimal places.`, a: m(`P(x) = -${cf(a)}x^{2} + ${b - c}x - ${F};\\ x = ${fracOf(xm).tex()};\\ x \\approx ${z.map(d2).join(',\\ ')}`), s: [D(`P(x) = ${b}x - ${cf(a)}x^{2} - (${F} + ${c}x)`), D(`= -${cf(a)}x^{2} + ${b - c}x - ${F}`), D(`x = \\frac{-${b - c}}{2(-${a})}`), D(`= ${fracOf(xm).tex()}`), ...quadFormula(-a, b - c, -F).s], c: numsT(['Max at x', 'First break-even', 'Second break-even'], [xm, ...z], 0.011) }; },
  r => { const P0 = r.pick([500, 1000]), g = r.pick([0.05, 0.08]), amp = r.pick([50, 100]), t = r.i(2, 10), v = P0 * (1 + g) ** t + amp * Math.sin(Math.PI * t / 6);
    return { q: `${DESMOS}A wildlife population is modelled by ${m(`P(t) = ${P0}(${1 + g})^{t} + ${amp}\\sin\\left(\\frac{\\pi}{6}t\\right)`)}, where ${m('t')} is in months. Determine the population after ${t} months, and describe the two parts of the model.`, a: m(`\\approx ${Math.round(v)}`), s: [D(`P(${t}) = ${P0}(${1 + g})^{${t}} + ${amp}\\sin\\left(\\frac{${t}\\pi}{6}\\right)`), D(`\\approx ${Math.round(v)}`), 'The exponential part is steady growth; the sine part is a seasonal rise and fall with a period of 12 months.'], c: num(Math.round(v), 1.5) }; });

/* ---------- Applications 4.A, 5.A, 6.A, 8.A ---------- */
add('4.A', 'e',
  r => { const rr = r.pick([0.3, 0.4, 0.5, 0.6]), rpm = r.pick([200, 300, 400]), w = rpm * 2 * Math.PI / 60, v = w * rr;
    return { q: `A bicycle wheel of radius ${rr} m turns at ${rpm} revolutions per minute. Determine the angular velocity in rad/s and the speed of the bicycle in m/s, to two decimal places.`, a: m(`\\omega \\approx ${d2(w)}\\text{ rad/s},\\ v \\approx ${d2(v)}\\text{ m/s}`), s: [D(`\\omega = \\frac{${rpm} \\times 2\\pi}{60}`), D(`\\approx ${d2(w)}\\text{ rad/s}`), D(`v = r\\omega`), D(`\\approx ${d2(v)}\\text{ m/s}`)], c: numsT(['ω (rad/s)', 'v (m/s)'], [w, v], 0.011) }; },
  r => { const R0 = r.pick([20, 25, 30]), th = r.pick([2, 3, 4]), a = R0 * Math.PI / th;
    return { q: `A pendulum ${R0} cm long swings through an angle of ${m(`\\frac{\\pi}{${th}}`)}. How far does the tip travel? Give an exact answer and a decimal to one decimal place.`, a: m(`${piT(q(R0, th))} \\approx ${a.toFixed(1)}\\text{ cm}`), s: [D('a = r\\theta'), D(`= ${R0}\\left(\\frac{\\pi}{${th}}\\right)`), D(`= ${piT(q(R0, th))}`), D(`\\approx ${a.toFixed(1)}\\text{ cm}`)], c: num(a, 0.06) }; });
add('4.A', 'm',
  r => { const L = r.pick([4, 8, 12]), hx = L * Math.sin(Math.PI / 12);
    return { q: `A ladder ${L} m long makes an angle of ${m('\\frac{\\pi}{12}')} with the ground. Use ${m('\\sin\\frac{\\pi}{12} = \\sin\\left(\\frac{\\pi}{3} - \\frac{\\pi}{4}\\right)')} to determine the exact height it reaches, then a decimal to two decimal places.`, a: m(`${L / 4 === 1 ? '' : L / 4}(\\sqrt{6} - \\sqrt{2}) \\approx ${d2(hx)}\\text{ m}`), s: [D('\\sin\\frac{\\pi}{12} = \\sin\\frac{\\pi}{3}\\cos\\frac{\\pi}{4} - \\cos\\frac{\\pi}{3}\\sin\\frac{\\pi}{4}'), D('= \\frac{\\sqrt{3}}{2}\\cdot\\frac{\\sqrt{2}}{2} - \\frac{1}{2}\\cdot\\frac{\\sqrt{2}}{2}'), D('= \\frac{\\sqrt{6} - \\sqrt{2}}{4}'), D(`h = ${L}\\left(\\frac{\\sqrt{6} - \\sqrt{2}}{4}\\right)`), D(`= ${L / 4 === 1 ? '' : L / 4}(\\sqrt{6} - \\sqrt{2})`), D(`\\approx ${d2(hx)}\\text{ m}`)], c: num(hx, 0.011) }; },
  r => { const R0 = r.pick([5, 8, 10]), t = r.pick([3, 4, 5]), rpm = r.pick([2, 3, 4]), th = rpm * 2 * Math.PI * t / 60, a = R0 * th;
    return { q: `A carousel of radius ${R0} m turns at ${rpm} revolutions per minute. How far does a rider on the edge travel in ${t} seconds? Round to two decimal places.`, a: m(`\\approx ${d2(a)}\\text{ m}`), s: [D(`\\theta = ${rpm} \\times 2\\pi \\times \\frac{${t}}{60}`), D(`\\approx ${r4(th)}\\text{ rad}`), D('a = r\\theta'), D(`\\approx ${d2(a)}\\text{ m}`)], c: num(a, 0.011) }; });
add('4.A', 'h',
  r => { const [A, Bt] = r.pick([[[3, 4, 5], [5, 12, 13]], [[8, 15, 17], [3, 4, 5]], [[5, 12, 13], [8, 15, 17]]]), sa = q(A[0], A[2]), ca = q(A[1], A[2]), sb = q(Bt[0], Bt[2]), cb = q(Bt[1], Bt[2]), s = sa.mul(cb).add(ca.mul(sb));
    return { q: `Two ramps meet at a point. One rises at angle ${m('a')} with ${m(`\\sin a = ${sa.tex()}`)}, the other at angle ${m('b')} with ${m(`\\sin b = ${sb.tex()}`)}; both are acute. Determine the exact value of ${m('\\sin(a + b)')}.`, a: m(s.tex()), s: [D(`\\cos a = ${ca.tex()}`), D(`\\cos b = ${cb.tex()}`), D('\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b'), D(`= \\left(${sa.tex()}\\right)\\left(${cb.tex()}\\right) + \\left(${ca.tex()}\\right)\\left(${sb.tex()}\\right)`), D(`= ${s.tex()}`)], c: num(s) }; },
  r => { const R0 = r.pick([10, 12, 15]), k = r.pick([2, 3]), d = R0 * 2 * Math.sin(Math.PI / (2 * k)) ;
    return { q: `Two points on a circle of radius ${R0} m are separated by a central angle of ${m(`\\frac{\\pi}{${k}}`)}. Determine the arc length and the straight-line distance between the points, to two decimal places.`, a: m(`\\approx ${d2(R0 * Math.PI / k)}\\text{ m},\\ \\approx ${d2(d)}\\text{ m}`), s: [D(`a = ${R0}\\left(\\frac{\\pi}{${k}}\\right)`), D(`\\approx ${d2(R0 * Math.PI / k)}\\text{ m}`), `The chord forms an isosceles triangle; split it into two right triangles:`, D(`d = 2(${R0})\\sin\\frac{\\pi}{${2 * k}}`), D(`\\approx ${d2(d)}\\text{ m}`)], c: numsT(['Arc (m)', 'Chord (m)'], [R0 * Math.PI / k, d], 0.011) }; });
add('5.A', 'e',
  r => { const a = r.i(10, 20), c = a + r.i(1, 3), T = r.pick([20, 30, 40]);
    return { q: `A Ferris wheel has radius ${a} m, its axle is ${c} m above the ground, and one rotation takes ${T} s. A rider boards at the bottom. Write an equation for the height ${m('h(t)')} using a negative cosine.`, a: m(`h(t) = -${a}\\cos\\left(\\frac{\\pi}{${T / 2}}t\\right) + ${c}`), s: [D(`a = ${a}`), D(`c = ${c}`), D(`k = \\frac{2\\pi}{${T}}`), D(`= \\frac{\\pi}{${T / 2}}`), 'Boarding at the bottom: start at the minimum, so use a negative cosine.'], c: nums(['Amplitude', 'Axis', 'Period'], [a, c, T]) }; },
  r => { const a = r.i(2, 6), c = a + r.i(4, 8), t = r.pick([2, 3, 4, 6, 9]), d = a * Math.cos(Math.PI / 6 * t) + c;
    return { q: `The depth of water, in metres, ${m('t')} hours after midnight is ${m(`d(t) = ${a}\\cos\\left(\\frac{\\pi}{6}t\\right) + ${c}`)}. Determine the depth at ${t}:00 a.m.`, a: m(`${+d.toFixed(2)}\\text{ m}`), s: [D(`d(${t}) = ${a}\\cos\\left(\\frac{${t}\\pi}{6}\\right) + ${c}`), D(`= ${+d.toFixed(2)}\\text{ m}`)], c: num(d, 0.011) }; });
add('5.A', 'm',
  r => { const a = r.pick([3, 4, 5]), c = a + r.i(5, 10), lim = c + r.pick([1, 2]), f = t => a * Math.cos(Math.PI / 6 * t) + c, z = roots(t => f(t) - lim, 0, 12, 0.0005);
    return { q: `${DESMOS}The depth of water at a dock is ${m(`d(t) = ${a}\\cos\\left(\\frac{\\pi}{6}t\\right) + ${c}`)} metres, ${m('t')} hours after midnight. A boat needs at least ${lim} m of water. During the first 12 hours, when can it use the dock? Round to two decimal places.`, a: m(`t \\in [0, ${d2(z[0])}] \\cup [${d2(z[1])}, 12]`), s: [`Graph ${m(`y = ${a}\\cos\\left(\\frac{\\pi}{6}x\\right) + ${c}`)} and ${m(`y = ${lim}`)} on ${m('[0, 12]')}:`, D(`t \\approx ${z.map(d2).join(',\\ ')}`), D(`t \\in [0, ${d2(z[0])}] \\cup [${d2(z[1])}, 12]`)], c: setT('Intersection times', z, 0.011) }; },
  r => { const M = r.i(18, 28), mn = M - r.i(10, 20), tM = r.pick([7, 8]), a = (M - mn) / 2, c = (M + mn) / 2;
    return { q: `The average monthly high temperature in a city peaks at ${M}°C in month ${tM} (${tM === 7 ? 'July' : 'August'}) and is lowest, ${mn}°C, six months later. Write a cosine model ${m('T(t)')}, where ${m('t')} is the month number.`, a: m(`T(t) = ${a}\\cos\\left[\\frac{\\pi}{6}(t - ${tM})\\right] + ${c}`), s: [D(`a = \\frac{${M} - ${P(mn)}}{2}`), D(`= ${a}`), D(`c = \\frac{${M} + ${P(mn)}}{2}`), D(`= ${c}`), D('k = \\frac{2\\pi}{12}'), D('= \\frac{\\pi}{6}'), `The maximum is at ${m(`t = ${tM}`)}, so ${m(`d = ${tM}`)}.`], c: nums(['a', 'c', 'd'], [a, c, tM]) }; });
add('5.A', 'h',
  r => { const a = r.i(10, 20), c = a + 2, T = r.pick([30, 40, 60]), k = 2 * Math.PI / T, t0 = r.i(3, T / 2 - 3), f = t => -a * Math.cos(k * t) + c, est = (f(t0 + 0.001) - f(t0)) / 0.001;
    return { q: `A rider on a Ferris wheel has height ${m(`h(t) = -${a}\\cos\\left(\\frac{\\pi}{${T / 2}}t\\right) + ${c}`)} metres after ${m('t')} seconds. Estimate how fast the rider is rising at ${m(`t = ${t0}`)} s. Round to two decimal places.`, a: m(`\\approx ${d2(est)}\\text{ m/s}`), s: [D(`\\text{IROC} \\approx \\frac{h(${t0 + 0.001}) - h(${t0})}{0.001}`), D(`\\approx ${d2(est)}\\text{ m/s}`)], c: num(+d2(est), 0.02) }; },
  r => { const a = r.i(10, 20), c = a + 2, T = r.pick([30, 40, 60]), H0 = c + r.pick([2, 4, 6]), f = t => -a * Math.cos(2 * Math.PI / T * t) + c, z = roots(t => f(t) - H0, 0, T, 0.0005); if (z.length !== 2) return null;
    return { q: `${DESMOS}A rider's height on a Ferris wheel is ${m(`h(t) = -${a}\\cos\\left(\\frac{\\pi}{${T / 2}}t\\right) + ${c}`)} metres. During the first rotation, for how many seconds is the rider above ${H0} m? Round to two decimal places.`, a: m(`\\approx ${d2(z[1] - z[0])}\\text{ s}`), s: [`Graph ${m('y = h(x)')} and ${m(`y = ${H0}`)} on ${m(`[0, ${T}]`)}:`, D(`t \\approx ${z.map(d2).join(',\\ ')}`), D(`${d2(z[1])} - ${d2(z[0])} \\approx ${d2(z[1] - z[0])}\\text{ s}`)], c: num(z[1] - z[0], 0.02) }; });
add('6.A', 'e',
  r => { const h = r.pick([3, 4, 5, 6, 8, 10]), H0 = 10 ** -h;
    return { q: `The pH of a solution is ${m('\\text{pH} = -\\log[\\text{H}^{+}]')}. A solution has a pH of ${h}. Determine its hydrogen ion concentration.`, a: m(`10^{-${h}}\\text{ mol/L}`), s: [D(`${h} = -\\log[\\text{H}^{+}]`), D(`\\log[\\text{H}^{+}] = -${h}`), D(`[\\text{H}^{+}] = 10^{-${h}}\\text{ mol/L}`)], c: num(-h) }; },
  r => { const P0 = r.pick([1000, 1500, 3000]), rate = r.pick([3, 4, 5]), y = r.i(3, 10), A = P0 * (1 + rate / 100) ** y;
    return { q: `$${P0} is invested at ${rate}% per year, compounded annually: ${m(`A = ${P0}(${1 + rate / 100})^{t}`)}. Determine the value after ${y} years.`, a: m(`\\$${d2(A)}`), s: [D(`A = ${P0}(${1 + rate / 100})^{${y}}`), D(`\\approx ${d2(A)}`)], c: num(A, 0.011) }; });
add('6.A', 'm',
  r => { const m1 = r.pick([5.5, 6, 6.5]), m2 = m1 + r.pick([1, 2]), k = 10 ** (m2 - m1);
    return { q: `Earthquake magnitude is ${m('M = \\log\\frac{I}{I_{0}}')}. How many times as intense is a magnitude ${m2} earthquake as a magnitude ${m1} earthquake?`, a: m(String(k)), s: [D(`\\frac{I_{2}}{I_{1}} = 10^{${m2} - ${m1}}`), D(`= 10^{${m2 - m1}}`), D(`= ${k}`)], c: num(k) }; },
  r => { const P0 = r.pick([500, 1000, 2000]), g = r.pick([3, 5, 6]), dbl = r.pick([3, 4, 5, 6]), t = dbl * Math.log(g) / Math.log(2);
    return { q: `A bacteria culture of ${P0} doubles every ${dbl} hours: ${m(`N = ${P0}(2)^{\\frac{t}{${dbl}}}`)}. How long until there are ${g * P0} bacteria? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ h}`), s: [D(`${g} = 2^{\\frac{t}{${dbl}}}`), D(`\\log ${g} = \\frac{t}{${dbl}}\\log 2`), D(`t = \\frac{${dbl}\\log ${g}}{\\log 2}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });
add('6.A', 'h',
  r => { const L1 = r.pick([60, 70, 80]), L2 = L1 + r.pick([10, 20, 30]), k = 10 ** ((L2 - L1) / 10);
    return { q: `Sound level is ${m('L = 10\\log\\frac{I}{I_{0}}')}. A sound of ${L2} dB is how many times as intense as a sound of ${L1} dB?`, a: m(String(k)), s: [D(`\\frac{I_{2}}{I_{1}} = 10^{\\frac{${L2} - ${L1}}{10}}`), D(`= 10^{${(L2 - L1) / 10}}`), D(`= ${k}`)], c: num(k) }; },
  r => { const P0 = r.pick([10000, 15000, 20000]), d = r.pick([0.15, 0.2, 0.25]), target = r.pick([0.25, 0.3, 0.4]) * P0, t = Math.log(target / P0) / Math.log(1 - d);
    return { q: `A car worth $${P0} loses ${d * 100}% of its value each year. How long until it is worth $${target}? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ years}`), s: [D(`${target} = ${P0}(${1 - d})^{t}`), D(`${target / P0} = ${1 - d}^{t}`), D(`t = \\frac{\\log ${target / P0}}{\\log ${1 - d}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });
add('8.A', 'e',
  r => { const w = r.pick([15, 16, 18, 20]), h = r.pick([30, 35, 40]), hrs = r.i(10, 40), bonus = r.pick([50, 100]);
    return { q: `A worker earns $${w}/h: ${m(`E(h) = ${w}h`)}, plus a $${bonus} weekly bonus: ${m(`B(h) = ${bonus}`)}. Write ${m('(E + B)(h)')} and evaluate it for ${hrs} hours.`, a: m(`${w}h + ${bonus};\\ \\$${w * hrs + bonus}`), s: [D(`(E + B)(h) = ${w}h + ${bonus}`), D(`(E + B)(${hrs}) = ${w}(${hrs}) + ${bonus}`), D(`= ${w * hrs + bonus}`)], c: num(w * hrs + bonus) }; },
  r => { const d = r.pick([0.1, 0.15, 0.2, 0.25]), p = r.pick([40, 60, 80, 120]), tax = 0.13, v = p * (1 - d) * (1 + tax);
    return { q: `A store takes ${d * 100}% off: ${m(`f(x) = ${1 - d}x`)}, then adds 13% HST: ${m('g(x) = 1.13x')}. Determine ${m('g(f(x))')} and the final price of a $${p} item.`, a: m(`g(f(x)) = ${+(1.13 * (1 - d)).toFixed(4)}x;\\ \\$${d2(v)}`), s: [D(`g(f(x)) = 1.13(${1 - d}x)`), D(`= ${+(1.13 * (1 - d)).toFixed(4)}x`), D(`g(f(${p})) \\approx ${d2(v)}`)], c: num(v, 0.011) }; });
add('8.A', 'm',
  r => { const k = r.pick([2, 3, 5]), t = r.i(2, 6), A = Math.PI * (k * t) ** 2;
    return { q: `The radius of a circular ripple grows as ${m(`r(t) = ${k}t`)} cm, where ${m('t')} is in seconds. The area is ${m('A(r) = \\pi r^{2}')}. Determine ${m('A(r(t))')} and the area after ${t} s, to two decimal places.`, a: m(`${k * k}\\pi t^{2};\\ \\approx ${d2(A)}\\text{ cm}^{2}`), s: [D(`A(r(t)) = \\pi(${k}t)^{2}`), D(`= ${k * k}\\pi t^{2}`), D(`A(r(${t})) = ${k * k}\\pi(${t})^{2}`), D(`\\approx ${d2(A)}\\text{ cm}^{2}`)], c: num(A, 0.011) }; },
  r => { const N = r.pick([600, 800, 1000]), k = r.pick([20, 25, 40]), pm = N / (2 * k), Rm = pm * (N - k * pm);
    return { q: `A theatre sells ${m(`n(p) = ${N} - ${k}p`)} tickets at price ${m('p')} dollars. Determine ${m('R(p) = p \\cdot n(p)')}, the price that maximizes revenue and the maximum revenue.`, a: m(`R(p) = ${N}p - ${k}p^{2};\\ \\$${d2(pm)};\\ \\$${d2(Rm)}`), s: [D(`R(p) = p(${N} - ${k}p)`), D(`= ${N}p - ${k}p^{2}`), 'The zeros are 0 and ' + m(`${N / k}`) + '; the maximum is halfway between:', D(`p = ${d2(pm)}`), D(`R(${d2(pm)}) = ${d2(Rm)}`)], c: numsT(['Price ($)', 'Revenue ($)'], [pm, Rm], 0.011) }; });
add('8.A', 'h',
  r => { const F = r.pick([32]), C = r.pick([-40, 0, 20, 100]), Fv = C * 9 / 5 + 32, K = C + 273.15;
    return { q: `To convert Celsius to Fahrenheit, use ${m('F(C) = \\frac{9}{5}C + 32')}. To convert kelvin to Celsius, use ${m('C(K) = K - 273.15')}. Determine ${m('F(C(K))')} and convert ${K} K to Fahrenheit.`, a: m(`F(C(K)) = \\frac{9}{5}K - 459.67;\\ ${+Fv.toFixed(2)}^{\\circ}\\text{F}`), s: [D('F(C(K)) = \\frac{9}{5}(K - 273.15) + 32'), D('= \\frac{9}{5}K - 491.67 + 32'), D('= \\frac{9}{5}K - 459.67'), D(`F = \\frac{9}{5}(${K}) - 459.67`), D(`= ${+Fv.toFixed(2)}`)], c: num(Fv, 0.011) }; },
  r => { const a = r.pick([0.5, 1]), b = r.i(20, 40), F = r.i(100, 300), c = r.i(4, 10), Pf = x => b * x - a * x * x - F - c * x, z = roots(Pf, 0, 200, 0.001); if (z.length !== 2) return null; const xm = (b - c) / (2 * a);
    return { q: `${DESMOS}A company's revenue is ${m(`R(x) = ${b}x - ${a === 1 ? '' : a}x^{2}`)} and its cost is ${m(`C(x) = ${F} + ${c}x`)}, in dollars. Graph the profit function and state the break-even points and the maximum profit. Round to two decimal places.`, a: m(`x \\approx ${z.map(d2).join(',\\ ')};\\ \\max \\approx \\$${d2(Pf(xm))}`), s: [D(`P(x) = -${a === 1 ? '' : a}x^{2} + ${b - c}x - ${F}`), `Graph ${m('y = P(x)')} in Desmos: x-intercepts and vertex.`, D(`x \\approx ${z.map(d2).join(',\\ ')}`), D(`(${d2(xm)}, ${d2(Pf(xm))})`)], c: numsT(['First break-even', 'Second break-even', 'Max profit'], [...z, Pf(xm)], 0.011) }; });
})();
