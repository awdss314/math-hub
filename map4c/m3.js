/* MAP4C Unit 7-8 Personal Finance (annuities: A = R[(1 + i)^n - 1]/i, PV = R[1 - (1 + i)^-n]/i, R given directly) */
(function () {
'use strict';
const M = window.MHF4U, H = M.H, X = M.HM;
const { m, D, mc, num, nums } = H;
const { money, moneyT, TABLE } = X;
const $n = v => num(v, 0.011);
const $ns = (labels, v) => ({ t: 'nums', labels, v, tol: 0.011 });
const PER = [[1, 'annually'], [2, 'semi-annually'], [4, 'quarterly'], [12, 'monthly']];
const PAY = { 1: 'year', 2: '6 months', 4: 'quarter', 12: 'month' };
const iLines = (rate, k, yrs) => { const i = rate / 100 / k, n = yrs * k; return { i, n, s: [D(`i = \\frac{${rate / 100}}{${k}}`), D(`i = ${+i.toFixed(6)}`), D(`n = ${yrs} \\times ${k}`), D(`n = ${n}`)] }; };
const U = {};

U['7.1'] = {
  e: [
    r => { const price = r.i(30, 90) * 10000, pct = r.pick([5, 10, 15, 20, 25]); const dp = price * pct / 100, mort = price - dp;
      return { q: `A house sells for ${moneyT(price)}. The buyers make a down payment of ${pct}%. How much is the down payment, and how much will they borrow for the mortgage?`, a: `down payment ${m(money(dp))}, mortgage ${m(money(mort))}`, s: [D(`\\text{down payment} = ${price}(${pct / 100})`), D(`= ${money(dp)}`), D(`\\text{mortgage} = ${price} - ${dp}`), D(`= ${money(mort)}`)], c: $ns(['Down payment ($)', 'Mortgage ($)'], [dp, mort]) }; }
  ],
  m: [
    r => { const price = r.i(30, 90) * 10000, p = [1.1, 2.8, 0.12, 0.5].map(x => +(x + r.i(-2, 2) / 10).toFixed(2)); const tot = price * p.reduce((a, b) => a + b, 0) / 100;
      return { q: `Other costs, as a percent of the selling price, are: land transfer tax ${p[0]}%, mortgage loan insurance ${p[1]}%, home inspection ${p[2]}% and legal fees ${p[3]}%. Find the total of these costs for a house selling for ${moneyT(price)}.`, a: m(money(tot)), s: [D(`\\text{total percent} = ${p.join(' + ')}`), D(`= ${+p.reduce((a, b) => a + b, 0).toFixed(2)}\\%`), D(`\\text{total} = ${price}(${+(p.reduce((a, b) => a + b, 0) / 100).toFixed(4)})`), D(`= ${money(tot)}`)], c: $n(tot) }; }
  ],
  h: [
    r => { const price = r.i(30, 90) * 10000, pct = r.pick([5, 10]), ins = r.pick([3.1, 4.0, 2.8]), cb = r.pick([1, 2, 3]); const mort = price * (1 - pct / 100), prem = mort * ins / 100, total = mort + prem, cash = total * cb / 100;
      return { q: `A house sells for ${moneyT(price)} with a ${pct}% down payment. A mortgage loan insurance premium of ${ins}% of the mortgage is added to the mortgage. The bank also offers ${cb}% cash back on the total mortgage. Find the total mortgage and the cash back.`, a: `total mortgage ${m(money(total))}, cash back ${m(money(cash))}`, s: [D(`\\text{mortgage} = ${price}(${1 - pct / 100})`), D(`= ${money(mort)}`), D(`\\text{premium} = ${mort}(${ins / 100})`), D(`= ${money(prem)}`), D(`\\text{total} = ${money(total)}`), D(`\\text{cash back} = ${+total.toFixed(2)}(${cb / 100})`), D(`= ${money(cash)}`)], c: $ns(['Total mortgage ($)', 'Cash back ($)'], [total, cash]) }; }
  ]
};
const FIXVAR = [['Rent', 'Fixed'], ['Groceries', 'Variable'], ['Phone plan', 'Fixed'], ['Hydro (electricity)', 'Variable'], ['Car payment', 'Fixed'], ['Gas for the car', 'Variable'], ['Property taxes', 'Fixed'], ['Streaming subscription', 'Fixed'], ['Clothing', 'Variable'], ['Home insurance', 'Fixed'], ['Entertainment', 'Variable'], ['Mortgage payment', 'Fixed'], ['Heating', 'Variable'], ['Gym membership', 'Fixed'], ['Monthly condo fee', 'Fixed'], ['Weekly groceries', 'Variable']];
U['7.2'] = {
  e: [
    r => { const [e, k] = r.pick(FIXVAR); return { q: `Classify this expense as fixed or variable: ${e}.`, a: k, s: [k === 'Fixed' ? 'It stays the same from period to period.' : 'It changes from period to period.', k + '.'], c: mc(r, k, ['Fixed', 'Variable']) }; }
  ],
  m: [
    r => { const b = [r.i(1400, 2600), r.i(250, 600), r.i(80, 200), r.i(150, 300)], rr = [r.i(1700, 2800), r.i(20, 40), r.i(100, 250)]; const B = b.reduce((a, c) => a + c, 0), R = rr.reduce((a, c) => a + c, 0); const ans = B > R ? 'Buying' : 'Renting';
      return { q: `Compare the monthly costs. Which is more expensive, buying or renting? Find each total.${TABLE(['Buying', 'Cost', 'Renting', 'Cost'], [['Mortgage payment', '$' + b[0], 'Rent', '$' + rr[0]], ['Property taxes', '$' + b[1], 'Tenant insurance', '$' + rr[1]], ['Home insurance', '$' + b[2], 'Utilities', '$' + rr[2]], ['Utilities', '$' + b[3], '', '']])}`, a: `buying ${m(money(B))}, renting ${m(money(R))}; ${ans.toLowerCase()} costs more`, s: [D(`\\text{buying} = ${b.join(' + ')}`), D(`= ${B}`), D(`\\text{renting} = ${rr.join(' + ')}`), D(`= ${R}`), `${ans} is more expensive each month.`], c: $ns(['Buying total ($)', 'Renting total ($)'], [B, R]) }; }
  ],
  h: [
    r => { const mort = r.i(1500, 2600), tax = r.i(3000, 6000), ins = r.i(900, 1800), rent = r.i(1900, 2900), tins = r.i(20, 40); const B = mort + tax / 12 + ins / 12, R = rent + tins;
      return { q: `Buying: mortgage ${moneyT(mort)} per month, property taxes ${moneyT(tax)} per year, home insurance ${moneyT(ins)} per year. Renting: rent ${moneyT(rent)} per month and tenant insurance ${moneyT(tins)} per month. Find the monthly cost of each option.`, a: `buying ${m(money(B))}, renting ${m(money(R))}`, s: [D(`\\text{buying} = ${mort} + \\frac{${tax}}{12} + \\frac{${ins}}{12}`), D(`\\approx ${money(B)}`), D(`\\text{renting} = ${rent} + ${tins}`), D(`= ${money(R)}`)], c: $ns(['Buying ($/month)', 'Renting ($/month)'], [B, R]) }; }
  ]
};
U['7.3'] = {
  e: [
    r => { const [k, name, amt] = r.pick([[26, 'Bi-weekly mortgage payments', r.i(60000, 140000) / 100], [4, 'Quarterly home insurance payments', r.i(15000, 45000) / 100], [12, 'Monthly internet', r.i(4000, 12000) / 100], [52, 'Weekly groceries', r.i(9000, 25000) / 100], [6, 'Bi-monthly water bills', r.i(9000, 18000) / 100]]); const tot = amt * k;
      return { q: `Determine how much this expense costs for one year: ${name} of ${moneyT(amt)}.`, a: m(money(tot)), s: [`There are ${k} payments in a year.`, D(`${amt.toFixed(2)} \\times ${k}`), D(`= ${money(tot)}`)], c: $n(tot) }; }
  ],
  m: [
    r => { const rent = r.i(15, 30) * 100 + r.pick([0, 50]), d1 = r.i(1, 4) * 50, d2 = r.i(1, 4) * 50; const tot = 2 * rent + d1 + d2;
      return { q: `A couple rents a home for ${moneyT(rent)} per month. Before moving in, they must pay first and last month's rent, a ${moneyT(d1)} deposit for hydro and a ${moneyT(d2)} deposit for natural gas. How much must they pay before they move in?`, a: m(money(tot)), s: [D(`2(${rent}) + ${d1} + ${d2}`), D(`= ${money(tot)}`)], c: $n(tot) }; }
  ],
  h: [
    r => { const bw = r.i(60000, 90000) / 100, qi = r.i(7000, 12000) / 100, tax = r.i(200000, 400000) / 100, net = r.i(5000, 9000) / 100; const tot = 26 * bw + 4 * qi + tax + 12 * net;
      return { q: `Find the total annual housing cost: bi-weekly mortgage payments of ${moneyT(bw)}, quarterly home insurance of ${moneyT(qi)}, annual property taxes of ${moneyT(tax)} and monthly internet of ${moneyT(net)}.`, a: m(money(tot)), s: [D(`26(${bw.toFixed(2)}) = ${money(26 * bw)}`), D(`4(${qi.toFixed(2)}) = ${money(4 * qi)}`), D(`12(${net.toFixed(2)}) = ${money(12 * net)}`), D(`\\text{total} = ${(26 * bw).toFixed(2)} + ${(4 * qi).toFixed(2)} + ${tax.toFixed(2)} + ${(12 * net).toFixed(2)}`), D(`= ${money(tot)}`)], c: $n(tot) }; }
  ]
};
const INEX = [['car insurance', 'Expense'], ['tips from a serving job', 'Income'], ['gym membership', 'Expense'], ['birthday money', 'Income'], ['electricity bill', 'Expense'], ['student grant', 'Income'], ['tutoring income', 'Income'], ['phone bill', 'Expense']];
U['7.4'] = {
  e: [
    r => { const [e, k] = r.pick(INEX); return { q: `Classify this item as income or an expense: ${e}.`, a: k, s: [k === 'Income' ? 'It is money coming in.' : 'It is money going out.', k + '.'], c: mc(r, k, ['Income', 'Expense']) }; }
  ],
  m: [
    r => { const [k, label, amt] = r.pick([[52, 'per week', r.i(30, 120)], [26, 'bi-weekly', r.i(100, 900)], [4, 'quarterly', r.i(300, 900)], [1, 'per year', r.i(20000, 60000)]]); const mon = amt * k / 12;
      return { q: `Convert to a monthly amount: ${moneyT(amt)} ${label}. Round to the nearest cent.`, a: m(money(mon)), s: [k === 1 ? D(`\\frac{${amt}}{12}`) : D(`\\frac{${amt} \\times ${k}}{12}`), D(`\\approx ${money(mon)}`)], c: $n(mon) }; }
  ],
  h: [
    r => { const net = r.i(30, 60) * 1200, exp = r.i(25, 55) * 100; const mon = net / 12, diff = mon - exp; if (Math.abs(diff) < 1) return null;
      return { q: `Owen has a net yearly income of ${moneyT(net)} and monthly expenses of ${moneyT(exp)}. Find his monthly income and his monthly surplus (positive) or shortfall (negative).`, a: `${m(money(mon))} per month; ${diff >= 0 ? 'he can save ' + m(money(diff)) : 'he goes into debt by ' + m(money(-diff))} each month`, s: [D(`\\frac{${net}}{12} = ${money(mon)}`), D(`${mon.toFixed(2)} - ${exp}`), D(`= ${diff < 0 ? '-' : ''}${money(Math.abs(diff))}`), diff >= 0 ? 'He can save money.' : 'He is going into debt.'], c: $ns(['Monthly income ($)', 'Surplus or shortfall ($)'], [mon, diff]) }; }
  ]
};
U['7.5'] = {
  e: [
    r => { const P0 = r.pick([1200, 2500, 4000, 800]), i = r.pick([0.0075, 0.005, 0.015, 0.03, 0.0125]), n = r.i(6, 40), A = P0 * (1 + i) ** n;
      return { q: `Evaluate, to two decimal places: ${m(`${P0}(1 + ${i})^{${n}}`)}`, a: m(money(A).replace('\\$', '')), s: [D(`${P0}(${1 + i})^{${n}} \\approx ${(A).toFixed(2)}`)], c: $n(A) }; }
  ],
  m: [
    r => { const rate = r.pick([2.4, 3.5, 4, 5, 6]), [k, w] = r.pick(PER), yrs = r.i(2, 10); const L = iLines(rate, k, yrs);
      return { q: `Find ${m('i')} and ${m('n')} for ${rate}% per year compounded ${w} for ${yrs} years.`, a: m(`i = ${+L.i.toFixed(6)},\\ n = ${L.n}`), s: L.s, c: { t: 'nums', labels: ['i', 'n'], v: [L.i, L.n], tol: 0.00001 } }; }
  ],
  h: [
    r => { const P0 = r.i(5, 50) * 100, rate = r.pick([3, 4, 4.5, 5, 6]), [k, w] = r.pick(PER), yrs = r.i(2, 12); const L = iLines(rate, k, yrs), A = P0 * (1 + L.i) ** L.n;
      return { q: `${moneyT(P0)} is invested at ${rate}% per year compounded ${w} for ${yrs} years. Find the amount and the interest earned.`, a: `${m(`A = ${money(A)}`)}, interest ${m(money(A - P0))}`, s: [...L.s, D(`A = P(1 + i)^{n}`), D(`= ${P0}(1 + ${+L.i.toFixed(6)})^{${L.n}}`), D(`\\approx ${money(A)}`), D(`I = ${A.toFixed(2)} - ${P0}`), D(`= ${money(A - P0)}`)], c: $ns(['Amount ($)', 'Interest ($)'], [A, A - P0]) }; }
  ]
};
const FV = (R, i, n) => R * ((1 + i) ** n - 1) / i, PVf = (R, i, n) => R * (1 - (1 + i) ** -n) / i;
U['7.6'] = {
  e: [
    r => { const R = r.pick([0.04, 0.05, 0.06]), Rv = r.pick([500, 1000, 1500]), n = r.i(4, 12); const A = FV(Rv, R, n);
      return { q: `Use the formula ${m('A = \\frac{R[(1 + i)^{n} - 1]}{i}')} to calculate ${m('A')} for ${m(`R = \\$${Rv}`)}, ${m(`i = ${R}`)}, ${m(`n = ${n}`)}.`, a: m(`A = ${money(A)}`), s: [D(`A = \\frac{${Rv}[(1 + ${R})^{${n}} - 1]}{${R}}`), D(`\\approx ${money(A)}`)], c: $n(A) }; }
  ],
  m: [
    r => { const Rv = r.pick([100, 250, 375, 600, 1250]), rate = r.pick([3, 4.5, 5.2, 6.5]), [k, w] = r.pick(PER.slice(1)), yrs = r.i(2, 8); const L = iLines(rate, k, yrs), A = FV(Rv, L.i, L.n);
      return { q: `${moneyT(Rv)} is deposited at the end of each ${PAY[k]} for ${yrs} years into an account that pays ${rate}% per year, compounded ${w}. Determine the future value.`, a: m(`A = ${money(A)}`), s: [D(`R = ${Rv}`), ...L.s, D(`A = \\frac{R[(1 + i)^{n} - 1]}{i}`), D(`= \\frac{${Rv}[(1 + ${+L.i.toFixed(6)})^{${L.n}} - 1]}{${+L.i.toFixed(6)}}`), D(`\\approx ${money(A)}`)], c: $n(A) }; }
  ],
  h: [
    r => { const Rv = r.pick([500, 750, 1250, 2000]), rate = r.pick([4, 5, 6.5, 7]), [k, w] = r.pick(PER.slice(1)), yrs = r.i(3, 10); const L = iLines(rate, k, yrs), A = FV(Rv, L.i, L.n), I = A - Rv * L.n;
      return { q: `${moneyT(Rv)} is deposited at the end of each ${PAY[k]} for ${yrs} years into a fund that pays ${rate}% per year, compounded ${w}. Determine the future value and the interest earned.`, a: `${m(`A = ${money(A)}`)}, interest ${m(money(I))}`, s: [...L.s, D(`A = \\frac{${Rv}[(1 + ${+L.i.toFixed(6)})^{${L.n}} - 1]}{${+L.i.toFixed(6)}}`), D(`\\approx ${money(A)}`), D(`\\text{deposits} = ${L.n}(${Rv})`), D(`= ${L.n * Rv}`), D(`I = ${A.toFixed(2)} - ${L.n * Rv}`), D(`= ${money(I)}`)], c: $ns(['Future value ($)', 'Interest ($)'], [A, I]) }; }
  ]
};
U['7.7'] = {
  e: [
    r => { const i = r.pick([0.04, 0.05, 0.07]), Rv = r.pick([350, 800, 1200]), n = r.i(4, 12); const PV = PVf(Rv, i, n);
      return { q: `Use the formula ${m('PV = \\frac{R[1 - (1 + i)^{-n}]}{i}')} to calculate ${m('PV')} for ${m(`R = \\$${Rv}`)}, ${m(`i = ${i}`)}, ${m(`n = ${n}`)}.`, a: m(`PV = ${money(PV)}`), s: [D(`PV = \\frac{${Rv}[1 - (1 + ${i})^{-${n}}]}{${i}}`), D(`\\approx ${money(PV)}`)], c: $n(PV) }; }
  ],
  m: [
    r => { const Rv = r.pick([150, 310, 500, 900]), rate = r.pick([2.75, 3.5, 4.4, 5]), [k, w] = r.pick(PER.slice(1)), yrs = r.i(3, 12); const L = iLines(rate, k, yrs), PV = PVf(Rv, L.i, L.n);
      return { q: `How much do you need to invest now to receive payments of ${moneyT(Rv)} at the end of every ${PAY[k]} for ${yrs} years, if the money earns ${rate}% per year compounded ${w}?`, a: m(`PV = ${money(PV)}`), s: [...L.s, D(`PV = \\frac{R[1 - (1 + i)^{-n}]}{i}`), D(`= \\frac{${Rv}[1 - (1 + ${+L.i.toFixed(6)})^{-${L.n}}]}{${+L.i.toFixed(6)}}`), D(`\\approx ${money(PV)}`)], c: $n(PV) }; }
  ],
  h: [
    r => { const Rv = r.pick([85, 200, 450]), rate = r.pick([3.6, 4.4, 6]), [k, w] = r.pick(PER.slice(1)), yrs = r.pick([3, 4.5, 5.5, 6]); const L = iLines(rate, k, yrs); if (!Number.isInteger(L.n)) return null; const PV = PVf(Rv, L.i, L.n), I = Rv * L.n - PV;
      return { q: `Determine the present value and the interest earned: payments of ${moneyT(Rv)} at the end of each ${PAY[k]} for ${yrs} years at ${rate}% per year compounded ${w}.`, a: `${m(`PV = ${money(PV)}`)}, interest ${m(money(I))}`, s: [...L.s, D(`PV = \\frac{${Rv}[1 - (1 + ${+L.i.toFixed(6)})^{-${L.n}}]}{${+L.i.toFixed(6)}}`), D(`\\approx ${money(PV)}`), D(`I = ${L.n}(${Rv}) - ${PV.toFixed(2)}`), D(`= ${money(I)}`)], c: $ns(['Present value ($)', 'Interest ($)'], [PV, I]) }; }
  ]
};
U['7.8'] = {
  e: [
    r => { const S = r.pick([['Jordan repays a car loan of $18 000 by making equal monthly payments.', 'Present value'], ['Fatima saves $8000 by making equal weekly deposits at her bank.', 'Amount (future value)'], ['A student loan of $12 000 is repaid with equal payments.', 'Present value'], ['Leo saves for a $5000 trip by making equal deposits.', 'Amount (future value)']]);
      return { q: `Does this situation involve the amount (future value) or the present value of an annuity? ${S[0]}`, a: S[1], s: [S[1] === 'Present value' ? 'The money is received today and paid back over time.' : 'The total is reached at the end, after the payments.'], c: mc(r, S[1], ['Present value', 'Amount (future value)']) }; }
  ],
  m: [
    r => { const A = r.i(5, 40) * 1000, rate = r.pick([3, 4, 5, 6]), [k, w] = r.pick(PER), yrs = r.i(3, 15); const L = iLines(rate, k, yrs), R = A * L.i / ((1 + L.i) ** L.n - 1);
      return { q: `Determine the regular payment: amount ${moneyT(A)}, ${rate}% compounded ${w}, ${yrs} years. Each payment is made at the end of the compounding period.`, a: m(`R = ${money(R)}`), s: [D(`A = ${A}`), ...L.s, 'Use the regular payment formula (future value):', D(`R = \\frac{A \\times i}{(1 + i)^{n} - 1}`), D(`= \\frac{${A}(${+L.i.toFixed(6)})}{(1 + ${+L.i.toFixed(6)})^{${L.n}} - 1}`), D(`R \\approx ${money(R)}`)], c: $n(R) }; }
  ],
  h: [
    r => { const PV = r.i(20, 400) * 100, rate = r.pick([6, 7.2, 9, 12, 18]), [k, w] = r.pick(PER.slice(1)), yrs = r.i(2, 6); const L = iLines(rate, k, yrs), R = PV * L.i / (1 - (1 + L.i) ** -L.n);
      return { q: `A loan of ${moneyT(PV)} is repaid with equal payments at the end of each ${PAY[k]} for ${yrs} years at ${rate}% per year compounded ${w}. Determine the regular payment.`, a: m(`R = ${money(R)}`), s: [D(`PV = ${PV}`), ...L.s, 'Use the regular payment formula (present value):', D(`R = \\frac{PV \\times i}{1 - (1 + i)^{-n}}`), D(`= \\frac{${PV}(${+L.i.toFixed(6)})}{1 - (1 + ${+L.i.toFixed(6)})^{-${L.n}}}`), D(`R \\approx ${money(R)}`)], c: $n(R) }; }
  ]
};

Object.assign(M.BANK, U);
X.setLessons('7', [['7.1', 'Mortgages'], ['7.2', 'Choosing a Home to Buy or Rent'], ['7.3', 'Costs of Owning vs Renting'], ['7.4', 'Designing a Budget'], ['7.5', 'Compound Interest'], ['7.6', 'Future Value of an Annuity'], ['7.7', 'Present Value of an Annuity'], ['7.8', 'Regular Payments of an Annuity']]);
})();
