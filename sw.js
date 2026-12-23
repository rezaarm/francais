const C='daftar-zaban-2',A=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('daftar-zaban-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true});const n=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
