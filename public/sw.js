self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open('folheto').then((c) => c.add('./'))); });
self.addEventListener('activate', (e) => e.waitUntil(clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open('folheto').then((c) => c.put('./', copia))); }
    return r;
  }).catch(() => caches.match('./')));
});
