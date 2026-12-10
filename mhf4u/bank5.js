/* Unit 5: Trigonometric Functions and Equations (radians) */
(function () {
'use strict';
const M = (typeof window !== 'undefined' ? window : globalThis).MHF4U, H = M.H;
const { Q, q, T, P, m, D, mc, num, nums, set, W, DESMOS, dec2, RAD, radV, radTeX, radInv, angTeX, trigAll } = H;
const piFrac = (n, d) => { const f = q(n, d); if (f.n === 0) return '0'; const a = Math.abs(f.n), sg = f.n < 0 ? '-' : ''; const top = (a === 1 ? '' : a) + '\\pi'; return sg + (f.d === 1 ? top : `\\frac{${top}}{${f.d}}`); };
const KS = [q(2), q(3), q(4), q(1, 2), q(1, 3), q(3, 2), q(2, 3)];
const kTeX = k => (k.v === 1 ? '' : k.tex());
const sgn = (c) => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
const aT = a => (a === 1 ? '' : a === -1 ? '-' : a);
// all n in 0..24 (units of pi/12) with f(n*pi/12) equal to value v
function solveSpecial(f, v) { const out = []; for (let n = 0; n <= 24; n++) { if (n % 2 && n % 3) continue; const t = trigAll(n)[f]; if (t && Math.abs(radV(t) - v) < 1e-9) out.push(n); } return out; }
const nList = ns => ns.map(angTeX).join(',\\ ');
const VALS = { sin: [RAD(0), RAD(q(1, 2)), RAD(q(-1, 2)), RAD(q(1, 2), 2), RAD(q(-1, 2), 2), RAD(q(1, 2), 3), RAD(q(-1, 2), 3), RAD(1), RAD(-1)], tan: [RAD(1), RAD(-1), RAD(0), RAD(1, 3), RAD(-1, 3), RAD(q(1, 3), 3), RAD(q(-1, 3), 3)] };
VALS.cos = VALS.sin;

const U = {};
/* 5.1 Graphs of Sine, Cosine and Tangent, and Changing the Period */
U['5.1'] = {
  e: [
    r => { const f = r.pick(['sin', 'cos']), a = r.nz(-5, 5), c = r.i(-6, 6); const mx = Math.abs(a) + c, mn = -Math.abs(a) + c;
      return { q: `State the maximum and minimum values of ${m(`y = ${aT(a)}\\${f} x${sgn(c)}`)}.`, a: `max ${m(mx)}, min ${m(mn)}`, s: [`The amplitude is ${m(Math.abs(a))} and the graph is shifted ${c >= 0 ? 'up' : 'down'} ${m(Math.abs(c))}.`, D(`\\text{max} = ${Math.abs(a)}${sgn(c)}`), D(`= ${mx}`), D(`\\text{min} = -${Math.abs(a)}${sgn(c)}`), D(`= ${mn}`)], c: nums(['Maximum', 'Minimum'], [mx, mn]) }; },
    r => { const f = r.pick(['sin', 'cos', 'tan']), k = r.pick(KS); const per = (f === 'tan' ? q(1) : q(2)).div(k);
      return { q: `Determine the period of ${m(`y = \\${f}(${kTeX(k)}x)`)}.`, a: m(piFrac(per.n, per.d)), s: [D(`\\text{period} = \\frac{${f === 'tan' ? '\\pi' : '2\\pi'}}{${k.tex()}}`), D(`= ${piFrac(per.n, per.d)}`)], c: num(per.v * Math.PI) }; }
  ],
  m: [
    r => { const f = r.pick(['sin', 'cos']), a = r.i(2, 6) * r.sign(), per = r.pick([q(1), q(4), q(2, 3), q(1, 2), q(3), q(4, 3)]); const k = q(2).div(per);
      return { q: `Write an equation for a ${f === 'sin' ? 'sine' : 'cosine'} function with amplitude ${m(Math.abs(a))}${a < 0 ? ', reflected in the x-axis,' : ''} and period ${m(piFrac(per.n, per.d))}.`, a: m(`y = ${aT(a)}\\${f}(${kTeX(k)}x)`),
        s: [D(`k = \\frac{2\\pi}{\\text{period}}`), D(`= \\frac{2\\pi}{${piFrac(per.n, per.d)}}`), D(`= ${k.tex()}`), D(`y = ${aT(a)}\\${f}(${kTeX(k)}x)`)], c: num(k) }; },
    r => { const f = r.pick(['sin', 'cos']), a = r.nz(-5, 5), c = r.i(-5, 5); const xs = f === 'sin' ? (a > 0 ? [6] : [18]) : (a > 0 ? [0, 24] : [12]); const mx = Math.abs(a) + c;
      return { q: `On the interval ${m('x \\in [0, 2\\pi]')}, state the maximum value of ${m(`y = ${aT(a)}\\${f} x${sgn(c)}`)} and the value(s) of ${m('x')} where it occurs.`, a: `max ${m(mx)} at ${m('x = ' + nList(xs))}`,
        s: [`${a > 0 ? 'The maximum of' : 'The graph is reflected, so the maximum comes from the minimum of'} ${m(`y = \\${f} x`)}, which occurs at ${m('x = ' + nList(xs))}.`, D(`y = ${Math.abs(a)}${sgn(c)}`), D(`= ${mx}`)], c: { t: 'nums', labels: ['Maximum value', 'x (first value)'], v: [mx, xs[0] * Math.PI / 12] } }; }
  ],
  h: [
    r => { const k = r.pick([q(2), q(3), q(4), q(1, 2), q(1, 3)]); const per = q(1).div(k), as = q(1, 2).div(k);
      return { q: `For ${m(`y = \\tan(${kTeX(k)}x)`)}, determine the period and the equation of the first vertical asymptote to the right of the y-axis.`, a: `period ${m(piFrac(per.n, per.d))}; ${m('x = ' + piFrac(as.n, as.d))}`,
        s: [D(`\\text{period} = \\frac{\\pi}{${k.tex()}}`), D(`= ${piFrac(per.n, per.d)}`), `${m('y = \\tan\\theta')} has an asymptote at ${m('\\theta = \\frac{\\pi}{2}')}.`, D(`${kTeX(k)}x = \\frac{\\pi}{2}`), D(`x = ${piFrac(as.n, as.d)}`)], c: nums(['Period', 'Asymptote: x ='], [per.v * Math.PI, as.v * Math.PI]) }; },
    r => { const k = r.pick([1, 2, 3]), a = r.nz(-4, 4), c = r.nz(-4, 4), which = r.i(0, 2);
      const F = [[`y = ${aT(a)}\\cos(${k === 1 ? '' : k}x)`, 'Even', `${m(`\\cos(-${k === 1 ? '' : k}x) = \\cos(${k === 1 ? '' : k}x)`)}, so ${m('f(-x) = f(x)')}.`], [`y = ${aT(a)}\\sin(${k === 1 ? '' : k}x)`, 'Odd', `${m(`\\sin(-${k === 1 ? '' : k}x) = -\\sin(${k === 1 ? '' : k}x)`)}, so ${m('f(-x) = -f(x)')}.`], [`y = ${aT(a)}\\sin(${k === 1 ? '' : k}x)${sgn(c)}`, 'Neither', `The vertical shift breaks the symmetry: ${m('f(-x) \\ne f(x)')} and ${m('f(-x) \\ne -f(x)')}.`]][which];
      return { q: `Is ${m(F[0])} even, odd or neither?`, a: F[1], s: [F[2], F[1] + '.'], c: mc(r, F[1], ['Even', 'Odd', 'Neither']) }; }
  ]
};

/* 5.2 Reciprocal Trig Functions */
U['5.2'] = {
  e: [
    r => { const n = r.pick([2, 3, 4, 8, 9, 10, 14, 15, 16, 20, 21, 22]), f = r.pick(['csc', 'sec', 'cot']); const t = trigAll(n), v = t[f], b = { csc: 'sin', sec: 'cos', cot: 'tan' }[f];
      return { q: `Determine the exact value of ${m(`\\${f} ${angTeX(n)}`)}.`, a: m(radTeX(v)), s: [D(`\\${b} ${angTeX(n)} = ${radTeX(t[b])}`), D(`\\${f} ${angTeX(n)} = \\frac{1}{${radTeX(t[b])}}`), D(`= ${radTeX(v)}`)], c: num(radV(v), 0.002) }; }
  ],
  m: [
    r => { const h = r.pick([100, 200, 300, 400, 500, 600]), n = r.pick([2, 3, 4]); const sec = trigAll(n).sec, d = { c: sec.c.mul(h), s: sec.s };
      return { q: `A lighthouse is ${h} m from a straight shoreline. Its beam makes an angle ${m('x')} with the line perpendicular to the shore, so the distance to where the light hits the shore is ${m(`d = ${h}\\sec x`)}. Determine the exact distance when ${m('x = ' + angTeX(n))}.`, a: m(`d = ${radTeX(d)}\\text{ m}`) + (d.s > 1 ? ` (${m('\\approx ' + radV(d).toFixed(1))} m)` : ''),
        s: [D(`d = ${h}\\sec${angTeX(n)}`), D(`= ${h}\\left(${radTeX(sec)}\\right)`), D(`= ${radTeX(d)}`)], c: num(radV(d), 0.06) }; },
    r => { const h = r.pick([2, 2.5, 3, 4]), n = r.pick([2, 3, 4]); const cot = trigAll(n).cot, val = h * radV(cot);
      return { q: `An awning shades a window ${h} m tall. It sticks out ${m(`d = ${h}\\cot x`)} metres, where ${m('x')} is the Sun's angle of elevation. Determine ${m('d')} when ${m('x = ' + angTeX(n))}, to one decimal place if needed.`, a: m(`d = ${h}\\cot${angTeX(n)} \\approx ${+val.toFixed(2)}\\text{ m}`),
        s: [D(`d = ${h}\\cot${angTeX(n)}`), D(`= ${h}\\left(${radTeX(cot)}\\right)`), D(`\\approx ${+val.toFixed(2)}\\text{ m}`)], c: num(val, 0.06) }; }
  ],
  h: [
    r => { const f = r.pick(['sec', 'csc', 'cot']); const v = { sec: [6, 18], csc: [0, 12, 24], cot: [0, 12, 24] }[f];
      return { q: `State the equations of the vertical asymptotes of ${m(`y = \\${f} x`)} on the interval ${m('x \\in [0, 2\\pi]')}.`, a: m('x = ' + nList(v)), s: [`${m(`\\${f} x`)} is undefined where ${m(f === 'sec' ? '\\cos x = 0' : '\\sin x = 0')}.`, D('x = ' + nList(v))], c: set('x-values (you can type pi)', v.map(n => n * Math.PI / 12)) }; },
    r => { const k = r.pick([2, 3, 4]), f = r.pick(['csc', 'sec']); const vs = []; for (let n = 0; n <= 2 * k; n++) { const x = q(n, 2 * k); const ok = f === 'csc' ? n % 2 === 0 : n % 2 === 1; if (ok) vs.push(x); }
      return { q: `State the equations of the vertical asymptotes of ${m(`y = \\${f}(${k}x)`)} on the interval ${m('x \\in [0, \\pi]')}.`, a: m('x = ' + vs.map(x => piFrac(x.n, x.d)).join(',\\ ')),
        s: [`Asymptotes where ${m(f === 'csc' ? `\\sin(${k}x) = 0` : `\\cos(${k}x) = 0`)}:`, D(`${k}x = ${f === 'csc' ? '0,\\ \\pi,\\ 2\\pi,\\ \\ldots' : '\\frac{\\pi}{2},\\ \\frac{3\\pi}{2},\\ \\ldots'}`), D('x = ' + vs.map(x => piFrac(x.n, x.d)).join(',\\ '))], c: set('x-values (you can type pi)', vs.map(x => x.v * Math.PI)) }; }
  ]
};

/* 5.3 Sinusoidal Functions: y = a sin[k(x - d)] + c */
const sinT = (f, a, k, d, c) => { const inner = d.n === 0 ? `${kTeX(k)}x` : `${kTeX(k)}\\left(x ${d.v > 0 ? '-' : '+'} ${piFrac(Math.abs(d.n), d.d)}\\right)`; return `y = ${aT(a)}\\${f}${k.v === 1 && d.n === 0 ? ' x' : `\\left[${inner}\\right]`}${sgn(c)}`; };
U['5.3'] = {
  e: [
    r => { const f = r.pick(['sin', 'cos']), a = r.nz(-5, 5), k = r.pick(KS); const per = q(2).div(k);
      return { q: `Determine the amplitude and the period of ${m(sinT(f, a, k, q(0), 0))}.`, a: `amplitude ${m(Math.abs(a))}, period ${m(piFrac(per.n, per.d))}`, s: [D(`\\text{amplitude} = |${a}|`), D(`= ${Math.abs(a)}`), D(`\\text{period} = \\frac{2\\pi}{${k.tex()}}`), D(`= ${piFrac(per.n, per.d)}`)], c: nums(['Amplitude', 'Period'], [Math.abs(a), per.v * Math.PI]) }; },
    r => { const f = r.pick(['sin', 'cos']), a = r.nz(-5, 5), k = r.pick(KS), c = r.nz(-6, 6), d = q(r.nz(-3, 3), r.pick([2, 3, 4, 6]));
      return { q: `State the maximum and minimum values of ${m(sinT(f, a, k, d, c))}.`, a: `max ${m(Math.abs(a) + c)}, min ${m(c - Math.abs(a))}`, s: [`Amplitude ${m(Math.abs(a))}, vertical translation ${m(c)}.`, D(`\\text{max} = ${c} + ${Math.abs(a)}`), D(`= ${c + Math.abs(a)}`), D(`\\text{min} = ${c} - ${Math.abs(a)}`), D(`= ${c - Math.abs(a)}`)], c: nums(['Maximum', 'Minimum'], [Math.abs(a) + c, c - Math.abs(a)]) }; }
  ],
  m: [
    r => { const f = r.pick(['sin', 'cos']), a = r.nz(-4, 4), k = r.pick([q(2), q(3), q(1, 2), q(4)]), d = q(r.nz(-3, 3), r.pick([2, 3, 4, 6])), c = r.i(-5, 5);
      const pts = f === 'sin' ? [[q(1, 2), 1], [q(1), 0], [q(3, 2), -1]] : [[q(1), -1], [q(1, 2), 0], [q(0), 1]]; const [px, py] = r.pick(pts);
      const X = px.div(k).add(d), Y = a * py + c;
      return { q: `Use the mapping rule to find the image of the point ${m(`(${piFrac(px.n, px.d)}, ${py})`)} on ${m(`y = \\${f} x`)} for ${m(sinT(f, a, k, d, c))}.`, a: m(`\\left(${piFrac(X.n, X.d)}, ${Y}\\right)`),
        s: [`Mapping rule: ${m(`(x, y) \\to \\left(\\frac{x}{${k.tex()}} ${d.v > 0 ? '+' : '-'} ${piFrac(Math.abs(d.n), d.d)},\\ ${aT(a)}y${sgn(c)}\\right)`)}`, D(`x' = \\frac{${piFrac(px.n, px.d)}}{${k.tex()}} ${d.v > 0 ? '+' : '-'} ${piFrac(Math.abs(d.n), d.d)}`), D(`= ${piFrac(X.n, X.d)}`), D(`y' = ${a}(${py})${sgn(c)}`), D(`= ${Y}`)], c: nums(['x', 'y'], [X.v * Math.PI, Y]) }; },
    r => { const f = r.pick(['sin', 'cos']), a = r.nz(-4, 4), k = r.pick([2, 3, 4]), b = r.nz(-3, 3), bd = r.pick([1, 2, 3, 4]), c = r.nz(-6, 6); const bq = q(b, bd), d = bq.div(k);
      return { q: `Determine the phase shift and the vertical translation of ${m(`y = ${aT(a)}\\${f}\\left(${k}x ${b > 0 ? '-' : '+'} ${piFrac(Math.abs(b), bd)}\\right)${sgn(c)}`)}.`, a: `phase shift ${m(piFrac(d.n, d.d))} (${d.v > 0 ? 'right' : 'left'}); vertical translation ${m(c)}`,
        s: ['Factor out ' + m(k) + ' from the brackets:', D(`y = ${aT(a)}\\${f}\\left[${k}\\left(x ${d.v > 0 ? '-' : '+'} ${piFrac(Math.abs(d.n), d.d)}\\right)\\right]${sgn(c)}`), `Phase shift ${m(piFrac(Math.abs(d.n), d.d))} ${d.v > 0 ? 'right' : 'left'}; vertical translation ${m(Math.abs(c))} ${c > 0 ? 'up' : 'down'}.`], c: nums(['Phase shift (d)', 'Vertical translation (c)'], [d.v * Math.PI, c]) }; }
  ],
  h: [
    r => { const mn = r.i(1, 4), dia = r.pick([10, 20, 30, 40, 50]), Tm = r.pick([30, 40, 60, 90, 120]), a = dia / 2, c = mn + a, k = q(2, Tm);
      return { q: `A Ferris wheel has diameter ${dia} m and its lowest point is ${mn} m above the ground. It makes one turn every ${Tm} s, and a rider starts at the lowest point at ${m('t = 0')}. Write an equation in the form ${m('h(t) = -a\\cos(kt) + c')}.`, a: m(`h(t) = -${a}\\cos\\left(${piFrac(k.n, k.d)}t\\right) + ${c}`),
        s: [D(`a = \\frac{${dia}}{2}`), D(`= ${a}`), D(`c = ${mn} + ${a}`), D(`= ${c}`), D(`k = \\frac{2\\pi}{${Tm}}`), D(`= ${piFrac(k.n, k.d)}`), 'A negative cosine starts at the minimum.', D(`h(t) = -${a}\\cos\\left(${piFrac(k.n, k.d)}t\\right) + ${c}`)], c: nums(['a', 'k', 'c'], [a, k.v * Math.PI, c]) }; },
    r => { const M0 = r.i(5, 20), m0 = M0 - 2 * r.i(1, 6), x1 = r.i(0, 4), half = r.i(2, 8); const a = (M0 - m0) / 2, c = (M0 + m0) / 2, per = 2 * half;
      return { q: `A sinusoidal function has a maximum at ${m(`(${x1}, ${M0})`)} and the next minimum at ${m(`(${x1 + half}, ${m0})`)}. Determine the amplitude, the period and the vertical translation.`, a: `amplitude ${m(a)}, period ${m(per)}, vertical translation ${m(c)}`,
        s: [D(`a = \\frac{${M0} - ${P(m0)}}{2}`), D(`= ${a}`), D(`\\text{period} = 2(${x1 + half} - ${x1})`), D(`= ${per}`), D(`c = \\frac{${M0} + ${P(m0)}}{2}`), D(`= ${c}`)], c: nums(['Amplitude', 'Period', 'Vertical translation'], [a, per, c]) }; }
  ]
};

/* 5.4 Solve Trigonometric Equations on [0, 2pi] */
const SP = { sin: 'sin', cos: 'cos', tan: 'tan' };
function special(r, f) { let v, ns; do { v = r.pick(VALS[f]); ns = solveSpecial(f, radV(v)); } while (!ns.length); return { v, ns }; }
U['5.4'] = {
  e: [
    r => { const f = r.pick(['sin', 'cos', 'tan']); const { v, ns } = special(r, f);
      return { q: `Solve ${m(`\\${f} x = ${radTeX(v)}`)} for ${m('x \\in [0, 2\\pi]')}. Give exact answers.`, a: m('x = ' + nList(ns)), s: [`Use the special triangles, the unit circle and the CAST rule.`, D('x = ' + nList(ns))], c: set('Solutions (type pi, e.g. 5pi/6)', ns.map(n => n * Math.PI / 12)) }; },
    r => { const f = r.pick(['sin', 'cos', 'tan']), v = +(r.nz(-95, 95) / 100 * (f === 'tan' ? 3 : 1)).toFixed(2); const base = { sin: Math.asin, cos: Math.acos, tan: Math.atan }[f](v);
      let sols; if (f === 'sin') sols = [base, Math.PI - base]; else if (f === 'cos') sols = [base, 2 * Math.PI - base]; else sols = [base, base + Math.PI]; sols = sols.map(x => (x + 2 * Math.PI) % (2 * Math.PI)).sort((a, b) => a - b);
      return { q: `${DESMOS}Solve ${m(`\\${f} x = ${v}`)} for ${m('x \\in [0, 2\\pi]')}. Round to two decimal places.`, a: m('x \\approx ' + sols.map(dec2).join(',\\ ')),
        s: [`Find the related angle: ${m(`\\${f}^{-1}(${Math.abs(v)}) \\approx ${dec2({ sin: Math.asin, cos: Math.acos, tan: Math.atan }[f](Math.abs(v)))}`)}.`, `${m(`\\${f} x`)} is ${v > 0 ? 'positive' : 'negative'}, so use the CAST rule to place the two solutions.`, D('x \\approx ' + sols.map(dec2).join(',\\ '))], c: { t: 'set', label: 'Solutions (2 decimals)', v: sols, tol: 0.006 } }; }
  ],
  m: [
    r => { const f = r.pick(['sin', 'cos']); const v = r.pick([RAD(q(1, 2)), RAD(q(-1, 2)), RAD(q(1, 2), 3), RAD(q(-1, 2), 3), RAD(q(1, 2), 2), RAD(q(-1, 2), 2)]); const ns = solveSpecial(f, radV(v));
      const k = 2 * (v.s === 1 ? 1 : 1), b = r.nz(-5, 5); // 2 f(x) + b = 2v + b  ; write right side as  "2v + b"
      const rhs = v.s === 1 ? String(2 * v.c.v + b) : `${b}${v.c.n < 0 ? ' - ' : ' + '}\\sqrt{${v.s}}`;
      return { q: `Solve ${m(`2\\${f} x${sgn(b)} = ${rhs}`)} for ${m('x \\in [0, 2\\pi]')}.`, a: m('x = ' + nList(ns)), s: [D(`2\\${f} x = ${v.s === 1 ? 2 * v.c.v : (v.c.n < 0 ? '-' : '') + `\\sqrt{${v.s}}`}`), D(`\\${f} x = ${radTeX(v)}`), D('x = ' + nList(ns))], c: set('Solutions (type pi)', ns.map(n => n * Math.PI / 12)) }; },
    r => { const f = r.pick(['sin', 'cos', 'tan']); const v = f === 'tan' ? r.pick([RAD(1), RAD(1, 3), RAD(q(1, 3), 3)]) : r.pick([RAD(q(1, 2)), RAD(q(1, 2), 2), RAD(q(1, 2), 3)]); const vn = { c: v.c.neg(), s: v.s };
      const ns = [...solveSpecial(f, radV(v)), ...solveSpecial(f, -radV(v))].sort((a, b) => a - b); const sq = v.c.mul(v.c).mul(v.s);
      return { q: `Solve ${m(`\\${f}^{2}x = ${sq.tex()}`)} for ${m('x \\in [0, 2\\pi]')}.`, a: m('x = ' + nList(ns)), s: [D(`\\${f} x = \\pm\\sqrt{${sq.tex()}}`), D(`\\${f} x = ${radTeX(v)} \\text{ or } \\${f} x = ${radTeX(vn)}`), D('x = ' + nList(ns))], c: set('Solutions (type pi)', ns.map(n => n * Math.PI / 12)) }; }
  ],
  h: [
    r => { const f = r.pick(['sin', 'cos']); const opts = [q(1), q(-1), q(1, 2), q(-1, 2), q(0)]; const [v1, v2] = r.shuffle(opts).slice(0, 2);
      const A = v1.d * v2.d, B = -(v1.n * v2.d + v2.n * v1.d), C = v1.n * v2.n; const ns = [...new Set([...solveSpecial(f, v1.v), ...solveSpecial(f, v2.v)])].sort((a, b) => a - b);
      const poly = H.polyTeX([[A, 2], [B, 1], [C, 0]], `\\${f} x`).replace(/\\(sin|cos) x\^\{2\}/, `\\$1^{2}x`);
      return { q: `Solve ${m(poly + ' = 0')} for ${m('x \\in [0, 2\\pi]')}.`, a: m('x = ' + nList(ns)),
        s: ['Factor like a quadratic:', D(`${H.rootFactor(v1).replace('x', `\\${f} x`)}${H.rootFactor(v2).replace('x', `\\${f} x`)} = 0`), D(`\\${f} x = ${v1.tex()} \\text{ or } \\${f} x = ${v2.tex()}`), D('x = ' + nList(ns))], c: set('Solutions (type pi)', ns.map(n => n * Math.PI / 12)) }; },
    r => { const [v1, v2] = r.shuffle([q(1), q(-1), q(1, 2), q(-1, 2)]).slice(0, 2); const A = v1.d * v2.d, B = -(v1.n * v2.d + v2.n * v1.d), C = v1.n * v2.n; // A s^2 + B s + C = 0
      const ns = [...new Set([...solveSpecial('sin', v1.v), ...solveSpecial('sin', v2.v)])].sort((a, b) => a - b);
      // A sin^2 = A - A cos^2  ->  -A cos^2 x + B sin x + (A + C) = 0
      const eq = `${-A === -1 ? '-' : -A}\\cos^{2}x${B === 0 ? '' : ` ${B > 0 ? '+' : '-'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}\\sin x`}${sgn(A + C)} = 0`;
      return { q: `Solve ${m(eq)} for ${m('x \\in [0, 2\\pi]')}.`, a: m('x = ' + nList(ns)),
        s: [`Use ${m('\\cos^{2}x = 1 - \\sin^{2}x')}:`, D(`${-A}(1 - \\sin^{2}x)${B === 0 ? '' : ` ${B > 0 ? '+' : '-'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}\\sin x`}${sgn(A + C)} = 0`), D(`${H.polyTeX([[A, 2], [B, 1], [C, 0]], '\\sin x').replace(/\\sin x\^\{2\}/, '\\sin^{2}x')} = 0`), D(`${H.rootFactor(v1).replace('x', '\\sin x')}${H.rootFactor(v2).replace('x', '\\sin x')} = 0`), D(`\\sin x = ${v1.tex()} \\text{ or } \\sin x = ${v2.tex()}`), D('x = ' + nList(ns))], c: set('Solutions (type pi)', ns.map(n => n * Math.PI / 12)) }; }
  ]
};

/* 5.5 Making Connections */
U['5.5'] = {
  e: [
    r => { const n = r.pick([0, 2, 3, 4, 6, 8, 12, 16, 18]), x = n * Math.PI / 12, y1 = Math.sin(x), y2 = Math.sin(x + 0.001), est = (y2 - y1) / 0.001;
      return { q: `Estimate the instantaneous rate of change of ${m('y = \\sin x')} at ${m('x = ' + angTeX(n))} using the interval ${m(`${angTeX(n)} \\le x \\le ${angTeX(n)} + 0.001`)}.`, a: m(`\\text{IROC} \\approx ${dec2(est)}`),
        s: [D(`x_1 \\approx ${x.toFixed(4)}`), D(`x_2 \\approx ${(x + 0.001).toFixed(4)}`), D(`\\text{IROC} \\approx \\frac{\\sin(${(x + 0.001).toFixed(4)}) - \\sin(${x.toFixed(4)})}{0.001}`), D(`\\approx ${dec2(est)}`), `(This matches ${m(`\\cos ${angTeX(n)}`)}.)`], c: num(Math.cos(x), 0.01) }; }
  ],
  m: [
    r => { const M0 = +(r.i(140, 170) / 10).toFixed(1), m0 = +(r.i(80, 100) / 10).toFixed(1); const a = +((M0 - m0) / 2).toFixed(2), c = +((M0 + m0) / 2).toFixed(2);
      return { q: `In a Canadian city, the longest day of the year (day 172) has ${M0} h of daylight and the shortest day has ${m0} h. Daylight is modelled by ${m('L(t) = a\\cos\\left[\\frac{2\\pi}{365}(t - 172)\\right] + c')}. Determine ${m('a')} and ${m('c')}.`, a: m(`a = ${a},\\ c = ${c}`),
        s: [D(`a = \\frac{${M0} - ${m0}}{2}`), D(`= ${a}`), D(`c = \\frac{${M0} + ${m0}}{2}`), D(`= ${c}`)], c: nums(['a', 'c'], [a, c]) }; }
  ],
  h: [
    r => { const M0 = +(r.i(140, 170) / 10).toFixed(1), m0 = +(r.i(80, 100) / 10).toFixed(1); const a = (M0 - m0) / 2, c = (M0 + m0) / 2, t = r.pick([1, 32, 60, 100, 120, 250, 280, 300, 355]); const L = a * Math.cos(2 * Math.PI / 365 * (t - 172)) + c;
      return { q: `${DESMOS}Daylight in a city is modelled by ${m(`L(t) = ${+a.toFixed(2)}\\cos\\left[\\frac{2\\pi}{365}(t - 172)\\right] + ${+c.toFixed(2)}`)}, where ${m('t')} is the day of the year. How many hours of daylight are there on day ${t}? Round to one decimal place.`, a: m(`L(${t}) \\approx ${L.toFixed(1)}\\text{ h}`),
        s: [D(`L(${t}) = ${+a.toFixed(2)}\\cos\\left[\\frac{2\\pi}{365}(${t} - 172)\\right] + ${+c.toFixed(2)}`), D(`\\approx ${L.toFixed(1)}`), '(Use radian mode.)'], c: num(L, 0.06) }; }
  ]
};

Object.assign(M.BANK, U);
M.COURSE.units.find(u => u.id === '5').lessons = [['5.1', 'Graphs of Sine, Cosine and Tangent; Changing the Period'], ['5.2', 'Reciprocal Trig Functions'], ['5.3', 'Sinusoidal Functions'], ['5.4', 'Solve Trigonometric Equations'], ['5.5', 'Making Connections']];
})();
