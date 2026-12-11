/* MAP4C Unit 3-4 Data and Statistics, Unit 5 Graphical Models, Unit 6 Algebraic Models */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, X = M.HM;
const { Q, q, T, P, m, D, mc, num, nums, set, DESMOS } = H;
const { r1, r2, TABLE, VT } = X;
const n0 = v => num(v, 0.06);
const nn = (labels, v, tol = 0.06) => ({ t: 'nums', labels, v, tol });
const fmt = x => (Number.isInteger(x) ? String(x) : String(+x.toFixed(2)));
const U = {};

/* ================= UNIT 3-4 ================= */
const CLS = [['the heights of students in a class', 'One-variable'], ['the number of pets in each household on a street', 'One-variable'], ['the height and mass of each student in a class', 'Two-variable'], ['the hours studied and the test mark of each student', 'Two-variable'], ['the daily high temperature in July', 'One-variable'], ['the age of a car and its value', 'Two-variable'], ['the favourite sport of each student', 'One-variable'], ['the distance of a taxi ride and its cost', 'Two-variable']];
U['3.1'] = {
  e: [
    r => { const [d, ans] = r.pick(CLS);
      return { q: `Is this one-variable or two-variable data? A survey records ${d}.`, a: ans, s: [ans === 'One-variable' ? 'Only one quantity is measured for each item.' : 'Two quantities are measured for each item, so you can look for a relationship.', ans + '.'], c: mc(r, ans, ['One-variable', 'Two-variable']) }; }
  ],
  m: [
    r => { const n = r.pick([7, 8, 9, 10]), data = Array.from({ length: n }, () => r.i(2, 30)); const s = data.slice().sort((a, b) => a - b), mean = data.reduce((a, b) => a + b, 0) / n, med = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
      return { q: `Find the mean and the median of this data: ${data.join(', ')}. Round to two decimal places if needed.`, a: m(`\\bar{x} \\approx ${fmt(mean)},\\ \\text{median} = ${fmt(med)}`), s: [D(`\\bar{x} = \\frac{${data.reduce((a, b) => a + b, 0)}}{${n}}`), D(`\\approx ${fmt(mean)}`), `Sorted: ${s.join(', ')}`, n % 2 ? `The middle value is ${m(med)}.` : D(`\\text{median} = \\frac{${s[n / 2 - 1]} + ${s[n / 2]}}{2}`), ...(n % 2 ? [] : [D(`= ${fmt(med)}`)])], c: nn(['Mean', 'Median'], [mean, med], 0.006) }; }
  ],
  h: [
    r => { const w = r.pick([10, 20]), k = 5, f = Array.from({ length: k }, () => r.i(1, 12)); const mids = f.map((_, i) => i * w + w / 2), tot = f.reduce((a, b) => a + b, 0), mean = mids.reduce((s, x, i) => s + x * f[i], 0) / tot;
      return { q: `Estimate the mean number of minutes of exercise per day from this frequency table. Round to one decimal place.${TABLE(['Minutes', 'Frequency (days)'], f.map((v, i) => [`${i * w} to ${(i + 1) * w}`, v]))}`, a: m(`\\approx ${r1(mean)}\\text{ min}`), s: ['Use the midpoint of each interval:', D(`\\bar{x} \\approx \\frac{${mids.map((x, i) => `${x}(${f[i]})`).join(' + ')}}{${tot}}`), D(`= \\frac{${mids.reduce((s, x, i) => s + x * f[i], 0)}}{${tot}}`), D(`\\approx ${r1(mean)}`)], c: n0(mean) }; }
  ]
};
const IDV = [['the amount of fertilizer used', 'the height of a tomato plant'], ['the distance travelled', 'the cost of a taxi ride'], ['the hours of practice', 'the number of free throws made'], ['the temperature outside', 'the number of ice cream cones sold'], ['the number of hours worked', 'the weekly pay']];
const strength = rv => { const a = Math.abs(rv), dir = rv > 0 ? 'positive' : 'negative'; return a >= 0.67 ? `Strong ${dir}` : a >= 0.33 ? `Moderate ${dir}` : a > 0 ? `Weak ${dir}` : 'No correlation'; };
const corr = (xs, ys) => { const n = xs.length, mx = xs.reduce((a, b) => a + b) / n, my = ys.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0, syy = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; syy += (ys[i] - my) ** 2; }); return { r: sxy / Math.sqrt(sxx * syy), m: sxy / sxx, b: my - sxy / sxx * mx }; };
U['3.2'] = {
  e: [
    r => { const [iv, dv] = r.pick(IDV), ask = r.pick(['independent', 'dependent']); const ans = ask === 'independent' ? iv : dv;
      return { q: `Is there a relationship between ${iv} and ${dv}? Identify the ${ask} variable.`, a: ans.charAt(0).toUpperCase() + ans.slice(1), s: [`The independent variable affects the other one; the dependent variable responds. Here ${dv} depends on ${iv}.`], c: mc(r, ans.charAt(0).toUpperCase() + ans.slice(1), [iv, dv].map(v => v.charAt(0).toUpperCase() + v.slice(1))) }; }
  ],
  m: [
    r => { const rv = +(r.nz(-99, 99) / 100).toFixed(2); const ans = strength(rv);
      return { q: `A scatter plot has a correlation coefficient of ${m('r = ' + rv)}. Describe the correlation.`, a: ans, s: [`${m('|r| \\ge 0.67')}: strong; ${m('0.33 \\le |r| < 0.67')}: moderate; ${m('|r| < 0.33')}: weak. The sign gives the direction.`, ans + '.'], c: mc(r, ans, ['Strong positive', 'Moderate positive', 'Weak positive', 'Strong negative', 'Moderate negative', 'Weak negative'].filter(o => o !== ans).slice(0, 3)) }; }
  ],
  h: [
    r => { const n = 7, s = r.nz(-4, 4), b = r.i(10, 50), xs = Array.from({ length: n }, (_, i) => 2 + i * r.i(1, 2)), ys = xs.map(x => Math.round(s * x + b + r.i(-6, 6))); const C = corr(xs, ys);
      return { q: `${DESMOS}Find the correlation coefficient for this data, to two decimal places, and describe the correlation.${VT('x', 'y', xs, ys)}`, a: `${m('r \\approx ' + C.r.toFixed(2))}; ${strength(C.r).toLowerCase()}`, s: ['Enter the data in a Desmos table and use the regression ' + m('y_1 \\sim mx_1 + b') + '.', D(`r \\approx ${C.r.toFixed(2)}`), strength(C.r) + ' correlation.'], c: num(C.r, 0.011) }; }
  ]
};
U['3.3'] = {
  e: [
    r => { const lo = r.i(1, 5), hi = lo + r.i(5, 10), x = r.f() < 0.5 ? r.i(lo + 1, hi - 1) : hi + r.i(2, 8); const ans = x <= hi && x >= lo ? 'Interpolation' : 'Extrapolation';
      return { q: `Data were collected for areas from ${lo} m² to ${hi} m² of wall. To predict the paint needed for ${x} m², would you use interpolation or extrapolation?`, a: ans, s: [ans === 'Interpolation' ? `${x} m² is inside the data range, so this is interpolation.` : `${x} m² is outside the data range, so this is extrapolation.`], c: mc(r, ans, ['Interpolation', 'Extrapolation']) }; }
  ],
  m: [
    r => { const mm = +(r.nz(-30, 30) / 10).toFixed(1), b = r.i(5, 60), x = r.i(2, 20), y = mm * x + b;
      return { q: `The line of best fit for a set of data is ${m(`y = ${mm}x + ${b}`)}. Predict ${m('y')} when ${m('x = ' + x)}.`, a: m(`y = ${r1(y)}`), s: [D(`y = ${mm}(${x}) + ${b}`), D(`= ${r1(y)}`)], c: n0(y) }; }
  ],
  h: [
    r => { const n = 6, s = +(r.nz(-40, 40) / 10).toFixed(1), b = r.i(5, 40), xs = Array.from({ length: n }, (_, i) => 1 + 2 * i), ys = xs.map(x => +(s * x + b + r.i(-3, 3)).toFixed(0)); const C = corr(xs, ys);
      return { q: `${DESMOS}Find the equation of the line of best fit for this data. Round to two decimal places.${VT('x', 'y', xs, ys)}`, a: m(`y \\approx ${C.m.toFixed(2)}x ${C.b < 0 ? '-' : '+'} ${Math.abs(C.b).toFixed(2)}`), s: ['Use the Desmos regression ' + m('y_1 \\sim mx_1 + b') + ':', D(`m \\approx ${C.m.toFixed(2)}`), D(`b \\approx ${C.b.toFixed(2)}`), D(`y \\approx ${C.m.toFixed(2)}x ${C.b < 0 ? '-' : '+'} ${Math.abs(C.b).toFixed(2)}`)], c: nn(['Slope m', 'Intercept b'], [C.m, C.b], 0.011) }; }
  ]
};
const median = a => { const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; };
U['3.4'] = {
  e: [
    r => { const n = r.pick([9, 10, 11, 12]), data = Array.from({ length: n }, () => r.i(10, 60)); const s = data.slice().sort((a, b) => a - b), med = median(s);
      return { q: `Find the median of this data: ${data.join(', ')}.`, a: m(fmt(med)), s: [`Sorted: ${s.join(', ')}`, n % 2 ? `The middle (${(n + 1) / 2}th) value is ${m(med)}.` : D(`\\text{median} = \\frac{${s[n / 2 - 1]} + ${s[n / 2]}}{2}`), ...(n % 2 ? [] : [D(`= ${fmt(med)}`)])], c: num(med) }; }
  ],
  m: [
    r => { const n = r.pick([10, 12, 11]), data = Array.from({ length: n }, () => r.i(2, 60)); const s = data.slice().sort((a, b) => a - b); const lo = s.slice(0, Math.floor(n / 2)), hi = s.slice(Math.ceil(n / 2)); const q1 = median(lo), q3 = median(hi);
      return { q: `Find the first quartile and the third quartile of the data: ${data.join(', ')}.`, a: m(`Q_{1} = ${fmt(q1)},\\ Q_{3} = ${fmt(q3)}`), s: [`Sorted: ${s.join(', ')}`, `${m('Q_1')} is the median of ${lo.join(', ')}:`, ...(lo.length % 2 ? [D(`Q_{1} = ${q1}`)] : [D(`Q_{1} = \\frac{${lo[lo.length / 2 - 1]} + ${lo[lo.length / 2]}}{2}`), D(`Q_{1} = ${fmt(q1)}`)]), `${m('Q_3')} is the median of ${hi.join(', ')}:`, ...(hi.length % 2 ? [D(`Q_{3} = ${q3}`)] : [D(`Q_{3} = \\frac{${hi[hi.length / 2 - 1]} + ${hi[hi.length / 2]}}{2}`), D(`Q_{3} = ${fmt(q3)}`)])], c: nn(['Q1', 'Q3'], [q1, q3], 1e-6) }; }
  ],
  h: [
    r => { const n = r.pick([12, 15, 16, 20]), p = r.pick([25, 30, 60, 70, 75, 80, 90]), data = r.shuffle(r.distinct(n, 20, 99)); const s = data.slice().sort((a, b) => a - b); const below = Math.floor(n * p / 100 + 1e-9), val = s[below];
      return { q: `Times (minutes) for ${n} runners: ${data.join(', ')}. What time is at the ${p}th percentile?`, a: m(`${val}\\text{ min}`), s: [D(`${n} \\times ${p / 100} = ${+(n * p / 100).toFixed(2)}`), Number.isInteger(n * p / 100) ? `${below} times are below it, so it is value number ${below + 1} in the sorted list.` : `Round down: ${below} times are below it, so it is value number ${below + 1} in the sorted list.`, `Sorted: ${s.join(', ')}`, `${m('\\therefore')} ${val} minutes.`], c: num(val) }; }
  ]
};

