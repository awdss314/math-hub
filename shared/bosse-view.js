/* Bossé course pages, teacher copy: "Student view" tab.
   The teacher chooses, unit by unit (and for each Applications lesson), what students see in Practice, Test and Worksheet:
   no answers, final answers only, or full solutions. Saving writes <course>/settings.js in the website's GitHub repository
   (with a GitHub access token kept on this device only); the student pages read that file. */
(function () {
'use strict';
const X = window.__mhf; if (!X || !X.M) return;
const { C, esc, toast, unitLabel } = X, CS = X.settings || {}, $ = id => document.getElementById(id);
const CK = C.code.toLowerCase(), REPO = 'awdss314/math-hub', PATH = `${CK}/settings.js`, TK = 'bosse-gh-token';
const AREAS = [['practice', 'Practice'], ['test', 'Test'], ['worksheet', 'Worksheet']];
const OPTS = [['none', 'None'], ['answers', 'Answers'], ['solutions', 'Solutions']];
const unitOf = l => l.split('.')[0];

const st = document.createElement('style');
st.textContent = `
.svt{width:100%;border-collapse:collapse;margin:8px 0 4px;table-layout:fixed}
.svt th,.svt td{border-bottom:1.5px solid var(--line,#d5dbe6);padding:7px 6px;text-align:left;vertical-align:middle}
.svt th{font-size:14px;text-transform:uppercase;letter-spacing:.04em}
.svt td:first-child{font-weight:700}.svt tr.les td:first-child{font-weight:400;padding-left:22px}
.svt tr.all td{background:var(--hl,#fff3a8)}
.svt select{width:100%;min-width:0;padding:6px 20px 6px 6px!important;font-size:14px!important;background-position:right 4px center!important;text-overflow:clip}
.svt th,.svt td{padding:6px 3px}.svt th:first-child{width:25%}
@media(max-width:560px){
 .svt,.svt tbody{display:block}.svt thead{display:none}
 .svt tr{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px 6px;padding:8px 0;border-bottom:1.5px solid var(--line,#d5dbe6)}
 .svt td{display:block;border:0;padding:0}.svt td:first-child{grid-column:1/-1;width:auto}
 .svt tr.les td:first-child{padding-left:16px}
 .svt td[data-l]::before{content:attr(data-l);display:block;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;margin-bottom:2px}
 .svt select{font-size:13px!important;padding:6px 13px 6px 3px!important;background-position:right 1px center!important}}
.svwrap{overflow-x:auto}
.svmsg{font-weight:700;margin:10px 0 0}.svmsg .okc{color:var(--green)}.svmsg .badc2{color:var(--red)}
.svtok{border:2px dashed var(--ink);border-radius:6px;padding:12px 14px;margin:12px 0}
.svtok ol{margin:6px 0 8px 20px;padding:0}.svtok li{margin:3px 0}`;
document.head.appendChild(st);

document.querySelector('.tabs').insertAdjacentHTML('beforeend', '<button class="tab tonly" role="tab" id="tVis" aria-selected="false">Student view</button>');
$('kPanel').insertAdjacentHTML('afterend', `
<section class="card no-print tonly" id="vPanel" hidden>
  <h2>What students see</h2>
  <p class="tip" style="margin:0 0 6px">For each unit, choose what students see after they answer: <b>None</b> (no answers; Practice still says right or wrong), <b>Answers</b> (final answers only) or <b>Solutions</b> (full step-by-step solutions). Your teacher pages always show full solutions.</p>
  <div class="svwrap"><table class="svt" id="svT"></table></div>
  <div class="row" style="margin-top:12px"><button class="btn go" id="svSave" type="button">Save for students</button><button class="btn" id="svUndo" type="button">Undo changes</button></div>
  <p class="svmsg" id="svMsg"></p>
  <div class="svtok" id="svTok" hidden>
    <b>One-time setup on this device: a GitHub access token</b>
    <p class="tip" style="margin:4px 0">Saving changes your website's settings file on GitHub, so this page needs permission once. The token stays on this device only.</p>
    <ol>
      <li>On github.com (signed in as awdss314): <b>Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token</b>.</li>
      <li>Name it "Math Hub settings". Choose an expiration (up to a year).</li>
      <li><b>Repository access:</b> Only select repositories → <b>math-hub</b>.</li>
      <li><b>Permissions → Repository permissions → Contents:</b> Read and write.</li>
      <li>Generate the token, copy it, and paste it here.</li>
    </ol>
    <div class="row"><input type="password" id="svTokIn" placeholder="github_pat_…" autocomplete="off" style="flex:1;max-width:420px"><button class="btn go" id="svTokGo" type="button">Save token and settings</button></div>
  </div>
  <p class="tip" style="margin-top:12px">Students see the change within about 10 minutes (sooner after they reload). <a href="#" id="svForget">Forget the GitHub token on this device</a></p>
</section>`);

/* ---------- tab ---------- */
let on = false;
const PANELS = ['pPanel', 'tPanel', 'wPanel', 'kPanel', 'mkPanel', 'hbPanel'];
$('tVis').onclick = () => {
  on = true;
  document.querySelectorAll('.tabs .tab').forEach(b => b.setAttribute('aria-selected', b.id === 'tVis' ? 'true' : 'false'));
  PANELS.forEach(id => { const p = $(id); if (p) p.hidden = true; });
  $('vPanel').hidden = false; $('pick').hidden = true; $('sheet').innerHTML = ''; draw();
};
document.querySelectorAll('.tabs .tab').forEach(b => { if (b.id !== 'tVis') b.addEventListener('click', () => { if (!on) return; on = false; $('vPanel').hidden = true; $('tVis').setAttribute('aria-selected', 'false'); $('pick').hidden = false; }); });
new MutationObserver(() => { if (document.body.classList.contains('student') && on) $('tPrac').click(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });

/* ---------- the table ---------- */
// rows: every unit, and every lesson that has its own setting or is an Applications lesson
function rows() {
  const out = [];
  for (const u of C.units) {
    out.push({ key: u.id, label: unitLabel(u), unit: true });
    for (const [lid, nm] of u.lessons) {
      const own = ['show', ...AREAS.map(a => a[0])].some(a => CS[a] && CS[a][lid]);
      if (own || /\.A$/.test(lid)) out.push({ key: lid, label: /\.A$/.test(lid) ? `${lid} Applications and Problem Solving` : `${lid} ${nm}`, unit: false });
    }
  }
  return out;
}
const cur = (key, area) => { const A = CS[area] || {}, S = CS.show || {}; return A[key] || S[key] || (key.includes('.') ? cur(unitOf(key), area) : 'answers'); };
let draft = null;
function fresh() { draft = {}; for (const r of rows()) for (const [a] of AREAS) draft[r.key + '|' + a] = cur(r.key, a); }
const sel = (id, v, attrs = '') => `<select id="${id}" ${attrs}>${OPTS.map(([k, n]) => `<option value="${k}"${k === v ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
function draw() {
  if (!draft) fresh();
  const R = rows();
  $('svT').innerHTML = `<thead><tr><th>Unit</th>${AREAS.map(([, n]) => `<th>${n}</th>`).join('')}</tr></thead><tbody>
    <tr class="all"><td>All units</td>${AREAS.map(([a, n]) => `<td data-l="${n}"><select data-all="${a}"><option value="">All…</option>${OPTS.map(([k, n]) => `<option value="${k}">${n}</option>`).join('')}</select></td>`).join('')}</tr>
    ${R.map(r => `<tr class="${r.unit ? '' : 'les'}"><td>${esc(r.label)}</td>${AREAS.map(([a, n]) => `<td data-l="${n}">${sel('', draft[r.key + '|' + a], `data-k="${esc(r.key)}" data-a="${a}"`)}</td>`).join('')}</tr>`).join('')}</tbody>`;
  $('svT').querySelectorAll('select[data-k]').forEach(s => s.onchange = () => {
    draft[s.dataset.k + '|' + s.dataset.a] = s.value;
    // changing a unit changes its lessons too, so a unit-wide choice applies everywhere in the unit
    if (!s.dataset.k.includes('.')) R.filter(r => !r.unit && unitOf(r.key) === s.dataset.k).forEach(r => { draft[r.key + '|' + s.dataset.a] = s.value; });
    draw(); $('svMsg').textContent = 'Not saved yet.';
  });
  $('svT').querySelectorAll('select[data-all]').forEach(s => s.onchange = () => { if (!s.value) return; R.forEach(r => { draft[r.key + '|' + s.dataset.all] = s.value; }); draw(); $('svMsg').textContent = 'Not saved yet.'; });
}
$('svUndo').onclick = () => { fresh(); draw(); $('svMsg').textContent = ''; };

/* ---------- saving to GitHub ---------- */
function fileText(globalName) {
  const R = rows(), obj = a => { const o = {}; R.forEach(r => { const v = draft[r.key + '|' + a]; if (!r.unit && v === draft[unitOf(r.key) + '|' + a]) return; o[r.key] = v; }); return o; };
  const fmt = o => '{\n' + Object.keys(o).map(k => `    '${k}': '${o[k]}'`).join(',\n') + '\n  }';
  const ws = obj('worksheet');
  return `/* Bossé ${C.code} Worksheets: what students can see, unit by unit (set from the Student view tab on the teacher page).
   'none'      = no answers (Practice still says right or wrong)
   'answers'   = final answers only
   'solutions' = full step-by-step solutions
   practice, test and worksheet are set separately; show is the worksheet setting, used when a part has none.
   The teacher pages always show full solutions. */
window.${globalName} = {
  show: ${fmt(ws)},
  practice: ${fmt(obj('practice'))},
  test: ${fmt(obj('test'))},
  worksheet: ${fmt(ws)}
};
`;
}
const b64 = s => btoa(unescape(encodeURIComponent(s)));
const unb64 = s => decodeURIComponent(escape(atob(s.replace(/\s/g, ''))));
async function gh(method, token, body) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${PATH}`, { method, headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined, cache: 'no-store' });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.message || ('GitHub error ' + r.status)); e.status = r.status; throw e; }
  return j;
}
async function save() {
  let token = ''; try { token = localStorage.getItem(TK) || ''; } catch (e) {}
  if (!token) { $('svTok').hidden = false; $('svMsg').textContent = 'Set up the GitHub token below (once on this device).'; $('svTokIn').focus(); return; }
  $('svMsg').textContent = 'Saving…'; $('svSave').disabled = true;
  try {
    const now = await gh('GET', token), old = unb64(now.content || ''), gname = (old.match(/window\.(\w+)\s*=/) || [])[1] || 'COURSE_SETTINGS';
    const text = fileText(gname);
    if (text === old) { $('svMsg').innerHTML = '<span class="okc">✓ Nothing to change: students already see this.</span>'; return; }
    await gh('PUT', token, { message: `${C.code} student view: what students see in Practice, Test and Worksheet`, content: b64(text), sha: now.sha });
    // the teacher page now uses the new settings too
    const R = rows();
    for (const [a] of AREAS) { CS[a] = {}; R.forEach(r => { CS[a][r.key] = draft[r.key + '|' + a]; }); }
    CS.show = Object.assign(CS.show || {}, CS.worksheet);
    $('svTok').hidden = true;
    $('svMsg').innerHTML = '<span class="okc">✓ Saved. Students will see the change within about 10 minutes.</span>';
  } catch (e) {
    if (e.status === 401 || e.status === 403 || e.status === 404) { try { localStorage.removeItem(TK); } catch (e2) {} $('svTok').hidden = false; $('svMsg').innerHTML = '<span class="badc2">GitHub did not accept the token (it may have expired or lack Contents: Read and write on math-hub). Paste a new one below.</span>'; }
    else $('svMsg').innerHTML = `<span class="badc2">Could not save: ${esc(e.message)}. Check the internet connection and try again.</span>`;
  } finally { $('svSave').disabled = false; }
}
$('svSave').onclick = save;
$('svTokGo').onclick = () => { const t = $('svTokIn').value.trim(); if (!/^(github_pat_|ghp_)/.test(t)) { $('svMsg').innerHTML = '<span class="badc2">That does not look like a GitHub token (it starts with github_pat_).</span>'; return; } try { localStorage.setItem(TK, t); } catch (e) {} $('svTokIn').value = ''; save(); };
$('svForget').onclick = e => { e.preventDefault(); try { localStorage.removeItem(TK); } catch (e2) {} toast('GitHub token removed from this device'); };
window.__bosseView = { fileText, draw, rows };
})();
