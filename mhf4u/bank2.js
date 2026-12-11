/* Unit 2: Polynomial Equations and Inequalities */
(function () {
'use strict';
const M = (typeof window !== 'undefined' ? window : globalThis).MHF4U, H = M.H;
const { Q, q, T, P, m, D, polyTeX, coefTeX, evalC, mulC, mc, num, nums, set, W, DESMOS, subTeX, synth, synthTeX, rootFactor, fromRoots, polyRoots, dec2, quadFormula, chartHTML, chartSolution, fracOf, ivTeX } = H;

function powQ(x, n) { let r = q(1); for (let i = 0; i < n; i++) r = r.mul(x); return r; }
const joinVals = vs => vs.filter(v => v.n !== 0).map((v, i) => (i === 0 ? (v.n < 0 ? '-' : '') : (v.n < 0 ? ' - ' : ' + ')) + v.abs().tex()).join('') || '0';
// P(r) worked out, one equal sign per line
function evalSteps(name, cs, r) { const vals = cs.map((c, i) => Q.of(c).mul(powQ(Q.of(r), cs.length - 1 - i))); const res = evalC(cs, r);
  return { lines: [D(`${name}(${T(r)}) = ${subTeX(cs, r)}`), D(`= ${joinVals(vals)}`), D(`= ${res.tex()}`)], val: res }; }
function quadFactor(a, b, c) { // integer quadratic; null if it does not factor over the rationals
  const Dd = b * b - 4 * a * c; if (Dd < 0) return null; const s = Math.round(Math.sqrt(Dd)); if (s * s !== Dd) return null;
  const r1 = q(-b - s, 2 * a), r2 = q(-b + s, 2 * a), k = q(a).div(r1.d * r2.d);
  const ks = k.v === 1 ? '' : k.v === -1 ? '-' : k.tex(); const f = r1.v === r2.v ? `${rootFactor(r1)}^{2}` : `${rootFactor(r1)}${rootFactor(r2)}`;
  return { tex: ks + f, roots: [r1, r2], k };
}
// factor theorem + synthetic division down to a quadratic, then factor or quadratic formula
H.factorSteps = factorSteps;
function factorSteps(cs, divRoots, name = 'P') {
  const s = [D(`${name}(x) = ${coefTeX(cs)}`)]; let cur = cs.map(c => Q.of(c)), lead = q(1); const facs = [];
  for (const r0 of divRoots) {
    const r = Q.of(r0); s.push(`Test ${m('x = ' + r.tex())}:`); s.push(...evalSteps(name, cs, r).lines);
    s.push(`${m(`${name}(${r.tex()}) = 0`)}, so ${m(rootFactor(r))} is a factor. Divide using synthetic division:`);
    s.push(D(synthTeX(cur, r))); const S = synth(cur, r); cur = S.q;
    if (r.d !== 1) { cur = cur.map(c => c.div(r.d)); }
    facs.push(rootFactor(r));
  }
  const fac = facs.join('');
  let finalTex, zeros = divRoots.map(r => Q.of(r).v), zt = divRoots.map(r => Q.of(r).tex());
  if (cur.length === 3 && cur.every(c => c.isInt())) {
    const [a, b, c] = cur.map(x => x.n); s.push(D(`${name}(x) = ${fac}(${coefTeX(cur)})`));
    const F = quadFactor(a, b, c);
    if (F) { finalTex = `${F.k.v === 1 ? '' : F.k.v === -1 ? '-' : F.k.tex()}${fac}${F.tex.replace(/^-?\d*(\\frac\{\d+\}\{\d+\})?/, '')}`; finalTex = (F.k.v === 1 ? '' : F.k.v === -1 ? '-' : F.k.tex()) + fac + F.tex.slice((F.k.v === 1 ? '' : F.k.v === -1 ? '-' : F.k.tex()).length); s.push(D(`${name}(x) = ${finalTex}`)); F.roots.forEach(r => { zeros.push(r.v); zt.push(r.tex()); }); }
    else { s.push(`The quadratic ${m(coefTeX(cur))} does not factor, so use the quadratic formula.`); const QF = quadFormula(a, b, c); s.push(...QF.s); finalTex = `${fac}(${coefTeX(cur)})`; QF.roots.forEach(r => zeros.push(r)); zt.push(...QF.tex); }
  } else { finalTex = `${fac}(${coefTeX(cur)})`; s.push(D(`${name}(x) = ${finalTex}`)); }
  return { s, finalTex, zeros, zt };
}
const cf = n => (n === 1 ? '' : n === -1 ? '-' : n);
const remT = (R, dv) => (R === 0 ? '' : ` ${R > 0 ? '+' : '-'} \\frac{${Math.abs(R)}}{${dv}}`);
const uniq = a => a.filter((v, i) => a.findIndex(w => Math.abs(w - v) < 1e-9) === i);
const zList = vals => uniq(vals.map(v => fracOf(v).v)).sort((a, b) => a - b).map(v => fracOf(v).tex()).join(',\\ ');

const U = {};
/* 2.1 The Remainder Theorem, Part 1 (dividing polynomials) */
U['2.1'] = {
  e: [
    r => { const rt = r.nz(-4, 4), Qc = [r.nz(1, 3), r.i(-6, 6), r.i(-9, 9)], R = r.i(-9, 9); const cs = mulC([1, -rt], Qc).map((c, i) => i === 3 ? c.add(R) : c);
      const qt = coefTeX(Qc), dv = `x ${rt > 0 ? '-' : '+'} ${Math.abs(rt)}`;
      return { q: `Divide ${m(coefTeX(cs))} by ${m(dv)}. Write the result in quotient form and state the restriction.`,
        a: m(`\\frac{${coefTeX(cs)}}{${dv}} = ${qt}${remT(R, dv)},\\ x \\ne ${rt}`),
        s: ['Use synthetic division with ' + m(rt) + ':', D(synthTeX(cs, rt)), `Quotient: ${m(qt)}, remainder: ${m(R)}`, D(`\\frac{${coefTeX(cs)}}{${dv}} = ${qt}${remT(R, dv)}`), `Restriction: ${m('x \\ne ' + rt)}`],
        c: nums(['Coefficient of x² in the quotient', 'Constant term of the quotient', 'Remainder'], [Qc[0], Qc[2], R]) }; },
    r => { const a = r.nz(-5, 5), Qc = [r.nz(1, 4), r.i(-6, 6), r.i(-9, 9)], R = r.nz(-12, 12); const cs = mulC([1, -a], Qc).map((c, i) => i === 3 ? c.add(R) : c);
      return { q: `Determine the remainder ${m('R')} so that the statement is true: ${m(`(x ${a > 0 ? '-' : '+'} ${Math.abs(a)})(${coefTeX(Qc)}) + R = ${coefTeX(cs)}`)}`, a: m('R = ' + R),
        s: ['Expand the product:', D(`(x ${a > 0 ? '-' : '+'} ${Math.abs(a)})(${coefTeX(Qc)}) = ${coefTeX(mulC([1, -a], Qc))}`), 'Compare the constant terms:', D(`${mulC([1, -a], Qc)[3].tex()} + R = ${cs[3].tex()}`), D(`R = ${R}`)], c: num(R) }; }
  ],
  m: [
    r => { const rt = r.nz(-3, 3), Qc = [r.nz(1, 3), r.i(-4, 4), r.i(-5, 5), r.i(-6, 6)], R = r.i(-9, 9); let cs = mulC([1, -rt], Qc).map((c, i) => i === 4 ? c.add(R) : c);
      const dv = `x ${rt > 0 ? '-' : '+'} ${Math.abs(rt)}`, qt = coefTeX(Qc);
      return { q: `Divide ${m(coefTeX(cs))} by ${m(dv)}. Write the division statement ${m('P(x) = D(x)Q(x) + R')}.`,
        a: m(`${coefTeX(cs)} = (${dv})(${qt})${R ? (R > 0 ? ' + ' : ' - ') + Math.abs(R) : ''}`),
        s: ['Synthetic division (write 0 for any missing term):', D(synthTeX(cs, rt)), D(`${coefTeX(cs)} = (${dv})(${qt})${R ? (R > 0 ? ' + ' : ' - ') + Math.abs(R) : ''}`)],
        c: nums(['Constant term of the quotient', 'Remainder'], [Qc[3], R]) }; },
    r => { const rt = r.nz(-4, 4), Qc = [r.nz(-3, 3), r.i(-6, 6), r.i(-9, 9)], R = r.i(-9, 9); const cs = mulC([1, -rt], Qc).map((c, i) => i === 3 ? c.add(R) : c);
      const dv = `x ${rt > 0 ? '-' : '+'} ${Math.abs(rt)}`;
      return { q: `When ${m('P(x)')} is divided by ${m(dv)}, the quotient is ${m(coefTeX(Qc))} and the remainder is ${m(R)}. Determine ${m('P(x)')}.`, a: m('P(x) = ' + coefTeX(cs)),
        s: [D(`P(x) = (${dv})(${coefTeX(Qc)})${R ? (R > 0 ? ' + ' : ' - ') + Math.abs(R) : ''}`), D(`= ${coefTeX(mulC([1, -rt], Qc))}${R ? (R > 0 ? ' + ' : ' - ') + Math.abs(R) : ''}`), D(`= ${coefTeX(cs)}`)],
        c: nums(['Coefficient of x²', 'Constant term'], [cs[1], cs[3]]) }; }
  ],
  h: [
    r => { const [a, b, c] = r.distinct(3, 1, 9); const cs = fromRoots([-a, -b, -c]);
      return { q: `The volume, in cubic centimetres, of a box is ${m('V(x) = ' + coefTeX(cs))}. The height is ${m(`x + ${a}`)}. Determine expressions for the length and width.`,
        a: `${m(`x + ${b}`)} and ${m(`x + ${c}`)}`,
        s: ['Divide by the height using synthetic division with ' + m(-a) + ':', D(synthTeX(cs, -a)), D(`V(x) = (x + ${a})(${coefTeX(fromRoots([-b, -c]))})`), D(`= (x + ${a})(x + ${b})(x + ${c})`), `The length and width are ${m(`x + ${b}`)} and ${m(`x + ${c}`)}.`],
        c: set('Enter the two numbers added to x (e.g. 2, 5)', [b, c]) }; },
    r => { const k = r.nz(-4, 4), rt = r.pick([2, 3, -2, -1]), base = [r.nz(1, 3), r.i(-5, 5), r.i(-6, 6), r.i(-7, 7)], R = r.i(-8, 8);
      const cs = base.map(c => Q.of(c)); const v = evalC(cs, rt).add(q(k).mul(rt * rt)); // P(x) = base + kx^2 ; R = v
      const full = [cs[0], cs[1].add(k), cs[2], cs[3]];
      return { q: `For ${m(`P(x) = ${polyTeX([[cs[0], 3]])} + (k ${cs[1].n < 0 ? '-' : '+'} ${cs[1].abs().tex()})x^{2} ${cs[2].n < 0 ? '-' : '+'} ${cs[2].abs().v === 1 ? '' : cs[2].abs().tex()}x ${cs[3].n < 0 ? '-' : '+'} ${cs[3].abs().tex()}`)}, the remainder is ${m(evalC(full, rt).tex())} when ${m('P(x)')} is divided by ${m(`x ${rt > 0 ? '-' : '+'} ${Math.abs(rt)}`)}. Determine ${m('k')}.`,
        a: m('k = ' + k), s: [`By the remainder theorem, ${m(`P(${rt}) = ${evalC(full, rt).tex()}`)}.`, D(`${cs[0].tex()}(${rt})^{3} + (k ${cs[1].n < 0 ? '-' : '+'} ${cs[1].abs().tex()})(${rt})^{2} ${cs[2].n < 0 ? '-' : '+'} ${cs[2].abs().v === 1 ? '' : cs[2].abs().tex()}(${rt}) ${cs[3].n < 0 ? '-' : '+'} ${cs[3].abs().tex()} = ${evalC(full, rt).tex()}`), D(`${evalC(cs, rt).tex()} + ${rt * rt}k = ${evalC(full, rt).tex()}`), D(`${rt * rt}k = ${evalC(full, rt).sub(evalC(cs, rt)).tex()}`), D(`k = ${k}`)], c: num(k) }; }
  ]
};

/* 2.2 The Remainder Theorem, Part 2 */
U['2.2'] = {
  e: [
    r => { const cs = [r.nz(-4, 4), r.i(-6, 6), r.i(-7, 7), r.i(-9, 9)], b = r.nz(-3, 3), E = evalSteps('P', cs, b);
      return { q: `Use the remainder theorem to determine the remainder when ${m(`P(x) = ${coefTeX(cs)}`)} is divided by ${m(`x ${b > 0 ? '-' : '+'} ${Math.abs(b)}`)}.`, a: m('R = ' + E.val.tex()),
        s: [`The remainder is ${m(`P(${b})`)}.`, ...E.lines], c: num(E.val) }; },
    r => { const cs = [r.nz(-3, 3), 0, r.i(-6, 6), r.i(-5, 5), r.i(-9, 9)], b = r.nz(-2, 2), E = evalSteps('P', cs, b);
      return { q: `Determine the remainder when ${m(`P(x) = ${coefTeX(cs)}`)} is divided by ${m(`x ${b > 0 ? '-' : '+'} ${Math.abs(b)}`)}.`, a: m('R = ' + E.val.tex()), s: [`The remainder is ${m(`P(${b})`)}.`, ...E.lines], c: num(E.val) }; }
  ],
  m: [
    r => { const a = r.pick([2, 3]), b = r.pick([-1, 1, 2, -2].filter(x => x % a !== 0)); const cs = [r.nz(-6, 6), r.i(-6, 6), r.i(-6, 6), r.i(-9, 9)], rv = q(b, a), E = evalSteps('P', cs, rv);
      return { q: `Use the remainder theorem to determine the remainder when ${m(`P(x) = ${coefTeX(cs)}`)} is divided by ${m(`${a}x ${b > 0 ? '-' : '+'} ${Math.abs(b)}`)}.`, a: m('R = ' + E.val.tex()),
        s: [`${m(`${a}x ${b > 0 ? '-' : '+'} ${Math.abs(b)} = 0`)} when ${m('x = ' + rv.tex())}, so the remainder is ${m(`P\\left(${rv.tex()}\\right)`)}.`, ...E.lines], c: num(E.val) }; },
    r => { const k = r.nz(-5, 5), b = r.nz(-3, 3), c2 = r.i(-6, 6), c1 = r.i(-6, 6), c0 = r.i(-9, 9), Rv = k * b ** 3 + c2 * b * b + c1 * b + c0, rest = c2 * b * b + c1 * b + c0;
      return { q: `For ${m(`P(x) = kx^{3} ${polyTeX([[c2, 2], [c1, 1], [c0, 0]]).replace(/^(?!-)/, '+ ')}`)}, the remainder is ${m(Rv)} when ${m('P(x)')} is divided by ${m(`x ${b > 0 ? '-' : '+'} ${Math.abs(b)}`)}. Determine ${m('k')}.`, a: m('k = ' + k),
        s: [`By the remainder theorem, ${m(`P(${b}) = ${Rv}`)}.`, D(`k(${b})^{3} ${polyTeX([[c2, 2], [c1, 1], [c0, 0]]).replace(/x/g, `(${b})`).replace(/^(?!-)/, '+ ')} = ${Rv}`), D(`${cf(b ** 3)}k ${rest < 0 ? '-' : '+'} ${Math.abs(rest)} = ${Rv}`), D(`${b ** 3}k = ${Rv - rest}`), D(`k = ${k}`)], c: num(k) }; }
  ],
  h: [
    r => { let a, b, k, c, d; do { a = r.nz(-3, 3); b = r.nz(-3, 3); c = r.i(-5, 5); d = r.i(-9, 9); } while (a * a === b * b);
      // f(x) = x^3 + kx^2 + cx + d, f(a) = f(b)
      const K = q(-(a ** 3 - b ** 3) - c * (a - b), a * a - b * b);
      return { q: `For what value of ${m('k')} will ${m(`f(x) = x^{3} + kx^{2} ${polyTeX([[c, 1], [d, 0]]).replace(/^(?!-)/, '+ ')}`)} have the same remainder when it is divided by ${m(`x ${a > 0 ? '-' : '+'} ${Math.abs(a)}`)} and by ${m(`x ${b > 0 ? '-' : '+'} ${Math.abs(b)}`)}?`, a: m('k = ' + K.tex()),
        s: [`Set ${m(`f(${a}) = f(${b})`)}.`, D(`f(${a}) = ${a ** 3} + ${cf(a * a)}k ${c * a + d < 0 ? '-' : '+'} ${Math.abs(c * a + d)}`), D(`f(${b}) = ${b ** 3} + ${cf(b * b)}k ${c * b + d < 0 ? '-' : '+'} ${Math.abs(c * b + d)}`), D(`${a ** 3 + c * a + d} + ${cf(a * a)}k = ${b ** 3 + c * b + d} + ${cf(b * b)}k`), D(`${cf(a * a - b * b)}k = ${b ** 3 + c * b - a ** 3 - c * a}`), D(`k = ${K.tex()}`)], c: num(K) }; },
    r => { const mm = r.nz(-4, 4), n = r.nz(-6, 6), c0 = r.i(-9, 9), r1 = r.pick([1, 2]), r2 = r.pick([-1, -2]);
      const R1 = r1 ** 3 + mm * r1 * r1 + n * r1 + c0, R2 = r2 ** 3 + mm * r2 * r2 + n * r2 + c0;
      return { q: `When ${m(`P(x) = x^{3} + mx^{2} + nx ${c0 < 0 ? '-' : '+'} ${Math.abs(c0)}`)} is divided by ${m(`x - ${r1}`)} the remainder is ${m(R1)}, and when it is divided by ${m(`x + ${-r2}`)} the remainder is ${m(R2)}. Determine ${m('m')} and ${m('n')}.`,
        a: m(`m = ${mm},\\ n = ${n}`),
        s: [D(`P(${r1}) = ${r1 ** 3} + ${cf(r1 * r1)}m + ${cf(r1)}n ${c0 < 0 ? '-' : '+'} ${Math.abs(c0)}`), D(`${cf(r1 * r1)}m + ${cf(r1)}n = ${R1 - r1 ** 3 - c0}`), D(`P(${r2}) = ${r2 ** 3} + ${cf(r2 * r2)}m - ${cf(-r2)}n ${c0 < 0 ? '-' : '+'} ${Math.abs(c0)}`), D(`${cf(r2 * r2)}m - ${cf(-r2)}n = ${R2 - r2 ** 3 - c0}`), 'Solve the two equations together (elimination):',
          D(`m = ${mm}`), D(`n = ${n}`)], c: nums(['m', 'n'], [mm, n]) }; }
  ]
};

/* 2.3 The Factor Theorem */
U['2.3'] = {
  e: [
    r => { const rv = r.f() < 0.6 ? q(r.nz(-6, 6)) : q(r.nz(-3, 3), r.pick([2, 3, 4])); const f = rootFactor(rv);
      const other = [rootFactor(rv.neg()), rv.d === 1 ? `(x ${rv.n > 0 ? '+' : '-'} ${Math.abs(rv.n)})` : `(${Math.abs(rv.n)}x ${rv.n > 0 ? '-' : '+'} ${rv.d})`, rv.d === 1 ? `(${Math.abs(rv.n)}x - 1)` : `(x ${rv.n > 0 ? '-' : '+'} ${rv.d})`];
      return { q: `${m(`P\\left(${rv.tex()}\\right) = 0`)}. Write the binomial factor of ${m('P(x)')} that this tells you.`, a: m(f), s: [`By the factor theorem, ${m(`x = ${rv.tex()}`)} is a zero, so ${m(f)} is a factor.`], c: mc(r, f, other) }; },
    r => { const yes = r.f() < 0.5, rt = r.nz(-3, 3); let cs; if (yes) cs = fromRoots([rt, r.nz(-4, 4), r.nz(-4, 4)]); else { cs = fromRoots([r.nz(-4, 4), r.nz(-4, 4), r.nz(-4, 4)]); cs[3] = cs[3].add(r.nz(-3, 3)); }
      const E = evalSteps('P', cs, rt), isF = E.val.n === 0;
      return { q: `Determine whether ${m(`x ${rt > 0 ? '-' : '+'} ${Math.abs(rt)}`)} is a factor of ${m(`P(x) = ${coefTeX(cs)}`)}.`, a: isF ? 'Yes' : 'No', s: [...E.lines, isF ? `${m(`P(${rt}) = 0`)}, so it is a factor.` : `${m(`P(${rt}) \\ne 0`)}, so it is not a factor.`], c: mc(r, isF ? 'Yes' : 'No', ['Yes', 'No']) }; }
  ],
  m: [
    r => { const rs = r.distinct(3, -5, 5, [0]); const cs = fromRoots(rs); const F = factorSteps(cs, [rs[0]]);
      return { q: `Factor ${m(`P(x) = ${coefTeX(cs)}`)} fully.`, a: m(`P(x) = ${F.finalTex}`), s: F.s, c: set('Zeros of P(x) (separate with commas)', rs) }; },
    r => { const rs = r.distinct(4, -4, 4, [0]); const cs = fromRoots(rs); const F = factorSteps(cs, [rs[0], rs[1]]);
      return { q: `Factor ${m(`P(x) = ${coefTeX(cs)}`)} fully.`, a: m(`P(x) = ${F.finalTex}`), s: F.s, c: set('Zeros of P(x) (separate with commas)', rs) }; }
  ],
  h: [
    r => { const fr = q(r.pick([1, -1, 3, -3]), r.pick([2])), rs = [r.nz(-4, 4), r.nz(-4, 4)]; if (rs[0] === rs[1]) rs[1] = rs[0] === 4 ? -3 : rs[0] + 1; const cs = fromRoots([rs[0], rs[1], fr]); const F = factorSteps(cs, [rs[0]]);
      return { q: `Factor ${m(`P(x) = ${coefTeX(cs)}`)} fully.`, a: m(`P(x) = ${F.finalTex}`), s: F.s, c: set('Zeros of P(x) (fractions are fine)', [rs[0], rs[1], fr]) }; },
    r => { const a = r.nz(-4, 4); let b; do b = r.nz(-4, 4); while (b === a); const cs = fromRoots([a, a, b]); const F = factorSteps(cs, [b]);
      return { q: `Factor ${m(`P(x) = ${coefTeX(cs)}`)} fully. (Watch for a repeated factor.)`, a: m(`P(x) = ${F.finalTex}`), s: F.s, c: set('Different zeros of P(x)', [a, b]) }; }
  ]
};

/* 2.4 Sum and Difference of Cubes (and grouping) */
const cubeF = (p, v, s, sg) => { // (p v)^3 ± s^3
  const A = (p === 1 ? '' : p) + v, A2 = (p * p === 1 ? '' : p * p) + v + '^{2}';
  return sg > 0 ? `(${A} + ${s})(${A2} - ${p * s === 1 ? '' : p * s}${v} + ${s * s})` : `(${A} - ${s})(${A2} + ${p * s === 1 ? '' : p * s}${v} + ${s * s})`;
};
U['2.4'] = {
  e: [
    r => { const s = r.i(1, 6), sg = r.pick([1, -1]); const right = cubeF(1, 'x', s, sg), wrong = [cubeF(1, 'x', s, -sg), sg > 0 ? `(x + ${s})(x^{2} + ${s}x + ${s * s})` : `(x - ${s})(x^{2} - ${s}x + ${s * s})`, `(x ${sg > 0 ? '+' : '-'} ${s})^{3}`];
      return { q: `Factor ${m(`x^{3} ${sg > 0 ? '+' : '-'} ${s ** 3}`)}.`, a: m(right), s: [sg > 0 ? `Sum of cubes: ${m('a^{3} + b^{3} = (a + b)(a^{2} - ab + b^{2})')}` : `Difference of cubes: ${m('a^{3} - b^{3} = (a - b)(a^{2} + ab + b^{2})')}`, `Here ${m('a = x')} and ${m('b = ' + s)}.`, D(`x^{3} ${sg > 0 ? '+' : '-'} ${s ** 3} = ${right}`)], c: mc(r, right, wrong) }; },
    r => { const a = r.nz(-6, 6), b = r.i(1, 5); const cs = [1, a, -b * b, -a * b * b];
      return { q: `Factor ${m(coefTeX(cs))} by grouping.`, a: m(`(x ${a > 0 ? '+' : '-'} ${Math.abs(a)})(x - ${b})(x + ${b})`),
        s: [D(`${coefTeX(cs)} = x^{2}(x ${a > 0 ? '+' : '-'} ${Math.abs(a)}) - ${b * b}(x ${a > 0 ? '+' : '-'} ${Math.abs(a)})`), D(`= (x ${a > 0 ? '+' : '-'} ${Math.abs(a)})(x^{2} - ${b * b})`), D(`= (x ${a > 0 ? '+' : '-'} ${Math.abs(a)})(x - ${b})(x + ${b})`)], c: set('Zeros (separate with commas)', [-a, b, -b]) }; }
  ],
  m: [
    r => { const p = r.i(2, 5), s = r.i(1, 5), sg = r.pick([1, -1]); if (gcd2(p, s) > 1) return null; const right = cubeF(p, 'x', s, sg), wrong = [cubeF(p, 'x', s, -sg), `(${p}x ${sg > 0 ? '+' : '-'} ${s})(${p * p}x^{2} ${sg > 0 ? '+' : '-'} ${p * s}x + ${s * s})`, `(${p}x ${sg > 0 ? '+' : '-'} ${s})^{3}`];
      return { q: `Factor ${m(`${p ** 3}x^{3} ${sg > 0 ? '+' : '-'} ${s ** 3}`)}.`, a: m(right), s: [`Write it as ${m(`(${p}x)^{3} ${sg > 0 ? '+' : '-'} (${s})^{3}`)}, with ${m(`a = ${p}x`)} and ${m(`b = ${s}`)}.`, D(`= ${right}`)], c: mc(r, right, wrong) }; },
    r => { const rt = r.nz(-3, 3), c1 = r.i(-6, 6), c0 = r.i(-9, 9), k = r.nz(-5, 5), c3 = 1; const val = rt ** 3 + k * rt * rt + c1 * rt + c0; const c0b = c0 - val; // make P(rt) = 0
      return { q: `Determine the value of ${m('k')} so that ${m(`x ${rt > 0 ? '-' : '+'} ${Math.abs(rt)}`)} is a factor of ${m(`x^{3} + kx^{2} ${polyTeX([[c1, 1], [c0b, 0]]).replace(/^(?!-)/, '+ ')}`)}.`, a: m('k = ' + k),
        s: [`By the factor theorem, ${m(`P(${rt}) = 0`)}.`, D(`(${rt})^{3} + k(${rt})^{2} ${polyTeX([[c1, 1], [c0b, 0]]).replace(/x/g, `(${rt})`).replace(/^(?!-)/, '+ ')} = 0`), D(`${cf(rt * rt)}k ${rt ** 3 + c1 * rt + c0b < 0 ? '-' : '+'} ${Math.abs(rt ** 3 + c1 * rt + c0b)} = 0`), D(`k = ${k}`)], c: num(k) }; }
  ],
  h: [
    r => { const a = r.i(1, 4), sq = a * a; const right = `(x^{2} + ${sq})(x - ${a})(x + ${a})`;
      return { q: `Factor ${m(`x^{4} - ${sq * sq}`)} fully.`, a: m(right), s: [D(`x^{4} - ${sq * sq} = (x^{2} - ${sq})(x^{2} + ${sq})`), D(`= (x - ${a})(x + ${a})(x^{2} + ${sq})`)], c: mc(r, right, [`(x^{2} - ${sq})(x^{2} + ${sq})`, `(x - ${a})^{2}(x + ${a})^{2}`, `(x^{2} + ${sq})^{2}`]) }; },
    r => { const p = r.i(2, 4), s = r.i(1, 5), sg = r.pick([1, -1]); if (gcd2(p, s) > 1) return null; const right = cubeF(p, 'x', `${s}y`.replace(/^1y$/, 'y'), sg);
      const A = `${p}x`, B = s === 1 ? 'y' : `${s}y`, rt = sg > 0 ? `(${A} + ${B})(${p * p}x^{2} - ${p * s}xy + ${s * s}y^{2})` : `(${A} - ${B})(${p * p}x^{2} + ${p * s}xy + ${s * s}y^{2})`;
      const wr = sg > 0 ? `(${A} + ${B})(${p * p}x^{2} + ${p * s}xy + ${s * s}y^{2})` : `(${A} - ${B})(${p * p}x^{2} - ${p * s}xy + ${s * s}y^{2})`;
      return { q: `Factor ${m(`${p ** 3}x^{3} ${sg > 0 ? '+' : '-'} ${s ** 3}y^{3}`)}.`, a: m(rt), s: [`${m(`a = ${A}`)} and ${m(`b = ${B}`)}.`, D(`${p ** 3}x^{3} ${sg > 0 ? '+' : '-'} ${s ** 3}y^{3} = ${rt}`)], c: mc(r, rt, [wr, `(${A} ${sg > 0 ? '+' : '-'} ${B})^{3}`, sg > 0 ? `(${A} - ${B})(${p * p}x^{2} + ${p * s}xy + ${s * s}y^{2})` : `(${A} + ${B})(${p * p}x^{2} - ${p * s}xy + ${s * s}y^{2})`]) }; }
  ]
};
function gcd2(a, b) { return H.gcd(a, b); }

/* 2.5 Solving Polynomial Equations */
U['2.5'] = {
  e: [
    r => { const fs = [[r.i(1, 5), r.nz(-8, 8)], [1, r.nz(-8, 8)], [r.i(1, 4), r.nz(-8, 8)]]; const roots = fs.map(([a, b]) => q(b, a));
      const tex = fs.map(([a, b]) => `(${a === 1 ? '' : a}x ${b > 0 ? '-' : '+'} ${Math.abs(b)})`).join('');
      return { q: `Solve ${m(tex + ' = 0')}.`, a: m('x = ' + zList(roots.map(x => x.v))), s: ['Set each factor equal to zero.', ...fs.flatMap(([a, b]) => [D(`${a === 1 ? '' : a}x ${b > 0 ? '-' : '+'} ${Math.abs(b)} = 0`), D(`x = ${q(b, a).tex()}`)])], c: set('Roots (separate with commas)', roots) }; },
    r => { const rs = r.distinct(3, -5, 5, [0]); const cs = fromRoots(rs); const F = factorSteps(cs, [rs[0]]);
      return { q: `Solve ${m(coefTeX(cs) + ' = 0')}.`, a: m('x = ' + zList(rs)), s: [...F.s, `Set each factor equal to zero: ${m('x = ' + zList(rs))}`], c: set('Roots (separate with commas)', rs) }; }
  ],
  m: [
    r => { const [a, b] = r.distinct(2, 1, 5).sort((x, y) => x - y); const cs = [1, 0, -(a * a + b * b), 0, a * a * b * b];
      return { q: `Solve ${m(coefTeX(cs) + ' = 0')}.`, a: m(`x = ${zList([-a, a, -b, b])}`), s: ['This has quadratic form. Factor it like a quadratic in ' + m('x^{2}') + ':', D(`(x^{2} - ${a * a})(x^{2} - ${b * b}) = 0`), D(`(x - ${a})(x + ${a})(x - ${b})(x + ${b}) = 0`), D(`x = ${zList([-a, a, -b, b])}`)], c: set('Roots (separate with commas)', [-a, a, -b, b]) }; },
    r => { let rt, b, c; do { rt = r.nz(-4, 4); b = r.i(-6, 6); c = r.i(-6, 6); } while (b * b - 4 * c <= 0 || Number.isInteger(Math.sqrt(b * b - 4 * c)));
      const cs = mulC([1, -rt], [1, b, c]); const F = factorSteps(cs, [rt]); const all = [rt, ...F.zeros.slice(1)];
      return { q: `Solve ${m(coefTeX(cs) + ' = 0')}. Give exact roots, then approximate to two decimal places.`, a: m(`x = ${rt},\\ x = ${F.zt.slice(1).join('')}`) + ` (${m('x \\approx ' + all.slice(1).map(dec2).join(',\\ '))})`, s: F.s, c: { t: 'set', label: 'Roots (decimals to 2 places are fine)', v: all, tol: 0.006 } }; }
  ],
  h: [
    r => { const fr = q(r.pick([1, -1, 3, -3, 5]), r.pick([2, 3])); const rs = [r.nz(-4, 4), fr]; let x3; do x3 = r.nz(-4, 4); while (x3 === rs[0]); rs.push(x3); const cs = fromRoots(rs); const F = factorSteps(cs, [rs[0]]);
      return { q: `Solve ${m(coefTeX(cs) + ' = 0')}.`, a: m('x = ' + zList(rs.map(x => Q.of(x).v))), s: F.s, c: set('Roots (fractions are fine)', rs) }; },
    r => { const n = r.i(3, 12), N = n * (n + 1) * (n + 2);
      return { q: `The product of three consecutive integers is ${m(N)}. Determine the integers.`, a: m(`${n},\\ ${n + 1},\\ ${n + 2}`),
        s: [D(`x(x + 1)(x + 2) = ${N}`), D(`x^{3} + 3x^{2} + 2x - ${N} = 0`), ...factorSteps([1, 3, 2, -N], [n]).s.slice(1), `The quadratic has no real roots, so ${m('x = ' + n)}. The integers are ${m(`${n},\\ ${n + 1},\\ ${n + 2}`)}.`], c: set('The three integers', [n, n + 1, n + 2]) }; }
  ]
};

/* 2.6 Families of Polynomial Functions */
U['2.6'] = {
  e: [
    r => { const rs = r.distinct(2, -6, 6), k = r.nz(-3, 3); const fx = rs.map(z => rootFactor(z)).join('');
      let x0; do x0 = r.i(-4, 5); while (rs.includes(x0)); const pv = rs.reduce((p, z) => p * (x0 - z), 1), y0 = k * pv;
      return { q: `The zeros of a quadratic function are ${m(rs.join(' \\text{ and } '))}. Determine an equation for the member of the family that passes through ${m(`(${x0}, ${y0})`)}.`, a: m(`y = ${k === 1 ? '' : k === -1 ? '-' : k}${fx}`),
        s: [D(`y = k${fx}`), D(`${y0} = k${rs.map(z => `(${x0 - z})`).join('')}`), D(`${y0} = ${pv}k`), D(`k = ${k}`), D(`y = ${k === 1 ? '' : k === -1 ? '-' : k}${fx}`)], c: num(k) }; },
    r => { const rs = r.distinct(3, -5, 5); const fx = r.shuffle(rs).map(z => rootFactor(z)).join(''); const k1 = r.pick([2, -3, 5, 0.5]);
      const wrongR = [rs[0], rs[1], -rs[2] || 7]; const right = `y = ${k1}${fx}`;
      return { q: `Which equation belongs to the family ${m(`y = k${rs.map(z => rootFactor(z)).join('')}`)}?`, a: m(right), s: ['Members of the family have the same factors (zeros); only the value of ' + m('k') + ' changes.'], c: mc(r, right, [`y = ${k1}${wrongR.map(z => rootFactor(z)).join('')}`, `y = ${k1}${rs.map(z => rootFactor(-z)).join('')}`, `y = ${k1}${rs.slice(0, 2).map(z => rootFactor(z)).join('')}`]) }; }
  ],
  m: [
    r => { const rs = r.distinct(3, -4, 4), k = r.nz(-3, 3); let x0; do x0 = r.i(-3, 5); while (rs.includes(x0)); const pv = rs.reduce((p, z) => p * (x0 - z), 1), y0 = k * pv; const fx = rs.map(z => rootFactor(z)).join('');
      return { q: `A cubic function has zeros ${m(rs.join(',\\ '))} and its graph passes through ${m(`(${x0}, ${y0})`)}. Determine its equation.`, a: m(`y = ${k === 1 ? '' : k === -1 ? '-' : k}${fx}`), s: [D(`y = k${fx}`), D(`${y0} = k${rs.map(z => `(${x0 - z})`).join('')}`), D(`${y0} = ${pv}k`), D(`k = ${k}`)], c: num(k) }; },
    r => { const rs = r.distinct(2, -4, 4), k = r.nz(-3, 3), y0i = k * rs.reduce((p, z) => p * (-z), 1) * (-rs[0]); const fx = `${rootFactor(rs[0])}^{2}${rootFactor(rs[1])}`;
      if (rs[0] === 0 || rs[1] === 0) return null;
      return { q: `A cubic function has a zero of order 2 at ${m('x = ' + rs[0])}, a zero at ${m('x = ' + rs[1])}, and y-intercept ${m(y0i)}. Determine its equation.`, a: m(`y = ${k === 1 ? '' : k === -1 ? '-' : k}${fx}`), s: [D(`y = k${fx}`), D(`${y0i} = k(${-rs[0]})^{2}(${-rs[1]})`), D(`${y0i} = ${rs[0] * rs[0] * -rs[1]}k`), D(`k = ${k}`)], c: num(k) }; }
  ],
  h: [
    r => { const rt = r.nz(-4, 4), a = r.i(-2, 3), b = r.pick([2, 3, 5]), k = r.nz(-3, 3); const quad = [1, -2 * a, a * a - b]; // zeros a ± sqrt(b)
      let x0; do x0 = r.i(-2, 4); while (x0 === rt); const pv = (x0 - rt) * (x0 * x0 - 2 * a * x0 + a * a - b), y0 = k * pv; if (pv === 0) return null;
      return { q: `A cubic function has zeros ${m(rt)} and ${m(`${a === 0 ? '' : a} \\pm \\sqrt{${b}}`)}, and passes through ${m(`(${x0}, ${y0})`)}. Determine its equation in expanded form.`, a: m(`y = ${coefTeX(mulC([k], mulC([1, -rt], quad)))}`),
        s: [`The zeros ${m(`${a === 0 ? '' : a} \\pm \\sqrt{${b}}`)} come from the factor ${m(coefTeX(quad))}.`, D(`y = k${rootFactor(rt)}(${coefTeX(quad)})`), D(`${y0} = k(${x0 - rt})(${x0 * x0 - 2 * a * x0 + a * a - b})`), D(`${y0} = ${pv}k`), D(`k = ${k}`), D(`y = ${coefTeX(mulC([k], mulC([1, -rt], quad)))}`)], c: num(k) }; },
    r => { const rs = r.distinct(2, -3, 3, [0]), k = r.pick([q(1, 2), q(-1, 2), q(2), q(-1), q(1, 3)]); const fx = `${rootFactor(rs[0])}^{2}${rootFactor(rs[1])}^{2}`;
      let x0; do x0 = r.i(-3, 4); while (rs.includes(x0)); const pv = (x0 - rs[0]) ** 2 * (x0 - rs[1]) ** 2, y0 = k.mul(pv);
      return { q: `A quartic function has zeros of order 2 at ${m('x = ' + rs[0])} and ${m('x = ' + rs[1])}, and passes through ${m(`(${x0}, ${y0.tex()})`)}. Determine its equation.`, a: m(`y = ${k.tex()}${fx}`), s: [D(`y = k${fx}`), D(`${y0.tex()} = k(${x0 - rs[0]})^{2}(${x0 - rs[1]})^{2}`), D(`${y0.tex()} = ${pv}k`), D(`k = ${k.tex()}`)], c: num(k) }; }
  ]
};

/* 2.7 Solving Inequalities Using Technology */
function ineqMC(r, right, rows, want, closed) { const other = ivTeX(chartSolution(rows, -want, closed)); const flip = ivTeX(chartSolution(rows, want, !closed)); return mc(r, right, [other, flip, ivTeX(chartSolution(rows, -want, !closed))]); }
U['2.7'] = {
  e: [
    r => { const rs = r.distinct(3, -6, 6).sort((a, b) => a - b), a = r.pick([1, -1]), want = r.pick([1, -1]);
      const C = chartHTML(rs.map(z => ({ tex: rootFactor(z), f: x => x - z })).concat(a < 0 ? [] : []), rs);
      const rows = C.rows.map(rw => ({ ...rw, prod: rw.prod * a })); const right = ivTeX(chartSolution(rows, want, false));
      return { q: `A cubic function ${m('y = f(x)')} has x-intercepts ${m(rs.join(',\\ '))} and a ${a > 0 ? 'positive' : 'negative'} leading coefficient. On which intervals is ${m(`f(x) ${want > 0 ? '> 0' : '< 0'}`)}?`, a: m(right),
        s: [`The zeros have order 1, so the sign changes at each one. ${a > 0 ? 'As ' + m('x \\to \\infty, y \\to \\infty') : 'As ' + m('x \\to \\infty, y \\to -\\infty')}, so work from the right.`, D(right)], c: ineqMC(r, right, rows, want, false) }; }
  ],
  m: [
    r => { const cs = [1, r.i(-4, 4), r.i(-9, -3), r.i(-6, 6)]; const rts = polyRoots(cs); if (rts.length !== 3 || rts.some(x => Math.abs(x - Math.round(x)) < 0.02)) return null;
      const want = r.pick([1, -1]), closed = r.f() < 0.5; const rows = chartHTML(rts.map(z => ({ tex: 'x', f: x => x - z })), rts).rows; const R = rts.map(x => fracOf(+dec2(x)));
      const ivs = chartSolution(rows, want, closed).map(([lo, hi, lc, hc]) => [lo && fracOf(+dec2(lo.v)), hi && fracOf(+dec2(hi.v)), lc, hc]);
      const fmt = L => 'x \\in ' + L.map(([lo, hi, lc, hc]) => (lo === null ? '(-\\infty' : (lc ? '[' : '(') + dec2(lo.v)) + ', ' + (hi === null ? '\\infty)' : dec2(hi.v) + (hc ? ']' : ')'))).join(' \\cup ');
      const right = fmt(ivs), wr = [fmt(chartSolution(rows, -want, closed).map(([lo, hi, lc, hc]) => [lo && fracOf(+dec2(lo.v)), hi && fracOf(+dec2(hi.v)), lc, hc])), fmt(ivs.map(([lo, hi, lc, hc]) => [lo, hi, 1 - lc, 1 - hc]).map(([lo, hi, lc, hc]) => [lo, hi, lo === null ? 0 : lc, hi === null ? 0 : hc])), fmt([[null, R[0], 0, closed ? 1 : 0], [R[2], null, closed ? 1 : 0, 0]])];
      return { q: `${DESMOS}Solve ${m(`${coefTeX(cs)} ${want > 0 ? (closed ? '\\ge' : '>') : (closed ? '\\le' : '<')} 0`)}. Round to two decimal places.`, a: m(right), s: [`Graph ${m('y = ' + coefTeX(cs))} in Desmos. The x-intercepts are about ${m(rts.map(dec2).join(',\\ '))}.`, `The graph is ${want > 0 ? 'above' : 'below'} the x-axis${closed ? ' (or on it)' : ''} for`, D(right)], c: mc(r, right, wr) }; }
  ],
  h: [
    r => { const a = r.i(1, 3), b = r.i(15, 30), cap = r.i(4, 9); const cs = [-1, cap + 1, -b + 0, 0]; const rts = polyRoots(cs).filter(x => x > 1e-6); if (rts.length !== 2) return null;
      const right = `x \\in (${dec2(rts[0])}, ${dec2(rts[1])})`;
      return { q: `${DESMOS}A company's profit, in thousands of dollars, from selling ${m('x')} thousand items is ${m('P(x) = ' + coefTeX(cs))}. For what numbers of items is the company profitable? Round to two decimal places.`, a: `${m(right)}, about ${Math.round(rts[0] * 1000)} to ${Math.round(rts[1] * 1000)} items`,
        s: [`Profitable means ${m('P(x) > 0')}. Graph ${m('y = P(x)')} for ${m('x \\ge 0')}.`, `The graph crosses the x-axis at about ${m(dec2(rts[0]))} and ${m(dec2(rts[1]))}, and is above it between them.`, D(right)], c: mc(r, right, [`x \\in (0, ${dec2(rts[0])})`, `x \\in (${dec2(rts[1])}, \\infty)`, `x \\in (0, ${dec2(rts[1])})`]) }; }
  ]
};

/* 2.8 Solving Polynomial Inequalities (interval chart) */
function ineqBuild(r, fs, sign, rel) { // fs: [[a, b]] factors (ax + b); sign multiplier on the product
  fs = fs.slice().sort((u, v) => -u[1] / u[0] - -v[1] / v[0]);
  const cuts = fs.map(([a, b]) => -b / a).sort((x, y) => x - y);
  const F = fs.map(([a, b]) => ({ tex: `${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}`, f: x => a * x + b }));
  const C = chartHTML(F, cuts); const want = rel === '>' || rel === '\\ge' ? 1 : -1, closed = rel === '\\ge' || rel === '\\le';
  const right = ivTeX(chartSolution(C.rows, want, closed));
  return { C, right, want, closed, rows: C.rows, rel, tex: fs.map(([a, b]) => `(${a === 1 ? '' : a === -1 ? '-' : a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)})`).join('') };
}
U['2.8'] = {
  e: [
    r => { const [p, s] = r.distinct(2, -7, 7); const rel = r.pick(['>', '<', '\\ge', '\\le']); const B = ineqBuild(r, [[1, -p], [1, -s]], 1, rel);
      return { q: `Solve ${m(B.tex + ' ' + rel + ' 0')} using an interval chart.`, a: m(B.right), s: [`The zeros are ${m(zList([p, s]))}.`, B.C.html, `We want ${B.want > 0 ? 'positive' : 'negative'}${B.closed ? ' or zero' : ''}:`, D(B.right)], c: ineqMC(r, B.right, B.rows, B.want, B.closed) }; }
  ],
  m: [
    r => { const fs = [[1, r.nz(-6, 6)], [r.pick([1, -1, 2]), r.nz(-6, 6)], [1, r.nz(-6, 6)]]; const z = fs.map(([a, b]) => -b / a); if (new Set(z.map(v => v.toFixed(4))).size < 3) return null;
      const rel = r.pick(['>', '<', '\\ge', '\\le']); const B = ineqBuild(r, fs, 1, rel);
      return { q: `Solve ${m(B.tex + ' ' + rel + ' 0')} using an interval chart.`, a: m(B.right), s: [`The zeros are ${m(zList(z))}.`, B.C.html, D(B.right)], c: ineqMC(r, B.right, B.rows, B.want, B.closed) }; }
  ],
  h: [
    r => { const rs = r.distinct(3, -5, 5); const cs = fromRoots(rs); const rel = r.pick(['>', '<', '\\ge', '\\le']); const F = factorSteps(cs, [rs[0]]); const B = ineqBuild(r, rs.map(z => [1, -z]), 1, rel);
      return { q: `Solve ${m(`${coefTeX(cs)} ${rel} 0`)} by factoring and using an interval chart.`, a: m(B.right), s: [...F.s, B.C.html, D(B.right)], c: ineqMC(r, B.right, B.rows, B.want, B.closed) }; }
  ]
};

/* 2.9 Solving Polynomial Word Problems */
U['2.9'] = {
  e: [
    r => { const n = r.i(4, 11), N = n * (n + 1) * (n + 2);
      return { q: `The product of three consecutive integers is ${m(N)}. Determine the integers.`, a: m(`${n},\\ ${n + 1},\\ ${n + 2}`), s: [D(`x(x + 1)(x + 2) = ${N}`), D(`x^{3} + 3x^{2} + 2x - ${N} = 0`), ...factorSteps([1, 3, 2, -N], [n]).s.slice(1), `The integers are ${m(`${n},\\ ${n + 1},\\ ${n + 2}`)}.`], c: set('The three integers', [n, n + 1, n + 2]) }; }
  ],
  m: [
    r => { const a = r.i(1, 4), b = r.i(a + 1, 7), x = r.i(2, 6), V = x * (x + a) * (x + b); const cs = [1, a + b, a * b, -V];
      return { q: `A rectangular prism has dimensions ${m('x')}, ${m(`x + ${a}`)} and ${m(`x + ${b}`)}, in centimetres, and a volume of ${m(V)} cm³. Determine its dimensions.`, a: `${m(x)} cm by ${m(x + a)} cm by ${m(x + b)} cm`,
        s: [D(`x(x + ${a})(x + ${b}) = ${V}`), D(`${coefTeX(cs)} = 0`), ...factorSteps(cs, [x]).s.slice(1), `Only ${m('x = ' + x)} works (a length must be positive), so the dimensions are ${x} cm, ${x + a} cm and ${x + b} cm.`], c: num(x) }; },
    r => { const w = r.i(3, 6) * 2, l = w + r.i(2, 8), x = r.i(1, w / 2 - 1), V = x * (l - 2 * x) * (w - 2 * x);
      const cs = [4, -2 * (l + w), l * w, -V]; const rts = polyRoots(cs).filter(t => t > 0 && t < w / 2);
      return { q: `An open-top box is made from a ${l} cm by ${w} cm piece of cardboard by cutting squares of side ${m('x')} from the corners. The volume is ${m(V)} cm³. Determine the possible side lengths of the squares.`, a: rts.map(t => m(Math.abs(t - Math.round(t)) < 1e-6 ? `x = ${Math.round(t)}\\text{ cm}` : `x \\approx ${dec2(t)}\\text{ cm}`)).join(' or '),
        s: [D(`x(${l} - 2x)(${w} - 2x) = ${V}`), D(`${coefTeX(cs)} = 0`), ...factorSteps(cs, [x]).s.slice(1), `The side must satisfy ${m(`0 < x < ${w / 2}`)}, so ${rts.map(t => m(Math.abs(t - Math.round(t)) < 1e-6 ? `x = ${Math.round(t)}` : `x \\approx ${dec2(t)}`)).join(' or ')} cm.`],
        c: { t: 'set', label: 'Possible side lengths (2 decimals)', v: rts, tol: 0.006 } }; }
  ],
  h: [
    r => { const a = r.i(1, 4), b = r.i(1, 5), x = a + b + (a * b) / 1; // x(x+a)(x+b) = 2x^3 -> x^2 - (a+b)x - ab = 0 -> integer root needed
      const D2 = (a + b) ** 2 + 4 * a * b, s = Math.round(Math.sqrt(D2)); if (s * s !== D2) return null; const xr = (a + b + s) / 2; if (!Number.isInteger(xr)) return null;
      return { q: `A cube has edge length ${m('x')} cm. A box is made by keeping one edge, increasing another by ${a} cm and the third by ${b} cm. The volume of the box is twice the volume of the cube. Determine the edge length of the cube.`, a: m(`x = ${xr}\\text{ cm}`),
        s: [D(`x(x + ${a})(x + ${b}) = 2x^{3}`), D(`x^{3} + ${a + b}x^{2} + ${a * b}x = 2x^{3}`), D(`0 = x^{3} - ${a + b}x^{2} - ${a * b}x`), D(`0 = x(x^{2} - ${a + b}x - ${a * b})`), D(`0 = x${rootFactor(xr)}${rootFactor((a + b) - xr)}`), `${m('x > 0')}, so ${m(`x = ${xr}`)} cm.`], c: num(xr) }; },
    r => { const v = r.i(20, 35), h0 = r.pick([1, 1.5, 2]), H = r.i(15, 30); const cs = [-4.9, v, h0 - H]; const rts = polyRoots(cs); if (rts.length !== 2) return null;
      return { q: `A model rocket's height, in metres, after ${m('t')} seconds is ${m(`h(t) = -4.9t^{2} + ${v}t + ${h0}`)}. When is the rocket higher than ${H} m? Round to two decimal places.`, a: m(`t \\in (${dec2(rts[0])}, ${dec2(rts[1])})`) + ' seconds',
        s: [D(`-4.9t^{2} + ${v}t + ${h0} > ${H}`), D(`-4.9t^{2} + ${v}t ${h0 - H < 0 ? '-' : '+'} ${Math.abs(+(h0 - H).toFixed(2))} > 0`), 'Solve with the quadratic formula:', ...quadFormula(-49, v * 10, Math.round((h0 - H) * 10), 't').s.slice(-1), `The parabola opens down, so it is above ${H} m between the roots.`, D(`t \\in (${dec2(rts[0])}, ${dec2(rts[1])})`)],
        c: { t: 'nums', labels: ['Start time (s)', 'End time (s)'], v: rts, tol: 0.006 } }; }
  ]
};

Object.assign(M.BANK, U);
M.COURSE.units.find(u => u.id === '2').lessons = [['2.1', 'The Remainder Theorem, Part 1'], ['2.2', 'The Remainder Theorem, Part 2'], ['2.3', 'The Factor Theorem'], ['2.4', 'Sum and Difference of Cubes'], ['2.5', 'Solving Polynomial Equations'], ['2.6', 'Families of Polynomial Functions'], ['2.7', 'Solving Inequalities Using Technology'], ['2.8', 'Solving Polynomial Inequalities'], ['2.9', 'Solving Polynomial Word Problems']];
})();
