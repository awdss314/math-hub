/* MCV4U: a fifth question type per level, units 1-5 */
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
const { vT: VT, VN, rad } = C;
const f1 = x => fx(x, 1), brg = b => String(((Math.round(b) % 360) + 360) % 360).padStart(3, '0') + '^{\\circ}';
const pl3 = n => { const t = []; ['x', 'y', 'z'].forEach((v, i) => { const c = n[i]; if (!c) return; const a = Math.abs(c), body = (a === 1 ? '' : a) + v; t.push(t.length ? (c < 0 ? ` - ${body}` : ` + ${body}`) : (c < 0 ? `-${body}` : body)); }); return t.join(''); };
const numsT = (labels, v, tol = 0.11) => ({ t: 'nums', labels, v, tol });
const v3 = r => [r.i(-6, 6), r.i(-6, 6), r.i(-6, 6)];
const nz3 = r => { let v; do { v = v3(r); } while (v.every(x => x === 0)); return v; };
const sinD = d => Math.sin(rad(d)), cosD = d => Math.cos(rad(d));
const sv = (k, v) => v.map(x => k * x), addv = (a, b) => a.map((x, i) => x + b[i]), subv = (a, b) => a.map((x, i) => x - b[i]);
const vecTerm = (c, n) => (c === 0 ? '' : `${c > 0 ? ' + ' : ' - '}${Math.abs(c) === 1 ? '' : Math.abs(c)}${n}`);
const combo = (a, b) => { const s = `${a === 0 ? '' : `${a === 1 ? '' : a === -1 ? '-' : a}\\vec{u}`}${a === 0 ? (b === 0 ? '\\vec{0}' : `${b === 1 ? '' : b === -1 ? '-' : b}\\vec{v}`) : vecTerm(b, '\\vec{v}')}`; return s; };

const PI = Math.PI;
// x0/sqrt(N) rationalized and reduced
const RZ = (x0, N) => { if (x0 === 0) return '0'; const [o, i] = H.sqrtS(N), nn = x0 * o, g = H.gcd(Math.abs(nn), N), a = nn / g, d = N / g, num_ = `${a === 1 ? '' : a === -1 ? '-' : a}${i === 1 ? '' : `\\sqrt{${i}}`}` || '1'; return d === 1 ? (num_ === '' || num_ === '-' ? num_ + '1' : num_) : `${a < 0 ? '-' : ''}\\frac{${num_.replace('-', '') || '1'}}{${d}}`; };
const piT = f => (f.n === 0 ? '0' : f.d === 1 ? `${f.n === 1 ? '' : f.n === -1 ? '-' : f.n}\\pi` : `${f.n < 0 ? '-' : ''}\\frac{${Math.abs(f.n) === 1 ? '' : Math.abs(f.n)}\\pi}{${f.d}}`);
const Ex = (c, k) => `${c === 1 ? '' : c === -1 ? '-' : c}e^{${k === 1 ? '' : k === -1 ? '-' : k}x}`;

/* 1.1 */
add('1.1', 'e', r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), A = [a * 1, 0, 0], prod = [1, a + b, a * b];
  return { q: `Expand and simplify ${m(`(x${sg(a)})(x${sg(b)})`)}.`, a: m(PT(prod)), s: [D(`= x^{2}${sg(b)}x${sg(a)}x${sg(a * b)}`.replace(/ ([+-]) 1x/g, ' $1 x')), D(`= ${PT(prod)}`)], c: mc(r, PT(prod), [PT([1, a * b, a + b]), PT([1, 0, a * b]), PT([1, -(a + b), a * b])].filter((v, i, s) => v !== PT(prod) && s.indexOf(v) === i)) }; });
add('1.1', 'm', r => { const [p, s] = r.distinct(2, -6, 6), a = r.pick([1, 2, 3]), cs = fromRoots([p, s]).map(x => x.mul(a));
  return { q: `Factor fully: ${m(PT(cs))}.`, a: m(`${a === 1 ? '' : a}${rootFactor(p)}${rootFactor(s)}`), s: [a === 1 ? 'Find two numbers with the right product and sum.' : D(`= ${a}(${PT(fromRoots([p, s]))})`), D(`= ${a === 1 ? '' : a}${rootFactor(p)}${rootFactor(s)}`)], c: set('Zeros', [p, s]) }; });
add('1.1', 'h', r => { const a = r.i(2, 7), b = r.i(2, 7); if (a === b) return null; const num_ = `\\sqrt{${a}} + \\sqrt{${b}}`, den = `\\sqrt{${a}} - \\sqrt{${b}}`, n = a + b, d = a - b, k = H.gcd(H.gcd(n, 2), Math.abs(d));
  const res = `\\frac{${n} + 2\\sqrt{${a * b}}}{${d}}`;
  return { q: `Rationalize the denominator: ${m(`\\frac{${num_}}{${den}}`)}.`, a: m(res), s: [D(`= \\frac{(${num_})(${num_})}{(${den})(${num_})}`), D(`= \\frac{${a} + 2\\sqrt{${a * b}} + ${b}}{${a} - ${b}}`), D(`= ${res}`)], c: num((n + 2 * Math.sqrt(a * b)) / d, 0.001) }; });

/* 1.2 */
add('1.2', 'e', r => { const mm = r.nz(-5, 5), x0 = r.i(-5, 5), y0 = r.i(-5, 5), b = y0 - mm * x0;
  return { q: `Determine the equation of the line with slope ${mm} through ${m(`(${x0}, ${y0})`)}.`, a: m(lineTeX(mm, b)), s: [D(`${y0} = ${mm}(${x0}) + b`), D(`b = ${b}`), D(lineTeX(mm, b))], c: nums(['Slope', 'y-intercept'], [mm, b]) }; });
add('1.2', 'm', r => { const a = r.nz(-4, 4), b = r.nz(-4, 4), x1 = r.i(-3, 0), x2 = x1 + r.i(1, 4), f = x => a * x * x + b, s = q(f(x2) - f(x1), x2 - x1);
  return { q: `Determine the slope of the secant to ${m(`f(x) = ${PT([a, 0, b])}`)} between ${m(`x = ${x1}`)} and ${m(`x = ${x2}`)}.`, a: m(s.tex()), s: [D(`f(${x2}) = ${f(x2)}`), D(`f(${x1}) = ${f(x1)}`), D(`m = \\frac{${f(x2)} - ${P(f(x1))}}{${x2} - ${P(x1)}}`), D(`= ${s.tex()}`)], c: num(s) }; });
add('1.2', 'h', r => { const [x1, y1] = [r.i(-5, 5), r.i(-5, 5)], dx = r.nz(-4, 4), dy = r.nz(-4, 4), mm = q(dy, dx), pm = q(-dx, dy), mx = q(2 * x1 + dx, 2), my = q(2 * y1 + dy, 2), b = my.sub(pm.mul(mx));
  return { q: `Determine the equation of the perpendicular bisector of the segment from ${m(`A(${x1}, ${y1})`)} to ${m(`B(${x1 + dx}, ${y1 + dy})`)}.`, a: m(lineTeX(pm, b)), s: [D(`m_{AB} = ${mm.tex()}`), D(`m_{\\perp} = ${pm.tex()}`), D(`\\text{Midpoint} = \\left(${mx.tex()}, ${my.tex()}\\right)`), D(`b = ${my.tex()} - \\left(${pm.tex()}\\right)\\left(${mx.tex()}\\right)`), D(`= ${b.tex()}`), D(lineTeX(pm, b))], c: nums(['Slope', 'y-intercept'], [pm, b]) }; });

/* 1.3 */
add('1.3', 'e', r => { const a = r.nz(-3, 3), x0 = r.i(-3, 3), hs = [0.1, 0.01, 0.001], f = x => a * x * x, ms = hs.map(h => (f(x0 + h) - f(x0)) / h);
  return { q: `For ${m(`f(x) = ${PT([a, 0, 0])}`)}, secant slopes from ${m(`x = ${x0}`)} to ${m(`x = ${x0} + h`)} are ${ms.map(v => m(fx(v, 3))).join(', ')} for ${m('h = 0.1, 0.01, 0.001')}. Estimate the slope of the tangent at ${m(`x = ${x0}`)}.`, a: m(String(2 * a * x0)), s: ['The secant slopes approach:', D(`m = ${2 * a * x0}`)], c: num(2 * a * x0) }; });
add('1.3', 'm', r => { const a = r.i(1, 3), x0 = r.i(1, 4), s = q(a, 2 * x0 ** 0).mul(1), f = x => a * Math.sqrt(x); const X = x0 * x0, mt = q(a, 2 * x0);
  return { q: `Use ${m('h = 0.001')} to estimate the slope of the tangent to ${m(`f(x) = ${a === 1 ? '' : a}\\sqrt{x}`)} at ${m(`x = ${X}`)}, to three decimal places.`, a: m(`\\approx ${fx((f(X + 0.001) - f(X)) / 0.001, 3)}`), s: [D(`m \\approx \\frac{f(${X}.001) - f(${X})}{0.001}`), D(`\\approx ${fx((f(X + 0.001) - f(X)) / 0.001, 3)}`)], c: num(mt.v, 0.002) }; });
