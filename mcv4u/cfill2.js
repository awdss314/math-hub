/* MCV4U: more question types (four per level) in every lesson, units 6-8 */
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

/* ---------- 6.1 Introduction to Vectors ---------- */
add('6.1', 'e',
  r => { const b = r.pick([25, 40, 75, 110, 160, 200, 245, 290, 320, 345]), qd = b < 90 ? `\\text{N}${b}^{\\circ}\\text{E}` : b < 180 ? `\\text{S}${180 - b}^{\\circ}\\text{E}` : b < 270 ? `\\text{S}${b - 180}^{\\circ}\\text{W}` : `\\text{N}${360 - b}^{\\circ}\\text{W}`;
    return { q: `Convert the true bearing ${m(brg(b))} to a quadrant bearing.`, a: m(qd), s: [`Measure the angle from the nearer north or south direction:`, D(qd)], c: mc(r, qd, [qd.replace('N', 'X').replace('S', 'N').replace('X', 'S'), qd.replace('E', 'X').replace('W', 'E').replace('X', 'W'), qd.replace(/\d+/, String(90 - +qd.match(/\d+/)[0]))]) }; },
  r => { const S = r.pick([['A plane flies at 500 km/h on a bearing of 040°.', 'Vector'], ['A room has a temperature of 21°C.', 'Scalar'], ['A box is pushed with a force of 30 N to the left.', 'Vector'], ['A movie lasts 2 hours.', 'Scalar'], ['A car travels 50 km.', 'Scalar'], ['A boat is displaced 3 km south.', 'Vector']]);
    return { q: `Is a vector or a scalar a suitable model? ${S[0]}`, a: S[1], s: [S[1] === 'Vector' ? 'There is a magnitude and a direction, so it is a vector.' : 'There is only a magnitude (no direction), so it is a scalar.'], c: mc(r, S[1], [S[1] === 'Vector' ? 'Scalar' : 'Vector']) }; });
add('6.1', 'm',
  r => { const n = r.pick(['N', 'S']), e = r.pick(['E', 'W']), a = r.i(5, 85), b = n === 'N' ? (e === 'E' ? a : 360 - a) : (e === 'E' ? 180 - a : 180 + a), opp = (b + 180) % 360;
    return { q: `A vector has a quadrant bearing of ${m(`\\text{${n}}${a}^{\\circ}\\text{${e}}`)}. State the true bearing of its opposite vector.`, a: m(brg(opp)), s: [D(`\\text{true bearing} = ${brg(b)}`), 'The opposite vector differs by 180°:', D(`${brg(opp)}`)], c: num(opp) }; },
  r => { const a = r.i(20, 160), s = r.i(3, 9), right = `${s} m/s at ${a + 180 > 360 ? a - 180 : a + 180}°`;
    return { q: `${m(VN('v'))} is ${s} m/s at ${a}° (measured counterclockwise from east). Describe ${m('-' + VN('v'))}.`, a: right, s: ['The opposite vector has the same magnitude and the opposite direction (add 180°).', right], c: num(a + 180 > 360 ? a - 180 : a + 180) }; });
add('6.1', 'h',
  r => { const b = r.i(1, 359), opp = (b + 180) % 360, perp = (b + 90) % 360;
    return { q: `${m(VN('v'))} has a true bearing of ${m(brg(b))}. State the true bearings of ${m('-' + VN('v'))} and of a vector perpendicular to ${m(VN('v'))} that points 90° clockwise from it.`, a: m(`${brg(opp)},\\ ${brg(perp)}`), s: [D(`${b} + 180 = ${b + 180}`), D(`-${VN('v')}: ${brg(opp)}`), D(`${b} + 90 = ${b + 90}`), D(`\\text{perpendicular: } ${brg(perp)}`)], c: nums(['Opposite', 'Perpendicular'], [opp, perp]) }; },
  r => { const pairs = [['equal', 'same magnitude and same direction'], ['opposite', 'same magnitude and opposite directions'], ['parallel', 'same or opposite directions (any magnitudes)']], [w, d] = r.pick(pairs);
    return { q: `Two vectors are ${w}. What must be true about them?`, a: `They have the ${d}.`, s: [`${w[0].toUpperCase() + w.slice(1)} vectors have the ${d}.`], c: mc(r, `They have the ${d}.`, pairs.filter(p => p[0] !== w).map(p => `They have the ${p[1]}.`).concat(['They have the same magnitude only.'])) }; });

/* ---------- 6.2 Addition and Subtraction of Vectors ---------- */
add('6.2', 'e',
  r => { const a = r.i(5, 30), b = r.i(5, 30), [d1, d2] = r.pick([['north', 'north'], ['east', 'east'], ['south', 'south']]);
    return { q: `Find the sum: ${a} m ${d1} + ${b} m ${d2}.`, a: `${a + b} m ${d1}`, s: ['The vectors point the same way, so add the magnitudes.', D(`${a} + ${b} = ${a + b}`)], c: num(a + b) }; },
  r => { const a = r.i(3, 12), b = r.i(3, 12), R = Math.hypot(a, b);
    return { q: `${m(`|${VN('u')}| = ${a}`)} and ${m(`|${VN('v')}| = ${b}`)}, and the vectors are perpendicular. Find ${m(`|${VN('u')} + ${VN('v')}|`)} to one decimal place.`, a: m(`\\approx ${f1(R)}`), s: [D(`|${VN('u')} + ${VN('v')}| = \\sqrt{${a}^{2} + ${b}^{2}}`), D(`= \\sqrt{${a * a + b * b}}`), D(`\\approx ${f1(R)}`)], c: num(R, 0.06) }; });
add('6.2', 'm',
  r => { const a = r.i(10, 40), b = r.i(10, 40), R = Math.hypot(a, b), th = Math.atan2(a, b) * 180 / Math.PI, bear = 180 + th;
    return { q: `A cyclist rides ${a} km west, then ${b} km south. Find the magnitude and true bearing of the displacement (one decimal place).`, a: m(`${f1(R)}\\text{ km},\\ ${f1(bear)}^{\\circ}`), s: [D(`R = \\sqrt{${a}^{2} + ${b}^{2}}`), D(`\\approx ${f1(R)}\\text{ km}`), D(`\\tan\\theta = \\frac{${a}}{${b}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}\\text{ (west of south)}`), D(`\\text{bearing} = 180^{\\circ} + ${f1(th)}^{\\circ}`), D(`\\approx ${f1(bear)}^{\\circ}`)], c: numsT(['Magnitude (km)', 'Bearing (°)'], [R, bear]) }; },
  r => { const a = r.i(5, 20), b = r.i(5, 20), ang = r.pick([45, 60, 120, 135]), D0 = Math.sqrt(a * a + b * b - 2 * a * b * cosD(ang));
    return { q: `${m(`|${VN('u')}| = ${a}`)}, ${m(`|${VN('v')}| = ${b}`)} and the angle between them (tail to tail) is ${ang}°. Find ${m(`|${VN('u')} - ${VN('v')}|`)} to one decimal place.`, a: m(`\\approx ${f1(D0)}`), s: [`Place the vectors tail to tail; ${m(`${VN('u')} - ${VN('v')}`)} joins their heads, opposite the ${ang}° angle.`, D(`|${VN('u')} - ${VN('v')}|^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${ang}^{\\circ}`), D(`\\approx ${f1(D0 * D0)}`), D(`|${VN('u')} - ${VN('v')}| \\approx ${f1(D0)}`)], c: num(D0, 0.06) }; });
add('6.2', 'h',
  r => { const a = r.i(5, 20), b = r.i(5, 20), ang = r.pick([40, 50, 70, 100, 130]), R = Math.sqrt(a * a + b * b + 2 * a * b * cosD(ang)), phi = Math.asin(b * sinD(180 - ang) / R) * 180 / Math.PI;
    return { q: `Two vectors of magnitudes ${a} and ${b} have an angle of ${ang}° between them (tail to tail). Find the magnitude of their sum and the angle the sum makes with the first vector (one decimal place).`, a: m(`${f1(R)},\\ ${f1(phi)}^{\\circ}`), s: [`In the parallelogram, the angle opposite the sum is ${m(`180^{\\circ} - ${ang}^{\\circ} = ${180 - ang}^{\\circ}`)}.`, D(`R^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${180 - ang}^{\\circ}`), D(`R \\approx ${f1(R)}`), D(`\\frac{\\sin\\phi}{${b}} = \\frac{\\sin ${180 - ang}^{\\circ}}{${f1(R)}}`), D(`\\phi \\approx ${f1(phi)}^{\\circ}`)], c: numsT(['Magnitude', 'Angle (°)'], [R, phi]) }; },
  r => { const a = r.i(5, 15), b = r.i(5, 15), c0 = r.i(5, 15), R = [a - c0, b];
    return { q: `A hiker walks ${a} km east, ${b} km north, then ${c0} km west. Find the magnitude of the resultant displacement (one decimal place).`, a: m(`\\approx ${f1(Math.hypot(...R))}\\text{ km}`), s: [D(`\\text{east: } ${a} - ${c0} = ${a - c0}`), D(`\\text{north: } ${b}`), D(`|\\vec{R}| = \\sqrt{(${a - c0})^{2} + ${b}^{2}}`), D(`\\approx ${f1(Math.hypot(...R))}\\text{ km}`)], c: num(Math.hypot(...R), 0.06) }; });

