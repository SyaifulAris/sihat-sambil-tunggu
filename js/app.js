/* =========================================================
   SAYA SIHAT — aplikasi utama (penghala & paparan)
   HTML5 + CSS3 + JavaScript biasa. Tiada pelayan, tiada API.
   Reka bentuk oleh Dr Syaiful Aris (PKD Segamat)
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var D = (S.data = S.data || {});

  /* ---------- Utiliti selamat ---------- */
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  S.esc = esc;
  var t = function (k) { return S.t(k); };
  var L = function (o) { return S.L(o); };
  var icon = function (n, x) { return S.icon(n, x); };
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function list(arr) { arr = L(arr); if (!arr || !arr.length) return ''; return '<ul>' + arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function para(x) { x = L(x); if (!x) return ''; return Array.isArray(x) ? list(x) : '<p>' + esc(x) + '</p>'; }
  function byId(arr, id) { for (var i = 0; i < (arr || []).length; i++) if (arr[i].id === id) return arr[i]; return null; }
  S.byId = byId;

  /* ---------- Profil pelawat (disimpan dalam peranti sahaja) ---------- */
  var qrClinic = null;   // klinik daripada kod QR khusus (?klinik=id)
  function clinicById(id) { return id ? byId(S.config.clinics || [], id) : null; }
  function profile() { var p = S.store.profile(); return p && p.name ? p : null; }
  function currentClinic() {
    var p = profile();
    if (p) { var c = clinicById(p.clinicId); if (c) return c; if (p.clinicName) return { id: 'lain', name: p.clinicName }; }
    return clinicById(qrClinic);
  }
  S.currentClinic = currentClinic;
  var OPEN_PATHS = /^\/(mula|kecemasan|tentang|rujukan|tetapan|pasang|klinikal)(\/|$)/;
  function needsAge() { var p = profile(); return !!(p && (S.config.ageGroups || []).length && !p.age); }
  function needsStart(path) { return S.config.askVisitorName !== false && (!profile() || needsAge()) && !OPEN_PATHS.test(path); }
  function ageLabel(id) { var g = byId(S.config.ageGroups || [], id); return g ? L(g) : ''; }
  var HAS_LETTER = (function () { try { return new RegExp('\\p{L}', 'u'); } catch (e) { return /[A-Za-z\u00C0-\u024F\u0600-\u06FF\u0B80-\u0BFF\u4E00-\u9FFF]/; } })();
  function cleanText(x) { return String(x || '').replace(/[\u0000-\u001F\u007F<>]/g, '').replace(/\s+/g, ' ').trim(); }
  function looksLikeNumber(x) { return /\d{4,}/.test(String(x).replace(/[\s\-.]/g, '')); }

  /* ---------- Pasang di telefon (Aplikasi Web Progresif) ---------- */
  var installEvt = null;   // acara beforeinstallprompt (Android/Chrome)
  function isStandalone() {
    try { return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true; } catch (e) { return false; }
  }
  function platform() {
    var ua = navigator.userAgent || '';
    if (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return 'other';
  }
  function inAppBrowser() { return /FBAN|FBAV|Instagram|WhatsApp|Messenger|TikTok|Line\/|; wv\)/i.test(navigator.userAgent || ''); }

  var view, toastTimer;

  S.toast = function (msg) {
    var old = $('.toast'); if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast'; el.setAttribute('role', 'status'); el.textContent = msg;
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, 3800);
  };

  /* ---------- Komponen ---------- */
  function draftChip() {
    return '<span class="chip chip--draft">' + icon('info') + esc(t('draftChip')) + '</span>';
  }
  function ttsBar() {
    return '<div class="tts-bar" data-tts-skip><button type="button" class="btn btn--ghost" data-action="tts" aria-pressed="false">' + esc(t('readToMe')) + '</button><span class="tts-status" aria-live="polite"></span></div>';
  }
  function backLink(href) { return '<a class="back-link" href="' + href + '">' + icon('arrowLeft') + esc(t('back')) + '</a>'; }
  function pageHead(title, sub, art, extraClass) {
    return '<header class="page-head ' + (extraClass || '') + '"><div class="page-head__text"><h1>' + esc(title) + '</h1>' + (sub ? '<p>' + esc(sub) + '</p>' : '') + '</div>' +
      (art ? '<div class="page-head__art" aria-hidden="true">' + art + '</div>' : '') + '</header>';
  }
  function listLink(href, title, sub, iconName, tone, after) {
    return '<li><a class="list-link" href="' + href + '"><span class="list-link__icon tone-' + (tone || 'teal') + '">' + icon(iconName) + '</span>' +
      '<span class="list-link__text"><span class="list-link__title">' + esc(title) + '</span>' + (sub ? '<span class="list-link__sub">' + esc(sub) + '</span>' : '') + (after || '') + '</span>' +
      icon('chev', 'class="chev"') + '</a></li>';
  }
  function refBlock(ids) {
    var refs = (ids || []).map(function (id) { return byId(D.references, id); }).filter(Boolean);
    if (!refs.length) return '<p class="muted">' + esc(L({ bm: 'Rujukan akan ditambah semasa semakan klinikal.', en: 'References will be added during clinical review.' })) + '</p>';
    return '<ul class="ref-list">' + refs.map(function (r) {
      return '<li><span class="ref-title">' + esc(L(r.title)) + '</span><span class="muted">' + esc(r.org) + (r.year ? ' · ' + esc(r.year) : '') + '</span>' +
        (r.url ? '<br><a class="ref-url" href="' + esc(r.url) + '" target="_blank" rel="noopener noreferrer">' + esc(r.url) + '</a>' : '') +
        '<span class="ref-meta">' + (r.verified ? '<span class="chip chip--ok">' + icon('check') + esc(t('urlVerified')) + '</span>' : '<span class="chip chip--draft">' + icon('info') + esc(t('urlUnverified')) + '</span>') + '</span></li>';
    }).join('') + '</ul>';
  }
  function reviewMeta(item) {
    var reviewed = item && item.reviewedDate;
    return '<p class="small" style="margin-top:.6rem"><strong>' + esc(t('reviewStatus')) + ':</strong> ' +
      (reviewed ? esc(L({ bm: 'Disemak', en: 'Reviewed' })) + ' (' + esc(item.reviewedBy || '') + ')' : esc(t('draftChip'))) +
      '<br><strong>' + esc(t('reviewDate')) + ':</strong> ' + (reviewed ? esc(item.reviewedDate) : esc(t('notReviewed'))) + '</p>';
  }

  var UI = { pageHead: pageHead, backLink: backLink, listLink: listLink, refBlock: refBlock, list: list, para: para };
  S.ui = UI;

  function shuffleIdx(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
  /* Kuiz pendek (topik/ubat) */
  function quizHtml(qs, key) {
    return '<div class="quiz" data-quiz="' + esc(key) + '" data-tts-skip>' + qs.map(function (q, qi) {
      return '<div class="quiz-q" data-qi="' + qi + '"><p class="quiz-q__text">' + (qi + 1) + '. ' + esc(q.q) + '</p><div class="options">' +
        shuffleIdx(q.o.length).map(function (oi, pos) {
          return '<button type="button" class="opt" data-action="quiz" data-qi="' + qi + '" data-oi="' + oi + '"><span class="opt__key">' + 'ABCD'[pos] + '</span><span>' + esc(q.o[oi]) + '</span><span class="opt__mark"></span></button>';
        }).join('') + '</div><div class="fb" aria-live="polite"></div></div>';
    }).join('') + '<div class="quiz-sum" aria-live="polite"></div></div>';
  }
  function markOpt(btn, ok) {
    btn.classList.add(ok ? 'is-correct' : 'is-wrong');
    $('.opt__mark', btn).innerHTML = icon(ok ? 'check' : 'x') + esc(ok ? L({ bm: 'Betul', en: 'Correct' }) : L({ bm: 'Kurang tepat', en: 'Not quite' }));
  }
  S.markOpt = markOpt;
  function feedback(ok, text, answer) {
    return '<div class="feedback ' + (ok ? 'feedback--ok' : 'feedback--no') + '"><strong>' + icon(ok ? 'check' : 'info') + esc(ok ? t('correct') : t('notQuite') + ' ' + (answer || '')) + '</strong>' + esc(text || '') + '</div>';
  }
  S.feedback = feedback;
  function badgeHtml(list) {
    return list.map(function (b) {
      return '<div class="badge-earned" role="status">' + S.medal(b.icon, b.tone) + '<div><strong>' + esc(t('badgeEarned')) + '</strong><br><b>' + esc(L(b.name)) + '</b><br><span class="small">' + esc(L(b.desc)) + '</span></div></div>';
    }).join('');
  }
  S.badgeHtml = badgeHtml;

  /* ---------- Data bantuan ---------- */
  function cat(id) { return byId(D.categories, id) || { name: { bm: '', en: '' }, tone: 'teal', icon: 'book' }; }
  function dayIndex(n) {
    var now = new Date();
    var days = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 86400000);
    return n ? days % n : 0;
  }
  var GAME3D = { mitos: 'check', pinggan: 'plate', aedes: 'mosquito', taman: 'hibiscus', strok: 'brain', padankan: 'puzzle', cucitangan: 'soap', pilihmakanan: 'salad', roda: 'wheel', kuiz60: 'stopwatch', detektif: 'detective' };
  var NCD3D = { 'ncd-kenali': 'run', 'ncd-cari-kata': 'search', 'ncd-diabetes': 'balloon', 'ncd-darah-tinggi': 'hamster', 'ncd-teka': 'watermelon', 'ncd-stres': 'lotus', 'ncd-escape': 'lockkey', 'ncd-lari-bob': 'joystick' };
  function todayTip() { var tips = D.tips || []; return tips[dayIndex(tips.length)] || null; }

  /* =========================================================
     PAPARAN
     ========================================================= */
  var R = {};

  /* ---------- Laman utama ---------- */
  /* Gambar doktor berhijab & jururawat (janaan AI, Google Gemini) — laman utama & skrin mula */
  function heroPhoto(note) {
    return '<figure class="hero-photo">' +
      '<picture><source media="(min-width: 860px)" srcset="assets/photos/doktor-tall-720.webp">' +
      '<img src="assets/photos/doktor-wide-720.webp" srcset="assets/photos/doktor-wide-720.webp 720w, assets/photos/doktor-wide-1024.webp 1024w" sizes="(min-width: 860px) 420px, 100vw" width="1024" height="683" alt="' +
      esc(L({ bm: 'Gambar janaan AI: doktor wanita berhijab dan jururawat di klinik kesihatan', en: 'AI-generated picture: a woman doctor in hijab and a nurse at a health clinic' })) + '" decoding="async" fetchpriority="high"></picture>' +
      (note ? '<figcaption class="hero-photo__note"><span class="hero-photo__dot" aria-hidden="true"></span>' + esc(note) + '</figcaption>' : '') +
      '</figure>';
  }
  function todayLabel() {
    try { return new Date().toLocaleDateString(S.lang() === 'en' ? 'en-GB' : 'ms-MY', { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { return ''; }
  }

  R.home = function () {
    var pr = profile();
    var cc = currentClinic() || (S.config.clinic.name ? { name: S.config.clinic.name } : null);
    var d = S.store.data();
    var tip = todayTip();
    var mods = [
      ['#/cari', 'search', 'teal', 'mod_cari'],
      ['#/belajar', 'book', 'blue', 'mod_belajar'],
      ['#/bacaan', 'pulse', 'red', 'mod_bacaan'],
      ['#/ubat', 'pill', 'purple', 'mod_ubat'],
      ['#/main', 'game', 'orange', 'mod_main'],
      ['#/mitos', 'check', 'green', 'mod_mitos'],
      ['#/klinik', 'clinic', 'teal', 'mod_klinik'],
      ['#/pencapaian', 'award', 'yellow', 'myProgress']
    ];
    var html = '<div class="page home">' +
      '<section class="hero-pro" aria-labelledby="welcome-h">' +
      heroPhoto(L({ bm: 'Rasa tidak sihat? Maklumkan petugas di kaunter.', en: 'Feeling unwell? Tell the staff at the counter.' })) +
      '<div class="hero-pro__body" id="readable">' +
      '<p class="hero-pro__meta" data-tts-skip>' + (cc ? '<span class="hero-pro__clinic">' + icon('clinic') + esc(cc.name) + '</span>' : '') + '<span class="hero-pro__date">' + esc(todayLabel()) + '</span></p>' +
      '<h1 id="welcome-h">' + esc(pr ? L({ bm: 'Selamat datang, ' + pr.name, en: 'Welcome, ' + pr.name }) : t('welcomeTitle')) + '</h1>' +
      '<p class="hero-pro__lead">' + esc(L({ bm: 'Sementara menunggu giliran, ketahui cara menjaga kesihatan anda dan keluarga — ringkas, tepat dan mudah difahami.', en: 'While you wait for your turn, learn how to look after your health and your family’s — short, accurate and easy to follow.' })) + '</p>' +
      '<div class="btn-row hero-pro__cta" data-tts-skip><a class="btn btn--lg" href="#/belajar">' + icon('book') + esc(L({ bm: 'Mula belajar', en: 'Start learning' })) + '</a>' +
      '<button type="button" class="btn btn--ghost btn--lg" data-action="tts" aria-pressed="false">' + esc(t('readToMe')) + '</button></div>' +
      '<span class="tts-status sr-only" aria-live="polite"></span>' +
      (pr ? '<p class="hero-pro__change" data-tts-skip><a href="#/mula">' + icon('edit') + esc(L({ bm: 'Bukan ' + pr.name + '? Tukar nama atau klinik', en: 'Not ' + pr.name + '? Change name or clinic' })) + '</a></p>' : '') +
      '</div></section>' +
      annHome() +
      searchForm('') +
      '<div class="section-title section-title--pro"><h2>' + esc(t('whatToDo')) + '</h2></div>' +
      '<a class="calc-feature" href="#/kalkulator"><span class="mi mi--teal" aria-hidden="true">' + icon('calc') + '</span><span class="calc-feature__text"><span class="calc-feature__title">' + esc(L({ bm: 'Kalkulator Kesihatan', en: 'Health Calculators' })) + '</span><span class="calc-feature__desc">' + esc(L({ bm: 'BMI, kehamilan, tekanan darah, gula, risiko jantung, asma, kemurungan, denggi, kuning bayi dan banyak lagi', en: 'BMI, pregnancy, blood pressure, sugar, heart risk, asthma, depression, dengue, newborn jaundice and more' })) + '</span></span>' + icon('chev', 'class="chev"') + '</a>' +
      '<p class="k-hcwlink k-hcwlink--home"><a href="#/klinikal">' + icon('medkit') + esc(L({ bm: 'Untuk petugas kesihatan: Kalkulator Klinikal', en: 'For health workers: Clinical Calculators' })) + icon('chev', 'class="chev"') + '</a></p>' +
      '<nav aria-label="' + esc(t('whatToDo')) + '"><div class="module-grid module-grid--pro">' + mods.map(function (m) {
        return '<a class="module-card module-card--pro" href="' + m[0] + '"><span class="mi mi--' + m[2] + '" aria-hidden="true">' + icon(m[1]) + '</span>' +
          '<span class="module-card__title">' + esc(t(m[3])) + '</span><span class="module-card__desc">' + esc(t(m[3] === 'myProgress' ? 'badges' : m[3] + '_d')) + '</span>' + icon('chev', 'class="module-card__chev"') + '</a>';
      }).join('') + '</div></nav>' +
      installCard() +
      '<a class="emergency-banner emergency-banner--pro" href="#/kecemasan"><span class="emergency-banner__icon">' + icon('siren') + '</span><span><strong>' + esc(t('mod_kecemasan')) + '</strong><span>' + esc(t('mod_kecemasan_d')) + '</span></span>' + icon('chev', 'class="chev"') + '</a>' +
      (tip ? '<section class="tip-card tip-card--pro" aria-labelledby="tip-h"><span class="tip-card__icon">' + icon('bulb') + '</span><div><h2 id="tip-h">' + esc(t('tipToday')) + '</h2><p>' + esc(L(tip.text)) + '</p>' +
        '<div class="row"><span class="chip">' + esc(L(tipCat(tip.cat).name)) + '</span><a href="#/tip">' + esc(t('moreTips')) + '</a></div></div></section>' : '') +
      '<a class="card progress-mini" href="#/pencapaian" aria-label="' + esc(t('myProgress')) + '">' +
      '<span class="progress-mini__stat"><b>' + d.points + '</b><span>' + esc(t('points')) + '</span></span>' +
      '<span class="progress-mini__stat"><b>' + Object.keys(d.topics).length + '</b><span>' + esc(t('topicsExplored')) + '</span></span>' +
      '<span class="progress-mini__stat"><b>' + Object.keys(d.badges).length + '</b><span>' + esc(t('badges')) + '</span></span></a>' +
      '</div>';
    return { html: html, title: '' };
  };

  /* ---------- Pengumuman klinik ---------- */
  function annClinicId() { var p = profile(); return p ? p.clinicId : ''; }
  function fmtDate(ms) { try { return new Date(ms).toLocaleDateString(S.lang() === 'en' ? 'en-GB' : 'ms-MY', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } }
  function annItem(a, hl) {
    hl = hl || 'h3';
    var cl = a.clinic === 'semua' ? L({ bm: 'Semua klinik', en: 'All clinics' }) : ((clinicById(a.clinic) || {}).name || '');
    return '<li class="ann-item' + (a.level === 'penting' ? ' ann-item--penting' : '') + '">' +
      (a.level === 'penting' ? '<span class="ann-item__tag">' + icon('info', 'width="16" height="16"') + esc(L({ bm: 'Penting', en: 'Important' })) + '</span>' : '') +
      '<' + hl + ' class="ann-item__t">' + esc(a.title) + '</' + hl + '>' + (a.body ? '<p>' + esc(a.body) + '</p>' : '') +
      '<p class="ann-item__meta">' + esc(cl) + (a.updated ? ' · ' + esc(fmtDate(a.updated)) : '') + (a.end ? ' · ' + esc(L({ bm: 'Sehingga ', en: 'Until ' }) + fmtDate(a.end)) : '') + '</p>' +
      (a.link ? '<a class="btn btn--ghost btn--sm" href="' + esc(a.link) + '" target="_blank" rel="noopener noreferrer">' + icon('external') + esc(a.linkText || L({ bm: 'Maklumat lanjut', en: 'More information' })) + '</a>' : '') + '</li>';
  }
  function annHome() {
    if (!S.cloud || !S.cloud.enabled) return '<div id="ann-slot"></div>';
    var list = S.cloud.announcements(annClinicId());
    if (!list.length) return '<div id="ann-slot"></div>';
    return '<div id="ann-slot"><section class="ann" aria-labelledby="ann-h"><div class="ann__head">' + S.img3d('megaphone', 48) +
      '<h2 id="ann-h">' + esc(L({ bm: 'Pengumuman klinik', en: 'Clinic announcements' })) + '</h2>' +
      (list.length > 2 ? '<a href="#/pengumuman">' + esc(L({ bm: 'Lihat semua (' + list.length + ')', en: 'See all (' + list.length + ')' })) + '</a>' : '') + '</div>' +
      '<ul class="ann-list">' + list.slice(0, 2).map(annItem).join('') + '</ul></section></div>';
  }
  R.announcements = function () {
    var list = S.cloud && S.cloud.enabled ? S.cloud.announcements(annClinicId()) : [];
    var html = '<div class="page">' + backLink('#/') +
      pageHead(L({ bm: 'Pengumuman klinik', en: 'Clinic announcements' }), L({ bm: 'Makluman terkini daripada klinik anda dan PKD.', en: 'Latest notices from your clinic and the district health office.' }), S.spot('megaphone', 'orange')) +
      '<div id="ann-page">' + (list.length ? '<ul class="ann-list">' + list.map(function (a) { return annItem(a, 'h2'); }).join('') + '</ul>' : '<p class="card ann-empty">' + esc(L({ bm: 'Tiada pengumuman buat masa ini.', en: 'No announcements right now.' })) + '</p>') + '</div></div>';
    return { html: html, title: L({ bm: 'Pengumuman', en: 'Announcements' }) };
  };
  function syncAnn() {
    if (!S.cloud || !S.cloud.enabled) return;
    S.cloud.refreshAnn().then(function (changed) {
      if (!changed) return;
      var path = parseHash().path;
      if ((path === '/' || path === '') && $('#ann-slot', view)) $('#ann-slot', view).outerHTML = annHome();
      else if (path === '/pengumuman') route();
    });
  }

  function searchForm(q, live) {
    return '<form class="search-box" role="search" data-form="search"' + (live ? ' data-live="1"' : '') + '>' +
      '<label for="q">' + esc(t('searchLabel')) + '</label>' +
      '<div class="search-field"><div class="search-field__input-wrap">' + icon('search') +
      '<input id="q" name="q" type="search" autocomplete="off" enterkeyhint="search" value="' + esc(q) + '" placeholder="' + esc(t('searchPh')) + '"></div>' +
      '<button class="btn" type="submit">' + esc(t('searchBtn')) + '</button></div></form>';
  }

  /* ---------- Carian ---------- */
  R.search = function (params) {
    var q = params.get('q') || '';
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_cari'), L({ bm: 'Taip nama penyakit dalam BM atau Inggeris, atau istilah harian.', en: 'Type a disease name in Malay or English, or an everyday term.' }), S.spot('search', 'teal')) +
      searchForm(q, true) +
      '<div class="notice notice--teal">' + icon('info') + '<p>' + esc(S.safety('notDiagnosis')) + '</p></div>' +
      '<div id="search-results" aria-live="polite"></div></div>';
    return {
      html: html, title: t('search'), after: function () {
        renderResults(q);
        var inp = $('#q');
        var timer;
        inp.addEventListener('input', function () {
          clearTimeout(timer);
          timer = setTimeout(function () {
            renderResults(inp.value);
            try { history.replaceState(null, '', '#/cari?q=' + encodeURIComponent(inp.value)); } catch (e) { }
          }, 220);
        });
        if (!q) inp.focus();
      }
    };
  };
  var TYPE_LABEL = {
    topic: { bm: 'Topik', en: 'Topic' }, med: { bm: 'Ubat', en: 'Medicine' }, reading: { bm: 'Bacaan', en: 'Reading' },
    emergency: { bm: 'Tanda bahaya', en: 'Danger signs' }, service: { bm: 'Servis klinik', en: 'Clinic service' }, game: { bm: 'Permainan', en: 'Game' }, calc: { bm: 'Kalkulator', en: 'Calculator' }
  };
  function suggestionsHtml() {
    return '<h2 style="font-size:1.05rem;margin-top:1rem">' + esc(t('suggestions')) + '</h2><div class="row">' +
      S.SEARCH_SUGGESTIONS.map(function (s) { return '<a class="btn btn--ghost" style="min-height:48px" href="#/cari?q=' + encodeURIComponent(s) + '">' + esc(s) + '</a>'; }).join('') + '</div>';
  }
  function renderResults(q) {
    var box = $('#search-results'); if (!box) return;
    if (!q.trim()) { box.innerHTML = suggestionsHtml(); return; }
    var res = S.search(q);
    if (!res.length) { box.innerHTML = '<p class="card">' + esc(t('noResults')) + '</p>' + suggestionsHtml(); return; }
    box.innerHTML = '<h2 style="font-size:1.05rem">' + esc(t('related')) + ' (' + res.length + ')</h2><ul class="list-links">' +
      res.map(function (it) {
        return listLink(it.href, L(it.title), L(TYPE_LABEL[it.type]) + (it.sub ? ' · ' + L(it.sub) : ''), it.icon, it.type === 'emergency' ? 'red' : it.tone);
      }).join('') + '</ul>';
  }

  /* ---------- Belajar (kategori) ---------- */
  R.learn = function () {
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_belajar'), L({ bm: 'Pilih kategori untuk mula belajar. Setiap topik mempunyai kuiz ringkas.', en: 'Choose a category to start. Each topic has a short quiz.' }), S.spot('book', 'blue')) +
      '<div class="module-grid">' + (D.categories || []).map(function (c) {
        var n = D.diseases.filter(function (d) { return d.cat === c.id; }).length;
        return '<a class="module-card" href="#/belajar/' + c.id + '"><span style="width:100%;max-width:150px" aria-hidden="true">' + S.spot(c.icon, c.tone) + '</span>' +
          '<span class="module-card__title">' + esc(L(c.name)) + '</span><span class="module-card__desc">' + n + ' ' + esc(L({ bm: 'topik', en: 'topics' })) + '</span></a>';
      }).join('') + '</div></div>';
    return { html: html, title: t('mod_belajar') };
  };
  R.category = function (id) {
    var c = byId(D.categories, id);
    if (!c) return R.notFound();
    var done = S.store.data().topics;
    var items = D.diseases.filter(function (d) { return d.cat === id; });
    var html = '<div class="page">' + backLink('#/belajar') +
      pageHead(L(c.name), L(c.desc), S.spot(c.icon, c.tone)) +
      '<ul class="list-links">' + items.map(function (d) {
        return listLink('#/topik/' + d.id, L(d.name), L(d.summary), d.icon, c.tone,
          done[d.id] ? ' <span class="chip chip--ok" style="margin-top:.25rem">' + icon('check') + esc(L({ bm: 'Sudah dibaca', en: 'Read' })) + '</span>' : '');
      }).join('') + '</ul></div>';
    return { html: html, title: L(c.name) };
  };

  /* ---------- Topik penyakit ---------- */
  var SECT_ORDER = ['what', 'cause', 'symptoms', 'risk', 'spread', 'prevent', 'complications', 'treatment', 'seeDoctor', 'redFlags', 'ask'];
  R.topic = function (id) {
    var d = byId(D.diseases, id);
    if (!d) return R.notFound();
    var c = cat(d.cat);
    var firstTime = S.store.markTopic(id);
    var fresh = S.checkBadges();
    var n = 0;
    var sections = SECT_ORDER.map(function (k) {
      var v = d[k];
      if (v == null || (Array.isArray(v) && !v.length)) return '';
      n++;
      var red = k === 'redFlags';
      var body = red ? list(v) + '<div class="notice notice--red">' + icon('siren') + '<div><p><strong>' + esc(S.safety('alertStaff')) + '</strong></p><p>' + esc(S.safety('call999')) + '</p><p class="small">' + esc(S.safety('notExhaustive')) + '</p></div></div>' : para(v);
      var label = d.labels && d.labels[k] ? L(d.labels[k]) : t('sections.' + k);
      return '<details class="sect' + (red ? ' sect--red' : '') + '"' + (n <= 2 || red ? ' open' : '') + '><summary><span class="num">' + (red ? '!' : n) + '</span>' + esc(label) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + body + '</div></details>';
    }).join('');
    var related = D.diseases.filter(function (x) { return x.cat === d.cat && x.id !== d.id; }).slice(0, 4);
    var enNote = S.lang() === 'en' ? '<div class="notice notice--yellow">' + icon('globe') + '<p>' + esc(t('langNoteBm')) + '</p></div>' : '';
    var html = '<div class="page">' + backLink('#/belajar/' + d.cat) +
      pageHead(L(d.name), L(c.name), S.spot(d.icon, c.tone)) +
      '<div class="row" style="margin:-.4rem 0 .8rem">' + draftChip() + '</div>' + ttsBar() + enNote +
      '<div id="readable"><div class="summary-box">' + esc(L(d.summary)) + '</div>' + sections + '</div>' +
      '<section class="card" style="margin-top:1rem"><h2>' + icon('check') + esc(t('sections.quiz')) + '</h2>' + quizHtml(d.quiz || [], 'topic:' + d.id) + '</section>' +
      (fresh.length ? badgeHtml(fresh) : '') +
      '<details class="sect"><summary><span class="num">' + icon('book', 'width="18" height="18"') + '</span>' + esc(t('sections.refs')) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + refBlock(d.refs) + reviewMeta(d) + '</div></details>' +
      (related.length ? '<h2 style="margin-top:1.2rem">' + esc(L({ bm: 'Topik berkaitan', en: 'Related topics' })) + '</h2><ul class="list-links">' + related.map(function (x) { return listLink('#/topik/' + x.id, L(x.name), '', x.icon, c.tone); }).join('') + '</ul>' : '') +
      '</div>';
    return {
      html: html, title: L(d.name), after: function () {
        if (firstTime) S.toast('+5 ' + t('points').toLowerCase() + ' · ' + L({ bm: 'Topik baharu diterokai', en: 'New topic explored' }));
      }
    };
  };

  /* ---------- Permainan ---------- */
  R.games = function () {
    var gd = S.store.data().games;
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_main'), L({ bm: 'Permainan ringkas 1–5 minit. Tiada had masa (kecuali jika anda pilih). Bunyi dimatikan secara lalai.', en: 'Short 1–5 minute games. No time limit (unless you choose one). Sound is off by default.' }), S.spot('game', 'orange')) +
      (S.data.ncdGames ? '<a class="ncd-feature" href="#/permainan-ncd"><span class="ncd-feature__art" aria-hidden="true">' + S.img3d('hospital', 64) + '</span><span class="ncd-feature__txt"><span class="ncd-feature__k">' + esc(L({ bm: 'Baharu · Pautan luar', en: 'New · External links' })) + '</span><strong>' + esc(L({ bm: 'Permainan Unit NCD PKD Segamat', en: 'Games from the Segamat NCD Unit' })) + '</strong><span>' + esc(L({ bm: S.data.ncdGames.games.length + ' permainan tentang diabetes, darah tinggi, stres dan penyakit tidak berjangkit.', en: S.data.ncdGames.games.length + ' games on diabetes, high blood pressure, stress and non-communicable diseases.' })) + '</span></span>' + icon('chev', 'class="chev"') + '</a>' : '') +
      '<div class="game-grid">' + S.GAMES.map(function (g) {
        var st = gd[g.id];
        return '<a class="game-card" href="#/main/' + g.id + '"><span class="game-card__art tone-' + g.tone + '" aria-hidden="true">' + (GAME3D[g.id] ? S.img3d(GAME3D[g.id], 80) : g.emoji) + '</span><span>' +
          '<span class="game-card__title">' + esc(L(g.title)) + '</span><span class="game-card__desc">' + esc(L(g.desc)) + '</span>' +
          '<span class="row" style="gap:.3rem"><span class="chip">' + icon('clock') + esc(g.minutes + ' ' + t('minutes')) + '</span>' +
          (st && st.completed ? '<span class="chip chip--ok">' + icon('check') + esc(L({ bm: 'Selesai', en: 'Done' })) + '</span>' : '') + '</span></span></a>';
      }).join('') + '</div></div>';
    return { html: html, title: t('mod_main') };
  };
  R.game = function (id) {
    var g = byId(S.GAMES, id);
    if (!g) return R.notFound();
    var html = '<div class="page">' + backLink('#/main') + '<div id="game-root"></div></div>';
    return { html: html, title: L(g.title), after: function () { S.startGame(id, $('#game-root')); } };
  };

  /* ---------- Bacaan kesihatan ---------- */
  R.readings = function () {
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_bacaan'), L({ bm: 'Fahami maksud nombor pada kad rawatan anda. Cuba nilai contoh untuk belajar.', en: 'Understand the numbers on your treatment card. Try example values to learn.' }), S.spot('pulse', 'blue')) +
      '<div class="notice notice--yellow">' + icon('info') + '<p>' + esc(S.safety('readingNote')) + '</p></div>' +
      '<ul class="list-links">' + (D.readings || []).map(function (r) { return listLink('#/bacaan/' + r.id, L(r.name), L(r.short), r.icon, r.id === 'bmi' ? 'orange' : 'blue'); }).join('') + '</ul></div>';
    return { html: html, title: t('mod_bacaan') };
  };
  R.reading = function (id) {
    var r = byId(D.readings, id);
    if (!r) return R.notFound();
    var statusChip = r.thresholdStatus === 'source'
      ? '<span class="chip chip--blue">' + icon('book') + esc(L({ bm: 'Ambang dirujuk silang dengan sumber', en: 'Thresholds cross-checked with source' })) + '</span>'
      : '<span class="chip chip--draft">' + icon('info') + esc(L({ bm: 'Ambang DRAF – perlu semakan klinikal', en: 'DRAFT thresholds – need clinical review' })) + '</span>';
    var table = r.table ? '<div class="table-wrap"><table class="range-table"><caption class="sr-only">' + esc(L(r.name)) + '</caption><thead><tr>' + L(r.tableHead).map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      r.table.map(function (row) { return '<tr><th scope="row" class="lvl-' + row.level + '">' + esc(L(row.label)) + '</th>' + row.cells.map(function (c) { return '<td>' + esc(L(c)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>' : '';
    var html = '<div class="page">' + backLink('#/bacaan') +
      pageHead(L(r.name), L(r.short), S.spot(r.icon, r.id === 'bmi' ? 'orange' : 'blue')) +
      '<div class="row" style="margin:-.4rem 0 .8rem">' + statusChip + '</div>' + ttsBar() +
      '<div id="readable">' +
      '<section class="card"><h2>' + icon('info') + esc(L({ bm: 'Apakah maksudnya?', en: 'What does it mean?' })) + '</h2>' + para(r.what) + '</section>' +
      (r.how ? '<section class="card"><h2>' + icon('clipboard') + esc(L({ bm: 'Cara mengukur dengan betul', en: 'How to measure correctly' })) + '</h2>' + list(r.how) + '</section>' : '') +
      '<section class="card"><h2>' + icon('ruler') + esc(L({ bm: 'Julat rujukan pendidikan', en: 'Educational reference ranges' })) + '</h2>' + table + para(r.tableNote) + '</section>' +
      '<section class="card card--blue"><h2>' + icon('target') + esc(L({ bm: 'Sasaran individu', en: 'Individual targets' })) + '</h2>' + para(r.targets) + '</section>' +
      '<section class="card card--orange"><h2>' + icon('clinic') + esc(L({ bm: 'Bacaan yang mungkin perlu penilaian klinikal', en: 'Readings that may need clinical assessment' })) + '</h2>' + para(r.seek) + '</section>' +
      (r.urgent ? '<div class="notice notice--red">' + icon('siren') + '<div>' + para(r.urgent) + '<p><strong>' + esc(S.safety('alertStaff')) + '</strong> ' + esc(S.safety('call999')) + '</p></div></div>' : '') +
      '</div>' +
      '<section class="card" data-tts-skip><h2>' + icon('sliders') + esc(r.explorer.kind === 'bmi' ? L({ bm: 'Kalkulator BMI dewasa', en: 'Adult BMI calculator' }) : L({ bm: 'Cuba nilai contoh', en: 'Try an example value' })) + '</h2>' +
      '<p class="small muted">' + esc(L({ bm: 'Gunakan butang − dan + atau taip nombor. Nilai tidak disimpan.', en: 'Use the − and + buttons or type a number. Values are not stored.' })) + '</p><div id="explorer"></div></section>' +
      '<details class="sect"><summary><span class="num">' + icon('book', 'width="18" height="18"') + '</span>' + esc(t('sections.refs')) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + refBlock(r.refs) + reviewMeta(r) + '</div></details></div>';
    return {
      html: html, title: L(r.name), after: function () {
        var k = r.explorer.kind;
        S.calc[k === 'bp' ? 'bp' : k === 'bmi' ? 'bmi' : 'single'](r, $('#explorer'));
      }
    };
  };

  /* ---------- Ubat ---------- */
  R.meds = function () {
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_ubat'), L({ bm: 'Maklumat umum tentang ubat yang biasa digunakan di Klinik Kesihatan.', en: 'General information on medicines commonly used at health clinics.' }), S.spot('pill', 'purple')) +
      '<div class="notice notice--red">' + icon('shield') + '<p><strong>' + esc(S.safety('medNote')) + '</strong></p></div>' +
      '<ul class="list-links">' + (D.medications || []).map(function (m) { return listLink('#/ubat/' + m.id, L(m.name), L(m.short), m.icon || 'pill', 'purple'); }).join('') + '</ul>' +
      (D.medGeneral || []).map(function (s) {
        return '<section class="card ' + (s.tone ? 'card--' + s.tone : '') + '" style="margin-top:1rem"><h2>' + icon(s.icon) + esc(L(s.title)) + '</h2>' + para(s.body) + '</section>';
      }).join('') + '</div>';
    return { html: html, title: t('mod_ubat') };
  };
  var MED_SECT = [['purpose', 'target', { bm: 'Kegunaan umum', en: 'General purpose' }], ['adherence', 'calendar', { bm: 'Kepentingan mengambil ubat dengan konsisten', en: 'Why taking it consistently matters' }], ['sideEffects', 'info', { bm: 'Kesan sampingan yang biasa', en: 'Common side effects' }], ['safety', 'shield', { bm: 'Langkah keselamatan umum', en: 'General safety' }], ['storage', 'home', { bm: 'Cara menyimpan ubat', en: 'How to store' }], ['ask', 'chat', { bm: 'Soalan untuk doktor atau ahli farmasi', en: 'Questions for your doctor or pharmacist' }]];
  R.med = function (id) {
    var m = byId(D.medications, id);
    if (!m) return R.notFound();
    var enNote = S.lang() === 'en' ? '<div class="notice notice--yellow">' + icon('globe') + '<p>' + esc(t('langNoteBm')) + '</p></div>' : '';
    var n = 0;
    var html = '<div class="page">' + backLink('#/ubat') +
      pageHead(L(m.name), L(m.short), S.spot(m.icon || 'pill', 'purple')) +
      '<div class="row" style="margin:-.4rem 0 .8rem">' + draftChip() + '</div>' + ttsBar() + enNote +
      '<div class="notice notice--red">' + icon('shield') + '<p><strong>' + esc(S.safety('medNote')) + '</strong></p></div>' +
      '<div id="readable">' + (m.examples ? '<div class="summary-box"><strong>' + esc(L({ bm: 'Contoh: ', en: 'Examples: ' })) + '</strong>' + esc(L(m.examples)) + '</div>' : '') +
      MED_SECT.map(function (s) {
        if (!m[s[0]]) return '';
        n++;
        return '<details class="sect"' + (n <= 2 ? ' open' : '') + '><summary><span class="num">' + n + '</span>' + esc(L(s[2])) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + para(m[s[0]]) + '</div></details>';
      }).join('') +
      (m.urgent ? '<details class="sect sect--red" open><summary><span class="num">!</span>' + esc(L({ bm: 'Dapatkan bantuan segera jika', en: 'Get help immediately if' })) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + list(m.urgent) + '<p><strong>' + esc(S.safety('alertStaff')) + '</strong> ' + esc(S.safety('call999')) + '</p></div></details>' : '') +
      '</div>' +
      '<details class="sect"><summary><span class="num">' + icon('book', 'width="18" height="18"') + '</span>' + esc(t('sections.refs')) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + refBlock(m.refs) + reviewMeta(m) + '</div></details></div>';
    return { html: html, title: L(m.name) };
  };

  /* ---------- Kecemasan ---------- */
  R.emergency = function (params) {
    var open = params.get('buka');
    var num = S.config.emergencyNumber || '999';
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_kecemasan'), L({ bm: 'Kenali tanda yang memerlukan rawatan segera.', en: 'Know the signs that need urgent care.' }), S.ambulanceArt(), 'page-head--red') +
      '<a class="call-999" href="tel:' + esc(num) + '">' + icon('phone') + esc(L({ bm: 'Hubungi ', en: 'Call ' }) + num) + '</a>' +
      '<div class="notice notice--red">' + icon('siren') + '<div><p><strong>' + esc(S.safety('alertStaff')) + '</strong></p><p>' + esc(S.safety('call999')) + '</p><p class="small">' + esc(S.safety('notExhaustive')) + '</p></div></div>' +
      ttsBar() + '<div id="readable">' +
      (D.emergencies || []).map(function (e) {
        return '<details class="ef-card" id="ef-' + e.id + '"' + (open === e.id ? ' open' : '') + '><summary><span class="ic">' + icon(e.icon) + '</span>' + esc(L(e.title)) + icon('plus', 'class="plus"') + '</summary>' +
          '<div class="ef-card__body"><h3>' + esc(L({ bm: 'Tanda yang perlu diberi perhatian', en: 'Signs to watch for' })) + '</h3>' + list(e.signs) +
          '<h3>' + esc(L({ bm: 'Apa yang perlu dilakukan', en: 'What to do' })) + '</h3>' + list(e.action) + '</div></details>';
      }).join('') + '</div>' +
      '<section class="card card--blue" style="margin-top:1rem"><h2>' + icon('chat') + esc(L({ bm: 'Talian sokongan emosi', en: 'Emotional support lines' })) + '</h2>' +
      (D.helplines || []).map(function (h) {
        return '<div class="helpline"><div><strong>' + esc(L(h.name)) + '</strong><br><span class="small">' + esc(L(h.note)) + '</span></div><a class="btn btn--ghost" href="tel:' + esc(h.tel) + '">' + icon('phone') + esc(h.display) + '</a></div>';
      }).join('') + '</section>' +
      '<p class="small muted">' + esc(L({ bm: 'Sumber talian: KKM (Talian HEAL 15555) dan Befrienders KL. Waktu operasi boleh berubah.', en: 'Helpline sources: MOH (Talian HEAL 15555) and Befrienders KL. Operating hours may change.' })) + '</p></div>';
    return {
      html: html, title: t('mod_kecemasan'), after: function () {
        if (open) { var el = $('#ef-' + open); if (el) { el.scrollIntoView({ block: 'start' }); } }
      }
    };
  };

  /* ---------- Permainan Unit NCD PKD Segamat (pautan luar) ---------- */
  R.ncdGames = function () {
    var N = S.data.ncdGames; if (!N) return R.notFound();
    var src = N.source, offline = navigator.onLine === false;
    var html = '<div class="page">' + backLink('#/main') +
      pageHead(L({ bm: 'Permainan Unit NCD PKD Segamat', en: 'Games from the Segamat NCD Unit' }), L({ bm: 'Permainan interaktif oleh ', en: 'Interactive games by the ' }) + L(src.unit) + L({ bm: '. Sesuai untuk semua peringkat umur.', en: '. Suitable for all ages.' }), S.spot('game', 'green')) +
      (offline ? '<div class="notice notice--yellow">' + icon('info') + '<p>' + esc(L({ bm: 'Anda sedang di luar talian. Permainan ini memerlukan internet.', en: 'You are offline. These games need an internet connection.' })) + '</p></div>' : '') +
      '<div class="notice notice--teal">' + icon('external') + '<p>' + esc(L({ bm: 'Permainan ini dibuka di laman luar (Wordwall, Canva atau Game Jolt) dalam tab baharu dan memerlukan internet. Laman Wordwall akan meminta nama sebelum mula — anda boleh menggunakan nama panggilan sahaja. Permainan luar tidak dikira dalam mata dan lencana aplikasi ini.', en: 'These games open on external sites (Wordwall, Canva or Game Jolt) in a new tab and need internet. Wordwall asks for a name before starting — a nickname is fine. External games do not count towards this app’s points and badges.' })) + '</p></div>' +
      '<ol class="ncd-list">' + N.games.map(function (g, i) {
        var pc = g.device === 'pc';
        return '<li class="ncd-card"><span class="ncd-card__n" aria-hidden="true">' + (i + 1) + '</span><span class="ncd-card__art" aria-hidden="true">' + (NCD3D[g.id] ? S.img3d(NCD3D[g.id], 64) : g.emoji) + '</span>' +
          '<div class="ncd-card__body"><h2>' + esc(L(g.title)) + '</h2><p>' + esc(L(g.desc)) + '</p>' +
          '<div class="row" style="gap:.3rem;flex-wrap:wrap"><span class="chip">' + esc(g.platform) + '</span>' +
          '<span class="chip">' + esc(pc ? L({ bm: '💻 Komputer sahaja · perlu muat turun', en: '💻 Computer only · download needed' }) : L({ bm: '📱 Telefon, tablet & komputer', en: '📱 Phone, tablet & computer' })) + '</span>' +
          (g.name ? '<span class="chip">' + esc(L({ bm: 'Minta nama', en: 'Asks for a name' })) + '</span>' : '') + '</div>' +
          '<a class="btn ' + (pc ? 'btn--ghost' : 'btn--accent') + '" href="' + esc(g.url) + '" target="_blank" rel="noopener noreferrer">' + esc(pc ? L({ bm: 'Lihat di Game Jolt', en: 'View on Game Jolt' }) : L({ bm: 'Main di ', en: 'Play on ' }) + g.platform) + ' ' + icon('external') + '<span class="sr-only">' + esc(L({ bm: '(dibuka dalam tab baharu)', en: '(opens in a new tab)' })) + '</span></a></div></li>';
      }).join('') + '</ol>' +
      '<section class="card"><h2>' + icon('info') + esc(L({ bm: 'Tentang permainan ini', en: 'About these games' })) + '</h2>' +
      '<p>' + esc(L({ bm: 'Disediakan oleh ', en: 'Provided by the ' }) + L(src.unit) + '.') + '</p>' +
      '<ul class="list-links">' +
      '<li><a class="list-link" href="' + esc(src.page) + '" target="_blank" rel="noopener noreferrer"><span class="list-link__text"><strong>' + esc(L({ bm: 'Laman permainan & video tutorial Unit NCD', en: 'NCD Unit games page & tutorial video' })) + '</strong></span>' + icon('external') + '</a></li>' +
      '<li><a class="list-link" href="' + esc(src.bulletin) + '" target="_blank" rel="noopener noreferrer"><span class="list-link__text"><strong>' + esc(L({ bm: 'Buletin NCD PKD Segamat 2026', en: 'Segamat NCD Bulletin 2026' })) + '</strong></span>' + icon('external') + '</a></li></ul>' +
      '<p class="small muted">' + esc(L({ bm: 'Hubungi Unit NCD: ', en: 'Contact the NCD Unit: ' }) + src.email + ' · ' + src.phone + ' · ' + L({ bm: 'Pautan disemak: ', en: 'Links checked: ' }) + src.checked) + '</p></section></div>';
    return { html: html, title: L({ bm: 'Permainan Unit NCD', en: 'NCD Unit Games' }) };
  };

  /* ---------- Skrin mula: nama & klinik ---------- */
  /* Pengguna sedia ada yang belum memilih umur: satu soalan, satu ketikan */
  function ageQuick(pr) {
    var html = '<div class="page start start--age">' +
      '<section class="card age-quick" aria-labelledby="age-h">' +
      '<p class="age-quick__hello">' + esc(L({ bm: 'Hai, ' + pr.name, en: 'Hi, ' + pr.name })) + '</p>' +
      '<h1 id="age-h">' + esc(L({ bm: 'Berapakah umur anda?', en: 'How old are you?' })) + '</h1>' +
      '<p class="age-quick__lead">' + esc(L({ bm: 'Satu soalan sahaja, sekali sahaja. Tekan kumpulan umur anda untuk terus ke laman utama.', en: 'Just one question, asked only once. Tap your age group to go straight to the home page.' })) + '</p>' +
      '<div class="age-grid age-grid--quick" role="group" aria-labelledby="age-h">' + (S.config.ageGroups || []).map(function (g) {
        return '<button type="button" class="age-opt age-opt--btn' + (g.id === 'na' ? ' age-opt--na' : '') + '" data-action="set-age" data-age="' + esc(g.id) + '"><span>' + esc(L(g)) + '</span></button>';
      }).join('') + '</div>' +
      '<p class="age-quick__note">' + icon('lock') + '<span>' + esc(L({ bm: 'Hanya kumpulan umur dan klinik dihantar untuk statistik klinik, tanpa nama. Boleh dimatikan di Tetapan.', en: 'Only your age group and clinic are sent for clinic statistics, without your name. You can turn this off in Settings.' })) + '</span></p>' +
      '</section></div>';
    return { html: html, title: L({ bm: 'Umur anda', en: 'Your age' }) };
  }

  R.start = function () {
    var pr = profile();
    if (needsAge()) return ageQuick(pr);
    var clinics = S.config.clinics || [];
    var sel = qrClinic || (pr ? pr.clinicId : '');
    var otherName = pr && pr.clinicId === 'lain' ? pr.clinicName : '';
    var cr = S.config.credit;
    var html = '<div class="page start">' +
      '<section class="hero-pro hero-pro--start" aria-labelledby="start-h">' + heroPhoto('') + '<div class="hero-pro__body">' +
      '<h1 id="start-h">' + esc(pr ? L({ bm: 'Tukar nama, klinik atau umur', en: 'Change name, clinic or age' }) : L({ bm: 'Selamat datang ke Saya Sihat!', en: 'Welcome to Saya Sihat!' })) + '</h1>' +
      '<p>' + esc(L({ bm: 'Sebelum mula, beritahu kami nama anda, klinik yang anda kunjungi hari ini dan umur anda.', en: 'Before you start, tell us your name, the clinic you are visiting today and your age.' })) + '</p></div></section>' +
      '<form class="card start-form" data-form="start" novalidate>' +
      '<div class="field"><label for="st-name"><span class="field__num">1</span>' + esc(L({ bm: 'Nama anda', en: 'Your name' })) + '</label>' +
      '<p class="field__hint" id="st-name-hint">' + esc(L({ bm: 'Nama panggilan pun boleh, contohnya Mak Som atau Pak Ali.', en: 'A nickname is fine, for example Aunty Som or Uncle Ali.' })) + '</p>' +
      '<input class="input" id="st-name" name="name" type="text" autocomplete="nickname" autocapitalize="words" spellcheck="false" maxlength="40" required aria-describedby="st-name-hint st-name-err" value="' + esc(pr ? pr.name : '') + '">' +
      '<p class="field__err" id="st-name-err" hidden></p></div>' +
      '<div class="field"><label for="st-clinic"><span class="field__num">2</span>' + esc(L({ bm: 'Klinik yang anda kunjungi', en: 'Clinic you are visiting' })) + '</label>' +
      (qrClinic ? '<p class="field__hint">' + icon('qr', 'width="18" height="18"') + ' ' + esc(L({ bm: 'Dipilih daripada kod QR. Tukar jika tidak betul.', en: 'Selected from the QR code. Change it if incorrect.' })) + '</p>' : '') +
      '<select class="input" id="st-clinic" name="clinic" required aria-describedby="st-clinic-err">' +
      '<option value="">' + esc(L({ bm: '— Pilih klinik —', en: '— Choose a clinic —' })) + '</option>' +
      clinics.map(function (c) { return '<option value="' + esc(c.id) + '"' + (c.id === sel ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
      (S.config.allowOtherClinic !== false ? '<option value="lain"' + (sel === 'lain' ? ' selected' : '') + '>' + esc(L({ bm: 'Lain-lain (taip nama klinik)', en: 'Other (type the clinic name)' })) + '</option>' : '') +
      '</select>' +
      '<div class="field field--sub" id="st-other-wrap"' + (sel === 'lain' ? '' : ' hidden') + '><label for="st-other">' + esc(L({ bm: 'Nama klinik', en: 'Clinic name' })) + '</label>' +
      '<input class="input" id="st-other" name="other" type="text" maxlength="60" autocomplete="off" aria-describedby="st-clinic-err" value="' + esc(otherName) + '"></div>' +
      '<p class="field__err" id="st-clinic-err" hidden></p></div>' +
      ((S.config.ageGroups || []).length ? '<fieldset class="field age-field" aria-describedby="st-age-err"><legend><span class="field__num">3</span>' + esc(L({ bm: 'Umur anda', en: 'Your age' })) + '</legend>' +
        '<div class="age-grid">' + S.config.ageGroups.map(function (g) {
          return '<label class="age-opt' + (g.id === 'na' ? ' age-opt--na' : '') + '"><input type="radio" name="age" value="' + esc(g.id) + '"' + (pr && pr.age === g.id ? ' checked' : '') + '><span>' + esc(L(g)) + '</span></label>';
        }).join('') + '</div><p class="field__err" id="st-age-err" hidden></p></fieldset>' : '') +
      '<div class="notice notice--teal">' + icon('lock') + '<p>' + esc(S.cloud && S.cloud.enabled
        ? L({ bm: 'Nama anda hanya disimpan dalam telefon ini. Klinik dan kumpulan umur dihantar TANPA NAMA untuk statistik penggunaan klinik. Anda boleh mematikannya di Tetapan. Jangan masukkan nombor MyKad atau nombor telefon.', en: 'Your name stays on this phone only. Your clinic and age group are sent WITHOUT your name for clinic usage statistics. You can turn this off in Settings. Do not enter MyKad or phone numbers.' })
        : L({ bm: 'Nama dan klinik hanya disimpan dalam telefon ini supaya aplikasi boleh menyapa anda. Ia tidak dihantar kepada sesiapa, termasuk klinik. Jangan masukkan nombor MyKad atau nombor telefon.', en: 'Your name and clinic are stored only on this phone so the app can greet you. They are not sent to anyone, including the clinic. Do not enter MyKad or phone numbers.' })) + '</p></div>' +
      '<button class="btn btn--accent btn--lg btn--block" type="submit">' + esc(pr ? L({ bm: 'Simpan', en: 'Save' }) : L({ bm: 'Mula belajar', en: 'Start learning' })) + icon('arrowRight') + '</button>' +
      (pr ? '<a class="btn btn--ghost btn--block" style="margin-top:.6rem" href="#/tetapan">' + esc(L({ bm: 'Batal', en: 'Cancel' })) + '</a>' : '') +
      '</form>' +
      '<a class="emergency-banner" href="#/kecemasan"><span class="emergency-banner__icon has3d" aria-hidden="true">' + S.img3d('ambulance', 56) + '</span><span><strong>' + esc(t('mod_kecemasan')) + '</strong><span>' + esc(S.safety('alertStaff')) + '</span></span>' + icon('chev', 'class="chev"') + '</a>' +
      '<p class="center small muted">' + esc(t('designedBy')) + ' <strong>' + esc(cr.designer) + '</strong> (' + esc(cr.org) + ')</p>' +
      '</div>';
    return {
      html: html, title: pr ? L({ bm: 'Tukar nama, klinik atau umur', en: 'Change name, clinic or age' }) : L({ bm: 'Mula', en: 'Start' }),
      after: function () { var n = $('#st-name'); if (n && !pr) setTimeout(function () { try { n.focus({ preventScroll: true }); } catch (e) { } }, 30); }
    };
  };

  function submitStart(f) {
    var nameEl = $('#st-name', f), clinicEl = $('#st-clinic', f), otherEl = $('#st-other', f);
    var name = cleanText(nameEl.value), cid = clinicEl.value, other = cleanText(otherEl ? otherEl.value : '');
    var bad = [];
    function mark(el, on) { if (!el) return; if (on) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); }
    function showErr(id, msg) { var p = $('#' + id, f); p.textContent = msg || ''; p.hidden = !msg; }
    var nm = '';
    if (looksLikeNumber(name)) nm = L({ bm: 'Jangan masukkan nombor MyKad atau telefon. Masukkan nama sahaja.', en: 'Do not enter MyKad or phone numbers. Enter a name only.' });
    else if (name.length < 2 || !HAS_LETTER.test(name)) nm = L({ bm: 'Sila masukkan nama anda (sekurang-kurangnya 2 huruf).', en: 'Please enter your name (at least 2 letters).' });
    mark(nameEl, !!nm); showErr('st-name-err', nm); if (nm) bad.push(nameEl);
    var cm = '', target = clinicEl;
    mark(clinicEl, false); mark(otherEl, false);
    if (!cid) cm = L({ bm: 'Sila pilih klinik yang anda kunjungi.', en: 'Please choose the clinic you are visiting.' });
    else if (cid === 'lain') {
      target = otherEl;
      if (looksLikeNumber(other)) cm = L({ bm: 'Taip nama klinik sahaja, tanpa nombor telefon.', en: 'Type the clinic name only, without phone numbers.' });
      else if (other.length < 3 || !HAS_LETTER.test(other)) cm = L({ bm: 'Sila taip nama klinik.', en: 'Please type the clinic name.' });
    }
    mark(target, !!cm); showErr('st-clinic-err', cm); if (cm) bad.push(target);
    var ageEl = $('input[name="age"]:checked', f), age = ageEl ? ageEl.value : '';
    if ((S.config.ageGroups || []).length) {
      var am = age ? '' : L({ bm: 'Sila pilih kumpulan umur anda (atau “Tidak mahu nyatakan”).', en: 'Please choose your age group (or “Prefer not to say”).' });
      showErr('st-age-err', am); if (am) bad.push($('input[name="age"]', f));
    }
    if (bad.length) { bad[0].focus(); return; }
    var c = clinicById(cid);
    S.store.setProfile({ name: name, clinicId: c ? c.id : 'lain', clinicName: c ? c.name : other, age: age });
    if (S.cloud) S.cloud.recordVisit();
    qrClinic = null;
    if (parseHash().path === '/mula') location.hash = '#/'; else { route(); window.scrollTo(0, 0); }
    S.toast(L({ bm: 'Terima kasih, ' + name + '! Jom mula belajar.', en: 'Thank you, ' + name + '! Let’s start learning.' }));
  }

  /* ---------- Kad & halaman pasang di telefon ---------- */
  function installCard() {
    if (isStandalone() || S.store.prefs().hideInstall) return '';
    if (platform() === 'other' && !installEvt) return '';
    return '<section class="install-card" aria-labelledby="inst-h"><span class="install-card__icon" aria-hidden="true">' + icon('mobile') + '</span><div class="install-card__body">' +
      '<h2 id="inst-h">' + esc(L({ bm: 'Pasang di telefon anda', en: 'Install on your phone' })) + '</h2>' +
      '<p>' + esc(L({ bm: 'Buka terus dari skrin utama seperti aplikasi biasa. Percuma dan boleh digunakan tanpa internet.', en: 'Open it from your home screen like a normal app. Free and works without internet.' })) + '</p>' +
      '<div class="btn-row"><button type="button" class="btn" data-action="install">' + icon('download') + esc(L({ bm: 'Pasang sekarang', en: 'Install now' })) + '</button>' +
      '<button type="button" class="btn btn--ghost" data-action="hide-install">' + esc(L({ bm: 'Nanti', en: 'Later' })) + '</button></div></div></section>';
  }

  R.install = function () {
    var plat = platform();
    function steps(arr) { return '<ol class="flow flow--steps">' + arr.map(function (s, i) { return '<li><span class="ic">' + icon(s[0]) + '</span><span><span class="flow__n">' + esc(L({ bm: 'Langkah ', en: 'Step ' }) + (i + 1)) + '</span>' + esc(L(s[1])) + '</span></li>'; }).join('') + '</ol>'; }
    var android = steps([
      ['globe', { bm: 'Buka aplikasi ini dalam Google Chrome.', en: 'Open this app in Google Chrome.' }],
      ['dotsV', { bm: 'Tekan butang ⋮ (tiga titik) di penjuru kanan atas.', en: 'Tap the ⋮ (three dots) button at the top right.' }],
      ['plusSquare', { bm: 'Pilih “Pasang aplikasi” atau “Tambah ke skrin utama”.', en: 'Choose “Install app” or “Add to Home screen”.' }],
      ['check', { bm: 'Tekan “Pasang”. Ikon Saya Sihat akan muncul di skrin utama telefon.', en: 'Tap “Install”. The Saya Sihat icon appears on your home screen.' }]
    ]);
    var ios = steps([
      ['globe', { bm: 'Buka aplikasi ini dalam Safari.', en: 'Open this app in Safari.' }],
      ['share', { bm: 'Tekan butang Kongsi (petak dengan anak panah ke atas). Pada iOS 26, tekan ••• di sebelah bar alamat dahulu, kemudian Kongsi.', en: 'Tap the Share button (square with an up arrow). On iOS 26, tap ••• next to the address bar first, then Share.' }],
      ['plusSquare', { bm: 'Tatal ke bawah dan pilih “Tambah ke Skrin Utama” (Add to Home Screen).', en: 'Scroll down and choose “Add to Home Screen”.' }],
      ['check', { bm: 'Pastikan “Open as Web App” dihidupkan (jika ada), kemudian tekan “Tambah” (Add).', en: 'Make sure “Open as Web App” is on (if shown), then tap “Add”.' }]
    ]);
    var aSec = '<details class="sect install-os"' + (plat !== 'ios' ? ' open' : '') + '><summary><span class="num">' + icon('mobile', 'width="18" height="18"') + '</span>' + esc(L({ bm: 'Telefon Android', en: 'Android phone' })) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + android +
      '<p class="small muted">' + esc(L({ bm: 'Samsung Internet: tekan ≡ → “Tambah halaman ke” → “Skrin utama”.', en: 'Samsung Internet: tap ≡ → “Add page to” → “Home screen”.' })) + '</p></div></details>';
    var iSec = '<details class="sect install-os"' + (plat === 'ios' ? ' open' : '') + '><summary><span class="num">' + icon('mobile', 'width="18" height="18"') + '</span>' + esc(L({ bm: 'iPhone / iPad', en: 'iPhone / iPad' })) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + ios + '</div></details>';
    var html = '<div class="page">' + backLink('#/') +
      pageHead(L({ bm: 'Pasang di telefon', en: 'Install on your phone' }), L({ bm: 'Simpan Saya Sihat di skrin utama — tidak perlu Play Store atau App Store.', en: 'Keep Saya Sihat on your home screen — no Play Store or App Store needed.' }), S.spot('mobile', 'teal')) +
      (isStandalone() ? '<div class="notice notice--teal">' + icon('check') + '<p>' + esc(L({ bm: 'Aplikasi sudah dipasang dan dibuka dari skrin utama anda.', en: 'The app is installed and opened from your home screen.' })) + '</p></div>' : '') +
      (installEvt ? '<button type="button" class="btn btn--accent btn--lg btn--block" data-action="install" style="margin-bottom:1rem">' + icon('download') + esc(L({ bm: 'Pasang sekarang', en: 'Install now' })) + '</button>' : '') +
      (inAppBrowser() ? '<div class="notice notice--yellow">' + icon('info') + '<p>' + esc(L({ bm: 'Anda membuka pautan ini di dalam WhatsApp/Facebook. Tekan ⋮ atau ••• dan pilih “Buka dalam Chrome” atau “Buka dalam Safari” dahulu.', en: 'You opened this link inside WhatsApp/Facebook. Tap ⋮ or ••• and choose “Open in Chrome” or “Open in Safari” first.' })) + '</p></div>' : '') +
      ttsBar() + '<div id="readable">' + (plat === 'ios' ? iSec + aSec : aSec + iSec) +
      '<section class="card"><h2>' + icon('info') + esc(L({ bm: 'Perlu tahu', en: 'Good to know' })) + '</h2>' + list({
        bm: ['Percuma. Tiada akaun, tiada iklan, tiada kebenaran telefon diminta.', 'Selepas dibuka sekali dengan internet, aplikasi boleh digunakan tanpa internet.', 'Kandungan baharu dimuat turun secara automatik apabila telefon bersambung ke internet.', 'Untuk membuang: tekan lama ikon di skrin utama dan pilih Buang / Nyahpasang.'],
        en: ['Free. No account, no ads, no phone permissions requested.', 'After opening once with internet, the app works without internet.', 'New content downloads automatically when the phone is online.', 'To remove: press and hold the home screen icon and choose Remove / Uninstall.']
      }) + '</section></div></div>';
    return { html: html, title: L({ bm: 'Pasang di telefon', en: 'Install on your phone' }) };
  };

  /* ---------- Servis klinik ---------- */
  R.clinic = function (params) {
    var open = params.get('buka');
    var base = S.config.clinic, sc = currentClinic();
    var c = sc ? { name: sc.name, district: base.district, state: base.state, address: sc.address || '', phone: sc.phone || '', hours: base.hours, note: base.note } : base;
    var offered = S.config.servicesOffered || [];
    var info = [
      c.name ? '<p style="font-size:1.1rem;margin:0"><strong>' + esc(c.name) + '</strong></p>' : '',
      c.district ? '<p class="muted" style="margin:0">' + esc(c.district) + (c.state ? ', ' + esc(c.state) : '') + '</p>' : '',
      c.address ? '<p style="margin:.4rem 0 0">' + esc(c.address) + '</p>' : '',
      L(c.hours) ? '<p style="margin:.4rem 0 0">' + icon('clock', 'width="18" height="18" style="display:inline;vertical-align:-3px"') + ' ' + esc(L(c.hours)) + '</p>' : '',
      c.phone ? '<p style="margin:.5rem 0 0"><a class="btn btn--ghost" href="tel:' + esc(c.phone.replace(/[^0-9+]/g, '')) + '">' + icon('phone') + esc(c.phone) + '</a></p>' : '',
      L(c.note) ? '<p style="margin:.5rem 0 0">' + esc(L(c.note)) + '</p>' : ''
    ].join('');
    var svc = (D.services || []).filter(function (s) { return !offered.length || offered.indexOf(s.id) > -1; });
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_klinik'), L({ bm: 'Ketahui perkhidmatan yang mungkin ada di Klinik Kesihatan.', en: 'Learn about services that may be available at health clinics.' }), S.spot('clinic', 'teal')) +
      '<section class="card card--teal">' + info + '</section>' +
      '<div class="notice notice--yellow">' + icon('info') + '<p>' + esc(L({ bm: 'Ketersediaan perkhidmatan berbeza mengikut fasiliti kesihatan. Sila tanya petugas di kaunter untuk maklumat perkhidmatan di klinik ini.', en: 'Service availability differs between health facilities. Please ask the counter staff about services at this clinic.' })) + '</p></div>' +
      ttsBar() + '<div id="readable">' +
      svc.map(function (s) {
        return '<details class="sect" id="svc-' + s.id + '"' + (open === s.id ? ' open' : '') + '><summary><span class="num">' + icon(s.icon, 'width="18" height="18"') + '</span>' + esc(L(s.name)) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + para(s.desc) + (s.who ? '<p><strong>' + esc(L({ bm: 'Untuk siapa: ', en: 'For whom: ' })) + '</strong>' + esc(L(s.who)) + '</p>' : '') + '</div></details>';
      }).join('') + '</div>' +
      '<section class="card card--orange" style="margin-top:1rem"><h2>' + icon('clipboard') + esc(L({ bm: 'Persediaan Sebelum Berjumpa Doktor', en: 'Preparing to See the Doctor' })) + '</h2>' +
      '<p class="small">' + esc(L({ bm: 'Tandakan untuk semak diri anda. Tanda ini tidak disimpan.', en: 'Tick to check yourself. Ticks are not saved.' })) + '</p><ul class="checklist">' +
      (D.prepare || []).map(function (p, i) { return '<li><label class="check"><input type="checkbox" id="prep-' + i + '"><span><strong>' + esc(L(p.title)) + '</strong><br><span class="small">' + esc(L(p.detail)) + '</span></span></label></li>'; }).join('') +
      '</ul></section></div>';
    return {
      html: html, title: t('mod_klinik'), after: function () {
        if (open) { var el = $('#svc-' + open); if (el) el.scrollIntoView({ block: 'start' }); }
      }
    };
  };

  /* ---------- Tip ---------- */
  function tipCat(id) { return byId(D.tipCategories, id) || { name: { bm: '', en: '' }, icon: 'bulb', tone: 'green' }; }
  var tipFilter = 'semua';
  R.tips = function () {
    var tips = D.tips || [];
    var tip = todayTip();
    var tc = tip ? tipCat(tip.cat) : null;
    function listTips() {
      var arr = tips.filter(function (x) { return tipFilter === 'semua' || x.cat === tipFilter; });
      return '<ol class="list-links" style="list-style:none;padding:0">' + arr.map(function (x) {
        var c = tipCat(x.cat);
        return '<li class="card" style="margin:0;display:flex;gap:.7rem;align-items:flex-start"><span class="list-link__icon tone-' + c.tone + '">' + icon(c.icon) + '</span><span>' + esc(L(x.text)) + '<br><span class="chip" style="margin-top:.3rem">' + esc(L(c.name)) + '</span></span></li>';
      }).join('') + '</ol>';
    }
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('mod_tip'), L({ bm: tips.length + ' tip kesihatan ringkas. Tip baharu dipaparkan setiap hari.', en: tips.length + ' short health tips. A new tip is shown every day.' }), S.spot('bulb', 'green')) +
      ttsBar() +
      (tip ? '<section class="tip-card" id="readable" style="font-size:1.08rem"><span class="tip-card__icon">' + icon(tc.icon) + '</span><div><h2>' + esc(t('tipToday')) + '</h2><p id="tip-text">' + esc(L(tip.text)) + '</p><span class="chip" id="tip-cat">' + esc(L(tc.name)) + '</span></div></section>' : '') +
      '<div class="btn-row" style="margin-top:-.3rem;margin-bottom:1rem"><button type="button" class="btn btn--accent" data-action="random-tip">' + icon('refresh') + esc(L({ bm: 'Tunjuk tip lain', en: 'Show another tip' })) + '</button></div>' +
      '<h2>' + esc(L({ bm: 'Semua tip mengikut kategori', en: 'All tips by category' })) + '</h2>' +
      '<div class="seg" role="group" aria-label="Kategori" style="margin-bottom:.8rem">' +
      [{ id: 'semua', name: { bm: 'Semua', en: 'All' } }].concat(D.tipCategories || []).map(function (c) {
        return '<button type="button" data-action="tip-filter" data-cat="' + c.id + '" aria-pressed="' + (tipFilter === c.id) + '">' + esc(L(c.name)) + '</button>';
      }).join('') + '</div><div id="tip-list">' + listTips() + '</div></div>';
    R._listTips = listTips;
    return { html: html, title: t('mod_tip') };
  };

  /* ---------- Pencapaian ---------- */
  R.progress = function () {
    S.checkBadges();
    var d = S.store.data();
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('myProgress'), L({ bm: 'Disimpan hanya pada peranti ini — tidak dihantar ke mana-mana.', en: 'Stored only on this device — never sent anywhere.' }), S.spot('award', 'yellow')) +
      '<div class="stats">' +
      '<div class="stat"><b>' + d.points + '</b><span>' + esc(t('points')) + '</span></div>' +
      '<div class="stat"><b>' + Object.keys(d.topics).length + '/' + D.diseases.length + '</b><span>' + esc(t('topicsExplored')) + '</span></div>' +
      '<div class="stat"><b>' + d.quizzes + '</b><span>' + esc(t('quizzesDone')) + '</span></div>' +
      '<div class="stat"><b>' + Object.keys(d.badges).length + '/' + S.BADGES.length + '</b><span>' + esc(t('badges')) + '</span></div></div>' +
      '<h2>' + esc(t('badges')) + '</h2><div class="badge-grid">' + S.BADGES.map(function (b) {
        var got = d.badges[b.id];
        return '<div class="badge' + (got ? '' : ' is-locked') + '">' + S.medal(b.icon, b.tone) + '<b>' + esc(L(b.name)) + '</b><span>' + esc(L(b.desc)) + '</span>' +
          '<span class="chip ' + (got ? 'chip--ok' : '') + '" style="margin-top:.4rem">' + (got ? icon('check') + esc(L({ bm: 'Diperoleh', en: 'Earned' })) : icon('lock') + esc(L({ bm: 'Belum diperoleh', en: 'Not yet earned' }))) + '</span></div>';
      }).join('') + '</div>' +
      '<h2 style="margin-top:1.2rem">' + esc(L({ bm: 'Permainan', en: 'Games' })) + '</h2><ul class="list-links">' + S.GAMES.map(function (g) {
        var st = d.games[g.id];
        var sub = st ? L({ bm: 'Dimainkan ' + st.plays + ' kali · Markah terbaik ' + st.best, en: 'Played ' + st.plays + ' times · Best score ' + st.best }) : L({ bm: 'Belum dimainkan', en: 'Not played yet' });
        return listLink('#/main/' + g.id, L(g.title), sub, g.icon, g.tone);
      }).join('') + '</ul>' +
      '<section class="card card--red" style="margin-top:1rem"><h2>' + icon('trash') + esc(t('deleteData')) + '</h2><p class="small">' + esc(L({ bm: 'Memadam nama, klinik, tetapan, mata, lencana dan kemajuan permainan pada peranti ini.', en: 'Deletes your name, clinic, settings, points, badges and game progress on this device.' })) + '</p><button type="button" class="btn btn--danger" data-action="reset">' + icon('trash') + esc(t('deleteData')) + '</button></section></div>';
    return { html: html, title: t('myProgress') };
  };

  /* ---------- Tetapan ---------- */
  R.settings = function () {
    var p = S.store.prefs();
    function seg(name, opts) {
      return '<div class="seg" role="group">' + opts.map(function (o) {
        return '<button type="button" data-action="pref" data-pref="' + name + '" data-val="' + o[0] + '" aria-pressed="' + (String(p[name]) === String(o[0])) + '">' + esc(o[1]) + '</button>';
      }).join('') + '</div>';
    }
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('settings'), L({ bm: 'Laraskan aplikasi supaya mudah dibaca dan digunakan.', en: 'Adjust the app so it is easy to read and use.' }), S.spot('sliders', 'teal')) +
      (function () {
        var pr = profile(), cc = currentClinic();
        return '<section class="card card--teal"><h2>' + icon('user') + esc(L({ bm: 'Profil saya', en: 'My profile' })) + '</h2>' +
          (pr ? '<dl class="kv"><dt>' + esc(L({ bm: 'Nama', en: 'Name' })) + '</dt><dd>' + esc(pr.name) + '</dd><dt>' + esc(L({ bm: 'Klinik', en: 'Clinic' })) + '</dt><dd>' + esc(cc ? cc.name : '—') + '</dd>' + (pr.age ? '<dt>' + esc(L({ bm: 'Umur', en: 'Age' })) + '</dt><dd>' + esc(ageLabel(pr.age)) + '</dd>' : '') + '</dl>'
            : '<p>' + esc(L({ bm: 'Nama dan klinik belum ditetapkan.', en: 'Name and clinic not set yet.' })) + '</p>') +
          '<a class="btn btn--ghost" href="#/mula">' + icon('edit') + esc(pr ? L({ bm: 'Tukar nama / klinik / umur', en: 'Change name / clinic / age' }) : L({ bm: 'Tetapkan nama & klinik', en: 'Set name & clinic' })) + '</a>' +
          '<p class="small muted" style="margin:.6rem 0 0">' + esc(S.cloud && S.cloud.enabled ? L({ bm: 'Nama disimpan dalam telefon ini sahaja.', en: 'Your name is stored on this phone only.' }) : L({ bm: 'Disimpan dalam telefon ini sahaja.', en: 'Stored on this phone only.' })) + '</p></section>';
      })() +
      '<section class="card"><h2>' + icon('text') + esc(t('textSize')) + '</h2>' + seg('font', [['normal', 'A  ' + t('normal')], ['besar', 'A+ ' + t('large')], ['sangat', 'A++ ' + t('xlarge')]]) +
      '<p class="small muted" style="margin:.6rem 0 0">' + esc(L({ bm: 'Contoh: Jaga kesihatan, amalkan gaya hidup sihat.', en: 'Example: Take care of your health, live a healthy lifestyle.' })) + '</p></section>' +
      '<section class="card"><h2>' + icon('globe') + esc(t('lang')) + '</h2>' + seg('lang', [['bm', 'Bahasa Melayu'], ['en', 'English']]) + '</section>' +
      '<section class="card"><h2>' + icon('contrast') + esc(t('contrast')) + '</h2>' + seg('contrast', [['false', t('off')], ['true', t('on')]]) + '</section>' +
      '<section class="card"><h2>' + icon('refresh') + esc(t('motion')) + '</h2>' + seg('motion', [['false', t('off')], ['true', t('on')]]) + '</section>' +
      '<section class="card"><h2>' + icon('volume') + esc(t('sound')) + '</h2>' + seg('sound', [['false', t('off')], ['true', t('on')]]) +
      '<p class="small muted" style="margin:.6rem 0 0">' + esc(L({ bm: 'Dimatikan secara lalai supaya sesuai di ruang menunggu yang tenang.', en: 'Off by default to suit a quiet waiting area.' })) + '</p></section>' +
      (S.cloud && S.cloud.enabled ? '<section class="card"><h2>' + icon('chart') + esc(L({ bm: 'Statistik tanpa nama', en: 'Anonymous statistics' })) + '</h2>' + seg('stats', [['true', t('on')], ['false', t('off')]]) +
        '<p class="small muted" style="margin:.6rem 0 0">' + esc(L({ bm: 'Sekali sehari, aplikasi menghantar klinik, kumpulan umur dan bahasa anda — tanpa nama — supaya klinik tahu siapa yang menggunakannya. Nama anda tidak pernah dihantar.', en: 'Once a day, the app sends your clinic, age group and language — without your name — so the clinic knows who uses it. Your name is never sent.' })) + '</p></section>' : '') +
      '<section class="card"><h2>' + icon('volume') + esc(L({ bm: 'Uji bacaan suara', en: 'Test read-aloud' })) + '</h2><div id="readable"><p>' + esc(L({ bm: 'Selamat datang ke Saya Sihat. Jom jaga kesihatan bersama.', en: 'Welcome to Saya Sihat. Let us take care of our health together.' })) + '</p></div>' + ttsBar() + '</section>' +
      '<section class="card card--red"><h2>' + icon('trash') + esc(t('deleteData')) + '</h2><p class="small">' + esc(L({ bm: 'Memadam nama, klinik, tetapan dan kemajuan permainan pada peranti ini. Gunakan ini juga jika telefon dikongsi dengan orang lain.', en: 'Deletes your name, clinic, settings and game progress on this device. Use this too if the phone is shared with someone else.' })) + '</p><button type="button" class="btn btn--danger" data-action="reset">' + icon('trash') + esc(t('deleteData')) + '</button></section>' +
      '<ul class="list-links">' + listLink('#/pasang', L({ bm: 'Pasang di telefon', en: 'Install on your phone' }), L({ bm: 'iPhone & Android — buka dari skrin utama', en: 'iPhone & Android — open from the home screen' }), 'mobile', 'orange') + listLink('#/tentang', t('about'), L({ bm: 'Penafian, privasi & cara guna', en: 'Disclaimer, privacy & how to use' }), 'info', 'teal') + listLink('#/rujukan', t('references'), L({ bm: 'Sumber kandungan & status semakan', en: 'Content sources & review status' }), 'book', 'blue') +
      (S.cloud && S.cloud.enabled ? listLink('admin.html', L({ bm: 'Log masuk pendaftar', en: 'Staff login' }), L({ bm: 'Untuk petugas klinik: pengumuman & analisis', en: 'For clinic staff: announcements & analytics' }), 'key', 'purple') : '') + '</ul></div>';
    return { html: html, title: t('settings') };
  };

  /* ---------- Tentang ---------- */
  R.about = function () {
    var cr = S.config.credit;
    var flow = [['clinic', { bm: 'Pesakit hadir ke Klinik Kesihatan', en: 'Patient arrives at the clinic' }], ['clock', { bm: 'Menunggu giliran konsultasi', en: 'Waiting for consultation' }], ['qr', { bm: 'Imbas kod QR Saya Sihat', en: 'Scan the Saya Sihat QR code' }], ['phone', { bm: 'Buka aplikasi melalui telefon', en: 'Open the app on a phone' }], ['user', { bm: 'Masukkan nama, pilih klinik & umur', en: 'Enter name, choose clinic & age' }], ['book', { bm: 'Belajar kesihatan dan bermain kuiz', en: 'Learn about health and play quizzes' }], ['pulse', { bm: 'Konsultasi bersama doktor — lebih bersedia', en: 'Consult the doctor — better prepared' }]];
    var html = '<div class="page">' + backLink('#/') +
      pageHead(t('about'), S.L(S.config.tagline), '<div style="width:100%">' + S.logo() + '</div>') + ttsBar() +
      '<div id="readable"><section class="card"><h2>' + icon('info') + esc(L({ bm: 'Apakah Saya Sihat?', en: 'What is Saya Sihat?' })) + '</h2><p>' + esc(L({ bm: 'Platform pendidikan kesihatan digital yang mengubah masa menunggu di Klinik Kesihatan kepada peluang belajar yang interaktif. Ia ialah platform pendidikan — bukan untuk diagnosis atau rawatan.', en: 'A digital health education platform that turns waiting time at health clinics into interactive learning. It is an education platform — not for diagnosis or treatment.' })) + '</p></section>' +
      '<section class="card"><h2>' + icon('qr') + esc(L({ bm: 'Konsep pelaksanaan di Klinik Kesihatan', en: 'How it works at the clinic' })) + '</h2><ol class="flow">' + flow.map(function (f) { return '<li><span class="ic">' + icon(f[0]) + '</span>' + esc(L(f[1])) + '</li>'; }).join('') + '</ol></section>' +
      '<section class="card card--yellow"><h2>' + icon('shield') + esc(t('disclaimerTitle')) + '</h2><p>' + esc(S.SAFETY.disclaimer.bm) + '</p>' + (S.lang() === 'en' ? '<p>' + esc(S.SAFETY.disclaimer.en) + '</p>' : '') + '</section>' +
      '<section class="card"><h2>' + icon('lock') + esc(t('privacy')) + '</h2>' + list(S.cloud && S.cloud.enabled ? {
        bm: ['Pesakit tidak perlu mendaftar atau log masuk. Log masuk hanya untuk petugas klinik (pendaftar).', 'Nama (atau nama panggilan) anda hanya disimpan dalam telefon anda untuk ucapan selamat datang. Ia tidak dihantar kepada sesiapa — termasuk klinik dan pembangun aplikasi.', 'Sekali sehari, aplikasi menghantar statistik TANPA NAMA ke pelayan Firebase (Google, Singapura): klinik yang dipilih, kumpulan umur, bahasa, sama ada aplikasi dipasang, versi aplikasi dan masa. Tiada nama, pengecam peranti, lokasi atau alamat IP disimpan dalam rekod ini. Nama klinik “lain-lain” yang ditaip tidak dihantar.', 'Statistik ini membantu klinik mengetahui klinik dan kumpulan umur yang paling banyak menggunakan aplikasi. Anda boleh mematikannya di Tetapan → Statistik tanpa nama.', 'Pengumuman klinik dimuat turun daripada pelayan yang sama dan disimpan dalam telefon untuk bacaan luar talian.', 'Tiada nombor MyKad, nombor telefon, lokasi atau rekod perubatan diminta atau dikumpul. Tiada iklan atau penjejakan pihak ketiga.', 'Nama, klinik, umur, tetapan dan kemajuan permainan boleh dipadam bila-bila masa di Tetapan → Padam semua data saya.', 'Nilai yang dimasukkan dalam penerokaan bacaan dan kalkulator BMI tidak disimpan.'],
        en: ['Patients do not need to register or log in. Login is only for clinic staff.', 'Your name (or nickname) is stored only on your phone for the welcome greeting. It is not sent to anyone — including the clinic and the app developer.', 'Once a day, the app sends ANONYMOUS statistics to a Firebase server (Google, Singapore): the clinic chosen, age group, language, whether the app is installed, app version and time. No name, device identifier, location or IP address is stored in this record. A typed “other” clinic name is not sent.', 'These statistics help the clinic see which clinics and age groups use the app most. You can turn this off in Settings → Anonymous statistics.', 'Clinic announcements are downloaded from the same server and stored on your phone for offline reading.', 'No MyKad numbers, phone numbers, location or medical records are requested or collected. No ads or third-party tracking.', 'Your name, clinic, age, settings and game progress can be deleted any time in Settings → Delete all my data.', 'Values entered in the reading explorers and BMI calculator are not stored.']
      } : {
        bm: ['Tiada pendaftaran, log masuk atau akaun.', 'Nama (atau nama panggilan) dan klinik yang anda pilih hanya disimpan dalam telefon anda untuk ucapan selamat datang. Ia tidak dihantar kepada sesiapa — termasuk klinik dan pembangun aplikasi.', 'Tiada nombor MyKad, nombor telefon, lokasi atau rekod perubatan diminta atau dikumpul.', 'Tiada penjejakan pihak ketiga, iklan atau analitik.', 'Nama, klinik, tetapan dan kemajuan permainan boleh dipadam bila-bila masa di Tetapan → Padam semua data saya.', 'Nilai yang dimasukkan dalam penerokaan bacaan dan kalkulator BMI tidak disimpan.'],
        en: ['No registration, login or account.', 'The name (or nickname) and clinic you choose are stored only on your phone for the welcome greeting. They are not sent to anyone — including the clinic and the app developer.', 'No MyKad numbers, phone numbers, location or medical records are requested or collected.', 'No third-party tracking, advertising or analytics.', 'Your name, clinic, settings and game progress can be deleted any time in Settings → Delete all my data.', 'Values entered in the reading explorers and BMI calculator are not stored.']
      }) + '</section>' +
      '<section class="card"><h2>' + icon('book') + esc(L({ bm: 'Tadbir urus kandungan', en: 'Content governance' })) + '</h2><p>' + esc(L({ bm: 'Kandungan disediakan berdasarkan sumber KKM, Panduan Amalan Klinikal (CPG) Malaysia dan WHO. Semua kandungan berstatus DRAF sehingga disemak dan disahkan oleh pegawai perubatan / pakar kesihatan awam yang dilantik.', en: 'Content is based on MOH Malaysia, Malaysian Clinical Practice Guidelines and WHO sources. All content is DRAFT until reviewed and approved by an appointed medical officer / public health specialist.' })) + '</p>' +
      '<p>' + esc(L({ bm: 'Aplikasi ini bukan aplikasi rasmi Kementerian Kesihatan Malaysia dan tidak menggunakan logo rasmi KKM.', en: 'This is not an official Ministry of Health Malaysia application and does not use official MOH logos.' })) + '</p></section></div>' +
      '<section class="card card--teal"><div class="credit" style="justify-content:flex-start"><span class="credit__mark" style="width:48px;height:48px">' + S.logo() + '</span><div style="text-align:left"><span class="small">' + esc(t('designedBy')) + '</span><br><strong style="font-size:1.1rem">' + esc(cr.designer) + '</strong><br><span>' + esc(cr.org) + '</span></div></div>' +
      '<p class="small muted" style="margin:.6rem 0 0">' + esc(L({ bm: 'Versi ', en: 'Version ' }) + S.config.version + ' · ' + S.config.releaseDate) + '</p>' +
      '<p class="small muted" style="margin:.4rem 0 0">' + esc(L({ bm: 'Gambar laman utama: dijana AI (Google Gemini) — bukan kakitangan klinik sebenar. Ikon 3D: Microsoft Fluent Emoji (MIT). Fon: Atkinson Hyperlegible Next (OFL). DASS-21: Lovibond & Lovibond (1995), domain awam; versi BM oleh Musa, Fadzil & Zain (2007). Video inhaler: Pharmaceutical Society of Singapore (HealthHub). PHQ-9/GAD-7: Spitzer, Williams, Kroenke dan rakan (Pfizer), bebas diguna. Senarai Kalkulator Klinikal disusun berdasarkan alat Klinik Kesihatan Buloh Kasap (kkbulohkasap.com) dan disemak silang dengan sumber asal.', en: 'Home picture: AI-generated (Google Gemini) — not real clinic staff. 3D icons: Microsoft Fluent Emoji (MIT). Font: Atkinson Hyperlegible Next (OFL). DASS-21: Lovibond & Lovibond (1995), public domain; Malay version by Musa, Fadzil & Zain (2007). Inhaler videos: Pharmaceutical Society of Singapore (HealthHub). PHQ-9/GAD-7: Spitzer, Williams, Kroenke and colleagues (Pfizer), free to use. The Clinical Calculators list follows the tools of Klinik Kesihatan Buloh Kasap (kkbulohkasap.com), cross-checked against original sources.' })) + '</p></section>' +
      '<div class="btn-row"><a class="btn btn--ghost" href="poster.html" target="_blank" rel="noopener">' + icon('printer') + esc(L({ bm: 'Cetak poster kod QR', en: 'Print QR code poster' })) + '</a><a class="btn btn--ghost" href="#/rujukan">' + icon('book') + esc(t('references')) + '</a></div></div>';
    return { html: html, title: t('about') };
  };

  /* ---------- Rujukan ---------- */
  R.refs = function () {
    var refs = D.references || [];
    var ok = refs.filter(function (r) { return r.verified; }).length;
    var html = '<div class="page">' + backLink('#/tentang') +
      pageHead(t('references'), L({ bm: 'Sumber yang digunakan untuk menyediakan kandungan.', en: 'Sources used to prepare the content.' }), S.spot('book', 'blue')) +
      '<div class="notice notice--yellow">' + icon('info') + '<p>' + esc(L({ bm: 'Status pautan "disemak" bermaksud alamat web telah dilihat wujud semasa pembangunan (Disember 2026). Ia BUKAN semakan klinikal. ' + ok + ' daripada ' + refs.length + ' pautan disemak.', en: '"Link checked" means the web address was seen to exist during development (December 2026). It is NOT a clinical review. ' + ok + ' of ' + refs.length + ' links checked.' })) + '</p></div>' +
      '<section class="card">' + refBlock(refs.map(function (r) { return r.id; })) + '</section></div>';
    return { html: html, title: t('references') };
  };

  R.notFound = function () {
    return { html: '<div class="page">' + pageHead(t('notFound'), t('notFoundMsg'), S.spot('search', 'teal')) + '<a class="btn btn--lg" href="#/">' + icon('home') + esc(t('home')) + '</a></div>', title: t('notFound') };
  };

  /* =========================================================
     PENGHALA
     ========================================================= */
  var ROUTES = [
    [/^\/?$/, function () { return R.home(); }],
    [/^\/cari$/, function (m, p) { return R.search(p); }],
    [/^\/belajar$/, function () { return R.learn(); }],
    [/^\/belajar\/([\w-]+)$/, function (m) { return R.category(m[1]); }],
    [/^\/topik\/([\w-]+)$/, function (m) { return R.topic(m[1]); }],
    [/^\/main$/, function () { return R.games(); }],
    [/^\/main\/([\w-]+)$/, function (m) { return R.game(m[1]); }],
    [/^\/mitos$/, function () { return R.game('mitos'); }],
    [/^\/kalkulator$/, function () { return S.kalk ? S.kalk.hub(UI, 'public') : null; }],
    [/^\/kalkulator\/([\w-]+)$/, function (m) { return S.kalk ? S.kalk.tool(m[1], UI, 'public') : null; }],
    [/^\/klinikal$/, function () { return S.kalk ? S.kalk.hub(UI, 'hcw') : null; }],
    [/^\/klinikal\/([\w-]+)$/, function (m) { return S.kalk ? S.kalk.tool(m[1], UI, 'hcw') : null; }],
    [/^\/bacaan$/, function () { return R.readings(); }],
    [/^\/bacaan\/([\w-]+)$/, function (m) { return R.reading(m[1]); }],
    [/^\/ubat$/, function () { return R.meds(); }],
    [/^\/ubat\/([\w-]+)$/, function (m) { return R.med(m[1]); }],
    [/^\/kecemasan$/, function (m, p) { return R.emergency(p); }],
    [/^\/klinik$/, function (m, p) { return R.clinic(p); }],
    [/^\/tip$/, function () { return R.tips(); }],
    [/^\/pencapaian$/, function () { return R.progress(); }],
    [/^\/tetapan$/, function () { return R.settings(); }],
    [/^\/tentang$/, function () { return R.about(); }],
    [/^\/rujukan$/, function () { return R.refs(); }],
    [/^\/mula$/, function () { return R.start(); }],
    [/^\/permainan-ncd$/, function () { return R.ncdGames(); }],
    [/^\/pasang$/, function () { return R.install(); }],
    [/^\/pengumuman$/, function () { return R.announcements(); }]
  ];

  function parseHash() {
    var h = (location.hash || '').replace(/^#/, '') || '/';
    var i = h.indexOf('?');
    var path = i > -1 ? h.slice(0, i) : h;
    var qs = i > -1 ? h.slice(i + 1) : '';
    return { path: path, params: new URLSearchParams(qs) };
  }

  var currentPath = null;
  function route() {
    S.tts.stop();
    var oldToast = $('.toast'); if (oldToast) oldToast.remove();
    if (S.stopGame) S.stopGame();
    var ph = parseHash();
    var out = null;
    if (needsStart(ph.path)) out = R.start();
    else for (var i = 0; i < ROUTES.length; i++) {
      var m = ph.path.match(ROUTES[i][0]);
      if (m) { out = ROUTES[i][1](m, ph.params); break; }
    }
    if (!out) out = R.notFound();
    view.innerHTML = out.html;
    document.title = (out.title ? out.title + ' · ' : '') + 'Saya Sihat';
    updateNav(ph.path);
    var samePage = currentPath === ph.path;
    currentPath = ph.path;
    if (!samePage) window.scrollTo(0, 0);
    if (out.after) out.after();
    if (ph.path === '/' || ph.path === '' || ph.path === '/pengumuman') syncAnn();
    var h1 = $('h1', view);
    if (h1 && document.activeElement !== $('#q')) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
  }
  S.route = route;

  function updateNav(path) {
    var key = path === '/' || path === '' ? 'home' : /^\/(cari|topik|belajar)/.test(path) ? 'search' : /^\/(main|mitos)/.test(path) ? 'play' : /^\/kecemasan/.test(path) ? 'sos' : '';
    $$('.bottom-nav a').forEach(function (a) {
      if (a.getAttribute('data-nav') === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  /* ---------- Kerangka: kepala, navigasi, kaki ---------- */
  function renderChrome() {
    var cfg = S.config;
    $('#skip').textContent = t('skip');
    $('#brand').innerHTML = '<span class="brand__logo">' + S.logo() + '</span><span class="brand__text"><span class="brand__name">Saya Sihat</span><span class="brand__tag">' + esc(L(cfg.tagline)) + '</span></span>';
    $('#brand').setAttribute('aria-label', 'Saya Sihat — ' + t('home'));
    $('#btn-lang').innerHTML = icon('globe') + '<span>' + esc(t('langShort')) + '</span>';
    $('#btn-lang').setAttribute('aria-label', t('lang') + ': ' + (S.lang() === 'bm' ? 'English' : 'Bahasa Melayu'));
    $('#btn-settings').innerHTML = icon('text') + '<span>' + esc(t('settings')) + '</span>';
    $('#btn-settings').setAttribute('aria-label', t('settings'));
    var staff = $('#btn-staff');
    if (staff) {
      if (S.cloud && S.cloud.enabled) {
        staff.hidden = false;
        staff.innerHTML = icon('key') + '<span>' + esc(L({ bm: 'Pendaftar', en: 'Staff' })) + '</span>';
        staff.setAttribute('aria-label', L({ bm: 'Log masuk pendaftar (petugas klinik sahaja)', en: 'Staff login (clinic staff only)' }));
        staff.setAttribute('title', L({ bm: 'Log masuk pendaftar — untuk petugas klinik sahaja', en: 'Staff login — for clinic staff only' }));
      } else staff.hidden = true;
    }
    $('#bottom-nav').innerHTML = '<ul>' +
      '<li><a href="#/" data-nav="home">' + icon('home') + esc(t('home')) + '</a></li>' +
      '<li><a href="#/cari" data-nav="search">' + icon('search') + esc(t('search')) + '</a></li>' +
      '<li><a href="#/main" data-nav="play">' + icon('game') + esc(t('play')) + '</a></li>' +
      '<li><a href="#/kecemasan" data-nav="sos" class="nav-sos">' + icon('siren') + esc(t('emergency')) + '</a></li></ul>';
    $('#bottom-nav').setAttribute('aria-label', L({ bm: 'Navigasi utama', en: 'Main navigation' }));
    $('#app-footer').innerHTML =
      '<div class="disclaimer-mini"><strong>' + esc(t('disclaimerTitle')) + ':</strong> ' + esc(S.safety('disclaimer')) + '</div>' +
      '<nav class="footer-links" aria-label="Pautan kaki"><a href="#/tentang">' + esc(t('about')) + '</a><a href="#/tentang">' + esc(t('privacy')) + '</a><a href="#/rujukan">' + esc(t('references')) + '</a><a href="#/tetapan">' + esc(t('settings')) + '</a></nav>' +
      '<div class="credit"><span class="credit__mark">' + S.logo() + '</span><span>' + esc(t('designedBy')) + ' <strong>' + esc(cfg.credit.designer) + '</strong> (' + esc(cfg.credit.org) + ')</span></div>' +
      '<p class="center small" style="margin:0">© ' + new Date().getFullYear() + ' Saya Sihat · v' + esc(cfg.version) + ' · ' + esc(L({ bm: 'Bukan aplikasi rasmi KKM', en: 'Not an official MOH app' })) + '</p>';
  }

  /* ---------- Tindakan (delegasi acara) ---------- */
  function onClick(e) {
    var a = e.target.closest('[data-action]');
    if (!a) return;
    var act = a.getAttribute('data-action');

    if (act === 'set-age') {
      var pa = profile(); if (!pa) return;
      S.store.setProfile({ name: pa.name, clinicId: pa.clinicId, clinicName: pa.clinicName, age: a.getAttribute('data-age') });
      if (S.cloud) S.cloud.recordVisit();
      if (parseHash().path === '/mula') location.hash = '#/'; else { route(); window.scrollTo(0, 0); }
      S.toast(L({ bm: 'Terima kasih! Selamat belajar.', en: 'Thank you! Enjoy learning.' }));
      return;
    }

    if (act === 'tts') {
      var status = a.parentNode.querySelector('.tts-status') || $('.tts-status', view);
      if (!S.tts.supported) { if (status) status.textContent = t('ttsUnsupported'); S.toast(t('ttsUnsupported')); return; }
      if (S.tts.isSpeaking()) { S.tts.stop(); resetTts(); return; }
      var root = $('#readable', view);
      var text = S.readableText(root);
      $$('[data-action="tts"]', view).forEach(function (b) { b.textContent = '⏹ ' + t('stopReading'); b.setAttribute('aria-pressed', 'true'); });
      S.tts.speak(text, function (st) {
        if (!status) return;
        if (st === 'noMalay') status.textContent = t('ttsNoMalay');
        else if (st === 'reading') status.textContent = t('ttsReading');
        else if (st === 'unsupported') status.textContent = t('ttsUnsupported');
        else if (st === 'error') { status.textContent = t('ttsError'); resetTts(); }
        else if (st === 'done') { if (status.textContent !== t('ttsError')) status.textContent = ''; resetTts(); }
      });
      return;
    }
    if (act === 'quiz') { return answerTopicQuiz(a); }
    if (act === 'install') {
      if (installEvt) {
        var ev = installEvt; installEvt = null;
        ev.prompt();
        if (ev.userChoice) ev.userChoice.then(function (c) { var ok = c && c.outcome === 'accepted'; if (ok) S.store.setPref('hideInstall', true); route(); if (ok) S.toast(L({ bm: 'Sedang dipasang di telefon anda…', en: 'Installing on your phone…' })); }).catch(function () { });
      } else if (parseHash().path !== '/pasang') { location.hash = '#/pasang'; }
      return;
    }
    if (act === 'hide-install') {
      S.store.setPref('hideInstall', true);
      var card = a.closest('.install-card'); if (card) card.remove();
      S.toast(L({ bm: 'Boleh dipasang kemudian melalui Tetapan → Pasang di telefon.', en: 'You can install later via Settings → Install on your phone.' }));
      return;
    }
    if (act === 'pref') {
      var k = a.getAttribute('data-pref'), v = a.getAttribute('data-val');
      if (v === 'true') v = true; else if (v === 'false') v = false;
      S.store.setPref(k, v);
      S.applyPrefs();
      if (k === 'lang') { renderChrome(); S.rebuildSearch(); }
      route();
      var again = $('[data-pref="' + k + '"][data-val="' + a.getAttribute('data-val') + '"]', view);
      if (again) again.focus();
      return;
    }
    if (act === 'reset') {
      if (window.confirm(t('deleteConfirm'))) {
        S.store.reset(); S.applyPrefs(); renderChrome(); S.rebuildSearch();
        if (parseHash().path !== '/' && parseHash().path !== '') { location.hash = '#/'; setTimeout(function () { S.toast(t('deleted')); }, 60); }
        else { route(); S.toast(t('deleted')); }
      }
      return;
    }
    if (act === 'random-tip') {
      var tips = D.tips; var x = tips[Math.floor(Math.random() * tips.length)];
      $('#tip-text').textContent = L(x.text); $('#tip-cat').textContent = L(tipCat(x.cat).name);
      $('#tip-text').focus && $('#tip-text').setAttribute('tabindex', '-1');
      return;
    }
    if (act === 'tip-filter') {
      tipFilter = a.getAttribute('data-cat');
      $$('[data-action="tip-filter"]', view).forEach(function (b) { b.setAttribute('aria-pressed', String(b === a)); });
      $('#tip-list').innerHTML = R._listTips();
      return;
    }
  }
  function resetTts() {
    $$('[data-action="tts"]', view).forEach(function (b) { b.textContent = t('readToMe'); b.setAttribute('aria-pressed', 'false'); });
  }

  function answerTopicQuiz(btn) {
    var wrap = btn.closest('.quiz'); var key = wrap.getAttribute('data-quiz');
    var qi = +btn.getAttribute('data-qi'), oi = +btn.getAttribute('data-oi');
    var id = key.split(':')[1];
    var d = byId(D.diseases, id); if (!d) return;
    var q = d.quiz[qi];
    var qEl = btn.closest('.quiz-q');
    if (qEl.getAttribute('data-done')) return;
    qEl.setAttribute('data-done', oi === q.a ? '1' : '0');
    $$('.opt', qEl).forEach(function (b) { var bi = +b.getAttribute('data-oi'); b.disabled = true; if (bi === q.a) markOpt(b, true); else if (bi === oi) markOpt(b, false); });
    S.beep(oi === q.a);
    $('.fb', qEl).innerHTML = feedback(oi === q.a, q.e, q.o[q.a]);
    var all = $$('.quiz-q', wrap);
    var done = all.filter(function (x) { return x.getAttribute('data-done'); });
    if (done.length === all.length) {
      var correct = done.filter(function (x) { return x.getAttribute('data-done') === '1'; }).length;
      S.store.markTopicQuiz(id, correct);
      var fresh = S.checkBadges();
      $('.quiz-sum', wrap).innerHTML = '<div class="feedback feedback--info"><strong>' + icon('star') + esc(L({ bm: 'Kuiz selesai: ', en: 'Quiz complete: ' }) + correct + '/' + all.length) + '</strong>+' + (correct * 10) + ' ' + esc(t('pointsEarned')) + '. ' + esc(L({ bm: 'Teruskan belajar!', en: 'Keep learning!' })) + '</div>' + badgeHtml(fresh);
    }
  }

  function onChange(e) {
    if (e.target && e.target.id === 'st-clinic') {
      var w = $('#st-other-wrap'), other = e.target.value === 'lain';
      if (w) { w.hidden = !other; if (other) $('#st-other').focus(); }
    }
  }

  function onSubmit(e) {
    var st = e.target.closest('[data-form="start"]');
    if (st) { e.preventDefault(); submitStart(st); return; }
    var f = e.target.closest('[data-form="search"]');
    if (!f) return;
    e.preventDefault();
    var q = $('#q', f).value.trim();
    if (f.getAttribute('data-live')) { renderResults(q); try { history.replaceState(null, '', '#/cari?q=' + encodeURIComponent(q)); } catch (er) { } var r = $('#search-results'); if (r) r.scrollIntoView({ block: 'start' }); }
    else location.hash = '#/cari?q=' + encodeURIComponent(q);
  }

  /* ---------- Mula ---------- */
  function init() {
    view = $('#view');
    S.applyPrefs();
    renderChrome();
    document.addEventListener('click', onClick);
    document.addEventListener('submit', onSubmit);
    document.addEventListener('change', onChange);

    // Kod QR khusus klinik: ...?klinik=kk-segamat
    var clinicToast = '';
    try {
      var sp = new URLSearchParams(location.search);
      var k = sp.get('klinik') || parseHash().params.get('klinik');
      var kc = clinicById(k);
      if (kc) {
        qrClinic = kc.id;
        var p0 = profile();
        if (p0 && p0.clinicId !== kc.id) {
          S.store.setProfile({ name: p0.name, clinicId: kc.id, clinicName: kc.name });
          clinicToast = L({ bm: 'Klinik dikemas kini: ', en: 'Clinic updated: ' }) + kc.name;
        }
      }
      if (sp.has('klinik') && window.history && history.replaceState) history.replaceState(null, '', location.pathname + location.hash);
    } catch (er) { /* abaikan */ }

    window.addEventListener('beforeinstallprompt', function (ev) {
      ev.preventDefault(); installEvt = ev;
      var p = parseHash().path;
      if ((p === '/' || p === '') && !needsStart(p) && !$('.install-card', view)) {
        var mg = $('.module-grid', view), nav = mg && mg.closest('nav'); if (nav) nav.insertAdjacentHTML('afterend', installCard());
      } else if (p === '/pasang') route();
    });
    window.addEventListener('appinstalled', function () { installEvt = null; S.store.setPref('hideInstall', true); var ic = $('.install-card'); if (ic) ic.remove(); S.toast(L({ bm: 'Berjaya dipasang! Buka dari skrin utama.', en: 'Installed! Open it from your home screen.' })); });
    $('#btn-lang').addEventListener('click', function () {
      S.store.setPref('lang', S.lang() === 'bm' ? 'en' : 'bm');
      S.applyPrefs(); renderChrome(); S.rebuildSearch(); route();
    });
    window.addEventListener('hashchange', route);
    route();
    if (clinicToast) S.toast(clinicToast);
    if (S.cloud) { S.cloud.recordVisit(); window.addEventListener('online', function () { S.cloud.recordVisit(); syncAnn(); }); }

    // Aplikasi Web Progresif — hanya melalui HTTPS / localhost
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () { /* abaikan */ });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