/* ================= UNIT 5 ================= */
const TRENDS = [['A cup of hot chocolate cools quickly at first, then more slowly.', 'Decreasing at a decreasing rate'], ['A car speeds up as it leaves a stop sign.', 'Increasing at an increasing rate'], ['A balloon is filled with air at a steady rate.', 'Increasing at a constant rate'], ['A phone battery drains at a steady rate.', 'Decreasing at a constant rate'], ['A new video gets more and more views each day.', 'Increasing at an increasing rate'], ['A runner tires: their distance increases, but more slowly over time.', 'Increasing at a decreasing rate']];
const RATES = ['Increasing at an increasing rate', 'Increasing at a constant rate', 'Increasing at a decreasing rate', 'Decreasing at an increasing rate', 'Decreasing at a constant rate', 'Decreasing at a decreasing rate'];
const diffs = a => a.slice(1).map((v, i) => +(v - a[i]).toFixed(4));
U['5.1'] = {
  e: [
    r => { const [d, ans] = r.pick(TRENDS); return { q: `Describe the trend: ${d}`, a: ans, s: [ans + '.'], c: mc(r, ans, r.shuffle(RATES.filter(o => o !== ans)).slice(0, 3)) }; }
  ],
  m: [
    r => { const kind = r.i(0, 2), xs = [0, 1, 2, 3, 4, 5], a = r.i(2, 6), b = r.i(5, 40); const ys = xs.map(x => kind === 0 ? b + a * x : kind === 1 ? b + x * x * a / 2 : b + 30 - (5 - x) * (5 - x) * a / 2).map(v => +v.toFixed(1)); const d = diffs(ys); const ans = kind === 0 ? 'Increasing at a constant rate' : kind === 1 ? 'Increasing at an increasing rate' : 'Increasing at a decreasing rate';
      return { q: `Describe how ${m('y')} changes in this table.${VT('x', 'y', xs, ys)}`, a: ans, s: [`First differences: ${d.join(', ')}`, kind === 0 ? 'The differences are equal: a constant rate.' : kind === 1 ? 'The differences are getting larger: the rate is increasing.' : 'The differences are getting smaller: the rate is decreasing.'], c: mc(r, ans, RATES.slice(0, 3).filter(o => o !== ans).concat(['Decreasing at a constant rate'])) }; }
  ],
  h: [
    r => { const temps = [r.i(14, 17)]; const pattern = r.shuffle(['up', 'flat', 'down']); const segs = [], hrs = [0]; let t = 0; for (const p of pattern) { const len = r.i(2, 4); t += len; hrs.push(t); const last = temps[temps.length - 1]; temps.push(p === 'up' ? last + r.i(3, 6) : p === 'down' ? last - r.i(3, 6) : last); segs.push(p); }
      const rates = segs.map((_, i) => (temps[i + 1] - temps[i]) / (hrs[i + 1] - hrs[i]));
      return { q: `An office's temperature (°C) is recorded at these times. Calculate the rate of change in each time period, to two decimal places.${VT('Time (h)', 'Temperature (°C)', hrs, temps)}`, a: rates.map((v, i) => m(`${hrs[i]}\\text{ to } ${hrs[i + 1]}\\text{ h: } ${r2(v)}`)).join('; ') + ' °C/h', s: rates.map((v, i) => D(`\\frac{${temps[i + 1]} - ${temps[i]}}{${hrs[i + 1]} - ${hrs[i]}} \\approx ${r2(v)}`.replace(/ \\approx /, '').concat('')).replace(/$/, '')).flatMap((l, i) => [D(`\\text{rate} = \\frac{${temps[i + 1]} - ${temps[i]}}{${hrs[i + 1]} - ${hrs[i]}}`), D(`\\approx ${r2(rates[i])}\\ ^{\\circ}\\text{C/h}`)]), c: nn(rates.map((_, i) => `${hrs[i]} to ${hrs[i + 1]} h`), rates, 0.006) }; }
  ]
};
U['5.2'] = {
  e: [
    r => { const [x1, x2] = r.distinct(2, 0, 12).sort((a, b) => a - b), y1 = r.i(-20, 40), y2 = r.i(-20, 40), rt = (y2 - y1) / (x2 - x1);
      return { q: `Determine the average rate of change between ${m(`(${x1}, ${y1})`)} and ${m(`(${x2}, ${y2})`)}, where ${m('x')} is time in seconds and ${m('y')} is altitude in metres. Round to two decimal places.`, a: m(`${r2(rt)}\\text{ m/s}`), s: [D(`\\text{rate} = \\frac{${y2} - ${P(y1)}}{${x2} - ${x1}}`), D(`= \\frac{${y2 - y1}}{${x2 - x1}}`), D(`\\approx ${r2(rt)}\\text{ m/s}`)], c: num(rt, 0.006) }; }
  ],
  m: [
    r => { const rate = r.pick([15, 16.5, 17.25, 18, 22]), hrs = [5, 10, 15, 20, 25], pay = hrs.map(h => +(rate * h).toFixed(2)); const [i, j] = r.distinct(2, 0, 4).sort((a, b) => a - b);
      return { q: `The table shows earnings for hours worked. Name the units of the rate of change and determine the average rate of change from ${hrs[i]} h to ${hrs[j]} h.${VT('Hours worked', 'Earnings ($)', hrs, pay)}`, a: m(`\\$${rate.toFixed(2)}\\text{ per hour}`), s: [D(`\\text{rate} = \\frac{${pay[j]} - ${pay[i]}}{${hrs[j]} - ${hrs[i]}}`), D(`= ${rate.toFixed(2)}`), 'The units are dollars per hour: the hourly rate of pay.'], c: num(rate, 0.006) }; }
  ],
  h: [
    r => { const r1v = r.pick([15, 18, 20]), r2v = r1v * 1.5, base = r.pick([35, 40, 44]), h1 = r.i(10, base - 5), h2 = base + r.i(2, 10); const pay = h => (h <= base ? r1v * h : r1v * base + r2v * (h - base));
      return { q: `A job pays ${m(`\\$${r1v}`)} per hour up to ${base} hours a week and overtime after that. A worker earns ${m(`\\$${pay(h1)}`)} for ${h1} h and ${m(`\\$${pay(h2)}`)} for ${h2} h. Find the overtime rate of pay.`, a: m(`\\$${r2v.toFixed(2)}\\text{ per hour}`), s: [D(`\\text{pay for ${base} h} = ${r1v}(${base})`), D(`= ${r1v * base}`), D(`\\text{overtime rate} = \\frac{${pay(h2)} - ${r1v * base}}{${h2} - ${base}}`), D(`= ${r2v.toFixed(2)}`)], c: num(r2v, 0.006) }; }
  ]
};
const EQS = [['y = 4x - 3', 'Linear'], ['y = 7 - \\frac{1}{2}x', 'Linear'], ['y = 3x^{2} - 2', 'Quadratic'], ['y = 2x^{2} + 5x', 'Quadratic'], ['y = 5(2)^{x}', 'Exponential'], ['y = 6x', 'Linear'], ['y = 800(0.91)^{x}', 'Exponential'], ['y = -4.9x^{2} + 20x', 'Quadratic']];
function tableOf(r, kind) { const xs = [0, 1, 2, 3, 4, 5]; const a = r.i(2, 5), b = r.i(1, 9); const ys = xs.map(x => kind === 'Linear' ? b + a * x : kind === 'Quadratic' ? b + a * x * x : b * (a ** x) / (a > 3 ? 2 : 1)).map(v => +v.toFixed(2)); return { xs, ys }; }
function kindSol(xs, ys) { const d1 = diffs(ys), d2 = diffs(d1), rt = ys.slice(1).map((v, i) => +(v / ys[i]).toFixed(3)); return [`First differences: ${d1.join(', ')}`, `Second differences: ${d2.join(', ')}`, `Ratios: ${rt.join(', ')}`]; }
U['5.3'] = {
  e: [
    r => { const [e, k] = r.pick(EQS); const ans = k === 'Linear' ? 'Yes' : 'No'; return { q: `Does ${m(e)} model a linear relation?`, a: ans, s: [k === 'Linear' ? 'The highest power of x is 1, so it is linear.' : `It is ${k.toLowerCase()}, not linear.`], c: mc(r, ans, ['Yes', 'No']) }; }
  ],
  m: [
    r => { const k = r.pick(['Linear', 'Quadratic', 'Linear', 'Exponential']); const { xs, ys } = tableOf(r, k); const ans = k === 'Linear' ? 'Yes' : 'No';
      return { q: `Does this table of values model a linear relation? How do you know?${VT('x', 'y', xs, ys)}`, a: ans, s: [`First differences: ${diffs(ys).join(', ')}`, k === 'Linear' ? 'The first differences are constant, so the relation is linear.' : 'The first differences are not constant, so the relation is not linear.'], c: mc(r, ans, ['Yes', 'No']) }; }
  ],
  h: [
    r => { const fixed = r.pick([400, 500, 750, 1200]), per = r.pick([25, 32, 40, 45]), n1 = r.i(20, 60), n2 = n1 + r.i(20, 80);
      return { q: `The total cost of a banquet is ${m(`\\$${fixed + per * n1}`)} for ${n1} people and ${m(`\\$${fixed + per * n2}`)} for ${n2} people. The cost is linear. Find the rate of change (cost per person) and the vertical intercept (fixed cost).`, a: m(`\\$${per}\\text{ per person},\\ \\$${fixed}\\text{ fixed}`), s: [D(`\\text{rate} = \\frac{${fixed + per * n2} - ${fixed + per * n1}}{${n2} - ${n1}}`), D(`= ${per}`), D(`${fixed + per * n1} = ${per}(${n1}) + b`), D(`b = ${fixed}`)], c: nn(['Cost per person ($)', 'Fixed cost ($)'], [per, fixed], 0.006) }; }
  ]
};
U['5.4'] = {
  e: [
    r => { const [e, k] = r.pick(EQS); const ans = k === 'Quadratic' ? 'Yes' : 'No'; return { q: `Does ${m(e)} model a quadratic relation?`, a: ans, s: [k === 'Quadratic' ? 'The highest power of x is 2, so it is quadratic.' : `It is ${k.toLowerCase()}, not quadratic.`], c: mc(r, ans, ['Yes', 'No']) }; }
  ],
  m: [
    r => { const k = r.pick(['Quadratic', 'Linear', 'Quadratic', 'Exponential']); const { xs, ys } = tableOf(r, k); const ans = k === 'Quadratic' ? 'Yes' : 'No'; const d1 = diffs(ys), d2 = diffs(d1);
      return { q: `Does this table of values model a quadratic relation? How do you know?${VT('x', 'y', xs, ys)}`, a: ans, s: [`First differences: ${d1.join(', ')}`, `Second differences: ${d2.join(', ')}`, k === 'Quadratic' ? 'The second differences are constant (and not zero), so the relation is quadratic.' : 'The second differences are not constant and non-zero, so it is not quadratic.'], c: mc(r, ans, ['Yes', 'No']) }; }
  ],
  h: [
    r => { const v = r.i(10, 25), h0 = r.i(1, 10), t = +(r.i(5, 30) / 10).toFixed(1), h = -4.9 * t * t + v * t + h0; if (h < 0) return null;
      return { q: `The height of a kicked ball, in metres, is ${m(`h = -4.9t^{2} + ${v}t + ${h0}`)}, where ${m('t')} is the time in seconds. Find the height at ${m(`t = ${t}`)} s. Round to one decimal place.`, a: m(`h \\approx ${r1(h)}\\text{ m}`), s: [D(`h = -4.9(${t})^{2} + ${v}(${t}) + ${h0}`), D(`\\approx ${r1(h)}\\text{ m}`)], c: n0(h) }; },
    r => { const keep = r.pick(['r', 'h']); const ans = keep === 'r' ? 'Keep r constant: V and h are then linear.' : 'Keep h constant: V and r are then quadratic.';
      return { q: `The volume of a cone is ${m('V = \\frac{1}{3}\\pi r^{2}h')}. Which variable should you keep constant to get a ${keep === 'r' ? 'linear' : 'quadratic'} relationship?`, a: ans, s: [keep === 'r' ? 'With r constant, V is a constant times h (power 1): linear.' : 'With h constant, V is a constant times r² (power 2): quadratic.'], c: mc(r, ans, ['Keep r constant: V and h are then linear.', 'Keep h constant: V and r are then quadratic.', 'Keep h constant: V and r are then linear.', 'Keep r constant: V and h are then quadratic.']) }; }
  ]
};
U['5.5'] = {
  e: [
    r => { const grow = r.f() < 0.5, pct = r.pick([2.5, 3, 4.5, 6.2, 8, 9, 12, 15]), b = grow ? 1 + pct / 100 : 1 - pct / 100, P0 = r.pick([800, 1500, 3500, 12000]);
      return { q: `Determine the ${grow ? 'growth' : 'decay'} factor and the ${grow ? 'growth' : 'decay'} rate in ${m(`A = ${P0}(${+b.toFixed(4)})^{n}`)}.`, a: `factor ${m(+b.toFixed(4))}, rate ${m(pct + '\\%')}`, s: [`The ${grow ? 'growth' : 'decay'} factor is the base: ${m(+b.toFixed(4))}.`, D(`\\text{rate} = |${+b.toFixed(4)} - 1|`), D(`= ${+(pct / 100).toFixed(4)}`), D(`= ${pct}\\%`)], c: nn(['Factor', 'Rate (%)'], [+b.toFixed(4), pct], 0.006) }; }
  ],
  m: [
    r => { const S = r.pick([['A gym membership increases by $2 every year.', 'Linear growth'], ['The number of followers of a new account triples every month.', 'Exponential growth'], ['Ana earns $16/h at her job.', 'Linear growth'], ['A car loses 15% of its value each year.', 'Exponential decay'], ['A candle burns down 2 cm every hour.', 'Linear decay'], ['A bacteria population doubles every 3 hours.', 'Exponential growth']]);
      return { q: `Does this situation represent linear or exponential change? ${S[0]}`, a: S[1], s: [S[1].startsWith('Linear') ? 'The same amount is added or subtracted each time period.' : 'The amount is multiplied by the same factor each time period.', S[1] + '.'], c: mc(r, S[1], ['Linear growth', 'Exponential growth', 'Linear decay', 'Exponential decay']) }; }
  ],
  h: [
    r => { const P0 = r.pick([1000, 2500, 5000]), pct = r.pick([3, 4, 5, 6]), n = r.i(3, 15), A = P0 * (1 + pct / 100) ** n;
      return { q: `A town of ${P0} people grows by ${pct}% per year, so ${m(`P = ${P0}(1.${String(pct).padStart(2, '0')})^{n}`)}. Find the population after ${n} years, to the nearest person.`, a: m(`P \\approx ${Math.round(A)}`), s: [D(`P = ${P0}(1.${String(pct).padStart(2, '0')})^{${n}}`), D(`\\approx ${Math.round(A)}`)], c: num(A, 0.6) }; },
    r => { const k = r.pick(['Exponential', 'Linear', 'Exponential']); const { xs, ys } = tableOf(r, k); const ans = k === 'Exponential' ? 'Yes' : 'No';
      return { q: `Does this table of values model an exponential relation? How do you know?${VT('x', 'y', xs, ys)}`, a: ans, s: [`Ratios of consecutive y-values: ${ys.slice(1).map((v, i) => +(v / ys[i]).toFixed(3)).join(', ')}`, k === 'Exponential' ? 'The ratios are constant, so the relation is exponential.' : 'The ratios are not constant, so it is not exponential.'], c: mc(r, ans, ['Yes', 'No']) }; }
  ]
};
U['5.6'] = {
  e: [
    r => { const k = r.pick(['Linear', 'Quadratic', 'Exponential']); const { xs, ys } = tableOf(r, k);
      return { q: `What type of regression (linear, quadratic or exponential) should be used for this data?${VT('x', 'y', xs, ys)}`, a: k, s: [...kindSol(xs, ys), k === 'Linear' ? 'Constant first differences: linear.' : k === 'Quadratic' ? 'Constant second differences: quadratic.' : 'Constant ratios: exponential.'], c: mc(r, k, ['Linear', 'Quadratic', 'Exponential']) }; }
  ],
  m: [
    r => { const rs = [1, 2, 3, 4, 5], SA = rs.map(x => +(4 * Math.PI * x * x).toFixed(1));
      return { q: `A company makes spherical balloons. The table shows how the surface area changes as the radius changes. What type of relationship is this?${VT('Radius (cm)', 'Surface area (cm²)', rs, SA)}`, a: 'Quadratic', s: [`Second differences: ${diffs(diffs(SA)).join(', ')} (about the same)`, `This agrees with ${m('SA = 4\\pi r^{2}')}, which has ${m('r^{2}')}: quadratic.`], c: mc(r, 'Quadratic', ['Linear', 'Quadratic', 'Exponential']) }; }
  ],
  h: [
    r => { const P0 = r.pick([500, 1000, 2000]), i = r.pick([0.03, 0.04, 0.05, 0.06]), yrs = [0, 1, 2, 3, 4, 5], A = yrs.map(n => +(P0 * (1 + i) ** n).toFixed(2));
      return { q: `Mei's account balance is shown for several years. What type of relationship seems to exist between the amount and the number of years?${VT('Years', 'Amount ($)', yrs, A)}`, a: 'Exponential', s: [`Ratios: ${A.slice(1).map((v, k) => +(v / A[k]).toFixed(3)).join(', ')} (constant)`, `This agrees with ${m('A = P(1 + i)^{n}')}: exponential.`], c: mc(r, 'Exponential', ['Linear', 'Quadratic', 'Exponential']) }; }
  ]
};

