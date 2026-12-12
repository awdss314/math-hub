/* Offline support for Bossé MCV4U Worksheets.
   The first visit saves the page and its files on the device. After that it opens without internet.
   When online, the newest version is fetched first, so updates still arrive. */
const CACHE = 'bosse-mcv4u-worksheets-v19';
const FILES = [
  "../shared/bosse-print.js",
  "../shared/bosse-report.js",
  "../shared/qrcode.js",
"./",
 "index.html",
 "settings.js",
 "../mhf4u/bank.js",
 "c0.js",
 "c1.js",
 "c2.js",
 "c3.js",
 "cx.js",
 "capps.js",
 "ccore.js", "cfill1.js", "cfill2.js", "cfifth1.js", "cfifth2.js",
 "../calculus/katex/katex.min.js",
 "../calculus/katex/katex.min.css",
 "../calculus/katex/fonts/KaTeX_AMS-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Caligraphic-Bold.woff2",
 "../calculus/katex/fonts/KaTeX_Caligraphic-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Fraktur-Bold.woff2",
 "../calculus/katex/fonts/KaTeX_Fraktur-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Main-Bold.woff2",
 "../calculus/katex/fonts/KaTeX_Main-BoldItalic.woff2",
 "../calculus/katex/fonts/KaTeX_Main-Italic.woff2",
 "../calculus/katex/fonts/KaTeX_Main-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Math-BoldItalic.woff2",
 "../calculus/katex/fonts/KaTeX_Math-Italic.woff2",
 "../calculus/katex/fonts/KaTeX_SansSerif-Bold.woff2",
 "../calculus/katex/fonts/KaTeX_SansSerif-Italic.woff2",
 "../calculus/katex/fonts/KaTeX_SansSerif-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Script-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Size1-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Size2-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Size3-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Size4-Regular.woff2",
 "../calculus/katex/fonts/KaTeX_Typewriter-Regular.woff2"
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('bosse-mcv4u-worksheets-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const withTimeout = (p, ms) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('timeout')), ms); p.then(v => { clearTimeout(t); res(v); }, er => { clearTimeout(t); rej(er); }); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url), same = url.origin === location.origin, fonts = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !fonts) return;
  if (fonts) { // saved copy first, refreshed in the background
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => { const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit); return hit || net; })));
    return;
  }
  // own files: newest version when online, saved copy when offline (or the network is very slow)
  // the settings file (what students see) is checked with the server every time, so a teacher's change shows up quickly
  const fresh = url.pathname.endsWith('/settings.js') ? fetch(req, { cache: 'no-cache' }) : fetch(req);
  e.respondWith(withTimeout(fresh, 4000).then(r => { if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); } return r; })
    .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
