/* MCV4U: more question types (four per level) in every lesson, units 1-5 */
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
const numsT = (labels, v, tol = 0.011) => ({ t: 'nums', labels, v, tol });
const r3 = x => fx(x, 3), r4 = x => fx(x, 4);
const piT = f => (f.n === 0 ? '0' : f.d === 1 ? `${f.n === 1 ? '' : f.n === -1 ? '-' : f.n}\\pi` : `${f.n < 0 ? '-' : ''}\\frac{${Math.abs(f.n) === 1 ? '' : Math.abs(f.n)}\\pi}{${f.d}}`);
const sqrtFrac = (num0, den) => { const [o, i] = H.sqrtS(den); return null; };
function roots(fn, lo, hi, step = 0.002) { const out = []; let a = lo, fa = fn(a); for (let x = lo + step; x <= hi + 1e-12; x += step) { const fb = fn(x); if (fa === 0) out.push(a); else if (fa * fb < 0) { let l = a, h = x; for (let i = 0; i < 60; i++) { const mid = (l + h) / 2; if (fn(l) * fn(mid) <= 0) h = mid; else l = mid; } out.push((l + h) / 2); } a = x; fa = fb; } return out; }

/* ---------- 1.1 Review of Algebra ---------- */
add('1.1', 'e',
  r => { const a = r.nz(-8, 8);
    return { q: `Simplify ${m(`\\frac{x^{2} - ${a * a}}{x${sg(-a)}}`)}, ${m(`x \\ne ${a}`)}.`, a: m(`x${sg(a)}`), s: [D(`\\frac{(x - ${Math.abs(a)})(x + ${Math.abs(a)})}{x${sg(-a)}}`), D(`= x${sg(a)}`)], c: mc(r, `x${sg(a)}`, [`x${sg(-a)}`, `x^{2}${sg(a)}`, `x - ${a * a}`]) }; },
  r => { const [p, s] = r.distinct(2, -8, 8), cs = fromRoots([p, s]), right = `${rootFactor(p)}${rootFactor(s)}`;
    return { q: `Factor ${m(PT(cs))}.`, a: m(right), s: [`Find two numbers with product ${p * s} and sum ${-(p + s)}: ${-p} and ${-s}.`, D(right)], c: set('Zeros', [p, s]) }; });
add('1.1', 'm',
  r => { const a = r.i(1, 5), plus = r.i(0, 1), right = plus ? `(x + ${a})(x^{2} - ${a}x + ${a * a})` : `(x - ${a})(x^{2} + ${a}x + ${a * a})`;
    return { q: `Factor ${m(`x^{3} ${plus ? '+' : '-'} ${a ** 3}`)}.`, a: m(right.replace(/ 1x/g, ' x')), s: [D(plus ? 'a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})' : 'a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})'), D(right.replace(/ 1x/g, ' x'))], c: mc(r, right.replace(/ 1x/g, ' x'), [right.replace(/ 1x/g, ' x').replace(plus ? '+ ' + a + ')' : '- ' + a + ')', plus ? '- ' + a + ')' : '+ ' + a + ')'), `(x ${plus ? '+' : '-'} ${a})^{3}`, `(x ${plus ? '+' : '-'} ${a})(x^{2} + ${a * a})`]) }; });
add('1.1', 'h',
  r => { const [a, b] = r.distinct(2, 2, 11).sort((u, v) => v - u), k = r.pick([1, 2, 3, 4]); if ([4, 9].includes(a) || [4, 9].includes(b)) return null; const den = a - b, g = H.gcd(k, den), num0 = k / g, dd = den / g;
    const inner = num0 === 1 ? `\\sqrt{${a}} + \\sqrt{${b}}` : `${num0}(\\sqrt{${a}} + \\sqrt{${b}})`, tex = dd === 1 ? inner : `\\frac{${inner}}{${dd}}`;
    return { q: `Rationalize the denominator: ${m(`\\frac{${k}}{\\sqrt{${a}} - \\sqrt{${b}}}`)}`, a: m(tex), s: [D(`\\frac{${k}}{\\sqrt{${a}} - \\sqrt{${b}}} \\times \\frac{\\sqrt{${a}} + \\sqrt{${b}}}{\\sqrt{${a}} + \\sqrt{${b}}}`), D(`= \\frac{${k}(\\sqrt{${a}} + \\sqrt{${b}})}{${a} - ${b}}`), D(`= ${tex}`)], c: num(k * (Math.sqrt(a) + Math.sqrt(b)) / den, 0.001) }; },
  r => { const zs = r.distinct(3, -4, 4); if (zs.includes(0)) return null; const cs = fromRoots(zs), p0 = zs[0], Qc = H.synth(cs, p0).q, right = zs.map(rootFactor).join('');
    return { q: `Use the factor theorem to factor ${m(`P(x) = ${PT(cs)}`)} fully.`, a: m(right), s: [`Test ${m(`x = ${p0}`)}:`, D(`P(${p0}) = ${ev(cs, p0).tex()}`), `So ${m(rootFactor(p0))} is a factor. Divide:`, D(H.synthTeX(cs, p0)), D(`P(x) = ${rootFactor(p0)}(${PT(Qc)})`), D(`= ${right}`)], c: set('Zeros', zs) }; });