/* ================= UNIT 6 ================= */
U['6.1'] = {
  e: [
    r => { const V = r.i(4, 40), D0 = +(r.i(5, 120) / 10).toFixed(1), Mv = +(V * D0).toFixed(1);
      return { q: `The density of an object is ${m('D = \\frac{M}{V}')}. Determine the density when ${m(`M = ${Mv}`)} g and ${m(`V = ${V}`)} cm³.`, a: m(`D = ${D0}\\text{ g/cm}^{3}`), s: [D(`D = \\frac{${Mv}}{${V}}`), D(`= ${D0}\\text{ g/cm}^{3}`)], c: num(D0, 0.006) }; },
    r => { const Tt = r.i(-30, 40), S = 0.6 * Tt + 331.5;
      return { q: `The speed of sound in air is ${m('S = 0.6T + 331.5')} m/s, where ${m('T')} is the temperature in °C. Find the speed at ${Tt}°C.`, a: m(`S = ${r1(S)}\\text{ m/s}`), s: [D(`S = 0.6(${Tt}) + 331.5`), D(`= ${r1(S)}\\text{ m/s}`)], c: n0(S) }; }
  ],
  m: [
    r => { const F = r.i(-20, 100), Cc = 5 * (F - 32) / 9;
      return { q: `The formula ${m('C = \\frac{5(F - 32)}{9}')} converts °F to °C. Convert ${F}°F to °C. Round to one decimal place.`, a: m(`C \\approx ${r1(Cc)}^{\\circ}\\text{C}`), s: [D(`C = \\frac{5(${F} - 32)}{9}`), D(`= \\frac{${5 * (F - 32)}}{9}`), D(`\\approx ${r1(Cc)}`)], c: n0(Cc) }; },
    r => { const n = r.i(4, 20), G = n * (n - 1) / 2;
      return { q: `In a round-robin tournament, the number of games is ${m('G = \\frac{n(n - 1)}{2}')} for ${m('n')} teams. How many games are needed for ${n} teams?`, a: m(`G = ${G}`), s: [D(`G = \\frac{${n}(${n} - 1)}{2}`), D(`= ${G}`)], c: num(G) }; }
  ],
  h: [
    r => { const a = +(r.i(5, 40) / 10).toFixed(1), b = r.i(3, 20), V = 2 * Math.PI ** 2 * a * a * b;
      return { q: `The volume of a torus (a ring shape) is ${m('V = 2\\pi^{2}a^{2}b')}. A pool ring has ${m(`a = ${a}`)} cm and ${m(`b = ${b}`)} cm. Find its volume, to one decimal place.`, a: m(`V \\approx ${r1(V)}\\text{ cm}^{3}`), s: [D(`V = 2\\pi^{2}(${a})^{2}(${b})`), D(`\\approx ${r1(V)}\\text{ cm}^{3}`)], c: n0(V) }; },
    r => { const t = r.pick([4, 5, 6, 8]), w = r.pick([8, 10, 12]), L = +(r.i(10, 40) / 10).toFixed(1), V = t / 100 * w * L * 1000, M0 = V * 2.4;
      return { q: `A contractor lays ${t} cm of asphalt on a road ${w} m wide and ${L} km long. Each cubic metre has a mass of 2.4 t. How many tonnes should be ordered?`, a: m(`${r1(M0)}\\text{ t}`), s: [D(`V = ${t / 100}(${w})(${L * 1000})`), D(`= ${r1(V)}\\text{ m}^{3}`), D(`\\text{mass} = ${r1(V)}(2.4)`), D(`= ${r1(M0)}\\text{ t}`)], c: n0(M0) }; }
  ]
};
U['6.2'] = {
  e: [
    r => { const a = r.nz(2, 9), x = r.i(-10, 15), b = r.i(-20, 20), c = a * x + b;
      return { q: `Solve for ${m('x')}: ${m(`${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c}`)}`, a: m('x = ' + x), s: [D(`${a}x = ${c} ${b < 0 ? '+' : '-'} ${Math.abs(b)}`), D(`${a}x = ${c - b}`), D(`x = ${x}`)], c: num(x) }; }
  ],
  m: [
    r => { const a = r.i(2, 5), x = r.i(2, 12), b = r.i(1, 20), c = a * x * x - b;
      return { q: `Solve for ${m('x')} (${m('x > 0')}): ${m(`${a}x^{2} - ${b} = ${c}`)}`, a: m('x = ' + x), s: [D(`${a}x^{2} = ${c + b}`), D(`x^{2} = ${x * x}`), D(`x = \\sqrt{${x * x}}`), D(`x = ${x}`)], c: num(x) }; },
    r => { const F = r.pick([['V = \\pi r^{2}h', 'h', 'h = \\frac{V}{\\pi r^{2}}', ['h = V - \\pi r^{2}', 'h = \\frac{\\pi r^{2}}{V}', 'h = V\\pi r^{2}']], ['P = IV', 'I', 'I = \\frac{P}{V}', ['I = P - V', 'I = PV', 'I = \\frac{V}{P}']], ['A = P + Prt', 'r', 'r = \\frac{A - P}{Pt}', ['r = \\frac{A}{Pt} - P', 'r = A - P - Pt', 'r = \\frac{Pt}{A - P}']], ['d = vt', 't', 't = \\frac{d}{v}', ['t = dv', 't = d - v', 't = \\frac{v}{d}']]]);
      return { q: `Rearrange ${m(F[0])} to isolate ${m(F[1])}.`, a: m(F[2]), s: [D(F[0]), D(F[2])], c: mc(r, F[2], F[3]) }; }
  ],
  h: [
    r => { const rr = r.i(2, 10), h = r.i(3, 20), V = +(Math.PI * rr * rr * h).toFixed(1); const hh = V / (Math.PI * rr * rr);
      return { q: `A cylinder has a volume of ${V} cm³ and a radius of ${rr} cm. Rearrange ${m('V = \\pi r^{2}h')} to find the height, to one decimal place.`, a: m(`h \\approx ${r1(hh)}\\text{ cm}`), s: [D(`h = \\frac{V}{\\pi r^{2}}`), D(`= \\frac{${V}}{\\pi(${rr})^{2}}`), D(`\\approx ${r1(hh)}\\text{ cm}`)], c: n0(hh) }; },
    r => { const A = r.i(20, 500), rr = Math.sqrt(A / Math.PI);
      return { q: `A circle has an area of ${A} m². Rearrange ${m('A = \\pi r^{2}')} to find the radius, to one decimal place.`, a: m(`r \\approx ${r1(rr)}\\text{ m}`), s: [D(`r^{2} = \\frac{A}{\\pi}`), D(`r = \\sqrt{\\frac{${A}}{\\pi}}`), D(`r \\approx ${r1(rr)}\\text{ m}`)], c: n0(rr) }; }
  ]
};
const powT = (b, e) => (e === 1 ? String(b) : `${b}^{${e}}`);
const posPow = (b, e) => (e >= 0 ? powT(b, e) : `\\frac{1}{${powT(b, -e)}}`);
U['6.3'] = {
  e: [
    r => { const b = r.pick([2, 3, 5, 7, 'b', 'x']), p = r.nz(-6, 8), qq = r.nz(-6, 8), e = p + qq; if (e === 0) return null;
      return { q: `Simplify as a single power with a positive exponent: ${m(`${powT(b, p)} \\times ${powT(b, qq)}`)}`, a: m(posPow(b, e)), s: ['Add the exponents:', D(`= ${b}^{${p} + ${P(qq)}}`), D(`= ${powT(b, e)}`), ...(e < 0 ? [D(`= ${posPow(b, e)}`)] : [])], c: nums(['Exponent of the single power (before making it positive)'], [e]) }; }
  ],
  m: [
    r => { const b = r.pick([2, 3, 'k', 'y']), p = r.nz(-5, 12), qq = r.nz(-5, 12), e = p - qq; if (e === 0) return null;
      return { q: `Simplify as a single power with a positive exponent: ${m(`\\frac{${powT(b, p)}}{${powT(b, qq)}}`)}`, a: m(posPow(b, e)), s: ['Subtract the exponents:', D(`= ${b}^{${p} - ${P(qq)}}`), D(`= ${powT(b, e)}`), ...(e < 0 ? [D(`= ${posPow(b, e)}`)] : [])], c: nums(['Exponent of the single power (before making it positive)'], [e]) }; }
  ],
  h: [
    r => { const b = r.pick([2, 3, 'a']), p = r.nz(-4, 4), n = r.nz(-3, 3), k = r.nz(-5, 6), j = r.nz(-5, 6), e = p * n + k - j; if (e === 0) return null;
      return { q: `Simplify: ${m(`\\frac{(${powT(b, p)})^{${n}} \\times ${powT(b, k)}}{${powT(b, j)}}`)}`, a: m(posPow(b, e)), s: [D(`= \\frac{${b}^{${p * n}} \\times ${powT(b, k)}}{${powT(b, j)}}`), D(`= ${b}^{${p * n} + ${P(k)} - ${P(j)}}`), D(`= ${powT(b, e)}`), ...(e < 0 ? [D(`= ${posPow(b, e)}`)] : [])], c: nums(['Exponent of the single power (before making it positive)'], [e]) }; }
  ]
};
const ROOTS = [[2, [4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144]], [3, [8, 27, 64, 125, 216, 1000]], [4, [16, 81, 256, 625]], [5, [32, 243, 3125]]];
const rootOf = (x, n) => Math.round(x ** (1 / n));
U['6.4'] = {
  e: [
    r => { const [n, L] = r.pick(ROOTS), x = r.pick(L), v = rootOf(x, n);
      return { q: `Evaluate without a calculator: ${m(`${x}^{\\frac{1}{${n}}}`)}`, a: m(String(v)), s: [D(`${x}^{\\frac{1}{${n}}} = \\sqrt${n === 2 ? '' : `[${n}]`}{${x}}`), D(`= ${v}`), `Check: ${m(`${v}^{${n}} = ${x}`)}`], c: num(v) }; }
  ],
  m: [
    r => { const [n, L] = r.pick(ROOTS), x = r.pick(L), k = r.i(2, 3), v = rootOf(x, n) ** k; if (k % n === 0) return null;
      return { q: `Evaluate without a calculator: ${m(`${x}^{\\frac{${k}}{${n}}}`)}`, a: m(String(v)), s: [D(`${x}^{\\frac{${k}}{${n}}} = \\left(\\sqrt${n === 2 ? '' : `[${n}]`}{${x}}\\right)^{${k}}`), D(`= ${rootOf(x, n)}^{${k}}`), D(`= ${v}`)], c: num(v) }; }
  ],
  h: [
    r => { const [n, L] = r.pick([[3, [8, 27, 64, 125]], [5, [32, 243]]]), x = r.pick(L), v = -rootOf(x, n);
      return { q: `Evaluate without a calculator: ${m(`(-${x})^{\\frac{1}{${n}}}`)}`, a: m(String(v)), s: [D(`(-${x})^{\\frac{1}{${n}}} = \\sqrt[${n}]{-${x}}`), D(`= ${v}`), `An odd root of a negative number is negative: ${m(`(${v})^{${n}} = -${x}`)}.`], c: num(v) }; }
  ]
};
U['6.5'] = {
  e: [
    r => { const [n, L] = r.pick(ROOTS), x = r.pick(L); const right = `${x}^{\\frac{1}{${n}}}`;
      return { q: `Rewrite using a rational exponent: ${m(`\\sqrt${n === 2 ? '' : `[${n}]`}{${x}}`)}`, a: m(right), s: [D(`\\sqrt${n === 2 ? '' : `[${n}]`}{${x}} = ${right}`)], c: mc(r, right, [`${x}^{${n}}`, `${n}^{\\frac{1}{${x}}}`, `${x}^{-${n}}`]) }; }
  ],
  m: [
    r => { const [n, L] = r.pick(ROOTS), x = r.pick(L), v = rootOf(x, n);
      return { q: `Determine the value: ${m(`\\sqrt${n === 2 ? '' : `[${n}]`}{${x}}`)}`, a: m(String(v)), s: [D(`= ${x}^{\\frac{1}{${n}}}`), D(`= ${v}`)], c: num(v) }; }
  ],
  h: [
    r => { const [n, L] = r.pick(ROOTS.slice(0, 3)), x = r.pick(L.slice(0, 5)), k = r.i(1, 3), v = q(1, rootOf(x, n) ** k); if (k > 1 && k % n === 0) return null;
      return { q: `Evaluate: ${m(`${x}^{-\\frac{${k}}{${n}}}`)}`, a: m(v.tex()), s: [D(`= \\frac{1}{${x}^{\\frac{${k}}{${n}}}}`), D(`= \\frac{1}{${rootOf(x, n)}^{${k}}}`), D(`= ${v.tex()}`)], c: num(v) }; }
  ]
};
U['6.6'] = {
  e: [
    r => { const b = r.pick([2, 3, 5, 7]), k = r.pick([2, 3, 4]), x = r.nz(-4, 6), c = k * x;
      return { q: `Solve: ${m(`${b}^{${k}x} = ${b}^{${c}}`)}`, a: m('x = ' + x), s: ['The bases are the same, so the exponents are equal:', D(`${k}x = ${c}`), D(`x = ${x}`)], c: num(x) }; }
  ],
  m: [
    r => { const b = r.pick([2, 3, 5]), a = r.i(1, 4), d = r.i(1, 4), x = r.nz(-3, 4), c = a * x + d * x;
      return { q: `Solve: ${m(`${b}^{${a === 1 ? '' : a}x} = ${b}^{${c} - ${d === 1 ? '' : d}x}`)}`, a: m('x = ' + x), s: [D(`${a === 1 ? '' : a}x = ${c} - ${d === 1 ? '' : d}x`), D(`${a + d}x = ${c}`), D(`x = ${x}`)], c: num(x) }; }
  ],
  h: [
    r => { const b = r.pick([2, 3]), e = r.nz(-5, 6), s = r.nz(-3, 3); const N = e >= 0 ? q(b ** e) : q(1, b ** -e); const x = e - s;
      return { q: `Express the right side as a power of ${b}, then solve: ${m(`${b}^{x ${s > 0 ? '+' : '-'} ${Math.abs(s)}} = ${N.tex()}`)}`, a: m('x = ' + x), s: [D(`${N.tex()} = ${b}^{${e}}`), D(`x ${s > 0 ? '+' : '-'} ${Math.abs(s)} = ${e}`), D(`x = ${x}`)], c: num(x) }; }
  ]
};
U['6.7'] = {
  e: [
    r => { const b = r.pick([2, 3, 7]), e = r.nz(-4, 7); if (b ** Math.abs(e) > 2500) return null; const N = e >= 0 ? q(b ** e) : q(1, b ** -e);
      return { q: `Write ${m(N.tex())} as a power of ${b}.`, a: m(`${b}^{${e}}`), s: [D(`${N.tex()} = ${b}^{${e}}`)], c: num(e) }; }
  ],
  m: [
    r => { const a = r.i(2, 9), x = r.i(-6, 12), b = r.i(-20, 20), c = r.i(-5, 5); const rhs = c * x + (a * x + b - c * x); // ax + b = cx + d
      const d = a * x + b - c * x; if (a === c) return null;
      return { q: `Solve: ${m(`${a}x ${b < 0 ? '-' : '+'} ${Math.abs(b)} = ${c === 0 ? '' : c === 1 ? 'x' : c === -1 ? '-x' : c + 'x'}${c === 0 ? d : ` ${d < 0 ? '-' : '+'} ${Math.abs(d)}`}`)}`, a: m('x = ' + x), s: [D(`${a - c}x = ${d - b}`), D(`x = ${x}`)], c: num(x) }; }
  ],
  h: [
    r => { const [b, B, p] = r.pick([[2, 4, 2], [2, 8, 3], [3, 9, 2], [3, 27, 3]]), s = r.nz(-4, 4), x = r.nz(-4, 6); // b^(x + s') = B^x  -> x + s' = p x
      const s2 = p * x - x; if (s2 === 0) return null;
      return { q: `Solve: ${m(`${b}^{x ${s2 > 0 ? '+' : '-'} ${Math.abs(s2)}} = ${B}^{x}`)}`, a: m('x = ' + x), s: [D(`${b}^{x ${s2 > 0 ? '+' : '-'} ${Math.abs(s2)}} = (${b}^{${p}})^{x}`), D(`${b}^{x ${s2 > 0 ? '+' : '-'} ${Math.abs(s2)}} = ${b}^{${p}x}`), D(`x ${s2 > 0 ? '+' : '-'} ${Math.abs(s2)} = ${p}x`), D(`${s2} = ${p - 1}x`), D(`x = ${x}`)], c: num(x) }; }
  ]
};
U['6.8'] = {
  e: [
    r => { const V0 = r.pick([20000, 32000, 45000]), b = r.pick([0.86, 0.85, 0.8, 0.9]), T0 = r.pick([16000, 10000, 12000]); const right = `${T0} = ${V0}(${b})^{t}`;
      return { q: `The value of a boat ${m('t')} years after it was bought is ${m(`V = ${V0}(${b})^{t}`)}. Write an equation to find when the value is ${m(`\\$${T0}`)}.`, a: m(right), s: ['Substitute the value for ' + m('V') + ':', D(right)], c: mc(r, right, [`${V0} = ${T0}(${b})^{t}`, `${T0} = ${V0}(${b})t`, `${T0} = ${b}(${V0})^{t}`]) }; }
  ],
  m: [
    r => { const P0 = r.pick([800, 1500, 2500]), i = r.pick([0.04, 0.05, 0.06, 0.08]), n = r.i(2, 15), A = P0 * (1 + i) ** n;
      return { q: `${m(`\\$${P0}`)} is invested at ${i * 100}% per year, compounded annually: ${m(`A = ${P0}(${1 + i})^{n}`)}. Find the amount after ${n} years.`, a: m(X.money(A)), s: [D(`A = ${P0}(${1 + i})^{${n}}`), D(`\\approx ${X.money(A)}`)], c: num(A, 0.011) }; }
  ],
  h: [
    r => { const V0 = r.pick([20000, 32000, 45000]), b = r.pick([0.86, 0.85, 0.8, 0.9]), k = r.pick([0.5, 0.25, 0.4]), T0 = V0 * k, t = Math.log(k) / Math.log(b);
      return { q: `${DESMOS}The value of a boat is ${m(`V = ${V0}(${b})^{t}`)}, where ${m('t')} is in years. When will the value be ${m(`\\$${T0}`)}? Round to one decimal place.`, a: m(`t \\approx ${r1(t)}\\text{ years}`), s: [D(`${T0} = ${V0}(${b})^{t}`), `Graph ${m(`y = ${V0}(${b})^{x}`)} and ${m(`y = ${T0}`)} in Desmos and find the point of intersection.`, D(`t \\approx ${r1(t)}`)], c: n0(t) }; }
  ]
};

Object.assign(M.BANK, U);
X.setLessons('3', [['3.1', 'One and Two Variable Data'], ['3.2', 'Using Scatter Plots to Identify Relationships'], ['3.3', 'Line of Best Fit'], ['3.4', 'Percentile and Quartile']]);
X.setLessons('5', [['5.1', 'Trends in Graphs'], ['5.2', 'Rate of Change'], ['5.3', 'Linear Models'], ['5.4', 'Quadratic Models'], ['5.5', 'Exponential Models'], ['5.6', 'Selecting a Regression Model']]);
X.setLessons('6', [['6.1', 'Using Formulas to Solve Problems'], ['6.2', 'Rearranging Formulas to Solve Problems'], ['6.3', 'Exponent Rules'], ['6.4', 'Patterns in Exponents'], ['6.5', 'Rational Exponents'], ['6.6', 'Exponential Equations'], ['6.7', 'Exponential Equations II'], ['6.8', 'Applications of Exponential Equations']]);
})();
