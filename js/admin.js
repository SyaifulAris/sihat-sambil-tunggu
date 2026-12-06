/* =========================================================
   Portal Pendaftar — Saya Sihat
   Log masuk (Google / emel), pengumuman klinik, analisis
   penggunaan tanpa nama dan pengurusan pendaftar (superadmin).
   Kebenaran sebenar dikuatkuasakan oleh firestore.rules;
   antara muka ini hanya menyembunyikan butang yang tidak dibenarkan.
   ========================================================= */
(function () {
  'use strict';
  var S = window.SST, C = S.config, F = S.fs;
  var icon = S.icon, img3d = S.img3d;
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var SUPERS = (C.superAdmins || []).map(function (e) { return String(e).toLowerCase(); });
  var CLIN = C.clinics || [];
  var AGES = C.ageGroups || [];
  var MYT = 8 * 3600e3, DAY = 86400e3;
  var ROLE = { super: 'Superadmin', admin: 'Pentadbir daerah', pendaftar: 'Pendaftar klinik' };
  function clinicName(id) {
    if (id === 'semua') return 'Semua klinik';
    if (id === 'lain') return 'Klinik lain (ditaip pesakit)';
    var c = CLIN.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : id;
  }
  function shortClinic(id) { return clinicName(id).replace(/^Klinik Kesihatan /, 'KK '); }
  function ageName(id) { var a = AGES.filter(function (x) { return x.id === id; })[0]; return a ? a.bm : id; }

  var view = $('#admin'), head = $('#adm-head');
  var auth = null, user = null, me = null;

  /* ---------- Utiliti ---------- */
  var toastT;
  function toast(msg, bad) {
    var t = $('#adm-toast'); t.textContent = msg; t.className = 'adm-toast is-on' + (bad ? ' is-bad' : '');
    clearTimeout(toastT); toastT = setTimeout(function () { t.className = 'adm-toast'; }, 4200);
  }
  function tok() { return user.getIdToken(); }
  function nf(n) { return Number(n || 0).toLocaleString('ms-MY'); }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function mytParts(d) { var x = new Date(d.getTime() + MYT); return { y: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate(), h: x.getUTCHours(), mi: x.getUTCMinutes() }; }
  function ymd(p) { return p.y + '-' + String(p.m).padStart(2, '0') + '-' + String(p.d).padStart(2, '0'); }
  function dayStartUTC(dateStr) { var a = dateStr.split('-').map(Number); return Date.UTC(a[0], a[1] - 1, a[2]) - MYT; }
  var MON = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogo', 'Sep', 'Okt', 'Nov', 'Dis'];
  function fmtDay(s) { var a = s.split('-'); return +a[2] + ' ' + MON[+a[1] - 1]; }
  function fmtDate(d) { if (!d) return ''; var p = mytParts(d); return p.d + ' ' + MON[p.m - 1] + ' ' + p.y; }
  function fmtDateTime(d) { if (!d) return ''; var p = mytParts(d); return fmtDate(d) + ', ' + String(p.h).padStart(2, '0') + ':' + String(p.mi).padStart(2, '0'); }
  function errText(e) {
    var code = (e && (e.code || e.status)) || '';
    var M = {
      'auth/invalid-credential': 'Emel atau kata laluan salah.', 'auth/wrong-password': 'Emel atau kata laluan salah.',
      'auth/user-not-found': 'Emel atau kata laluan salah.', 'auth/invalid-email': 'Format emel tidak betul.',
      'auth/email-already-in-use': 'Emel ini sudah ada akaun. Log masuk sahaja, atau guna “Log masuk dengan Google” jika ia akaun Google.',
      'auth/weak-password': 'Kata laluan terlalu lemah — sekurang-kurangnya 8 aksara.',
      'auth/too-many-requests': 'Terlalu banyak cubaan. Tunggu beberapa minit dan cuba lagi.',
      'auth/popup-blocked': 'Tetingkap log masuk disekat. Benarkan pop-up untuk laman ini, atau log masuk dengan emel.',
      'auth/popup-closed-by-user': 'Tetingkap log masuk ditutup sebelum selesai.', 'auth/cancelled-popup-request': 'Tetingkap log masuk ditutup sebelum selesai.',
      'auth/network-request-failed': 'Tiada sambungan internet. Semak rangkaian dan cuba lagi.',
      'auth/unauthorized-domain': 'Domain ini belum dibenarkan dalam Firebase (Authentication → Settings → Authorized domains).',
      'auth/operation-not-allowed': 'Kaedah log masuk ini belum dihidupkan dalam Firebase.',
      'auth/account-exists-with-different-credential': 'Emel ini didaftarkan dengan kaedah lain. Cuba kaedah log masuk yang satu lagi.',
      'PERMISSION_DENIED': 'Akses ditolak. Akaun anda tidak mempunyai kebenaran untuk tindakan ini.', 403: 'Akses ditolak. Akaun anda tidak mempunyai kebenaran untuk tindakan ini.'
    };
    return M[code] || (e && e.message ? 'Ralat: ' + e.message : 'Ralat tidak diketahui. Cuba lagi.');
  }
  function busy(btn, on, label) {
    if (!btn) return;
    if (on) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="adm-spin" aria-hidden="true"></span>' + esc(label || 'Sila tunggu…'); }
    else { btn.disabled = false; if (btn.dataset.label) btn.innerHTML = btn.dataset.label; }
  }

  /* ---------- Kerangka ---------- */
  function brand() {
    $('#brand').innerHTML = '<span class="brand__logo">' + S.logo() + '</span><span class="brand__text"><span class="brand__name">Saya Sihat</span><span class="brand__tag">Portal Pendaftar</span></span>';
  }
  function setHead() {
    if (!me) { head.innerHTML = '<a class="head-btn" href="./" aria-label="Kembali ke aplikasi">' + icon('home') + '<span>Aplikasi</span></a>'; return; }
    head.innerHTML = '<span class="adm-who"><span class="adm-who__name">' + esc(me.name) + '</span><span class="adm-who__role">' + esc(ROLE[me.kind]) + (me.kind === 'pendaftar' ? ' · ' + esc(shortClinic(me.clinic)) : '') + '</span></span>' +
      '<button type="button" class="head-btn" data-act="logout" aria-label="Log keluar">' + icon('logout') + '<span>Log keluar</span></button>';
  }
  function page(html) { view.innerHTML = html; }

  /* ---------- Paparan log masuk ---------- */
  function renderNoConfig() {
    me = null; setHead();
    page('<section class="adm-gate card">' + img3d('lockkey', 96, 'adm-gate__art') + '<h1>Portal Pendaftar belum disambungkan</h1>' +
      '<p>Pelayan Firebase belum dikonfigurasi dalam <code>data/config.js</code>. Aplikasi pesakit tetap berfungsi seperti biasa tanpa pengumuman dan statistik.</p>' +
      '<a class="btn btn--ghost" href="./">' + icon('arrowLeft') + 'Kembali ke aplikasi</a></section>');
  }
  function renderLoading(msg) {
    page('<section class="adm-gate card" aria-busy="true"><span class="adm-spin adm-spin--lg" aria-hidden="true"></span><p>' + esc(msg || 'Menyemak akaun…') + '</p></section>');
  }
  var loginMode = 'masuk';
  function renderLogin(msg) {
    me = null; setHead();
    var create = loginMode === 'cipta', reset = loginMode === 'reset';
    page('<section class="adm-gate card">' + img3d('lockkey', 96, 'adm-gate__art') +
      '<h1>Log masuk pendaftar</h1>' +
      '<p class="adm-gate__lead">Untuk petugas klinik dan PKD sahaja. <strong>Pesakit tidak perlu log masuk</strong> — <a href="./">kembali ke aplikasi</a>.</p>' +
      (msg ? '<div class="notice notice--yellow adm-msg" role="alert">' + icon('info') + '<p>' + esc(msg) + '</p></div>' : '') +
      (reset ? '' : '<button type="button" class="btn btn--lg btn--block adm-google" data-act="google"><span class="adm-g" aria-hidden="true">G</span>Log masuk dengan Google</button>' +
        '<p class="adm-or"><span>atau guna emel dan kata laluan</span></p>') +
      '<form class="adm-form" data-form="login" novalidate>' +
      '<div class="field"><label for="lg-email">Emel</label><input class="input" id="lg-email" name="email" type="email" autocomplete="username" inputmode="email" required></div>' +
      (reset ? '' : '<div class="field"><label for="lg-pw">Kata laluan</label><input class="input" id="lg-pw" name="pw" type="password" autocomplete="' + (create ? 'new-password' : 'current-password') + '" minlength="8" required>' + (create ? '<p class="field__hint">Sekurang-kurangnya 8 aksara.</p>' : '') + '</div>') +
      (create ? '<div class="field"><label for="lg-pw2">Ulang kata laluan</label><input class="input" id="lg-pw2" name="pw2" type="password" autocomplete="new-password" minlength="8" required></div>' : '') +
      '<p class="field__err" id="lg-err" hidden></p>' +
      '<button class="btn btn--accent btn--lg btn--block" type="submit">' + (create ? 'Cipta akaun' : reset ? 'Hantar pautan tetapan semula' : 'Log masuk') + '</button></form>' +
      '<div class="adm-links">' +
      (loginMode !== 'masuk' ? '<button type="button" class="linkbtn" data-mode="masuk">Sudah ada akaun? Log masuk</button>' : '<button type="button" class="linkbtn" data-mode="cipta">Kali pertama? Cipta kata laluan</button><button type="button" class="linkbtn" data-mode="reset">Lupa kata laluan</button>') +
      '</div>' +
      '<p class="small muted adm-gate__note">Akaun hanya boleh digunakan selepas superadmin mendaftarkan emel anda. Gunakan emel yang sama seperti yang didaftarkan.</p>' +
      '</section>');
  }
  function renderVerify() {
    me = null; setHead();
    head.innerHTML = '<button type="button" class="head-btn" data-act="logout" aria-label="Log keluar">' + icon('logout') + '<span>Log keluar</span></button>';
    page('<section class="adm-gate card">' + img3d('memo', 96, 'adm-gate__art') + '<h1>Sahkan emel anda</h1>' +
      '<p>Kami telah menghantar pautan pengesahan ke <strong>' + esc(user.email) + '</strong>. Buka emel itu, tekan pautan, kemudian kembali ke sini.</p>' +
      '<div class="btn-row"><button type="button" class="btn" data-act="verified">' + icon('check') + 'Saya sudah sahkan</button><button type="button" class="btn btn--ghost" data-act="resend">' + icon('mail') + 'Hantar semula emel</button></div>' +
      '<p class="small muted adm-gate__note">Tiada emel? Semak folder Spam atau Promosi.</p></section>');
  }
  function renderNotStaff(email) {
    me = null; setHead();
    head.innerHTML = '<button type="button" class="head-btn" data-act="logout" aria-label="Log keluar">' + icon('logout') + '<span>Log keluar</span></button>';
    page('<section class="adm-gate card">' + img3d('bust', 96, 'adm-gate__art') + '<h1>Akaun belum didaftarkan</h1>' +
      '<p>Anda log masuk sebagai <strong>' + esc(email) + '</strong>, tetapi emel ini belum didaftarkan sebagai pendaftar atau akaunnya telah dinyahaktifkan.</p>' +
      '<p>Minta superadmin menambah emel ini di <em>Portal Pendaftar → Pendaftar</em>, kemudian log masuk semula.</p>' +
      '<div class="btn-row"><button type="button" class="btn" data-act="recheck">' + icon('refresh') + 'Semak semula</button><button type="button" class="btn btn--ghost" data-act="logout">' + icon('logout') + 'Log keluar</button></div></section>');
  }

  async function submitLogin(f) {
    var err = $('#lg-err', f), btn = $('button[type=submit]', f);
    var email = f.email.value.trim().toLowerCase();
    function bad(m) { err.textContent = m; err.hidden = false; }
    err.hidden = true;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad('Sila masukkan emel yang sah.');
    try {
      if (loginMode === 'reset') {
        busy(btn, true); await auth.sendPasswordResetEmail(email);
        loginMode = 'masuk'; renderLogin('Jika emel itu berdaftar, pautan untuk menetapkan kata laluan baharu telah dihantar. Semak peti masuk anda.');
        return;
      }
      var pw = f.pw.value;
      if (pw.length < 8) return bad('Kata laluan mestilah sekurang-kurangnya 8 aksara.');
      if (loginMode === 'cipta') {
        if (pw !== f.pw2.value) return bad('Kedua-dua kata laluan tidak sama.');
        busy(btn, true, 'Mencipta akaun…');
        var cred = await auth.createUserWithEmailAndPassword(email, pw);
        await cred.user.sendEmailVerification({ url: location.href.split('#')[0] });
        loginMode = 'masuk';
        return; // onAuthStateChanged → renderVerify
      }
      busy(btn, true, 'Log masuk…');
      await auth.signInWithEmailAndPassword(email, pw);
    } catch (e) { busy(btn, false); bad(errText(e)); }
  }
  async function googleLogin(btn) {
    try {
      busy(btn, true, 'Membuka tetingkap Google…');
      var p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: 'select_account' });
      await auth.signInWithPopup(p);
    } catch (e) { busy(btn, false); if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') renderLogin(errText(e)); }
  }

  /* ---------- Semakan peranan ---------- */
  async function onUser(u) {
    user = u; me = null; cache = {};
    if (!u) { renderLogin(); return; }
    renderLoading();
    var email = String(u.email || '').toLowerCase();
    if (!u.emailVerified) { renderVerify(); return; }
    try {
      var r = await u.getIdTokenResult();
      if (!r.claims.email_verified) await u.getIdToken(true);
      if (SUPERS.indexOf(email) > -1) {
        me = { email: email, name: u.displayName || email, kind: 'super', clinic: 'semua' };
      } else {
        var d = await F.get('staff/' + email, await tok()).catch(function (e) { if (e.status === 403) return null; throw e; });
        if (d && d.active) me = { email: email, name: d.name || email, kind: d.role === 'admin' ? 'admin' : 'pendaftar', clinic: d.clinic || 'semua' };
      }
    } catch (e) { renderLogin(errText(e)); return; }
    if (!me) { renderNotStaff(email); return; }
    if (me.kind === 'pendaftar' && me.clinic !== 'semua') A.clinic = me.clinic;
    renderShell();
  }
  function canPostFor(clinic) { return me && (me.kind !== 'pendaftar' || me.clinic === 'semua' || me.clinic === clinic); }

  /* ---------- Papan pemuka ---------- */
  var TABS = [['analisis', 'Analisis', 'barchart'], ['pengumuman', 'Pengumuman', 'megaphone'], ['pendaftar', 'Pendaftar', 'users']];
  function currentTab() { var h = location.hash.replace('#', ''); if (h === 'pendaftar' && me.kind !== 'super') return 'analisis'; return TABS.some(function (t) { return t[0] === h; }) ? h : 'analisis'; }
  function renderShell() {
    setHead();
    var tab = currentTab();
    page('<div class="adm">' +
      '<nav class="adm-tabs" aria-label="Bahagian portal">' + TABS.filter(function (t) { return t[0] !== 'pendaftar' || me.kind === 'super'; }).map(function (t) {
        return '<a href="#' + t[0] + '"' + (t[0] === tab ? ' aria-current="page"' : '') + '>' + img3d(t[2], 40) + '<span>' + esc(t[1]) + '</span></a>';
      }).join('') + '</nav><div id="adm-view"></div></div>');
    if (tab === 'analisis') renderAnalytics();
    else if (tab === 'pengumuman') renderAnnouncements();
    else renderStaff();
  }
  var cache = {};

  /* =========================================================
     ANALISIS
     ========================================================= */
  var A = { range: '30', from: '', to: '', clinic: 'semua', rows: null, key: '' };
  function rangeBounds() {
    var now = mytParts(new Date()), today = ymd(now);
    var start, endEx;
    if (A.range === 'custom' && A.from && A.to) { start = dayStartUTC(A.from <= A.to ? A.from : A.to); endEx = dayStartUTC(A.from <= A.to ? A.to : A.from) + DAY; }
    else { var n = A.range === 'today' ? 1 : (+A.range || 30); endEx = dayStartUTC(today) + DAY; start = endEx - n * DAY; }
    return { from: new Date(start), to: new Date(Math.min(endEx, dayStartUTC(today) + DAY)), days: Math.max(1, Math.round((Math.min(endEx, dayStartUTC(today) + DAY) - start) / DAY)) };
  }
  async function fetchVisits(b) {
    var out = [], seen = {}, cursor = null, capped = false;
    for (var pg = 0; pg < 50; pg++) {
      var sq = {
        from: [{ collectionId: 'visits' }],
        where: { compositeFilter: { op: 'AND', filters: [
          { fieldFilter: { field: { fieldPath: 't' }, op: 'GREATER_THAN_OR_EQUAL', value: { timestampValue: b.from.toISOString() } } },
          { fieldFilter: { field: { fieldPath: 't' }, op: 'LESS_THAN', value: { timestampValue: b.to.toISOString() } } }] } },
        orderBy: [{ field: { fieldPath: 't' }, direction: 'ASCENDING' }, { field: { fieldPath: '__name__' }, direction: 'ASCENDING' }],
        limit: 1000
      };
      if (cursor) sq.startAt = { values: [{ timestampValue: cursor.t }, { referenceValue: cursor.name }], before: false };
      var rows = await F.query(sq, await tok());
      rows.forEach(function (r) { if (!seen[r._id] && r.t) { seen[r._id] = 1; out.push(r); } });
      if (rows.length < 1000) break;
      var last = rows[rows.length - 1]; cursor = { t: last.t.toISOString(), name: last._name };
      if (pg === 49) capped = true;
    }
    return { rows: out, capped: capped };
  }
  function aggregate(rows, b) {
    var g = { n: 0, day: {}, clinic: {}, age: {}, hour: new Array(24).fill(0), en: 0, inst: 0, list: [] };
    for (var t = b.from.getTime(); t < b.to.getTime(); t += DAY) g.day[ymd(mytParts(new Date(t)))] = 0;
    AGES.forEach(function (a) { g.age[a.id] = 0; });
    rows.forEach(function (r) {
      if (A.clinic !== 'semua' && r.c !== A.clinic) return;
      var p = mytParts(r.t), k = ymd(p);
      g.n++; if (k in g.day) g.day[k]++;
      g.clinic[r.c] = (g.clinic[r.c] || 0) + 1;
      g.age[r.a] = (g.age[r.a] || 0) + 1;
      g.hour[p.h]++;
      if (r.l === 'en') g.en++;
      if (r.s) g.inst++;
      g.list.push(r);
    });
    return g;
  }
  function renderAnalytics() {
    var box = $('#adm-view');
    var presets = [['today', 'Hari ini'], ['7', '7 hari'], ['30', '30 hari'], ['90', '90 hari'], ['custom', 'Tersuai']];
    var b = rangeBounds();
    box.innerHTML = '<section class="adm-sec" aria-labelledby="an-h"><div class="adm-sec__head"><div><h1 id="an-h">Analisis penggunaan</h1>' +
      '<p class="muted">Satu lawatan = satu telefon yang membuka aplikasi pada satu hari. Semua data tanpa nama.</p></div>' +
      '<div class="adm-sec__actions"><button type="button" class="btn btn--ghost btn--sm" data-act="an-refresh">' + icon('refresh') + 'Muat semula</button><button type="button" class="btn btn--ghost btn--sm" data-act="an-csv">' + icon('download') + 'CSV</button></div></div>' +
      '<form class="adm-filters" data-form="an-filter" aria-label="Penapis analisis">' +
      '<div class="seg adm-seg" role="group" aria-label="Tempoh">' + presets.map(function (p) { return '<button type="button" data-range="' + p[0] + '" aria-pressed="' + (A.range === p[0]) + '">' + esc(p[1]) + '</button>'; }).join('') + '</div>' +
      '<div class="adm-custom"' + (A.range === 'custom' ? '' : ' hidden') + '><label>Dari <input class="input input--sm" type="date" name="from" value="' + esc(A.from || ymd(mytParts(b.from))) + '"></label><label>Hingga <input class="input input--sm" type="date" name="to" value="' + esc(A.to || ymd(mytParts(new Date(b.to.getTime() - 1)))) + '"></label><button class="btn btn--sm" type="submit">Guna</button></div>' +
      '<label class="adm-clinic">Klinik <select class="input input--sm" name="clinic">' +
      (me.kind === 'pendaftar' && me.clinic !== 'semua' ? '' : '') +
      '<option value="semua"' + (A.clinic === 'semua' ? ' selected' : '') + '>Semua klinik</option>' +
      CLIN.map(function (c) { return '<option value="' + esc(c.id) + '"' + (A.clinic === c.id ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') +
      '<option value="lain"' + (A.clinic === 'lain' ? ' selected' : '') + '>Klinik lain</option></select></label></form>' +
      '<div id="an-body" class="adm-an"><div class="adm-loading"><span class="adm-spin" aria-hidden="true"></span>Memuatkan data…</div></div></section>';
    loadAnalytics(false);
  }
  async function loadAnalytics(force) {
    var b = rangeBounds(), key = b.from.toISOString() + '|' + b.to.toISOString();
    var body = $('#an-body'); if (!body) return;
    if (!force && A.rows && A.key === key) { drawAnalytics(b); return; }
    body.classList.add('is-loading');
    try {
      var res = await fetchVisits(b);
      A.rows = res.rows; A.capped = res.capped; A.key = key; A.at = new Date();
      drawAnalytics(b);
    } catch (e) {
      body.classList.remove('is-loading');
      body.innerHTML = '<div class="notice notice--red" role="alert">' + icon('info') + '<p>' + esc(errText(e)) + '</p></div>';
    }
  }
  function tile(label, value, sub) { return '<div class="stat-tile"><span class="stat-tile__label">' + esc(label) + '</span><span class="stat-tile__value">' + esc(value) + '</span>' + (sub ? '<span class="stat-tile__sub">' + esc(sub) + '</span>' : '') + '</div>'; }
  function topOf(obj) { var k = null, v = -1; Object.keys(obj).forEach(function (x) { if (obj[x] > v) { v = obj[x]; k = x; } }); return v > 0 ? [k, v] : null; }
  function drawAnalytics(b) {
    var body = $('#an-body'); if (!body) return;
    body.classList.remove('is-loading');
    var g = aggregate(A.rows || [], b);
    A.agg = g;
    var topC = topOf(g.clinic), ageNoNa = {}; Object.keys(g.age).forEach(function (k) { if (k !== 'na') ageNoNa[k] = g.age[k]; });
    var topA = topOf(ageNoNa);
    var days = Object.keys(g.day);
    var scope = A.clinic === 'semua' ? 'semua klinik' : shortClinic(A.clinic);
    var html = '<p class="adm-scope">' + esc(fmtDay(days[0]) + (days.length > 1 ? ' – ' + fmtDay(days[days.length - 1]) : '') + ' · ' + scope) + (A.at ? ' <span class="muted">· dikemas kini ' + esc(fmtDateTime(A.at).split(', ')[1]) + '</span>' : '') + '</p>' +
      (A.capped ? '<div class="notice notice--yellow">' + icon('info') + '<p>Terlalu banyak data untuk tempoh ini; hanya 50,000 lawatan pertama dipaparkan. Pilih tempoh lebih pendek.</p></div>' : '') +
      '<div class="stat-row">' +
      tile('Jumlah lawatan', nf(g.n), days.length > 1 ? 'Purata ' + nf(Math.round(g.n / days.length * 10) / 10) + ' sehari' : '') +
      (A.clinic === 'semua' ? tile('Klinik paling aktif', topC ? shortClinic(topC[0]) : '—', topC ? nf(topC[1]) + ' lawatan (' + pct(topC[1], g.n) + '%)' : '') : tile('Klinik', shortClinic(A.clinic), '')) +
      tile('Kumpulan umur terbanyak', topA ? ageName(topA[0]) : '—', topA ? nf(topA[1]) + ' lawatan (' + pct(topA[1], g.n) + '%)' : '') +
      tile('Dipasang di telefon', g.n ? pct(g.inst, g.n) + '%' : '—', g.n ? 'Bahasa Inggeris ' + pct(g.en, g.n) + '%' : '') +
      '</div>';
    if (!g.n) {
      html += '<div class="adm-empty card">' + img3d('chart', 88) + '<h2>Belum ada lawatan dalam tempoh ini</h2><p>Statistik muncul apabila pesakit membuka aplikasi melalui kod QR. Cuba tempoh yang lebih panjang atau pilih “Semua klinik”.</p></div>';
      body.innerHTML = html; return;
    }
    html += '<div class="chart-grid' + (A.clinic === 'semua' ? ' chart-grid--full' : '') + '">' +
      chartCard('ch-day', 'Lawatan setiap hari', 'Bilangan lawatan bagi setiap hari (waktu Malaysia).', 'col') +
      (A.clinic === 'semua' ? chartCard('ch-clinic', 'Mengikut klinik', 'Disusun daripada paling banyak.', 'bars') : '') +
      chartCard('ch-age', 'Mengikut kumpulan umur', 'Seperti yang dipilih pesakit di skrin mula.', 'col') +
      chartCard('ch-hour', 'Mengikut waktu', 'Jam aplikasi dibuka — menunjukkan waktu menunggu paling sibuk.', 'col') +
      '</div>';
    body.innerHTML = html;
    drawCharts();
  }
  function chartCard(id, title, sub, kind) {
    return '<figure class="chart-card' + (kind === 'bars' ? ' chart-card--bars' : '') + '" id="' + id + '"><figcaption><h2>' + esc(title) + '</h2><p class="muted">' + esc(sub) + '</p></figcaption><div class="chart-plot"></div><details class="chart-table"><summary>Lihat jadual</summary><div class="chart-table__body"></div></details></figure>';
  }
  function drawCharts() {
    var g = A.agg; if (!g) return;
    var days = Object.keys(g.day);
    column($('#ch-day'), days.map(function (d) { return { k: d, label: fmtDay(d), v: g.day[d] }; }), { labelMax: true, unit: 'lawatan' });
    if ($('#ch-clinic')) {
      var cl = Object.keys(g.clinic).map(function (c) { return { k: c, label: shortClinic(c), v: g.clinic[c] }; }).sort(function (a, b) { return b.v - a.v; });
      bars($('#ch-clinic'), cl, g.n);
    }
    column($('#ch-age'), AGES.map(function (a) { return { k: a.id, label: a.id === 'na' ? 'Tidak nyata' : a.id === '0-12' ? '≤12' : a.id === '70+' ? '70+' : a.id, full: a.bm, v: g.age[a.id] || 0 }; }), { labelAll: true, unit: 'lawatan' });
    column($('#ch-hour'), g.hour.map(function (v, h) { return { k: h, label: String(h).padStart(2, '0'), full: String(h).padStart(2, '0') + ':00–' + String(h).padStart(2, '0') + ':59', v: v }; }), { labelMax: true, unit: 'lawatan', every: 3 });
  }

  /* ---------- Carta (SVG/HTML tanpa pustaka luar) ---------- */
  var BAR = '#0D9488';
  /* Skala paksi: langkah bulat (1, 2, 5 × 10^k) supaya label sentiasa nombor bulat */
  function scale(m) {
    m = Math.max(1, m);
    var raw = m / 4, p = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / p;
    var step = Math.max(1, (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p);
    var top = Math.ceil(m / step) * step, out = [];
    for (var v = 0; v <= top + 1e-9; v += step) out.push(v);
    return { max: top, ticks: out };
  }
  function tableHtml(rows, h1, h2) {
    return '<table class="adm-table"><thead><tr><th scope="col">' + esc(h1) + '</th><th scope="col" class="num">' + esc(h2) + '</th></tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><td>' + esc(r.full || r.label) + '</td><td class="num">' + nf(r.v) + '</td></tr>'; }).join('') + '</tbody></table>';
  }
  function column(fig, rows, o) {
    if (!fig) return;
    var plot = $('.chart-plot', fig);
    var W = Math.max(280, plot.clientWidth || 600), H = 220, L = 40, R = 8, T = 22, B = 30;
    var pw = W - L - R, ph = H - T - B, n = rows.length, band = pw / n;
    var bw = Math.max(2, Math.min(24, band - 2));
    var maxV = Math.max.apply(null, rows.map(function (r) { return r.v; }));
    var sc = scale(maxV), max = sc.max, tk = sc.ticks;
    var every = o.every || Math.ceil(n / Math.max(2, Math.floor(pw / 46)));
    var s = '<svg class="chart-svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc($('h2', fig).textContent) + '">';
    tk.forEach(function (v) { var y = T + ph - v / max * ph; s += '<line class="ch-grid" x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '"/><text class="ch-ax" x="' + (L - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + nf(v) + '</text>'; });
    rows.forEach(function (r, i) {
      var cx = L + band * i + band / 2, h = r.v / max * ph, x = cx - bw / 2, y = T + ph - h, rad = Math.min(4, bw / 2, h);
      if (r.v > 0) s += '<path class="ch-bar" fill="' + BAR + '" d="M' + x + ' ' + (T + ph) + 'V' + (y + rad) + 'Q' + x + ' ' + y + ' ' + (x + rad) + ' ' + y + 'H' + (x + bw - rad) + 'Q' + (x + bw) + ' ' + y + ' ' + (x + bw) + ' ' + (y + rad) + 'V' + (T + ph) + 'Z"/>';
      if ((o.labelAll && r.v > 0) || (o.labelMax && r.v === maxV && r.v > 0 && !s.includes('data-maxlabel'))) s += '<text class="ch-val" data-maxlabel x="' + cx + '" y="' + (y - 6) + '" text-anchor="middle">' + nf(r.v) + '</text>';
      if (i % every === 0 || i === n - 1 && n <= 12) s += '<text class="ch-ax" x="' + cx + '" y="' + (H - 10) + '" text-anchor="middle">' + esc(r.label) + '</text>';
      s += '<rect class="ch-hit" x="' + (L + band * i) + '" y="' + T + '" width="' + band + '" height="' + ph + '" data-i="' + i + '"' + (n <= 31 ? ' tabindex="0"' : '') + ' role="img" aria-label="' + esc((r.full || r.label) + ': ' + nf(r.v) + ' ' + o.unit) + '"/>';
    });
    s += '<line class="ch-base" x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + ph) + '" y2="' + (T + ph) + '"/></svg><div class="chart-tip" hidden></div>';
    plot.innerHTML = s;
    $('.chart-table__body', fig).innerHTML = tableHtml(rows, fig.id === 'ch-day' ? 'Tarikh' : fig.id === 'ch-age' ? 'Kumpulan umur' : 'Jam', 'Lawatan');
    var tip = $('.chart-tip', plot);
    function show(el) {
      var r = rows[+el.getAttribute('data-i')]; if (!r) return;
      $$('.ch-hit.is-on', plot).forEach(function (x) { x.classList.remove('is-on'); }); el.classList.add('is-on');
      tip.textContent = ''; var b1 = document.createElement('strong'); b1.textContent = nf(r.v) + ' ' + o.unit; var b2 = document.createElement('span'); b2.textContent = r.full || r.label;
      if (fig.id === 'ch-day') b2.textContent = fmtDay(r.k);
      tip.appendChild(b1); tip.appendChild(b2); tip.hidden = false;
      var bx = +el.getAttribute('x') + +el.getAttribute('width') / 2, tw = tip.offsetWidth;
      tip.style.left = Math.max(0, Math.min(W - tw, bx - tw / 2)) + 'px'; tip.style.top = '0px';
    }
    $$('.ch-hit', plot).forEach(function (el) {
      el.addEventListener('pointerenter', function () { show(el); });
      el.addEventListener('focus', function () { show(el); });
    });
    plot.addEventListener('pointerleave', function () { tip.hidden = true; $$('.ch-hit.is-on', plot).forEach(function (x) { x.classList.remove('is-on'); }); });
  }
  function bars(fig, rows, total) {
    var plot = $('.chart-plot', fig), max = rows.length ? rows[0].v : 1;
    plot.innerHTML = '<ol class="hbars">' + rows.map(function (r) {
      return '<li><span class="hbars__label">' + esc(r.label) + '</span><span class="hbars__track"><span class="hbars__bar" style="width:' + Math.max(1.5, r.v / max * 100) + '%"></span><span class="hbars__val">' + nf(r.v) + ' <span class="muted">(' + pct(r.v, total) + '%)</span></span></span></li>';
    }).join('') + '</ol>';
    $('.chart-table__body', fig).innerHTML = tableHtml(rows.map(function (r) { return { label: clinicName(r.k), v: r.v }; }), 'Klinik', 'Lawatan');
  }
  function downloadCsv() {
    var g = A.agg; if (!g || !g.list.length) { toast('Tiada data untuk dimuat turun.', true); return; }
    var lines = [['tarikh', 'masa', 'klinik_id', 'klinik', 'kumpulan_umur', 'bahasa', 'dipasang', 'versi'].join(',')];
    g.list.forEach(function (r) {
      var p = mytParts(r.t);
      lines.push([ymd(p), String(p.h).padStart(2, '0') + ':' + String(p.mi).padStart(2, '0'), r.c, '"' + clinicName(r.c).replace(/"/g, '""') + '"', r.a, r.l, r.s ? 'ya' : 'tidak', r.v || ''].join(','));
    });
    var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    var days = Object.keys(g.day); a.download = 'sihat-sambil-tunggu-lawatan-' + days[0] + '-hingga-' + days[days.length - 1] + '.csv';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  /* =========================================================
     PENGUMUMAN
     ========================================================= */
  var annRows = null, annEdit = null;
  async function loadAnn() {
    annRows = await F.query({ from: [{ collectionId: 'announcements' }], orderBy: [{ field: { fieldPath: 'updatedAt' }, direction: 'DESCENDING' }], limit: 300 }, await tok());
  }
  function annStatus(a) {
    var now = Date.now();
    if (!a.active) return ['off', 'Tidak aktif'];
    if (a.end && a.end.getTime() < now) return ['off', 'Tamat'];
    if (a.start && a.start.getTime() > now) return ['wait', 'Dijadualkan'];
    return ['on', 'Dipaparkan'];
  }
  async function renderAnnouncements() {
    var box = $('#adm-view');
    box.innerHTML = '<section class="adm-sec" aria-labelledby="ann-h"><div class="adm-sec__head"><div><h1 id="ann-h">Pengumuman klinik</h1>' +
      '<p class="muted">Dipaparkan di laman utama aplikasi pesakit bagi klinik berkenaan. Pengumuman “Penting” dipaparkan dahulu.</p></div>' +
      '<div class="adm-sec__actions"><button type="button" class="btn btn--accent" data-act="ann-new">' + icon('plus') + 'Pengumuman baharu</button></div></div>' +
      '<div id="ann-form-slot"></div><div id="ann-list"><div class="adm-loading"><span class="adm-spin" aria-hidden="true"></span>Memuatkan…</div></div></section>';
    try { await loadAnn(); drawAnnList(); }
    catch (e) { $('#ann-list').innerHTML = '<div class="notice notice--red" role="alert">' + icon('info') + '<p>' + esc(errText(e)) + '</p></div>'; }
  }
  function drawAnnList() {
    var el = $('#ann-list'); if (!el) return;
    if (!annRows.length) { el.innerHTML = '<div class="adm-empty card">' + img3d('megaphone', 88) + '<h2>Belum ada pengumuman</h2><p>Tekan “Pengumuman baharu” untuk memaklumkan pesakit, contohnya waktu operasi khas atau kempen saringan.</p></div>'; return; }
    el.innerHTML = '<ul class="adm-cards">' + annRows.map(function (a) {
      var st = annStatus(a), can = canPostFor(a.clinic);
      return '<li class="adm-ann card' + (a.level === 'penting' ? ' adm-ann--penting' : '') + '"><div class="adm-ann__top"><span class="pill pill--' + st[0] + '">' + esc(st[1]) + '</span>' +
        (a.level === 'penting' ? '<span class="pill pill--red">Penting</span>' : '') + '<span class="pill">' + esc(shortClinic(a.clinic)) + '</span></div>' +
        '<h2>' + esc(a.title) + '</h2>' + (a.body ? '<p class="adm-ann__body">' + esc(a.body) + '</p>' : '') +
        (a.link ? '<p class="small"><a href="' + esc(a.link) + '" target="_blank" rel="noopener noreferrer">' + icon('external', 'width="16" height="16"') + esc(a.linkText || a.link) + '</a></p>' : '') +
        '<p class="small muted">' + (a.start ? 'Mula ' + esc(fmtDate(a.start)) + ' · ' : '') + (a.end ? 'Tamat ' + esc(fmtDate(a.end)) + ' · ' : '') + 'Dikemas kini ' + esc(fmtDateTime(a.updatedAt)) + (a.byName || a.by ? ' oleh ' + esc(a.byName || a.by) : '') + '</p>' +
        (can ? '<div class="btn-row adm-ann__actions"><button type="button" class="btn btn--ghost btn--sm" data-act="ann-edit" data-id="' + esc(a._id) + '">' + icon('edit') + 'Sunting</button>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-act="ann-toggle" data-id="' + esc(a._id) + '">' + (a.active ? icon('x') + 'Nyahaktif' : icon('check') + 'Aktifkan') + '</button>' +
          '<button type="button" class="btn btn--ghost btn--sm adm-danger" data-act="ann-del" data-id="' + esc(a._id) + '">' + icon('trash') + 'Padam</button></div>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function dateInput(d) { if (!d) return ''; return ymd(mytParts(d)); }
  function annForm(a) {
    annEdit = a || null;
    var allowed = me.kind === 'pendaftar' && me.clinic !== 'semua' ? [me.clinic] : ['semua'].concat(CLIN.map(function (c) { return c.id; }));
    var v = a || { title: '', body: '', clinic: allowed[0], level: 'info', link: '', linkText: '', active: true };
    var slot = $('#ann-form-slot');
    slot.innerHTML = '<form class="card adm-form adm-annform" data-form="ann" novalidate><h2>' + (a ? 'Sunting pengumuman' : 'Pengumuman baharu') + '</h2><div class="adm-annform__grid"><div>' +
      '<div class="field"><label for="af-title">Tajuk</label><input class="input" id="af-title" name="title" maxlength="120" required value="' + esc(v.title) + '"><p class="field__hint">Ringkas dan jelas, cth. “Klinik tutup awal Jumaat ini”.</p></div>' +
      '<div class="field"><label for="af-body">Mesej</label><textarea class="input" id="af-body" name="body" rows="5" maxlength="1200">' + esc(v.body) + '</textarea><p class="field__hint"><span id="af-count">' + (v.body || '').length + '</span>/1200 aksara. Jangan masukkan maklumat peribadi pesakit.</p></div>' +
      '<div class="adm-2col"><div class="field"><label for="af-clinic">Untuk klinik</label><select class="input" id="af-clinic" name="clinic">' + allowed.map(function (id) { return '<option value="' + esc(id) + '"' + (v.clinic === id ? ' selected' : '') + '>' + esc(clinicName(id)) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="af-level">Tahap</label><select class="input" id="af-level" name="level"><option value="info"' + (v.level !== 'penting' ? ' selected' : '') + '>Biasa</option><option value="penting"' + (v.level === 'penting' ? ' selected' : '') + '>Penting (warna merah)</option></select></div></div>' +
      '<div class="adm-2col"><div class="field"><label for="af-start">Mula dipaparkan <span class="muted">(pilihan)</span></label><input class="input" id="af-start" name="start" type="date" value="' + esc(dateInput(v.start)) + '"></div>' +
      '<div class="field"><label for="af-end">Tamat selepas <span class="muted">(pilihan)</span></label><input class="input" id="af-end" name="end" type="date" value="' + esc(dateInput(v.end)) + '"></div></div>' +
      '<div class="adm-2col"><div class="field"><label for="af-link">Pautan <span class="muted">(pilihan, https://)</span></label><input class="input" id="af-link" name="link" type="url" inputmode="url" maxlength="300" placeholder="https://" value="' + esc(v.link || '') + '"></div>' +
      '<div class="field"><label for="af-lt">Teks butang pautan</label><input class="input" id="af-lt" name="linkText" maxlength="40" placeholder="Maklumat lanjut" value="' + esc(v.linkText || '') + '"></div></div>' +
      '<label class="adm-check"><input type="checkbox" name="active"' + (v.active ? ' checked' : '') + '> Paparkan kepada pesakit sekarang</label>' +
      '<p class="field__err" id="af-err" hidden></p>' +
      '<div class="btn-row"><button class="btn btn--accent" type="submit">' + icon('check') + (a ? 'Simpan perubahan' : 'Terbitkan') + '</button><button type="button" class="btn btn--ghost" data-act="ann-cancel">Batal</button></div></div>' +
      '<div class="adm-preview" role="group" aria-label="Pratonton"><p class="adm-preview__k">Pratonton di telefon pesakit</p><div class="adm-phone"><div class="ann"><div class="ann__head">' + img3d('megaphone', 40) + '<h2>Pengumuman klinik</h2></div><ul class="ann-list" id="af-prev"></ul></div></div></div></div></form>';
    var f = $('form', slot);
    function prev() {
      var lvl = f.level.value, t = f.title.value.trim() || 'Tajuk pengumuman', b = f.body.value.trim();
      $('#af-count').textContent = f.body.value.length;
      $('#af-prev').innerHTML = '<li class="ann-item' + (lvl === 'penting' ? ' ann-item--penting' : '') + '">' + (lvl === 'penting' ? '<span class="ann-item__tag">Penting</span>' : '') +
        '<h3>' + esc(t) + '</h3>' + (b ? '<p>' + esc(b) + '</p>' : '') + '<p class="ann-item__meta">' + esc(clinicName(f.clinic.value)) + '</p>' +
        (/^https:\/\//.test(f.link.value.trim()) ? '<span class="btn btn--ghost btn--sm">' + icon('external') + esc(f.linkText.value.trim() || 'Maklumat lanjut') + '</span>' : '') + '</li>';
    }
    f.addEventListener('input', prev); prev();
    slot.scrollIntoView({ block: 'start', behavior: 'smooth' }); setTimeout(function () { f.title.focus({ preventScroll: true }); }, 250);
  }
  async function saveAnn(f) {
    var err = $('#af-err', f), btn = $('button[type=submit]', f);
    function bad(m, el) { err.textContent = m; err.hidden = false; if (el) el.focus(); }
    err.hidden = true;
    var title = f.title.value.trim(), body = f.body.value.trim(), link = f.link.value.trim();
    if (title.length < 3) return bad('Tajuk mesti sekurang-kurangnya 3 aksara.', f.title);
    if (link && !/^https:\/\/[^\s<>"']+$/.test(link)) return bad('Pautan mesti bermula dengan https:// dan tanpa ruang.', f.link);
    var start = f.start.value ? new Date(dayStartUTC(f.start.value)) : null;
    var end = f.end.value ? new Date(dayStartUTC(f.end.value) + DAY - 1000) : null;
    if (start && end && end < start) return bad('Tarikh tamat mesti selepas tarikh mula.', f.end);
    if (!canPostFor(f.clinic.value)) return bad('Anda hanya boleh membuat pengumuman untuk klinik anda.');
    var data = { title: title, body: body, clinic: f.clinic.value, level: f.level.value === 'penting' ? 'penting' : 'info', link: link, linkText: f.linkText.value.trim().slice(0, 40), active: f.active.checked, start: start, end: end, by: me.email, byName: String(me.name).slice(0, 80) };
    busy(btn, true, 'Menyimpan…');
    try {
      if (annEdit) await F.update('announcements/' + annEdit._id, data, ['updatedAt'], await tok());
      else { data.createdBy = me.email; await F.create('announcements', null, data, ['createdAt', 'updatedAt'], await tok()); }
      toast(annEdit ? 'Pengumuman dikemas kini.' : (data.active ? 'Pengumuman diterbitkan.' : 'Pengumuman disimpan (tidak aktif).'));
      $('#ann-form-slot').innerHTML = ''; annEdit = null;
      await loadAnn(); drawAnnList();
    } catch (e) { busy(btn, false); bad(errText(e)); }
  }
  async function toggleAnn(id, btn) {
    var a = annRows.filter(function (x) { return x._id === id; })[0]; if (!a) return;
    busy(btn, true, '…');
    try { await F.update('announcements/' + id, { active: !a.active, by: me.email, byName: String(me.name).slice(0, 80) }, ['updatedAt'], await tok()); toast(a.active ? 'Pengumuman dinyahaktifkan.' : 'Pengumuman diaktifkan.'); await loadAnn(); drawAnnList(); }
    catch (e) { busy(btn, false); toast(errText(e), true); }
  }
  async function deleteAnn(id, btn) {
    var a = annRows.filter(function (x) { return x._id === id; })[0]; if (!a) return;
    if (!window.confirm('Padam pengumuman “' + a.title + '”? Tindakan ini tidak boleh dibatalkan.')) return;
    busy(btn, true, '…');
    try { await F.remove('announcements/' + id, await tok()); toast('Pengumuman dipadam.'); await loadAnn(); drawAnnList(); }
    catch (e) { busy(btn, false); toast(errText(e), true); }
  }

  /* =========================================================
     PENDAFTAR (superadmin sahaja)
     ========================================================= */
  var staffRows = null;
  async function loadStaff() { staffRows = (await F.query({ from: [{ collectionId: 'staff' }], limit: 500 }, await tok())).sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); }); }
  async function renderStaff() {
    var box = $('#adm-view');
    box.innerHTML = '<section class="adm-sec" aria-labelledby="st-h"><div class="adm-sec__head"><div><h1 id="st-h">Pendaftar</h1>' +
      '<p class="muted">Tambah emel petugas yang dibenarkan log masuk. Mereka log masuk dengan akaun Google bagi emel itu, atau pilih “Kali pertama? Cipta kata laluan” dengan emel yang sama.</p></div></div>' +
      '<form class="card adm-form adm-staffform" data-form="staff" novalidate><h2>' + icon('plus') + 'Tambah atau kemas kini pendaftar</h2><div class="adm-4col">' +
      '<div class="field"><label for="sf-email">Emel</label><input class="input" id="sf-email" name="email" type="email" inputmode="email" autocomplete="off" required></div>' +
      '<div class="field"><label for="sf-name">Nama</label><input class="input" id="sf-name" name="name" maxlength="80" autocomplete="off" required></div>' +
      '<div class="field"><label for="sf-role">Peranan</label><select class="input" id="sf-role" name="role"><option value="pendaftar">Pendaftar klinik</option><option value="admin">Pentadbir daerah</option></select></div>' +
      '<div class="field"><label for="sf-clinic">Klinik</label><select class="input" id="sf-clinic" name="clinic"><option value="semua">Semua klinik</option>' + CLIN.map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<p class="small muted">Pendaftar klinik hanya boleh membuat pengumuman untuk klinik sendiri. Pentadbir daerah boleh membuat pengumuman untuk semua klinik. Semua boleh melihat analisis.</p>' +
      '<p class="field__err" id="sf-err" hidden></p><button class="btn btn--accent" type="submit">' + icon('check') + 'Simpan pendaftar</button></form>' +
      '<div id="staff-list"><div class="adm-loading"><span class="adm-spin" aria-hidden="true"></span>Memuatkan…</div></div></section>';
    try { await loadStaff(); drawStaff(); }
    catch (e) { $('#staff-list').innerHTML = '<div class="notice notice--red" role="alert">' + icon('info') + '<p>' + esc(errText(e)) + '</p></div>'; }
  }
  function drawStaff() {
    var el = $('#staff-list'); if (!el) return;
    var supers = SUPERS.map(function (e) { return '<tr><td><strong>' + esc(e === me.email ? me.name : e) + '</strong><br><span class="small muted">' + esc(e) + '</span></td><td>Superadmin</td><td>Semua klinik</td><td><span class="pill pill--on">Aktif</span></td><td class="small muted">Ditetapkan dalam konfigurasi</td></tr>'; }).join('');
    el.innerHTML = '<div class="card adm-tablecard"><table class="adm-table adm-table--staff"><caption>' + (staffRows.length + SUPERS.length) + ' akaun</caption><thead><tr><th scope="col">Nama</th><th scope="col">Peranan</th><th scope="col">Klinik</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Tindakan</span></th></tr></thead><tbody>' + supers +
      staffRows.map(function (s) {
        return '<tr><td><strong>' + esc(s.name) + '</strong><br><span class="small muted">' + esc(s.email) + '</span></td><td>' + esc(ROLE[s.role === 'admin' ? 'admin' : 'pendaftar']) + '</td><td>' + esc(shortClinic(s.clinic)) + '</td>' +
          '<td><span class="pill pill--' + (s.active ? 'on' : 'off') + '">' + (s.active ? 'Aktif' : 'Tidak aktif') + '</span></td>' +
          '<td class="adm-rowact"><button type="button" class="btn btn--ghost btn--sm" data-act="st-edit" data-id="' + esc(s._id) + '">' + icon('edit') + 'Sunting</button>' +
          '<button type="button" class="btn btn--ghost btn--sm" data-act="st-toggle" data-id="' + esc(s._id) + '">' + (s.active ? 'Nyahaktif' : 'Aktifkan') + '</button>' +
          '<button type="button" class="btn btn--ghost btn--sm adm-danger" data-act="st-del" data-id="' + esc(s._id) + '">' + icon('trash') + '<span class="sr-only">Padam ' + esc(s.name) + '</span></button></td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  async function saveStaff(f, override) {
    var err = $('#sf-err', f), btn = $('button[type=submit]', f);
    function bad(m, el) { err.textContent = m; err.hidden = false; if (el) el.focus(); }
    err.hidden = true;
    var email = f.email.value.trim().toLowerCase(), name = f.name.value.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return bad('Sila masukkan emel yang sah.', f.email);
    if (SUPERS.indexOf(email) > -1) return bad('Emel ini sudah superadmin.', f.email);
    if (name.length < 2) return bad('Sila masukkan nama.', f.name);
    var old = staffRows.filter(function (s) { return s._id === email; })[0];
    var data = { email: email, name: name, role: f.role.value === 'admin' ? 'admin' : 'pendaftar', clinic: f.clinic.value, active: old ? (override && 'active' in override ? override.active : old.active) : true, addedBy: old ? (old.addedBy || me.email) : me.email };
    if (old && old.addedAt) data.addedAt = old.addedAt;
    busy(btn, true, 'Menyimpan…');
    try {
      await F.set('staff/' + email, data, old && old.addedAt ? ['updatedAt'] : ['addedAt', 'updatedAt'], await tok());
      toast(old ? 'Pendaftar dikemas kini.' : 'Pendaftar ditambah. Mereka kini boleh log masuk.');
      f.reset(); busy(btn, false); await loadStaff(); drawStaff();
    } catch (e) { busy(btn, false); bad(errText(e)); }
  }
  async function staffAction(act, id, btn) {
    var s = staffRows.filter(function (x) { return x._id === id; })[0]; if (!s) return;
    if (act === 'st-edit') {
      var f = $('form[data-form="staff"]'); f.email.value = s.email; f.name.value = s.name; f.role.value = s.role === 'admin' ? 'admin' : 'pendaftar'; f.clinic.value = s.clinic || 'semua';
      f.scrollIntoView({ block: 'start', behavior: 'smooth' }); f.name.focus({ preventScroll: true }); return;
    }
    busy(btn, true, '…');
    try {
      if (act === 'st-toggle') {
        var d = { email: s.email, name: s.name, role: s.role, clinic: s.clinic, active: !s.active, addedBy: s.addedBy || me.email };
        if (s.addedAt) d.addedAt = s.addedAt;
        await F.set('staff/' + id, d, ['updatedAt'], await tok()); toast(s.active ? 'Akaun dinyahaktifkan.' : 'Akaun diaktifkan.');
      } else if (act === 'st-del') {
        if (!window.confirm('Buang ' + s.name + ' (' + s.email + ') daripada senarai pendaftar?')) { busy(btn, false); return; }
        await F.remove('staff/' + id, await tok()); toast('Pendaftar dibuang.');
      }
      await loadStaff(); drawStaff();
    } catch (e) { busy(btn, false); toast(errText(e), true); }
  }

  /* ---------- Acara ---------- */
  document.addEventListener('click', function (e) {
    var m = e.target.closest('[data-mode]'); if (m) { loginMode = m.getAttribute('data-mode'); renderLogin(); var em = $('#lg-email'); if (em) em.focus(); return; }
    var r = e.target.closest('[data-range]');
    if (r) {
      A.range = r.getAttribute('data-range');
      $$('[data-range]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === r)); });
      var cu = $('.adm-custom'); if (cu) cu.hidden = A.range !== 'custom';
      if (A.range !== 'custom') loadAnalytics(false);
      return;
    }
    var a = e.target.closest('[data-act]'); if (!a) return;
    var act = a.getAttribute('data-act'), id = a.getAttribute('data-id');
    if (act === 'google') googleLogin(a);
    else if (act === 'logout') { auth.signOut(); location.hash = ''; }
    else if (act === 'resend') { a.disabled = true; user.sendEmailVerification({ url: location.href.split('#')[0] }).then(function () { toast('Emel pengesahan dihantar semula.'); }).catch(function (er) { toast(errText(er), true); }).then(function () { a.disabled = false; }); }
    else if (act === 'verified' || act === 'recheck') { busy(a, true, 'Menyemak…'); user.reload().then(function () { return user.getIdToken(true); }).then(function () { onUser(auth.currentUser); }).catch(function (er) { busy(a, false); toast(errText(er), true); }); }
    else if (act === 'an-refresh') loadAnalytics(true);
    else if (act === 'an-csv') downloadCsv();
    else if (act === 'ann-new') annForm(null);
    else if (act === 'ann-edit') annForm(annRows.filter(function (x) { return x._id === id; })[0]);
    else if (act === 'ann-cancel') { $('#ann-form-slot').innerHTML = ''; annEdit = null; }
    else if (act === 'ann-toggle') toggleAnn(id, a);
    else if (act === 'ann-del') deleteAnn(id, a);
    else if (/^st-/.test(act)) staffAction(act, id, a);
  });
  document.addEventListener('submit', function (e) {
    var f = e.target, k = f.getAttribute('data-form'); if (!k) return;
    e.preventDefault();
    if (k === 'login') submitLogin(f);
    else if (k === 'ann') saveAnn(f);
    else if (k === 'staff') saveStaff(f);
    else if (k === 'an-filter') { A.range = 'custom'; A.from = f.from.value; A.to = f.to.value; if (A.from && A.to) loadAnalytics(false); }
  });
  document.addEventListener('change', function (e) {
    if (e.target.name === 'clinic' && e.target.closest('[data-form="an-filter"]')) { A.clinic = e.target.value; if (A.rows) drawAnalytics(rangeBounds()); }
  });
  window.addEventListener('hashchange', function () { if (me) renderShell(); });
  var rT; window.addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { if (me && A.agg && $('#ch-day')) drawCharts(); }, 150); });

  /* ---------- Mula ---------- */
  function boot() {
    brand();
    if (!F || !F.ready || !window.firebase || !C.firebase || !C.firebase.authDomain) { renderNoConfig(); return; }
    renderLoading('Memuatkan…');
    firebase.initializeApp({ apiKey: C.firebase.apiKey, authDomain: C.firebase.authDomain, projectId: C.firebase.projectId, appId: C.firebase.appId });
    auth = firebase.auth(); auth.languageCode = 'ms';
    auth.onAuthStateChanged(function (u) { onUser(u); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
