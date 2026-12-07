const CACHE = 'achei-app-v1';
const A = '/acheiaventura-assets/';
const ESSENCIAIS = ['index.html', 'app.bundle.js', 'manifest.webmanifest', A + 'style.css'];
const IMAGENS = ['achei-aventura-logo.png', 'malakoff/capa.webp', 'malakoff/araucarias.jpeg', 'malakoff/paredao.jpg', 'malakoff/vista.jpg',
  'nove-colonias/linha-imperial.jpg', 'nove-colonias/casa.jpg', 'nove-colonias/vinhedo.jpg'].map(f => A + f);
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE)
  .then(c => c.addAll(ESSENCIAIS).then(() => Promise.allSettled(IMAGENS.map(u => c.add(u))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('achei-app-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || u.pathname.endsWith('.pmtiles')) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
