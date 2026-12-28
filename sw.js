// Guarda solo la app (el "envase"). Lo comprado lo guarda la propia página, cifrado, en el depósito "mv-dados".
const V = "mv-app-6688d99284", BASE = ["./", "index.html", "manifest.webmanifest", "icono-192.png", "fuentes/Nunito.woff", "fuentes/Inter.woff"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("mv-app-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || /\/[ad]\/[0-9a-f]{32}$/.test(u.pathname)) return;
  if (r.mode === "navigate") { e.respondWith(fetch(r).then(x => { if (x.ok) { const k = x.clone(); caches.open(V).then(c => c.put("index.html", k)); } return x; }).catch(() => caches.match("index.html"))); return; }
  e.respondWith(caches.match(r).then(h => h || fetch(r)));
});
