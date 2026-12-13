const CACHE = 'dz-team-shell-v4';
const SHELL = ['/team.css','/team-app.js','/vehicle-admin.js'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
});
self.addEventListener('activate', (event) => {
  // Only remove obsolete versions owned by this service worker. Other
  // storefront caches on the same origin must be left alone.
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys
    .filter((key) => /^dz-team-shell-v\d+$/.test(key) && key !== CACHE)
    .map((key) => caches.delete(key)))));
});
self.addEventListener('fetch', (event) => {
  const u = new URL(event.request.url);
  if (event.request.method !== 'GET' || u.origin !== self.location.origin ||
      u.pathname.startsWith('/api/') || u.search || !SHELL.includes(u.pathname)) return;
  // No private pages, API data, cross-origin resources or arbitrary URLs enter
  // the offline fallback. Only the pre-cached, static app assets are eligible.
  event.respondWith(fetch(event.request).catch(async () =>
    (await (await caches.open(CACHE)).match(event.request)) || Response.error()));
});
