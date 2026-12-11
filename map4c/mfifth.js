/* MAP4C: a fifth question type per level in every lesson */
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

const PVf = (R, i, n) => R * (1 - (1 + i) ** -n) / i, FVf = (R, i, n) => R * ((1 + i) ** n - 1) / i;
const i6 = x => +x.toFixed(6);
const SILO = (rl, hl) => svg(220, 230, `<path d="M50,90 A60,60 0 0 1 170,90"/><ellipse cx="110" cy="90" rx="60" ry="14" stroke-dasharray="4 3" stroke-width="1"/><path d="M50,90 L50,200 A60,14 0 0 0 170,200 L170,90"/><path d="M50,200 A60,14 0 0 1 170,200" stroke-dasharray="4 3" stroke-width="1"/><line x1="110" y1="90" x2="170" y2="90" stroke-width="1"/>` + T(140, 78, rl) + T(180, 145, hl, 'start'));
const PER = [[1, 'annually'], [2, 'semi-annually'], [4, 'quarterly'], [12, 'monthly']];
// right triangle, right angle at C, angle A at the left: sides [AB = c, BC = a, CA = b]
const RT = (th, lab) => { const b = 10, a = b * tanD(th); return tri([[b, 0], [0, a], [0, 0]], { names: ['A', 'B', 'C'], sides: [lab.c || '', lab.a || '', lab.b || ''], angles: [lab.A || '', lab.B || '', ''], right: 2 }); };
const An = n => (String(n)[0] === '8' || n === 11 || n === 18 || (n >= 11000 && n < 12000) || (n >= 18000 && n < 19000) ? 'An' : 'A');

/* 1.1 */
add('1.1', 'e', r => { const th = r.i(20, 70), b = r.i(5, 25), a = b * tanD(th);
  return { q: `Find the length of side ${m('a')}. Round to one decimal place.${RT(th, { A: th + '°', b: b + ' m', a: 'a' })}`, a: m(`a \\approx ${r1(a)}\\text{ m}`), s: [`${m('a')} is opposite and ${b} m is adjacent to the ${th}° angle, so use tangent.`, D(`a = ${b}\\tan ${th}^{\\circ}`), D(`a \\approx ${r1(a)}\\text{ m}`)], c: num(a, 0.06) }; });
add('1.1', 'm', r => { const th = r.i(20, 70), a = r.i(5, 25), b = a / tanD(th);
  return { q: `Find the length of side ${m('b')}. Round to one decimal place.${RT(th, { A: th + '°', a: a + ' cm', b: 'b' })}`, a: m(`b \\approx ${r1(b)}\\text{ cm}`), s: [`${a} cm is opposite and ${m('b')} is adjacent to the ${th}° angle, so use tangent.`, D(`\\tan ${th}^{\\circ} = \\frac{${a}}{b}`), D(`b = \\frac{${a}}{\\tan ${th}^{\\circ}}`), D(`b \\approx ${r1(b)}\\text{ cm}`)], c: num(b, 0.06) }; });
add('1.1', 'h', r => { const th = r.i(25, 65), c = r.i(10, 30), a = c * sinD(th), b = c * cosD(th), Pm = a + b + c;
  return { q: `Find the perimeter of the triangle. Round to one decimal place.${RT(th, { A: th + '°', c: c + ' ft' })}`, a: m(`\\approx ${r1(Pm)}\\text{ ft}`), s: [D(`a = ${c}\\sin ${th}^{\\circ}`), D(`\\approx ${r1(a)}`), D(`b = ${c}\\cos ${th}^{\\circ}`), D(`\\approx ${r1(b)}`), D(`P \\approx ${r1(a)} + ${r1(b)} + ${c}`), D(`\\approx ${r1(Pm)}\\text{ ft}`)], c: num(Pm, 0.11) }; });

/* 1.2 */
add('1.2', 'e', r => { const a = r.i(3, 15), c = a + r.i(2, 12), th = deg(Math.asin(a / c));
  return { q: `Find ${m('\\theta')}. Round to one decimal place.${RT(th, { A: 'θ', a: a + ' m', c: c + ' m' })}`, a: m(`\\theta \\approx ${r1(th)}^{\\circ}`), s: [D(`\\sin\\theta = \\frac{${a}}{${c}}`), D(`\\theta = \\sin^{-1}\\left(\\frac{${a}}{${c}}\\right)`), D(`\\theta \\approx ${r1(th)}^{\\circ}`)], c: num(th, 0.06) }; });
add('1.2', 'm', r => { const b = r.i(3, 15), c = b + r.i(2, 12), th = deg(Math.acos(b / c)), other = 90 - th;
  return { q: `Find both acute angles of the triangle. Round to one decimal place.${RT(th, { b: b + ' cm', c: c + ' cm', A: '∠A', B: '∠B' })}`, a: m(`\\angle A \\approx ${r1(th)}^{\\circ},\\ \\angle B \\approx ${r1(other)}^{\\circ}`), s: [D(`\\cos A = \\frac{${b}}{${c}}`), D(`\\angle A \\approx ${r1(th)}^{\\circ}`), D(`\\angle B = 90^{\\circ} - ${r1(th)}^{\\circ}`), D(`\\approx ${r1(other)}^{\\circ}`)], c: nv(['∠A', '∠B'], [th, other]) }; });
add('1.2', 'h', r => { const rise = r.i(1, 4), run = r.pick([12, 15, 20]), th = deg(Math.atan(rise / run)), ok = th <= 4.8;
  return { q: `A wheelchair ramp rises ${rise} ft over a horizontal run of ${run} ft. Building codes allow at most 4.8°. Find the angle of the ramp (one decimal place). Does it meet the code?${RT(th < 15 ? 15 : th, { A: 'θ', a: rise + ' ft', b: run + ' ft' })}`, a: m(`\\theta \\approx ${r1(th)}^{\\circ}`) + (ok ? '; yes' : '; no'), s: [D(`\\tan\\theta = \\frac{${rise}}{${run}}`), D(`\\theta \\approx ${r1(th)}^{\\circ}`), ok ? 'This is at most 4.8°, so it meets the code.' : 'This is more than 4.8°, so it does not meet the code.'], c: num(th, 0.06) }; });

/* 1.3 */
add('1.3', 'e', r => { const t = r.i(91, 179), right = (Math.sin(t * Math.PI / 180) > 0 ? 'positive' : 'negative') + ' sine, negative cosine';
  return { q: `For an angle of ${t}°, state the signs of the sine and cosine ratios.`, a: 'positive sine, negative cosine', s: ['An obtuse angle is in quadrant II, where sine is positive and cosine is negative.'], c: mc(r, 'positive sine, negative cosine', ['negative sine, positive cosine', 'positive sine, positive cosine', 'negative sine, negative cosine']) }; });
add('1.3', 'm', r => { const t = r.i(20, 70), s = sinD(t);
  return { q: `${m(`\\sin\\theta = ${r4(s)}`)}. Find two angles between 0° and 180° with this sine. Round to the nearest degree.`, a: m(`${t}^{\\circ},\\ ${180 - t}^{\\circ}`), s: [D(`\\theta = \\sin^{-1}(${r4(s)})`), D(`\\approx ${t}^{\\circ}`), D(`180^{\\circ} - ${t}^{\\circ} = ${180 - t}^{\\circ}`)], c: set('Angles', [t, 180 - t]) }; });
add('1.3', 'h', r => { const t = r.i(100, 160), c = cosD(t);
  return { q: `${m(`\\cos\\theta = ${r4(c)}`)} and ${m('\\theta')} is between 0° and 180°. Find ${m('\\theta')} and ${m('\\sin\\theta')}. Round the angle to the nearest degree and the sine to four decimal places.`, a: m(`\\theta \\approx ${t}^{\\circ},\\ \\sin\\theta \\approx ${r4(sinD(t))}`), s: [D(`\\theta = \\cos^{-1}(${r4(c)})`), D(`\\approx ${t}^{\\circ}`), D(`\\sin ${t}^{\\circ} \\approx ${r4(sinD(t))}`)], c: nv(['θ', 'sin θ'], [t, sinD(t)], 0.6) }; });

/* 1.4 */
add('1.4', 'e', r => { const A = r.i(30, 70), B = r.i(40, 80), C = 180 - A - B; if (C < 20) return null; const a = r.i(8, 25), b = a * sinD(B) / sinD(A), cc = a * sinD(C) / sinD(A);
  return { q: `In ${m('\\triangle ABC')}, ${m(`\\angle A = ${A}^{\\circ}`)}, ${m(`\\angle B = ${B}^{\\circ}`)} and ${m(`a = ${a}`)} cm. Find ${m('\\angle C')}.${triN(a, b, cc, { A: A + '°', B: B + '°', a: a + ' cm' })}`, a: m(`\\angle C = ${C}^{\\circ}`), s: [D(`\\angle C = 180^{\\circ} - ${A}^{\\circ} - ${B}^{\\circ}`), D(`= ${C}^{\\circ}`)], c: num(C) }; });
add('1.4', 'm', r => { const A = r.i(30, 70), B = r.i(40, 80), C = 180 - A - B; if (C < 20) return null; const a = r.i(8, 25), b = a * sinD(B) / sinD(A), cc = a * sinD(C) / sinD(A);
  return { q: `Find side ${m('c')}. Round to one decimal place.${triN(a, b, cc, { A: A + '°', B: B + '°', a: a + ' cm', c: 'c' })}`, a: m(`c \\approx ${r1(cc)}\\text{ cm}`), s: [D(`\\angle C = 180^{\\circ} - ${A}^{\\circ} - ${B}^{\\circ}`), D(`= ${C}^{\\circ}`), D(`\\frac{c}{\\sin ${C}^{\\circ}} = \\frac{${a}}{\\sin ${A}^{\\circ}}`), D(`c = \\frac{${a}\\sin ${C}^{\\circ}}{\\sin ${A}^{\\circ}}`), D(`\\approx ${r1(cc)}\\text{ cm}`)], c: num(cc, 0.06) }; });
add('1.4', 'h', r => { const A = r.i(35, 60), B = r.i(40, 70), C = 180 - A - B, a = r.i(10, 25), b = a * sinD(B) / sinD(A), cc = a * sinD(C) / sinD(A), Ar = 0.5 * a * b * sinD(C);
  return { q: `Find the area of the triangle. Round to one decimal place. (Hint: find side ${m('b')} first.)${triN(a, b, cc, { A: A + '°', B: B + '°', a: a + ' m' })}`, a: m(`\\approx ${r1(Ar)}\\text{ m}^{2}`), s: [D(`b = \\frac{${a}\\sin ${B}^{\\circ}}{\\sin ${A}^{\\circ}}`), D(`\\approx ${r2(b)}`), D(`\\angle C = ${C}^{\\circ}`), D(`A = \\frac{1}{2}(${a})(${r2(b)})\\sin ${C}^{\\circ}`), D(`\\approx ${r1(Ar)}\\text{ m}^{2}`)], c: num(Ar, 0.6) }; });

/* 1.5 */
add('1.5', 'e', r => { const b = r.i(6, 20), c = r.i(6, 20), A = r.i(40, 120), a = Math.sqrt(b * b + c * c - 2 * b * c * cosD(A)), right = 'the cosine law';
  return { q: `In this triangle you know two sides and the angle between them. Which law should you use to find side ${m('a')}?${triN(a, b, c, { A: A + '°', b: b + ' cm', c: c + ' cm', a: 'a' })}`, a: right, s: ['Two sides and the contained angle (SAS): use the cosine law.'], c: mc(r, right, ['the sine law', 'the primary trig ratios', 'the Pythagorean theorem']) }; });
