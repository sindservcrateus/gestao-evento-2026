const CACHE='sspmc-gestao-evento-2026-v1.1.2';
const FILES=['./index.html','./app.js?v=1.1.2','./print.js','./logo.png','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sspmc-gestao-evento-2026-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 if(r.mode==='navigate'){
   e.respondWith((async()=>{const c=await caches.open(CACHE);try{const res=await fetch(r,{cache:'no-store'});if(res.ok)return res;}catch{}return (await c.match('./index.html'))||Response.error();})());return;
 }
 const file=FILES.find(f=>new URL(f,self.registration.scope).href===u.href);
 if(file)e.respondWith(caches.open(CACHE).then(c=>c.match(file)).then(x=>x||fetch(r)));
});
