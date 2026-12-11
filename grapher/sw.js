// Offline cache for the MHF4U Function Grapher. Bump VERSION when index.html changes.
// Cache first (the app opens instantly), refreshed in the background; a new VERSION installs and the page reloads once.
const VERSION='grapher-v100';
const FILES=['./','index.html','../shared/bosse-print.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','classic/index.html','saved/index.html','standard/index.html','../ai/bosse-ai.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.url.endsWith('/sw.js'))return;
  const net=fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque')){const copy=r.clone();caches.open(VERSION).then(c=>c.put(q,copy))}return r});
  e.respondWith(caches.match(q,{ignoreSearch:true}).then(m=>{if(m){e.waitUntil(net.catch(()=>{}));return m}
    return net.catch(()=>caches.match(q,{ignoreSearch:true}).then(x=>x||(q.mode==='navigate'?caches.match('index.html'):Response.error())))}))});
