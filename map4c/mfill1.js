/* MAP4C: more question types (four per level) in every lesson, units 1-5 */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, X = M.HM, B = M.BANK;
const { Q, q, P, m, D, mc, num, nums, set, DESMOS } = H;
const { r1, r2, money, moneyT, sinD, cosD, tanD, tri, triFromSides, SH, TABLE, VT } = X;
const add = (L, lv, ...fns) => B[L][lv].push(...fns);
const deg = x => x * 180 / Math.PI;
const nv = (l, v, tol = 0.06) => ({ t: 'nums', labels: l, v, tol }), $n = v => num(v, 0.011), $ns = (l, v) => nv(l, v, 0.011);
const triN = (a, b, c, o, names = ['A', 'B', 'C']) => tri(triFromSides(a, b, c), { names, sides: [o.c || '', o.a || '', o.b || ''], angles: [o.A || '', o.B || '', o.C || ''] });
const T = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" dominant-baseline="middle" fill="#16233f" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`;
const svg = (w, h, body) => `<div class="fig"><svg viewBox="0 -6 ${w} ${h + 6}" width="${w}" height="${h}" style="max-width:100%;height:auto"><g fill="none" stroke="#16233f" stroke-width="1.8" font-family="Atkinson Hyperlegible, Arial, sans-serif" font-size="14">${body}</g></svg></div>`;
const cf = n => (n === 1 ? '' : n === -1 ? '-' : n);
const sg = c => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`);

/* ---------- 1.4 The Sine Law ---------- */
const r4 = x => (Math.round(x * 10000) / 10000).toFixed(4);
const rtri = (o) => tri([[0, 0], [o.w, 0], [o.w, o.h]], { sides: ['', o.opp || '', o.hyp || ''], angles: [o.ang || '', '', ''], right: 1, names: o.names || ['', '', ''] }).replace(/(<text[^>]*>)(<\/text>)/g, '');
const med = a => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const quart = a => { const s = a.slice().sort((x, y) => x - y), n = s.length, lo = s.slice(0, Math.floor(n / 2)), hi = s.slice(Math.ceil(n / 2)); return [med(lo), med(hi)]; };
function roots(fn, lo, hi, step = 0.002) { const out = []; let a = lo, fa = fn(a); for (let x = lo + step; x <= hi + 1e-12; x += step) { const fb = fn(x); if (fa === 0) out.push(a); else if (fa * fb < 0) { let l = a, h = x; for (let i = 0; i < 60; i++) { const mid = (l + h) / 2; if (fn(l) * fn(mid) <= 0) h = mid; else l = mid; } out.push((l + h) / 2); } a = x; fa = fb; } return out; }

/* ---------- 1.1 Trigonometric Ratios (find a side) ---------- */
add('1.1', 'e',
  r => { const th = r.i(20, 70), h = r.i(5, 30), opp = h * sinD(th), adj = h * cosD(th);
    return { q: `Find the length of side ${m('x')}, opposite the ${th}° angle. Round to one decimal place.${tri([[0, 0], [adj, 0], [adj, opp]], { sides: ['', 'x', h + ' cm'], angles: [th + '°', '', ''], right: 1 })}`, a: m(`x \\approx ${r1(opp)}\\text{ cm}`), s: [D(`\\sin ${th}^{\\circ} = \\frac{x}{${h}}`), D(`x = ${h}\\sin ${th}^{\\circ}`), D(`\\approx ${r1(opp)}\\text{ cm}`)], c: num(opp, 0.06) }; },
  r => { const th = r.i(20, 70), a = r.i(5, 30), o = a * tanD(th);
    return { q: `Find the length of side ${m('x')}. Round to one decimal place.${tri([[0, 0], [a, 0], [a, o]], { sides: [a + ' m', 'x', ''], angles: [th + '°', '', ''], right: 1 })}`, a: m(`x \\approx ${r1(o)}\\text{ m}`), s: [D(`\\tan ${th}^{\\circ} = \\frac{x}{${a}}`), D(`x = ${a}\\tan ${th}^{\\circ}`), D(`\\approx ${r1(o)}\\text{ m}`)], c: num(o, 0.06) }; });
add('1.1', 'm',
  r => { const th = r.i(20, 70), a = r.i(5, 30), h = a / cosD(th);
    return { q: `Find the length of the hypotenuse ${m('x')}. Round to one decimal place.${tri([[0, 0], [a, 0], [a, a * tanD(th)]], { sides: [a + ' cm', '', 'x'], angles: [th + '°', '', ''], right: 1 })}`, a: m(`x \\approx ${r1(h)}\\text{ cm}`), s: [D(`\\cos ${th}^{\\circ} = \\frac{${a}}{x}`), D(`x = \\frac{${a}}{\\cos ${th}^{\\circ}}`), D(`\\approx ${r1(h)}\\text{ cm}`)], c: num(h, 0.06) }; },
  r => { const th = r.i(25, 65), o = r.i(5, 25), a = o / tanD(th);
    return { q: `Find side ${m('x')}, adjacent to the ${th}° angle. Round to one decimal place.${tri([[0, 0], [a, 0], [a, o]], { sides: ['x', o + ' ft', ''], angles: [th + '°', '', ''], right: 1 })}`, a: m(`x \\approx ${r1(a)}\\text{ ft}`), s: [D(`\\tan ${th}^{\\circ} = \\frac{${o}}{x}`), D(`x = \\frac{${o}}{\\tan ${th}^{\\circ}}`), D(`\\approx ${r1(a)}\\text{ ft}`)], c: num(a, 0.06) }; });
add('1.1', 'h',
  r => { const th = r.i(15, 40), L = r.i(20, 80), h = L * sinD(th);
    return { q: `A zip line is ${L} m long and drops at an angle of ${th}° below the horizontal. How much lower is the end than the start? Round to one decimal place.${tri([[0, h], [L * cosD(th), 0], [0, 0]], { sides: [L + ' m', '', 'drop'], angles: ['', th + '°', ''], right: 2 })}`, a: m(`\\approx ${r1(h)}\\text{ m}`), s: ['The angle of depression at the start equals the angle at the bottom of the triangle (alternate angles).', D(`\\sin ${th}^{\\circ} = \\frac{h}{${L}}`), D(`h = ${L}\\sin ${th}^{\\circ}`), D(`\\approx ${r1(h)}\\text{ m}`)], c: num(h, 0.06) }; },
  r => { const th = r.i(30, 60), d = r.i(10, 40), eye = +(r.i(15, 18) / 10).toFixed(1), H0 = d * tanD(th) + eye;
    return { q: `A student stands ${d} m from a flagpole. Her eyes are ${eye} m above the ground and the angle of elevation to the top is ${th}°. How tall is the flagpole? Round to one decimal place.${tri([[0, 0], [d, 0], [d, d * tanD(th)]], { sides: [d + ' m', 'x', ''], angles: [th + '°', '', ''], right: 1 })}`, a: m(`\\approx ${r1(H0)}\\text{ m}`), s: [D(`\\tan ${th}^{\\circ} = \\frac{x}{${d}}`), D(`x = ${d}\\tan ${th}^{\\circ}`), D(`\\approx ${r1(d * tanD(th))}`), D(`\\text{height} \\approx ${r1(d * tanD(th))} + ${eye}`), D(`\\approx ${r1(H0)}\\text{ m}`)], c: num(H0, 0.11) }; });

/* ---------- 1.2 Find an Angle ---------- */
add('1.2', 'e',
  r => { const v = +(r.i(100, 950) / 1000).toFixed(3), th = deg(Math.asin(v));
    return { q: `Find ${m('\\theta')} to the nearest degree: ${m(`\\sin\\theta = ${v}`)}`, a: m(`\\theta \\approx ${Math.round(th)}^{\\circ}`), s: [D(`\\theta = \\sin^{-1}(${v})`), D(`\\approx ${Math.round(th)}^{\\circ}`)], c: num(th, 0.6) }; },
  r => { const v = +(r.i(20, 400) / 100).toFixed(2), th = deg(Math.atan(v));
    return { q: `Find ${m('\\theta')} to the nearest degree: ${m(`\\tan\\theta = ${v}`)}`, a: m(`\\theta \\approx ${Math.round(th)}^{\\circ}`), s: [D(`\\theta = \\tan^{-1}(${v})`), D(`\\approx ${Math.round(th)}^{\\circ}`)], c: num(th, 0.6) }; });
add('1.2', 'm',
  r => { const o = r.i(3, 20), h = o + r.i(2, 20), th = deg(Math.asin(o / h)), a = Math.sqrt(h * h - o * o);
    return { q: `Find ${m('\\theta')}. Round to one decimal place.${tri([[0, 0], [a, 0], [a, o]], { sides: ['', o + ' m', h + ' m'], angles: ['θ', '', ''], right: 1 })}`, a: m(`\\theta \\approx ${r1(th)}^{\\circ}`), s: [D(`\\sin\\theta = \\frac{${o}}{${h}}`), D(`\\theta = \\sin^{-1}\\left(\\frac{${o}}{${h}}\\right)`), D(`\\approx ${r1(th)}^{\\circ}`)], c: num(th, 0.06) }; },
  r => { const a = r.i(3, 20), o = r.i(3, 20), th = deg(Math.atan(o / a));
    return { q: `A road rises ${o} m over a horizontal distance of ${a * 10} m. What angle does the road make with the horizontal? Round to one decimal place.${tri([[0, 0], [a * 10, 0], [a * 10, o * 3]], { sides: [a * 10 + ' m', o + ' m', ''], angles: ['θ', '', ''], right: 1 })}`, a: m(`\\theta \\approx ${r1(deg(Math.atan(o / (a * 10))))}^{\\circ}`), s: [D(`\\tan\\theta = \\frac{${o}}{${a * 10}}`), D(`\\theta \\approx ${r1(deg(Math.atan(o / (a * 10))))}^{\\circ}`)], c: num(deg(Math.atan(o / (a * 10))), 0.06) }; });
add('1.2', 'h',
  r => { const h = r.i(20, 100), d = r.i(20, 200), th = deg(Math.atan(h / d));
    return { q: `A drone hovers ${h} m above the ground. A person stands ${d} m from the point directly below it. Find the angle of elevation from the person to the drone. Round to one decimal place.${tri([[0, 0], [d, 0], [d, h]], { sides: [d + ' m', h + ' m', ''], angles: ['θ', '', ''], right: 1 })}`, a: m(`\\approx ${r1(th)}^{\\circ}`), s: [D(`\\tan\\theta = \\frac{${h}}{${d}}`), D(`\\theta \\approx ${r1(th)}^{\\circ}`)], c: num(th, 0.06) }; },
  r => { const L = r.i(6, 12), a = +(L * r.i(20, 30) / 100).toFixed(1), th = deg(Math.acos(a / L)), safe = th >= 70 && th <= 76;
    return { q: `A ${L} m ladder has its foot ${a} m from a wall. Safety rules say the angle with the ground should be between 70° and 76°. Find the angle (one decimal place). Is it safe?${tri([[0, 0], [a, 0], [a, Math.sqrt(L * L - a * a)]].map(([x, y]) => [a - x, y]), { sides: [a + ' m', '', L + ' m'], angles: ['θ', '', ''], right: 1 })}`, a: m(`\\approx ${r1(th)}^{\\circ}`) + `; ${safe ? 'yes' : 'no'}`, s: [D(`\\cos\\theta = \\frac{${a}}{${L}}`), D(`\\theta \\approx ${r1(th)}^{\\circ}`), safe ? 'It is between 70° and 76°, so it is safe.' : 'It is not between 70° and 76°, so it is not safe.'], c: num(th, 0.06) }; });

/* ---------- 1.3 Trigonometric Ratios of Obtuse Angles ---------- */
add('1.3', 'e',
  r => { const a = r.i(95, 175), s = sinD(a);
    return { q: `Is ${m(`\\sin ${a}^{\\circ}`)} positive or negative? Find its value to four decimal places.`, a: `positive; ${m(r4(s))}`, s: ['For angles between 90° and 180°, sine is positive and cosine and tangent are negative.', D(`\\sin ${a}^{\\circ} \\approx ${r4(s)}`)], c: num(s, 0.0006) }; },
  r => { const a = r.i(10, 85);
    return { q: `Find the obtuse angle that has the same sine as ${a}°.`, a: m(`${180 - a}^{\\circ}`), s: [D(`\\sin\\theta = \\sin(180^{\\circ} - \\theta)`), D(`180^{\\circ} - ${a}^{\\circ} = ${180 - a}^{\\circ}`)], c: num(180 - a) }; });
add('1.3', 'm',
  r => { const v = +(r.i(10, 95) / 100).toFixed(2), a = deg(Math.asin(v));
    return { q: `${m('\\angle A')} is obtuse and ${m(`\\sin A = ${v}`)}. Find ${m('\\angle A')} to the nearest degree.`, a: m(`\\approx ${Math.round(180 - a)}^{\\circ}`), s: [D(`\\sin^{-1}(${v}) \\approx ${Math.round(a)}^{\\circ}`), 'This is the acute angle. The obtuse angle with the same sine is:', D(`180^{\\circ} - ${Math.round(a)}^{\\circ} = ${180 - Math.round(a)}^{\\circ}`)], c: num(180 - a, 0.6) }; },
  r => { const a = r.i(95, 175), c0 = cosD(a), t0 = tanD(a);
    return { q: `Determine ${m(`\\cos ${a}^{\\circ}`)} and ${m(`\\tan ${a}^{\\circ}`)} to four decimal places. Are they positive or negative?`, a: m(`${r4(c0)},\\ ${r4(t0)}`) + '; both negative', s: [D(`\\cos ${a}^{\\circ} \\approx ${r4(c0)}`), D(`\\tan ${a}^{\\circ} \\approx ${r4(t0)}`), 'In the second quadrant (90° to 180°), cosine and tangent are negative.'], c: nv(['cos', 'tan'], [c0, t0], 0.0006) }; });
add('1.3', 'h',
  r => { const a = r.i(95, 170), x = r.i(-12, -2), y = r.i(2, 12), rr = Math.hypot(x, y);
    return { q: `The point ${m(`(${x}, ${y})`)} is on the terminal arm of an angle in standard position. Find ${m('r')} to two decimal places and the angle to the nearest degree.`, a: m(`r \\approx ${r2(rr)},\\ \\theta \\approx ${Math.round(180 - deg(Math.atan(y / -x)))}^{\\circ}`), s: [D(`r = \\sqrt{(${x})^{2} + ${y}^{2}}`), D(`\\approx ${r2(rr)}`), D(`\\text{reference angle} = \\tan^{-1}\\frac{${y}}{${-x}}`), D(`\\approx ${r1(deg(Math.atan(y / -x)))}^{\\circ}`), 'The point is in quadrant II:', D(`\\theta \\approx 180^{\\circ} - ${r1(deg(Math.atan(y / -x)))}^{\\circ}`), D(`\\approx ${Math.round(180 - deg(Math.atan(y / -x)))}^{\\circ}`)], c: nv(['r', 'θ (°)'], [rr, 180 - deg(Math.atan(y / -x))], 0.6) }; },
  r => { const a = r.i(10, 80), b = 180 - a;
    return { q: `Show that ${m(`\\sin ${a}^{\\circ} = \\sin ${b}^{\\circ}`)} and ${m(`\\cos ${a}^{\\circ} = -\\cos ${b}^{\\circ}`)} by evaluating each to four decimal places.`, a: m(`${r4(sinD(a))},\\ ${r4(cosD(a))}`), s: [D(`\\sin ${a}^{\\circ} \\approx ${r4(sinD(a))}`), D(`\\sin ${b}^{\\circ} \\approx ${r4(sinD(b))}`), D(`\\cos ${a}^{\\circ} \\approx ${r4(cosD(a))}`), D(`\\cos ${b}^{\\circ} \\approx ${r4(cosD(b))}`), 'The sines are equal and the cosines are opposites.'], c: nv(['sin', 'cos'], [sinD(a), cosD(a)], 0.0006) }; });

/* ---------- 1.7 Solve Problems (sine and cosine law) ---------- */
add('1.7', 'e',
  r => { const a = r.i(8, 20), b = r.i(8, 20), C0 = r.i(40, 130), c = Math.sqrt(a * a + b * b - 2 * a * b * cosD(C0));
    return { q: `Two sides of a triangular garden are ${a} m and ${b} m, with an angle of ${C0}° between them. How long is the third side? Round to one decimal place.${triN(a, b, c, { a: a + ' m', b: b + ' m', C: C0 + '°', c: 'c' })}`, a: m(`\\approx ${r1(c)}\\text{ m}`), s: [D(`c^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${C0}^{\\circ}`), D(`c \\approx ${r1(c)}\\text{ m}`)], c: num(c, 0.06) }; },
  r => { const A0 = r.i(30, 70), B0 = r.i(30, 70), c = r.i(50, 200), C0 = 180 - A0 - B0, a = c * sinD(A0) / sinD(C0), b = c * sinD(B0) / sinD(C0);
    return { q: `Two points A and B on a riverbank are ${c} m apart. A rock C on the other side has ${m(`\\angle A = ${A0}^{\\circ}`)} and ${m(`\\angle B = ${B0}^{\\circ}`)}. Find the distance AC. Round to one decimal place.${triN(a, b, c, { A: A0 + '°', B: B0 + '°', c: c + ' m' })}`, a: m(`\\approx ${r1(b)}\\text{ m}`), s: [D(`\\angle C = 180^{\\circ} - ${A0}^{\\circ} - ${B0}^{\\circ}`), D(`= ${C0}^{\\circ}`), D(`\\frac{AC}{\\sin ${B0}^{\\circ}} = \\frac{${c}}{\\sin ${C0}^{\\circ}}`), D(`AC \\approx ${r1(b)}\\text{ m}`)], c: num(b, 0.06) }; });
add('1.7', 'm',
  r => { let a, b, c; do { a = r.i(5, 20); b = r.i(5, 20); c = r.i(5, 20); } while (a >= b + c || b >= a + c || c >= a + b); const C0 = deg(Math.acos((a * a + b * b - c * c) / (2 * a * b)));
    return { q: `A triangular sail has sides ${a} m, ${b} m and ${c} m. Find the angle between the ${a} m and ${b} m sides, to one decimal place.${triN(a, b, c, { a: a + ' m', b: b + ' m', c: c + ' m', C: 'θ' })}`, a: m(`\\approx ${r1(C0)}^{\\circ}`), s: [D(`\\cos\\theta = \\frac{${a}^{2} + ${b}^{2} - ${c}^{2}}{2(${a})(${b})}`), D(`\\theta \\approx ${r1(C0)}^{\\circ}`)], c: num(C0, 0.06) }; },
  r => { const s1 = r.i(10, 30), s2 = r.i(10, 30), t = r.i(2, 4), ang = r.i(40, 120), d1 = s1 * t, d2v = s2 * t, D0 = Math.sqrt(d1 * d1 + d2v * d2v - 2 * d1 * d2v * cosD(ang));
    return { q: `Two cyclists leave the same point at ${s1} km/h and ${s2} km/h on roads that meet at ${ang}°. How far apart are they after ${t} h? Round to one decimal place.${triN(D0, d2v, d1, { c: d1 + ' km', b: d2v + ' km', A: ang + '°', a: 'd' })}`, a: m(`\\approx ${r1(D0)}\\text{ km}`), s: [D(`${s1} \\times ${t} = ${d1}\\text{ km}`), D(`${s2} \\times ${t} = ${d2v}\\text{ km}`), D(`d^{2} = ${d1}^{2} + ${d2v}^{2} - 2(${d1})(${d2v})\\cos ${ang}^{\\circ}`), D(`d \\approx ${r1(D0)}\\text{ km}`)], c: num(D0, 0.06) }; });
add('1.7', 'h',
  r => { const d = r.i(20, 60), a1 = r.i(20, 35), a2 = a1 + r.i(10, 25), x = d * sinD(a1) / sinD(a2 - a1), h = x * sinD(a2);
    return { q: `From point A, the angle of elevation to the top of a cliff is ${a1}°. From point B, ${d} m closer, it is ${a2}°. Use the sine law to find the height of the cliff. Round to one decimal place.${svg(280, 170, `<line x1="10" y1="150" x2="270" y2="150"/><line x1="240" y1="150" x2="240" y2="30" stroke-width="3"/><line x1="20" y1="150" x2="240" y2="30" stroke-dasharray="4 3" stroke-width="1"/><line x1="120" y1="150" x2="240" y2="30" stroke-dasharray="4 3" stroke-width="1"/>` + T(20, 162, 'A') + T(120, 162, 'B') + T(70, 162, d + ' m') + T(58, 140, a1 + '°') + T(150, 140, a2 + '°') + T(250, 90, 'h', 'start'))}`, a: m(`\\approx ${r1(h)}\\text{ m}`), s: [D(`\\text{angle at the top} = ${a2}^{\\circ} - ${a1}^{\\circ}`), D(`= ${a2 - a1}^{\\circ}`), D(`\\frac{BT}{\\sin ${a1}^{\\circ}} = \\frac{${d}}{\\sin ${a2 - a1}^{\\circ}}`), D(`BT \\approx ${r1(x)}`), D(`h = ${r1(x)}\\sin ${a2}^{\\circ}`), D(`\\approx ${r1(h)}\\text{ m}`)], c: num(h, 0.15) }; },
  r => { const a = r.i(200, 400), b = r.i(200, 400), C0 = r.i(50, 110), c = Math.sqrt(a * a + b * b - 2 * a * b * cosD(C0)), A0 = deg(Math.asin(a * sinD(C0) / c));
    return { q: `A surveyor measures ${a} m and ${b} m from point S to two ends of a lake, with an angle of ${C0}° between them. Find the length of the lake and the angle at the ${b} m end. Round to one decimal place.${triN(a, b, c, { a: a + ' m', b: b + ' m', C: C0 + '°', c: 'L' }, ['A', 'B', 'S'])}`, a: m(`L \\approx ${r1(c)}\\text{ m},\\ ${r1(A0)}^{\\circ}`), s: [D(`L^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${C0}^{\\circ}`), D(`L \\approx ${r1(c)}\\text{ m}`), D(`\\frac{\\sin A}{${a}} = \\frac{\\sin ${C0}^{\\circ}}{${r1(c)}}`), D(`A \\approx ${r1(A0)}^{\\circ}`)], c: nv(['Length (m)', 'Angle (°)'], [c, A0], 0.15) }; });

/* ---------- 2.1 Area of Composite Shapes ---------- */
add('2.1', 'e',
  r => { const a = r.i(4, 12), b = a + r.i(2, 10), h = r.i(3, 10), A = (a + b) * h / 2;
    return { q: `A garden bed is a trapezoid with parallel sides ${a} m and ${b} m and height ${h} m. Find its area.${SH.trap(a + ' m', b + ' m', h + ' m')}`, a: m(`${A}\\text{ m}^{2}`), s: [D('A = \\frac{(a + b)h}{2}'), D(`= \\frac{(${a} + ${b})(${h})}{2}`), D(`= ${A}\\text{ m}^{2}`)], c: num(A) }; },
  r => { const w = r.i(4, 14), h = r.i(3, 10), t = r.i(2, 6), A = w * h + w * t / 2;
    return { q: `Find the area of the front of this shed (a rectangle with a triangle on top).${SH.rectTri(w + ' m', h + ' m', t + ' m')}`, a: m(`${A}\\text{ m}^{2}`), s: [D(`A = ${w}(${h}) + \\frac{1}{2}(${w})(${t})`), D(`= ${w * h} + ${w * t / 2}`), D(`= ${A}\\text{ m}^{2}`)], c: num(A) }; });
add('2.1', 'm',
  r => { const w = r.i(4, 12) * 2, h = r.i(4, 15), A = w * h + Math.PI * (w / 2) ** 2 / 2, Pm = w + 2 * h + Math.PI * w / 2;
    return { q: `A window is a rectangle with a semicircle on top. Find its perimeter (trim length). Round to one decimal place.${SH.rectSemi(w + ' dm', h + ' dm')}`, a: m(`\\approx ${r1(Pm)}\\text{ dm}`), s: [`The perimeter is the bottom, two sides and the semicircular arc.`, D(`P = ${w} + 2(${h}) + \\frac{\\pi(${w})}{2}`), D(`\\approx ${r1(Pm)}\\text{ dm}`)], c: num(Pm, 0.06) }; },
  r => { const w = r.i(10, 30), h = r.i(8, 20), rr = r.i(1, Math.floor(Math.min(w, h) / 2) - 1), A = w * h - Math.PI * rr * rr, c = r.pick([2.5, 3.5, 4.25]);
    return { q: `A metal plate has a circular hole. Paint costs ${moneyT(c)} per cm². Find the area to be painted (one decimal place) and the cost.${SH.rectHole(w + ' cm', h + ' cm', 'r = ' + rr + ' cm')}`, a: m(`\\approx ${r1(A)}\\text{ cm}^{2},\\ ${money(A * c)}`), s: [D(`A = ${w}(${h}) - \\pi(${rr})^{2}`), D(`\\approx ${r1(A)}\\text{ cm}^{2}`), D(`\\text{cost} \\approx ${r2(A)} \\times ${c}`), D(`\\approx ${money(A * c)}`)], c: nv(['Area (cm²)', 'Cost ($)'], [A, A * c], 0.6) }; });
add('2.1', 'h',
  r => { const l = r.i(40, 100), d = r.i(20, 60), P0 = 2 * l + Math.PI * d, A = l * d + Math.PI * (d / 2) ** 2;
    return { q: `A running track has two straight sides of ${l} m joined by semicircles with a diameter of ${d} m. Find the length of one lap and the area inside the track. Round to one decimal place.${SH.track(l + ' m', d + ' m')}`, a: m(`\\approx ${r1(P0)}\\text{ m},\\ \\approx ${r1(A)}\\text{ m}^{2}`), s: [D(`P = 2(${l}) + \\pi(${d})`), D(`\\approx ${r1(P0)}\\text{ m}`), D(`A = ${l}(${d}) + \\pi\\left(\\frac{${d}}{2}\\right)^{2}`), D(`\\approx ${r1(A)}\\text{ m}^{2}`)], c: nv(['Lap (m)', 'Area (m²)'], [P0, A], 0.15) }; },
  r => { const a = r.i(3, 8), c = a + r.i(3, 8), dd = r.i(2, 6), b = dd + r.i(3, 8), A = a * (b - dd) + c * dd, box = r.pick([1.5, 2, 2.5]), n = Math.ceil(A / box), cost = r.pick([45, 60, 75]);
    return { q: `An L-shaped room is shown. Flooring comes in boxes that cover ${box} m², at ${moneyT(cost)} per box. How many boxes are needed, and what do they cost before tax?${SH.lshape(a + ' m', b + ' m', c + ' m', dd + ' m')}`, a: m(`${n}\\text{ boxes},\\ ${money(n * cost)}`), s: [D(`A = ${a}(${b} - ${dd}) + ${c}(${dd})`), D(`= ${A}\\text{ m}^{2}`), D(`\\frac{${A}}{${box}} \\approx ${r2(A / box)}`), `Round up to ${n} boxes.`, D(`${n} \\times ${cost} = ${money(n * cost)}`)], c: nums(['Boxes', 'Cost ($)'], [n, n * cost]) }; });

/* ---------- 2.5 Optimizing Volume and Surface Area ---------- */
add('2.5', 'e',
  r => { const s = r.i(5, 30), V = s ** 3, SA = 6 * s * s;
    return { q: `A closed box must have a volume of ${V} cm³. What dimensions give the least surface area, and what is that surface area?${SH.box('s', 's', 's')}`, a: m(`${s} \\times ${s} \\times ${s}\\text{ cm},\\ ${SA}\\text{ cm}^{2}`), s: ['For a fixed volume, a cube has the least surface area.', D(`s = \\sqrt[3]{${V}}`), D(`= ${s}`), D(`SA = 6(${s})^{2}`), D(`= ${SA}\\text{ cm}^{2}`)], c: nums(['Side (cm)', 'Surface area (cm²)'], [s, SA]) }; },
  r => { const s = r.i(5, 20), SA = 6 * s * s, V = s ** 3;
    return { q: `A closed box has a surface area of ${SA} cm². What is the greatest volume it can have?${SH.box('s', 's', 's')}`, a: m(`${V}\\text{ cm}^{3}`), s: ['For a fixed surface area, a cube has the greatest volume.', D(`6s^{2} = ${SA}`), D(`s^{2} = ${s * s}`), D(`s = ${s}`), D(`V = ${s}^{3}`), D(`= ${V}\\text{ cm}^{3}`)], c: num(V) }; });
add('2.5', 'm',
  r => { const V = r.pick([500, 1000, 1500, 2000]), rr = Math.cbrt(V / (2 * Math.PI)), h = 2 * rr, SA = 2 * Math.PI * rr * rr + 2 * Math.PI * rr * h;
    return { q: `A closed cylinder must hold ${V} cm³. The least surface area occurs when the height equals the diameter. Find the radius and the surface area. Round to one decimal place.${SH.cyl('r', 'h = 2r')}`, a: m(`r \\approx ${r1(rr)}\\text{ cm},\\ SA \\approx ${r1(SA)}\\text{ cm}^{2}`), s: [D(`V = \\pi r^{2}(2r)`), D(`${V} = 2\\pi r^{3}`), D(`r = \\sqrt[3]{\\frac{${V}}{2\\pi}}`), D(`\\approx ${r1(rr)}\\text{ cm}`), D(`SA = 2\\pi r^{2} + 2\\pi r(2r)`), D(`\\approx ${r1(SA)}\\text{ cm}^{2}`)], c: nv(['Radius (cm)', 'Surface area (cm²)'], [rr, SA], 0.15) }; },
  r => { const opts = r.pick([[[4, 4, 4], [8, 2, 4], [16, 2, 2]], [[6, 6, 6], [12, 3, 6], [9, 4, 6]], [[5, 5, 5], [25, 1, 5], [10, 5, 2.5]]]), rows = opts.map(([l, w, h]) => [l, w, h, 2 * (l * w + l * h + w * h)]), best = rows.reduce((a, b) => (b[3] < a[3] ? b : a));
    return { q: `Each box has the same volume. Which one uses the least material (surface area)?${TABLE(['Box', 'Dimensions (cm)'], rows.map((o, i) => [String.fromCharCode(65 + i), `${o[0]} × ${o[1]} × ${o[2]}`]))}`, a: `${best[0]} × ${best[1]} × ${best[2]} cm`, s: [...rows.map(o => D(`2(${o[0]} \\times ${o[1]} + ${o[0]} \\times ${o[2]} + ${o[1]} \\times ${o[2]}) = ${o[3]}`)), 'The cube uses the least material.'], c: mc(r, `${best[0]} × ${best[1]} × ${best[2]} cm`, rows.filter(o => o !== best).map(o => `${o[0]} × ${o[1]} × ${o[2]} cm`)) }; });
add('2.5', 'h',
  r => { const SA = r.pick([300, 600, 900]), rr = Math.sqrt(SA / (6 * Math.PI)), h = 2 * rr, V = Math.PI * rr * rr * h;
    return { q: `A closed cylinder has a surface area of ${SA} cm². The greatest volume occurs when the height equals the diameter. Find the radius, height and volume. Round to one decimal place.${SH.cyl('r', 'h = 2r')}`, a: m(`r \\approx ${r1(rr)},\\ h \\approx ${r1(h)}\\text{ cm},\\ V \\approx ${r1(V)}\\text{ cm}^{3}`), s: [D(`SA = 2\\pi r^{2} + 2\\pi r(2r)`), D(`${SA} = 6\\pi r^{2}`), D(`r = \\sqrt{\\frac{${SA}}{6\\pi}}`), D(`\\approx ${r1(rr)}`), D(`h \\approx ${r1(h)}`), D(`V = \\pi r^{2}h`), D(`\\approx ${r1(V)}\\text{ cm}^{3}`)], c: nv(['Radius (cm)', 'Height (cm)', 'Volume (cm³)'], [rr, h, V], 0.2) }; },
  r => { const b = r.i(4, 12) * 2, h = b / 2, V = b * b * h, SA = b * b + 4 * b * h;
    return { q: `An open-top box with a square base must hold ${V} cm³. The least material is used when the height is half the base length. Find the dimensions and the surface area.${SH.box('b', 'b', 'h')}`, a: m(`${b} \\times ${b} \\times ${h}\\text{ cm},\\ ${SA}\\text{ cm}^{2}`), s: [D(`V = b^{2}\\left(\\frac{b}{2}\\right)`), D(`${V} = \\frac{b^{3}}{2}`), D(`b^{3} = ${2 * V}`), D(`b = ${b}`), D(`h = ${h}`), D(`SA = ${b}^{2} + 4(${b})(${h})`), D(`= ${SA}\\text{ cm}^{2}`)], c: nums(['Base (cm)', 'Height (cm)', 'SA (cm²)'], [b, h, SA]) }; });

/* ---------- 3.1 Types of data, mean, median, mode ---------- */
add('3.1', 'e',
  r => { const d = Array.from({ length: r.i(6, 9) }, () => r.i(2, 30)), mn = mean(d);
    return { q: `Find the mean of: ${d.join(', ')}. Round to two decimal places if needed.`, a: m(`${r2(mn)}`), s: [D(`\\frac{${d.join(' + ')}}{${d.length}}`), D(`= \\frac{${d.reduce((a, b) => a + b, 0)}}{${d.length}}`), D(`\\approx ${r2(mn)}`)], c: num(mn, 0.006) }; },
  r => { const S = r.pick([['Favourite colour', 'categorical'], ['Number of siblings', 'numerical (discrete)'], ['Height in cm', 'numerical (continuous)'], ['Postal code', 'categorical'], ['Time to run 100 m', 'numerical (continuous)'], ['Number of cars in a lot', 'numerical (discrete)']]);
    return { q: `Classify the data: "${S[0]}". Is it categorical, numerical (discrete) or numerical (continuous)?`, a: S[1], s: [S[1] === 'categorical' ? 'The data are names or labels, not measurements.' : S[1].includes('discrete') ? 'The data are counts (whole numbers).' : 'The data are measurements that can take any value in a range.'], c: mc(r, S[1], ['categorical', 'numerical (discrete)', 'numerical (continuous)'].filter(o => o !== S[1])) }; });
add('3.1', 'm',
  r => { const d = Array.from({ length: r.i(7, 10) }, () => r.i(10, 60)), md = med(d);
    return { q: `Find the median of: ${d.join(', ')}.`, a: m(String(md)), s: [`Order the data: ${d.slice().sort((a, b) => a - b).join(', ')}.`, d.length % 2 ? 'The median is the middle value:' : 'The median is the mean of the two middle values:', D(`${md}`)], c: num(md) }; },
  r => { const marks = [r.i(60, 95), r.i(60, 95), r.i(60, 95)], w = r.pick([[0.3, 0.3, 0.4], [0.25, 0.25, 0.5], [0.2, 0.5, 0.3]]), wm = marks.reduce((a, x, i) => a + x * w[i], 0);
    return { q: `Tests are worth ${w[0] * 100}%, assignments ${w[1] * 100}% and the exam ${w[2] * 100}%. A student has ${marks[0]}% on tests, ${marks[1]}% on assignments and ${marks[2]}% on the exam. Find the weighted mean, to one decimal place.`, a: m(`${r1(wm)}\\%`), s: [D(`${marks[0]}(${w[0]}) + ${marks[1]}(${w[1]}) + ${marks[2]}(${w[2]})`), D(`= ${r1(wm)}\\%`)], c: num(wm, 0.06) }; });
add('3.1', 'h',
  r => { const d = Array.from({ length: 7 }, () => r.i(20, 40)), out = r.i(90, 150), all = [...d, out];
    return { q: `A data set is ${all.join(', ')}. Find the mean and median. Which better represents the data, and why?`, a: m(`${r2(mean(all))},\\ ${med(all)}`) + '; the median, because the outlier pulls the mean up', s: [D(`\\text{mean} = \\frac{${all.reduce((a, b) => a + b, 0)}}{8}`), D(`\\approx ${r2(mean(all))}`), D(`\\text{median} = ${med(all)}`), `The value ${out} is an outlier, so the median is a better measure of the centre.`], c: nv(['Mean', 'Median'], [mean(all), med(all)], 0.006) }; },
  r => { const vals = [0, 1, 2, 3, 4], f = vals.map(() => r.i(1, 12)), n = f.reduce((a, b) => a + b, 0), mn = vals.reduce((a, v, i) => a + v * f[i], 0) / n;
    return { q: `The table shows the number of books students read last month. Find the mean, to two decimal places.${TABLE(['Books', 'Frequency'], vals.map((v, i) => [v, f[i]]))}`, a: m(`\\approx ${r2(mn)}`), s: [D(`\\text{mean} = \\frac{${vals.map((v, i) => `${v}(${f[i]})`).join(' + ')}}{${n}}`), D(`= \\frac{${vals.reduce((a, v, i) => a + v * f[i], 0)}}{${n}}`), D(`\\approx ${r2(mn)}`)], c: num(mn, 0.006) }; });

/* ---------- 3.2 Two-variable data and correlation ---------- */
add('3.2', 'e',
  r => { const S = r.pick([['hours studied', 'test mark', 'test mark'], ['temperature', 'ice cream sales', 'ice cream sales'], ['distance driven', 'fuel used', 'fuel used'], ['age of a car', 'value of the car', 'value of the car']]);
    return { q: `In a study of ${S[0]} and ${S[1]}, which is the dependent variable?`, a: S[2], s: [`The dependent variable is the one that is affected: ${S[2]}.`], c: mc(r, S[2], [S[0], 'neither', 'both']) }; },
  r => { const S = r.pick([['The older a car is, the less it is worth.', 'negative'], ['Taller people tend to have bigger shoe sizes.', 'positive'], ['A person\'s shoe size and their phone number.', 'none'], ['More hours of exercise, lower resting heart rate.', 'negative'], ['More hours worked, more pay.', 'positive']]);
    return { q: `What type of correlation would you expect? ${S[0]}`, a: S[1], s: [S[1] === 'positive' ? 'As one increases, the other tends to increase.' : S[1] === 'negative' ? 'As one increases, the other tends to decrease.' : 'There is no reason for the variables to be related.'], c: mc(r, S[1], ['positive', 'negative', 'none'].filter(o => o !== S[1])) }; });
add('3.2', 'm',
  r => { const v = r.pick([-0.95, -0.72, -0.45, -0.1, 0.05, 0.38, 0.62, 0.88, 0.97]), str = Math.abs(v) >= 0.67 ? 'strong' : Math.abs(v) >= 0.33 ? 'moderate' : 'weak (little or none)', dir = v > 0 ? 'positive' : 'negative', ans = Math.abs(v) < 0.33 ? 'weak or no correlation' : `${str} ${dir}`;
    return { q: `Describe the correlation for ${m(`r = ${v}`)}.`, a: ans, s: [`|r| close to 1 means strong; close to 0 means weak. The sign gives the direction.`, ans], c: mc(r, ans, ['strong positive', 'strong negative', 'moderate positive', 'moderate negative', 'weak or no correlation'].filter(o => o !== ans).slice(0, 3)) }; },
  r => { const S = r.pick([['Cities with more firefighters have more fires.', 'common cause (city size)'], ['Ice cream sales and drownings both rise in summer.', 'common cause (hot weather)'], ['People who own more pens score higher on tests.', 'accidental or a hidden variable']]);
    return { q: `"${S[0]}" Does one variable cause the other? Explain.`, a: `No; likely a ${S[1]}.`, s: ['Correlation does not prove cause and effect.', `A ${S[1]} explains the relationship.`], c: mc(r, `No; likely a ${S[1]}.`, ['Yes, one directly causes the other.', 'Yes, because the correlation is strong.']) }; });
add('3.2', 'h',
  r => { const xs = [1, 2, 3, 4, 5, 6, 7], mm = r.nz(-4, 4), b = r.i(10, 40), ys = xs.map(x => mm * x + b + r.i(-3, 3)), n = xs.length, sx = xs.reduce((a, c) => a + c, 0), sy = ys.reduce((a, c) => a + c, 0), sxy = xs.reduce((a, x, i) => a + x * ys[i], 0), sxx = xs.reduce((a, x) => a + x * x, 0), syy = ys.reduce((a, y) => a + y * y, 0), rr = (n * sxy - sx * sy) / Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
    return { q: `${DESMOS}Find the correlation coefficient ${m('r')} for this data, to two decimal places, and describe the correlation.${VT('x', 'y', xs, ys)}`, a: m(`r \\approx ${r2(rr)}`), s: [`Enter the data in a Desmos table and use ${m('y_{1} \\sim mx_{1} + b')}:`, D(`r \\approx ${r2(rr)}`), `${Math.abs(rr) >= 0.67 ? 'Strong' : Math.abs(rr) >= 0.33 ? 'Moderate' : 'Weak'} ${rr > 0 ? 'positive' : 'negative'} correlation.`], c: num(rr, 0.011) }; },
  r => { const xs = [2, 3, 4, 5, 6, 7, 8], mm = r.pick([2, 3, 4]), ys = xs.map(x => mm * x + 5), k = r.i(1, 5); ys[k] += r.pick([20, -15, 25]);
    return { q: `Which point is an outlier?${VT('x', 'y', xs, ys)}`, a: m(`(${xs[k]}, ${ys[k]})`), s: [`The other points follow ${m(`y = ${mm}x + 5`)} closely; ${m(`(${xs[k]}, ${ys[k]})`)} is far from the pattern.`], c: mc(r, `(${xs[k]}, ${ys[k]})`, xs.filter((_, i) => i !== k).slice(0, 3).map(x => `(${x}, ${ys[xs.indexOf(x)]})`)) }; });

/* ---------- 3.3 Line of best fit ---------- */
add('3.3', 'e',
  r => { const mm = +(r.i(5, 40) / 10).toFixed(1), b = r.i(5, 50), x = r.i(2, 20), y = mm * x + b;
    return { q: `The line of best fit is ${m(`y = ${mm}x + ${b}`)}. Predict ${m('y')} when ${m(`x = ${x}`)}.`, a: m(String(+y.toFixed(2))), s: [D(`y = ${mm}(${x}) + ${b}`), D(`= ${+y.toFixed(2)}`)], c: num(y, 0.011) }; },
  r => { const lo = r.i(1, 5), hi = lo + r.i(5, 10), x = r.pick([lo + 2, hi + r.i(3, 10)]), inter = x <= hi;
    return { q: `Data were collected for ${m('x')} from ${lo} to ${hi}. Is predicting ${m('y')} at ${m(`x = ${x}`)} interpolation or extrapolation?`, a: inter ? 'interpolation' : 'extrapolation', s: [inter ? 'The value is inside the range of the data: interpolation.' : 'The value is outside the range of the data: extrapolation (less reliable).'], c: mc(r, inter ? 'interpolation' : 'extrapolation', [inter ? 'extrapolation' : 'interpolation']) }; });
add('3.3', 'm',
  r => { const mm = +(r.i(5, 40) / 10).toFixed(1), b = r.i(5, 50), y = r.i(60, 150), x = (y - b) / mm;
    return { q: `The line of best fit is ${m(`y = ${mm}x + ${b}`)}. Find ${m('x')} when ${m(`y = ${y}`)}, to one decimal place.`, a: m(`x \\approx ${r1(x)}`), s: [D(`${y} = ${mm}x + ${b}`), D(`${y - b} = ${mm}x`), D(`x = \\frac{${y - b}}{${mm}}`), D(`\\approx ${r1(x)}`)], c: num(x, 0.06) }; },
  r => { const mm = +(r.i(5, 40) / 10).toFixed(1), b = r.i(5, 50), x = r.i(3, 15), y = +(mm * x + b + r.pick([-4, -2.5, 3, 5])).toFixed(1), pr = mm * x + b, res = y - pr;
    return { q: `The line of best fit is ${m(`y = ${mm}x + ${b}`)}. A data point is ${m(`(${x}, ${y})`)}. Find the residual (actual − predicted). Is the point above or below the line?`, a: m(String(+res.toFixed(2))) + `; ${res > 0 ? 'above' : 'below'}`, s: [D(`\\text{predicted} = ${mm}(${x}) + ${b}`), D(`= ${+pr.toFixed(2)}`), D(`\\text{residual} = ${y} - ${+pr.toFixed(2)}`), D(`= ${+res.toFixed(2)}`)], c: num(res, 0.011) }; });
add('3.3', 'h',
  r => { const mm = r.pick([1.5, 2.2, 3.8, 0.75]), b = r.pick([12, 20, 35]), S = r.pick([['hours of practice', 'points scored'], ['kilometres driven', 'cost in dollars'], ['temperature (°C)', 'drinks sold']]);
    return { q: `For ${S[0]} (${m('x')}) and ${S[1]} (${m('y')}), the line of best fit is ${m(`y = ${mm}x + ${b}`)}. Interpret the slope and the y-intercept.`, a: `Each extra unit of ${S[0]} adds about ${mm} to ${S[1]}; when ${S[0]} is 0, about ${b}.`, s: [`Slope ${mm}: for each 1 increase in ${S[0]}, ${S[1]} increases by about ${mm}.`, `y-intercept ${b}: the predicted ${S[1]} when ${S[0]} is 0.`], c: nums(['Slope', 'y-intercept'], [mm, b]) }; },
  r => { const xs = [1, 2, 3, 4, 5, 6], mm = r.pick([2, 3, 4, 5]), b = r.i(2, 20), ys = xs.map(x => mm * x + b + r.pick([-1, 0, 1])), n = 6, sx = 21, sy = ys.reduce((a, c) => a + c, 0), sxy = xs.reduce((a, x, i) => a + x * ys[i], 0), sxx = 91, sl = (n * sxy - sx * sy) / (n * sxx - sx * sx), ic = (sy - sl * sx) / n, x0 = r.i(8, 12);
    return { q: `${DESMOS}Find the line of best fit for the data (two decimal places), then predict ${m('y')} at ${m(`x = ${x0}`)}.${VT('x', 'y', xs, ys)}`, a: m(`y = ${r2(sl)}x + ${r2(ic)};\\ \\approx ${r2(sl * x0 + ic)}`), s: [`Use ${m('y_{1} \\sim mx_{1} + b')} in Desmos:`, D(`y = ${r2(sl)}x + ${r2(ic)}`), D(`y(${x0}) \\approx ${r2(sl * x0 + ic)}`)], c: nv(['Slope', 'Intercept', 'Prediction'], [sl, ic, sl * x0 + ic], 0.02) }; });

/* ---------- 3.4 Percentiles and quartiles ---------- */
add('3.4', 'e',
  r => { const d = Array.from({ length: r.i(7, 11) }, () => r.i(5, 95)), s = d.slice().sort((a, b) => a - b);
    return { q: `Find the range of: ${d.join(', ')}.`, a: m(String(s[s.length - 1] - s[0])), s: [D(`${s[s.length - 1]} - ${s[0]} = ${s[s.length - 1] - s[0]}`)], c: num(s[s.length - 1] - s[0]) }; },
  r => { const n = r.pick([20, 25, 30, 40, 50]), b = r.i(2, n - 2), p = Math.round(b / n * 100);
    return { q: `In a group of ${n}, Sam scored higher than ${b} people. What is Sam's percentile rank, to the nearest whole number?`, a: m(String(p)), s: [D(`\\frac{${b}}{${n}} \\times 100`), D(`\\approx ${p}`)], c: num(p, 0.6) }; });
