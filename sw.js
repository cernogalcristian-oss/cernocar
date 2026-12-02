// Cernocar: tiene una copia dell'app per aprirla anche senza rete; i dati arrivano sempre da Google.
// Prende sempre la versione piu' nuova dal sito (senza usare copie vecchie del browser).
const C = "cernocar-v3";
self.addEventListener("install", e => { e.waitUntil(caches.open(C).then(c => c.addAll(["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./apple-touch-icon.png"]))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  const fresca = r.mode === "navigate" || /\/$|\.html$/.test(new URL(r.url).pathname) ? fetch(r, {cache: "no-store"}) : fetch(r);
  e.respondWith(fresca.then(res => { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); return res; })
    .catch(() => caches.match(r).then(m => m || caches.match("./index.html"))));
});
