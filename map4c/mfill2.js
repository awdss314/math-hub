/* MAP4C: more question types (four per level) in every lesson, units 6-7 and applications */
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
const med = a => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const quart = a => { const s = a.slice().sort((x, y) => x - y), n = s.length, lo = s.slice(0, Math.floor(n / 2)), hi = s.slice(Math.ceil(n / 2)); return [med(lo), med(hi)]; };
const PER = [[1, 'annually'], [2, 'semi-annually'], [4, 'quarterly'], [12, 'monthly']];
const PVf = (R, i, n) => R * (1 - (1 + i) ** -n) / i, FVf = (R, i, n) => R * ((1 + i) ** n - 1) / i;
const i6 = x => +x.toFixed(6);

/* ---------- 6.1 Evaluate formulas ---------- */
add('6.1', 'e',
  r => { const l = r.i(3, 20), w = r.i(3, 20), P0 = 2 * (l + w);
    return { q: `The perimeter of a rectangle is ${m('P = 2(l + w)')}. Find ${m('P')} when ${m(`l = ${l}`)} cm and ${m(`w = ${w}`)} cm.`, a: m(`${P0}\\text{ cm}`), s: [D(`P = 2(${l} + ${w})`), D(`= ${P0}\\text{ cm}`)], c: num(P0) }; },
  r => { const d = r.i(50, 500), t = r.i(2, 8), s = d / t;
    return { q: `Speed is ${m('s = \\frac{d}{t}')}. Find the speed of a car that travels ${d} km in ${t} h. Round to one decimal place if needed.`, a: m(`${r1(s)}\\text{ km/h}`), s: [D(`s = \\frac{${d}}{${t}}`), D(`\\approx ${r1(s)}\\text{ km/h}`)], c: num(s, 0.06) }; });
add('6.1', 'm',
  r => { const C0 = r.i(-30, 40), F = 9 / 5 * C0 + 32;
    return { q: `Use ${m('F = \\frac{9}{5}C + 32')} to convert ${C0}°C to Fahrenheit.`, a: m(`${r1(F)}^{\\circ}\\text{F}`), s: [D(`F = \\frac{9}{5}(${C0}) + 32`), D(`= ${r1(F)}`)], c: num(F, 0.06) }; },
  r => { const P0 = r.pick([500, 1000, 2500]), rt = r.pick([0.03, 0.04, 0.05]), t = r.i(2, 8), I = P0 * rt * t;
    return { q: `Simple interest is ${m('I = Prt')}. Find the interest on ${moneyT(P0)} at ${rt * 100}% per year for ${t} years.`, a: m(money(I)), s: [D(`I = ${P0}(${rt})(${t})`), D(`= ${money(I)}`)], c: num(I, 0.011) }; });
add('6.1', 'h',
  r => { const rr = r.i(2, 10), h = r.i(5, 20), V = Math.PI * rr * rr * h / 3;
    return { q: `The volume of a cone is ${m('V = \\frac{1}{3}\\pi r^{2}h')}. Find the volume when ${m(`r = ${rr}`)} cm and ${m(`h = ${h}`)} cm. Round to one decimal place.${SH.cone('r = ' + rr + ' cm', 'h = ' + h + ' cm')}`, a: m(`\\approx ${r1(V)}\\text{ cm}^{3}`), s: [D(`V = \\frac{1}{3}\\pi(${rr})^{2}(${h})`), D(`\\approx ${r1(V)}\\text{ cm}^{3}`)], c: num(V, 0.15) }; },
  r => { const BMI = (w, h) => w / (h * h), w = r.i(50, 100), h = +(r.i(150, 195) / 100).toFixed(2), v = BMI(w, h);
    return { q: `Body mass index is ${m('BMI = \\frac{m}{h^{2}}')}, with ${m('m')} in kilograms and ${m('h')} in metres. Find the BMI for ${w} kg and ${h} m, to one decimal place.`, a: m(`\\approx ${r1(v)}`), s: [D(`BMI = \\frac{${w}}{${h}^{2}}`), D(`= \\frac{${w}}{${+(h * h).toFixed(4)}}`), D(`\\approx ${r1(v)}`)], c: num(v, 0.06) }; });

/* ---------- 6.2 Rearrange formulas ---------- */
add('6.2', 'e',
  r => { const a = r.nz(-9, 9), b = r.i(-20, 20), x = r.i(-10, 10), c = a * x + b;
    return { q: `Solve for ${m('x')}: ${m(`${a}x${sg(b)} = ${c}`)}`, a: m(`x = ${x}`), s: [D(`${a}x = ${c - b}`), D(`x = ${x}`)], c: num(x) }; },
  r => { const pr = r.pick([['d = st', 't', 't = \\frac{d}{s}'], ['A = lw', 'w', 'w = \\frac{A}{l}'], ['V = IR', 'R', 'R = \\frac{V}{I}'], ['P = 4s', 's', 's = \\frac{P}{4}']]);
    return { q: `Rearrange ${m(pr[0])} to isolate ${m(pr[1])}.`, a: m(pr[2]), s: ['Divide both sides by the other factor:', D(pr[2])], c: mc(r, pr[2], [pr[2].replace(/\\frac\{(\w)\}\{(\w)\}/, '\\frac{$2}{$1}'), pr[0].replace(' = ', ' - '), `${pr[1]} = ${pr[0].split(' = ')[0]} \\times 2`]) }; });
add('6.2', 'm',
  r => { const k = r.i(2, 6), x = r.i(2, 12), c = r.i(-20, 20), v = k * x * x + c;
    return { q: `Solve for ${m('x')} (${m('x > 0')}): ${m(`${k}x^{2}${sg(c)} = ${v}`)}`, a: m(`x = ${x}`), s: [D(`${k}x^{2} = ${v - c}`), D(`x^{2} = ${x * x}`), D(`x = ${x}`)], c: num(x) }; },
  r => { const pr = r.pick([['P = 2l + 2w', 'l', 'l = \\frac{P - 2w}{2}', ['l = P - 2w', 'l = \\frac{P}{2} - 2w']], ['y = mx + b', 'm', 'm = \\frac{y - b}{x}', ['m = y - b - x', 'm = \\frac{y + b}{x}']], ['C = 2\\pi r', 'r', 'r = \\frac{C}{2\\pi}', ['r = 2\\pi C', 'r = C - 2\\pi']], ['F = \\frac{9}{5}C + 32', 'C', 'C = \\frac{5(F - 32)}{9}', ['C = \\frac{9(F - 32)}{5}', 'C = \\frac{5}{9}F - 32']]]);
    return { q: `Rearrange ${m(pr[0])} to isolate ${m(pr[1])}.`, a: m(pr[2]), s: ['Undo addition/subtraction first, then multiplication/division:', D(pr[2])], c: mc(r, pr[2], pr[3]) }; });
add('6.2', 'h',
  r => { const A0 = r.i(100, 1000), rr = Math.sqrt(A0 / (4 * Math.PI));
    return { q: `The surface area of a sphere is ${m('SA = 4\\pi r^{2}')}. Rearrange to isolate ${m('r')}, then find the radius when ${m(`SA = ${A0}`)} cm². Round to one decimal place.${SH.sphere('r')}`, a: m(`r = \\sqrt{\\frac{SA}{4\\pi}} \\approx ${r1(rr)}\\text{ cm}`), s: [D('r^{2} = \\frac{SA}{4\\pi}'), D('r = \\sqrt{\\frac{SA}{4\\pi}}'), D(`= \\sqrt{\\frac{${A0}}{4\\pi}}`), D(`\\approx ${r1(rr)}\\text{ cm}`)], c: num(rr, 0.06) }; },
  r => { const P0 = r.pick([500, 1000, 2000]), I = r.pick([60, 90, 150]), t = r.pick([2, 3, 4]), rt = I / (P0 * t);
    return { q: `Rearrange ${m('I = Prt')} to isolate ${m('r')}. Then find the annual rate if ${moneyT(P0)} earns ${moneyT(I)} simple interest in ${t} years.`, a: m(`r = \\frac{I}{Pt};\\ ${r2(rt * 100)}\\%`), s: [D('r = \\frac{I}{Pt}'), D(`= \\frac{${I}}{${P0}(${t})}`), D(`= ${+rt.toFixed(4)}`), D(`= ${r2(rt * 100)}\\%`)], c: num(rt * 100, 0.011) }; });

/* ---------- 6.3 Exponent laws ---------- */
add('6.3', 'e',
  r => { const a = r.i(5, 12), b = r.i(1, a - 1);
    return { q: `Simplify as a single power: ${m(`\\frac{x^{${a}}}{x^{${b}}}`)}`, a: m(`x^{${a - b}}`.replace('^{1}', '')), s: [D(`x^{${a} - ${b}}`), D(`= x^{${a - b}}`.replace('^{1}', ''))], c: num(a - b) }; },
  r => { const a = r.i(2, 5), b = r.i(2, 5), c = r.i(2, 5);
    return { q: `Simplify as a single power: ${m(`x^{${a}} \\times x^{${b}} \\times x^{${c}}`)}`, a: m(`x^{${a + b + c}}`), s: [D(`x^{${a} + ${b} + ${c}}`), D(`= x^{${a + b + c}}`)], c: num(a + b + c) }; });
