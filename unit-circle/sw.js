// Offline cache for the Bossé Unit Circle. Bump VERSION when index.html changes.
const VERSION='unit-circle-v7';
const FILES=['./','index.html','../shared/bosse-print.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const FONT_CSS='https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Atkinson+Hyperlegible:wght@400;700&display=swap';
// Cache the Google Fonts stylesheet and its font files at install so the page looks right offline.
async function cacheFonts(c){try{
  const r=await fetch(FONT_CSS,{mode:'cors'});if(!r.ok)return;
  await c.put(FONT_CSS,r.clone());
  const urls=[...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);
  await Promise.all(urls.map(u=>fetch(u,{mode:'cors'}).then(f=>f.ok&&c.put(u,f)).catch(()=>{})));
}catch(e){}}
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES).then(()=>cacheFonts(c))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('unit-circle-')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const fromCache=req=>caches.match(req,{ignoreSearch:!req.url.startsWith('https://fonts.'),ignoreVary:true});
// Network first so updates show up; if the network fails or stalls (weak school Wi-Fi), use the cached copy.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const req=e.request;
  const net=fetch(req).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(VERSION).then(c=>c.put(req,copy))}return r});
  e.respondWith(new Promise(resolve=>{
    let done=false;const finish=r=>{if(!done&&r){done=true;resolve(r)}};
    const fallback=()=>fromCache(req).then(m=>m||(req.mode==='navigate'?caches.match('index.html'):undefined));
    const t=setTimeout(()=>fallback().then(finish),3000);
    net.then(r=>{clearTimeout(t);finish(r)}).catch(()=>{clearTimeout(t);fallback().then(m=>finish(m||Response.error()))});
  }));
});
