// Versión web: copia local para abrir la app sin conexión (en el gimnasio sin señal).
// Primero la red (siempre la versión más nueva); si no hay conexión, la última copia guardada.
// Solo archivos de la propia página: Supabase y demás servicios van directo a la red.
const CACHE = 'pt-web-v1';
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'assets/body.json', 'assets/body-f.json', 'manifest.webmanifest'])).catch(() => {}));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request, u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || /\/(voz|pose)\//.test(u.pathname)) return;   // la voz y el detector se guardan aparte (voice.js, pose.js)
  e.respondWith(fetch(req).then(r => {
    if (r.ok && r.type === 'basic') { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return r;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./') : Response.error()))));
});