/* ---------- 1.2 Rates of Change (secants) ---------- */
add('1.2', 'e',
  r => { const A = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6)], [a, b] = r.distinct(2, -4, 5).sort((u, v) => u - v), v = ev(A, b).sub(ev(A, a)).div(b - a);
    return { q: `Determine the average rate of change of ${m(`f(x) = ${PT(A)}`)} on the interval ${m(`[${a}, ${b}]`)}.`, a: m(v.tex()), s: [D(`f(${b}) = ${ev(A, b).tex()}`), D(`f(${a}) = ${ev(A, a).tex()}`), D(`\\frac{f(${b}) - f(${a})}{${b} - ${P(a)}} = \\frac{${ev(A, b).tex()} - ${ev(A, a).ptex()}}{${b - a}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const a = r.nz(-6, 6), b = r.nz(-6, 6), c = r.i(-9, 9), sl = q(-a, b);
    return { q: `Determine the slope of a line parallel to ${m(`${cf(a)}x${sg(b).replace(/(\d+)$/, '$1y')}${sg(c)} = 0`)}.`, a: m(sl.tex()), s: [D(`${cf(b)}y = ${cf(-a)}x${sg(-c)}`), D(`y = ${sl.v === 1 ? '' : sl.v === -1 ? '-' : sl.tex()}x${q(-c, b).n === 0 ? '' : ` ${q(-c, b).v > 0 ? '+' : '-'} ${q(-c, b).abs().tex()}`}`), `Parallel lines have equal slopes: ${m(sl.tex())}.`], c: num(sl) }; });
add('1.2', 'm',
  r => { const A = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6)], [a, b] = r.distinct(2, -4, 4).sort((u, v) => u - v), ya = ev(A, a), yb = ev(A, b), s = yb.sub(ya).div(b - a), bb = ya.sub(s.mul(a));
    return { q: `Determine the equation of the secant line to ${m(`y = ${PT(A)}`)} through the points where ${m(`x = ${a}`)} and ${m(`x = ${b}`)}.`, a: m(lineTeX(s, bb)), s: [D(`(${a}, ${ya.tex()}),\\ (${b}, ${yb.tex()})`), D(`m = \\frac{${yb.tex()} - ${ya.ptex()}}{${b} - ${P(a)}}`), D(`= ${s.tex()}`), ...tangentLines(a, ya, s).s], c: nums(['Slope', 'y-intercept'], [s, bb]) }; },
  r => { const xs = [0, 1, 2, 3, 4], k = r.i(2, 5), c = r.i(0, 9), ys = xs.map(x => k * x * x + c), [i, j] = r.distinct(2, 0, 4).sort((u, v) => u - v), v = q(ys[j] - ys[i], xs[j] - xs[i]);
    return { q: `Use the table to determine the slope of the secant from ${m(`x = ${xs[i]}`)} to ${m(`x = ${xs[j]}`)}.${H.tableHTML(xs, ys)}`, a: m(v.tex()), s: [D(`m = \\frac{${ys[j]} - ${ys[i]}}{${xs[j]} - ${xs[i]}}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('1.2', 'h',
  r => { const k = r.nz(-9, 9), a = r.nz(-5, 5);
    return { q: `For ${m(`f(x) = \\frac{${k}}{x}`)}, simplify ${m(`\\frac{f(${a} + h) - f(${a})}{h}`)}.`, a: m(`\\frac{${-k}}{${P(a)}(${a} + h)}`), s: [D(`= \\frac{\\frac{${k}}{${a} + h} - \\frac{${k}}{${a}}}{h}`), D(`= \\frac{${k * a} - ${P(k)}(${a} + h)}{${P(a)}(${a} + h)h}`), D(`= \\frac{${-k}h}{${P(a)}(${a} + h)h}`), D(`= \\frac{${-k}}{${P(a)}(${a} + h)}`)], c: num(q(-k, a * a), 0.01) }; },
  r => { const a = r.nz(-2, 2), b = r.nz(-4, 4), x0 = r.i(-2, 3), f = x => a * x ** 3 + b * x, S = h => (f(x0 + h) - f(x0)) / h, ir = 3 * a * x0 * x0 + b;
    return { q: `For ${m(`f(x) = ${PT([a, 0, b, 0])}`)}, determine the slope of the secant from ${m(`x = ${x0}`)} to ${m(`x = ${x0} + h`)} for ${m('h = 0.1')}, ${m('0.01')} and ${m('0.001')}. Estimate the slope of the tangent at ${m(`x = ${x0}`)}.`, a: m(`${r4(S(0.1))},\\ ${r4(S(0.01))},\\ ${r4(S(0.001))};\\ m \\approx ${ir}`), s: [D(`h = 0.1:\\ \\frac{f(${x0 + 0.1}) - f(${x0})}{0.1} \\approx ${r4(S(0.1))}`), D(`h = 0.01:\\ \\approx ${r4(S(0.01))}`), D(`h = 0.001:\\ \\approx ${r4(S(0.001))}`), `The values approach ${m(String(ir))}.`], c: num(ir, 0.02) }; });

/* ---------- 1.3 Rates of Change and the Slopes of Tangents ---------- */
add('1.3', 'e',
  r => { const b = r.i(-6, 6), a = r.i(-4, 4), v = 2 * a + b;
    return { q: `Use the limit definition to determine the slope of the tangent to ${m(`y = x^{2}${sg(b).replace(/(\d+)$/, '$1x')}`)} at ${m(`x = ${a}`)}.`, a: m(String(v)), s: [D(`m = \\lim_{h \\to 0} \\frac{(${a} + h)^{2}${sg(b)}(${a} + h) - [${a * a}${sg(b * a)}]}{h}`), D(`= \\lim_{h \\to 0} \\frac{${2 * a === 0 ? '' : `${2 * a}h + `}h^{2}${sg(b)}h}{h}`), D(`= \\lim_{h \\to 0} (${2 * a + b}${2 * a + b === 0 ? '' : ' + '}h)`.replace('(0h)', '(h)')), D(`= ${v}`)], c: num(v) }; },
  r => { const a = r.nz(-3, 3), b = 2 * a * r.i(-4, 4), c = r.i(-6, 6), xv = -b / (2 * a), yv = a * xv * xv + b * xv + c;
    return { q: `The slope of the tangent to ${m(`y = ${PT([a, b, c])}`)} at any point is ${m(`m = ${PT([2 * a, b])}`)}. At what point is the tangent horizontal?`, a: m(`(${xv}, ${yv})`), s: [D(`${PT([2 * a, b])} = 0`), D(`x = ${xv}`), D(`y = ${yv}`)], c: nums(['x', 'y'], [xv, yv]) }; });
add('1.3', 'm',
  r => { const k = r.nz(-9, 9), a = r.nz(-4, 4), s = q(-k, a * a);
    return { q: `Use the limit definition to determine the slope of the tangent to ${m(`y = \\frac{${k}}{x}`)} at ${m(`x = ${a}`)}.`, a: m(s.tex()), s: [D(`m = \\lim_{h \\to 0} \\frac{\\frac{${k}}{${a} + h} - \\frac{${k}}{${a}}}{h}`), D(`= \\lim_{h \\to 0} \\frac{${-k}}{${a}(${a} + h)}`), D(`= ${s.tex()}`)], c: num(s) }; },
  r => { const a = r.nz(-3, 3), s = 3 * a * a, y0 = a ** 3, bb = y0 - s * a;
    return { q: `Determine the equation of the tangent to ${m('y = x^{3}')} at ${m(`x = ${a}`)}.`, a: m(lineTeX(s, bb)), s: [D(`m = \\lim_{h \\to 0} \\frac{(${a} + h)^{3} - (${a})^{3}}{h}`), D(`= \\lim_{h \\to 0} (${3 * a * a} ${3 * a < 0 ? '-' : '+'} ${Math.abs(3 * a)}h + h^{2})`), D(`= ${s}`), ...tangentLines(a, y0, s).s], c: nums(['Slope', 'y-intercept'], [s, bb]) }; });
add('1.3', 'h',
  r => { const a = r.nz(-3, 3), b = r.i(-6, 6), s = r.i(-8, 8), x = q(s - b, 2 * a), y = ev([a, b, 0], x);
    return { q: `The slope of the tangent to ${m(`y = ${PT([a, b, 0])}`)} at any point is ${m(`m = ${PT([2 * a, b])}`)}. Determine the point where the slope of the tangent is ${s}.`, a: m(`\\left(${x.tex()}, ${y.tex()}\\right)`), s: [D(`${PT([2 * a, b])} = ${s}`), D(`x = ${x.tex()}`), D(`y = ${y.tex()}`)], c: nums(['x', 'y'], [x, y]) }; },
  r => { const c = r.i(-5, 5), n = r.i(1, 5), x0 = n * n - c, s = q(1, 2 * n), bb = q(n, 1).sub(s.mul(x0));
    return { q: `Determine the equation of the tangent to ${m(`y = \\sqrt{x${sg(c)}}`)} at ${m(`x = ${x0}`)}.`, a: m(lineTeX(s, bb)), s: [D(`m = \\lim_{h \\to 0} \\frac{\\sqrt{${x0} + h${sg(c)}} - ${n}}{h}`), D(`= \\lim_{h \\to 0} \\frac{1}{\\sqrt{${n * n} + h} + ${n}}`), D(`= ${s.tex()}`), ...tangentLines(x0, n, s).s], c: nums(['Slope', 'y-intercept'], [s, bb]) }; });

/* ---------- 1.4 Rates of Change in Applications ---------- */
add('1.4', 'e',
  r => { const a = r.i(1, 3), b = r.i(-4, 4), [t1, t2] = [r.i(0, 2), r.i(3, 5)], s = t => a * t ** 3 + b * t, v = q(s(t2) - s(t1), t2 - t1);
    return { q: `The position of an object is ${m(`s(t) = ${PT([a, 0, b, 0], 't')}`)} metres after ${m('t')} seconds. Determine its average velocity from ${m(`t = ${t1}`)} to ${m(`t = ${t2}`)}.`, a: m(`${v.tex()}\\text{ m/s}`), s: [D(`s(${t2}) = ${s(t2)}`), D(`s(${t1}) = ${s(t1)}`), D(`\\frac{${s(t2)} - ${P(s(t1))}}{${t2} - ${t1}}`), D(`= ${v.tex()}\\text{ m/s}`)], c: num(v) }; },
  r => { const ts = [0, 2, 4, 6, 8], T = ts.map(() => r.i(12, 30)), [i, j] = r.distinct(2, 0, 4).sort((u, v) => u - v), v = q(T[j] - T[i], ts[j] - ts[i]);
    return { q: `The temperature, in °C, is recorded every two hours. Determine the average rate of change from ${m(`t = ${ts[i]}`)} h to ${m(`t = ${ts[j]}`)} h.${H.tableHTML(ts, T, 't', 'T')}`, a: m(`${v.tex()}\\text{ °C/h}`), s: [D(`\\frac{${T[j]} - ${T[i]}}{${ts[j]} - ${ts[i]}}`), D(`= ${v.tex()}\\text{ °C/h}`)], c: num(v) }; });
add('1.4', 'm',
  r => { const a = r.i(1, 3), b = r.i(-5, 5), t0 = r.i(1, 4), v = 3 * a * t0 * t0 + b;
    return { q: `The position of a particle is ${m(`s(t) = ${PT([a, 0, b, 0], 't')}`)} metres. Use a limit to determine its velocity at ${m(`t = ${t0}`)} s.`, a: m(`${v}\\text{ m/s}`), s: [D(`v = \\lim_{h \\to 0} \\frac{s(${t0} + h) - s(${t0})}{h}`), D(`= \\lim_{h \\to 0} \\frac{${a === 1 ? '' : a}(${t0} + h)^{3}${sg(b)}(${t0} + h) - ${P(a * t0 ** 3 + b * t0)}}{h}`), D(`= \\lim_{h \\to 0} (${v} + ${3 * a * t0}h + ${a === 1 ? '' : a}h^{2})`), D(`= ${v}\\text{ m/s}`)], c: num(v) }; },
  r => { const s0 = r.i(2, 10), v = 3 * s0 * s0;
    return { q: `The volume of a cube is ${m('V(s) = s^{3}')}. Use a limit to determine the rate of change of the volume with respect to the edge length when ${m(`s = ${s0}`)} cm.`, a: m(`${v}\\text{ cm}^{3}\\text{/cm}`), s: [D(`\\lim_{h \\to 0} \\frac{(${s0} + h)^{3} - ${s0 ** 3}}{h}`), D(`= \\lim_{h \\to 0} (${3 * s0 * s0} + ${3 * s0}h + h^{2})`), D(`= ${v}`)], c: num(v) }; });
add('1.4', 'h',
  r => { const v0 = r.pick([10, 15, 20, 25, 30]), h0 = r.i(0, 40), t = q(v0, 10), H0 = h0 + v0 * v0 / 20;
    return { q: `A ball is thrown upward: ${m(`h(t) = -5t^{2} + ${v0}t${sg(h0)}`)} metres. Its velocity at any time is ${m(`v(t) = -10t + ${v0}`)} (from the limit definition). When does it reach its maximum height, and what is that height?`, a: m(`t = ${t.tex()}\\text{ s},\\ ${H0}\\text{ m}`), s: [D(`-10t + ${v0} = 0`), D(`t = ${t.tex()}`), D(`h(${t.tex()}) = -5(${t.tex()})^{2} + ${v0}(${t.tex()})${sg(h0)}`), D(`= ${H0}\\text{ m}`)], c: nums(['Time (s)', 'Height (m)'], [t, H0]) }; },
  r => { const H0 = r.pick([45, 80, 125, 180, 245]), T = Math.sqrt(H0 / 5), v = -10 * T;
    return { q: `A stone is dropped from a ${H0} m bridge: ${m(`h(t) = ${H0} - 5t^{2}`)}. When does it hit the water? Use a limit to find its velocity at that moment.`, a: m(`t = ${T}\\text{ s},\\ v = ${v}\\text{ m/s}`), s: [D(`${H0} - 5t^{2} = 0`), D(`t^{2} = ${H0 / 5}`), D(`t = ${T}`), D(`v = \\lim_{h \\to 0} \\frac{h(${T} + h) - h(${T})}{h}`), D(`= \\lim_{h \\to 0} (${-10 * T} - 5h)`), D(`= ${v}\\text{ m/s}`)], c: nums(['Time (s)', 'Velocity (m/s)'], [T, v]) }; });

/* ---------- 1.5 Limits of Functions ---------- */
add('1.5', 'e',
  r => { const n = r.i(1, 7), c = r.i(-5, 5), a = n * n - c;
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\sqrt{x${sg(c)}}`)}.`, a: m(String(n)), s: [D(`= \\sqrt{${a}${sg(c)}}`), D(`= ${n}`)], c: num(n) }; },
  r => { const a = r.i(-3, 3), k = r.nz(-5, 5), L = k * 2, xs = [a - 0.1, a - 0.01, a - 0.001, a + 0.001, a + 0.01, a + 0.1], ys = xs.map(x => +(L + k * (x - a) * 3).toFixed(3));
    return { q: `Use the table to estimate ${m(`\\lim_{x \\to ${a}} f(x)`)}.${H.tableHTML(xs.map(x => +x.toFixed(3)), ys)}`, a: m(String(L)), s: [`As ${m('x')} approaches ${a} from both sides, ${m('f(x)')} approaches ${L}.`, D(`\\lim_{x \\to ${a}} f(x) = ${L}`)], c: num(L) }; });
add('1.5', 'm',
  r => { const a = r.nz(-5, 5), right = 'does not exist';
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}^{-}} \\frac{|x${sg(-a)}|}{x${sg(-a)}}`)} and ${m(`\\lim_{x \\to ${a}^{+}} \\frac{|x${sg(-a)}|}{x${sg(-a)}}`)}. Does ${m(`\\lim_{x \\to ${a}} \\frac{|x${sg(-a)}|}{x${sg(-a)}}`)} exist?`, a: m('-1,\\ 1') + `; the limit ${right}`, s: [`For ${m(`x < ${a}`)}, ${m(`|x${sg(-a)}| = -(x${sg(-a)})`)}, so the quotient is ${m('-1')}.`, `For ${m(`x > ${a}`)}, the quotient is ${m('1')}.`, 'The one-sided limits are different, so the limit does not exist.'], c: nums(['Left', 'Right'], [-1, 1]) }; },
  r => { const a = r.nz(-6, 6);
    return { q: `Evaluate ${m(`\\lim_{x \\to 0} \\frac{(${a} + x)^{2} - ${a * a}}{x}`)}.`, a: m(String(2 * a)), s: [D(`= \\lim_{x \\to 0} \\frac{${a * a}${sg(2 * a)}x + x^{2} - ${a * a}}{x}`), D(`= \\lim_{x \\to 0} (${2 * a} + x)`), D(`= ${2 * a}`)], c: num(2 * a) }; });
