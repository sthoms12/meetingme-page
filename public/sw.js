// B4WeMeet service worker. Bump CACHE on every release — never ship two
// releases under one cache name (portfolio lesson, SolveStack v11).
const CACHE = 'b4wemeet-v3';
const PRECACHE = [
  '/',
  '/interview-prep/',
  '/how-to-prepare-for-an-interview/',
  '/interview-prep-checklist/',
  '/common-interview-questions/',
  '/manifest.webmanifest',
  '/icon-192.png',
  '/b4wemeet-icon.svg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  // /_a/* is the same-origin analytics proxy. Leave it out of the
  // cache-first strategy so the collector is not pinned to a site release.
  if (request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/_a/')) return;
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok && request.url.startsWith(self.location.origin)) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});
