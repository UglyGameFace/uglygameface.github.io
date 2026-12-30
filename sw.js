/* Price Drop Quest offline app shell: scoped and versioned to avoid touching other apps. */
const CACHE = 'pdq-retail-app-shell-v15';
const CACHE_PREFIX = 'pdq-retail-app-shell-';
const ASSETS = ['./', './index.html', './pwa.js', './calculator.js', './store-2026.js', './study-arcade.js', './study-arcade.css', './refresh.css', './assessment.css', './photographed-assessment.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'];
// Shell files refresh over the network when online, while remaining available offline.
const SHELL_ASSET_KEYS = new Map(ASSETS.map(asset => {
  const url = new URL(asset, self.registration.scope);
  return [url.pathname, url.href];
}));
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async()=>{
      try {
        const response = await fetch(request);
        if (response.ok) {
          const copy = response.clone();
          event.waitUntil(caches.open(CACHE).then(cache=>cache.put('./index.html',copy)));
        }
        return response;
      } catch (error) {
        return await caches.match('./index.html') || Response.error();
      }
    })());
  } else {
    event.respondWith((async()=>{
      const cacheKey = SHELL_ASSET_KEYS.get(new URL(request.url).pathname);
      if (cacheKey) {
        // Previously, the first cached JS response always won, even after a
        // GitHub/Cloudflare deployment. Prefer current network content instead.
        let response;
        try {
          response = await fetch(request);
        } catch {
          return await caches.match(cacheKey) || Response.error();
        }
        if (response.ok) {
          try {
            await (await caches.open(CACHE)).put(cacheKey, response.clone());
          } catch (error) {
            // Keep serving the fresh response even if storage is unavailable.
          }
        }
        return response;
      }
      const cached = await caches.match(request);
      if (cached) return cached;
      return fetch(request);
    })());
  }
});
