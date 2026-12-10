/* Bossé AI: photo reading and Check My Work for the Math Hub tools (Expert Mode only).
   Pictures go to Mr. Bossé's relay, which checks the Expert Mode password and passes them to Claude. */
(function () {
  // The relay's address. Empty until the Cloudflare Worker is set up.
  const RELAY = 'https://bosse-relay.awbosse.workers.dev/';

  // Each app keeps its own Expert Mode unlock and password (the Calculus Solver sets window.BOSSE_APP = 'calc').
  const SUF = window.BOSSE_APP ? '-' + window.BOSSE_APP : '', XPK = 'bosse-expert' + SUF, PWK = 'bosse-expert-pw' + SUF, DEVK = 'bosse-device';
  const ls = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
    del: k => { try { localStorage.removeItem(k); } catch (e) {} }
  };
  let dev = ls.get(DEVK);
  if (!dev) { dev = Math.random().toString(36).slice(2, 12); ls.set(DEVK, dev); }

  /* ---------- styles ---------- */
  const css = `
.bai-ov{position:fixed;inset:0;z-index:9999;background:rgba(10,14,30,.55);display:grid;place-items:center;padding:16px}
.bai-ov[hidden]{display:none!important}
.bai-box{width:min(420px,100%);background:#fff;color:#16233f;border:2px solid #16233f;border-radius:10px;padding:20px 22px;box-shadow:0 30px 60px -20px rgba(0,0,0,.45);font:16px/1.45 system-ui,sans-serif}
.bai-box h2{margin:0 0 6px;font-size:19px}
.bai-box p{margin:0 0 12px;color:#4a5568;font-size:14.5px}
.bai-box input{width:100%;min-height:46px;padding:8px 10px;border:2px solid #16233f;border-radius:6px;font-size:16px;box-sizing:border-box}
.bai-err{color:#d6312b;font-weight:700;min-height:1.3em;margin:6px 0 10px!important}
.bai-row{display:flex;justify-content:flex-end;gap:8px}
.bai-btn{min-height:44px;padding:6px 16px;border:2px solid #16233f;border-radius:6px;background:#fff;color:#16233f;font:700 15px system-ui,sans-serif;cursor:pointer}
.bai-btn.on{background:#16233f;color:#fff}
.bai-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9998;max-width:min(560px,calc(100% - 32px));background:#16233f;color:#fff;padding:12px 18px;border-radius:10px;font:600 15px/1.4 system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.3)}
.bai-toast[hidden]{display:none}
.bai-busy{display:inline-block;width:16px;height:16px;border:3px solid currentColor;border-right-color:transparent;border-radius:50%;animation:bai-spin .8s linear infinite;vertical-align:-3px;margin-right:6px}
@keyframes bai-spin{to{transform:rotate(360deg)}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- toast ---------- */
  let toastEl = null, toastT = 0;
  function toast(msg, ms) {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'bai-toast'; toastEl.setAttribute('role', 'status'); document.body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(() => { toastEl.hidden = true; }, ms || 4500);
  }

  /* ---------- password ---------- */
  function askPassword(msg) {
    return new Promise(resolve => {
      const ov = document.createElement('div'); ov.className = 'bai-ov';
      ov.innerHTML = `<form class="bai-box" autocomplete="off"><h2>Teacher password</h2><p>${msg || 'Photo reading needs the Expert Mode password once on this device.'}</p>
<input type="password" aria-label="Expert Mode password" placeholder="Password"><p class="bai-err" role="alert"></p>
<div class="bai-row"><button class="bai-btn" type="button">Cancel</button><button class="bai-btn on" type="submit">OK</button></div></form>`;
      document.body.appendChild(ov);
      const inp = ov.querySelector('input');
      const done = v => { ov.remove(); resolve(v); };
      ov.querySelector('button[type=button]').onclick = () => done(null);
      ov.addEventListener('click', e => { if (e.target === ov) done(null); });
      ov.querySelector('form').addEventListener('submit', e => { e.preventDefault(); const v = inp.value; if (v) done(v); });
      setTimeout(() => inp.focus(), 30);
    });
  }
  // Pages call this when Expert Mode is unlocked or turned off.
  function rememberPassword(p) { if (p) ls.set(PWK, p); else ls.del(PWK); }

  /* ---------- pictures ---------- */
  function pickFile() {
    return new Promise(resolve => {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*';
      inp.style.cssText = 'position:fixed;left:-9999px;opacity:0';
      document.body.appendChild(inp);
      let settled = false;
      const fin = f => { if (settled) return; settled = true; inp.remove(); resolve(f); };
      inp.addEventListener('change', () => fin(inp.files && inp.files[0] || null));
      inp.addEventListener('cancel', () => fin(null));
      inp.click();
    });
  }
  // Shrink to at most `max` pixels on the long side and send as JPEG: smaller, faster and cheaper.
  async function shrink(file, max) {
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => bad(new Error('picture')); i.src = url; });
      const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * k)), h = Math.max(1, Math.round(img.naturalHeight * k));
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
      const data = c.toDataURL('image/jpeg', 0.85).split(',')[1];
      return { type: 'image/jpeg', data };
    } finally { URL.revokeObjectURL(url); }
  }

  /* ---------- talking to the relay ---------- */
  const MSG = {
    offline: 'Photo reading needs the internet. Type the function instead.',
    notset: 'Photo reading isn’t switched on yet. Type the function instead.',
    limit: 'That’s a lot of photos for one hour. Wait a bit, or type the function instead.',
    relay: 'The photo service didn’t accept this Expert Mode password. Turn Expert Mode off and on again with your password; if it still happens, the password needs to be added to the relay’s EXPERT_PASSWORDS list.',
    credit: 'Photo reading is paused (the class credit has run out). Type the function instead, and tell Mr. Bossé.',
    unclear: 'I couldn’t make sense of that picture. Try a clearer, closer photo.',
    busy: 'Photo reading didn’t work just now. Try again in a moment.',
    picture: 'That picture couldn’t be opened. Try a different one.'
  };
  async function call(task, extra) {
    if (!RELAY) throw new Error('notset');
    if (!navigator.onLine) throw new Error('offline');
    let pw = ls.get(PWK), tries = 0;
    while (true) {
      if (!pw) { pw = await askPassword(tries ? 'That password isn’t right. Try again.' : null); if (!pw) throw new Error('cancel'); }
      let r;
      try {
        r = await fetch(RELAY, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ task, password: pw, device: dev }, extra)) });
      } catch (e) { throw new Error(navigator.onLine ? 'busy' : 'offline'); }
      let d = {};
      try { d = await r.json(); } catch (e) {}
      if (r.status === 401) { if (!tries && ls.get(PWK) === pw && ls.get(XPK) === '1') throw new Error('relay'); ls.del(PWK); pw = null; if (++tries > 2) throw new Error('cancel'); continue; }
      if (!r.ok) throw new Error(MSG[d.error] ? d.error : (d.error || 'busy'));
      ls.set(PWK, pw);
      return d;
    }
  }
  function errText(e) { const k = e && e.message; return MSG[k] || (k && k !== 'cancel' ? k : ''); }

  // Choose a picture (camera, photo library or file), shrink it and send it. Returns the relay's answer, or null.
  async function photoTask(task, extra, opts) {
    opts = opts || {};
    if (!RELAY) { toast(MSG.notset); return null; }
    if (!navigator.onLine) { toast(MSG.offline); return null; }
    const file = opts.file || await pickFile();
    if (!file) return null;
    let image;
    try { image = await shrink(file, opts.max || 1600); } catch (e) { toast(MSG.picture); return null; }
    if (opts.onStart) opts.onStart();
    try { return await call(task, Object.assign({ image }, extra)); }
    catch (e) { const t = errText(e); if (t) toast(t, 6000); return null; }
    finally { if (opts.onEnd) opts.onEnd(); }
  }

  // Send a task with no picture (for example a typed question). Returns the relay's answer, or null.
  async function textTask(task, extra, opts) {
    opts = opts || {};
    if (!RELAY) { toast(MSG.notset); return null; }
    if (!navigator.onLine) { toast(MSG.offline); return null; }
    if (opts.onStart) opts.onStart();
    try { return await call(task, extra || {}); }
    catch (e) { const t = errText(e); if (t) toast(t, 6000); return null; }
    finally { if (opts.onEnd) opts.onEnd(); }
  }

  // Turn text with $...$ maths into HTML (uses KaTeX when the page has it).
  function mathHtml(s) {
    const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    return String(s || '').split(/(\$[^$]+\$)/g).map(part => {
      if (part.length > 2 && part[0] === '$' && part[part.length - 1] === '$') {
        const tex = part.slice(1, -1);
        if (window.katex) { try { return katex.renderToString(tex, { throwOnError: false, strict: 'ignore' }); } catch (e) {} }
        return '<code>' + esc(tex) + '</code>';
      }
      return esc(part);
    }).join('');
  }

  // A device unlocked before photo reading existed knows it is in Expert Mode but has no password saved.
  // Pages call this at start-up: it turns Expert Mode off once, so the next unlock saves the password and nothing asks again.
  function needsUnlock() { return ls.get(XPK) === '1' && !ls.get(PWK); }
  window.BosseAI = { ready: !!RELAY, photoTask, textTask, pickFile, rememberPassword, needsUnlock, toast, mathHtml, shrink, MSG };
})();
