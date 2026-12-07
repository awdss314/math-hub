/* Bossé Calculus Solver - read a function from a photo or screenshot, on the device (Tesseract OCR).
   Exposes window.PhotoMath.open(file|blob, onText) and PhotoMath.readCanvas(canvas) for testing. */
(function () {
'use strict';
const BASE = new URL('ocr/', document.currentScript.src).href;
const WL = '0123456789xyftesincoalgqrbpdmhu+-=()/^.,|*';
let workerP = null;

function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load the photo reader')); document.head.appendChild(s); });
}
async function getWorker(status) {
  if (!workerP) workerP = (async () => {
    status && status('Loading the photo reader (about 7 MB the first time)…');
    if (!window.Tesseract) await loadScript(BASE + 'tesseract.min.js');
    const w = await Tesseract.createWorker('eng', 1, { workerPath: BASE + 'worker.min.js', corePath: BASE, langPath: BASE.replace(/\/$/, ''), gzip: true, workerBlobURL: false });
    return w;
  })().catch(e => { workerP = null; throw e; });
  return workerP;
}

/* ---------- image clean-up: grey, upscale, black text on white ---------- */
function prepare(src, crop, TH) {
  const sw = crop ? crop.w : src.width, sh = crop ? crop.h : src.height;
  const sx = crop ? crop.x : 0, sy = crop ? crop.y : 0;
  let scale = 1;
  if (sh < TH) scale = Math.min(4, TH / sh);
  if (sw * scale > 2400) scale = 2400 / sw;
  const pad = 30;
  const c = document.createElement('canvas');
  c.width = Math.round(sw * scale) + 2 * pad; c.height = Math.round(sh * scale) + 2 * pad;
  const g = c.getContext('2d');
  g.imageSmoothingQuality = 'high';
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(src, sx, sy, sw, sh, pad, pad, c.width - 2 * pad, c.height - 2 * pad);
  const im = g.getImageData(0, 0, c.width, c.height), d = im.data;
  const hist = new Array(256).fill(0), grey = new Uint8Array(d.length / 4);
  for (let i = 0; i < grey.length; i++) { const v = (d[4 * i] * 0.3 + d[4 * i + 1] * 0.59 + d[4 * i + 2] * 0.11) | 0; grey[i] = v; hist[v]++; }
  // Otsu threshold
  let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
  let sB = 0, wB = 0, best = 0, th = 128; const tot = grey.length;
  for (let t = 0; t < 256; t++) { wB += hist[t]; if (!wB) continue; const wF = tot - wB; if (!wF) break; sB += t * hist[t]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > best) { best = v; th = t; } }
  let dark = 0; for (let i = 0; i < grey.length; i++) if (grey[i] < th) dark++;
  const invert = dark > grey.length / 2; // light text on a dark background
  const BIN = !!(window.PM_OPTS && window.PM_OPTS.bin);
  for (let i = 0; i < grey.length; i++) { let on = grey[i] < th; if (invert) on = !on; const v = BIN ? (on ? 0 : 255) : (invert ? 255 - grey[i] : grey[i]); d[4 * i] = d[4 * i + 1] = d[4 * i + 2] = v; d[4 * i + 3] = 255; }
  // the padding must stay white after inversion
  g.putImageData(im, 0, 0);
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, pad); g.fillRect(0, c.height - pad, c.width, pad); g.fillRect(0, 0, pad, c.height); g.fillRect(c.width - pad, 0, pad, c.height);
  return c;
}

const median = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };

async function readExponent(w, canvas, box) {
  const p = 6, x0 = Math.max(0, box.x0 - p), y0 = Math.max(0, box.y0 - p), x1 = Math.min(canvas.width, box.x1 + p), y1 = Math.min(canvas.height, box.y1 + p);
  const k = 4, c = document.createElement('canvas');
  c.width = (x1 - x0) * k + 40; c.height = (y1 - y0) * k + 40;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
  g.imageSmoothingEnabled = true; g.drawImage(canvas, x0, y0, x1 - x0, y1 - y0, 20, 20, (x1 - x0) * k, (y1 - y0) * k);
  const single = (box.x1 - box.x0) < 1.2 * (box.y1 - box.y0);
  await w.setParameters({ tessedit_pageseg_mode: single ? '10' : '7', tessedit_char_whitelist: '0123456789x-/()' });
  const r = await w.recognize(c);
  return r.data.text.replace(/\s+/g, '');
}

function lineSymbols(data) {
  const lines = [];
  for (const b of data.blocks || []) for (const p of b.paragraphs) for (const l of p.lines) {
    const syms = [];
    for (const wd of l.words) for (const s of wd.symbols) syms.push({ t: s.text, ...s.bbox, conf: s.confidence });
    if (syms.length) lines.push({ syms, bbox: l.bbox });
  }
  return lines;
}

