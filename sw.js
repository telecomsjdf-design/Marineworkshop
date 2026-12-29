/* Marine Workshop virtual lab: offline support.
   Pages and scripts: network first (so updates show at once), cached copy when offline.
   3D models, vendor libraries, images and fonts: cache first, fetched once then kept.
   "Save for offline" (home page) keeps a full copy in the mw-offline cache, listed in offline.json with a
   fingerprint per file, so later updates download only the files that changed. That cache survives updates. */
const VERSION='mw-2026-12-29c', OFF='mw-offline', OCR='mw-ocr-5.1.1';   // OCR: the photo reader (7 MB), kept when the site updates
const CORE=['./','index.html','engines.html','battery.html','generator.html','glossary.html','symbols.html','meter.html','review.html','loto.html','badges.html','instructor.html','orders.html','daily.js','visits.js','nav.js','news.js','labbar.js','where.js','hub.js','arplace.js','glass.js',
  'img/battery.webp','img/diesel.webp','img/four.webp','img/genset.webp','img/outboard.webp','img/outboard_full.webp','img/two.webp',
  'progress.js','board-config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png',
  'vendor/model-viewer.min.js','vendor/draco/draco_wasm_wrapper.js','vendor/draco/draco_decoder.wasm',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==OFF&&k!==OCR).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
const STATIC=/\/(models|vendor)\/|\.(png|jpg|jpeg|webp|woff2?|wasm)$/i;
const CDN=/^https:\/\/(cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET') return;
  const url=new URL(req.url), same=url.origin===self.location.origin;
  if(!same&&!CDN.test(req.url)) return;                        // leaderboard and other services: straight to the network
  if(CDN.test(req.url)||(same&&STATIC.test(url.pathname))){
    e.respondWith(caches.match(req,{ignoreSearch:same}).then(hit=>hit||fetch(req).then(res=>{ if(res&&(res.ok||res.type==='opaque')){ const copy=res.clone(); caches.open(/\/vendor\/ocr\//.test(url.pathname)?OCR:VERSION).then(c=>c.put(req,copy)); } return res; })));
    return;
  }
  e.respondWith(fetch(req).then(res=>{ if(res&&res.ok){ const copy=res.clone(); caches.open(VERSION).then(c=>c.put(req,copy)); } return res; })
    .catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||(req.mode==='navigate'?caches.match('index.html'):undefined))));
});

/* ---- Save for offline ---- */
const MAN='__offline__';
let job=null;
async function tell(msg){ (await self.clients.matchAll({includeUncontrolled:true})).forEach(c=>c.postMessage(msg)); }
async function saveOffline(ios,quiet){
  const c=await caches.open(OFF);
  const list=(await (await fetch('offline.json',{cache:'no-store'})).json()).files.filter(f=>ios||f.k!=='ios');
  const old=await c.match(MAN).then(r=>r?r.json():{}).catch(()=>({}));
  const have={}; (old.files||[]).forEach(f=>{ have[f.u]=f.h; });
  const need=[]; for(const f of list){ if(have[f.u]!==f.h||!(await c.match(f.u))) need.push(f); }
  const total=need.reduce((a,f)=>a+f.s,0); let done=0, bytes=0, failed=0;
  if(!quiet||need.length) tell({type:'offline',state:'start',files:need.length,total});
  let i=0; const bad=new Set(); const worker=async()=>{ while(i<need.length){ const f=need[i++];
    try{ const r=await fetch(f.u,{cache:'reload',mode:/^https?:/.test(f.u)?'cors':'same-origin'}); if(!r.ok) throw 0; await c.put(f.u,r); }catch(e){ failed++; bad.add(f.u); }
    done++; bytes+=f.s; tell({type:'offline',state:'progress',done,files:need.length,bytes,total}); } };
  await Promise.all([worker(),worker(),worker(),worker()]);
  // drop files that are no longer part of the lab
  const keep=new Set(list.map(f=>new URL(f.u,self.registration.scope).href)); keep.add(new URL(MAN,self.registration.scope).href);
  for(const r of await c.keys()) if(!keep.has(r.url)) await c.delete(r);
  // remember what arrived; a file that failed keeps no fingerprint, so it is fetched again next time
  const files=[]; for(const f of list){ if(await c.match(f.u)) files.push(bad.has(f.u)?{u:f.u,h:''}:{u:f.u,h:f.h}); }
  const saved={files,ios:!!ios,at:Date.now(),size:list.reduce((a,f)=>a+f.s,0)};
  await c.put(MAN,new Response(JSON.stringify(saved),{headers:{'Content-Type':'application/json'}}));
  tell({type:'offline',state:'done',failed,files:need.length,size:saved.size,quiet});
}
self.addEventListener('message',e=>{
  const d=e.data||{};
  if(d.type==='offline-save'){ if(!job) job=saveOffline(!!d.ios,!!d.quiet).catch(()=>tell({type:'offline',state:'error'})).finally(()=>{ job=null; }); e.waitUntil(job); }
  else if(d.type==='offline-remove'){ e.waitUntil(caches.delete(OFF).then(()=>tell({type:'offline',state:'removed'}))); }
  else if(d.type==='offline-status'){ e.waitUntil(caches.open(OFF).then(c=>c.match(MAN)).then(r=>r?r.json():null).then(m=>tell({type:'offline',state:'status',saved:!!m,size:m&&m.size,at:m&&m.at,ios:m&&m.ios}))); }
});
