/* =========================================================
   Carian kabur: BM & EN, istilah harian, sinonim, salah ejaan.
   Hasil carian TIDAK membayangkan pengguna menghidap penyakit.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});

  function norm(s) {
    return String(s || '').toLowerCase()
      .normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/[’'`]/g, '').replace(/[^a-z0-9\s-]/g, ' ')
      .replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }
  S.norm = norm;

  // Perkataan umum yang diabaikan
  var STOP = { 'apa': 1, 'apakah': 1, 'itu': 1, 'ini': 1, 'yang': 1, 'dan': 1, 'atau': 1, 'saya': 1, 'sakit': 0, 'penyakit': 1, 'tentang': 1, 'cara': 1, 'bagaimana': 1, 'the': 1, 'of': 1, 'and': 1, 'what': 1, 'is': 1, 'a': 1, 'an': 1, 'my': 1, 'ke': 1, 'di': 1, 'untuk': 1, 'dengan': 1 };

  function lev(a, b) {
    if (a === b) return 0;
    var al = a.length, bl = b.length;
    if (!al) return bl; if (!bl) return al;
    if (Math.abs(al - bl) > 2) return 3;
    var prev = new Array(bl + 1), cur = new Array(bl + 1);
    for (var j = 0; j <= bl; j++) prev[j] = j;
    for (var i = 1; i <= al; i++) {
      cur[0] = i;
      for (var k = 1; k <= bl; k++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(k - 1) ? 0 : 1;
        cur[k] = Math.min(prev[k] + 1, cur[k - 1] + 1, prev[k - 1] + cost);
      }
      var t = prev; prev = cur; cur = t;
    }
    return prev[bl];
  }

  var INDEX = null;
  function build() {
    var D = S.data || {};
    var items = [];
    function add(type, id, title, sub, href, terms, iconName, tone) {
      var all = terms.map(norm).filter(Boolean);
      var words = {};
      all.forEach(function (t) { t.split(' ').forEach(function (w) { if (w.length > 1 && !STOP[w]) words[w] = 1; }); });
      items.push({ type: type, id: id, title: title, sub: sub, href: href, phrases: all, words: Object.keys(words), icon: iconName, tone: tone });
    }
    (D.diseases || []).forEach(function (d) {
      var cat = (D.categories || []).filter(function (c) { return c.id === d.cat; })[0] || {};
      add('topic', d.id, d.name, cat.name, '#/topik/' + d.id,
        [d.name.bm, d.name.en].concat(d.aliases || []), d.icon, cat.tone);
    });
    (D.medications || []).forEach(function (m) {
      add('med', m.id, m.name, { bm: 'Kenali Ubat Anda', en: 'Know Your Medicines' }, '#/ubat/' + m.id,
        [m.name.bm, m.name.en].concat(m.aliases || []), 'pill', 'purple');
    });
    (D.readings || []).forEach(function (r) {
      add('reading', r.id, r.name, { bm: 'Bacaan Kesihatan', en: 'Health Readings' }, '#/bacaan/' + r.id,
        [r.name.bm, r.name.en].concat(r.aliases || []), r.icon, 'blue');
    });
    (D.emergencies || []).forEach(function (e) {
      add('emergency', e.id, e.title, { bm: 'Tanda Bahaya', en: 'Danger Signs' }, '#/kecemasan?buka=' + e.id,
        [e.title.bm, e.title.en].concat(e.aliases || []), e.icon, 'red');
    });
    (D.services || []).forEach(function (s) {
      add('service', s.id, s.name, { bm: 'Perkhidmatan Klinik', en: 'Clinic Services' }, '#/klinik?buka=' + s.id,
        [s.name.bm, s.name.en].concat(s.aliases || []), s.icon, 'teal');
    });
    (S.GAMES || []).forEach(function (g) {
      add('game', g.id, g.title, { bm: 'Permainan', en: 'Game' }, '#/main/' + g.id,
        [g.title.bm, g.title.en].concat(g.aliases || []), g.icon, 'orange');
    });
    ((D.ncdGames && D.ncdGames.games) || []).forEach(function (g) {
      add('game', g.id, g.title, { bm: 'Permainan Unit NCD (pautan luar)', en: 'NCD Unit game (external link)' }, '#/permainan-ncd',
        [g.title.bm, g.title.en, 'unit ncd', 'ncd segamat'].concat(g.aliases || []), 'game', 'green');
    });
    ((S.kalk && S.kalk.tools) || []).forEach(function (k) {
      var pub = !S.kalk.inAud || S.kalk.inAud(k, 'public');
      add('calc', k.id, k.title, pub ? { bm: 'Kalkulator Kesihatan', en: 'Health Calculators' } : { bm: 'Kalkulator Klinikal (petugas kesihatan)', en: 'Clinical Calculators (health workers)' },
        (pub ? '#/kalkulator/' : '#/klinikal/') + k.id,
        [k.title.bm, k.title.en, 'kalkulator', 'calculator', 'kira'].concat(pub ? [] : ['klinikal', 'clinical', 'dos', 'dose']).concat(k.terms || []), k.icon, k.tone);
    });
    INDEX = items;
  }
  S.rebuildSearch = function () { INDEX = null; };

  var TYPE_W = { emergency: 6, topic: 5, calc: 4, reading: 3, med: 3, service: 2, game: 1 };

  S.search = function (q) {
    if (!INDEX) build();
    var nq = norm(q);
    if (!nq) return [];
    var qWords = nq.split(' ').filter(function (w) { return w.length > 1 && !STOP[w]; });
    if (!qWords.length) qWords = nq.split(' ');
    var out = [];
    INDEX.forEach(function (it) {
      var score = 0;
      for (var i = 0; i < it.phrases.length; i++) {
        var p = it.phrases[i];
        if (p === nq) { score = Math.max(score, 100); break; }
        if (p.indexOf(nq) === 0 && nq.length >= 3) score = Math.max(score, 80);
        else if (nq.length >= 3 && p.indexOf(nq) > -1) score = Math.max(score, 65);
        else if (p.length >= 4 && nq.indexOf(p) > -1) score = Math.max(score, 70);
      }
      // padanan perkataan & salah ejaan
      var hits = 0, fuzzy = 0;
      qWords.forEach(function (w) {
        var best = 0;
        for (var j = 0; j < it.words.length; j++) {
          var iw = it.words[j];
          if (iw === w) { best = 2; break; }
          if (w.length >= 4 && iw.indexOf(w) === 0) { best = Math.max(best, 1.6); continue; }
          if (w.length >= 4 && iw.length >= 4) {
            var dist = lev(w, iw);
            var allow = w.length >= 7 ? 2 : 1;
            if (dist <= allow) best = Math.max(best, 1.2);
          }
        }
        if (best >= 1.5) hits += best; else if (best > 0) fuzzy += best;
      });
      var wordScore = ((hits + fuzzy) / (qWords.length * 2)) * 60;
      score = Math.max(score, wordScore);
      if (score >= 32) out.push({ item: it, score: score + (TYPE_W[it.type] || 0) });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 14).map(function (r) { return r.item; });
  };

  S.SEARCH_SUGGESTIONS = ['kencing manis', 'darah tinggi', 'denggi', 'batuk kering', 'semput', 'angin ahmar', 'buah pinggang', 'sakit sendi', 'gigi', 'kemurungan', 'ibu hamil', 'imunisasi'];
})();
