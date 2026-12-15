const CACHE='sspmc-gestao-evento-2026-v1.1.1';
const FILES=['./','./index.html','./app.js','./print.js','./logo.png','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sspmc-gestao-evento-2026-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
  if(r.mode==='navigate'){event.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(x=>x||fetch(r)));return;}
  const file=FILES.find(f=>new URL(f,self.registration.scope).href===u.href);if(file)event.respondWith(caches.open(CACHE).then(c=>c.match(file)).then(x=>x||fetch(r)));
});
