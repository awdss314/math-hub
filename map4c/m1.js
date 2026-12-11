/* MAP4C Unit 1 Trigonometry and Unit 2 Measurement and Geometry (degrees; every geometry question has a diagram) */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, X = M.HM;
const { m, D, mc, num, nums } = H;
const { r1, r2, sinD, cosD, tanD, deg, tri, triFromSides, SH } = X;
const n1 = (labels, vals) => ({ t: 'nums', labels, v: vals, tol: 0.06 });
const n0 = v => num(v, 0.06);
const PI = Math.PI;
const U = {};

/* right triangle ABC with the right angle at C; angle A = th; sides: a = BC (opposite A), b = AC (adjacent), c = AB (hypotenuse) */
const rightTri = (th, lab) => { const b = 10, a = b * tanD(th); return tri([[b, 0], [0, a], [0, 0]], { names: ['A', 'B', 'C'], sides: [lab.c, lab.a, lab.b], angles: [lab.A, lab.B, ''], right: 2 }); };
U['1.1'] = {
  e: [
    r => { const th = r.i(15, 75), c = r.i(5, 40), a = c * sinD(th);
      return { q: `Find the length of side ${m('a')}. Round to one decimal place.${rightTri(th, { A: th + '°', c: c + ' cm', a: 'a' })}`, a: m(`a \\approx ${r1(a)}\\text{ cm}`), s: [`${m('a')} is opposite the ${th}° angle and ${c} cm is the hypotenuse, so use sine.`, D(`\\sin ${th}^{\\circ} = \\frac{a}{${c}}`), D(`a = ${c}\\sin ${th}^{\\circ}`), D(`a \\approx ${r1(a)}\\text{ cm}`)], c: n0(a) }; },
    r => { const th = r.i(15, 75), b = r.i(5, 40), a = b * tanD(th);
      return { q: `Find the length of side ${m('a')}. Round to one decimal place.${rightTri(th, { A: th + '°', b: b + ' m', a: 'a' })}`, a: m(`a \\approx ${r1(a)}\\text{ m}`), s: [`${m('a')} is opposite and ${b} m is adjacent to the ${th}° angle, so use tangent.`, D(`\\tan ${th}^{\\circ} = \\frac{a}{${b}}`), D(`a = ${b}\\tan ${th}^{\\circ}`), D(`a \\approx ${r1(a)}\\text{ m}`)], c: n0(a) }; }
  ],
  m: [
    r => { const th = r.i(15, 75), a = r.i(4, 30), c = a / sinD(th);
      return { q: `Find the length of the hypotenuse ${m('c')}. Round to one decimal place.${rightTri(th, { A: th + '°', a: a + ' ft', c: 'c' })}`, a: m(`c \\approx ${r1(c)}\\text{ ft}`), s: [D(`\\sin ${th}^{\\circ} = \\frac{${a}}{c}`), D(`c = \\frac{${a}}{\\sin ${th}^{\\circ}}`), D(`c \\approx ${r1(c)}\\text{ ft}`)], c: n0(c) }; },
    r => { const th = r.i(15, 75), c = r.i(6, 40), b = c * cosD(th);
      return { q: `Find the length of side ${m('b')}. Round to one decimal place.${rightTri(th, { A: th + '°', c: c + ' cm', b: 'b' })}`, a: m(`b \\approx ${r1(b)}\\text{ cm}`), s: [`${m('b')} is adjacent to the ${th}° angle and ${c} cm is the hypotenuse, so use cosine.`, D(`\\cos ${th}^{\\circ} = \\frac{b}{${c}}`), D(`b = ${c}\\cos ${th}^{\\circ}`), D(`b \\approx ${r1(b)}\\text{ cm}`)], c: n0(b) }; }
  ],
  h: [
    r => { const L = r.i(5, 12), th = r.i(60, 80), h = L * sinD(th);
      return { q: `A ${L} m ladder leans against a wall, making an angle of ${th}° with the ground. How high up the wall does it reach? Round to one decimal place.${tri([[0, 0], [L * cosD(th), 0], [L * cosD(th), h]], { names: ['', '', ''], sides: ['', 'h', L + ' m'], angles: [th + '°', '', ''], right: 1 })}`, a: m(`h \\approx ${r1(h)}\\text{ m}`), s: [D(`\\sin ${th}^{\\circ} = \\frac{h}{${L}}`), D(`h = ${L}\\sin ${th}^{\\circ}`), D(`h \\approx ${r1(h)}\\text{ m}`)], c: n0(h) }; },
    r => { const s = r.i(8, 40), th = r.i(20, 60), h = s * tanD(th);
      return { q: `A tree casts a shadow ${s} m long when the angle of elevation of the Sun is ${th}°. How tall is the tree? Round to one decimal place.${tri([[0, 0], [s, 0], [s, h]], { sides: [s + ' m', 'h', ''], angles: [th + '°', '', ''], right: 1 })}`, a: m(`h \\approx ${r1(h)}\\text{ m}`), s: [D(`\\tan ${th}^{\\circ} = \\frac{h}{${s}}`), D(`h = ${s}\\tan ${th}^{\\circ}`), D(`h \\approx ${r1(h)}\\text{ m}`)], c: n0(h) }; }
  ]
};
U['1.2'] = {
  e: [
    r => { const f = r.pick(['sin', 'cos', 'tan']), v = f === 'tan' ? r.i(100, 4000) / 1000 : r.i(50, 990) / 1000, ang = deg({ sin: Math.asin, cos: Math.acos, tan: Math.atan }[f](v));
      return { q: `Find ${m('\\theta')} to the nearest degree: ${m(`\\${f}\\theta = ${v}`)}`, a: m(`\\theta \\approx ${Math.round(ang)}^{\\circ}`), s: [D(`\\theta = \\${f}^{-1}(${v})`), D(`\\theta \\approx ${Math.round(ang)}^{\\circ}`)], c: num(ang, 0.6) }; }
  ],
  m: [
    r => { const a = r.i(3, 20), b = r.i(3, 20), use = r.pick(['tan', 'sin', 'cos']); let opp, adj, hyp, th; if (use === 'tan') { opp = a; adj = b; th = deg(Math.atan(a / b)); } else { hyp = Math.max(a, b) + r.i(2, 6); const other = Math.min(a, b); if (use === 'sin') { opp = other; th = deg(Math.asin(other / hyp)); } else { adj = other; th = deg(Math.acos(other / hyp)); } }
      const bb = 10 * Math.cos(Math.atan(Math.tan(th * PI / 180))), A = th; const lab = { A: 'θ', a: opp ? opp + ' cm' : '', b: adj ? adj + ' cm' : '', c: hyp ? hyp + ' cm' : '' };
      const ratio = use === 'tan' ? `\\tan\\theta = \\frac{${opp}}{${adj}}` : use === 'sin' ? `\\sin\\theta = \\frac{${opp}}{${hyp}}` : `\\cos\\theta = \\frac{${adj}}{${hyp}}`;
      return { q: `Find ${m('\\theta')}. Round to one decimal place.${rightTri(A, lab)}`, a: m(`\\theta \\approx ${r1(th)}^{\\circ}`), s: [D(ratio), D(`\\theta = \\${use}^{-1}\\left(${ratio.split('= ')[1]}\\right)`), D(`\\theta \\approx ${r1(th)}^{\\circ}`)], c: n0(th) }; }
  ],
  h: [
    r => { const rise = r.i(20, 120), run = r.i(rise * 5, rise * 15), th = deg(Math.atan(rise / run));
      return { q: `A wheelchair ramp rises ${rise} cm over a horizontal distance of ${run} cm. What angle does the ramp make with the ground? Round to one decimal place.${tri([[0, 0], [run, 0], [run, rise * 4]], { sides: [run + ' cm', rise + ' cm', ''], angles: ['θ', '', ''], right: 1 })}`, a: m(`\\theta \\approx ${r1(th)}^{\\circ}`), s: ['(The diagram is not to scale.)', D(`\\tan\\theta = \\frac{${rise}}{${run}}`), D(`\\theta = \\tan^{-1}\\left(\\frac{${rise}}{${run}}\\right)`), D(`\\theta \\approx ${r1(th)}^{\\circ}`)], c: n0(th) }; }
  ]
};
U['1.3'] = {
  e: [
    r => { const A = r.i(91, 179);
      return { q: `Determine ${m(`\\sin ${A}^{\\circ}`)}, ${m(`\\cos ${A}^{\\circ}`)} and ${m(`\\tan ${A}^{\\circ}`)} to four decimal places.`, a: m(`${sinD(A).toFixed(4)},\\ ${cosD(A).toFixed(4)},\\ ${tanD(A).toFixed(4)}`), s: [D(`\\sin ${A}^{\\circ} \\approx ${sinD(A).toFixed(4)}`), D(`\\cos ${A}^{\\circ} \\approx ${cosD(A).toFixed(4)}`), D(`\\tan ${A}^{\\circ} \\approx ${tanD(A).toFixed(4)}`), 'For an obtuse angle, sine is positive while cosine and tangent are negative.'], c: { t: 'nums', labels: ['sin', 'cos', 'tan'], v: [sinD(A), cosD(A), tanD(A)], tol: 0.0002 } }; }
  ],
  m: [
    r => { const f = r.pick(['sin', 'cos', 'tan']), A = r.pick([r.i(10, 85), r.i(95, 170)]); const v = { sin: sinD, cos: cosD, tan: tanD }[f](A), ans = v > 0 ? 'Positive' : 'Negative';
      return { q: `Is ${m(`\\${f} ${A}^{\\circ}`)} positive or negative?`, a: ans, s: [A < 90 ? `${A}° is acute, so all three ratios are positive.` : `${A}° is obtuse: sine is positive, cosine and tangent are negative.`, D(`\\${f} ${A}^{\\circ} \\approx ${v.toFixed(4)}`)], c: mc(r, ans, ['Positive', 'Negative']) }; }
  ],
  h: [
    r => { const v = +(r.i(10, 95) / 100).toFixed(2), useCos = r.f() < 0.5; const ang = useCos ? deg(Math.acos(-v)) : 180 - deg(Math.asin(v));
      return { q: useCos ? `${m('\\angle P')} is between 0° and 180° and ${m(`\\cos P = -${v}`)}. Find ${m('\\angle P')} to the nearest degree.` : `${m('\\angle P')} is obtuse and ${m(`\\sin P = ${v}`)}. Find ${m('\\angle P')} to the nearest degree.`, a: m(`\\angle P \\approx ${Math.round(ang)}^{\\circ}`),
        s: useCos ? [D(`P = \\cos^{-1}(-${v})`), D(`P \\approx ${Math.round(ang)}^{\\circ}`), 'Cosine is negative, so the angle is obtuse.'] : [D(`\\sin^{-1}(${v}) \\approx ${Math.round(180 - ang)}^{\\circ}`), 'This is the acute angle. The obtuse angle with the same sine is', D(`P = 180^{\\circ} - ${Math.round(180 - ang)}^{\\circ}`), D(`P \\approx ${Math.round(ang)}^{\\circ}`)], c: num(ang, 0.6) }; }
  ]
};
// a general triangle with angles A, B, C (degrees) and side c opposite C (= AB)
const solveAAS = (A, B, c) => { const Cg = 180 - A - B; const a = c * sinD(A) / sinD(Cg), b = c * sinD(B) / sinD(Cg); return { A, B, C: Cg, a, b, c }; };
const triPic = (T0, show) => tri(triFromSides(T0.a, T0.b, T0.c), { names: ['A', 'B', 'C'], sides: [show.c || '', show.a || '', show.b || ''], angles: [show.A || '', show.B || '', show.C || ''] });
U['1.4'] = {
  e: [
    r => { const A = r.i(30, 80), B = r.i(30, 80), a = r.i(8, 30); if (A + B > 160) return null; const b = a * sinD(B) / sinD(A); const T0 = { a, b, c: a * sinD(180 - A - B) / sinD(A) };
      return { q: `Find side ${m('b')} to the nearest tenth.${triPic(T0, { A: A + '°', B: B + '°', a: a + ' cm', b: 'b' })}`, a: m(`b \\approx ${r1(b)}\\text{ cm}`), s: [D(`\\frac{b}{\\sin B} = \\frac{a}{\\sin A}`), D(`\\frac{b}{\\sin ${B}^{\\circ}} = \\frac{${a}}{\\sin ${A}^{\\circ}}`), D(`b = \\frac{${a}\\sin ${B}^{\\circ}}{\\sin ${A}^{\\circ}}`), D(`b \\approx ${r1(b)}\\text{ cm}`)], c: n0(b) }; }
  ],
  m: [
    r => { const A = r.i(35, 85), a = r.i(12, 30), b = r.i(6, a - 2); const B = deg(Math.asin(b * sinD(A) / a)), Cg = 180 - A - B, c = a * sinD(Cg) / sinD(A);
      return { q: `Find ${m('\\angle B')} to the nearest degree.${triPic({ a, b, c }, { A: A + '°', a: a + ' m', b: b + ' m', B: 'B' })}`, a: m(`\\angle B \\approx ${Math.round(B)}^{\\circ}`), s: [D(`\\frac{\\sin B}{b} = \\frac{\\sin A}{a}`), D(`\\sin B = \\frac{${b}\\sin ${A}^{\\circ}}{${a}}`), D(`\\sin B \\approx ${(b * sinD(A) / a).toFixed(4)}`), D(`B \\approx ${Math.round(B)}^{\\circ}`)], c: num(B, 0.6) }; }
  ],
  h: [
    r => { const A = r.i(30, 75), B = r.i(30, 75), c = r.i(10, 40); if (A + B > 150) return null; const T0 = solveAAS(A, B, c);
      return { q: `In ${m('\\triangle ABC')}, ${m(`\\angle A = ${A}^{\\circ}`)}, ${m(`\\angle B = ${B}^{\\circ}`)} and ${m(`c = ${c}`)} cm. Find ${m('a')} to the nearest tenth.${triPic(T0, { A: A + '°', B: B + '°', c: c + ' cm', a: 'a' })}`, a: m(`a \\approx ${r1(T0.a)}\\text{ cm}`), s: [D(`\\angle C = 180^{\\circ} - ${A}^{\\circ} - ${B}^{\\circ}`), D(`= ${T0.C}^{\\circ}`), D(`\\frac{a}{\\sin ${A}^{\\circ}} = \\frac{${c}}{\\sin ${T0.C}^{\\circ}}`), D(`a = \\frac{${c}\\sin ${A}^{\\circ}}{\\sin ${T0.C}^{\\circ}}`), D(`a \\approx ${r1(T0.a)}\\text{ cm}`)], c: n0(T0.a) }; }
  ]
};
U['1.5'] = {
  e: [
    r => { const A = r.i(25, 140), b = r.i(8, 35), c = r.i(8, 35); const a = Math.sqrt(b * b + c * c - 2 * b * c * cosD(A));
      return { q: `In ${m('\\triangle ABC')}, ${m(`\\angle A = ${A}^{\\circ}`)}, ${m(`b = ${b}`)} m and ${m(`c = ${c}`)} m. Find ${m('a')} to the nearest tenth.${triPic({ a, b, c }, { A: A + '°', b: b + ' m', c: c + ' m', a: 'a' })}`, a: m(`a \\approx ${r1(a)}\\text{ m}`), s: [D(`a^{2} = b^{2} + c^{2} - 2bc\\cos A`), D(`a^{2} = ${b}^{2} + ${c}^{2} - 2(${b})(${c})\\cos ${A}^{\\circ}`), D(`a^{2} \\approx ${r2(a * a)}`), D(`a \\approx ${r1(a)}\\text{ m}`)], c: n0(a) }; }
  ],
  m: [
    r => { let a, b, c; do { a = r.i(5, 25); b = r.i(5, 25); c = r.i(5, 25); } while (a >= b + c || b >= a + c || c >= a + b); const A = deg(Math.acos((b * b + c * c - a * a) / (2 * b * c)));
      return { q: `Find ${m('\\angle A')} to the nearest degree.${triPic({ a, b, c }, { a: a + ' cm', b: b + ' cm', c: c + ' cm', A: 'A' })}`, a: m(`\\angle A \\approx ${Math.round(A)}^{\\circ}`), s: [D(`\\cos A = \\frac{b^{2} + c^{2} - a^{2}}{2bc}`), D(`\\cos A = \\frac{${b}^{2} + ${c}^{2} - ${a}^{2}}{2(${b})(${c})}`), D(`\\cos A \\approx ${((b * b + c * c - a * a) / (2 * b * c)).toFixed(4)}`), D(`A \\approx ${Math.round(A)}^{\\circ}`)], c: num(A, 0.6) }; }
  ],
  h: [
    r => { const s1 = r.i(10, 30), s2 = r.i(10, 30), t = r.pick([2, 3]), ang = r.i(35, 120); const d1 = s1 * t, d2 = s2 * t, d = Math.sqrt(d1 * d1 + d2 * d2 - 2 * d1 * d2 * cosD(ang));
      return { q: `Two boats leave a port at the same time. One travels at ${s1} km/h and the other at ${s2} km/h, and the angle between their paths is ${ang}°. How far apart are they after ${t} hours? Round to one decimal place.${triPic({ a: d, b: d2, c: d1 }, { A: ang + '°', c: d1 + ' km', b: d2 + ' km', a: 'd', names: [] })}`, a: m(`d \\approx ${r1(d)}\\text{ km}`), s: [D(`${s1} \\times ${t} = ${d1}\\text{ km}`), D(`${s2} \\times ${t} = ${d2}\\text{ km}`), D(`d^{2} = ${d1}^{2} + ${d2}^{2} - 2(${d1})(${d2})\\cos ${ang}^{\\circ}`), D(`d^{2} \\approx ${r2(d * d)}`), D(`d \\approx ${r1(d)}\\text{ km}`)], c: n0(d) }; }
  ]
};
U['1.6'] = {
  e: [
    r => { const d = r.i(20, 120), th = r.i(15, 65), h = d * tanD(th);
      return { q: `From a point ${d} m from the base of a building, the angle of elevation to the top is ${th}°. How tall is the building? Round to one decimal place.${tri([[0, 0], [d, 0], [d, h]], { sides: [d + ' m', 'h', ''], angles: [th + '°', '', ''], right: 1 })}`, a: m(`h \\approx ${r1(h)}\\text{ m}`), s: [D(`\\tan ${th}^{\\circ} = \\frac{h}{${d}}`), D(`h = ${d}\\tan ${th}^{\\circ}`), D(`h \\approx ${r1(h)}\\text{ m}`)], c: n0(h) }; }
  ],
  m: [
    r => { const A = r.i(30, 70), B = r.i(40, 80), c = r.i(10, 40); if (A + B > 150) return null; const T0 = solveAAS(A, B, c), h = T0.b * sinD(A);
      return { q: `In ${m('\\triangle ABC')}, ${m(`\\angle A = ${A}^{\\circ}`)}, ${m(`\\angle B = ${B}^{\\circ}`)} and ${m(`AB = ${c}`)} cm. Find ${m('b')} and the height of the triangle from ${m('C')} to ${m('AB')}. Round to one decimal place.${triPic(T0, { A: A + '°', B: B + '°', c: c + ' cm', b: 'b' })}`, a: m(`b \\approx ${r1(T0.b)}\\text{ cm},\\ h \\approx ${r1(h)}\\text{ cm}`),
        s: [D(`\\angle C = 180^{\\circ} - ${A}^{\\circ} - ${B}^{\\circ}`), D(`= ${T0.C}^{\\circ}`), D(`b = \\frac{${c}\\sin ${B}^{\\circ}}{\\sin ${T0.C}^{\\circ}}`), D(`b \\approx ${r1(T0.b)}`), 'The height makes a right triangle with ' + m('b') + ':', D(`h = ${r1(T0.b)}\\sin ${A}^{\\circ}`), D(`h \\approx ${r1(h)}\\text{ cm}`)], c: n1(['b (cm)', 'Height (cm)'], [T0.b, h]) }; }
  ],
  h: [
    r => { const a1 = r.i(20, 35), a2 = a1 + r.i(10, 25), d = r.i(20, 80); // elevation from far point a1, near point a2, d apart
      const x = d * sinD(a1) / sinD(a2 - a1), h = x * sinD(a2);
      return { q: `From point A, the angle of elevation to the top of a tower is ${a1}°. From point B, ${d} m closer to the tower, it is ${a2}°. Find the height of the tower. Round to one decimal place.${tri([[0, 0], [d, 0], [d + h / tanD(a2), h]], { names: ['A', 'B', 'T'], sides: [d + ' m', '', ''], angles: [a1 + '°', a2 + '°', ''] })}`, a: m(`h \\approx ${r1(h)}\\text{ m}`),
        s: [D(`\\angle ABT = 180^{\\circ} - ${a2}^{\\circ}`), D(`= ${180 - a2}^{\\circ}`), D(`\\angle ATB = 180^{\\circ} - ${a1}^{\\circ} - ${180 - a2}^{\\circ}`), D(`= ${a2 - a1}^{\\circ}`), D(`BT = \\frac{${d}\\sin ${a1}^{\\circ}}{\\sin ${a2 - a1}^{\\circ}}`), D(`BT \\approx ${r1(x)}`), D(`h = ${r1(x)}\\sin ${a2}^{\\circ}`), D(`h \\approx ${r1(h)}\\text{ m}`)], c: n0(h) }; }
  ]
};
U['1.7'] = {
  e: [
    r => { let a, b, c; do { a = r.i(4, 15); b = r.i(4, 15); c = r.i(4, 15); } while (a >= b + c || b >= a + c || c >= a + b || a === b); const A = deg(Math.acos((b * b + c * c - a * a) / (2 * b * c))), B = deg(Math.acos((a * a + c * c - b * b) / (2 * a * c))), Cg = 180 - A - B;
      return { q: `A triangle has sides ${a} in., ${b} in. and ${c} in. Determine its angles. Round to one decimal place.${triPic({ a, b, c }, { a: a + ' in.', b: b + ' in.', c: c + ' in.' })}`, a: m(`\\angle A \\approx ${r1(A)}^{\\circ},\\ \\angle B \\approx ${r1(B)}^{\\circ},\\ \\angle C \\approx ${r1(Cg)}^{\\circ}`),
        s: [D(`\\cos A = \\frac{${b}^{2} + ${c}^{2} - ${a}^{2}}{2(${b})(${c})}`), D(`A \\approx ${r1(A)}^{\\circ}`), D(`\\cos B = \\frac{${a}^{2} + ${c}^{2} - ${b}^{2}}{2(${a})(${c})}`), D(`B \\approx ${r1(B)}^{\\circ}`), D(`C = 180^{\\circ} - ${r1(A)}^{\\circ} - ${r1(B)}^{\\circ}`), D(`C \\approx ${r1(Cg)}^{\\circ}`)], c: n1(['∠A', '∠B', '∠C'], [A, B, Cg]) }; }
  ],
  m: [
    r => { const g = r.i(60, 100), al = r.i(35, 70), d = r.i(10, 30); const be = 180 - g - al; if (be < 20) return null; const w1 = d * sinD(be) / sinD(g), w2 = d * sinD(al) / sinD(g);
      return { q: `A post is held up by two wires from its top, anchored to the ground ${d} m apart on opposite sides. The angle between the wires is ${g}°, and one wire makes ${al}° with the ground. Find the length of each wire. Round to one decimal place.${tri([[0, 0], [d, 0], [w1 * cosD(al), w1 * sinD(al)]], { sides: [d + ' m', 'wire 2', 'wire 1'], angles: [al + '°', '', g + '°'] })}`, a: m(`\\text{wire 1} \\approx ${r1(w1)}\\text{ m},\\ \\text{wire 2} \\approx ${r1(w2)}\\text{ m}`),
        s: [D(`\\text{third angle} = 180^{\\circ} - ${g}^{\\circ} - ${al}^{\\circ}`), D(`= ${be}^{\\circ}`), D(`\\text{wire 1} = \\frac{${d}\\sin ${be}^{\\circ}}{\\sin ${g}^{\\circ}}`), D(`\\approx ${r1(w1)}`), D(`\\text{wire 2} = \\frac{${d}\\sin ${al}^{\\circ}}{\\sin ${g}^{\\circ}}`), D(`\\approx ${r1(w2)}`)], c: n1(['Wire 1 (m)', 'Wire 2 (m)'], [w1, w2]) }; }
  ],
  h: [
    r => { const d = r.i(15, 40), a1 = r.i(35, 65), a2 = r.i(25, 55); const S = 180 - a1 - a2; const x1 = d * sinD(a2) / sinD(S), x2 = d * sinD(a1) / sinD(S);
      return { q: `Two scuba divers are ${d} m apart at the same depth. They both spot a shark below them, between them. The angle of depression from diver 1 to the shark is ${a1}°, and from diver 2 it is ${a2}°. How far is each diver from the shark? Round to one decimal place.${tri([[0, 0], [d, 0], [x1 * cosD(a1), -x1 * sinD(a1)]], { names: ['1', '2', 'S'], sides: [d + ' m', '', ''], angles: [a1 + '°', a2 + '°', ''] })}`, a: m(`\\text{diver 1} \\approx ${r1(x1)}\\text{ m},\\ \\text{diver 2} \\approx ${r1(x2)}\\text{ m}`),
        s: [D(`\\angle S = 180^{\\circ} - ${a1}^{\\circ} - ${a2}^{\\circ}`), D(`= ${S}^{\\circ}`), D(`\\text{diver 1 to shark} = \\frac{${d}\\sin ${a2}^{\\circ}}{\\sin ${S}^{\\circ}}`), D(`\\approx ${r1(x1)}`), D(`\\text{diver 2 to shark} = \\frac{${d}\\sin ${a1}^{\\circ}}{\\sin ${S}^{\\circ}}`), D(`\\approx ${r1(x2)}`)], c: n1(['Diver 1 (m)', 'Diver 2 (m)'], [x1, x2]) }; }
  ]
};