add('1.5', 'm', r => { const b = r.i(6, 20), c = r.i(6, 20), A = r.i(40, 120), a = Math.sqrt(b * b + c * c - 2 * b * c * cosD(A));
  return { q: `Find side ${m('a')}. Round to one decimal place.${triN(a, b, c, { A: A + '°', b: b + ' m', c: c + ' m', a: 'a' })}`, a: m(`a \\approx ${r1(a)}\\text{ m}`), s: [D(`a^{2} = ${b}^{2} + ${c}^{2} - 2(${b})(${c})\\cos ${A}^{\\circ}`), D(`a^{2} \\approx ${r2(a * a)}`), D(`a \\approx ${r1(a)}\\text{ m}`)], c: num(a, 0.06) }; });
add('1.5', 'h', r => { const a = r.i(6, 15), b = r.i(6, 15), c = r.i(6, 15); if (a >= b + c || b >= a + c || c >= a + b) return null; const ang = [Math.acos((b * b + c * c - a * a) / (2 * b * c)), Math.acos((a * a + c * c - b * b) / (2 * a * c))].map(deg), big = Math.max(a, b, c), lab = big === a ? 'A' : big === b ? 'B' : 'C', opp = [b, c, a, b];
  const [x, y, z] = lab === 'A' ? [a, b, c] : lab === 'B' ? [b, a, c] : [c, a, b], L = deg(Math.acos((y * y + z * z - x * x) / (2 * y * z)));
  return { q: `Find the largest angle of the triangle. Round to one decimal place.${triN(a, b, c, { a: a + ' cm', b: b + ' cm', c: c + ' cm' })}`, a: m(`\\angle ${lab} \\approx ${r1(L)}^{\\circ}`), s: [`The largest angle is opposite the longest side, ${x} cm.`, D(`\\cos ${lab} = \\frac{${y}^{2} + ${z}^{2} - ${x}^{2}}{2(${y})(${z})}`), D(`\\angle ${lab} \\approx ${r1(L)}^{\\circ}`)], c: num(L, 0.06) }; });

/* 1.6 */
add('1.6', 'e', r => { const d = r.i(20, 80), th = r.i(20, 60), h = d * tanD(th);
  return { q: `From ${d} m away, the angle of elevation to the top of a building is ${th}°. How tall is the building? Round to one decimal place.${RT(th, { A: th + '°', b: d + ' m', a: 'h' })}`, a: m(`\\approx ${r1(h)}\\text{ m}`), s: [D(`\\tan ${th}^{\\circ} = \\frac{h}{${d}}`), D(`h = ${d}\\tan ${th}^{\\circ}`), D(`\\approx ${r1(h)}\\text{ m}`)], c: num(h, 0.06) }; });
add('1.6', 'm', r => { const L = r.i(5, 12), th = r.i(60, 80), h = L * sinD(th), base = L * cosD(th);
  return { q: `${An(L)} ${L} m ladder leans against a wall at ${th}° to the ground. How high up the wall does it reach, and how far is its foot from the wall? Round to one decimal place.${RT(th, { A: th + '°', c: L + ' m', a: 'h', b: 'd' })}`, a: m(`h \\approx ${r1(h)}\\text{ m},\\ d \\approx ${r1(base)}\\text{ m}`), s: [D(`h = ${L}\\sin ${th}^{\\circ}`), D(`\\approx ${r1(h)}`), D(`d = ${L}\\cos ${th}^{\\circ}`), D(`\\approx ${r1(base)}`)], c: nv(['h', 'd'], [h, base]) }; });
add('1.6', 'h', r => { const h = r.i(30, 120), a1 = r.i(15, 30), a2 = a1 + r.i(10, 25), d1 = h / tanD(a1), d2 = h / tanD(a2), gap = d1 - d2;
  return { q: `From the top of a ${h} m cliff, the angles of depression to two boats in a line are ${a1}° and ${a2}°. How far apart are the boats? Round to one decimal place.`, a: m(`\\approx ${r1(gap)}\\text{ m}`), s: [`The angle of depression equals the angle of elevation from each boat.`, D(`d_{1} = \\frac{${h}}{\\tan ${a1}^{\\circ}}`), D(`\\approx ${r2(d1)}`), D(`d_{2} = \\frac{${h}}{\\tan ${a2}^{\\circ}}`), D(`\\approx ${r2(d2)}`), D(`d_{1} - d_{2} \\approx ${r1(gap)}\\text{ m}`)], c: num(gap, 0.11) }; });

/* 1.7 */
add('1.7', 'e', r => { const a = r.i(20, 60), b = r.i(20, 60), C = r.i(50, 130), c = Math.sqrt(a * a + b * b - 2 * a * b * cosD(C));
  return { q: `Two hikers leave a camp. One walks ${a} km, the other ${b} km, and the angle between their paths is ${C}°. How far apart are they? Round to one decimal place.${triN(a, b, c, { C: C + '°', a: a + ' km', b: b + ' km', c: 'd' })}`, a: m(`\\approx ${r1(c)}\\text{ km}`), s: [D(`d^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${C}^{\\circ}`), D(`d \\approx ${r1(c)}\\text{ km}`)], c: num(c, 0.06) }; });
add('1.7', 'm', r => { const AB = r.i(200, 600), A = r.i(40, 70), B = r.i(40, 70), C = 180 - A - B, AC = AB * sinD(B) / sinD(C), BC = AB * sinD(A) / sinD(C);
  return { q: `Two ranger stations A and B are ${AB} m apart. A fire at C is seen at ${A}° from the line AB at A and ${B}° at B. How far is the fire from station A? Round to one decimal place.${triN(BC, AC, AB, { A: A + '°', B: B + '°', c: AB + ' m', b: '?' })}`, a: m(`\\approx ${r1(AC)}\\text{ m}`), s: [D(`\\angle C = 180^{\\circ} - ${A}^{\\circ} - ${B}^{\\circ}`), D(`= ${C}^{\\circ}`), D(`AC = \\frac{${AB}\\sin ${B}^{\\circ}}{\\sin ${C}^{\\circ}}`), D(`\\approx ${r1(AC)}\\text{ m}`)], c: num(AC, 0.11) }; });
add('1.7', 'h', r => { const a = r.i(30, 80), b = r.i(30, 80), C = r.i(40, 140), c = Math.sqrt(a * a + b * b - 2 * a * b * cosD(C)), A = deg(Math.asin(a * sinD(C) / c));
  return { q: `A triangular lot has sides of ${a} m and ${b} m with an angle of ${C}° between them. Find the third side and the area of the lot. Round to one decimal place.${triN(a, b, c, { C: C + '°', a: a + ' m', b: b + ' m' })}`, a: m(`\\approx ${r1(c)}\\text{ m},\\ \\approx ${r1(0.5 * a * b * sinD(C))}\\text{ m}^{2}`), s: [D(`c^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${C}^{\\circ}`), D(`c \\approx ${r1(c)}`), D(`A = \\frac{1}{2}(${a})(${b})\\sin ${C}^{\\circ}`), D(`\\approx ${r1(0.5 * a * b * sinD(C))}`)], c: nv(['Side', 'Area'], [c, 0.5 * a * b * sinD(C)], 0.6) }; });

/* 1.A */
add('1.A', 'e', r => { const h = r.i(2, 6), th = r.i(30, 60), L = h / sinD(th);
  return { q: `A roof truss rises ${h} m at an angle of ${th}°. How long is the sloped rafter? Round to one decimal place.${RT(th, { A: th + '°', a: h + ' m', c: 'L' })}`, a: m(`\\approx ${r1(L)}\\text{ m}`), s: [D(`\\sin ${th}^{\\circ} = \\frac{${h}}{L}`), D(`L = \\frac{${h}}{\\sin ${th}^{\\circ}}`), D(`\\approx ${r1(L)}\\text{ m}`)], c: num(L, 0.06) }; });
add('1.A', 'm', r => { const d = r.i(50, 200), th = r.i(5, 15), h = d * tanD(th) + 1.6;
  return { q: `A surveyor's eye is 1.6 m above the ground. From ${d} m away, the angle of elevation to the top of a tower is ${th}°. How tall is the tower? Round to one decimal place.${RT(th, { A: th + '°', b: d + ' m', a: 'x' })}`, a: m(`\\approx ${r1(h)}\\text{ m}`), s: [D(`x = ${d}\\tan ${th}^{\\circ}`), D(`\\approx ${r2(h - 1.6)}`), D(`h \\approx ${r2(h - 1.6)} + 1.6`), D(`\\approx ${r1(h)}\\text{ m}`)], c: num(h, 0.11) }; });
add('1.A', 'h', r => { const a = r.i(8, 15), b = r.i(8, 15), C = r.i(60, 120), c = Math.sqrt(a * a + b * b - 2 * a * b * cosD(C)), Pm = a + b + c, cost = r.pick([12, 15, 18]);
  return { q: `A triangular garden has two sides of ${a} m and ${b} m with an angle of ${C}° between them. Fencing costs ${moneyT(cost)} per metre. Find the cost to fence the whole garden.${triN(a, b, c, { C: C + '°', a: a + ' m', b: b + ' m' })}`, a: m(`\\approx ${money(Pm * cost)}`), s: [D(`c^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${C}^{\\circ}`), D(`c \\approx ${r2(c)}`), D(`P \\approx ${r2(Pm)}\\text{ m}`), D(`\\text{cost} \\approx ${r2(Pm)} \\times ${cost}`), D(`\\approx ${money(Pm * cost)}`)], c: num(Pm * cost, 1.5) }; });

/* 2.1 */
add('2.1', 'e', r => { const l = r.i(5, 20), w = r.i(3, 12), A = l * w, Pm = 2 * (l + w);
  return { q: `Find the area and perimeter of a rectangular patio.${SH.rectP(l + ' m', w + ' m')}`, a: m(`${A}\\text{ m}^{2},\\ ${Pm}\\text{ m}`), s: [D(`A = ${l}(${w})`), D(`= ${A}`), D(`P = 2(${l} + ${w})`), D(`= ${Pm}`)], c: nums(['Area', 'Perimeter'], [A, Pm]) }; });
add('2.1', 'm', r => { const w = r.i(4, 14), h = r.i(3, 10), t = r.i(2, 6), A = w * h + w * t / 2, can = r.pick([10, 12, 15]), n = Math.ceil(A / can);
  return { q: `The front of a shed (a rectangle with a triangle on top) is to be painted. One can covers ${can} m². How many cans are needed?${SH.rectTri(w + ' m', h + ' m', t + ' m')}`, a: m(`${n}\\text{ cans}`), s: [D(`A = ${w}(${h}) + \\frac{1}{2}(${w})(${t})`), D(`= ${A}\\text{ m}^{2}`), D(`\\frac{${A}}{${can}} \\approx ${r2(A / can)}`), `Round up: ${n} cans.`], c: num(n) }; });
add('2.1', 'h', r => { const w = r.i(5, 12) * 2, h = r.i(4, 12), A = w * h + Math.PI * (w / 2) ** 2 / 2, gl = r.pick([60, 85, 110]);
  return { q: `A window is a rectangle with a semicircle on top. Glass costs ${moneyT(gl)} per m². Find the area (two decimal places) and the cost of the glass.${SH.rectSemi(w + ' dm', h + ' dm')}`.replace(/dm/g, 'dm'), a: m(`\\approx ${r2(A / 100)}\\text{ m}^{2},\\ ${money(A / 100 * gl)}`), s: [D(`A = ${w}(${h}) + \\frac{\\pi(${w / 2})^{2}}{2}`), D(`\\approx ${r2(A)}\\text{ dm}^{2}`), D(`= ${r2(A / 100)}\\text{ m}^{2}`), D(`\\text{cost} \\approx ${money(A / 100 * gl)}`)], c: num(A / 100 * gl, 0.5) }; });

