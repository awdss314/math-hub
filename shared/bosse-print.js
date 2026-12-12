/* Printing and Save as PDF without the browser's header and footer (page title, web address, date).
   Browsers only add those in the page margin, so the page margin is set to 0 and the white space is
   put back inside the page instead: a repeating top and bottom spacer (a table header and footer, which
   browsers repeat on every printed page) and padding on the sides. Fixed-size pages (.tp) get their own padding.
   <script src="../shared/bosse-print.js" data-root="#sheet"></script>  data-root: what is printed (first match). */
(function () {
'use strict';
const me = document.currentScript, ROOTS = ((me && me.dataset.root) || 'body').split('|').map(s => s.trim());
const st = document.createElement('style');
st.textContent = `@media print{
 @page{size:letter;margin:0}
 html,body{margin:0!important;padding:0!important;background:#fff!important}
 table.bprw{width:100%;border-collapse:collapse;border:0;margin:0}
 table.bprw>thead>tr>td,table.bprw>tfoot>tr>td{height:14mm;padding:0;border:0}
 table.bprw>tbody>tr>td{padding:0 14mm;border:0;vertical-align:top}
 .tp{box-sizing:border-box!important;width:215.9mm!important;height:276mm!important;padding:14mm!important;margin:0!important;box-shadow:none!important}
 #sheet{margin:0!important}main{padding:0!important;margin:0!important}
}`;
document.head.appendChild(st);
let wrapped = null;
function rootEl() {
  for (const sel of ROOTS) { const el = sel === 'body' ? document.body : document.querySelector(sel); if (el) return el; }
  return document.body;
}
window.addEventListener('beforeprint', () => {
  if (wrapped) return;
  const root = rootEl();
  if (root.querySelector('.tp,.prp')) return; // fixed-size test pages carry their own margins
  const t = document.createElement('table'); t.className = 'bprw';
  t.innerHTML = '<thead><tr><td></td></tr></thead><tbody><tr><td></td></tr></tbody><tfoot><tr><td></td></tr></tfoot>';
  const cell = t.tBodies[0].rows[0].cells[0];
  const kids = [...root.childNodes].filter(n => !(n.nodeType === 1 && n.tagName === 'SCRIPT'));
  kids.forEach(n => cell.appendChild(n));
  root.insertBefore(t, root.firstChild);
  wrapped = { root, t, kids };
});
window.addEventListener('afterprint', () => {
  if (!wrapped) return;
  const { root, t, kids } = wrapped; wrapped = null;
  kids.forEach(n => root.insertBefore(n, t));
  t.remove();
});
})();