add('6.3', 'm',
  r => { const a = r.i(2, 4), n = r.i(2, 4), k = r.i(2, 3);
    return { q: `Simplify: ${m(`(${k}x^{${a}})^{${n}}`)}. Enter the coefficient and the exponent.`, a: m(`${k ** n}x^{${a * n}}`), s: [D(`${k}^{${n}}x^{${a} \\times ${n}}`), D(`= ${k ** n}x^{${a * n}}`)], c: nums(['Coefficient', 'Exponent'], [k ** n, a * n]) }; },
  r => { const a = r.i(1, 6), b = r.i(1, 6), e = -(a + b);
    return { q: `Simplify and write with a positive exponent: ${m(`x^{-${a}} \\times x^{-${b}}`)}`, a: m(`\\frac{1}{x^{${a + b}}}`), s: [D(`x^{-${a} + (-${b})}`), D(`= x^{${e}}`), D(`= \\frac{1}{x^{${a + b}}}`)], c: num(e) }; });
add('6.3', 'h',
  r => { const k1 = r.i(2, 6), k2 = r.i(2, 6), a = r.i(3, 8), b = r.i(1, 5), c = r.i(1, 4), coef = q(k1 * k2, 2), e = a + b - c;
    return { q: `Simplify: ${m(`\\frac{(${k1}x^{${a}})(${k2}x^{${b}})}{2x^{${c}}}`)}. Enter the coefficient and the exponent.`, a: m(`${coef.tex()}x^{${e}}`), s: [D(`= \\frac{${k1 * k2}x^{${a + b}}}{2x^{${c}}}`), D(`= ${coef.tex()}x^{${e}}`)], c: nums(['Coefficient', 'Exponent'], [coef, e]) }; },
  r => { const a = r.i(2, 4), b = r.i(2, 3), c = r.i(1, 6), e = a * b - c;
    return { q: `Simplify as a single power: ${m(`\\frac{(y^{${a}})^{${b}}}{y^{${c}}}`)}`, a: m(e === 0 ? '1' : e > 0 ? `y^{${e}}` : `\\frac{1}{y^{${-e}}}`), s: [D(`= \\frac{y^{${a * b}}}{y^{${c}}}`), D(`= y^{${e}}`)], c: num(e) }; });