/* ---------- 6.3 Multiplying a Vector by a Scalar ---------- */
add('6.3', 'e',
  r => { const k = r.pick([2, 3, -2, -3, 4]), s = r.i(5, 40), b = r.i(5, 355), nb = k < 0 ? (b + 180) % 360 : b;
    return { q: `${m(VN('v'))} is ${s} km/h on a true bearing of ${m(brg(b))}. Describe ${m(`${k}${VN('v')}`)}.`, a: `${Math.abs(k) * s} km/h on a bearing of ${brg(nb).replace('^{\\circ}', '°')}`, s: [D(`|${k}${VN('v')}| = ${Math.abs(k)}(${s})`), D(`= ${Math.abs(k) * s}`), k < 0 ? `A negative scalar reverses the direction: ${m(brg(nb))}.` : `A positive scalar keeps the direction: ${m(brg(nb))}.`], c: nums(['Speed (km/h)', 'Bearing (°)'], [Math.abs(k) * s, nb]) }; },
  r => { const [a, b, c, d] = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5), r.i(1, 5)], right = combo(a + c, b - d);
    return { q: `Simplify ${m(`${combo(a, b)} + ${combo(c, 0)} - ${d < 0 ? `(${d})` : d}${VN('v')}`.replace('+ -', '- '))}.`, a: m(right), s: ['Collect like vectors:', D(`(${a} + ${P(c)})${VN('u')} + (${b} - ${P(d)})${VN('v')}`), D(`= ${right}`)], c: nums(['Coefficient of u', 'Coefficient of v'], [a + c, b - d]) }; });
add('6.3', 'm',
  r => { const [a, b, c, d] = [r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4)], k1 = r.nz(-3, 3), k2 = r.nz(-3, 3), A = k1 * a + k2 * c, Bv = k1 * b + k2 * d;
    return { q: `Simplify ${m(`${k1}(${combo(a, b)}) ${k2 > 0 ? '+' : '-'} ${Math.abs(k2)}(${combo(c, d)})`)}.`, a: m(combo(A, Bv)), s: [D(`= ${combo(k1 * a, k1 * b)}${vecTerm(k2 * c, '\\vec{u}')}${vecTerm(k2 * d, '\\vec{v}')}`), D(`= ${combo(A, Bv)}`)], c: nums(['Coefficient of u', 'Coefficient of v'], [A, Bv]) }; },
  r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), k = r.pick([2, 3, -2, 4]), right = combo(q(a, k).v === Math.round(q(a, k).v) ? a / k : 0, 0);
    const A = q(-a, k), Bv = q(b, k);
    return { q: `Solve for ${m('\\vec{x}')}: ${m(`${k}\\vec{x}${vecTerm(a, '\\vec{u}')} = ${b === 1 ? '' : b === -1 ? '-' : b}\\vec{v}`)}`, a: m(`\\vec{x} = ${A.tex()}\\vec{u} ${Bv.v < 0 ? '-' : '+'} ${Bv.abs().tex()}\\vec{v}`.replace(/(^|= |[+-] )1\\vec/g, '$1\\vec')), s: [D(`${k}\\vec{x} = ${combo(-a, b)}`), D(`\\vec{x} = ${A.tex()}\\vec{u} ${Bv.v < 0 ? '-' : '+'} ${Bv.abs().tex()}\\vec{v}`.replace(/(^|= |[+-] )1\\vec/g, '$1\\vec').replace('= -1\\vec', '= -\\vec'))], c: nums(['Coefficient of u', 'Coefficient of v'], [A, Bv]) }; });
add('6.3', 'h',
  r => { const k = r.pick([2, 3, 4]), a = r.nz(-4, 4), b = r.nz(-4, 4), right = 'They are collinear (parallel).';
    return { q: `${m(`\\vec{a} = ${combo(a, b)}`)} and ${m(`\\vec{b} = ${combo(k * a, k * b)}`)}. Are ${m('\\vec{a}')} and ${m('\\vec{b}')} collinear? Explain.`, a: right + ` ${m(`\\vec{b} = ${k}\\vec{a}`)}`, s: [D(`\\vec{b} = ${k}(${combo(a, b)})`), D(`= ${k}\\vec{a}`), 'One is a scalar multiple of the other, so they are collinear.'], c: mc(r, right, ['They are perpendicular.', 'They are neither parallel nor perpendicular.', 'They are equal.']) }; },
  r => { const k = r.pick([2, 3, 4]), right = `\\overrightarrow{AM} = \\frac{1}{2}\\vec{u} + \\frac{1}{2}\\vec{v}`;
    return { q: `In triangle ${m('ABC')}, ${m('\\overrightarrow{AB} = \\vec{u}')} and ${m('\\overrightarrow{AC} = \\vec{v}')}. ${m('M')} is the midpoint of ${m('BC')}. Write ${m('\\overrightarrow{AM}')} in terms of ${m('\\vec{u}')} and ${m('\\vec{v}')}.`, a: m(right), s: [D('\\overrightarrow{BC} = \\vec{v} - \\vec{u}'), D('\\overrightarrow{AM} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{BC}'), D('= \\vec{u} + \\frac{1}{2}(\\vec{v} - \\vec{u})'), D('= \\frac{1}{2}\\vec{u} + \\frac{1}{2}\\vec{v}')], c: mc(r, right, ['\\overrightarrow{AM} = \\vec{u} + \\vec{v}', '\\overrightarrow{AM} = \\frac{1}{2}\\vec{v} - \\frac{1}{2}\\vec{u}', '\\overrightarrow{AM} = \\vec{v} - \\frac{1}{2}\\vec{u}']) }; });

