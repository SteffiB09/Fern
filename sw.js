const V='fern-v3';const CORE=['./','index.html','manifest.webmanifest','config.js','icons/icon-192.png','icons/icon-512.png'];
const OK=u=>{const o=new URL(u).origin;return o===location.origin||o==='https://cdn.jsdelivr.net'||o==='https://fonts.googleapis.com'||o==='https://fonts.gstatic.com'};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!OK(r.url))return;
e.respondWith(fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):undefined))))});
