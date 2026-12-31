const CACHE='ross-focus-master-web-v2-1';
const FILES=['./','./index.html','./manifest.webmanifest','./assets/ross-icon.png','./assets/ross-logo.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ross-focus-master-web-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return; if(!new URL(e.request.url).pathname.startsWith(new URL(self.registration.scope).pathname))return; if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return;} e.respondWith(caches.match(e.request).then(c=>c||fetch(e.request)));});
