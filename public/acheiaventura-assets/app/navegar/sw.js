const CACHE = 'achei-nav-v4';
const FILES = ['index.html', 'app.js', 'geo.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'vendor/maplibre-gl.js', 'vendor/maplibre-gl.css', 'vendor/pmtiles.js', 'vendor/basemaps.js',
  'sprites/light.json', 'sprites/light.png', 'sprites/light@2x.json', 'sprites/light@2x.png',
  '/acheiaventura-assets/routes/malakoff.gpx', '/acheiaventura-assets/routes/rota-9-colonias.gpx'];
for (const s of ['Regular', 'Medium', 'Italic'])
  for (const r of ['0-255', '256-511', '8192-8447']) FILES.push(`fonts/Noto%20Sans%20${s}/${r}.pbf`);

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => k.startsWith('achei-nav-') && k !== CACHE).map(k => caches.delete(k))))
  .then(() => self.clients.claim())));
/* Responde do aparelho primeiro. Blocos do OpenStreetMap e o arquivo do mapa não passam por aqui. */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || u.pathname.endsWith('.pmtiles')) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