add('3.4', 'm',
  r => { const d = Array.from({ length: r.pick([8, 10, 12]) }, () => r.i(5, 95)), [q1, q3] = quart(d);
    return { q: `Find the interquartile range of: ${d.join(', ')}.`, a: m(String(q3 - q1)), s: [`Ordered: ${d.slice().sort((a, b) => a - b).join(', ')}`, D(`Q_{1} = ${q1}`), D(`Q_{3} = ${q3}`), D(`IQR = ${q3} - ${q1}`), D(`= ${q3 - q1}`)], c: num(q3 - q1) }; },
  r => { const d = Array.from({ length: r.pick([9, 11]) }, () => r.i(5, 95)), [q1, q3] = quart(d), s = d.slice().sort((a, b) => a - b);
    return { q: `State the five-number summary (minimum, ${m('Q_{1}')}, median, ${m('Q_{3}')}, maximum) of: ${d.join(', ')}.`, a: m(`${s[0]},\\ ${q1},\\ ${med(d)},\\ ${q3},\\ ${s[s.length - 1]}`), s: [`Ordered: ${s.join(', ')}`, D(`\\text{median} = ${med(d)}`), D(`Q_{1} = ${q1}`), D(`Q_{3} = ${q3}`)], c: nums(['Min', 'Q1', 'Median', 'Q3', 'Max'], [s[0], q1, med(d), q3, s[s.length - 1]]) }; });
