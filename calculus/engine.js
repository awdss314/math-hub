/* Bossé Calculus Solver - symbolic engine.
   Parses a function, differentiates it step by step (any order) and evaluates limits step by step.
   Plain JavaScript, no dependencies. Works in the browser (window.CalcEngine) and in Node (module.exports). */
(function (root) {
'use strict';

/* ================= rationals ================= */
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; }
function R(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; }
const Q = {
  add: (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d),
  mul: (a, b) => R(a.n * b.n, a.d * b.d),
  div: (a, b) => R(a.n * b.d, a.d * b.n),
  neg: a => R(-a.n, a.d),
  val: a => a.n / a.d
};
const BIG = 9e15;

/* ================= nodes ================= */
const num = (n, d) => { const r = R(n, d === undefined ? 1 : d); return { t: 'num', n: r.n, d: r.d }; };
const fromQ = q => ({ t: 'num', n: q.n, d: q.d });
const sym = name => ({ t: 'sym', name });
const add = (...a) => ({ t: 'add', a });
const mul = (...a) => ({ t: 'mul', a });
const div = (n, d) => ({ t: 'div', n, d });
const pow = (b, e, root) => root ? { t: 'pow', b, e, root: true } : { t: 'pow', b, e };
const fn = (f, x, base) => base ? { t: 'fn', f, x, base } : { t: 'fn', f, x };
const Dn = x => ({ t: 'D', x });
const grp = x => ({ t: 'grp', x });
const HALF = () => num(1, 2);
const isNum = (e, n, d) => e.t === 'num' && (n === undefined || (e.n === n && e.d === (d || 1)));
const isZero = e => isNum(e, 0);
const isOne = e => isNum(e, 1);
const isNegNum = e => e.t === 'num' && e.n < 0;
const isInt = e => e.t === 'num' && e.d === 1;

function key(e) {
  switch (e.t) {
    case 'num': return e.d === 1 ? '' + e.n : e.n + '/' + e.d;
    case 'sym': return e.name;
    case 'add': return '(' + e.a.map(key).sort().join('+') + ')';
    case 'mul': return '(' + e.a.map(key).sort().join('*') + ')';
    case 'div': return '(' + key(e.n) + ')/(' + key(e.d) + ')';
    case 'pow': return '(' + key(e.b) + ')^(' + key(e.e) + ')';
    case 'fn': return e.f + (e.base ? '_' + key(e.base) : '') + '[' + key(e.x) + ']';
    case 'D': return 'D[' + key(e.x) + ']';
    case 'grp': return key(e.x);
  }
  return '?';
}
function dep(e, v) {
  switch (e.t) {
    case 'num': return false;
    case 'sym': return e.name === v;
    case 'add': case 'mul': return e.a.some(x => dep(x, v));
    case 'div': return dep(e.n, v) || dep(e.d, v);
    case 'pow': return dep(e.b, v) || dep(e.e, v);
    case 'fn': return dep(e.x, v) || (e.base ? dep(e.base, v) : false);
    case 'D': case 'grp': return dep(e.x, v);
  }
  return false;
}
function hasD(e) {
  switch (e.t) {
    case 'D': return true;
    case 'add': case 'mul': return e.a.some(hasD);
    case 'div': return hasD(e.n) || hasD(e.d);
    case 'pow': return hasD(e.b) || hasD(e.e);
    case 'fn': case 'grp': return hasD(e.x);
  }
  return false;
}
function symbols(e, out) {
  out = out || new Set();
  switch (e.t) {
    case 'sym': out.add(e.name); break;
    case 'add': case 'mul': e.a.forEach(x => symbols(x, out)); break;
    case 'div': symbols(e.n, out); symbols(e.d, out); break;
    case 'pow': symbols(e.b, out); symbols(e.e, out); break;
    case 'fn': symbols(e.x, out); if (e.base) symbols(e.base, out); break;
    case 'D': case 'grp': symbols(e.x, out); break;
  }
  return out;
}
function subst(e, v, val) {
  switch (e.t) {
    case 'sym': return e.name === v ? val : e;
    case 'num': return e;
    case 'add': return add(...e.a.map(x => subst(x, v, val)));
    case 'mul': return mul(...e.a.map(x => subst(x, v, val)));
    case 'div': return div(subst(e.n, v, val), subst(e.d, v, val));
    case 'pow': return pow(subst(e.b, v, val), subst(e.e, v, val), e.root);
    case 'fn': return fn(e.f, subst(e.x, v, val), e.base);
    case 'D': return Dn(subst(e.x, v, val));
    case 'grp': return grp(subst(e.x, v, val));
  }
  return e;
}

/* ================= parser ================= */
const FN_NAMES = ['arcsin', 'arccos', 'arctan', 'cosec', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh',
  'sqrt', 'cbrt', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'exp', 'abs', 'log', 'ln'];
const FN_ALIAS = { asin: 'arcsin', acos: 'arccos', atan: 'arctan', cosec: 'csc' };
const INVERSE = { sin: 'arcsin', cos: 'arccos', tan: 'arctan' };

function ParseError(msg, pos) { this.message = msg; this.pos = pos; }

function normalize(s) {
  return String(s)
    .replace(/[−–—]/g, '-').replace(/[×·⋅∙]/g, '*').replace(/÷/g, '/')
    .replace(/π/g, 'pi').replace(/∞/g, 'inf').replace(/√/g, 'sqrt').replace(/∛/g, 'cbrt')
    .replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4').replace(/θ/g, 't')
    .replace(/\*\*/g, '^').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')')
    .toLowerCase();
}

function tokenize(src) {
  const s = normalize(src), toks = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (/[0-9.]/.test(c)) {
      const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i));
      if (!m) throw new ParseError('Unexpected "."', i);
      toks.push({ k: 'num', v: m[1], pos: i }); i += m[1].length; continue;
    }
    if (/[a-z]/.test(c)) {
      const rest = s.slice(i);
      let name = null;
      for (const f of FN_NAMES) if (rest.startsWith(f)) { name = f; break; }
      if (name) {
        const tok = { k: 'fn', v: FN_ALIAS[name] || name, pos: i };
        i += name.length;
        if (name === 'log') {
          const m = /^_?(\d+(?:\.\d+)?)(?=\s*\()/.exec(s.slice(i)) || /^_(\d+(?:\.\d+)?|[a-z])/.exec(s.slice(i));
          if (m) { tok.base = m[1]; i += m[0].length; }
        }
        toks.push(tok); continue;
      }
      if (rest.startsWith('pi')) { toks.push({ k: 'id', v: 'pi', pos: i }); i += 2; continue; }
      if (rest.startsWith('infinity')) { toks.push({ k: 'id', v: 'inf', pos: i }); i += 8; continue; }
      if (rest.startsWith('inf')) { toks.push({ k: 'id', v: 'inf', pos: i }); i += 3; continue; }
      toks.push({ k: 'id', v: c, pos: i }); i++; continue;
    }
    if ('+-*/^(),|'.includes(c)) { toks.push({ k: c, pos: i }); i++; continue; }
    if (c === "'") throw new ParseError('Leave out the prime mark: type the function itself, e.g. x^2 sin(x)', i);
    if (c === '=') throw new ParseError('Type only the expression, without "f(x) =" or "y ="', i);
    throw new ParseError('I don\'t recognize "' + c + '"', i);
  }
  return toks;
}

function numFromString(str) {
  if (str.includes('.')) {
    const [a, b] = str.split('.');
    const d = Math.pow(10, b.length);
    return num(parseInt(a || '0', 10) * d + parseInt(b || '0', 10), d);
  }
  return num(parseInt(str, 10));
}

function parse(src) {
  const pre = String(src).trim().replace(/^\s*(?:[a-z]\s*\(\s*[a-z]\s*\)|y)\s*=\s*/i, '');
  const toks = tokenize(pre);
  if (!toks.length) throw new ParseError('Type a function', 0);
  let p = 0, absDepth = 0;
  const peek = () => toks[p];
  const next = () => toks[p++];
  const expect = k => { const t = next(); if (!t || t.k !== k) throw new ParseError(k === ')' ? 'A bracket is missing: check your ( and )' : 'Expected "' + k + '"', t ? t.pos : pre.length); return t; };
  const startsFactor = t => t && (t.k === 'num' || t.k === 'id' || t.k === 'fn' || t.k === '(' || (t.k === '|' && absDepth === 0));

  function expr() {
    let terms = [term()];
    while (peek() && (peek().k === '+' || peek().k === '-')) {
      const op = next().k; const t = term();
      terms.push(op === '-' ? mul(num(-1), t) : t);
    }
    return terms.length === 1 ? terms[0] : add(...terms);
  }
  function term() {
    let e = unary();
    for (;;) {
      const t = peek();
      if (t && t.k === '*') { next(); e = mul(e, unary()); }
      else if (t && t.k === '/') { next(); e = div(e, unary()); }
      else if (startsFactor(t)) { e = mul(e, power()); }
      else break;
    }
    return e;
  }
  function unary() {
    const t = peek();
    if (t && t.k === '-') { next(); const u = unary(); return u.t === 'num' ? num(-u.n, u.d) : mul(num(-1), u); }
    if (t && t.k === '+') { next(); return unary(); }
    return power();
  }
  function power() {
    const b = primary();
    if (peek() && peek().k === '^') { next(); return pow(b, unary()); }
    return b;
  }
  function primary() {
    const t = next();
    if (!t) throw new ParseError('The expression ends too soon', pre.length);
    if (t.k === 'num') return numFromString(t.v);
    if (t.k === 'id') {
      if (t.v === 'inf') throw new ParseError('∞ can only be used as the value x approaches', t.pos);
      return sym(t.v);
    }
    if (t.k === '(') { const e = expr(); expect(')'); return e; }
    if (t.k === '|') { absDepth++; const e = expr(); absDepth--; expect('|'); return fn('abs', e); }
    if (t.k === 'fn') return fnApp(t);
    throw new ParseError('Unexpected "' + t.k + '"', t.pos);
  }
  function fnApp(t) {
    let name = t.v, fpow = null;
    if (peek() && peek().k === '^') {
      next(); const ex = unary();
      if (isNum(ex, -1) && INVERSE[name]) name = INVERSE[name]; else fpow = ex;
    }
    let arg;
    if (peek() && peek().k === '(') { next(); arg = expr(); expect(')'); }
    else {
      if (!startsFactor(peek()) || peek().k === 'fn' && false) throw new ParseError('Put the input of ' + name + ' in brackets, e.g. ' + name + '(x)', t.pos);
      arg = power();
      while (peek() && (peek().k === 'num' || peek().k === 'id')) arg = mul(arg, power());
    }
    let r;
    switch (name) {
      case 'sqrt': r = pow(arg, HALF(), true); break;
      case 'cbrt': r = pow(arg, num(1, 3), true); break;
      case 'exp': r = pow(sym('e'), arg); break;
      case 'log': r = fn('log', arg, t.base ? (/[a-z]/.test(t.base) ? (t.base === 'e' ? null : sym(t.base)) : numFromString(t.base)) : num(10)); if (!r.base) r = fn('ln', arg); break;
      default: r = fn(name, arg);
    }
    return fpow ? pow(r, fpow) : r;
  }
  const e = expr();
  if (p < toks.length) {
    const t = toks[p];
    throw new ParseError(t.k === ')' ? 'There is an extra ")"' : 'Unexpected "' + (t.v || t.k) + '"', t.pos);
  }
  return e;
}

function pickVar(e) {
  const s = [...symbols(e)].filter(n => n !== 'pi' && n !== 'e');
  if (s.includes('x')) return 'x';
  if (s.length === 1) return s[0];
  if (s.includes('t')) return 't';
  return 'x';
}