/* 2.2 */
add('2.2', 'e', r => { const rr = r.i(2, 10), h = r.i(5, 20), V = Math.PI * rr * rr * h;
  return { q: `Find the volume of the cylinder. Round to one decimal place.${SH.cyl(rr + ' cm', h + ' cm')}`, a: m(`\\approx ${r1(V)}\\text{ cm}^{3}`), s: [D('V = \\pi r^{2}h'), D(`= \\pi(${rr})^{2}(${h})`), D(`\\approx ${r1(V)}\\text{ cm}^{3}`)], c: num(V, 0.11) }; });
add('2.2', 'm', r => { const rr = r.i(2, 9), V = 4 / 3 * Math.PI * rr ** 3, SA = 4 * Math.PI * rr * rr;
  return { q: `Find the volume and surface area of the sphere. Round to one decimal place.${SH.sphere(rr + ' in.')}`, a: m(`V \\approx ${r1(V)}\\text{ in.}^{3},\\ SA \\approx ${r1(SA)}\\text{ in.}^{2}`), s: [D(`V = \\frac{4}{3}\\pi(${rr})^{3}`), D(`\\approx ${r1(V)}`), D(`SA = 4\\pi(${rr})^{2}`), D(`\\approx ${r1(SA)}`)], c: nv(['V', 'SA'], [V, SA], 0.11) }; });
add('2.2', 'h', r => { const rr = r.i(3, 9), h = r.i(8, 20), s = Math.hypot(rr, h), SA = Math.PI * rr * s + Math.PI * rr * rr;
  return { q: `Find the total surface area of the cone. Round to one decimal place.${SH.cone(rr + ' cm', h + ' cm')}`, a: m(`\\approx ${r1(SA)}\\text{ cm}^{2}`), s: [D(`s = \\sqrt{${rr}^{2} + ${h}^{2}}`), D(`\\approx ${r2(s)}`), D(`SA = \\pi(${rr})(${r2(s)}) + \\pi(${rr})^{2}`), D(`\\approx ${r1(SA)}\\text{ cm}^{2}`)], c: num(SA, 0.3) }; });

/* 2.3 */
add('2.3', 'e', r => { const l = r.i(5, 15), w = r.i(3, 10), h = r.i(3, 10), V = l * w * h;
  return { q: `Find the volume of the box-shaped storage bin.${SH.box(l + ' dm', w + ' dm', h + ' dm')}`, a: m(`${V}\\text{ dm}^{3}`), s: [D(`V = ${l}(${w})(${h})`), D(`= ${V}`)], c: num(V) }; });
add('2.3', 'm', r => { const rr = r.i(2, 6), h = r.i(5, 15), V = Math.PI * rr * rr * h + 2 / 3 * Math.PI * rr ** 3;
  return { q: `A grain silo is a cylinder with a hemisphere on top. The cylinder is ${h} m tall with radius ${rr} m. Find the volume. Round to one decimal place.${SILO(rr + ' m', h + ' m')}`, a: m(`\\approx ${r1(V)}\\text{ m}^{3}`), s: [D(`V = \\pi(${rr})^{2}(${h}) + \\frac{2}{3}\\pi(${rr})^{3}`), D(`\\approx ${r1(V)}\\text{ m}^{3}`)], c: num(V, 0.3) }; });
add('2.3', 'h', r => { const L = r.i(10, 30), d = r.i(4, 12), rr = d / 2, V = Math.PI * rr * rr * L + 4 / 3 * Math.PI * rr ** 3, SA = 2 * Math.PI * rr * L + 4 * Math.PI * rr * rr;
  return { q: `A capsule-shaped tank is a cylinder ${L} ft long with a hemisphere on each end. Its diameter is ${d} ft. Find its volume and surface area. Round to one decimal place.${SH.tube(L + ' ft', d + ' ft')}`, a: m(`V \\approx ${r1(V)}\\text{ ft}^{3},\\ SA \\approx ${r1(SA)}\\text{ ft}^{2}`), s: [D(`V = \\pi(${rr})^{2}(${L}) + \\frac{4}{3}\\pi(${rr})^{3}`), D(`\\approx ${r1(V)}`), D(`SA = 2\\pi(${rr})(${L}) + 4\\pi(${rr})^{2}`), D(`\\approx ${r1(SA)}`)], c: nv(['V', 'SA'], [V, SA], 0.3) }; });

/* 2.4 */
add('2.4', 'e', r => { const Pm = r.pick([24, 36, 40, 60, 80]), s = Pm / 4;
  return { q: `A rectangle has a perimeter of ${Pm} m. What dimensions give the greatest area, and what is that area?${SH.rectP('l', 'w')}`, a: m(`${s}\\text{ m} \\times ${s}\\text{ m},\\ ${s * s}\\text{ m}^{2}`), s: ['For a given perimeter, a square has the greatest area.', D(`s = \\frac{${Pm}}{4}`), D(`= ${s}`), D(`A = ${s * s}`)], c: nums(['Side', 'Area'], [s, s * s]) }; });
add('2.4', 'm', r => { const A = r.pick([36, 64, 100, 144, 225]), s = Math.sqrt(A);
  return { q: `A rectangular pen must enclose ${A} m². What dimensions use the least fencing, and how much fencing is that?${SH.rectP('l', 'w')}`, a: m(`${s}\\text{ m} \\times ${s}\\text{ m},\\ ${4 * s}\\text{ m}`), s: ['For a given area, a square has the least perimeter.', D(`s = \\sqrt{${A}}`), D(`= ${s}`), D(`P = 4(${s})`), D(`= ${4 * s}`)], c: nums(['Side', 'Fencing'], [s, 4 * s]) }; });
add('2.4', 'h', r => { const F = r.pick([40, 60, 80, 100]), w = F / 4, l = F / 2;
  return { q: `A farmer has ${F} m of fencing for a rectangular pen against a long wall (the wall needs no fence). Find the dimensions with the greatest area and that area.${SH.wall('l', 'w')}`, a: m(`${w}\\text{ m} \\times ${l}\\text{ m},\\ ${w * l}\\text{ m}^{2}`), s: ['With one side against a wall, the side parallel to the wall is twice the width.', D(`2w + 2w = ${F}`), D(`w = ${w}`), D(`l = ${l}`), D(`A = ${w * l}`)], c: nums(['Width', 'Length', 'Area'], [w, l, w * l]) }; });

/* 2.5 */
add('2.5', 'e', r => { const V = r.pick([27, 64, 125, 216, 343]), s = Math.cbrt(V), SA = 6 * s * s;
  return { q: `A square-based prism must hold ${V} cm³. Which dimensions give the least surface area, and what is it?${SH.box('l', 'w', 'h')}`, a: m(`${s} \\times ${s} \\times ${s}\\text{ cm},\\ ${SA}\\text{ cm}^{2}`), s: ['A cube gives the least surface area for a given volume.', D(`s = \\sqrt[3]{${V}}`), D(`= ${s}`), D(`SA = 6(${s})^{2}`), D(`= ${SA}`)], c: nums(['Side', 'SA'], [s, SA]) }; });
add('2.5', 'm', r => { const SA = r.pick([150, 216, 384, 600]), s = Math.sqrt(SA / 6), V = s ** 3;
  return { q: `A square-based prism has a surface area of ${SA} cm². What is the greatest possible volume?${SH.box('l', 'w', 'h')}`, a: m(`${V}\\text{ cm}^{3}`), s: ['A cube gives the greatest volume for a given surface area.', D(`6s^{2} = ${SA}`), D(`s = ${s}`), D(`V = ${s}^{3}`), D(`= ${V}`)], c: num(V) }; });
add('2.5', 'h', r => { const V = r.pick([500, 1000, 2000]), rr = Math.cbrt(V / (2 * Math.PI)), h = 2 * rr, SA = 2 * Math.PI * rr * rr + 2 * Math.PI * rr * h;
  return { q: `A cylindrical can must hold ${V} cm³. For the least material, its height equals its diameter. Find the radius, height and surface area. Round to one decimal place.${SH.cyl('r', 'h')}`, a: m(`r \\approx ${r1(rr)},\\ h \\approx ${r1(h)}\\text{ cm},\\ SA \\approx ${r1(SA)}\\text{ cm}^{2}`), s: [D(`V = \\pi r^{2}(2r)`), D(`2\\pi r^{3} = ${V}`), D(`r = \\sqrt[3]{\\frac{${V}}{2\\pi}}`), D(`\\approx ${r2(rr)}`), D(`h \\approx ${r2(h)}`), D(`SA = 2\\pi r^{2} + 2\\pi rh`), D(`\\approx ${r1(SA)}`)], c: nv(['r', 'h', 'SA'], [rr, h, SA], 0.3) }; });

/* 2.A */
add('2.A', 'e', r => { const l = r.i(4, 9), w = r.i(3, 6), h = r.pick([2.4, 2.5, 2.7]), A = 2 * (l + w) * h, can = r.pick([35, 40]);
  return { q: `A room is ${l} m by ${w} m with walls ${h} m high. Find the wall area to paint (ignore doors and windows). One can covers ${can} m²; how many cans are needed for one coat?${SH.box(l + ' m', w + ' m', h + ' m')}`, a: m(`${r1(A)}\\text{ m}^{2},\\ ${Math.ceil(A / can)}\\text{ cans}`), s: [D(`A = 2(${l} + ${w})(${h})`), D(`= ${r1(A)}`), D(`\\frac{${r1(A)}}{${can}} \\approx ${r2(A / can)}`), `Round up: ${Math.ceil(A / can)} cans.`], c: nums(['Area', 'Cans'], [+r1(A), Math.ceil(A / can)]) }; });
add('2.A', 'm', r => { const d = r.pick([6, 8, 10]), h = r.pick([3, 4, 5]), cost = r.pick([120, 150, 175]), V = Math.PI * (d / 2) ** 2 * h * 0.1;
  return { q: `A circular concrete pad is ${d} m across and 10 cm thick. Concrete costs ${moneyT(cost)} per m³. Find the volume and the cost.${SH.cyl(d / 2 + ' m', '0.1 m')}`, a: m(`\\approx ${r2(Math.PI * (d / 2) ** 2 * 0.1)}\\text{ m}^{3},\\ ${money(Math.PI * (d / 2) ** 2 * 0.1 * cost)}`), s: [D(`V = \\pi(${d / 2})^{2}(0.1)`), D(`\\approx ${r2(Math.PI * (d / 2) ** 2 * 0.1)}`), D(`\\text{cost} \\approx ${money(Math.PI * (d / 2) ** 2 * 0.1 * cost)}`)], c: num(Math.PI * (d / 2) ** 2 * 0.1 * cost, 0.5) }; });
add('2.A', 'h', r => { const F = r.pick([60, 90, 120]), w = F / 6, l = F / 4;
  return { q: `${F} m of fencing will enclose a rectangular yard and divide it into two equal pens with one fence parallel to the width. Find the dimensions with the greatest total area.${SH.rectP('l', 'w')}`, a: m(`${w}\\text{ m} \\times ${l}\\text{ m},\\ ${w * l}\\text{ m}^{2}`), s: [D(`2l + 3w = ${F}`), 'The greatest area uses half the fencing for the lengths and half for the widths:', D(`2l = ${F / 2}`), D(`l = ${l}`), D(`3w = ${F / 2}`), D(`w = ${w}`), D(`A = ${w * l}`)], c: nums(['Width', 'Length'], [w, l]) }; });