add('3.4', 'h',
  r => { const d = Array.from({ length: 10 }, () => r.i(20, 60)), [q1, q3] = quart(d), iqr = q3 - q1, hi = q3 + 1.5 * iqr, out = Math.ceil(hi) + r.i(2, 10), all = [...d, out];
    const [Q1, Q3] = quart(all), I = Q3 - Q1, fence = Q3 + 1.5 * I;
    return { q: `Use the rule "more than ${m('1.5 \\times IQR')} above ${m('Q_{3}')}" to decide whether ${out} is an outlier in: ${all.join(', ')}.`, a: `${out > fence ? 'Yes' : 'No'}; upper fence ${+fence.toFixed(2)}`, s: [D(`Q_{1} = ${Q1}`), D(`Q_{3} = ${Q3}`), D(`IQR = ${I}`), D(`Q_{3} + 1.5(IQR) = ${+fence.toFixed(2)}`), out > fence ? `${out} is greater, so it is an outlier.` : `${out} is not greater, so it is not an outlier.`], c: num(fence, 0.011) }; },
  r => { const n = r.pick([20, 25, 40]), p = r.pick([25, 40, 60, 75, 90]), pos = p / 100 * n;
    return { q: `Scores for ${n} students are ranked from lowest to highest. Which position is at the ${p}th percentile (use ${m('\\text{position} = \\frac{p}{100} \\times n')})?`, a: m(String(pos)), s: [D(`\\frac{${p}}{100} \\times ${n}`), D(`= ${pos}`)], c: num(pos) }; });

