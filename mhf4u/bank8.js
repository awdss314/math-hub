/* Unit 8: Combinations of Functions */
(function () {
'use strict';
const M = (typeof window !== 'undefined' ? window : globalThis).MHF4U, H = M.H;
const { Q, q, T, P, m, D, coefTeX, evalC, mulC, mc, num, nums, set, W, DESMOS, dec2, rootFactor, fromRoots, polyRoots } = H;
const add = (A, B) => { const n = Math.max(A.length, B.length), a = Array(n - A.length).fill(0).concat(A), b = Array(n - B.length).fill(0).concat(B); const out = a.map((v, i) => Q.of(v).add(b[i])); while (out.length > 1 && out[0].n === 0) out.shift(); return out; };
const neg = A => A.map(v => Q.of(v).neg());
const lin = r => [r.nz(-6, 6), r.nz(-9, 9)];
const quad = r => [r.nz(-3, 3), r.i(-6, 6), r.i(-9, 9)];
const ev = (cs, x) => evalC(cs, x);
// compose polynomial f(g(x))
const compose = (F, G) => F.reduce((acc, c) => add(mulC(acc, G), [c]), [q(0)]);

const U = {};
/* 8.1 Sums and Differences of Functions */
U['8.1'] = {
  e: [
    r => { const f = lin(r), g = lin(r), k = r.nz(-5, 5), h = add(f, g), v = ev(h, k);
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m('g(x) = ' + coefTeX(g))}. Determine ${m('h(x) = f(x) + g(x)')}, then find ${m(`h(${k})`)}.`, a: `${m('h(x) = ' + coefTeX(h))}; ${m(`h(${k}) = ${v.tex()}`)}`,
        s: [D(`h(x) = (${coefTeX(f)}) + (${coefTeX(g)})`), D(`= ${coefTeX(h)}`), D(`h(${k}) = ${H.subTeX(h, k)}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const f = quad(r), g = lin(r), k = r.nz(-4, 4), h = add(f, neg(g)), v = ev(h, k);
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m('g(x) = ' + coefTeX(g))}. Determine ${m('j(x) = f(x) - g(x)')}, then find ${m(`j(${k})`)}.`, a: `${m('j(x) = ' + coefTeX(h))}; ${m(`j(${k}) = ${v.tex()}`)}`,
        s: [D(`j(x) = (${coefTeX(f)}) - (${coefTeX(g)})`), D(`= ${coefTeX(h)}`), D(`j(${k}) = ${H.subTeX(h, k)}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  h: [
    r => { const [p, s] = r.distinct(2, -6, 6); const g = [r.nz(-4, 4), r.i(-6, 6)]; const diff = fromRoots([p, s]); const f = add(diff, g); // f - g = (x - p)(x - s)
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m('g(x) = ' + coefTeX(g))}. For what values of ${m('x')} is ${m('f(x) = g(x)')}?`, a: m(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`),
        s: [D(`f(x) - g(x) = 0`), D(`${coefTeX(diff)} = 0`), D(`${rootFactor(p)}${rootFactor(s)} = 0`), D(`x = ${Math.min(p, s)} \\text{ or } x = ${Math.max(p, s)}`)], c: set('x-values', [p, s]) }; }
  ]
};