/* 3.1 */
add('3.1', 'e', r => { const data = Array.from({ length: 7 }, () => r.i(10, 40)), mx = Math.max(...data), mn = Math.min(...data);
  return { q: `Find the range of these quiz scores: ${data.join(', ')}.`, a: m(String(mx - mn)), s: [D(`${mx} - ${mn} = ${mx - mn}`)], c: num(mx - mn) }; });
add('3.1', 'm', r => { const pr = r.pick([['height of students and their shoe size', 'two-variable'], ['number of siblings each student has', 'one-variable'], ['hours studied and test mark', 'two-variable'], ['favourite colour of each student', 'one-variable']]);
  return { q: `Is the data "${pr[0]}" one-variable or two-variable?`, a: pr[1], s: [pr[1] === 'two-variable' ? 'Two measurements are recorded for each person.' : 'Only one measurement is recorded for each person.'], c: mc(r, pr[1], [pr[1] === 'two-variable' ? 'one-variable' : 'two-variable']) }; });
add('3.1', 'h', r => { const data = Array.from({ length: 8 }, () => r.i(10, 50)), mu = mean(data), sd = Math.sqrt(data.reduce((s, x) => s + (x - mu) ** 2, 0) / data.length);
  return { q: `${DESMOS}Find the mean and the (population) standard deviation of: ${data.join(', ')}. Round to one decimal place.`, a: m(`\\bar{x} \\approx ${r1(mu)},\\ \\sigma \\approx ${r1(sd)}`), s: [`Enter the data in Desmos as a list and use ${m('\\text{mean}')} and ${m('\\text{stdevp}')}.`, D(`\\bar{x} \\approx ${r1(mu)}`), D(`\\sigma \\approx ${r1(sd)}`)], c: nv(['Mean', 'SD'], [mu, sd], 0.06) }; });

/* 3.2 */
add('3.2', 'e', r => { const pr = r.pick([['As x increases, y tends to increase.', 'positive'], ['As x increases, y tends to decrease.', 'negative'], ['The points show no pattern.', 'no correlation']]);
  return { q: `Describe the correlation: ${pr[0]}`, a: pr[1], s: [`This is ${pr[1]}.`], c: mc(r, pr[1], ['positive', 'negative', 'no correlation'].filter(x => x !== pr[1])) }; });
add('3.2', 'm', r => { const rv = r.pick([-0.95, -0.7, -0.4, -0.1, 0.15, 0.5, 0.75, 0.92]), a = Math.abs(rv), str = a >= 0.67 ? 'strong' : a >= 0.33 ? 'moderate' : 'weak', dir = rv > 0 ? 'positive' : 'negative', right = `${str} ${dir}`;
  return { q: `A scatter plot has a correlation coefficient of ${m(`r = ${rv}`)}. Describe the correlation.`, a: right, s: [`|r| = ${a}: ${str}. The sign gives the direction: ${dir}.`], c: mc(r, right, ['strong', 'moderate', 'weak'].flatMap(s => ['positive', 'negative'].map(d => `${s} ${d}`)).filter(x => x !== right).slice(0, 5).sort(() => 0).slice(0, 3)) }; });
add('3.2', 'h', r => { const pr = r.pick([['ice cream sales and drownings', 'a common cause (hot weather)'], ['number of firefighters at a fire and the damage', 'a common cause (size of the fire)'], ['shoe size and reading level of children', 'a common cause (age)']]);
  return { q: `There is a strong positive correlation between ${pr[0]}. What best explains it?`, a: pr[1], s: [`Neither causes the other; both depend on ${pr[1].replace('a common cause ', '').replace(/[()]/g, '')}.`], c: mc(r, pr[1], ['the first causes the second', 'the second causes the first', 'it must be a coincidence']) }; });

/* 3.3 */
add('3.3', 'e', r => { const mm = r.pick([1.5, 2, 2.5, 3]), b = r.i(5, 30), x = r.i(5, 20), y = mm * x + b;
  return { q: `A line of best fit is ${m(`y = ${mm}x + ${b}`)}. Predict ${m('y')} when ${m(`x = ${x}`)}.`, a: m(String(+y.toFixed(2))), s: [D(`y = ${mm}(${x}) + ${b}`), D(`= ${+y.toFixed(2)}`)], c: num(y, 0.011) }; });
add('3.3', 'm', r => { const [x1, y1] = [r.i(1, 5), r.i(10, 30)], [x2, y2] = [x1 + r.i(3, 8), y1 + r.i(5, 40)], mm = (y2 - y1) / (x2 - x1), b = y1 - mm * x1;
  return { q: `A line of best fit passes through ${m(`(${x1}, ${y1})`)} and ${m(`(${x2}, ${y2})`)}. Find its equation. Round to two decimal places.`, a: m(`y \\approx ${r2(mm)}x ${b < 0 ? '-' : '+'} ${r2(Math.abs(b))}`), s: [D(`m = \\frac{${y2} - ${y1}}{${x2} - ${x1}}`), D(`\\approx ${r2(mm)}`), D(`b = ${y1} - ${r2(mm)}(${x1})`), D(`\\approx ${r2(b)}`)], c: nv(['m', 'b'], [mm, b], 0.02) }; });
add('3.3', 'h', r => { const mm = r.pick([2, 3, 4]), b = r.i(5, 15), xs = [1, 2, 3, 4, 5, 6], ys = xs.map(x => mm * x + b + r.i(-2, 2)), n = xs.length, sx = xs.reduce((a, c) => a + c), sy = ys.reduce((a, c) => a + c), sxy = xs.reduce((a, c, i) => a + c * ys[i], 0), sxx = xs.reduce((a, c) => a + c * c, 0), M2 = (n * sxy - sx * sy) / (n * sxx - sx * sx), B2 = (sy - M2 * sx) / n;
  return { q: `${DESMOS}Find the equation of the line of best fit (linear regression). Round to two decimal places.${VT('x', 'y', xs, ys)}`, a: m(`y \\approx ${r2(M2)}x ${B2 < 0 ? '-' : '+'} ${r2(Math.abs(B2))}`), s: [`In Desmos, enter the table and type ${m('y_{1} \\sim mx_{1} + b')}.`, D(`m \\approx ${r2(M2)}`), D(`b \\approx ${r2(B2)}`)], c: nv(['m', 'b'], [M2, B2], 0.011) }; });

/* 3.4 */
add('3.4', 'e', r => { const p = r.pick([60, 75, 80, 90, 95]);
  return { q: `A student's mark is at the ${p}th percentile. What does this mean?`, a: `${p}% of the marks are at or below this mark`, s: [`The ${p}th percentile means about ${p}% of the data are at or below it.`], c: mc(r, `${p}% of the marks are at or below this mark`, [`the student scored ${p}%`, `${100 - p}% of the marks are at or below this mark`, `the student answered ${p} questions correctly`]) }; });
add('3.4', 'm', r => { const data = Array.from({ length: 9 }, () => r.i(10, 60)).sort((a, b) => a - b), md = med(data);
  return { q: `Find the median of: ${r.shuffle(data.slice()).join(', ')}.`, a: m(String(md)), s: [`Order the data: ${data.join(', ')}.`, `The middle (5th) value is ${md}.`], c: num(md) }; });
add('3.4', 'h', r => { const data = Array.from({ length: 10 }, () => r.i(10, 60)).sort((a, b) => a - b), [q1, q3] = quart(data);
  return { q: `Find the first quartile, the third quartile and the interquartile range of: ${data.join(', ')}.`, a: m(`Q_{1} = ${q1},\\ Q_{3} = ${q3},\\ IQR = ${q3 - q1}`), s: [`Lower half: ${data.slice(0, 5).join(', ')}, so ${m(`Q_{1} = ${q1}`)}.`, `Upper half: ${data.slice(5).join(', ')}, so ${m(`Q_{3} = ${q3}`)}.`, D(`IQR = ${q3} - ${q1}`), D(`= ${q3 - q1}`)], c: nums(['Q1', 'Q3', 'IQR'], [q1, q3, q3 - q1]) }; });

/* 3.A */
add('3.A', 'e', r => { const data = Array.from({ length: 6 }, () => r.i(20, 60)), mu = mean(data);
  return { q: `A cashier's tips (in dollars) over six shifts were ${data.join(', ')}. Find the mean tip per shift. Round to two decimal places.`, a: m(money(mu)), s: [D(`\\bar{x} = \\frac{${data.reduce((a, b) => a + b)}}{6}`), D(`\\approx ${r2(mu)}`)], c: num(mu, 0.011) }; });
add('3.A', 'm', r => { const mm = r.pick([12, 15, 18]), b = r.pick([20, 30, 50]), x = r.i(10, 40), y = mm * x + b;
  return { q: `A line of best fit for weekly earnings is ${m(`E = ${mm}h + ${b}`)}, where ${m('h')} is hours worked. Predict the earnings for ${x} h and state what the slope means.`, a: m(money(y)) + `; earnings rise about ${moneyT(mm)} per extra hour`, s: [D(`E = ${mm}(${x}) + ${b}`), D(`= ${y}`), `The slope ${mm} is the extra earnings for each extra hour.`], c: num(y) }; });
add('3.A', 'h', r => { const data = Array.from({ length: 10 }, () => r.i(20, 40)).sort((a, b) => a - b); data[9] = r.i(80, 120); const [q1, q3] = quart(data), iqr = q3 - q1, hi = q3 + 1.5 * iqr, out = data.filter(x => x > hi || x < q1 - 1.5 * iqr);
  return { q: `Commute times (min): ${data.join(', ')}. Use ${m('Q_{3} + 1.5(IQR)')} to decide whether ${data[9]} is an outlier.`, a: `${m(`Q_{3} + 1.5(IQR) = ${hi}`)}; ${data[9] > hi ? 'yes, it is an outlier' : 'no'}`, s: [D(`Q_{1} = ${q1},\\ Q_{3} = ${q3}`), D(`IQR = ${iqr}`), D(`Q_{3} + 1.5(${iqr}) = ${hi}`), `${data[9]} ${data[9] > hi ? '>' : '≤'} ${hi}: ${data[9] > hi ? 'it is an outlier' : 'not an outlier'}.`], c: num(hi, 0.011) }; });

/* 5.1 */
add('5.1', 'e', r => { const ys = [r.i(10, 30)]; for (let i = 0; i < 4; i++) ys.push(ys[i] + r.i(2, 9)); const right = 'increasing';
  return { q: `Describe the trend in this table.${VT('Year', 'Sales', [2021, 2022, 2023, 2024, 2025], ys)}`, a: right, s: ['Each value is larger than the one before, so the trend is increasing.'], c: mc(r, right, ['decreasing', 'constant', 'no trend']) }; });
add('5.1', 'm', r => { const a = r.i(100, 300), d = r.i(5, 20), ys = [0, 1, 2, 3].map(i => a - d * i), next = a - 4 * d;
  return { q: `The table shows a steady trend. Predict the value for 2026.${VT('Year', 'Members', [2022, 2023, 2024, 2025], ys)}`, a: m(String(next)), s: [`The value falls by ${d} each year.`, D(`${ys[3]} - ${d} = ${next}`)], c: num(next) }; });
add('5.1', 'h', r => { const base = r.i(40, 80), top = base + r.i(5, 10), right = 'the vertical axis does not start at 0, which exaggerates the change';
  return { q: `A bar graph shows sales rising from ${base} to ${top}, but its vertical axis starts at ${base - 2}. Why could the graph be misleading?`, a: right, s: ['Starting the axis near the smallest value makes small differences look large.'], c: mc(r, right, ['the bars are the wrong colour', 'the horizontal axis is labelled', 'it shows too many years']) }; });

