const publicCachePrefix = 'medivaani-public-shell-';
// Bump this version when any precached shell asset changes.
const publicCacheName = publicCachePrefix + 'v2';
const publicPaths = [
 '/', '/symptom-report.js', '/consultation.js', '/consultation-summary.js', '/doctor-dashboard.js',
 '/prescription-scanner.js', '/medication-reminders.js', '/emergency-phrasebook.js'
];
const publicUrls = publicPaths.map(path => new URL(path, self.location.origin).href);
const publicRequests = new Set(publicUrls);

self.addEventListener('install', event => {
 event.waitUntil((async () => {
   const cache = await caches.open(publicCacheName);
   await cache.addAll(publicUrls.map(url => new Request(url, {cache:'reload'})));
 })());
});

self.addEventListener('activate', event => {
 event.waitUntil((async () => {
   const keys = await caches.keys();
   await Promise.all(keys.filter(key => key.startsWith(publicCachePrefix) && key !== publicCacheName)
     .map(key => caches.delete(key)));
   await self.clients.claim();
 })());
});

self.addEventListener('fetch', event => {
 if (event.request.method !== 'GET') return;
 const url = new URL(event.request.url);
 if (url.origin !== self.location.origin || url.search) return;
 const cacheKey = event.request.mode === 'navigate' && url.pathname === '/index.html'
   ? publicUrls[0] : url.href;
 if (!publicRequests.has(cacheKey)) return;
 event.respondWith((async () => {
   const cached = await caches.match(cacheKey, {cacheName:publicCacheName});
   return cached || fetch(event.request);
 })());
});

self.addEventListener('message', event => {
 if (event.data !== 'medivaani-offline-ready' || !event.ports[0]) return;
 event.waitUntil((async () => {
   try {
     const assets = await Promise.all(publicUrls.map(url => caches.match(url, {cacheName:publicCacheName})));
     event.ports[0].postMessage(assets.every(Boolean));
   } catch { event.ports[0].postMessage(false); }
 })());
});
