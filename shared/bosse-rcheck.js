/* Teacher copy of the course pages: check a student's Practice progress report.
   The teacher takes a photo or screenshot of the report's QR code; the page reads it (jsQR, ../jsqr.js) and shows the
   progress the report was made from, with a check that it was not edited. Goes at the bottom of the Student view tab. */
(function () {
'use strict';
const X = window.__mhf, BR = window.BosseReport, $ = id => document.getElementById(id);
if (!X || !BR || !$('vPanel')) return;
const { C, esc } = X;
$('vPanel').insertAdjacentHTML('beforeend', `
  <h2 style="margin-top:26px">Check a progress report</h2>
  <p class="tip" style="margin:0 0 8px">Students make a progress report from the Practice tab and hand it in as a PDF. To check that a report was not edited, take a photo or a screenshot of its QR code (bottom right of the report), then choose the picture here. Nothing is uploaded: the picture is read on this device.</p>
  <label class="btn" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">Choose a picture of the QR code<input type="file" id="rcFile" accept="image/*" style="position:absolute;left:-9999px"></label>
  <p class="svmsg" id="rcMsg"></p>
  <div id="rcOut"></div>`);
let jsqrP = null;
const loadJsQR = () => jsqrP || (jsqrP = new Promise((ok, no) => { if (window.jsQR) return ok(); const s = document.createElement('script'); s.src = new URL('../jsqr.js', location.href).href; s.onload = ok; s.onerror = () => { jsqrP = null; no(new Error('load')); }; document.head.appendChild(s); }));
function imageOf(file) {
  return new Promise((ok, no) => { const url = URL.createObjectURL(file), im = new Image(); im.onload = () => { ok(im); setTimeout(() => URL.revokeObjectURL(url), 1000); }; im.onerror = () => no(new Error('image')); im.src = url; });
}
// try a few sizes: phone photos are big, screenshots of a small QR code need full size
function readQR(im) {
  const W = im.naturalWidth, H = im.naturalHeight;
  for (const max of [1400, 2200, 900, Math.max(W, H)]) {
    const k = Math.min(1, max / Math.max(W, H)), w = Math.round(W * k), h = Math.round(H * k);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d', { willReadFrequently: true });
    g.drawImage(im, 0, 0, w, h);
    const r = window.jsQR(g.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: 'attemptBoth' });
    if (r && r.data) return r.data;
  }
  return null;
}
const msg = (t, ok) => { $('rcMsg').innerHTML = t ? `<span class="${ok ? 'okc' : 'badc2'}">${t}</span>` : ''; };
$('rcFile').onchange = async e => {
  const f = e.target.files && e.target.files[0]; e.target.value = ''; if (!f) return;
  $('rcOut').innerHTML = ''; msg('Reading the picture…', true);
  let text = null;
  try { await loadJsQR(); text = readQR(await imageOf(f)); } catch (err) { msg('That picture could not be opened. Try a screenshot instead.'); return; }
  if (!text) { msg('No QR code was found. Take the picture closer, so the QR code fills more of it, and keep it sharp.'); return; }
  const p = BR.decode(text);
  if (!p.rows) { msg(esc(p.why)); return; }
  if (p.course !== C.code) { msg(`This report is for ${esc(p.course)}. Open your ${esc(p.course)} teacher page to check it.`); return; }
  msg(p.ok ? `✓ Report ${esc(p.code.slice(0, 5) + '-' + p.code.slice(5))} is genuine. Below is the progress it was made from: it should match the PDF.` : '✗ ' + esc(p.why), p.ok);
  BR.show($('rcOut'), BR.pageHTML(p, p.ok));
};
})();