/* 5.2 */
add('5.2', 'e', r => { const t1 = r.i(1, 3), t2 = t1 + r.i(2, 5), d1 = r.i(20, 80), d2 = d1 + r.i(40, 200), R = (d2 - d1) / (t2 - t1);
  return { q: `A car's odometer reads ${d1} km at ${t1} h and ${d2} km at ${t2} h. Find the average rate of change (average speed). Round to one decimal place.`, a: m(`\\approx ${r1(R)}\\text{ km/h}`), s: [D(`\\frac{${d2} - ${d1}}{${t2} - ${t1}}`), D(`\\approx ${r1(R)}\\text{ km/h}`)], c: num(R, 0.06) }; });
add('5.2', 'm', r => { const xs = [0, 2, 4, 6, 8], ys = xs.map(x => r.i(100, 140) + x * x * r.pick([2, 3])), i = r.i(0, 3), R = (ys[i + 1] - ys[i]) / 2;
  return { q: `Find the rate of change between ${m(`t = ${xs[i]}`)} and ${m(`t = ${xs[i + 1]}`)} s.${VT('t (s)', 'h (m)', xs, ys)}`, a: m(`${R}\\text{ m/s}`), s: [D(`\\frac{${ys[i + 1]} - ${ys[i]}}{${xs[i + 1]} - ${xs[i]}}`), D(`= ${R}`)], c: num(R) }; });
add('5.2', 'h', r => { const a = r.pick([2, 3]), b = r.pick([1.1, 1.2]), t1 = r.i(0, 2), t2 = t1 + r.i(2, 4), f = t => a * 100 * b ** t, R = (f(t2) - f(t1)) / (t2 - t1);
  return { q: `A population is ${m(`P = ${a * 100}(${b})^{t}`)}, where ${m('t')} is in years. Find the average rate of change from year ${t1} to year ${t2}. Round to one decimal place.`, a: m(`\\approx ${r1(R)}\\text{ per year}`), s: [D(`P(${t2}) \\approx ${r2(f(t2))}`), D(`P(${t1}) \\approx ${r2(f(t1))}`), D(`\\frac{${r2(f(t2))} - ${r2(f(t1))}}{${t2 - t1}} \\approx ${r1(R)}`)], c: num(R, 0.11) }; });

/* 5.3 */
add('5.3', 'e', r => { const F = r.pick([3.5, 4, 4.25]), k = r.pick([1.75, 2, 2.25]), d = r.i(5, 25), C = F + k * d;
  return { q: `A taxi charges ${moneyT(F)} plus ${moneyT(k)} per km. Write a linear model and find the cost of a ${d} km ride.`, a: m(`C = ${F} + ${k}d;\\ ${money(C)}`), s: [D(`C = ${F} + ${k}d`), D(`C = ${F} + ${k}(${d})`), D(`= ${r2(C)}`)], c: num(C, 0.011) }; });
add('5.3', 'm', r => { const F = r.pick([20, 25, 30]), k = r.pick([0.1, 0.15, 0.2]), C = r.pick([45, 50, 60]), d = (C - F) / k;
  return { q: `A rental costs ${moneyT(F)} per day plus ${moneyT(k)} per km. How far can you drive in one day for ${moneyT(C)}?`, a: m(`${r1(d)}\\text{ km}`), s: [D(`${F} + ${k}d = ${C}`), D(`d = \\frac{${C - F}}{${k}}`), D(`= ${r1(d)}`)], c: num(d, 0.06) }; });
add('5.3', 'h', r => { const F1 = r.pick([20, 30]), k1 = r.pick([0.25, 0.3]), F2 = F1 + r.pick([10, 15, 20]), k2 = r.pick([0.1, 0.15]), d = (F2 - F1) / (k1 - k2);
  return { q: `${DESMOS}Plan A costs ${moneyT(F1)} plus ${moneyT(k1)} per km. Plan B costs ${moneyT(F2)} plus ${moneyT(k2)} per km. For what distance do they cost the same?`, a: m(`${r1(d)}\\text{ km}`), s: [`Graph both lines in Desmos and find the intersection, or solve:`, D(`${F1} + ${k1}d = ${F2} + ${k2}d`), D(`${+(k1 - k2).toFixed(2)}d = ${F2 - F1}`), D(`d \\approx ${r1(d)}`)], c: num(d, 0.06) }; });

/* 5.4 */
add('5.4', 'e', r => { const a = r.pick([-4.9, -5]), v = r.i(10, 25), h0 = r.i(1, 20), t = r.i(1, 3), h = a * t * t + v * t + h0;
  return { q: `A ball's height is ${m(`h = ${a}t^{2} + ${v}t + ${h0}`)} metres. Find its height at ${m(`t = ${t}`)} s.`, a: m(`${r1(h)}\\text{ m}`), s: [D(`h = ${a}(${t})^{2} + ${v}(${t}) + ${h0}`), D(`= ${r1(h)}`)], c: num(h, 0.06) }; });
add('5.4', 'm', r => { const a = -5, v = r.pick([10, 20, 30]), h0 = r.i(1, 20), t = v / 10, H = a * t * t + v * t + h0;
  return { q: `${DESMOS}A ball's height is ${m(`h = -5t^{2} + ${v}t + ${h0}`)} metres. Find the maximum height and when it occurs.`, a: m(`${H}\\text{ m at } t = ${t}\\text{ s}`), s: ['Graph the function and click the vertex:', D(`(${t}, ${H})`)], c: nums(['Max height', 'Time'], [H, t]) }; });
add('5.4', 'h', r => { const a = -5, v = r.pick([10, 15, 20]), h0 = r.i(5, 30), D_ = v * v + 20 * h0, t = (v + Math.sqrt(D_)) / 10;
  return { q: `${DESMOS}A ball's height is ${m(`h = -5t^{2} + ${v}t + ${h0}`)} metres. When does it hit the ground? Round to two decimal places.`, a: m(`t \\approx ${r2(t)}\\text{ s}`), s: ['Graph the function and find the positive zero:', D(`t \\approx ${r2(t)}`)], c: num(t, 0.011) }; });

/* 5.5 */
add('5.5', 'e', r => { const P0 = r.pick([100, 200, 500]), g = r.pick([2, 3, 5]), t = r.i(3, 8), P = P0 * (1 + g / 100) ** t;
  return { q: `A town of ${P0} people grows by ${g}% per year. Write the model and find the population after ${t} years.`, a: m(`P = ${P0}(${1 + g / 100})^{t};\\ \\approx ${Math.round(P)}`), s: [D(`P = ${P0}(${1 + g / 100})^{t}`), D(`P = ${P0}(${1 + g / 100})^{${t}}`), D(`\\approx ${Math.round(P)}`)], c: num(Math.round(P), 1.5) }; });
add('5.5', 'm', r => { const V0 = r.pick([25000, 30000, 40000]), d = r.pick([12, 15, 20]), t = r.i(2, 6), V = V0 * (1 - d / 100) ** t;
  return { q: `A car worth ${moneyT(V0)} loses ${d}% of its value each year. Find its value after ${t} years.`, a: m(money(V)), s: [D(`V = ${V0}(${1 - d / 100})^{${t}}`), D(`\\approx ${r2(V)}`)], c: num(V, 0.5) }; });
add('5.5', 'h', r => { const P0 = r.pick([100, 500]), g = r.pick([4, 5, 8, 10]), t = Math.log(2) / Math.log(1 + g / 100);
  return { q: `${DESMOS}A culture of ${P0} bacteria grows by ${g}% per hour. How long until it doubles? Round to one decimal place.`, a: m(`\\approx ${r1(t)}\\text{ h}`), s: [`Graph ${m(`y = ${P0}(${1 + g / 100})^{x}`)} and ${m(`y = ${2 * P0}`)}; the intersection is:`, D(`t \\approx ${r1(t)}`)], c: num(t, 0.06) }; });

/* 5.6 */
add('5.6', 'e', r => { const pr = r.pick([['The first differences are constant.', 'linear'], ['The second differences are constant.', 'quadratic'], ['Each value is the previous value times the same number.', 'exponential']]);
  return { q: `Which model fits best? ${pr[0]}`, a: pr[1], s: [`${pr[0]} This is ${pr[1]}.`], c: mc(r, pr[1], ['linear', 'quadratic', 'exponential'].filter(x => x !== pr[1])) }; });
add('5.6', 'm', r => { const kind = r.pick(['linear', 'quadratic', 'exponential']), xs = [0, 1, 2, 3, 4], a = r.i(2, 5), b = r.i(2, 6), ys = xs.map(x => kind === 'linear' ? a * x + b : kind === 'quadratic' ? a * x * x + b : b * 2 ** x);
  return { q: `Which type of model fits this data? Use differences or ratios.${VT('x', 'y', xs, ys)}`, a: kind, s: [kind === 'linear' ? `First differences are all ${a}.` : kind === 'quadratic' ? `Second differences are all ${2 * a}.` : 'Each y-value is double the one before (constant ratio 2).'], c: mc(r, kind, ['linear', 'quadratic', 'exponential'].filter(x => x !== kind)) }; });
add('5.6', 'h', r => { const b = r.pick([1.2, 1.5, 2]), a = r.pick([3, 5, 10]), xs = [0, 1, 2, 3, 4, 5], ys = xs.map(x => +(a * b ** x).toFixed(1));
  return { q: `${DESMOS}Use exponential regression to find a model ${m('y = ab^{x}')} for the data. Round to two decimal places.${VT('x', 'y', xs, ys)}`, a: m(`y \\approx ${r2(a)}(${r2(b)})^{x}`), s: [`In Desmos, type ${m('y_{1} \\sim ab^{x_{1}}')}.`, D(`a \\approx ${r2(a)},\\ b \\approx ${r2(b)}`)], c: nv(['a', 'b'], [a, b], 0.03) }; });

/* 5.A */
add('5.A', 'e', r => { const F = r.pick([30, 40]), k = r.pick([0.05, 0.1]), m0 = r.i(200, 800), C = F + k * m0;
  return { q: `A phone plan costs ${moneyT(F)} per month plus ${moneyT(k)} per MB over the limit. Find the bill when you go ${m0} MB over.`, a: m(money(C)), s: [D(`C = ${F} + ${k}(${m0})`), D(`= ${r2(C)}`)], c: num(C, 0.011) }; });
add('5.A', 'm', r => { const V0 = r.pick([1200, 1500, 2000]), d = r.pick([20, 25, 30]), V = V0 * (1 - d / 100) ** 3;
  return { q: `A laptop costs ${moneyT(V0)} and loses ${d}% of its value each year. What is it worth after 3 years? Which type of model is this?`, a: m(money(V)) + '; exponential (decay)', s: [D(`V = ${V0}(${1 - d / 100})^{3}`), D(`\\approx ${r2(V)}`), 'A constant percent change each year gives an exponential model.'], c: num(V, 0.5) }; });
add('5.A', 'h', r => { const a = r.pick([0.2, 0.25, 0.3]), b = r.pick([2, 3]), c = r.i(5, 20), v = r.pick([60, 80, 100]), D_ = a * v * v / 10 + b * v / 10 + c;
  return { q: `A car's stopping distance is modelled by ${m(`d = ${a / 10}v^{2} + ${b / 10}v + ${c}`)}, where ${m('v')} is speed (km/h) and ${m('d')} is in metres. Find the stopping distance at ${v} km/h.`, a: m(`${r1(D_)}\\text{ m}`), s: [D(`d = ${a / 10}(${v})^{2} + ${b / 10}(${v}) + ${c}`), D(`= ${r1(D_)}`)], c: num(D_, 0.06) }; });

