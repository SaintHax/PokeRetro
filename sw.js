const PREFIX='pokeretro-app-',CACHE=PREFIX+'43cc1a75cf5d';
const ROOT=new URL('./',self.location.href).href;
const shell=['./','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(shell.map(p=>new Request(new URL(p,ROOT),{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
 if(event.request.mode==='navigate'){
  // Use the installed shell. A new worker downloads updates atomically and waits for all game windows to close.
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(ROOT)||fetch(event.request);})());return;
 }
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(event.request)||fetch(event.request);})());
});