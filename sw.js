const CACHE = 'openping-v118-pwa-39';
const ASSETS = ['./', './index.html', './manifest.json', './legal.html', './offline.html'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  let reqUrl;
  try { reqUrl = new URL(e.request.url); } catch { return; }
  // Only this site's own static files are handled; anything else (other hosts, the API, odd schemes,
  // URLs carrying credentials) goes straight to the browser untouched, so the worker can't be used to reach them.
  if (reqUrl.origin !== self.location.origin || reqUrl.pathname.includes('/api/')) return;
  if (!/^https?:$/.test(reqUrl.protocol) || reqUrl.username || reqUrl.password) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res && res.ok && !reqUrl.search && !e.request.headers.has('Authorization') && !reqUrl.pathname.endsWith('/creator.html')) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {});
      }
      return res;
    }).catch(() =>
      caches.match(e.request).then((hit) => {
        if (hit) return hit;
        if (e.request.mode === 'navigate') return caches.match('./offline.html');
        return new Response('', { status: 503, statusText: 'Offline' });
      })
    )
  );
});