/* ================= UNIT 2 ================= */
const U2 = {};
U2['2.1'] = {
  e: [
    r => { const w = r.i(4, 20), h = r.i(3, 15), A = w * h + PI * (w / 2) ** 2 / 2;
      return { q: `Calculate the area of this shape (a rectangle with a semicircle on top). Round to one decimal place.${SH.rectSemi(w + ' m', h + ' m')}`, a: m(`A \\approx ${r1(A)}\\text{ m}^{2}`), s: [D(`A_{\\text{rectangle}} = ${w}(${h})`), D(`= ${w * h}`), D(`r = ${w / 2}`), D(`A_{\\text{semicircle}} = \\frac{\\pi(${w / 2})^{2}}{2}`), D(`\\approx ${r1(PI * (w / 2) ** 2 / 2)}`), D(`A \\approx ${w * h} + ${r1(PI * (w / 2) ** 2 / 2)}`), D(`\\approx ${r1(A)}\\text{ m}^{2}`)], c: n0(A) }; },
    r => { const a = r.i(3, 15), b = a + r.i(2, 12), h = r.i(3, 12), A = (a + b) * h / 2;
      return { q: `Calculate the area of this trapezoid.${SH.trap(a + ' cm', b + ' cm', h + ' cm')}`, a: m(`A = ${A}\\text{ cm}^{2}`), s: [D(`A = \\frac{(a + b)h}{2}`), D(`= \\frac{(${a} + ${b})(${h})}{2}`), D(`= ${A}\\text{ cm}^{2}`)], c: n0(A) }; }
  ],
  m: [
    r => { const w = r.i(4, 16), h = r.i(3, 12), t = r.i(2, 8), A = w * h + w * t / 2;
      return { q: `Calculate the area of this shape (a rectangle with a triangle on top).${SH.rectTri(w + ' ft', h + ' ft', t + ' ft')}`, a: m(`A = ${A}\\text{ ft}^{2}`), s: [D(`A_{\\text{rectangle}} = ${w}(${h})`), D(`= ${w * h}`), D(`A_{\\text{triangle}} = \\frac{${w}(${t})}{2}`), D(`= ${w * t / 2}`), D(`A = ${w * h} + ${w * t / 2}`), D(`= ${A}\\text{ ft}^{2}`)], c: n0(A) }; },
    r => { const w = r.i(10, 30), h = r.i(8, 25), rr = r.i(2, Math.floor(Math.min(w, h) / 2) - 1), A = w * h - PI * rr * rr;
      return { q: `A rectangular plate has a circular hole cut out of it. Calculate the remaining area. Round to one decimal place.${SH.rectHole(w + ' cm', h + ' cm', 'r = ' + rr + ' cm')}`, a: m(`A \\approx ${r1(A)}\\text{ cm}^{2}`), s: [D(`A = ${w}(${h}) - \\pi(${rr})^{2}`), D(`\\approx ${w * h} - ${r1(PI * rr * rr)}`), D(`\\approx ${r1(A)}\\text{ cm}^{2}`)], c: n0(A) }; }
  ],
  h: [
    r => { const l = r.i(40, 100), d = r.i(20, 60), A = l * d + PI * (d / 2) ** 2, Pm = 2 * l + PI * d;
      return { q: `A running track is a rectangle with a semicircle at each end. Find the area enclosed and the perimeter. Round to one decimal place.${SH.track(l + ' m', d + ' m')}`, a: m(`A \\approx ${r1(A)}\\text{ m}^{2},\\ P \\approx ${r1(Pm)}\\text{ m}`), s: ['The two semicircles make one full circle with diameter ' + m(d) + ' m.', D(`A = ${l}(${d}) + \\pi(${d / 2})^{2}`), D(`\\approx ${r1(A)}\\text{ m}^{2}`), D(`P = 2(${l}) + \\pi(${d})`), D(`\\approx ${r1(Pm)}\\text{ m}`)], c: n1(['Area (m²)', 'Perimeter (m)'], [A, Pm]) }; },
    r => { const a = r.i(3, 8), c = a + r.i(3, 10), dd = r.i(2, 6), b = dd + r.i(3, 9), A = a * (b - dd) + c * dd;
      return { q: `Calculate the area of this L-shaped room.${SH.lshape(a + ' m', b + ' m', c + ' m', dd + ' m')}`, a: m(`A = ${A}\\text{ m}^{2}`), s: ['Split it into two rectangles:', D(`A_{1} = ${a}(${b} - ${dd})`), D(`= ${a * (b - dd)}`), D(`A_{2} = ${c}(${dd})`), D(`= ${c * dd}`), D(`A = ${a * (b - dd)} + ${c * dd}`), D(`= ${A}\\text{ m}^{2}`)], c: n0(A) }; }
  ]
};
U2['2.2'] = {
  e: [
    r => { const rr = r.i(2, 15), h = r.i(3, 30), V = PI * rr * rr * h;
      return { q: `Determine the volume of this cylinder. Round to one decimal place.${SH.cyl('r = ' + rr + ' cm', h + ' cm')}`, a: m(`V \\approx ${r1(V)}\\text{ cm}^{3}`), s: [D(`V = \\pi r^{2}h`), D(`= \\pi(${rr})^{2}(${h})`), D(`\\approx ${r1(V)}\\text{ cm}^{3}`)], c: n0(V) }; },
    r => { const l = r.i(3, 20), w = r.i(2, 15), h = r.i(2, 15), V = l * w * h, S = 2 * (l * w + l * h + w * h);
      return { q: `Find the volume and surface area of this rectangular prism.${SH.prism(l + ' in.', w + ' in.', h + ' in.')}`, a: m(`V = ${V}\\text{ in.}^{3},\\ SA = ${S}\\text{ in.}^{2}`), s: [D(`V = ${l}(${w})(${h})`), D(`= ${V}\\text{ in.}^{3}`), D(`SA = 2(${l})(${w}) + 2(${l})(${h}) + 2(${w})(${h})`), D(`= ${S}\\text{ in.}^{2}`)], c: n1(['Volume', 'Surface area'], [V, S]) }; }
  ],
  m: [
    r => { const rr = r.i(2, 12), h = r.i(4, 20), s = Math.hypot(rr, h), V = PI * rr * rr * h / 3, S = PI * rr * rr + PI * rr * s;
      return { q: `Find the volume and surface area of this cone. Round to one decimal place.${SH.cone('r = ' + rr + ' m', 'h = ' + h + ' m')}`, a: m(`V \\approx ${r1(V)}\\text{ m}^{3},\\ SA \\approx ${r1(S)}\\text{ m}^{2}`), s: [D(`V = \\frac{1}{3}\\pi(${rr})^{2}(${h})`), D(`\\approx ${r1(V)}\\text{ m}^{3}`), 'Slant height:', D(`s = \\sqrt{${rr}^{2} + ${h}^{2}}`), D(`s \\approx ${r2(s)}`), D(`SA = \\pi(${rr})^{2} + \\pi(${rr})(${r2(s)})`), D(`\\approx ${r1(S)}\\text{ m}^{2}`)], c: n1(['Volume', 'Surface area'], [V, S]) }; },
    r => { const rr = r.i(2, 20), V = 4 / 3 * PI * rr ** 3, S = 4 * PI * rr * rr;
      return { q: `Find the volume and surface area of this sphere. Round to one decimal place.${SH.sphere('r = ' + rr + ' cm')}`, a: m(`V \\approx ${r1(V)}\\text{ cm}^{3},\\ SA \\approx ${r1(S)}\\text{ cm}^{2}`), s: [D(`V = \\frac{4}{3}\\pi(${rr})^{3}`), D(`\\approx ${r1(V)}\\text{ cm}^{3}`), D(`SA = 4\\pi(${rr})^{2}`), D(`\\approx ${r1(S)}\\text{ cm}^{2}`)], c: n1(['Volume', 'Surface area'], [V, S]) }; }
  ],
  h: [
    r => { const rr = +(r.i(25, 50) / 10).toFixed(1), h = r.i(8, 16), S = PI * rr * rr + 2 * PI * rr * h;
      return { q: `Determine the surface area of this drinking glass (it has no top). Round to one decimal place.${SH.cyl('r = ' + rr + ' cm', h + ' cm')}`, a: m(`SA \\approx ${r1(S)}\\text{ cm}^{2}`), s: ['Only the bottom and the side:', D(`SA = \\pi r^{2} + 2\\pi rh`), D(`= \\pi(${rr})^{2} + 2\\pi(${rr})(${h})`), D(`\\approx ${r1(S)}\\text{ cm}^{2}`)], c: n0(S) }; },
    r => { const b = r.i(4, 20), h = r.i(4, 20), s = Math.hypot(h, b / 2), V = b * b * h / 3, S = b * b + 2 * b * s;
      return { q: `Find the volume and surface area of this square-based pyramid. Round to one decimal place.${SH.pyramid(b + ' m', 'h = ' + h + ' m')}`, a: m(`V \\approx ${r1(V)}\\text{ m}^{3},\\ SA \\approx ${r1(S)}\\text{ m}^{2}`), s: [D(`V = \\frac{1}{3}(${b})^{2}(${h})`), D(`\\approx ${r1(V)}\\text{ m}^{3}`), 'Slant height of each triangular face:', D(`s = \\sqrt{${h}^{2} + ${b / 2}^{2}}`), D(`s \\approx ${r2(s)}`), D(`SA = ${b}^{2} + 4\\left(\\frac{1}{2}\\right)(${b})(${r2(s)})`), D(`\\approx ${r1(S)}\\text{ m}^{2}`)], c: n1(['Volume', 'Surface area'], [V, S]) }; }
  ]
};
U2['2.3'] = {
  e: [
    r => { const l = +(r.i(80, 140) / 10).toFixed(1), w = r.i(4, 8), h = +(r.i(22, 32) / 10).toFixed(1), rh = r.i(1, 3); const V = l * w * h + w * rh / 2 * l;
      return { q: `How much air is inside this empty house? The base is a rectangular prism and the roof is a triangular prism. Round to one decimal place.${SH.house(l + ' m', w + ' m', h + ' m', rh + ' m')}`, a: m(`V \\approx ${r1(V)}\\text{ m}^{3}`), s: [D(`V_{\\text{base}} = ${l}(${w})(${h})`), D(`\\approx ${r1(l * w * h)}`), D(`V_{\\text{roof}} = \\frac{${w}(${rh})}{2}(${l})`), D(`\\approx ${r1(w * rh / 2 * l)}`), D(`V \\approx ${r1(V)}\\text{ m}^{3}`)], c: n0(V) }; }
  ],
  m: [
    r => { const L = r.i(30, 90), d = r.i(10, 30), rr = d / 2, V = PI * rr * rr * L + 4 / 3 * PI * rr ** 3;
      return { q: `A shipping tube is a cylinder with a hemisphere at each end. The cylinder part is ${L} cm long and the tube has a diameter of ${d} cm. Calculate the space inside the tube. Round to one decimal place.${SH.tube(L + ' cm', d + ' cm')}`, a: m(`V \\approx ${r1(V)}\\text{ cm}^{3}`), s: [D(`r = ${rr}`), D(`V_{\\text{cylinder}} = \\pi(${rr})^{2}(${L})`), D(`\\approx ${r1(PI * rr * rr * L)}`), 'The two hemispheres make one sphere:', D(`V_{\\text{sphere}} = \\frac{4}{3}\\pi(${rr})^{3}`), D(`\\approx ${r1(4 / 3 * PI * rr ** 3)}`), D(`V \\approx ${r1(V)}\\text{ cm}^{3}`)], c: n0(V) }; }
  ],
  h: [
    r => { const n = r.pick([3, 4, 5]), d = +(r.i(38, 70) / 10).toFixed(1), rr = d / 2, Vc = PI * rr * rr * n * d, Vb = n * 4 / 3 * PI * rr ** 3, E = Vc - Vb;
      return { q: `${n} balls, each with a diameter of ${d} cm, are packed tightly in a cylindrical tube. Find the volume of empty space in the tube. Round to one decimal place.${SH.balls(n, d + ' cm')}`, a: m(`\\approx ${r1(E)}\\text{ cm}^{3}`), s: [D(`r = ${rr}`), D(`h = ${n}(${d})`), D(`= ${r1(n * d)}`), D(`V_{\\text{tube}} = \\pi(${rr})^{2}(${r1(n * d)})`), D(`\\approx ${r1(Vc)}`), D(`V_{\\text{balls}} = ${n}\\left(\\frac{4}{3}\\pi(${rr})^{3}\\right)`), D(`\\approx ${r1(Vb)}`), D(`\\text{empty space} \\approx ${r1(Vc)} - ${r1(Vb)}`), D(`\\approx ${r1(E)}\\text{ cm}^{3}`)], c: n0(E) }; },
    r => { const B = r.i(3, 8), H0 = r.i(5, 12), b = +(B * r.pick([0.3, 0.4, 0.5])).toFixed(1), h = +(H0 * b / B).toFixed(2); const V = B * B * H0 / 3 - b * b * h / 3;
      return { q: `A frustum is a square-based pyramid with its tip cut off. The full pyramid had a base ${B} ft by ${B} ft and a height of ${H0} ft. The removed tip had a base ${b} ft by ${b} ft and a height of ${h} ft. Find the volume of the frustum. Round to one decimal place.${SH.frustum(B + ' ft', H0 + ' ft', b + ' ft', h + ' ft')}`, a: m(`V \\approx ${r1(V)}\\text{ ft}^{3}`), s: [D(`V_{\\text{full}} = \\frac{1}{3}(${B})^{2}(${H0})`), D(`\\approx ${r2(B * B * H0 / 3)}`), D(`V_{\\text{tip}} = \\frac{1}{3}(${b})^{2}(${h})`), D(`\\approx ${r2(b * b * h / 3)}`), D(`V \\approx ${r2(B * B * H0 / 3)} - ${r2(b * b * h / 3)}`), D(`\\approx ${r1(V)}\\text{ ft}^{3}`)], c: n0(V) }; }
  ]
};
U2['2.4'] = {
  e: [
    r => { const P0 = r.i(5, 40) * 4, s = P0 / 4;
      return { q: `Find the dimensions of the largest rectangular area that can be enclosed with a perimeter of ${P0} m. Calculate the area.${SH.rectP('l', 'w')}`, a: m(`${s}\\text{ m by } ${s}\\text{ m},\\ A = ${s * s}\\text{ m}^{2}`), s: ['For a fixed perimeter, a square gives the greatest area.', D(`s = \\frac{${P0}}{4}`), D(`= ${s}`), D(`A = ${s}^{2}`), D(`= ${s * s}\\text{ m}^{2}`)], c: n1(['Side (m)', 'Area (m²)'], [s, s * s]) }; }
  ],
  m: [
    r => { const F = r.i(5, 40) * 4, w = F / 4, l = F / 2;
      return { q: `A rectangular garden is fenced on three sides; the fourth side is a wall. There is ${F} m of fencing. Find the dimensions that give the greatest area, and the area.${SH.wall('l', 'w')}`, a: m(`w = ${w}\\text{ m},\\ l = ${l}\\text{ m},\\ A = ${w * l}\\text{ m}^{2}`), s: ['With one side against a wall, the greatest area occurs when the length is twice the width.', D(`w + l + w = ${F}`), D(`4w = ${F}`), D(`w = ${w}`), D(`l = ${l}`), D(`A = ${w}(${l})`), D(`= ${w * l}\\text{ m}^{2}`)], c: n1(['Width w (m)', 'Length l (m)', 'Area (m²)'], [w, l, w * l]) }; }
  ],
  h: [
    r => { const s = r.i(5, 40), A = s * s;
      return { q: `A rectangle must have an area of ${A} m². What dimensions give the least perimeter? What is that perimeter?${SH.rectP('l', 'w')}`, a: m(`${s}\\text{ m by } ${s}\\text{ m},\\ P = ${4 * s}\\text{ m}`), s: ['For a fixed area, a square has the least perimeter.', D(`s = \\sqrt{${A}}`), D(`= ${s}`), D(`P = 4(${s})`), D(`= ${4 * s}\\text{ m}`)], c: n1(['Side (m)', 'Perimeter (m)'], [s, 4 * s]) }; }
  ]
};
U2['2.5'] = {
  e: [
    r => { const s = r.i(5, 40), V = s ** 3;
      return { q: `State the dimensions that minimize the surface area of a closed box with a volume of ${X.big(V)} cm³. What is the surface area?${SH.box('l', 'w', 'h')}`, a: m(`${s}\\text{ cm} \\times ${s}\\text{ cm} \\times ${s}\\text{ cm},\\ SA = ${6 * s * s}\\text{ cm}^{2}`), s: ['A cube has the least surface area for a given volume.', D(`s = \\sqrt[3]{${V}}`), D(`= ${s}`), D(`SA = 6(${s})^{2}`), D(`= ${6 * s * s}\\text{ cm}^{2}`)], c: n1(['Side (cm)', 'Surface area (cm²)'], [s, 6 * s * s]) }; }
  ],
  m: [
    r => { const s = r.i(3, 20), S = 6 * s * s;
      return { q: `Determine the dimensions of the box with the greatest volume that has a surface area of ${S} cm². What is the volume?${SH.box('l', 'w', 'h')}`, a: m(`${s}\\text{ cm} \\times ${s}\\text{ cm} \\times ${s}\\text{ cm},\\ V = ${s ** 3}\\text{ cm}^{3}`), s: ['A cube has the greatest volume for a given surface area.', D(`6s^{2} = ${S}`), D(`s^{2} = ${s * s}`), D(`s = ${s}`), D(`V = ${s}^{3}`), D(`= ${s ** 3}\\text{ cm}^{3}`)], c: n1(['Side (cm)', 'Volume (cm³)'], [s, s ** 3]) }; }
  ],
  h: [
    r => { const V = r.pick([500, 1000, 1500, 2000, 750, 355]); const rr = Math.cbrt(V / (2 * PI)), h = 2 * rr, S = 2 * PI * rr * rr + 2 * PI * rr * h;
      return { q: `A closed cylindrical can must hold ${V} cm³. Find the radius and height that use the least material, and the surface area. Round to one decimal place.${SH.cyl('r', 'h')}`, a: m(`r \\approx ${r1(rr)}\\text{ cm},\\ h \\approx ${r1(h)}\\text{ cm},\\ SA \\approx ${r1(S)}\\text{ cm}^{2}`), s: ['The least surface area occurs when the height equals the diameter (h = 2r).', D(`V = \\pi r^{2}(2r)`), D(`${V} = 2\\pi r^{3}`), D(`r = \\sqrt[3]{\\frac{${V}}{2\\pi}}`), D(`r \\approx ${r1(rr)}`), D(`h \\approx ${r1(h)}`), D(`SA = 2\\pi r^{2} + 2\\pi rh`), D(`\\approx ${r1(S)}\\text{ cm}^{2}`)], c: n1(['Radius (cm)', 'Height (cm)', 'Surface area (cm²)'], [rr, h, S]) }; },
    r => { const x = r.i(4, 20) * 2, V = x * x * x / 2;
      return { q: `An open-top box with a square base must have a volume of ${X.big(V)} cm³. The least surface area occurs when the height is half the base length. Find the dimensions and the surface area.${SH.box('x', 'x', 'h')}`, a: m(`${x}\\text{ cm} \\times ${x}\\text{ cm} \\times ${x / 2}\\text{ cm},\\ SA = ${x * x + 4 * x * x / 2}\\text{ cm}^{2}`), s: [D(`x^{2}\\left(\\frac{x}{2}\\right) = ${V}`), D(`x^{3} = ${2 * V}`), D(`x = ${x}`), D(`h = ${x / 2}`), D(`SA = ${x}^{2} + 4(${x})(${x / 2})`), D(`= ${x * x + 2 * x * x}\\text{ cm}^{2}`)], c: n1(['Base length (cm)', 'Height (cm)', 'Surface area (cm²)'], [x, x / 2, 3 * x * x]) }; }
  ]
};

Object.assign(M.BANK, U, U2);
X.setLessons('1', [['1.1', 'Primary Trig Ratios: Finding Side Lengths'], ['1.2', 'Primary Trig Ratios: Finding Angles'], ['1.3', 'Trig Ratios: Obtuse Angles'], ['1.4', 'The Sine Law'], ['1.5', 'The Cosine Law'], ['1.6', 'Word Problems'], ['1.7', 'Word Problems II']]);
X.setLessons('2', [['2.1', 'Areas of Composite Shapes'], ['2.2', 'Volume and Surface Area'], ['2.3', 'Composite Figures'], ['2.4', 'Optimizing Perimeter and Area'], ['2.5', 'Optimizing Surface Area and Volume']]);
})();