/* ---------- 6.4 Applications of Vector Addition ---------- */
add('6.4', 'e',
  r => { const a = r.i(10, 60), b = r.i(10, 60), R = Math.hypot(a, b), th = Math.atan(b / a) * 180 / Math.PI;
    return { q: `Forces of ${a} N east and ${b} N north act on an object. Find the resultant force (magnitude and direction from east), to one decimal place.`, a: m(`${f1(R)}\\text{ N},\\ ${f1(th)}^{\\circ}\\text{ north of east}`), s: [D(`R = \\sqrt{${a}^{2} + ${b}^{2}}`), D(`\\approx ${f1(R)}\\text{ N}`), D(`\\tan\\theta = \\frac{${b}}{${a}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: numsT(['Magnitude (N)', 'Angle (°)'], [R, th]) }; },
  r => { const a = r.i(10, 60), b = r.i(10, 60), R = Math.hypot(a, b);
    return { q: `Forces of ${a} N and ${b} N act at right angles. What is the magnitude of the equilibrant, to one decimal place?`, a: m(`\\approx ${f1(R)}\\text{ N}`), s: [D(`|\\vec{R}| = \\sqrt{${a}^{2} + ${b}^{2}}`), D(`\\approx ${f1(R)}\\text{ N}`), 'The equilibrant has the same magnitude as the resultant and the opposite direction.'], c: num(R, 0.06) }; });
add('6.4', 'm',
  r => { const v = r.i(3, 8), c = r.i(1, v - 1), w = r.i(100, 400), th = Math.asin(c / v) * 180 / Math.PI, gs = Math.sqrt(v * v - c * c), t = w / gs;
    return { q: `A boat can travel ${v} m/s in still water. A river ${w} m wide flows at ${c} m/s. At what angle upstream must the boat head to land directly across, and how long does the crossing take? One decimal place.`, a: m(`${f1(th)}^{\\circ},\\ ${f1(t)}\\text{ s}`), s: [D(`\\sin\\theta = \\frac{${c}}{${v}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`), D(`\\text{speed across} = \\sqrt{${v}^{2} - ${c}^{2}}`), D(`\\approx ${fx(gs, 2)}`), D(`t = \\frac{${w}}{${fx(gs, 2)}}`), D(`\\approx ${f1(t)}\\text{ s}`)], c: numsT(['Angle (°)', 'Time (s)'], [th, t]) }; },
  r => { const a = r.i(20, 80), b = r.i(20, 80), ang = r.pick([30, 45, 60, 90, 120]), R = Math.sqrt(a * a + b * b + 2 * a * b * cosD(ang));
    return { q: `Two forces of ${a} N and ${b} N act on an object with an angle of ${ang}° between them. Find the magnitude of the resultant, to one decimal place.`, a: m(`\\approx ${f1(R)}\\text{ N}`), s: [`The angle opposite the resultant in the parallelogram is ${180 - ang}°.`, D(`R^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${180 - ang}^{\\circ}`), D(`R \\approx ${f1(R)}\\text{ N}`)], c: num(R, 0.06) }; });
add('6.4', 'h',
  r => { const v = r.pick([300, 400, 500]), w = r.pick([40, 50, 60]), hd = 0, wb = 90 + 0, gx = w, gy = v, gs = Math.hypot(gx, gy), tr = Math.atan(gx / gy) * 180 / Math.PI;
    return { q: `A plane heads due north at an airspeed of ${v} km/h. A wind blows from the west at ${w} km/h. Find the ground speed and the true bearing of the plane's track (one decimal place).`, a: m(`${f1(gs)}\\text{ km/h},\\ ${f1(tr)}^{\\circ}`), s: ['A wind from the west blows toward the east.', D(`|\\vec{g}| = \\sqrt{${v}^{2} + ${w}^{2}}`), D(`\\approx ${f1(gs)}\\text{ km/h}`), D(`\\tan\\theta = \\frac{${w}}{${v}}`), D(`\\theta \\approx ${f1(tr)}^{\\circ}`), `Track bearing: ${m(`${f1(tr)}^{\\circ}`)}.`], c: numsT(['Ground speed (km/h)', 'Bearing (°)'], [gs, tr]) }; },
  r => { const W = r.i(100, 500), th = r.pick([20, 30, 40, 50]), T0 = W / (2 * sinD(th));
    return { q: `A ${W} N sign hangs from two cables, each making an angle of ${th}° with the horizontal. Find the tension in each cable (one decimal place).`, a: m(`\\approx ${f1(T0)}\\text{ N}`), s: ['The vertical components of the two tensions balance the weight:', D(`2T\\sin ${th}^{\\circ} = ${W}`), D(`T = \\frac{${W}}{2\\sin ${th}^{\\circ}}`), D(`\\approx ${f1(T0)}\\text{ N}`)], c: num(T0, 0.06) }; });

/* ---------- 6.6 Resolution of Vectors into Components ---------- */
add('6.6', 'e',
  r => { const F = r.i(50, 400), th = r.i(10, 80), h = F * cosD(th), v = F * sinD(th);
    return { q: `A force of ${F} N acts at ${th}° above the horizontal. Find its horizontal and vertical components (one decimal place).`, a: m(`${f1(h)}\\text{ N},\\ ${f1(v)}\\text{ N}`), s: [D(`F_{x} = ${F}\\cos ${th}^{\\circ}`), D(`\\approx ${f1(h)}\\text{ N}`), D(`F_{y} = ${F}\\sin ${th}^{\\circ}`), D(`\\approx ${f1(v)}\\text{ N}`)], c: numsT(['Horizontal (N)', 'Vertical (N)'], [h, v]) }; },
  r => { const a = r.i(5, 60), b = r.i(5, 60), R = Math.hypot(a, b), th = Math.atan(b / a) * 180 / Math.PI;
    return { q: `A vector has horizontal component ${a} and vertical component ${b}. Find its magnitude and its angle with the horizontal (one decimal place).`, a: m(`${f1(R)},\\ ${f1(th)}^{\\circ}`), s: [D(`|\\vec{v}| = \\sqrt{${a}^{2} + ${b}^{2}}`), D(`\\approx ${f1(R)}`), D(`\\theta = \\tan^{-1}\\frac{${b}}{${a}}`), D(`\\approx ${f1(th)}^{\\circ}`)], c: numsT(['Magnitude', 'Angle (°)'], [R, th]) }; });
add('6.6', 'm',
  r => { const s = r.i(100, 600), b = r.pick([30, 120, 210, 250, 300, 330]), N = s * cosD(b), E = s * sinD(b);
    return { q: `A plane flies at ${s} km/h on a bearing of ${m(brg(b))}. Find the north and east components of its velocity (one decimal place; negative means south or west).`, a: m(`N \\approx ${f1(N)},\\ E \\approx ${f1(E)}`), s: [D(`N = ${s}\\cos ${b}^{\\circ}`), D(`\\approx ${f1(N)}`), D(`E = ${s}\\sin ${b}^{\\circ}`), D(`\\approx ${f1(E)}`)], c: numsT(['North (km/h)', 'East (km/h)'], [N, E]) }; },
  r => { const W = r.i(100, 600), th = r.i(10, 40), par = W * sinD(th), per = W * cosD(th);
    return { q: `A ${W} N box rests on a ramp inclined at ${th}°. Resolve the weight into components parallel and perpendicular to the ramp (one decimal place).`, a: m(`${f1(par)}\\text{ N},\\ ${f1(per)}\\text{ N}`), s: [D(`\\text{parallel} = ${W}\\sin ${th}^{\\circ}`), D(`\\approx ${f1(par)}\\text{ N}`), D(`\\text{perpendicular} = ${W}\\cos ${th}^{\\circ}`), D(`\\approx ${f1(per)}\\text{ N}`)], c: numsT(['Parallel (N)', 'Perpendicular (N)'], [par, per]) }; });
add('6.6', 'h',
  r => { const F = r.i(100, 300), th = r.i(20, 60), d = r.i(5, 50), W = F * cosD(th) * d;
    return { q: `A sled is pulled ${d} m along level ground by a force of ${F} N at ${th}° above the horizontal. How much work is done by the horizontal component? Round to one decimal place.`, a: m(`\\approx ${f1(W)}\\text{ J}`), s: [D(`F_{x} = ${F}\\cos ${th}^{\\circ}`), D(`\\approx ${f1(F * cosD(th))}\\text{ N}`), D(`W = F_{x}d`), D(`\\approx ${f1(W)}\\text{ J}`)], c: num(W, 1) }; },
  r => { const [a, b] = [r.i(20, 100), r.i(20, 100)], [t1, t2] = [r.i(10, 60), r.i(100, 170)], X = a * cosD(t1) + b * cosD(t2), Y = a * sinD(t1) + b * sinD(t2), R = Math.hypot(X, Y), ang = Math.atan2(Y, X) * 180 / Math.PI;
    return { q: `Two forces act on a point: ${a} N at ${t1}° and ${b} N at ${t2}° (both measured counterclockwise from east). Use components to find the resultant magnitude and direction (one decimal place).`, a: m(`${f1(R)}\\text{ N},\\ ${f1(ang)}^{\\circ}`), s: [D(`R_{x} = ${a}\\cos ${t1}^{\\circ} + ${b}\\cos ${t2}^{\\circ}`), D(`\\approx ${f1(X)}`), D(`R_{y} = ${a}\\sin ${t1}^{\\circ} + ${b}\\sin ${t2}^{\\circ}`), D(`\\approx ${f1(Y)}`), D(`|\\vec{R}| \\approx ${f1(R)}`), D(`\\theta \\approx ${f1(ang)}^{\\circ}`)], c: numsT(['Magnitude (N)', 'Direction (°)'], [R, ang], 0.2) }; });

/* ---------- 7.1 Cartesian Vectors ---------- */
add('7.1', 'e',
  r => { const u = [r.i(-9, 9), r.i(-9, 9)], v = [r.i(-9, 9), r.i(-9, 9)], d = subv(u, v);
    return { q: `Given ${m(`${VN('u')} = ${VT(u)}`)} and ${m(`${VN('v')} = ${VT(v)}`)}, find ${m(`${VN('u')} - ${VN('v')}`)}.`, a: m(VT(d)), s: [D(`${VT(u)} - ${VT(v)} = [${u[0]} - ${P(v[0])}, ${u[1]} - ${P(v[1])}]`), D(`= ${VT(d)}`)], c: nums(['x', 'y'], d) }; },
  r => { const k = r.nz(-5, 5), v = [r.i(-9, 9), r.i(-9, 9)];
    return { q: `Given ${m(`${VN('v')} = ${VT(v)}`)}, find ${m(`${k}${VN('v')}`)}.`, a: m(VT(sv(k, v))), s: [D(`${k}${VT(v)} = ${VT(sv(k, v))}`)], c: nums(['x', 'y'], sv(k, v)) }; });
add('7.1', 'm',
  r => { const [a, b] = r.pick([[3, 4], [5, 12], [6, 8], [8, 15]]).map(x => x * r.pick([1, -1])), M0 = Math.hypot(a, b), k = r.pick([2, 3, 10]), w = [a * k / M0, b * k / M0];
    return { q: `Find a vector of magnitude ${k} in the same direction as ${m(`${VN('v')} = ${VT([a, b])}`)}.`, a: m(VT(w.map(x => Q.of(H.fracOf(x))))), s: [D(`|${VN('v')}| = ${M0}`), D(`${k}\\cdot\\frac{1}{${M0}}${VT([a, b])} = ${VT(w.map(x => Q.of(H.fracOf(x))))}`)], c: nums(['x', 'y'], w.map(x => H.fracOf(x))) }; },
  r => { const A = [r.i(-9, 9), r.i(-9, 9)], Bp = [r.i(-9, 9), r.i(-9, 9)], Mp = [A[0] + Bp[0], A[1] + Bp[1]].map(x => q(x, 2));
    return { q: `Find the midpoint of ${m(`A(${A.join(', ')})`)} and ${m(`B(${Bp.join(', ')})`)} using ${m('\\overrightarrow{OM} = \\frac{1}{2}(\\overrightarrow{OA} + \\overrightarrow{OB})')}.`, a: m(`M\\left(${Mp.map(x => x.tex()).join(', ')}\\right)`), s: [D(`\\overrightarrow{OM} = \\frac{1}{2}(${VT(A)} + ${VT(Bp)})`), D(`= ${VT(Mp)}`)], c: nums(['x', 'y'], Mp) }; });
add('7.1', 'h',
  r => { const u = [r.i(-6, 6), r.i(-6, 6)], v = [r.i(-6, 6), r.i(-6, 6)], [a, b] = [r.nz(-4, 4), r.nz(-4, 4)], w = addv(sv(a, u), sv(b, v)); if (u[0] * v[1] - u[1] * v[0] === 0) return null;
    return { q: `Given ${m(`${VN('u')} = ${VT(u)}`)} and ${m(`${VN('v')} = ${VT(v)}`)}, find scalars ${m('a')} and ${m('b')} so that ${m(`a${VN('u')} + b${VN('v')} = ${VT(w)}`)}.`, a: m(`a = ${a},\\ b = ${b}`), s: [D(`${u[0]}a + ${P(v[0])}b = ${w[0]}`), D(`${u[1]}a + ${P(v[1])}b = ${w[1]}`), 'Solve the system (elimination):', D(`a = ${a}`), D(`b = ${b}`)], c: nums(['a', 'b'], [a, b]) }; },
  r => { const F = r.i(100, 900), th = r.i(10, 170), v = [F * cosD(th), F * sinD(th)];
    return { q: `Write a velocity of ${F} km/h at ${th}° counterclockwise from the positive x-axis as a Cartesian vector. Round to one decimal place.`, a: m(`[${f1(v[0])}, ${f1(v[1])}]`), s: [D(`[${F}\\cos ${th}^{\\circ}, ${F}\\sin ${th}^{\\circ}]`), D(`\\approx [${f1(v[0])}, ${f1(v[1])}]`)], c: numsT(['x', 'y'], v) }; });

/* ---------- 7.2 Dot Product ---------- */
add('7.2', 'e',
  r => { const a = r.i(2, 12), b = r.i(2, 12), th = r.pick([0, 60, 90, 120, 180]), v = a * b * Math.round(cosD(th) * 2) / 2;
    return { q: `Calculate ${m('\\vec{a} \\cdot \\vec{b}')} if ${m(`|\\vec{a}| = ${a}`)}, ${m(`|\\vec{b}| = ${b}`)} and the angle between them is ${m(`${th}^{\\circ}`)}.`, a: m(String(v)), s: [D(`\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\theta`), D(`= ${a}(${b})\\cos ${th}^{\\circ}`), D(`= ${v}`)], c: num(v) }; },
  r => { const a = [r.i(-6, 6), r.i(-6, 6)], b = [r.i(-6, 6), r.i(-6, 6)], d = dot(a, b), ans = d === 0 ? 'Yes' : 'No';
    return { q: `Are ${m(`\\vec{a} = ${VT(a)}`)} and ${m(`\\vec{b} = ${VT(b)}`)} perpendicular?`, a: `${ans} (${m(`\\vec{a} \\cdot \\vec{b} = ${d}`)})`, s: [D(`\\vec{a} \\cdot \\vec{b} = ${a[0]}(${b[0]}) + ${P(a[1])}(${b[1]})`), D(`= ${d}`), d === 0 ? 'The dot product is 0, so they are perpendicular.' : 'The dot product is not 0, so they are not perpendicular.'], c: num(d) }; });
add('7.2', 'm',
  r => { const a = [r.i(-6, 6), r.i(-6, 6)], b = [r.i(-6, 6), r.i(-6, 6)]; if (!mag(a) || !mag(b)) return null; const th = Math.acos(dot(a, b) / (mag(a) * mag(b))) * 180 / Math.PI;
    return { q: `Find the angle between ${m(`\\vec{a} = ${VT(a)}`)} and ${m(`\\vec{b} = ${VT(b)}`)}, to the nearest tenth of a degree.`, a: m(`\\approx ${f1(th)}^{\\circ}`), s: [D(`\\cos\\theta = \\frac{${dot(a, b)}}{\\sqrt{${dot(a, a)}}\\sqrt{${dot(b, b)}}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: num(th, 0.06) }; },
  r => { const a = [r.i(-5, 5), r.i(-5, 5)], b = [r.i(-5, 5), r.i(-5, 5)], c = [r.i(-5, 5), r.i(-5, 5)], v = dot(a, addv(b, c));
    return { q: `For ${m(`\\vec{a} = ${VT(a)}`)}, ${m(`\\vec{b} = ${VT(b)}`)} and ${m(`\\vec{c} = ${VT(c)}`)}, evaluate ${m('\\vec{a} \\cdot (\\vec{b} + \\vec{c})')}.`, a: m(String(v)), s: [D(`\\vec{b} + \\vec{c} = ${VT(addv(b, c))}`), D(`\\vec{a} \\cdot (\\vec{b} + \\vec{c}) = ${a[0]}(${b[0] + c[0]}) + ${P(a[1])}(${b[1] + c[1]})`), D(`= ${v}`)], c: num(v) }; });
add('7.2', 'h',
  r => { const a = [r.nz(-6, 6), r.nz(-6, 6)], b = [r.i(-6, 6), r.i(-6, 6)]; if (!mag(b)) return null; const sp = q(dot(a, b), 1).div(dot(b, b)), pr = b.map(x => sp.mul(x));
    return { q: `Find the vector projection of ${m(`\\vec{a} = ${VT(a)}`)} onto ${m(`\\vec{b} = ${VT(b)}`)}.`, a: m(VT(pr)), s: [D(`\\text{proj}_{\\vec{b}}\\vec{a} = \\left(\\frac{\\vec{a} \\cdot \\vec{b}}{\\vec{b} \\cdot \\vec{b}}\\right)\\vec{b}`), D(`= \\frac{${dot(a, b)}}{${dot(b, b)}}${VT(b)}`), D(`= ${VT(pr)}`)], c: nums(['x', 'y'], pr) }; },
  r => { const a = [r.i(-5, 5), r.i(-5, 5), r.i(-5, 5)], b = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], th = Math.acos(dot(a, b) / (mag(a) * mag(b) || 1)) * 180 / Math.PI; if (!mag(a)) return null;
    return { q: `Find the angle between ${m(`\\vec{a} = ${VT(a)}`)} and ${m(`\\vec{b} = ${VT(b)}`)}, to the nearest tenth of a degree.`, a: m(`\\approx ${f1(th)}^{\\circ}`), s: [D(`\\cos\\theta = \\frac{${dot(a, b)}}{\\sqrt{${dot(a, a)}}\\sqrt{${dot(b, b)}}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: num(th, 0.06) }; });

/* ---------- 7.5 Vectors in Three-Space ---------- */
add('7.5', 'e',
  r => { const a = v3(r), b = v3(r), k = r.nz(-3, 3), w = addv(sv(k, a), b);
    return { q: `Given ${m(`${VN('u')} = ${VT(a)}`)} and ${m(`${VN('v')} = ${VT(b)}`)}, find ${m(`${k === 1 ? '' : k === -1 ? '-' : k}${VN('u')} + ${VN('v')}`)}.`, a: m(VT(w)), s: [D(`${k}${VT(a)} + ${VT(b)}`), D(`= ${VT(sv(k, a))} + ${VT(b)}`), D(`= ${VT(w)}`)], c: nums(['x', 'y', 'z'], w) }; },
  r => { const v = nz3(r), tex = `${v[0]}\\vec{i}${vecTerm(v[1], '\\vec{j}')}${vecTerm(v[2], '\\vec{k}')}`.replace(/^1\\vec/, '\\vec').replace(/^-1\\vec/, '-\\vec').replace(/^0\\vec\{i\} \+ /, '').replace(/^0\\vec\{i\} - /, '-');
    return { q: `Write ${m(`${VT(v)}`)} in terms of ${m('\\vec{i}')}, ${m('\\vec{j}')} and ${m('\\vec{k}')}.`, a: m(tex), s: [D(`${VT(v)} = ${tex}`)], c: nums(['i', 'j', 'k'], v) }; });
add('7.5', 'm',
  r => { const A = v3(r), Bp = v3(r), Mp = addv(A, Bp).map(x => q(x, 2));
    return { q: `Find the midpoint of ${m(`A(${A.join(', ')})`)} and ${m(`B(${Bp.join(', ')})`)}.`, a: m(`\\left(${Mp.map(x => x.tex()).join(', ')}\\right)`), s: [D(`M = \\left(\\frac{${A[0]} + ${P(Bp[0])}}{2}, \\frac{${A[1]} + ${P(Bp[1])}}{2}, \\frac{${A[2]} + ${P(Bp[2])}}{2}\\right)`), D(`= \\left(${Mp.map(x => x.tex()).join(', ')}\\right)`)], c: nums(['x', 'y', 'z'], Mp) }; },
  r => { const v = nz3(r), s = dot(v, v);
    return { q: `Find a unit vector in the direction of ${m(`${VN('v')} = ${VT(v)}`)}.`, a: m(`\\frac{1}{${sqrtT(s)}}${VT(v)}`), s: [D(`|${VN('v')}| = \\sqrt{${s}}`), ...(sqrtT(s) === `\\sqrt{${s}}` ? [] : [D(`= ${sqrtT(s)}`)]), D(`\\hat{v} = \\frac{1}{${sqrtT(s)}}${VT(v)}`)], c: numsT(['x', 'y', 'z'], v.map(x => x / Math.sqrt(s)), 0.002) }; });
add('7.5', 'h',
  r => { const a = v3(r), b = v3(r), k = r.pick([2, 3, -2]), c = addv(a, sv(k, b)); if (b.every(x => x === 0)) return null;
    return { q: `Given ${m(`\\vec{a} = ${VT(a)}`)}, ${m(`\\vec{b} = ${VT(b)}`)} and ${m(`\\vec{c} = ${VT(c)}`)}, find the scalar ${m('k')} so that ${m('\\vec{c} = \\vec{a} + k\\vec{b}')}.`, a: m(`k = ${k}`), s: [D(`${VT(c)} - ${VT(a)} = k${VT(b)}`), D(`${VT(subv(c, a))} = k${VT(b)}`), D(`k = ${k}`)], c: num(k) }; },
  r => { const A = v3(r), d = nz3(r), Bp = addv(A, sv(3, d)), P1 = addv(A, d), P2 = addv(A, sv(2, d));
    return { q: `Find the two points that divide the segment from ${m(`A(${A.join(', ')})`)} to ${m(`B(${Bp.join(', ')})`)} into three equal parts.`, a: m(`(${P1.join(', ')}),\\ (${P2.join(', ')})`), s: [D(`\\overrightarrow{AB} = ${VT(sv(3, d))}`), D(`\\frac{1}{3}\\overrightarrow{AB} = ${VT(d)}`), D(`P_{1} = (${P1.join(', ')})`), D(`P_{2} = (${P2.join(', ')})`)], c: nums(['First x', 'First y', 'First z'], P1) }; });

/* ---------- 7.6 The Cross Product ---------- */
add('7.6', 'e',
  r => { const a = v3(r), b = v3(r), c = cross(a, b), d = dot(c, a);
    return { q: `Given ${m(`\\vec{a} \\times \\vec{b} = ${VT(c)}`)}, find ${m('(\\vec{a} \\times \\vec{b}) \\cdot \\vec{a}')} where ${m(`\\vec{a} = ${VT(a)}`)}.`, a: m('0'), s: [D(`${VT(c)} \\cdot ${VT(a)} = ${d}`), 'The cross product is perpendicular to both vectors, so this is always 0.'], c: num(d) }; },
  r => { const a = r.i(2, 12), b = r.i(2, 12), th = r.pick([30, 90, 150]), v = a * b * Math.round(sinD(th) * 2) / 2;
    return { q: `Determine ${m('|\\vec{u} \\times \\vec{v}|')} if ${m(`|\\vec{u}| = ${a}`)}, ${m(`|\\vec{v}| = ${b}`)} and ${m(`\\theta = ${th}^{\\circ}`)}.`, a: m(String(v)), s: [D('|\\vec{u} \\times \\vec{v}| = |\\vec{u}||\\vec{v}|\\sin\\theta'), D(`= ${a}(${b})\\sin ${th}^{\\circ}`), D(`= ${v}`)], c: num(v) }; });
add('7.6', 'm',
  r => { const a = v3(r), b = v3(r), c = cross(a, b), cb = cross(b, a);
    return { q: `For ${m(`\\vec{a} = ${VT(a)}`)} and ${m(`\\vec{b} = ${VT(b)}`)}, find ${m('\\vec{b} \\times \\vec{a}')}.`, a: m(VT(cb)), s: [D(`\\vec{b} \\times \\vec{a} = [${b[1]}(${a[2]}) - ${P(b[2])}(${a[1]}), ${b[2]}(${a[0]}) - ${P(b[0])}(${a[2]}), ${b[0]}(${a[1]}) - ${P(b[1])}(${a[0]})]`), D(`= ${VT(cb)}`)], c: nums(['x', 'y', 'z'], cb) }; },
  r => { const a = v3(r), b = v3(r), c = cross(a, b), A = mag(c) / 2;
    return { q: `Find the area of the triangle with sides ${m(`\\vec{a} = ${VT(a)}`)} and ${m(`\\vec{b} = ${VT(b)}`)} (tail to tail), to two decimal places.`, a: m(`\\approx ${fx(A, 2)}`), s: [D(`\\vec{a} \\times \\vec{b} = ${VT(c)}`), D(`|\\vec{a} \\times \\vec{b}| = \\sqrt{${dot(c, c)}}`), D(`A = \\frac{1}{2}\\sqrt{${dot(c, c)}}`), D(`\\approx ${fx(A, 2)}`)], c: num(A, 0.011) }; });
add('7.6', 'h',
  r => { const a = v3(r), b = v3(r), c = cross(a, b); if (c.every(x => x === 0)) return null; const M0 = Math.sqrt(dot(c, c)), u = c.map(x => x / M0);
    return { q: `Find the unit vector in the direction of ${m('\\vec{a} \\times \\vec{b}')} for ${m(`\\vec{a} = ${VT(a)}`)} and ${m(`\\vec{b} = ${VT(b)}`)}.`, a: m(`\\frac{1}{${sqrtT(dot(c, c))}}${VT(c)}`), s: [D(`\\vec{a} \\times \\vec{b} = ${VT(c)}`), D(`|\\vec{a} \\times \\vec{b}| = ${sqrtT(dot(c, c))}`), D(`\\frac{1}{${sqrtT(dot(c, c))}}${VT(c)}`), 'This vector is perpendicular to both.'], c: numsT(['x', 'y', 'z'], u, 0.002) }; },
  r => { const a = [r.i(-4, 4), r.i(-4, 4), 0], b = [r.i(-4, 4), r.i(-4, 4), 0], c = cross(a, b), A = Math.abs(c[2]);
    return { q: `Use the cross product to find the area of the parallelogram determined by ${m(`\\vec{a} = ${VT(a)}`)} and ${m(`\\vec{b} = ${VT(b)}`)}.`, a: m(String(A)), s: [D(`\\vec{a} \\times \\vec{b} = ${VT(c)}`), D(`|\\vec{a} \\times \\vec{b}| = ${A}`)], c: num(A) }; });

/* ---------- 7.7 Applications of the Dot and Cross Products ---------- */
add('7.7', 'e',
  r => { const F = r.i(10, 200), d = r.i(2, 30), th = r.pick([0, 30, 45, 60]), W = F * d * cosD(th);
    return { q: `A force of ${F} N moves an object ${d} m. The force makes an angle of ${th}° with the direction of motion. Find the work done, to one decimal place.`, a: m(`\\approx ${f1(W)}\\text{ J}`), s: [D(`W = |\\vec{F}||\\vec{s}|\\cos\\theta`), D(`= ${F}(${d})\\cos ${th}^{\\circ}`), D(`\\approx ${f1(W)}\\text{ J}`)], c: num(W, 0.06) }; },
  r => { const F = r.i(20, 150), rr = r.pick([15, 20, 25, 30, 40]), th = r.pick([30, 60, 90]), T0 = F * rr / 100 * sinD(th);
    return { q: `A force of ${F} N is applied to a wrench ${rr} cm from the bolt at ${th}° to the handle. Find the magnitude of the torque, to two decimal places.`, a: m(`\\approx ${fx(T0, 2)}\\text{ N·m}`), s: [D(`|\\vec{\\tau}| = |\\vec{r}||\\vec{F}|\\sin\\theta`), D(`= ${rr / 100}(${F})\\sin ${th}^{\\circ}`), D(`\\approx ${fx(T0, 2)}\\text{ N·m}`)], c: num(T0, 0.011) }; });
add('7.7', 'm',
  r => { const A = v3(r), Bp = v3(r), F = v3(r), s = subv(Bp, A), W = dot(F, s);
    return { q: `A force ${m(`\\vec{F} = ${VT(F)}`)} N moves an object from ${m(`A(${A.join(', ')})`)} to ${m(`B(${Bp.join(', ')})`)}, in metres. Find the work done.`, a: m(`${W}\\text{ J}`), s: [D(`\\vec{s} = \\overrightarrow{AB} = ${VT(s)}`), D(`W = \\vec{F} \\cdot \\vec{s}`), D(`= ${W}\\text{ J}`)], c: num(W) }; },
  r => { const a = v3(r), b = v3(r), c = v3(r), V = Math.abs(dot(a, cross(b, c)));
    return { q: `Find the volume of the parallelepiped determined by ${m(`\\vec{a} = ${VT(a)}`)}, ${m(`\\vec{b} = ${VT(b)}`)} and ${m(`\\vec{c} = ${VT(c)}`)}.`, a: m(String(V)), s: [D(`\\vec{b} \\times \\vec{c} = ${VT(cross(b, c))}`), D(`\\vec{a} \\cdot (\\vec{b} \\times \\vec{c}) = ${dot(a, cross(b, c))}`), D(`V = ${V}`)], c: num(V) }; });
add('7.7', 'h',
  r => { const a = v3(r), b = v3(r), k = r.nz(-3, 3), l = r.nz(-3, 3), c = addv(sv(k, a), sv(l, b)), T0 = dot(a, cross(b, c));
    return { q: `Are ${m(VT(a))}, ${m(VT(b))} and ${m(VT(c))} coplanar? Use the triple scalar product.`, a: 'Yes (triple scalar product 0)', s: [D(`${VT(b)} \\times ${VT(c)} = ${VT(cross(b, c))}`), D(`${VT(a)} \\cdot ${VT(cross(b, c))} = ${T0}`), 'The triple scalar product is 0, so the vectors are coplanar.'], c: mc(r, 'Yes (triple scalar product 0)', ['No (triple scalar product not 0)']) }; },
  r => { const A = v3(r), Bp = v3(r), Cp = v3(r), Dp = v3(r), V = Math.abs(dot(subv(Bp, A), cross(subv(Cp, A), subv(Dp, A)))) / 6;
    return { q: `Find the volume of the tetrahedron with vertices ${m(`A(${A.join(', ')})`)}, ${m(`B(${Bp.join(', ')})`)}, ${m(`C(${Cp.join(', ')})`)} and ${m(`D(${Dp.join(', ')})`)}, using ${m('V = \\frac{1}{6}|\\overrightarrow{AB} \\cdot (\\overrightarrow{AC} \\times \\overrightarrow{AD})|')}. Round to two decimal places.`, a: m(`\\approx ${fx(V, 2)}`), s: [D(`\\overrightarrow{AB} = ${VT(subv(Bp, A))}`), D(`\\overrightarrow{AC} = ${VT(subv(Cp, A))}`), D(`\\overrightarrow{AD} = ${VT(subv(Dp, A))}`), D(`\\overrightarrow{AC} \\times \\overrightarrow{AD} = ${VT(cross(subv(Cp, A), subv(Dp, A)))}`), D(`V = \\frac{1}{6}|${dot(subv(Bp, A), cross(subv(Cp, A), subv(Dp, A)))}|`), D(`\\approx ${fx(V, 2)}`)], c: num(V, 0.011) }; });

/* ---------- 8.1 Equations of Lines ---------- */
add('8.1', 'e',
  r => { const p = v3(r), d = nz3(r), t = r.nz(-3, 3), pt = addv(p, sv(t, d));
    return { q: `For the line ${m(`[x, y, z] = ${VT(p)} + t${VT(d)}`)}, find the point where ${m(`t = ${t}`)}.`, a: m(`(${pt.join(', ')})`), s: [D(`${VT(p)} + ${P(t)}${VT(d)}`), D(`= (${pt.join(', ')})`)], c: nums(['x', 'y', 'z'], pt) }; },
  r => { const p = v3(r), d = nz3(r);
    return { q: `State a point on the line and a direction vector: ${m(`[x, y, z] = ${VT(p)} + t${VT(d)}`)}.`, a: m(`(${p.join(', ')}),\\ ${VT(d)}`), s: [`The position vector gives a point: ${m(`(${p.join(', ')})`)}.`, `The direction vector is ${m(VT(d))}.`], c: nums(['Direction x', 'Direction y', 'Direction z'], d) }; });
add('8.1', 'm',
  r => { const A = [r.i(-6, 6), r.i(-6, 6)], Bp = [r.i(-6, 6), r.i(-6, 6)], d = subv(Bp, A); if (d.every(x => x === 0)) return null;
    return { q: `Write the vector and parametric equations of the line through ${m(`A(${A.join(', ')})`)} and ${m(`B(${Bp.join(', ')})`)}.`, a: m(`[x, y] = ${VT(A)} + t${VT(d)}`), s: [D(`\\overrightarrow{AB} = ${VT(d)}`), D(`[x, y] = ${VT(A)} + t${VT(d)}`), D(`x = ${PT([d[0], A[0]], 't')},\\ y = ${PT([d[1], A[1]], 't')}`)], c: nums(['Direction x', 'Direction y'], d) }; },
  r => { const p = [r.i(-6, 6), r.i(-6, 6)], d = [r.nz(-5, 5), r.nz(-5, 5)], A = d[1], B0 = -d[0], C0 = -(A * p[0] + B0 * p[1]);
    return { q: `Write the scalar (Cartesian) equation of the line ${m(`[x, y] = ${VT(p)} + t${VT(d)}`)}.`, a: m(`${pl3([A, B0])}${sg(C0)} = 0`), s: [`A normal vector is ${m(`\\vec{n} = ${VT([A, B0])}`)} (it is perpendicular to the direction).`, D(`${pl3([A, B0])} + C = 0`), D(`${A}(${p[0]})${sg(B0)}(${p[1]}) + C = 0`), D(`C = ${C0}`)], c: nums(['A', 'B', 'C'], [A, B0, C0]) }; });
add('8.1', 'h',
  r => { const p = v3(r), d = nz3(r), t = r.nz(-3, 3), on = r.i(0, 1), pt = addv(p, sv(t, d)); if (!on) pt[r.i(0, 2)] += r.pick([1, -1]); const ans = on ? 'Yes' : 'No';
    return { q: `Does the point ${m(`(${pt.join(', ')})`)} lie on the line ${m(`[x, y, z] = ${VT(p)} + t${VT(d)}`)}?`, a: ans, s: ['Solve for ' + m('t') + ' in each component:', ...[0, 1, 2].flatMap(i => (d[i] === 0 ? [D(`${pt[i]} = ${p[i]}`)] : [D(`${pt[i]} = ${p[i]}${sg(d[i]).replace(/ (\d+)$/, (s0, n0) => ' ' + (n0 === '1' ? '' : n0))}t`), D(`t = ${q(pt[i] - p[i], d[i]).tex()}`)])), on ? `The same ${m('t')} works in every component, so the point is on the line.` : `The values do not agree, so the point is not on the line.`], c: mc(r, ans, [on ? 'No' : 'Yes']) }; },
  r => { const p1 = v3(r), d = nz3(r), k = r.pick([2, -1, 3, -2]), p2 = v3(r), d2v = sv(k, d), par = 'parallel';
    return { q: `Are the lines ${m(`[x, y, z] = ${VT(p1)} + s${VT(d)}`)} and ${m(`[x, y, z] = ${VT(p2)} + t${VT(d2v)}`)} parallel? Explain.`, a: `Yes, the direction vectors are scalar multiples (${m(`${VT(d2v)} = ${k}${VT(d)}`)})`, s: [D(`${VT(d2v)} = ${k}${VT(d)}`), 'The direction vectors are scalar multiples, so the lines are parallel (or coincident).'], c: mc(r, 'Yes', ['No']) }; });

/* ---------- 8.2 Equations of Planes ---------- */
add('8.2', 'e',
  r => { const n = nz3(r), P0 = v3(r), Dc = -dot(n, P0);
    return { q: `Find the scalar equation of the plane with normal ${m(`\\vec{n} = ${VT(n)}`)} through ${m(`P(${P0.join(', ')})`)}.`, a: m(`${pl3(n)}${sg(Dc)} = 0`), s: [D(`${pl3(n)} + D = 0`), D(`${n[0]}(${P0[0]}) + ${P(n[1])}(${P0[1]}) + ${P(n[2])}(${P0[2]}) + D = 0`), D(`D = ${Dc}`)], c: num(Dc) }; },
  r => { const n = nz3(r), Dc = r.i(-9, 9), P0 = v3(r), val = dot(n, P0) + Dc, ans = val === 0 ? 'Yes' : 'No';
    return { q: `Does ${m(`P(${P0.join(', ')})`)} lie on the plane ${m(`${pl3(n)}${sg(Dc)} = 0`)}?`, a: `${ans} (left side ${val})`, s: [D(`${n[0]}(${P0[0]}) + ${P(n[1])}(${P0[1]}) + ${P(n[2])}(${P0[2]})${sg(Dc)} = ${val}`), val === 0 ? 'The point satisfies the equation.' : 'The left side is not 0, so the point is not on the plane.'], c: num(val) }; });
add('8.2', 'm',
  r => { const n = nz3(r), d1 = v3(r), d2v = v3(r), c = cross(d1, d2v), P0 = v3(r); if (c.every(x => x === 0)) return null;
    return { q: `Write the vector equation of the plane through ${m(`P(${P0.join(', ')})`)} with direction vectors ${m(VT(d1))} and ${m(VT(d2v))}, and find a normal vector.`, a: m(`[x, y, z] = ${VT(P0)} + s${VT(d1)} + t${VT(d2v)};\\ \\vec{n} = ${VT(c)}`), s: [D(`[x, y, z] = ${VT(P0)} + s${VT(d1)} + t${VT(d2v)}`), D(`\\vec{n} = ${VT(d1)} \\times ${VT(d2v)}`), D(`= ${VT(c)}`)], c: nums(['n x', 'n y', 'n z'], c) }; },
  r => { const n1 = nz3(r), k = r.pick([2, -1, 3]), n2 = sv(k, n1), ans = 'parallel';
    return { q: `Are the planes with normals ${m(VT(n1))} and ${m(VT(n2))} parallel, perpendicular or neither?`, a: ans, s: [D(`${VT(n2)} = ${k}${VT(n1)}`), 'The normals are scalar multiples, so the planes are parallel (or coincident).'], c: mc(r, ans, ['perpendicular', 'neither']) }; });
add('8.2', 'h',
  r => { const n1 = nz3(r), n2 = nz3(r), d = dot(n1, n2), ans = d === 0 ? 'perpendicular' : n1.every((x, i) => x * n2[(i + 1) % 3] === n2[i] * n1[(i + 1) % 3]) ? 'parallel' : 'neither';
    return { q: `Planes have normals ${m(VT(n1))} and ${m(VT(n2))}. Are the planes parallel, perpendicular or neither?`, a: ans, s: [D(`${VT(n1)} \\cdot ${VT(n2)} = ${d}`), ans === 'perpendicular' ? 'The dot product is 0, so the planes are perpendicular.' : ans === 'parallel' ? 'The normals are scalar multiples, so the planes are parallel.' : 'The dot product is not 0 and the normals are not scalar multiples: neither.'], c: mc(r, ans, ['parallel', 'perpendicular', 'neither'].filter(o => o !== ans)) }; });

/* ---------- Applications 6.A, 7.A, 8.A ---------- */
add('6.A', 'e',
  r => { const v = r.i(3, 8), c = r.i(1, 5), R = Math.hypot(v, c), th = Math.atan(c / v) * 180 / Math.PI;
    return { q: `A swimmer heads straight across a river at ${v} km/h. The current flows at ${c} km/h. Find the swimmer's resultant speed and the angle downstream from straight across (one decimal place).`, a: m(`${f1(R)}\\text{ km/h},\\ ${f1(th)}^{\\circ}`), s: [D(`\\sqrt{${v}^{2} + ${c}^{2}} \\approx ${f1(R)}`), D(`\\tan\\theta = \\frac{${c}}{${v}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: numsT(['Speed (km/h)', 'Angle (°)'], [R, th]) }; },
  r => { const F = r.i(100, 500), th = r.i(20, 60), h = F * cosD(th), v = F * sinD(th);
    return { q: `A rope pulls a boat with a force of ${F} N at ${th}° to the dock. Find the components of the force along and perpendicular to the dock (one decimal place).`, a: m(`${f1(h)}\\text{ N},\\ ${f1(v)}\\text{ N}`), s: [D(`${F}\\cos ${th}^{\\circ} \\approx ${f1(h)}`), D(`${F}\\sin ${th}^{\\circ} \\approx ${f1(v)}`)], c: numsT(['Along (N)', 'Perpendicular (N)'], [h, v]) }; });
add('6.A', 'm',
  r => { const a = r.i(20, 80), b = r.i(20, 80), R = Math.hypot(a, b), th = Math.atan(b / a) * 180 / Math.PI;
    return { q: `Two tugboats pull a barge: one with ${a} kN east and one with ${b} kN south. Find the resultant force and its direction as a true bearing (one decimal place).`, a: m(`${f1(R)}\\text{ kN},\\ ${f1(90 + th)}^{\\circ}`), s: [D(`R = \\sqrt{${a}^{2} + ${b}^{2}}`), D(`\\approx ${f1(R)}\\text{ kN}`), D(`\\theta = \\tan^{-1}\\frac{${b}}{${a}}`), D(`\\approx ${f1(th)}^{\\circ}\\text{ south of east}`), D(`\\text{bearing} \\approx ${f1(90 + th)}^{\\circ}`)], c: numsT(['Force (kN)', 'Bearing (°)'], [R, 90 + th]) }; },
  r => { const W = r.i(200, 800), th = r.i(15, 40);
    return { q: `A ${W} N cart is on a ramp inclined at ${th}°. What force parallel to the ramp keeps it from rolling down (ignoring friction)? One decimal place.`, a: m(`\\approx ${f1(W * sinD(th))}\\text{ N}`), s: [D(`F = ${W}\\sin ${th}^{\\circ}`), D(`\\approx ${f1(W * sinD(th))}\\text{ N}`)], c: num(W * sinD(th), 0.06) }; });
add('6.A', 'h',
  r => { const v = r.pick([300, 400, 500]), w = r.pick([40, 60, 80]), ang = Math.asin(w / v) * 180 / Math.PI, gs = Math.sqrt(v * v - w * w);
    return { q: `A pilot wants to fly due north. The airspeed is ${v} km/h and the wind blows from the east at ${w} km/h. What heading should the pilot use, and what is the ground speed? One decimal place.`, a: m(`${f1(ang)}^{\\circ}\\text{ east of north},\\ ${f1(gs)}\\text{ km/h}`), s: ['The wind pushes west, so head east of north to cancel it:', D(`\\sin\\theta = \\frac{${w}}{${v}}`), D(`\\theta \\approx ${f1(ang)}^{\\circ}`), D(`\\text{ground speed} = \\sqrt{${v}^{2} - ${w}^{2}}`), D(`\\approx ${f1(gs)}\\text{ km/h}`)], c: numsT(['Heading angle (°)', 'Ground speed (km/h)'], [ang, gs]) }; },
  r => { const W = r.i(100, 400), [a, b] = r.pick([[30, 60], [45, 45], [40, 50], [35, 55]]), T1 = W * cosD(b) / sinD(a + b), T2 = W * cosD(a) / sinD(a + b);
    return { q: `A ${W} N weight hangs from two ropes making angles of ${a}° and ${b}° with the horizontal ceiling. Find the tension in each rope (one decimal place).`, a: m(`${f1(T1)}\\text{ N},\\ ${f1(T2)}\\text{ N}`), s: ['Horizontal components balance and vertical components support the weight:', D(`T_{1}\\cos ${a}^{\\circ} = T_{2}\\cos ${b}^{\\circ}`), D(`T_{1}\\sin ${a}^{\\circ} + T_{2}\\sin ${b}^{\\circ} = ${W}`), D(`T_{1} = \\frac{${W}\\cos ${b}^{\\circ}}{\\sin(${a}^{\\circ} + ${b}^{\\circ})}`), D(`\\approx ${f1(T1)}`), D(`T_{2} \\approx ${f1(T2)}`)], c: numsT(['T₁ (N)', 'T₂ (N)'], [T1, T2]) }; });
add('7.A', 'e',
  r => { const F = [r.i(1, 20), r.i(1, 20)], s = [r.i(1, 20), r.i(-10, 10)], W = dot(F, s);
    return { q: `A force ${m(`\\vec{F} = ${VT(F)}`)} N moves a crate along ${m(`\\vec{s} = ${VT(s)}`)} m. Find the work done.`, a: m(`${W}\\text{ J}`), s: [D(`W = ${F[0]}(${s[0]}) + ${F[1]}(${s[1]})`), D(`= ${W}\\text{ J}`)], c: num(W) }; },
  r => { const F1 = [r.i(-20, 20), r.i(-20, 20)], F2 = [r.i(-20, 20), r.i(-20, 20)], R = addv(F1, F2), E = sv(-1, R);
    return { q: `Forces ${m(`${VT(F1)}`)} N and ${m(`${VT(F2)}`)} N act on an object. Find the equilibrant.`, a: m(VT(E)), s: [D(`\\vec{R} = ${VT(R)}`), D(`\\vec{E} = -\\vec{R}`), D(`= ${VT(E)}`)], c: nums(['x', 'y'], E) }; });
add('7.A', 'm',
  r => { const F = r.i(20, 120), rr = r.i(20, 40), th = r.i(30, 90), T0 = rr / 100 * F * sinD(th);
    return { q: `A cyclist pushes a pedal ${rr} cm from the axle with a force of ${F} N at ${th}° to the crank. Find the torque, to two decimal places.`, a: m(`\\approx ${fx(T0, 2)}\\text{ N·m}`), s: [D(`\\tau = ${rr / 100}(${F})\\sin ${th}^{\\circ}`), D(`\\approx ${fx(T0, 2)}\\text{ N·m}`)], c: num(T0, 0.011) }; },
  r => { const A = v3(r), Bp = v3(r), Cp = v3(r), c = cross(subv(Bp, A), subv(Cp, A)), Ar = mag(c) / 2; if (Ar === 0) return null;
    return { q: `A triangular garden has corners ${m(`A(${A.join(', ')})`)}, ${m(`B(${Bp.join(', ')})`)} and ${m(`C(${Cp.join(', ')})`)} (metres). Find its area to two decimal places.`, a: m(`\\approx ${fx(Ar, 2)}\\text{ m}^{2}`), s: [D(`\\overrightarrow{AB} \\times \\overrightarrow{AC} = ${VT(c)}`), D(`A = \\frac{1}{2}\\sqrt{${dot(c, c)}}`), D(`\\approx ${fx(Ar, 2)}\\text{ m}^{2}`)], c: num(Ar, 0.011) }; });
add('7.A', 'h',
  r => { const F = [r.i(-10, 10), r.i(-10, 10), r.i(-10, 10)], s = nz3(r), sp = dot(F, s) / mag(s);
    return { q: `A force ${m(`\\vec{F} = ${VT(F)}`)} N acts on an object moving in the direction ${m(`\\vec{d} = ${VT(s)}`)}. Find the component of the force in the direction of motion (scalar projection), to two decimal places.`, a: m(`\\approx ${fx(sp, 2)}\\text{ N}`), s: [D(`\\frac{\\vec{F} \\cdot \\vec{d}}{|\\vec{d}|} = \\frac{${dot(F, s)}}{\\sqrt{${dot(s, s)}}}`), D(`\\approx ${fx(sp, 2)}\\text{ N}`)], c: num(sp, 0.011) }; },
  r => { const a = v3(r), b = v3(r), c = v3(r), V = Math.abs(dot(a, cross(b, c)));
    return { q: `A storage crate is a parallelepiped with edges ${m(VT(a))}, ${m(VT(b))} and ${m(VT(c))} (metres). Find its volume.`, a: m(`${V}\\text{ m}^{3}`), s: [D(`\\vec{b} \\times \\vec{c} = ${VT(cross(b, c))}`), D(`V = |${VT(a)} \\cdot ${VT(cross(b, c))}|`), D(`= ${V}`)], c: num(V) }; });
add('8.A', 'e',
  r => { const p = v3(r), d = nz3(r), t = r.i(2, 6), pt = addv(p, sv(t, d));
    return { q: `A drone flies along ${m(`[x, y, z] = ${VT(p)} + t${VT(d)}`)} (metres, ${m('t')} in seconds). Where is it after ${t} s, and how fast is it moving?`, a: m(`(${pt.join(', ')}),\\ ${sqrtT(dot(d, d))}\\text{ m/s}`), s: [D(`${VT(p)} + ${t}${VT(d)} = (${pt.join(', ')})`), D(`\\text{speed} = |${VT(d)}|`), D(`= ${sqrtT(dot(d, d))}`)], c: nums(['x', 'y', 'z'], pt) }; },
  r => { const p = v3(r), d = nz3(r); if (d[2] === 0 || p[2] * d[2] >= 0) return null; const t = q(-p[2], d[2]), pt = p.map((x, i) => t.mul(d[i]).add(x));
    return { q: `A falling object follows ${m(`[x, y, z] = ${VT(p)} + t${VT(d)}`)}. Where does it meet the ground ${m('z = 0')}?`, a: m(`\\left(${pt.map(x => x.tex()).join(', ')}\\right)`), s: [D(`${p[2]}${sg(d[2])}t = 0`), D(`t = ${t.tex()}`), D(`\\left(${pt.map(x => x.tex()).join(', ')}\\right)`)], c: nums(['x', 'y', 'z'], pt) }; });
add('8.A', 'm',
  r => { const n = nz3(r), Dc = r.i(-9, 9), p = v3(r), d = nz3(r), den = dot(n, d); if (den === 0) return null; const t = q(-(dot(n, p) + Dc), den), pt = p.map((x, i) => t.mul(d[i]).add(x));
    return { q: `A laser beam follows ${m(`[x, y, z] = ${VT(p)} + t${VT(d)}`)}. Where does it hit the mirror ${m(`${pl3(n)}${sg(Dc)} = 0`)}?`, a: m(`\\left(${pt.map(x => x.tex()).join(', ')}\\right)`), s: [`Substitute the parametric equations into the plane:`, D(`${n[0]}(${p[0]}${sg(d[0])}t) + ${P(n[1])}(${p[1]}${sg(d[1])}t) + ${P(n[2])}(${p[2]}${sg(d[2])}t)${sg(Dc)} = 0`), D(`${den}t${sg(dot(n, p) + Dc)} = 0`), D(`t = ${t.tex()}`), D(`\\left(${pt.map(x => x.tex()).join(', ')}\\right)`)], c: nums(['x', 'y', 'z'], pt) }; },
  r => { const P0 = v3(r), d1 = nz3(r), d2v = nz3(r), c = cross(d1, d2v); if (c.every(x => x === 0)) return null; const Dc = -dot(c, P0);
    return { q: `A solar panel lies in the plane through ${m(`(${P0.join(', ')})`)} containing directions ${m(VT(d1))} and ${m(VT(d2v))}. Find the scalar equation of the plane.`, a: m(`${pl3(c)}${sg(Dc)} = 0`), s: [D(`\\vec{n} = ${VT(d1)} \\times ${VT(d2v)}`), D(`= ${VT(c)}`), D(`${c[0]}(${P0[0]}) + ${P(c[1])}(${P0[1]}) + ${P(c[2])}(${P0[2]}) + D = 0`), D(`D = ${Dc}`)], c: nums(['A', 'B', 'C', 'D'], [...c, Dc]) }; });
add('8.A', 'h',
  r => { const n = nz3(r), Dc = r.i(-9, 9), P0 = v3(r), d = Math.abs(dot(n, P0) + Dc) / mag(n);
    return { q: `A sensor is at ${m(`(${P0.join(', ')})`)}. How far is it from the wall ${m(`${pl3(n)}${sg(Dc)} = 0`)}? Use ${m('d = \\frac{|Ax_{0} + By_{0} + Cz_{0} + D|}{\\sqrt{A^{2} + B^{2} + C^{2}}}')}, to two decimal places.`, a: m(`\\approx ${fx(d, 2)}`), s: [D(`d = \\frac{|${dot(n, P0) + Dc}|}{\\sqrt{${dot(n, n)}}}`), D(`\\approx ${fx(d, 2)}`)], c: num(d, 0.011) }; },
  r => { const p1 = v3(r), d1 = nz3(r), d2v = nz3(r), s0 = r.nz(-3, 3), t0 = r.nz(-3, 3), X = addv(p1, sv(s0, d1)), p2 = subv(X, sv(t0, d2v)); if (cross(d1, d2v).every(x => x === 0)) return null;
    return { q: `Two hiking trails follow ${m(`[x, y, z] = ${VT(p1)} + s${VT(d1)}`)} and ${m(`[x, y, z] = ${VT(p2)} + t${VT(d2v)}`)}. Find where the trails cross.`, a: m(`(${X.join(', ')})`), s: ['Set the components equal and solve two of the equations for ' + m('s') + ' and ' + m('t') + ':', D(`s = ${s0},\\ t = ${t0}`), 'Check the third equation, then substitute:', D(`(${X.join(', ')})`)], c: nums(['x', 'y', 'z'], X) }; });
})();