add('1.5', 'h',
  r => { const n = r.i(1, 6), v = q(1, 2 * n);
    return { q: `Evaluate ${m(`\\lim_{x \\to 0} \\frac{\\sqrt{x + ${n * n}} - ${n}}{x}`)}.`, a: m(v.tex()), s: ['Multiply by the conjugate:', D(`= \\lim_{x \\to 0} \\frac{x + ${n * n} - ${n * n}}{x(\\sqrt{x + ${n * n}} + ${n})}`), D(`= \\lim_{x \\to 0} \\frac{1}{\\sqrt{x + ${n * n}} + ${n}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const a = r.nz(-6, 6), v = q(-1, a * a);
    return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{\\frac{1}{x} - \\frac{1}{${a}}}{x${sg(-a)}}`)}.`, a: m(v.tex()), s: [D(`= \\lim_{x \\to ${a}} \\frac{\\frac{${a} - x}{${a}x}}{x${sg(-a)}}`), D(`= \\lim_{x \\to ${a}} \\frac{-1}{${a}x}`), D(`= ${v.tex()}`)], c: num(v) }; });

/* ---------- 1.8 Continuity ---------- */
add('1.8', 'e',
  r => { const right = 'Yes, everywhere';
    return { q: `Is ${m(`f(x) = ${PT([r.nz(-4, 4), r.i(-5, 5), r.i(-6, 6), r.i(-9, 9)])}`)} continuous? If so, where?`, a: right, s: ['Polynomial functions are continuous for all real numbers.', D('x \\in (-\\infty, \\infty)')], c: mc(r, right, ['No, it has a hole', 'Only for x ≥ 0', 'No, it has a vertical asymptote']) }; },
  r => { const a = r.nz(-8, 8), right = `x \\in (-\\infty, ${a}) \\cup (${a}, \\infty)`;
    return { q: `State the intervals on which ${m(`f(x) = \\frac{${r.nz(-6, 6)}}{x${sg(-a)}}`)} is continuous.`, a: m(right), s: [`${m('f')} is not defined at ${m(`x = ${a}`)} (infinite discontinuity); it is continuous elsewhere.`, D(right)], c: num(a) }; });
add('1.8', 'm',
  r => { const a = r.nz(-6, 6), right = 'removable (a hole)';
    return { q: `Classify the discontinuity of ${m(`f(x) = \\frac{x^{2} - ${a * a}}{x${sg(-a)}}`)} at ${m(`x = ${a}`)}, and state ${m(`\\lim_{x \\to ${a}} f(x)`)}.`, a: `${right}; ${m(String(2 * a))}`, s: [D(`f(x) = x${sg(a)},\\ x \\ne ${a}`), D(`\\lim_{x \\to ${a}} f(x) = ${2 * a}`), `The limit exists but ${m(`f(${a})`)} is not defined: a removable discontinuity.`], c: mc(r, right, ['infinite (vertical asymptote)', 'jump', 'there is no discontinuity']) }; },
  r => { const a = r.nz(-8, 8), right = `x \\in (-\\infty, ${a}]`;
    return { q: `State the interval on which ${m(`f(x) = \\sqrt{${a} - x}`)} is continuous.`, a: m(right), s: [D(`${a} - x \\ge 0`), D(`x \\le ${a}`), D(right)], c: num(a) }; });
add('1.8', 'h',
  r => { const p = r.i(-2, 3), a = r.nz(-3, 3), b = r.i(-5, 5), L = p * p + b, k = L - a * p;
    return { q: `Determine the value of ${m('k')} that makes ${m(`f(x) = \\begin{cases} x^{2}${sg(b)}, & x < ${p} \\\\ ${cf(a)}x + k, & x \\ge ${p} \\end{cases}`)} continuous.`, a: m(`k = ${k}`), s: [D(`\\lim_{x \\to ${p}^{-}} f(x) = (${p})^{2}${sg(b)}`), D(`= ${L}`), D(`\\lim_{x \\to ${p}^{+}} f(x) = ${a === 1 ? '' : a === -1 ? '-' : a}${P(p)} + k`), D(`${a * p} + k = ${L}`), D(`k = ${k}`)], c: num(k) }; },
  r => { const p = r.i(-2, 3), a = r.nz(-3, 3), b = r.i(-6, 6), c = r.i(-6, 6), L = a * p + b, R = p * p + c; if (L === R) return null;
    return { q: `For ${m(`f(x) = \\begin{cases} ${cf(a)}x${sg(b)}, & x < ${p} \\\\ x^{2}${sg(c)}, & x \\ge ${p} \\end{cases}`)}, determine the one-sided limits at ${m(`x = ${p}`)}, classify the discontinuity and give the size of the jump.`, a: m(`${L},\\ ${R}`) + `; jump of ${Math.abs(R - L)}`, s: [D(`\\lim_{x \\to ${p}^{-}} f(x) = ${L}`), D(`\\lim_{x \\to ${p}^{+}} f(x) = ${R}`), `The one-sided limits are different: a jump discontinuity of size ${m(`|${R} - ${P(L)}| = ${Math.abs(R - L)}`)}.`], c: nums(['Left limit', 'Right limit'], [L, R]) }; });

/* ---------- 2.1 Derivative review (powers, slopes) ---------- */
add('2.1', 'e',
  r => { const n = r.i(2, 6);
    return { q: `Express ${m(`\\frac{1}{x^{${n}}}`)} as a power of ${m('x')}.`, a: m(`x^{-${n}}`), s: [D(`\\frac{1}{x^{${n}}} = x^{-${n}}`)], c: mc(r, `x^{-${n}}`, [`x^{${n}}`, `-x^{${n}}`, `x^{\\frac{1}{${n}}}`]) }; },
  r => { const a = r.i(2, 6), b = r.i(-4, 5);
    return { q: `Simplify ${m(`x^{${a}} \\times x^{${b}}`)}.`, a: m(`x^{${a + b}}`), s: [D(`x^{${a}} \\times x^{${b}} = x^{${a} + ${P(b)}}`), D(`= x^{${a + b}}`)], c: num(a + b) }; });
add('2.1', 'm',
  r => { const a = r.pick([2, 4, 5]), n = r.pick([3, 4]), e = q(-a, n); if (a % n === 0) return null; const pe = q(a, n).tex();
    return { q: `Express ${m(`\\frac{1}{\\sqrt[${n}]{x^{${a}}}}`)} as a power of ${m('x')}.`, a: m(`x^{-${pe}}`), s: [D(`\\sqrt[${n}]{x^{${a}}} = x^{${pe}}`), D(`\\frac{1}{x^{${pe}}} = x^{-${pe}}`)], c: num(e) }; },
  r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), n = r.i(2, 4);
    return { q: `Expand and write as a sum of powers of ${m('x')}: ${m(`x^{${n}}\\left(${cf(a)}x${sg(b)}x^{-1}\\right)`)}`.replace('1x^{-1}', 'x^{-1}'), a: m(`${cf(a)}x^{${n + 1}}${sg(b)}x^{${n - 1}}`.replace('x^{1}', 'x')), s: [D(`${cf(a)}x^{${n} + 1}${sg(b)}x^{${n} - 1}`), D(`= ${cf(a)}x^{${n + 1}}${sg(b)}x^{${n - 1}}`.replace('x^{1}', 'x'))], c: nums(['Coefficient of the higher power', 'Coefficient of the lower power'], [a, b]) }; });
add('2.1', 'h',
  r => { const a = r.nz(-5, 5), b = r.nz(-9, 9);
    return { q: `Write ${m(`\\frac{${cf(a)}x^{2}${sg(b)}}{\\sqrt{x}}`)} as a sum of powers of ${m('x')}.`, a: m(`${cf(a)}x^{\\frac{3}{2}}${sg(b)}x^{-\\frac{1}{2}}`), s: [D(`= \\frac{${cf(a)}x^{2}}{x^{\\frac{1}{2}}}${sg(b)}\\cdot\\frac{1}{x^{\\frac{1}{2}}}`), D(`= ${cf(a)}x^{\\frac{3}{2}}${sg(b)}x^{-\\frac{1}{2}}`)], c: nums(['Coefficient of x^(3/2)', 'Coefficient of x^(−1/2)'], [a, b]) }; },
  r => { const a = r.nz(-3, 3), b = r.i(-6, 6), c = r.i(-9, 9), xv = q(-b, 2 * a), right = a > 0 ? `x \\in (${xv.tex()}, \\infty)` : `x \\in (-\\infty, ${xv.tex()})`;
    return { q: `The slope of the tangent to ${m(`y = ${PT([a, b, c])}`)} at any point is ${m(`m = ${PT([2 * a, b])}`)}. Over what interval is the slope positive?`, a: m(right), s: [D(`${PT([2 * a, b])} > 0`), D(`x ${a > 0 ? '>' : '<'} ${xv.tex()}`), D(right)], c: num(xv) }; });

/* ---------- 2.2 The Derivative Function (first principles) ---------- */
add('2.2', 'e',
  r => { const b = r.nz(-8, 8);
    return { q: `Use first principles to find ${m("f'(x)")} for ${m(`f(x) = x^{2}${sg(b).replace(/(\d+)$/, '$1x')}`)}.`, a: m(`f'(x) = 2x${sg(b)}`), s: [D(`f'(x) = \\lim_{h \\to 0} \\frac{(x + h)^{2}${sg(b)}(x + h) - (x^{2}${sg(b).replace(/(\d+)$/, '$1x')})}{h}`), D(`= \\lim_{h \\to 0} \\frac{2xh + h^{2}${sg(b)}h}{h}`), D(`= \\lim_{h \\to 0} (2x + h${sg(b)})`), D(`= 2x${sg(b)}`)], c: num(b) }; },
  r => { const right = "\\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}";
    return { q: `Which expression is the first principles definition of ${m("f'(a)")}?`, a: m(right), s: ['The derivative is the limit of the slopes of secants as the second point approaches the first.', D(`f'(a) = ${right}`)], c: mc(r, right, ['\\lim_{h \\to 0} \\frac{f(a + h) + f(a)}{h}', '\\frac{f(a + h) - f(a)}{h}', '\\lim_{h \\to a} \\frac{f(h) - f(a)}{a}']) }; });
add('2.2', 'm',
  r => { const k = r.nz(-8, 8), a = r.nz(-4, 4), v = q(-k, a * a);
    return { q: `Use first principles to find ${m("f'(x)")} for ${m(`f(x) = \\frac{${k}}{x}`)}, then evaluate ${m(`f'(${a})`)}.`, a: m(`f'(x) = -\\frac{${k}}{x^{2}},\\ f'(${a}) = ${v.tex()}`).replace('-\\frac{-', '\\frac{'), s: [D(`= \\lim_{h \\to 0} \\frac{\\frac{${k}}{x + h} - \\frac{${k}}{x}}{h}`), D(`= \\lim_{h \\to 0} \\frac{${k}x - ${P(k)}(x + h)}{x(x + h)h}`), D(`= \\lim_{h \\to 0} \\frac{${-k}}{x(x + h)}`), D(`= \\frac{${-k}}{x^{2}}`), D(`f'(${a}) = ${v.tex()}`)], c: num(v) }; },
  r => { const a = r.nz(-3, 3), b = r.i(-6, 6), c = r.i(-9, 9), x0 = r.i(-3, 3), v = 2 * a * x0 + b;
    return { q: `Use first principles to find ${m("f'(x)")} for ${m(`f(x) = ${PT([a, b, c])}`)}, then evaluate ${m(`f'(${x0})`)}.`, a: m(`f'(x) = ${PT([2 * a, b])},\\ f'(${x0}) = ${v}`), s: [D(`= \\lim_{h \\to 0} \\frac{${a === 1 ? '' : a === -1 ? '-' : a}(x + h)^{2}${sg(b)}(x + h)${sg(c)} - (${PT([a, b, c])})}{h}`), D(`= \\lim_{h \\to 0} \\frac{${2 * a}xh${sg(a)}h^{2}${sg(b)}h}{h}`.replace(/ ([+-]) 1h\^/, ' $1 h^')), D(`= \\lim_{h \\to 0} (${2 * a}x${sg(a)}h${sg(b)})`.replace(/ ([+-]) 1h/, ' $1 h')), D(`= ${PT([2 * a, b])}`), D(`f'(${x0}) = ${v}`)], c: num(v) }; });
add('2.2', 'h',
  r => { const a = r.nz(-3, 3), x0 = r.i(-3, 3), v = 3 * a * x0 * x0;
    return { q: `Use first principles to find ${m("f'(x)")} for ${m(`f(x) = ${cf(a)}x^{3}`)}, then evaluate ${m(`f'(${x0})`)}.`, a: m(`f'(x) = ${3 * a}x^{2},\\ f'(${x0}) = ${v}`), s: [D(`= \\lim_{h \\to 0} \\frac{${cf(a)}(x + h)^{3} - ${cf(a)}x^{3}}{h}`), D(`= \\lim_{h \\to 0} \\frac{${cf(a)}(3x^{2}h + 3xh^{2} + h^{3})}{h}`), D(`= \\lim_{h \\to 0} ${cf(a)}(3x^{2} + 3xh + h^{2})`), D(`= ${3 * a}x^{2}`), D(`f'(${x0}) = ${v}`)], c: num(v) }; },
  r => { const b = r.nz(-8, 8), x0 = r.i(-3, 3), v = 3 * x0 * x0 + b;
    return { q: `Use first principles to find ${m("f'(x)")} for ${m(`f(x) = x^{3}${sg(b).replace(/(\d+)$/, '$1x')}`)}, then find the slope of the tangent at ${m(`x = ${x0}`)}.`, a: m(`f'(x) = 3x^{2}${sg(b)},\\ ${v}`), s: [D(`= \\lim_{h \\to 0} \\frac{(x + h)^{3}${sg(b)}(x + h) - (x^{3}${sg(b).replace(/(\d+)$/, '$1x')})}{h}`), D(`= \\lim_{h \\to 0} \\frac{3x^{2}h + 3xh^{2} + h^{3}${sg(b)}h}{h}`), D(`= \\lim_{h \\to 0} (3x^{2} + 3xh + h^{2}${sg(b)})`), D(`= 3x^{2}${sg(b)}`), D(`f'(${x0}) = ${v}`)], c: num(v) }; });

/* ---------- 2.7 Velocity, Acceleration and Second Derivatives ---------- */
add('2.7', 'e',
  r => { const a = r.nz(-5, 5), b = r.i(-9, 9), c = r.i(-9, 9);
    return { q: `The position of an object is ${m(`s(t) = ${PT([a, b, c], 't')}`)}. Determine ${m('v(t)')} and ${m('a(t)')}.`, a: m(`v(t) = ${PT([2 * a, b], 't')},\\ a(t) = ${2 * a}`), s: [D(`v(t) = s'(t)`), D(`= ${PT([2 * a, b], 't')}`), D(`a(t) = v'(t)`), D(`= ${2 * a}`)], c: nums(['Coefficient of t in v(t)', 'a(t)'], [2 * a, 2 * a]) }; },
  r => { const n = r.i(3, 6), a = r.nz(-4, 4), x0 = r.i(-2, 2), v = a * n * (n - 1) * x0 ** (n - 2);
    return { q: `Find ${m("f''(x)")} for ${m(`f(x) = ${cf(a)}x^{${n}}`)}, then evaluate ${m(`f''(${x0})`)}.`, a: m(`f''(x) = ${a * n * (n - 1)}x^{${n - 2}},\\ ${v}`.replace('x^{1}', 'x')), s: [D(`f'(x) = ${a * n}x^{${n - 1}}`), D(`f''(x) = ${a * n * (n - 1)}x^{${n - 2}}`.replace('x^{1}', 'x')), D(`f''(${x0}) = ${v}`)], c: num(v) }; });
add('2.7', 'm',
  r => { const a = r.i(1, 3), b = r.i(-6, 6), c = r.i(-9, 9), t0 = r.i(1, 5), acc = 6 * a * t0 + 2 * b;
    return { q: `The position of a particle is ${m(`s(t) = ${PT([a, b, c, 0], 't')}`)} metres. Determine its acceleration at ${m(`t = ${t0}`)} s.`, a: m(`${acc}\\text{ m/s}^{2}`), s: [D(`v(t) = ${PT([3 * a, 2 * b, c], 't')}`), D(`a(t) = ${PT([6 * a, 2 * b], 't')}`), D(`a(${t0}) = ${acc}\\text{ m/s}^{2}`)], c: num(acc) }; });
add('2.7', 'h',
  r => { const [p, s] = r.distinct(2, 1, 6).sort((u, v) => u - v), c = r.i(0, 9), A = [1, -1.5 * (p + s), 3 * p * s, c]; if (!Number.isInteger(A[1])) return null; const mid = (p + s) / 2;
    const sv = ['+', '-', '+'], sa = ['-', '+'];
    const sp = `t \\in (${p}, ${fracOf2(mid)}) \\cup (${s}, \\infty)`, sl = `t \\in [0, ${p}) \\cup (${fracOf2(mid)}, ${s})`;
    return { q: `The position of a particle is ${m(`s(t) = ${PT(A, 't')}`)}, ${m('t \\ge 0')}. Determine when the particle is speeding up and when it is slowing down.`, a: m(`\\text{speeding up: } ${sp};\\ \\text{slowing down: } ${sl}`), s: [D(`v(t) = 3t^{2}${sg(-3 * (p + s))}t${sg(3 * p * s)}`), D(`= 3(t - ${p})(t - ${s})`), D(`a(t) = 6t${sg(-3 * (p + s))}`), D(`a(t) = 0 \\text{ at } t = ${fracOf2(mid)}`), signChart([p, s], sv, 'v(t)'), signChart([mid], sa, 'a(t)'), 'The particle speeds up when v and a have the same sign, and slows down when they have opposite signs.', D(`\\text{speeding up: } ${sp}`), D(`\\text{slowing down: } ${sl}`)], c: setT('Critical times', [p, mid, s], 0.011) }; },
  r => { const a = r.pick([2, 4, 6]), x0 = r.pick([1, 4, 9, 16]), v = a * (15 / 4) * Math.sqrt(x0);
    return { q: `Find ${m("f''(x)")} for ${m(`f(x) = ${a}x^{2}\\sqrt{x}`)}, then evaluate ${m(`f''(${x0})`)}.`, a: m(`f''(x) = ${q(15 * a, 4).tex()}x^{\\frac{1}{2}},\\ ${q(15 * a * Math.sqrt(x0), 4).tex()}`), s: [D(`f(x) = ${a}x^{\\frac{5}{2}}`), D(`f'(x) = ${q(5 * a, 2).tex()}x^{\\frac{3}{2}}`), D(`f''(x) = ${q(15 * a, 4).tex()}x^{\\frac{1}{2}}`), D(`f''(${x0}) = ${q(15 * a, 4).tex()}(${Math.sqrt(x0)})`), D(`= ${q(15 * a * Math.sqrt(x0), 4).tex()}`)], c: num(v) }; });
function fracOf2(v) { return H.fracOf(v).tex(); }

/* ---------- 3.3 Concavity and the Second Derivative ---------- */
add('3.3', 'e',
  r => { const right = 'a local minimum';
    return { q: `For a function ${m('f')}, ${m("f'(a) = 0")} and ${m("f''(a) > 0")}. What is at ${m('x = a')}?`, a: right, s: ['The tangent is horizontal and the graph is concave up there, so it is a local minimum (second derivative test).'], c: mc(r, right, ['a local maximum', 'a point of inflection', 'a vertical asymptote']) }; },
  r => { const A = [r.nz(-2, 2), r.i(-6, 6), r.i(-9, 9), r.i(-5, 5)], x0 = r.i(-3, 3), f2 = 6 * A[0] * x0 + 2 * A[1]; if (f2 === 0) return null;
    return { q: `Is the graph of ${m(`f(x) = ${PT(A)}`)} concave up or concave down at ${m(`x = ${x0}`)}?`, a: f2 > 0 ? 'concave up' : 'concave down', s: [D(`f'(x) = ${PT(dP(A))}`), D(`f''(x) = ${PT(dP(dP(A)))}`), D(`f''(${x0}) = ${f2}`), f2 > 0 ? 'Positive, so concave up.' : 'Negative, so concave down.'], c: mc(r, f2 > 0 ? 'concave up' : 'concave down', [f2 > 0 ? 'concave down' : 'concave up', 'neither']) }; });
add('3.3', 'm',
  r => { const a = r.pick([1, -1, 2]), p = r.nz(-3, 3), A = [a, -3 * a * p, r.i(-6, 6), r.i(-5, 5)], sgns = a > 0 ? ['-', '+'] : ['+', '-'], up = a > 0 ? `x \\in (${p}, \\infty)` : `x \\in (-\\infty, ${p})`, dn = a > 0 ? `x \\in (-\\infty, ${p})` : `x \\in (${p}, \\infty)`;
    return { q: `Use a sign chart for ${m("f''(x)")} to find where ${m(`f(x) = ${PT(A)}`)} is concave up and concave down.`, a: m(`\\text{up: } ${up};\\ \\text{down: } ${dn}`), s: [D(`f'(x) = ${PT(dP(A))}`), D(`f''(x) = ${PT(dP(dP(A)))}`), D(`f''(x) = 0 \\text{ at } x = ${p}`), signChart([p], sgns, "f''(x)"), D(`\\text{concave up: } ${up}`), D(`\\text{concave down: } ${dn}`)], c: num(p) }; },
  r => { const p = r.nz(-3, 3), a = r.pick([1, 2, -1]), b = -3 * a * p, c = r.i(-5, 5);
    return { q: `The function ${m(`f(x) = ${cf(a)}x^{3} + bx^{2}${sg(c).replace(/(\d+)$/, '$1x')}`)} has a point of inflection at ${m(`x = ${p}`)}. Determine ${m('b')}.`, a: m(`b = ${b}`), s: [D(`f''(x) = ${6 * a}x + 2b`), D(`${6 * a}(${p}) + 2b = 0`), D(`2b = ${-6 * a * p}`), D(`b = ${b}`)], c: num(b) }; });
add('3.3', 'h',
  r => { const k = r.i(1, 4), A = [1, 0, -2 * k * k, 0, r.i(-5, 5)], v = x => ev(A, x).v;
    return { q: `Use the second derivative test to classify the critical points of ${m(`f(x) = ${PT(A)}`)}.`, a: m(`\\text{local max at } x = 0;\\ \\text{local min at } x = \\pm ${k}`), s: [D(`f'(x) = 4x^{3} - ${4 * k * k}x`), D(`= 4x(x - ${k})(x + ${k})`), D(`x = 0,\\ \\pm ${k}`), D(`f''(x) = 12x^{2} - ${4 * k * k}`), D(`f''(0) = ${-4 * k * k}`), 'Negative: local maximum at x = 0.', D(`f''(\\pm ${k}) = ${8 * k * k}`), 'Positive: local minima at x = ±' + k + '.'], c: setT('Critical numbers', [-k, 0, k]) }; },
  r => { const a = r.nz(-3, 3), p = r.nz(-2, 2), b = -3 * a * p, y0 = -2 * a * p ** 3;
    return { q: `The function ${m('f(x) = ax^{3} + bx^{2}')} has a point of inflection at ${m(`(${p}, ${y0})`)}. Determine ${m('a')} and ${m('b')}.`, a: m(`a = ${a},\\ b = ${b}`), s: [D("f''(x) = 6ax + 2b"), D(`6a(${p}) + 2b = 0`), D(`b = ${-3 * p}a`), D(`a(${p})^{3} + b(${p})^{2} = ${y0}`), D(`${p ** 3}a + ${p * p}(${-3 * p}a) = ${y0}`), D(`${-2 * p ** 3}a = ${y0}`), D(`a = ${a}`), D(`b = ${b}`)], c: nums(['a', 'b'], [a, b]) }; });

/* ---------- 3.4 Simple Rational Functions ---------- */
add('3.4', 'e',
  r => { const a = r.nz(-6, 6), b = r.i(-9, 9), c = r.pick([1, 2, 3]), d = r.nz(-8, 8), ha = q(a, c);
    return { q: `Determine the equation of the horizontal asymptote of ${m(`f(x) = \\frac{${lin(a, b)}}{${lin(c, d)}}`)}.`, a: m(`y = ${ha.tex()}`), s: [D(`\\lim_{x \\to \\infty} \\frac{${lin(a, b)}}{${lin(c, d)}} = \\lim_{x \\to \\infty} \\frac{${a}${sg(b)}\\frac{1}{x}}{${c}${sg(d)}\\frac{1}{x}}`.replace(/\\frac\{1\}\{x\}/g, '\\cdot\\frac{1}{x}')), D(`= ${ha.tex()}`)], c: num(ha) }; },
  r => { const a = r.nz(-5, 5), b = r.nz(-9, 9), d = r.nz(-8, 8); if (a * d === b) return null; const xi = q(-b, a), yi = q(b, d);
    return { q: `Determine the x- and y-intercepts of ${m(`f(x) = \\frac{${lin(a, b)}}{${lin(1, d)}}`)}.`, a: m(`x = ${xi.tex()},\\ y = ${yi.tex()}`), s: [D(`${lin(a, b)} = 0`), D(`x = ${xi.tex()}`), D(`f(0) = \\frac{${b}}{${d}}`), D(`= ${yi.tex()}`)], c: nums(['x-intercept', 'y-intercept'], [xi, yi]) }; });
add('3.4', 'm',
  r => { const a = r.nz(-6, 6), b = r.pick([1, 2, 3, 4]), v = q(a, b);
    return { q: `Evaluate ${m(`\\lim_{x \\to \\infty} \\frac{${PT([a, r.i(-5, 5), r.i(-9, 9)])}}{${PT([b, 0, r.i(1, 9)])}}`)}.`, a: m(v.tex()), s: ['Divide every term by ' + m('x^{2}') + '; the terms with ' + m('x') + ' in the denominator go to 0:', D(`= \\frac{${a}}{${b}}`), ...(v.d === b && v.n === a ? [] : [D(`= ${v.tex()}`)])], c: num(v) }; },
  r => { const k = r.nz(-9, 9), p = r.nz(-6, 6), dec = k > 0, right = `${dec ? 'decreasing' : 'increasing'}: x \\in (-\\infty, ${p}) \\cup (${p}, \\infty)`;
    return { q: `For ${m(`f(x) = \\frac{${k}}{x${sg(-p)}}`)}, find ${m("f'(x)")} and the intervals of increase or decrease.`, a: m(`f'(x) = \\frac{${-k}}{(x${sg(-p)})^{2}};\\ \\text{${right.split(':')[0]} on } ${right.split(': ')[1]}`), s: [D(`f(x) = ${k}(x${sg(-p)})^{-1}`), D(`f'(x) = ${-k}(x${sg(-p)})^{-2}`), D(`= \\frac{${-k}}{(x${sg(-p)})^{2}}`), `The denominator is always positive, so ${m("f'(x)")} is always ${dec ? 'negative' : 'positive'}.`, signChart([p], dec ? ['-', '-'] : ['+', '+']).replace('<b>0</b>', '<b>und</b>'), D(`\\text{${dec ? 'decreasing' : 'increasing'} on } x \\in (-\\infty, ${p}) \\cup (${p}, \\infty)`)], c: mc(r, dec ? 'decreasing' : 'increasing', [dec ? 'increasing' : 'decreasing', 'increasing, then decreasing', 'decreasing, then increasing']) }; });
add('3.4', 'h',
  r => { const c = r.pick([1, 4, 9]);
    return { q: `Find the critical point of ${m(`f(x) = \\frac{x^{2}}{x^{2} + ${c}}`)} and classify it. State the horizontal asymptote.`, a: m('\\text{local min } (0, 0);\\ y = 1'), s: [D(`f'(x) = \\frac{2x(x^{2} + ${c}) - x^{2}(2x)}{(x^{2} + ${c})^{2}}`), D(`= \\frac{${2 * c}x}{(x^{2} + ${c})^{2}}`), D("f'(x) = 0 \\text{ at } x = 0"), signChart([0], ['-', '+']), 'Decreasing then increasing: local minimum at (0, 0).', D(`\\lim_{x \\to \\pm\\infty} \\frac{x^{2}}{x^{2} + ${c}} = 1`)], c: nums(['x', 'y', 'Asymptote y ='], [0, 0, 1]) }; },
  r => { const a = r.nz(-5, 5), b = r.i(-9, 9), d = r.nz(-6, 6), det = a * d - b; if (det === 0) return null; const right = `${det > 0 ? 'increasing' : 'decreasing'} on x \\in (-\\infty, ${-d}) \\cup (${-d}, \\infty)`;
    return { q: `For ${m(`f(x) = \\frac{${lin(a, b)}}{x${sg(d)}}`)}, use the quotient rule to show that there are no critical points, and state the intervals of increase or decrease.`, a: m(`f'(x) = \\frac{${det}}{(x${sg(d)})^{2}};\\ \\text{${right.split(' on ')[0]} on } ${right.split(' on ')[1]}`), s: [D(`f'(x) = \\frac{${a}(x${sg(d)}) - (${lin(a, b)})(1)}{(x${sg(d)})^{2}}`), D(`= \\frac{${det}}{(x${sg(d)})^{2}}`), `The numerator is a nonzero constant, so ${m("f'(x)")} is never 0: no critical points.`, signChart([-d], det > 0 ? ['+', '+'] : ['-', '-']).replace('<b>0</b>', '<b>und</b>'), D(`\\text{${right.split(' on ')[0]} on } ${right.split(' on ')[1]}`)], c: num(det) }; });

/* ---------- 4.1 Radian measure and trig review ---------- */
add('4.1', 'e',
  r => { const d = r.pick([45, 120, 135, 210, 225, 240, 300, 315, 330]), f = q(d, 180);
    return { q: `Express ${m(`${d}^{\\circ}`)} in exact radian measure.`, a: m(piT(f)), s: [D(`${d}^{\\circ} \\times \\frac{\\pi}{180^{\\circ}}`), D(`= ${piT(f)}`)], c: num(f.v * Math.PI, 0.001) }; });
add('4.1', 'm',
  r => { const a = r.nz(-5, 5), k = r.pick([2, 3, 4]), c = r.i(-4, 4), per = q(2, k);
    return { q: `For ${m(`y = ${cf(a)}\\sin(${k}x)${sg(c)}`)}, state the period, the maximum and the minimum.`, a: m(`${piT(per)},\\ ${c + Math.abs(a)},\\ ${c - Math.abs(a)}`), s: [D(`\\text{period} = \\frac{2\\pi}{${k}}`), ...(k === 3 ? [] : [D(`= ${piT(per)}`)]), D(`\\max = ${c} + ${Math.abs(a)}`), D(`= ${c + Math.abs(a)}`), D(`\\min = ${c} - ${Math.abs(a)}`), D(`= ${c - Math.abs(a)}`)], c: numsT(['Period', 'Max', 'Min'], [per.v * Math.PI, c + Math.abs(a), c - Math.abs(a)], 0.001) }; },
  r => { const pr = r.pick([['\\cos\\frac{5\\pi}{6}', '-\\frac{\\sqrt{3}}{2}', -Math.sqrt(3) / 2], ['\\sin\\frac{4\\pi}{3}', '-\\frac{\\sqrt{3}}{2}', -Math.sqrt(3) / 2], ['\\tan\\frac{3\\pi}{4}', '-1', -1], ['\\cos\\frac{7\\pi}{4}', '\\frac{\\sqrt{2}}{2}', Math.SQRT2 / 2], ['\\tan\\frac{\\pi}{6}', '\\frac{\\sqrt{3}}{3}', Math.sqrt(3) / 3], ['\\sin\\frac{11\\pi}{6}', '-\\frac{1}{2}', -0.5]]);
    return { q: `Determine the exact value of ${m(pr[0])}.`, a: m(pr[1]), s: ['Use the special triangles and the CAST rule:', D(`${pr[0]} = ${pr[1]}`)], c: num(pr[2], 0.001) }; });
add('4.1', 'h',
  r => { const M = r.i(3, 10), mn = M - 2 * r.i(1, 4), k = r.pick([2, 3, 4]), a = (M - mn) / 2, c = (M + mn) / 2;
    return { q: `A sinusoidal function has a maximum of ${M}, a minimum of ${mn}, a period of ${m(piT(q(2, k)))}, and a maximum at ${m('x = 0')}. Write an equation using cosine.`, a: m(`y = ${cf(a)}\\cos(${k}x)${sg(c)}`), s: [D(`a = \\frac{${M} - ${P(mn)}}{2}`), D(`= ${a}`), D(`k = \\frac{2\\pi}{${piT(q(2, k))}}`), D(`= ${k}`), D(`c = \\frac{${M} + ${P(mn)}}{2}`), D(`= ${c}`)], c: nums(['a', 'k', 'c'], [a, k, c]) }; },
  r => { const pr = r.pick([['\\sin x = \\frac{1}{2}', ['\\frac{\\pi}{6}', '\\frac{5\\pi}{6}'], [Math.PI / 6, 5 * Math.PI / 6]], ['\\cos x = -\\frac{1}{2}', ['\\frac{2\\pi}{3}', '\\frac{4\\pi}{3}'], [2 * Math.PI / 3, 4 * Math.PI / 3]], ['\\tan x = 1', ['\\frac{\\pi}{4}', '\\frac{5\\pi}{4}'], [Math.PI / 4, 5 * Math.PI / 4]], ['\\sin x = -\\frac{\\sqrt{2}}{2}', ['\\frac{5\\pi}{4}', '\\frac{7\\pi}{4}'], [5 * Math.PI / 4, 7 * Math.PI / 4]]]);
    return { q: `Solve ${m(pr[0])} for ${m('x \\in [0, 2\\pi]')}.`, a: m(`x = ${pr[1].join(',\\ ')}`), s: ['Find the related acute angle, then use the CAST rule for the quadrants:', D(`x = ${pr[1].join(',\\ ')}`)], c: setT('x', pr[2], 0.011) }; });

/* ---------- 4.2 Derivatives of Sine and Cosine ---------- */
add('4.2', 'e',
  r => { const a = r.nz(-6, 6), b = r.nz(-6, 6);
    return { q: `For ${m(`y = ${cf(a)}\\sin x${b > 0 ? ' + ' : ' - '}${Math.abs(b) === 1 ? '' : Math.abs(b)}\\cos x`)}, evaluate ${m("y'(0)")}.`, a: m(String(a)), s: [D(`y' = ${cf(a)}\\cos x${-b > 0 ? ' + ' : ' - '}${Math.abs(b) === 1 ? '' : Math.abs(b)}\\sin x`), D(`y'(0) = ${a}(1)${sg(-b)}(0)`), D(`= ${a}`)], c: num(a) }; },
  r => { const pr = r.pick([['\\frac{\\pi}{3}', '\\frac{1}{2}', 0.5], ['\\frac{\\pi}{6}', '\\frac{\\sqrt{3}}{2}', Math.sqrt(3) / 2], ['\\frac{\\pi}{4}', '\\frac{\\sqrt{2}}{2}', Math.SQRT2 / 2], ['\\frac{2\\pi}{3}', '-\\frac{1}{2}', -0.5], ['\\pi', '-1', -1]]);
    return { q: `Determine the exact slope of the tangent to ${m('y = \\sin x')} at ${m(`x = ${pr[0]}`)}.`, a: m(pr[1]), s: [D("y' = \\cos x"), D(`y'\\left(${pr[0]}\\right) = \\cos ${pr[0]}`), D(`= ${pr[1]}`)], c: num(pr[2], 0.001) }; });
add('4.2', 'm',
  r => { const a = r.nz(-5, 5), k = r.nz(-6, 6), right = `${2 * a}x${-k > 0 ? ' + ' : ' - '}${Math.abs(k) === 1 ? '' : Math.abs(k)}\\sin x`;
    return { q: `Differentiate ${m(`y = ${cf(a)}x^{2}${k > 0 ? ' + ' : ' - '}${Math.abs(k) === 1 ? '' : Math.abs(k)}\\cos x`)}.`, a: m(`y' = ${right}`), s: [D(`y' = ${right}`)], c: mc(r, right, [`${2 * a}x${k > 0 ? ' + ' : ' - '}${Math.abs(k) === 1 ? '' : Math.abs(k)}\\sin x`, `${2 * a}x${-k > 0 ? ' + ' : ' - '}${Math.abs(k) === 1 ? '' : Math.abs(k)}\\cos x`, `${a}x${-k > 0 ? ' + ' : ' - '}${Math.abs(k) === 1 ? '' : Math.abs(k)}\\sin x`]) }; },
  r => { const a = r.nz(-6, 6), pr = r.pick([['0', 0], ['\\frac{\\pi}{3}', Math.PI / 3], ['\\frac{\\pi}{2}', Math.PI / 2], ['\\pi', Math.PI]]), v = -a * Math.cos(pr[1]);
    return { q: `For ${m(`y = ${cf(a)}\\cos x`)}, find ${m("y''")} and evaluate it at ${m(`x = ${pr[0]}`)}.`, a: m(`y'' = ${cf(-a)}\\cos x,\\ ${String(+(Math.abs(v) < 1e-9 ? 0 : v).toFixed(2))}`), s: [D(`y' = ${cf(-a)}\\sin x`), D(`y'' = ${cf(-a)}\\cos x`), D(`y''\\left(${pr[0]}\\right) = ${cf(-a)}\\cos ${pr[0]}`), D(`= ${String(+(Math.abs(v) < 1e-9 ? 0 : v).toFixed(2))}`)], c: num(v, 0.001) }; });
add('4.2', 'h',
  r => { const a = r.pick([1, 2, 3]);
    return { q: `Find the values of ${m('x')} in ${m('[0, 2\\pi]')} where the tangent to ${m(`y = ${a === 1 ? '' : a}\\sin x + ${a === 1 ? '' : a}\\cos x`)} is horizontal.`, a: m('x = \\frac{\\pi}{4},\\ \\frac{5\\pi}{4}'), s: [D(`y' = ${a === 1 ? '' : a}\\cos x - ${a === 1 ? '' : a}\\sin x`), D('\\cos x - \\sin x = 0'), D('\\tan x = 1'), D('x = \\frac{\\pi}{4},\\ \\frac{5\\pi}{4}')], c: setT('x', [Math.PI / 4, 5 * Math.PI / 4], 0.011) }; },
  r => { const [a, b, c] = r.pick([[3, 4, 5], [5, 12, 13], [8, 6, 10], [6, 8, 10]]);
    return { q: `Use the derivative to find the maximum value of ${m(`y = ${a}\\sin x + ${b}\\cos x`)}.`, a: m(String(c)), s: [D(`y' = ${a}\\cos x - ${b}\\sin x`), D(`${a}\\cos x - ${b}\\sin x = 0`), D(`\\tan x = \\frac{${a}}{${b}}`), `In quadrant I, ${m(`\\sin x = \\frac{${a}}{${c}}`)} and ${m(`\\cos x = \\frac{${b}}{${c}}`)}:`, D(`y = ${a}\\left(\\frac{${a}}{${c}}\\right) + ${b}\\left(\\frac{${b}}{${c}}\\right)`), D(`= \\frac{${a * a + b * b}}{${c}}`), D(`= ${c}`)], c: num(c) }; });

/* ---------- 4.4 Applications of Trigonometric Derivatives ---------- */
add('4.4', 'e',
  r => { const A = r.i(3, 15), k = r.pick([2, 3, 4, 6]);
    return { q: `A pendulum's displacement is ${m(`s(t) = ${A}\\sin(${k}\\pi t)`)} cm after ${m('t')} seconds. State the maximum displacement and the period.`, a: m(`${A}\\text{ cm},\\ ${q(2, k).tex()}\\text{ s}`), s: [D(`\\text{max} = ${A}`), D(`\\text{period} = \\frac{2\\pi}{${k}\\pi}`), D(`= ${q(2, k).tex()}\\text{ s}`)], c: nums(['Max (cm)', 'Period (s)'], [A, q(2, k)]) }; },
  r => { const A = r.i(3, 12), k = r.pick([2, 3, 4]), t = r.pick([0.1, 0.25, 0.5, 1]), v = A * k * Math.cos(k * t);
    return { q: `A particle's position is ${m(`s(t) = ${A}\\sin(${k}t)`)} cm. Determine its velocity at ${m(`t = ${t}`)} s, to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ cm/s}`), s: [D(`v(t) = ${A * k}\\cos(${k}t)`), D(`v(${t}) = ${A * k}\\cos(${+(k * t).toFixed(2)})`), D(`\\approx ${d2(v)}\\text{ cm/s}`)], c: num(v, 0.011) }; });
add('4.4', 'm',
  r => { const A = r.i(2, 10), k = r.pick([2, 3, 4, 5]);
    return { q: `A mass on a spring has position ${m(`x(t) = ${A}\\cos(${k}\\pi t)`)} cm. Determine its maximum speed, exactly and to two decimal places.`, a: m(`${A * k}\\pi \\approx ${d2(A * k * Math.PI)}\\text{ cm/s}`), s: [D(`v(t) = ${-A * k}\\pi\\sin(${k}\\pi t)`), 'The greatest value of ' + m('|\\sin|') + ' is 1:', D(`|v|_{\\max} = ${A * k}\\pi`), D(`\\approx ${d2(A * k * Math.PI)}\\text{ cm/s}`)], c: num(A * k * Math.PI, 0.011) }; },
  r => { const A = r.i(3, 10), k = r.pick([1, 2, 3]), t = r.pick([0.5, 1, 1.5, 2]), a = -A * k * k * Math.sin(k * t);
    return { q: `A particle's position is ${m(`s(t) = ${A}\\sin(${k === 1 ? '' : k}t)`)} m. Determine its acceleration at ${m(`t = ${t}`)} s, to two decimal places.`, a: m(`\\approx ${d2(a)}\\text{ m/s}^{2}`), s: [D(`v(t) = ${A * k}\\cos(${k === 1 ? '' : k}t)`), D(`a(t) = ${-A * k * k}\\sin(${k === 1 ? '' : k}t)`), D(`a(${t}) \\approx ${d2(a)}\\text{ m/s}^{2}`)], c: num(a, 0.011) }; });
add('4.4', 'h',
  r => { const A = r.i(3, 10), k = r.pick([2, 4, 5]), t = q(1, 2 * k);
    return { q: `A particle's position is ${m(`s(t) = ${A}\\sin(${k}\\pi t)`)} cm. When does the particle first reach its maximum speed for ${m('t > 0')}, and what is that speed?`, a: m(`t = ${t.tex()}\\text{ s},\\ ${A * k}\\pi\\text{ cm/s}`), s: [D(`v(t) = ${A * k}\\pi\\cos(${k}\\pi t)`), `The speed is greatest when ${m(`|\\cos(${k}\\pi t)| = 1`)}, which first happens (for t > 0) when ${m(`${k}\\pi t = \\pi`)}:`, D(`t = ${t.tex()}`), D(`|v| = ${A * k}\\pi`)], c: numsT(['Time (s)', 'Speed (cm/s)'], [t.v, A * k * Math.PI], 0.011) }; },
  r => { const a = r.i(2, 5), c = a + r.i(5, 10), t = r.pick([1, 2, 4, 5, 7]), v = -a * Math.PI / 6 * Math.sin(Math.PI * t / 6);
    return { q: `The depth of water in a harbour is ${m(`d(t) = ${a}\\cos\\left(\\frac{\\pi}{6}t\\right) + ${c}`)} metres, ${m('t')} hours after midnight. How fast is the depth changing at ${t}:00 a.m.? Round to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ m/h}`), s: [D(`d'(t) = -\\frac{${a}\\pi}{6}\\sin\\left(\\frac{\\pi}{6}t\\right)`), D(`d'(${t}) = -\\frac{${a}\\pi}{6}\\sin\\left(\\frac{${t}\\pi}{6}\\right)`), D(`\\approx ${d2(v)}\\text{ m/h}`)], c: num(v, 0.011) }; });

/* ---------- 5.1 Exponential and logarithm review ---------- */
add('5.1', 'e',
  r => { const b = r.pick([2, 3, 5]), k = r.i(2, 5);
    return { q: `Evaluate ${m(`\\log_{${b}} ${b ** k}`)}.`, a: m(String(k)), s: [D(`${b ** k} = ${b}^{${k}}`), D(`\\log_{${b}} ${b}^{${k}} = ${k}`)], c: num(k) }; },
  r => { const k = r.i(3, 7), c = r.i(-3, 3);
    return { q: `Solve ${m(`2^{x${sg(c)}} = ${2 ** k}`)}.`, a: m(`x = ${k - c}`), s: [D(`2^{x${sg(c)}} = 2^{${k}}`), D(`x${sg(c)} = ${k}`), D(`x = ${k - c}`)], c: num(k - c) }; });
add('5.1', 'm',
  r => { const a = r.pick([2, 3]), b = r.pick([5, 7]), x = Math.log(a) / (Math.log(b) - Math.log(a));
    return { q: `Solve ${m(`${a}^{x + 1} = ${b}^{x}`)}, to three decimal places.`, a: m(`x \\approx ${r3(x)}`), s: [D(`(x + 1)\\log ${a} = x\\log ${b}`), D(`x\\log ${a} - x\\log ${b} = -\\log ${a}`), D(`x = \\frac{\\log ${a}}{\\log ${b} - \\log ${a}}`), D(`\\approx ${r3(x)}`)], c: num(x, 0.002) }; },
  r => { const b = r.pick([2, 3, 6]), [p, s] = r.pick([[4, 2], [12, 3], [18, 2], [24, 9]]).map(x => x), prod = p * s, k = Math.log(prod) / Math.log(b); if (Math.abs(k - Math.round(k)) > 1e-9) return null;
    return { q: `Evaluate ${m(`\\log_{${b}} ${p} + \\log_{${b}} ${s}`)}.`, a: m(String(Math.round(k))), s: [D(`= \\log_{${b}} ${prod}`), D(`= ${Math.round(k)}`)], c: num(Math.round(k)) }; });
add('5.1', 'h',
  r => { const A0 = r.pick([100, 200, 400]), hl = r.pick([4, 6, 10]), f = r.pick([0.1, 0.2, 0.3]), t = hl * Math.log(f) / Math.log(0.5);
    return { q: `A ${A0} mg sample has a half-life of ${hl} days. How long until ${A0 * f} mg remains? Round to two decimal places.`, a: m(`\\approx ${d2(t)}\\text{ days}`), s: [D(`${A0 * f} = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`), D(`${f} = 0.5^{\\frac{t}{${hl}}}`), D(`t = \\frac{${hl}\\log ${f}}{\\log 0.5}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; },
  r => { const rate = r.pick([3, 4, 5, 6]), n = r.pick([1, 4, 12]), i = rate / 100 / n, t = Math.log(2) / (n * Math.log(1 + i));
    return { q: `How long will it take an investment to double at ${rate}% per year, compounded ${n === 1 ? 'annually' : n === 4 ? 'quarterly' : 'monthly'}? Round to two decimal places.`, a: m(`\\approx ${d2(t)}\\text{ years}`), s: [D(`2 = \\left(1 + ${+i.toFixed(6)}\\right)^{${n === 1 ? '' : n}t}`), D(`t = \\frac{\\log 2}{${n === 1 ? '' : n}\\log ${+(1 + i).toFixed(6)}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });

/* ---------- 5.2 The Number e and Natural Logarithms ---------- */
add('5.2', 'e',
  r => { const k = r.i(2, 9);
    return { q: `Evaluate ${m(`e^{\\ln ${k}}`)}.`, a: m(String(k)), s: [`${m('e^{x}')} and ${m('\\ln x')} are inverses:`, D(`e^{\\ln ${k}} = ${k}`)], c: num(k) }; },
  r => { const a = r.i(2, 6), b = r.i(2, 5);
    return { q: `Evaluate ${m(`${a}\\ln e + ${b}\\ln 1`)}.`, a: m(String(a)), s: [D('\\ln e = 1'), D('\\ln 1 = 0'), D(`${a}(1) + ${b}(0) = ${a}`)], c: num(a) }; });
add('5.2', 'm',
  r => { const k = r.pick([-1, 1.5, 2, 0.5, 3]), x = Math.exp(k);
    return { q: `Solve ${m(`\\ln x = ${k}`)}, to three decimal places.`, a: m(`x = e^{${k}} \\approx ${r3(x)}`), s: [D(`x = e^{${k}}`), D(`\\approx ${r3(x)}`)], c: num(x, 0.002) }; },
  r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), s = a + b;
    return { q: `Simplify ${m(`\\ln(e^{${a}x} \\cdot e^{${b}x})`)}.`, a: m(s === 0 ? '0' : `${cf(s)}x`), s: [D(`= \\ln e^{${a}x + ${P(b)}x}`), D(`= ${s === 0 ? '0' : `${cf(s)}x`}`)], c: num(s) }; });
add('5.2', 'h',
  r => { const [p, s] = r.distinct(2, 1, 6).sort((u, v) => u - v), xs = [Math.log(p), Math.log(s)];
    return { q: `Solve ${m(`e^{2x} - ${p + s}e^{x} + ${p * s} = 0`)}. Give exact answers and decimals to three decimal places.`, a: m(`x = \\ln ${p},\\ \\ln ${s}`.replace('\\ln 1', '0')), s: [`Let ${m('k = e^{x}')}:`, D(`k^{2} - ${p + s}k + ${p * s} = 0`), D(`(k - ${p})(k - ${s}) = 0`), D(`e^{x} = ${p} \\text{ or } e^{x} = ${s}`), D(`x = \\ln ${p} \\approx ${r3(xs[0])} \\text{ or } x = \\ln ${s} \\approx ${r3(xs[1])}`)], c: setT('x', xs, 0.002) }; });

/* ---------- 5.3 Derivatives of Exponential Functions ---------- */
add('5.3', 'e',
  r => { const a = r.nz(-8, 8), x0 = r.pick([0, 1, -1]), v = a * Math.exp(x0);
    return { q: `For ${m(`f(x) = ${cf(a)}e^{x}`)}, find ${m(`f'(${x0})`)}${x0 ? ', to two decimal places' : ''}.`, a: m(x0 ? `\\approx ${d2(v)}` : String(a)), s: [D(`f'(x) = ${cf(a)}e^{x}`), D(`f'(${x0}) = ${cf(a)}e^{${x0}}`), D(x0 ? `\\approx ${d2(v)}` : `= ${a}`)], c: num(v, 0.011) }; },
  r => { const k = r.nz(-5, 5), a = r.nz(-4, 4);
    return { q: `For ${m(`f(x) = ${cf(a)}e^{${k}x}`)}, find ${m("f'(0)")}.`, a: m(String(a * k)), s: [D(`f'(x) = ${a * k}e^{${k}x}`), D(`f'(0) = ${a * k}e^{0}`), D(`= ${a * k}`)], c: num(a * k) }; });
add('5.3', 'm',
  r => { const b = r.pick([2, 3, 5, 10]), x0 = r.i(1, 3), v = b ** x0 * Math.log(b);
    return { q: `For ${m(`f(x) = ${b}^{x}`)}, find ${m(`f'(${x0})`)} to two decimal places.`, a: m(`\\approx ${d2(v)}`), s: [D(`f'(x) = ${b}^{x}\\ln ${b}`), D(`f'(${x0}) = ${b ** x0}\\ln ${b}`), D(`\\approx ${d2(v)}`)], c: num(v, 0.011) }; },
  r => { const k = r.nz(-3, 3), c = r.i(-4, 4), x0 = r.pick([0, 1]), v = k * Math.exp(k * x0 + c);
    return { q: `Differentiate ${m(`y = e^{${cf(k)}x${sg(c)}}`)} and evaluate ${m(`y'(${x0})`)} to two decimal places.`, a: m(`y' = ${k}e^{${cf(k)}x${sg(c)}};\\ \\approx ${d2(v)}`), s: [D(`y' = e^{${cf(k)}x${sg(c)}} \\cdot ${P(k)}`), D(`y'(${x0}) = ${k}e^{${k * x0 + c}}`), D(`\\approx ${d2(v)}`)], c: num(v, 0.011) }; });
add('5.3', 'h',
  r => { const k = r.pick([2, 3, 4, 5]), x = Math.log(k), y = k - k * x;
    return { q: `Find the point on ${m(`y = e^{x} - ${k}x`)} where the tangent is horizontal. Give exact coordinates and decimals to two decimal places.`, a: m(`(\\ln ${k}, ${k} - ${k}\\ln ${k}) \\approx (${d2(x)}, ${d2(y)})`), s: [D(`y' = e^{x} - ${k}`), D(`e^{x} = ${k}`), D(`x = \\ln ${k}`), D(`y = e^{\\ln ${k}} - ${k}\\ln ${k}`), D(`= ${k} - ${k}\\ln ${k}`), D(`\\approx ${d2(y)}`)], c: numsT(['x', 'y'], [x, y]) }; },
  r => { const a = r.pick([1, 2, 3]), x = -1 / a, y = x * Math.exp(a * x);
    return { q: `Find the local minimum point of ${m(`y = xe^{${a === 1 ? '' : a}x}`)}. Round to three decimal places.`, a: m(`\\left(-\\frac{1}{${a}}, ${r3(y)}\\right)`.replace('\\frac{1}{1}', '1')), s: [D(`y' = e^{${a === 1 ? '' : a}x} + ${a === 1 ? '' : a}xe^{${a === 1 ? '' : a}x}`), D(`= e^{${a === 1 ? '' : a}x}(1 + ${a === 1 ? '' : a}x)`), `${m('e^{' + (a === 1 ? '' : a) + 'x} > 0')}, so ${m(`1 + ${a === 1 ? '' : a}x = 0`)}:`, D(`x = ${q(-1, a).tex()}`), signChart([q(-1, a)], ['-', '+']), D(`y = ${q(-1, a).tex()}e^{-1}`), D(`\\approx ${r3(y)}`)], c: numsT(['x', 'y'], [x, y], 0.002) }; });

/* ---------- 5.5 Applications of Exponential Functions ---------- */
add('5.5', 'e',
  r => { const P0 = r.pick([200, 500, 1000]), k = r.pick([0.02, 0.04, 0.05, 0.1]);
    return { q: `A population is ${m(`P(t) = ${P0}e^{${k}t}`)}. Determine the initial population and the initial rate of growth.`, a: m(`${P0},\\ ${+(P0 * k).toFixed(2)}\\text{ per unit time}`), s: [D(`P(0) = ${P0}`), D(`P'(t) = ${+(P0 * k).toFixed(2)}e^{${k}t}`), D(`P'(0) = ${+(P0 * k).toFixed(2)}`)], c: nums(['Initial', 'Initial rate'], [P0, +(P0 * k).toFixed(2)]) }; },
  r => { const A0 = r.pick([80, 120, 300]), hl = r.pick([3, 5, 6]), t = r.pick([hl, 2 * hl, 3 * hl]), A = A0 * 0.5 ** (t / hl);
    return { q: `A sample decays as ${m(`A(t) = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`)} mg after ${m('t')} days. How much remains after ${t} days?`, a: m(`${A}\\text{ mg}`), s: [D(`A(${t}) = ${A0}\\left(\\frac{1}{2}\\right)^{${t / hl}}`), D(`= ${A}\\text{ mg}`)], c: num(A) }; });
add('5.5', 'm',
  r => { const A0 = r.pick([1000, 2000, 5000]), g = r.pick([1.04, 1.05, 1.06]), t = r.i(3, 10), v = A0 * g ** t * Math.log(g);
    return { q: `An investment grows as ${m(`A(t) = ${A0}(${g})^{t}`)} dollars. How fast is it growing after ${t} years? Round to two decimal places.`, a: m(`\\approx \\$${d2(v)}\\text{ per year}`), s: [D(`A'(t) = ${A0}(${g})^{t}\\ln ${g}`), D(`A'(${t}) = ${A0}(${g})^{${t}}\\ln ${g}`), D(`\\approx ${d2(v)}`)], c: num(v, 0.02) }; },
  r => { const P0 = r.pick([100, 500, 800]), k = r.pick([0.05, 0.1, 0.2]), R = r.pick([2, 3, 4]) * P0 * k, t = Math.log(R / (P0 * k)) / k;
    return { q: `A culture grows as ${m(`N(t) = ${P0}e^{${k}t}`)}, ${m('t')} in hours. When will it be growing at ${R} per hour? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ h}`), s: [D(`N'(t) = ${+(P0 * k).toFixed(2)}e^{${k}t}`), D(`${+(P0 * k).toFixed(2)}e^{${k}t} = ${R}`), D(`e^{${k}t} = ${R / (P0 * k)}`), D(`t = \\frac{\\ln ${R / (P0 * k)}}{${k}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });
add('5.5', 'h',
  r => { const Ta = r.pick([18, 20, 22]), T0 = r.pick([80, 90, 95]), k = r.pick([0.05, 0.08, 0.1]), t = r.i(5, 20), v = -k * (T0 - Ta) * Math.exp(-k * t);
    return { q: `A drink cools as ${m(`T(t) = ${Ta} + ${T0 - Ta}e^{-${k}t}`)} °C after ${m('t')} minutes. How fast is it cooling after ${t} minutes? Round to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ °C/min}`), s: [D(`T'(t) = ${-(T0 - Ta) * k === Math.round(-(T0 - Ta) * k) ? -(T0 - Ta) * k : +(-(T0 - Ta) * k).toFixed(2)}e^{-${k}t}`), D(`T'(${t}) \\approx ${d2(v)}`), `It is cooling at about ${d2(-v)} °C per minute.`], c: num(v, 0.011) }; },
  r => { const A0 = r.pick([100, 200, 500]), k = r.pick([0.05, 0.1, 0.2]), R = r.pick([2, 3, 5]), t = Math.log(A0 * k / R) / k; if (t <= 0) return null;
    return { q: `A substance decays as ${m(`A(t) = ${A0}e^{-${k}t}`)} grams, ${m('t')} in years. When is it decaying at ${R} g per year? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ years}`), s: [D(`A'(t) = -${+(A0 * k).toFixed(2)}e^{-${k}t}`), D(`-${+(A0 * k).toFixed(2)}e^{-${k}t} = -${R}`), D(`e^{-${k}t} = ${+(R / (A0 * k)).toFixed(4)}`), D(`t = \\frac{\\ln ${+(R / (A0 * k)).toFixed(4)}}{-${k}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });

/* ---------- Applications 1.A to 5.A ---------- */
add('1.A', 'e',
  r => { const L = r.pick([100, 150, 200]), t1 = r.i(1, 3), t2 = t1 + r.i(1, 3), s = t => L * t / (t + 1), v = (s(t2) - s(t1)) / (t2 - t1);
    return { q: `A runner's distance, in metres, after ${m('t')} seconds is ${m(`d(t) = \\frac{${L}t}{t + 1}`)}. Determine the average speed from ${m(`t = ${t1}`)} to ${m(`t = ${t2}`)} s, to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ m/s}`), s: [D(`d(${t2}) = ${d2(s(t2))}`), D(`d(${t1}) = ${d2(s(t1))}`), D(`\\frac{${d2(s(t2))} - ${d2(s(t1))}}{${t2 - t1}}`), D(`\\approx ${d2(v)}\\text{ m/s}`)], c: num(v, 0.011) }; },
  r => { const c0 = r.pick([20, 25, 30]), k = r.pick([2, 3, 5]), [a, b] = [r.i(0, 3), r.i(4, 8)], C = n => c0 * n - k * n * n * 0 + 100, v = c0;
    const f = n => 500 + c0 * n + k * n * n, A = (f(b) - f(a)) / (b - a);
    return { q: `The cost, in dollars, to make ${m('n')} chairs is ${m(`C(n) = 500 + ${c0}n + ${k}n^{2}`)}. Determine the average rate of change of the cost from ${m(`n = ${a}`)} to ${m(`n = ${b}`)}.`, a: m(`\\$${A}\\text{ per chair}`), s: [D(`C(${b}) = ${f(b)}`), D(`C(${a}) = ${f(a)}`), D(`\\frac{${f(b)} - ${f(a)}}{${b} - ${a}}`), D(`= ${A}`)], c: num(A) }; });
add('1.A', 'm',
  r => { const k = r.pick([2, 3, 4]), r0 = r.i(2, 8), v = 2 * Math.PI * r0 * k;
    return { q: `A circular ripple's area is ${m('A(r) = \\pi r^{2}')}. Use a limit to find the rate of change of the area with respect to the radius when ${m(`r = ${r0}`)} cm, exactly.`, a: m(`${2 * r0}\\pi\\text{ cm}^{2}\\text{/cm}`), s: [D(`\\lim_{h \\to 0} \\frac{\\pi(${r0} + h)^{2} - \\pi(${r0})^{2}}{h}`), D(`= \\lim_{h \\to 0} \\pi(${2 * r0} + h)`), D(`= ${2 * r0}\\pi`)], c: num(2 * r0 * Math.PI, 0.01) }; },
  r => { const a = r.i(1, 3), b = r.i(10, 30), t0 = r.i(1, 5), v = b - 2 * a * t0;
    return { q: `A tank holds ${m(`V(t) = ${b * 10} + ${b}t - ${cf(a)}t^{2}`)} litres after ${m('t')} minutes. Use a limit to determine the rate of change of the volume at ${m(`t = ${t0}`)} min. Is the tank filling or draining?`, a: m(`${v}\\text{ L/min}`) + `; ${v > 0 ? 'filling' : v < 0 ? 'draining' : 'neither'}`, s: [D(`\\lim_{h \\to 0} \\frac{V(${t0} + h) - V(${t0})}{h}`), D(`= \\lim_{h \\to 0} (${b} - ${2 * a * t0} - ${cf(a)}h)`), D(`= ${v}`)], c: num(v) }; });
add('1.A', 'h',
  r => { const p = r.i(2, 5), a = r.pick([3, 4, 5]), k = r.pick([2, 3]), b = a * p - k * p;
    return { q: `A parking garage charges ${m(`C(t) = \\begin{cases} ${a}t, & 0 < t \\le ${p} \\\\ ${k}t + b, & t > ${p} \\end{cases}`)} dollars for ${m('t')} hours. Determine ${m('b')} so that the cost function is continuous.`, a: m(`b = ${b}`), s: [D(`\\lim_{t \\to ${p}^{-}} C(t) = ${a}(${p})`), D(`= ${a * p}`), D(`${k}(${p}) + b = ${a * p}`), D(`b = ${b}`)], c: num(b) }; },
  r => { const v0 = r.pick([20, 25, 30]), H0 = r.pick([0, 10, 20]), T = (v0 + Math.sqrt(v0 * v0 + 20 * H0)) / 10, vT = v0 - 10 * T;
    return { q: `A ball is thrown upward from ${H0} m: ${m(`h(t) = -5t^{2} + ${v0}t${sg(H0)}`)}. Use the limit definition to find ${m('v(t)')}, then find its velocity when it hits the ground. Round to two decimal places.`, a: m(`v(t) = -10t + ${v0};\\ \\approx ${d2(vT)}\\text{ m/s}`), s: [D(`v(t) = \\lim_{h \\to 0} \\frac{-5(t + h)^{2} + ${v0}(t + h) + 5t^{2} - ${v0}t}{h}`), D(`= \\lim_{h \\to 0} (-10t - 5h + ${v0})`), D(`= -10t + ${v0}`), D(`-5t^{2} + ${v0}t${sg(H0)} = 0`), D(`t \\approx ${d2(T)}`), D(`v \\approx ${d2(vT)}\\text{ m/s}`)], c: num(vT, 0.02) }; });
add('2.A', 'e',
  r => { const a = r.i(1, 3), b = r.i(2, 9), c = r.i(5, 20), t0 = r.i(1, 4), v = 3 * a * t0 * t0 - 2 * b * t0 + c;
    return { q: `A particle moves with position ${m(`s(t) = ${PT([a, -b, c, 0], 't')}`)} metres. Determine its velocity at ${m(`t = ${t0}`)} s.`, a: m(`${v}\\text{ m/s}`), s: [D(`v(t) = ${PT([3 * a, -2 * b, c], 't')}`), D(`v(${t0}) = ${v}`)], c: num(v) }; },
  r => { const F = r.pick([1000, 2000]), a = r.pick([10, 15, 20]), b = r.pick([0.01, 0.02, 0.05]), x = r.pick([100, 200, 300]), mc0 = a + 2 * b * x;
    return { q: `The cost to make ${m('x')} items is ${m(`C(x) = ${F} + ${a}x + ${b}x^{2}`)} dollars. Determine the marginal cost ${m("C'(x)")} at ${m(`x = ${x}`)}.`, a: m(`\\$${+mc0.toFixed(2)}\\text{ per item}`), s: [D(`C'(x) = ${a} + ${+(2 * b).toFixed(2)}x`), D(`C'(${x}) = ${+mc0.toFixed(2)}`)], c: num(mc0, 0.011) }; });
add('2.A', 'm',
  r => { const k = r.pick([2, 3, 4]), r0 = r.i(2, 6), v = 4 * Math.PI * r0 * r0 * k;
    return { q: `A spherical balloon's radius grows as ${m(`r(t) = ${k}t`)} cm. The volume is ${m('V = \\frac{4}{3}\\pi r^{3}')}. Use the chain rule to find ${m("\\frac{dV}{dt}")} when ${m(`r = ${r0 * k}`)} cm, exactly.`, a: m(`${4 * r0 * r0 * k ** 3}\\pi\\text{ cm}^{3}\\text{/s}`), s: [D(`\\frac{dV}{dt} = 4\\pi r^{2}\\cdot\\frac{dr}{dt}`), D(`= 4\\pi(${r0 * k})^{2}(${k})`), D(`= ${4 * r0 * r0 * k ** 3}\\pi`)], c: num(4 * r0 * r0 * k ** 3 * Math.PI, 0.1) }; },
  r => { const a = r.pick([5, 10]), b = r.i(20, 60), x = b / (2 * a) * 0 + r.i(5, 20), p = x => b - x / a, R = x * p(x), dR = b - 2 * x / a;
    return { q: `The price for ${m('x')} items is ${m(`p(x) = ${b} - \\frac{x}{${a}}`)} dollars. Use the product rule to find the marginal revenue ${m("R'(x)")} for ${m('R(x) = x \\cdot p(x)')}, and evaluate it at ${m(`x = ${x}`)}.`, a: m(`R'(x) = ${b} - \\frac{2x}{${a}};\\ ${q(b * a - 2 * x, a).tex()}`), s: [D(`R'(x) = (1)\\left(${b} - \\frac{x}{${a}}\\right) + x\\left(-\\frac{1}{${a}}\\right)`), D(`= ${b} - \\frac{2x}{${a}}`), D(`R'(${x}) = ${q(b * a - 2 * x, a).tex()}`)], c: num(q(b * a - 2 * x, a)) }; });
add('2.A', 'h',
  r => { const [p, s] = r.distinct(2, 1, 8).sort((u, v) => u - v), c = r.i(0, 9), A = [1, -1.5 * (p + s), 3 * p * s, c]; if (!Number.isInteger(A[1])) return null;
    return { q: `A particle has position ${m(`s(t) = ${PT(A, 't')}`)} metres, ${m('t \\ge 0')}. Find the total distance travelled from ${m('t = 0')} to ${m(`t = ${s}`)} s.`, a: m(`${Math.abs(ev(A, p).v - c) + Math.abs(ev(A, s).v - ev(A, p).v)}\\text{ m}`), s: [D(`v(t) = 3(t - ${p})(t - ${s})`), `The particle changes direction at ${m(`t = ${p}`)}.`, D(`s(0) = ${c}`), D(`s(${p}) = ${ev(A, p).tex()}`), D(`s(${s}) = ${ev(A, s).tex()}`), D(`|${ev(A, p).tex()} - ${c}| + |${ev(A, s).tex()} - ${ev(A, p).ptex()}| = ${Math.abs(ev(A, p).v - c) + Math.abs(ev(A, s).v - ev(A, p).v)}`)], c: num(Math.abs(ev(A, p).v - c) + Math.abs(ev(A, s).v - ev(A, p).v)) }; },
  r => { const k = r.pick([2, 4, 5]), L = r.pick([3, 5, 10]), x0 = r.i(1, 4), dx = r.pick([0.5, 1, 2]); const y = Math.sqrt(L * L - x0 * x0); if (x0 >= L) return null; const dy = -x0 * dx / y;
    return { q: `A ${L} m ladder slides down a wall. The foot moves away from the wall at ${dx} m/s. How fast is the top sliding down when the foot is ${x0} m from the wall? Round to two decimal places.`, a: m(`\\approx ${d2(-dy)}\\text{ m/s}`), s: [D(`x^{2} + y^{2} = ${L * L}`), D(`2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0`), D(`y = \\sqrt{${L * L} - ${x0 * x0}}`), D(`\\approx ${d2(y)}`), D(`\\frac{dy}{dt} = -\\frac{${x0}(${dx})}{${d2(y)}}`), D(`\\approx ${d2(dy)}\\text{ m/s}`), `The top slides down at about ${d2(-dy)} m/s.`], c: num(-dy, 0.02) }; });
add('3.A', 'e',
  r => { const S = r.pick([20, 40, 60, 100]);
    return { q: `The sum of two positive numbers is ${S}. Use calculus to find the numbers whose product is greatest.`, a: m(`${S / 2},\\ ${S / 2}`), s: [D(`P(x) = x(${S} - x)`), D(`P'(x) = ${S} - 2x`), D(`x = ${S / 2}`), signChart([S / 2], ['+', '-']), 'Increasing then decreasing: maximum.'], c: num(S / 2) }; },
  r => { const P0 = r.pick([40, 60, 80, 100]), s = P0 / 4;
    return { q: `A rectangle has a perimeter of ${P0} m. Use calculus to find the dimensions with the greatest area.`, a: m(`${s}\\text{ m} \\times ${s}\\text{ m}`), s: [D(`A(x) = x(${P0 / 2} - x)`), D(`A'(x) = ${P0 / 2} - 2x`), D(`x = ${s}`), `The width is ${m(`${P0 / 2} - ${s} = ${s}`)}: a square.`], c: num(s) }; });
add('3.A', 'm',
  r => { const F = r.pick([600, 800, 1200]), x = r.pick([10, 15, 20, 30]), A = x * F / (2 * x) * 0 + x * (F - 2 * x) / x; const L = F / 4;
    return { q: `A farmer has ${F} m of fencing to enclose a rectangular field beside a river (no fence along the river). Use calculus to find the dimensions with the greatest area.`, a: m(`${F / 4}\\text{ m} \\times ${F / 2}\\text{ m}`), s: [D(`A(x) = x(${F} - 2x)`), D(`A'(x) = ${F} - 4x`), D(`x = ${F / 4}`), D(`\\text{length} = ${F} - 2(${F / 4})`), D(`= ${F / 2}`), signChart([F / 4], ['+', '-'])], c: nums(['Width (m)', 'Length (m)'], [F / 4, F / 2]) }; },
  r => { const V = r.pick([500, 1000, 2000]), rr = Math.cbrt(V / (2 * Math.PI)), h = 2 * rr;
    return { q: `A closed can must hold ${V} cm³. Determine the radius and height that use the least metal. Round to two decimal places.`, a: m(`r \\approx ${d2(rr)}\\text{ cm},\\ h \\approx ${d2(h)}\\text{ cm}`), s: [D(`h = \\frac{${V}}{\\pi r^{2}}`), D(`A(r) = 2\\pi r^{2} + \\frac{${2 * V}}{r}`), D(`A'(r) = 4\\pi r - \\frac{${2 * V}}{r^{2}}`), D(`r^{3} = \\frac{${V}}{2\\pi}`), D(`r \\approx ${d2(rr)}`), D(`h \\approx ${d2(h)}`)], c: numsT(['Radius (cm)', 'Height (cm)'], [rr, h]) }; });
add('3.A', 'h',
  r => { const W = r.pick([12, 18, 24]), x = W / 6, V = x * (W - 2 * x) ** 2;
    return { q: `An open box is made from a ${W} cm square sheet by cutting equal squares from the corners. Find the side of the squares that gives the greatest volume, and the volume.`, a: m(`${x}\\text{ cm},\\ ${V}\\text{ cm}^{3}`), s: [D(`V(x) = x(${W} - 2x)^{2}`), D(`V'(x) = (${W} - 2x)(${W} - 6x)`), D(`x = ${x} \\text{ or } x = ${W / 2}`), `Only ${m(`x = ${x}`)} is in ${m(`(0, ${W / 2})`)}.`, signChart([x], ['+', '-']), D(`V(${x}) = ${V}`)], c: nums(['x (cm)', 'Volume (cm³)'], [x, V]) }; },
  r => { const p0 = r.pick([20, 30, 40]), n0 = r.pick([200, 300, 400]), k = r.pick([10, 20]), xm = (n0 / k - p0) / 2 * -1, best = (p0 + n0 / k) / 2, R = best * (n0 + k * (p0 - best));
    if (best <= 0 || best > p0) return null;
    return { q: `A store sells ${n0} items a week at $${p0} each. For each $1 decrease in price, ${k} more are sold. What price maximizes revenue?`, a: m(`\\$${d2(best)}`), s: [D(`R(x) = (${p0} - x)(${n0} + ${k}x)`), D(`R'(x) = -(${n0} + ${k}x) + ${k}(${p0} - x)`), D(`= ${k * p0 - n0} - ${2 * k}x`), D(`x = ${d2((k * p0 - n0) / (2 * k))}`), D(`\\text{price} = ${p0} - ${d2((k * p0 - n0) / (2 * k))}`), D(`= ${d2(best)}`)], c: num(best, 0.011) }; });
add('4.A', 'e',
  r => { const A = r.i(5, 15), k = r.pick([2, 3, 4]), t = r.pick([0.1, 0.125, 0.2, 0.3]), v = -A * k * Math.PI * Math.sin(k * Math.PI * t);
    return { q: `A mass on a spring has position ${m(`x(t) = ${A}\\cos(${k}\\pi t)`)} cm. Determine its velocity at ${m(`t = ${t}`)} s, to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ cm/s}`), s: [D(`v(t) = ${-A * k}\\pi\\sin(${k}\\pi t)`), D(`v(${t}) \\approx ${d2(v)}\\text{ cm/s}`)], c: num(v, 0.011) }; },
  r => { const a = r.i(10, 20), T = r.pick([20, 30, 40]);
    return { q: `A rider's height on a Ferris wheel is ${m(`h(t) = -${a}\\cos\\left(\\frac{\\pi}{${T / 2}}t\\right) + ${a + 2}`)} metres. Determine the maximum vertical speed, exactly and to two decimal places.`, a: m(`${piT(q(a, T / 2))} \\approx ${d2(a * Math.PI / (T / 2))}\\text{ m/s}`), s: [D(`h'(t) = ${piT(q(a, T / 2))}\\sin\\left(\\frac{\\pi}{${T / 2}}t\\right)`), D(`\\max = ${piT(q(a, T / 2))}`), D(`\\approx ${d2(a * Math.PI / (T / 2))}\\text{ m/s}`)], c: num(a * Math.PI / (T / 2), 0.011) }; });
add('4.A', 'm',
  r => { const L = r.pick([4, 6, 8]), th = r.pick([['\\frac{\\pi}{6}', Math.PI / 6], ['\\frac{\\pi}{4}', Math.PI / 4], ['\\frac{\\pi}{3}', Math.PI / 3]]), w = r.pick([0.1, 0.2, 0.5]), v = L * Math.cos(th[1]) * w;
    return { q: `A ${L} m ladder leans against a wall. The angle ${m('\\theta')} with the ground increases at ${w} rad/s. The height of the top is ${m(`h = ${L}\\sin\\theta`)}. How fast is the top rising when ${m(`\\theta = ${th[0]}`)}? Round to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ m/s}`), s: [D(`\\frac{dh}{dt} = ${L}\\cos\\theta\\cdot\\frac{d\\theta}{dt}`), D(`= ${L}\\cos ${th[0]}(${w})`), D(`\\approx ${d2(v)}\\text{ m/s}`)], c: num(v, 0.011) }; },
  r => { const a = r.pick([4, 6, 10]);
    return { q: `An isosceles triangle has two sides of ${a} m with angle ${m('\\theta')} between them: ${m(`A(\\theta) = ${a * a / 2}\\sin\\theta`)}. Find the angle that gives the greatest area, and the area.`, a: m(`\\theta = \\frac{\\pi}{2},\\ ${a * a / 2}\\text{ m}^{2}`), s: [D(`A'(\\theta) = ${a * a / 2}\\cos\\theta`), D('\\cos\\theta = 0'), D('\\theta = \\frac{\\pi}{2}'), D(`A = ${a * a / 2}\\text{ m}^{2}`)], c: numsT(['θ (rad)', 'Area (m²)'], [Math.PI / 2, a * a / 2]) }; });
add('4.A', 'h',
  r => { const A = r.i(3, 8), k = r.pick([1, 2]), tz = r.pick([0, 1]);
    const ts = k === 1 ? [Math.PI / 2, 3 * Math.PI / 2] : [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4], tx = k === 1 ? '\\frac{\\pi}{2},\\ \\frac{3\\pi}{2}' : '\\frac{\\pi}{4},\\ \\frac{3\\pi}{4},\\ \\frac{5\\pi}{4},\\ \\frac{7\\pi}{4}';
    return { q: `A particle's position is ${m(`s(t) = ${A}\\cos(${k === 1 ? '' : k}t)`)} cm. When in ${m('t \\in [0, 2\\pi]')} is its acceleration zero?`, a: m(`t = ${tx}`), s: [D(`v(t) = ${-A * k}\\sin(${k === 1 ? '' : k}t)`), D(`a(t) = ${-A * k * k}\\cos(${k === 1 ? '' : k}t)`), D(`\\cos(${k === 1 ? '' : k}t) = 0`), D(`t = ${tx}`)], c: setT('t', ts, 0.011) }; },
  r => { const V0 = r.pick([120, 170, 230]), f = r.pick([50, 60]), w = 2 * f, v = V0 * w * Math.PI;
    return { q: `A voltage is ${m(`V(t) = ${V0}\\sin(${w}\\pi t)`)} volts. Determine the greatest rate of change of the voltage, exactly and to the nearest whole number.`, a: m(`${V0 * w}\\pi \\approx ${Math.round(v)}\\text{ V/s}`), s: [D(`V'(t) = ${V0 * w}\\pi\\cos(${w}\\pi t)`), D(`\\max = ${V0 * w}\\pi`), D(`\\approx ${Math.round(v)}\\text{ V/s}`)], c: num(Math.round(v), 1.5) }; });
add('5.A', 'e',
  r => { const P0 = r.pick([1000, 2000, 5000]), k = r.pick([0.03, 0.05, 0.08]), t = r.i(5, 20), A = P0 * Math.exp(k * t);
    return { q: `$${P0} is invested at ${k * 100}% per year, compounded continuously: ${m(`A(t) = ${P0}e^{${k}t}`)}. Determine the value after ${t} years.`, a: m(`\\approx \\$${d2(A)}`), s: [D(`A(${t}) = ${P0}e^{${+(k * t).toFixed(2)}}`), D(`\\approx ${d2(A)}`)], c: num(A, 0.011) }; },
  r => { const P0 = r.pick([100, 500]), k = r.pick([0.1, 0.2, 0.25]), t = Math.log(2) / k;
    return { q: `A population grows as ${m(`P(t) = ${P0}e^{${k}t}`)}. Determine the doubling time, to two decimal places.`, a: m(`\\approx ${d2(t)}`), s: [D(`2 = e^{${k}t}`), D(`t = \\frac{\\ln 2}{${k}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });
add('5.A', 'm',
  r => { const k = r.pick([5, 9, 12]), a = r.pick([2, 3, 4]), tm = a, Cm = k * a * Math.exp(-1);
    return { q: `A drug's concentration is ${m(`C(t) = ${k}te^{-\\frac{t}{${a}}}`)} mg/L after ${m('t')} hours. When is the concentration greatest, and what is it? Round to two decimal places.`, a: m(`t = ${a}\\text{ h},\\ \\approx ${d2(Cm)}\\text{ mg/L}`), s: [D(`C'(t) = ${k}e^{-\\frac{t}{${a}}} - \\frac{${k}t}{${a}}e^{-\\frac{t}{${a}}}`), D(`= ${k}e^{-\\frac{t}{${a}}}\\left(1 - \\frac{t}{${a}}\\right)`), D(`t = ${a}`), signChart([a], ['+', '-'], "C'(t)"), D(`C(${a}) = ${k * a}e^{-1}`), D(`\\approx ${d2(Cm)}`)], c: nums(['Time (h)', 'Max (mg/L)'], [a, +d2(Cm)], 0.011) }; },
  r => { const P0 = r.pick([200, 500]), k = r.pick([0.05, 0.1]), t = r.i(5, 15), v = P0 * k * Math.exp(k * t);
    return { q: `A bacteria count is ${m(`N(t) = ${P0}e^{${k}t}`)} after ${m('t')} hours. How fast is it growing at ${m(`t = ${t}`)}? Round to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ per hour}`), s: [D(`N'(t) = ${+(P0 * k).toFixed(2)}e^{${k}t}`), D(`N'(${t}) \\approx ${d2(v)}`)], c: num(v, 0.02) }; });
add('5.A', 'h',
  r => { const Ta = 20, T0 = r.pick([90, 95]), k = r.pick([0.05, 0.08]), R = r.pick([2, 3]), t = Math.log(R / (k * (T0 - Ta))) / -k, Tt = Ta + (T0 - Ta) * Math.exp(-k * t);
    return { q: `Coffee cools as ${m(`T(t) = 20 + ${T0 - 20}e^{-${k}t}`)} °C. When is it cooling at ${R} °C per minute, and what is its temperature then? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ min},\\ T \\approx ${d2(Tt)}\\text{ °C}`), s: [D(`T'(t) = -${+(k * (T0 - 20)).toFixed(2)}e^{-${k}t}`), D(`-${+(k * (T0 - 20)).toFixed(2)}e^{-${k}t} = -${R}`), D(`t = \\frac{\\ln ${+(R / (k * (T0 - 20))).toFixed(4)}}{-${k}}`), D(`\\approx ${d2(t)}`), D(`T \\approx ${d2(Tt)}`)], c: numsT(['Time (min)', 'Temperature (°C)'], [t, Tt], 0.02) }; },
  r => { const P0 = r.pick([1000, 2000]), rate = r.pick([4, 5, 6]), y = r.i(5, 15), Ac = P0 * Math.exp(rate / 100 * y), Aa = P0 * (1 + rate / 100) ** y;
    return { q: `Compare $${P0} invested for ${y} years at ${rate}% per year compounded continuously with compounding annually. How much more does continuous compounding earn?`, a: m(`\\approx \\$${d2(Ac - Aa)}`), s: [D(`A_{c} = ${P0}e^{${rate / 100}(${y})}`), D(`\\approx ${d2(Ac)}`), D(`A_{a} = ${P0}(${1 + rate / 100})^{${y}}`), D(`\\approx ${d2(Aa)}`), D(`\\approx ${d2(Ac - Aa)}`)], c: num(Ac - Aa, 0.02) }; });
})();