/* ---------- 5.1 Trends and rates of change from tables ---------- */
add('5.1', 'e',
  r => { const S = r.pick([['A ball is thrown up and falls back down.', 'increases, then decreases'], ['A candle burns at a steady rate.', 'decreases at a constant rate'], ['Savings grow faster each year with compound interest.', 'increases at an increasing rate'], ['A hot drink cools quickly at first, then slowly.', 'decreases at a decreasing rate']]);
    return { q: `Describe the trend: ${S[0]}`, a: S[1], s: [S[1]], c: mc(r, S[1], ['increases, then decreases', 'decreases at a constant rate', 'increases at an increasing rate', 'decreases at a decreasing rate'].filter(o => o !== S[1]).slice(0, 3)) }; },
  r => { const xs = [0, 1, 2, 3, 4], k = r.nz(-6, 6), b = r.i(10, 40), ys = xs.map(x => b + k * x), ans = k > 0 ? 'increases at a constant rate' : 'decreases at a constant rate';
    return { q: `Describe how ${m('y')} changes in this table.${VT('x', 'y', xs, ys)}`, a: ans, s: [`First differences: ${ys.slice(1).map((v, i) => v - ys[i]).join(', ')} (constant).`, ans], c: mc(r, ans, [k > 0 ? 'decreases at a constant rate' : 'increases at a constant rate', 'increases at an increasing rate', 'stays the same']) }; });
