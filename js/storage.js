/* =========================================================
   Storan tempatan (localStorage) — tetapan, kemajuan permainan
   dan profil ringkas (nama panggilan, klinik dikunjungi dan
   kumpulan umur) yang dimasukkan sendiri oleh pesakit.
   Nama kekal DALAM TELEFON sahaja. Hanya statistik tanpa nama
   (klinik, kumpulan umur, bahasa) dihantar — lihat js/cloud.js —
   dan pesakit boleh mematikannya di Tetapan.
   Tiada nombor MyKad, telefon atau bacaan klinikal disimpan.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var KEY = 'sst:v1';

  function blank() {
    return {
      v: 1,
      prefs: { font: 'normal', contrast: false, motion: false, lang: 'bm', sound: false, stats: true },
      topics: {},        // id topik -> true
      topicQuiz: {},     // id topik -> true (kuiz topik selesai)
      quizzes: 0,        // bilangan kuiz/permainan selesai
      correct: 0,        // jawapan betul keseluruhan
      points: 0,
      games: {},         // id -> { plays, best, completed }
      badges: {},        // id -> tarikh (YYYY-MM-DD)
      seenQ: [],         // id soalan terkini (elak ulangan)
      profile: null,     // { name, clinicId, clinicName, age, since } — nama hanya dalam peranti
      aedes: null,       // { stars: {1..4}, best } — kemajuan peringkat Pemburu Aedes
      garden: null       // { cur, grown[], medals{}, acts{} } — Taman Minda Hijau
    };
  }

  var memory = null;
  var canStore = (function () {
    try { var k = '__sst_test'; localStorage.setItem(k, '1'); localStorage.removeItem(k); return true; }
    catch (e) { return false; }
  })();

  function load() {
    if (memory) return memory;
    var d = blank();
    if (canStore) {
      try {
        var raw = localStorage.getItem(KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.v === 1) {
            d = Object.assign(blank(), parsed);
            d.prefs = Object.assign(blank().prefs, parsed.prefs || {});
          }
        }
      } catch (e) { /* data rosak: guna lalai */ }
    }
    memory = d;
    return d;
  }
  function save() {
    if (!canStore || !memory) return;
    try { localStorage.setItem(KEY, JSON.stringify(memory)); } catch (e) { /* storan penuh/dihalang */ }
  }

  var store = {
    canStore: canStore,
    data: load,
    save: save,
    prefs: function () { return load().prefs; },
    setPref: function (k, v) { load().prefs[k] = v; save(); },
    addPoints: function (n) { var d = load(); d.points += Math.max(0, n | 0); save(); },
    markTopic: function (id) {
      var d = load();
      if (!d.topics[id]) { d.topics[id] = true; d.points += 5; save(); return true; }
      return false;
    },
    markTopicQuiz: function (id, correct) {
      var d = load();
      d.correct += correct; d.points += correct * 10;
      if (!d.topicQuiz[id]) { d.topicQuiz[id] = true; d.quizzes += 1; }
      save();
    },
    recordGame: function (id, score, completed, correctCount) {
      var d = load();
      var g = d.games[id] || { plays: 0, best: 0, completed: false };
      g.plays += 1;
      if (score > g.best) g.best = score;
      if (completed) g.completed = true;
      d.games[id] = g;
      d.quizzes += 1;
      d.correct += correctCount || 0;
      d.points += (correctCount || 0) * 10 + (completed ? 20 : 5);
      save();
      return g;
    },
    /* Keadaan permainan (tiada maklumat peribadi) */
    state: function (k) { return load()[k] || null; },
    setState: function (k, val) { load()[k] = val; save(); },
    profile: function () { return load().profile; },
    setProfile: function (p) {
      var d = load();
      var today = new Date();
      d.profile = {
        name: String(p.name || '').slice(0, 40),
        clinicId: String(p.clinicId || '').slice(0, 60),
        clinicName: String(p.clinicName || '').slice(0, 80),
        age: String(p.age || (d.profile && d.profile.age) || '').slice(0, 8),
        since: (d.profile && d.profile.since) || (today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0'))
      };
      save();
      return d.profile;
    },
    rememberQuestions: function (ids) {
      var d = load();
      d.seenQ = d.seenQ.concat(ids).slice(-120);
      save();
    },
    reset: function () {
      memory = blank();
      if (canStore) { try { localStorage.removeItem(KEY); } catch (e) { } }
      try { if (window.caches && window.caches.keys) { /* cache aplikasi dikekalkan untuk luar talian */ } } catch (e) { }
    }
  };
  S.store = store;
  S.prefs = load().prefs;

  /* ---------- Lencana ---------- */
  S.BADGES = [
    { id: 'rakan-sihat', icon: 'heart', tone: 'teal', name: { bm: 'Rakan Sihat', en: 'Health Buddy' }, desc: { bm: 'Terokai topik kesihatan pertama anda', en: 'Explore your first health topic' }, test: function (d) { return Object.keys(d.topics).length >= 1; } },
    { id: 'juara-denggi', icon: 'mosquito', tone: 'green', name: { bm: 'Juara Cegah Denggi', en: 'Dengue Prevention Champion' }, desc: { bm: 'Lengkapkan keempat-empat peringkat Pemburu Aedes', en: 'Complete all four stages of Aedes Hunter' }, test: function (d) { return !!(d.aedes && d.aedes.stars && d.aedes.stars[4]) || g(d, 'aedes').completed; } },
    { id: 'bijak-diabetes', icon: 'drop', tone: 'blue', name: { bm: 'Bijak Diabetes', en: 'Diabetes Smart' }, desc: { bm: 'Baca topik Kencing Manis dan jawab kuiznya', en: 'Read the Diabetes topic and answer its quiz' }, test: function (d) { return !!(d.topics.diabetes && d.topicQuiz.diabetes); } },
    { id: 'wira-jantung', icon: 'pulse', tone: 'red', name: { bm: 'Wira Jantung', en: 'Heart Hero' }, desc: { bm: 'Lengkapkan permainan Kenali Tanda Strok', en: 'Complete the Stroke Signs game' }, test: function (d) { return g(d, 'strok').completed; } },
    { id: 'pakar-pinggan', icon: 'plate', tone: 'orange', name: { bm: 'Pakar Pinggan Sihat', en: 'Healthy Plate Expert' }, desc: { bm: 'Lengkapkan Jom Bina Pinggan Sihat', en: 'Complete Build a Healthy Plate' }, test: function (d) { return g(d, 'pinggan').completed; } },
    { id: 'wira-kebersihan', icon: 'hand', tone: 'blue', name: { bm: 'Wira Kebersihan', en: 'Hygiene Hero' }, desc: { bm: 'Susun langkah cuci tangan dengan betul', en: 'Order the handwashing steps correctly' }, test: function (d) { return g(d, 'cucitangan').completed; } },
    { id: 'pencinta-kesihatan', icon: 'star', tone: 'yellow', name: { bm: 'Pencinta Kesihatan', en: 'Health Lover' }, desc: { bm: 'Terokai 10 topik kesihatan', en: 'Explore 10 health topics' }, test: function (d) { return Object.keys(d.topics).length >= 10; } },
    { id: 'pemecah-mitos', icon: 'check', tone: 'purple', name: { bm: 'Pemecah Mitos', en: 'Myth Buster' }, desc: { bm: 'Dapat sekurang-kurangnya 8/10 dalam Mitos atau Fakta', en: 'Score at least 8/10 in Myth or Fact' }, test: function (d) { return g(d, 'mitos').best >= 8; } },
    { id: 'detektif', icon: 'detective', tone: 'teal', name: { bm: 'Detektif Kesihatan', en: 'Health Detective' }, desc: { bm: 'Selesaikan satu pusingan Detektif Kesihatan', en: 'Finish a round of Health Detective' }, test: function (d) { return g(d, 'detektif').completed; } },
    { id: 'tangan-hijau', icon: 'flower', tone: 'green', name: { bm: 'Tangan Hijau', en: 'Green Thumb' }, desc: { bm: 'Tumbuhkan bunga atau buah dalam Taman Minda Hijau', en: 'Grow a flower or fruit in the Green Mind Garden' }, test: function (d) { return !!(d.garden && d.garden.grown && d.garden.grown.length); } },
    { id: 'minda-tenang', icon: 'heart', tone: 'purple', name: { bm: 'Minda Tenang', en: 'Calm Mind' }, desc: { bm: 'Cuba kelima-lima aktiviti kesejahteraan dalam Taman Minda Hijau', en: 'Try all five wellbeing activities in the Green Mind Garden' }, test: function (d) { return !!(d.garden && d.garden.acts && Object.keys(d.garden.acts).length >= 5); } },
    { id: 'peneroka', icon: 'trophy', tone: 'orange', name: { bm: 'Peneroka Permainan', en: 'Game Explorer' }, desc: { bm: 'Cuba 10 permainan berbeza', en: 'Try 10 different games' }, test: function (d) { return Object.keys(d.games).filter(function (k) { return d.games[k].plays > 0; }).length >= 10; } }
  ];
  function g(d, id) { return d.games[id] || { plays: 0, best: 0, completed: false }; }

  /* Semak lencana baharu; kembalikan senarai lencana yang baru diperoleh */
  S.checkBadges = function () {
    var d = load(); var fresh = [];
    var today = new Date(); var stamp = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
    S.BADGES.forEach(function (b) {
      if (!d.badges[b.id] && b.test(d)) { d.badges[b.id] = stamp; fresh.push(b); }
    });
    if (fresh.length) save();
    return fresh;
  };
})();
