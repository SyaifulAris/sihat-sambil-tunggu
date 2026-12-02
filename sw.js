/* =========================================================
   Service worker — akses luar talian (GitHub Pages / HTTPS)
   Tukar CACHE_VERSION setiap kali anda mengemas kini kandungan
   supaya telefon pengguna memuat turun versi terbaharu.
   ========================================================= */
var CACHE_VERSION = 'sst-v1.3.0-2026-12-02';
var ASSETS = [
  './',
  './index.html',
  './poster.html',
  './manifest.json',
  './css/styles.css',
  './data/config.js',
  './data/references.js',
  './data/diseases.js',
  './data/medications.js',
  './data/readings.js',
  './data/emergency.js',
  './data/services.js',
  './data/health-tips.js',
  './data/questions.js',
  './data/garden.js',
  './data/ncd-games.js',
  './js/i18n.js',
  './js/illustrations.js',
  './js/storage.js',
  './js/accessibility.js',
  './js/search.js',
  './js/calculators.js',
  './js/mini3d.js',
  './js/games.js',
  './js/game-aedes.js',
  './js/game-taman.js',
  './js/app.js',
  './js/poster.js',
  './js/vendor/qrcode.js',
  './assets/images/hero-klinik.svg',
  './assets/images/ambulans.svg',
  './assets/icons/favicon.svg',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_VERSION).then(function (cache) { return cache.addAll(ASSETS); }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k.indexOf('sst-') === 0 && k !== CACHE_VERSION; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Strategi: rangkaian dahulu untuk HTML (kandungan segar), cache dahulu untuk aset statik */
self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE_VERSION).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (r) { return r || caches.match('./index.html'); });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      var network = fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE_VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || network;
    })
  );
});
