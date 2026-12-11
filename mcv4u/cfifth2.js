/* MCV4U: a fifth question type per level, units 6-8 */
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

const cosLawC = (a, b, C) => Math.sqrt(a * a + b * b - 2 * a * b * cosD(C));
const asinD = x => deg(Math.asin(x)), acosD = x => deg(Math.acos(Math.max(-1, Math.min(1, x))));
const vec2 = r => [r.nz(-6, 6), r.nz(-6, 6)];

/* 6.1 */
add('6.1', 'e', r => { const opts = ['velocity', 'force', 'displacement', 'acceleration'], sc = ['speed', 'mass', 'distance', 'temperature', 'time'], right = r.pick(opts);
  return { q: 'Which of these is a vector quantity?', a: right, s: [`A vector has both magnitude and direction. ${right[0].toUpperCase() + right.slice(1)} has a direction.`], c: mc(r, right, r.shuffle(sc).slice(0, 3)) }; });
add('6.1', 'm', r => { const b = r.i(1, 35) * 10, opp = (b + 180) % 360;
  return { q: `A plane flies on a bearing of ${m(brg(b))}. What bearing points in the opposite direction?`, a: m(brg(opp)), s: [D(`${b}^{\\circ} ${b < 180 ? '+' : '-'} 180^{\\circ} = ${opp}^{\\circ}`), D(brg(opp))], c: num(opp) }; });
add('6.1', 'h', r => { const t = r.i(1, 8) * 10, dir = r.pick([['N', 'E', 0, 1], ['N', 'W', 0, -1], ['S', 'E', 180, -1], ['S', 'W', 180, 1]]), b = ((dir[2] + dir[3] * t) % 360 + 360) % 360;
  return { q: `Write the direction ${m(`${dir[0]}${t}^{\\circ}${dir[1]}`)} as a true bearing.`, a: m(brg(b)), s: [`Start facing ${dir[0]} and turn ${t}° toward ${dir[1]}:`, D(brg(b))], c: num(b) }; });

/* 6.2 */
add('6.2', 'e', r => { const a = r.i(3, 12), b = r.i(3, 12), R = Math.hypot(a, b), th = deg(Math.atan(b / a));
  return { q: `A person walks ${a} km east, then ${b} km north. Find the magnitude of the resultant displacement, to one decimal place.`, a: m(`\\approx ${f1(R)}\\text{ km}`), s: [D(`|\\vec{R}|^{2} = ${a}^{2} + ${b}^{2}`), D(`|\\vec{R}| \\approx ${f1(R)}`)], c: num(R, 0.06) }; });
add('6.2', 'm', r => { const right = '\\vec{AC}';
  return { q: `In parallelogram ${m('ABCD')}, simplify ${m('\\vec{AB} + \\vec{BC}')}.`, a: m(right), s: ['Head-to-tail: from A to B, then B to C, is the same as A to C.', D(`\\vec{AB} + \\vec{BC} = ${right}`)], c: mc(r, right, ['\\vec{BD}', '\\vec{CA}', '\\vec{DB}']) }; });
add('6.2', 'h', r => { const a = r.i(4, 15), b = r.i(4, 15), th = r.pick([40, 50, 60, 70, 110, 120, 130]), R = Math.sqrt(a * a + b * b - 2 * a * b * cosD(th));
  return { q: `${m('|\\vec{u}| = ' + a)}, ${m('|\\vec{v}| = ' + b)} and the angle between ${m('\\vec{u}')} and ${m('\\vec{v}')} is ${th}° (tail to tail). Find ${m('|\\vec{u} - \\vec{v}|')} to one decimal place.`, a: m(`\\approx ${f1(R)}`), s: [`Tail to tail, ${m('\\vec{u} - \\vec{v}')} joins the heads, opposite the ${th}° angle:`, D(`|\\vec{u} - \\vec{v}|^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${th}^{\\circ}`), D(`|\\vec{u} - \\vec{v}| \\approx ${f1(R)}`)], c: num(R, 0.06) }; });

/* 6.3 */
add('6.3', 'e', r => { const k = r.nz(-5, 5), n = r.i(2, 9), dir = k > 0 ? 'the same direction' : 'the opposite direction';
  return { q: `${m('|\\vec{v}| = ' + n)}. Describe ${m(`${k}\\vec{v}`)}: its magnitude and its direction compared with ${m('\\vec{v}')}.`, a: m(String(Math.abs(k) * n)) + ', ' + dir, s: [D(`|${k}\\vec{v}| = ${Math.abs(k)}(${n})`), D(`= ${Math.abs(k) * n}`), `${k > 0 ? 'Positive' : 'Negative'} scalar: ${dir}.`], c: num(Math.abs(k) * n) }; });
