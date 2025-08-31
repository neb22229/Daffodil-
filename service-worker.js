self.addEventListener('install', e => {
  e.waitUntil(caches.open('novadash-cache-v1756602486').then(cache => cache.addAll([
    './',
    './index.html',
    './manifest.webmanifest',
    './icon-192.png',
    './icon-512.png'
  ])));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.map(k => k !== 'novadash-cache-v1756602486' && caches.delete(k)))));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).then(resp => {
      const copy = resp.clone();
      if (e.request.method === 'GET' && resp.status === 200) {
        caches.open('novadash-cache-v1756602486').then(c => c.put(e.request, copy));
      }
      return resp;
    }).catch(() => cached))
  );
});