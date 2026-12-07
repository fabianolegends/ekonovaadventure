'use strict';
const $ = id => document.getElementById(id);
const BASE = new URL('.', location.href).href;
const MAP_URL = 'mapas/serra.pmtiles';
const ROUTES = [
  { id: 'nova', name: 'Rota Malakoff', url: '/acheiaventura-assets/routes/malakoff.gpx' },
  { id: 'nove', name: 'Rota 9 Colônias', url: '/acheiaventura-assets/routes/rota-9-colonias.gpx' }
];
const km = m => (m / 1000).toFixed(1).replace('.', ',');
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }
};
const say = t => { $('msg').textContent = t; };

/* ---------- IndexedDB: guarda o arquivo do mapa no aparelho ---------- */
function idb(mode, fn) {
  return new Promise((ok, fail) => {
    const o = indexedDB.open('achei', 1);
    o.onupgradeneeded = () => o.result.createObjectStore('files');
    o.onerror = () => fail(o.error);
    o.onsuccess = () => {
      const tx = o.result.transaction('files', mode), r = fn(tx.objectStore('files'));
      tx.oncomplete = () => { o.result.close(); ok(r.result); };
      tx.onerror = tx.onabort = () => { o.result.close(); fail(tx.error); };
    };
  });
}

/* ---------- Mapa ---------- */
const protocol = new pmtiles.Protocol();
maplibregl.addProtocol('pmtiles', protocol.tile);
const glyphs = BASE + 'fonts/{fontstack}/{range}.pbf';
let hasVector = false, track = null, styleReady = false;