/* ================= tidy (light clean-up between steps) ================= */
function tidy(e) {
  switch (e.t) {
    case 'num': case 'sym': return e;
    case 'grp': {
      const x = tidy(e.x);
      if (x.t === 'num' || x.t === 'sym' || x.t === 'fn' || x.t === 'pow' || x.t === 'D' || x.t === 'grp') return x;
      return grp(x);
    }
    case 'D': return Dn(e.x);
    case 'fn': return fn(e.f, tidy(e.x), e.base);
    case 'pow': {
      const b = tidy(e.b), x = tidy(e.e);
      if (isZero(x)) return num(1);
      if (isOne(x)) return b;
      if (isOne(b)) return num(1);
      if (b.t === 'num' && isInt(x) && Math.abs(x.n) <= 12) { const r = numPow(b, x); if (r && r.t === 'num') return r; }
      return pow(b, x, e.root);
    }
    case 'add': {
      const a = [];
      for (const t of e.a.map(tidy)) {
        if (t.t === 'add') a.push(...t.a);
        else if (!isZero(t)) a.push(t);
      }
      if (!a.length) return num(0);
      return a.length === 1 ? a[0] : add(...a);
    }
    case 'mul': {
      let c = R(1); const f = [];
      const push = t => {
        if (t.t === 'mul') t.a.forEach(push);
        else if (t.t === 'num') c = Q.mul(c, t);
        else f.push(t);
      };
      e.a.map(tidy).forEach(push);
      if (c.n === 0) return num(0);
      if (f.some(x => x.t === 'div')) {
        const ns = [fromQ(c)], ds = [];
        for (const x of f) { if (x.t === 'div') { ns.push(x.n); ds.push(x.d); } else ns.push(x.t === 'grp' ? x.x : x); }
        return tidy(div(mul(...ns), ds.length === 1 ? ds[0] : mul(...ds)));
      }
      if (!f.length) return fromQ(c);
      if (c.n === 1 && c.d === 1) return f.length === 1 ? (f[0].t === 'grp' ? f[0].x : f[0]) : mul(...f);
      if (f.length === 1 && f[0].t === 'grp' && c.d === 1) return mul(fromQ(c), f[0]);
      return mul(fromQ(c), ...f);
    }
    case 'div': {
      let n = tidy(e.n), d = tidy(e.d);
      if (n.t === 'grp') n = n.x;
      if (d.t === 'grp') d = d.x;
      if (isZero(n)) return num(0);
      if (isOne(d)) return n;
      if (d.t === 'num') return tidy(mul(num(d.d, d.n), n));
      if (n.t === 'div') return tidy(div(n.n, mul(n.d, d)));
      if (d.t === 'div') return tidy(div(mul(n, d.d), d.n));
      return div(n, d);
    }
  }
  return e;
}

/* ================= numeric powers ================= */
function intRoot(k, q) {
  if (k < 0) { if (q % 2 === 0) return null; const r = intRoot(-k, q); return r === null ? null : -r; }
  const r = Math.round(Math.pow(k, 1 / q));
  for (const c of [r - 1, r, r + 1]) if (c >= 0 && Math.pow(c, q) === k) return c;
  return null;
}
function numPow(b, e) { // b, e: num nodes. returns node or null (leave as power)
  if (e.d === 1) {
    const n = e.n;
    if (b.n === 0) return n > 0 ? num(0) : null;
    if (Math.abs(n) > 60) return null;
    let r = R(1); const base = n < 0 ? R(b.d, b.n) : R(b.n, b.d);
    for (let i = 0; i < Math.abs(n); i++) { r = Q.mul(r, base); if (Math.abs(r.n) > BIG || r.d > BIG) return null; }
    return fromQ(r);
  }
  if (e.n < 0) { if (b.n === 0) return null; return numPow(num(b.d, b.n), num(-e.n, e.d)); }
  const q = e.d, p = e.n;
  const rn = intRoot(b.n, q), rd = intRoot(b.d, q);
  if (rn !== null && rd !== null) return numPow(num(rn, rd), num(p));
  if (q === 2 && b.n > 0) {
    if (b.d > 1) return mul(num(1, b.d), pow(num(b.n * b.d), num(p, 2))); // rationalize
    let k = b.n, out = 1;
    for (let i = 2; i * i <= k; i++) while (k % (i * i) === 0) { k /= i * i; out *= i; }
    if (out > 1) return mul(numPow(num(out), num(p)), pow(num(k), num(p, 2)));
  }
  return null;
}

/* ================= simplifier ================= */
function negate(e) {
  if (e.t === 'num') return num(-e.n, e.d);
  if (e.t === 'mul' && e.a[0].t === 'num') {
    const c = num(-e.a[0].n, e.a[0].d), rest = e.a.slice(1);
    if (isOne(c)) return rest.length === 1 ? rest[0] : mul(...rest);
    return mul(c, ...rest);
  }
  if (e.t === 'div') return div(negate(e.n), e.d);
  if (e.t === 'add') return add(...e.a.map(negate));
  return mul(num(-1), e);
}
function isNeg(e) {
  if (e.t === 'num') return e.n < 0;
  if (e.t === 'mul') return e.a.length > 0 && e.a[0].t === 'num' && e.a[0].n < 0;
  if (e.t === 'div') return isNeg(e.n);
  return false;
}

function simplify(e, o) {
  o = o || {};
  switch (e.t) {
    case 'num': case 'sym': return e;
    case 'grp': return simplify(e.x, o);
    case 'D': return Dn(simplify(e.x, o));
    case 'fn': return simpFn(e.f, simplify(e.x, o), e.base && simplify(e.base, o));
    case 'pow': {
      const p = simpPow(simplify(e.b, o), simplify(e.e, o), o);
      return p.t === 'pow' ? simpMul([p], o) : p;
    }
    case 'mul': return simpMul(e.a.map(x => simplify(x, o)), o);
    case 'div': return simpDiv(simplify(e.n, o), simplify(e.d, o), o);
    case 'add': return simpAdd(e.a.map(x => simplify(x, o)), o);
  }
  return e;
}

function simpPow(b, e, o) {
  if (isZero(e)) return num(1);
  if (isOne(e)) return b;
  if (isOne(b)) return num(1);
  if (isZero(b) && e.t === 'num' && e.n > 0) return num(0);
  if (b.t === 'num' && e.t === 'num') {
    const r = numPow(b, e);
    if (r) return r.t === 'num' ? r : simpMul(r.a, o);
    return pow(b, e);
  }
  if (b.t === 'pow') {
    const be = b.e;
    const evenInner = be.t === 'num' && be.d === 1 && be.n % 2 === 0;
    if (isInt(e) || (be.t === 'num' && e.t === 'num' && !evenInner)) return simpPow(b.b, simplify(mul(be, e), o), o);
    if (evenInner && e.t === 'num' && Q.mul(be, e).d === 1) { // (x^2)^(1/2) = |x|
      const k = Q.mul(be, e);
      return simpPow(simpFn('abs', b.b), fromQ(k), o);
    }
  }
  if (b.t === 'mul' && isInt(e)) return simpMul(b.a.map(f => simpPow(f, e, o)), o);
  if (b.t === 'div' && isInt(e)) return simpDiv(simpPow(b.n, e, o), simpPow(b.d, e, o), o);
  if (b.t === 'sym' && b.name === 'e') {
    if (e.t === 'fn' && e.f === 'ln') return e.x;
    if (e.t === 'mul' && e.a.length === 2 && e.a[0].t === 'num' && e.a[1].t === 'fn' && e.a[1].f === 'ln') return simpPow(e.a[1].x, e.a[0], o);
  }
  if (b.t === 'fn' && b.f === 'abs' && isInt(e) && e.n % 2 === 0) return simpPow(b.x, e, o);
  return pow(b, e);
}

function factorsOf(e, sign, acc) {
  // acc: {c: Q, f: [{b, e:[exponent nodes]}]}
  if (e.t === 'num') { acc.c = sign > 0 ? Q.mul(acc.c, e) : Q.div(acc.c, e); return; }
  if (e.t === 'mul') { e.a.forEach(x => factorsOf(x, sign, acc)); return; }
  if (e.t === 'div') { factorsOf(e.n, sign, acc); factorsOf(e.d, -sign, acc); return; }
  if (e.t === 'grp') { factorsOf(e.x, sign, acc); return; }
  let b = e, ex = num(1);
  if (e.t === 'pow') { b = e.b; ex = e.e; }
  if (sign < 0) ex = ex.t === 'num' ? num(-ex.n, ex.d) : mul(num(-1), ex);
  const k = key(b);
  const slot = acc.f.find(s => s.k === k);
  if (slot) slot.e.push(ex); else acc.f.push({ k, b, e: [ex] });
}

function rank(b, v) {
  if (b.t === 'num') return 0.5;
  if (b.t === 'sym') return b.name === v ? 2 : 1;
  if (b.t === 'add') return 3;
  if (b.t === 'fn') return dep(b, v) ? 5 : 5.5;
  return 6;
}
function factorRank(f, v) {
  if (f.t === 'pow') {
    if (f.b.t === 'num' && !dep(f.e, v)) return 0.5;
    if (dep(f.e, v)) return 2.5; // e^x, 2^x, x^x
    return rank(f.b, v);
  }
  if (f.t === 'D') return 7;
  return rank(f, v);
}
function mulMake(c, list, v) {
  if (c.n === 0) return num(0);
  list = list.slice().map((f, i) => ({ f, i })).sort((a, b) => (factorRank(a.f, v) - factorRank(b.f, v)) || (a.i - b.i)).map(x => x.f);
  if (!list.length) return fromQ(c);
  if (c.n === 1 && c.d === 1) return list.length === 1 ? list[0] : mul(...list);
  return mul(fromQ(c), ...list);
}
function powMake(b, e) {
  if (isOne(e)) return b;
  return pow(b, e, isNum(e, 1, 2) || isNum(e, 1, 3));
}

function contentInt(addNode) { // gcd of coefficients if all integers, else 0
  let g = 0;
  for (const t of addNode.a) {
    const { c } = splitCoef(t);
    if (c.d !== 1) return 0;
    g = gcd(g, c.n);
  }
  return g;
}
function scaleAdd(addNode, k) { return add(...addNode.a.map(t => { const { c, rest } = splitCoef(t); return buildTerm(Q.div(c, R(k)), rest); })); }

