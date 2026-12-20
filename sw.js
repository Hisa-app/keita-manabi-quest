const family='keita2-release-'+self.registration.scope+'-',cacheName=family+'v2.0.1';
const core=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./cards/back.webp','./thumbs/back.webp'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await c.addAll(core.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(family)&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(cacheName);
 if(r.destination==='image'){const cached=await c.match(r);if(cached)return cached}
 try{
 const res=await fetch(r);
 if(res.ok&&res.status===200){try{await c.put(r,res.clone())}catch{}}
 return res
 }catch{
 return await c.match(r)||(r.mode==='navigate'&&await c.match('./index.html'))||Response.error()
 }
 })())
})
