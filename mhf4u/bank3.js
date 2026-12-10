/* Unit 3: Rational Functions and Equations */
(function () {
'use strict';
const M = (typeof window !== 'undefined' ? window : globalThis).MHF4U, H = M.H;
const { Q, q, T, P, m, D, coefTeX, evalC, mulC, mc, num, nums, set, W, DESMOS, rootFactor, fromRoots, dec2, chartHTML, chartSolution, fracOf, ivTeX, ivOnly } = H;
const lin = (b, c) => `${b === 1 ? '' : b === -1 ? '-' : b}x` + (c === 0 ? '' : ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}`);
const cfx = n => (n === 1 ? '' : n === -1 ? '-' : n); // bx + c
const fr = (n, d) => `\\frac{${n}}{${d}}`;
const allBut = vs => { const s = vs.slice().sort((a, b) => Q.of(a).v - Q.of(b).v); const iv = []; let lo = null; for (const v of s) { iv.push([lo, v, 0, 0]); lo = v; } iv.push([lo, null, 0, 0]); return ivTeX(iv); };
const rangeBut = v => 'y \\in ' + ivTeX([[null, v, 0, 0], [v, null, 0, 0]]).replace('x \\in ', '');
const INFS = ['\\infty', '-\\infty'];
const pmInf = s => (s > 0 ? '\\infty' : '-\\infty');
const arocLines = (f, ftex, x1, x2, unit = '') => { const y1 = f(x1), y2 = f(x2), R = y2.sub(y1).div(q(x2).sub(x1));
  return { R, s: [D(ftex(x1)), D(`= ${y1.tex()}`), D(ftex(x2)), D(`= ${y2.tex()}`), D(`\\text{AROC} = \\frac{${y2.tex()} - ${y1.ptex()}}{${T(x2)} - ${P(x1)}}`), D(`= ${R.tex()}${unit}`)] }; };
function irocLines(fv, name, a, exact, unit = '') { const x2 = a + 0.001, y1 = fv(a), y2 = fv(x2), est = (y2 - y1) / 0.001;
  return [D(`x_1 = ${a}`), D(`x_2 = ${+x2.toFixed(3)}`), D(`${name}(${a}) = ${+y1.toFixed(6)}`), D(`${name}(${+x2.toFixed(3)}) = ${+y2.toFixed(6)}`), D(`\\text{IROC} \\approx \\frac{${+y2.toFixed(6)} - ${y1 < 0 ? '(' + +y1.toFixed(6) + ')' : +y1.toFixed(6)}}{0.001}`), D(`\\approx ${dec2(est)}${unit}`)]; }

const U = {};
/* 3.1 Reciprocal of a Linear Function */
U['3.1'] = {
  e: [
    r => { const a = r.nz(-6, 6), b = r.pick([1, 1, 2, 3]), c = r.nz(-9, 9), va = q(c, b); const f = `f(x) = \\frac{${a}}{${lin(b, -c)}}`;
      return { q: `For ${m(f)}, state the equations of the vertical and horizontal asymptotes, the domain and the range.`, a: `VA ${m('x = ' + va.tex())}; HA ${m('y = 0')}; domain ${m(allBut([va]))}; range ${m(rangeBut(0))}`,
        s: [D(`${lin(b, -c)} = 0`), D(`x = ${va.tex()}`), `Vertical asymptote: ${m('x = ' + va.tex())}. The numerator is a constant, so the horizontal asymptote is ${m('y = 0')}.`, `Domain: ${m(allBut([va]))}`, `Range: ${m(rangeBut(0))}`],
        c: nums(['Vertical asymptote: x =', 'Horizontal asymptote: y ='], [va, 0]) }; },
    r => { const a = r.nz(-8, 8), b = r.pick([1, 2, 3]), c = r.nz(-9, 9), yi = q(a, -c);
      return { q: `Determine the x- and y-intercepts of ${m(`f(x) = \\frac{${a}}{${lin(b, -c)}}`)}, if they exist.`, a: `No x-intercept; y-intercept ${m(yi.tex())}`,
        s: [`The numerator is never 0, so there is no x-intercept.`, D(`f(0) = \\frac{${a}}{${-c}}`), D(`= ${yi.tex()}`)], c: num(yi) }; }
  ],
  m: [
    r => { const a = r.nz(-6, 6), b = r.pick([1, 2, -1]), c = r.nz(-8, 8), va = q(c, b), side = r.pick([1, -1]);
      const sg = Math.sign(a) * Math.sign(b) * side; const right = pmInf(sg);
      return { q: `For ${m(`f(x) = \\frac{${a}}{${lin(b, -c)}}`)}, describe the behaviour as ${m(`x \\to \\left(${va.tex()}\\right)^{${side > 0 ? '+' : '-'}}`)}.`, a: m(`f(x) \\to ${right}`),
        s: [`Use a value of ${m('x')} just ${side > 0 ? 'to the right' : 'to the left'} of ${m(va.tex())}, for example ${m('x = ' + dec2(va.v + side * 0.01))}:`, D(`f(${dec2(va.v + side * 0.01)}) = ${dec2(a / (b * (va.v + side * 0.01) - c))}`), `The denominator is ${b * side > 0 ? 'a small positive' : 'a small negative'} number, so ${m(`f(x) \\to ${right}`)}.`],
        c: mc(r, `f(x) \\to ${right}`, ['f(x) \\to \\infty', 'f(x) \\to -\\infty', 'f(x) \\to 0']) }; },
    r => { const a = r.nz(-6, 6), b = r.pick([1, 2, 3]), c = r.nz(-9, 9), va = q(c, b); const right = allBut([va]);
      return { q: `State the domain of ${m(`f(x) = \\frac{${a}}{${lin(b, -c)}}`)} in interval notation.`, a: m(right), s: [`The function is undefined when ${m(`${lin(b, -c)} = 0`)}, that is at ${m('x = ' + va.tex())}.`, D(right)], c: mc(r, right, [allBut([va.neg()]), 'x \\in (-\\infty, \\infty)', allBut([0])]) }; }
  ],
  h: [
    r => { const a = r.nz(-8, 8), c = r.nz(-6, 6); let x1 = c + r.pick([1, 2, -3, -2]), x2 = x1 + r.pick([1, 2]); if ((x1 - c) * (x2 - c) <= 0) return null;
      const f = x => q(a, x - c), A = arocLines(f, x => `f(${x}) = \\frac{${a}}{${x} ${c > 0 ? '-' : '+'} ${Math.abs(c)}}`, x1, x2);
      return { q: `Determine the average rate of change of ${m(`f(x) = \\frac{${a}}{${lin(1, -c)}}`)} from ${m('x = ' + x1)} to ${m('x = ' + x2)}.`, a: m('\\text{AROC} = ' + A.R.tex()), s: A.s, c: num(A.R) }; },
    r => { const a = r.nz(-8, 8), k = r.nz(-6, 6), x0 = k + r.nz(-4, 4), y0 = q(a, x0 - k);
      return { q: `The function ${m(`f(x) = \\frac{${a}}{x - k}`)} passes through ${m(`(${x0}, ${y0.tex()})`)}. Determine ${m('k')} and state the vertical asymptote.`, a: `${m('k = ' + k)}; VA ${m('x = ' + k)}`,
        s: [D(`${y0.tex()} = \\frac{${a}}{${x0} - k}`), D(`${x0} - k = ${q(a).div(y0).tex()}`), D(`k = ${k}`), `The vertical asymptote is ${m('x = ' + k)}.`], c: num(k) }; }
  ]
};

/* 3.3 Rational Functions and their Essential Characteristics */
U['3.3'] = {
  e: [
    r => { const [a, b, c] = r.distinct(3, -6, 6); const N = fromRoots([a, b]), Dn = fromRoots([a, c]);
      return { q: `State the domain of ${m(`f(x) = \\frac{${coefTeX(N)}}{${coefTeX(Dn)}}`)}.`, a: m(allBut([a, c])), s: ['Factor the denominator:', D(`${coefTeX(Dn)} = ${rootFactor(a)}${rootFactor(c)}`), `The function is undefined at ${m(`x = ${Math.min(a, c)}`)} and ${m(`x = ${Math.max(a, c)}`)}.`, D(allBut([a, c]))], c: set('Values of x that are NOT allowed', [a, c]) }; }
  ],
  m: [
    r => { const [a, b, c] = r.distinct(3, -6, 6); const N = fromRoots([a, b]), Dn = fromRoots([a, c]), hy = q(a - b, a - c);
      return { q: `Determine the coordinates of the hole in the graph of ${m(`f(x) = \\frac{${coefTeX(N)}}{${coefTeX(Dn)}}`)}.`, a: m(`(${a}, ${hy.tex()})`),
        s: [D(`f(x) = \\frac{${rootFactor(a)}${rootFactor(b)}}{${rootFactor(a)}${rootFactor(c)}}`), `The common factor ${m(rootFactor(a))} cancels, so there is a hole at ${m('x = ' + a)}.`, D(`y = \\frac{${a} ${b > 0 ? '-' : '+'} ${Math.abs(b)}}{${a} ${c > 0 ? '-' : '+'} ${Math.abs(c)}}`), D(`= ${hy.tex()}`), `Hole: ${m(`(${a}, ${hy.tex()})`)}`], c: nums(['Hole x', 'Hole y'], [a, hy]) }; },
    r => { const [a, b, c] = r.distinct(3, -6, 6, [0]); const N = fromRoots([a, b]), Dn = fromRoots([a, c]); const yi = q(b, c);
      return { q: `For ${m(`f(x) = \\frac{${coefTeX(N)}}{${coefTeX(Dn)}}`)}, state the vertical asymptote, the horizontal asymptote and the x-intercept.`, a: `VA ${m('x = ' + c)}; HA ${m('y = 1')}; x-intercept ${m(b)}; hole at ${m('x = ' + a)}`,
        s: [D(`f(x) = \\frac{${rootFactor(a)}${rootFactor(b)}}{${rootFactor(a)}${rootFactor(c)}}`), D(`= \\frac{${rootFactor(b).slice(1, -1)}}{${rootFactor(c).slice(1, -1)}},\\ x \\ne ${a}`), `VA: ${m('x = ' + c)}. The degrees are equal and the leading coefficients are 1, so HA: ${m('y = 1')}. x-intercept: ${m(b)}.`],
        c: nums(['Vertical asymptote: x =', 'Horizontal asymptote: y =', 'x-intercept'], [c, 1, b]) }; }
  ],
  h: [
    r => { const p = r.nz(-6, 6), [u, v] = r.distinct(2, -5, 5, [-p]); const Dn = fromRoots([u, v]); if (u * v === 0) return null; const yi = q(p, u * v);
      return { q: `For ${m(`f(x) = \\frac{x ${p > 0 ? '+' : '-'} ${Math.abs(p)}}{${coefTeX(Dn)}}`)}, determine the intercepts and the equations of the asymptotes.`, a: `x-intercept ${m(-p)}; y-intercept ${m(yi.tex())}; VAs ${m(`x = ${Math.min(u, v)},\\ x = ${Math.max(u, v)}`)}; HA ${m('y = 0')}`,
        s: [D(`f(x) = \\frac{x ${p > 0 ? '+' : '-'} ${Math.abs(p)}}{${rootFactor(u)}${rootFactor(v)}}`), `x-intercept: ${m(`x = ${-p}`)}`, D(`f(0) = \\frac{${p}}{${u * v}}`), D(`= ${yi.tex()}`), `VAs: ${m(`x = ${u}`)} and ${m(`x = ${v}`)}. The degree of the numerator is less than the denominator, so HA: ${m('y = 0')}.`],
        c: nums(['x-intercept', 'y-intercept'], [-p, yi]) }; },
    r => { const a = r.nz(-7, 7), k = r.nz(1, 4);
      return { q: `Describe the graph of ${m(`f(x) = \\frac{${k === 1 ? '' : k}x^{2} - ${k * a * a}}{x ${a > 0 ? '-' : '+'} ${Math.abs(a)}}`)}. Where is the hole?`, a: `The line ${m(`y = ${k === 1 ? '' : k}x ${a > 0 ? '+' : '-'} ${Math.abs(k * a)}`)} with a hole at ${m(`(${a}, ${2 * k * a})`)}`,
        s: [D(`f(x) = \\frac{${k === 1 ? '' : k}(x - ${Math.abs(a)})(x + ${Math.abs(a)})}{x ${a > 0 ? '-' : '+'} ${Math.abs(a)}}`), D(`= ${k === 1 ? '' : k}(x ${a > 0 ? '+' : '-'} ${Math.abs(a)}),\\ x \\ne ${a}`), D(`y = ${k === 1 ? '' : k}(${a} ${a > 0 ? '+' : '-'} ${Math.abs(a)})`), D(`= ${2 * k * a}`), `Hole: ${m(`(${a}, ${2 * k * a})`)}`], c: nums(['Hole x', 'Hole y'], [a, 2 * k * a]) }; }
  ]
};

/* 3.4 Reciprocal of a Quadratic Function */
U['3.4'] = {
  e: [
    r => { const [a, b] = r.distinct(2, -6, 6), k = r.nz(-5, 5);
      return { q: `State the equations of the asymptotes of ${m(`f(x) = \\frac{${k}}{${coefTeX(fromRoots([a, b]))}}`)}.`, a: `VAs ${m(`x = ${Math.min(a, b)}`)} and ${m(`x = ${Math.max(a, b)}`)}; HA ${m('y = 0')}`,
        s: ['Factor the denominator:', D(`${coefTeX(fromRoots([a, b]))} = ${rootFactor(a)}${rootFactor(b)}`), `VAs: ${m(`x = ${a}`)} and ${m(`x = ${b}`)}. HA: ${m('y = 0')}.`], c: set('Vertical asymptotes (x-values)', [a, b]) }; }
  ],
  m: [
    r => { const a = r.i(-6, 2), b = a + 2 * r.i(1, 3), k = r.nz(-6, 6), mx = (a + b) / 2, y = q(k, (mx - a) * (mx - b));
      return { q: `Determine the ${k > 0 ? 'local maximum' : 'local minimum'} point of ${m(`f(x) = \\frac{${k}}{${rootFactor(a)}${rootFactor(b)}}`)}.`, a: m(`(${mx}, ${y.tex()})`),
        s: [`The turning point is halfway between the asymptotes ${m(`x = ${a}`)} and ${m(`x = ${b}`)}:`, D(`x = \\frac{${a} + ${P(b)}}{2}`), D(`x = ${mx}`), D(`f(${mx}) = \\frac{${k}}{(${mx - a})(${mx - b})}`), D(`= ${y.tex()}`)], c: nums(['x', 'y'], [mx, y]) }; },
    r => { const [a, b] = r.distinct(2, -5, 5).sort((x, y) => x - y), k = r.nz(-5, 5), at = r.pick([a, b]), side = r.pick([1, -1]); const t = at + side * 0.001; const sg = Math.sign(k / ((t - a) * (t - b)));
      return { q: `For ${m(`f(x) = \\frac{${k}}{${rootFactor(a)}${rootFactor(b)}}`)}, describe the behaviour as ${m(`x \\to ${at}^{${side > 0 ? '+' : '-'}}`)}.`, a: m(`f(x) \\to ${pmInf(sg)}`),
        s: [`Try ${m(`x = ${+t.toFixed(3)}`)}: the denominator is ${m(`(${+(t - a).toFixed(3)})(${+(t - b).toFixed(3)})`)}, a small ${(t - a) * (t - b) > 0 ? 'positive' : 'negative'} number.`, `So ${m(`f(x) \\to ${pmInf(sg)}`)}.`], c: mc(r, `f(x) \\to ${pmInf(sg)}`, ['f(x) \\to \\infty', 'f(x) \\to -\\infty', 'f(x) \\to 0']) }; }
  ],
  h: [
    r => { const k = r.nz(-8, 8), p = r.nz(-4, 4), c = r.i(1, 6); const den = [1, -2 * p, p * p + c], y = q(k, c);
      return { q: `For ${m(`f(x) = \\frac{${k}}{${coefTeX(den)}}`)}, explain why there are no vertical asymptotes, and find the ${k > 0 ? 'maximum' : 'minimum'} point.`, a: `The denominator is never zero; ${k > 0 ? 'maximum' : 'minimum'} at ${m(`(${p}, ${y.tex()})`)}`,
        s: [D(`${coefTeX(den)} = (x ${p > 0 ? '-' : '+'} ${Math.abs(p)})^{2} + ${c}`), `This is always at least ${m(c)}, so it is never zero: no vertical asymptotes.`, `The denominator is smallest at ${m('x = ' + p)}, so the turning point is there:`, D(`f(${p}) = \\frac{${k}}{${c}}`), D(`= ${y.tex()}`)], c: nums(['x', 'y'], [p, y]) }; }
  ]
};

/* 3.5 Rational Functions (Linear over Linear) */
const ll = r => { let a, b, c, d; do { a = r.nz(-6, 6); b = r.nz(-9, 9); c = r.pick([1, 2, 3, -1]); d = r.nz(-9, 9); } while (a * d - b * c === 0); return { a, b, c, d, tex: `\\frac{${lin(a, b)}}{${lin(c, d)}}` }; };
U['3.5'] = {
  e: [
    r => { const F = ll(r), va = q(-F.d, F.c); return { q: `Determine the equation of the vertical asymptote of ${m('y = ' + F.tex)} and state the domain.`, a: `${m('x = ' + va.tex())}; domain ${m(allBut([va]))}`, s: [D(`${lin(F.c, F.d)} = 0`), D(`x = ${va.tex()}`), `Domain: ${m(allBut([va]))}`], c: num(va) }; },
    r => { const F = ll(r), ha = q(F.a, F.c); return { q: `Determine the equation of the horizontal asymptote of ${m('y = ' + F.tex)} and state the range.`, a: `${m('y = ' + ha.tex())}; range ${m(rangeBut(ha))}`, s: [`The horizontal asymptote is the ratio of the leading coefficients:`, D(`y = \\frac{${F.a}}{${F.c}}`), D(`y = ${ha.tex()}`), `Range: ${m(rangeBut(ha))}`], c: num(ha) }; }
  ],
  m: [
    r => { const F = ll(r), xi = q(-F.b, F.a), yi = q(F.b, F.d);
      return { q: `Determine the intercepts of ${m('y = ' + F.tex)}.`, a: `x-intercept ${m(xi.tex())}; y-intercept ${m(yi.tex())}`, s: ['x-intercept: set the numerator equal to zero.', D(`${lin(F.a, F.b)} = 0`), D(`x = ${xi.tex()}`), 'y-intercept: let ' + m('x = 0') + '.', D(`y = \\frac{${F.b}}{${F.d}}`), D(`= ${yi.tex()}`)], c: nums(['x-intercept', 'y-intercept'], [xi, yi]) }; },
    r => { const F = ll(r), va = q(-F.d, F.c), ha = q(F.a, F.c); const right = rangeBut(ha);
      return { q: `State the range of ${m('y = ' + F.tex)}.`, a: m(right), s: [`HA: ${m('y = ' + ha.tex())}. The graph never reaches the horizontal asymptote.`, D(right)], c: mc(r, right, [rangeBut(va), 'y \\in (-\\infty, \\infty)', rangeBut(ha.neg())]) }; }
  ],
  h: [
    r => { const c = r.pick([1, 2, 3]), ha = r.nz(-4, 4), va = r.nz(-5, 5), b = r.nz(-9, 9); const a = ha * c, d = -va * c; if (a * d - b * c === 0) return null;
      return { q: `The function ${m(`y = \\frac{ax ${b > 0 ? '+' : '-'} ${Math.abs(b)}}{${c === 1 ? '' : c}x + d}`)} has a vertical asymptote at ${m('x = ' + va)} and a horizontal asymptote at ${m('y = ' + ha)}. Determine ${m('a')} and ${m('d')}.`, a: m(`a = ${a},\\ d = ${d}`),
        s: [`HA: ${m(`\\frac{a}{${c}} = ${ha}`)}`, D(`a = ${a}`), `VA: the denominator is zero at ${m('x = ' + va)}.`, D(`${c === 1 ? '' : c}(${va}) + d = 0`), D(`d = ${d}`)], c: nums(['a', 'd'], [a, d]) }; },
    r => { const F = ll(r), va = q(-F.d, F.c), side = r.pick([1, -1]), t = va.v + side * 0.001, v = (F.a * t + F.b) / (F.c * t + F.d); const right = `y \\to ${pmInf(Math.sign(v))}`;
      return { q: `For ${m('y = ' + F.tex)}, describe the behaviour as ${m(`x \\to \\left(${va.tex()}\\right)^{${side > 0 ? '+' : '-'}}`)}.`, a: m(right), s: [`Try a value just ${side > 0 ? 'right' : 'left'} of the asymptote, ${m(`x = ${dec2(t * 1000) / 1000 || +t.toFixed(3)}`)}:`, D(`y \\approx ${Math.round(v)}`), D(right)], c: mc(r, right, ['y \\to \\infty', 'y \\to -\\infty', `y \\to ${q(F.a, F.c).tex()}`]) }; }
  ]
};

/* 3.6 Solving Rational Equations */
U['3.6'] = {
  e: [
    r => { const c = r.nz(-4, 4), xv = r.nz(-6, 6), b = r.nz(-6, 6); if (xv + b === 0) return null; const a = c * (xv + b);
      return { q: `Solve ${m(`\\frac{${a}}{x ${b > 0 ? '+' : '-'} ${Math.abs(b)}} = ${c}`)}.`, a: m(`x = ${xv}`), s: [`Restriction: ${m(`x \\ne ${-b}`)}`, D(`${a} = ${c}(x ${b > 0 ? '+' : '-'} ${Math.abs(b)})`), D(`${a} = ${c}x ${c * b > 0 ? '+' : '-'} ${Math.abs(c * b)}`), D(`${c}x = ${a - c * b}`), D(`x = ${xv}`)], c: num(xv) }; }
  ],
  m: [
    r => { let a, b, c, d; do { a = r.nz(-6, 6); c = r.nz(-6, 6); b = r.nz(-6, 6); d = r.nz(-6, 6); } while (a === c || b === d); const X = q(c * b - a * d, a - c); if (X.v === -b || X.v === -d) return null;
      return { q: `Solve ${m(`\\frac{${a}}{x ${b > 0 ? '+' : '-'} ${Math.abs(b)}} = \\frac{${c}}{x ${d > 0 ? '+' : '-'} ${Math.abs(d)}}`)}.`, a: m('x = ' + X.tex()),
        s: [`Restrictions: ${m(`x \\ne ${-b},\\ x \\ne ${-d}`)}`, D(`${a}(x ${d > 0 ? '+' : '-'} ${Math.abs(d)}) = ${c}(x ${b > 0 ? '+' : '-'} ${Math.abs(b)})`), D(`${a}x ${a * d < 0 ? '-' : '+'} ${Math.abs(a * d)} = ${c}x ${c * b < 0 ? '-' : '+'} ${Math.abs(c * b)}`), D(`${a - c}x = ${c * b - a * d}`), D(`x = ${X.tex()}`)], c: num(X) }; },
    r => { const [p, s] = r.distinct(2, -6, 6, [0]); const S = p + s, K = p * s; if (S === 0) return null;
      return { q: `Solve ${m(`x ${K > 0 ? '+' : '-'} \\frac{${Math.abs(K)}}{x} = ${S}`)}.`, a: m(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`),
        s: [`Restriction: ${m('x \\ne 0')}. Multiply both sides by ${m('x')}:`, D(`x^{2} ${K > 0 ? '+' : '-'} ${Math.abs(K)} = ${cfx(S)}x`), D(`x^{2} ${S > 0 ? '-' : '+'} ${Math.abs(S) === 1 ? '' : Math.abs(S)}x ${K > 0 ? '+' : '-'} ${Math.abs(K)} = 0`), D(`${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`)], c: set('Solutions', [p, s]) }; }
  ],
  h: [
    r => { const a = r.nz(1, 6), b = r.nz(-6, 6), X = r.nz(-6, 6); if (Math.abs(X) === 1 || a + b === 0) return null; const c = X * (a + b) + a - b;
      return { q: `Solve ${m(`\\frac{${a}}{x - 1} ${b > 0 ? '+' : '-'} \\frac{${Math.abs(b)}}{x + 1} = \\frac{${c}}{x^{2} - 1}`)}.`, a: m('x = ' + X),
        s: [`Restrictions: ${m('x \\ne 1,\\ x \\ne -1')}. Multiply both sides by ${m('(x - 1)(x + 1)')}:`, D(`${a}(x + 1) ${b > 0 ? '+' : '-'} ${Math.abs(b)}(x - 1) = ${c}`), D(`${cfx(a + b)}x${a - b === 0 ? '' : ` ${a - b < 0 ? '-' : '+'} ${Math.abs(a - b)}`} = ${c}`), D(`${cfx(a + b)}x = ${c - a + b}`), D(`x = ${X}`), `${m('x = ' + X)} is not a restriction, so it is the solution.`], c: num(X) }; },
    r => { const [p, s] = r.distinct(2, -6, 6), [u, v] = [r.i(-3, 3), r.i(2, 9)]; const N = fromRoots([p, s]), Dn = [1, u, v]; if (u * u - 4 * v >= 0) return null;
      return { q: `Determine the x-intercepts of ${m(`y = \\frac{${coefTeX(N)}}{${coefTeX(Dn)}}`)}.`, a: m(`x = ${Math.min(p, s)} \\text{ and } x = ${Math.max(p, s)}`), s: ['The x-intercepts are where the numerator is zero (the denominator is never zero here).', D(`${coefTeX(N)} = 0`), D(`${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`)], c: set('x-intercepts', [p, s]) }; }
  ]
};

