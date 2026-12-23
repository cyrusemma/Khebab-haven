// Bump the version when the caching rules change.
const CACHE_NAME = 'the-joint-khebab-v2';
const APP_SHELL = ['/', '/manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

async function fetchAndCache(request, cacheKey = request) {
  const response = await fetch(request);
  if (response.ok && response.type === 'basic') {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(cacheKey, response.clone());
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // Pages: network first, so a new release shows up straight away. Cache is the offline fallback.
  if (request.mode === 'navigate') {
    event.respondWith(fetchAndCache(request, '/').catch(() => caches.match('/')));
    return;
  }

  // Built files have a content hash in their name, so a cached copy is never out of date.
  if (new URL(request.url).pathname.startsWith('/assets/')) {
    event.respondWith(caches.match(request).then((cached) => cached || fetchAndCache(request)));
    return;
  }

  // Everything else (icons, manifest): network first.
  event.respondWith(fetchAndCache(request).catch(() => caches.match(request)));
});
