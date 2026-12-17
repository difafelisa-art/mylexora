/* LEXORA service worker v3: aplikasi tetap bisa dibuka offline */
const V='lexora-v3',SHELL=['./','index.html','manifest.webmanifest','supabase.js','icon-192.png','icon-512.png','Lexora%20Books%20Emblem.png','fonts/pjs-400.woff2','fonts/pjs-500.woff2','fonts/pjs-600.woff2','fonts/pjs-700.woff2','fonts/pjs-800.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>clients.claim()))});
const tmo=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms))]);
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin)return; /* API Supabase dll. tidak di-cache */
 if(r.mode==='navigate'){ /* halaman: versi terbaru jika online, cache jika offline/lambat */
  e.respondWith(tmo(fetch(r),4000).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put('index.html',c))}return x}).catch(()=>caches.match('index.html').then(m=>m||caches.match('./'))));return}
 e.respondWith(caches.match(r).then(m=>{const n=fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(k=>k.put(r,c))}return x}).catch(()=>m);return m||n}))});