/* 3.7 Solving Rational Inequalities */
function rIneq(r, numF, denF, rel) { // factors {tex, f, root}
  numF = numF.slice().sort((u, v) => u.root - v.root);
  const all = [...numF, ...denF], cuts = all.map(f => f.root).sort((a, b) => a - b);
  const C = chartHTML(all, cuts); const want = rel === '>' || rel === '\\ge' ? 1 : -1, closed = rel === '\\ge' || rel === '\\le';
  const right = ivTeX(chartSolution(C.rows, want, closed, denF.map(f => f.root)));
  const wr = [ivTeX(chartSolution(C.rows, -want, closed, denF.map(f => f.root))), ivTeX(chartSolution(C.rows, want, !closed, denF.map(f => f.root))), ivTeX(chartSolution(C.rows, want, closed, []))];
  return { C, right, wr, want, closed };
}
const LF = (b, c) => ({ tex: lin(b, c), f: x => b * x + c, root: -c / b });
U['3.7'] = {
  e: [
    r => { const a = r.nz(-6, 6), b = r.nz(-6, 6), rel = r.pick(['>', '<']); const R = rIneq(r, [], [LF(1, -b)], rel); const C = R.C;
      // constant numerator: multiply sign of a
      const rows = C.rows.map(rw => ({ ...rw, prod: rw.prod * Math.sign(a) })); const right = ivTeX(chartSolution(rows, R.want, false, [b]));
      return { q: `Solve ${m(`\\frac{${a}}{x ${b > 0 ? '-' : '+'} ${Math.abs(b)}} ${rel} 0`)}.`, a: m(right), s: [`The numerator ${m(a)} is ${a > 0 ? 'positive' : 'negative'}, so the sign depends on ${m(lin(1, -b))}.`, `${m(`x \\ne ${b}`)}`, D(right)], c: mc(r, right, [ivTeX(chartSolution(rows, -R.want, false, [b])), allBut([b]), ivTeX([[b, null, 1, 0]])]) }; }
  ],
  m: [
    r => { const [a, b] = r.distinct(2, -6, 6), rel = r.pick(['>', '<', '\\ge', '\\le']); const R = rIneq(r, [LF(1, -a)], [LF(1, -b)], rel);
      return { q: `Solve ${m(`\\frac{${lin(1, -a)}}{${lin(1, -b)}} ${rel} 0`)} using an interval chart.`, a: m(R.right), s: [`Zero of the numerator: ${m(a)}. Restriction: ${m(`x \\ne ${b}`)}.`, R.C.html, D(R.right)], c: mc(r, R.right, R.wr) }; },
    r => { const [a, b, c] = r.distinct(3, -6, 6), rel = r.pick(['>', '<', '\\ge', '\\le']); const R = rIneq(r, [LF(1, -a), LF(1, -b)], [LF(1, -c)], rel);
      return { q: `Solve ${m(`\\frac{${rootFactor(a)}${rootFactor(b)}}{${lin(1, -c)}} ${rel} 0`)} using an interval chart.`, a: m(R.right), s: [`Zeros: ${m(`${a},\\ ${b}`)}. Restriction: ${m(`x \\ne ${c}`)}.`, R.C.html, D(R.right)], c: mc(r, R.right, R.wr) }; }
  ],
  h: [
    r => { const a = r.nz(-9, 9), b = r.nz(-5, 5), c = r.nz(-3, 3), rel = r.pick(['<', '>']); const nb = -c, nc = a + c * b; // (a - c(x - b))/(x - b) = (-cx + a + cb)/(x - b)
      if (nc / -nb === b) return null; const R = rIneq(r, [LF(nb, nc)], [LF(1, -b)], rel);
      return { q: `Solve ${m(`\\frac{${a}}{x ${b > 0 ? '-' : '+'} ${Math.abs(b)}} ${rel} ${c}`)}.`, a: m(R.right),
        s: ['Move everything to one side and write as a single fraction:', D(`\\frac{${a}}{x ${b > 0 ? '-' : '+'} ${Math.abs(b)}} - ${P(c)} ${rel} 0`), D(`\\frac{${a} - ${P(c)}(x ${b > 0 ? '-' : '+'} ${Math.abs(b)})}{x ${b > 0 ? '-' : '+'} ${Math.abs(b)}} ${rel} 0`), D(`\\frac{${lin(nb, nc)}}{${lin(1, -b)}} ${rel} 0`), R.C.html, D(R.right)], c: mc(r, R.right, R.wr) }; }
  ]
};

