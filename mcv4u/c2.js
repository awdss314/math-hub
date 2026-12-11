/* MCV4U Units 4-5: Derivatives of Sinusoidal Functions; Exponential and Logarithmic Functions (radians) */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, C = M.HC;
const { Q, q, T, P, m, D, mc, num, nums, set, DESMOS, RAD, radMul, radV, radTeX, radSumTeX, angTeX, trigAll } = H;
const { fx, cf, sg } = C;
const piFrac = (n, d) => { const f = q(n, d); if (f.n === 0) return '0'; const a = Math.abs(f.n), s = f.n < 0 ? '-' : ''; const top = (a === 1 ? '' : a) + '\\pi'; return s + (f.d === 1 ? top : `\\frac{${top}}{${f.d}}`); };
const SPEC = [0, 2, 3, 4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22];
const sc = (c, v) => ({ c: v.c.mul(c), s: v.s }); // c * radical
const lnT = x => `\\ln ${x}`;
const U = {};

/* ================= UNIT 4 ================= */
U['4.1'] = {
  e: [
    r => { const n = r.pick([1, 2, 3, 4, 6, 8, 9, 10, 12, 15, 18, 20, 21, 22, -4, -2]), deg = 15 * n;
      return { q: `Express ${m(deg + '^{\\circ}')} in exact radian measure.`, a: m(angTeX(n)), s: [D(`${deg}^{\\circ} \\times \\frac{\\pi}{180^{\\circ}}`), D(`= ${angTeX(n)}`)], c: num(n * Math.PI / 12) }; },
    r => { const rr = r.i(2, 15), n = r.pick([2, 3, 4, 6, 8, 12]), arc = q(n * rr, 12);
      return { q: `A circle has radius ${rr} cm. Find the exact arc length for a central angle of ${m(angTeX(n))}.`, a: m(`${piFrac(arc.n, arc.d)}\\text{ cm}`), s: [D('a = r\\theta'), D(`= ${rr}\\left(${angTeX(n)}\\right)`), D(`= ${piFrac(arc.n, arc.d)}`)], c: num(arc.v * Math.PI, 0.01) }; }
  ],
  m: [
    r => { const a = r.nz(-6, 6), k = r.pick([q(2), q(3), q(4), q(1, 2), q(1, 3)]), f = r.pick(['sin', 'cos']); const per = q(2).div(k);
      return { q: `State the amplitude and period of ${m(`y = ${cf(a)}\\${f}(${k.v === 1 ? '' : k.tex()}x)`)}.`, a: `amplitude ${m(Math.abs(a))}, period ${m(piFrac(per.n, per.d))}`, s: [D(`\\text{amplitude} = ${Math.abs(a)}`), D(`\\text{period} = \\frac{2\\pi}{${k.tex()}}`), D(`= ${piFrac(per.n, per.d)}`)], c: nums(['Amplitude', 'Period'], [Math.abs(a), per.v * Math.PI]) }; }
  ],
  h: [
    r => { const deg = r.pick([36.5, 72, 108, 135, 200, 252, 315, 25, 47]), rr = r.i(3, 12), th = deg * Math.PI / 180, arc = rr * th;
      return { q: `A circle has radius ${rr} cm. Find the arc length for a central angle of ${m(deg + '^{\\circ}')}, to one decimal place.`, a: m(`\\approx ${arc.toFixed(1)}\\text{ cm}`), s: [D(`\\theta = ${deg} \\times \\frac{\\pi}{180}`), D(`\\approx ${th.toFixed(4)}`), D(`a = ${rr}(${th.toFixed(4)})`), D(`\\approx ${arc.toFixed(1)}`)], c: num(arc, 0.06) }; }
  ]
};
U['4.2'] = {
  e: [
    r => { const a = r.nz(-6, 6), b = r.i(-6, 6), n = r.pick(SPEC); const t = trigAll(n); const terms = [sc(a, t.cos), sc(-b, t.sin)], val = radV(terms[0]) + radV(terms[1]);
      const f = `${cf(a)}\\sin x${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}\\cos x`}`, d = `${cf(a)}\\cos x${b === 0 ? '' : ` ${-b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}\\sin x`}`;
      return { q: `For ${m('y = ' + f)}, find ${m("y'")} and evaluate it at ${m('x = ' + angTeX(n))}.`, a: `${m("y' = " + d)}; ${m(radSumTeX(terms))}`, s: [D(`y' = ${d}`), D(`y'\\left(${angTeX(n)}\\right) = ${a}\\left(${radTeX(t.cos)}\\right)${b === 0 ? '' : ` ${-b > 0 ? '+' : '-'} ${Math.abs(b)}\\left(${radTeX(t.sin)}\\right)`}`), D(`= ${radSumTeX(terms)}`)], c: num(val, 0.002) }; }
  ],
  m: [
    r => { const F = r.pick([['\\sin x + \\cos x', '\\cos x - \\sin x', [3, 15]], ['x + 2\\cos x', '1 - 2\\sin x', [2, 10]], ['x - 2\\sin x', '1 - 2\\cos x', [4, 20]], ['\\sqrt{3}x + 2\\cos x', '\\sqrt{3} - 2\\sin x', [4, 8]], ['\\sin x - \\cos x', '\\cos x + \\sin x', [9, 21]]]);
      return { q: `Find the values of ${m('x')} in ${m('[0, 2\\pi]')} where the tangent to ${m('y = ' + F[0])} is horizontal.`, a: m('x = ' + F[2].map(angTeX).join(',\\ ')), s: [D(`y' = ${F[1]}`), D(`${F[1]} = 0`), D('x = ' + F[2].map(angTeX).join(',\\ '))], c: set('x-values (type pi)', F[2].map(n => n * Math.PI / 12)) }; }
  ],
  h: [
    r => { const a = r.nz(-5, 5), b = r.nz(-5, 5), n = r.pick(SPEC); const t = trigAll(n); const terms = [sc(-a, t.sin), sc(-b, t.cos)], val = radV(terms[0]) + radV(terms[1]);
      return { q: `For ${m(`y = ${cf(a)}\\sin x ${b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}\\cos x`)}, find ${m("y''")} at ${m('x = ' + angTeX(n))}.`, a: m(radSumTeX(terms)), s: [D(`y' = ${cf(a)}\\cos x ${-b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}\\sin x`), D(`y'' = ${cf(-a)}\\sin x ${-b > 0 ? '+' : '-'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}\\cos x`), D(`y''\\left(${angTeX(n)}\\right) = ${-a}\\left(${radTeX(t.sin)}\\right) ${-b > 0 ? '+' : '-'} ${Math.abs(b)}\\left(${radTeX(t.cos)}\\right)`), D(`= ${radSumTeX(terms)}`)], c: num(val, 0.002) }; }
  ]
};
U['4.3'] = {
  e: [
    r => { const a = r.nz(-5, 5), k = r.pick([2, 3, 4]), f = r.pick(['sin', 'cos']); let n; do n = r.pick(SPEC); while (!SPEC.includes(((k * n) % 24 + 24) % 24)); const t = trigAll(k * n); const v = f === 'sin' ? sc(a * k, t.cos) : sc(-a * k, t.sin);
      return { q: `Differentiate ${m(`y = ${cf(a)}\\${f} ${k}x`)} and evaluate ${m("y'")} at ${m('x = ' + angTeX(n))}.`, a: `${m(`y' = ${cf(f === 'sin' ? a * k : -a * k)}\\${f === 'sin' ? 'cos' : 'sin'} ${k}x`)}; ${m(radTeX(v))}`, s: [D(`y' = ${cf(f === 'sin' ? a * k : -a * k)}\\${f === 'sin' ? 'cos' : 'sin'} ${k}x`), D(`y'\\left(${angTeX(n)}\\right) = ${f === 'sin' ? a * k : -a * k}\\${f === 'sin' ? 'cos' : 'sin'}${angTeX(k * n)}`), D(`= ${radTeX(v)}`)], c: num(radV(v), 0.002) }; }
  ],
  m: [
    r => { const n = r.pick(SPEC); const t = trigAll(n); const v = radMul(RAD(2), radMul(t.sin, t.cos));
      return { q: `Differentiate ${m('y = \\sin^{2}x')} and evaluate ${m("y'")} at ${m('x = ' + angTeX(n))}.`, a: `${m("y' = 2\\sin x\\cos x")}; ${m(radTeX(v))}`, s: [D(`y' = 2\\sin x\\cos x`), D(`y'\\left(${angTeX(n)}\\right) = 2\\left(${radTeX(t.sin)}\\right)\\left(${radTeX(t.cos)}\\right)`), D(`= ${radTeX(v)}`)], c: num(radV(v), 0.002) }; },
    r => { const n = r.pick([0, 3, 4, 6, 12, 18]); const x = n * Math.PI / 12, val = Math.sin(x) + x * Math.cos(x); const t = trigAll(n);
      return { q: `Differentiate ${m('y = x\\sin x')} and evaluate ${m("y'")} at ${m('x = ' + angTeX(n))}.`, a: `${m("y' = \\sin x + x\\cos x")}; ${m('\\approx ' + val.toFixed(3))}`, s: [D(`y' = (1)\\sin x + x\\cos x`), D(`y'\\left(${angTeX(n)}\\right) = ${radTeX(t.sin)} + ${angTeX(n)}\\left(${radTeX(t.cos)}\\right)`), D(`\\approx ${val.toFixed(3)}`)], c: num(val, 0.002) }; }
  ],
  h: [
    r => { const n = r.pick([2, 3, 4, 6, 8, 18, 20]); const t = trigAll(n); const den = radV(t.cos) + 1; const val = 1 / den;
      return { q: `Differentiate ${m('y = \\frac{\\sin x}{1 + \\cos x}')} and evaluate ${m("y'")} at ${m('x = ' + angTeX(n))}.`, a: `${m("y' = \\frac{1}{1 + \\cos x}")}; ${m('\\approx ' + val.toFixed(3))}`,
        s: [D(`y' = \\frac{\\cos x(1 + \\cos x) - \\sin x(-\\sin x)}{(1 + \\cos x)^{2}}`), D(`= \\frac{\\cos x + \\cos^{2}x + \\sin^{2}x}{(1 + \\cos x)^{2}}`), D(`= \\frac{1 + \\cos x}{(1 + \\cos x)^{2}}`), D(`= \\frac{1}{1 + \\cos x}`), D(`y'\\left(${angTeX(n)}\\right) = \\frac{1}{1 + ${radTeX(t.cos).replace(/^-/, '(-') + (radTeX(t.cos).startsWith('-') ? ')' : '')}}`), D(`\\approx ${val.toFixed(3)}`)], c: num(val, 0.002) }; }
  ]
};
U['4.4'] = {
  e: [
    r => { const A = r.pick([120, 170, 230, 240]), f = r.pick([50, 60]); const per = q(1, f);
      return { q: `The voltage from a wall socket is ${m(`V(t) = ${A}\\sin(${2 * f}\\pi t)`)}, where ${m('t')} is in seconds. State the maximum voltage, the period and the frequency.`, a: `max ${m(A)} V, period ${m(per.tex())} s, frequency ${m(f)} Hz`, s: [`Amplitude: ${m(A)} V.`, D(`\\text{period} = \\frac{2\\pi}{${2 * f}\\pi}`), D(`= ${per.tex()}\\text{ s}`), D(`\\text{frequency} = ${f}\\text{ Hz}`)], c: nums(['Max voltage', 'Period (s)', 'Frequency (Hz)'], [A, per, f]) }; }
  ],
  m: [
    r => { const A = r.pick([120, 170, 230]), f = r.pick([50, 60]); const mx = 2 * f * A;
      return { q: `For ${m(`V(t) = ${A}\\sin(${2 * f}\\pi t)`)}, find the rate of change of the voltage and its greatest value (in terms of ${m('\\pi')} and to the nearest whole number).`, a: m(`V'(t) = ${mx}\\pi\\cos(${2 * f}\\pi t);\\ ${mx}\\pi \\approx ${Math.round(mx * Math.PI)}\\text{ V/s}`), s: [D(`V'(t) = ${A}(${2 * f}\\pi)\\cos(${2 * f}\\pi t)`), D(`= ${mx}\\pi\\cos(${2 * f}\\pi t)`), `The greatest value is when ${m('\\cos = 1')}:`, D(`${mx}\\pi \\approx ${Math.round(mx * Math.PI)}`)], c: num(mx * Math.PI, 1) }; }
  ],
  h: [
    r => { const A = r.pick([4, 6, 8, 10]), per = r.pick([0.5, 1, 2, 0.25]), f = 1 / per, t = r.pick([0.1, 0.2, 0.3, 0.6, 0.15]); const v = -2 * Math.PI * f * A * Math.sin(2 * Math.PI * f * t);
      return { q: `A mass on a spring has position ${m(`h(t) = ${A}\\cos(2\\pi f t)`)} cm. It completes one oscillation every ${per} s. Find the frequency and the velocity at ${m(`t = ${t}`)} s, to two decimal places.`, a: m(`f = ${+f.toFixed(2)}\\text{ Hz},\\ v(${t}) \\approx ${fx(v)}\\text{ cm/s}`), s: [D(`f = \\frac{1}{${per}}`), D(`= ${+f.toFixed(2)}`), D(`h(t) = ${A}\\cos(${+(2 * f).toFixed(2)}\\pi t)`), D(`v(t) = -${+(2 * f * A).toFixed(2)}\\pi\\sin(${+(2 * f).toFixed(2)}\\pi t)`), D(`v(${t}) \\approx ${fx(v)}`)], c: { t: 'nums', labels: ['Frequency (Hz)', 'Velocity (cm/s)'], v: [f, v], tol: 0.02 } }; }
  ]
};

/* ================= UNIT 5 ================= */
U['5.1'] = {
  e: [
    r => { const b = r.pick([2, 3, 5, 6, 7]), a = r.pick([7, 10, 20, 40, 50, 100]); const v = Math.log10(a) / Math.log10(b);
      return { q: `Express ${m(`\\log_{${b}} ${a}`)} in terms of common logarithms, then evaluate to three decimal places.`, a: m(`\\frac{\\log ${a}}{\\log ${b}} \\approx ${v.toFixed(3)}`), s: [D(`\\log_{${b}} ${a} = \\frac{\\log ${a}}{\\log ${b}}`), D(`\\approx ${v.toFixed(3)}`)], c: num(v, 0.0006) }; }
  ],
  m: [
    r => { const [base, p] = r.pick([[9, 2], [27, 3], [81, 4]]), k = r.nz(-3, 4);
      return { q: `Rewrite ${m(`y = ${base}^{${k === 1 ? '' : k}x}`)} using a base of 3. What is the coefficient of ${m('x')} in the exponent?`, a: m(`y = 3^{${p * k}x}`), s: [D(`y = (3^{${p}})^{${k === 1 ? '' : k}x}`), D(`= 3^{${p * k}x}`)], c: num(p * k) }; }
  ],
  h: [
    r => { const b = r.pick([2, 3, 5, 1.5]), a = r.pick([10, 20, 50, 7]), c = r.nz(-3, 3); const x = Math.log10(a) / Math.log10(b) - c;
      return { q: `Solve ${m(`${b}^{x${sg(c)}} = ${a}`)}, to two decimal places.`, a: m(`x \\approx ${fx(x)}`), s: [D(`(x${sg(c)})\\log ${b} = \\log ${a}`), D(`x${sg(c)} = \\frac{\\log ${a}}{\\log ${b}}`), D(`x \\approx ${fx(x)}`)], c: num(x, 0.006) }; }
  ]
};
U['5.2'] = {
  e: [
    r => { const a = r.pick([5, 300, 0.25, 12, 2, 0.5, 100]); const v = Math.log(a);
      return { q: `Evaluate ${m(lnT(a))}, correct to three decimal places.`, a: m(`\\approx ${v.toFixed(3)}`), s: [D(`${lnT(a)} \\approx ${v.toFixed(3)}`)], c: num(v, 0.0006) }; }
  ],
  m: [
    r => { const a = r.nz(-5, 5), b = r.nz(-5, 5); if (a + b === 0) return null;
      return { q: `Simplify ${m(`\\ln(e^{${cf(a)}x}) + \\ln(e^{${cf(b)}x})`)}.`, a: m(`${cf(a + b)}x`), s: [D(`= ${cf(a)}x + ${P(b)}x`.replace('+ (', '+ (')), D(`= ${cf(a + b)}x`)], c: num(a + b) }; }
  ],
  h: [
    r => { const k = r.nz(-4, 4), a = r.pick([2, 3, 5, 10, 0.5]); const x = Math.log(a) / k;
      return { q: `Solve ${m(`e^{${cf(k)}x} = ${a}`)}, to three decimal places.`, a: m(`x \\approx ${x.toFixed(3)}`), s: [D(`${cf(k)}x = \\ln ${a}`), D(`x = \\frac{\\ln ${a}}{${k}}`), D(`x \\approx ${x.toFixed(3)}`)], c: num(x, 0.0006) }; },
    r => { const k = r.i(1, 3), c = r.nz(-5, 5); const x = Math.exp(k) - c;
      return { q: `Solve ${m(`\\ln(x${sg(c)}) = ${k}`)}, to two decimal places.`, a: m(`x = e^{${k}}${sg(-c)} \\approx ${fx(x)}`), s: [D(`x${sg(c)} = e^{${k}}`), D(`x = e^{${k}}${sg(-c)}`), D(`\\approx ${fx(x)}`)], c: num(x, 0.006) }; }
  ]
};
U['5.3'] = {
  e: [
    r => { const c = r.nz(-4, 4), b = r.pick([2, 3, 5, 10]), k = r.i(0, 3); const v = c * b ** k * Math.log(b);
      return { q: `Find ${m(`f'(${k})`)} for ${m(`f(x) = ${cf(c)}(${b})^{x}`)}, to two decimal places.`, a: m(`\\approx ${fx(v)}`), s: [D(`f'(x) = ${cf(c)}(${b})^{x}\\ln ${b}`), D(`f'(${k}) = ${c}(${b ** k})\\ln ${b}`), D(`\\approx ${fx(v)}`)], c: num(v, 0.01) }; }
  ],
  m: [
    r => { const c = r.nz(-6, 6), d = r.nz(-4, 4);
      return { q: `Find ${m("f'(0)")} for ${m(`f(x) = ${cf(c)}e^{x} ${d > 0 ? '+' : '-'} ${Math.abs(d) === 1 ? '' : Math.abs(d)}x^{2}`)}.`, a: m(String(c)), s: [D(`f'(x) = ${cf(c)}e^{x} ${2 * d > 0 ? '+' : '-'} ${Math.abs(2 * d)}x`), D(`f'(0) = ${c}e^{0} + ${P(2 * d)}(0)`), D(`= ${c}`)], c: num(c) }; }
  ],
  h: [
    r => { const a = r.i(-1, 2); const s = Math.exp(a), b = Math.exp(a) * (1 - a);
      return { q: `Determine the equation of the tangent to ${m('y = e^{x}')} at ${m('x = ' + a)}. Round to two decimal places.`, a: m(`y \\approx ${fx(s)}x ${b < 0 ? '-' : '+'} ${fx(Math.abs(b))}`), s: [D(`y' = e^{x}`), D(`m = e^{${a}}`), D(`\\approx ${fx(s)}`), D(`y - e^{${a}} = e^{${a}}(x - ${P(a)})`), D(`y \\approx ${fx(s)}x ${b < 0 ? '-' : '+'} ${fx(Math.abs(b))}`)], c: { t: 'nums', labels: ['Slope', 'y-intercept'], v: [s, b], tol: 0.01 } }; }
  ]
};
U['5.4'] = {
  e: [
    r => { const c = r.nz(-5, 5), k = r.nz(-5, 5), x0 = r.i(-2, 2), d = -k * x0;
      return { q: `Find ${m(`f'(${x0})`)} for ${m(`f(x) = ${cf(c)}e^{${cf(k)}x${sg(d)}}`)}.`, a: m(String(c * k)), s: [D(`f'(x) = ${c * k}e^{${cf(k)}x${sg(d)}}`), D(`f'(${x0}) = ${c * k}e^{0}`), D(`= ${c * k}`)], c: num(c * k) }; }
  ],
  m: [
    r => { const k = r.nz(-3, 3), x0 = r.i(-1, 2); const v = Math.exp(k * x0) * (1 + k * x0);
      return { q: `Differentiate ${m(`f(x) = xe^{${cf(k)}x}`)} and evaluate ${m(`f'(${x0})`)}, to two decimal places.`, a: `${m(`f'(x) = e^{${cf(k)}x}(1 ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x)`)}; ${m('\\approx ' + fx(v))}`, s: [D(`f'(x) = (1)e^{${cf(k)}x} + x(${k}e^{${cf(k)}x})`), D(`= e^{${cf(k)}x}(1 ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x)`), D(`f'(${x0}) = e^{${k * x0}}(${1 + k * x0})`), D(`\\approx ${fx(v)}`)], c: num(v, 0.01) }; }
  ],
  h: [
    r => { const k = r.nz(-4, 4); const x = q(-1, k);
      return { q: `Find the ${m('x')}-coordinate where ${m(`y = xe^{${cf(k)}x}`)} has a horizontal tangent.`, a: m('x = ' + x.tex()), s: [D(`y' = e^{${cf(k)}x}(1 ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x)`), `${m(`e^{${cf(k)}x} > 0`)}, so set the other factor to zero:`, D(`1 ${k > 0 ? '+' : '-'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}x = 0`), D(`x = ${x.tex()}`)], c: num(x) }; },
    r => { const k = r.pick([1, 2, 3]); const x2 = q(2, k);
      return { q: `Find the values of ${m('x')} where ${m(`y = x^{2}e^{-${k === 1 ? '' : k}x}`)} has a horizontal tangent.`, a: m(`x = 0 \\text{ and } x = ${x2.tex()}`), s: [D(`y' = 2xe^{-${k === 1 ? '' : k}x} - ${k === 1 ? '' : k}x^{2}e^{-${k === 1 ? '' : k}x}`), D(`= xe^{-${k === 1 ? '' : k}x}(2 - ${k === 1 ? '' : k}x)`), D(`x = 0 \\text{ or } x = ${x2.tex()}`)], c: set('x-values', [0, x2]) }; }
  ]
};
U['5.5'] = {
  e: [
    r => { const M0 = r.pick([50, 100, 200]), h = r.pick([8, 5, 12]), t = r.pick([2, 10, 30, 4]); const v = M0 * 0.5 ** (t / h);
      return { q: `The mass of a sample after ${m('t')} days is ${m(`M(t) = ${M0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${h}}}`)} mg. How much remains after ${t} days? Round to two decimal places.`, a: m(`\\approx ${fx(v)}\\text{ mg}`), s: [D(`M(${t}) = ${M0}\\left(\\frac{1}{2}\\right)^{\\frac{${t}}{${h}}}`), D(`\\approx ${fx(v)}`)], c: num(v, 0.01) }; }
  ],
  m: [
    r => { const M0 = r.pick([50, 100, 200]), h = r.pick([8, 5, 12]), t = r.pick([2, 10, 4, 16]); const v = M0 * 0.5 ** (t / h) * Math.log(0.5) / h;
      return { q: `For ${m(`M(t) = ${M0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${h}}}`)} mg, at what rate is the mass decaying at ${m(`t = ${t}`)} days? Round to three decimal places.`, a: m(`M'(${t}) \\approx ${v.toFixed(3)}\\text{ mg/day}`), s: [D(`M'(t) = ${M0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${h}}}\\ln\\left(\\frac{1}{2}\\right)\\left(\\frac{1}{${h}}\\right)`), D(`M'(${t}) \\approx ${v.toFixed(3)}`)], c: num(v, 0.0006) }; }
  ],
  h: [
    r => { const P0 = r.pick([500, 1000, 2000]), k = r.pick([0.02, 0.05, 0.1, 0.2]); const t = Math.log(2) / k, rate = k * 2 * P0;
      return { q: `A population grows according to ${m(`P(t) = ${P0}e^{${k}t}`)}. When does the population double, and how fast is it growing then? Round to two decimal places.`, a: m(`t \\approx ${fx(t)},\\ P'(t) = ${+rate.toFixed(2)}`), s: [D(`${2 * P0} = ${P0}e^{${k}t}`), D(`2 = e^{${k}t}`), D(`t = \\frac{\\ln 2}{${k}}`), D(`\\approx ${fx(t)}`), D(`P'(t) = ${+(k * P0).toFixed(2)}e^{${k}t}`), D(`P'\\left(\\frac{\\ln 2}{${k}}\\right) = ${+(k * P0).toFixed(2)}(2)`), D(`= ${+rate.toFixed(2)}`)], c: { t: 'nums', labels: ['Time', 'Growth rate'], v: [t, rate], tol: 0.02 } }; }
  ]
};

Object.assign(M.BANK, U);
C.setLessons('4', [['4.1', 'Review: Graphs of Sine, Cosine and Tangent'], ['4.2', 'Derivatives of Sine and Cosine Functions'], ['4.3', 'Differentiation Rules for Sinusoidal Functions'], ['4.4', 'Applications of Sinusoidal Functions and Their Derivatives']]);
C.setLessons('5', [['5.1', 'Review of Logarithms'], ['5.2', 'The Natural Logarithm'], ['5.3', 'Derivatives of Exponential Functions, Part 1a'], ['5.4', 'Derivatives of Exponential Functions, Part 1b'], ['5.5', 'Derivatives of Exponential Functions, Part 2']]);
})();
