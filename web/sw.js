// Immer zuerst die neueste Fassung aus dem Netz, ohne Netz die gespeicherte
const C='dropfolk',F=['/','/manifest.webmanifest','/icon-180.png','/icon-512.jpg','/icon-64.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C),k=r.mode==='navigate'?'/':r;try{const a=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,n)=>setTimeout(n,6000))]);if(a.ok)c.put(k,a.clone());return a;}catch(x){return(await c.match(k))||Response.error();}})());});