add('6.3', 'm', r => { const n = r.i(2, 12), right = `\\frac{1}{${n}}\\vec{v}`;
  return { q: `${m('|\\vec{v}| = ' + n)}. Which is a unit vector in the direction of ${m('\\vec{v}')}?`, a: m(right), s: [D('\\hat{v} = \\frac{1}{|\\vec{v}|}\\vec{v}'), D(`= ${right}`)], c: mc(r, right, [`${n}\\vec{v}`, `-\\frac{1}{${n}}\\vec{v}`, `\\frac{1}{${n * n}}\\vec{v}`]) }; });
add('6.3', 'h', r => { const [a, b] = [r.nz(-4, 4), r.nz(-4, 4)], [c, d] = [r.nz(-3, 3), r.nz(-3, 3)], x = a * c, y = b * c;
  return { q: `Simplify ${m(`${a}(\\vec{u}${vecTerm(b, '\\vec{v}')}) ${c > 0 ? '+' : '-'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}\\vec{u}`)}.`, a: m(combo(a + c, a * b)), s: [D(`= ${combo(a, a * b)}${vecTerm(c, '\\vec{u}')}`), D(`= ${combo(a + c, a * b)}`)], c: nums(['u coefficient', 'v coefficient'], [a + c, a * b]) }; });

/* 6.4 */
add('6.4', 'e', r => { const a = r.i(10, 50), b = r.i(10, 50), R = Math.hypot(a, b), th = deg(Math.atan(b / a));
  return { q: `Forces of ${a} N and ${b} N act at right angles on an object. Find the magnitude of the resultant and its angle with the ${a} N force, to one decimal place.`, a: m(`\\approx ${f1(R)}\\text{ N},\\ ${f1(th)}^{\\circ}`), s: [D(`|\\vec{R}| = \\sqrt{${a}^{2} + ${b}^{2}}`), D(`\\approx ${f1(R)}`), D(`\\theta = \\tan^{-1}\\frac{${b}}{${a}}`), D(`\\approx ${f1(th)}^{\\circ}`)], c: numsT(['|R|', 'θ'], [R, th]) }; });
add('6.4', 'm', r => { const v = r.pick([3, 4, 5]), w = r.pick([2, 3]), W = r.pick([100, 150, 200]), ang = deg(Math.asin(w / v)), sp = Math.sqrt(v * v - w * w);
  return { q: `A swimmer can swim ${v} km/h in still water. A river flows at ${w} km/h. At what angle upstream from straight across must she aim to land directly opposite? What is her resulting speed?`, a: m(`\\approx ${f1(ang)}^{\\circ},\\ ${f1(sp)}\\text{ km/h}`), s: [D(`\\sin\\theta = \\frac{${w}}{${v}}`), D(`\\theta \\approx ${f1(ang)}^{\\circ}`), D(`\\text{speed} = \\sqrt{${v}^{2} - ${w}^{2}}`), D(`\\approx ${f1(sp)}`)], c: numsT(['Angle', 'Speed'], [ang, sp]) }; });
add('6.4', 'h', r => { const W = r.pick([200, 300, 400]), a1 = r.pick([30, 40, 50]), a2 = r.pick([40, 50, 60]); if (a1 === a2) return null; const T1 = W * cosD(a2) / Math.sin(rad(a1 + a2)), T2 = W * cosD(a1) / Math.sin(rad(a1 + a2));
  return { q: `A ${W} N sign hangs from two cables making angles of ${a1}° and ${a2}° with the horizontal. Find the tension in each cable, to one decimal place.`, a: m(`T_{1} \\approx ${f1(T1)}\\text{ N},\\ T_{2} \\approx ${f1(T2)}\\text{ N}`), s: [`The tensions and the weight form a closed triangle with angles ${90 - a1}°, ${90 - a2}° and ${a1 + a2}°. By the sine law:`, D(`\\frac{T_{1}}{\\sin ${90 - a2}^{\\circ}} = \\frac{${W}}{\\sin ${a1 + a2}^{\\circ}}`), D(`T_{1} \\approx ${f1(T1)}`), D(`\\frac{T_{2}}{\\sin ${90 - a1}^{\\circ}} = \\frac{${W}}{\\sin ${a1 + a2}^{\\circ}}`), D(`T_{2} \\approx ${f1(T2)}`)], c: numsT(['T1', 'T2'], [T1, T2]) }; });

/* 6.6 */
add('6.6', 'e', r => { const F = r.i(10, 80), th = r.pick([20, 30, 35, 45, 50, 60]), h = F * cosD(th), v = F * sinD(th);
  return { q: `A force of ${F} N acts at ${th}° above the horizontal. Find its horizontal and vertical components, to one decimal place.`, a: m(`\\approx ${f1(h)}\\text{ N},\\ ${f1(v)}\\text{ N}`), s: [D(`F_{x} = ${F}\\cos ${th}^{\\circ}`), D(`\\approx ${f1(h)}`), D(`F_{y} = ${F}\\sin ${th}^{\\circ}`), D(`\\approx ${f1(v)}`)], c: numsT(['Horizontal', 'Vertical'], [h, v]) }; });