function buildFromFactors(acc, o) {
  const v = o.v || 'x';
  let c = acc.c;
  if (c.n === 0) return num(0);
  let pos = [], neg = [];
  for (const s of acc.f) {
    let ex = s.e.length === 1 ? s.e[0] : simplify(add(...s.e), o);
    if (ex.t === 'add' && ex.a.every(t => t.t === 'num')) ex = simplify(ex, o);
    if (isZero(ex)) continue;
    let p = simpPow(s.b, ex, o);
    if (p.t === 'num') { c = Q.mul(c, p); continue; }
    if (p.t === 'mul') { // e.g. sqrt(12) -> 2 sqrt 3
      for (const f of p.a) { if (f.t === 'num') c = Q.mul(c, f); else pos.push({ b: f.t === 'pow' ? f.b : f, e: f.t === 'pow' ? f.e : num(1) }); }
      continue;
    }
    if (p.t === 'div') { const a2 = { c: R(1), f: [] }; factorsOf(p, 1, a2); c = Q.mul(c, a2.c); for (const f of a2.f) (isNegNum(f.e[0]) ? neg : pos).push({ b: f.b, e: isNegNum(f.e[0]) ? num(-f.e[0].n, f.e[0].d) : f.e[0] }); continue; }
    const b = p.t === 'pow' ? p.b : p, e = p.t === 'pow' ? p.e : num(1);
    if (isNegNum(e)) neg.push({ b, e: num(-e.n, e.d) });
    else pos.push({ b, e });
  }
  // rationalize numeric square roots in the denominator
  neg = neg.filter(f => {
    if (f.b.t === 'num' && f.b.d === 1 && isNum(f.e, 1, 2)) { c = Q.div(c, R(f.b.n)); pos.push({ b: f.b, e: f.e }); return false; }
    return true;
  });
  // cancel common polynomial factors
  if (o.expand !== undefined) polyCancel(pos, neg, v, cc => { c = Q.mul(c, cc); });
  // cancel powers of x between a polynomial numerator and x^k in the denominator
  if (o.expand !== undefined) for (const dn of neg) {
    if (!(dn.b.t === 'sym' && dn.b.name === v && isInt(dn.e))) continue;
    for (const nf of pos) {
      if (nf.b.t !== 'add' || !isOne(nf.e)) continue;
      const P = toPoly(nf.b, v); if (!P) continue;
      let m = 0; while (m < P.length - 1 && P[m].n === 0) m++;
      const k = Math.min(m, dn.e.n); if (k < 1) continue;
      nf.b = fromPoly(P.slice(k), v); dn.e = num(dn.e.n - k);
    }
  }
  if (o.expand !== undefined && neg.length) for (const nf of pos) {
    if (nf.b.t !== 'add' || !isOne(nf.e)) continue;
    const lists = nf.b.a.map(atoms); if (lists.some(l => !l)) continue;
    let terms = nf.b.a, changed = false;
    for (const dn of neg) {
      if (dn.e.t !== 'num' || dn.e.n <= 0) continue;
      const kk = key(dn.b);
      let m = Infinity;
      for (const l of lists) { const a = l.find(x => x.k === kk); m = Math.min(m, a ? a.e : 0); }
      const k = Math.min(m, Q.val(dn.e)); if (!(k > 0)) continue;
      const kq = identify(k); if (!kq || kq.t !== 'num') continue;
      terms = terms.map(t => simpDiv(t, powMake(dn.b, kq), { v }));
      dn.e = simplify(add(dn.e, num(-kq.n, kq.d))); changed = true;
    }
    if (changed) nf.b = simpAdd(terms, { v });
  }
  neg = neg.filter(f => !isZero(f.e));
  for (const f of pos) if (f.b.t === 'add' && isOne(f.e) && f.b.a.every(isNeg)) { f.b = simpAdd(f.b.a.map(negate), { v }); c = Q.neg(c); }
  pos = pos.filter(f => !(f.b.t === 'num' && f.b.n === 1 && f.b.d === 1));
  neg = neg.filter(f => !(f.b.t === 'num' && f.b.n === 1 && f.b.d === 1));
  // pull numeric content out of sums when it cancels with the coefficient
  if (c.d !== 1) for (const f of pos) if (f.b.t === 'add' && isOne(f.e)) { const g = gcd(contentInt(f.b), c.d); if (g > 1) { f.b = simpAdd(scaleAdd(f.b, g).a, {}); c = Q.mul(c, R(g)); } }
  if (c.n !== 1 && neg.length) for (const f of neg) if (f.b.t === 'add' && isOne(f.e)) { const g = gcd(contentInt(f.b), c.n); if (g > 1) { f.b = simpAdd(scaleAdd(f.b, g).a, {}); c = Q.div(c, R(g)); } }
  const P = pos.map(f => powMake(f.b, f.e)), N = neg.map(f => powMake(f.b, f.e));
  if (!N.length) {
    if (o.expand && P.length === 1 && P[0].t === 'add' && (c.n !== 1 || c.d !== 1)) return simpAdd(P[0].a.map(t => simpMul([fromQ(c), t], { v })), { v });
    return mulMake(c, P, v);
  }
  return div(mulMake(R(c.n), P, v), mulMake(R(c.d), N, v));
}

function simpMul(list, o) {
  if (o.expand) list = list.map(x => x.t === 'add' ? together(x, o) : x);
  const acc = { c: R(1), f: [] };
  list.forEach(x => factorsOf(x, 1, acc));
  return buildFromFactors(acc, o);
}
function simpDiv(n, d, o) {
  if (o.expand) { if (n.t === 'add') n = together(n, o); if (d.t === 'add') d = together(d, o); }
  const acc = { c: R(1), f: [] };
  factorsOf(n, 1, acc); factorsOf(d, -1, acc);
  if (!isFinite(acc.c.n) || isNaN(acc.c.n)) return div(n, d);
  return buildFromFactors(acc, o);
}

function splitCoef(t) {
  if (t.t === 'num') return { c: R(t.n, t.d), rest: null };
  if (t.t === 'mul' && t.a[0].t === 'num') {
    const r = t.a.slice(1);
    return { c: R(t.a[0].n, t.a[0].d), rest: r.length === 1 ? r[0] : mul(...r) };
  }
  if (t.t === 'div') {
    const s = splitCoef(t.n);
    return { c: s.c, rest: div(s.rest || num(1), t.d) };
  }
  return { c: R(1), rest: t };
}
function buildTerm(c, rest) {
  if (c.n === 0) return num(0);
  if (!rest) return fromQ(c);
  if (c.n === 1 && c.d === 1) return rest;
  if (rest.t === 'mul') return mul(fromQ(c), ...rest.a);
  if (rest.t === 'div') {
    const nn = buildTerm(R(c.n), isOne(rest.n) ? null : rest.n);
    return c.d === 1 ? div(nn, rest.d) : div(nn, simpMul([num(c.d), rest.d], {}));
  }
  return mul(fromQ(c), rest);
}
function monoDeg(t, v) {
  const { rest } = splitCoef(t);
  if (!rest) return 0;
  if (!dep(rest, v)) return 0;
  if (rest.t === 'sym') return 1;
  if (rest.t === 'pow' && rest.b.t === 'sym' && rest.b.name === v && rest.e.t === 'num' && rest.e.n > 0) return Q.val(rest.e);
  if (rest.t === 'mul' && rest.a.every(f => !dep(f, v) || (f.t === 'sym') || (f.t === 'pow' && f.b.t === 'sym' && f.b.name === v && f.e.t === 'num' && f.e.n > 0))) {
    let s = 0; for (const f of rest.a) if (dep(f, v)) s += f.t === 'sym' ? 1 : Q.val(f.e); return s;
  }
  return -1;
}
function simpAdd(list, o) {
  const v = o.v || 'x';
  const flat = [];
  const push = t => {
    if (t.t === 'add') t.a.forEach(push);
    else if (t.t === 'mul' && t.a.length === 2 && t.a[0].t === 'num' && t.a[1].t === 'add') t.a[1].a.forEach(x => push(simpMul([t.a[0], x], o)));
    else flat.push(t);
  };
  list.forEach(push);
  let cst = R(0); const groups = [];
  for (const t of flat) {
    const { c, rest } = splitCoef(t);
    if (!rest) { cst = Q.add(cst, c); continue; }
    const k = key(rest);
    const g = groups.find(x => x.k === k);
    if (g) g.c = Q.add(g.c, c); else groups.push({ k, c, rest });
  }
  let terms = groups.filter(g => g.c.n !== 0).map(g => buildTerm(g.c, g.rest));
  if (cst.n !== 0) terms.push(fromQ(cst));
  if (!terms.length) return num(0);
  // order: polynomial terms by descending degree, then other terms, then constants
  terms = terms.map((t, i) => ({ t, i, d: monoDeg(t, v) }))
    .sort((a, b) => {
      const ka = a.d > 0 ? 0 : a.d === 0 ? 2 : 1, kb = b.d > 0 ? 0 : b.d === 0 ? 2 : 1;
      if (ka !== kb) return ka - kb;
      if (ka === 0) return b.d - a.d;
      return a.i - b.i;
    }).map(x => x.t);
  if (terms.length === 2 && isNeg(terms[0]) && !isNeg(terms[1]) && terms[1].t === 'num') terms.reverse();
  let res = terms.length === 1 ? terms[0] : add(...terms);
  if (o.expand && res.t === 'add') {
    const cf = commonFactor(res, o);
    if (cf) return cf;
    if (res.a.some(t => needsExpand(t))) {
      const ex = simplify(expand(res), { v });
      if (isPoly(ex, v)) return ex;
      if (o.expand && countTerms(ex) <= res.a.length) return ex;
    }
  }
  return res;
}
function leadNeg(a, v) {
  let best = a.a[0], bd = -2;
  for (const t of a.a) { const d = monoDeg(t, v); if (d > bd) { bd = d; best = t; } }
  return bd > 0 ? isNeg(best) : a.a.every(isNeg);
}
function countTerms(e) { return e.t === 'add' ? e.a.length : 1; }
function atoms(t) { // atomic factors of a term: [{k, b, e(number)}]
  const fs = t.t === 'mul' ? t.a : [t], out = [];
  for (const f of fs) {
    if (f.t === 'num') continue;
    if (f.t === 'div') return null;
    if (f.t === 'pow' && f.e.t === 'num') out.push({ k: key(f.b), b: f.b, e: Q.val(f.e), q: R(f.e.n, f.e.d) });
    else out.push({ k: key(f), b: f, e: 1, q: R(1) });
  }
  return out;
}
function commonFactor(sum, o) {
  const v = o.v || 'x';
  const lists = sum.a.map(atoms);
  if (lists.some(l => !l)) return null;
  const common = [];
  for (const a of lists[0]) {
    let min = a.q, ok = a.e > 0;
    for (const l of lists.slice(1)) {
      const m = l.find(x => x.k === a.k);
      if (!m || m.e <= 0) { ok = false; break; }
      if (Q.val(m.q) < Q.val(min)) min = m.q;
    }
    if (ok) common.push({ b: a.b, q: min });
  }
  const strong = common.filter(c => c.b.t === 'add' || (c.b.t === 'pow' && dep(c.b.e, v)));
  if (!strong.length) return null;
  const use = common.filter(c => dep(c.b, v));
  const cprod = use.map(c => powMake(c.b, fromQ(c.q)));
  const inner = sum.a.map(t => simpDiv(t, cprod.length === 1 ? cprod[0] : mul(...cprod), { v }));
  let inn = simplify(add(...inner), { v, expand: true });
  if (isZero(inn)) return num(0);
  let g = 1;
  if (inn.t === 'add') {
    g = contentInt(inn); if (g > 1) inn = simpAdd(scaleAdd(inn, g).a, { v }); else g = 1;
    if (leadNeg(inn, v)) { g = -g; inn = simpAdd(inn.a.map(negate), { v }); }
  }
  return simpMul([num(g), ...cprod, inn], { v });
}
function together(sum, o) { // combine a sum containing fractions into one fraction
  const v = o.v || 'x';
  if (sum.t !== 'add' || !sum.a.some(t => t.t === 'div' && dep(t.d, v))) return sum;
  const den = []; let L = 1;
  for (const t of sum.a) {
    const acc = { c: R(1), f: [] }; factorsOf(t, 1, acc);
    L = L / gcd(L, acc.c.d) * acc.c.d;
    for (const f of acc.f) {
      const ex = f.e.length === 1 ? f.e[0] : simplify(add(...f.e));
      if (!isNegNum(ex)) continue;
      const q = R(-ex.n, ex.d), slot = den.find(d => d.k === f.k);
      if (!slot) den.push({ k: f.k, b: f.b, q }); else if (Q.val(q) > Q.val(slot.q)) slot.q = q;
    }
  }
  if (!den.length) return sum;
  const D = den.map(d => powMake(d.b, fromQ(d.q)));
  if (L > 1) D.unshift(num(L));
  const Dprod = D.length === 1 ? D[0] : mul(...D);
  const n = simplify(add(...sum.a.map(t => simpMul([t, ...D], { v }))), { v, expand: true });
  return simpDiv(n, Dprod, { v, expand: true });
}
function needsExpand(t) {
  if (t.t === 'mul') return t.a.some(f => f.t === 'add' || (f.t === 'pow' && f.b.t === 'add' && isInt(f.e) && f.e.n > 0));
  if (t.t === 'pow') return t.b.t === 'add' && isInt(t.e) && t.e.n > 1;
  return false;
}

function expand(e) {
  if (e.t === 'add') return add(...e.a.map(expand));
  if (e.t === 'mul') {
    let terms = [num(1)];
    for (const f of e.a) {
      const fe = expand(f), fts = fe.t === 'add' ? fe.a : [fe], nt = [];
      for (const a of terms) for (const b of fts) nt.push(mul(a, b));
      terms = nt;
      if (terms.length > 600) return e;
    }
    return terms.length === 1 ? terms[0] : add(...terms);
  }
  if (e.t === 'pow' && isInt(e.e) && e.e.n > 1 && e.e.n <= 8 && e.b.t === 'add') return expand(mul(...Array(e.e.n).fill(e.b)));
  if (e.t === 'div') return div(expand(e.n), e.d);
  return e;
}

function isPoly(e, v) {
  switch (e.t) {
    case 'num': case 'sym': return true;
    case 'add': case 'mul': return e.a.every(x => isPoly(x, v));
    case 'pow': return !dep(e, v) || (isPoly(e.b, v) && isInt(e.e) && e.e.n >= 0);
    default: return !dep(e, v);
  }
}

