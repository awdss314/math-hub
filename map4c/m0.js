/* Bossé MAP4C Worksheets: course outline, shared helpers and diagram drawing (SVG). Loads after ../mhf4u/bank.js. */
(function () {
'use strict';
const M = window.MHF4U, H = M.H;
for (const k of Object.keys(M.BANK)) delete M.BANK[k];
M.COURSE = { code: 'MAP4C', name: 'Foundations for College Mathematics', units: [
  { id: '1', name: 'Trigonometry', lessons: [] }, { id: '2', name: 'Measurement and Geometry', lessons: [] }, { id: '3', label: '3-4', name: 'Data and Statistics', lessons: [] },
  { id: '5', name: 'Graphical Models', lessons: [] }, { id: '6', name: 'Algebraic Models', lessons: [] }, { id: '7', label: '7-8', name: 'Personal Finance', lessons: [] }] };
const setLessons = (u, ls) => { M.COURSE.units.find(x => x.id === u).lessons = ls; };
const r1 = x => (Math.round(x * 10) / 10).toFixed(1), r2 = x => (Math.round(x * 100) / 100).toFixed(2);
const money = x => '\\$' + (Math.round(x * 100) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
const moneyT = x => '$' + (Math.round(x * 100) / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const big = x => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
const sinD = d => Math.sin(rad(d)), cosD = d => Math.cos(rad(d)), tanD = d => Math.tan(rad(d));

/* ---------- diagrams ---------- */
const INK = '#16233f', esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svgWrap = (w, h, body) => `<div class="fig"><svg viewBox="0 -6 ${w} ${h + 6}" width="${w}" height="${h}" role="img" aria-label="diagram" style="max-width:100%;height:auto"><g fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round" font-family="Atkinson Hyperlegible, Arial, sans-serif" font-size="14">${body}</g></svg></div>`;
const txt = (x, y, t, anchor = 'middle', extra = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke" ${extra}>${esc(t)}</text>`;
// triangle: pts [[x,y]x3] in any units (y up), names, sides labels for edges 01, 12, 20, angle labels at vertices, right = vertex index with a right angle
function tri(pts, o = {}) {
  const W = 300, Hh = 200, pad = 34; const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
  const s = Math.min((W - 2 * pad) / (maxx - minx || 1), (Hh - 2 * pad) / (maxy - miny || 1));
  const P = pts.map(([x, y]) => [pad + (x - minx) * s + ((W - 2 * pad) - (maxx - minx) * s) / 2, Hh - pad - (y - miny) * s - ((Hh - 2 * pad) - (maxy - miny) * s) / 2]);
  const G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  const away = (p, d) => { const dx = p[0] - G[0], dy = p[1] - G[1], L = Math.hypot(dx, dy) || 1; return [p[0] + dx / L * d, p[1] + dy / L * d]; };
  let b = `<polygon points="${P.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}"/>`;
  if (o.right !== undefined) { const i = o.right, A = P[i], B = P[(i + 1) % 3], Cc = P[(i + 2) % 3]; const u = (Q) => { const dx = Q[0] - A[0], dy = Q[1] - A[1], L = Math.hypot(dx, dy); return [dx / L * 11, dy / L * 11]; }; const a = u(B), c = u(Cc); b += `<path d="M${A[0] + a[0]},${A[1] + a[1]} L${A[0] + a[0] + c[0]},${A[1] + a[1] + c[1]} L${A[0] + c[0]},${A[1] + c[1]}" stroke-width="1.3"/>`; }
  (o.names || []).forEach((n, i) => { if (n) { const p = away(P[i], 14); b += txt(p[0], p[1], n, 'middle', 'font-weight="700"'); } });
  (o.sides || []).forEach((t, i) => { if (!t) return; const A = P[i], B = P[(i + 1) % 3]; const mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; const dx = mid[0] - G[0], dy = mid[1] - G[1], L = Math.hypot(dx, dy) || 1; b += txt(mid[0] + dx / L * 22, mid[1] + dy / L * 18, t); });
  (o.angles || []).forEach((t, i) => { if (!t) return; const A = P[i], dx = G[0] - A[0], dy = G[1] - A[1], L = Math.hypot(dx, dy); b += txt(A[0] + dx / L * 30, A[1] + dy / L * 26, t, 'middle', 'font-size="13"'); });
  return svgWrap(W, Hh, b);
}
// triangle from SAS etc: build coordinates from sides a=BC, b=CA, c=AB with A at origin, B on x-axis
const triFromSides = (a, b, c) => { const Ax = 0, Bx = c, cx = (b * b + c * c - a * a) / (2 * c), cy = Math.sqrt(Math.max(0, b * b - cx * cx)); return [[Ax, 0], [Bx, 0], [cx, cy]]; };
// 2-D and 3-D shapes for measurement questions
const dimArrow = (x1, y1, x2, y2, t, off = 0, side = 'above') => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke-width="1" stroke-dasharray="3 3"/>` + txt(mx + (side === 'right' ? 8 : side === 'left' ? -8 : 0), my + (side === 'above' ? -9 : side === 'below' ? 11 : 0), t, side === 'right' ? 'start' : side === 'left' ? 'end' : 'middle'); };
const SH = {
  rectSemi: (w, h) => svgWrap(260, 190, `<path d="M60,170 L200,170 L200,90 A70,70 0 0 0 60,90 Z"/>` + txt(130, 182, w) + txt(208, 130, h, 'start') + `<line x1="60" y1="90" x2="200" y2="90" stroke-dasharray="4 3" stroke-width="1"/>`),
  trap: (a, b, h) => svgWrap(260, 170, `<polygon points="80,40 180,40 230,150 30,150"/><line x1="80" y1="40" x2="80" y2="150" stroke-dasharray="4 3" stroke-width="1"/>` + txt(130, 28, a) + txt(130, 162, b) + txt(86, 95, h, 'start')),
  rectTri: (w, h, th) => svgWrap(260, 200, `<path d="M50,180 L210,180 L210,90 L130,30 L50,90 Z"/><line x1="50" y1="90" x2="210" y2="90" stroke-dasharray="4 3" stroke-width="1"/><line x1="130" y1="30" x2="130" y2="90" stroke-dasharray="4 3" stroke-width="1"/>` + txt(130, 192, w) + txt(218, 135, h, 'start') + txt(136, 62, th, 'start')),
  rectHole: (w, h, r) => svgWrap(260, 180, `<rect x="40" y="25" width="180" height="130"/><circle cx="130" cy="90" r="36"/><line x1="130" y1="90" x2="166" y2="90" stroke-width="1"/>` + txt(130, 168, w) + txt(228, 90, h, 'start') + txt(148, 80, r)),
  track: (l, d) => svgWrap(300, 160, `<path d="M90,30 L210,30 A50,50 0 0 1 210,130 L90,130 A50,50 0 0 1 90,30 Z"/><line x1="210" y1="30" x2="210" y2="130" stroke-dasharray="4 3" stroke-width="1"/>` + txt(150, 18, l) + txt(218, 80, d, 'start')),
  lshape: (a, b, c, d) => svgWrap(240, 200, `<path d="M40,30 L110,30 L110,110 L200,110 L200,170 L40,170 Z"/>` + txt(75, 18, a) + txt(30, 100, b, 'end') + txt(120, 182, c) + txt(208, 140, d, 'start')),
  cyl: (r, h, label = 'r') => svgWrap(220, 210, `<ellipse cx="110" cy="40" rx="60" ry="16"/><path d="M50,40 L50,170 A60,16 0 0 0 170,170 L170,40"/><path d="M50,170 A60,16 0 0 1 170,170" stroke-dasharray="4 3" stroke-width="1"/><line x1="110" y1="40" x2="170" y2="40" stroke-width="1"/>` + txt(140, 12, r) + txt(178, 105, h, 'start')),
  cone: (r, h) => svgWrap(220, 210, `<path d="M50,170 L110,30 L170,170"/><ellipse cx="110" cy="170" rx="60" ry="15"/><line x1="110" y1="30" x2="110" y2="170" stroke-dasharray="4 3" stroke-width="1"/><line x1="110" y1="170" x2="170" y2="170" stroke-width="1"/>` + txt(140, 198, r) + txt(116, 110, h, 'start')),
  sphere: (r) => svgWrap(200, 190, `<circle cx="100" cy="95" r="70"/><ellipse cx="100" cy="95" rx="70" ry="18" stroke-dasharray="4 3" stroke-width="1"/><line x1="100" y1="95" x2="170" y2="95" stroke-width="1"/>` + txt(135, 84, r)),
  prism: (l, w, h) => svgWrap(260, 200, `<path d="M40,70 L170,70 L170,170 L40,170 Z M40,70 L90,30 L220,30 L170,70 M220,30 L220,130 L170,170"/><path d="M40,170 L90,130 L220,130 M90,130 L90,30" stroke-dasharray="4 3" stroke-width="1"/>` + txt(105, 184, l) + txt(206, 160, w, 'start') + txt(30, 120, h, 'end')),
  pyramid: (b, h) => svgWrap(240, 210, `<path d="M40,170 L160,170 L200,130 M40,170 L120,30 L160,170 M120,30 L200,130"/><path d="M40,170 L80,130 L200,130 M80,130 L120,30 M120,30 L120,150" stroke-dasharray="4 3" stroke-width="1"/>` + txt(100, 184, b) + txt(126, 100, h, 'start')),
  house: (l, w, h, rh) => svgWrap(280, 220, `<path d="M40,110 L180,110 L180,200 L40,200 Z M40,110 L110,50 L180,110 M180,200 L240,160 L240,70 L180,110 M110,50 L170,10 L240,70"/>` + txt(110, 212, l) + txt(218, 190, w, 'start') + txt(30, 155, h, 'end') + txt(102, 80, rh, 'end')),
  tube: (l, d) => svgWrap(300, 130, `<path d="M80,25 L220,25 A40,40 0 0 1 220,105 L80,105 A40,40 0 0 1 80,25 Z"/><path d="M80,25 L80,105 M220,25 L220,105" stroke-dasharray="4 3" stroke-width="1"/>` + txt(150, 14, l) + txt(274, 65, d, 'start')),
  balls: (n, d) => svgWrap(140, 60 + 44 * n, `<rect x="30" y="20" width="80" height="${44 * n + 20}" rx="6"/>` + Array.from({ length: n }, (_, i) => `<circle cx="70" cy="${52 + 44 * i}" r="21"/>`).join('') + txt(70, 34 + 44 * n + 26, d)),
  frustum: (B, h, b, th) => svgWrap(240, 210, `<path d="M40,180 L160,180 L200,140 M40,180 L95,80 L135,80 L160,180 M135,80 L150,64 L200,140 M95,80 L110,64 L150,64"/><path d="M95,80 L120,20 L135,80 M110,64 L120,20 L150,64" stroke-dasharray="4 3" stroke-width="1"/>` + txt(100, 194, B) + txt(212, 170, h, 'start') + txt(115, 92, b) + txt(128, 40, th, 'start')),
  rectP: (l, w) => svgWrap(240, 150, `<rect x="40" y="30" width="160" height="90"/>` + txt(120, 134, l) + txt(208, 75, w, 'start')),
  wall: (l, w) => svgWrap(240, 160, `<line x1="20" y1="30" x2="220" y2="30" stroke-width="5"/><path d="M40,30 L40,130 L200,130 L200,30"/>` + txt(120, 16, 'wall') + txt(120, 144, l) + txt(208, 80, w, 'start')),
  box: (l, w, h) => svgWrap(240, 180, `<path d="M40,60 L150,60 L150,160 L40,160 Z M40,60 L80,25 L190,25 L150,60 M190,25 L190,125 L150,160"/>` + txt(95, 172, l) + txt(178, 150, w, 'start') + txt(30, 110, h, 'end'))
};
const TABLE = (head, rows) => `<table class="vt"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const VT = (xl, yl, xs, ys) => `<table class="vt"><tr><th>${xl}</th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>${yl}</th>${ys.map(y => `<td>${y}</td>`).join('')}</tr></table>`;
M.HM = { setLessons, r1, r2, money, moneyT, big, rad, deg, sinD, cosD, tanD, tri, triFromSides, SH, TABLE, VT };
})();
