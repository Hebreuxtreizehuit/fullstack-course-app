// sw.js
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('course-cache').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/css/styles.css',
        '/js/app.js',
        '/js/sw.js',
        '/assets/icons/icon-192.png',
        '/assets/icons/icon-512.png',
      ]);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});