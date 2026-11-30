const CACHE_NAME = 'raamattu-alkutekstit-v14';
const SHELL = ['./','./index.html','./manifest.webmanifest','./header-scenery.jpg','./icon-192.png','./icon-512.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))); self.clients.claim(); });
self.addEventListener('fetch', event => { const url = new URL(event.request.url); if (url.origin === self.location.origin) event.respondWith(caches.match(event.request).then(hit => hit || fetch(event.request))); });
