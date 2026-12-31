const C='daftar-zaban-7',A=['./','index.html','manifest.webmanifest','icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
// versions up to 6 showed the saved copy first; when one of them is replaced, reload the open page once
self.addEventListener('activate',e=>e.waitUntil((async()=>{const k=(await caches.keys()).filter(x=>x.startsWith('daftar-zaban-')&&x!==C),old=k.some(x=>+x.split('-').pop()<7);
await Promise.all(k.map(x=>caches.delete(x)));await self.clients.claim();
if(old)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})()));
// network first (3 s), saved copy when offline or slow
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
// the pronunciation check: its folder name holds its version, so its files never change; the worker keeps the three big ones itself
if(u.pathname.includes('/pron/')){if(!u.pathname.endsWith('.mjs'))return;e.respondWith((async()=>{const c=await caches.open('pron-1'),h=await c.match(u.href);if(h)return h;const r=await fetch(u.href);if(r.ok)await c.put(u.href,r.clone());return r})());return}
const key=u.origin+u.pathname;
const net=fetch(key,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(key,r.clone())}return r});e.waitUntil(net.catch(()=>{}));
e.respondWith((async()=>{const slow=new Promise(r=>setTimeout(r,3000));const r=await Promise.race([net.catch(()=>null),slow]);if(r&&r.ok)return r;
return (await (await caches.open(C)).match(key))||net})())});