add('5.1', 'm',
  r => { const xs = [0, 2, 4, 6, 8], ys = xs.map(() => r.i(10, 60)), i = r.i(0, 3), rate = (ys[i + 1] - ys[i]) / 2;
    return { q: `The table shows the water level (cm) over time (h). Find the rate of change from ${m(`t = ${xs[i]}`)} to ${m(`t = ${xs[i + 1]}`)}.${VT('t', 'h', xs, ys)}`, a: m(`${rate}\\text{ cm/h}`), s: [D(`\\frac{${ys[i + 1]} - ${ys[i]}}{${xs[i + 1]} - ${xs[i]}}`), D(`= ${rate}\\text{ cm/h}`)], c: num(rate) }; },
  r => { const xs = [0, 1, 2, 3, 4, 5], ys = [10, 15, 22, 22, 28, 31].map(v => v + r.i(0, 5) * 0), z = ys.findIndex((v, i) => i > 0 && v === ys[i - 1]);
    return { q: `The table shows a plant's height (cm) by week. When is the rate of change zero?${VT('week', 'h', xs, ys)}`, a: `from week ${xs[z - 1]} to week ${xs[z]}`, s: [`The height does not change between week ${xs[z - 1]} and week ${xs[z]}, so the rate is 0.`], c: num(xs[z - 1]) }; });
