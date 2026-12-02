/* =========================================================
   10 PERMAINAN KESIHATAN
   - Tiada had masa secara lalai (kecuali Kuiz 60 Saat mod bermasa)
   - Bunyi dimatikan secara lalai
   - Tiada pertaruhan, pembelian atau papan pendahulu awam
   - Kemajuan disimpan setempat tanpa maklumat peribadi
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var D = (S.data = S.data || {});
  var esc = function (s) { return S.esc(s); };
  var L = function (o) { return S.L(o); };
  var icon = function (n, x) { return S.icon(n, x); };

  S.GAMES = [
    { id: 'mitos', emoji: '✅', tone: 'green', icon: 'check', minutes: '2–3', title: { bm: 'Mitos atau Fakta?', en: 'Myth or Fact?' }, desc: { bm: 'Teka sama ada kenyataan itu mitos atau fakta.', en: 'Guess whether each statement is a myth or a fact.' }, aliases: ['mitos', 'fakta', 'myth', 'fact'] },
    { id: 'pinggan', emoji: '🍽️', tone: 'orange', icon: 'plate', minutes: '2–4', title: { bm: 'Jom Bina Pinggan Sihat', en: 'Build a Healthy Plate' }, desc: { bm: 'Susun makanan ikut konsep Suku-Suku-Separuh.', en: 'Arrange food using the Quarter-Quarter-Half concept.' }, aliases: ['pinggan sihat', 'suku suku separuh', 'healthy plate'] },
    { id: 'aedes', emoji: '🦟', tone: 'green', icon: 'mosquito', minutes: '2–4', title: { bm: 'Pemburu Aedes', en: 'Aedes Hunter' }, desc: { bm: 'Cari tempat pembiakan nyamuk di sekitar rumah.', en: 'Find mosquito breeding sites around the house.' }, aliases: ['aedes', 'nyamuk', 'pemburu aedes'] },
    { id: 'strok', emoji: '🧠', tone: 'red', icon: 'brain', minutes: '2–3', title: { bm: 'Kenali Tanda Strok', en: 'Know the Stroke Signs' }, desc: { bm: 'Belajar F.A.S.T. dan uji diri anda.', en: 'Learn F.A.S.T. and test yourself.' }, aliases: ['fast', 'strok', 'stroke'] },
    { id: 'padankan', emoji: '🧩', tone: 'purple', icon: 'puzzle', minutes: '3–5', title: { bm: 'Padankan Penyakit', en: 'Match the Disease' }, desc: { bm: 'Padankan penyakit dengan cara pencegahannya.', en: 'Match each disease with how to prevent it.' }, aliases: ['padan', 'memory', 'match'] },
    { id: 'cucitangan', emoji: '🧼', tone: 'blue', icon: 'hand', minutes: '1–2', title: { bm: 'Jom Cuci Tangan', en: 'Let’s Wash Hands' }, desc: { bm: 'Susun langkah mencuci tangan dengan betul.', en: 'Put the handwashing steps in order.' }, aliases: ['cuci tangan', 'handwashing'] },
    { id: 'pilihmakanan', emoji: '🥗', tone: 'green', icon: 'apple', minutes: '2–3', title: { bm: 'Pilih Makanan Sihat', en: 'Pick the Healthier Food' }, desc: { bm: 'Pilih hidangan Malaysia yang lebih sihat.', en: 'Choose the healthier Malaysian dish.' }, aliases: ['pilih makanan', 'makanan sihat', 'food choice'] },
    { id: 'roda', emoji: '🎡', tone: 'yellow', icon: 'wheel', minutes: '2–4', title: { bm: 'Roda Ilmu Kesihatan', en: 'Health Knowledge Wheel' }, desc: { bm: 'Putar roda untuk memilih topik soalan.', en: 'Spin the wheel to pick a question topic.' }, aliases: ['roda', 'wheel', 'putar'] },
    { id: 'kuiz60', emoji: '⏱️', tone: 'teal', icon: 'timer', minutes: '1–5', title: { bm: 'Kuiz Kesihatan 60 Saat', en: '60-Second Health Quiz' }, desc: { bm: 'Pilih tahap dan mod — dengan atau tanpa masa.', en: 'Choose level and mode — timed or untimed.' }, aliases: ['kuiz', 'quiz', '60 saat'] },
    { id: 'detektif', emoji: '🕵️', tone: 'blue', icon: 'detective', minutes: '3–4', title: { bm: 'Detektif Kesihatan', en: 'Health Detective' }, desc: { bm: 'Selesaikan kes harian — apa tindakan terbaik?', en: 'Solve everyday cases — what is the best action?' }, aliases: ['detektif', 'senario', 'detective'] }
  ];

  /* ---------- Utiliti ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a, n) { return shuffle(a).slice(0, n); }
  var cleanups = [];
  S.stopGame = function () { cleanups.forEach(function (fn) { try { fn(); } catch (e) { } }); cleanups = []; };
  function onCleanup(fn) { cleanups.push(fn); }
  function byId(arr, id) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; return null; }
  function T(bm, en) { return L({ bm: bm, en: en }); }

  /* Kerangka permainan */
  function shell(root, g, help) {
    root.innerHTML =
      '<div class="game-shell"><div class="game-top"><span class="game-card__art tone-' + g.tone + '" style="width:2.6rem;height:2.6rem;font-size:1.4rem;border-radius:12px" aria-hidden="true">' + g.emoji + '</span>' +
      '<h1 class="game-top__title" style="font-size:1.1rem;margin:0">' + esc(L(g.title)) + '</h1><span class="game-top__stat" id="g-stat" aria-live="off"></span></div>' +
      (help ? '<p class="game-help small">' + icon('info', 'width="18" height="18"') + '<span>' + esc(help) + '</span></p>' : '') +
      '<div class="game-body" id="g-body"></div>' +
      '<div class="game-actions"><button type="button" class="btn btn--ghost" data-g="restart">' + icon('refresh') + esc(S.t('restart')) + '</button>' +
      '<a class="btn btn--ghost" href="#/main">' + icon('x') + esc(S.t('exit')) + '</a></div></div>';
    var body = root.querySelector('#g-body');
    var statEl = root.querySelector('#g-stat');
    root.onclick = function (e) {
      if (e.target.closest('[data-g="restart"]')) { S.stopGame(); S.startGame(g.id, root); }
    };
    return {
      body: body,
      stat: function (txt) { statEl.textContent = txt; },
      bar: function (frac) { return '<div class="progress-bar" role="progressbar" aria-label="' + esc(T('Kemajuan permainan', 'Game progress')) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Math.round(frac * 100) + '"><span style="width:' + Math.round(frac * 100) + '%"></span></div>'; }
    };
  }

  /* Skrin keputusan */
  function finish(sh, g, res) {
    S.store.recordGame(g.id, res.score, !!res.completed, res.correct || 0);
    var fresh = S.checkBadges();
    var pts = (res.correct || 0) * 10 + (res.completed ? 20 : 5);
    var ratio = res.total ? res.score / res.total : 1;
    var msg = ratio >= 0.8 ? T('Hebat! Anda memang bijak kesihatan.', 'Excellent! You really know your health.') : ratio >= 0.5 ? T('Bagus! Teruskan belajar.', 'Well done! Keep learning.') : T('Usaha yang baik! Setiap cubaan menambah ilmu.', 'Good effort! Every try adds knowledge.');
    sh.stat('');
    sh.body.innerHTML = '<div class="result" role="status"><div class="result__art">' + S.trophyArt() + '</div>' +
      (res.total ? '<p class="result__score">' + res.score + ' / ' + res.total + '</p>' : '') +
      (res.extra ? '<p><strong>' + esc(res.extra) + '</strong></p>' : '') +
      '<p>' + esc(msg) + '</p><span class="result__points">⭐ +' + pts + ' ' + esc(S.t('pointsEarned')) + '</span>' +
      (res.lesson ? '<div class="feedback feedback--info" style="text-align:left"><strong>' + icon('bulb') + esc(T('Ingat', 'Remember')) + '</strong>' + esc(res.lesson) + '</div>' : '') +
      S.badgeHtml(fresh) +
      '<div class="btn-row"><button type="button" class="btn" data-g="restart">' + icon('refresh') + esc(S.t('playAgain')) + '</button><a class="btn btn--ghost" href="#/main">' + icon('game') + esc(S.t('otherGames')) + '</a></div></div>';
    var b = sh.body.querySelector('[data-g="restart"]'); if (b) b.focus();
  }

  /* Soalan aneka pilihan (pilihan dirawakkan) */
  function mcq(container, q, pre, onAnswered, onNext, nextLabel) {
    var order = shuffle(q.o.map(function (_, i) { return i; }));
    container.innerHTML = (pre || '') + '<p class="quiz-q__text">' + esc(q.q) + '</p><div class="options">' +
      order.map(function (oi, pos) {
        return '<button type="button" class="opt" data-oi="' + oi + '"><span class="opt__key">' + 'ABCD'[pos] + '</span><span>' + esc(q.o[oi]) + '</span><span class="opt__mark"></span></button>';
      }).join('') + '</div><div class="mcq-fb" aria-live="polite"></div>';
    var done = false;
    container.onclick = function (e) {
      var b = e.target.closest('.opt');
      if (b && !done) {
        done = true;
        var oi = +b.getAttribute('data-oi'); var ok = oi === q.a;
        Array.prototype.forEach.call(container.querySelectorAll('.opt'), function (x) {
          x.disabled = true; var xi = +x.getAttribute('data-oi');
          if (xi === q.a) S.markOpt(x, true); else if (x === b) S.markOpt(x, false);
        });
        S.beep(ok);
        if (onAnswered) onAnswered(ok);
        var fb = container.querySelector('.mcq-fb');
        fb.innerHTML = S.feedback(ok, q.e, q.o[q.a]) + '<div class="btn-row"><button type="button" class="btn btn--accent" data-next>' + esc(nextLabel || S.t('next')) + ' ' + icon('arrowRight') + '</button></div>';
        fb.querySelector('[data-next]').focus();
        return;
      }
      if (e.target.closest('[data-next]')) onNext();
    };
  }

  var RUN = {};

  /* =============== 1. Mitos atau Fakta =============== */
  RUN.mitos = function (root, g) {
    var sh = shell(root, g, T('Baca kenyataan dan pilih MITOS atau FAKTA. Tiada had masa.', 'Read the statement and choose MYTH or FACT. No time limit.'));
    var N = 10, items = pick(D.myths, N), i = 0, score = 0, answered = false;
    function show() {
      answered = false;
      var it = items[i];
      sh.stat(S.t('question') + ' ' + (i + 1) + '/' + N + ' · ' + S.t('score') + ' ' + score);
      sh.body.innerHTML = sh.bar(i / N) + '<p class="statement">“' + esc(it.s) + '”</p>' +
        '<div class="mf-buttons" role="group" aria-label="' + esc(T('Pilih jawapan', 'Choose an answer')) + '"><button type="button" class="btn mf-btn mf-btn--mitos" data-mf="0">✗ ' + esc(T('MITOS', 'MYTH')) + '<small>' + esc(T('Tidak benar', 'Not true')) + '</small></button>' +
        '<button type="button" class="btn mf-btn mf-btn--fakta" data-mf="1">✓ ' + esc(T('FAKTA', 'FACT')) + '<small>' + esc(T('Benar', 'True')) + '</small></button></div><div id="mf-fb" aria-live="polite"></div>';
    }
    sh.body.onclick = function (e) {
      var b = e.target.closest('[data-mf]');
      if (b && !answered) {
        answered = true;
        var it = items[i], choseFact = b.getAttribute('data-mf') === '1', ok = choseFact === it.fact;
        if (ok) score++;
        S.beep(ok);
        Array.prototype.forEach.call(sh.body.querySelectorAll('[data-mf]'), function (x) { x.disabled = true; x.setAttribute('aria-disabled', 'true'); });
        b.style.outline = '4px solid ' + (ok ? '#1E7B3A' : '#B3261E');
        var ans = it.fact ? T('FAKTA', 'FACT') : T('MITOS', 'MYTH');
        sh.body.querySelector('#mf-fb').innerHTML = '<div class="feedback ' + (ok ? 'feedback--ok' : 'feedback--no') + '"><strong>' + icon(ok ? 'check' : 'info') + esc(ok ? T('Betul! Ini ialah ', 'Correct! This is a ') + ans + '.' : T('Hampir! Sebenarnya ini ', 'Almost! This is actually a ') + ans + '.') + '</strong>' + esc(it.e) + '</div>' +
          '<div class="btn-row"><button type="button" class="btn btn--accent" data-next>' + esc(i + 1 < N ? S.t('next') : S.t('finish')) + ' ' + icon('arrowRight') + '</button></div>';
        sh.stat(S.t('question') + ' ' + (i + 1) + '/' + N + ' · ' + S.t('score') + ' ' + score);
        sh.body.querySelector('[data-next]').focus();
        return;
      }
      if (e.target.closest('[data-next]')) {
        i++;
        if (i < N) show(); else finish(sh, g, { score: score, total: N, correct: score, completed: true, lesson: T('Semak maklumat kesihatan daripada sumber yang dipercayai seperti KKM sebelum berkongsi.', 'Check health information from trusted sources such as the Ministry of Health before sharing.') });
      }
    };
    show();
  };

  /* =============== 2. Jom Bina Pinggan Sihat =============== */
  var ZONES = {
    veg: { name: { bm: 'Separuh: Sayur & Buah', en: 'Half: Vegetables & Fruit' }, group: { bm: 'sayur atau buah', en: 'a vegetable or fruit' }, slots: [[62, 102], [104, 78], [52, 150], [100, 128], [64, 200], [106, 178], [118, 226], [124, 104]] },
    protein: { name: { bm: 'Suku: Protein', en: 'Quarter: Protein' }, group: { bm: 'sumber protein', en: 'a protein source' }, slots: [[184, 78], [232, 98], [186, 116], [222, 60]] },
    carb: { name: { bm: 'Suku: Karbohidrat', en: 'Quarter: Carbohydrate' }, group: { bm: 'sumber karbohidrat', en: 'a carbohydrate source' }, slots: [[178, 224], [226, 222], [198, 260], [172, 258]] }
  };
  function plateSvg() {
    return '<svg viewBox="0 0 300 300" role="group" aria-label="' + esc(T('Pinggan dengan tiga bahagian', 'Plate with three sections')) + '">' +
      '<circle cx="150" cy="150" r="146" fill="#E7EEF0"/><circle cx="150" cy="150" r="138" fill="#fff" stroke="#C8D6D9" stroke-width="3"/>' +
      '<g class="plate-zone" data-zone="veg" role="button" tabindex="0" aria-label="' + esc(L(ZONES.veg.name)) + '"><path class="zone-fill" d="M150 22 A128 128 0 0 0 150 278 Z" fill="#DDF3E3" stroke="#2E9150" stroke-width="2"/>' +
      '<text x="88" y="250" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="13" font-weight="800" fill="#17602D">' + esc(T('SEPARUH', 'HALF')) + '</text>' +
      '<text x="88" y="266" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#17602D">' + esc(T('Sayur & Buah', 'Veg & Fruit')) + '</text></g>' +
      '<g class="plate-zone" data-zone="protein" role="button" tabindex="0" aria-label="' + esc(L(ZONES.protein.name)) + '"><path class="zone-fill" d="M150 150 L150 22 A128 128 0 0 1 278 150 Z" fill="#FFE6CC" stroke="#D96A0B" stroke-width="2"/>' +
      '<text x="216" y="130" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="800" fill="#8A4300">' + esc(T('SUKU', 'QUARTER')) + '</text>' +
      '<text x="216" y="143" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#8A4300">Protein</text></g>' +
      '<g class="plate-zone" data-zone="carb" role="button" tabindex="0" aria-label="' + esc(L(ZONES.carb.name)) + '"><path class="zone-fill" d="M150 150 L278 150 A128 128 0 0 1 150 278 Z" fill="#FFF4CC" stroke="#B88A00" stroke-width="2"/>' +
      '<text x="216" y="168" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="12" font-weight="800" fill="#6B4B00">' + esc(T('SUKU', 'QUARTER')) + '</text>' +
      '<text x="216" y="181" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="11" font-weight="700" fill="#6B4B00">' + esc(T('Karbohidrat', 'Carbs')) + '</text></g>' +
      '<g id="placed" pointer-events="none"></g></svg>';
  }
  RUN.pinggan = function (root, g) {
    var sh = shell(root, g, T('Ketik makanan, kemudian ketik bahagian pinggan. Anda juga boleh seret makanan ke pinggan.', 'Tap a food, then tap a part of the plate. You can also drag food onto the plate.'));
    var foods = function () {
      var c = pick(D.plateFoods.filter(function (f) { return f.z === 'carb'; }), 3);
      var p = pick(D.plateFoods.filter(function (f) { return f.z === 'protein'; }), 3);
      var v = pick(D.plateFoods.filter(function (f) { return f.z === 'veg'; }), 6);
      return shuffle(c.concat(p, v)).map(function (f, i) { return Object.assign({ k: i }, f); });
    }();
    var total = foods.length, placed = 0, firstTry = 0, selected = null, tried = {};
    var used = { veg: 0, protein: 0, carb: 0 };
    sh.body.innerHTML = '<div id="pg-bar"></div><div class="plate-wrap">' + plateSvg() + '</div>' +
      '<div id="pg-fb" aria-live="polite"></div><p class="center small muted" style="margin:.3rem 0 0">' + esc(T('Makanan untuk disusun:', 'Foods to arrange:')) + '</p>' +
      '<div class="food-tray" id="tray">' + foods.map(function (f) { return '<button type="button" class="food" data-k="' + f.k + '" aria-pressed="false"><span class="emo" aria-hidden="true">' + f.emo + '</span>' + esc(f.n) + '</button>'; }).join('') + '</div>';
    var tray = sh.body.querySelector('#tray'), fb = sh.body.querySelector('#pg-fb'), placedG = sh.body.querySelector('#placed');
    function upd() { sh.stat(placed + '/' + total); sh.body.querySelector('#pg-bar').innerHTML = sh.bar(placed / total); }
    upd();
    function select(k) {
      selected = k;
      Array.prototype.forEach.call(tray.querySelectorAll('.food'), function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-k') === k)); });
      Array.prototype.forEach.call(sh.body.querySelectorAll('.plate-zone'), function (z) { z.classList.toggle('is-target', k !== null); });
    }
    function drop(k, zone) {
      var f = foods.filter(function (x) { return x.k === k; })[0];
      if (!f) return;
      var ok = f.z === zone;
      S.beep(ok);
      if (ok) {
        if (!tried[k]) firstTry++;
        placed++;
        var slot = ZONES[zone].slots[used[zone] % ZONES[zone].slots.length]; used[zone]++;
        placedG.insertAdjacentHTML('beforeend', '<text x="' + slot[0] + '" y="' + slot[1] + '" text-anchor="middle" font-size="30">' + f.emo + '</text>');
        var btn = tray.querySelector('[data-k="' + k + '"]'); if (btn) btn.remove();
        fb.innerHTML = '<div class="feedback feedback--ok"><strong>' + icon('check') + esc(T('Betul!', 'Correct!')) + '</strong>' + esc(f.n + T(' ialah ', ' is ') + L(ZONES[zone].group) + T(' — letak di bahagian ', ' — it goes in ') + L(ZONES[zone].name) + '.') + '</div>';
        select(null); upd();
        if (placed === total) {
          setTimeout(function () {
            finish(sh, g, { score: firstTry, total: total, correct: firstTry, completed: true, extra: T('Pinggan anda lengkap!', 'Your plate is complete!'), lesson: T('Pinggan Sihat Malaysia: separuh sayur dan buah, suku karbohidrat (pilih bijirin penuh jika boleh), suku protein. Pilih air kosong sebagai minuman.', 'Malaysian Healthy Plate: half vegetables and fruit, a quarter carbohydrate (choose whole grains when possible), a quarter protein. Choose plain water to drink.') });
          }, S.reducedMotion() ? 0 : 900);
        } else { var nb = tray.querySelector('.food'); if (nb) nb.focus(); }
      } else {
        tried[k] = true;
        fb.innerHTML = '<div class="feedback feedback--no"><strong>' + icon('info') + esc(T('Belum tepat.', 'Not quite.')) + '</strong>' + esc(f.n + T(' ialah ', ' is ') + L(ZONES[f.z].group) + T('. Cuba letak di bahagian lain.', '. Try another section.')) + '</div>';
      }
    }
    tray.addEventListener('click', function (e) {
      var b = e.target.closest('.food'); if (!b || b._dragged) { if (b) b._dragged = false; return; }
      var k = +b.getAttribute('data-k'); select(selected === k ? null : k);
    });
    sh.body.querySelector('svg').addEventListener('click', function (e) {
      var z = e.target.closest('.plate-zone'); if (!z) return;
      if (selected === null) { fb.innerHTML = '<div class="feedback feedback--info"><strong>' + icon('info') + esc(T('Pilih makanan dahulu.', 'Pick a food first.')) + '</strong>' + esc(T('Ketik satu makanan di bawah, kemudian ketik bahagian pinggan.', 'Tap a food below, then tap a section of the plate.')) + '</div>'; return; }
      drop(selected, z.getAttribute('data-zone'));
    });
    sh.body.querySelector('svg').addEventListener('keydown', function (e) {
      var z = e.target.closest('.plate-zone'); if (!z) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); z.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
    });
    /* Seret & lepas (tetikus & sentuhan) */
    var drag = null;
    tray.addEventListener('pointerdown', function (e) {
      var b = e.target.closest('.food'); if (!b) return;
      drag = { b: b, k: +b.getAttribute('data-k'), x: e.clientX, y: e.clientY, ghost: null, id: e.pointerId };
    });
    function move(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (!drag.ghost && Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 10) {
        drag.ghost = drag.b.cloneNode(true); drag.ghost.classList.add('drag-ghost'); document.body.appendChild(drag.ghost);
        drag.b.classList.add('is-dragging'); select(drag.k);
      }
      if (drag.ghost) { drag.ghost.style.left = e.clientX + 'px'; drag.ghost.style.top = e.clientY + 'px'; e.preventDefault(); }
    }
    function up(e) {
      if (!drag || e.pointerId !== drag.id) return;
      if (drag.ghost) {
        drag.ghost.remove(); drag.b.classList.remove('is-dragging'); drag.b._dragged = true;
        (function (bb) { setTimeout(function () { bb._dragged = false; }, 60); })(drag.b);
        var el = document.elementFromPoint(e.clientX, e.clientY);
        var z = el && el.closest && el.closest('.plate-zone');
        if (z) drop(drag.k, z.getAttribute('data-zone'));
      }
      drag = null;
    }
    document.addEventListener('pointermove', move, { passive: false });
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', up);
    onCleanup(function () { document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); var gh = document.querySelector('.drag-ghost'); if (gh) gh.remove(); });
  };

  /* =============== 3. Pemburu Aedes =============== */
  var SPOTS = [
    { id: 'longkang', breed: true, label: { bm: 'Longkang bumbung tersumbat', en: 'Blocked roof gutter' }, tip: { bm: 'Bersihkan daun dan sampah dari longkang bumbung supaya air mengalir.', en: 'Clear leaves and debris from roof gutters so water flows.' }, ring: '<rect class="hs-ring" x="12" y="92" width="226" height="22" rx="8"/>',
      art: '<rect x="18" y="98" width="214" height="10" rx="4" fill="#8E9A9D"/><rect x="196" y="99" width="34" height="6" rx="3" fill="#6EC6E8"/><ellipse cx="60" cy="98" rx="9" ry="4" fill="#4E9A3E"/><ellipse cx="120" cy="97" rx="10" ry="4" fill="#6AB04C"/><ellipse cx="170" cy="98" rx="8" ry="3.5" fill="#4E9A3E"/>' },
    { id: 'pasu', breed: true, label: { bm: 'Piring pasu bunga bertakung air', en: 'Flowerpot saucer with water' }, tip: { bm: 'Buang air dalam piring pasu sekurang-kurangnya seminggu sekali, atau isi piring dengan pasir.', en: 'Empty pot saucers at least weekly, or fill them with sand.' }, ring: '<rect class="hs-ring" x="146" y="160" width="40" height="56" rx="8"/>',
      art: '<ellipse cx="166" cy="168" rx="9" ry="14" fill="#3FAE62"/><ellipse cx="157" cy="174" rx="6" ry="11" fill="#2E9150" transform="rotate(-25 157 174)"/><ellipse cx="175" cy="174" rx="6" ry="11" fill="#2E9150" transform="rotate(25 175 174)"/><path d="M153 186h26l-4 20h-18z" fill="#D9734A"/><ellipse cx="166" cy="208" rx="17" ry="4.5" fill="#B85A35"/><ellipse cx="166" cy="207" rx="13" ry="2.6" fill="#6EC6E8"/>' },
    { id: 'tong', breed: true, label: { bm: 'Tong air tidak bertutup', en: 'Uncovered water drum' }, tip: { bm: 'Tutup rapat bekas simpanan air dan sental dindingnya setiap minggu.', en: 'Cover water containers tightly and scrub their walls weekly.' }, ring: '<rect class="hs-ring" x="34" y="218" width="50" height="64" rx="8"/>',
      art: '<rect x="40" y="228" width="38" height="48" rx="5" fill="#3B7FC4"/><path d="M40 240h38M40 262h38" stroke="#2C6299" stroke-width="2"/><ellipse cx="59" cy="228" rx="19" ry="6" fill="#2C6299"/><ellipse cx="59" cy="229" rx="15" ry="4" fill="#7FD3F0"/>' },
    { id: 'tayar', breed: true, label: { bm: 'Tayar buruk', en: 'Discarded tyre' }, tip: { bm: 'Buang tayar terpakai, atau simpan di tempat berbumbung supaya air tidak bertakung.', en: 'Dispose of old tyres, or store them under cover so water cannot collect.' }, ring: '<rect class="hs-ring" x="256" y="244" width="72" height="44" rx="12"/>',
      art: '<ellipse cx="292" cy="268" rx="32" ry="17" fill="#2B2B2B"/><ellipse cx="292" cy="266" rx="17" ry="8" fill="#555"/><ellipse cx="292" cy="268" rx="14" ry="5.5" fill="#7FD3F0"/>' },
    { id: 'botol', breed: true, label: { bm: 'Botol dan tin terbuang', en: 'Discarded bottles and cans' }, tip: { bm: 'Buang botol dan tin ke dalam tong sampah bertutup atau kitar semula.', en: 'Put bottles and cans in a covered bin or recycle them.' }, ring: '<rect class="hs-ring" x="176" y="260" width="66" height="36" rx="8"/>',
      art: '<rect x="184" y="276" width="26" height="10" rx="4" fill="#4CAF7A" transform="rotate(-12 197 281)"/><rect x="180" y="277" width="7" height="6" rx="2" fill="#3A8F62" transform="rotate(-12 183 280)"/><rect x="218" y="268" width="14" height="20" rx="3" fill="#B0BEC5"/><ellipse cx="225" cy="268" rx="7" ry="2.5" fill="#7FD3F0"/><path d="M220 276h10" stroke="#E53935" stroke-width="3"/>' },
    { id: 'tempurung', breed: true, label: { bm: 'Tempurung kelapa', en: 'Coconut shell' }, tip: { bm: 'Terbalikkan atau buang tempurung dan bekas plastik yang boleh menakung air.', en: 'Turn over or discard coconut shells and plastic containers that can hold water.' }, ring: '<rect class="hs-ring" x="210" y="224" width="40" height="26" rx="8"/>',
      art: '<path d="M214 234a16 9 0 0 0 32 0z" fill="#7A4A2A"/><ellipse cx="230" cy="234" rx="16" ry="4" fill="#5C3720"/><ellipse cx="230" cy="234" rx="12" ry="2.6" fill="#7FD3F0"/>' },
    { id: 'baldi', breed: true, label: { bm: 'Baldi terbiar berisi air', en: 'Abandoned bucket with water' }, tip: { bm: 'Terbalikkan baldi dan bekas yang tidak digunakan.', en: 'Turn unused buckets and containers upside down.' }, ring: '<rect class="hs-ring" x="140" y="228" width="40" height="42" rx="8"/>',
      art: '<path d="M146 238h28l-4 26h-20z" fill="#F28C28"/><ellipse cx="160" cy="238" rx="14" ry="4" fill="#C86B12"/><ellipse cx="160" cy="238" rx="11" ry="2.6" fill="#7FD3F0"/><path d="M146 238c0-12 28-12 28 0" fill="none" stroke="#8A4300" stroke-width="2"/>' },
    { id: 'tangki', breed: false, label: { bm: 'Tangki air bertutup rapat', en: 'Tightly covered water tank' }, tip: { bm: 'Bagus! Tangki yang bertutup rapat menghalang nyamuk bertelur. Pastikan penutupnya sentiasa rapat.', en: 'Good! A tightly covered tank stops mosquitoes laying eggs. Keep the lid closed.' }, ring: '<rect class="hs-ring" x="90" y="222" width="44" height="60" rx="8"/>',
      art: '<rect x="95" y="232" width="34" height="44" rx="5" fill="#9AA5A8"/><ellipse cx="112" cy="232" rx="18" ry="6" fill="#56606A"/><rect x="106" y="223" width="12" height="6" rx="2" fill="#3E4A52"/>' },
    { id: 'pokok', breed: false, label: { bm: 'Pokok di tanah', en: 'Tree in the ground' }, tip: { bm: 'Pokok di tanah biasa bukan tempat pembiakan — tetapi periksa tumbuhan berdaun lebar yang boleh menakung air di celah daun.', en: 'A tree in the ground is not a breeding site — but check broad-leaved plants that hold water in their leaf joints.' }, ring: '<rect class="hs-ring" x="286" y="104" width="68" height="112" rx="12"/>',
      art: '<rect x="314" y="160" width="12" height="52" rx="3" fill="#8A5A36"/><circle cx="320" cy="140" r="28" fill="#3FAE62"/><circle cx="300" cy="152" r="16" fill="#2E9150"/><circle cx="340" cy="150" r="17" fill="#2E9150"/>' },
    { id: 'tongsampah', breed: false, label: { bm: 'Tong sampah bertutup', en: 'Covered rubbish bin' }, tip: { bm: 'Bagus! Tong sampah bertutup menghalang sampah daripada menakung air hujan.', en: 'Good! A covered bin keeps rubbish from collecting rainwater.' }, ring: '<rect class="hs-ring" x="238" y="168" width="36" height="44" rx="8"/>',
      art: '<path d="M243 182h26l-3 26h-20z" fill="#2E7D5B"/><rect x="241" y="176" width="30" height="7" rx="3" fill="#1F5C42"/><rect x="252" y="172" width="8" height="5" rx="2" fill="#1F5C42"/>' }
  ];
  function aedesScene() {
    return '<svg viewBox="0 0 360 300" role="group" aria-label="' + esc(T('Rumah dan halaman. Cari tempat pembiakan nyamuk Aedes.', 'House and garden. Find Aedes breeding sites.')) + '">' +
      '<rect width="360" height="300" fill="#E8F4FB"/><circle cx="318" cy="36" r="18" fill="#FFD9A8"/>' +
      '<path d="M0 60c30-8 50 4 80-2s40-12 70-4" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/>' +
      '<rect y="208" width="360" height="92" fill="#CDEBC0"/><path d="M110 300c8-30 20-60 26-92h22c4 32 14 62 24 92z" fill="#E9DCC4"/>' +
      '<rect x="30" y="104" width="190" height="106" fill="#FFF7E8" stroke="#8A6B4A" stroke-width="2.5"/>' +
      '<path d="M18 104 125 48 232 104z" fill="#D9734A" stroke="#9E4E2E" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="222" y="106" width="6" height="100" fill="#8E9A9D"/>' +
      '<rect x="48" y="128" width="40" height="32" rx="3" fill="#BFE1F7" stroke="#8A6B4A" stroke-width="2"/><path d="M68 128v32M48 144h40" stroke="#8A6B4A" stroke-width="1.6"/>' +
      '<rect x="112" y="150" width="32" height="60" rx="3" fill="#B5835A" stroke="#8A6B4A" stroke-width="2"/><circle cx="138" cy="182" r="2.2" fill="#6B4B2A"/>' +
      '<rect x="166" y="128" width="40" height="32" rx="3" fill="#BFE1F7" stroke="#8A6B4A" stroke-width="2"/><path d="M186 128v32M166 144h40" stroke="#8A6B4A" stroke-width="1.6"/>' +
      SPOTS.map(function (s) {
        return '<g class="hotspot" data-spot="' + s.id + '" role="button" tabindex="0" aria-label="' + esc(L(s.label)) + '">' + s.art + s.ring + '<g class="hs-mark"></g></g>';
      }).join('') + '</svg>';
  }
  RUN.aedes = function (root, g) {
    var sh = shell(root, g, T('Ketik objek di gambar yang boleh menjadi tempat nyamuk Aedes membiak. Tiada had masa.', 'Tap objects in the picture where Aedes mosquitoes could breed. No time limit.'));
    var targets = SPOTS.filter(function (s) { return s.breed; }).length;
    var found = {}, wrong = 0, checked = {};
    sh.body.innerHTML = '<div id="ae-bar"></div><div class="scene-wrap">' + aedesScene() + '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn--ghost" data-hint>' + icon('bulb') + esc(T('Petunjuk', 'Hint')) + '</button></div>' +
      '<div id="ae-fb" aria-live="polite"></div><ul class="found-list" id="ae-list" aria-label="' + esc(T('Tempat pembiakan ditemui', 'Breeding sites found')) + '"></ul>';
    var fb = sh.body.querySelector('#ae-fb');
    function upd() { var n = Object.keys(found).length; sh.stat(T('Ditemui ', 'Found ') + n + '/' + targets); sh.body.querySelector('#ae-bar').innerHTML = sh.bar(n / targets); }
    upd();
    function mark(el, ok) {
      var r = el.querySelector('.hs-ring'); var bb = r.getBBox();
      el.querySelector('.hs-mark').innerHTML = '<circle cx="' + (bb.x + bb.width - 4) + '" cy="' + (bb.y + 4) + '" r="10" fill="' + (ok ? '#1E7B3A' : '#3B7FC4') + '" stroke="#fff" stroke-width="2"/>' +
        (ok ? '<path d="m' + (bb.x + bb.width - 9) + ' ' + (bb.y + 4) + ' 3.5 3.5 6.5-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : '<text x="' + (bb.x + bb.width - 4) + '" y="' + (bb.y + 8.5) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Arial">i</text>');
    }
    function choose(el) {
      var s = byId(SPOTS, el.getAttribute('data-spot'));
      Array.prototype.forEach.call(sh.body.querySelectorAll('.hotspot.is-hint'), function (h) { h.classList.remove('is-hint'); });
      if (s.breed) {
        if (found[s.id]) { fb.innerHTML = '<div class="feedback feedback--info"><strong>' + icon('info') + esc(T('Sudah ditemui.', 'Already found.')) + '</strong>' + esc(L(s.tip)) + '</div>'; return; }
        found[s.id] = true; el.classList.add('is-found'); mark(el, true); S.beep(true);
        sh.body.querySelector('#ae-list').insertAdjacentHTML('beforeend', '<li class="chip chip--ok">' + icon('check') + esc(L(s.label)) + '</li>');
        fb.innerHTML = '<div class="feedback feedback--ok"><strong>' + icon('check') + esc(T('Jumpa! ', 'Found it! ') + L(s.label)) + '</strong>' + esc(T('Cara atasi: ', 'What to do: ') + L(s.tip)) + '</div>';
        upd();
        if (Object.keys(found).length === targets) {
          setTimeout(function () {
            finish(sh, g, { score: Math.max(0, targets - wrong), total: targets, correct: targets, completed: true, extra: T('Semua tempat pembiakan ditemui!', 'All breeding sites found!'), lesson: T('Luangkan 10 minit seminggu untuk mencari dan memusnahkan tempat pembiakan nyamuk Aedes di dalam dan di sekitar rumah.', 'Spend 10 minutes a week finding and destroying Aedes breeding sites in and around your home.') });
          }, S.reducedMotion() ? 0 : 1200);
        }
      } else {
        if (!checked[s.id]) { wrong++; checked[s.id] = true; }
        mark(el, false); S.beep(false);
        fb.innerHTML = '<div class="feedback feedback--no"><strong>' + icon('info') + esc(T('Bukan tempat pembiakan: ', 'Not a breeding site: ') + L(s.label)) + '</strong>' + esc(L(s.tip)) + '</div>';
      }
    }
    var svg = sh.body.querySelector('svg');
    svg.addEventListener('click', function (e) { var h = e.target.closest('.hotspot'); if (h) choose(h); });
    svg.addEventListener('keydown', function (e) { var h = e.target.closest('.hotspot'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(h); } });
    sh.body.querySelector('[data-hint]').addEventListener('click', function () {
      var left = SPOTS.filter(function (s) { return s.breed && !found[s.id]; });
      if (!left.length) return;
      var s = left[Math.floor(Math.random() * left.length)];
      var el = svg.querySelector('[data-spot="' + s.id + '"]'); el.classList.add('is-hint');
      fb.innerHTML = '<div class="feedback feedback--info"><strong>' + icon('bulb') + esc(T('Petunjuk', 'Hint')) + '</strong>' + esc(T('Lihat objek yang ditanda dengan garis putus-putus oren.', 'Look at the object marked with an orange dashed line.')) + '</div>';
    });
  };

  /* =============== 4. Kenali Tanda Strok =============== */
  RUN.strok = function (root, g) {
    var sh = shell(root, g, T('Belajar F.A.S.T. dahulu, kemudian jawab soalan. Tiada had masa.', 'Learn F.A.S.T. first, then answer the questions. No time limit.'));
    sh.stat(T('Belajar', 'Learn'));
    sh.body.innerHTML = '<p>' + esc(T('Strok ialah kecemasan. Kenali tandanya dengan F.A.S.T.:', 'Stroke is an emergency. Recognise it with F.A.S.T.:')) + '</p>' +
      '<div class="game-grid" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,13rem),1fr))">' + D.fastCards.map(function (c) {
        return '<div class="card" style="margin:0;display:flex;gap:.7rem;align-items:center;' + (c.k === 'T' ? 'border-color:#eeb4ae;background:#FDF1F0' : '') + '"><span style="width:84px;flex:none">' + S.fastArt(c.k) + '</span><span><strong style="font-size:1.6rem;color:#B3261E;display:block;line-height:1">' + c.k + '</strong><b>' + esc(c.title) + '</b><br><span class="small">' + esc(c.text) + '</span></span></div>';
      }).join('') + '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn--accent btn--lg" data-start>' + esc(T('Saya faham — mula kuiz', 'I understand — start the quiz')) + ' ' + icon('arrowRight') + '</button></div>';
    sh.body.querySelector('[data-start]').addEventListener('click', function () {
      var qs = shuffle(D.fastQuiz), i = 0, score = 0;
      function next() {
        if (i >= qs.length) {
          finish(sh, g, { score: score, total: qs.length, correct: score, completed: true, lesson: T('Muka herot, lengan lemah atau percakapan pelat secara tiba-tiba — HUBUNGI 999 SEGERA dan catat masa simptom bermula.', 'Sudden facial droop, arm weakness or slurred speech — CALL 999 IMMEDIATELY and note the time symptoms began.') });
          return;
        }
        sh.stat(S.t('question') + ' ' + (i + 1) + '/' + qs.length + ' · ' + S.t('score') + ' ' + score);
        var box = document.createElement('div'); sh.body.innerHTML = sh.bar(i / qs.length); sh.body.appendChild(box);
        mcq(box, qs[i], '', function (ok) { if (ok) score++; sh.stat(S.t('question') + ' ' + (i + 1) + '/' + qs.length + ' · ' + S.t('score') + ' ' + score); }, function () { i++; next(); }, i + 1 < qs.length ? S.t('next') : S.t('finish'));
      }
      next();
    });
  };

  /* =============== 5. Padankan Penyakit =============== */
  RUN.padankan = function (root, g) {
    var sh = shell(root, g, T('Buka dua kad. Padankan PENYAKIT (hijau) dengan cara PENCEGAHAN (oren). Tiada had masa.', 'Open two cards. Match a DISEASE (green) with its PREVENTION (orange). No time limit.'));
    var P = 6, pairs = pick(D.pairs, P), cards = [];
    pairs.forEach(function (p, i) { cards.push({ pid: i, type: 'd', t: p.d, emo: p.de }); cards.push({ pid: i, type: 'p', t: p.p, emo: p.pe }); });
    cards = shuffle(cards).map(function (c, i) { c.i = i; return c; });
    var open = [], matched = 0, moves = 0;
    sh.body.innerHTML = '<div id="mm-bar"></div><div class="mem-grid" id="mem"></div><div id="mm-fb" aria-live="polite" style="margin-top:.6rem"></div>';
    var grid = sh.body.querySelector('#mem'), fb = sh.body.querySelector('#mm-fb');
    function label(c) { return c.type === 'd' ? T('Penyakit', 'Disease') : T('Pencegahan', 'Prevention'); }
    function render() {
      grid.innerHTML = cards.map(function (c) {
        var isOpen = c.open || c.matched;
        return '<button type="button" class="mem-card ' + (c.type === 'p' ? 'mem-card--act ' : '') + (c.matched ? 'is-matched ' : isOpen ? 'is-open ' : '') + '" data-i="' + c.i + '" aria-label="' + esc(isOpen ? label(c) + ': ' + c.t : T('Kad tertutup', 'Hidden card') + ' (' + label(c) + ') ' + (c.i + 1)) + '"' + (c.matched ? ' aria-disabled="true"' : '') + '>' +
          (isOpen ? '<span class="emo" aria-hidden="true">' + c.emo + '</span><span>' + esc(c.t) + '</span>' : '<span class="q" aria-hidden="true">?</span><span class="type">' + esc(label(c)) + '</span>') + '</button>';
      }).join('');
      sh.stat(T('Padanan ', 'Matched ') + matched + '/' + P + ' · ' + T('Langkah ', 'Moves ') + moves);
      sh.body.querySelector('#mm-bar').innerHTML = sh.bar(matched / P);
    }
    render();
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.mem-card'); if (!b) return;
      var c = cards[+b.getAttribute('data-i')];
      if (c.matched) return;
      if (open.length === 2) { open.forEach(function (x) { x.open = false; }); open = []; }
      if (c.open) return;
      c.open = true; open.push(c);
      if (open.length === 2) {
        moves++;
        var a = open[0], z = open[1];
        if (a.pid === z.pid && a.type !== z.type) {
          a.matched = z.matched = true; a.open = z.open = false; open = []; matched++; S.beep(true);
          var p = pairs[a.pid];
          fb.innerHTML = '<div class="feedback feedback--ok"><strong>' + icon('check') + esc(p.d + ' ↔ ' + p.p) + '</strong>' + esc(p.e) + '</div>';
        } else {
          S.beep(false);
          fb.innerHTML = '<div class="feedback feedback--info"><strong>' + icon('info') + esc(T('Belum padan.', 'Not a match.')) + '</strong>' + esc(T('Ingat kedudukan kad ini. Ketik kad lain untuk cuba lagi.', 'Remember these cards. Tap another card to try again.')) + '</div>';
        }
      }
      render();
      var again = grid.querySelector('[data-i="' + c.i + '"]'); if (again) again.focus();
      if (matched === P) {
        setTimeout(function () {
          var score = Math.max(1, 10 - Math.max(0, moves - P));
          finish(sh, g, { score: score, total: 10, correct: P, completed: true, extra: T('Selesai dalam ', 'Finished in ') + moves + T(' langkah.', ' moves.'), lesson: T('Kebanyakan penyakit boleh dicegah melalui amalan harian yang mudah.', 'Most diseases can be prevented through simple daily habits.') });
        }, S.reducedMotion() ? 0 : 900);
      }
    });
  };

  /* =============== 6. Jom Cuci Tangan =============== */
  RUN.cucitangan = function (root, g) {
    var sh = shell(root, g, T('Pilih langkah seterusnya mengikut urutan yang betul. Tiada had masa.', 'Choose the next step in the correct order. No time limit.'));
    var steps = D.handwash, n = 0, mistakes = 0;
    var choices = shuffle(steps.map(function (s, i) { return i; }));
    function render(msg) {
      sh.stat(T('Langkah ', 'Step ') + n + '/' + steps.length);
      sh.body.innerHTML = sh.bar(n / steps.length) +
        '<ol class="seq-list" aria-label="' + esc(T('Langkah yang telah disusun', 'Steps arranged so far')) + '">' + steps.slice(0, n).map(function (s, i) { return '<li><span class="n">' + (i + 1) + '</span><span class="emo" aria-hidden="true">' + s.emo + '</span>' + esc(s.t) + '</li>'; }).join('') + '</ol>' +
        (n < steps.length ? '<p class="quiz-q__text">' + esc(T('Apakah langkah ke-', 'What is step ') + (n + 1) + '?') + '</p><div class="seq-choices">' +
          choices.filter(function (i) { return i >= n; }).map(function (i) { return '<button type="button" class="opt" data-s="' + i + '"><span class="opt__key" aria-hidden="true">' + steps[i].emo + '</span><span>' + esc(steps[i].t) + '</span></button>'; }).join('') + '</div>' : '') +
        '<div id="hw-fb" aria-live="polite">' + (msg || '') + '</div>';
    }
    render();
    sh.body.addEventListener('click', function (e) {
      var b = e.target.closest('[data-s]'); if (!b) return;
      var i = +b.getAttribute('data-s');
      if (i === n) {
        S.beep(true); n++;
        var msg = '<div class="feedback feedback--ok"><strong>' + icon('check') + esc(T('Betul!', 'Correct!')) + '</strong>' + esc(steps[i].tip) + '</div>';
        if (n === steps.length) {
          render(msg);
          setTimeout(function () { finish(sh, g, { score: Math.max(0, steps.length - mistakes), total: steps.length, correct: steps.length, completed: true, lesson: T('Cuci tangan dengan sabun dan air, gosok sekurang-kurangnya 20 saat — terutamanya sebelum makan dan selepas ke tandas.', 'Wash hands with soap and water, scrubbing for at least 20 seconds — especially before eating and after using the toilet.') }); }, S.reducedMotion() ? 0 : 900);
        } else { render(msg); var f = sh.body.querySelector('[data-s]'); if (f) f.focus(); }
      } else {
        S.beep(false); mistakes++;
        sh.body.querySelector('#hw-fb').innerHTML = '<div class="feedback feedback--no"><strong>' + icon('info') + esc(T('Belum lagi.', 'Not yet.')) + '</strong>' + esc(T('Langkah itu datang kemudian. Petunjuk: ', 'That step comes later. Hint: ') + (n === 0 ? T('mulakan dengan tangan yang basah.', 'start with wet hands.') : T('selepas "', 'after "') + steps[n - 1].t + '".')) + '</div>';
      }
    });
  };

  /* =============== 7. Pilih Makanan Sihat =============== */
  RUN.pilihmakanan = function (root, g) {
    var sh = shell(root, g, T('Pilih hidangan yang lebih sesuai untuk diamalkan setiap hari. Tiada makanan yang "jahat" — saiz hidangan dan kekerapan penting.', 'Choose the option better for everyday eating. No food is "bad" — portion and frequency matter.'));
    var N = 8, items = pick(D.foodDuels, N), i = 0, score = 0;
    function show() {
      var it = items[i], ans = false;
      var sides = shuffle(['a', 'b']);
      sh.stat(S.t('question') + ' ' + (i + 1) + '/' + N + ' · ' + S.t('score') + ' ' + score);
      sh.body.innerHTML = sh.bar(i / N) + '<p class="quiz-q__text">' + esc(T('Pilihan manakah lebih sihat untuk kerap diambil?', 'Which is the healthier choice for regular eating?')) + '</p>' +
        '<div class="duel">' + sides.map(function (sd) { return '<button type="button" class="opt" data-side="' + sd + '"><span class="emo" aria-hidden="true">' + it[sd].emo + '</span><span>' + esc(it[sd].n) + '</span><span class="opt__mark"></span></button>'; }).join('') + '</div><div id="fd-fb" aria-live="polite"></div>';
      sh.body.onclick = function (e) {
        var b = e.target.closest('[data-side]');
        if (b && !ans) {
          ans = true; var ok = b.getAttribute('data-side') === it.best; if (ok) score++;
          S.beep(ok);
          Array.prototype.forEach.call(sh.body.querySelectorAll('[data-side]'), function (x) { x.disabled = true; if (x.getAttribute('data-side') === it.best) S.markOpt(x, true); else if (x === b) S.markOpt(x, false); });
          var other = it.best === 'a' ? it.b : it.a;
          sh.body.querySelector('#fd-fb').innerHTML = '<div class="feedback ' + (ok ? 'feedback--ok' : 'feedback--no') + '"><strong>' + icon(ok ? 'check' : 'info') + esc(ok ? S.t('correct') : T('Pilihan lebih sihat: ', 'Healthier choice: ') + it[it.best].n) + '</strong>' + esc(it.e + ' ' + T('"' + other.n + '" boleh dinikmati sekali-sekala dalam kuantiti kecil.', '"' + other.n + '" can be enjoyed occasionally in small amounts.')) + '</div>' +
            '<div class="btn-row"><button type="button" class="btn btn--accent" data-next>' + esc(i + 1 < N ? S.t('next') : S.t('finish')) + ' ' + icon('arrowRight') + '</button></div>';
          sh.stat(S.t('question') + ' ' + (i + 1) + '/' + N + ' · ' + S.t('score') + ' ' + score);
          sh.body.querySelector('[data-next]').focus();
          return;
        }
        if (e.target.closest('[data-next]')) { i++; if (i < N) show(); else finish(sh, g, { score: score, total: N, correct: score, completed: true, lesson: T('Pilih air kosong, lebih banyak sayur, kaedah masakan kurang minyak dan saiz hidangan yang sederhana.', 'Choose water, more vegetables, low-oil cooking and moderate portions.') }); }
      };
    }
    show();
  };

  /* =============== 8. Roda Ilmu Kesihatan =============== */
  function wheelSvg(cats) {
    var n = cats.length, r = 150, cx = 160, cy = 160, out = '';
    for (var k = 0; k < n; k++) {
      var a0 = (k * 360 / n - 90) * Math.PI / 180, a1 = ((k + 1) * 360 / n - 90) * Math.PI / 180;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0), x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var mid = (k + 0.5) * 360 / n;
      out += '<path d="M' + cx + ' ' + cy + ' L' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' A' + r + ' ' + r + ' 0 0 1 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z" fill="' + cats[k].color + '" stroke="#fff" stroke-width="3"/>' +
        '<g transform="rotate(' + mid + ' ' + cx + ' ' + cy + ')"><text x="' + cx + '" y="' + (cy - 112) + '" text-anchor="middle" font-size="24">' + cats[k].emoji + '</text>' +
        '<text x="' + cx + '" y="' + (cy - 88) + '" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="800" fill="#132B29">' + esc(L(cats[k].short || cats[k].name)) + '</text></g>';
    }
    return '<svg viewBox="0 0 320 320" aria-hidden="true"><circle cx="160" cy="160" r="156" fill="#0E6E68"/><g class="wheel" id="wheel">' + out + '</g><circle cx="160" cy="160" r="22" fill="#fff" stroke="#0E6E68" stroke-width="4"/><text x="160" y="166" text-anchor="middle" font-size="18">⭐</text></svg>';
  }
  RUN.roda = function (root, g) {
    var sh = shell(root, g, T('Putar roda untuk memilih topik secara rawak, kemudian jawab soalan. Tiada pertaruhan — hanya untuk belajar.', 'Spin to pick a random topic, then answer. No betting — just learning.'));
    var cats = D.quizCats, N = 5, i = 0, score = 0, rot = 0, spinning = false, usedQ = {};
    function home() {
      sh.stat(T('Pusingan ', 'Round ') + (i + 1) + '/' + N + ' · ' + S.t('score') + ' ' + score);
      sh.body.innerHTML = sh.bar(i / N) + '<div class="wheel-wrap"><svg class="wheel-pointer" viewBox="0 0 34 30" aria-hidden="true"><path d="M17 30 2 4a3 3 0 0 1 2.6-4h24.8A3 3 0 0 1 32 4z" fill="#F28C28" stroke="#fff" stroke-width="2"/></svg>' + wheelSvg(cats) + '</div>' +
        '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn--accent btn--lg" data-spin>' + icon('refresh') + esc(T('Putar Roda', 'Spin the Wheel')) + '</button></div><p class="center" id="wh-res" aria-live="polite"></p>';
      var w = sh.body.querySelector('#wheel'); w.style.transform = 'rotate(' + rot + 'deg)';
      sh.body.querySelector('[data-spin]').addEventListener('click', spin);
    }
    function spin() {
      if (spinning) return; spinning = true;
      var k = Math.floor(Math.random() * cats.length);
      var seg = 360 / cats.length, center = k * seg + seg / 2;
      var target = rot - (rot % 360) + 360 * 4 + (360 - center);
      rot = target;
      var w = sh.body.querySelector('#wheel'); var btn = sh.body.querySelector('[data-spin]'); btn.disabled = true;
      w.style.transform = 'rotate(' + rot + 'deg)';
      var delay = S.reducedMotion() ? 50 : 2700;
      var tm = setTimeout(function () { spinning = false; ask(cats[k]); }, delay);
      onCleanup(function () { clearTimeout(tm); });
    }
    function ask(cat) {
      var pool = D.questions.filter(function (q) { return q.cat === cat.id && !usedQ[q.id]; });
      if (!pool.length) pool = D.questions.filter(function (q) { return q.cat === cat.id; });
      var q = pool[Math.floor(Math.random() * pool.length)]; usedQ[q.id] = true;
      var box = document.createElement('div');
      sh.body.innerHTML = sh.bar(i / N) + '<p class="center"><span class="chip" style="font-size:.95rem;padding:.3rem .9rem">' + cat.emoji + ' ' + esc(L(cat.name)) + '</span></p>';
      sh.body.appendChild(box);
      mcq(box, q, '', function (ok) { if (ok) score++; }, function () { i++; if (i < N) home(); else finish(sh, g, { score: score, total: N, correct: score, completed: true }); }, i + 1 < N ? T('Putar lagi', 'Spin again') : S.t('finish'));
    }
    home();
  };

  /* =============== 9. Kuiz Kesihatan 60 Saat =============== */
  function topicQuestions() {
    var catMap = { ncd: 'kronik', cd: 'jangkit', mch: 'ibuanak', mental: 'mental', elderly: 'emas', oral: 'kronik', env: 'jangkit' };
    var out = [];
    (D.diseases || []).forEach(function (d) { (d.quiz || []).forEach(function (q, j) { out.push({ id: 't-' + d.id + '-' + j, cat: catMap[d.cat], d: 2, q: q.q, o: q.o, a: q.a, e: q.e }); }); });
    return out;
  }
  RUN.kuiz60 = function (root, g) {
    var sh = shell(root, g, T('Mod tanpa masa disyorkan untuk warga emas. Mod 60 saat adalah pilihan.', 'Untimed mode is recommended for older users. The 60-second mode is optional.'));
    var mode = 'bebas', level = 1;
    function setup() {
      sh.stat('');
      sh.body.innerHTML = '<p class="quiz-q__text">' + esc(T('Pilih mod', 'Choose mode')) + '</p><div class="seg" role="group">' +
        '<button type="button" data-mode="bebas" aria-pressed="' + (mode === 'bebas') + '">' + icon('smile') + esc(T('Tanpa masa (10 soalan)', 'Untimed (10 questions)')) + '</button>' +
        '<button type="button" data-mode="masa" aria-pressed="' + (mode === 'masa') + '">' + icon('timer') + esc(T('60 saat', '60 seconds')) + '</button></div>' +
        '<p class="quiz-q__text" style="margin-top:1rem">' + esc(T('Pilih tahap', 'Choose level')) + '</p><div class="seg" role="group">' +
        [[1, T('Mudah', 'Easy')], [2, T('Sederhana', 'Medium')], [3, T('Mencabar', 'Challenging')]].map(function (l) { return '<button type="button" data-level="' + l[0] + '" aria-pressed="' + (level === l[0]) + '">' + esc(l[1]) + '</button>'; }).join('') + '</div>' +
        '<div class="btn-row"><button type="button" class="btn btn--accent btn--lg" data-go>' + esc(T('Mula', 'Start')) + ' ' + icon('arrowRight') + '</button></div>';
      sh.body.onclick = function (e) {
        var m = e.target.closest('[data-mode]'), lv = e.target.closest('[data-level]');
        if (m) { mode = m.getAttribute('data-mode'); setup(); sh.body.querySelector('[data-mode="' + mode + '"]').focus(); }
        else if (lv) { level = +lv.getAttribute('data-level'); setup(); sh.body.querySelector('[data-level="' + level + '"]').focus(); }
        else if (e.target.closest('[data-go]')) start();
      };
    }
    function start() {
      sh.body.onclick = null;
      var all = D.questions.concat(topicQuestions()).filter(function (q) { return q.d === level; });
      var seen = S.store.data().seenQ || [];
      var fresh = all.filter(function (q) { return seen.indexOf(q.id) === -1; });
      var pool = shuffle(fresh.length >= 10 ? fresh : all);
      var N = mode === 'bebas' ? 10 : pool.length;
      var i = 0, score = 0, asked = [], timeLeft = 60, timer = null, over = false;
      function stat() { sh.stat((mode === 'masa' ? '⏱ ' + timeLeft + 's · ' : S.t('question') + ' ' + (i + 1) + '/' + N + ' · ') + S.t('score') + ' ' + score); }
      function end() {
        if (over) return; over = true; clearInterval(timer);
        S.store.rememberQuestions(asked);
        finish(sh, g, { score: score, total: mode === 'bebas' ? N : asked.length, correct: score, completed: true, extra: mode === 'masa' ? T('Masa tamat! Anda menjawab ', 'Time’s up! You answered ') + asked.length + T(' soalan.', ' questions.') : '' });
      }
      if (mode === 'masa') {
        timer = setInterval(function () { timeLeft--; stat(); if (timeLeft <= 0) end(); }, 1000);
        onCleanup(function () { clearInterval(timer); });
      }
      function next() {
        if (over) return;
        if (i >= N || i >= pool.length) { end(); return; }
        var q = pool[i]; asked.push(q.id); stat();
        var box = document.createElement('div');
        sh.body.innerHTML = mode === 'bebas' ? sh.bar(i / N) : '';
        sh.body.appendChild(box);
        mcq(box, q, '', function (ok) { if (ok) score++; stat(); }, function () { i++; next(); }, (mode === 'bebas' && i + 1 >= N) ? S.t('finish') : S.t('next'));
      }
      next();
    }
    setup();
  };

  /* =============== 10. Detektif Kesihatan =============== */
  RUN.detektif = function (root, g) {
    var sh = shell(root, g, T('Baca kes dan pilih tindakan terbaik. Tiada had masa.', 'Read each case and choose the best action. No time limit.'));
    var N = 6, cases = pick(D.detective, N), i = 0, score = 0;
    function next() {
      if (i >= N) { finish(sh, g, { score: score, total: N, correct: score, completed: true, lesson: S.safety('alertStaff') }); return; }
      var c = cases[i];
      sh.stat(T('Kes ', 'Case ') + (i + 1) + '/' + N + ' · ' + S.t('score') + ' ' + score);
      var box = document.createElement('div');
      sh.body.innerHTML = sh.bar(i / N);
      sh.body.appendChild(box);
      var pre = '<div class="card card--soft" style="display:flex;gap:.8rem;align-items:flex-start">' + S.avatar(c.emo, c.tone) + '<div><strong>' + esc(T('Kes #', 'Case #') + (i + 1) + ': ' + c.who) + '</strong><p style="margin:.2rem 0 0">' + esc(c.story) + '</p></div></div>';
      mcq(box, c, pre, function (ok) { if (ok) score++; sh.stat(T('Kes ', 'Case ') + (i + 1) + '/' + N + ' · ' + S.t('score') + ' ' + score); }, function () { i++; next(); }, i + 1 < N ? T('Kes seterusnya', 'Next case') : S.t('finish'));
    }
    next();
  };

  S.startGame = function (id, root) {
    S.stopGame();
    var g = byId(S.GAMES, id);
    if (!g || !RUN[id]) return;
    RUN[id](root, g);
    var h = root.querySelector('h1'); if (h) { h.setAttribute('tabindex', '-1'); }
  };
})();
