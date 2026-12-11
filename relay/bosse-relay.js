// Bossé AI relay: a Cloudflare Worker that sits between the Math Hub tools and Claude.
// It keeps the Anthropic API key secret, accepts only Expert Mode passwords,
// and limits how many photos each device can send.
//
// Settings (Cloudflare dashboard > your Worker > Settings > Variables and Secrets):
//   ANTHROPIC_API_KEY  (Secret)  the key from platform.claude.com
//   EXPERT_PASSWORDS   (Secret)  the Expert Mode passwords, one per line (or separated by commas)
//   CHECK_MODEL        (optional Text) model for Check My Work, default claude-haiku-5-5
//   READ_MODEL         (optional Text) model for reading photos and word problems, default claude-haiku-5-5
//   GRAPH_MODEL        (optional Text) model for working out equations from graph pictures
//   PER_HOUR           (optional Text) photos per device per hour, default 20

const ALLOWED_ORIGINS = ['https://awdss314.github.io', 'null']; // 'null' = the offline single-file copies
const MAX_IMAGE_CHARS = 2_000_000; // about 1.5 MB of picture
const MAX_TEXT = 4000;              // longest word problem accepted
const hits = new Map();             // device -> [times of recent requests]
let allHits = [];                   // every request, as a backstop

const json = (obj, status, origin) => new Response(status === 204 ? null : JSON.stringify(obj), {
  status: status || 200,
  headers: {
    'content-type': 'application/json',
    'access-control-allow-origin': origin || '*',
    'access-control-allow-methods': 'POST, OPTIONS',
    'access-control-allow-headers': 'content-type',
    'vary': 'origin'
  }
});

