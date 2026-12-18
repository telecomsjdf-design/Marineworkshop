/* Marine Workshop virtual lab: offline support.
   Pages and scripts: network first (so updates show at once), cached copy when offline.
   3D models, vendor libraries, images and fonts: cache first, fetched once then kept. */
const VERSION='mw-2026-12-18l';
const CORE=['./','index.html','engines.html','battery.html','generator.html','glossary.html','badges.html','instructor.html','daily.js','visits.js',
  'progress.js','board-config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
  'vendor/model-viewer.min.js','vendor/draco/draco_wasm_wrapper.js','vendor/draco/draco_decoder.wasm',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
const STATIC=/\/(models|vendor)\/|\.(png|jpg|jpeg|webp|woff2?|wasm)$/i;
const CDN=/^https:\/\/(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url), same=url.origin===self.location.origin;
  if(!same&&!CDN.test(req.url)) return;                        // leaderboard and other services: straight to the network
  if(CDN.test(req.url)||(same&&STATIC.test(url.pathname))){
    e.respondWith(caches.match(req,{ignoreSearch:same}).then(hit=>hit||fetch(req).then(res=>{ if(res&&(res.ok||res.type==='opaque')){ const copy=res.clone(); caches.open(VERSION).then(c=>c.put(req,copy)); } return res; })));
    return;
  }
  e.respondWith(fetch(req).then(res=>{ if(res&&res.ok){ const copy=res.clone(); caches.open(VERSION).then(c=>c.put(req,copy)); } return res; })
    .catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||(req.mode==='navigate'?caches.match('index.html'):undefined))));
});