/* 8.2 Products and Quotients of Functions */
U['8.2'] = {
  e: [
    r => { const f = lin(r), g = lin(r), k = r.nz(-4, 4), a = ev(f, k), b = ev(g, k);
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m('g(x) = ' + coefTeX(g))}. Evaluate ${m(`(fg)(${k})`)}.`, a: m(a.mul(b).tex()), s: [D(`f(${k}) = ${a.tex()}`), D(`g(${k}) = ${b.tex()}`), D(`(fg)(${k}) = (${a.tex()})(${b.tex()})`), D(`= ${a.mul(b).tex()}`)], c: num(a.mul(b)) }; }
  ],
  m: [
    r => { const a = r.nz(-6, 6), b = r.i(1, 6); if (a === b || a === -b) return null;
      return { q: `Let ${m(`f(x) = x ${a > 0 ? '-' : '+'} ${Math.abs(a)}`)} and ${m(`g(x) = x^{2} - ${b * b}`)}. State the domain of ${m('y = \\frac{f(x)}{g(x)}')}.`, a: m(`x \\in (-\\infty, ${-b}) \\cup (${-b}, ${b}) \\cup (${b}, \\infty)`), s: [D(`\\frac{f(x)}{g(x)} = \\frac{x ${a > 0 ? '-' : '+'} ${Math.abs(a)}}{(x - ${b})(x + ${b})}`), `The denominator is zero at ${m(`x = \\pm ${b}`)}.`, D(`x \\in (-\\infty, ${-b}) \\cup (${-b}, ${b}) \\cup (${b}, \\infty)`)], c: set('Values NOT in the domain', [b, -b]) }; },
    r => { const a = r.nz(-6, 6);
      return { q: `Let ${m(`f(x) = x ${a > 0 ? '-' : '+'} ${Math.abs(a)}`)} and ${m(`g(x) = x^{2} - ${a * a}`)}. Simplify ${m('y = \\frac{g(x)}{f(x)}')} and give the coordinates of the hole.`, a: `${m(`y = x ${a > 0 ? '+' : '-'} ${Math.abs(a)},\\ x \\ne ${a}`)}; hole ${m(`(${a}, ${2 * a})`)}`,
        s: [D(`\\frac{g(x)}{f(x)} = \\frac{(x - ${Math.abs(a)})(x + ${Math.abs(a)})}{x ${a > 0 ? '-' : '+'} ${Math.abs(a)}}`), D(`= x ${a > 0 ? '+' : '-'} ${Math.abs(a)},\\ x \\ne ${a}`), D(`y = ${a} ${a > 0 ? '+' : '-'} ${Math.abs(a)}`), D(`= ${2 * a}`), `Hole: ${m(`(${a}, ${2 * a})`)}`], c: nums(['Hole x', 'Hole y'], [a, 2 * a]) }; }
  ],
  h: [
    r => { const f = lin(r), g = quad(r), p = mulC(f, g);
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m('g(x) = ' + coefTeX(g))}. Determine ${m('y = f(x)g(x)')} in expanded form.`, a: m('y = ' + coefTeX(p)), s: [D(`y = (${coefTeX(f)})(${coefTeX(g)})`), D(`= ${coefTeX(p)}`)], c: nums(['Coefficient of x³', 'Constant term'], [p[0], p[3]]) }; }
  ]
};