/* 3.8 Making Connections (applications) */
U['3.8'] = {
  e: [
    r => { const V0 = r.i(2, 12), P0 = r.pick([100, 200, 250, 400, 500]), k = V0 * P0, P1 = P0 * r.pick([2, 4, 5, 3]) / r.pick([1, 2]); if (P1 === P0) return null; const V1 = q(k, P1);
      return { q: `At constant temperature, the volume of a gas varies inversely with its pressure: ${m('V = \\frac{k}{P}')}. A tank holds ${V0} L at ${P0} kPa. Determine ${m('k')}, then the volume at ${P1} kPa.`, a: `${m('k = ' + k)}; ${m('V = ' + V1.tex() + '\\text{ L}')}`,
        s: [D(`${V0} = \\frac{k}{${P0}}`), D(`k = ${k}`), D(`V = \\frac{${k}}{${P1}}`), D(`= ${V1.tex()}`)], c: nums(['k', 'Volume (L)'], [k, V1]) }; }
  ],
  m: [
    r => { const I0 = r.i(2, 12), d0 = r.pick([5, 10, 20]), k = I0 * d0 * d0, d1 = r.pick([d0 / 2, d0 * 2, d0 * 5 / 2]), I1 = q(k * 4, d1 * d1 * 4);
      return { q: `The intensity of light is ${m('I = \\frac{k}{d^{2}}')}, where ${m('I')} is in lux and ${m('d')} is in metres. At ${d0} m the intensity is ${I0} lux. Determine ${m('k')} and the intensity at ${d1} m.`, a: `${m('k = ' + k)}; ${m('I = ' + I1.tex() + '\\text{ lux}')}`,
        s: [D(`${I0} = \\frac{k}{${d0}^{2}}`), D(`k = ${k}`), D(`I = \\frac{${k}}{${d1}^{2}}`), D(`= ${I1.tex()}`)], c: nums(['k', 'Intensity (lux)'], [k, I1]) }; }
  ],
  h: [
    r => { const R0 = r.pick([2, 3, 4, 6]), x = r.pick([1, 2, 3, 4, 6, 12]), Rt = q(R0 * x, x + R0);
      return { q: `A resistor of ${m('x')} ohms connected in parallel with a ${R0}-Ω resistor gives a total resistance of ${m(`R(x) = \\frac{${R0}x}{x + ${R0}}`)}. Determine ${m(`R(${x})`)} and the value that ${m('R(x)')} approaches as ${m('x')} gets very large.`, a: `${m(`R(${x}) = ${Rt.tex()}`)} Ω; it approaches ${m(R0)} Ω`,
        s: [D(`R(${x}) = \\frac{${R0}(${x})}{${x} + ${R0}}`), D(`= ${Rt.tex()}`), `The horizontal asymptote is ${m(`y = \\frac{${R0}}{1}`)}, so ${m(`R(x) \\to ${R0}`)} as ${m('x \\to \\infty')}.`], c: nums([`R(${x})`, 'Value approached'], [Rt, R0]) }; },
    r => { const F = r.pick([500, 1200, 2000, 3600]), v = r.i(2, 15), n = r.pick([50, 100, 200, 400]), C = q(F + v * n, n);
      return { q: `The average cost per item to make ${m('n')} items is ${m(`C(n) = \\frac{${F} + ${v}n}{n}`)} dollars. Determine the average cost for ${n} items, and the value the average cost approaches as ${m('n')} becomes very large.`, a: `${m('C(' + n + ') = ' + C.tex())} dollars; it approaches ${m(v)} dollars`,
        s: [D(`C(${n}) = \\frac{${F} + ${v}(${n})}{${n}}`), D(`= ${C.tex()}`), `The horizontal asymptote is ${m(`C = ${v}`)}: the fixed cost is spread over more items.`], c: nums(['Average cost', 'Value approached'], [C, v]) }; }
  ]
};