add('6.6', 'm', r => { const W = r.pick([200, 500, 800]), th = r.pick([15, 20, 25, 30]), par = W * sinD(th), per = W * cosD(th);
  return { q: `${W === 800 ? 'An' : 'A'} ${W} N box rests on a ramp inclined at ${th}°. Resolve its weight into components parallel and perpendicular to the ramp, to one decimal place.`, a: m(`\\approx ${f1(par)}\\text{ N},\\ ${f1(per)}\\text{ N}`), s: [D(`\\text{parallel} = ${W}\\sin ${th}^{\\circ}`), D(`\\approx ${f1(par)}`), D(`\\text{perpendicular} = ${W}\\cos ${th}^{\\circ}`), D(`\\approx ${f1(per)}`)], c: numsT(['Parallel', 'Perpendicular'], [par, per]) }; });
add('6.6', 'h', r => { const a = r.i(10, 40), b = r.i(10, 40), A = r.pick([20, 30, 40]), Bn = r.pick([110, 120, 135, 150]), x = a * cosD(A) + b * cosD(Bn), y = a * sinD(A) + b * sinD(Bn), R = Math.hypot(x, y), th = deg(Math.atan2(y, x));
  return { q: `Forces of ${a} N at ${A}° and ${b} N at ${Bn}° (measured counterclockwise from the positive x-axis) act on an object. Use components to find the resultant's magnitude and direction, to one decimal place.`, a: m(`\\approx ${f1(R)}\\text{ N at } ${f1(th)}^{\\circ}`), s: [D(`R_{x} = ${a}\\cos ${A}^{\\circ} + ${b}\\cos ${Bn}^{\\circ}`), D(`\\approx ${f1(x)}`), D(`R_{y} = ${a}\\sin ${A}^{\\circ} + ${b}\\sin ${Bn}^{\\circ}`), D(`\\approx ${f1(y)}`), D(`|\\vec{R}| \\approx ${f1(R)}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: numsT(['|R|', 'θ'], [R, th], 0.2) }; });

/* 6.A */
add('6.A', 'e', r => { const v = r.pick([300, 400, 500]), w = r.pick([40, 50, 60, 80]), g = Math.hypot(v, w), th = deg(Math.atan(w / v));
  return { q: `A plane heads due north at ${v} km/h. A wind blows due east at ${w} km/h. Find the ground speed and the bearing, to one decimal place.`, a: m(`\\approx ${f1(g)}\\text{ km/h},\\ ${f1(th)}^{\\circ}`), s: [D(`|\\vec{g}| = \\sqrt{${v}^{2} + ${w}^{2}}`), D(`\\approx ${f1(g)}`), D(`\\theta = \\tan^{-1}\\frac{${w}}{${v}}`), D(`\\approx ${f1(th)}^{\\circ}`), `Bearing ${m(`\\approx ${f1(th)}^{\\circ}`)}.`], c: numsT(['Ground speed', 'Bearing'], [g, th]) }; });
add('6.A', 'm', r => { const F = r.pick([50, 80, 120]), th = r.pick([25, 30, 40]), d = r.pick([10, 20, 30]), W = F * cosD(th) * d;
  return { q: `A child pulls a wagon with a force of ${F} N on a handle at ${th}° to the ground for ${d} m. Find the work done, to one decimal place.`, a: m(`\\approx ${f1(W)}\\text{ J}`), s: [D(`W = ${F}\\cos ${th}^{\\circ} \\times ${d}`), D(`\\approx ${f1(W)}\\text{ J}`)], c: num(W, 0.11) }; });
add('6.A', 'h', r => { const a = r.pick([30, 40, 50]), b = r.pick([40, 60]), C = r.pick([100, 110, 120, 130]), R = cosLawC(a, b, C);
  return { q: `A boat travels ${a} km, then turns and travels ${b} km so that the angle between the two paths (at the turn) is ${C}°. How far is it from its start? Round to one decimal place.`, a: m(`\\approx ${f1(R)}\\text{ km}`), s: [D(`d^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${C}^{\\circ}`), D(`d \\approx ${f1(R)}`)], c: num(R, 0.06) }; });

/* 7.1 */
add('7.1', 'e', r => { const A = [r.i(-6, 6), r.i(-6, 6)], B = [r.i(-6, 6), r.i(-6, 6)], v = subv(B, A);
  return { q: `Find ${m('\\vec{AB}')} for ${m(`A(${A.join(', ')})`)} and ${m(`B(${B.join(', ')})`)}.`, a: m(`\\vec{AB} = ${VT(v)}`), s: [D(`\\vec{AB} = [${B[0]} - ${P(A[0])}, ${B[1]} - ${P(A[1])}]`), D(`= ${VT(v)}`)], c: nums(['x', 'y'], v) }; });
add('7.1', 'm', r => { const u = vec2(r), w = vec2(r), a = r.nz(-3, 3), b = r.nz(-3, 3), res = addv(sv(a, u), sv(b, w));
  return { q: `Given ${m(`\\vec{u} = ${VT(u)}`)} and ${m(`\\vec{v} = ${VT(w)}`)}, find ${m(combo(a, b))}.`, a: m(VT(res)), s: [D(`= ${VT(sv(a, u))} + ${VT(sv(b, w))}`), D(`= ${VT(res)}`)], c: nums(['x', 'y'], res) }; });
add('7.1', 'h', r => { const [a, b] = r.pick([[3, 4], [5, 12], [8, 6], [6, 8]]), s = r.pick([-1, 1]), u = [s * a, b], k = r.pick([10, 15, 20, 26]), n = Math.hypot(a, b), res = [k * u[0] / n, k * u[1] / n];
  return { q: `Find a vector of magnitude ${k} in the same direction as ${m(`\\vec{v} = ${VT(u)}`)}.`, a: m(VT(res.map(x => H.fracOf(+x.toFixed(6))))), s: [D(`|\\vec{v}| = ${n}`), D(`\\frac{${k}}{${n}}${VT(u)}`), D(`= ${VT(res.map(x => H.fracOf(+x.toFixed(6))))}`)], c: nv(['x', 'y'], res, 0.006) }; });

/* 7.2 */
add('7.2', 'e', r => { const u = vec2(r), w = vec2(r), d = dot(u, w);
  return { q: `Find ${m('\\vec{u} \\cdot \\vec{v}')} for ${m(`\\vec{u} = ${VT(u)}`)} and ${m(`\\vec{v} = ${VT(w)}`)}.`, a: m(String(d)), s: [D(`= (${u[0]})(${w[0]}) + (${u[1]})(${w[1]})`), D(`= ${d}`)], c: num(d) }; });
add('7.2', 'm', r => { const a = r.nz(-6, 6), b = r.nz(-6, 6), c = r.nz(-6, 6), k = q(-a * c, b);
  return { q: `Find ${m('k')} so that ${m(`[${a}, ${b}]`)} and ${m(`[${c}, k]`)} are perpendicular.`, a: m(`k = ${k.tex()}`), s: [D(`(${a})(${c}) + ${b}k = 0`), D(`k = ${k.tex()}`)], c: num(k) }; });
add('7.2', 'h', r => { const u = vec2(r), w = vec2(r), d = dot(u, w), th = acosD(d / (mag(u) * mag(w)));
  if (Math.abs(Math.abs(d) - mag(u) * mag(w)) < 1e-9) return null;
  return { q: `Find the angle between ${m(`\\vec{u} = ${VT(u)}`)} and ${m(`\\vec{v} = ${VT(w)}`)}, to one decimal place.`, a: m(`\\approx ${f1(th)}^{\\circ}`), s: [D(`\\cos\\theta = \\frac{${d}}{\\sqrt{${dot(u, u)}}\\sqrt{${dot(w, w)}}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: num(th, 0.06) }; });

/* 7.3 */
add('7.3', 'e', r => { const F = [r.i(1, 9), r.i(1, 9)], d = [r.i(1, 12), r.i(-5, 5)], W = dot(F, d);
  return { q: `A force ${m(`\\vec{F} = ${VT(F)}`)} N moves an object along ${m(`\\vec{d} = ${VT(d)}`)} m. Find the work done.`, a: m(`${W}\\text{ J}`), s: [D('W = \\vec{F} \\cdot \\vec{d}'), D(`= ${W}`)], c: num(W) }; });
add('7.3', 'm', r => { const [a, b] = r.pick([[3, 4], [6, 8], [5, 12], [4, 3]]), v = [a, b], u = vec2(r), s = q(dot(u, v), Math.hypot(a, b));
  return { q: `Find the scalar projection of ${m(`\\vec{u} = ${VT(u)}`)} on ${m(`\\vec{v} = ${VT(v)}`)}.`, a: m(s.tex()), s: [D(`\\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{v}|} = \\frac{${dot(u, v)}}{${Math.hypot(a, b)}}`), D(`= ${s.tex()}`)], c: num(s) }; });
add('7.3', 'h', r => { const v = vec2(r), u = vec2(r), k = q(dot(u, v), dot(v, v)), pr = v.map(x => k.mul(x));
  return { q: `Find the vector projection of ${m(`\\vec{u} = ${VT(u)}`)} on ${m(`\\vec{v} = ${VT(v)}`)}.`, a: m(VT(pr)), s: [D(`\\frac{\\vec{u} \\cdot \\vec{v}}{\\vec{v} \\cdot \\vec{v}}\\vec{v} = \\frac{${dot(u, v)}}{${dot(v, v)}}${VT(v)}`), D(`= ${VT(pr)}`)], c: nums(['x', 'y'], pr) }; });

/* 7.5 */
add('7.5', 'e', r => { const v = nz3(r), M2 = dot(v, v);
  return { q: `Find the magnitude of ${m(`\\vec{v} = ${VT(v)}`)}. Give an exact answer.`, a: m(sqrtT(M2)), s: [D(`|\\vec{v}| = \\sqrt{${v.map(x => `${P(x)}^{2}`).join(' + ')}}`), D(`= ${sqrtT(M2)}`)], c: num(Math.sqrt(M2), 0.001) }; });
add('7.5', 'm', r => { const A = v3(r), B = v3(r), Mp = A.map((x, i) => q(x + B[i], 2));
  return { q: `Find the midpoint of ${m(`A(${A.join(', ')})`)} and ${m(`B(${B.join(', ')})`)}.`, a: m(`\\left(${Mp.map(x => x.tex()).join(', ')}\\right)`), s: [D(`\\left(\\frac{${A[0]} + ${P(B[0])}}{2}, \\frac{${A[1]} + ${P(B[1])}}{2}, \\frac{${A[2]} + ${P(B[2])}}{2}\\right)`), D(`= \\left(${Mp.map(x => x.tex()).join(', ')}\\right)`)], c: nums(['x', 'y', 'z'], Mp) }; });
add('7.5', 'h', r => { const u = nz3(r), w = nz3(r), a = r.nz(-3, 3); if (u.every((x, i) => x * w[0] === w[i] * u[0])) return null; const t = addv(sv(a, u), w);
  return { q: `Is ${m(`\\vec{w} = ${VT(t)}`)} a linear combination of ${m(`\\vec{u} = ${VT(u)}`)} and ${m(`\\vec{v} = ${VT(w)}`)}? If so, find ${m('a')} and ${m('b')} with ${m('\\vec{w} = a\\vec{u} + b\\vec{v}')}.`, a: m(`a = ${a},\\ b = 1`), s: [D(`${VT(t)} = a${VT(u)} + b${VT(w)}`), 'Solve two of the component equations and check the third:', D(`a = ${a},\\ b = 1`)], c: nums(['a', 'b'], [a, 1]) }; });

/* 7.6 */
add('7.6', 'e', r => { const pr = r.pick([['\\vec{i} \\times \\vec{j}', '\\vec{k}'], ['\\vec{j} \\times \\vec{k}', '\\vec{i}'], ['\\vec{k} \\times \\vec{i}', '\\vec{j}'], ['\\vec{j} \\times \\vec{i}', '-\\vec{k}'], ['\\vec{i} \\times \\vec{k}', '-\\vec{j}']]);
  return { q: `Simplify ${m(pr[0])}.`, a: m(pr[1]), s: ['Use the right-hand rule (i → j → k is positive).', D(`${pr[0]} = ${pr[1]}`)], c: mc(r, pr[1], ['\\vec{i}', '\\vec{j}', '\\vec{k}', '-\\vec{i}', '-\\vec{j}', '-\\vec{k}', '\\vec{0}'].filter(x => x !== pr[1]).slice(0, 3)) }; });
add('7.6', 'm', r => { const u = nz3(r), w = nz3(r), c = cross(u, w); if (c.every(x => x === 0)) return null; const d1 = dot(c, u), d2_ = dot(c, w);
  return { q: `Find ${m('\\vec{u} \\times \\vec{v}')} for ${m(`\\vec{u} = ${VT(u)}`)}, ${m(`\\vec{v} = ${VT(w)}`)}, and verify it is perpendicular to both.`, a: m(VT(c)), s: [D(`= [(${u[1]})(${w[2]}) - (${u[2]})(${w[1]}), (${u[2]})(${w[0]}) - (${u[0]})(${w[2]}), (${u[0]})(${w[1]}) - (${u[1]})(${w[0]})]`), D(`= ${VT(c)}`), D(`${VT(c)} \\cdot \\vec{u} = ${d1}`), D(`${VT(c)} \\cdot \\vec{v} = ${d2_}`)], c: nums(['x', 'y', 'z'], c) }; });
add('7.6', 'h', r => { const u = nz3(r), w = nz3(r), k = r.nz(-3, 3), c = cross(u, w), res = sv(k, c); if (c.every(x => x === 0)) return null;
  return { q: `Given ${m(`\\vec{u} = ${VT(u)}`)} and ${m(`\\vec{v} = ${VT(w)}`)}, find ${m(`\\vec{u} \\times (${k}\\vec{v})`)} and ${m('\\vec{v} \\times \\vec{u}')}.`, a: m(`${VT(res)};\\ ${VT(sv(-1, c))}`), s: [D(`\\vec{u} \\times \\vec{v} = ${VT(c)}`), D(`\\vec{u} \\times (${k}\\vec{v}) = ${k}(\\vec{u} \\times \\vec{v})`), D(`= ${VT(res)}`), D(`\\vec{v} \\times \\vec{u} = -(\\vec{u} \\times \\vec{v})`), D(`= ${VT(sv(-1, c))}`)], c: nums(['x', 'y', 'z'], res) }; });

/* 7.7 */
add('7.7', 'e', r => { const a = r.i(2, 9), b = r.i(2, 9), A = a * b;
  return { q: `Find the area of the parallelogram formed by ${m(`\\vec{u} = [${a}, 0, 0]`)} and ${m(`\\vec{v} = [0, ${b}, 0]`)}.`, a: m(String(A)), s: [D(`\\vec{u} \\times \\vec{v} = [0, 0, ${A}]`), D(`\\text{Area} = |\\vec{u} \\times \\vec{v}|`), D(`= ${A}`)], c: num(A) }; });
add('7.7', 'm', r => { const A = v3(r), B = v3(r), C2 = v3(r), u = subv(B, A), w = subv(C2, A), c = cross(u, w), M2 = dot(c, c); if (M2 === 0) return null;
  return { q: `Find the area of triangle ${m('ABC')} with ${m(`A(${A.join(', ')})`)}, ${m(`B(${B.join(', ')})`)}, ${m(`C(${C2.join(', ')})`)}, to two decimal places.`, a: m(`\\approx ${d2(Math.sqrt(M2) / 2)}`), s: [D(`\\vec{AB} = ${VT(u)}`), D(`\\vec{AC} = ${VT(w)}`), D(`\\vec{AB} \\times \\vec{AC} = ${VT(c)}`), D(`\\text{Area} = \\frac{1}{2}\\sqrt{${M2}}`), D(`\\approx ${d2(Math.sqrt(M2) / 2)}`)], c: num(Math.sqrt(M2) / 2, 0.011) }; });
add('7.7', 'h', r => { const F = r.pick([20, 40, 50]), L = r.pick([0.2, 0.25, 0.3, 0.4]), th = r.pick([30, 45, 60, 75, 90]), T = F * L * sinD(th);
  return { q: `A ${F} N force is applied to a wrench ${L} m long, at an angle of ${th}° to the handle. Find the magnitude of the torque, to two decimal places.`, a: m(`\\approx ${d2(T)}\\text{ N}\\cdot\\text{m}`), s: [D('|\\vec{\\tau}| = |\\vec{r}||\\vec{F}|\\sin\\theta'), D(`= ${L}(${F})\\sin ${th}^{\\circ}`), D(`\\approx ${d2(T)}`)], c: num(T, 0.011) }; });

/* 7.A */
add('7.A', 'e', r => { const F = [r.i(5, 20), r.i(5, 20), r.i(0, 10)], d = [r.i(1, 10), r.i(-5, 5), r.i(0, 5)], W = dot(F, d);
  return { q: `A crate is moved by ${m(`\\vec{F} = ${VT(F)}`)} N along ${m(`\\vec{d} = ${VT(d)}`)} m. Find the work done.`, a: m(`${W}\\text{ J}`), s: [D('W = \\vec{F} \\cdot \\vec{d}'), D(`= ${W}`)], c: num(W) }; });
add('7.A', 'm', r => { const u = nz3(r).map(Math.abs), w = nz3(r), x = nz3(r), V = Math.abs(dot(u, cross(w, x))); if (V === 0) return null;
  return { q: `Find the volume of the parallelepiped formed by ${m(`\\vec{a} = ${VT(u)}`)}, ${m(`\\vec{b} = ${VT(w)}`)}, ${m(`\\vec{c} = ${VT(x)}`)}.`, a: m(String(V)), s: [D(`\\vec{b} \\times \\vec{c} = ${VT(cross(w, x))}`), D(`V = |\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|`), D(`= ${V}`)], c: num(V) }; });
add('7.A', 'h', r => { const v = nz3(r), M2 = dot(v, v), ang = v.map(c => acosD(c / Math.sqrt(M2)));
  return { q: `Find the direction angles of ${m(`\\vec{v} = ${VT(v)}`)}, to one decimal place.`, a: m(`\\alpha \\approx ${f1(ang[0])}^{\\circ},\\ \\beta \\approx ${f1(ang[1])}^{\\circ},\\ \\gamma \\approx ${f1(ang[2])}^{\\circ}`), s: [D(`|\\vec{v}| = ${sqrtT(M2)}`), D(`\\cos\\alpha = \\frac{${v[0]}}{${sqrtT(M2)}}`), D(`\\cos\\beta = \\frac{${v[1]}}{${sqrtT(M2)}}`), D(`\\cos\\gamma = \\frac{${v[2]}}{${sqrtT(M2)}}`)], c: numsT(['α', 'β', 'γ'], ang, 0.11) }; });

/* 8.1 */
add('8.1', 'e', r => { const P0 = v3(r), d = nz3(r), t = r.nz(-3, 3), pt = addv(P0, sv(t, d));
  return { q: `A line has vector equation ${m(`\\vec{r} = ${VT(P0)} + t${VT(d)}`)}. Find the point where ${m(`t = ${t}`)}.`, a: m(`(${pt.join(', ')})`), s: [D(`\\vec{r} = ${VT(P0)} + ${t}${VT(d)}`), D(`= ${VT(pt)}`)], c: nums(['x', 'y', 'z'], pt) }; });
add('8.1', 'm', r => { const A = [r.i(-5, 5), r.i(-5, 5)], d = vec2(r), right = `x = ${A[0]}${sg(d[0]).replace(/(\d+)$/, '$1t').replace(/ 1t/, ' t')},\\ y = ${A[1]}${sg(d[1]).replace(/(\d+)$/, '$1t').replace(/ 1t/, ' t')}`;
  return { q: `Write parametric equations of the line through ${m(`(${A.join(', ')})`)} with direction vector ${m(VT(d))}.`, a: m(right), s: [D(`\\vec{r} = ${VT(A)} + t${VT(d)}`), D(right)], c: nums(['x at t = 1', 'y at t = 1'], [A[0] + d[0], A[1] + d[1]]) }; });
add('8.1', 'h', r => { const A = [r.i(-5, 5), r.i(-5, 5)], d = vec2(r), a = d[1], b = -d[0], C0 = -(a * A[0] + b * A[1]), g = H.gcd(H.gcd(Math.abs(a), Math.abs(b)), Math.abs(C0)) || 1, s = a / g < 0 ? -1 : 1, [A2, B2, C2] = [a, b, C0].map(x => s * x / g);
  return { q: `Write the scalar (Cartesian) equation of the line ${m(`\\vec{r} = ${VT(A)} + t${VT(d)}`)}.`, a: m(`${pl3([A2, B2, 0])}${sg(C2)} = 0`), s: [D(`\\vec{n} = ${VT([a, b])}`), D(`${pl3([a, b, 0])} + C = 0`), D(`C = ${C0}`), D(`${pl3([A2, B2, 0])}${sg(C2)} = 0`)], c: nums(['A', 'B', 'C'], [A2, B2, C2]) }; });

/* 8.2 */
add('8.2', 'e', r => { const n = nz3(r), D0 = r.i(-9, 9);
  return { q: `State a normal vector to the plane ${m(`${pl3(n)}${sg(D0)} = 0`)}.`, a: m(`\\vec{n} = ${VT(n)}`), s: ['The coefficients of x, y and z give the normal:', D(`\\vec{n} = ${VT(n)}`)], c: nums(['x', 'y', 'z'], n) }; });
add('8.2', 'm', r => { const n = nz3(r), P0 = v3(r), D0 = -dot(n, P0);
  return { q: `Find the scalar equation of the plane through ${m(`(${P0.join(', ')})`)} with normal ${m(VT(n))}.`, a: m(`${pl3(n)}${sg(D0)} = 0`), s: [D(`${pl3(n)} + D = 0`), D(`D = -(${dot(n, P0)})`), D(`= ${D0}`), D(`${pl3(n)}${sg(D0)} = 0`)], c: num(D0) }; });
add('8.2', 'h', r => { const A = v3(r), u = nz3(r), w = nz3(r), n = cross(u, w); if (n.every(x => x === 0)) return null; const g0 = Math.abs(n.reduce((a, b) => H.gcd(a, Math.abs(b)), 0)) || 1, sgn = n.find(x => x !== 0) < 0 ? -1 : 1, g = g0 * sgn, nn = n.map(x => x / g), D0 = -dot(nn, A);
  return { q: `Find the scalar equation ${m('Ax + By + Cz + D = 0')} of the plane ${m(`\\vec{r} = ${VT(A)} + s${VT(u)} + t${VT(w)}`)}, with no common factor and ${m('A')} positive (or the first nonzero coefficient positive).`, a: m(`${pl3(nn)}${sg(D0)} = 0`), s: [D(`\\vec{n} = ${VT(u)} \\times ${VT(w)}`), D(`= ${VT(n)}`), ...(g !== 1 ? [D(`\\vec{n} = ${VT(nn)}`)] : []), D(`D = ${D0}`), D(`${pl3(nn)}${sg(D0)} = 0`)], c: nums(['A', 'B', 'C', 'D'], [...nn, D0]) }; });

/* 8.3 */
add('8.3', 'e', r => { const n = nz3(r), Pt = v3(r), D0 = -dot(n, Pt), Q2 = addv(Pt, [1, 0, 0]), on = r.i(0, 1) === 1, test = on ? Pt : addv(Pt, n.map(x => Math.sign(x))), val = dot(n, test) + D0, right = val === 0 ? 'Yes' : 'No';
  return { q: `Does the point ${m(`(${test.join(', ')})`)} lie on the plane ${m(`${pl3(n)}${sg(D0)} = 0`)}?`, a: right, s: [D(`${n.map((c, i) => `${c}(${test[i]})`).join(' + ')}${sg(D0)} = ${val}`), val === 0 ? 'The equation is satisfied, so yes.' : 'Not 0, so no.'], c: mc(r, right, [right === 'Yes' ? 'No' : 'Yes']) }; });
add('8.3', 'm', r => { const n = nz3(r), Pt = v3(r), d = nz3(r); if (dot(n, d) === 0) return null; const t = r.nz(-3, 3), X = addv(Pt, sv(t, d)), D0 = -dot(n, X);
  return { q: `Find the point of intersection of the line ${m(`\\vec{r} = ${VT(Pt)} + t${VT(d)}`)} and the plane ${m(`${pl3(n)}${sg(D0)} = 0`)}.`, a: m(`(${X.join(', ')})`), s: [`Substitute ${m(`x = ${Pt[0]}${sg(d[0])}t`)}, ${m(`y = ${Pt[1]}${sg(d[1])}t`)}, ${m(`z = ${Pt[2]}${sg(d[2])}t`)}:`, D(`${dot(n, d)}t${sg(dot(n, Pt) + D0)} = 0`), D(`t = ${t}`), D(`(${X.join(', ')})`)], c: nums(['x', 'y', 'z'], X) }; });
add('8.3', 'h', r => { const n = nz3(r), Dd = r.i(-9, 9), k = r.pick([2, -1, 3, -2]), D2 = Dd * k + r.nz(-4, 4), right = 'parallel and distinct';
  return { q: `Describe the intersection of the planes ${m(`${pl3(n)}${sg(Dd)} = 0`)} and ${m(`${pl3(sv(k, n))}${sg(D2)} = 0`)}.`, a: right, s: [D(`${VT(sv(k, n))} = ${k}${VT(n)}`), 'The normals are parallel, but the second equation is not a multiple of the first.', 'The planes are ' + right + ': no intersection.'], c: mc(r, right, ['coincident', 'they intersect in a line', 'they intersect at a single point']) }; });

/* 8.A */
add('8.A', 'e', r => { const P0 = v3(r), d = nz3(r), t = r.i(1, 5), pos = addv(P0, sv(t, d));
  return { q: `A drone's position after ${m('t')} seconds is ${m(`\\vec{r} = ${VT(P0)} + t${VT(d)}`)} metres. Where is it after ${t} s, and what is its speed (exact)?`, a: m(`(${pos.join(', ')}),\\ ${sqrtT(dot(d, d))}\\text{ m/s}`), s: [D(`\\vec{r} = ${VT(pos)}`), D(`\\text{speed} = |${VT(d)}|`), D(`= ${sqrtT(dot(d, d))}`)], c: nums(['x', 'y', 'z'], pos) }; });
add('8.A', 'm', r => { const n = nz3(r), D0 = r.i(-12, 12), Pt = v3(r), dist = Math.abs(dot(n, Pt) + D0) / mag(n);
  return { q: `Find the distance from ${m(`(${Pt.join(', ')})`)} to the plane ${m(`${pl3(n)}${sg(D0)} = 0`)}, to two decimal places.`, a: m(`\\approx ${d2(dist)}`), s: [D(`d = \\frac{|${dot(n, Pt) + D0}|}{\\sqrt{${dot(n, n)}}}`), D(`\\approx ${d2(dist)}`)], c: num(dist, 0.011) }; });
add('8.A', 'h', r => { const n1 = nz3(r), n2 = nz3(r), c = Math.abs(dot(n1, n2)) / (mag(n1) * mag(n2)); if (c > 0.999) return null; const th = acosD(c);
  return { q: `Find the acute angle between the planes ${m(`${pl3(n1)} = ${r.i(-5, 5)}`)} and ${m(`${pl3(n2)} = ${r.i(-5, 5)}`)}, to one decimal place.`, a: m(`\\approx ${f1(th)}^{\\circ}`), s: [D(`\\cos\\theta = \\frac{|${VT(n1)} \\cdot ${VT(n2)}|}{\\sqrt{${dot(n1, n1)}}\\sqrt{${dot(n2, n2)}}}`), D(`= \\frac{${Math.abs(dot(n1, n2))}}{\\sqrt{${dot(n1, n1)}}\\sqrt{${dot(n2, n2)}}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: num(th, 0.06) }; });
})();