function onlineStyle() {
  return { version: 8, glyphs, sources: { osm: { type: 'raster', tileSize: 256, maxzoom: 19,
    tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'], attribution: '© OpenStreetMap' } },
    layers: [{ id: 'bg', type: 'background', paint: { 'background-color': '#e9e6df' } },
      { id: 'osm', type: 'raster', source: 'osm' }] };
}
function vectorStyle() {
  return { version: 8, glyphs, sprite: BASE + 'sprites/light',
    sources: { protomaps: { type: 'vector', url: 'pmtiles://serra.pmtiles', attribution: '© OpenStreetMap · Protomaps' } },
    layers: basemaps.layers('protomaps', basemaps.namedFlavor('light'), { lang: 'pt' }) };
}
const map = new maplibregl.Map({ container: 'map', style: { version: 8, glyphs, sources: {}, layers: [] },
  center: [-51.07, -29.35], zoom: 11, attributionControl: { compact: true } });

async function loadBasemap() {
  let blob = null;
  try { blob = await idb('readonly', s => s.get('map')); } catch {}
  hasVector = !!blob;
  if (blob) protocol.add(new pmtiles.PMTiles(new pmtiles.FileSource(new File([blob], 'serra.pmtiles'))));
  styleReady = false;
  map.setStyle(blob ? vectorStyle() : onlineStyle(), { diff: false });
  map.once('styledata', () => { styleReady = true; drawTrack(); drawMe(); });
  showNet();
}
function showNet() {
  $('net').textContent = (navigator.onLine ? 'Com sinal' : 'SEM SINAL') + ' · ' + (hasVector ? 'mapa no aparelho' : 'mapa só online');
}
addEventListener('online', showNet);
addEventListener('offline', showNet);

const fc = features => ({ type: 'FeatureCollection', features });
const line = pts => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: pts.map(p => [p.lon, p.lat]) } });
const point = (p, color) => ({ type: 'Feature', properties: { color }, geometry: { type: 'Point', coordinates: [p.lon, p.lat] } });
function setData(id, data, layers) {
  if (!styleReady) return;
  if (map.getSource(id)) return map.getSource(id).setData(data);
  map.addSource(id, { type: 'geojson', data });
  layers.forEach((l, n) => map.addLayer({ id: id + n, source: id, ...l }));
}
function drawTrack() {
  if (!track) return;
  setData('route', fc([line(track.pts)]), [
    { type: 'line', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#fff', 'line-width': 8 } },
    { type: 'line', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#e23b3b', 'line-width': 5 } },
    { type: 'symbol', layout: { 'symbol-placement': 'line', 'symbol-spacing': 90, 'text-field': '›', 'text-font': ['Noto Sans Medium'],
      'text-size': 22, 'text-keep-upright': false, 'text-allow-overlap': true }, paint: { 'text-color': '#fff' } }]);
  setData('ends', fc([point(track.pts[track.pts.length - 1], '#111'), point(track.pts[0], '#1d7a46')]), [
    { type: 'circle', paint: { 'circle-radius': 8, 'circle-color': ['get', 'color'], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } }]);
  setData('rec', fc(rec.length > 1 ? [line(rec)] : []), [{ type: 'line', paint: { 'line-color': '#1769e0', 'line-width': 3 } }]);
}
function drawMe() {
  if (!me) return;
  setData('me', fc([point(me, '#1769e0')]), [
    { type: 'circle', paint: { 'circle-radius': 9, 'circle-color': '#1769e0', 'circle-stroke-color': '#fff', 'circle-stroke-width': 3 } }]);
}

/* ---------- Rotas / GPX ---------- */
function parseGPX(text) {
  const x = new DOMParser().parseFromString(text, 'application/xml');
  let nodes = x.getElementsByTagName('trkpt');
  if (!nodes.length) nodes = x.getElementsByTagName('rtept');
  const pts = [...nodes].map(n => ({ lat: parseFloat(n.getAttribute('lat')), lon: parseFloat(n.getAttribute('lon')),
    ele: parseFloat(n.getElementsByTagName('ele')[0]?.textContent) || 0 }))
    .filter(p => Number.isFinite(p.lat) && Number.isFinite(p.lon));
  if (pts.length < 2) throw new Error('GPX sem trajeto');
  return pts;
}
let routes = [], progress = null, offCount = 0, isOff = false;
function listRoutes() {
  routes = ROUTES.concat(store.get('imported', []));
  $('route').replaceChildren(...routes.map(r => new Option(r.name, r.id)));
}
async function openRoute(id) {
  const r = routes.find(r => r.id === id) || routes[0];
  $('route').value = r.id;
  store.set('route', r.id);
  track = null; progress = null; offCount = 0; isOff = false; hideAlert();
  try {
    let text = r.gpx;
    if (!text) {
      const res = await fetch(r.url);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      text = await res.text();
    }
    track = Geo.buildTrack(parseGPX(text));
  } catch (e) {
    for (const id of ['route', 'ends']) setData(id, fc([]), []);
    drawProfile();
    return say('Não consegui abrir a rota: ' + e.message);
  }
  $('done').textContent = '0,0';
  $('left').textContent = km(track.total);
  $('climb').textContent = Math.round(track.gain);
  drawTrack(); fit(); drawProfile();
  say(`${r.name}: ${km(track.total)} km, +${Math.round(track.gain)} m`);
}
function fit() {
  const b = new maplibregl.LngLatBounds();
  track.pts.forEach(p => b.extend([p.lon, p.lat]));
  map.fitBounds(b, { padding: 40, duration: 0 });
}
function drawProfile() {
  const c = $('profile'), w = c.width = c.clientWidth * devicePixelRatio, h = c.height = c.clientHeight * devicePixelRatio;
  const g = c.getContext('2d');
  if (!track) return;
  const eles = track.pts.map(p => p.ele), min = Math.min(...eles), span = Math.max(...eles) - min || 1;
  const x = d => d / track.total * w, y = e => h - 3 - (e - min) / span * (h - 8);
  g.beginPath(); g.moveTo(0, h);
  track.pts.forEach((p, i) => g.lineTo(x(track.cum[i]), y(p.ele)));
  g.lineTo(w, h); g.fillStyle = '#33476b'; g.fill();
  if (progress != null) { g.fillStyle = '#e23b3b'; g.fillRect(x(progress) - 2, 0, 4, h); }
}
addEventListener('resize', drawProfile);

/* ---------- GPS ---------- */
let watch = null, me = null, follow = true, lock = null, audio = null;
let rec = store.get('rec', []);

function beep() {
  try {
    const o = audio.createOscillator(); o.frequency.value = 880; o.connect(audio.destination);
    o.start(); o.stop(audio.currentTime + .5);
  } catch {}
  navigator.vibrate?.([300, 150, 300]);
}
function showAlert(t, kind, link) {
  const a = $('alert');
  a.textContent = t; a.className = kind || ''; a.hidden = false;
  if (!link) return;
  const l = document.createElement('a');
  l.href = link; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'Como chegar ao início';
  a.append(l);
}
const meters = m => (m < 1000 ? `${Math.round(m)} m` : `${km(m)} km`);
function hideAlert() { $('alert').hidden = true; }

function onFix(pos) {
  const c = pos.coords;
  me = { lat: c.latitude, lon: c.longitude, ele: c.altitude ?? 0, t: pos.timestamp };
  drawMe();
  if (follow) map.easeTo({ center: [me.lon, me.lat], zoom: Math.max(map.getZoom(), 15), duration: 400 });
  if (c.accuracy > 60) return say(`Sinal de GPS fraco (±${Math.round(c.accuracy)} m). Aguarde.`);
  say(`GPS ±${Math.round(c.accuracy)} m`);
  $('speed').textContent = c.speed != null ? Math.round(c.speed * 3.6) : '–';

  const prev = rec[rec.length - 1];
  if (c.accuracy <= 35 && (!prev || Geo.dist(prev, me) >= 5)) {
    rec.push(me);
    if (!store.set('rec', rec)) say('Memória cheia: exporte o GPX agora.');
    if (rec.length > 1) setData('rec', fc([line(rec)]), []);
  }
  if (!track) return;
  const m = Geo.match(track, me, progress);
  const limit = 40 + c.accuracy / 2;
  if (m.off > limit) {
    const side = Geo.direction(me, Geo.pointAt(track, m));
    // Ainda não entrou na rota: orientar, sem alarme.
    if (progress == null) {
      const s = track.pts[0];
      return showAlert(`Você está a ${meters(m.off)} da rota, que fica a ${side}`, 'info',
        `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lon}`);
    }
    offCount++;
    if (offCount >= 3) {
      if (!isOff) beep();
      isOff = true;
      showAlert(`FORA DA ROTA · volte ${meters(m.off)} para ${side}`);
    }
    return;
  }
  offCount = 0;
  isOff = false;
  hideAlert();
  progress = m.along;
  $('done').textContent = km(progress);
  $('left').textContent = km(track.total - progress);
  $('climb').textContent = Math.round(track.gain - Geo.climbDone(track, m));
  if (track.total - progress < 40) {
    showAlert('Você chegou ao fim da rota', 'ok');
    const id = $('route').value;
    // Só conta se a gravação cobre a maior parte da rota.
    const andado = rec.reduce((s, p, i) => (i ? s + Geo.dist(rec[i - 1], p) : 0), 0);
    if (ROUTES.some(r => r.id === id) && andado >= track.total * 0.8) { try { localStorage.setItem('achei.concluida', id); } catch {} }
  }
  drawProfile();
}
const onGpsError = e => say(e.code === 1 ? 'Permita o acesso à localização para navegar.' : 'Sem posição do GPS ainda…');

// No app instalado o GPS continua com a tela apagada; no navegador, só com ela ligada.
const gps = {
  iniciar: (ok, erro) => window.Native ? window.Native.iniciarGps(ok, erro)
    : navigator.geolocation.watchPosition(ok, erro, { enableHighAccuracy: true, maximumAge: 1000, timeout: 20000 }),
  parar: id => window.Native ? window.Native.pararGps() : navigator.geolocation.clearWatch(id)
};
async function keepAwake() {
  if (window.Native) return;
  try { lock = await navigator.wakeLock?.request('screen'); } catch {}
}
document.addEventListener('visibilitychange', () => { if (watch != null && !document.hidden) keepAwake(); });

$('go').onclick = () => {
  if (watch != null) {
    gps.parar(watch); watch = null;
    lock?.release(); lock = null; hideAlert();
    $('go').textContent = 'INICIAR NAVEGAÇÃO';
    return say('Navegação encerrada. Exporte o GPX se quiser guardar o percurso.');
  }
  if (!window.Native && !navigator.geolocation) return say('Este aparelho não oferece localização.');
  if (rec.length && !confirm('Há um percurso gravado. OK continua a mesma gravação; Cancelar começa outra.')) {
    rec = []; store.set('rec', rec); progress = null; drawTrack();
  }
  try { audio = audio || new AudioContext(); audio.resume(); } catch {}
  follow = true;
  watch = gps.iniciar(onFix, onGpsError);
  keepAwake();
  $('go').textContent = 'PARAR';
  say(window.Native ? 'Procurando satélites…' : 'Procurando satélites… mantenha o app aberto e a tela ligada.');
};
map.on('dragstart', () => { follow = false; });
$('center').onclick = () => {
  follow = true;
  if (me) map.easeTo({ center: [me.lon, me.lat], zoom: 15 }); else if (track) fit();
};

/* ---------- Offline, importar, exportar ---------- */
async function saveMap(blob) {
  const head = new TextDecoder().decode(await blob.slice(0, 7).arrayBuffer());
  if (head !== 'PMTiles') throw new Error('o arquivo não é um mapa PMTiles');
  await idb('readwrite', s => s.put(blob, 'map'));
  await navigator.storage?.persist?.();
  await loadBasemap();
}
$('offline').onclick = async () => {
  $('offline').disabled = true;
  try {
    say('Salvando o app e as rotas…');
    if (!('serviceWorker' in navigator)) throw new Error('navegador sem suporte a uso offline');
    await navigator.serviceWorker.ready;
    for (const r of ROUTES) if (!(await caches.match(new URL(r.url, BASE)))) throw new Error('rota não foi salva: ' + r.name);
    const res = await fetch(MAP_URL);
    if (res.status === 404) return say('App e rotas salvos. O mapa de fundo ainda não está publicado no site: sem sinal aparece só o traçado.');
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const size = +res.headers.get('content-length'), reader = res.body.getReader(), parts = [];
    for (let got = 0; ;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value); got += value.length;
      say(`Baixando mapa: ${(got / 1e6).toFixed(1)} MB` + (size ? ` de ${(size / 1e6).toFixed(1)}` : ''));
    }
    await saveMap(new Blob(parts));
    say('Pronto: app, rotas e mapa estão no aparelho.');
  } catch (e) {
    say('Falha ao salvar: ' + e.message);
  } finally {
    $('offline').disabled = false;
  }
};
$('import').onclick = () => $('file').click();
$('file').onchange = async () => {
  const f = $('file').files[0];
  $('file').value = '';
  if (!f) return;
  try {
    if (f.name.toLowerCase().endsWith('.pmtiles')) { await saveMap(f); return say('Mapa guardado no aparelho.'); }
    const gpx = await f.text();
    parseGPX(gpx);
    const item = { id: 'imp-' + Date.now(), name: f.name.replace(/\.gpx$/i, ''), gpx };
    if (!store.set('imported', store.get('imported', []).concat(item))) throw new Error('memória cheia');
    listRoutes(); openRoute(item.id);
  } catch (e) { say('Não consegui importar: ' + e.message); }
};
$('export').onclick = () => {
  if (rec.length < 2) return say('Ainda não há percurso gravado.');
  const body = rec.map(p => `<trkpt lat="${p.lat}" lon="${p.lon}"><ele>${p.ele.toFixed(1)}</ele><time>${new Date(p.t).toISOString()}</time></trkpt>`).join('\n');
  const gpx = (`<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1" creator="Achei Aventura" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Meu percurso</name><trkseg>\n${body}\n</trkseg></trk></gpx>`);
  if (window.Native) return window.Native.compartilhar('meu-percurso.gpx', gpx).catch(e => say('Não consegui exportar: ' + e.message));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([gpx], { type: 'application/gpx+xml' }));
  a.download = 'meu-percurso.gpx';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
$('route').onchange = () => openRoute($('route').value);

// No app instalado o mapa já vem junto: grava no aparelho na primeira abertura.
async function mapaEmbutido() {
  $('offline').hidden = true;
  try {
    if (await idb('readonly', s => s.get('map-versao')) === window.Native.versao) return;
    const res = await fetch(MAP_URL);
    if (!res.ok) return;
    await saveMap(await res.blob());
    await idb('readwrite', s => s.put(window.Native.versao, 'map-versao'));
  } catch (e) { say('Não consegui preparar o mapa: ' + e.message); }
}
if (window.Native) mapaEmbutido();
else if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => say('Uso offline indisponível neste navegador.'));
listRoutes();
loadBasemap();
openRoute(new URLSearchParams(location.search).get('rota') || store.get('route', 'nova'));