add('1.3', 'h', r => { const a = r.nz(-3, 3), b = r.i(-5, 5), x0 = r.i(-3, 3), mm = 2 * a * x0 + b, y0 = a * x0 * x0 + b * x0, bb = y0 - mm * x0;
  return { q: `Use ${m('m = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}')} to find the equation of the tangent to ${m(`f(x) = ${PT([a, b, 0])}`)} at ${m(`x = ${x0}`)}.`, a: m(lineTeX(mm, bb)), s: [D(`f(${x0} + h) - f(${x0}) = ${PT([a, 2 * a * x0 + b, 0], 'h')}`), D(`m = \\lim_{h \\to 0} (${PT([a, 2 * a * x0 + b], 'h')})`), D(`= ${mm}`), D(`f(${x0}) = ${y0}`), D(lineTeX(mm, bb))], c: nums(['Slope', 'y-intercept'], [mm, bb]) }; });

/* 1.4 */
add('1.4', 'e', r => { const V0 = r.pick([500, 800, 1000]), t1 = r.i(1, 3), t2 = t1 + r.i(2, 4), k = r.pick([20, 25, 40]), f = t => V0 - k * t * t, A = (f(t2) - f(t1)) / (t2 - t1);
  return { q: `The volume of water in a tank is ${m(`V(t) = ${V0} - ${k}t^{2}`)} litres after ${m('t')} minutes. Determine the average rate of change from ${m(`t = ${t1}`)} to ${m(`t = ${t2}`)}.`, a: m(`${A}\\text{ L/min}`), s: [D(`V(${t2}) = ${f(t2)}`), D(`V(${t1}) = ${f(t1)}`), D(`\\frac{${f(t2)} - ${f(t1)}}{${t2} - ${t1}} = ${A}`)], c: num(A) }; });
add('1.4', 'm', r => { const k = r.pick([2, 3, 4]), t0 = r.i(1, 5), v = 2 * k * t0;
  return { q: `A balloon's radius, in cm, is ${m(`r(t) = ${k}t^{2}`)} after ${m('t')} seconds. Use ${m('h \\to 0')} to find the instantaneous rate of change of the radius at ${m(`t = ${t0}`)}.`, a: m(`${v}\\text{ cm/s}`), s: [D(`\\frac{r(${t0} + h) - r(${t0})}{h} = \\frac{${k}(${2 * t0}h + h^{2})}{h}`), D(`= ${2 * k * t0} + ${k}h`), D(`\\lim_{h \\to 0} = ${v}`)], c: num(v) }; });
add('1.4', 'h', r => { const a = r.i(1, 3), b = r.i(4, 12), t1 = 0, t2 = r.i(2, 6), f = t => -a * t * t + b * t, A = (f(t2) - f(t1)) / (t2 - t1), tt = q(t2, 2);
  return { q: `The height of a ball is ${m(`h(t) = ${PT([-a, b, 0], 't')}`)} metres. At what time is the instantaneous velocity equal to the average velocity over ${m(`[0, ${t2}]`)}?`, a: m(`t = ${tt.tex()}\\text{ s}`), s: [D(`\\text{average} = \\frac{h(${t2}) - h(0)}{${t2}}`), D(`= ${A}`), D(`v(t) = ${PT([-2 * a, b], 't')}`), D(`${PT([-2 * a, b], 't')} = ${A}`), D(`t = ${tt.tex()}`)], c: num(tt) }; });

/* 1.5 */
add('1.5', 'e', r => { const a = r.i(-5, 5), L = r.i(-6, 6), R = L + r.nz(-3, 3);
  return { q: `For a function ${m('f')}, ${m(`\\lim_{x \\to ${a}^{-}} f(x) = ${L}`)} and ${m(`\\lim_{x \\to ${a}^{+}} f(x) = ${R}`)}. Does ${m(`\\lim_{x \\to ${a}} f(x)`)} exist?`, a: 'No', s: ['The one-sided limits are not equal, so the limit does not exist.'], c: mc(r, 'No', [`Yes, it is ${L}`, `Yes, it is ${R}`, `Yes, it is ${q(L + R, 2).tex()}`].map(t => t.includes('\\') ? t : t)) }; });
add('1.5', 'm', r => { const a = r.nz(-5, 5), b = r.nz(-5, 5);
  return { q: `Evaluate ${m(`\\lim_{x \\to ${a}^{+}} \\frac{|x${sg(-a)}|}{x${sg(-a)}}`)} and ${m(`\\lim_{x \\to ${a}^{-}} \\frac{|x${sg(-a)}|}{x${sg(-a)}}`)}.`, a: m('1,\\ -1'), s: [`For ${m(`x > ${a}`)}, ${m(`|x${sg(-a)}| = x${sg(-a)}`)}, so the quotient is 1.`, `For ${m(`x < ${a}`)}, ${m(`|x${sg(-a)}| = -(x${sg(-a)})`)}, so the quotient is ${m('-1')}.`], c: nums(['Right', 'Left'], [1, -1]) }; });
add('1.5', 'h', r => { const a = r.i(-3, 3), k = r.nz(-4, 4), L1 = a + k, L2 = 2 * a + r.nz(-3, 3);
  return { q: `Let ${m(`f(x) = \\begin{cases} x${sg(k)}, & x < ${a} \\\\ 2x + c, & x \\ge ${a} \\end{cases}`)}. Find ${m('c')} so that ${m(`\\lim_{x \\to ${a}} f(x)`)} exists.`, a: m(`c = ${a + k - 2 * a}`), s: [D(`\\lim_{x \\to ${a}^{-}} f(x) = ${a + k}`), D(`\\lim_{x \\to ${a}^{+}} f(x) = ${2 * a} + c`), D(`${2 * a} + c = ${a + k}`), D(`c = ${a + k - 2 * a}`)], c: num(a + k - 2 * a) }; });

/* 1.7 */
add('1.7', 'e', r => { const a = r.nz(-5, 5), L = 2 * a;
  return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{x^{2} - ${a * a}}{x${sg(-a)}}`)}.`, a: m(String(L)), s: [D(`= \\lim_{x \\to ${a}} \\frac{(x${sg(-a)})(x${sg(a)})}{x${sg(-a)}}`), D(`= \\lim_{x \\to ${a}} (x${sg(a)})`), D(`= ${L}`)], c: num(L) }; });
add('1.7', 'm', r => { const a = r.pick([1, 4, 9, 16]), s_ = Math.sqrt(a), L = q(1, 2 * s_);
  return { q: `Evaluate ${m(`\\lim_{x \\to ${a}} \\frac{\\sqrt{x} - ${s_}}{x - ${a}}`)}.`, a: m(L.tex()), s: [D(`= \\lim_{x \\to ${a}} \\frac{(\\sqrt{x} - ${s_})(\\sqrt{x} + ${s_})}{(x - ${a})(\\sqrt{x} + ${s_})}`), D(`= \\lim_{x \\to ${a}} \\frac{1}{\\sqrt{x} + ${s_}}`), D(`= ${L.tex()}`)], c: num(L) }; });
add('1.7', 'h', r => { const a = r.nz(-4, 4), L = q(-1, a * a);
  return { q: `Evaluate ${m(`\\lim_{h \\to 0} \\frac{\\frac{1}{${a} + h} - \\frac{1}{${a}}}{h}`.replace('+ h', '+ h').replace(`{${a} + h}`, a < 0 ? `{${a} + h}` : `{${a} + h}`))}.`, a: m(L.tex()), s: [D(`= \\lim_{h \\to 0} \\frac{${a} - (${a} + h)}{${a}h(${a} + h)}`), D(`= \\lim_{h \\to 0} \\frac{-1}{${a}(${a} + h)}`), D(`= ${L.tex()}`)], c: num(L) }; });

/* 1.8 */
add('1.8', 'e', r => { const opts = [['f(x) = \\frac{1}{x}', 'x = 0', 'infinite (vertical asymptote)'], ['f(x) = \\frac{x^{2} - 4}{x - 2}', 'x = 2', 'removable (hole)'], ['f(x) = \\begin{cases} 1, & x < 0 \\\\ 2, & x \\ge 0 \\end{cases}', 'x = 0', 'jump']], o = r.pick(opts);
  return { q: `Classify the discontinuity of ${m(o[0])} at ${m(o[1])}.`, a: o[2], s: [`The graph has a ${o[2]} discontinuity there.`], c: mc(r, o[2], ['infinite (vertical asymptote)', 'removable (hole)', 'jump', 'there is no discontinuity'].filter(t => t !== o[2])) }; });
add('1.8', 'm', r => { const a = r.nz(-4, 4), b = r.nz(-5, 5);
  return { q: `Determine the value of ${m('k')} that makes ${m(`f(x) = \\frac{x^{2}${sg(-a * a)}}{x${sg(-a)}}`)} for ${m(`x \\ne ${a}`)}, ${m(`f(${a}) = k`)} continuous.`, a: m(`k = ${2 * a}`), s: [D(`\\lim_{x \\to ${a}} \\frac{(x${sg(-a)})(x${sg(a)})}{x${sg(-a)}} = ${2 * a}`), D(`k = ${2 * a}`)], c: num(2 * a) }; });
