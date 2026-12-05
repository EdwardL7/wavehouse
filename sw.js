// Keeps the app itself available offline. Songs live in IndexedDB, not here.
// Network first (so updates show up right away), falling back to the saved copy when offline or slow.
const V = 'wavehouse-v8'; // only wavehouse-* caches are ours; the Studio voice keeps its own caches
const SHELL = ['./', './index.html', './manifest.json', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' })))));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('wavehouse-') && k !== V).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(V);
    const key = e.request.mode === 'navigate' ? './index.html' : e.request;
    const net = fetch(e.request, { cache: 'no-cache' }).then((r) => {
      if (r.ok) cache.put(key, r.clone());
      return r;
    });
    net.catch(() => {});
    const timeout = new Promise((res) => setTimeout(res, 3000));
    try {
      const r = await Promise.race([net, timeout]);
      if (r) return r;
    } catch (_) { /* offline */ }
    const hit = await cache.match(key, { ignoreSearch: true });
    return hit || net;
  })());
});
