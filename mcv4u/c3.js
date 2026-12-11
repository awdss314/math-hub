/* MCV4U Units 6-8: Geometric Vectors, Cartesian Vectors, Lines and Planes (degrees) */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, C = M.HC;
const { Q, q, T, P, m, D, mc, num, nums, set } = H;
const { fx, cf, sg, vT, dot, mag, cross, sqrtT, deg, rad, VN } = C;
const f1 = x => fx(x, 1), dg = x => `${x}^{\\circ}`;
const brg = b => String(((Math.round(b) % 360) + 360) % 360).padStart(3, '0') + '^{\\circ}';
const vec3 = r => [r.i(-6, 6), r.i(-6, 6), r.i(-6, 6)];
const vec2 = r => [r.i(-9, 9), r.i(-9, 9)];
const magExact = v => { const s = dot(v, v); return sqrtT(s); };
const U = {};

/* ================= UNIT 6: Geometric Vectors ================= */
U['6.1'] = {
  e: [
    r => { const S = r.pick([['A car travels at 60 km/h north.', 'Vector'], ['A runner jogs at 12 km/h.', 'Scalar'], ['A crate is dragged 8 m west.', 'Vector'], ['A puppy has a mass of 3.5 kg.', 'Scalar'], ['A bag has a weight of 40 N.', 'Vector'], ['The temperature is 21°C.', 'Scalar'], ['A plane flies 500 km on a bearing of 120°.', 'Vector'], ['A movie lasts 2 hours.', 'Scalar']]);
      return { q: `Is a vector or a scalar a suitable model? ${S[0]}`, a: S[1], s: [S[1] === 'Vector' ? 'It has both a magnitude and a direction, so a vector is suitable.' : 'It has a magnitude only (no direction), so a scalar is suitable.'], c: mc(r, S[1], ['Vector', 'Scalar']) }; }
  ],
  m: [
    r => { const a = r.i(5, 85), [n, e] = r.pick([['N', 'E'], ['S', 'E'], ['S', 'W'], ['N', 'W']]); const b = n === 'N' && e === 'E' ? a : n === 'S' && e === 'E' ? 180 - a : n === 'S' ? 180 + a : 360 - a;
      return { q: `Write the quadrant bearing ${m(`\\text{${n}}${a}^{\\circ}\\text{${e}}`)} as a true bearing.`, a: m(brg(b)), s: [`Start at north and turn clockwise to the direction.`, D(`\\text{true bearing} = ${n === 'N' && e === 'E' ? a + '^{\\circ}' : n === 'S' && e === 'E' ? `180^{\\circ} - ${a}^{\\circ}` : n === 'S' ? `180^{\\circ} + ${a}^{\\circ}` : `360^{\\circ} - ${a}^{\\circ}`}`), D(`= ${brg(b)}`)], c: num(b) }; }
  ],
  h: [
    r => { const b = r.i(1, 359), opp = (b + 180) % 360;
      return { q: `${m(VN('v'))} has a true bearing of ${m(brg(b))}. What is the true bearing of ${m('-' + VN('v'))}?`, a: m(brg(opp)), s: [`The opposite vector points the other way, so add (or subtract) ${m('180^{\\circ}')}.`, D(`${b}^{\\circ} ${b < 180 ? '+' : '-'} 180^{\\circ} = ${brg(opp)}`)], c: num(opp) }; }
  ]
};
U['6.2'] = {
  e: [
    r => { const [a, b] = r.distinct(2, 5, 40), [d1, d2] = r.pick([['east', 'west'], ['north', 'south'], ['up', 'down'], ['left', 'right']]); const res = a - b, right = `${Math.abs(res)} m/s ${res > 0 ? d1 : d2}`;
      return { q: `Find the sum: ${a} m/s (${d1}) + ${b} m/s (${d2}).`, a: right, s: [`The vectors are opposite, so subtract the magnitudes: ${m(`${a} - ${b}`)} ${m(`= ${res}`)}.`, `The resultant is ${right}.`], c: mc(r, right, [`${a + b} m/s ${d1}`, `${Math.abs(res)} m/s ${res > 0 ? d2 : d1}`, `${a + b} m/s ${d2}`]) }; }
  ],
  m: [
    r => { const a = r.i(10, 60), b = r.i(10, 60); const R = Math.hypot(a, b), th = deg(Math.atan(a / b));
      return { q: `A hiker walks ${a} m east, then ${b} m north. Find the magnitude and true bearing of the displacement (one decimal place).`, a: m(`${f1(R)}\\text{ m},\\ \\text{bearing } ${f1(th)}^{\\circ}`), s: [D(`|${VN('d')}|^{2} = ${a}^{2} + ${b}^{2}`), D(`|${VN('d')}| \\approx ${f1(R)}\\text{ m}`), D(`\\tan\\theta = \\frac{${a}}{${b}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`), 'The angle is measured clockwise from north, so this is the true bearing.'], c: { t: 'nums', labels: ['Magnitude (m)', 'Bearing (°)'], v: [R, th], tol: 0.06 } }; }
  ],
  h: [
    r => { const u = r.i(5, 20), v = r.i(5, 20), th = r.pick([30, 45, 60, 75, 110, 120, 135]); const sum = Math.sqrt(u * u + v * v + 2 * u * v * Math.cos(rad(th))), diff = Math.sqrt(u * u + v * v - 2 * u * v * Math.cos(rad(th)));
      return { q: `${m(`|${VN('u')}| = ${u}`)}, ${m(`|${VN('v')}| = ${v}`)}, and the angle between ${m(VN('u'))} and ${m(VN('v'))} is ${m(dg(th))}. Find ${m(`|${VN('u')} + ${VN('v')}|`)} and ${m(`|${VN('u')} - ${VN('v')}|`)} to one decimal place.`, a: m(`|${VN('u')} + ${VN('v')}| \\approx ${f1(sum)},\\ |${VN('u')} - ${VN('v')}| \\approx ${f1(diff)}`),
        s: [`In the parallelogram, the angle opposite ${m(`${VN('u')} + ${VN('v')}`)} is ${m(`180^{\\circ} - ${th}^{\\circ}`)}.`, D(`|${VN('u')} + ${VN('v')}|^{2} = ${u}^{2} + ${v}^{2} - 2(${u})(${v})\\cos ${180 - th}^{\\circ}`), D(`|${VN('u')} + ${VN('v')}| \\approx ${f1(sum)}`), `The angle opposite ${m(`${VN('u')} - ${VN('v')}`)} is ${m(dg(th))}.`, D(`|${VN('u')} - ${VN('v')}|^{2} = ${u}^{2} + ${v}^{2} - 2(${u})(${v})\\cos ${th}^{\\circ}`), D(`|${VN('u')} - ${VN('v')}| \\approx ${f1(diff)}`)], c: { t: 'nums', labels: ['|u + v|', '|u − v|'], v: [sum, diff], tol: 0.06 } }; }
  ]
};
const lc = (a, b) => `${a === 0 ? '' : `${cf(a)}${VN('u')}`}${b === 0 ? '' : `${a === 0 ? (b < 0 ? '-' : '') : b < 0 ? ' - ' : ' + '}${Math.abs(b) === 1 ? '' : Math.abs(b)}${VN('v')}`}` || '\\vec{0}';
U['6.3'] = {
  e: [
    r => { const [a, b, c, d] = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)];
      return { q: `Simplify ${m(`${lc(a, b)} ${c < 0 ? '-' : '+'} ${Math.abs(c) === 1 ? '' : Math.abs(c)}${VN('u')} ${d < 0 ? '-' : '+'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}${VN('v')}`)}.`, a: m(lc(a + c, b + d)), s: ['Collect like vectors:', D(`= (${a} + ${P(c)})${VN('u')} + (${b} + ${P(d)})${VN('v')}`), D(`= ${lc(a + c, b + d)}`)], c: nums(['Coefficient of u', 'Coefficient of v'], [a + c, b + d]) }; }
  ],
  m: [
    r => { const s = r.pick([100, 200, 400, 600]), a = r.i(10, 80), [n, e] = r.pick([['N', 'E'], ['S', 'W'], ['S', 'E'], ['N', 'W']]), k = r.pick([2, 3, 0.5, -2, -0.5, -3]); const op = { N: 'S', S: 'N', E: 'W', W: 'E' }; const nn = k < 0 ? op[n] : n, ee = k < 0 ? op[e] : e; const right = `${Math.abs(k) * s} km/h, ${nn}${a}°${ee}`;
      return { q: `${m(VN('v'))} is ${s} km/h on a quadrant bearing of ${n}${a}°${e}. Describe ${m(`${k}${VN('v')}`)}.`, a: right, s: [`Multiply the magnitude by ${m(Math.abs(k))}${k < 0 ? ' and reverse the direction' : ''}.`, right + '.'], c: mc(r, right, [`${Math.abs(k) * s} km/h, ${k < 0 ? n : op[n]}${a}°${k < 0 ? e : op[e]}`, `${s} km/h, ${nn}${a}°${ee}`, `${Math.abs(k) * s} km/h, ${nn}${90 - a}°${ee}`]) }; }
  ],
  h: [
    r => { const [a, b, c, d] = [r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4)]; const U2 = a - c, V2 = a + d * c * 0 + (b * 0) ; const cu = a - c * 1, cv = a * 1 + 2 * c; // a(u + v) - c(u - 2v)
      return { q: `Simplify ${m(`${a}(${VN('u')} + ${VN('v')}) ${c < 0 ? '+' : '-'} ${Math.abs(c)}(${VN('u')} - 2${VN('v')})`)}.`, a: m(lc(a - c, a + 2 * c)), s: [D(`= ${a}${VN('u')} + ${P(a)}${VN('v')} ${c < 0 ? '+' : '-'} ${Math.abs(c)}${VN('u')} ${c < 0 ? '-' : '+'} ${Math.abs(2 * c)}${VN('v')}`), D(`= ${lc(a - c, a + 2 * c)}`)], c: nums(['Coefficient of u', 'Coefficient of v'], [a - c, a + 2 * c]) }; }
  ]
};
U['6.4'] = {
  e: [
    r => { const a = r.i(3, 15), b = r.i(1, 8); const R = Math.hypot(a, b), th = deg(Math.atan(b / a));
      return { q: `A boat heads straight across a river at ${a} m/s. The current carries it downstream at ${b} m/s. Find the boat's speed relative to the shore and the angle its path makes with the straight-across direction (one decimal place).`, a: m(`${f1(R)}\\text{ m/s},\\ ${f1(th)}^{\\circ}\\text{ downstream}`), s: [D(`|${VN('v')}|^{2} = ${a}^{2} + ${b}^{2}`), D(`|${VN('v')}| \\approx ${f1(R)}\\text{ m/s}`), D(`\\tan\\theta = \\frac{${b}}{${a}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: { t: 'nums', labels: ['Speed (m/s)', 'Angle (°)'], v: [R, th], tol: 0.06 } }; }
  ],
  m: [
    r => { const F1 = r.i(20, 120), F2 = r.i(20, 120); const R = Math.hypot(F1, F2), th = deg(Math.atan(F2 / F1));
      return { q: `Forces of ${F1} N and ${F2} N act at right angles to each other. Find the magnitude of the equilibrant and the angle it makes with the ${F1}-N force (one decimal place).`, a: m(`${f1(R)}\\text{ N},\\ ${f1(180 - th)}^{\\circ}`), s: [D(`|${VN('R')}|^{2} = ${F1}^{2} + ${F2}^{2}`), D(`|${VN('R')}| \\approx ${f1(R)}\\text{ N}`), D(`\\tan\\theta = \\frac{${F2}}{${F1}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`), `The equilibrant has the same magnitude as the resultant but the opposite direction, so it makes ${m(`180^{\\circ} - ${f1(th)}^{\\circ}`)} with the ${F1}-N force:`, D(`\\approx ${f1(180 - th)}^{\\circ}`)], c: { t: 'nums', labels: ['Magnitude (N)', 'Angle (°)'], v: [R, 180 - th], tol: 0.06 } }; }
  ],
  h: [
    r => { const s = r.pick([400, 450, 480, 500, 600]), h = r.pick([30, 45, 60, 90, 120, 150]), w = r.pick([40, 50, 60, 80]), from = (h + r.pick([60, 90, 120, 150, 210, 240])) % 360; const to = (from + 180) % 360;
      const vx = s * Math.sin(rad(h)) + w * Math.sin(rad(to)), vy = s * Math.cos(rad(h)) + w * Math.cos(rad(to)); const G = Math.hypot(vx, vy), gb = (deg(Math.atan2(vx, vy)) + 360) % 360; let ang = Math.abs(h - to) % 360; if (ang > 180) ang = 360 - ang; const inside = 180 - ang;
      return { q: `An airplane flies at an airspeed of ${s} km/h on a heading of ${brg(h).replace('^{\\circ}', '°')}. The wind blows at ${w} km/h from a bearing of ${brg(from).replace('^{\\circ}', '°')}. Find the ground speed (nearest km/h) and the bearing of the ground velocity (nearest degree).`, a: m(`${Math.round(G)}\\text{ km/h},\\ ${brg(gb)}`),
        s: [`The wind blows toward ${m(brg(to))}. The angle between the air velocity and the wind is ${m(dg(ang))}, so the angle inside the triangle is ${m(`180^{\\circ} - ${ang}^{\\circ}`)} ${m(`= ${inside}^{\\circ}`)}.`, D(`|${VN('g')}|^{2} = ${s}^{2} + ${w}^{2} - 2(${s})(${w})\\cos ${inside}^{\\circ}`), D(`|${VN('g')}| \\approx ${Math.round(G)}\\text{ km/h}`), 'Use the sine law to find the drift angle, then adjust the heading:', D(`\\frac{\\sin\\alpha}{${w}} = \\frac{\\sin ${inside}^{\\circ}}{${Math.round(G)}}`), D(`\\alpha \\approx ${f1(deg(Math.asin(Math.min(1, w * Math.sin(rad(inside)) / G))))}^{\\circ}`), D(`\\text{bearing} \\approx ${brg(gb)}`)], c: { t: 'nums', labels: ['Ground speed (km/h)', 'Bearing (°)'], v: [G, gb], tol: 1 } }; }
  ]
};
U['6.6'] = {
  e: [
    r => { const F = r.i(20, 300), th = r.i(10, 80); const x = F * Math.cos(rad(th)), y = F * Math.sin(rad(th));
      return { q: `A force of ${F} N acts at ${dg(th)} to the horizontal. Find its horizontal and vertical components (one decimal place).`, a: m(`F_{x} \\approx ${f1(x)}\\text{ N},\\ F_{y} \\approx ${f1(y)}\\text{ N}`), s: [D(`F_{x} = ${F}\\cos ${th}^{\\circ}`), D(`\\approx ${f1(x)}`), D(`F_{y} = ${F}\\sin ${th}^{\\circ}`), D(`\\approx ${f1(y)}`)], c: { t: 'nums', labels: ['Horizontal (N)', 'Vertical (N)'], v: [x, y], tol: 0.06 } }; }
  ],
  m: [
    r => { const W = r.i(20, 200), th = r.i(10, 50); const par = W * Math.sin(rad(th)), per = W * Math.cos(rad(th));
      return { q: `A ${W} N box rests on a ramp inclined at ${dg(th)}. Resolve its weight into components parallel and perpendicular to the ramp (one decimal place).`, a: m(`\\text{parallel} \\approx ${f1(par)}\\text{ N},\\ \\text{perpendicular} \\approx ${f1(per)}\\text{ N}`), s: [`The angle between the weight and the perpendicular to the ramp equals the ramp angle, ${m(dg(th))}.`, D(`\\text{parallel} = ${W}\\sin ${th}^{\\circ}`), D(`\\approx ${f1(par)}`), D(`\\text{perpendicular} = ${W}\\cos ${th}^{\\circ}`), D(`\\approx ${f1(per)}`)], c: { t: 'nums', labels: ['Parallel (N)', 'Perpendicular (N)'], v: [par, per], tol: 0.06 } }; }
  ],
  h: [
    r => { const x = r.i(5, 60), y = r.i(5, 60); const R = Math.hypot(x, y), th = deg(Math.atan(y / x));
      return { q: `A vector has a horizontal component of ${x} N and a vertical component of ${y} N. Find its magnitude and the angle it makes with the horizontal (one decimal place).`, a: m(`${f1(R)}\\text{ N at } ${f1(th)}^{\\circ}`), s: [D(`|${VN('F')}|^{2} = ${x}^{2} + ${y}^{2}`), D(`|${VN('F')}| \\approx ${f1(R)}`), D(`\\tan\\theta = \\frac{${y}}{${x}}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: { t: 'nums', labels: ['Magnitude (N)', 'Angle (°)'], v: [R, th], tol: 0.06 } }; }
  ]
};

/* ================= UNIT 7: Cartesian Vectors ================= */
U['7.1'] = {
  e: [
    r => { const v = [r.nz(-9, 9), r.nz(-9, 9)]; const s = dot(v, v);
      return { q: `Find the exact magnitude of ${m(`${VN('v')} = ${vT(v)}`)}.`, a: m(`|${VN('v')}| = ${sqrtT(s)}`), s: [D(`|${VN('v')}| = \\sqrt{${P(v[0])}^{2} + ${P(v[1])}^{2}}`), D(`= \\sqrt{${s}}`), ...(sqrtT(s) !== `\\sqrt{${s}}` ? [D(`= ${sqrtT(s)}`)] : [])], c: num(Math.sqrt(s), 0.006) }; }
  ],
  m: [
    r => { const Pp = vec2(r), Qq = vec2(r); const v = [Qq[0] - Pp[0], Qq[1] - Pp[1]];
      return { q: `Given ${m(`P(${Pp.join(', ')})`)} and ${m(`Q(${Qq.join(', ')})`)}, find ${m('\\overrightarrow{PQ}')} and ${m('|\\overrightarrow{PQ}|')}.`, a: m(`\\overrightarrow{PQ} = ${vT(v)},\\ |\\overrightarrow{PQ}| = ${magExact(v)}`), s: [D(`\\overrightarrow{PQ} = [${Qq[0]} - ${P(Pp[0])}, ${Qq[1]} - ${P(Pp[1])}]`), D(`= ${vT(v)}`), D(`|\\overrightarrow{PQ}| = \\sqrt{${P(v[0])}^{2} + ${P(v[1])}^{2}}`), D(`= ${magExact(v)}`)], c: nums(['x-component', 'y-component'], v) }; }
  ],
  h: [
    r => { const u = vec2(r), v = vec2(r), w = vec2(r), a = r.nz(-3, 3), b = r.nz(-3, 3); const R = [a * u[0] + b * v[0] - w[0], a * u[1] + b * v[1] - w[1]];
      return { q: `Given ${m(`${VN('u')} = ${vT(u)}`)}, ${m(`${VN('v')} = ${vT(v)}`)} and ${m(`${VN('w')} = ${vT(w)}`)}, find ${m(`${a}${VN('u')} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}${VN('v')} - ${VN('w')}`)}.`, a: m(vT(R)), s: [D(`= ${a}${vT(u)} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}${vT(v)} - ${vT(w)}`), D(`= ${vT(u.map(x => a * x))} + ${vT(v.map(x => b * x))} - ${vT(w)}`), D(`= ${vT(R)}`)], c: nums(['x-component', 'y-component'], R) }; }
  ]
};
U['7.2'] = {
  e: [
    r => { const a = r.i(2, 20), b = r.i(2, 20), th = r.pick([30, 45, 60, 64, 120, 135, 150, 90, 180]); const v = a * b * Math.cos(rad(th));
      return { q: `Calculate ${m(`${VN('a')} \\cdot ${VN('b')}`)} if ${m(`|${VN('a')}| = ${a}`)}, ${m(`|${VN('b')}| = ${b}`)} and the angle between them is ${m(dg(th))}. Round to one decimal place.`, a: m(`\\approx ${f1(v)}`), s: [D(`${VN('a')} \\cdot ${VN('b')} = |${VN('a')}||${VN('b')}|\\cos\\theta`), D(`= (${a})(${b})\\cos ${th}^{\\circ}`), D(`\\approx ${f1(v)}`)], c: num(v, 0.06) }; }
  ],
  m: [
    r => { const n = r.pick([2, 3]), a = n === 2 ? vec2(r) : vec3(r), b = n === 2 ? vec2(r) : vec3(r); const v = dot(a, b);
      return { q: `Calculate ${m(`${VN('a')} \\cdot ${VN('b')}`)} for ${m(`${VN('a')} = ${vT(a)}`)} and ${m(`${VN('b')} = ${vT(b)}`)}.`, a: m(String(v)), s: [D(`${VN('a')} \\cdot ${VN('b')} = ${a.map((x, i) => `(${x})(${b[i]})`).join(' + ')}`), D(`= ${v}`)], c: num(v) }; }
  ],
  h: [
    r => { const a = [r.nz(-6, 6), r.nz(-6, 6)], k = r.nz(-8, 8); const b = [k, null]; // a·[k, y] = 0 -> y = -a0 k / a1
      const y = q(-a[0] * k, a[1]);
      return { q: `Find ${m('k')} so that ${m(`${VN('a')} = ${vT(a)}`)} and ${m(`${VN('b')} = [${k}, k]`)} are perpendicular.`, a: m('k = ' + y.tex()), s: ['Perpendicular vectors have a dot product of 0.', D(`(${a[0]})(${k}) + (${a[1]})k = 0`), D(`${cf(a[1])}k = ${-a[0] * k}`), D(`k = ${y.tex()}`)], c: num(y) }; }
  ]
};
U['7.3'] = {
  e: [
    r => { const F = [r.i(1, 50), r.i(1, 50)], s = [r.i(1, 20), r.i(1, 20)]; const W = dot(F, s);
      return { q: `Find the work done by ${m(`${VN('F')} = ${vT(F)}`)} (newtons) moving an object along ${m(`${VN('s')} = ${vT(s)}`)} (metres).`, a: m(`${W}\\text{ J}`), s: [D(`W = ${VN('F')} \\cdot ${VN('s')}`), D(`= (${F[0]})(${s[0]}) + (${F[1]})(${s[1]})`), D(`= ${W}\\text{ J}`)], c: num(W) }; }
  ],
  m: [
    r => { const n = r.pick([2, 3]), a = n === 2 ? vec2(r) : vec3(r), b = n === 2 ? vec2(r) : vec3(r); if (!mag(a) || !mag(b)) return null; const th = deg(Math.acos(dot(a, b) / (mag(a) * mag(b))));
      return { q: `Find the angle between ${m(`${VN('a')} = ${vT(a)}`)} and ${m(`${VN('b')} = ${vT(b)}`)}, to the nearest tenth of a degree.`, a: m(`\\theta \\approx ${f1(th)}^{\\circ}`), s: [D(`\\cos\\theta = \\frac{${VN('a')} \\cdot ${VN('b')}}{|${VN('a')}||${VN('b')}|}`), D(`= \\frac{${dot(a, b)}}{(${magExact(a)})(${magExact(b)})}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: num(th, 0.06) }; }
  ],
  h: [
    r => { const u = vec2(r), v = [r.nz(-6, 6), r.nz(-6, 6)]; const sp = dot(u, v) / mag(v), k = dot(u, v) / dot(v, v);
      return { q: `Find the scalar projection and the vector projection of ${m(`${VN('u')} = ${vT(u)}`)} on ${m(`${VN('v')} = ${vT(v)}`)}. Round to two decimal places.`, a: m(`\\approx ${fx(sp)};\\ \\approx [${fx(k * v[0])}, ${fx(k * v[1])}]`),
        s: [D(`\\text{scalar projection} = \\frac{${VN('u')} \\cdot ${VN('v')}}{|${VN('v')}|}`), D(`= \\frac{${dot(u, v)}}{${magExact(v)}}`), D(`\\approx ${fx(sp)}`), D(`\\text{vector projection} = \\left(\\frac{${VN('u')} \\cdot ${VN('v')}}{${VN('v')} \\cdot ${VN('v')}}\\right)${VN('v')}`), D(`= \\frac{${dot(u, v)}}{${dot(v, v)}}${vT(v)}`), D(`\\approx [${fx(k * v[0])}, ${fx(k * v[1])}]`)], c: { t: 'nums', labels: ['Scalar projection', 'x-component of vector projection'], v: [sp, k * v[0]], tol: 0.006 } }; }
  ]
};
U['7.5'] = {
  e: [
    r => { const v = vec3(r); if (!dot(v, v)) return null; const s = dot(v, v);
      return { q: `Find the exact magnitude of ${m(vT(v))}.`, a: m(magExact(v)), s: [D(`|${VN('v')}| = \\sqrt{${v.map(x => `${P(x)}^{2}`).join(' + ')}}`), D(`= \\sqrt{${s}}`), ...(magExact(v) !== `\\sqrt{${s}}` ? [D(`= ${magExact(v)}`)] : [])], c: num(Math.sqrt(s), 0.006) }; }
  ],
  m: [
    r => { const A = vec3(r), B = vec3(r), v = B.map((x, i) => x - A[i]);
      return { q: `Find ${m('\\overrightarrow{AB}')} for ${m(`A(${A.join(', ')})`)} and ${m(`B(${B.join(', ')})`)}, and write it in terms of ${m('\\vec{i}')}, ${m('\\vec{j}')} and ${m('\\vec{k}')}.`, a: m(`\\overrightarrow{AB} = ${vT(v)}`), s: [D(`\\overrightarrow{AB} = [${B.map((x, i) => `${x} - ${P(A[i])}`).join(', ')}]`), D(`= ${vT(v)}`), D(`= ${[[v[0], '\\vec{i}'], [v[1], '\\vec{j}'], [v[2], '\\vec{k}']].filter(t => t[0]).map(([c, e], i) => (i === 0 ? (c < 0 ? '-' : '') : c < 0 ? ' - ' : ' + ') + (Math.abs(c) === 1 ? '' : Math.abs(c)) + e).join('') || '\\vec{0}'}`)], c: nums(['x', 'y', 'z'], v) }; }
  ],
  h: [
    r => { const a = vec3(r), b = vec3(r); if (!mag(a) || !mag(b)) return null; const th = deg(Math.acos(dot(a, b) / (mag(a) * mag(b))));
      return { q: `Find the angle between ${m(vT(a))} and ${m(vT(b))}, to the nearest tenth of a degree.`, a: m(`\\approx ${f1(th)}^{\\circ}`), s: [D(`\\cos\\theta = \\frac{${dot(a, b)}}{(${magExact(a)})(${magExact(b)})}`), D(`\\theta \\approx ${f1(th)}^{\\circ}`)], c: num(th, 0.06) }; }
  ]
};
U['7.6'] = {
  e: [
    r => { const u = r.i(5, 100), v = r.i(5, 120), th = r.pick([30, 40, 60, 90, 120, 150]); const val = u * v * Math.sin(rad(th));
      return { q: `Determine ${m(`|${VN('u')} \\times ${VN('v')}|`)} if ${m(`|${VN('u')}| = ${u}`)}, ${m(`|${VN('v')}| = ${v}`)} and ${m(`\\theta = ${th}^{\\circ}`)}. Round to one decimal place.`, a: m(`\\approx ${f1(val)}`), s: [D(`|${VN('u')} \\times ${VN('v')}| = |${VN('u')}||${VN('v')}|\\sin\\theta`), D(`= (${u})(${v})\\sin ${th}^{\\circ}`), D(`\\approx ${f1(val)}`)], c: num(val, 0.06) }; }
  ],
  m: [
    r => { const a = vec3(r), b = vec3(r), c = cross(a, b);
      return { q: `Determine ${m(`${VN('a')} \\times ${VN('b')}`)} for ${m(`${VN('a')} = ${vT(a)}`)} and ${m(`${VN('b')} = ${vT(b)}`)}.`, a: m(vT(c)), s: [D(`${VN('a')} \\times ${VN('b')} = [(${a[1]})(${b[2]}) - (${a[2]})(${b[1]}),\\ (${a[2]})(${b[0]}) - (${a[0]})(${b[2]}),\\ (${a[0]})(${b[1]}) - (${a[1]})(${b[0]})]`), D(`= ${vT(c)}`)], c: nums(['x', 'y', 'z'], c) }; }
  ],
  h: [
    r => { const a = vec3(r), b = vec3(r), c = cross(a, b), tri = r.f() < 0.5; const A = mag(c) * (tri ? 0.5 : 1); if (!A) return null;
      return { q: `Find the area of the ${tri ? 'triangle' : 'parallelogram'} determined by ${m(`${VN('a')} = ${vT(a)}`)} and ${m(`${VN('b')} = ${vT(b)}`)}. Round to two decimal places.`, a: m(`\\approx ${fx(A)}`), s: [D(`${VN('a')} \\times ${VN('b')} = ${vT(c)}`), D(`|${VN('a')} \\times ${VN('b')}| = ${magExact(c)}`), ...(tri ? [D(`\\text{Area} = \\frac{1}{2}(${magExact(c)})`)] : []), D(`\\approx ${fx(A)}`)], c: num(A, 0.006) }; }
  ]
};
U['7.7'] = {
  e: [
    r => { const F = r.i(20, 150), cm = r.pick([15, 20, 25, 30, 40]), th = r.pick([30, 45, 60, 75, 90]); const t = cm / 100 * F * Math.sin(rad(th));
      return { q: `A force of ${F} N is applied to a wrench ${cm} cm from the bolt, at ${dg(th)} to the handle. Find the magnitude of the torque, to two decimal places.`, a: m(`\\approx ${fx(t)}\\text{ N}\\cdot\\text{m}`), s: [D(`|${VN('\\tau')}| = |${VN('r')}||${VN('F')}|\\sin\\theta`), D(`= (${cm / 100})(${F})\\sin ${th}^{\\circ}`), D(`\\approx ${fx(t)}`)], c: num(t, 0.006) }; }
  ],
  m: [
    r => { const F = vec3(r), s = vec3(r); const W = dot(F, s);
      return { q: `A force ${m(`${VN('F')} = ${vT(F)}`)} N moves an object along ${m(`${VN('s')} = ${vT(s)}`)} m. Find the work done.`, a: m(`${W}\\text{ J}`), s: [D(`W = ${VN('F')} \\cdot ${VN('s')}`), D(`= ${F.map((x, i) => `(${x})(${s[i]})`).join(' + ')}`), D(`= ${W}\\text{ J}`)], c: num(W) }; }
  ],
  h: [
    r => { const a = vec3(r), b = vec3(r), c = vec3(r); const bc = cross(b, c), V = Math.abs(dot(a, bc)); if (!V) return null;
      return { q: `Find the volume of the parallelepiped determined by ${m(`${VN('a')} = ${vT(a)}`)}, ${m(`${VN('b')} = ${vT(b)}`)} and ${m(`${VN('c')} = ${vT(c)}`)}.`, a: m(String(V)), s: [D(`${VN('b')} \\times ${VN('c')} = ${vT(bc)}`), D(`${VN('a')} \\cdot (${VN('b')} \\times ${VN('c')}) = ${dot(a, bc)}`), D(`V = |${dot(a, bc)}|`), D(`= ${V}`)], c: num(V) }; }
  ]
};

/* ================= UNIT 8: Lines and Planes ================= */
const ptT = p => `(${p.join(', ')})`;
U['8.1'] = {
  e: [
    r => { const P0 = vec3(r), mv = vec3(r), t = r.nz(-3, 3); if (!mag(mv)) return null; const Pt = P0.map((x, i) => x + t * mv[i]);
      return { q: `For the line ${m(`[x, y, z] = ${vT(P0)} + t${vT(mv)}`)}, find the point where ${m('t = ' + t)}.`, a: m(ptT(Pt)), s: [D(`[x, y, z] = ${vT(P0)} + ${P(t)}${vT(mv)}`), D(`= ${vT(Pt)}`), `The point is ${m(ptT(Pt))}.`], c: nums(['x', 'y', 'z'], Pt) }; }
  ],
  m: [
    r => { const P0 = vec3(r), mv = [r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4)], t = r.nz(-3, 3), on = r.f() < 0.5; const Pt = P0.map((x, i) => x + t * mv[i]); if (!on) Pt[2] += r.nz(-2, 2); const ts = Pt.map((x, i) => q(x - P0[i], mv[i])); const yes = ts.every(v => v.v === ts[0].v);
      return { q: `Does the point ${m(ptT(Pt))} lie on the line ${m(`x = ${P0[0]}${sg(mv[0])}t,\\ y = ${P0[1]}${sg(mv[1])}t,\\ z = ${P0[2]}${sg(mv[2])}t`)}?`, a: yes ? 'Yes' : 'No', s: ['Solve each equation for ' + m('t') + ':', ...ts.flatMap((v, i) => [D(`t_{${'xyz'[i]}} = \\frac{${Pt[i]} - ${P(P0[i])}}{${mv[i]}}`), D(`= ${v.tex()}`)]), yes ? 'All three values of ' + m('t') + ' agree, so the point is on the line.' : 'The values of ' + m('t') + ' do not all agree, so the point is not on the line.'], c: mc(r, yes ? 'Yes' : 'No', ['Yes', 'No']) }; }
  ],
  h: [
    r => { const A = vec3(r), B = vec3(r); const mv = B.map((x, i) => x - A[i]); if (!mag(mv)) return null;
      return { q: `Write a vector equation of the line through ${m(`A${ptT(A)}`)} and ${m(`B${ptT(B)}`)}.`, a: m(`[x, y, z] = ${vT(A)} + t${vT(mv)}`), s: [D(`${VN('m')} = \\overrightarrow{AB}`), D(`= ${vT(mv)}`), D(`[x, y, z] = ${vT(A)} + t${vT(mv)}`)], c: nums(['Direction x', 'Direction y', 'Direction z'], mv) }; }
  ]
};
U['8.2'] = {
  e: [
    r => { const n = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], P0 = vec3(r), Dv = dot(n, P0), on = r.f() < 0.5; const Pt = on ? P0 : P0.map((x, i) => (i === 0 ? x + 1 : x)); const val = dot(n, Pt), yes = val === Dv;
      const pl = `${cf(n[0])}x ${n[1] < 0 ? '-' : '+'} ${Math.abs(n[1]) === 1 ? '' : Math.abs(n[1])}y ${n[2] < 0 ? '-' : '+'} ${Math.abs(n[2]) === 1 ? '' : Math.abs(n[2])}z = ${Dv}`;
      return { q: `Does the point ${m(ptT(Pt))} lie on the plane ${m(pl)}?`, a: yes ? 'Yes' : 'No', s: [D(`${n[0]}(${Pt[0]}) + ${P(n[1])}(${Pt[1]}) + ${P(n[2])}(${Pt[2]}) = ${val}`), yes ? `${m(`${val} = ${Dv}`)}, so the point is on the plane.` : `${m(`${val} \\ne ${Dv}`)}, so the point is not on the plane.`], c: mc(r, yes ? 'Yes' : 'No', ['Yes', 'No']) }; }
  ],
  m: [
    r => { const [A, B, Cc] = [r.nz(-6, 6), r.nz(-6, 6), r.nz(-6, 6)], Dd = r.nz(-12, 12) * 2; const xi = q(-Dd, A), yi = q(-Dd, B), zi = q(-Dd, Cc);
      return { q: `Find the x-, y- and z-intercepts of the plane ${m(`${cf(A)}x ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}y ${Cc < 0 ? '-' : '+'} ${Math.abs(Cc) === 1 ? '' : Math.abs(Cc)}z${sg(Dd)} = 0`)}.`, a: m(`x = ${xi.tex()},\\ y = ${yi.tex()},\\ z = ${zi.tex()}`), s: ['For each intercept, set the other two variables to 0.', D(`${A}x${sg(Dd)} = 0`), D(`x = ${xi.tex()}`), D(`${B}y${sg(Dd)} = 0`), D(`y = ${yi.tex()}`), D(`${Cc}z${sg(Dd)} = 0`), D(`z = ${zi.tex()}`)], c: nums(['x-intercept', 'y-intercept', 'z-intercept'], [xi, yi, zi]) }; }
  ],
  h: [
    r => { const n = [r.nz(-5, 5), r.nz(-5, 5), r.nz(-5, 5)], P0 = vec3(r); const Dd = -dot(n, P0);
      return { q: `Find the scalar equation of the plane with normal ${m(`${VN('n')} = ${vT(n)}`)} that passes through ${m(`P${ptT(P0)}`)}.`, a: m(`${cf(n[0])}x ${n[1] < 0 ? '-' : '+'} ${Math.abs(n[1]) === 1 ? '' : Math.abs(n[1])}y ${n[2] < 0 ? '-' : '+'} ${Math.abs(n[2]) === 1 ? '' : Math.abs(n[2])}z${sg(Dd)} = 0`),
        s: [D(`${cf(n[0])}x ${n[1] < 0 ? '-' : '+'} ${Math.abs(n[1]) === 1 ? '' : Math.abs(n[1])}y ${n[2] < 0 ? '-' : '+'} ${Math.abs(n[2]) === 1 ? '' : Math.abs(n[2])}z + D = 0`), D(`${n[0]}(${P0[0]}) + ${P(n[1])}(${P0[1]}) + ${P(n[2])}(${P0[2]}) + D = 0`), D(`${-Dd} + D = 0`), D(`D = ${Dd}`)], c: num(Dd) }; },
    r => { const a = vec3(r), b = vec3(r), n = cross(a, b); if (!mag(n)) return null;
      return { q: `A plane contains the direction vectors ${m(vT(a))} and ${m(vT(b))}. Find a normal vector to the plane.`, a: m(`${VN('n')} = ${vT(n)}`) + ' (or any non-zero multiple)', s: ['A normal is perpendicular to both direction vectors, so use the cross product:', D(`${VN('n')} = ${vT(a)} \\times ${vT(b)}`), D(`= ${vT(n)}`)], c: nums(['x', 'y', 'z'], n) }; }
  ]
};
U['8.3'] = {
  e: [
    r => { const n = [r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4)], P0 = vec3(r), mv = vec3(r), t = r.nz(-3, 3); const X = P0.map((x, i) => x + t * mv[i]), Dd = -dot(n, X); const nm = dot(n, mv); if (!nm) return null;
      const pl = `${cf(n[0])}x ${n[1] < 0 ? '-' : '+'} ${Math.abs(n[1]) === 1 ? '' : Math.abs(n[1])}y ${n[2] < 0 ? '-' : '+'} ${Math.abs(n[2]) === 1 ? '' : Math.abs(n[2])}z${sg(Dd)} = 0`;
      return { q: `Find the point of intersection of the line ${m(`[x, y, z] = ${vT(P0)} + t${vT(mv)}`)} and the plane ${m(pl)}.`, a: m(ptT(X)), s: ['Substitute the parametric equations into the plane:', D(`${n[0]}(${P0[0]}${sg(mv[0])}t) + ${P(n[1])}(${P0[1]}${sg(mv[1])}t) + ${P(n[2])}(${P0[2]}${sg(mv[2])}t)${sg(Dd)} = 0`), D(`${dot(n, P0) + Dd}${sg(nm)}t = 0`), D(`t = ${t}`), D(`[x, y, z] = ${vT(X)}`)], c: nums(['x', 'y', 'z'], X) }; }
  ],
  m: [
    r => { const X = vec3(r), m1 = vec3(r), m2 = vec3(r); if (!mag(cross(m1, m2))) return null; const s = r.nz(-2, 2), t = r.nz(-2, 2); const A = X.map((x, i) => x - s * m1[i]), B = X.map((x, i) => x - t * m2[i]);
      return { q: `Find the point of intersection of the lines ${m(`[x, y, z] = ${vT(A)} + s${vT(m1)}`)} and ${m(`[x, y, z] = ${vT(B)} + t${vT(m2)}`)}.`, a: m(ptT(X)), s: ['Set the x- and y-coordinates equal and solve for ' + m('s') + ' and ' + m('t') + ':', D(`${A[0]}${sg(m1[0])}s = ${B[0]}${sg(m2[0])}t`), D(`${A[1]}${sg(m1[1])}s = ${B[1]}${sg(m2[1])}t`), D(`s = ${s}`), D(`t = ${t}`), 'Check that the z-coordinates agree, then substitute:', D(`[x, y, z] = ${vT(X)}`)], c: nums(['x', 'y', 'z'], X) }; }
  ],
  h: [
    r => { const P0 = vec3(r), mv = [r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4)], k = r.pick([-2, -1, 2, 3]), coinc = r.f() < 0.5, t = r.nz(-3, 3); let P1 = P0.map((x, i) => x + t * mv[i]); if (!coinc) P1 = P1.map((x, i) => (i === 1 ? x + r.nz(1, 3) : x)); const ans = coinc ? 'Coincident' : 'Distinct (parallel)';
      return { q: `The lines ${m(`[x, y, z] = ${vT(P0)} + s${vT(mv)}`)} and ${m(`[x, y, z] = ${vT(P1)} + t${vT(mv.map(x => k * x))}`)} are parallel. Are they distinct or coincident?`, a: ans, s: [`The direction vectors are scalar multiples, so the lines are parallel. Check whether ${m(ptT(P1))} is on the first line:`, ...P1.map((x, i) => D(`s_{${'xyz'[i]}} = \\frac{${x} - ${P(P0[i])}}{${mv[i]}}`)), coinc ? 'All three give the same value of ' + m('s') + ', so the lines are coincident.' : 'The values of ' + m('s') + ' do not agree, so the lines are distinct.'], c: mc(r, ans, ['Coincident', 'Distinct (parallel)']) }; }
  ]
};

Object.assign(M.BANK, U);
C.setLessons('6', [['6.1', 'Introduction to Vectors'], ['6.2', 'Addition and Subtraction of Vectors'], ['6.3', 'Multiplying a Vector by a Scalar'], ['6.4', 'Applications of Vector Addition'], ['6.6', 'Resolution of Vectors into Rectangular Components']]);
C.setLessons('7', [['7.1', 'Cartesian Vectors'], ['7.2', 'Dot Product'], ['7.3', 'Applications of the Dot Product'], ['7.5', 'Vectors in Three-Space'], ['7.6', 'The Cross Product and Its Properties'], ['7.7', 'Applications of the Dot and Cross Product']]);
C.setLessons('8', [['8.1', 'Equations of Lines in Two-Space and Three-Space'], ['8.2', 'Equations of Planes'], ['8.3', 'Intersections of Lines and Planes']]);
})();