/* 8.3 Composite Functions */
U['8.3'] = {
  e: [
    r => { const f = lin(r), g = quad(r), k = r.nz(-3, 3), gv = ev(g, k), v = ev(f, gv);
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m('g(x) = ' + coefTeX(g))}. Evaluate ${m(`f(g(${k}))`)}.`, a: m(v.tex()), s: [D(`g(${k}) = ${H.subTeX(g, k)}`), D(`= ${gv.tex()}`), D(`f(${gv.tex()}) = ${H.subTeX(f, gv)}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  m: [
    r => { const f = [r.nz(-3, 3), r.i(-5, 5), r.i(-6, 6)], g = lin(r), fg = compose(f, g), gf = compose(g, f); const which = r.f() < 0.5; const right = coefTeX(which ? fg : gf);
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m('g(x) = ' + coefTeX(g))}. Determine a simplified expression for ${m(which ? 'f(g(x))' : 'g(f(x))')}.`, a: m(`${which ? 'f(g(x))' : 'g(f(x))'} = ${right}`),
        s: which ? [D(`f(g(x)) = ${coefTeX(f).replace(/x/g, `(${coefTeX(g)})`)}`), D(`= ${right}`)] : [D(`g(f(x)) = ${coefTeX(g).replace(/x/g, `(${coefTeX(f)})`)}`), D(`= ${right}`)],
        c: mc(r, right, [coefTeX(which ? gf : fg), coefTeX(mulC(f, g)), coefTeX(add(f, g))]) }; },
    r => { const f = quad(r), b = r.nz(-5, 5), k = r.i(-3, 3), fv = ev(f, k); if (fv.v - b === 0) return null; const v = q(1).div(fv.sub(b));
      return { q: `Let ${m('f(x) = ' + coefTeX(f))} and ${m(`g(x) = \\frac{1}{x ${b > 0 ? '-' : '+'} ${Math.abs(b)}}`)}. Evaluate ${m(`g(f(${k}))`)}.`, a: m(v.tex()), s: [D(`f(${k}) = ${H.subTeX(f, k)}`), D(`= ${fv.tex()}`), D(`g(${fv.tex()}) = \\frac{1}{${fv.tex()} ${b > 0 ? '-' : '+'} ${Math.abs(b)}}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ],
  h: [
    r => { const a = r.nz(-6, 6), n = r.i(1, 8);
      return { q: `Let ${m('f(x) = x^{2}')} and ${m(`g(x) = x ${a > 0 ? '+' : '-'} ${Math.abs(a)}`)}. Solve ${m(`f(g(x)) = ${n * n}`)}.`, a: m(`x = ${n - a} \\text{ or } x = ${-n - a}`), s: [D(`(x ${a > 0 ? '+' : '-'} ${Math.abs(a)})^{2} = ${n * n}`), D(`x ${a > 0 ? '+' : '-'} ${Math.abs(a)} = \\pm ${n}`), D(`x = ${n - a} \\text{ or } x = ${-n - a}`)], c: set('Solutions', [n - a, -n - a]) }; },
    r => { const a = r.nz(-4, 4), b = r.i(-6, 6), mm = r.nz(-4, 4), c = r.i(-6, 6); // f(x) = ax + b, g(x) = mx + c, f(g(x)) = a m x + (a c + b)
      return { q: `Let ${m(`f(x) = ${coefTeX([a, b])}`)}. Determine the linear function ${m('g(x) = mx + c')} so that ${m(`f(g(x)) = ${coefTeX([a * mm, a * c + b])}`)}.`, a: m(`g(x) = ${coefTeX([mm, c])}`),
        s: [D(`f(g(x)) = ${a}(mx + c)${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`}`), D(`= ${a}mx + ${P(a)}c${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`}`), 'Compare coefficients:', D(`${a}m = ${a * mm}`), D(`m = ${mm}`), D(`${a}c${b === 0 ? '' : ` ${b > 0 ? '+' : '-'} ${Math.abs(b)}`} = ${a * c + b}`), D(`c = ${c}`)], c: nums(['m', 'c'], [mm, c]) }; }
  ]
};

/* 8.5 Solving Equations and Inequalities (graphically) */
const scan = (fn, lo, hi) => { const out = []; let x0 = lo, f0 = fn(lo); for (let x = lo + 0.001; x <= hi; x += 0.001) { const f1 = fn(x); if (f0 === 0) out.push(x0); else if (f0 * f1 < 0) { let a = x0, b = x; for (let k = 0; k < 50; k++) { const mdd = (a + b) / 2; if (fn(a) * fn(mdd) <= 0) b = mdd; else a = mdd; } out.push((a + b) / 2); } x0 = x; f0 = f1; } return out; };
U['8.5'] = {
  e: [
    r => { const k = r.i(1, 5), b = r.i(1, 8); const rts = scan(x => x * x - 2 * k * x - b, -30, 30); const right = `x \\in (${dec2(rts[0])}, ${dec2(rts[1])})`;
      return { q: `${DESMOS}Solve ${m(`x^{2} < ${2 * k}x + ${b}`)} graphically. Round to two decimal places.`, a: m(right), s: [`Graph ${m('y = x^{2}')} and ${m(`y = ${2 * k}x + ${b}`)}. They intersect at about ${m(`x = ${dec2(rts[0])}`)} and ${m(`x = ${dec2(rts[1])}`)}.`, 'The parabola is below the line between the intersections:', D(right)], c: mc(r, right, [`x \\in (-\\infty, ${dec2(rts[0])}) \\cup (${dec2(rts[1])}, \\infty)`, `x \\in [${dec2(rts[0])}, ${dec2(rts[1])}]`, `x \\in (${dec2(rts[0])}, \\infty)`]) }; }
  ],
  m: [
    r => { const a = r.i(1, 6), base = r.pick([2, 3]); const fn = x => base ** x - x - a, rts = scan(fn, -20, 10);
      return { q: `${DESMOS}Solve ${m(`${base}^{x} = x + ${a}`)} graphically. Round to two decimal places.`, a: m('x \\approx ' + rts.map(dec2).join(',\\ ')), s: [`Graph ${m(`y = ${base}^{x}`)} and ${m(`y = x + ${a}`)} and find the points of intersection.`, D('x \\approx ' + rts.map(dec2).join(',\\ '))], c: { t: 'set', label: 'Solutions (2 decimals)', v: rts, tol: 0.006 } }; }
  ],
  h: [
    r => { const k = r.pick([2, 3, 4, 5]); const fn = x => Math.sin(x) - x / k, rts = scan(fn, -10, 10).map(x => (Math.abs(x) < 1e-6 ? 0 : x));
      return { q: `${DESMOS}Solve ${m(`\\sin x = \\frac{x}{${k}}`)} graphically (radians). Round to two decimal places.`, a: m('x \\approx ' + rts.map(dec2).join(',\\ ')), s: [`Graph ${m('y = \\sin x')} and ${m(`y = \\frac{x}{${k}}`)}. The line leaves the range ${m('[-1, 1]')} when ${m(`|x| > ${k}`)}, so all intersections are in ${m(`[-${k}, ${k}]`)}.`, D('x \\approx ' + rts.map(dec2).join(',\\ '))], c: { t: 'set', label: 'Solutions (2 decimals)', v: rts, tol: 0.006 } }; }
  ]
};

/* 8.6 Composition and Transformations */
U['8.6'] = {
  e: [
    r => { const a = r.pick([2, 3, 4, -2, -3]), d = r.nz(-5, 5);
      return { q: `Let ${m('f(x) = x^{2}')} and ${m(`g(x) = ${a}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})`)}. Determine ${m('f(g(x))')} and its vertex.`, a: `${m(`f(g(x)) = ${a * a}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})^{2}`)}; vertex ${m(`(${d}, 0)`)}`,
        s: [D(`f(g(x)) = [${a}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})]^{2}`), D(`= ${a * a}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})^{2}`), `This is ${m('y = x^{2}')} stretched vertically by ${m(a * a)} and translated ${Math.abs(d)} units ${d > 0 ? 'right' : 'left'}: vertex ${m(`(${d}, 0)`)}.`], c: nums(['Vertex x', 'Vertical stretch factor'], [d, a * a]) }; }
  ],
  m: [
    r => { const a = r.pick([2, 3, 4, -2, -3, -1]), d = r.nz(-5, 5);
      return { q: `Let ${m('f(x) = x^{2}')} and ${m(`g(x) = ${a}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})`)}. Determine ${m('g(f(x))')} and its vertex.`, a: `${m(`g(f(x)) = ${a}x^{2} ${-a * d > 0 ? '+' : '-'} ${Math.abs(a * d)}`)}; vertex ${m(`(0, ${-a * d})`)}`,
        s: [D(`g(f(x)) = ${a}(x^{2} ${d > 0 ? '-' : '+'} ${Math.abs(d)})`), D(`= ${a}x^{2} ${-a * d > 0 ? '+' : '-'} ${Math.abs(a * d)}`), `Vertex: ${m(`(0, ${-a * d})`)}`], c: nums(['Vertex x', 'Vertex y'], [0, -a * d]) }; }
  ],
  h: [
    r => { const a = r.pick([2, 5, 10, q(1, 2)].map(Q.of)), d = r.nz(-6, 6); const xi = q(1).div(a).add(d);
      return { q: `Let ${m('f(x) = \\log x')} and ${m(`g(x) = ${a.tex()}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})`)}. For ${m('y = f(g(x))')}, state the vertical asymptote and the x-intercept.`, a: `VA ${m('x = ' + d)}; x-intercept ${m(xi.tex())}`,
        s: [D(`f(g(x)) = \\log[${a.tex()}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)})]`), `The argument is zero at ${m('x = ' + d)}, so the vertical asymptote is ${m('x = ' + d)}.`, 'x-intercept: the argument equals 1.', D(`${a.tex()}(x ${d > 0 ? '-' : '+'} ${Math.abs(d)}) = 1`), D(`x = ${xi.tex()}`)], c: nums(['Vertical asymptote: x =', 'x-intercept'], [d, xi]) }; }
  ]
};

