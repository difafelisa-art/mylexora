self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// selalu ambil versi terbaru; cache hanya dipakai saat offline
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open('lexora').then(k=>k.put(r,c))}return x}).catch(()=>caches.match(r)))});