async function lineToText(w, canvas, line) {
  const S = line.syms;
  const base = median(S.map(s => s.y1));
  const tall = S.filter(s => /[0-9fdlbh]/.test(s.t)).map(s => s.y1 - s.y0);
  const capH = tall.length ? median(tall) : median(S.map(s => s.y1 - s.y0)) * 1.3;
  const isSup = s => !/[-+=^]/.test(s.t) && s.y1 < base - 0.3 * capH && (s.y1 - s.y0) < 0.85 * capH;
  let out = '', i = 0;
  while (i < S.length) {
    const s = S[i];
    if (s.t === '^') { out += '^'; i++; continue; }
    if (isSup(s) && out && !/[+\-=(^]$/.test(out)) {
      let j = i, box = { x0: s.x0, y0: s.y0, x1: s.x1, y1: s.y1 }, raw = '';
      while (j < S.length && (isSup(S[j]) || (S[j].t === '-' && j > i && S[j].y1 < base - 0.3 * capH))) { const q = S[j]; box = { x0: Math.min(box.x0, q.x0), y0: Math.min(box.y0, q.y0), x1: Math.max(box.x1, q.x1), y1: Math.max(box.y1, q.y1) }; raw += q.t; j++; }
      // a typed caret (^) has its top level with the next character; a real exponent sits higher
      if (/^[*^]+$/.test(raw) && j < S.length && !isSup(S[j]) && /[0-9a-z]/.test(S[j].t) && Math.abs(box.y0 - S[j].y0) < 0.12 * capH) { out += '^'; i = j; continue; }
      let ex = '';
      try { ex = await readExponent(w, canvas, box); } catch (e) {}
      if (!ex) ex = raw.replace(/[*°®?]/g, '2');
      ex = ex.replace(/[*°®]/g, '2');
      out += '^' + (ex.length > 1 ? '(' + ex + ')' : ex);
      i = j; continue;
    }
    let t = s.t;
    const h = s.y1 - s.y0;
    // an italic x is often read as "2" or "z": it is shorter than a digit
    if (/^[2zZ]$/.test(t) && h < 0.8 * capH && Math.abs(s.y1 - base) < 0.25 * capH) t = 'x';
    if (t === '*' && h < 0.6 * capH && s.y1 < base - 0.3 * capH) t = '^2';
    out += t;
    i++;
  }
  return out;
}

const WORDS = ['arcsin', 'arccos', 'arctan', 'sqrt', 'cbrt', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'log', 'abs', 'exp', 'ln', 'pi'];
function fixLetters(s) {
  // keep function names; any other stray letter is almost always a misread x (or 0 / 1)
  let out = '', i = 0;
  while (i < s.length) {
    const w = WORDS.find(w => s.startsWith(w, i));
    if (w) { out += w; i += w.length; continue; }
    const c = s[i];
    if (/[a-z]/.test(c) && !/[xye]/.test(c)) out += c === 'o' ? '0' : c === 'l' ? '1' : 'x';
    else out += c;
    i++;
  }
  return out;
}
function cleanup(s) {
  s = s.replace(/[−–—_]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
  s = s.replace(/^lim[^a-z0-9(]*/i, '');
  s = s.replace(/(^|[^a-z])[1lI]n(?=\()/g, '$1ln');
  s = s.replace(/^(f\(x\)|y|f\(t\))=/i, '');
  s = fixLetters(s.toLowerCase());
  s = s.replace(/^(f\(x\)|y)=/, '');
  s = s.replace(/([x)])\*(\d)(?![\d.]*[a-z(])/g, '$1^$2'); // x*2 typed as x^2
  s = s.replace(/x(\d)/g, 'x^$1').replace(/\)(\d)/g, ')^$1');  // a lost caret: nobody writes x3 for 3x
  s = s.replace(/(^|[^a-z])e\(/g, '$1e^(');
  s = s.replace(/\^\^/g, '^').replace(/\^$/, '');
  return s;
}

async function readOnce(w, src, crop, TH) {
  const canvas = prepare(src, crop, TH);
  await w.setParameters({ tessedit_pageseg_mode: '6', tessedit_char_whitelist: WL });
  const r = await w.recognize(canvas, {}, { blocks: true, text: true });
  const lines = lineSymbols(r.data);
  if (!lines.length) return { text: '', conf: 0 };
  if (window.PM_DEBUG) window.PM_DEBUG.push(lines.map(l => l.syms.map(s => s.t + '@' + [s.x0, s.y0, s.x1, s.y1].join(',')).join(' ')).join(' | '));
  const confs = []; lines.forEach(l => l.syms.forEach(s => confs.push(s.conf)));
  const texts = [];
  for (const l of lines) texts.push(await lineToText(w, canvas, l));
  // a stacked fraction reads as two lines, one above the other
  let res;
  const keep = texts.map((t, i) => ({ t: cleanup(t), b: lines[i].bbox })).filter(x => x.t);
  if (keep.length === 2) {
    const [a, b] = keep;
    const overlap = Math.min(a.b.x1, b.b.x1) - Math.max(a.b.x0, b.b.x0);
    if (overlap > 0.4 * Math.min(a.b.x1 - a.b.x0, b.b.x1 - b.b.x0) && b.b.y0 > a.b.y1 - 4) {
      const p = x => /^[\w.^]+$/.test(x) && !/[+\-]/.test(x) ? x : '(' + x + ')';
      res = p(a.t) + '/' + p(b.t);
    }
  }
  if (!res) res = keep.map(x => x.t).join('');
  return { text: res, conf: confs.reduce((a, b) => a + b, 0) / Math.max(1, confs.length) };
}
function parses(t) { try { window.CalcEngine && CalcEngine.parse(t); return !!t; } catch (e) { return false; } }
async function readCanvas(src, crop, status) {
  const w = await getWorker(status);
  status && status('Reading the picture…');
  const sizes = (window.PM_OPTS && window.PM_OPTS.sizes) || [110, 170, 260];
  const tries = [];
  for (const TH of sizes) tries.push(await readOnce(w, src, crop, TH));
  // prefer an answer that several sizes agree on, then one that parses, then the most confident
  const votes = t => tries.filter(x => x.text === t.text).length;
  tries.sort((a, b) => (parses(b.text) - parses(a.text)) || (votes(b) - votes(a)) || (b.conf - a.conf));
  if (window.PM_DEBUG) window.PM_DEBUG.push(tries.map(t => t.text + ' ' + t.conf.toFixed(0)).join(' ; '));
  return tries[0].text;
}

/* ---------- crop dialog ---------- */
let dlg = null;
function ensureDialog() {
  if (dlg) return dlg;
  dlg = document.createElement('div');
  dlg.className = 'pm-back';
  dlg.innerHTML = `<div class="pm" role="dialog" aria-modal="true" aria-labelledby="pmT">
   <h2 id="pmT">Read a function from a picture</h2>
   <p class="pm-tip">Drag a box around just the function (leave out "f(x) =", other questions and handwriting if you can). Without a box, the whole picture is read.</p>
   <div class="pm-stage"><canvas></canvas></div>
   <p class="pm-status" aria-live="polite"></p>
   <div class="pm-btns"><button type="button" class="go pm-read">Read function</button><button type="button" class="pm-cancel">Cancel</button></div></div>`;
  document.body.appendChild(dlg);
  return dlg;
}

function open(file, onText) {
  const d = ensureDialog();
  const cv = d.querySelector('canvas'), st = d.querySelector('.pm-status'), btn = d.querySelector('.pm-read');
  const img = new Image();
  let sel = null, drag = null, busy = false;
  st.textContent = ''; btn.disabled = false;
  const url = URL.createObjectURL(file);
  img.onload = () => {
    d.style.display = 'flex';
    const stage = d.querySelector('.pm-stage');
    const maxW = Math.min(stage.clientWidth || 600, 900), maxH = Math.min(window.innerHeight * 0.55, 600);
    const k = Math.min(maxW / img.width, maxH / img.height, 2);
    cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
    cv.style.width = cv.width + 'px'; cv.style.height = cv.height + 'px';
    const draw = () => {
      const g = cv.getContext('2d'); g.drawImage(img, 0, 0, cv.width, cv.height);
      if (sel && sel.w > 4 && sel.h > 4) {
        g.fillStyle = 'rgba(22,35,63,.45)';
        g.fillRect(0, 0, cv.width, sel.y); g.fillRect(0, sel.y + sel.h, cv.width, cv.height - sel.y - sel.h);
        g.fillRect(0, sel.y, sel.x, sel.h); g.fillRect(sel.x + sel.w, sel.y, cv.width - sel.x - sel.w, sel.h);
        g.strokeStyle = '#d6312b'; g.lineWidth = 3; g.strokeRect(sel.x, sel.y, sel.w, sel.h);
      }
    };
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: Math.max(0, Math.min(cv.width, e.clientX - r.left)), y: Math.max(0, Math.min(cv.height, e.clientY - r.top)) }; };
    cv.onpointerdown = e => { if (busy) return; cv.setPointerCapture(e.pointerId); drag = pos(e); sel = null; draw(); };
    cv.onpointermove = e => { if (!drag) return; const p = pos(e); sel = { x: Math.min(drag.x, p.x), y: Math.min(drag.y, p.y), w: Math.abs(p.x - drag.x), h: Math.abs(p.y - drag.y) }; draw(); };
    cv.onpointerup = () => { drag = null; };
    draw();
    btn.focus();
    btn.onclick = async () => {
      busy = true; btn.disabled = true;
      try {
        const crop = sel && sel.w > 8 && sel.h > 8 ? { x: sel.x / k, y: sel.y / k, w: sel.w / k, h: sel.h / k } : null;
        const text = await readCanvas(img, crop, m => { st.textContent = m; });
        if (!text) { st.textContent = 'No math found. Try drawing a tighter box around the function.'; busy = false; btn.disabled = false; return; }
        close(); onText(text);
      } catch (e) { st.textContent = (e && e.message) || 'The photo reader did not work on this device.'; busy = false; btn.disabled = false; }
    };
  };
  img.onerror = () => { alert('That file is not a picture this browser can open.'); };
  img.src = url;
  const close = () => { d.style.display = 'none'; URL.revokeObjectURL(url); };
  d.querySelector('.pm-cancel').onclick = close;
  d.onkeydown = e => { if (e.key === 'Escape') close(); };
}

window.PhotoMath = { open, readCanvas, cleanup };
})();
