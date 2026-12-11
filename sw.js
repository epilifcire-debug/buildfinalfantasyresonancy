importScripts('version.js');
const CACHE = 'ffr-builds-v' + self.APP_VERSION;
const CORE = ['./', 'index.html', 'styles.css', 'app.js', 'data.js', 'farm.js', 'evol.js', 'version.js', 'manifest.webmanifest', 'offline.html', '404.html',
  'icons/icon-192.png', 'icons/favicon.png', 'img/hero.webp', 'img/hero-sm.webp',
  ...['rain', 'lasswell', 'fina', 'lid', 'nichol', 'jake', 'sakura', 'archwitch'].map(n => `img/${n}.webp`)];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ffr-builds-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skipWaiting') self.skipWaiting(); });

// Conteúdo é estático e público: cache primeiro para o app e fontes; version.js sempre da rede para detectar versão nova.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.pathname.endsWith('/version.js') && url.origin === location.origin) {
    e.respondWith(fetch(req).catch(() => caches.match('version.js')));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match('index.html').then(r => r || caches.match('offline.html'))));
    return;
  }
  const font = url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com';
  if (url.origin !== location.origin && !font) return;
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