/* 3.9 Rate of Change Problems */
U['3.9'] = {
  e: [
    r => { const a = r.nz(-12, 12), b = r.nz(-5, 5); let x1 = r.i(0, 3), x2 = x1 + r.i(1, 3); if ((x1 + b) * (x2 + b) <= 0) return null; const f = x => q(a, x + b);
      const A = arocLines(f, x => `f(${x}) = \\frac{${a}}{${x} ${b > 0 ? '+' : '-'} ${Math.abs(b)}}`, x1, x2);
      return { q: `Determine the average rate of change of ${m(`f(x) = \\frac{${a}}{x ${b > 0 ? '+' : '-'} ${Math.abs(b)}}`)} from ${m('x = ' + x1)} to ${m('x = ' + x2)}.`, a: m('\\text{AROC} = ' + A.R.tex()), s: A.s, c: num(A.R) }; }
  ],
  m: [
    r => { const a = r.nz(-12, 12), b = r.nz(-5, 5), x0 = r.i(-2, 4); if (x0 + b === 0 || Math.abs(x0 + b) < 1) return null; const fv = x => a / (x + b), ex = q(-a, (x0 + b) ** 2);
      return { q: `Estimate the instantaneous rate of change of ${m(`f(x) = \\frac{${a}}{x ${b > 0 ? '+' : '-'} ${Math.abs(b)}}`)} at ${m('x = ' + x0)}.`, a: m(`\\text{IROC} \\approx ${dec2(ex.v)}`), s: [`Use a point very close to ${m('x = ' + x0)}.`, ...irocLines(fv, 'f', x0, ex)], c: num(ex, 0.05) }; }
  ],
  h: [
    r => { const c = r.pick([5, 8, 10, 12]), x1 = c + r.pick([2, 4, 5]), x2 = x1 + r.pick([2, 5]); const f = x => q(c * x, x - c), A = arocLines(f, x => `d(${x}) = \\frac{${c}(${x})}{${x} - ${c}}`, x1, x2, '');
      const fv = x => c * x / (x - c), ex = q(-c * c, (x2 - c) ** 2);
      return { q: `For a lens, the image distance in centimetres is ${m(`d(x) = \\frac{${c}x}{x - ${c}}`)}, where ${m('x')} is the object distance in centimetres. Determine the average rate of change from ${x1} cm to ${x2} cm, and estimate the instantaneous rate of change at ${x2} cm.`,
        a: `${m('\\text{AROC} = ' + A.R.tex())}; ${m('\\text{IROC} \\approx ' + dec2(ex.v))}`, s: ['AROC:', ...A.s, 'IROC:', ...irocLines(fv, 'd', x2, ex)], c: { t: 'nums', labels: ['AROC', 'IROC'], v: [A.R.v, ex.v], tol: 0.05 } }; }
  ]
};

Object.assign(M.BANK, U);
M.COURSE.units.find(u => u.id === '3').lessons = [['3.1', 'Reciprocal of a Linear Function'], ['3.3', 'Rational Functions and their Essential Characteristics'], ['3.4', 'Reciprocal of a Quadratic Function'], ['3.5', 'Rational Functions (Linear over Linear)'], ['3.6', 'Solving Rational Equations'], ['3.7', 'Solving Rational Inequalities'], ['3.8', 'Making Connections'], ['3.9', 'Rate of Change Problems']];
})();
