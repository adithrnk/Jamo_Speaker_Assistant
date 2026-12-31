const CACHE_NAME = 'jamo-v5.1-core';
const CORE_FILES = ['./', './index.html', './manifest.json'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') return;
  const isSameOrigin = url.origin === location.origin;
  const isOnnxAsset = url.pathname.endsWith('.onnx') || url.pathname.endsWith('.wasm') || url.href.includes('onnxruntime-web');
  const isRootClip = isSameOrigin && url.pathname.endsWith('.mp3');

  if (isSameOrigin || isOnnxAsset || isRootClip) {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached && (isOnnxAsset || isRootClip)) return cached;
        const fetched = fetch(event.request)
          .then((res) => {
            if (res && res.status === 200) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || fetched;
      })
    );
  }
});
