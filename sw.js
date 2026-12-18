/* =========================================================
   Service worker — akses luar talian (GitHub Pages / HTTPS)
   Tukar CACHE_VERSION setiap kali anda mengemas kini kandungan
   supaya telefon pengguna memuat turun versi terbaharu.
   ========================================================= */
var CACHE_VERSION = 'sst-v1.7.0-2026-12-18';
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
  './js/fsrest.js',
  './js/cloud.js',
  './js/accessibility.js',
  './js/search.js',
  './js/calculators.js',
  './js/kalkulator.js',
  './js/kalkulator2.js',
  './js/klinikal.js',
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
  './assets/icons/apple-touch-icon.png',
  './assets/photos/doktor-wide-720.webp',
  './assets/photos/doktor-wide-1024.webp',
  './assets/photos/doktor-tall-720.webp',
  './assets/fonts/atkinson-next-400.woff2',
  './assets/fonts/atkinson-next-600.woff2',
  './assets/fonts/atkinson-next-700.woff2',
  './assets/fonts/atkinson-next-800.woff2',
  './assets/3d/ambulance.webp',
  './assets/3d/apple.webp',
  './assets/3d/baby.webp',
  './assets/3d/balloon.webp',
  './assets/3d/barchart.webp',
  './assets/3d/bell.webp',
  './assets/3d/blood.webp',
  './assets/3d/books.webp',
  './assets/3d/brain.webp',
  './assets/3d/bulb.webp',
  './assets/3d/bust.webp',
  './assets/3d/calendar.webp',
  './assets/3d/chart.webp',
  './assets/3d/check.webp',
  './assets/3d/clipboard.webp',
  './assets/3d/detective.webp',
  './assets/3d/doctor.webp',
  './assets/3d/door.webp',
  './assets/3d/droplet.webp',
  './assets/3d/factory.webp',
  './assets/3d/game.webp',
  './assets/3d/gear.webp',
  './assets/3d/hamster.webp',
  './assets/3d/hand.webp',
  './assets/3d/headscarf.webp',
  './assets/3d/heart.webp',
  './assets/3d/hibiscus.webp',
  './assets/3d/hospital.webp',
  './assets/3d/hourglass.webp',
  './assets/3d/joystick.webp',
  './assets/3d/key.webp',
  './assets/3d/link.webp',
  './assets/3d/lockkey.webp',
  './assets/3d/lotus.webp',
  './assets/3d/lungs.webp',
  './assets/3d/medal.webp',
  './assets/3d/megaphone.webp',
  './assets/3d/memo.webp',
  './assets/3d/microbe.webp',
  './assets/3d/mosquito.webp',
  './assets/3d/older.webp',
  './assets/3d/oldman.webp',
  './assets/3d/party.webp',
  './assets/3d/phone.webp',
  './assets/3d/pill.webp',
  './assets/3d/plant.webp',
  './assets/3d/plate.webp',
  './assets/3d/puzzle.webp',
  './assets/3d/relieved.webp',
  './assets/3d/ruler.webp',
  './assets/3d/run.webp',
  './assets/3d/salad.webp',
  './assets/3d/scale.webp',
  './assets/3d/search.webp',
  './assets/3d/seedling.webp',
  './assets/3d/shield.webp',
  './assets/3d/soap.webp',
  './assets/3d/sparkles.webp',
  './assets/3d/star.webp',
  './assets/3d/stethoscope.webp',
  './assets/3d/stopwatch.webp',
  './assets/3d/sun.webp',
  './assets/3d/syringe.webp',
  './assets/3d/thermo.webp',
  './assets/3d/thinking.webp',
  './assets/3d/tooth.webp',
  './assets/3d/trophy.webp',
  './assets/3d/users.webp',
  './assets/3d/watermelon.webp',
  './assets/3d/wave.webp',
  './assets/3d/wheel.webp'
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