async function sha(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function passwordOk(p, env) {
  if (typeof p !== 'string' || !p) return false;
  const list = String(env.EXPERT_PASSWORDS || '').split(/[\n,]/).map(s => s.trim()).filter(Boolean);
  const h = await sha(p);
  let ok = false;
  for (const q of list) if ((await sha(q)) === h) ok = true; // compare hashes so timing gives nothing away
  return ok;
}
function limited(key, perHour) {
  const now = Date.now(), hr = 3600_000;
  const mine = (hits.get(key) || []).filter(t => now - t < hr);
  allHits = allHits.filter(t => now - t < hr);
  if (mine.length >= perHour || allHits.length >= perHour * 15) return true;
  mine.push(now); allHits.push(now); hits.set(key, mine);
  if (hits.size > 5000) hits.clear();
  return false;
}

const CALC_SYNTAX = `Write every function in this typing format:
- powers with ^, e.g. x^3 - 4x + 1 ; 4x means 4 times x
- brackets around the top and bottom of fractions, e.g. (x^2+1)/(x-3)
- sqrt(x+1), cbrt(x), x^(2/3)
- e^(2x) (always brackets around the exponent), 2^x, ln(x), log(x) for base 10, log_2(x)
- sin(3x), cos(x)^2, sin^2(x), sec(x), csc(x), cot(x), arcsin(x), arccos(x), arctan(x)
- pi for π, |x| or abs(x) for absolute value
Do not include "f(x) =", "y =", "d/dx" or "lim".`;

const GRAPH_SYNTAX = `Write every expression the way it would be typed into a graphing calculator such as Desmos:
- functions as y = ..., e.g. y = (x + 2)^2(x - 1)(x - 3), y = 1/(x^2 - 4)
- powers with ^, brackets around the tops and bottoms of fractions and around exponents, e.g. y = 2^(x - 1) + 3
- sqrt(x), cbrt(x), |x|, pi, ln(x), log(x) for base 10, log_2(x), sin(2(x - pi/4)), sec(x), csc(x), cot(x)
- keep equations that are not functions (circles, x = 3) exactly as written`;

function readPrompt(target) {
  if (target === 'grapher') return `Read the mathematics in this picture. ${GRAPH_SYNTAX}
Reply with JSON only, no other words:
{"expressions": ["y = ...", ...], "note": ""}
List each separate function or equation once, in the order it appears, at most 8. If you cannot find any, return an empty list and explain briefly in "note".`;
  return `Read the mathematics in this picture. It is probably a calculus question: a function to differentiate, or a limit to evaluate. ${CALC_SYNTAX}
Reply with JSON only, no other words:
{"items": [{"kind": "derivative" | "limit" | "function", "f": "...", "approaches": "", "side": 0}], "note": ""}
For a limit, put the value x approaches in "approaches" (a number, pi/4, inf or -inf) and set "side" to -1 for x→a⁻, 1 for x→a⁺, or 0.
List each separate question once, in the order it appears, at most 8. If you cannot find any, return an empty list and explain briefly in "note".`;
}

const CHECK_SYSTEM = `You help a high school calculus teacher in Ontario, Canada (course MCV4U, Calculus and Vectors) check a student's handwritten work.
Your job: find the FIRST line of the student's work that has a mistake, and give a short hint that helps the student fix it themselves.
Rules:
- Never give the final answer or write out the corrected work. A hint names the rule or idea, or asks a guiding question.
- Judge the work line by line from the top. Equivalent forms are correct (for example, unsimplified but correct expressions are not mistakes). Only call it a mistake if the mathematics is wrong.
- If the student stopped before finishing but everything so far is correct, say so and hint at the next step.
- Trig is in radians. Use "IROC" for instantaneous rate of change and "AROC" for average rate of change.
- Write maths in LaTeX between single dollar signs, e.g. $\\frac{d}{dx}\\sin(x)$. Use plain, encouraging words that a Grade 12 student understands. At most 3 sentences in the hint.
Reply with JSON only, no other words:
{"status": "correct" | "mistake" | "unfinished" | "unreadable" | "different_question",
 "line": 0,
 "lineTex": "",
 "hint": ""}
"line" is the number of the line with the first mistake, counting the student's written lines from the top (0 if none). "lineTex" is that line copied in LaTeX.
Use "different_question" if the work is clearly for a different function or question than the one given.`;

function checkPrompt(p) {
  const q = p && typeof p === 'object' ? p : {};
  let t = 'The question the student is answering:\n';
  if (q.kind === 'limit') t += `Evaluate the limit as x approaches ${q.approaches}${q.side < 0 ? ' from the left' : q.side > 0 ? ' from the right' : ''} of f(x) = ${q.f}.`;
  else t += `Find the ${q.order > 1 ? 'derivative of order ' + q.order : 'derivative'} of f(x) = ${q.f}${q.at ? ', then evaluate it at x = ' + q.at : ''}.`;
  if (q.answerTex) t += `\nThe correct final answer (for your checking only; do NOT reveal it): ${q.answerTex}`;
  return t + '\nThe picture shows the student\'s work. Check it.';
}

const GRAPH_PROMPT = `This picture shows a graph of one or more functions, probably from a high school textbook or worksheet (Ontario Grades 11-12).
Work out the equation of each curve from what you can see: intercepts, vertex, asymptotes, period, amplitude, labelled points, and the scale on the axes.
${GRAPH_SYNTAX}
Use exact, simple numbers (fractions or integers) that match the labelled points. Prefer the transformed form a teacher would expect, e.g. y = -2(x - 1)^2 + 3, y = 3sin(2(x - pi/4)) + 1, y = 2^(x + 1) - 4, y = 1/(x - 2) + 3.
Reply with JSON only, no other words:
{"expressions": ["y = ..."], "window": {"xmin": -10, "xmax": 10, "ymin": -10, "ymax": 10}, "note": ""}
"window" is the range of x and y visible on the axes in the picture. In "note", say in one short sentence which features you used (e.g. "vertex (1, 3) and y-intercept 1"), or what was unclear.
If there is no graph, return an empty list and explain in "note".`;

const TVM_PROMPT = `Read this time value of money word problem from an Ontario Grade 12 college math course (MAP4C) and set it up for a TI-84 TVM Solver.
Rules:
- Use TI-84 cash-flow signs: money the person pays out or deposits is negative, money they receive is positive. A loan: PV is positive (they receive the money), PMT is negative. Savings: PV and PMT are negative, FV is positive.
- N is the total number of payments (or compounding periods if there are no payments). Write N as a short calculation when it helps students, e.g. "5×12".
- I is the annual interest rate as a percent (6.5 means 6.5%).
- PY (payments per year) and CY (compounding periods per year) must each be one of 1, 2, 4, 6, 12, 24, 26, 52, 365. With no regular payments, set PMT to 0 and PY equal to CY.
- "begin" is true only if payments are at the start of each period (an annuity due, "at the beginning of each month").
- Exactly one of N, I, PV, PMT, FV is the unknown: set it to null and name it in "solve".
- If the problem needs more than one step (for example a deferred annuity, or the payment and then total interest), set up the FIRST step only and explain the rest in "note".
Reply with JSON only, no other words:
{"N": "5×12", "I": 6.5, "PV": 0, "PMT": -200, "FV": null, "PY": 12, "CY": 12, "begin": false, "solve": "FV",
 "how": ["N: 5 years × 12 payments a year", "PMT: -200 because the deposits are paid out", ...],
 "note": ""}
"how" gives one short line for each value, explaining where it came from in the problem, in plain words for a student.
If it is not a TVM problem, set "solve" to "" and explain briefly in "note".`;

async function askText(env, model, prompt, text, maxTokens) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model, max_tokens: maxTokens, messages: [{ role: 'user', content: [{ type: 'text', text: prompt + '\n\nThe problem:\n' + text }] }] })
  });
  if (!r.ok) {
    const e = await r.text();
    throw Object.assign(new Error(/credit|billing|balance/i.test(e) ? 'credit' : 'api'), { status: r.status, detail: e.slice(0, 300) });
  }
  const d = await r.json();
  return (d.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
}

