/* =========================================================
   Ciri dalam talian untuk pesakit:
   1) Statistik penggunaan TANPA NAMA — sekali sehari bagi setiap
      telefon: klinik, kumpulan umur, bahasa, versi & masa pelayan.
      Nama, nama klinik "lain-lain" yang ditaip, MyKad, telefon,
      lokasi atau pengecam peranti TIDAK dihantar. Boleh dimatikan
      di Tetapan → Statistik tanpa nama.
   2) Pengumuman klinik — dibaca sahaja; disimpan untuk luar talian.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var CACHE_KEY = 'sst:ann';
  var FRESH_MS = 5 * 60 * 1000;

  function fs() { return S.fs && S.fs.ready ? S.fs : null; }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function standalone() { try { return !!(window.matchMedia('(display-mode: standalone)').matches || navigator.standalone); } catch (e) { return false; } }
  function ageIds() { return (S.config.ageGroups || []).map(function (a) { return a.id; }); }
  function clinicIds() { return (S.config.clinics || []).map(function (c) { return c.id; }); }

  /* ---------- Statistik tanpa nama ---------- */
  var sending = false;
  function recordVisit() {
    var F = fs(); if (!F || sending) return;
    if (S.store.prefs().stats === false) return;
    var pr = S.store.profile();
    if (!pr || !pr.name || !pr.clinicId) return;
    var st = S.store.state('cloud') || {};
    var day = today();
    if (st.lastVisit === day) return;
    if (navigator.onLine === false) return;
    var c = clinicIds().indexOf(pr.clinicId) > -1 ? pr.clinicId : 'lain';
    var a = ageIds().indexOf(pr.age) > -1 ? pr.age : 'na';
    sending = true;
    F.create('visits', null, { c: c, a: a, l: S.lang() === 'en' ? 'en' : 'bm', s: standalone(), v: String(S.config.version || '') }, ['t'])
      .then(function () { st = S.store.state('cloud') || {}; st.lastVisit = day; S.store.setState('cloud', st); })
      .catch(function () { /* cuba lagi pada pembukaan seterusnya */ })
      .then(function () { sending = false; });
  }

  /* ---------- Pengumuman ---------- */
  function readCache() { try { var c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); return c && Array.isArray(c.items) ? c : null; } catch (e) { return null; } }
  function writeCache(items) { try { localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), items: items })); } catch (e) { } }
  function plain(a) {
    function ts(x) { return x instanceof Date ? x.getTime() : (typeof x === 'number' ? x : null); }
    return {
      id: a._id, title: String(a.title || '').slice(0, 120), body: String(a.body || '').slice(0, 1200),
      clinic: String(a.clinic || 'semua'), level: a.level === 'penting' ? 'penting' : 'info',
      link: /^https:\/\/[^\s<>"']+$/.test(a.link || '') ? a.link : '',
      linkText: String(a.linkText || '').slice(0, 40),
      end: ts(a.end), start: ts(a.start), updated: ts(a.updatedAt) || ts(a.createdAt) || 0
    };
  }
  function visible(list, clinicId) {
    var now = Date.now();
    return (list || []).filter(function (a) {
      if (a.end && a.end < now) return false;
      if (a.start && a.start > now) return false;
      return a.clinic === 'semua' || a.clinic === clinicId;
    }).sort(function (x, y) {
      if (x.level !== y.level) return x.level === 'penting' ? -1 : 1;
      return (y.updated || 0) - (x.updated || 0);
    });
  }
  var loading = null;
  function refresh(force) {
    var F = fs(); if (!F) return Promise.resolve(false);
    var c = readCache();
    if (!force && c && Date.now() - c.at < FRESH_MS) return Promise.resolve(false);
    if (navigator.onLine === false) return Promise.resolve(false);
    if (loading) return loading;
    var before = c ? JSON.stringify(c.items) : '';
    loading = F.query({
      from: [{ collectionId: 'announcements' }],
      where: { fieldFilter: { field: { fieldPath: 'active' }, op: 'EQUAL', value: { booleanValue: true } } },
      limit: 60
    }).then(function (docs) {
      var items = docs.map(plain);
      writeCache(items);
      return JSON.stringify(items) !== before;
    }).catch(function () { return false; }).then(function (changed) { loading = null; return changed; });
    return loading;
  }

  S.cloud = {
    enabled: !!fs(),
    recordVisit: recordVisit,
    refreshAnn: refresh,
    announcements: function (clinicId) { var c = readCache(); return visible(c ? c.items : [], clinicId); },
    clearCache: function () { try { localStorage.removeItem(CACHE_KEY); } catch (e) { } }
  };
})();