/* ---------- 6.4 Zero and negative exponents, rational exponents ---------- */
add('6.4', 'e',
  r => { const b = r.i(2, 6), n = r.i(1, 3), v = q(1, b ** n);
    return { q: `Evaluate: ${m(`${b}^{-${n}}`)}`, a: m(v.tex()), s: [D(`${b}^{-${n}} = \\frac{1}{${b}^{${n}}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const pr = r.pick([[4, 2], [9, 2], [25, 2], [8, 3], [27, 3], [16, 4], [125, 3], [100, 2]]), v = Math.round(pr[0] ** (1 / pr[1]));
    return { q: `Evaluate without a calculator: ${m(`${pr[0]}^{\\frac{1}{${pr[1]}}}`)}`, a: m(String(v)), s: [D(`${pr[0]}^{\\frac{1}{${pr[1]}}} = \\sqrt${pr[1] === 2 ? '' : `[${pr[1]}]`}{${pr[0]}}`), D(`= ${v}`)], c: num(v) }; });
add('6.4', 'm',
  r => { const [b, n] = r.pick([[8, 3], [27, 3], [16, 4], [4, 2], [9, 2], [32, 5]]), k = r.pick([2, 3]), root = Math.round(b ** (1 / n)), v = root ** k;
    return { q: `Evaluate without a calculator: ${m(`${b}^{\\frac{${k}}{${n}}}`)}`, a: m(String(v)), s: [D(`${b}^{\\frac{${k}}{${n}}} = \\left(\\sqrt${n === 2 ? '' : `[${n}]`}{${b}}\\right)^{${k}}`), D(`= ${root}^{${k}}`), D(`= ${v}`)], c: num(v) }; },
  r => { const a = r.i(2, 9), b = r.i(2, 9), v = q(b * b, a * a);
    return { q: `Evaluate: ${m(`\\left(\\frac{${a}}{${b}}\\right)^{-2}`)}`, a: m(v.tex()), s: [D(`= \\left(\\frac{${b}}{${a}}\\right)^{2}`), D(`= ${v.tex()}`)], c: num(v) }; });
add('6.4', 'h',
  r => { const [b, n] = r.pick([[8, 3], [27, 3], [16, 4], [4, 2], [9, 2], [25, 2]]), k = r.pick([1, 2, 3]), root = Math.round(b ** (1 / n)), v = q(1, root ** k);
    return { q: `Evaluate without a calculator: ${m(`${b}^{-\\frac{${k}}{${n}}}`)}`.replace('\\frac{1}{', '\\frac{1}{'), a: m(v.tex()), s: [D(`= \\frac{1}{${b}^{\\frac{${k}}{${n}}}}`), D(`= \\frac{1}{${root}^{${k}}}`), D(`= ${v.tex()}`)], c: num(v) }; },
  r => { const a = r.i(2, 5), b = r.i(2, 5), v = a ** 0 + q(1, b).v;
    return { q: `Evaluate: ${m(`${a}^{0} + ${b}^{-1}`)}`, a: m(q(b + 1, b).tex()), s: [D(`= 1 + \\frac{1}{${b}}`), D(`= ${q(b + 1, b).tex()}`)], c: num(q(b + 1, b)) }; });

/* ---------- 6.5 Radicals and rational exponents ---------- */
add('6.5', 'e',
  r => { const n = r.pick([2, 3, 4, 5]), k = r.i(1, 4); if (k >= n && k % n === 0) return null;
    return { q: `Write ${m(`\\sqrt${n === 2 ? '' : `[${n}]`}{x^{${k}}}`)} using a rational exponent.`, a: m(`x^{\\frac{${k}}{${n}}}`), s: [D(`\\sqrt[n]{x^{m}} = x^{\\frac{m}{n}}`), D(`= x^{\\frac{${k}}{${n}}}`)], c: num(q(k, n)) }; },
  r => { const v = r.i(2, 15);
    return { q: `Evaluate: ${m(`\\sqrt{${v * v}}`)}`, a: m(String(v)), s: [D(`${v}^{2} = ${v * v}`), D(`\\sqrt{${v * v}} = ${v}`)], c: num(v) }; });
add('6.5', 'm',
  r => { const n = r.pick([3, 4]), b = r.i(2, 5), v = b ** n;
    return { q: `Evaluate: ${m(`\\sqrt[${n}]{${v}}`)}`, a: m(String(b)), s: [D(`${b}^{${n}} = ${v}`), D(`\\sqrt[${n}]{${v}} = ${b}`)], c: num(b) }; },
  r => { const [k, n] = r.pick([[2, 3], [3, 4], [3, 2], [2, 5], [4, 3]]);
    return { q: `Write ${m(`x^{\\frac{${k}}{${n}}}`)} in radical form.`, a: m(`\\sqrt${n === 2 ? '' : `[${n}]`}{x^{${k}}}`), s: [D(`x^{\\frac{m}{n}} = \\sqrt[n]{x^{m}}`), D(`= \\sqrt${n === 2 ? '' : `[${n}]`}{x^{${k}}}`)], c: mc(r, `\\sqrt${n === 2 ? '' : `[${n}]`}{x^{${k}}}`, [`\\sqrt${k === 2 ? '' : `[${k}]`}{x^{${n}}}`, `x^{${k}} \\div ${n}`, `${k}\\sqrt{x}`]) }; });
add('6.5', 'h',
  r => { const [b, n] = r.pick([[-8, 3], [-27, 3], [-125, 3], [-32, 5]]), k = r.pick([1, 2]), root = -Math.round((-b) ** (1 / n)), v = root ** k;
    return { q: `Evaluate: ${m(`(${b})^{\\frac{${k}}{${n}}}`)}`, a: m(String(v)), s: [D(`\\sqrt[${n}]{${b}} = ${root}`), D(`(${root})^{${k}} = ${v}`)], c: num(v) }; },
  r => { const s = r.pick([2, 3, 4, 5]), V = s ** 3, A = s * s;
    return { q: `A cube has a volume of ${V} cm³. Use ${m('s = V^{\\frac{1}{3}}')} to find the edge length, then find the area of one face.`, a: m(`${s}\\text{ cm},\\ ${A}\\text{ cm}^{2}`), s: [D(`s = ${V}^{\\frac{1}{3}}`), D(`= ${s}`), D(`A = ${s}^{2}`), D(`= ${A}\\text{ cm}^{2}`)], c: nums(['Edge (cm)', 'Face area (cm²)'], [s, A]) }; });

/* ---------- 6.7 Solve exponential equations ---------- */
add('6.7', 'e',
  r => { const b = r.pick([2, 3, 5]), n = r.i(2, b === 2 ? 7 : 4);
    return { q: `Write ${m(String(b ** n))} as a power of ${b}.`, a: m(`${b}^{${n}}`), s: [D(`${b ** n} = ${Array(n).fill(b).join(' \\times ')}`), D(`= ${b}^{${n}}`)], c: num(n) }; },
  r => { const b = r.pick([2, 3, 10]), n = r.i(2, 5);
    return { q: `Solve: ${m(`${b}^{x} = ${b ** n}`)}`, a: m(`x = ${n}`), s: [D(`${b}^{x} = ${b}^{${n}}`), D(`x = ${n}`)], c: num(n) }; });
add('6.7', 'm',
  r => { const b = r.pick([2, 3]), n = r.i(1, 4), c = r.i(-3, 3), x = -n - c;
    return { q: `Solve: ${m(`${b}^{x${sg(c)}} = \\frac{1}{${b ** n}}`)}`, a: m(`x = ${x}`), s: [D(`\\frac{1}{${b ** n}} = ${b}^{-${n}}`), D(`x${sg(c)} = -${n}`), D(`x = ${x}`)], c: num(x) }; },
  r => { const k = r.i(2, 4), n = r.i(2, 6), x = q(n, k);
    return { q: `Solve: ${m(`2^{${k}x} = ${2 ** n}`)}`, a: m(`x = ${x.tex()}`), s: [D(`2^{${k}x} = 2^{${n}}`), D(`${k}x = ${n}`), D(`x = ${x.tex()}`)], c: num(x) }; });
add('6.7', 'h',
  r => { const c = r.i(1, 4), x = 3 * c;
    return { q: `Solve: ${m(`4^{x} = 8^{x - ${c}}`)}`, a: m(`x = ${x}`), s: [D(`(2^{2})^{x} = (2^{3})^{x - ${c}}`), D(`2^{2x} = 2^{3x - ${3 * c}}`), D(`2x = 3x - ${3 * c}`), D(`x = ${x}`)], c: num(x) }; },
  r => { const N0 = r.pick([50, 100, 200]), d = r.pick([2, 3, 5]), k = r.i(2, 5), t = d * k;
    return { q: `A culture of ${N0} bacteria doubles every ${d} h: ${m(`N = ${N0}(2)^{\\frac{t}{${d}}}`)}. Solve an exponential equation to find when there are ${N0 * 2 ** k} bacteria.`, a: m(`t = ${t}\\text{ h}`), s: [D(`${N0 * 2 ** k} = ${N0}(2)^{\\frac{t}{${d}}}`), D(`${2 ** k} = 2^{\\frac{t}{${d}}}`), D(`2^{${k}} = 2^{\\frac{t}{${d}}}`), D(`\\frac{t}{${d}} = ${k}`), D(`t = ${t}`)], c: num(t) }; });

/* ---------- 6.8 Exponential models ---------- */
add('6.8', 'e',
  r => { const P0 = r.pick([500, 1200, 2500]), g = r.pick([2, 3, 4, 5]), right = `P = ${P0}(${1 + g / 100})^{t}`;
    return { q: `A town of ${P0} people grows by ${g}% per year. Which equation models the population after ${m('t')} years?`, a: m(right), s: [`Growth of ${g}% means multiplying by ${1 + g / 100} each year.`, D(right)], c: mc(r, right, [`P = ${P0}(${g})^{t}`, `P = ${P0}(${1 - g / 100})^{t}`, `P = ${P0} + ${g}t`]) }; },
  r => { const V0 = r.pick([20000, 30000, 40000]), d = r.pick([10, 15, 20]), t = r.i(2, 6), V = V0 * (1 - d / 100) ** t;
    return { q: `A car worth ${moneyT(V0)} depreciates by ${d}% per year: ${m(`V = ${V0}(${1 - d / 100})^{t}`)}. Find its value after ${t} years.`, a: m(money(V)), s: [D(`V = ${V0}(${1 - d / 100})^{${t}}`), D(`\\approx ${money(V)}`)], c: num(V, 0.011) }; });
add('6.8', 'm',
  r => { const A0 = r.pick([80, 160, 320]), hl = r.pick([3, 4, 6]), k = r.i(1, 4), t = hl * k, A = A0 / 2 ** k;
    return { q: `A medicine has a half-life of ${hl} h: ${m(`A = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`)}. How much remains after ${t} h?`, a: m(`${A}\\text{ mg}`), s: [D(`A = ${A0}\\left(\\frac{1}{2}\\right)^{${k}}`), D(`= ${A}\\text{ mg}`)], c: num(A) }; },
  r => { const P0 = r.pick([1000, 2000, 5000]), g = r.pick([3, 4, 5, 6]), n = r.i(2, 10), A = P0 * (1 + g / 100) ** n;
    return { q: `${moneyT(P0)} is invested at ${g}% per year, compounded annually. Find the amount after ${n} years and the interest earned.`, a: m(`${money(A)},\\ ${money(A - P0)}`), s: [D(`A = ${P0}(${1 + g / 100})^{${n}}`), D(`\\approx ${money(A)}`), D(`I \\approx ${r2(A)} - ${P0}`), D(`\\approx ${money(A - P0)}`)], c: $ns(['Amount ($)', 'Interest ($)'], [A, A - P0]) }; });
add('6.8', 'h',
  r => { const P0 = r.pick([800, 1500, 3000]), g = r.pick([2, 3, 4]), t = Math.log(2) / Math.log(1 + g / 100);
    return { q: `${DESMOS}A population of ${P0} grows by ${g}% per year. How long until it doubles? Round to one decimal place.`, a: m(`\\approx ${r1(t)}\\text{ years}`), s: [D(`${2 * P0} = ${P0}(${1 + g / 100})^{t}`), `Graph ${m(`y = ${P0}(${1 + g / 100})^{x}`)} and ${m(`y = ${2 * P0}`)} and find the intersection:`, D(`t \\approx ${r1(t)}`)], c: num(t, 0.06) }; },
  r => { const V0 = r.pick([25000, 35000]), d = r.pick([12, 15, 18]), target = r.pick([10000, 12000]), t = Math.log(target / V0) / Math.log(1 - d / 100);
    return { q: `${DESMOS}A truck worth ${moneyT(V0)} loses ${d}% of its value each year. When will it be worth ${moneyT(target)}? Round to one decimal place.`, a: m(`\\approx ${r1(t)}\\text{ years}`), s: [D(`${target} = ${V0}(${1 - d / 100})^{t}`), `Graph both sides in Desmos and find the intersection:`, D(`t \\approx ${r1(t)}`)], c: num(t, 0.06) }; });

/* ---------- 7.1 Buying a home (down payments, mortgages) ---------- */
add('7.1', 'e',
  r => { const P0 = r.i(30, 90) * 10000, d = r.pick([5, 10, 20]), dp = P0 * d / 100;
    return { q: `A house costs ${moneyT(P0)}. Find a ${d}% down payment and the mortgage amount.`, a: m(`${money(dp)},\\ ${money(P0 - dp)}`), s: [D(`${P0} \\times ${d / 100} = ${money(dp)}`), D(`${P0} - ${dp} = ${money(P0 - dp)}`)], c: $ns(['Down payment ($)', 'Mortgage ($)'], [dp, P0 - dp]) }; },
  r => { const R = r.i(150, 350) * 10, y = r.pick([20, 25, 30]), tot = R * 12 * y;
    return { q: `Monthly mortgage payments are ${moneyT(R)} for ${y} years. How much is paid in total?`, a: m(money(tot)), s: [D(`${R} \\times 12 \\times ${y}`), D(`= ${money(tot)}`)], c: num(tot) }; });
add('7.1', 'm',
  r => { const P0 = r.i(30, 80) * 10000, d = r.pick([5, 10]), ins = r.pick([3.1, 4]), mort = P0 * (1 - d / 100), prem = mort * ins / 100;
    return { q: `A ${moneyT(P0)} home is bought with ${d}% down. Mortgage loan insurance of ${ins}% of the mortgage is added to the mortgage. Find the total mortgage.`, a: m(money(mort + prem)), s: [D(`\\text{mortgage} = ${P0}(${1 - d / 100})`), D(`= ${money(mort)}`), D(`\\text{insurance} = ${r2(mort)} \\times ${ins / 100}`), D(`= ${money(prem)}`), D(`\\text{total} = ${money(mort + prem)}`)], c: num(mort + prem, 0.011) }; },
  r => { const mort = r.i(25, 60) * 10000, R = r.i(150, 350) * 10, y = 25, tot = R * 300, I = tot - mort; if (I <= 0) return null;
    return { q: `A ${moneyT(mort)} mortgage is repaid with monthly payments of ${moneyT(R)} for ${y} years. How much interest is paid?`, a: m(money(I)), s: [D(`\\text{total} = ${R} \\times 300`), D(`= ${money(tot)}`), D(`\\text{interest} = ${tot} - ${mort}`), D(`= ${money(I)}`)], c: num(I) }; });
add('7.1', 'h',
  r => { const P0 = r.i(40, 90) * 10000, pct = r.pick([1, 1.5, 2]), legal = r.pick([1500, 2000]), insp = r.pick([400, 500, 600]), tot = P0 * pct / 100 + legal + insp;
    return { q: `Closing costs on a ${moneyT(P0)} home: land transfer tax ${pct}% of the price, legal fees ${moneyT(legal)} and a home inspection ${moneyT(insp)}. Find the total closing costs.`, a: m(money(tot)), s: [D(`${P0} \\times ${pct / 100} = ${money(P0 * pct / 100)}`), D(`${r2(P0 * pct / 100)} + ${legal} + ${insp} = ${money(tot)}`)], c: num(tot, 0.011) }; },
  r => { const P0 = r.i(40, 90) * 10000, d = 20, R = r.i(200, 400) * 10, y = 25, tot = P0 * d / 100 + R * 300;
    return { q: `A ${moneyT(P0)} home is bought with ${d}% down and monthly payments of ${moneyT(R)} for ${y} years. What is the total cost of the home?`, a: m(money(tot)), s: [D(`\\text{down} = ${P0} \\times 0.2`), D(`= ${money(P0 * 0.2)}`), D(`\\text{payments} = ${R} \\times 300`), D(`= ${money(R * 300)}`), D(`\\text{total} = ${money(tot)}`)], c: num(tot) }; });

/* ---------- 7.2 Renting vs buying ---------- */
add('7.2', 'e',
  r => { const S = r.pick([['Rent', 'fixed'], ['Groceries', 'variable'], ['Hydro (electricity)', 'variable'], ['Car insurance', 'fixed'], ['Entertainment', 'variable'], ['Mortgage payment', 'fixed']]);
    return { q: `Classify this expense as fixed or variable: ${S[0]}.`, a: S[1], s: [S[1] === 'fixed' ? 'The amount is the same each month.' : 'The amount changes from month to month.'], c: mc(r, S[1], [S[1] === 'fixed' ? 'variable' : 'fixed']) }; },
  r => { const S = r.pick([['Down payment', 'one-time'], ['Land transfer tax', 'one-time'], ['Property taxes', 'ongoing'], ['Home insurance', 'ongoing'], ['Legal fees for the purchase', 'one-time'], ['Maintenance and repairs', 'ongoing']]);
    return { q: `Is this a one-time cost of buying a home, or an ongoing cost? ${S[0]}`, a: S[1], s: [S[1] === 'one-time' ? 'It is paid once, when the home is bought.' : 'It is paid regularly while you own the home.'], c: mc(r, S[1], [S[1] === 'one-time' ? 'ongoing' : 'one-time']) }; });
add('7.2', 'm',
  r => { const inc = r.i(60, 140) * 1000, mx = inc / 12 * 0.32;
    return { q: `Lenders suggest housing costs be at most 32% of gross monthly income. A household earns ${moneyT(inc)} per year. What is the most they should spend on housing each month?`, a: m(money(mx)), s: [D(`\\frac{${inc}}{12} = ${money(inc / 12)}`), D(`${r2(inc / 12)} \\times 0.32`), D(`= ${money(mx)}`)], c: num(mx, 0.011) }; },
  r => { const mort = r.i(150, 300) * 10, tax = r.i(30, 60) * 100, ins = r.i(10, 20) * 100, rent = r.i(180, 320) * 10, tins = r.i(20, 40), buy = mort + tax / 12 + ins / 12, rentT = rent + tins;
    return { q: `Buying: mortgage ${moneyT(mort)}/month, property taxes ${moneyT(tax)}/year, insurance ${moneyT(ins)}/year. Renting: ${moneyT(rent)}/month plus tenant insurance ${moneyT(tins)}/month. Compare the monthly costs.`, a: m(`\\text{buy } ${money(buy)},\\ \\text{rent } ${money(rentT)}`) + `; ${buy > rentT ? 'buying' : 'renting'} costs more`, s: [D(`\\text{buy} = ${mort} + \\frac{${tax}}{12} + \\frac{${ins}}{12}`), D(`\\approx ${money(buy)}`), D(`\\text{rent} = ${rent} + ${tins}`), D(`= ${money(rentT)}`)], c: $ns(['Buy ($)', 'Rent ($)'], [buy, rentT]) }; });
add('7.2', 'h',
  r => { const inc = r.i(70, 150) * 1000, mx = inc / 12 * 0.32, costs = [Math.round(mx * 0.85), Math.round(mx * 1.1)], ok = costs.map(c => c <= mx);
    return { q: `A household earns ${moneyT(inc)} per year and follows the 32% rule. Home A costs ${moneyT(costs[0])}/month and home B costs ${moneyT(costs[1])}/month. Which can they afford?`, a: `Home A only (limit ${moneyT(mx)})`, s: [D(`\\frac{${inc}}{12} \\times 0.32 \\approx ${money(mx)}`), `Home A is under the limit; home B is over it.`], c: num(mx, 0.011) }; },
  r => { const rent = r.i(180, 300) * 10, inc = r.pick([3, 4, 5]), y = r.i(3, 6), tot = [...Array(y)].reduce((a, _, k) => a + rent * 12 * (1 + inc / 100) ** k, 0);
    return { q: `Rent is ${moneyT(rent)} per month and increases by ${inc}% each year. How much rent is paid over ${y} years?`, a: m(money(tot)), s: [D(`\\text{year 1} = ${rent} \\times 12`), D(`= ${rent * 12}`), `Each year's total is ${1 + inc / 100} times the year before. Add the ${y} years:`, D(`\\approx ${money(tot)}`)], c: num(tot, 1) }; });

/* ---------- 7.3 Costs of owning/renting (annual and monthly) ---------- */
add('7.3', 'e',
  r => { const m0 = +(r.i(4000, 15000) / 100).toFixed(2);
    return { q: `A cell phone plan costs ${moneyT(m0)} per month. How much is that per year?`, a: m(money(m0 * 12)), s: [D(`${m0} \\times 12 = ${money(m0 * 12)}`)], c: num(m0 * 12, 0.011) }; },
  r => { const a = r.i(1200, 4800);
    return { q: `Home insurance costs ${moneyT(a)} per year. What is the monthly cost?`, a: m(money(a / 12)), s: [D(`\\frac{${a}}{12} \\approx ${money(a / 12)}`)], c: num(a / 12, 0.011) }; });
add('7.3', 'm',
  r => { const bw = +(r.i(50000, 120000) / 100).toFixed(2), yr = bw * 26;
    return { q: `Mortgage payments of ${moneyT(bw)} are made bi-weekly (every two weeks). Find the annual total and the average monthly cost.`, a: m(`${money(yr)},\\ ${money(yr / 12)}`), s: [D(`${bw} \\times 26 = ${money(yr)}`), D(`\\frac{${r2(yr)}}{12} \\approx ${money(yr / 12)}`)], c: $ns(['Annual ($)', 'Monthly ($)'], [yr, yr / 12]) }; },
  r => { const rent = r.i(150, 250) * 10, dep = r.pick([100, 200]), tot = 2 * rent + dep;
    return { q: `To move in, a tenant pays first and last month's rent of ${moneyT(rent)} each and a ${moneyT(dep)} key deposit. How much is needed before moving in?`, a: m(money(tot)), s: [D(`2(${rent}) + ${dep} = ${money(tot)}`)], c: num(tot) }; });
add('7.3', 'h',
  r => { const q4 = +(r.i(8000, 15000) / 100).toFixed(2), bm = +(r.i(6000, 12000) / 100).toFixed(2), mo = +(r.i(7000, 15000) / 100).toFixed(2), tot = q4 * 4 + bm * 6 + mo * 12;
    return { q: `Find the annual total: quarterly insurance of ${moneyT(q4)}, bi-monthly (every two months) water bills of ${moneyT(bm)}, and monthly hydro of ${moneyT(mo)}.`, a: m(money(tot)), s: [D(`${q4} \\times 4 = ${money(q4 * 4)}`), D(`${bm} \\times 6 = ${money(bm * 6)}`), D(`${mo} \\times 12 = ${money(mo * 12)}`), D(`\\text{total} = ${money(tot)}`)], c: num(tot, 0.02) }; },
  r => { const own = r.i(200, 300) * 10, fee = r.i(30, 60) * 10, rent = r.i(220, 340) * 10, d = (own + fee - rent) * 12;
    return { q: `Owning a condo costs ${moneyT(own)}/month plus condo fees of ${moneyT(fee)}/month. Renting a similar condo costs ${moneyT(rent)}/month. Over a year, which costs less, and by how much?`, a: `${d > 0 ? 'Renting' : 'Owning'}, by ${moneyT(Math.abs(d))}`, s: [D(`\\text{own} = (${own} + ${fee}) \\times 12`), D(`= ${money((own + fee) * 12)}`), D(`\\text{rent} = ${rent} \\times 12`), D(`= ${money(rent * 12)}`), `The difference is ${moneyT(Math.abs(d))}.`], c: num(Math.abs(d)) }; });

/* ---------- 7.4 Budgets ---------- */
add('7.4', 'e',
  r => { const S = r.pick([['salary', 'income'], ['phone bill', 'expense'], ['part-time job wages', 'income'], ['rent', 'expense'], ['child benefit cheque', 'income'], ['gas for the car', 'expense']]);
    return { q: `Classify as income or an expense: ${S[0]}.`, a: S[1], s: [S[1] === 'income' ? 'Money coming in.' : 'Money going out.'], c: mc(r, S[1], [S[1] === 'income' ? 'expense' : 'income']) }; },
  r => { const inc = r.i(30, 70) * 100, e = r.i(5, 15) * 100, p = e / inc * 100;
    return { q: `Monthly income is ${moneyT(inc)} and transportation costs ${moneyT(e)}. What percent of income is spent on transportation? Round to one decimal place.`, a: m(`${r1(p)}\\%`), s: [D(`\\frac{${e}}{${inc}} \\times 100`), D(`\\approx ${r1(p)}\\%`)], c: num(p, 0.06) }; });
add('7.4', 'm',
  r => { const w = r.i(150, 600), kind = r.pick([['weekly', 52], ['bi-weekly', 26], ['semi-monthly', 24]]), mo = w * kind[1] / 12;
    return { q: `Convert to a monthly amount: ${moneyT(w)} ${kind[0]}. Round to the nearest cent.`, a: m(money(mo)), s: [D(`${w} \\times ${kind[1]} = ${w * kind[1]}\\text{ per year}`), D(`\\frac{${w * kind[1]}}{12} \\approx ${money(mo)}`)], c: num(mo, 0.011) }; },
  r => { const tot = r.i(20, 50) * 100, p = r.pick([[35, 'rent'], [15, 'food'], [10, 'transportation'], [5, 'savings']]), v = tot * p[0] / 100;
    return { q: `A monthly budget totals ${moneyT(tot)}. A circle graph shows ${p[1]} is ${p[0]}%. How much is budgeted for ${p[1]}, and what is the central angle of that sector?`, a: m(`${money(v)},\\ ${Math.round(p[0] * 36) / 10}^{\\circ}`), s: [D(`${tot} \\times ${p[0] / 100} = ${money(v)}`), D(`${p[0] / 100} \\times 360^{\\circ} = ${Math.round(p[0] * 36) / 10}^{\\circ}`)], c: $ns(['Amount ($)', 'Angle (°)'], [v, Math.round(p[0] * 36) / 10]) }; });
add('7.4', 'h',
  r => { const net = r.i(30, 60) * 1000, ex = r.i(25, 50) * 100, mo = net / 12, d = mo - ex;
    return { q: `Net yearly income is ${moneyT(net)} and monthly expenses are ${moneyT(ex)}. Find the monthly income and the monthly surplus or shortfall.`, a: m(`${money(mo)},\\ ${d >= 0 ? '\\text{surplus }' : '\\text{shortfall }'}${money(Math.abs(d))}`), s: [D(`\\frac{${net}}{12} = ${money(mo)}`), D(`${r2(mo)} - ${ex} = ${r2(d)}`), d >= 0 ? 'Positive: a surplus.' : 'Negative: a shortfall.'], c: $ns(['Monthly income ($)', 'Surplus (+) or shortfall (−) ($)'], [mo, d]) }; },
  r => { const goal = r.i(20, 60) * 100, mo = r.i(3, 12), save = goal / mo, inc = r.i(25, 45) * 100, p = save / inc * 100;
    return { q: `To save ${moneyT(goal)} for a trip in ${mo} months, how much must be saved each month? What percent of a ${moneyT(inc)} monthly income is that? Round to one decimal place.`, a: m(`${money(save)},\\ ${r1(p)}\\%`), s: [D(`\\frac{${goal}}{${mo}} \\approx ${money(save)}`), D(`\\frac{${r2(save)}}{${inc}} \\times 100 \\approx ${r1(p)}\\%`)], c: nv(['Monthly saving ($)', 'Percent'], [save, p], 0.06) }; });

/* ---------- 7.7 Present value of an annuity ---------- */
add('7.7', 'e',
  r => { const R = r.pick([200, 300, 500]), i = r.pick([0.02, 0.03, 0.04, 0.05]), n = r.i(4, 10), PV = PVf(R, i, n);
    return { q: `Use ${m('PV = \\frac{R[1 - (1 + i)^{-n}]}{i}')} to find ${m('PV')} for ${m(`R = \\$${R}`)}, ${m(`i = ${i}`)}, ${m(`n = ${n}`)}.`, a: m(money(PV)), s: [D(`PV = \\frac{${R}[1 - (1 + ${i})^{-${n}}]}{${i}}`), D(`\\approx ${money(PV)}`)], c: $n(PV) }; },
  r => { const rate = r.pick([4.8, 6, 7.2, 9]), [k, w] = r.pick(PER), y = r.i(2, 10);
    return { q: `For a loan at ${rate}% per year, compounded ${w}, repaid over ${y} years, find ${m('i')} and ${m('n')}.`, a: m(`i = ${i6(rate / 100 / k)},\\ n = ${k * y}`), s: [D(`i = \\frac{${rate / 100}}{${k}}`), D(`= ${i6(rate / 100 / k)}`), D(`n = ${y} \\times ${k}`), D(`= ${k * y}`)], c: nv(['i', 'n'], [rate / 100 / k, k * y], 0.00001) }; });
add('7.7', 'm',
  r => { const R = r.pick([250, 400, 600]), rate = r.pick([4, 6, 8]), y = r.i(3, 8), i = rate / 400, n = 4 * y, PV = PVf(R, i, n);
    return { q: `How much must be invested now to receive ${moneyT(R)} at the end of every 3 months for ${y} years, at ${rate}% per year compounded quarterly?`, a: m(money(PV)), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`PV = \\frac{${R}[1 - (1 + ${i6(i)})^{-${n}}]}{${i6(i)}}`), D(`\\approx ${money(PV)}`)], c: $n(PV) }; },
  r => { const R = r.pick([350, 450, 550]), rate = r.pick([4.8, 6, 7.2]), y = r.pick([3, 4, 5]), i = rate / 1200, n = 12 * y, PV = PVf(R, i, n);
    return { q: `A student can afford car payments of ${moneyT(R)} per month for ${y} years at ${rate}% per year, compounded monthly. What is the most they can borrow?`, a: m(money(PV)), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`PV = \\frac{${R}[1 - (1 + ${i6(i)})^{-${n}}]}{${i6(i)}}`), D(`\\approx ${money(PV)}`)], c: $n(PV) }; });
add('7.7', 'h',
  r => { const R = r.pick([300, 400, 500]), rate = r.pick([4.8, 6]), y = r.pick([3, 4, 5]), i = rate / 1200, n = 12 * y, PV = PVf(R, i, n), I = R * n - PV;
    return { q: `A loan is repaid with ${n} monthly payments of ${moneyT(R)} at ${rate}% per year, compounded monthly. Find the amount borrowed and the total interest.`, a: m(`${money(PV)},\\ ${money(I)}`), s: [D(`PV = \\frac{${R}[1 - (1 + ${i6(i)})^{-${n}}]}{${i6(i)}}`), D(`\\approx ${money(PV)}`), D(`I = ${n}(${R}) - ${r2(PV)}`), D(`\\approx ${money(I)}`)], c: $ns(['Borrowed ($)', 'Interest ($)'], [PV, I]) }; },
  r => { const R = r.pick([1000, 1500, 2000]), rate = r.pick([3, 4, 5]), y = r.pick([10, 15, 20]), i = rate / 100, PV = PVf(R, i, y);
    return { q: `A scholarship pays ${moneyT(R)} at the end of each year for ${y} years. How much must be invested now at ${rate}% per year, compounded annually, to fund it? How much of the total paid out is interest?`, a: m(`${money(PV)},\\ ${money(R * y - PV)}`), s: [D(`PV = \\frac{${R}[1 - (1.${String(rate).padStart(2, '0')})^{-${y}}]}{${i}}`), D(`\\approx ${money(PV)}`), D(`${R * y} - ${r2(PV)} \\approx ${money(R * y - PV)}`)], c: $ns(['PV ($)', 'Interest ($)'], [PV, R * y - PV]) }; });

/* ---------- Applications 1.A, 2.A, 3.A, 5.A, 6.A, 7.A ---------- */
add('1.A', 'e',
  r => { const d = r.i(20, 80), th = r.i(20, 60), h = d * tanD(th);
    return { q: `From ${d} m away, the angle of elevation to the top of a building is ${th}°. How tall is the building? Round to one decimal place.${tri([[0, 0], [d, 0], [d, h]], { sides: [d + ' m', 'h', ''], angles: [th + '°', '', ''], right: 1 })}`, a: m(`\\approx ${r1(h)}\\text{ m}`), s: [D(`\\tan ${th}^{\\circ} = \\frac{h}{${d}}`), D(`h = ${d}\\tan ${th}^{\\circ}`), D(`\\approx ${r1(h)}\\text{ m}`)], c: num(h, 0.06) }; },
  r => { const h = r.i(30, 120), th = r.i(10, 40), d = h / tanD(th);
    return { q: `From the top of a ${h} m cliff, the angle of depression to a boat is ${th}°. How far is the boat from the base of the cliff? Round to one decimal place.${tri([[0, h], [0, 0], [d, 0]], { sides: [h + ' m', 'd', ''], angles: ['', '', th + '°'], right: 1 })}`, a: m(`\\approx ${r1(d)}\\text{ m}`), s: ['The angle of elevation from the boat equals the angle of depression.', D(`\\tan ${th}^{\\circ} = \\frac{${h}}{d}`), D(`d = \\frac{${h}}{\\tan ${th}^{\\circ}}`), D(`\\approx ${r1(d)}\\text{ m}`)], c: num(d, 0.06) }; });
add('1.A', 'm',
  r => { const a = r.i(100, 300), b = r.i(100, 300), C0 = r.i(40, 120), c = Math.sqrt(a * a + b * b - 2 * a * b * cosD(C0));
    return { q: `A triangular field has sides ${a} m and ${b} m with an angle of ${C0}° between them. Find the length of fencing needed for the third side. Round to one decimal place.${triN(a, b, c, { a: a + ' m', b: b + ' m', C: C0 + '°', c: 'x' })}`, a: m(`\\approx ${r1(c)}\\text{ m}`), s: [D(`x^{2} = ${a}^{2} + ${b}^{2} - 2(${a})(${b})\\cos ${C0}^{\\circ}`), D(`x \\approx ${r1(c)}\\text{ m}`)], c: num(c, 0.06) }; },
  r => { const A0 = r.i(30, 70), B0 = r.i(30, 70), c = r.i(5, 20), C0 = 180 - A0 - B0, b = c * sinD(B0) / sinD(C0), h = b * sinD(A0);
    return { q: `Two ranger towers are ${c} km apart. A fire is seen at ${A0}° from tower A and ${B0}° from tower B (angles to the line between the towers). How far is the fire from tower A? Round to one decimal place.${triN(c * sinD(A0) / sinD(C0), b, c, { A: A0 + '°', B: B0 + '°', c: c + ' km' })}`, a: m(`\\approx ${r1(b)}\\text{ km}`), s: [D(`\\angle F = 180^{\\circ} - ${A0}^{\\circ} - ${B0}^{\\circ}`), D(`= ${C0}^{\\circ}`), D(`\\frac{AF}{\\sin ${B0}^{\\circ}} = \\frac{${c}}{\\sin ${C0}^{\\circ}}`), D(`AF \\approx ${r1(b)}\\text{ km}`)], c: num(b, 0.06) }; });
add('1.A', 'h',
  r => { const h = r.i(40, 120), a = r.i(20, 40), b = r.i(20, 40), d = h / tanD(a) + h / tanD(b);
    return { q: `A balloon is ${h} m above the ground between two observers. The angles of elevation from the observers are ${a}° and ${b}°. How far apart are the observers? Round to one decimal place.${svg(280, 150, `<line x1="10" y1="130" x2="270" y2="130"/><circle cx="140" cy="30" r="8"/><line x1="140" y1="38" x2="140" y2="130" stroke-dasharray="4 3" stroke-width="1"/><line x1="30" y1="130" x2="140" y2="38" stroke-dasharray="4 3" stroke-width="1"/><line x1="250" y1="130" x2="140" y2="38" stroke-dasharray="4 3" stroke-width="1"/>` + T(62, 120, a + '°') + T(218, 120, b + '°') + T(150, 85, h + ' m', 'start'))}`, a: m(`\\approx ${r1(d)}\\text{ m}`), s: [D(`d_{1} = \\frac{${h}}{\\tan ${a}^{\\circ}}`), D(`\\approx ${r1(h / tanD(a))}`), D(`d_{2} = \\frac{${h}}{\\tan ${b}^{\\circ}}`), D(`\\approx ${r1(h / tanD(b))}`), D(`d \\approx ${r1(d)}\\text{ m}`)], c: num(d, 0.15) }; },
  r => { const sp = r.i(15, 40), t = r.pick([1, 2]), b1 = r.i(20, 70), b2 = b1 + r.i(40, 100), D0 = sp * t, ang = b2 - b1, dist = Math.sqrt(2 * D0 * D0 * (1 - cosD(ang)));
    return { q: `Two boats leave a harbour at ${sp} km/h. One sails on a bearing of ${b1}° and the other on ${b2}°. How far apart are they after ${t} h? Round to one decimal place.${triN(dist, D0, D0, { b: D0 + ' km', c: D0 + ' km', A: ang + '°', a: 'd' })}`, a: m(`\\approx ${r1(dist)}\\text{ km}`), s: [D(`\\text{each travels } ${sp} \\times ${t} = ${D0}\\text{ km}`), D(`\\text{angle} = ${b2}^{\\circ} - ${b1}^{\\circ}`), D(`= ${ang}^{\\circ}`), D(`d^{2} = ${D0}^{2} + ${D0}^{2} - 2(${D0})(${D0})\\cos ${ang}^{\\circ}`), D(`d \\approx ${r1(dist)}\\text{ km}`)], c: num(dist, 0.06) }; });
add('2.A', 'e',
  r => { const l = r.i(3, 10), w = r.i(3, 8), h = +(r.i(20, 30) / 10).toFixed(1), A = 2 * (l + w) * h, cov = 10, cans = Math.ceil(A * 2 / cov);
    return { q: `A room is ${l} m by ${w} m with ${h} m walls. Two coats of paint are needed on the walls, and one can covers ${cov} m². How many cans are needed?${SH.box(l + ' m', w + ' m', h + ' m')}`, a: m(`${cans}\\text{ cans}`), s: [D(`A = 2(${l} + ${w})(${h})`), D(`= ${r2(A)}\\text{ m}^{2}`), D(`2 \\times ${r2(A)} = ${r2(2 * A)}`), D(`\\frac{${r2(2 * A)}}{${cov}} \\approx ${r2(2 * A / cov)}`), `Round up: ${cans} cans.`], c: num(cans) }; },
  r => { const d = r.i(2, 6), h = r.i(5, 15), V = Math.PI * (d / 2) ** 2 * h, L = V * 1000;
    return { q: `A cylindrical rain barrel has a diameter of ${d} dm and a height of ${h} dm. How many litres does it hold? (1 dm³ = 1 L) Round to one decimal place.${SH.cyl('d = ' + d + ' dm', h + ' dm')}`, a: m(`\\approx ${r1(V)}\\text{ L}`), s: [D(`V = \\pi(${d / 2})^{2}(${h})`), D(`\\approx ${r1(V)}\\text{ dm}^{3}`), D(`\\approx ${r1(V)}\\text{ L}`)], c: num(V, 0.06) }; });
add('2.A', 'm',
  r => { const rr = r.i(2, 6), h = r.i(5, 15), SA = 2 * Math.PI * rr * h + 2 * Math.PI * rr * rr, c = r.pick([12, 18, 25]);
    return { q: `A grain silo is a cylinder with a hemisphere roof. The radius is ${rr} m and the cylinder is ${h} m tall. Paint for the walls and roof costs ${moneyT(c)} per m². Find the cost. Round to the nearest cent.${svg(200, 230, `<path d="M40,90 A60,60 0 0 1 160,90 L160,210 A60,12 0 0 1 40,210 Z"/><ellipse cx="100" cy="90" rx="60" ry="12" stroke-dasharray="4 3" stroke-width="1"/><line x1="100" y1="210" x2="160" y2="210" stroke-width="1"/>` + T(130, 198, 'r = ' + rr + ' m') + T(168, 150, h + ' m', 'start'))}`, a: m(money(SA * c)), s: [D(`A_{\\text{walls}} = 2\\pi(${rr})(${h})`), D(`A_{\\text{roof}} = 2\\pi(${rr})^{2}`), D(`A \\approx ${r2(SA)}\\text{ m}^{2}`), D(`\\text{cost} \\approx ${r2(SA)} \\times ${c}`), D(`\\approx ${money(SA * c)}`)], c: num(SA * c, 0.6) }; },
  r => { const F = r.i(20, 60) * 2, s = F / 4, A = s * s;
    return { q: `${F} m of fencing will enclose a rectangular garden. What dimensions give the greatest area, and what is that area?${SH.rectP('l', 'w')}`, a: m(`${s}\\text{ m} \\times ${s}\\text{ m},\\ ${A}\\text{ m}^{2}`), s: ['For a fixed perimeter, a square has the greatest area.', D(`s = \\frac{${F}}{4}`), D(`= ${s}`), D(`A = ${s}^{2}`), D(`= ${A}\\text{ m}^{2}`)], c: nums(['Side (m)', 'Area (m²)'], [s, A]) }; });
add('2.A', 'h',
  r => { const l = r.i(4, 9), w = r.i(3, 7), tile = 0.3, n = Math.ceil(l * w / (tile * tile) * 1.1), boxes = Math.ceil(n / 10), p = r.pick([28, 32, 36]), cost = boxes * p * 1.13;
    return { q: `${[8, 11, 18].includes(l) ? 'An' : 'A'} ${l} m by ${w} m floor will be covered with 30 cm square tiles. Buy 10% extra. Tiles come 10 per box at ${moneyT(p)} per box, plus 13% HST. Find the number of boxes and the total cost.${SH.rectP(l + ' m', w + ' m')}`, a: m(`${boxes}\\text{ boxes},\\ ${money(cost)}`), s: [D(`\\frac{${l}(${w})}{0.3^{2}} \\approx ${r2(l * w / 0.09)}`), D(`\\times 1.1 \\approx ${r2(l * w / 0.09 * 1.1)}`), `Round up to ${n} tiles, so ${boxes} boxes.`, D(`${boxes} \\times ${p} \\times 1.13 = ${money(cost)}`)], c: $ns(['Boxes', 'Cost ($)'], [boxes, cost]) }; },
  r => { const V = r.pick([1000, 2000, 3000]), rr = Math.cbrt(V / (2 * Math.PI)), h = 2 * rr, SA = 6 * Math.PI * rr * rr;
    return { q: `A cylindrical tank must hold ${V} L (1 L = 1000 cm³). The least material is used when the height equals the diameter. Find the radius, height and surface area in cm. Round to one decimal place.${SH.cyl('r', 'h = 2r')}`, a: m(`r \\approx ${r1(Math.cbrt(V * 1000 / (2 * Math.PI)))},\\ h \\approx ${r1(2 * Math.cbrt(V * 1000 / (2 * Math.PI)))}\\text{ cm},\\ SA \\approx ${r1(6 * Math.PI * Math.cbrt(V * 1000 / (2 * Math.PI)) ** 2)}\\text{ cm}^{2}`), s: [D(`V = ${V * 1000}\\text{ cm}^{3}`), D(`2\\pi r^{3} = ${V * 1000}`), D(`r = \\sqrt[3]{\\frac{${V * 1000}}{2\\pi}}`), D(`\\approx ${r1(Math.cbrt(V * 1000 / (2 * Math.PI)))}`), D(`SA = 6\\pi r^{2}`), D(`\\approx ${r1(6 * Math.PI * Math.cbrt(V * 1000 / (2 * Math.PI)) ** 2)}`)], c: nv(['r (cm)', 'h (cm)', 'SA (cm²)'], [Math.cbrt(V * 1000 / (2 * Math.PI)), 2 * Math.cbrt(V * 1000 / (2 * Math.PI)), 6 * Math.PI * Math.cbrt(V * 1000 / (2 * Math.PI)) ** 2], 2) }; });
add('3.A', 'e',
  r => { const d = Array.from({ length: 8 }, () => r.i(10, 40)), [lo, hi] = [Math.min(...d), Math.max(...d)];
    return { q: `A store recorded daily sales of a product: ${d.join(', ')}. Find the mean, median and range.`, a: m(`${r2(mean(d))},\\ ${med(d)},\\ ${hi - lo}`), s: [D(`\\text{mean} = \\frac{${d.reduce((a, b) => a + b, 0)}}{8}`), D(`\\approx ${r2(mean(d))}`), D(`\\text{median} = ${med(d)}`), D(`\\text{range} = ${hi} - ${lo}`), D(`= ${hi - lo}`)], c: nv(['Mean', 'Median', 'Range'], [mean(d), med(d), hi - lo], 0.006) }; },
  r => { const n = r.pick([25, 40, 50]), b = r.i(5, n - 5), p = Math.round(b / n * 100);
    return { q: `In a group of ${n} job applicants, Priya scored higher than ${b}. What is her percentile rank? Explain what it means.`, a: m(String(p)) + `; she did better than about ${p}% of the group`, s: [D(`\\frac{${b}}{${n}} \\times 100`), D(`\\approx ${p}`)], c: num(p, 0.6) }; });
add('3.A', 'm',
  r => { const mm = +(r.i(10, 40) / 10).toFixed(1), b = r.i(10, 40), x = r.i(5, 20);
    return { q: `For workers, the line of best fit relating years of experience (${m('x')}) to hourly wage in dollars (${m('y')}) is ${m(`y = ${mm}x + ${b}`)}. Predict the wage for ${x} years of experience and interpret the slope.`, a: m(`\\$${r2(mm * x + b)}`) + `; each year adds about $${mm} per hour`, s: [D(`y = ${mm}(${x}) + ${b}`), D(`= ${r2(mm * x + b)}`), `The slope means the wage rises by about $${mm} per hour for each extra year.`], c: num(mm * x + b, 0.011) }; },
  r => { const w = [0.3, 0.3, 0.4], m1 = r.i(60, 90), m2 = r.i(60, 90), need = 60, ex = (need - 0.3 * m1 - 0.3 * m2) / 0.4;
    return { q: `A course is 30% tests, 30% assignments and 40% exam. Jordan has ${m1}% on tests and ${m2}% on assignments. What exam mark is needed for a final mark of ${need}%? Round to one decimal place.`, a: m(`${r1(ex)}\\%`), s: [D(`0.3(${m1}) + 0.3(${m2}) + 0.4x = ${need}`), D(`${r2(0.3 * m1 + 0.3 * m2)} + 0.4x = ${need}`), D(`x \\approx ${r1(ex)}`)], c: num(ex, 0.06) }; });
add('3.A', 'h',
  r => { const A = Array.from({ length: 10 }, () => r.i(55, 95)), Bv = Array.from({ length: 10 }, () => r.i(65, 85)), [a1, a3] = quart(A), [b1, b3] = quart(Bv), more = (a3 - a1) < (b3 - b1) ? 'Class A' : 'Class B';
    return { q: `Marks for two classes are shown. Find the IQR of each. Which class is more consistent?${TABLE(['Class A', 'Class B'], A.map((v, i) => [v, Bv[i]]))}`, a: m(`${a3 - a1},\\ ${b3 - b1}`) + `; ${more}`, s: [D(`A: Q_{1} = ${a1},\\ Q_{3} = ${a3},\\ IQR = ${a3 - a1}`), D(`B: Q_{1} = ${b1},\\ Q_{3} = ${b3},\\ IQR = ${b3 - b1}`), `The smaller IQR shows more consistent marks: ${more}.`], c: nums(['IQR A', 'IQR B'], [a3 - a1, b3 - b1]) }; },
  r => { const mm = +(r.i(15, 30) / 10).toFixed(1), b = r.i(15, 30), x = r.i(3, 12), act = Math.round(mm * x + b + r.pick([-6, -4, 5, 8])), pr = mm * x + b, res = act - pr;
    return { q: `A courier models delivery time (min) from distance (km) with ${m(`y = ${mm}x + ${b}`)}. ${[8, 11, 18].includes(x) ? 'An' : 'A'} ${x} km delivery took ${act} min. Find the predicted time and the residual. Was it faster or slower than predicted?`, a: m(`${r2(pr)},\\ ${r2(res)}`) + `; ${res > 0 ? 'slower' : 'faster'}`, s: [D(`y = ${mm}(${x}) + ${b}`), D(`= ${r2(pr)}`), D(`\\text{residual} = ${act} - ${r2(pr)}`), D(`= ${r2(res)}`)], c: nv(['Predicted', 'Residual'], [pr, res], 0.011) }; });
add('5.A', 'e',
  r => { const k = r.pick([0.15, 0.2, 0.25]), b = r.pick([30, 40, 50]), d = r.i(50, 300), C = k * d + b;
    return { q: `A moving van costs ${m(`C = ${k}d + ${b}`)} dollars for ${m('d')} km. Find the cost for ${d} km. What do ${k} and ${b} represent?`, a: m(money(C)) + `; ${k} is the cost per km and ${b} is the fixed fee`, s: [D(`C = ${k}(${d}) + ${b}`), D(`= ${money(C)}`)], c: num(C, 0.011) }; },
  r => { const P0 = r.pick([10000, 20000, 50000]), g = r.pick([2, 3, 5]), t = r.i(3, 15), P = P0 * (1 + g / 100) ** t;
    return { q: `A town of ${P0} grows by ${g}% per year. Write a model and find the population after ${t} years.`, a: m(`P = ${P0}(${1 + g / 100})^{t};\\ \\approx ${Math.round(P)}`), s: [D(`P = ${P0}(${1 + g / 100})^{t}`), D(`P(${t}) \\approx ${Math.round(P)}`)], c: num(Math.round(P), 1.5) }; });
add('5.A', 'm',
  r => { const v = r.i(15, 25), h0 = r.i(1, 3), tm = v / 9.8, hm = h0 + v * v / (2 * 9.8);
    return { q: `${DESMOS}A ball's height is ${m(`h = -4.9t^{2} + ${v}t + ${h0}`)} metres. Find the maximum height and when it occurs. Round to two decimal places.`, a: m(`${r2(hm)}\\text{ m at } t = ${r2(tm)}\\text{ s}`), s: [`Graph in Desmos and click the vertex:`, D(`(${r2(tm)}, ${r2(hm)})`)], c: $ns(['Time (s)', 'Height (m)'], [tm, hm]) }; },
  r => { const a1 = r.i(15, 30), b1 = r.i(20, 30), a2 = r.i(40, 60), b2 = r.i(8, 15), n = (a2 - a1) / (b1 - b2);
    return { q: `Gym A charges $${a1} to join plus $${b1} per visit. Gym B charges $${a2} to join plus $${b2} per visit. For how many visits do they cost the same? Round to one decimal place.`, a: m(`\\approx ${r1(n)}\\text{ visits}`), s: [D(`${a1} + ${b1}x = ${a2} + ${b2}x`), D(`${b1 - b2}x = ${a2 - a1}`), D(`x \\approx ${r1(n)}`), `For more visits than that, gym B is cheaper.`], c: num(n, 0.06) }; });
add('5.A', 'h',
  r => { const V0 = r.pick([30000, 40000]), d = r.pick([15, 20, 25]), T0 = V0 / 4, t = Math.log(0.25) / Math.log(1 - d / 100);
    return { q: `${DESMOS}A car worth ${moneyT(V0)} loses ${d}% each year. When will it be worth less than ${moneyT(T0)}? Round to one decimal place.`, a: m(`\\approx ${r1(t)}\\text{ years}`), s: [D(`V = ${V0}(${1 - d / 100})^{t}`), `Graph with ${m(`y = ${T0}`)} and find the intersection:`, D(`t \\approx ${r1(t)}`)], c: num(t, 0.06) }; },
  r => { const xs = [0, 1, 2, 3, 4], kind = r.pick(['linear', 'quadratic', 'exponential']), ys = kind === 'linear' ? xs.map(x => 4 * x + 7) : kind === 'quadratic' ? xs.map(x => 3 * x * x + 2) : xs.map(x => 3 * 3 ** x), x0 = 6, pred = kind === 'linear' ? 4 * x0 + 7 : kind === 'quadratic' ? 3 * x0 * x0 + 2 : 3 * 3 ** x0, eq = kind === 'linear' ? 'y = 4x + 7' : kind === 'quadratic' ? 'y = 3x^{2} + 2' : 'y = 3(3)^{x}';
    return { q: `Use differences or ratios to decide which model fits, write the equation and predict ${m('y')} at ${m(`x = ${x0}`)}.${VT('x', 'y', xs, ys)}`, a: `${kind}; ${m(`${eq};\\ ${pred}`)}`, s: [`First differences: ${ys.slice(1).map((v, i) => v - ys[i]).join(', ')}.`, kind === 'linear' ? 'Constant: linear.' : kind === 'quadratic' ? 'Second differences are constant: quadratic.' : 'Ratios are constant (3): exponential.', D(eq), D(`y(${x0}) = ${pred}`)], c: num(pred) }; });
add('6.A', 'e',
  r => { const C0 = r.pick([-10, 0, 20, 37, 100]), F = +(9 / 5 * C0 + 32).toFixed(2);
    return { q: `Use ${m('F = \\frac{9}{5}C + 32')} to convert ${C0}°C to Fahrenheit.`, a: m(`${F}^{\\circ}\\text{F}`), s: [D(`F = \\frac{9}{5}(${C0}) + 32`), D(`= ${F}`)], c: num(F) }; },
  r => { const d = r.i(100, 600), t = r.i(2, 6);
    return { q: `Rearrange ${m('d = st')} to solve for ${m('t')}, then find the time to travel ${d} km at ${d / t} km/h.`, a: m(`t = \\frac{d}{s};\\ ${t}\\text{ h}`), s: [D('t = \\frac{d}{s}'), D(`= \\frac{${d}}{${d / t}}`), D(`= ${t}`)], c: num(t) }; });
add('6.A', 'm',
  r => { const A0 = r.pick([400, 800, 1600]), hl = r.pick([2, 5, 8]), k = r.i(2, 4), t = hl * k;
    return { q: `A radioactive sample of ${A0} mg has a half-life of ${hl} days. Solve an exponential equation to find when ${A0 / 2 ** k} mg remains.`, a: m(`${t}\\text{ days}`), s: [D(`${A0 / 2 ** k} = ${A0}\\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`), D(`\\frac{1}{${2 ** k}} = \\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`), D(`\\left(\\frac{1}{2}\\right)^{${k}} = \\left(\\frac{1}{2}\\right)^{\\frac{t}{${hl}}}`), D(`t = ${t}`)], c: num(t) }; },
  r => { const P0 = r.pick([2000, 5000]), g = r.pick([4, 5, 6]), t = r.i(3, 10), A = P0 * (1 + g / 100) ** t;
    return { q: `${moneyT(P0)} is invested at ${g}% per year, compounded annually. Use ${m(`A = ${P0}(${1 + g / 100})^{t}`)} to find the value after ${t} years.`, a: m(money(A)), s: [D(`A = ${P0}(${1 + g / 100})^{${t}}`), D(`\\approx ${money(A)}`)], c: $n(A) }; });
add('6.A', 'h',
  r => { const V = r.pick([500, 750, 1000]), h = r.pick([8, 10, 12]), rr = Math.sqrt(V / (Math.PI * h));
    return { q: `A cylindrical vase must hold ${V} cm³ and be ${h} cm tall. Rearrange ${m('V = \\pi r^{2}h')} to solve for ${m('r')}, then find the radius. Round to one decimal place.${SH.cyl('r', h + ' cm')}`, a: m(`r = \\sqrt{\\frac{V}{\\pi h}} \\approx ${r1(rr)}\\text{ cm}`), s: [D('r = \\sqrt{\\frac{V}{\\pi h}}'), D(`= \\sqrt{\\frac{${V}}{${h}\\pi}}`), D(`\\approx ${r1(rr)}\\text{ cm}`)], c: num(rr, 0.06) }; },
  r => { const P0 = r.pick([3000, 5000, 8000]), g = r.pick([3, 4, 5]), t = Math.log(3) / Math.log(1 + g / 100);
    return { q: `${DESMOS}A city of ${P0} grows by ${g}% per year. How long until it triples? Round to one decimal place.`, a: m(`\\approx ${r1(t)}\\text{ years}`), s: [D(`${3 * P0} = ${P0}(${1 + g / 100})^{t}`), `Graph both sides in Desmos and find the intersection:`, D(`t \\approx ${r1(t)}`)], c: num(t, 0.06) }; });
add('7.A', 'e',
  r => { const P0 = r.pick([1000, 2000, 5000]), rt = r.pick([4, 5, 6]), y = r.i(3, 10), S = P0 * (1 + rt / 100 * y), Cc = P0 * (1 + rt / 100) ** y;
    return { q: `Compare ${moneyT(P0)} invested for ${y} years at ${rt}% simple interest with ${rt}% compounded annually. How much more does compound interest earn?`, a: m(money(Cc - S)), s: [D(`A_{s} = ${P0}(1 + ${rt / 100} \\times ${y})`), D(`= ${money(S)}`), D(`A_{c} = ${P0}(${1 + rt / 100})^{${y}}`), D(`\\approx ${money(Cc)}`), D(`\\approx ${money(Cc - S)}`)], c: $n(Cc - S) }; },
  r => { const inc = r.i(25, 50) * 100, rent = r.i(8, 16) * 100, p = rent / inc * 100;
    return { q: `Monthly take-home pay is ${moneyT(inc)} and rent is ${moneyT(rent)}. What percent of income goes to rent, and how much is left?`, a: m(`${r1(p)}\\%,\\ ${money(inc - rent)}`), s: [D(`\\frac{${rent}}{${inc}} \\times 100 \\approx ${r1(p)}\\%`), D(`${inc} - ${rent} = ${money(inc - rent)}`)], c: nv(['Percent', 'Left ($)'], [p, inc - rent], 0.06) }; });
add('7.A', 'm',
  r => { const R = r.pick([100, 150, 200]), rate = r.pick([4, 5, 6]), y = r.pick([20, 25, 30]), i = rate / 1200, n = 12 * y, A = FVf(R, i, n);
    return { q: `${moneyT(R)} is deposited at the end of every month for ${y} years at ${rate}% per year, compounded monthly. Find the future value and the interest earned. Use ${m('FV = \\frac{R[(1 + i)^{n} - 1]}{i}')}.`, a: m(`${money(A)},\\ ${money(A - R * n)}`), s: [D(`i = ${i6(i)},\\ n = ${n}`), D(`FV = \\frac{${R}[(1 + ${i6(i)})^{${n}} - 1]}{${i6(i)}}`), D(`\\approx ${money(A)}`), D(`I \\approx ${r2(A)} - ${R * n}`), D(`\\approx ${money(A - R * n)}`)], c: $ns(['FV ($)', 'Interest ($)'], [A, A - R * n]) }; },
  r => { const P0 = r.i(20, 40) * 1000, down = r.pick([2000, 3000, 5000]), rate = r.pick([4.8, 6, 7.2]), y = r.pick([4, 5]), i = rate / 1200, n = 12 * y, PV = P0 * 1.13 - down, R = PV * i / (1 - (1 + i) ** -n);
    return { q: `A car costs ${moneyT(P0)} plus 13% HST. With ${moneyT(down)} down, the rest is financed at ${rate}% per year, compounded monthly, for ${y} years. Find the monthly payment using ${m('R = \\frac{PV \\times i}{1 - (1 + i)^{-n}}')}.`, a: m(money(R)), s: [D(`PV = ${P0}(1.13) - ${down}`), D(`= ${money(PV)}`), D(`R = \\frac{${r2(PV)}(${i6(i)})}{1 - (1 + ${i6(i)})^{-${n}}}`), D(`\\approx ${money(R)}`)], c: $n(R) }; });
add('7.A', 'h',
  r => { const PV = r.i(30, 60) * 10000, rate = r.pick([4.8, 6]), i = rate / 1200, R25 = PV * i / (1 - (1 + i) ** -300), R20 = PV * i / (1 - (1 + i) ** -240), save = R25 * 300 - R20 * 240;
    return { q: `A ${moneyT(PV)} mortgage is at ${rate}% per year, compounded monthly. Compare monthly payments for a 25-year and a 20-year amortization. How much total interest is saved with 20 years?`, a: m(`${money(R25)},\\ ${money(R20)};\\ \\text{saves } ${money(save)}`), s: [D(`R_{25} = \\frac{${PV}(${i6(i)})}{1 - (1 + ${i6(i)})^{-300}}`), D(`\\approx ${money(R25)}`), D(`R_{20} = \\frac{${PV}(${i6(i)})}{1 - (1 + ${i6(i)})^{-240}}`), D(`\\approx ${money(R20)}`), D(`300(${r2(R25)}) - 240(${r2(R20)}) \\approx ${money(save)}`)], c: nv(['25-yr payment ($)', '20-yr payment ($)', 'Interest saved ($)'], [R25, R20, save], 2) }; },
  r => { const lease = r.pick([399, 449, 499]), down = 2000, loanR = r.pick([550, 600, 650]), resale = r.pick([12000, 15000, 18000]), y = 4, L = down + lease * 48, Bc = down + loanR * 48 - resale;
    return { q: `Option 1: lease a car for 4 years at ${moneyT(lease)}/month with ${moneyT(down)} down, then return it. Option 2: buy it with ${moneyT(down)} down and payments of ${moneyT(loanR)}/month for 4 years, then sell it for ${moneyT(resale)}. Which costs less overall, and by how much?`, a: `${L < Bc ? 'Leasing' : 'Buying'}, by ${moneyT(Math.abs(L - Bc))}`, s: [D(`\\text{lease} = ${down} + ${lease}(48)`), D(`= ${money(L)}`), D(`\\text{buy} = ${down} + ${loanR}(48) - ${resale}`), D(`= ${money(Bc)}`)], c: $ns(['Lease cost ($)', 'Buy cost ($)'], [L, Bc]) }; });
})();