function parseJSON(text) {
  const a = text.indexOf('{'), b = text.lastIndexOf('}');
  if (a < 0 || b < a) throw new Error('no json');
  return JSON.parse(text.slice(a, b + 1));
}

async function askClaude(env, model, system, image, text, maxTokens) {
  const content = [
    { type: 'image', source: { type: 'base64', media_type: image.type, data: image.data } },
    { type: 'text', text }
  ];
  const body = { model, max_tokens: maxTokens, messages: [{ role: 'user', content }] };
  if (system) body.system = system;
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!r.ok) {
    const e = await r.text();
    const credit = /credit|billing|balance/i.test(e);
    throw Object.assign(new Error(credit ? 'credit' : 'api'), { status: r.status, detail: e.slice(0, 300) });
  }
  const d = await r.json();
  return (d.content || []).filter(c => c.type === 'text').map(c => c.text).join('');
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const okOrigin = ALLOWED_ORIGINS.includes(origin) ? origin : null;
    if (req.method === 'OPTIONS') return okOrigin ? json({}, 204, okOrigin) : new Response(null, { status: 403 });
    if (req.method !== 'POST') return new Response('Bossé AI relay is running.', { status: 200 });
    if (!okOrigin) return json({ error: 'This relay only works from the Math Hub.' }, 403);
    if (!env.ANTHROPIC_API_KEY) return json({ error: 'The relay has no API key yet.' }, 500, okOrigin);

    let b;
    try { b = await req.json(); } catch (e) { return json({ error: 'Bad request.' }, 400, okOrigin); }
    if (!(await passwordOk(b.password, env))) return json({ error: 'password' }, 401, okOrigin);
    if (b.task === 'ping') return json({ ok: true }, 200, okOrigin);

    const img = b.image || null;
    const text = typeof b.text === 'string' ? b.text.trim().slice(0, MAX_TEXT) : '';
    const imgOk = img && typeof img.data === 'string' && /^image\/(jpeg|png|webp|gif)$/.test(img.type || '') && img.data.length <= MAX_IMAGE_CHARS;
    if (img && !imgOk) return json({ error: 'That picture could not be sent. Try a smaller one.' }, 400, okOrigin);
    if (!imgOk && !(b.task === 'tvm' && text)) return json({ error: 'Nothing was sent to read.' }, 400, okOrigin);

    const device = (req.headers.get('cf-connecting-ip') || 'x') + '|' + String(b.device || '').slice(0, 40);
    if (limited(device, +env.PER_HOUR || 20)) return json({ error: 'limit' }, 429, okOrigin);

    try {
      if (b.task === 'read') {
        const target = b.target === 'grapher' ? 'grapher' : 'calc';
        const t = await askClaude(env, env.READ_MODEL || 'claude-haiku-5-5', null, img, readPrompt(target), 600);
        return json(parseJSON(t), 200, okOrigin);
      }
      if (b.task === 'check') {
        const t = await askClaude(env, env.CHECK_MODEL || 'claude-haiku-5-5', CHECK_SYSTEM, img, checkPrompt(b.problem), 700);
        return json(parseJSON(t), 200, okOrigin);
      }
      if (b.task === 'graph') {
        const t = await askClaude(env, env.GRAPH_MODEL || env.CHECK_MODEL || 'claude-haiku-5-5', null, img, GRAPH_PROMPT, 700);
        return json(parseJSON(t), 200, okOrigin);
      }
      if (b.task === 'tvm') {
        const model = env.READ_MODEL || 'claude-haiku-5-5';
        const t = imgOk ? await askClaude(env, model, null, img, TVM_PROMPT + '\n\nThe problem is in the picture.' + (text ? '\nExtra words from the student: ' + text : ''), 800)
                        : await askText(env, model, TVM_PROMPT, text, 800);
        return json(parseJSON(t), 200, okOrigin);
      }
      return json({ error: 'Unknown task.' }, 400, okOrigin);
    } catch (e) {
      if (e.message === 'credit') return json({ error: 'credit' }, 503, okOrigin);
      if (e.message === 'no json' || e instanceof SyntaxError) return json({ error: 'unclear' }, 502, okOrigin);
      return json({ error: 'busy', status: e.status || 0 }, 502, okOrigin);
    }
  }
};
