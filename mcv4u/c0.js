/* Bossé MCV4U Worksheets: course outline and shared calculus/vector helpers.
   Loads after ../mhf4u/bank.js (which supplies the worksheet engine and math helpers). */
(function () {
'use strict';
const M = window.MHF4U, H = M.H;
const { Q, q, T, P, m, D, coefTeX, evalC, mulC } = H;
for (const k of Object.keys(M.BANK)) delete M.BANK[k];
M.COURSE = { code: 'MCV4U', name: 'Calculus and Vectors', units: [
  { id: '1', name: 'Rates of Change and Limits', lessons: [] }, { id: '2', name: 'Derivatives', lessons: [] }, { id: '3', name: 'Curve Sketching and Optimization', lessons: [] },
  { id: '4', name: 'Derivatives of Sinusoidal Functions', lessons: [] }, { id: '5', name: 'Exponential and Logarithmic Functions', lessons: [] },
  { id: '6', name: 'Geometric Vectors', lessons: [] }, { id: '7', name: 'Cartesian Vectors', lessons: [] }, { id: '8', name: 'Lines and Planes', lessons: [] }] };
const setLessons = (u, ls) => { M.COURSE.units.find(x => x.id === u).lessons = ls; };

// polynomials: coefficient arrays, highest power first
const trim = A => { const a = A.map(x => Q.of(x)); while (a.length > 1 && a[0].n === 0) a.shift(); return a; };
const addP = (A, B) => { const n = Math.max(A.length, B.length), a = Array(n - A.length).fill(0).concat(A), b = Array(n - B.length).fill(0).concat(B); return trim(a.map((v, i) => Q.of(v).add(b[i]))); };
const subP = (A, B) => addP(A, B.map(x => Q.of(x).neg()));
const scaleP = (A, k) => trim(A.map(x => Q.of(x).mul(k)));
const dP = A => (A.length <= 1 ? [q(0)] : trim(A.slice(0, -1).map((c, i) => Q.of(c).mul(A.length - 1 - i))));
const powP = (A, n) => { let r = [q(1)]; for (let i = 0; i < n; i++) r = mulC(r, A); return trim(r); };
const PT = (A, v = 'x') => coefTeX(trim(A), v);
const fx = (x, dp = 2) => { const s = (Math.round(x * 10 ** dp) / 10 ** dp).toFixed(dp); return s === '-0.' + '0'.repeat(dp) ? (0).toFixed(dp) : s; };
const cf = n => (n === 1 ? '' : n === -1 ? '-' : n);
const sg = c => (c === 0 ? '' : ` ${c > 0 ? '+' : '-'} ${Math.abs(c)}`);
const lineTeX = (mm, b) => `y = ${Q.of(mm).n === 0 ? Q.of(b).tex() : `${Q.of(mm).v === 1 ? '' : Q.of(mm).v === -1 ? '-' : Q.of(mm).tex()}x${Q.of(b).n === 0 ? '' : ` ${Q.of(b).n > 0 ? '+' : '-'} ${Q.of(b).abs().tex()}`}`}`;
// tangent line at x = a for value y0 and slope s (Q): returns lines and b
function tangentLines(a, y0, s) { a = Q.of(a); y0 = Q.of(y0); s = Q.of(s); const b = y0.sub(s.mul(a));
  return { b, s: [D(`y - ${y0.ptex()} = ${s.tex()}(x - ${a.ptex()})`), D(lineTeX(s, b))] }; }
// horizontal sign chart (MCV4U style): crit = sorted values (numbers or Q), signs = '+'/'-' for each interval
function signChart(crit, signs, label = "f'(x)") {
  const cr = crit.map(c => Q.of(typeof c === 'number' ? H.fracOf(c) : c));
  const head = [], row = [];
  for (let i = 0; i <= cr.length; i++) {
    const lo = i === 0 ? '-\\infty' : cr[i - 1].tex(), hi = i === cr.length ? '\\infty' : cr[i].tex();
    head.push(`⟪(${lo}, ${hi})⟫`); row.push(signs[i] === '+' ? '+' : '−');
    if (i < cr.length) { head.push(`⟪x = ${cr[i].tex()}⟫`); row.push('0'); }
  }
  return `<table class="vt chart"><tr><th>Interval</th>${head.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>⟪${label}⟫</th>${row.map(x => `<td><b>${x}</b></td>`).join('')}</tr></table>`;
}
const signsOf = (fn, crit) => { const pts = [-Infinity, ...crit.map(c => Q.of(c).v), Infinity], out = []; for (let i = 0; i < pts.length - 1; i++) { const lo = pts[i], hi = pts[i + 1], t = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2; out.push(fn(t) > 0 ? '+' : '-'); } return out; };
const ivList = (crit, signs, want) => { const cr = crit.map(c => Q.of(c)); const out = []; for (let i = 0; i <= cr.length; i++) if (signs[i] === want) out.push([i === 0 ? null : cr[i - 1], i === cr.length ? null : cr[i], 0, 0]); const merged = []; return out; };
// vectors
const vT = v => `[${v.map(x => (typeof x === 'number' ? (Number.isInteger(x) ? x : +x.toFixed(2)) : Q.of(x).tex())).join(', ')}]`;
const pT = (name, v) => `${name}(${v.join(', ')})`;
const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
const mag = a => Math.sqrt(dot(a, a));
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sqrtT = n => { const [o, i] = H.sqrtS(n); return i === 1 ? String(o) : `${o === 1 ? '' : o}\\sqrt{${i}}`; };
const deg = r => r * 180 / Math.PI, rad = d => d * Math.PI / 180;
const VN = n => `\\vec{${n}}`;
M.HC = { trim, addP, subP, scaleP, dP, powP, PT, fx, cf, sg, lineTeX, tangentLines, signChart, signsOf, ivList, vT, pT, dot, mag, cross, sqrtT, deg, rad, VN, setLessons };
})();
