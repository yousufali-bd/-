const C='hisab-v3',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('hisab-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok||r.type==='opaque'){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>m||net))});