/* ---------- polynomials with rational coefficients ---------- */
function toPoly(e, v) {
  const s = simplify(expand(simplify(e, { v })), { v });
  if (!isPoly(s, v)) return null;
  const coeffs = [];
  const terms = s.t === 'add' ? s.a : [s];
  for (const t of terms) {
    const { c, rest } = splitCoef(t);
    let deg = 0;
    if (rest) {
      const fs = rest.t === 'mul' ? rest.a : [rest];
      for (const f of fs) {
        if (f.t === 'sym' && f.name === v) deg += 1;
        else if (f.t === 'pow' && f.b.t === 'sym' && f.b.name === v && isInt(f.e)) deg += f.e.n;
        else return null; // symbolic or irrational coefficient
      }
    }
    while (coeffs.length <= deg) coeffs.push(R(0));
    coeffs[deg] = Q.add(coeffs[deg], c);
  }
  return trimPoly(coeffs);
}
function trimPoly(p) { p = p.slice(); while (p.length > 1 && p[p.length - 1].n === 0) p.pop(); if (!p.length) p.push(R(0)); return p; }
function polyZero(p) { return p.every(c => c.n === 0); }
function fromPoly(p, v) {
  const terms = [];
  for (let i = p.length - 1; i >= 0; i--) {
    if (p[i].n === 0) continue;
    const xp = i === 0 ? null : i === 1 ? sym(v) : pow(sym(v), num(i));
    terms.push(buildTerm(p[i], xp));
  }
  if (!terms.length) return num(0);
  return terms.length === 1 ? terms[0] : add(...terms);
}
function polyDiv(A, B) {
  A = trimPoly(A); B = trimPoly(B);
  const q = []; let r = A.slice();
  const db = B.length - 1, lb = B[db];
  for (let i = r.length - 1 - db; i >= 0; i--) {
    const coef = Q.div(r[i + db], lb); q[i] = coef;
    for (let j = 0; j <= db; j++) r[i + j] = Q.add(r[i + j], Q.neg(Q.mul(coef, B[j])));
  }
  for (let i = 0; i < q.length; i++) if (!q[i]) q[i] = R(0);
  return { q: q.length ? trimPoly(q) : [R(0)], r: trimPoly(r.slice(0, Math.max(db, 1))) };
}
function polyGcd(A, B) {
  A = trimPoly(A); B = trimPoly(B);
  while (!polyZero(B)) { const { r } = polyDiv(A, B); A = B; B = r; }
  const lead = A[A.length - 1];
  return A.map(c => Q.div(c, lead));
}
function polyEval(p, x) { let s = R(0); for (let i = p.length - 1; i >= 0; i--) s = Q.add(Q.mul(s, x), p[i]); return s; }

function polyCancel(pos, neg, v, mulC) {
  for (const dn of neg) {
    if (dn.b.t !== 'add' || !isInt(dn.e)) continue;
    let B = toPoly(dn.b, v); if (!B || B.length < 2) continue;
    for (const nf of pos) {
      if (!isOne(nf.e) || dn.e.n < 1) continue;
      let P = toPoly(nf.b, v); if (!P || P.length < 2) continue;
      const g = polyGcd(P, B);
      if (g.length < 2) continue;
      if (g.length === B.length) { // B divides P
        P = polyDiv(P, B).q;
        const lb = B[B.length - 1]; mulC(R(1)); // B kept as is
        nf.b = fromPoly(P, v);
        dn.e = num(dn.e.n - 1);
      } else if (dn.e.n === 1) {
        P = polyDiv(P, g).q; B = polyDiv(B, g).q;
        nf.b = fromPoly(P, v); dn.b = fromPoly(B, v);
      } else continue;
      if (nf.b.t === 'num') { mulC(R(nf.b.n, nf.b.d)); nf.b = num(1); }
      if (dn.b.t === 'num') { mulC(R(dn.b.d, dn.b.n)); dn.b = num(1); }
    }
  }
  for (let i = neg.length - 1; i >= 0; i--) if (isZero(neg[i].e)) neg.splice(i, 1);
}

/* ---------- exact function values ---------- */
function piCoef(x) {
  if (isZero(x)) return R(0);
  if (x.t === 'sym' && x.name === 'pi') return R(1);
  if (x.t === 'mul' && x.a.length === 2 && x.a[0].t === 'num' && x.a[1].t === 'sym' && x.a[1].name === 'pi') return R(x.a[0].n, x.a[0].d);
  if (x.t === 'div' && x.n.t === 'sym' && x.n.name === 'pi' && x.d.t === 'num') return R(x.d.d, x.d.n);
  return null;
}
const SQ = k => pow(num(k), HALF(), true);
function sinDeg(deg) { // deg: rational number of degrees; returns node or null
  let d = ((deg % 360) + 360) % 360;
  let sign = 1;
  if (d >= 180) { d -= 180; sign = -1; }
  if (d > 90) d = 180 - d;
  const tbl = { 0: num(0), 30: num(1, 2), 45: mul(num(1, 2), SQ(2)), 60: mul(num(1, 2), SQ(3)), 90: num(1) };
  if (!(d in tbl)) return null;
  const v = tbl[d];
  return sign < 0 ? simplify(negate(v)) : v;
}
function simpFn(f, x, base) {
  const o = {};
  if (f === 'ln') {
    if (isOne(x)) return num(0);
    if (x.t === 'sym' && x.name === 'e') return num(1);
    if (x.t === 'pow' && x.b.t === 'sym' && x.b.name === 'e') return x.e;
  }
  if (f === 'log' && base) {
    if (isOne(x)) return num(0);
    if (key(x) === key(base)) return num(1);
    if (x.t === 'pow' && key(x.b) === key(base)) return x.e;
    if (x.t === 'num' && x.d === 1 && base.t === 'num' && base.d === 1 && base.n > 1) {
      let k = 0, m = 1; while (m < x.n) { m *= base.n; k++; } if (m === x.n) return num(k);
    }
    if (x.t === 'num' && x.n === 1 && base.t === 'num' && base.d === 1 && base.n > 1) {
      let k = 0, m = 1; while (m < x.d) { m *= base.n; k++; } if (m === x.d) return num(-k);
    }
  }
  if (f === 'abs') {
    if (x.t === 'num') return num(Math.abs(x.n), x.d);
    if (x.t === 'sym' && (x.name === 'pi' || x.name === 'e')) return x;
  }
  if (['sin', 'cos', 'tan', 'sec', 'csc', 'cot'].includes(f)) {
    const k = piCoef(x);
    if (k) {
      const deg = Q.val(k) * 180;
      if (Math.abs(deg - Math.round(deg)) < 1e-9) {
        const s = sinDeg(Math.round(deg)), c = sinDeg(Math.round(deg) + 90);
        if (s && c) {
          const pick = { sin: [s, null], cos: [c, null], tan: [s, c], cot: [c, s], sec: [num(1), c], csc: [num(1), s] }[f];
          if (!pick[1]) return pick[0];
          if (isZero(pick[1])) return fn(f, x); // undefined
          return simplify(div(pick[0], pick[1]), o);
        }
      }
    }
    if (isNeg(x) && x.t !== 'num') {
      const inner = fn(f, simplify(negate(x), o));
      return ['cos', 'sec'].includes(f) ? inner : mul(num(-1), inner);
    }
  }
  if (['arcsin', 'arccos', 'arctan'].includes(f) && x.t === 'num') {
    const k = key(x);
    const P = (n, d) => simplify(mul(num(n, d), sym('pi')));
    const tbl = {
      arcsin: { '0': num(0), '1': P(1, 2), '-1': P(-1, 2), '1/2': P(1, 6), '-1/2': P(-1, 6) },
      arccos: { '0': P(1, 2), '1': num(0), '-1': sym('pi'), '1/2': P(1, 3), '-1/2': P(2, 3) },
      arctan: { '0': num(0), '1': P(1, 4), '-1': P(-1, 4) }
    }[f];
    if (k in tbl) return tbl[k];
  }
  if ((f === 'sinh' || f === 'tanh') && isZero(x)) return num(0);
  if (f === 'cosh' && isZero(x)) return num(1);
  return fn(f, x, base);
}

/* ================= numeric evaluation ================= */
function evalN(e, env) {
  switch (e.t) {
    case 'num': return e.n / e.d;
    case 'sym': if (e.name in env) return env[e.name]; if (e.name === 'pi') return Math.PI; if (e.name === 'e') return Math.E; return NaN;
    case 'add': { let s = 0; for (const x of e.a) s += evalN(x, env); return s; }
    case 'mul': { let s = 1; for (const x of e.a) s *= evalN(x, env); return s; }
    case 'div': return evalN(e.n, env) / evalN(e.d, env);
    case 'grp': return evalN(e.x, env);
    case 'pow': {
      const b = evalN(e.b, env), x = evalN(e.e, env);
      if (b < 0 && e.e.t === 'num' && e.e.d % 2 === 1 && e.e.d > 1) { const r = Math.pow(-b, x); return e.e.n % 2 === 0 ? r : -r; }
      return Math.pow(b, x);
    }
    case 'fn': {
      const x = evalN(e.x, env);
      switch (e.f) {
        case 'sin': return Math.sin(x); case 'cos': return Math.cos(x); case 'tan': return Math.tan(x);
        case 'sec': return 1 / Math.cos(x); case 'csc': return 1 / Math.sin(x); case 'cot': return Math.cos(x) / Math.sin(x);
        case 'arcsin': return Math.asin(x); case 'arccos': return Math.acos(x); case 'arctan': return Math.atan(x);
        case 'sinh': return Math.sinh(x); case 'cosh': return Math.cosh(x); case 'tanh': return Math.tanh(x);
        case 'ln': return x > 0 ? Math.log(x) : x === 0 ? -Infinity : NaN;
        case 'log': { const b = evalN(e.base, env); return x > 0 ? Math.log(x) / Math.log(b) : x === 0 ? -Infinity : NaN; }
        case 'abs': return Math.abs(x);
      }
    }
  }
  return NaN;
}