add('5.1', 'h',
  r => { const xs = [0, 1, 2, 3, 4], a = r.i(1, 3), ys = xs.map(x => a * x * x + 5), d1 = ys.slice(1).map((v, i) => v - ys[i]);
    return { q: `Find the rate of change in each interval. Is the rate constant, increasing or decreasing?${VT('x', 'y', xs, ys)}`, a: m(d1.join(',\\ ')) + '; increasing', s: [...d1.map((v, i) => D(`${ys[i + 1]} - ${ys[i]} = ${v}`)), 'The rate of change increases each interval.'], c: set('Rates', d1) }; },
  r => { const t = [0, 10, 20, 30, 40], T0 = r.i(80, 95), ys = t.map(x => +(20 + (T0 - 20) * 0.95 ** x).toFixed(1)), r1v = (ys[1] - ys[0]) / 10, r2v = (ys[4] - ys[3]) / 10;
    return { q: `A cup of tea cools. Find the rate of change from 0 to 10 min and from 30 to 40 min (two decimal places). What does this show?${VT('t', 'T', t, ys)}`, a: m(`${r2(r1v)},\\ ${r2(r2v)}\\text{ °C/min}`) + '; it cools more slowly over time', s: [D(`\\frac{${ys[1]} - ${ys[0]}}{10} \\approx ${r2(r1v)}`), D(`\\frac{${ys[4]} - ${ys[3]}}{10} \\approx ${r2(r2v)}`), 'The temperature decreases at a decreasing rate.'], c: nv(['First rate', 'Second rate'], [r1v, r2v], 0.011) }; });