/* 6.1 */
add('6.1', 'e', r => { const l = r.i(5, 20), w = r.i(3, 15), Pm = 2 * l + 2 * w;
  return { q: `Use ${m('P = 2l + 2w')} to find the perimeter when ${m(`l = ${l}`)} cm and ${m(`w = ${w}`)} cm.`, a: m(`${Pm}\\text{ cm}`), s: [D(`P = 2(${l}) + 2(${w})`), D(`= ${Pm}`)], c: num(Pm) }; });
add('6.1', 'm', r => { const C = r.i(-10, 35), F = 9 / 5 * C + 32;
  return { q: `Use ${m('F = \\frac{9}{5}C + 32')} to convert ${C}°C to degrees Fahrenheit.`, a: m(`${r1(F)}^{\\circ}\\text{F}`), s: [D(`F = \\frac{9}{5}(${C}) + 32`), D(`= ${r1(F)}`)], c: num(F, 0.06) }; });
add('6.1', 'h', r => { const w = r.i(50, 100), h = r.pick([1.6, 1.7, 1.75, 1.8]), B = w / (h * h);
  return { q: `Body mass index is ${m('BMI = \\frac{m}{h^{2}}')}, with mass ${m('m')} in kg and height ${m('h')} in metres. Find the BMI for ${w} kg and ${h} m. Round to one decimal place.`, a: m(`\\approx ${r1(B)}`), s: [D(`BMI = \\frac{${w}}{${h}^{2}}`), D(`\\approx ${r1(B)}`)], c: num(B, 0.06) }; });

/* 6.2 */
add('6.2', 'e', r => { const right = 'w = \\frac{A}{l}';
  return { q: `Rearrange ${m('A = lw')} to solve for ${m('w')}.`, a: m(right), s: [D('\\frac{A}{l} = w')], c: mc(r, right, ['w = Al', 'w = A - l', 'w = \\frac{l}{A}']) }; });
add('6.2', 'm', r => { const F = r.i(40, 100), C = (F - 32) * 5 / 9;
  return { q: `Rearrange ${m('F = \\frac{9}{5}C + 32')} for ${m('C')}, then find ${m('C')} when ${m(`F = ${F}`)}.`, a: m(`C = \\frac{5}{9}(F - 32);\\ \\approx ${r1(C)}`), s: [D('F - 32 = \\frac{9}{5}C'), D('C = \\frac{5}{9}(F - 32)'), D(`C = \\frac{5}{9}(${F - 32})`), D(`\\approx ${r1(C)}`)], c: num(C, 0.06) }; });
add('6.2', 'h', r => { const V = r.pick([500, 750, 1000]), h = r.pick([8, 10, 12]), rr = Math.sqrt(V / (Math.PI * h));
  return { q: `Rearrange ${m('V = \\pi r^{2}h')} for ${m('r')}, then find the radius of a ${h} cm tall can that holds ${V} cm³. Round to one decimal place.`, a: m(`r = \\sqrt{\\frac{V}{\\pi h}};\\ \\approx ${r1(rr)}\\text{ cm}`), s: [D('r^{2} = \\frac{V}{\\pi h}'), D('r = \\sqrt{\\frac{V}{\\pi h}}'), D(`r = \\sqrt{\\frac{${V}}{\\pi(${h})}}`), D(`\\approx ${r1(rr)}`)], c: num(rr, 0.06) }; });

/* 6.3 */
add('6.3', 'e', r => { const a = r.i(2, 6), b = r.i(2, 6);
  return { q: `Simplify ${m(`x^{${a}} \\times x^{${b}}`)}.`, a: m(`x^{${a + b}}`), s: [D(`x^{${a} + ${b}} = x^{${a + b}}`)], c: num(a + b) }; });
add('6.3', 'm', r => { const a = r.i(2, 5), b = r.i(2, 4), c = r.i(2, 6), k = r.pick([2, 3]);
  return { q: `Simplify ${m(`(${k}x^{${a}})^{${b}}`)}.`, a: m(`${k ** b}x^{${a * b}}`), s: [D(`= ${k}^{${b}}x^{${a} \\times ${b}}`), D(`= ${k ** b}x^{${a * b}}`)], c: num(a * b) }; });
add('6.3', 'h', r => { const a = r.i(4, 9), b = r.i(1, 3), c = r.i(2, 5), k = r.pick([6, 8, 12]), d = r.pick([2, 3]);
  return { q: `Simplify ${m(`\\frac{${k}x^{${a}}y^{${c}}}{${d}x^{${b}}y}`)}.`, a: m(`${k / d}x^{${a - b}}y^{${c - 1}}`.replace('y^{1}', 'y').replace('x^{1}', 'x')), s: [D(`= \\frac{${k}}{${d}}x^{${a} - ${b}}y^{${c} - 1}`), D(`= ${k / d}x^{${a - b}}y^{${c - 1}}`.replace('y^{1}', 'y').replace('x^{1}', 'x'))], c: nums(['Coefficient', 'x exponent', 'y exponent'], [k / d, a - b, c - 1]) }; });

/* 6.4 */
add('6.4', 'e', r => { const b = r.i(2, 9);
  return { q: `Evaluate ${m(`${b}^{0}`)}.`, a: m('1'), s: ['Any nonzero base to the exponent 0 is 1.'], c: mc(r, '1', ['0', String(b), '\\text{not defined}']) }; });
