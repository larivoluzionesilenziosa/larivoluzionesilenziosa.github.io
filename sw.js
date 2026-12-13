// Terra Libera: copia locale dell'app, per usarla anche senza rete.
const VERSIONE = 'terralibera-2026-12-13-3';
const FILE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './privacy.html', './diario.html'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSIONE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  if (new URL(r.url).origin !== self.location.origin) return;   // Google Maps e gli altri siti: non si toccano
  e.respondWith(caches.open(VERSIONE).then(async c => {
    const copia = (await c.match(r, {ignoreSearch: true})) || (r.mode === 'navigate' ? await c.match('./index.html') : undefined);
    const rete = fetch(r).then(res => { if (res && res.ok && res.type === 'basic') c.put(r, res.clone()); return res; }).catch(() => copia);
    return copia || rete;
  }));
});