/* ---------- 5.2 Average rate of change ---------- */
add('5.2', 'e',
  r => { const d = r.i(100, 600), t = r.i(2, 8), v = d / t;
    return { q: `A train travels ${d} km in ${t} h. Find its average speed, to two decimal places if needed.`, a: m(`${r2(v)}\\text{ km/h}`), s: [D(`\\frac{${d}}{${t}} \\approx ${r2(v)}\\text{ km/h}`)], c: num(v, 0.006) }; },
  r => { const [x1, x2] = [r.i(1, 5), r.i(6, 12)], [y1, y2] = [r.i(10, 100), r.i(10, 100)], v = (y2 - y1) / (x2 - x1);
    return { q: `Find the average rate of change between ${m(`(${x1}, ${y1})`)} and ${m(`(${x2}, ${y2})`)}. Round to two decimal places.`, a: m(r2(v)), s: [D(`\\frac{${y2} - ${y1}}{${x2} - ${x1}}`), D(`\\approx ${r2(v)}`)], c: num(v, 0.006) }; });
add('5.2', 'm',
  r => { const yrs = [2018, 2020, 2022, 2024], v = yrs.map(() => r.i(200, 400) * 1000), i = r.i(0, 2), j = r.i(i + 1, 3), rate = (v[j] - v[i]) / (yrs[j] - yrs[i]);
    return { q: `The table shows a home's value. Find the average rate of change from ${yrs[i]} to ${yrs[j]}, with units.${TABLE(['Year', 'Value ($)'], yrs.map((y, k) => [y, v[k].toLocaleString('en-CA')]))}`, a: m(`${money(rate)}\\text{ per year}`), s: [D(`\\frac{${v[j]} - ${v[i]}}{${yrs[j]} - ${yrs[i]}}`), D(`= ${money(rate)}\\text{ per year}`)], c: num(rate, 0.011) }; },
  r => { const a = r.i(20, 60), b = r.i(20, 60), t = r.i(3, 6), win = a > b ? 'A' : a < b ? 'B' : 'neither';
    return { q: `Runner A covers ${a * t / 10} km in ${t * 6} min and runner B covers ${b * t / 10} km in ${t * 6} min. Find each average speed in km/min (two decimals). Who is faster?`, a: m(`${r2(a / 60)},\\ ${r2(b / 60)}`) + `; ${win === 'neither' ? 'same speed' : 'runner ' + win}`, s: [D(`A: \\frac{${a * t / 10}}{${t * 6}} \\approx ${r2(a / 60)}`), D(`B: \\frac{${b * t / 10}}{${t * 6}} \\approx ${r2(b / 60)}`)], c: nv(['A (km/min)', 'B (km/min)'], [a / 60, b / 60], 0.006) }; });
add('5.2', 'h',
  r => { const base = r.pick([15, 16, 18]), ot = base * 1.5, h1 = r.i(20, 40), h2 = r.i(42, 50), E1 = base * h1, E2 = base * 40 + ot * (h2 - 40);
    return { q: `A job pays $${base} per hour up to 40 hours and a higher overtime rate after that. A worker earns ${moneyT(E1)} for ${h1} h and ${moneyT(E2)} for ${h2} h. Find the overtime rate.`, a: m(`${money(ot)}\\text{ per hour}`), s: [D(`\\text{pay for 40 h} = ${base} \\times 40`), D(`= ${base * 40}`), D(`\\text{overtime} = \\frac{${E2} - ${base * 40}}{${h2} - 40}`), D(`= ${money(ot)}`)], c: num(ot, 0.011) }; },
  r => { const p0 = r.i(500, 2000), g = r.pick([1.05, 1.1, 1.2]), ys = [0, 1, 2, 3].map(t => Math.round(p0 * g ** t)), r1v = ys[1] - ys[0], r3v = ys[3] - ys[2];
    return { q: `A population is ${ys.join(', ')} in years 0 to 3. Find the average rate of change in year 1 and in year 3. Is the growth linear?`, a: m(`${r1v},\\ ${r3v}`) + '; no, the rate increases', s: [D(`${ys[1]} - ${ys[0]} = ${r1v}`), D(`${ys[3]} - ${ys[2]} = ${r3v}`), 'The rate of change is not constant, so the growth is not linear.'], c: nums(['Year 1', 'Year 3'], [r1v, r3v]) }; });