add('1.8', 'h', r => { const a = r.i(1, 3), k = r.i(1, 4), b = r.nz(-4, 4), bb = a * a + b - k * a;
  return { q: `Find ${m('m')} so that ${m(`f(x) = \\begin{cases} x^{2}${sg(b)}, & x \\le ${a} \\\\ mx${sg(bb)}, & x > ${a} \\end{cases}`)} is continuous.`, a: m(`m = ${k}`), s: [D(`f(${a}) = ${a * a + b}`), D(`m(${a})${sg(bb)} = ${a * a + b}`), D(`m = ${k}`)], c: num(k) }; });

/* 1.A */
add('1.A', 'e', r => { const k = r.pick([2, 3, 5]), t1 = r.i(1, 3), t2 = t1 + r.i(1, 3), P = t => 100 + k * t * t, A = (P(t2) - P(t1)) / (t2 - t1);
  return { q: `A bacteria count is ${m(`P(t) = 100 + ${k}t^{2}`)} after ${m('t')} hours. Determine the average growth rate from ${m(`t = ${t1}`)} to ${m(`t = ${t2}`)}.`, a: m(`${A}\\text{ bacteria/h}`), s: [D(`\\frac{P(${t2}) - P(${t1})}{${t2 - t1}} = \\frac{${P(t2)} - ${P(t1)}}{${t2 - t1}}`), D(`= ${A}`)], c: num(A) }; });
add('1.A', 'm', r => { const c = r.pick([40, 50, 60]), k = r.pick([2, 4, 5]), x0 = r.i(5, 20), v = c - 2 * x0 / k * 1, dv = q(c * k - 2 * x0, k);
  return { q: `The profit from selling ${m('x')} items is ${m(`P(x) = ${c}x - \\frac{x^{2}}{${k}}`)} dollars. Use a limit to find the instantaneous rate of change at ${m(`x = ${x0}`)}.`, a: m(dv.tex()) + ' dollars per item', s: [D(`\\frac{P(${x0} + h) - P(${x0})}{h} = ${c} - \\frac{${2 * x0} + h}{${k}}`), D(`\\lim_{h \\to 0} = ${c} - \\frac{${2 * x0}}{${k}}`), D(`= ${dv.tex()}`)], c: num(dv) }; });
add('1.A', 'h', r => { const H0 = r.pick([45, 80, 125]), T = Math.sqrt(H0 / 5), v = -10 * T;
  return { q: `A ball is dropped from ${H0} m. Its height is ${m(`h(t) = ${H0} - 5t^{2}`)}. When does it hit the ground, and what is its velocity at impact (use a limit)?`, a: m(`t = ${T}\\text{ s},\\ ${v}\\text{ m/s}`), s: [D(`${H0} - 5t^{2} = 0`), D(`t = ${T}`), D(`\\lim_{h \\to 0} \\frac{h(${T} + h) - h(${T})}{h} = \\lim_{h \\to 0} (${-10 * T} - 5h)`), D(`= ${v}`)], c: nums(['t', 'v'], [T, v]) }; });

/* 2.1 */
add('2.1', 'e', r => { const n = r.i(2, 9), right = `${n}x^{${n - 1}}`.replace('x^{1}', 'x');
  return { q: `Use the power rule to differentiate ${m(`f(x) = x^{${n}}`)}.`, a: m(right), s: [D(`f'(x) = ${right}`)], c: mc(r, right, [`x^{${n - 1}}`, `${n}x^{${n}}`, `${n - 1}x^{${n}}`]) }; });
