// Terra Libera: copia locale dell'app, per usarla anche senza rete.
// Questo file si occupa SOLO dei file dell'app elencati in FILE. Tutto il resto dello stesso indirizzo
// (il sito /progetto/, /cose-libere/, i PDF) passa dalla rete, come se questo file non ci fosse.
// A ogni modifica dell'app si cambia VERSIONE: così i telefoni scaricano la copia nuova.
const VERSIONE = 'terralibera-2026-12-22-1';
const FILE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './privacy.html', './diario.html'];
const PERCORSI = FILE.map(f => new URL(f, self.location.href).pathname);
const ULTIMA_DIFETTOSA = 'terralibera-2026-12-14-1';   // fino a questa versione le altre pagine potevano aprirsi come se fossero l'app

function dellApp(indirizzo) {
  const u = new URL(indirizzo);
  return u.origin === self.location.origin && PERCORSI.includes(u.pathname);
}

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE)
    .then(c => c.addAll(FILE.map(f => new Request(f, {cache: 'reload'}))))   // copie fresche, non quelle già in memoria nel browser
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    // Si buttano solo le vecchie copie di Terra Libera: quelle delle altre pagine (per esempio Cose libere) non si toccano.
    const vecchie = (await caches.keys()).filter(k => k.startsWith('terralibera-') && k !== VERSIONE);
    await Promise.all(vecchie.map(k => caches.delete(k)));
    await self.clients.claim();
    // Chi arriva da una versione difettosa può avere davanti l'app al posto della pagina giusta: quella finestra si riapre, una volta sola.
    if (vecchie.some(k => k <= ULTIMA_DIFETTOSA)) {
      const finestre = await self.clients.matchAll({type: 'window'});
      finestre.filter(f => f.navigate && !dellApp(f.url)).forEach(f => { f.navigate(f.url).catch(() => {}); });   // senza aspettare: partirà appena questa versione è attiva
    }
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !dellApp(r.url)) return;   // non è un file dell'app: decide la rete
  const percorso = new URL(r.url).pathname;            // senza il «?…» che aggiunge per esempio Facebook
  e.respondWith(caches.open(VERSIONE).then(async c => {
    const copia = await c.match(percorso);
    const rete = fetch(r).then(res => { if (res && res.ok && res.type === 'basic') c.put(percorso, res.clone()); return res; }).catch(() => copia);
    return copia || rete;
  }));
});
