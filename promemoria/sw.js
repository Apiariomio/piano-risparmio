// Fa funzionare Promemoria anche senza rete.
// Le altre app sono sullo stesso indirizzo: qui si tocca solo la cache "promemoria-".
const PRE='promemoria-',CACHE=PRE+'v1',SHELL=['./','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PRE)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET'||q.url.startsWith('https://api.open-meteo.com/'))return;
  const page=q.mode==='navigate';
  e.respondWith((async()=>{const c=await caches.open(CACHE);
    try{const r=await fetch(q);if(r.ok||r.type==='opaque')e.waitUntil(c.put(page?'./':q,r.clone()));return r}
    catch(x){const h=await c.match(page?'./':q);if(h)return h;throw x}})());
});