/* ---------- 5.3 Linear models ---------- */
add('5.3', 'e',
  r => { const k = r.pick([2, 3, 4, 5, 7]), b = r.i(10, 80), n = r.i(5, 40);
    return { q: `A plumber charges ${m(`C = ${k * 10}h + ${b}`)} dollars for ${m('h')} hours. Find the cost of a ${n}-hour job.`, a: m(money(k * 10 * n + b)), s: [D(`C = ${k * 10}(${n}) + ${b}`), D(`= ${money(k * 10 * n + b)}`)], c: num(k * 10 * n + b) }; },
  r => { const xs = [0, 1, 2, 3, 4], lin = r.i(0, 1), k = r.nz(-5, 5), b = r.i(5, 30), ys = lin ? xs.map(x => k * x + b) : xs.map(x => x * x + b), ans = lin ? 'Yes' : 'No';
    return { q: `Does this table model a linear relation?${VT('x', 'y', xs, ys)}`, a: ans, s: [`First differences: ${ys.slice(1).map((v, i) => v - ys[i]).join(', ')}.`, lin ? 'They are constant, so it is linear.' : 'They are not constant, so it is not linear.'], c: mc(r, ans, [lin ? 'No' : 'Yes']) }; });
add('5.3', 'm',
  r => { const k = r.pick([12, 15, 18, 25]), b = r.i(50, 200), c = r.i(500, 1500), n = Math.floor((c - b) / k);
    return { q: `A party costs ${m(`C = ${k}n + ${b}`)} dollars for ${m('n')} guests. How many guests can attend for at most $${c}?`, a: m(String(n)), s: [D(`${k}n + ${b} \\le ${c}`), D(`${k}n \\le ${c - b}`), D(`n \\le ${r2((c - b) / k)}`), `At most ${n} guests.`], c: num(n) }; },
  r => { const [x1, x2] = [r.i(10, 30), r.i(40, 80)], k = r.pick([12, 15, 20, 25]), b = r.i(100, 500), y1 = k * x1 + b, y2 = k * x2 + b;
    return { q: `The cost is linear: ${moneyT(y1)} for ${x1} people and ${moneyT(y2)} for ${x2} people. Write the equation ${m('C = mn + b')}.`, a: m(`C = ${k}n + ${b}`), s: [D(`m = \\frac{${y2} - ${y1}}{${x2} - ${x1}}`), D(`= ${k}`), D(`${y1} = ${k}(${x1}) + b`), D(`b = ${b}`)], c: nums(['m', 'b'], [k, b]) }; });
add('5.3', 'h',
  r => { const a1 = r.i(10, 30), b1 = r.i(6, 12), b2 = r.i(1, 5), n = r.i(3, 15), a2 = a1 + n * (b1 - b2);
    return { q: `Plan A costs $${a1} plus $${b1} per GB. Plan B costs $${a2} plus $${b2} per GB. For how many GB do they cost the same? Which is cheaper for more data?`, a: m(`${n}\\text{ GB}`) + `; ${b1 < b2 ? 'A' : 'B'}`, s: [D(`${a1} + ${b1}x = ${a2} + ${b2}x`), D(`${b1 - b2}x = ${a2 - a1}`), D(`x = ${n}`), `For more than ${n} GB, plan ${b1 < b2 ? 'A' : 'B'} is cheaper (smaller rate).`], c: num(n) }; },
  r => { const k = r.pick([0.15, 0.2, 0.25]), b = r.pick([40, 50, 60]), d = r.i(100, 400), C = k * d + b;
    return { q: `A rental costs $${b} per day plus $${k} per km. Write a linear model, then find the distance driven if the bill is ${moneyT(C)}.`, a: m(`C = ${k}d + ${b};\\ d = ${d}\\text{ km}`), s: [D(`C = ${k}d + ${b}`), D(`${r2(C)} = ${k}d + ${b}`), D(`${r2(C - b)} = ${k}d`), D(`d = ${d}`)], c: num(d, 0.6) }; });

/* ---------- 5.6 Choosing a model ---------- */
add('5.6', 'e',
  r => { const S = r.pick([['The height of a thrown ball over time', 'quadratic'], ['A taxi fare with a flat fee plus a rate per km', 'linear'], ['Bacteria doubling every hour', 'exponential'], ['The value of a car that loses 15% per year', 'exponential'], ['Area of a square as its side grows', 'quadratic']]);
    return { q: `Which type of model best describes: ${S[0]}?`, a: S[1], s: [S[1] === 'linear' ? 'Constant rate of change: linear.' : S[1] === 'quadratic' ? 'Second differences constant / a curve with a maximum or minimum: quadratic.' : 'Multiplied by the same factor each time: exponential.'], c: mc(r, S[1], ['linear', 'quadratic', 'exponential'].filter(o => o !== S[1])) }; },
  r => { const xs = [0, 1, 2, 3, 4], kind = r.pick(['linear', 'quadratic', 'exponential']), ys = kind === 'linear' ? xs.map(x => 3 * x + 4) : kind === 'quadratic' ? xs.map(x => 2 * x * x + 1) : xs.map(x => 5 * 2 ** x);
    return { q: `Which type of model fits this data?${VT('x', 'y', xs, ys)}`, a: kind, s: [`First differences: ${ys.slice(1).map((v, i) => v - ys[i]).join(', ')}.`, kind === 'linear' ? 'Constant first differences: linear.' : kind === 'quadratic' ? 'Constant second differences: quadratic.' : `Constant ratio (${ys[1] / ys[0]}): exponential.`], c: mc(r, kind, ['linear', 'quadratic', 'exponential'].filter(o => o !== kind)) }; });
add('5.6', 'm',
  r => { const R = { linear: +(r.i(80, 95) / 100).toFixed(4), quadratic: +(r.i(90, 99) / 100).toFixed(4), exponential: +(r.i(70, 98) / 100).toFixed(4) }, best = Object.keys(R).reduce((a, b) => (R[b] > R[a] ? b : a));
    return { q: `${DESMOS}After running three regressions, the ${m('R^{2}')} values were: linear ${R.linear}, quadratic ${R.quadratic}, exponential ${R.exponential}. Which model fits best?`, a: best, s: [`The model with ${m('R^{2}')} closest to 1 fits best: ${best}.`], c: mc(r, best, ['linear', 'quadratic', 'exponential'].filter(o => o !== best)) }; },
  r => { const xs = [1, 2, 3, 4, 5], a = r.pick([2, 3, 4]), ys = xs.map(x => a * x * x), x0 = r.i(6, 9);
    return { q: `The table shows the area of a shape for several sizes. Identify the type of relation and predict ${m('y')} at ${m(`x = ${x0}`)}.${VT('x', 'y', xs, ys)}`, a: `quadratic; ${m(String(a * x0 * x0))}`, s: [`Second differences: ${2 * a}, ${2 * a}, ${2 * a} (constant): quadratic.`, D(`y = ${a}x^{2}`), D(`y(${x0}) = ${a * x0 * x0}`)], c: num(a * x0 * x0) }; });
add('5.6', 'h',
  r => { const p0 = r.pick([100, 200, 500]), g = r.pick([1.5, 2, 3]), xs = [0, 1, 2, 3], ys = xs.map(x => p0 * g ** x), x0 = 5;
    return { q: `Determine the type of model, write the equation and predict the value at ${m(`x = ${x0}`)}.${VT('x', 'y', xs, ys)}`, a: m(`y = ${p0}(${g})^{x};\\ ${+(p0 * g ** x0).toFixed(2)}`), s: [`Ratios: ${ys.slice(1).map((v, i) => r2(v / ys[i])).join(', ')} (constant): exponential.`, D(`y = ${p0}(${g})^{x}`), D(`y(${x0}) = ${+(p0 * g ** x0).toFixed(2)}`)], c: num(p0 * g ** x0, 0.011) }; },
  r => { const xs = [20, 40, 60, 80, 100], k = r.pick([0.005, 0.006, 0.007]), ys = xs.map(x => +(k * x * x + 0.2 * x).toFixed(1)), x0 = 120;
    return { q: `${DESMOS}The table shows a car's stopping distance (m) at different speeds (km/h). Use quadratic regression to predict the stopping distance at ${x0} km/h. Round to one decimal place.${VT('v', 'd', xs, ys)}`, a: m(`\\approx ${r1(k * x0 * x0 + 0.2 * x0)}\\text{ m}`), s: [`Quadratic regression: ${m('y_{1} \\sim ax_{1}^{2} + bx_{1} + c')}.`, D(`y \\approx ${k}x^{2} + 0.2x`), D(`y(${x0}) \\approx ${r1(k * x0 * x0 + 0.2 * x0)}`)], c: num(k * x0 * x0 + 0.2 * x0, 0.3) }; });
})();