add('2.1', 'm', r => { const n = r.pick([3, 5]), d = 2, ex = q(n, d), de = ex.sub(1), x0 = r.pick([4, 9, 16]), v = ex.v * Math.pow(x0, de.v);
  return { q: `Differentiate ${m(`f(x) = \\sqrt{x^{${n}}}`)} and evaluate ${m(`f'(${x0})`)}.`, a: m(`f'(x) = ${ex.tex()}x^{${de.tex()}};\\ ${+v.toFixed(4)}`), s: [D(`f(x) = x^{${ex.tex()}}`), D(`f'(x) = ${ex.tex()}x^{${de.tex()}}`), D(`f'(${x0}) = ${+v.toFixed(4)}`)], c: num(v, 0.01) }; });
add('2.1', 'h', r => { const a = r.i(2, 6), n = r.i(2, 4), x0 = r.pick([1, 2]), v = -a * n * Math.pow(x0, -n - 1), vq = q(-a * n, Math.pow(x0, n + 1));
  return { q: `Find the slope of the tangent to ${m(`y = \\frac{${a}}{x^{${n}}}`)} at ${m(`x = ${x0}`)}.`, a: m(vq.tex()), s: [D(`y = ${a}x^{-${n}}`), D(`y' = -${a * n}x^{-${n + 1}}`), D(`y'(${x0}) = ${vq.tex()}`)], c: num(vq) }; });

/* 2.2 */
add('2.2', 'e', r => { const a = r.nz(-5, 5), b = r.i(-6, 6);
  return { q: `Simplify the difference quotient ${m('\\frac{f(x + h) - f(x)}{h}')} for ${m(`f(x) = ${lin(a, b)}`)}.`, a: m(String(a)), s: [D(`= \\frac{${a}(x + h)${sg(b)} - (${lin(a, b)})}{h}`), D(`= \\frac{${a}h}{h}`), D(`= ${a}`)], c: num(a) }; });
add('2.2', 'm', r => { const k = r.nz(-6, 6), x0 = r.pick([1, 2, -1, -2]), v = q(-k, x0 * x0);
  return { q: `Use first principles to find ${m(`f'(${x0})`)} for ${m(`f(x) = ${k < 0 ? '-' : ''}\\frac{${Math.abs(k)}}{x}`)}.`, a: m(v.tex()), s: [D(`f'(${x0}) = \\lim_{h \\to 0} \\frac{\\frac{${k}}{${x0} + h} - \\frac{${k}}{${x0}}}{h}`), D(`= \\lim_{h \\to 0} \\frac{-${k}}{${x0}(${x0} + h)}`.replace('--', '')), D(`= ${v.tex()}`)], c: num(v) }; });
add('2.2', 'h', r => { const a = r.nz(-3, 3), b = r.nz(-5, 5);
  return { q: `Use first principles to find ${m("f'(x)")} for ${m(`f(x) = ${PT([a, 0, 0, b])}`)}.`, a: m(`f'(x) = ${PT([3 * a, 0, 0])}`), s: [D(`f(x + h) - f(x) = ${a}(3x^{2}h + 3xh^{2} + h^{3})`), D(`f'(x) = \\lim_{h \\to 0} ${a}(3x^{2} + 3xh + h^{2})`), D(`= ${PT([3 * a, 0, 0])}`)], c: num(3 * a) }; });

/* 2.3 */
add('2.3', 'e', r => { const A = [r.nz(-4, 4), r.i(-6, 6), r.i(-9, 9)], x0 = r.i(-3, 3), dA = dP(A), v = ev(dA, x0);
  return { q: `Find the slope of the tangent to ${m(`y = ${PT(A)}`)} at ${m(`x = ${x0}`)}.`, a: m(Q.of(v).tex()), s: [D(`y' = ${PT(dA)}`), D(`y'(${x0}) = ${Q.of(v).tex()}`)], c: num(v) }; });
add('2.3', 'm', r => { const [p, s] = r.distinct(2, -5, 5), A = [q(1, 3), q(-(p + s), 2), q(p * s, 1), q(r.i(-5, 5))];
  return { q: `At which values of ${m('x')} does ${m(`f(x) = ${PT(A)}`)} have a horizontal tangent?`, a: m(`x = ${[p, s].sort((a, b) => a - b).join(',\\ ')}`), s: [D(`f'(x) = ${PT(dP(A))}`), D(`= ${rootFactor(p)}${rootFactor(s)}`), D(`x = ${[p, s].sort((a, b) => a - b).join(',\\ ')}`)], c: set('x', [p, s]) }; });
add('2.3', 'h', r => { const a = r.nz(-2, 2), b = r.i(-4, 4), c = r.i(-5, 5), mm = r.nz(-6, 6), xq = q(mm - b, 2 * a), yq = xq.mul(xq).mul(a).add(xq.mul(b)).add(c);
  return { q: `Find the point on ${m(`y = ${PT([a, b, c])}`)} where the tangent has slope ${mm}.`, a: m(`\\left(${xq.tex()}, ${yq.tex()}\\right)`), s: [D(`y' = ${PT([2 * a, b])}`), D(`${PT([2 * a, b])} = ${mm}`), D(`x = ${xq.tex()}`), D(`y = ${yq.tex()}`)], c: nums(['x', 'y'], [xq, yq]) }; });

/* 2.4 */
add('2.4', 'e', r => { const a = r.nz(-4, 4), b = r.nz(-5, 5), right = `${2 * a}x(x${sg(b)}) + ${a}x^{2}`.replace('+ -', '- ');
  return { q: `Which is the derivative of ${m(`f(x) = ${cf(a)}x^{2}(x${sg(b)})`)} using the product rule?`, a: m(`f'(x) = ${PT([3 * a, 2 * a * b, 0])}`), s: [D("f'(x) = u'v + uv'"), D(`= ${2 * a}x(x${sg(b)}) + ${cf(a)}x^{2}`), D(`= ${PT([3 * a, 2 * a * b, 0])}`)], c: mc(r, PT([3 * a, 2 * a * b, 0]), [PT([2 * a, 0]), PT([3 * a, a * b, 0]), PT([a, 2 * a * b, 0])]) }; });
add('2.4', 'm', r => { const a = r.nz(-3, 3), b = r.nz(-4, 4), x0 = r.i(-2, 2), u = [1, 0, a], v = [1, b], d = C.addP(mulC(dP(u), v), mulC(u, dP(v))), val = ev(d, x0);
  return { q: `Use the product rule to find the slope of the tangent to ${m(`y = (${PT(u)})(${PT(v)})`)} at ${m(`x = ${x0}`)}.`, a: m(Q.of(val).tex()), s: [D(`y' = 2x(${PT(v)}) + (${PT(u)})(1)`), D(`y'(${x0}) = ${Q.of(val).tex()}`)], c: num(val) }; });
add('2.4', 'h', r => { const a = r.nz(-3, 3), n = r.i(2, 3), x0 = r.i(-2, 2), f = x => x * x * Math.pow(a * x + 1, n), d = x => 2 * x * Math.pow(a * x + 1, n) + x * x * n * a * Math.pow(a * x + 1, n - 1);
  return { q: `Differentiate ${m(`f(x) = x^{2}(${lin(a, 1)})^{${n}}`)} and evaluate ${m(`f'(${x0})`)}.`, a: m(String(Math.round(d(x0)))), s: [D(`f'(x) = 2x(${lin(a, 1)})^{${n}} + x^{2}(${n})(${lin(a, 1)})^{${n - 1}}(${a})`.replace('^{1}', '')), D(`f'(${x0}) = ${Math.round(d(x0))}`)], c: num(Math.round(d(x0))) }; });

/* 2.5 */
add('2.5', 'e', r => { const a = r.nz(-5, 5), x0 = r.pick([1, 2, -1, 3]); if (x0 === -a) return null; const v = q(a, (x0 + a) ** 2);
  return { q: `Use the quotient rule to find ${m(`f'(${x0})`)} for ${m(`f(x) = \\frac{x}{x${sg(a)}}`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{(1)(x${sg(a)}) - x(1)}{(x${sg(a)})^{2}}`), D(`= \\frac{${a}}{(x${sg(a)})^{2}}`), D(`f'(${x0}) = ${v.tex()}`)], c: num(v) }; });
add('2.5', 'm', r => { const a = r.i(1, 9), right = `\\frac{${a} - x^{2}}{(x^{2} + ${a})^{2}}`;
  return { q: `Differentiate ${m(`f(x) = \\frac{x}{x^{2} + ${a}}`)}.`, a: m(`f'(x) = ${right}`), s: [D(`f'(x) = \\frac{(1)(x^{2} + ${a}) - x(2x)}{(x^{2} + ${a})^{2}}`), D(`= ${right}`)], c: mc(r, right, [`\\frac{1}{2x}`, `\\frac{x^{2} - ${a}}{(x^{2} + ${a})^{2}}`, `\\frac{3x^{2} + ${a}}{(x^{2} + ${a})^{2}}`]) }; });
add('2.5', 'h', r => { const a = r.pick([1, 4, 9]), s_ = Math.sqrt(a);
  return { q: `Find the points where ${m(`f(x) = \\frac{x}{x^{2} + ${a}}`)} has a horizontal tangent.`, a: m(`\\left(${s_}, ${q(1, 2 * s_).tex()}\\right),\\ \\left(-${s_}, ${q(-1, 2 * s_).tex()}\\right)`), s: [D(`f'(x) = \\frac{${a} - x^{2}}{(x^{2} + ${a})^{2}}`), D(`${a} - x^{2} = 0`), D(`x = \\pm ${s_}`), D(`f(${s_}) = ${q(1, 2 * s_).tex()}`)], c: set('x', [s_, -s_]) }; });

/* 2.6 */
add('2.6', 'e', r => { const a = r.nz(-4, 4), b = r.nz(-5, 5), n = r.i(2, 6), right = `${n * a}(${lin(a, b)})^{${n - 1}}`.replace('^{1}', '');
  return { q: `Differentiate ${m(`y = (${lin(a, b)})^{${n}}`)}.`, a: m(right), s: [D(`y' = ${n}(${lin(a, b)})^{${n - 1}}(${a})`.replace('^{1}', '')), D(`= ${right}`)], c: mc(r, right, [`${n}(${lin(a, b)})^{${n - 1}}`.replace('^{1}', ''), `${n * a}(${lin(a, b)})^{${n}}`, `${a}(${lin(a, b)})^{${n - 1}}`.replace('^{1}', '')]) }; });
add('2.6', 'm', r => { const a = r.i(1, 9), x0 = r.pick([0, 1, 2, 3, 4]), v = x0 / Math.sqrt(x0 * x0 + a);
  return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = \\sqrt{x^{2} + ${a}}`)}. Give an exact answer.`, a: m(RZ(x0, x0 * x0 + a)), s: [D(`f'(x) = \\frac{1}{2}(x^{2} + ${a})^{-\\frac{1}{2}}(2x)`), D(`= \\frac{x}{\\sqrt{x^{2} + ${a}}}`), D(`f'(${x0}) = \\frac{${x0}}{\\sqrt{${x0 * x0 + a}}}`), D(`= ${RZ(x0, x0 * x0 + a)}`)], c: num(v, 0.001) }; });
add('2.6', 'h', r => { const a = r.nz(-3, 3), b = r.nz(-4, 4), x0 = r.i(-2, 2); if (a * x0 + b === 0) return null; const d = -2 * a / (a * x0 + b) ** 3, dq = q(-2 * a, (a * x0 + b) ** 3), y0 = q(1, (a * x0 + b) ** 2), bb = y0.sub(dq.mul(x0));
  return { q: `Find the equation of the tangent to ${m(`y = \\frac{1}{(${lin(a, b)})^{2}}`)} at ${m(`x = ${x0}`)}.`, a: m(lineTeX(dq, bb)), s: [D(`y = (${lin(a, b)})^{-2}`), D(`y' = -2(${lin(a, b)})^{-3}(${a})`), D(`y'(${x0}) = ${dq.tex()}`), D(`y(${x0}) = ${y0.tex()}`), D(lineTeX(dq, bb))], c: nums(['Slope', 'y-intercept'], [dq, bb]) }; });

/* 2.7 */
add('2.7', 'e', r => { const n = r.i(3, 6), a = r.nz(-4, 4), right = PT([a * n * (n - 1), ...Array(n - 2).fill(0)]);
  return { q: `Find ${m("f''(x)")} for ${m(`f(x) = ${cf(a)}x^{${n}}`)}.`, a: m(right), s: [D(`f'(x) = ${a * n}x^{${n - 1}}`), D(`f''(x) = ${right}`)], c: num(a * n * (n - 1)) }; });
add('2.7', 'm', r => { const k = r.nz(-6, 6), x0 = r.pick([1, 2, -1]), v = q(2 * k, x0 ** 3);
  return { q: `Find ${m(`f''(${x0})`)} for ${m(`f(x) = \\frac{${k}}{x}`)}.`, a: m(v.tex()), s: [D(`f'(x) = -${k}x^{-2}`.replace('--', '')), D(`f''(x) = ${2 * k}x^{-3}`), D(`f''(${x0}) = ${v.tex()}`)], c: num(v) }; });
add('2.7', 'h', r => { const k = r.pick([2, 3]), n = r.i(3, 5), v = Math.pow(k, n) * (n % 2 === 0 ? 1 : 1);
  return { q: `Find a formula for the ${n}th derivative of ${m(`f(x) = e^{${k === 1 ? '' : k}x}`)}.`, a: m(`f^{(${n})}(x) = ${k === 1 ? '' : Math.pow(k, n)}e^{${k === 1 ? '' : k}x}`), s: [`Each derivative multiplies by ${k}:`, D(`f^{(${n})}(x) = ${k}^{${n}}e^{${k === 1 ? '' : k}x}`), D(`= ${k === 1 ? '' : Math.pow(k, n)}e^{${k === 1 ? '' : k}x}`)], c: num(Math.pow(k, n)) }; });

/* 2.8 */
add('2.8', 'e', r => { const v0 = r.pick([10, 15, 20, 25]), t = q(v0 * 10, 98), H = v0 * t.v - 4.9 * t.v * t.v;
  return { q: `A ball's height is ${m(`h(t) = -4.9t^{2} + ${v0}t + 2`)} metres. When does it reach its maximum height? Round to two decimal places.`, a: m(`t \\approx ${d2(t.v)}\\text{ s}`), s: [D(`v(t) = -9.8t + ${v0}`), D(`-9.8t + ${v0} = 0`), D(`t \\approx ${d2(t.v)}`)], c: num(t.v, 0.011) }; });
add('2.8', 'm', r => { const [p, s] = [r.i(1, 3), r.i(4, 6)], A = [1, -3 * (p + s) / 2, 3 * p * s, 0].map(x => q(Math.round(x * 2), 2)), a3 = q(2, 1);
  const B3 = [2, -3 * (p + s), 6 * p * s, 0];
  return { q: `A particle's position is ${m(`s(t) = ${PT(B3, 't')}`)}, ${m('t \\ge 0')}. When is it at rest?`, a: m(`t = ${p},\\ ${s}`), s: [D(`v(t) = ${PT(dP(B3), 't')}`), D(`= 6(t - ${p})(t - ${s})`), D(`t = ${p},\\ ${s}`)], c: set('t', [p, s]) }; });
add('2.8', 'h', r => { const B3 = [1, -r.pick([6, 9, 12]), 0, 0], tt = q(-B3[1], 3), a0 = 0, t0 = r.i(1, 7), a = 6 * t0 + 2 * B3[1];
  return { q: `A particle's position is ${m(`s(t) = ${PT(B3, 't')}`)}. Find the acceleration at ${m(`t = ${t0}`)} and the time when the acceleration is zero.`, a: m(`a(${t0}) = ${a},\\ t = ${tt.tex()}`), s: [D(`v(t) = ${PT(dP(B3), 't')}`), D(`a(t) = ${PT(dP(dP(B3)), 't')}`), D(`a(${t0}) = ${a}`), D(`${PT(dP(dP(B3)), 't')} = 0`), D(`t = ${tt.tex()}`)], c: nums(['a', 't'], [a, tt]) }; });

/* 2.A */
add('2.A', 'e', r => { const F = r.pick([1000, 2000]), c = r.pick([10, 20]), k = r.pick([0.01, 0.02, 0.05]), x = r.pick([100, 200, 300]), MC = c + 2 * k * x;
  return { q: `The cost of making ${m('x')} items is ${m(`C(x) = ${F} + ${c}x + ${k}x^{2}`)} dollars. Find the marginal cost at ${m(`x = ${x}`)}.`, a: m(`\\$${+MC.toFixed(2)}\\text{ per item}`), s: [D(`C'(x) = ${c} + ${+(2 * k).toFixed(2)}x`), D(`C'(${x}) = ${+MC.toFixed(2)}`)], c: num(MC, 0.011) }; });
add('2.A', 'm', r => { const a = r.pick([2, 4, 5]), t0 = r.i(1, 5), dv = 3 * a * t0 * t0;
  return { q: `The volume of a growing crystal is ${m(`V(t) = ${a}t^{3}`)} mm³ after ${m('t')} hours. How fast is the volume changing at ${m(`t = ${t0}`)}?`, a: m(`${dv}\\text{ mm}^{3}\\text{/h}`), s: [D(`V'(t) = ${3 * a}t^{2}`), D(`V'(${t0}) = ${dv}`)], c: num(dv) }; });
add('2.A', 'h', r => { const N = r.pick([200, 500]), k = r.pick([2, 4]), t0 = r.i(1, 4), d = -N * 2 * k * t0 / (k * t0 * t0 + 1) ** 2;
  return { q: `A drug's concentration is ${m(`C(t) = \\frac{${N}}{${k}t^{2} + 1}`)} mg/L after ${m('t')} hours. How fast is it changing at ${m(`t = ${t0}`)}? Round to two decimal places.`, a: m(`\\approx ${d2(d)}\\text{ mg/L/h}`), s: [D(`C(t) = ${N}(${k}t^{2} + 1)^{-1}`), D(`C'(t) = -${N}(${k}t^{2} + 1)^{-2}(${2 * k}t)`), D(`C'(${t0}) \\approx ${d2(d)}`)], c: num(d, 0.011) }; });

/* 3.1 */
add('3.1', 'e', r => { const a = r.nz(-3, 3), p = r.i(-5, 5), right = a > 0 ? `x \\in (${p}, \\infty)` : `x \\in (-\\infty, ${p})`;
  return { q: `On what interval is ${m(`f(x) = ${PT([a, -2 * a * p, r.i(-5, 5)])}`)} increasing?`, a: m(right), s: [D(`f'(x) = ${PT([2 * a, -2 * a * p])}`), D(`f'(x) = 0 \\text{ at } x = ${p}`), signChart([p], a > 0 ? ['-', '+'] : ['+', '-']), D(right)], c: mc(r, right, [a > 0 ? `x \\in (-\\infty, ${p})` : `x \\in (${p}, \\infty)`, `x \\in (-\\infty, \\infty)`, `x \\in (${-p}, \\infty)`].filter(t => t !== right)) }; });
add('3.1', 'm', r => { const p = r.i(1, 5), A = [1, 0, -3 * p * p, r.i(-5, 5)], dec = `x \\in (${-p}, ${p})`;
  return { q: `Determine the intervals where ${m(`f(x) = ${PT(A)}`)} is decreasing.`, a: m(dec), s: [D(`f'(x) = ${PT(dP(A))}`), D(`= 3(x - ${p})(x + ${p})`), signChart([-p, p], ['+', '-', '+']), D(dec)], c: set('Critical numbers', [-p, p]) }; });
add('3.1', 'h', r => { const k = r.pick([1, 4, 9]), s_ = Math.sqrt(k), inc = `x \\in (${-s_}, ${s_})`;
  return { q: `Determine the intervals of increase of ${m(`f(x) = \\frac{x}{x^{2} + ${k}}`)}.`, a: m(inc), s: [D(`f'(x) = \\frac{${k} - x^{2}}{(x^{2} + ${k})^{2}}`), `The denominator is always positive, so the sign comes from ${m(`${k} - x^{2}`)}:`, signChart([-s_, s_], ['-', '+', '-']), D(inc)], c: set('Critical numbers', [-s_, s_]) }; });

/* 3.2 */
add('3.2', 'e', r => { const a = r.nz(-3, 3), p = r.i(-4, 4), c = r.i(-5, 5), A = [a, -2 * a * p, a * p * p + c], kind = a > 0 ? 'minimum' : 'maximum';
  return { q: `Find the local extremum of ${m(`f(x) = ${PT(A)}`)} and state its type.`, a: m(`(${p}, ${c})`) + `, local ${kind}`, s: [D(`f'(x) = ${PT(dP(A))}`), D(`x = ${p}`), D(`f(${p}) = ${c}`), `The parabola opens ${a > 0 ? 'up' : 'down'}: local ${kind}.`], c: nums(['x', 'y'], [p, c]) }; });
add('3.2', 'm', r => { const p = r.i(1, 3), A = [1, 0, -3 * p * p, 0], lo = -1 * (p + 2), hi = p + 1, f = x => Q.of(ev(A, x)).v, vals = [lo, -p, p, hi].map(f), mx = Math.max(...vals), mn = Math.min(...vals);
  return { q: `Find the absolute maximum and minimum of ${m(`f(x) = ${PT(A)}`)} on ${m(`[${lo}, ${hi}]`)}.`, a: m(`\\max ${mx},\\ \\min ${mn}`), s: [D(`f'(x) = 3x^{2} - ${3 * p * p}`), D(`x = \\pm ${p}`), D(`f(${lo}) = ${vals[0]},\\ f(${-p}) = ${vals[1]}`), D(`f(${p}) = ${vals[2]},\\ f(${hi}) = ${vals[3]}`)], c: nums(['Max', 'Min'], [mx, mn]) }; });
add('3.2', 'h', r => { const a = r.pick([1, 2]), p = r.i(1, 3), s = p + r.i(1, 3), b = -3 * (p + s) * a / 2, A = [2 * a, -3 * a * (p + s), 6 * a * p * s, r.i(-5, 5)], f = x => Q.of(ev(A, x)).v;
  return { q: `Find the local maximum and local minimum points of ${m(`f(x) = ${PT(A)}`)}.`, a: m(`\\max (${p}, ${f(p)}),\\ \\min (${s}, ${f(s)})`), s: [D(`f'(x) = ${PT(dP(A))}`), D(`= ${6 * a}(x - ${p})(x - ${s})`), signChart([p, s], ['+', '-', '+']), D(`f(${p}) = ${f(p)}`), D(`f(${s}) = ${f(s)}`)], c: nums(['Max x', 'Max y', 'Min x', 'Min y'], [p, f(p), s, f(s)]) }; });

/* 3.3 */
add('3.3', 'e', r => { const a = r.nz(-4, 4), right = a > 0 ? 'concave up everywhere' : 'concave down everywhere';
  return { q: `Describe the concavity of ${m(`f(x) = ${PT([a, r.i(-5, 5), r.i(-5, 5)])}`)}.`, a: right, s: [D(`f''(x) = ${2 * a}`), `${2 * a} ${a > 0 ? '> 0' : '< 0'}, so it is ${right}.`], c: mc(r, right, [a > 0 ? 'concave down everywhere' : 'concave up everywhere', 'concave up for x > 0 only', 'it has a change in concavity at x = 0']) }; });
add('3.3', 'm', r => { const p = r.i(1, 3), A = [1, 0, -3 * p * p, r.i(-5, 5)], f = x => Q.of(ev(A, x)).v;
  return { q: `Use the second derivative test to classify the critical points of ${m(`f(x) = ${PT(A)}`)}.`, a: `local max at ${m(`x = ${-p}`)}, local min at ${m(`x = ${p}`)}`, s: [D(`f'(x) = 3x^{2} - ${3 * p * p}`), D(`x = \\pm ${p}`), D(`f''(x) = 6x`), D(`f''(${-p}) = ${-6 * p} < 0`), D(`f''(${p}) = ${6 * p} > 0`)], c: nums(['Local max x', 'Local min x'], [-p, p]) }; });
add('3.3', 'h', r => { const p = r.i(-3, 3), A = [1, -3 * p, r.i(-5, 5), r.i(-5, 5)], up = `x \\in (${p}, \\infty)`, dn = `x \\in (-\\infty, ${p})`;
  return { q: `Determine the intervals of concavity of ${m(`f(x) = ${PT(A)}`)}.`, a: m(`\\text{up: } ${up};\\ \\text{down: } ${dn}`), s: [D(`f'(x) = ${PT(dP(A))}`), D(`f''(x) = ${PT(dP(dP(A)))}`), signChart([p], ['-', '+'], "f''(x)"), D(`\\text{up: } ${up}`), D(`\\text{down: } ${dn}`)], c: num(p) }; });

/* 3.4 */
add('3.4', 'e', r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), k = r.nz(-4, 4);
  return { q: `State the equations of the asymptotes of ${m(`f(x) = \\frac{${k}}{x${sg(-a)}}${sg(b)}`)}.`, a: m(`x = ${a},\\ y = ${b}`), s: [D(`\\text{VA: } x = ${a}`), D(`\\text{HA: } y = ${b}`)], c: nums(['VA x =', 'HA y ='], [a, b]) }; });
add('3.4', 'm', r => { const a = r.nz(-5, 5), c = r.i(1, 4), b = r.nz(-6, 6); if (b === a * c) return null; const ha = c;
  return { q: `Find the asymptotes and the intercepts of ${m(`f(x) = \\frac{${cf(c)}x${sg(-b)}}{x${sg(-a)}}`)}.`, a: m(`x = ${a},\\ y = ${c};\\ x\\text{-int } ${q(b, c).tex()},\\ y\\text{-int } ${q(b, a).tex()}`), s: [D(`\\text{VA: } x = ${a}`), D(`\\text{HA: } y = ${c}`), D(`x\\text{-int: } ${cf(c)}x${sg(-b)} = 0`), D(`x = ${q(b, c).tex()}`), D(`y\\text{-int} = \\frac{${-b}}{${-a}}`), D(`= ${q(b, a).tex()}`)], c: nums(['VA', 'HA', 'x-int', 'y-int'], [a, c, q(b, c), q(b, a)]) }; });
add('3.4', 'h', r => { const a = r.i(1, 4), right = 'f(x) \\to \\infty';
  return { q: `For ${m(`f(x) = \\frac{1}{(x - ${a})^{2}}`)}, describe the behaviour as ${m(`x \\to ${a}^{-}`)} and as ${m(`x \\to ${a}^{+}`)}.`, a: m(`\\text{both: } ${right}`), s: [`The denominator is a square, so it is positive on both sides and approaches 0.`, D(`\\lim_{x \\to ${a}^{\\pm}} f(x) = \\infty`)], c: mc(r, `\\text{both sides: } ${right}`, ['\\text{left: } -\\infty,\\ \\text{right: } \\infty', '\\text{left: } \\infty,\\ \\text{right: } -\\infty', '\\text{both sides: } f(x) \\to 0']) }; });

/* 3.8 */
add('3.8', 'e', r => { const S = r.pick([20, 30, 40, 50]);
  return { q: `Two numbers have a sum of ${S}. Find the numbers whose product is a maximum.`, a: m(`${S / 2},\\ ${S / 2}`), s: [D(`P(x) = x(${S} - x)`), D(`P'(x) = ${S} - 2x`), D(`x = ${S / 2}`)], c: set('Numbers', [S / 2]) }; });
add('3.8', 'm', r => { const A = r.pick([200, 450, 800, 1250]), x = Math.sqrt(A / 2), y = 2 * x;
  return { q: `A rectangular area of ${A} m² is fenced on three sides; a wall forms the fourth (long) side. Find the dimensions that use the least fencing.`, a: m(`${x}\\text{ m by }${y}\\text{ m}`), s: [D(`L(x) = 2x + \\frac{${A}}{x}`), D(`L'(x) = 2 - \\frac{${A}}{x^{2}}`), D(`x^{2} = ${A / 2}`), D(`x = ${x}`), D(`y = ${y}`)], c: set('Dimensions', [x, y]) }; });
add('3.8', 'h', r => { const V = r.pick([16, 54, 128, 250]), x = Math.cbrt(V * 2 / 2) , s = Math.cbrt(2 * V), h = V / (s * s);
  return { q: `An open-top box with a square base must hold ${V} cm³. Find the dimensions that use the least material.`, a: m(`${+s.toFixed(2)} \\times ${+s.toFixed(2)} \\times ${+h.toFixed(2)}\\text{ cm}`), s: [D(`A(x) = x^{2} + \\frac{${4 * V}}{x}`), D(`A'(x) = 2x - \\frac{${4 * V}}{x^{2}}`), D(`x^{3} = ${2 * V}`), D(`x = ${+s.toFixed(2)}`), D(`h = \\frac{${V}}{x^{2}}`), D(`= ${+h.toFixed(2)}`)], c: nv(['Base side', 'Height'], [s, h], 0.011) }; });

/* 3.A */
add('3.A', 'e', r => { const N = r.pick([200, 300, 400]), k = r.pick([2, 4, 5]), p = q(N, 2 * k);
  return { q: `A store's revenue from a product priced at ${m('p')} dollars is ${m(`R(p) = p(${N} - ${k}p)`)}. What price maximizes revenue?`, a: m(`p = \\$${d2(p.v)}`), s: [D(`R(p) = ${N}p - ${k}p^{2}`), D(`R'(p) = ${N} - ${2 * k}p`), D(`p = ${p.tex()}`)], c: num(p.v, 0.011) }; });
add('3.A', 'm', r => { const L = r.pick([12, 18, 24, 30]), x = L / 6, V = (L - 2 * x) ** 2 * x;
  return { q: `Squares are cut from the corners of a ${L} cm by ${L} cm sheet and the sides folded up to make an open box. What cut size gives the largest volume?`, a: m(`${x}\\text{ cm};\\ V = ${V}\\text{ cm}^{3}`), s: [D(`V(x) = x(${L} - 2x)^{2}`), D(`V'(x) = (${L} - 2x)(${L} - 6x)`), D(`x = ${x}`), D(`V = ${V}`)], c: nums(['x', 'V'], [x, V]) }; });
add('3.A', 'h', r => { const d = r.pick([3, 4, 6]), Lr = r.pick([8, 10, 12]), vr = r.pick([2, 3]), vs = r.pick([5, 6]), f = x => Math.sqrt(d * d + x * x) / vr + (Lr - x) / vs, xs = d * vr / Math.sqrt(vs * vs - vr * vr);
  return { q: `A cottage is ${d} km from shore across a lake. A store is ${Lr} km along the straight shore from the nearest point. You row at ${vr} km/h and walk at ${vs} km/h. Where should you land to reach the store fastest? Round to two decimal places.`, a: m(`${d2(xs)}\\text{ km from the nearest point}`), s: [D(`T(x) = \\frac{\\sqrt{${d * d} + x^{2}}}{${vr}} + \\frac{${Lr} - x}{${vs}}`), D(`T'(x) = \\frac{x}{${vr}\\sqrt{${d * d} + x^{2}}} - \\frac{1}{${vs}}`), D(`x \\approx ${d2(xs)}`)], c: num(xs, 0.011) }; });

/* 4.1 */
add('4.1', 'e', r => { const k = r.pick([2, 3, 4]), right = piT(q(2, k));
  return { q: `State the period of ${m(`y = \\cos(${k}x)`)}.`, a: m(right), s: [D(`\\frac{2\\pi}{${k}} = ${right}`)], c: num(2 * PI / k, 0.001) }; });
add('4.1', 'm', r => { const a = r.nz(-4, 4), c = r.i(-3, 3), right = `[${c - Math.abs(a)}, ${c + Math.abs(a)}]`;
  return { q: `State the range of ${m(`y = ${cf(a)}\\sin x${sg(c)}`)}.`, a: m(`y \\in ${right}`), s: [D(`\\text{amplitude} = ${Math.abs(a)}`), D(`y \\in ${right}`)], c: nums(['Min', 'Max'], [c - Math.abs(a), c + Math.abs(a)]) }; });
add('4.1', 'h', r => { const k = r.pick([2, 3]), right = `x = ${piT(q(1, 2 * k))} + \\frac{n\\pi}{${k}},\\ n \\in \\mathbb{Z}`;
  return { q: `State the equations of the vertical asymptotes of ${m(`y = \\tan(${k}x)`)}.`, a: m(right), s: [D(`${k}x = \\frac{\\pi}{2} + n\\pi`), D(right)], c: num(PI / (2 * k), 0.001) }; });

/* 4.2 */
add('4.2', 'e', r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), right = `${a}\\cos x${b > 0 ? ' - ' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}\\sin x`.replace(/^1\\/, '\\').replace(/^-1\\/, '-\\');
  return { q: `Differentiate ${m(`y = ${cf(a)}\\sin x${sg(b).replace(/(\d+)$/, '$1\\cos x').replace(/ 1\\cos/, ' \\cos')}`)}.`, a: m(`y' = ${right}`), s: [D(`y' = ${right}`)], c: mc(r, right, [right.replace('\\cos', 'C').replace('\\sin', '\\cos').replace('C', '\\sin'), `${a}\\cos x${b > 0 ? ' + ' : ' - '}${Math.abs(b) === 1 ? '' : Math.abs(b)}\\sin x`.replace(/^1\\/, '\\').replace(/^-1\\/, '-\\'), `-${right}`.replace('--', '')]) }; });
add('4.2', 'm', r => { const n = r.pick([2, 3, 4, 6]), t = H.trigAll ? H.trigAll(12 / n) : null, cos = [null, null, '0', '\\frac{1}{2}', '\\frac{\\sqrt{2}}{2}', null, '\\frac{\\sqrt{3}}{2}'][n], v = Math.cos(PI / n);
  return { q: `Find the slope of the tangent to ${m('y = \\sin x')} at ${m(`x = \\frac{\\pi}{${n}}`)}.`, a: m(cos), s: [D("y' = \\cos x"), D(`y'\\left(\\frac{\\pi}{${n}}\\right) = ${cos}`)], c: num(v, 0.001) }; });
add('4.2', 'h', r => { const right = 'x = \\frac{\\pi}{4},\\ \\frac{5\\pi}{4}';
  return { q: `Find the values of ${m('x')} in ${m('[0, 2\\pi]')} where ${m('y = \\sin x + \\cos x')} has a horizontal tangent.`, a: m(right), s: [D("y' = \\cos x - \\sin x"), D('\\cos x = \\sin x'), D('\\tan x = 1'), D(right)], c: setT('x', [PI / 4, 5 * PI / 4], 0.011) }; });

/* 4.3 */
add('4.3', 'e', r => { const k = r.i(2, 6), right = `-${k}\\sin(${k}x)`;
  return { q: `Differentiate ${m(`y = \\cos(${k}x)`)}.`, a: m(right), s: [D(`y' = -\\sin(${k}x)(${k})`), D(`= ${right}`)], c: mc(r, right, [`-\\sin(${k}x)`, `${k}\\sin(${k}x)`, `-${k}\\cos(${k}x)`]) }; });
add('4.3', 'm', r => { const n = r.i(2, 4), sp = k => (k === 1 ? '\\sin x' : `\\sin^{${k}}x`), right = `${n}${sp(n - 1)}\\cos x`;
  return { q: `Differentiate ${m(`y = \\sin^{${n}}x`)}.`, a: m(`y' = ${right}`), s: [D(`y = (\\sin x)^{${n}}`), D(`y' = ${n}(\\sin x)${n - 1 === 1 ? '' : `^{${n - 1}}`}(\\cos x)`), D(`= ${right}`)], c: mc(r, right, [`${n}${sp(n - 1).replace('sin', 'cos')}`, `\\cos^{${n}}x`, `${n}${sp(n - 1)}`]) }; });
add('4.3', 'h', r => { const right = '2x\\cos x - x^{2}\\sin x';
  return { q: `Differentiate ${m('y = x^{2}\\cos x')} and find the slope at ${m('x = \\pi')}.`, a: m(`y' = ${right};\\ -2\\pi`), s: [D(`y' = ${right}`), D("y'(\\pi) = 2\\pi(-1) - \\pi^{2}(0)"), D('= -2\\pi')], c: num(-2 * PI, 0.001) }; });

/* 4.4 */
add('4.4', 'e', r => { const a = r.i(2, 10), k = r.pick([2, 3, 4]), right = `v(t) = ${a * k}\\cos(${k}t)`;
  return { q: `A mass on a spring has position ${m(`s(t) = ${a}\\sin(${k}t)`)} cm. Find the velocity function.`, a: m(right), s: [D(`v(t) = s'(t)`), D(`= ${a}\\cos(${k}t)(${k})`), D(`= ${a * k}\\cos(${k}t)`)], c: num(a * k) }; });
add('4.4', 'm', r => { const a = r.i(2, 10), k = r.pick([2, 3, 4]);
  return { q: `A mass has position ${m(`s(t) = ${a}\\cos(${k}t)`)} cm. What is its maximum speed?`, a: m(`${a * k}\\text{ cm/s}`), s: [D(`v(t) = -${a * k}\\sin(${k}t)`), D(`|v|_{\\max} = ${a * k}`)], c: num(a * k) }; });
add('4.4', 'h', r => { const L = r.pick([5, 10, 13]), right = `\\frac{\\pi}{4}`, Amax = L * L / 2;
  return { q: `An isosceles triangle has two sides of length ${L} m with an angle ${m('\\theta')} between them. Find ${m('\\theta')} that gives the greatest area and the area.`, a: m(`\\theta = \\frac{\\pi}{2},\\ ${q(L * L, 2).tex()}\\text{ m}^{2}`), s: [D(`A(\\theta) = \\frac{1}{2}(${L})^{2}\\sin\\theta`), D(`A'(\\theta) = ${q(L * L, 2).tex()}\\cos\\theta`), D('\\cos\\theta = 0'), D('\\theta = \\frac{\\pi}{2}'), D(`A = ${q(L * L, 2).tex()}`)], c: nv(['θ', 'Area'], [PI / 2, Amax], 0.011) }; });

/* 4.A */
add('4.A', 'e', r => { const a = r.pick([0.5, 1, 1.5]), c = r.pick([1, 1.5, 2]), k = r.pick([2, 4]), t0 = r.pick([0, 1]), v = a * PI * k / k * Math.cos(PI * t0) ;
  return { q: `The depth of water at a dock is ${m(`d(t) = ${a === 1 ? '' : a}\\sin(\\pi t) + ${c}`)} metres. Find the rate the depth changes at ${m(`t = ${t0}`)} h, exact.`, a: m(`${t0 === 0 ? '' : '-'}${a === 1 ? '' : a}\\pi\\text{ m/h}`), s: [D(`d'(t) = ${a}\\pi\\cos(\\pi t)`), D(`d'(${t0}) = ${a}\\pi(${t0 === 0 ? 1 : -1})`)], c: num(a * PI * Math.cos(PI * t0), 0.01) }; });
add('4.A', 'm', r => { const h = r.pick([50, 100, 200]), th = r.pick([[4, '\\frac{\\pi}{4}', 2], [3, '\\frac{\\pi}{3}', 4], [6, '\\frac{\\pi}{6}', 4 / 3]]), rate = r.pick([0.1, 0.2]), dx = -h * th[2] * rate;
  return { q: `A plane flies at height ${h} m toward an observer. The horizontal distance is ${m(`x = ${h}\\cot\\theta`)}, where ${m('\\theta')} is the angle of elevation. When ${m(`\\theta = ${th[1]}`)}, ${m('\\theta')} increases at ${rate} rad/s. How fast is ${m('x')} changing?`, a: m(`${+dx.toFixed(2)}\\text{ m/s}`), s: [D(`\\frac{dx}{dt} = -${h}\\csc^{2}\\theta\\frac{d\\theta}{dt}`), D(`= -${h}(${+th[2].toFixed(4)})(${rate})`), D(`\\approx ${+dx.toFixed(2)}`)], c: num(dx, 0.02) }; });
add('4.A', 'h', r => { const L = r.pick([2, 4, 6]), right = '\\frac{\\pi}{3}', A = 3 * Math.sqrt(3) / 4 * L * L;
  return { q: `A trough has a cross-section with a base and two sides each ${L} m long; the sides make angle ${m('\\theta')} with the horizontal so the area is ${m(`A = ${L * L}\\sin\\theta(1 + \\cos\\theta)`)}. Find ${m('\\theta')} giving the largest area, and the area (two decimal places).`, a: m(`\\theta = ${right},\\ \\approx ${d2(A)}\\text{ m}^{2}`), s: [D(`A'(\\theta) = ${L * L}(\\cos\\theta + \\cos^{2}\\theta - \\sin^{2}\\theta)`), D(`= ${L * L}(2\\cos^{2}\\theta + \\cos\\theta - 1)`), D(`(2\\cos\\theta - 1)(\\cos\\theta + 1) = 0`), D(`\\theta = ${right}`), D(`A \\approx ${d2(A)}`)], c: nv(['θ', 'Area'], [PI / 3, A], 0.011) }; });

/* 5.1 */
add('5.1', 'e', r => { const b = r.pick([2, 3, 5]), n = r.i(2, 4);
  return { q: `Write ${m(`${b}^{${n}} = ${b ** n}`)} in logarithmic form.`, a: m(`\\log_{${b}} ${b ** n} = ${n}`), s: [D(`\\log_{${b}} ${b ** n} = ${n}`)], c: mc(r, `\\log_{${b}} ${b ** n} = ${n}`, [`\\log_{${n}} ${b ** n} = ${b}`, `\\log_{${b}} ${n} = ${b ** n}`, `\\log_{${b ** n}} ${b} = ${n}`]) }; });
add('5.1', 'm', r => { const [a, b, v] = r.pick([[48, 3, 4], [80, 5, 4], [24, 3, 3], [96, 3, 5]]);
  return { q: `Evaluate ${m(`\\log_{2} ${a} - \\log_{2} ${b}`)}.`, a: m(String(v)), s: [D(`= \\log_{2}\\frac{${a}}{${b}}`), D(`= \\log_{2} ${a / b}`), D(`= ${v}`)], c: num(v) }; });
add('5.1', 'h', r => { const k = r.i(1, 3), x = 2 ** k + 2; // log2(x-2)+log2(x+... keep simple
  const a = r.pick([2, 3, 4]), X = a + 2 ** k;
  return { q: `Solve ${m(`\\log_{2}(x - ${a}) = ${k}`)}.`, a: m(`x = ${X}`), s: [D(`x - ${a} = 2^{${k}}`), D(`x = ${X}`)], c: num(X) }; });

/* 5.2 */
add('5.2', 'e', r => { const n = r.i(2, 6);
  return { q: `Simplify ${m(`\\ln e^{${n}}`)}.`, a: m(String(n)), s: [D(`\\ln e^{${n}} = ${n}`)], c: num(n) }; });
add('5.2', 'm', r => { const a = r.pick([2, 3, 5]), v = r.pick([10, 20, 50]), x = Math.log(v / a);
  return { q: `Solve ${m(`${a}e^{x} = ${v}`)}. Give an exact answer and a decimal to two places.`, a: m(`x = \\ln ${+(v / a).toFixed(4)} \\approx ${d2(x)}`), s: [D(`e^{x} = ${+(v / a).toFixed(4)}`), D(`x = \\ln ${+(v / a).toFixed(4)}`), D(`\\approx ${d2(x)}`)], c: num(x, 0.011) }; });
add('5.2', 'h', r => { const [p, s] = [r.i(1, 3), r.i(4, 6)], A = p + s, B = Math.exp(p + s), x1 = Math.exp(p), x2 = Math.exp(s);
  return { q: `Solve ${m(`(\\ln x)^{2} - ${A}\\ln x + ${p * s} = 0`)}. Give exact answers.`, a: m(`x = e^{${p}},\\ e^{${s}}`), s: [D(`(\\ln x - ${p})(\\ln x - ${s}) = 0`), D(`\\ln x = ${p} \\text{ or } \\ln x = ${s}`), D(`x = e^{${p}},\\ e^{${s}}`)], c: setT('x', [x1, x2], 0.05) }; });

/* 5.3 */
add('5.3', 'e', r => { const k = r.nz(-5, 5), c = r.nz(-4, 4), right = Ex(c * k, k);
  return { q: `Differentiate ${m(`y = ${Ex(c, k)}`)}.`, a: m(right), s: [D(`y' = ${Ex(c, k)}(${k})`), D(`= ${right}`)], c: mc(r, right, [Ex(c, k), Ex(c * k, k - 1), Ex(k, c)].filter((v, i, s) => v !== right && s.indexOf(v) === i).concat([`${c}e^{x}`]).slice(0, 3)) }; });
add('5.3', 'm', r => { const k = r.nz(-3, 3), c = r.nz(-4, 4), mm = c * k, right = lineTeX(mm, c);
  return { q: `Find the equation of the tangent to ${m(`y = ${Ex(c, k)}`)} at ${m('x = 0')}.`, a: m(right), s: [D(`y' = ${Ex(c * k, k)}`), D(`y'(0) = ${mm}`), D(`y(0) = ${c}`), D(right)], c: nums(['Slope', 'y-intercept'], [mm, c]) }; });
add('5.3', 'h', r => { const k = r.pick([1, 2]), right = `x = -\\frac{1}{${k}}`.replace('\\frac{1}{1}', '1');
  return { q: `Find the x-coordinate of the minimum point of ${m(`f(x) = xe^{${k === 1 ? '' : k}x}`)}.`, a: m(`x = ${q(-1, k).tex()}`), s: [D(`f'(x) = e^{${k === 1 ? '' : k}x} + ${k === 1 ? '' : k}xe^{${k === 1 ? '' : k}x}`), D(`= e^{${k === 1 ? '' : k}x}(1 + ${k === 1 ? '' : k}x)`), D(`x = ${q(-1, k).tex()}`), D(`f\\left(${q(-1, k).tex()}\\right) = -\\frac{1}{${k === 1 ? '' : k}e}`)], c: num(q(-1, k)) }; });

/* 5.4 */
add('5.4', 'e', r => { const b = r.pick([2, 3, 5, 10]), right = `${b}^{x}\\ln ${b}`;
  return { q: `Differentiate ${m(`y = ${b}^{x}`)}.`, a: m(right), s: [D(`y' = ${right}`)], c: mc(r, right, [`x(${b})^{x - 1}`, `${b}^{x}`, `\\frac{${b}^{x}}{\\ln ${b}}`]) }; });
add('5.4', 'm', r => { const b = r.pick([2, 3]), k = r.i(2, 4), x0 = r.i(0, 2), v = k * Math.log(b) * b ** (k * x0);
  return { q: `Find the slope of the tangent to ${m(`y = ${b}^{${k}x}`)} at ${m(`x = ${x0}`)}. Round to two decimal places.`, a: m(`\\approx ${d2(v)}`), s: [D(`y' = ${b}^{${k}x}(\\ln ${b})(${k})`), D(`y'(${x0}) = ${k}(${b ** (k * x0)})\\ln ${b}`), D(`\\approx ${d2(v)}`)], c: num(v, 0.011) }; });
add('5.4', 'h', r => { const P0 = r.pick([100, 500]), b = r.pick([2, 3]), T = r.pick([3, 4, 5]), t0 = T * 2, v = P0 * 2 ** 2 * Math.log(2) / T;
  return { q: `A culture of ${P0} cells doubles every ${T} hours: ${m(`P(t) = ${P0}(2)^{\\frac{t}{${T}}}`)}. Find the growth rate at ${m(`t = ${t0}`)}, to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ cells/h}`), s: [D(`P'(t) = ${P0}(2)^{\\frac{t}{${T}}}\\ln 2\\left(\\frac{1}{${T}}\\right)`), D(`P'(${t0}) = ${P0}(4)\\frac{\\ln 2}{${T}}`), D(`\\approx ${d2(v)}`)], c: num(v, 0.011) }; });

/* 5.5 */
add('5.5', 'e', r => { const k = r.nz(-4, 4), right = `\\frac{${k === 1 ? 1 : k}}{${k}x}`;
  return { q: `Differentiate ${m(`y = \\ln(${k === 1 ? '' : k === -1 ? '-' : k}x)`)} (for valid ${m('x')}).`, a: m('\\frac{1}{x}'), s: [D(`y' = \\frac{1}{${cf(k)}x}(${k})`), D('= \\frac{1}{x}')], c: mc(r, '\\frac{1}{x}', [`\\frac{${k}}{x}`.replace('\\frac{1}{x}', '\\frac{2}{x}'), `\\ln ${Math.abs(k) === 1 ? 2 : Math.abs(k)}`, '\\ln x'].filter(t => t !== '\\frac{1}{x}')) }; });
add('5.5', 'm', r => { const a = r.i(1, 9), x0 = r.i(0, 3), v = q(2 * x0, x0 * x0 + a);
  return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = \\ln(x^{2} + ${a})`)}.`, a: m(v.tex()), s: [D(`f'(x) = \\frac{2x}{x^{2} + ${a}}`), D(`f'(${x0}) = ${v.tex()}`)], c: num(v) }; });
add('5.5', 'h', r => { const right = 'x = \\frac{1}{e}';
  return { q: `Find the minimum point of ${m('f(x) = x\\ln x')}, ${m('x > 0')}.`, a: m(`\\left(\\frac{1}{e}, -\\frac{1}{e}\\right)`), s: [D("f'(x) = \\ln x + 1"), D('\\ln x = -1'), D(right), D("f''(x) = \\frac{1}{x} > 0"), D('f\\left(\\frac{1}{e}\\right) = -\\frac{1}{e}')], c: nv(['x', 'y'], [1 / Math.E, -1 / Math.E], 0.002) }; });

/* 5.A */
add('5.A', 'e', r => { const P = r.pick([1000, 5000]), rt = r.pick([0.03, 0.04, 0.05]), t = r.pick([5, 10]), A = P * Math.exp(rt * t);
  return { q: `$${P} is invested at ${Math.round(rt * 100)}% per year compounded continuously: ${m(`A(t) = ${P}e^{${rt}t}`)}. Find the value after ${t} years.`, a: m(`\\$${d2(A)}`), s: [D(`A(${t}) = ${P}e^{${+(rt * t).toFixed(2)}}`), D(`\\approx ${d2(A)}`)], c: num(A, 0.011) }; });
add('5.A', 'm', r => { const A0 = r.pick([50, 100]), k = r.pick([0.02, 0.05, 0.1]), t = r.pick([5, 10]), v = -k * A0 * Math.exp(-k * t);
  return { q: `A substance decays by ${m(`A(t) = ${A0}e^{-${k}t}`)} grams after ${m('t')} years. How fast is it decaying at ${m(`t = ${t}`)}? Round to two decimal places.`, a: m(`\\approx ${d2(v)}\\text{ g/year}`), s: [D(`A'(t) = -${+(k * A0).toFixed(2)}e^{-${k}t}`), D(`A'(${t}) \\approx ${d2(v)}`)], c: num(v, 0.011) }; });
add('5.A', 'h', r => { const L = r.pick([1000, 2000]), a = r.pick([9, 19]), k = r.pick([0.5, 1]), t = Math.log(a) / k;
  return { q: `A rumour spreads by ${m(`N(t) = \\frac{${L}}{1 + ${a}e^{-${k}t}}`)} people after ${m('t')} days. The rate of spread is greatest when ${m(`N = ${L / 2}`)}. When is that? Round to two decimal places.`, a: m(`t \\approx ${d2(t)}\\text{ days}`), s: [D(`\\frac{${L}}{1 + ${a}e^{-${k}t}} = ${L / 2}`), D(`${a}e^{-${k}t} = 1`), D(`t = \\frac{\\ln ${a}}{${k}}`), D(`\\approx ${d2(t)}`)], c: num(t, 0.011) }; });
})();