/* 8.7 Applications of Compound Functions */
const FUNS = [['x^{3}', 'odd'], ['x^{2}', 'even'], ['x^{5}', 'odd'], ['x^{4}', 'even'], ['\\sin x', 'odd'], ['\\cos x', 'even']];
U['8.7'] = {
  e: [
    r => { const [[f, pf], [g, pg]] = r.shuffle(FUNS).slice(0, 2); const op = r.pick(['prod', 'sum']); let ans;
      if (op === 'prod') ans = pf === pg ? 'Even' : 'Odd'; else ans = pf === pg ? (pf === 'odd' ? 'Odd' : 'Even') : 'Neither';
      const tex = op === 'prod' ? `y = ${f.includes('sin') || f.includes('cos') ? `(${f})` : f}${g.includes('sin') || g.includes('cos') ? `(${g})` : g}` : `y = ${f} + ${g}`;
      return { q: `${m(`f(x) = ${f}`)} is ${pf} and ${m(`g(x) = ${g}`)} is ${pg}. Is ${m(tex.replace('y =', 'y ='))} even, odd or neither?`, a: ans,
        s: [op === 'prod' ? `A product of two functions with the same symmetry is even; an odd function times an even function is odd.` : `A sum of two even functions is even, a sum of two odd functions is odd, and an odd plus an even function is neither.`, ans + '.'], c: mc(r, ans, ['Even', 'Odd', 'Neither']) }; }
  ],
  m: [
    r => { const a = +(r.i(5, 30) / 10).toFixed(1), b = r.pick([40, 60, 80, 100]), c = r.pick([500, 800, 1000]), t = r.i(5, 30); const v = a * t + b * Math.sin(t) + c;
      return { q: `${DESMOS}A population of algae is modelled by ${m(`P(t) = ${a}t + ${b}\\sin t + ${c}`)} (radians), where ${m('t')} is in months. How many algae are present after ${t} months? Round to the nearest whole number.`, a: m(`P(${t}) \\approx ${Math.round(v)}`), s: [D(`P(${t}) = ${a}(${t}) + ${b}\\sin(${t}) + ${c}`), D(`\\approx ${Math.round(v)}`)], c: num(v, 0.6) }; }
  ],
  h: [
    r => { const p = r.pick([20, 25, 30, 40]), F = r.pick([100, 200, 300]), v = r.pick([4, 5, 6, 8]), w = r.pick([0.5, 1, 2]); const xm = (p - v) / (2 * w), Pm = (p - v) * xm - w * xm * xm - F; if (Pm <= 0 || !Number.isInteger(xm)) return null;
      return { q: `A company's revenue is ${m(`R(x) = ${p}x`)} and its cost is ${m(`C(x) = ${F} + ${v}x + ${w === 1 ? '' : w}x^{2}`)}, both in dollars, where ${m('x')} is the number of items. Determine the profit function, and the number of items that gives the maximum profit.`, a: `${m(`P(x) = -${w === 1 ? '' : w}x^{2} + ${p - v}x - ${F}`)}; maximum at ${m(`x = ${+xm.toFixed(2)}`)} items (profit ${m('\\$' + Pm.toFixed(2))})`,
        s: [D(`P(x) = R(x) - C(x)`), D(`= ${p}x - (${F} + ${v}x + ${w === 1 ? '' : w}x^{2})`), D(`= -${w === 1 ? '' : w}x^{2} + ${p - v}x - ${F}`), 'The maximum is at the vertex:', D(`x = \\frac{-${p - v}}{2(-${w})}`), D(`= ${+xm.toFixed(2)}`)], c: num(xm, 0.01) }; }
  ]
};

Object.assign(M.BANK, U);
M.COURSE.units.find(u => u.id === '8').lessons = [['8.1', 'Sums and Differences of Functions'], ['8.2', 'Products and Quotients of Functions'], ['8.3', 'Composite Functions'], ['8.5', 'Solving Equations and Inequalities'], ['8.6', 'Composition and Transformations'], ['8.7', 'Applications of Compound Functions']];
})();
