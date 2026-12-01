/* Service worker: guarda la app en el dispositivo para usarla sin conexión.
   Estrategia: abre al instante desde la copia guardada y, si hay internet,
   la actualiza en segundo plano (la nueva versión se ve al abrir la app otra vez).
   Para publicar una versión nueva, cambia el número de CACHE_VERSION. */
const CACHE_VERSION = 'v2';
const CACHE = 'circulo-quintas-' + CACHE_VERSION;

const ARCHIVOS = [
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-32.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then((cache) => cache.addAll(ARCHIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(
        claves.filter((k) => k.startsWith('circulo-quintas-') && k !== CACHE).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const guardado = await cache.match(req, { ignoreSearch: true });

    const red = fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === 'basic') cache.put(req, res.clone());
        return res;
      })
      .catch(() => null);

    if (guardado) {
      event.waitUntil(red);          // actualiza la copia en segundo plano
      return guardado;
    }
    const res = await red;
    if (res) return res;
    if (req.mode === 'navigate') {
      const inicio = await cache.match('index.html');
      if (inicio) return inicio;
    }
    return Response.error();
  })());
});