/* ================= LaTeX ================= */
const FN_TEX = { sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', csc: '\\csc', cot: '\\cot', ln: '\\ln',
  arcsin: '\\arcsin', arccos: '\\arccos', arctan: '\\arctan', sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh' };
function par(t) { return /\\frac|\\sqrt|\\left/.test(t) ? '\\left(' + t + '\\right)' : '(' + t + ')'; }
function symTex(n) { return n === 'pi' ? '\\pi' : n; }
function tex(e, ctx) {
  ctx = ctx || {};
  switch (e.t) {
    case 'num': {
      if (e.d === 1) return '' + e.n;
      if (ctx.exp) return e.n + '/' + e.d;
      return (e.n < 0 ? '-' : '') + '\\frac{' + Math.abs(e.n) + '}{' + e.d + '}';
    }
    case 'sym': return symTex(e.name);
    case 'grp': return par(tex(e.x, { v: ctx.v }));
    case 'D': return '\\frac{d}{d' + (ctx.v || 'x') + '}\\left[' + tex(e.x, { v: ctx.v }) + '\\right]';
    case 'add': {
      let s = '';
      e.a.forEach((t, i) => {
        if (i === 0) s += tex(t, { v: ctx.v, exp: ctx.exp });
        else if (isNeg(t)) { const nt = negate(t), tt = tex(nt, { v: ctx.v, exp: ctx.exp }); s += ' - ' + (nt.t === 'add' ? par(tt) : tt); }
        else s += ' + ' + tex(t, { v: ctx.v, exp: ctx.exp });
      });
      return s;
    }
    case 'div': {
      if (isNeg(e.n)) return '-' + tex(div(negate(e.n), e.d), ctx);
      if (ctx.exp) return '(' + tex(e.n, ctx) + ')/(' + tex(e.d, ctx) + ')';
      return '\\frac{' + tex(e.n, { v: ctx.v }) + '}{' + tex(e.d, { v: ctx.v }) + '}';
    }
    case 'mul': return mulTex(e, ctx);
    case 'pow': return powTex(e, ctx);
    case 'fn': {
      const arg = e.x.t === 'grp' ? e.x.x : e.x;
      if (e.f === 'abs') return '\\left|' + tex(arg, { v: ctx.v }) + '\\right|';
      return fnHead(e) + par(tex(arg, { v: ctx.v }));
    }
  }
  return '';
}
function fnHead(e, sup) {
  let h = e.f === 'log' ? (isNum(e.base, 10) ? '\\log' : '\\log_{' + tex(e.base) + '}') : FN_TEX[e.f];
  if (sup) h += '^{' + sup + '}';
  return h;
}
function needsParenAsBase(b) {
  return b.t === 'add' || b.t === 'mul' || b.t === 'div' || b.t === 'pow' || b.t === 'D' || b.t === 'fn' ||
    (b.t === 'num' && (b.n < 0 || b.d !== 1));
}
function powTex(e, ctx) {
  const v = ctx.v;
  if (e.root && e.b.t === 'grp') e = pow(e.b.x, e.e, true);
  if (e.e.t === 'grp') e = pow(e.b, e.e.x, e.root);
  if (e.root && isNum(e.e, 1, 2)) return '\\sqrt{' + tex(e.b, { v }) + '}';
  if (e.root && isNum(e.e, 1, 3)) return '\\sqrt[3]{' + tex(e.b, { v }) + '}';
  if (e.b.t === 'fn' && e.b.f !== 'abs' && isInt(e.e) && e.e.n > 0)
    return fnHead(e.b, e.e.n) + par(tex(e.b.x.t === 'grp' ? e.b.x.x : e.b.x, { v }));
  let bt = tex(e.b, { v });
  if (e.b.t === 'grp') bt = bt;
  else if (needsParenAsBase(e.b)) bt = par(bt);
  return bt + '^{' + tex(e.e, { v, exp: true }) + '}';
}
function factorTex(f, ctx, i) {
  const t = tex(f, { v: ctx.v, exp: ctx.exp });
  if (f.t === 'add') return par(t);
  if (f.t === 'num' && (f.n < 0 || (i > 0 && f.d !== 1))) return par(t);
  if (f.t === 'mul' || (f.t === 'div' && isNeg(f.n))) return par(t);
  return t;
}
function mulTex(e, ctx) {
  let fs = e.a.slice();
  if (fs.length && fs[0].t === 'num' && fs[0].n < 0) {
    return '-' + mulTex(mul(num(-fs[0].n, fs[0].d), ...fs.slice(1)), ctx);
  }
  let coef = null;
  if (fs.length && fs[0].t === 'num') { coef = fs[0]; fs = fs.slice(1); }
  if (coef && isOne(coef)) coef = null;
  if (!fs.length) return coef ? tex(coef, ctx) : '1';
  if (coef && coef.d !== 1 && !ctx.exp) {
    const inlinePrefix = fs.some(f => hasD(f) || f.t === 'grp' || (f.t === 'pow' && isNeg(f.e)));
    if (inlinePrefix) return '\\frac{' + coef.n + '}{' + coef.d + '}' + joinFactors(fs, ctx, true);
    const top = coef.n === 1 ? joinFactors(fs, ctx, false) : coef.n + joinFactors(fs, ctx, true);
    return '\\frac{' + top + '}{' + coef.d + '}';
  }
  return (coef ? tex(coef, ctx) : '') + joinFactors(fs, ctx, !!coef);
}
function joinFactors(fs, ctx, afterCoef) {
  let s = '';
  fs.forEach((f, i) => {
    const t = factorTex(f, ctx, i + (afterCoef ? 1 : 0));
    const prevD = i > 0 && fs[i - 1].t === 'D';
    const needDot = (i > 0 || afterCoef) && (/^[0-9.]/.test(t) || f.t === 'D' || prevD || (f.t === 'div' && (i > 0 || afterCoef)));
    s += (needDot ? ' \\cdot ' : (s ? ' ' : '')) + t;
  });
  return s;
}

/* ================= differentiation, step by step ================= */
const vtex = v => v;
function ruleNote(id, info, v) {
  const d = '\\frac{d}{d' + v + '}';
  switch (id) {
    case 'const': return { k: id, t: 'Constant rule', m: d + '(c) = 0' };
    case 'x': return { k: id, t: 'Power rule', m: d + '(' + v + ') = 1' };
    case 'power': return { k: id, t: 'Power rule', m: d + '(' + v + '^n) = n' + v + '^{n-1}' };
    case 'cmul': return { k: id, t: 'Constant multiple rule', m: d + '[c\\,f] = c\\,f\'' };
    case 'sum': return { k: id, t: 'Sum and difference rule', m: '\\text{differentiate term by term}' };
    case 'product': return { k: id + key(info.f), t: 'Product rule', m: '(fg)\' = f\'g + fg\'', w: 'f = ' + tex(info.f, { v }) + ',\\; g = ' + tex(info.g, { v }) };
    case 'quotient': return { k: id + key(info.f), t: 'Quotient rule', m: '\\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}', w: 'f = ' + tex(info.f, { v }) + ',\\; g = ' + tex(info.g, { v }) };
    case 'chainpow': return { k: id + key(info.u), t: 'Chain rule (power of a function)', m: d + '[u^n] = nu^{n-1}\\cdot u\'', w: 'u = ' + tex(info.u, { v }) };
    case 'chain': return { k: id + info.f + key(info.u), t: 'Chain rule', m: info.formula, w: 'u = ' + tex(info.u, { v }) };
    case 'basic': return { k: id + info.f, t: info.name, m: info.formula };
    case 'exp': return { k: id, t: 'Exponential rule', m: d + '(e^{' + v + '}) = e^{' + v + '}' };
    case 'expchain': return { k: id + key(info.u), t: 'Chain rule (exponential)', m: d + '[e^{u}] = e^{u}\\cdot u\'', w: 'u = ' + tex(info.u, { v }) };
    case 'expb': return { k: id + key(info.u), t: 'Exponential rule', m: d + '[b^{u}] = b^{u}\\ln(b)\\cdot u\'', w: info.u.t === 'sym' ? null : 'u = ' + tex(info.u, { v }) };
    case 'logdiff': return { k: id, t: 'Logarithmic differentiation', m: 'b^{e} = e^{e\\ln b}\\;\\Rightarrow\\;' + d + '[b^{e}] = b^{e}\\cdot' + d + '[e\\ln b]' };
    case 'root': return { k: id, t: 'Rewrite the root as a power', m: '\\sqrt[n]{u} = u^{1/n}' };
    case 'negexp': return { k: id, t: 'Rewrite with a negative exponent', m: '\\frac{c}{' + v + '^n} = c\\,' + v + '^{-n}' };
  }
  return { k: id, t: id, m: '' };
}
function outerDeriv(f, u, base) {
  switch (f) {
    case 'sin': return fn('cos', u);
    case 'cos': return mul(num(-1), fn('sin', u));
    case 'tan': return pow(fn('sec', u), num(2));
    case 'sec': return mul(fn('sec', u), fn('tan', u));
    case 'csc': return mul(num(-1), fn('csc', u), fn('cot', u));
    case 'cot': return mul(num(-1), pow(fn('csc', u), num(2)));
    case 'ln': return div(num(1), u);
    case 'log': return div(num(1), mul(u, fn('ln', base)));
    case 'arcsin': return div(num(1), pow(add(num(1), mul(num(-1), pow(u, num(2)))), HALF(), true));
    case 'arccos': return mul(num(-1), div(num(1), pow(add(num(1), mul(num(-1), pow(u, num(2)))), HALF(), true)));
    case 'arctan': return div(num(1), add(num(1), pow(u, num(2))));
    case 'sinh': return fn('cosh', u);
    case 'cosh': return fn('sinh', u);
    case 'tanh': return div(num(1), pow(fn('cosh', u), num(2)));
    case 'abs': return div(u, fn('abs', u));
  }
  throw new Error('No derivative for ' + f);
}
const FN_NAME = { sin: 'Derivative of sine', cos: 'Derivative of cosine', tan: 'Derivative of tangent', sec: 'Derivative of secant',
  csc: 'Derivative of cosecant', cot: 'Derivative of cotangent', ln: 'Derivative of ln', log: 'Derivative of a logarithm',
  arcsin: 'Derivative of arcsin', arccos: 'Derivative of arccos', arctan: 'Derivative of arctan', sinh: 'Derivative of sinh',
  cosh: 'Derivative of cosh', tanh: 'Derivative of tanh', abs: 'Derivative of absolute value' };

function applyRule(u, v, notes) {
  const note = (id, info) => notes.push(ruleNote(id, info || {}, v));
  if (u.t === 'grp') return applyRule(u.x, v, notes);
  if (!dep(u, v)) { note('const'); return num(0); }
  if (u.t === 'sym') { note('x'); return num(1); }
  switch (u.t) {
    case 'add': note('sum'); return add(...u.a.map(t => applyRule(t, v, notes)));
    case 'mul': {
      const cs = u.a.filter(f => !dep(f, v)), vs = u.a.filter(f => dep(f, v));
      if (cs.length) {
        note('cmul');
        const inner = vs.length === 1 ? vs[0] : mul(...vs);
        const r = applyRule(inner, v, notes);
        return mul(...cs, (r.t === 'add' || r.t === 'mul') ? grp(r) : r);
      }
      const f = vs[0], g = vs.length === 2 ? vs[1] : mul(...vs.slice(1));
      note('product', { f, g });
      return add(mul(Dn(f), g), mul(f, Dn(g)));
    }
    case 'div': {
      if (!dep(u.d, v)) { note('cmul'); return div(applyRule(u.n, v, notes), u.d); }
      if (!dep(u.n, v)) {
        let b = null, n = null;
        if (u.d.t === 'sym') { b = u.d; n = num(1); }
        else if (u.d.t === 'pow' && u.d.b.t === 'sym' && u.d.b.name === v && !dep(u.d.e, v)) { b = u.d.b; n = u.d.e; }
        if (b) { note('negexp'); const ne = simplify(negate(n)); return isOne(u.n) ? Dn(pow(b, ne)) : mul(u.n, Dn(pow(b, ne))); }
      }
      note('quotient', { f: u.n, g: u.d });
      return div(add(mul(Dn(u.n), u.d), mul(num(-1), u.n, Dn(u.d))), pow(u.d, num(2)));
    }
    case 'pow': {
      const b = u.b, e = u.e;
      if (u.root) { note('root'); return Dn(pow(b, e)); }
      if (dep(b, v) && !dep(e, v)) {
        const e1 = simplify(add(e, num(-1)));
        if (b.t === 'sym') { note('power'); return mul(e, pow(b, e1)); }
        note('chainpow', { u: b });
        return mul(e, pow(b, e1), Dn(b));
      }
      if (!dep(b, v)) {
        if (b.t === 'sym' && b.name === 'e') {
          if (e.t === 'sym') { note('exp'); return pow(b, e); }
          note('expchain', { u: e });
          return mul(pow(b, e), Dn(e));
        }
        note('expb', { u: e });
        return e.t === 'sym' ? mul(pow(b, e), fn('ln', b)) : mul(pow(b, e), fn('ln', b), Dn(e));
      }
      note('logdiff');
      return mul(pow(b, e), Dn(mul(e, fn('ln', b))));
    }
    case 'fn': {
      const U = sym('u'), X = sym(v);
      if (u.x.t === 'sym') {
        note('basic', { f: u.f, name: FN_NAME[u.f], formula: '\\frac{d}{d' + v + '}' + tex(fn(u.f, X, u.base)) + ' = ' + tex(simplify(outerDeriv(u.f, X, u.base), { v })) });
        return outerDeriv(u.f, u.x, u.base);
      }
      note('chain', { f: u.f, u: u.x, formula: '\\frac{d}{d' + v + '}' + tex(fn(u.f, U, u.base)) + ' = ' + tex(simplify(outerDeriv(u.f, U, u.base), { v: 'u' }), { v: 'u' }) + "\\cdot u'" });
      return mul(outerDeriv(u.f, u.x, u.base), Dn(u.x));
    }
  }
  throw new Error('Cannot differentiate this expression');
}

function stepPass(e, v, notes) {
  if (e.t === 'D') return applyRule(e.x, v, notes);
  switch (e.t) {
    case 'add': return add(...e.a.map(x => stepPass(x, v, notes)));
    case 'mul': return mul(...e.a.map((x, i) => {
      if (x.t !== 'D') return stepPass(x, v, notes);
      const r = tidy(applyRule(x.x, v, notes));
      if (r.t === 'add' || ((r.t === 'mul' || r.t === 'div') && i > 0)) return grp(r);
      return r;
    }));
    case 'div': return div(stepPass(e.n, v, notes), stepPass(e.d, v, notes));
    case 'pow': return pow(stepPass(e.b, v, notes), stepPass(e.e, v, notes), e.root);
    case 'fn': return fn(e.f, stepPass(e.x, v, notes), e.base);
    case 'grp': return grp(stepPass(e.x, v, notes));
  }
  return e;
}

function dedupeNotes(notes) {
  const seen = new Set(), out = [];
  const order = ['negexp', 'root', 'product', 'quotient', 'chain', 'chainpow', 'expchain', 'logdiff', 'sum', 'cmul', 'power', 'x', 'basic', 'exp', 'expb', 'const'];
  for (const n of notes) if (!seen.has(n.k)) { seen.add(n.k); out.push(n); }
  // "x" and "power" say the same thing
  const hasPower = out.some(n => n.k === 'power');
  return out.filter(n => !(hasPower && n.k === 'x'))
    .sort((a, b) => order.findIndex(o => a.k.startsWith(o)) - order.findIndex(o => b.k.startsWith(o)));
}

function primes(k) { return k <= 3 ? "'".repeat(k) : '^{(' + k + ')}'; }
function fname(k, v) { return 'f' + primes(k) + '(' + v + ')'; }

function differentiate(f, v, opts) {
  opts = opts || {};
  // returns {rows:[{lhs, rhs, notes}], result}
  const rows = [];
  let cur = Dn(tidy(f));
  let guard = 0;
  rows.push({ rhs: tex(cur, { v }), notes: [] });
  while (hasD(cur) && guard++ < 60) {
    const notes = [];
    cur = tidy(stepPass(cur, v, notes));
    rows.push({ rhs: tex(cur, { v }), notes: dedupeNotes(notes) });
  }
  const last = tex(cur, { v });
  const s1 = simplify(cur, { v });
  const s2 = simplify(cur, { v, expand: true });
  let t1 = tex(s1, { v }), t2 = tex(s2, { v });
  if (opts.noExpand) {
    if (t1 !== last) rows.push({ rhs: t1, notes: [{ k: 'simp', t: 'Simplify', m: '' }] });
    return { rows, result: s1 };
  }
  if (t1 !== last && t1 !== t2) rows.push({ rhs: t1, notes: [{ k: 'simp', t: 'Simplify', m: '' }] });
  const factored = x => x.t === 'mul' ? x.a.some(f => f.t === 'add' || (f.t === 'pow' && f.b.t === 'add')) : x.t === 'div' ? factored(x.n) : false;
  const lab = t1 === t2 || t1 === last ? 'Simplify' : (factored(s2) && !factored(s1)) ? 'Factor out the common factor' : 'Expand and collect like terms';
  if (t2 !== last) rows.push({ rhs: t2, notes: [{ k: 'simp2', t: lab, m: '' }] });
  return { rows, result: s2 };
}

/* ---------- rewriting an answer as one fraction or as separate fractions, with steps ---------- */
const N_ = (t, m, w) => ({ k: t, t, m: m || '', w: w || null });
function lcdOf(terms, v) {
  const den = []; let L = 1;
  for (const t of terms) {
    const acc = { c: R(1), f: [] }; factorsOf(t, 1, acc);
    L = L / gcd(L, acc.c.d) * acc.c.d;
    for (const f of acc.f) {
      const ex = f.e.length === 1 ? f.e[0] : simplify(add(...f.e));
      if (!isNegNum(ex)) continue;
      const q = R(-ex.n, ex.d), slot = den.find(d => d.k === f.k);
      if (!slot) den.push({ k: f.k, b: f.b, q }); else if (Q.val(q) > Q.val(slot.q)) slot.q = q;
    }
  }
  const D = den.map(d => powMake(d.b, fromQ(d.q)));
  if (L > 1) D.unshift(num(L));
  return D.length ? simpMul(D, { v }) : null;
}
function toSingleRows(e, v) {
  const rows = [];
  if (e.t !== 'add' || !e.a.some(t => t.t === 'div' && dep(t.d, v))) return { rows, result: e };
  const D = lcdOf(e.a, v);
  if (!D) return { rows, result: e };
  const nums = e.a.map(t => simplify(div(t, div(num(1), D)), { v }));
  rows.push({ rhs: tex(add(...nums.map(n => div(n, D))), { v }), notes: [N_('Common denominator', '', '\\text{rewrite every term over } ' + tex(D, { v }))] });
  rows.push({ rhs: tex(div(add(...nums), D), { v }), notes: [N_('Combine the numerators')] });
  const result = simplify(div(add(...nums), D), { v, expand: true });
  if (tex(result, { v }) !== rows[1].rhs) rows.push({ rhs: tex(result, { v }), notes: [N_('Simplify the numerator')] });
  return { rows, result };
}
function toSeparateRows(e, v) {
  const rows = [];
  const terms = e.t === 'add' ? e.a : [e];
  const splittable = t => t.t === 'div' && dep(t.d, v);
  if (!terms.some(splittable)) return { rows, result: e };
  let changedExp = false;
  const expanded = terms.map(t => {
    if (!splittable(t) || (t.n.t === 'add' && !t.n.a.some(x => needsExpand(x) || x.t === 'add'))) return t;
    const n = simplify(expand(simplify(expand(t.n), { v })), { v });
    if (n.t === 'add' && tex(n, { v }) !== tex(t.n, { v })) { changedExp = true; return div(n, t.d); }
    if (n.t === 'add') return div(n, t.d);
    return t;
  });
  if (!expanded.some(t => splittable(t) && t.n.t === 'add')) return { rows, result: e };
  if (changedExp) rows.push({ rhs: tex(expanded.length === 1 ? expanded[0] : add(...expanded), { v }), notes: [N_('Expand the numerator', '', '\\text{and collect like terms}')] });
  const split = [];
  expanded.forEach(t => { if (splittable(t) && t.n.t === 'add') t.n.a.forEach(x => split.push(div(x, t.d))); else split.push(t); });
  rows.push({ rhs: tex(add(...split), { v }), notes: [N_('Split into separate fractions', '\\frac{a+b}{c} = \\frac{a}{c} + \\frac{b}{c}')] });
  const result = simplify(add(...split.map(t => simplify(t, { v, expand: false }))), { v });
  if (tex(result, { v }) !== rows[rows.length - 1].rhs) rows.push({ rhs: tex(result, { v }), notes: [N_('Simplify each fraction')] });
  return { rows, result };
}

function hasAddFactor(e) {
  if (e.t === 'add') return true;
  if (e.t === 'mul') return e.a.some(hasAddFactor);
  if (e.t === 'pow') return hasAddFactor(e.b);
  return false;
}
function derivative(input, order, opts) {
  opts = opts || {};
  const form = opts.form || 'simplified';
  const f0 = parse(input);
  const v = opts.v || pickVar(f0);
  let f = simplify(f0, { v });
  const fTidy = tidy(f0);
  const out = { v, form, input: tex(fTidy, { v }), orders: [] };
  let cur = fTidy, pre = [];
  const monoDen = e => (e.t === 'add' ? e.a : [e]).every(t => t.t !== 'div' || !hasAddFactor(t.d));
  if (form === 'separate' && monoDen(f)) {
    const c = toSeparateRows(f, v);
    if (c.rows.length) {
      pre = [{ lhs: 'f(' + v + ')', rhs: tex(fTidy, { v }), notes: [N_('First rewrite f as separate fractions', '', '\\text{then each term can use the power rule}')] }].concat(c.rows);
      cur = tidy(c.result);
    }
  }
  for (let k = 1; k <= order; k++) {
    const d = differentiate(cur, v, { noExpand: form === 'separate' });
    d.rows[0].lhs = fname(k, v);
    let rows = d.rows, result = d.result;
    if (form !== 'simplified') {
      const c = form === 'single' ? toSingleRows(result, v) : toSeparateRows(result, v);
      rows = rows.concat(c.rows); result = c.result;
    }
    if (k === 1 && pre.length) rows = pre.concat(rows);
    out.orders.push({ k, lhs: fname(k, v), rows, result, resultTex: tex(result, { v }) });
    cur = result;
    if (isZero(cur) && k < order) {
      for (let j = k + 1; j <= order; j++) out.orders.push({ k: j, lhs: fname(j, v), rows: [{ lhs: fname(j, v), rhs: '\\frac{d}{d' + v + '}\\left[0\\right]', notes: [] }, { rhs: '0', notes: [ruleNote('const', {}, v)] }], result: num(0), resultTex: '0' });
      break;
    }
  }
  out.exprs = [f].concat(out.orders.map(o => o.result));
  return out;
}

/* ---------- evaluate an expression at a point ---------- */
function parsePoint(s) {
  const t = normalize(s).trim();
  if (/^\+?inf(inity)?$/.test(t)) return { inf: 1, tex: '\\infty', val: Infinity };
  if (/^-inf(inity)?$/.test(t)) return { inf: -1, tex: '-\\infty', val: -Infinity };
  const e = simplify(parse(t));
  const syms = [...symbols(e)].filter(n => n !== 'pi' && n !== 'e');
  if (syms.length) throw new ParseError('The point must be a number, like 2, -1/2 or pi/4', 0);
  const val = evalN(e, {});
  if (!isFinite(val)) throw new ParseError('That point is not a real number', 0);
  return { expr: e, tex: tex(e), val };
}
function evaluateAt(expr, v, pt) {
  const subbed = subst(expr, v, grp(pt.expr));
  const exact = simplify(subbed, { v, expand: true });
  const val = evalN(exact, {});
  return { subTex: tex(subbed, { v }), exactTex: tex(exact, { v }), val, exactIsNum: exact.t === 'num' };
}

/* ================= limits ================= */
function fmt(x) {
  if (!isFinite(x)) return isNaN(x) ? 'undefined' : (x > 0 ? '∞' : '−∞');
  if (Math.abs(x) < 1e-12) return '0';
  const a = Math.abs(x);
  let s = (a >= 1e7 || a < 1e-4) ? x.toExponential(4) : x.toPrecision(7);
  if (s.includes('e')) { const [m, ex] = s.split('e'); s = m.replace(/\.?0+$/, '') + ' × 10^' + ex.replace('+', ''); }
  else if (s.includes('.')) s = s.replace(/\.?0+$/, '');
  return s.replace(/^-/, '−');
}
function identify(x) {
  if (!isFinite(x)) return null;
  const tol = 1e-6 * Math.max(1, Math.abs(x));
  const asFrac = y => {
    for (let d = 1; d <= 64; d++) { const n = Math.round(y * d); if (Math.abs(n / d - y) < tol / Math.max(1, Math.abs(y) / 1)) return num(n, d); }
    return null;
  };
  let r = asFrac(x); if (r) return r;
  for (const [c, node] of [[Math.PI, sym('pi')], [Math.E, sym('e')], [Math.SQRT2, SQ(2)], [Math.sqrt(3), SQ(3)], [Math.LN2, fn('ln', num(2))]]) {
    r = asFrac(x / c); if (r && r.n !== 0 && Math.abs(r.n) <= 64) return simplify(mul(r, node));
  }
  return null;
}
function sampleSide(f, v, a, side) { // side -1 left, +1 right ; a finite
  const out = [];
  for (let k = 1; k <= 6; k++) { const h = Math.pow(10, -k) * Math.max(1, Math.abs(a)); const x = a + side * h; out.push({ x, y: evalN(f, { [v]: x }) }); }
  return out;
}
function sampleInf(f, v, sgn) {
  const out = [];
  for (let k = 1; k <= 9; k++) { const x = sgn * Math.pow(10, k); out.push({ x, y: evalN(f, { [v]: x }) }); }
  return out;
}
function trend(samples) { // decide behaviour of a sampled sequence approaching the point
  const ys = samples.map(s => s.y), n = ys.length;
  const tail = ys.slice(-4);
  if (ys.every(y => isNaN(y))) return { kind: 'undef' };
  if (tail.some(y => isNaN(y))) return { kind: 'osc' };
  const last = ys[n - 1];
  if (last === Infinity || last === -Infinity) return { kind: 'inf', sign: Math.sign(last) };
  const t5 = ys.slice(-5), dif = [];
  for (let i = 1; i < t5.length; i++) dif.push(t5[i] - t5[i - 1]);
  const mono = dif.every(d => d > 0) || dif.every(d => d < 0);
  const a = ys[n - 3], b = ys[n - 2], c = ys[n - 1];
  const d1 = Math.abs(b - a), d2 = Math.abs(c - b), sc = Math.max(1, Math.abs(c));
  if (d2 <= 1e-7 * sc) return { kind: 'finite', val: c };
  if (Math.max(Math.abs(a), Math.abs(b), Math.abs(c)) < 1e-5) return { kind: 'finite', val: 0 };
  const r = d1 > 0 ? d2 / d1 : 0;
  if (r < 0.9 && d2 < 2e-2 * sc && (mono || r < 0.2)) {
    const est = mono ? c + (c - b) * r / (1 - r) : c;
    return { kind: 'finite', val: est };
  }
  if (mono && r >= 0.9 && Math.abs(c) > Math.abs(a) && Math.abs(c - a) > 1e-3 * sc) return { kind: 'inf', sign: Math.sign(c) };
  return { kind: 'osc' };
}
function increasing(a) { const t = a.filter(isFinite); for (let i = 1; i < t.length; i++) if (t[i] < t[i - 1] * 0.999) return false; return true; }

function infTex(sign) { return sign > 0 ? '\\infty' : '-\\infty'; }

function limit(input, pointStr, dir, opts) {
  opts = opts || {};
  const f0 = parse(input);
  const v = opts.v || pickVar(f0);
  const pt = parsePoint(pointStr);
  dir = pt.inf ? 0 : (dir || 0);
  const sup = dir < 0 ? '^{-}' : dir > 0 ? '^{+}' : '';
  const L = body => '\\lim\\limits_{' + v + ' \\to ' + pt.tex + sup + '} ' + body;
  const Le = e => L(e.t === 'add' ? '\\left(' + tex(e, { v }) + '\\right)' : tex(e, { v }));
  const rows = [];
  const f = tidy(f0);
  const res = { v, input: tex(f, { v }), limTex: L(''), point: pt, dir, rows };
  rows.push({ lhs: Le(f), rhs: null, notes: [] });
  const ctx = { v, pt, dir, L, Le, rows, depth: 0, seen: new Set() };
  let r;
  try { r = pt.inf ? limInf(f, ctx) : limFinite(f, ctx); }
  catch (err) { r = null; }
  if (!r) r = numericLimit(f, ctx, true);
  // tidy the first row: merge with the second row if it is an equation
  if (rows.length > 1 && rows[1].rhs && !rows[1].lhs && !rows[1].aside) { rows[0].rhs = rows[1].rhs; rows[0].notes = rows[1].notes; rows.splice(1, 1); }
  else { rows[0].rhs = null; }
  res.result = r;
  res.answerTex = r.kind === 'finite' ? r.tex : r.kind === 'inf' ? infTex(r.sign) : '\\text{does not exist}';
  res.table = makeTable(f, v, pt, dir);
  res.fExpr = simplify(f, { v });
  return res;
}
const note = (t, m, w) => ({ k: t, t, m: m || '', w: w || null });

function limFinite(f, c) {
  const { v, pt, L, rows } = c;
  const a = pt.val;
  const fv = evalN(f, { [v]: a });
  const left = trend(sampleSide(f, v, a, -1)), right = trend(sampleSide(f, v, a, 1));
  const close = (t) => t.kind === 'finite' && Math.abs(t.val - fv) < 1e-4 * Math.max(1, Math.abs(fv));
  // 1. direct substitution
  if (isFinite(fv)) {
    const okL = close(left), okR = close(right);
    if ((c.dir < 0 && okL) || (c.dir > 0 && okR) || (c.dir === 0 && okL && okR) ) {
      return substituteRows(f, c, 'Direct substitution');
    }
    if (c.dir === 0 && (okL || okR) && (left.kind === 'undef' || right.kind === 'undef')) {
      const side = okL ? 'left' : 'right';
      rows.push({ aside: '\\text{The function is only defined to the ' + side + ' of } ' + v + ' = ' + pt.tex, notes: [note('Domain', '', null)] });
      const r1 = '\\lim\\limits_{' + v + '\\to ' + pt.tex + (okL ? '^{-}' : '^{+}') + '} f(' + v + ') = ' + tex(simplify(subst(f, v, pt.expr), { v, expand: true }), { v });
      rows.push({ aside: r1, notes: [note('One-sided limit', '', null)] });
      rows.push({ aside: '\\lim\\limits_{' + v + '\\to ' + pt.tex + (okL ? '^{+}' : '^{-}') + '} f(' + v + ') \\text{ does not exist}', notes: [] });
      return { kind: 'dne', reason: 'The function is not defined on one side of x = a.' };
    }
  }
  // 2. quotient?
  const q = asQuotient(f, v);
  if (q) {
    const nv = evalN(q.n, { [v]: a }), dv = evalN(q.d, { [v]: a });
    if (Math.abs(dv) < 1e-12 && Math.abs(nv) < 1e-12) {
      rows.push({ rhs: tex(subst(div(q.n, q.d), v, grp(pt.expr)), { v }) === '' ? null : null, aside: '\\text{Substituting } ' + v + ' = ' + pt.tex + '\\text{ gives } \\frac{0}{0}', notes: [note('Indeterminate form', '\\frac{0}{0}', '\\text{simplify first}')] });
      if (c.depth > 5) return null;
      return indeterminate(q, c);
    }
    if (Math.abs(dv) < 1e-12 && isFinite(nv)) return infiniteRows(q, c, nv);
  }
  // 3. numeric
  return numericLimit(f, c, false);
}

function asQuotient(f, v) {
  const s = tidy(f);
  if (s.t === 'div') return { n: s.n, d: s.d };
  // c * (n/d)
  const t = simplify(s, { v });
  if (t.t === 'div') return { n: t.n, d: t.d };
  return null;
}

function substituteRows(f, c, why) {
  const { v, pt, rows } = c;
  const subbed = subst(f, v, grp(pt.expr));
  const exact = simplify(subbed, { v, expand: true });
  const val = evalN(exact, {});
  rows.push({ rhs: tex(subbed, { v }), notes: [note(why, '', '\\text{substitute } ' + v + ' = ' + pt.tex)] });
  const et = tex(exact, { v });
  if (exact.t === 'num' || isFinite(val)) {
    if (et !== tex(subbed, { v })) rows.push({ rhs: et, notes: [note('Simplify')] });
    const r = { kind: 'finite', tex: et, val };
    if (exact.t !== 'num' && !/^-?\d+$/.test(et)) r.approx = fmt(val);
    return r;
  }
  return null;
}

function infiniteRows(q, c, nv) {
  const { v, pt, rows } = c;
  const a = pt.val;
  rows.push({ aside: '\\text{Substituting } ' + v + ' = ' + pt.tex + '\\text{ gives } \\frac{' + (identify(nv) ? tex(identify(nv)) : fmt(nv)) + '}{0}', notes: [note('Vertical asymptote', '', '\\text{the denominator} \\to 0\\text{ but the numerator does not}')] });
  const side = s => {
    const x = a + s * 1e-7 * Math.max(1, Math.abs(a));
    const n = evalN(q.n, { [v]: x }), d = evalN(q.d, { [v]: x });
    return { n: Math.sign(n), d: Math.sign(d), y: Math.sign(n / d) };
  };
  const sg = s => s > 0 ? '+' : '-';
  const L = side(-1), Rr = side(1);
  const lim1 = (s, r) => '\\lim\\limits_{' + v + '\\to ' + pt.tex + (s < 0 ? '^{-}' : '^{+}') + '} f(' + v + ') = ' + infTex(r.y);
  const why = r => '\\frac{(' + sg(r.n) + ')}{\\text{small } (' + sg(r.d) + ')}';
  if (c.dir <= 0) rows.push({ aside: lim1(-1, L), notes: [note('Left side', why(L), v + '\\text{ slightly less than } ' + pt.tex)] });
  if (c.dir >= 0) rows.push({ aside: lim1(1, Rr), notes: [note('Right side', why(Rr), v + '\\text{ slightly more than } ' + pt.tex)] });
  if (c.dir < 0) return { kind: 'inf', sign: L.y };
  if (c.dir > 0) return { kind: 'inf', sign: Rr.y };
  if (L.y === Rr.y) return { kind: 'inf', sign: L.y };
  rows.push({ aside: '\\text{The one-sided limits are different}', notes: [note('Conclusion', '', '\\text{so the limit does not exist}')] });
  return { kind: 'dne', reason: 'The left and right limits are different.' };
}

function linFactor(v, aQ) {
  if (aQ.n === 0) return sym(v);
  return add(sym(v), fromQ(Q.neg(aQ)));
}
function rootQ(pt) {
  if (!pt.expr || pt.expr.t !== 'num') return null;
  return R(pt.expr.n, pt.expr.d);
}

function indeterminate(q, c) {
  const { v, pt, L, rows } = c;
  const aQ = rootQ(pt);
  const P = toPoly(q.n, v), Dp = toPoly(q.d, v);
  // a) factor and cancel (factor theorem)
  if (aQ && P && Dp) {
    let A = P, B = Dp, k = 0;
    const lin = [Q.neg(aQ), R(1)];
    while (polyEval(A, aQ).n === 0 && polyEval(B, aQ).n === 0 && A.length > 1 && B.length > 1 && k < 10) { A = polyDiv(A, lin).q; B = polyDiv(B, lin).q; k++; }
    const xa = linFactor(v, aQ);
    const fac = k === 1 ? xa : pow(xa, num(k));
    const An = fromPoly(A, v), Bn = fromPoly(B, v);
    const showN = isOne(An) ? fac : mul(fac, An), showD = isOne(Bn) ? fac : mul(fac, Bn);
    rows.push({ rhs: L('\\frac{' + tex(showN, { v }) + '}{' + tex(showD, { v }) + '}'), notes: [note('Factor', '', '(' + tex(xa, { v }) + ')\\text{ is a factor of both (factor theorem)}')] });
    const g = simplify(div(An, Bn), { v, expand: true });
    rows.push({ rhs: c.Le(g), notes: [note('Cancel the common factor', '', tex(xa, { v }) + ' \\ne 0\\text{ as } ' + v + '\\to ' + pt.tex)] });
    return limFinite(g, Object.assign({}, c, { depth: c.depth + 1 }));
  }
  // b) rationalize with a conjugate
  const rr = conjugateStep(q, c);
  if (rr) return rr;
  // c) L'Hopital (not for absolute values, which are not differentiable at the point)
  if (hasAbs(q.n) || hasAbs(q.d)) return numericLimit(div(q.n, q.d), c, false);
  return lhopital(q, c, '\\frac{0}{0}');
}

function hasAbs(e) {
  if (e.t === 'fn') return e.f === 'abs' || hasAbs(e.x);
  if (e.a) return e.a.some(hasAbs);
  if (e.t === 'div') return hasAbs(e.n) || hasAbs(e.d);
  if (e.t === 'pow') return hasAbs(e.b) || hasAbs(e.e);
  if (e.t === 'grp') return hasAbs(e.x);
  return false;
}
function hasRoot(e) {
  if (e.t === 'pow' && (isNum(e.e, 1, 2) || e.root)) return true;
  if (e.a) return e.a.some(hasRoot);
  if (e.t === 'div') return hasRoot(e.n) || hasRoot(e.d);
  if (e.t === 'fn' || e.t === 'grp') return hasRoot(e.x);
  return false;
}
function conjugateStep(q, c) {
  const { v, pt, L, rows } = c;
  const aQ = rootQ(pt);
  if (!aQ) return null;
  let side = null;
  if (q.n.t === 'add' && q.n.a.length === 2 && hasRoot(q.n) && toPoly(q.d, v)) side = 'n';
  else if (q.d.t === 'add' && q.d.a.length === 2 && hasRoot(q.d) && toPoly(q.n, v)) side = 'd';
  if (!side) return null;
  const bin = q[side], other = q[side === 'n' ? 'd' : 'n'];
  const conj = add(bin.a[0], tidy(negate(bin.a[1])));
  const g = x => x.t === 'add' ? grp(x) : x;
  const mN = side === 'n' ? mul(grp(bin), grp(conj)) : mul(g(other), grp(conj));
  const mD = side === 'd' ? mul(grp(bin), grp(conj)) : mul(g(other), grp(conj));
  rows.push({ rhs: L('\\frac{' + tex(mN, { v }) + '}{' + tex(mD, { v }) + '}'), notes: [note('Multiply by the conjugate', '', tex(conj, { v }))] });
  let prod = simplify(expand(simplify(mul(bin, conj), { v })), { v });
  prod = simplify(expand(prod), { v });
  const Pp = toPoly(prod, v), Op = toPoly(other, v);
  if (!Pp || !Op) return null;
  const keepN = side === 'n' ? prod : mul(g(other), grp(conj));
  const keepD = side === 'd' ? prod : mul(g(other), grp(conj));
  rows.push({ rhs: L('\\frac{' + tex(tidy(keepN), { v }) + '}{' + tex(tidy(keepD), { v }) + '}'), notes: [note('Expand the difference of squares', '(a-b)(a+b) = a^2 - b^2')] });
  let A = Pp, B = Op, k = 0;
  const lin = [Q.neg(aQ), R(1)];
  while (polyEval(A, aQ).n === 0 && polyEval(B, aQ).n === 0 && A.length > 1 && B.length > 1 && k < 10) { A = polyDiv(A, lin).q; B = polyDiv(B, lin).q; k++; }
  if (!k) return null;
  const An = fromPoly(A, v), Bn = fromPoly(B, v);
  const newN = side === 'n' ? An : mul(An, grp(conj));
  const newD = side === 'd' ? Bn : mul(Bn, grp(conj));
  const gfun = simplify(div(newN, newD), { v });
  rows.push({ rhs: c.Le(gfun), notes: [note('Cancel the common factor', '', tex(linFactor(v, aQ), { v }) + ' \\ne 0')] });
  return limFinite(gfun, Object.assign({}, c, { depth: c.depth + 1 }));
}

function quickDeriv(e, v) { return differentiate(e, v).result; }
function lhopital(q, c, form) {
  const { v, L, rows } = c;
  if (c.depth > 4) return null;
  const n1 = quickDeriv(q.n, v), d1 = quickDeriv(q.d, v);
  rows.push({ rhs: L('\\frac{\\frac{d}{d' + v + '}\\left[' + tex(q.n, { v }) + '\\right]}{\\frac{d}{d' + v + '}\\left[' + tex(q.d, { v }) + '\\right]}'), notes: [note("L'Hôpital's rule", form, "\\text{beyond MCV4U: differentiate the top and bottom separately}")] });
  rows.push({ rhs: L('\\frac{' + tex(n1, { v }) + '}{' + tex(d1, { v }) + '}'), notes: [note('Differentiate', '', '')] });
  const g = simplify(div(n1, d1), { v, expand: true });
  if (tex(g, { v }) !== '\\frac{' + tex(n1, { v }) + '}{' + tex(d1, { v }) + '}') rows.push({ rhs: c.Le(g), notes: [note('Simplify')] });
  const kg = key(g);
  if (c.seen.has(kg)) return null;
  c.seen.add(kg);
  const c2 = Object.assign({}, c, { depth: c.depth + 1 });
  return c.pt.inf ? limInf(g, c2) : limFinite(g, c2);
}

function limInf(f, c) {
  const { v, pt, L, rows } = c;
  const s = pt.inf;
  const q = asQuotient(f, v) || { n: tidy(f), d: num(1) };
  const P = toPoly(q.n, v), Dp = toPoly(q.d, v);
  if (P && Dp) {
    const dn = P.length - 1, dd = Dp.length - 1;
    const lead = (p) => p[p.length - 1];
    const sgnLead = Math.sign(Q.val(lead(P)) / Q.val(lead(Dp)));
    if (dd === 0) {
      if (dn === 0) return substituteRows(f, c, 'Constant');
      const lt = buildTerm(Q.div(lead(P), Dp[0]), dn === 1 ? sym(v) : pow(sym(v), num(dn)));
      rows.push({ rhs: L(tex(lt, { v })), notes: [note('The leading term dominates', '', '\\text{for large } |' + v + '|')] });
      const sign = sgnLead * (s < 0 && dn % 2 === 1 ? -1 : 1);
      rows.push({ rhs: infTex(sign), notes: [note('Conclusion', '', tex(lt, { v }) + '\\to ' + infTex(sign))] });
      return { kind: 'inf', sign };
    }
    const xn = dd === 1 ? sym(v) : pow(sym(v), num(dd));
    const terms = p => { const out = []; for (let i = p.length - 1; i >= 0; i--) if (p[i].n !== 0) out.push({ i, t: simplify(div(buildTerm(p[i], i === 0 ? null : i === 1 ? sym(v) : pow(sym(v), num(i))), xn), { v }) }); return out; };
    const tn = terms(P), td = terms(Dp);
    const asAdd = ts => ts.length === 1 ? ts[0].t : add(...ts.map(x => x.t));
    rows.push({ rhs: L('\\frac{' + tex(asAdd(tn), { v }) + '}{' + tex(asAdd(td), { v }) + '}'), notes: [note('Divide every term by ' + (dd === 1 ? v : v + '^' + dd), '', '\\text{the highest power of } ' + v + '\\text{ in the denominator}')] });
    if (dn <= dd) {
      const zeroed = ts => add(...ts.map(x => x.i < dd ? num(0) : x.t));
      const zt = ts => ts.length === 1 ? (ts[0].i < dd ? num(0) : ts[0].t) : zeroed(ts);
      rows.push({ rhs: '\\frac{' + tex(zt(tn)) + '}{' + tex(zt(td)) + '}', notes: [note('Each term', '\\frac{c}{' + v + '^k} \\to 0', '\\text{as } ' + v + ' \\to ' + pt.tex)] });
      const val = dn < dd ? num(0) : fromQ(Q.div(lead(P), lead(Dp)));
      rows.push({ rhs: tex(val), notes: [note('Simplify')] });
      return { kind: 'finite', tex: tex(val), val: Q.val(val) };
    }
    const sign = sgnLead * (s < 0 && (dn - dd) % 2 === 1 ? -1 : 1);
    rows.push({ aside: '\\text{The numerator grows without bound; the denominator} \\to ' + tex(fromQ(lead(Dp))), notes: [note('Conclusion', '', '\\text{the quotient grows without bound}')] });
    return { kind: 'inf', sign };
  }
  // non-polynomial quotient with infinity/infinity
  if (q && !isOne(q.d)) {
    const big = s * 1e6;
    const nv = evalN(q.n, { [v]: big }), dv = evalN(q.d, { [v]: big });
    const nt = trend(sampleInf(q.n, v, s)), dt = trend(sampleInf(q.d, v, s));
    if (nt.kind === 'inf' && dt.kind === 'inf' && c.depth < 3) {
      rows.push({ aside: '\\text{Both the numerator and the denominator} \\to \\pm\\infty', notes: [note('Indeterminate form', '\\frac{\\infty}{\\infty}')] });
      return lhopital(q, c, '\\frac{\\infty}{\\infty}');
    }
  }
  return numericLimit(f, c, false);
}

function numericLimit(f, c, last) {
  const { v, pt, rows } = c;
  let t;
  if (pt.inf) t = trend(sampleInf(f, v, pt.inf));
  else {
    const l = trend(sampleSide(f, v, pt.val, -1)), r = trend(sampleSide(f, v, pt.val, 1));
    if (c.dir < 0) t = l; else if (c.dir > 0) t = r;
    else if (l.kind === 'finite' && r.kind === 'finite' && Math.abs(l.val - r.val) < 1e-4 * Math.max(1, Math.abs(l.val))) t = l;
    else if (l.kind === 'inf' && r.kind === 'inf' && l.sign === r.sign) t = l;
    else {
      const desc = x => x.kind === 'finite' ? (identify(x.val) ? tex(identify(x.val)) : '\\approx ' + fmt(x.val).replace('−', '-')) : x.kind === 'inf' ? infTex(x.sign) : x.kind === 'undef' ? '\\text{(not defined)}' : '\\text{no single value}';
      rows.push({ aside: '\\text{From the table: left side} \\to ' + desc(l) + ',\\; \\text{right side} \\to ' + desc(r), notes: [note('Table of values', '', '\\text{the two sides disagree}')] });
      return { kind: 'dne', reason: 'The left and right sides approach different values.' };
    }
  }
  if (t.kind === 'finite') {
    const id = identify(t.val);
    rows.push({ aside: '\\text{From the table of values, } f(' + v + ') \\to ' + (id ? tex(id) : '\\approx ' + fmt(t.val).replace('−', '-')), notes: [note('Numerical estimate', '', '\\text{values close to } ' + pt.tex)] });
    return { kind: 'finite', tex: id ? tex(id) : '\\approx ' + fmt(t.val).replace('−', '-'), val: t.val, numeric: true };
  }
  if (t.kind === 'inf') {
    rows.push({ aside: '\\text{From the table of values, } f(' + v + ') \\text{ grows without bound}', notes: [note('Numerical estimate', '', '')] });
    return { kind: 'inf', sign: t.sign };
  }
  rows.push({ aside: '\\text{From the table of values, } f(' + v + ') \\text{ does not settle on one value}', notes: [note('Numerical estimate', '', '')] });
  return { kind: 'dne', reason: 'The values do not approach a single number.' };
}

function makeTable(f, v, pt, dir) {
  if (pt.inf) return { inf: pt.inf, rows: [1, 2, 3, 4, 5, 6].map(k => { const x = pt.inf * Math.pow(10, k); return { x, y: evalN(f, { [v]: x }) }; }) };
  const a = pt.val, hs = [0.1, 0.01, 0.001, 0.0001];
  return {
    left: dir > 0 ? null : hs.map(h => { const x = a - h; return { x, y: evalN(f, { [v]: x }) }; }),
    right: dir < 0 ? null : hs.map(h => { const x = a + h; return { x, y: evalN(f, { [v]: x }) }; })
  };
}

/* ---------- other forms of an answer ---------- */
function singleFraction(e, v) {
  const o = { v, expand: true };
  if (e.t === 'add') return together(e, o);
  return e;
}
function separateFractions(e, v) {
  const terms = e.t === 'add' ? e.a : [e];
  const out = [];
  for (const t of terms) {
    if (t.t === 'div' && dep(t.d, v)) {
      let n = simplify(expand(t.n), { v });
      if (n.t !== 'add') n = simplify(expand(simplify(expand(n), { v })), { v });
      if (n.t === 'add') { n.a.forEach(x => out.push(simplify(div(x, t.d), { v, expand: false }))); continue; }
    }
    out.push(t);
  }
  return out.length === 1 ? out[0] : add(...out);
}
function altForms(e, v) {
  const main = tex(e, { v });
  const sf = singleFraction(e, v), sp = separateFractions(e, v);
  const ts = tex(sf, { v }), tp = tex(sp, { v });
  const hasFrac = x => /\\frac/.test(x);
  const res = { single: null, separate: null };
  if (!hasFrac(main) && !hasFrac(ts) && !hasFrac(tp)) return res;
  const terms = x => x.t === 'add' ? x.a.length : 1;
  // only list a form when it is really a single fraction / a sum of fractions
  if (sf.t === 'div' || (isNeg(sf) && sf.t === 'div')) res.single = ts;
  else if (e.t === 'div') res.single = main;
  if (sp.t === 'add' && terms(sp) <= 8 && sp.a.some(t => t.t === 'div')) res.separate = tp;
  else if (e.t === 'add' && e.a.some(t => t.t === 'div')) res.separate = main;
  if (res.single && res.single === res.separate) res.separate = null;
  return res;
}

const api = { altForms, singleFraction, separateFractions, parse, tex, simplify, tidy, derivative, differentiate, limit, evalN, parsePoint, evaluateAt, subst, pickVar, fmt, identify, num, sym, ParseError, normalize };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.CalcEngine = api;
})(typeof window !== 'undefined' ? window : this);