add('6.4', 'm', r => { const b = r.pick([2, 3, 4, 5]), n = r.i(1, 3), v = q(1, b ** n);
  return { q: `Evaluate ${m(`${b}^{-${n}}`)} as a fraction.`, a: m(v.tex()), s: [D(`${b}^{-${n}} = \\frac{1}{${b}^{${n}}}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('6.4', 'h', r => { const a = r.pick([2, 3]), b = r.pick([2, 3]), n = r.i(1, 3), v = q(b ** n, a ** n);
  return { q: `Evaluate ${m(`\\left(\\frac{${a}}{${b}}\\right)^{-${n}}`)}.`, a: m(v.tex()), s: [D(`= \\left(\\frac{${b}}{${a}}\\right)^{${n}}`), D(`= ${v.tex()}`)], c: num(v) }; });

/* 6.5 */
add('6.5', 'e', r => { const v = r.pick([4, 9, 16, 25, 36, 49, 64, 81, 100]);
  return { q: `Evaluate ${m(`${v}^{\\frac{1}{2}}`)}.`, a: m(String(Math.sqrt(v))), s: [D(`${v}^{\\frac{1}{2}} = \\sqrt{${v}}`), D(`= ${Math.sqrt(v)}`)], c: num(Math.sqrt(v)) }; });
add('6.5', 'm', r => { const [b, rt] = r.pick([[8, 3], [27, 3], [16, 4], [32, 5], [64, 3], [81, 4]]), e = r.i(2, 3), base = Math.round(b ** (1 / rt)), v = base ** e;
  return { q: `Evaluate ${m(`${b}^{\\frac{${e}}{${rt}}}`)}.`, a: m(String(v)), s: [D(`= (\\sqrt[${rt}]{${b}})^{${e}}`), D(`= ${base}^{${e}}`), D(`= ${v}`)], c: num(v) }; });
add('6.5', 'h', r => { const x = r.pick([2, 5, 10, 20]), rt = r.pick([3, 4, 5]), v = x ** (1 / rt);
  return { q: `Write ${m(`\\sqrt[${rt}]{${x}}`)} with a rational exponent and evaluate it. Round to three decimal places.`, a: m(`${x}^{\\frac{1}{${rt}}} \\approx ${v.toFixed(3)}`), s: [D(`\\sqrt[${rt}]{${x}} = ${x}^{\\frac{1}{${rt}}}`), D(`\\approx ${v.toFixed(3)}`)], c: num(v, 0.0011) }; });

/* 6.6 */
add('6.6', 'e', r => { const b = r.pick([2, 3, 5]), x = r.i(2, b === 2 ? 6 : 4);
  return { q: `Solve ${m(`${b}^{x} = ${b ** x}`)}.`, a: m(`x = ${x}`), s: [D(`${b}^{x} = ${b}^{${x}}`), D(`x = ${x}`)], c: num(x) }; });
add('6.6', 'm', r => { const b = r.pick([2, 3]), k = r.i(1, 3), x = r.i(1, 4), v = b ** (x + k);
  return { q: `Solve ${m(`${b}^{x + ${k}} = ${v}`)}.`, a: m(`x = ${x}`), s: [D(`${b}^{x + ${k}} = ${b}^{${x + k}}`), D(`x + ${k} = ${x + k}`), D(`x = ${x}`)], c: num(x) }; });
add('6.6', 'h', r => { const [a, b, base] = r.pick([[4, 8, 2], [9, 27, 3], [8, 4, 2], [25, 125, 5]]), pa = Math.round(Math.log(a) / Math.log(base)), pb = Math.round(Math.log(b) / Math.log(base)), x = r.i(1, 4); if ((pa * x) % pb) return null; const rhs = pa * x / pb;
  return { q: `Solve ${m(`${a}^{x} = ${b}^{${rhs}}`)}.`, a: m(`x = ${x}`), s: [D(`(${base}^{${pa}})^{x} = (${base}^{${pb}})^{${rhs}}`), D(`${pa}x = ${pb * rhs}`), D(`x = ${x}`)], c: num(x) }; });

/* 6.7 */
add('6.7', 'e', r => { const b = r.pick([2, 3, 5]), v = r.pick([10, 20, 50, 100]), x = Math.log(v) / Math.log(b);
  return { q: `${DESMOS}Solve ${m(`${b}^{x} = ${v}`)} by graphing. Round to two decimal places.`, a: m(`x \\approx ${r2(x)}`), s: [`Graph ${m(`y = ${b}^{x}`)} and ${m(`y = ${v}`)}; the intersection is:`, D(`x \\approx ${r2(x)}`)], c: num(x, 0.011) }; });
add('6.7', 'm', r => { const P = r.pick([500, 1000]), g = r.pick([1.05, 1.08, 1.1]), T = r.pick([2000, 3000]), x = Math.log(T / P) / Math.log(g);
  return { q: `${DESMOS}Solve ${m(`${P}(${g})^{x} = ${T}`)}. Round to two decimal places.`, a: m(`x \\approx ${r2(x)}`), s: [`Graph ${m(`y = ${P}(${g})^{x}`)} and ${m(`y = ${T}`)}; the intersection is:`, D(`x \\approx ${r2(x)}`)], c: num(x, 0.011) }; });
add('6.7', 'h', r => { const P = r.pick([200, 400]), d = r.pick([0.8, 0.9]), T = r.pick([50, 100]), x = Math.log(T / P) / Math.log(d);
  return { q: `${DESMOS}Solve ${m(`${P}(${d})^{x} = ${T}`)}. Round to two decimal places.`, a: m(`x \\approx ${r2(x)}`), s: [`Graph ${m(`y = ${P}(${d})^{x}`)} and ${m(`y = ${T}`)}; the intersection is:`, D(`x \\approx ${r2(x)}`)], c: num(x, 0.011) }; });

/* 6.8 */
add('6.8', 'e', r => { const A0 = r.pick([80, 100, 160]), hl = r.pick([5, 8, 10]), n = r.i(1, 4), A = A0 / 2 ** n;
  return { q: `${An(A0)} ${A0} mg sample has a half-life of ${hl} days. How much remains after ${n * hl} days?`, a: m(`${A}\\text{ mg}`), s: [D(`A = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{${n * hl}}{${hl}}}`), D(`= ${A0}\\left(\\frac{1}{2}\\right)^{${n}}`), D(`= ${A}`)], c: num(A, 0.011) }; });
add('6.8', 'm', r => { const P0 = r.pick([50, 100, 200]), dt = r.pick([20, 30, 40]), t = r.pick([60, 90, 120]), N = P0 * 2 ** (t / dt);
  return { q: `A bacteria colony of ${P0} doubles every ${dt} minutes. How many are there after ${t} minutes?`, a: m(String(Math.round(N))), s: [D(`N = ${P0}(2)^{\\frac{${t}}{${dt}}}`), D(`\\approx ${Math.round(N)}`)], c: num(Math.round(N), 1.5) }; });
add('6.8', 'h', r => { const A0 = r.pick([100, 200]), hl = r.pick([6, 8, 12]), T = r.pick([10, 20, 25]), t = hl * Math.log(T / A0) / Math.log(0.5);
  return { q: `${DESMOS}A ${A0} mg dose has a half-life of ${hl} h. When will ${T} mg remain? Round to one decimal place.`, a: m(`\\approx ${r1(t)}\\text{ h}`), s: [`Graph ${m(`y = ${A0}(0.5)^{\\frac{x}{${hl}}}`)} and ${m(`y = ${T}`)}; the intersection is:`, D(`t \\approx ${r1(t)}`)], c: num(t, 0.06) }; });

/* 6.A */
add('6.A', 'e', r => { const P = r.pick([1000, 2000, 5000]), i = r.pick([3, 4, 5]), n = r.i(2, 6), A = P * (1 + i / 100) ** n;
  return { q: `Use ${m('A = P(1 + i)^{n}')} to find the value of ${moneyT(P)} after ${n} years at ${i}% per year, compounded annually.`, a: m(money(A)), s: [D(`A = ${P}(${1 + i / 100})^{${n}}`), D(`\\approx ${r2(A)}`)], c: num(A, 0.011) }; });
add('6.A', 'm', r => { const v = r.pick([60, 80, 100]), t = r.pick([2, 3, 4]), d = v / 3.6 * t;
  return { q: `Convert ${v} km/h to m/s (divide by 3.6), then find the distance a car travels in ${t} s.`, a: m(`${r2(v / 3.6)}\\text{ m/s},\\ ${r1(d)}\\text{ m}`), s: [D(`\\frac{${v}}{3.6} \\approx ${r2(v / 3.6)}`), D(`d = ${r2(v / 3.6)}(${t})`), D(`\\approx ${r1(d)}`)], c: num(d, 0.11) }; });
add('6.A', 'h', r => { const T0 = r.pick([90, 95]), Ta = 20, k = r.pick([0.9, 0.95]), Tt = r.pick([40, 50, 60]), t = Math.log((Tt - Ta) / (T0 - Ta)) / Math.log(k);
  return { q: `${DESMOS}A cup of tea cools by ${m(`T = 20 + ${T0 - Ta}(${k})^{t}`)} °C after ${m('t')} minutes. When does it reach ${Tt}°C? Round to one decimal place.`, a: m(`\\approx ${r1(t)}\\text{ min}`), s: [`Graph the model and ${m(`y = ${Tt}`)}; the intersection is:`, D(`t \\approx ${r1(t)}`)], c: num(t, 0.06) }; });

/* 7.1 */
add('7.1', 'e', r => { const price = r.pick([400000, 550000, 700000]), dp = r.pick([5, 10, 20]), M_ = price * (1 - dp / 100);
  return { q: `A home costs ${moneyT(price)}. With a ${dp}% down payment, how much is the down payment and how much is the mortgage?`, a: m(`${money(price * dp / 100)},\\ ${money(M_)}`), s: [D(`${price} \\times ${dp / 100} = ${price * dp / 100}`), D(`${price} - ${price * dp / 100} = ${M_}`)], c: nums(['Down payment', 'Mortgage'], [price * dp / 100, M_]) }; });
add('7.1', 'm', r => { const pay = r.pick([1800, 2200, 2600]), y = r.pick([20, 25]), Mt = r.pick([300000, 350000, 400000]), tot = pay * 12 * y;
  return { q: `A ${moneyT(Mt)} mortgage is paid off with payments of ${moneyT(pay)} per month for ${y} years. Find the total paid and the total interest.`, a: m(`${money(tot)},\\ ${money(tot - Mt)}`), s: [D(`${pay} \\times 12 \\times ${y} = ${tot}`), D(`${tot} - ${Mt} = ${tot - Mt}`)], c: nums(['Total', 'Interest'], [tot, tot - Mt]) }; });
add('7.1', 'h', r => { const inc = r.pick([6000, 7500, 9000]), tax = r.pick([300, 400]), heat = r.pick([100, 150]), max = 0.32 * inc - tax - heat;
  return { q: `Lenders use a gross debt service ratio of 32%: housing costs (mortgage, property tax, heating) may be at most 32% of gross monthly income. With income ${moneyT(inc)}, tax ${moneyT(tax)} and heating ${moneyT(heat)} per month, find the largest monthly mortgage payment.`, a: m(money(max)), s: [D(`0.32 \\times ${inc} = ${0.32 * inc}`), D(`${0.32 * inc} - ${tax} - ${heat} = ${max}`)], c: num(max, 0.011) }; });

/* 7.2 */
add('7.2', 'e', r => { const rent = r.pick([1600, 1900, 2200]), inc = r.pick([4500, 5500, 6500]), pct = rent / inc * 100;
  return { q: `Rent is ${moneyT(rent)} per month on an income of ${moneyT(inc)} per month. What percent of income is rent? Round to one decimal place.`, a: m(`\\approx ${r1(pct)}\\%`), s: [D(`\\frac{${rent}}{${inc}} \\times 100`), D(`\\approx ${r1(pct)}\\%`)], c: num(pct, 0.06) }; });
add('7.2', 'm', r => { const pr = r.pick([['You may move for work in a year or two.', 'rent'], ['You plan to stay for many years and have a down payment saved.', 'buy']]);
  return { q: `${pr[0]} Would renting or buying usually make more sense?`, a: pr[1], s: [pr[1] === 'rent' ? 'Renting is flexible and avoids the costs of buying and selling.' : 'Buying builds equity over many years.'], c: mc(r, pr[1], [pr[1] === 'rent' ? 'buy' : 'rent']) }; });
add('7.2', 'h', r => { const price = r.pick([450000, 500000]), lt = 0.02 * price, legal = r.pick([1500, 2000]), insp = r.pick([400, 500]), tot = lt + legal + insp;
  return { q: `Closing costs on a ${moneyT(price)} home include land transfer tax of about 2% of the price, legal fees of ${moneyT(legal)} and an inspection for ${moneyT(insp)}. Find the total closing costs.`, a: m(money(tot)), s: [D(`0.02 \\times ${price} = ${lt}`), D(`${lt} + ${legal} + ${insp} = ${tot}`)], c: num(tot) }; });

/* 7.3 */
add('7.3', 'e', r => { const rent = r.pick([1500, 1800, 2100]), ins = r.pick([20, 25, 30]), tot = 12 * (rent + ins);
  return { q: `Rent is ${moneyT(rent)} per month and tenant insurance is ${moneyT(ins)} per month. Find the yearly cost of renting.`, a: m(money(tot)), s: [D(`12(${rent} + ${ins}) = ${tot}`)], c: num(tot) }; });
add('7.3', 'm', r => { const mort = r.pick([1900, 2300]), tax = r.pick([300, 400]), ins = r.pick([80, 100]), maint = r.pick([150, 200]), tot = mort + tax + ins + maint;
  return { q: `A homeowner pays ${moneyT(mort)} mortgage, ${moneyT(tax)} property tax, ${moneyT(ins)} insurance and about ${moneyT(maint)} maintenance per month. Find the monthly cost of owning.`, a: m(money(tot)), s: [D(`${mort} + ${tax} + ${ins} + ${maint} = ${tot}`)], c: num(tot) }; });
add('7.3', 'h', r => { const own = r.pick([2700, 3000, 3200]), rent = r.pick([2100, 2300, 2500]), y = r.pick([5, 10]), diff = (own - rent) * 12 * y;
  return { q: `Owning costs ${moneyT(own)} per month and renting a similar home costs ${moneyT(rent)} per month. Over ${y} years, how much more does owning cost? What could make owning still worthwhile?`, a: m(money(diff)) + '; equity built and any increase in the home’s value', s: [D(`(${own} - ${rent}) \\times 12 \\times ${y} = ${diff}`), 'Part of each mortgage payment builds equity, and the home may gain value.'], c: num(diff) }; });

/* 7.4 */
add('7.4', 'e', r => { const inc = r.pick([3200, 3800, 4500]), p = r.pick([10, 15, 20]);
  return { q: `A budget sets aside ${p}% of a net monthly income of ${moneyT(inc)} for savings. How much is saved each month?`, a: m(money(inc * p / 100)), s: [D(`${inc} \\times ${p / 100} = ${inc * p / 100}`)], c: num(inc * p / 100) }; });
add('7.4', 'm', r => { const inc = r.pick([3000, 3500, 4000]), ex = [r.i(1200, 1600), r.i(300, 500), r.i(200, 400), r.i(150, 300)], left = inc - ex.reduce((a, b) => a + b);
  return { q: `Net monthly income is ${moneyT(inc)}. Expenses are rent ${moneyT(ex[0])}, food ${moneyT(ex[1])}, transportation ${moneyT(ex[2])} and phone/internet ${moneyT(ex[3])}. How much is left for other spending and savings?`, a: m(money(left)), s: [D(`${ex.join(' + ')} = ${ex.reduce((a, b) => a + b)}`), D(`${inc} - ${ex.reduce((a, b) => a + b)} = ${left}`)], c: num(left) }; });
add('7.4', 'h', r => { const gross = r.pick([52000, 60000, 68000]), ded = r.pick([22, 25, 28]), net = gross * (1 - ded / 100) / 12, needs = net * 0.5, wants = net * 0.3, sav = net * 0.2;
  return { q: `A gross salary of ${moneyT(gross)} per year has ${ded}% deducted for taxes and benefits. Using the 50/30/20 rule on net monthly income, how much goes to needs, wants and savings?`, a: m(`${money(needs)},\\ ${money(wants)},\\ ${money(sav)}`), s: [D(`\\text{net per month} = \\frac{${gross}(${1 - ded / 100})}{12}`), D(`\\approx ${r2(net)}`), D(`0.5 \\times ${r2(net)} \\approx ${r2(needs)}`), D(`0.3 \\times ${r2(net)} \\approx ${r2(wants)}`), D(`0.2 \\times ${r2(net)} \\approx ${r2(sav)}`)], c: nv(['Needs', 'Wants', 'Savings'], [needs, wants, sav], 0.02) }; });

/* 7.5 */
add('7.5', 'e', r => { const P = r.pick([1000, 2500, 4000]), rt = r.pick([3, 4, 6]), [k, nm] = r.pick(PER), y = r.i(2, 6), i = rt / 100 / k, n = k * y;
  return { q: `Find ${m('i')} and ${m('n')} for ${rt}% per year compounded ${nm} for ${y} years.`, a: m(`i = ${i6(i)},\\ n = ${n}`), s: [D(`i = \\frac{${rt / 100}}{${k}}`), D(`= ${i6(i)}`), D(`n = ${k}(${y})`), D(`= ${n}`)], c: nv(['i', 'n'], [i, n], 0.00001) }; });
add('7.5', 'm', r => { const A = r.pick([5000, 8000, 10000]), rt = r.pick([4, 5, 6]), [k, nm] = r.pick(PER), y = r.i(3, 8), i = rt / 100 / k, n = k * y, P = A / (1 + i) ** n;
  return { q: `How much must be invested now at ${rt}% per year, compounded ${nm}, to have ${moneyT(A)} in ${y} years? Use ${m('P = \\frac{A}{(1 + i)^{n}}')}.`, a: m(money(P)), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`P = \\frac{${A}}{(${i6(1 + i)})^{${n}}}`), D(`\\approx ${r2(P)}`)], c: num(P, 0.02) }; });
add('7.5', 'h', r => { const P = r.pick([1000, 2000]), rt = r.pick([4, 6, 8]), k = 12, i = rt / 1200, n = Math.log(2) / Math.log(1 + i);
  return { q: `${DESMOS}How long does it take ${moneyT(P)} to double at ${rt}% per year, compounded monthly? Round up to the next whole month and give the answer in years and months.`, a: m(`${Math.ceil(n)}\\text{ months}`) + ` (${Math.floor(Math.ceil(n) / 12)} years ${Math.ceil(n) % 12} months)`, s: [`Graph ${m(`y = ${P}(1 + ${i6(i)})^{x}`)} and ${m(`y = ${2 * P}`)}:`, D(`n \\approx ${r2(n)}`), `Round up: ${Math.ceil(n)} months.`], c: num(Math.ceil(n)) }; });

/* 7.6 */
add('7.6', 'e', r => { const R = r.pick([50, 100, 200]), rt = r.pick([3, 4, 5]), y = r.pick([5, 10]), i = rt / 100, n = y, A = FVf(R, i, n);
  return { q: `${moneyT(R)} is deposited at the end of each year for ${y} years at ${rt}% per year, compounded annually. Find the future value. Use ${m('FV = \\frac{R[(1 + i)^{n} - 1]}{i}')}.`, a: m(money(A)), s: [D(`FV = \\frac{${R}[(${i6(1 + i)})^{${n}} - 1]}{${i}}`), D(`\\approx ${r2(A)}`)], c: num(A, 0.02) }; });
add('7.6', 'm', r => { const R = r.pick([75, 100, 150]), rt = r.pick([4, 6]), y = r.pick([3, 5]), i = rt / 400, n = 4 * y, A = FVf(R, i, n), I = A - R * n;
  return { q: `${moneyT(R)} is deposited at the end of every quarter for ${y} years at ${rt}% per year, compounded quarterly. Find the future value and the interest earned. Use ${m('FV = \\frac{R[(1 + i)^{n} - 1]}{i}')}.`, a: m(`${money(A)},\\ ${money(I)}`), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`FV = \\frac{${R}[(${i6(1 + i)})^{${n}} - 1]}{${i6(i)}}`), D(`\\approx ${r2(A)}`), D(`I \\approx ${r2(A)} - ${R * n}`), D(`\\approx ${r2(I)}`)], c: nv(['FV', 'Interest'], [A, I], 0.05) }; });
add('7.6', 'h', r => { const R = r.pick([100, 200]), rt = r.pick([5, 6, 7]), y1 = r.pick([10, 15]), y2 = y1 + r.pick([10, 15]), i = rt / 1200, A1 = FVf(R, i, 12 * y1), A2 = FVf(R, i, 12 * y2);
  return { q: `${moneyT(R)} is deposited at the end of every month at ${rt}% per year, compounded monthly. Compare the future value after ${y1} years and after ${y2} years. Use ${m('FV = \\frac{R[(1 + i)^{n} - 1]}{i}')}.`, a: m(`${money(A1)},\\ ${money(A2)}`), s: [D(`i = ${i6(i)}`), D(`FV_{${y1}} = \\frac{${R}[(${i6(1 + i)})^{${12 * y1}} - 1]}{${i6(i)}}`), D(`\\approx ${r2(A1)}`), D(`FV_{${y2}} = \\frac{${R}[(${i6(1 + i)})^{${12 * y2}} - 1]}{${i6(i)}}`), D(`\\approx ${r2(A2)}`)], c: nv(['FV first', 'FV second'], [A1, A2], 0.1) }; });

/* 7.7 */
add('7.7', 'e', r => { const R = r.pick([500, 1000, 2000]), rt = r.pick([4, 5, 6]), y = r.pick([5, 10]), i = rt / 100, PV = PVf(R, i, y);
  return { q: `How much must be invested now at ${rt}% per year, compounded annually, to pay out ${moneyT(R)} at the end of each year for ${y} years? Use ${m('PV = \\frac{R[1 - (1 + i)^{-n}]}{i}')}.`, a: m(money(PV)), s: [D(`PV = \\frac{${R}[1 - (${i6(1 + i)})^{-${y}}]}{${i}}`), D(`\\approx ${r2(PV)}`)], c: num(PV, 0.02) }; });
add('7.7', 'm', r => { const R = r.pick([300, 400, 500]), rt = r.pick([5, 6, 8]), y = r.pick([3, 4, 5]), i = rt / 1200, n = 12 * y, PV = PVf(R, i, n);
  return { q: `A car loan is repaid with ${moneyT(R)} at the end of every month for ${y} years at ${rt}% per year, compounded monthly. How much was borrowed, and how much interest is paid? Use ${m('PV = \\frac{R[1 - (1 + i)^{-n}]}{i}')}.`, a: m(`${money(PV)},\\ ${money(R * n - PV)}`), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`PV = \\frac{${R}[1 - (${i6(1 + i)})^{-${n}}]}{${i6(i)}}`), D(`\\approx ${r2(PV)}`), D(`I \\approx ${R * n} - ${r2(PV)}`), D(`\\approx ${r2(R * n - PV)}`)], c: nv(['Borrowed', 'Interest'], [PV, R * n - PV], 0.05) }; });
add('7.7', 'h', r => { const R = r.pick([1500, 2000, 2500]), rt = r.pick([4, 5]), y = r.pick([20, 25]), i = rt / 1200, n = 12 * y, PV = PVf(R, i, n);
  return { q: `A retiree wants to withdraw ${moneyT(R)} at the end of every month for ${y} years. The account earns ${rt}% per year, compounded monthly. How much must be in the account at retirement? Use ${m('PV = \\frac{R[1 - (1 + i)^{-n}]}{i}')}.`, a: m(money(PV)), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`PV = \\frac{${R}[1 - (${i6(1 + i)})^{-${n}}]}{${i6(i)}}`), D(`\\approx ${r2(PV)}`)], c: num(PV, 0.5) }; });

/* 7.8 */
add('7.8', 'e', r => { const FV = r.pick([5000, 10000, 20000]), rt = r.pick([3, 4, 5]), y = r.pick([3, 5]), i = rt / 100, R = FV * i / ((1 + i) ** y - 1);
  return { q: `What annual deposit (end of each year) at ${rt}% per year, compounded annually, grows to ${moneyT(FV)} in ${y} years? Use ${m('R = \\frac{FV \\times i}{(1 + i)^{n} - 1}')}.`, a: m(money(R)), s: [D(`R = \\frac{${FV}(${i})}{(${i6(1 + i)})^{${y}} - 1}`), D(`\\approx ${r2(R)}`)], c: num(R, 0.02) }; });
add('7.8', 'm', r => { const PV = r.pick([15000, 20000, 25000]), rt = r.pick([5, 6, 7]), y = r.pick([4, 5]), i = rt / 1200, n = 12 * y, R = PV * i / (1 - (1 + i) ** -n);
  return { q: `Find the monthly payment on a ${moneyT(PV)} car loan at ${rt}% per year, compounded monthly, for ${y} years. Use ${m('R = \\frac{PV \\times i}{1 - (1 + i)^{-n}}')}.`, a: m(money(R)), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`R = \\frac{${PV}(${i6(i)})}{1 - (${i6(1 + i)})^{-${n}}}`), D(`\\approx ${r2(R)}`)], c: num(R, 0.02) }; });
add('7.8', 'h', r => { const PV = r.pick([300000, 400000]), rt = r.pick([4, 5, 6]), y1 = 20, y2 = 25, i = rt / 1200, R1 = PV * i / (1 - (1 + i) ** -(12 * y1)), R2 = PV * i / (1 - (1 + i) ** -(12 * y2)), save = R2 * 12 * y2 - R1 * 12 * y1;
  return { q: `A ${moneyT(PV)} mortgage is at ${rt}% per year, compounded monthly. Find the monthly payment for a 20-year and a 25-year term, and how much interest the 20-year term saves. Use ${m('R = \\frac{PV \\times i}{1 - (1 + i)^{-n}}')}.`, a: m(`${money(R1)},\\ ${money(R2)};\\ \\approx ${money(save)}`), s: [D(`i = ${i6(i)}`), D(`R_{20} = \\frac{${PV}(${i6(i)})}{1 - (${i6(1 + i)})^{-240}}`), D(`\\approx ${r2(R1)}`), D(`R_{25} = \\frac{${PV}(${i6(i)})}{1 - (${i6(1 + i)})^{-300}}`), D(`\\approx ${r2(R2)}`), D(`\\text{savings} \\approx ${r2(R2)}(300) - ${r2(R1)}(240)`), D(`\\approx ${r2(save)}`)], c: nv(['20-year', '25-year'], [R1, R2], 0.02) }; });

/* 7.A */
add('7.A', 'e', r => { const price = r.pick([25000, 30000]), dp = r.pick([3000, 5000]), loan = price - dp;
  return { q: `A ${moneyT(price)} car is bought with ${moneyT(dp)} down. How much must be borrowed?`, a: m(money(loan)), s: [D(`${price} - ${dp} = ${loan}`)], c: num(loan) }; });
add('7.A', 'm', r => { const R = r.pick([200, 300, 400]), rt = r.pick([5, 6]), y = r.pick([10, 15]), i = rt / 1200, A = FVf(R, i, 12 * y), goal = r.pick([30000, 50000, 70000]);
  return { q: `A family saves ${moneyT(R)} at the end of every month for ${y} years at ${rt}% per year, compounded monthly, for an education fund. Will they reach ${moneyT(goal)}? Use ${m('FV = \\frac{R[(1 + i)^{n} - 1]}{i}')}.`, a: m(money(A)) + (A >= goal ? '; yes' : '; no'), s: [D(`FV = \\frac{${R}[(${i6(1 + i)})^{${12 * y}} - 1]}{${i6(i)}}`), D(`\\approx ${r2(A)}`), A >= goal ? 'This is at least the goal.' : 'This is less than the goal.'], c: num(A, 0.1) }; });
add('7.A', 'h', r => { const R = r.pick([400, 500]), rt = r.pick([6, 8]), y = 40, i = rt / 1200, n = 12 * y, A = FVf(R, i, n), A2 = FVf(R, i, n - 120);
  return { q: `Compare saving ${moneyT(R)} per month from age 25 to 65 with saving the same from age 35 to 65, at ${rt}% per year compounded monthly. Find both future values. Use ${m('FV = \\frac{R[(1 + i)^{n} - 1]}{i}')}.`, a: m(`${money(A)},\\ ${money(A2)}`), s: [D(`i = ${i6(i)}`), D(`FV_{40} = \\frac{${R}[(${i6(1 + i)})^{480} - 1]}{${i6(i)}}`), D(`\\approx ${r2(A)}`), D(`FV_{30} = \\frac{${R}[(${i6(1 + i)})^{360} - 1]}{${i6(i)}}`), D(`\\approx ${r2(A2)}`)], c: nv(['From 25', 'From 35'], [A, A2], 1) }; });
})();
