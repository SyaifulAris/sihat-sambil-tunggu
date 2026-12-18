/* =========================================================
   KALKULATOR KESIHATAN — untuk orang awam (v1.6)
   Semua pengiraan berlaku dalam peranti. Nilai yang dimasukkan
   TIDAK disimpan dan TIDAK dihantar ke mana-mana.
   Bukan diagnosis dan bukan nasihat rawatan.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var esc = function (s) { return S.esc(s); };
  var L = function (o) { return S.L(o); };
  var icon = function (n, x) { return S.icon(n, x); };
  function isEn() { return S.lang && S.lang() === 'en'; }
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function fmt(v, d) { return Number(v).toFixed(d || 0); }

  /* =========================================================
     1. FUNGSI PENGIRAAN TULEN (boleh diuji tanpa paparan)
     ========================================================= */
  var K = (S.kira = {});
  var LOG10 = Math.log10 || function (n) { return Math.log(n) / Math.LN10; };

  /* BMI dewasa — CPG Management of Obesity (2023) */
  K.bmi = function (kg, cm) { return kg > 0 && cm > 0 ? kg / Math.pow(cm / 100, 2) : null; };
  K.healthyWeight = function (cm) { var m2 = Math.pow(cm / 100, 2); return [18.5 * m2, 22.9 * m2]; };
  K.waistHigh = function (sex, cm) { return sex === 'f' ? cm >= 80 : cm >= 90; };

  /* eGFR — persamaan CKD-EPI 2021 (tanpa pemboleh ubah kaum); kreatinin µmol/L */
  K.UMOL_PER_MGDL = 88.4;
  K.egfr = function (age, sex, scrUmol) {
    if (!(age >= 18 && scrUmol > 0)) return null;
    var f = sex === 'f';
    var r = (scrUmol / K.UMOL_PER_MGDL) / (f ? 0.7 : 0.9);
    return 142 * Math.pow(Math.min(r, 1), f ? -0.241 : -0.302) * Math.pow(Math.max(r, 1), -1.2) *
      Math.pow(0.9938, age) * (f ? 1.012 : 1);
  };
  /* Kategori GFR KDIGO: 0=G1 … 5=G5 */
  K.egfrStage = function (v) { return v >= 90 ? 0 : v >= 60 ? 1 : v >= 45 ? 2 : v >= 30 ? 3 : v >= 15 ? 4 : 5; };

  /* Peratus lemak badan — kaedah ukur lilit US Navy (Hodgdon & Beckett 1984), unit cm */
  K.navyBF = function (sex, h, neck, waist, hip) {
    var x = sex === 'f' ? waist + hip - neck : waist - neck;
    if (!(h > 0 && x > 0)) return null;
    return sex === 'f'
      ? 495 / (1.29579 - 0.35004 * LOG10(x) + 0.22100 * LOG10(h)) - 450
      : 495 / (1.0324 - 0.19077 * LOG10(x) + 0.15456 * LOG10(h)) - 450;
  };
  /* Kategori umum American Council on Exercise: indeks 0..4 */
  K.BF_CUT = { m: [6, 14, 18, 25], f: [14, 21, 25, 32] };
  K.bfBand = function (sex, p) { var c = K.BF_CUT[sex === 'f' ? 'f' : 'm'], i = 0; while (i < 4 && p >= c[i]) i++; return i; };

  /* Kehamilan — Peraturan Naegele (HPHT + 280 hari, dilaraskan untuk panjang kitaran) */
  function dayNum(d) { return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
  function fromDayNum(n) { var u = new Date(n * 864e5); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate()); }
  K.parseDate = function (s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3] ? d : null;
  };
  K.isoDate = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
  K.pregnancy = function (mode, date, today, cycle) {
    var adj = mode === 'edd' ? 0 : (cycle || 28) - 28;
    var t = dayNum(today), x = dayNum(date);
    var eddN = mode === 'edd' ? x : x + 280 + adj;
    var ga = 280 - (eddN - t);
    return {
      gaDays: ga, weeks: Math.floor(ga / 7), days: ((ga % 7) + 7) % 7,
      edd: fromDayNum(eddN), daysLeft: eddN - t,
      trimester: ga < 98 ? 1 : ga < 196 ? 2 : 3
    };
  };

  /* Gula darah — ambang setara mmol/L & mg/dL (CPG T2DM 2020) */
  K.MGDL_PER_MMOL = 18;
  var GT = { // [mmol/L, mg/dL]
    low: [3.9, 70], tLow: [4.4, 80], ifg: [6.1, 110], dmF: [7.0, 126], igt: [7.8, 140],
    tPost: [8.5, 153], dmR: [11.1, 200], vhigh: [16.7, 300]
  };
  K.GT = GT;
  /* timing: 'fast' (puasa/sebelum makan) | 'post' (2 jam selepas makan) | 'rand' (rawak); dm: true/false */
  K.glucose = function (v, unit, timing, dm) {
    var u = unit === 'mgdl' ? 1 : 0;
    function lt(k) { return v < GT[k][u]; }
    function le(k) { return v <= GT[k][u]; }
    if (lt('low')) return 'low';
    if (!lt('vhigh')) return 'vhigh';
    if (dm) {
      if (lt('tLow')) return 'lowish';
      if (timing === 'fast') return le('dmF') ? 'target' : 'above';
      return le('tPost') ? 'target' : 'above';
    }
    if (timing === 'fast') return lt('ifg') ? 'normal' : lt('dmF') ? 'ifg' : 'dmrange';
    if (timing === 'post') return lt('igt') ? 'normal' : lt('dmR') ? 'igt' : 'dmrange';
    return lt('dmR') ? 'below' : 'dmrange';
  };

  /* DASS-21 — Lovibond & Lovibond (1995), domain awam. Versi BM: Musa, Fadzil & Zain (2007). */
  var DASS_ITEMS = [
    ['s', 'Saya dapati diri saya sukar ditenteramkan', 'I found it hard to wind down'],
    ['a', 'Saya sedar mulut saya terasa kering', 'I was aware of dryness of my mouth'],
    ['d', 'Saya tidak dapat mengalami perasaan positif sama sekali', 'I couldn’t seem to experience any positive feeling at all'],
    ['a', 'Saya mengalami kesukaran bernafas (contohnya pernafasan yang laju, tercungap-cungap walaupun tidak melakukan senaman fizikal)', 'I experienced breathing difficulty (e.g. excessively rapid breathing, breathlessness in the absence of physical exertion)'],
    ['d', 'Saya sukar untuk mendapatkan semangat bagi melakukan sesuatu perkara', 'I found it difficult to work up the initiative to do things'],
    ['s', 'Saya cenderung untuk bertindak keterlaluan dalam sesuatu keadaan', 'I tended to over-react to situations'],
    ['a', 'Saya rasa menggeletar (contohnya pada tangan)', 'I experienced trembling (e.g. in the hands)'],
    ['s', 'Saya rasa saya menggunakan banyak tenaga dalam keadaan cemas', 'I felt that I was using a lot of nervous energy'],
    ['a', 'Saya bimbang keadaan di mana saya mungkin menjadi panik dan melakukan perkara yang membodohkan diri sendiri', 'I was worried about situations in which I might panic and make a fool of myself'],
    ['d', 'Saya rasa saya tidak mempunyai apa-apa untuk diharapkan', 'I felt that I had nothing to look forward to'],
    ['s', 'Saya dapati diri saya semakin gelisah', 'I found myself getting agitated'],
    ['s', 'Saya rasa sukar untuk relaks', 'I found it difficult to relax'],
    ['d', 'Saya rasa sedih dan murung', 'I felt down-hearted and blue'],
    ['s', 'Saya tidak dapat menahan sabar dengan perkara yang menghalang saya meneruskan apa yang saya lakukan', 'I was intolerant of anything that kept me from getting on with what I was doing'],
    ['a', 'Saya rasa hampir-hampir menjadi panik/cemas', 'I felt I was close to panic'],
    ['d', 'Saya tidak bersemangat dengan apa jua yang saya lakukan.', 'I was unable to become enthusiastic about anything'],
    ['d', 'Saya tidak begitu berharga sebagai seorang individu', 'I felt I wasn’t worth much as a person'],
    ['s', 'Saya rasa yang saya mudah tersentuh', 'I felt that I was rather touchy'],
    ['a', 'Saya sedar tindakbalas jantung saya walaupun tidak melakukan aktiviti fizikal (contohnya kadar denyutan jantung bertambah, atau denyutan jantung berkurangan)', 'I was aware of the action of my heart in the absence of physical exertion (e.g. sense of heart rate increase, heart missing a beat)'],
    ['a', 'Saya berasa takut tanpa sebab yang munasabah', 'I felt scared without any good reason'],
    ['d', 'Saya rasa hidup ini tidak bermakna', 'I felt that life was meaningless']
  ];
  var DASS_OPTS = [
    { bm: 'Tidak langsung menggambarkan keadaan saya', en: 'Did not apply to me at all' },
    { bm: 'Sedikit atau jarang-jarang menggambarkan keadaan saya', en: 'Applied to me to some degree, or some of the time' },
    { bm: 'Banyak atau kerapkali menggambarkan keadaan saya', en: 'Applied to me to a considerable degree, or a good part of time' },
    { bm: 'Sangat banyak atau sangat kerap menggambarkan keadaan saya', en: 'Applied to me very much, or most of the time' }
  ];
  K.DASS_ITEMS = DASS_ITEMS;
  K.DASS_CUT = { d: [10, 14, 21, 28], a: [8, 10, 15, 20], s: [15, 19, 26, 34] };
  K.dassLevel = function (sub, score) { var c = K.DASS_CUT[sub], i = 0; while (i < 4 && score >= c[i]) i++; return i; };
  K.dass = function (ans) {
    var r = { d: 0, a: 0, s: 0 };
    DASS_ITEMS.forEach(function (it, i) { r[it[0]] += +(ans[i] || 0); });
    ['d', 'a', 's'].forEach(function (k) { r[k] *= 2; r[k + 'l'] = K.dassLevel(k, r[k]); });
    r.item21 = +(ans[20] || 0);
    return r;
  };

  /* =========================================================
     2. KOMPONEN PAPARAN
     ========================================================= */
  var LV_ICON = { ok: 'check', low: 'info', watch: 'info', see: 'clinic', urgent: 'siren' };
  var SEX = [['m', { bm: 'Lelaki', en: 'Male' }], ['f', { bm: 'Perempuan', en: 'Female' }]];

  function stepper(id, label, val, min, max, step, unit, hint) {
    return '<div class="form-row" data-row="' + id + '"><label for="' + id + '">' + esc(label) + (unit ? ' <span class="k-unit" data-unit-for="' + id + '">(' + esc(unit) + ')</span>' : '') + '</label>' +
      (hint ? '<p class="field__hint" id="' + id + '-hint">' + esc(hint) + '</p>' : '') +
      '<div class="stepper"><button type="button" data-kstep="-1" data-for="' + id + '" aria-label="' + esc(L({ bm: 'Kurangkan: ', en: 'Decrease: ' }) + label) + '">−</button>' +
      '<input type="number" inputmode="decimal" id="' + id + '" value="' + val + '" min="' + min + '" max="' + max + '" step="' + step + '" aria-describedby="' + (hint ? id + '-hint ' : '') + id + '-err">' +
      '<button type="button" data-kstep="1" data-for="' + id + '" aria-label="' + esc(L({ bm: 'Tambah: ', en: 'Increase: ' }) + label) + '">+</button></div>' +
      '<p class="k-err" id="' + id + '-err" hidden></p></div>';
  }
  function seg(name, label, opts, cur, stack) {
    return '<div class="form-row"><span class="k-label" id="lbl-' + name + '">' + esc(label) + '</span>' +
      '<div class="seg k-seg' + (stack ? ' k-seg--stack' : '') + '" role="group" aria-labelledby="lbl-' + name + '">' + opts.map(function (o) {
        return '<button type="button" data-seg="' + name + '" data-val="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + esc(L(o[1])) + '</button>';
      }).join('') + '</div></div>';
  }
  function setStepper(root, id, o) {
    var el = root.querySelector('#' + id);
    ['min', 'max', 'step'].forEach(function (k) { if (o[k] != null) el.setAttribute(k, o[k]); });
    if (o.val != null) el.value = o.val;
    var u = root.querySelector('[data-unit-for="' + id + '"]'); if (u && o.unit) u.textContent = '(' + o.unit + ')';
  }
  function numStr(v) { return String(+v); }
  function read(root, id) {
    var el = root.querySelector('#' + id); if (!el) return null;
    var err = root.querySelector('#' + id + '-err');
    var v = parseFloat(String(el.value).replace(',', '.'));
    var min = parseFloat(el.min), max = parseFloat(el.max);
    var bad = isNaN(v) || v < min || v > max;
    if (err) {
      err.hidden = !bad;
      err.textContent = bad ? L({ bm: 'Masukkan nombor antara ' + numStr(min) + ' dan ' + numStr(max) + '.', en: 'Enter a number between ' + numStr(min) + ' and ' + numStr(max) + '.' }) : '';
    }
    el.setAttribute('aria-invalid', bad ? 'true' : 'false');
    return bad ? null : v;
  }
  function bind(root, state, update) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-kstep]');
      if (b) {
        var inp = root.querySelector('#' + b.getAttribute('data-for'));
        var st = parseFloat(inp.getAttribute('step')) * parseFloat(b.getAttribute('data-kstep'));
        var v = parseFloat(String(inp.value).replace(',', '.'));
        if (isNaN(v)) v = parseFloat(inp.getAttribute('value')) || parseFloat(inp.min);
        v = Math.min(parseFloat(inp.max), Math.max(parseFloat(inp.min), v + st));
        var dec = (String(Math.abs(parseFloat(inp.getAttribute('step')))).split('.')[1] || '').length;
        inp.value = v.toFixed(dec);
        update(); return;
      }
      var sg = e.target.closest('[data-seg]');
      if (sg) {
        var name = sg.getAttribute('data-seg');
        each(root.querySelectorAll('[data-seg="' + name + '"]'), function (x) { x.setAttribute('aria-pressed', x === sg ? 'true' : 'false'); });
        var prev = state[name];
        state[name] = sg.getAttribute('data-val');
        update(name, prev);
      }
    });
    root.addEventListener('input', function (e) { if (e.target.matches('input[type="number"]')) update(); });
    root.addEventListener('change', function (e) { if (e.target.matches('input[type="checkbox"], input[type="date"]')) update(); });
  }
  function result(level, headHtml, bodyHtml) {
    return '<div class="explain-result k-result lvl-' + level + '">' +
      '<h2 class="k-result__head">' + icon(LV_ICON[level] || 'info', 'width="26" height="26"') + '<span>' + headHtml + '</span></h2>' +
      (bodyHtml || '') + '</div>';
  }
  function bandList(list, active, title) {
    return '<ul class="band-bar band-bar--list k-bands" aria-label="' + esc(title || L({ bm: 'Julat rujukan', en: 'Reference ranges' })) + '">' + list.map(function (b, i) {
      var act = i === active;
      return '<li class="band lvl-' + b.level + (act ? ' is-active' : '') + '"' + (act ? ' aria-current="true"' : '') + '><span class="band__label">' + esc(L(b.label)) +
        (act ? ' <b class="band__you">' + esc(L({ bm: '◀ anda', en: '◀ you' })) + '</b>' : '') + '</span>' + (b.range ? '<small>' + esc(b.range) + '</small>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function notice(kind, iconName, html) { return '<div class="notice notice--' + kind + '">' + icon(iconName) + '<div>' + html + '</div></div>'; }
  function p(o) { return '<p>' + esc(L(o)) + '</p>'; }
  function ul(o) { var a = L(o); return '<ul>' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; }
  function card(title, iconName, body, tone) {
    return '<section class="card' + (tone ? ' card--' + tone : '') + '"><h2>' + icon(iconName) + esc(L(title)) + '</h2>' + body + '</section>';
  }
  function urgentBox() {
    return notice('red', 'siren', '<p><strong>' + esc(S.safety('alertStaff')) + '</strong> ' + esc(S.safety('call999')) + '</p>');
  }
  function reading(id) { return S.byId ? S.byId((S.data || {}).readings, id) : null; }
  function idxIn(bands, v) { for (var i = 0; i < bands.length; i++) if (v < bands[i].lt) return i; return bands.length - 1; }
  function fmtDate(d) {
    try { return d.toLocaleDateString(isEn() ? 'en-GB' : 'ms-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return K.isoDate(d); }
  }
  var PRIV = { bm: 'Nilai anda tidak disimpan', en: 'Your values are not stored' };

  /* =========================================================
     3. SENARAI KALKULATOR
     ========================================================= */
  var TOOLS = [
    { id: 'bmi', icon: 'scale', tone: 'orange', spot: 'scale', status: 'source',
      title: { bm: 'Kalkulator BMI', en: 'BMI Calculator' }, desc: { bm: 'Indeks jisim tubuh dan berat sihat', en: 'Body mass index and healthy weight' },
      sub: { bm: 'Kira indeks jisim tubuh (BMI) dan julat berat sihat untuk ketinggian anda.', en: 'Work out your body mass index (BMI) and the healthy weight range for your height.' },
      terms: ['bmi', 'kalkulator bmi', 'bmi calculator', 'indeks jisim tubuh', 'body mass index', 'berat badan ideal', 'berat sihat', 'healthy weight', 'gemuk', 'obes', 'lilitan pinggang'],
      refs: ['cpg-obesity-2023'] },
    { id: 'hamil', icon: 'pregnant', tone: 'purple', spot: 'baby', status: 'source',
      title: { bm: 'Kalkulator Minggu Kehamilan', en: 'Pregnancy Week Calculator' }, desc: { bm: 'Usia kandungan dan tarikh jangka bersalin', en: 'Weeks pregnant and due date' },
      sub: { bm: 'Kira usia kandungan dan tarikh jangka bersalin daripada hari pertama haid terakhir.', en: 'Work out how many weeks pregnant you are and your due date from the first day of your last period.' },
      terms: ['minggu kehamilan', 'usia kandungan', 'kalkulator hamil', 'pregnancy calculator', 'due date', 'edd', 'lmp', 'hpht', 'tarikh jangka bersalin', 'tarikh bersalin', 'mengandung', 'hamil berapa minggu', 'pregnancy weeks'],
      refs: ['mygov-ibu-hamil', 'mygov-ibu'] },
    { id: 'tekanan-darah', icon: 'pulse', tone: 'red', spot: 'pulse', status: 'source',
      title: { bm: 'Bacaan Tekanan Darah', en: 'Blood Pressure Reading' }, desc: { bm: 'Fahami nombor atas dan bawah', en: 'Understand the top and bottom numbers' },
      sub: { bm: 'Masukkan bacaan tekanan darah untuk melihat kategorinya.', en: 'Enter a blood pressure reading to see its category.' },
      terms: ['tekanan darah', 'bacaan tekanan darah', 'blood pressure', 'bp', 'darah tinggi', 'hipertensi', 'sistolik', 'diastolik', 'bp calculator'],
      refs: ['cpg-htn-2018'] },
    { id: 'gula', icon: 'drop', tone: 'blue', spot: 'drop', status: 'partial',
      title: { bm: 'Bacaan Gula Darah (GM)', en: 'Glucose Meter (GM) Reading' }, desc: { bm: 'Puasa, selepas makan atau rawak', en: 'Fasting, after meals or random' },
      sub: { bm: 'Fahami bacaan glukometer (darah jari) anda, dalam mmol/L atau mg/dL.', en: 'Understand your glucose meter (finger-prick) reading, in mmol/L or mg/dL.' },
      terms: ['gula darah', 'bacaan gula', 'gm', 'glukometer', 'glucometer', 'dextrostix', 'blood sugar', 'blood glucose', 'gula puasa', 'kencing manis', 'diabetes', 'mmol', 'mg/dl', 'hipoglisemia'],
      refs: ['cpg-t2dm-2020'] },
    { id: 'egfr', icon: 'kidney', tone: 'teal', spot: 'kidney', status: 'source',
      title: { bm: 'Kalkulator eGFR', en: 'eGFR Calculator' }, desc: { bm: 'Anggaran fungsi buah pinggang', en: 'Estimated kidney function' },
      sub: { bm: 'Anggarkan fungsi buah pinggang daripada keputusan ujian kreatinin darah anda.', en: 'Estimate kidney function from your blood creatinine result.' },
      terms: ['egfr', 'gfr', 'fungsi buah pinggang', 'kidney function', 'kreatinin', 'creatinine', 'ckd', 'penyakit buah pinggang', 'ckd-epi', 'buah pinggang'],
      refs: ['nkf-ckdepi-2021', 'kdigo-ckd'] },
    { id: 'dass', icon: 'brain', tone: 'green', spot: 'brain', status: 'source',
      title: { bm: 'Saringan DASS-21', en: 'DASS-21 Screening' }, desc: { bm: 'Kemurungan, kebimbangan dan tekanan', en: 'Depression, anxiety and stress' },
      sub: { bm: '21 kenyataan ringkas tentang perasaan anda sepanjang minggu lalu.', en: '21 short statements about how you felt over the past week.' },
      terms: ['dass', 'dass 21', 'dass-21', 'saringan mental', 'kemurungan', 'depression', 'kebimbangan', 'anxiety', 'tekanan', 'stress', 'stres', 'kesihatan mental', 'mental health'],
      refs: ['dass-unsw', 'dass-bm', 'talian-heal', 'befrienders'] },
    { id: 'lemak', icon: 'ruler', tone: 'yellow', spot: 'ruler', status: 'draft',
      title: { bm: 'Kalkulator Lemak Badan', en: 'Body Fat Calculator' }, desc: { bm: 'Kaedah pita ukur (US Navy)', en: 'Tape-measure method (US Navy)' },
      sub: { bm: 'Anggarkan peratus lemak badan menggunakan pita ukur.', en: 'Estimate your body fat percentage with a tape measure.' },
      terms: ['lemak badan', 'body fat', 'peratus lemak', 'body fat percentage', 'us navy', 'lemak perut', 'kalkulator lemak'],
      refs: ['navy-bf', 'ace-bf', 'cpg-obesity-2023'] },
    { id: 'inhaler', icon: 'inhaler', tone: 'blue', spot: 'lungs', status: 'source',
      title: { bm: 'Cara Guna Inhaler (MDI)', en: 'How to Use an Inhaler (MDI)' }, desc: { bm: 'Langkah demi langkah dan video', en: 'Step by step, with video' },
      sub: { bm: 'Teknik betul menggunakan inhaler dos bermeter (MDI), dengan atau tanpa spacer.', en: 'Correct technique for a metered-dose inhaler (MDI), with or without a spacer.' },
      terms: ['inhaler', 'mdi', 'pam asma', 'cara guna inhaler', 'how to use inhaler', 'spacer', 'asma', 'asthma', 'copd', 'penyedut', 'metered dose inhaler', 'puffer'],
      refs: ['healthhub-mdi', 'healthhub-mdi-steps', 'cgh-mdi'] }
  ];

  /* aud: 'public' = Kalkulator Kesihatan (orang awam), 'hcw' = Kalkulator Klinikal (petugas kesihatan) */
  TOOLS.forEach(function (t) { t.aud = t.aud || (/^(bmi|egfr|dass)$/.test(t.id) ? ['public', 'hcw'] : ['public']); });
  var BUILD = {};
  var EXT = [];   // pautan luar untuk hab klinikal
  S.kalk = {
    tools: TOOLS,
    add: function (tool, build) { TOOLS.push(tool); BUILD[tool.id] = build; },
    addLink: function (link) { EXT.push(link); },
    inAud: function (t, a) { return (t.aud || ['public']).indexOf(a) >= 0; },
    hcwOk: function () { try { if (sessionStorage.getItem('sst:hcw') === '1') return true; } catch (e) { } return !!S.kalk._hcw; },
    setHcwOk: function () { S.kalk._hcw = true; try { sessionStorage.setItem('sst:hcw', '1'); } catch (e) { } }
  };
  var HUB = {
    public: { path: '#/kalkulator', title: { bm: 'Kalkulator Kesihatan', en: 'Health Calculators' },
      sub: { bm: 'Kira dan fahami nombor kesihatan anda sendiri sambil menunggu giliran.', en: 'Work out and understand your own health numbers while you wait.' }, spot: 'calc', tone: 'teal' },
    hcw: { path: '#/klinikal', title: { bm: 'Kalkulator Klinikal', en: 'Clinical Calculators' },
      sub: { bm: 'Rujukan pantas untuk doktor, jururawat dan pegawai farmasi di Klinik Kesihatan.', en: 'Quick reference for doctors, nurses and pharmacists in health clinics.' }, spot: 'medkit', tone: 'blue' }
  };

  function statusChip(st) {
    if (st === 'source') return '<span class="chip chip--blue">' + icon('book') + esc(L({ bm: 'Dirujuk silang dengan sumber', en: 'Cross-checked with source' })) + '</span>';
    if (st === 'partial') return '<span class="chip chip--draft">' + icon('info') + esc(L({ bm: 'Sebahagian kandungan DRAF – perlu semakan klinikal', en: 'Some content DRAFT – needs clinical review' })) + '</span>';
    return '<span class="chip chip--draft">' + icon('info') + esc(L({ bm: 'DRAF – perlu semakan klinikal', en: 'DRAFT – needs clinical review' })) + '</span>';
  }
  function frame(tool, ui, inner, ctx) {
    var hcwOnly = !S.kalk.inAud(tool, 'public');
    return '<div class="page kalk kalk--' + tool.id + (hcwOnly ? ' kalk--hcw' : '') + '">' + ui.backLink(HUB[ctx].path) +
      ui.pageHead(L(tool.title), L(tool.sub), S.spot(tool.spot, tool.tone)) +
      '<div class="row k-chips">' + (hcwOnly ? '<span class="chip chip--hcw">' + icon('medkit') + esc(L({ bm: 'Untuk petugas kesihatan', en: 'For health workers' })) + '</span>' : '') +
      statusChip(tool.status) + '<span class="chip">' + icon('lock') + esc(L(PRIV)) + '</span></div>' +
      (hcwOnly ? '<p class="k-hcwnote small">' + esc(L({ bm: 'Rujukan klinikal sahaja. Sahkan setiap dos dan keputusan dengan penilaian klinikal, protokol terkini dan pegawai farmasi.', en: 'Clinical reference only. Verify every dose and decision with clinical judgement, current protocols and a pharmacist.' })) + '</p>' : '') +
      inner +
      '<details class="sect"><summary><span class="num">' + icon('book', 'width="18" height="18"') + '</span>' + esc(S.t('sections.refs')) + icon('plus', 'class="plus"') + '</summary><div class="sect__body">' + ui.refBlock(tool.refs || []) + '</div></details>' +
      '</div>';
  }
  function gate(ui, next) {
    var html = '<div class="page kalk-gate">' + ui.backLink('#/') +
      ui.pageHead(L(HUB.hcw.title), L(HUB.hcw.sub), S.spotSvg(HUB.hcw.spot, HUB.hcw.tone)) +
      '<section class="card card--red k-gate"><h2>' + icon('medkit') + esc(L({ bm: 'Untuk petugas kesihatan sahaja', en: 'For health workers only' })) + '</h2>' +
      '<p>' + esc(L({ bm: 'Bahagian ini mengandungi dos ubat, cecair dan skor klinikal untuk kegunaan doktor, jururawat dan pegawai farmasi. Ia bukan untuk pesakit atau penjaga.', en: 'This section contains medicine doses, fluids and clinical scores for doctors, nurses and pharmacists. It is not for patients or carers.' })) + '</p>' +
      '<p><strong>' + esc(L({ bm: 'Pesakit atau ibu bapa: jangan beri ubat berdasarkan halaman ini. Tanya doktor atau ahli farmasi.', en: 'Patients or parents: do not give medicine based on these pages. Ask a doctor or pharmacist.' })) + '</strong></p>' +
      '<div class="btn-row"><button type="button" class="btn btn--lg" data-kact="hcw-ok" data-next="' + esc(next) + '">' + icon('check') + esc(L({ bm: 'Saya petugas kesihatan — teruskan', en: 'I am a health worker — continue' })) + '</button>' +
      '<a class="btn btn--ghost btn--lg" href="#/kalkulator">' + icon('calc') + esc(L({ bm: 'Saya pesakit / penjaga', en: 'I am a patient / carer' })) + '</a></div></section></div>';
    return { html: html, title: L(HUB.hcw.title), after: function () {
      var b = document.querySelector('[data-kact="hcw-ok"]');
      if (b) b.addEventListener('click', function () { S.kalk.setHcwOk(); var n = b.getAttribute('data-next') || '#/klinikal'; if (location.hash === n) S.route(); else location.hash = n; });
    } };
  }

  /* ---------- Hab kalkulator (awam / klinikal) ---------- */
  S.kalk.hub = function (ui, aud) {
    aud = aud === 'hcw' ? 'hcw' : 'public';
    if (aud === 'hcw' && !S.kalk.hcwOk()) return gate(ui, '#/klinikal');
    var hb = HUB[aud], base = aud === 'hcw' ? '#/klinikal/' : '#/kalkulator/';
    var list = TOOLS.filter(function (t) { return S.kalk.inAud(t, aud); });
    if (aud === 'hcw') list.sort(function (a, b) { return (S.kalk.inAud(a, 'public') ? 1 : 0) - (S.kalk.inAud(b, 'public') ? 1 : 0); });
    function tile(tl) {
      return '<a class="module-card module-card--pro" href="' + base + tl.id + '"><span class="mi mi--' + tl.tone + '" aria-hidden="true">' + icon(tl.icon) + '</span>' +
        '<span class="module-card__title">' + esc(L(tl.title)) + '</span><span class="module-card__desc">' + esc(L(tl.desc)) + '</span></a>';
    }
    var html = '<div class="page kalk-hub kalk-hub--' + aud + '">' + ui.backLink('#/') +
      ui.pageHead(L(hb.title), L(hb.sub), S.spotSvg(hb.spot, hb.tone)) +
      (aud === 'public'
        ? notice('teal', 'lock', '<p>' + esc(L({ bm: 'Semua pengiraan dibuat dalam telefon anda. Nombor yang anda masukkan tidak disimpan dan tidak dihantar ke klinik. Keputusan ialah panduan pendidikan, bukan diagnosis.', en: 'All calculations happen on your phone. The numbers you enter are not stored or sent to the clinic. Results are educational guidance, not a diagnosis.' })) + '</p>')
        : notice('yellow', 'medkit', '<p>' + esc(L({ bm: 'Untuk petugas kesihatan. Rujukan klinikal sahaja — sahkan dengan penilaian klinikal, CPG dan protokol terkini. Tiada data pesakit disimpan.', en: 'For health workers. Clinical reference only — verify with clinical judgement, CPGs and current protocols. No patient data is stored.' })) + '</p>')) +
      '<nav aria-label="' + esc(L({ bm: 'Senarai kalkulator', en: 'Calculator list' })) + '"><div class="module-grid module-grid--pro kalk-grid">' + list.map(tile).join('') + '</div></nav>' +
      (aud === 'hcw' && EXT.length ? '<section class="card k-ext"><h2>' + icon('external') + esc(L({ bm: 'Alat lain di KK Buloh Kasap', en: 'More tools at KK Buloh Kasap' })) + '</h2>' +
        '<p class="small muted">' + esc(L({ bm: 'Dibuka di laman luar (kkbulohkasap.com) dalam tab baharu.', en: 'Opens on an external site (kkbulohkasap.com) in a new tab.' })) + '</p><ul class="k-extlist">' +
        EXT.map(function (x) { return '<li><a href="' + esc(x.url) + '" target="_blank" rel="noopener noreferrer"><strong>' + esc(L(x.title)) + '</strong><span>' + esc(L(x.desc)) + '</span>' + icon('external', 'width="16" height="16"') + '</a></li>'; }).join('') + '</ul></section>' : '') +
      (aud === 'public'
        ? '<p class="small muted">' + esc(L({ bm: 'Jika anda rasa tidak sihat sekarang, jangan tunggu keputusan kalkulator — maklumkan petugas di kaunter.', en: 'If you feel unwell now, do not wait for a calculator result — tell the staff at the counter.' })) + '</p>' +
          '<p class="k-hcwlink"><a href="#/klinikal">' + icon('medkit') + esc(L({ bm: 'Petugas kesihatan? Buka Kalkulator Klinikal', en: 'Health worker? Open Clinical Calculators' })) + icon('chev', 'class="chev"') + '</a></p>'
        : '<p class="k-hcwlink"><a href="#/kalkulator">' + icon('calc') + esc(L({ bm: 'Kalkulator untuk pesakit (orang awam)', en: 'Calculators for patients (public)' })) + icon('chev', 'class="chev"') + '</a></p>') +
      '</div>';
    return { html: html, title: L(hb.title) };
  };

  S.kalk.tool = function (id, ui, ctx) {
    ctx = ctx === 'hcw' ? 'hcw' : 'public';
    var tool = null;
    TOOLS.forEach(function (x) { if (x.id === id) tool = x; });
    if (!tool || !BUILD[id]) return null;
    if (!S.kalk.inAud(tool, ctx)) {
      if (ctx === 'public') { ctx = 'hcw'; }
      else { ctx = 'public'; }
    }
    if (ctx === 'hcw' && !S.kalk.inAud(tool, 'public') && !S.kalk.hcwOk()) return gate(ui, '#/klinikal/' + id);
    var b = BUILD[id](tool, ui, ctx);
    return { html: frame(tool, ui, b.html, ctx), title: L(tool.title), after: function () { b.after(document.querySelector('.kalk--' + id), ctx); } };
  };

  /* =========================================================
     4. BMI
     ========================================================= */
  BUILD.bmi = function () {
    var rd = reading('bmi');
    var bands = rd ? rd.explorer.bands : [];
    var html = '<section class="card k-card"><div class="explorer">' +
      '<p class="small muted k-scope">' + esc(L({ bm: 'Untuk dewasa 18 tahun ke atas yang tidak hamil.', en: 'For adults aged 18 and over who are not pregnant.' })) + '</p>' +
      stepper('k-w', L({ bm: 'Berat', en: 'Weight' }), 65, 25, 250, 0.5, 'kg') +
      stepper('k-h', L({ bm: 'Tinggi', en: 'Height' }), 160, 120, 220, 1, 'cm') +
      '<label class="check"><input type="checkbox" id="k-waist-on"> <span>' + esc(L({ bm: 'Saya juga ada ukuran lilitan pinggang', en: 'I also have my waist measurement' })) + '</span></label>' +
      '<div id="k-waist-box" hidden>' + seg('sex', L({ bm: 'Jantina', en: 'Sex' }), SEX, 'm') +
      stepper('k-waist', L({ bm: 'Lilitan pinggang', en: 'Waist circumference' }), 85, 40, 200, 1, 'cm', L({ bm: 'Ukur di pertengahan antara rusuk terbawah dan tulang pinggul, selepas menghembus nafas.', en: 'Measure midway between the lowest rib and the hip bone, after breathing out.' })) + '</div>' +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      card({ bm: 'Had kalkulator ini', en: 'Limits of this calculator' }, 'info', ul({
        bm: ['BMI tidak membezakan lemak dan otot — atlet yang berotot mungkin mendapat BMI tinggi.', 'Tidak sesuai untuk kanak-kanak dan remaja (gunakan carta pertumbuhan) atau ibu hamil.', 'Lemak di perut lebih berbahaya. Lilitan pinggang membantu menilai risiko ini.'],
        en: ['BMI does not tell fat from muscle — muscular athletes may get a high BMI.', 'Not suitable for children and teenagers (use growth charts) or pregnant women.', 'Belly fat is more harmful. Waist circumference helps assess this risk.']
      })) +
      '<p><a class="btn btn--ghost" href="#/bacaan/bmi">' + icon('book') + esc(L({ bm: 'Ketahui lebih lanjut tentang BMI', en: 'Learn more about BMI' })) + '</a></p>';
    return {
      html: html, after: function (root) {
        var state = { sex: 'm' };
        function update() {
          var on = root.querySelector('#k-waist-on').checked;
          root.querySelector('#k-waist-box').hidden = !on;
          var out = root.querySelector('#k-out');
          var w = read(root, 'k-w'), h = read(root, 'k-h');
          if (w == null || h == null || !bands.length) { out.innerHTML = ''; return; }
          var b = K.bmi(w, h), i = idxIn(bands, b), bd = bands[i], hw = K.healthyWeight(h);
          var body = '<p>' + esc(L(bd.note)) + '</p>' +
            '<p>' + esc(L({ bm: 'Julat berat sihat untuk ketinggian ' + h + ' cm:', en: 'Healthy weight range for a height of ' + h + ' cm:' })) + ' <strong>' + fmt(hw[0], 1) + '–' + fmt(hw[1], 1) + ' kg</strong></p>';
          var html2 = bandList(bands, i, L({ bm: 'Kategori BMI dewasa (CPG Obesiti 2023)', en: 'Adult BMI categories (Obesity CPG 2023)' })) +
            result(bd.level, 'BMI <b class="k-big">' + fmt(b, 1) + '</b> <span class="k-unit">kg/m²</span><span class="k-lab">' + esc(L(bd.label)) + '</span>', body);
          if (on) {
            var wc = read(root, 'k-waist');
            if (wc != null) {
              var hi = K.waistHigh(state.sex, wc), lim = state.sex === 'f' ? 80 : 90;
              html2 += hi
                ? notice('yellow', 'info', p({ bm: 'Lilitan pinggang ' + wc + ' cm mencapai atau melebihi had ' + lim + ' cm. Lemak perut berlebihan meningkatkan risiko diabetes dan penyakit jantung, walaupun BMI normal. Bincang dengan doktor.', en: 'A waist of ' + wc + ' cm is at or above the ' + lim + ' cm limit. Excess belly fat raises the risk of diabetes and heart disease, even with a normal BMI. Discuss with a doctor.' }))
                : notice('teal', 'check', p({ bm: 'Lilitan pinggang ' + wc + ' cm di bawah had ' + lim + ' cm.', en: 'A waist of ' + wc + ' cm is below the ' + lim + ' cm limit.' }));
            }
          }
          out.innerHTML = html2;
        }
        bind(root, state, update); update();
      }
    };
  };

  /* =========================================================
     5. MINGGU KEHAMILAN
     ========================================================= */
  BUILD.hamil = function () {
    var today = new Date();
    var html = '<section class="card k-card"><div class="explorer">' +
      seg('mode', L({ bm: 'Saya tahu…', en: 'I know…' }), [['lmp', { bm: 'Hari pertama haid terakhir', en: 'First day of my last period' }], ['edd', { bm: 'Tarikh jangka bersalin', en: 'My due date' }]], 'lmp', true) +
      '<div class="form-row"><label for="k-date" id="k-date-lbl">' + esc(L({ bm: 'Hari pertama haid terakhir', en: 'First day of last period' })) + '</label>' +
      '<p class="field__hint" id="k-date-hint">' + esc(L({ bm: 'Tekan kotak di bawah untuk memilih tarikh.', en: 'Tap the box below to choose a date.' })) + '</p>' +
      '<input class="input k-date" type="date" id="k-date" aria-describedby="k-date-hint k-date-err"><p class="k-err" id="k-date-err" hidden></p></div>' +
      '<div id="k-cycle-box"><label class="check"><input type="checkbox" id="k-cycle-on"> <span>' + esc(L({ bm: 'Kitaran haid saya bukan 28 hari', en: 'My menstrual cycle is not 28 days' })) + '</span></label>' +
      '<div id="k-cycle-row" hidden>' + stepper('k-cycle', L({ bm: 'Panjang kitaran haid', en: 'Cycle length' }), 28, 21, 40, 1, L({ bm: 'hari', en: 'days' })) + '</div></div>' +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      card({ bm: 'Tanda bahaya semasa hamil', en: 'Danger signs in pregnancy' }, 'siren',
        ul({ bm: ['Pendarahan dari faraj', 'Sakit perut yang teruk', 'Air ketuban pecah atau cecair keluar dari faraj', 'Sakit kepala teruk, penglihatan kabur, atau bengkak muka dan tangan', 'Sawan atau pengsan', 'Demam tinggi', 'Pergerakan bayi berkurangan atau tiada'],
          en: ['Bleeding from the vagina', 'Severe abdominal pain', 'Waters breaking or fluid leaking from the vagina', 'Severe headache, blurred vision, or swelling of the face and hands', 'Fits or fainting', 'High fever', 'Baby moving less or not at all'] }) +
        '<p><strong>' + esc(L({ bm: 'Pergi ke klinik atau hospital SEGERA, atau hubungi 999.', en: 'Go to a clinic or hospital IMMEDIATELY, or call 999.' })) + '</strong></p>', 'red') +
      card({ bm: 'Perlu tahu', en: 'Good to know' }, 'info', ul({
        bm: ['Tarikh ini ialah anggaran. Kebanyakan bayi lahir dalam 2 minggu sebelum atau selepas tarikh jangka bersalin.', 'Jika doktor telah menetapkan tarikh daripada imbasan ultrabunyi, ikut tarikh doktor.', 'Ibu hamil disarankan mendaftar di Klinik Kesihatan sebelum kandungan 12 minggu.'],
        en: ['This date is an estimate. Most babies are born within 2 weeks before or after the due date.', 'If your doctor has set a date from an ultrasound scan, follow your doctor’s date.', 'Pregnant women are advised to register at a government health clinic before 12 weeks.']
      }));
    return {
      html: html, after: function (root) {
        var state = { mode: 'lmp' };
        var dateEl = root.querySelector('#k-date');
        function setLimits() {
          var t = new Date(); t.setHours(0, 0, 0, 0);
          var a = new Date(t), b = new Date(t);
          if (state.mode === 'lmp') { a.setDate(a.getDate() - 320); }
          else { a.setDate(a.getDate() - 30); b.setDate(b.getDate() + 300); }
          dateEl.min = K.isoDate(a); dateEl.max = K.isoDate(b);
        }
        function update(changed) {
          if (changed === 'mode') {
            root.querySelector('#k-date-lbl').textContent = state.mode === 'lmp' ? L({ bm: 'Hari pertama haid terakhir', en: 'First day of last period' }) : L({ bm: 'Tarikh jangka bersalin', en: 'Due date' });
            root.querySelector('#k-cycle-box').hidden = state.mode !== 'lmp';
            dateEl.value = ''; setLimits();
          }
          var cyOn = root.querySelector('#k-cycle-on').checked;
          root.querySelector('#k-cycle-row').hidden = !cyOn;
          var out = root.querySelector('#k-out'), err = root.querySelector('#k-date-err');
          err.hidden = true; err.textContent = '';
          var d = K.parseDate(dateEl.value);
          if (!d) { out.innerHTML = '<p class="muted">' + esc(L({ bm: 'Pilih tarikh untuk melihat keputusan.', en: 'Choose a date to see the result.' })) + '</p>'; return; }
          var cycle = 28;
          if (cyOn && state.mode === 'lmp') { cycle = read(root, 'k-cycle'); if (cycle == null) { out.innerHTML = ''; return; } }
          var r = K.pregnancy(state.mode, d, today, cycle);
          function bad(msg) { err.hidden = false; err.textContent = L(msg); out.innerHTML = ''; }
          if (state.mode === 'lmp' && dayNum(d) > dayNum(today)) return bad({ bm: 'Tarikh haid terakhir tidak boleh selepas hari ini.', en: 'The last period cannot be after today.' });
          if (r.gaDays < 0) return bad({ bm: 'Tarikh jangka bersalin ini terlalu jauh (lebih 40 minggu dari hari ini). Semak semula tarikh.', en: 'This due date is too far away (more than 40 weeks from today). Check the date.' });
          if (r.gaDays > 44 * 7) return bad({ bm: 'Tarikh ini memberi usia kandungan lebih 44 minggu. Semak semula tarikh.', en: 'This date gives more than 44 weeks of pregnancy. Check the date.' });
          var wk = r.weeks, dy = r.days;
          var gaTxt = L({ bm: wk + ' minggu ' + dy + ' hari', en: wk + ' weeks ' + dy + ' days' });
          var triTxt = L([null, { bm: 'Trimester pertama', en: 'First trimester' }, { bm: 'Trimester kedua', en: 'Second trimester' }, { bm: 'Trimester ketiga', en: 'Third trimester' }][r.trimester]);
          var pct = Math.max(0, Math.min(100, r.gaDays / 280 * 100));
          var level = r.gaDays >= 42 * 7 ? 'see' : r.gaDays >= 41 * 7 ? 'watch' : 'ok';
          var left = r.daysLeft > 0
            ? L({ bm: r.daysLeft + ' hari lagi', en: r.daysLeft + ' days to go' })
            : r.daysLeft === 0 ? L({ bm: 'Hari ini', en: 'Today' }) : L({ bm: 'Sudah lepas ' + (-r.daysLeft) + ' hari', en: 'Passed by ' + (-r.daysLeft) + ' days' });
          var tips = [];
          if (r.gaDays < 14) tips.push({ bm: 'Usia ini masih sangat awal; ujian kehamilan mungkin belum positif. Jika ujian positif, daftar di Klinik Kesihatan.', en: 'This is still very early; a pregnancy test may not be positive yet. If the test is positive, register at a health clinic.' });
          if (r.gaDays < 84) tips.push({ bm: 'Daftar kehamilan di Klinik Kesihatan sebelum 12 minggu — masih ada ' + (84 - r.gaDays) + ' hari.', en: 'Register your pregnancy at a health clinic before 12 weeks — ' + (84 - r.gaDays) + ' days left.' });
          else tips.push({ bm: 'Jika belum mendaftar kehamilan, daftar di Klinik Kesihatan secepat mungkin dan bawa Buku Pink setiap lawatan.', en: 'If you have not registered your pregnancy, register at a health clinic as soon as possible and bring your pink book to every visit.' });
          if (r.gaDays >= 37 * 7 && r.gaDays < 41 * 7) tips.push({ bm: 'Kandungan sudah cukup bulan. Sediakan beg bersalin dan pastikan anda tahu hospital yang dirancang.', en: 'The pregnancy is now full term. Pack your delivery bag and know which hospital you plan to go to.' });
          if (r.gaDays >= 41 * 7) tips.push({ bm: 'Usia kandungan melepasi tarikh jangka bersalin. Jika belum bersalin, hubungi klinik atau hospital hari ini untuk penilaian.', en: 'The pregnancy is past the due date. If you have not delivered, contact your clinic or hospital today for assessment.' });
          var marks = [[12, '12'], [28, '28'], [40, '40']].map(function (m) { return '<span class="preg-mark" style="left:' + (m[0] / 40 * 100) + '%"><i></i>' + m[1] + '</span>'; }).join('');
          out.innerHTML = result(level, '<b class="k-big">' + esc(gaTxt) + '</b>',
            '<p class="k-tri"><span class="chip chip--blue">' + esc(triTxt) + '</span></p>' +
            '<div class="preg-track" role="img" aria-label="' + esc(L({ bm: 'Usia kandungan ' + wk + ' daripada 40 minggu', en: wk + ' of 40 weeks' })) + '"><span class="preg-fill" style="width:' + pct.toFixed(1) + '%"></span></div>' +
            '<div class="preg-marks" aria-hidden="true">' + marks + '</div>' +
            '<dl class="k-dl"><div><dt>' + esc(L({ bm: 'Tarikh jangka bersalin', en: 'Estimated due date' })) + '</dt><dd>' + esc(fmtDate(r.edd)) + '</dd></div>' +
            '<div><dt>' + esc(L({ bm: 'Baki', en: 'Remaining' })) + '</dt><dd>' + esc(left) + '</dd></div></dl>' +
            '<ul class="k-tips">' + tips.map(function (x) { return '<li>' + esc(L(x)) + '</li>'; }).join('') + '</ul>');
        }
        setLimits();
        bind(root, state, update); update();
      }
    };
  };

  /* =========================================================
     6. TEKANAN DARAH
     ========================================================= */
  BUILD['tekanan-darah'] = function () {
    var rd = reading('tekanan-darah');
    var ex = rd ? rd.explorer : null;
    var html = '<section class="card k-card"><div class="explorer">' +
      stepper('k-sys', L({ bm: 'Sistolik (nombor atas)', en: 'Systolic (top number)' }), 128, 60, 260, 1, 'mmHg') +
      stepper('k-dia', L({ bm: 'Diastolik (nombor bawah)', en: 'Diastolic (bottom number)' }), 82, 30, 160, 1, 'mmHg') +
      seg('med', L({ bm: 'Adakah anda sedang makan ubat darah tinggi?', en: 'Are you taking blood pressure medicine?' }), [['n', { bm: 'Tidak', en: 'No' }], ['y', { bm: 'Ya', en: 'Yes' }]], 'n') +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      (rd && rd.how ? card({ bm: 'Cara mengukur dengan betul', en: 'How to measure correctly' }, 'clipboard', ul(rd.how)) : '') +
      card({ bm: 'Bacaan di rumah', en: 'Home readings' }, 'home', p({ bm: 'Bacaan di rumah biasanya lebih rendah daripada di klinik. Purata bacaan di rumah 135/85 mmHg atau lebih dianggap tinggi. Catat bacaan pagi dan petang selama beberapa hari dan bawa rekod ke klinik.', en: 'Home readings are usually lower than clinic readings. An average home reading of 135/85 mmHg or above is considered high. Record morning and evening readings for several days and bring the record to the clinic.' })) +
      '<p><a class="btn btn--ghost" href="#/bacaan/tekanan-darah">' + icon('book') + esc(L({ bm: 'Ketahui lebih lanjut tentang tekanan darah', en: 'Learn more about blood pressure' })) + '</a></p>';
    return {
      html: html, after: function (root) {
        var state = { med: 'n' };
        function cat(v, key) { for (var i = 0; i < ex.bands.length; i++) if (v < ex.bands[i][key]) return i; return ex.bands.length - 1; }
        function update() {
          var out = root.querySelector('#k-out');
          var s = read(root, 'k-sys'), d = read(root, 'k-dia');
          if (s == null || d == null || !ex) { out.innerHTML = ''; return; }
          var idx = Math.max(cat(s, 'sysLt'), cat(d, 'diaLt'));
          var low = s < 90 || d < 60;
          var band = low && idx < 2 ? ex.low : ex.bands[idx];
          var list = ex.bands.map(function (b) { return { level: b.level, label: b.label, range: b.range }; });
          var body = '<p>' + esc(L(band.note)) + '</p>';
          if (state.med === 'y') body += p({ bm: 'Kategori ini untuk orang yang tidak makan ubat. Bagi anda, doktor akan menetapkan sasaran peribadi — teruskan ubat seperti diarahkan dan bawa rekod bacaan ke klinik.', en: 'These categories are for people not on medicine. Your doctor will set your personal target — keep taking your medicine as directed and bring your readings to the clinic.' });
          var html2 = bandList(list, low && idx < 2 ? -1 : idx, L({ bm: 'Kategori tekanan darah dewasa (CPG Hipertensi 2018)', en: 'Adult blood pressure categories (Hypertension CPG 2018)' })) +
            result(band.level, '<b class="k-big">' + s + '/' + d + '</b> <span class="k-unit">mmHg</span><span class="k-lab">' + esc(L(band.label)) + '</span>', body);
          if (band.level === 'urgent') html2 += urgentBox();
          if (s <= d) html2 += notice('yellow', 'info', p({ bm: 'Semak semula: nombor atas (sistolik) biasanya lebih tinggi daripada nombor bawah (diastolik).', en: 'Check again: the top number (systolic) is usually higher than the bottom number (diastolic).' }));
          out.innerHTML = html2;
        }
        bind(root, state, update); update();
      }
    };
  };

  /* =========================================================
     7. GULA DARAH (GLUKOMETER)
     ========================================================= */
  var GLU = {
    low: { level: 'urgent', label: { bm: 'Rendah (hipoglisemia)', en: 'Low (hypoglycaemia)' }, note: { bm: 'Gula darah di bawah 3.9 mmol/L adalah rendah.', en: 'Blood sugar below 3.9 mmol/L is low.' } },
    vhigh: { level: 'see', label: { bm: 'Sangat tinggi', en: 'Very high' }, note: { bm: 'Bacaan ini sangat tinggi. Hubungi klinik hari ini untuk nasihat.', en: 'This reading is very high. Contact your clinic today for advice.' } },
    lowish: { level: 'watch', label: { bm: 'Sedikit rendah', en: 'Slightly low' }, note: { bm: 'Di bawah julat sasaran (4.4 mmol/L). Perhatikan tanda gula rendah seperti menggeletar, berpeluh dan lapar.', en: 'Below the target range (4.4 mmol/L). Watch for signs of low sugar such as shaking, sweating and hunger.' } },
    target: { level: 'ok', label: { bm: 'Dalam julat sasaran', en: 'Within target' }, note: { bm: 'Bacaan ini dalam julat sasaran umum bagi pesakit diabetes. Doktor mungkin menetapkan sasaran berbeza untuk anda.', en: 'This reading is within the general target for people with diabetes. Your doctor may set a different target for you.' } },
    above: { level: 'watch', label: { bm: 'Melebihi sasaran', en: 'Above target' }, note: { bm: 'Bacaan ini melebihi julat sasaran umum. Jika kerap berlaku, bawa rekod bacaan dan bincang dengan doktor tentang makanan, aktiviti dan ubat anda.', en: 'This reading is above the general target. If it happens often, bring your readings and discuss your food, activity and medicines with your doctor.' } },
    normal: { level: 'ok', label: { bm: 'Normal', en: 'Normal' }, note: { bm: 'Dalam julat normal. Teruskan gaya hidup sihat.', en: 'Within the normal range. Keep up a healthy lifestyle.' } },
    ifg: { level: 'watch', label: { bm: 'Gula puasa terjejas (pra-diabetes)', en: 'Impaired fasting glucose (prediabetes)' }, note: { bm: 'Lebih tinggi daripada normal tetapi di bawah julat diabetes. Bincang dengan doktor tentang ujian makmal dan langkah mencegah diabetes.', en: 'Higher than normal but below the diabetes range. Discuss laboratory tests and diabetes prevention with your doctor.' } },
    igt: { level: 'watch', label: { bm: 'Lebih tinggi daripada normal', en: 'Higher than normal' }, note: { bm: 'Dua jam selepas makan, bacaan 7.8–11.0 mmol/L lebih tinggi daripada normal. Bincang dengan doktor tentang ujian toleransi glukosa (OGTT).', en: 'Two hours after eating, 7.8–11.0 mmol/L is higher than normal. Discuss an oral glucose tolerance test (OGTT) with your doctor.' } },
    below: { level: 'ok', label: { bm: 'Di bawah ambang diabetes', en: 'Below the diabetes threshold' }, note: { bm: 'Bacaan rawak di bawah 11.1 mmol/L. Bacaan rawak bergantung pada waktu makan; saringan yang tepat memerlukan ujian puasa atau HbA1c.', en: 'A random reading below 11.1 mmol/L. Random readings depend on meal times; proper screening needs a fasting test or HbA1c.' } },
    dmrange: { level: 'see', label: { bm: 'Dalam julat diabetes — perlu pengesahan', en: 'In the diabetes range — needs confirmation' }, note: { bm: 'Bacaan ini dalam julat diabetes. Berjumpa doktor untuk ujian darah makmal bagi mengesahkan.', en: 'This reading is in the diabetes range. See a doctor for a laboratory blood test to confirm.' } }
  };
  BUILD.gula = function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      seg('unit', L({ bm: 'Unit pada meter anda', en: 'Unit on your meter' }), [['mmol', { bm: 'mmol/L', en: 'mmol/L' }], ['mgdl', { bm: 'mg/dL', en: 'mg/dL' }]], 'mmol') +
      seg('time', L({ bm: 'Bila bacaan diambil?', en: 'When was it taken?' }), [['fast', { bm: 'Puasa / sebelum makan', en: 'Fasting / before a meal' }], ['post', { bm: '2 jam selepas makan', en: '2 hours after a meal' }], ['rand', { bm: 'Bila-bila masa (rawak)', en: 'Any time (random)' }]], 'fast', true) +
      seg('dm', L({ bm: 'Adakah anda menghidap diabetes?', en: 'Do you have diabetes?' }), [['n', { bm: 'Tidak / tidak pasti', en: 'No / not sure' }], ['y', { bm: 'Ya', en: 'Yes' }]], 'n') +
      stepper('k-g', L({ bm: 'Bacaan gula', en: 'Glucose reading' }), 5.5, 1, 35, 0.1, 'mmol/L') +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      card({ bm: 'Jika gula rendah (bawah 3.9 mmol/L) dan anda sedar', en: 'If sugar is low (below 3.9 mmol/L) and you are awake' }, 'drop',
        '<ol class="k-steps">' + L({ bm: ['Ambil gula cepat serta-merta: contohnya 3 sudu teh gula dilarutkan dalam air, atau setengah gelas air manis atau jus.', 'Rehat dan semak semula gula selepas 15 minit.', 'Jika masih bawah 3.9 mmol/L, ulang langkah 1.', 'Selepas pulih, makan snek atau hidangan seterusnya.', 'Jika mengantuk, keliru atau tidak sedar — JANGAN beri makan atau minum. Hubungi 999.'],
          en: ['Take fast-acting sugar at once: for example 3 teaspoons of sugar dissolved in water, or half a glass of a sweet drink or juice.', 'Rest and check your sugar again after 15 minutes.', 'If still below 3.9 mmol/L, repeat step 1.', 'Once recovered, have a snack or your next meal.', 'If drowsy, confused or unconscious — do NOT give food or drink. Call 999.'] }).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>', 'orange') +
      card({ bm: 'Sasaran umum bagi pesakit diabetes', en: 'General targets for people with diabetes' }, 'target',
        '<div class="table-wrap"><table class="range-table"><caption class="sr-only">' + esc(L({ bm: 'Sasaran gula darah', en: 'Blood sugar targets' })) + '</caption><thead><tr><th scope="col">' + esc(L({ bm: 'Masa', en: 'Time' })) + '</th><th scope="col">mmol/L</th><th scope="col">mg/dL</th></tr></thead><tbody>' +
        '<tr><th scope="row">' + esc(L({ bm: 'Puasa / sebelum makan', en: 'Fasting / before meals' })) + '</th><td>4.4–7.0</td><td>80–126</td></tr>' +
        '<tr><th scope="row">' + esc(L({ bm: 'Selepas makan', en: 'After meals' })) + '</th><td>4.4–8.5</td><td>80–153</td></tr></tbody></table></div>' +
        p({ bm: 'Sumber: CPG Management of Type 2 Diabetes Mellitus, Edisi ke-6 (2020). Sasaran anda mungkin berbeza — ikut nasihat doktor.', en: 'Source: CPG Management of Type 2 Diabetes Mellitus, 6th Edition (2020). Your target may differ — follow your doctor’s advice.' })) +
      notice('yellow', 'info', p({ bm: 'Bacaan glukometer (darah jari) membantu pemantauan tetapi tidak cukup untuk diagnosis. Diagnosis diabetes memerlukan ujian darah vena di makmal.', en: 'Glucose meter (finger-prick) readings help monitoring but are not enough for diagnosis. Diagnosing diabetes needs a venous blood test in a laboratory.' })) +
      '<p><a class="btn btn--ghost" href="#/bacaan/gula-darah">' + icon('book') + esc(L({ bm: 'Ketahui lebih lanjut tentang gula darah', en: 'Learn more about blood sugar' })) + '</a></p>';
    return {
      html: html, after: function (root) {
        var state = { unit: 'mmol', time: 'fast', dm: 'n' };
        function update(changed, prev) {
          if (changed === 'unit' && prev !== state.unit) {
            var el = root.querySelector('#k-g'), cur = parseFloat(el.value);
            if (state.unit === 'mgdl') setStepper(root, 'k-g', { min: 18, max: 630, step: 1, unit: 'mg/dL', val: isNaN(cur) ? 99 : Math.round(cur * K.MGDL_PER_MMOL) });
            else setStepper(root, 'k-g', { min: 1, max: 35, step: 0.1, unit: 'mmol/L', val: isNaN(cur) ? 5.5 : (cur / K.MGDL_PER_MMOL).toFixed(1) });
          }
          var out = root.querySelector('#k-out');
          var v = read(root, 'k-g');
          if (v == null) { out.innerHTML = ''; return; }
          var key = K.glucose(v, state.unit, state.time, state.dm === 'y'), g = GLU[key];
          var mg = state.unit === 'mgdl', other = mg ? fmt(v / K.MGDL_PER_MMOL, 1) + ' mmol/L' : Math.round(v * K.MGDL_PER_MMOL) + ' mg/dL';
          var val = mg ? fmt(v, 0) + ' mg/dL' : fmt(v, 1) + ' mmol/L';
          var body = '<p>' + esc(L(g.note)) + '</p><p class="small muted">' + esc(L({ bm: 'Bersamaan ', en: 'Equal to ' })) + esc(other) + '</p>';
          var html2 = result(g.level, '<b class="k-big">' + esc(val) + '</b><span class="k-lab">' + esc(L(g.label)) + '</span>', body);
          if (key === 'low') html2 += notice('red', 'siren', p({ bm: 'Ikut langkah “Jika gula rendah” di bawah sekarang. Jika anda di klinik, maklumkan petugas segera.', en: 'Follow the “If sugar is low” steps below now. If you are at the clinic, tell a staff member immediately.' }));
          if (key === 'vhigh') html2 += notice('red', 'siren', p({ bm: 'Jika ada muntah, sakit perut, sangat dahaga, nafas laju, mengantuk atau keliru — dapatkan rawatan SEGERA atau hubungi 999.', en: 'If there is vomiting, abdominal pain, extreme thirst, fast breathing, drowsiness or confusion — get care IMMEDIATELY or call 999.' }));
          out.innerHTML = html2;
        }
        bind(root, state, update); update();
      }
    };
  };

  /* =========================================================
     8. eGFR
     ========================================================= */
  var GFR_BANDS = [
    { level: 'ok', label: { bm: 'G1: Normal atau tinggi', en: 'G1: Normal or high' }, range: '≥ 90' },
    { level: 'ok', label: { bm: 'G2: Menurun sedikit', en: 'G2: Mildly decreased' }, range: '60–89' },
    { level: 'watch', label: { bm: 'G3a: Menurun sedikit hingga sederhana', en: 'G3a: Mildly to moderately decreased' }, range: '45–59' },
    { level: 'see', label: { bm: 'G3b: Menurun sederhana hingga teruk', en: 'G3b: Moderately to severely decreased' }, range: '30–44' },
    { level: 'see', label: { bm: 'G4: Menurun teruk', en: 'G4: Severely decreased' }, range: '15–29' },
    { level: 'urgent', label: { bm: 'G5: Kegagalan buah pinggang', en: 'G5: Kidney failure' }, range: '< 15' }
  ];
  var GFR_NOTE = [
    { bm: 'Fungsi buah pinggang dalam julat normal. Ini bukan penyakit buah pinggang kronik melainkan ada tanda lain seperti protein atau darah dalam air kencing.', en: 'Kidney function is in the normal range. This is not chronic kidney disease unless there are other signs such as protein or blood in the urine.' },
    { bm: 'Fungsi buah pinggang menurun sedikit — perkara biasa apabila umur meningkat. Ia hanya dikira penyakit buah pinggang kronik jika ada tanda lain seperti protein dalam air kencing. Teruskan kawalan tekanan darah dan gula.', en: 'Kidney function is mildly decreased — common with age. It only counts as chronic kidney disease if there are other signs such as protein in the urine. Keep your blood pressure and sugar under control.' },
    { bm: 'Fungsi buah pinggang menurun. Penyakit buah pinggang kronik disahkan jika eGFR kekal di bawah 60 lebih daripada 3 bulan. Bincang dengan doktor tentang ujian ulangan, ujian air kencing dan ubat anda.', en: 'Kidney function is decreased. Chronic kidney disease is confirmed if eGFR stays below 60 for more than 3 months. Discuss repeat tests, urine tests and your medicines with your doctor.' },
    { bm: 'Fungsi buah pinggang menurun dengan ketara. Bincang dengan doktor tentang ujian ulangan, ubat yang selamat untuk buah pinggang dan pemantauan rapi.', en: 'Kidney function is clearly decreased. Discuss repeat tests, kidney-safe medicines and close monitoring with your doctor.' },
    { bm: 'Fungsi buah pinggang menurun teruk. Biasanya perlu penjagaan bersama doktor pakar buah pinggang. Pastikan anda ada temujanji susulan.', en: 'Kidney function is severely decreased. Care usually involves a kidney specialist. Make sure you have a follow-up appointment.' },
    { bm: 'Tahap kegagalan buah pinggang. Perlu rawatan pakar. Jika anda belum dirawat oleh pakar, berjumpa doktor secepat mungkin.', en: 'Kidney failure level. Specialist care is needed. If you are not already under a specialist, see a doctor as soon as possible.' }
  ];
  BUILD.egfr = function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      '<p class="small muted k-scope">' + esc(L({ bm: 'Untuk dewasa 18 tahun ke atas. Gunakan nilai kreatinin daripada laporan ujian darah anda.', en: 'For adults aged 18 and over. Use the creatinine value from your blood test report.' })) + '</p>' +
      stepper('k-age', L({ bm: 'Umur', en: 'Age' }), 50, 18, 110, 1, L({ bm: 'tahun', en: 'years' })) +
      seg('sex', L({ bm: 'Jantina', en: 'Sex' }), SEX, 'm') +
      seg('unit', L({ bm: 'Unit kreatinin dalam laporan', en: 'Creatinine unit on the report' }), [['umol', { bm: 'µmol/L', en: 'µmol/L' }], ['mgdl', { bm: 'mg/dL', en: 'mg/dL' }]], 'umol') +
      stepper('k-cr', L({ bm: 'Kreatinin serum', en: 'Serum creatinine' }), 80, 20, 2000, 1, 'µmol/L') +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      card({ bm: 'Bila kalkulator ini kurang tepat', en: 'When this calculator is less accurate' }, 'info', ul({
        bm: ['Semasa sakit teruk atau kecederaan buah pinggang akut (fungsi berubah dengan cepat).', 'Semasa hamil.', 'Badan yang sangat berotot atau sangat kurus, atau kehilangan anggota badan.', 'Selepas makan daging dalam jumlah besar, atau mengambil suplemen kreatin.'],
        en: ['During serious illness or acute kidney injury (function changing quickly).', 'During pregnancy.', 'Very muscular or very thin bodies, or after limb loss.', 'After eating a large amount of meat, or taking creatine supplements.']
      }) + p({ bm: 'Nilai eGFR dalam laporan makmal anda mungkin berbeza sedikit kerana makmal mungkin menggunakan persamaan yang lain.', en: 'The eGFR on your lab report may differ slightly because the laboratory may use a different equation.' }));
    return {
      html: html, after: function (root) {
        var state = { sex: 'm', unit: 'umol' };
        function update(changed, prev) {
          if (changed === 'unit' && prev !== state.unit) {
            var el = root.querySelector('#k-cr'), cur = parseFloat(el.value);
            if (state.unit === 'mgdl') setStepper(root, 'k-cr', { min: 0.2, max: 22.6, step: 0.01, unit: 'mg/dL', val: isNaN(cur) ? '0.90' : (cur / K.UMOL_PER_MGDL).toFixed(2) });
            else setStepper(root, 'k-cr', { min: 20, max: 2000, step: 1, unit: 'µmol/L', val: isNaN(cur) ? 80 : Math.round(cur * K.UMOL_PER_MGDL) });
          }
          var out = root.querySelector('#k-out');
          var age = read(root, 'k-age'), cr = read(root, 'k-cr');
          if (age == null || cr == null) { out.innerHTML = ''; return; }
          var umol = state.unit === 'mgdl' ? cr * K.UMOL_PER_MGDL : cr;
          var e = K.egfr(age, state.sex, umol), st = K.egfrStage(e), b = GFR_BANDS[st];
          var html2 = bandList(GFR_BANDS, st, L({ bm: 'Kategori GFR (KDIGO), mL/min/1.73 m²', en: 'GFR categories (KDIGO), mL/min/1.73 m²' })) +
            result(b.level, 'eGFR <b class="k-big">' + Math.round(e) + '</b> <span class="k-unit">mL/min/1.73 m²</span>',
              '<p><strong>' + esc(L(b.label)) + '.</strong> ' + esc(L(GFR_NOTE[st])) + '</p><p class="small muted">' + esc(L({ bm: 'Dikira dengan persamaan CKD-EPI 2021.', en: 'Calculated with the CKD-EPI 2021 equation.' })) + '</p>');
          if (st === 5) html2 += notice('red', 'siren', p({ bm: 'Jika ada sesak nafas, bengkak teruk, muntah berterusan, keliru atau kurang kencing — maklumkan petugas kesihatan SEGERA.', en: 'If there is breathlessness, severe swelling, persistent vomiting, confusion or passing little urine — tell a health worker IMMEDIATELY.' }));
          out.innerHTML = html2;
        }
        bind(root, state, update); update();
      }
    };
  };

  /* =========================================================
     9. LEMAK BADAN (US NAVY)
     ========================================================= */
  var BF_LABELS = [
    { level: 'low', label: { bm: 'Sangat rendah', en: 'Very low' } },
    { level: 'ok', label: { bm: 'Atlet', en: 'Athletic' } },
    { level: 'ok', label: { bm: 'Cergas', en: 'Fit' } },
    { level: 'watch', label: { bm: 'Purata', en: 'Average' } },
    { level: 'see', label: { bm: 'Tinggi (obes)', en: 'High (obese)' } }
  ];
  var BF_NOTE = [
    { bm: 'Peratus lemak sangat rendah. Lemak penting diperlukan untuk kesihatan — jika berat badan turun tanpa sebab, berjumpa doktor.', en: 'Very low body fat. Some essential fat is needed for health — if you are losing weight without trying, see a doctor.' },
    { bm: 'Tahap lemak yang biasa bagi orang yang sangat aktif.', en: 'A fat level typical of very active people.' },
    { bm: 'Tahap lemak yang baik. Teruskan pemakanan seimbang dan aktiviti fizikal.', en: 'A good fat level. Keep up balanced eating and physical activity.' },
    { bm: 'Tahap purata. Bagi orang Asia, risiko diabetes dan penyakit jantung boleh meningkat walaupun pada tahap ini — semak juga lilitan pinggang.', en: 'An average level. For Asians, the risk of diabetes and heart disease can rise even at this level — check your waist too.' },
    { bm: 'Peratus lemak badan tinggi. Bincang dengan doktor tentang pengurusan berat badan dan saringan penyakit berkaitan.', en: 'High body fat. Discuss weight management and screening for related conditions with your doctor.' }
  ];
  BUILD.lemak = function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      '<p class="small muted k-scope">' + esc(L({ bm: 'Untuk dewasa yang tidak hamil. Gunakan pita ukur kain; ukur di atas kulit, pita rata dan tidak terlalu ketat.', en: 'For non-pregnant adults. Use a cloth tape measure on bare skin; keep it flat and not too tight.' })) + '</p>' +
      seg('sex', L({ bm: 'Jantina', en: 'Sex' }), SEX, 'm') +
      stepper('k-h', L({ bm: 'Tinggi', en: 'Height' }), 165, 120, 220, 1, 'cm') +
      stepper('k-neck', L({ bm: 'Lilitan leher', en: 'Neck circumference' }), 37, 20, 70, 0.5, 'cm', L({ bm: 'Ukur tepat di bawah halkum.', en: 'Measure just below the Adam’s apple.' })) +
      stepper('k-waist', L({ bm: 'Lilitan pinggang', en: 'Waist circumference' }), 85, 45, 200, 0.5, 'cm', L({ bm: 'Lelaki: pada paras pusat. Perempuan: bahagian pinggang paling kecil.', en: 'Men: at the level of the navel. Women: at the narrowest part of the waist.' })) +
      '<div id="k-hip-row" hidden>' + stepper('k-hip', L({ bm: 'Lilitan punggung', en: 'Hip circumference' }), 98, 60, 200, 0.5, 'cm', L({ bm: 'Ukur di bahagian punggung yang paling lebar.', en: 'Measure around the widest part of the buttocks.' })) + '</div>' +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      card({ bm: 'Had kalkulator ini', en: 'Limits of this calculator' }, 'info', ul({
        bm: ['Ini anggaran — biasanya tersasar beberapa peratus berbanding ukuran makmal.', 'Kategori ialah panduan umum dari luar negara dan BELUM disahkan untuk rakyat Malaysia.', 'Untuk menilai risiko kesihatan, gabungkan dengan BMI dan lilitan pinggang (had: lelaki 90 cm, perempuan 80 cm).'],
        en: ['This is an estimate — usually a few percent off compared with laboratory measurement.', 'The categories are general guidance from overseas and have NOT been validated for Malaysians.', 'To judge health risk, combine with BMI and waist circumference (limits: men 90 cm, women 80 cm).']
      })) +
      '<p><a class="btn btn--ghost" href="#/kalkulator/bmi">' + icon('scale') + esc(L({ bm: 'Kira BMI dan lilitan pinggang', en: 'Check BMI and waist' })) + '</a></p>';
    return {
      html: html, after: function (root) {
        var state = { sex: 'm' };
        function update() {
          var f = state.sex === 'f';
          root.querySelector('#k-hip-row').hidden = !f;
          var out = root.querySelector('#k-out');
          var h = read(root, 'k-h'), n = read(root, 'k-neck'), w = read(root, 'k-waist'), hp = f ? read(root, 'k-hip') : 0;
          if (h == null || n == null || w == null || hp == null) { out.innerHTML = ''; return; }
          var bf = K.navyBF(state.sex, h, n, w, hp);
          if (bf == null || bf < 2 || bf > 60) {
            out.innerHTML = notice('yellow', 'info', p({ bm: 'Ukuran ini tidak memberi anggaran yang munasabah. Semak semula lilitan leher dan pinggang.', en: 'These measurements do not give a sensible estimate. Check the neck and waist measurements again.' }));
            return;
          }
          var i = K.bfBand(state.sex, bf), c = K.BF_CUT[f ? 'f' : 'm'];
          var list = BF_LABELS.map(function (b, k) {
            var r = k === 0 ? '< ' + c[0] + '%' : k === 4 ? '≥ ' + c[3] + '%' : c[k - 1] + '–' + (c[k] - 1) + '%';
            return { level: b.level, label: b.label, range: r };
          });
          out.innerHTML = bandList(list, i, L({ bm: 'Kategori umum lemak badan (ACE)', en: 'General body fat categories (ACE)' })) +
            result(BF_LABELS[i].level, L({ bm: 'Lemak badan ', en: 'Body fat ' }) + '<b class="k-big">' + fmt(bf, 1) + '%</b><span class="k-lab">' + esc(L(BF_LABELS[i].label)) + '</span>', p(BF_NOTE[i]));
        }
        bind(root, state, update); update();
      }
    };
  };

  /* =========================================================
     10. DASS-21
     ========================================================= */
  var DASS_LABEL = [
    { bm: 'Normal', en: 'Normal' }, { bm: 'Ringan', en: 'Mild' }, { bm: 'Sederhana', en: 'Moderate' },
    { bm: 'Teruk', en: 'Severe' }, { bm: 'Sangat teruk', en: 'Extremely severe' }
  ];
  var DASS_LV = ['ok', 'watch', 'see', 'urgent', 'urgent'];
  var DASS_SUB = {
    d: { bm: 'Kemurungan', en: 'Depression' }, a: { bm: 'Kebimbangan', en: 'Anxiety' }, s: { bm: 'Tekanan (stres)', en: 'Stress' }
  };
  function helplines() {
    var hl = (S.data && S.data.helplines) || [];
    return '<ul class="k-help">' + hl.map(function (h) {
      return '<li><a class="btn btn--ghost btn--block" href="tel:' + esc(h.tel) + '">' + icon('phone') + '<span><strong>' + esc(L(h.name)) + '</strong><br><span class="k-help__tel">' + esc(h.display) + '</span><br><small>' + esc(L(h.note)) + '</small></span></a></li>';
    }).join('') + '</ul>';
  }
  BUILD.dass = function () {
    var html = '<div id="k-dass" class="k-dass"></div>' +
      card({ bm: 'Tentang DASS-21', en: 'About DASS-21' }, 'info',
        p({ bm: 'DASS-21 ialah soal selidik saringan yang digunakan di seluruh dunia untuk menilai tahap kemurungan, kebimbangan dan tekanan sepanjang minggu lalu. Ia sesuai untuk umur 14 tahun ke atas. Ia bukan diagnosis — hanya doktor atau pegawai psikologi boleh membuat penilaian penuh.', en: 'DASS-21 is a screening questionnaire used worldwide to measure levels of depression, anxiety and stress over the past week. It is suitable from age 14. It is not a diagnosis — only a doctor or psychology officer can make a full assessment.' }) +
        p({ bm: 'DASS: Lovibond & Lovibond (1995), domain awam (www.psy.unsw.edu.au/dass). Versi Bahasa Malaysia: Musa, Fadzil & Zain (2007).', en: 'DASS: Lovibond & Lovibond (1995), public domain (www.psy.unsw.edu.au/dass). Malay version: Musa, Fadzil & Zain (2007).' }));
    return {
      html: html, after: function (root) {
        var box = root.querySelector('#k-dass');
        var ans = [], q = -1;  // q = -1 pengenalan, 0..20 soalan, 21 keputusan
        function intro() {
          box.innerHTML = '<section class="card card--teal k-dass__intro"><h2>' + icon('clipboard') + esc(L({ bm: 'Sebelum mula', en: 'Before you start' })) + '</h2>' +
            ul({ bm: ['Baca setiap kenyataan dan pilih jawapan yang paling menggambarkan keadaan anda sepanjang minggu lalu.', 'Tiada jawapan betul atau salah. Jangan ambil masa terlalu lama untuk setiap kenyataan.', 'Ada 21 kenyataan — kira-kira 5 minit.', 'Jawapan anda tidak disimpan. Ia dipadam apabila anda keluar dari halaman ini.'],
              en: ['Read each statement and choose the answer that best describes you over the past week.', 'There are no right or wrong answers. Do not spend too long on any statement.', 'There are 21 statements — about 5 minutes.', 'Your answers are not stored. They are erased when you leave this page.'] }) +
            '<button type="button" class="btn btn--lg btn--block" data-kact="dass-start">' + icon('arrowRight') + esc(L({ bm: 'Mula saringan', en: 'Start screening' })) + '</button></section>';
        }
        function question() {
          var it = DASS_ITEMS[q];
          box.innerHTML = '<section class="card k-dass__q" aria-labelledby="dass-qt">' +
            '<div class="k-dass__top"><span class="k-dass__n">' + esc(L({ bm: 'Kenyataan ' + (q + 1) + ' daripada 21', en: 'Statement ' + (q + 1) + ' of 21' })) + '</span>' +
            '<span class="k-prog" aria-hidden="true"><i style="width:' + ((q) / 21 * 100).toFixed(1) + '%"></i></span></div>' +
            '<p class="k-dass__lead">' + esc(L({ bm: 'Sepanjang minggu lalu:', en: 'Over the past week:' })) + '</p>' +
            '<h2 class="k-dass__text" id="dass-qt" tabindex="-1">' + esc(isEn() ? it[2] : it[1]) + '</h2>' +
            '<div class="k-dass__opts" role="group" aria-labelledby="dass-qt">' + DASS_OPTS.map(function (o, i) {
              return '<button type="button" class="k-opt" data-kact="dass-ans" data-v="' + i + '" aria-pressed="' + (ans[q] === i) + '"><span class="k-opt__n" aria-hidden="true">' + i + '</span><span>' + esc(L(o)) + '</span></button>';
            }).join('') + '</div>' +
            '<div class="btn-row"><button type="button" class="btn btn--ghost" data-kact="dass-back">' + icon('arrowLeft') + esc(L({ bm: 'Kembali', en: 'Back' })) + '</button></div></section>';
          var h = box.querySelector('#dass-qt'); if (h) h.focus({ preventScroll: false });
        }
        function resultView() {
          var r = K.dass(ans);
          var worst = Math.max(r.dl, r.al, r.sl);
          var needHelp = r.dl >= 3 || r.al >= 4 || r.sl >= 4 || r.item21 >= 2;
          var cards = ['d', 'a', 's'].map(function (k) {
            var lv = r[k + 'l'];
            return '<li class="k-dres lvl-' + DASS_LV[lv] + '"><span class="k-dres__name">' + esc(L(DASS_SUB[k])) + '</span><b class="k-dres__score">' + r[k] + '<small>/42</small></b><span class="k-dres__lab">' + esc(L(DASS_LABEL[lv])) + '</span></li>';
          }).join('');
          var advice = worst === 0
            ? p({ bm: 'Skor anda dalam julat normal bagi ketiga-tiga bahagian. Teruskan menjaga kesihatan mental: tidur cukup, bersenam, luangkan masa bersama orang tersayang.', en: 'Your scores are in the normal range for all three parts. Keep looking after your mental health: enough sleep, exercise, time with people you care about.' })
            : worst === 1
              ? p({ bm: 'Skor “ringan” bermaksud melebihi purata populasi tetapi biasanya masih di bawah tahap mereka yang memerlukan rawatan. Cuba cara mengurus tekanan, dan bercakap dengan seseorang yang anda percaya.', en: 'A “mild” score means above the population average but usually still below the level of people who need treatment. Try ways of managing stress, and talk to someone you trust.' })
              : p({ bm: 'Skor anda menunjukkan anda mungkin sedang melalui masa yang sukar. Ini perkara biasa dan boleh dibantu. Kami galakkan anda berbincang dengan doktor di klinik ini — anda boleh tunjukkan keputusan ini kepada doktor.', en: 'Your scores suggest you may be going through a hard time. This is common and help is available. We encourage you to talk to a doctor at this clinic — you can show them this result.' });
          box.innerHTML = '<section class="card k-dass__res"><h2 tabindex="-1" id="dass-rh">' + icon('chart') + esc(L({ bm: 'Keputusan saringan anda', en: 'Your screening result' })) + '</h2>' +
            '<ul class="k-dres-list">' + cards + '</ul>' + advice +
            '<details class="k-more"><summary>' + esc(L({ bm: 'Maksud setiap tahap', en: 'What each level means' })) + '</summary><div class="table-wrap"><table class="range-table"><caption class="sr-only">' + esc(L({ bm: 'Julat skor DASS-21', en: 'DASS-21 score ranges' })) + '</caption><thead><tr><th scope="col">' + esc(L({ bm: 'Tahap', en: 'Level' })) + '</th><th scope="col">' + esc(L(DASS_SUB.d)) + '</th><th scope="col">' + esc(L(DASS_SUB.a)) + '</th><th scope="col">' + esc(L(DASS_SUB.s)) + '</th></tr></thead><tbody>' +
            DASS_LABEL.map(function (lb, i) {
              function rg(k) { var c = K.DASS_CUT[k]; return i === 0 ? '0–' + (c[0] - 1) : i === 4 ? c[3] + '+' : c[i - 1] + '–' + (c[i] - 1); }
              return '<tr><th scope="row">' + esc(L(lb)) + '</th><td>' + rg('d') + '</td><td>' + rg('a') + '</td><td>' + rg('s') + '</td></tr>';
            }).join('') + '</tbody></table></div><p class="small muted">' + esc(L({ bm: 'Skor ialah jumlah jawapan bagi 7 kenyataan setiap bahagian, didarab 2.', en: 'Scores are the sum of the 7 answers in each part, multiplied by 2.' })) + '</p></details>' +
            '</section>' +
            (needHelp ? '<section class="card card--red k-dass__help"><h2>' + icon('heart') + esc(L({ bm: 'Anda tidak bersendirian', en: 'You are not alone' })) + '</h2>' +
              p({ bm: 'Jika anda rasa sangat tertekan, putus asa, atau terfikir untuk mencederakan diri, sila maklumkan petugas di kaunter sekarang atau hubungi talian di bawah. Jika ada bahaya segera, hubungi 999.', en: 'If you feel very distressed, hopeless, or have thoughts of harming yourself, please tell the staff at the counter now or call a line below. If there is immediate danger, call 999.' }) + helplines() + '</section>'
              : '<section class="card"><h2>' + icon('phone') + esc(L({ bm: 'Talian sokongan', en: 'Support lines' })) + '</h2>' + helplines() + '</section>') +
            '<div class="btn-row"><button type="button" class="btn btn--ghost" data-kact="dass-again">' + icon('refresh') + esc(L({ bm: 'Padam jawapan & mula semula', en: 'Erase answers & start again' })) + '</button></div>';
          var h = box.querySelector('#dass-rh'); if (h) h.focus({ preventScroll: false });
        }
        function render() { if (q < 0) intro(); else if (q < 21) question(); else resultView(); }
        root.addEventListener('click', function (e) {
          var b = e.target.closest('[data-kact]'); if (!b) return;
          var a = b.getAttribute('data-kact');
          if (a === 'dass-start') { q = 0; ans = []; render(); window.scrollTo(0, box.getBoundingClientRect().top + window.scrollY - 80); }
          else if (a === 'dass-ans') { ans[q] = +b.getAttribute('data-v'); q++; render(); }
          else if (a === 'dass-back') { q = Math.max(-1, q - 1); render(); }
          else if (a === 'dass-again') { ans = []; q = -1; render(); }
        });
        render();
      }
    };
  };

  /* =========================================================
     11. INHALER MDI — demo animasi (luar talian) + video
     ========================================================= */
  var MDI_STEPS = {
    plain: [
      { c: 'cap-off', t: 3000, h: { bm: 'Buka penutup', en: 'Remove the cap' }, x: { bm: 'Tanggalkan penutup dan pastikan muncung bersih.', en: 'Take off the cap and check the mouthpiece is clean.' } },
      { c: 'cap-off shaking', t: 3500, h: { bm: 'Goncang', en: 'Shake' }, x: { bm: 'Goncang inhaler selama 3–5 saat. Jika baru atau lama tidak digunakan, semburkan 2 kali ke udara dahulu.', en: 'Shake the inhaler for 3–5 seconds. If it is new or has not been used for several days, spray 2 puffs into the air first.' } },
      { c: 'cap-off exhale', t: 3500, h: { bm: 'Hembus nafas', en: 'Breathe out' }, x: { bm: 'Duduk atau berdiri tegak. Hembus nafas perlahan-lahan, jauh dari inhaler.', en: 'Sit or stand up straight. Breathe out gently, away from the inhaler.' } },
      { c: 'cap-off at-mouth', t: 2800, h: { bm: 'Katup bibir', en: 'Seal your lips' }, x: { bm: 'Letakkan muncung di antara gigi dan katup bibir rapat-rapat.', en: 'Put the mouthpiece between your teeth and close your lips tightly around it.' } },
      { c: 'cap-off at-mouth press inhale', t: 4500, h: { bm: 'Tekan sekali sambil menyedut', en: 'Press once as you breathe in' }, x: { bm: 'Mula menyedut perlahan-lahan dan dalam melalui mulut, dan pada masa yang sama tekan bekas ubat sekali. Teruskan menyedut.', en: 'Start breathing in slowly and deeply through your mouth, and at the same time press the canister once. Keep breathing in.' } },
      { c: 'cap-off hold', t: 10000, h: { bm: 'Tahan nafas', en: 'Hold your breath' }, x: { bm: 'Keluarkan inhaler dan tahan nafas kira-kira 10 saat, atau selama yang selesa.', en: 'Take the inhaler out and hold your breath for about 10 seconds, or as long as is comfortable.' } },
      { c: 'cap-off exhale', t: 3500, h: { bm: 'Hembus perlahan', en: 'Breathe out slowly' }, x: { bm: 'Hembus nafas perlahan-lahan. Jika perlu sedutan kedua, tunggu kira-kira 1 minit dan ulang dari langkah 2.', en: 'Breathe out slowly. If you need a second puff, wait about 1 minute and repeat from step 2.' } },
      { c: 'done', t: 5000, h: { bm: 'Tutup & kumur', en: 'Cap & rinse' }, x: { bm: 'Pasang semula penutup. Jika inhaler pencegah (steroid), kumur mulut dengan air dan ludah.', en: 'Put the cap back on. If it is a preventer (steroid) inhaler, rinse your mouth with water and spit it out.' } }
    ],
    spacer: [
      { c: 'cap-off shaking', t: 3500, h: { bm: 'Buka penutup & goncang', en: 'Remove cap & shake' }, x: { bm: 'Tanggalkan penutup inhaler dan goncang selama 3–5 saat.', en: 'Take off the inhaler cap and shake for 3–5 seconds.' } },
      { c: 'spacer cap-off', t: 3000, h: { bm: 'Pasang pada spacer', en: 'Fit the spacer' }, x: { bm: 'Masukkan muncung inhaler ke hujung spacer dengan kemas.', en: 'Push the inhaler mouthpiece firmly into the end of the spacer.' } },
      { c: 'spacer cap-off exhale', t: 3500, h: { bm: 'Hembus nafas', en: 'Breathe out' }, x: { bm: 'Duduk atau berdiri tegak. Hembus nafas perlahan-lahan, jauh dari spacer.', en: 'Sit or stand up straight. Breathe out gently, away from the spacer.' } },
      { c: 'spacer cap-off at-mouth', t: 2800, h: { bm: 'Katup bibir', en: 'Seal your lips' }, x: { bm: 'Letakkan muncung spacer di antara gigi dan katup bibir rapat-rapat.', en: 'Put the spacer mouthpiece between your teeth and close your lips tightly around it.' } },
      { c: 'spacer cap-off at-mouth press', t: 2600, h: { bm: 'Tekan sekali', en: 'Press once' }, x: { bm: 'Tekan bekas ubat sekali sahaja. Ubat akan berada di dalam spacer. Satu tekanan untuk setiap sedutan.', en: 'Press the canister once only. The medicine goes into the spacer. One press for each breath.' } },
      { c: 'spacer cap-off at-mouth draw inhale', t: 4500, h: { bm: 'Sedut perlahan & dalam', en: 'Breathe in slowly & deeply' }, x: { bm: 'Sedut perlahan-lahan dan dalam. Jika sukar, bernafas biasa melalui spacer 4–6 kali.', en: 'Breathe in slowly and deeply. If this is hard, breathe normally through the spacer 4–6 times.' } },
      { c: 'spacer cap-off hold', t: 10000, h: { bm: 'Tahan nafas', en: 'Hold your breath' }, x: { bm: 'Keluarkan spacer dan tahan nafas kira-kira 10 saat, atau selama yang selesa.', en: 'Take the spacer out and hold your breath for about 10 seconds, or as long as is comfortable.' } },
      { c: 'spacer cap-off exhale', t: 4500, h: { bm: 'Hembus & ulang jika perlu', en: 'Breathe out & repeat if needed' }, x: { bm: 'Hembus perlahan. Untuk sedutan kedua, tunggu kira-kira 1 minit, goncang semula dan ulang. Kumur mulut jika ubat steroid.', en: 'Breathe out slowly. For a second puff, wait about 1 minute, shake again and repeat. Rinse your mouth if it is a steroid medicine.' } }
    ]
  };
  var VIDEOS = [
    { title: { bm: 'Cara menggunakan inhaler (MDI)', en: 'How to use a metered-dose inhaler' }, bm: '1CDhCGZDj8M', en: '0lJUu0Wn7Ak' },
    { title: { bm: 'Inhaler dengan spacer (dewasa)', en: 'Inhaler with a spacer (adults)' }, bm: 'MFcvB0VL20U', en: 'wM-0Sc_85Bo' },
    { title: { bm: 'Inhaler dengan spacer (kanak-kanak)', en: 'Inhaler with a spacer (children)' }, bm: 'tDGgiIQmVOU', en: '2oAMZxuxMMM' }
  ];
  function mdiSvg() {
    return '<svg class="mdi-svg" viewBox="0 0 360 230" aria-hidden="true" focusable="false">' +
      '<rect class="mdi-bg" x="0" y="0" width="360" height="230" rx="18"/>' +
      '<g class="mdi-meter"><rect class="mdi-meter__bg" x="22" y="40" width="16" height="140" rx="8"/><rect class="mdi-meter__fill" x="22" y="40" width="16" height="140" rx="8"/>' +
      '</g>' +
      '<path class="mdi-person" d="M108 216 C108 190 124 174 148 167 L148 151 C130 143 116 123 116 96 C116 62 142 40 170 40 C198 40 218 58 220 82 L229 98 C231 102 228 105 224 105 L222 106 L223 112 L219 114 L221 118 C221 128 213 134 203 134 L189 134 L189 167 C211 174 227 190 227 216 Z"/>' +
      '<path class="mdi-hair" d="M116 96 C116 62 142 40 170 40 C192 40 210 52 216 70 C196 60 168 62 150 76 C138 86 132 100 130 116 C121 112 116 104 116 96 Z"/>' +
      '<circle class="mdi-eye" cx="204" cy="80" r="3.2"/>' +
      '<path class="mdi-mouth" d="M219 112 h3"/>' +
      '<g class="mdi-puffs"><circle cx="232" cy="110" r="5"/><circle cx="232" cy="110" r="4"/><circle cx="232" cy="110" r="3"/></g>' +
      '<g class="mdi-asm"><g class="mdi-shake">' +
        '<g class="mdi-spacer"><path d="M0 -7 H12 L20 -16 H66 Q72 -16 72 -10 V10 Q72 16 66 16 H20 L12 7 H0 Z"/><ellipse class="mdi-cloud" cx="44" cy="0" rx="20" ry="8"/></g>' +
        '<g class="mdi-inh">' +
          '<g class="mdi-mist"><circle cx="-4" cy="0" r="3.2"/><circle cx="-4" cy="-3" r="2.6"/><circle cx="-4" cy="3" r="2.4"/><circle cx="-4" cy="0" r="2"/></g>' +
          '<g class="mdi-can"><rect x="27" y="-94" width="14" height="42" rx="4"/><path class="mdi-press" d="M34 -122 v16 M28 -112 l6 6 l6 -6"/></g>' +
          '<path class="mdi-boot" d="M2 -9 H24 V-62 Q24 -70 32 -70 H38 Q46 -70 46 -62 V5 Q46 11 40 11 H2 Q-2 11 -2 5 V-5 Q-2 -9 2 -9 Z"/>' +
          '<g class="mdi-lid"><rect x="-9" y="-12" width="15" height="25" rx="4"/></g>' +
        '</g>' +
      '</g></g>' +
      '<g class="mdi-timer"><circle cx="76" cy="56" r="26"/><text class="mdi-timer__n" x="76" y="65" text-anchor="middle">10</text></g>' +
      '</svg>';
  }
  BUILD.inhaler = function () {
    var html = '<section class="card k-card mdi">' +
      seg('mode', L({ bm: 'Jenis penggunaan', en: 'How you use it' }), [['plain', { bm: 'Tanpa spacer', en: 'Without spacer' }], ['spacer', { bm: 'Dengan spacer', en: 'With spacer' }]], 'plain') +
      '<div class="mdi-stage">' + mdiSvg() + '</div>' +
      '<div class="mdi-cap" id="mdi-cap" aria-live="polite"></div>' +
      '<div class="mdi-ctrl" role="group" aria-label="' + esc(L({ bm: 'Kawalan demo', en: 'Demo controls' })) + '">' +
        '<button type="button" class="btn btn--ghost" data-kact="mdi-prev" aria-label="' + esc(L({ bm: 'Langkah sebelum', en: 'Previous step' })) + '">' + icon('arrowLeft') + '</button>' +
        '<button type="button" class="btn mdi-play" data-kact="mdi-play" aria-pressed="false"></button>' +
        '<button type="button" class="btn btn--ghost" data-kact="mdi-next" aria-label="' + esc(L({ bm: 'Langkah seterusnya', en: 'Next step' })) + '">' + icon('arrowRight') + '</button>' +
      '</div>' +
      '<ol class="mdi-steps" id="mdi-steps"></ol>' +
      '<p class="small muted">' + esc(L({ bm: 'Demo animasi ini berfungsi tanpa internet. Sentiasa baca risalah ubat anda — sesetengah inhaler ada arahan khas.', en: 'This animated demo works without internet. Always read your medicine leaflet — some inhalers have special instructions.' })) + '</p>' +
      '</section>' +
      '<section class="card"><h2>' + icon('play') + esc(L({ bm: 'Tonton video', en: 'Watch the video' })) + '</h2>' +
        p({ bm: 'Video daripada Pharmaceutical Society of Singapore, disiarkan melalui HealthHub (Kementerian Kesihatan Singapura). Video dimuatkan dari YouTube hanya selepas anda menekan butang dan memerlukan internet.', en: 'Videos from the Pharmaceutical Society of Singapore, published through HealthHub (Ministry of Health Singapore). Videos load from YouTube only after you tap the button and need internet.' }) +
        '<div class="vid-list">' + VIDEOS.map(function (v, i) {
          var id = isEn() ? v.en : v.bm, alt = isEn() ? v.bm : v.en;
          return '<div class="vid" id="vid-' + i + '"><button type="button" class="vid__btn" data-kact="video" data-yt="' + id + '" data-ttl="' + esc(L(v.title)) + '">' +
            '<span class="vid__play" aria-hidden="true">' + icon('play') + '</span><span class="vid__txt"><strong>' + esc(L(v.title)) + '</strong><span>' + esc(L({ bm: 'Tekan untuk main (YouTube)', en: 'Tap to play (YouTube)' })) + '</span></span></button>' +
            '<p class="vid__alt small"><a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener noreferrer">' + esc(L({ bm: 'Buka di YouTube', en: 'Open on YouTube' })) + icon('external', 'width="14" height="14"') + '</a>' +
            '<a href="https://www.youtube.com/watch?v=' + alt + '" target="_blank" rel="noopener noreferrer">' + esc(L({ bm: 'Versi Bahasa Inggeris', en: 'Malay version' })) + icon('external', 'width="14" height="14"') + '</a></p></div>';
        }).join('') + '</div></section>' +
      card({ bm: 'Kesilapan yang biasa berlaku', en: 'Common mistakes' }, 'info', ul({
        bm: ['Tidak menggoncang inhaler sebelum digunakan.', 'Menekan inhaler sebelum mula menyedut, atau selepas habis menyedut.', 'Menyedut terlalu laju — ubat melekat di tekak.', 'Tidak menahan nafas selepas menyedut.', 'Menekan beberapa kali sekali gus ke dalam spacer.', 'Inhaler sudah kosong atau tamat tempoh.'],
        en: ['Not shaking the inhaler before use.', 'Pressing before starting to breathe in, or after finishing.', 'Breathing in too fast — the medicine sticks to the throat.', 'Not holding the breath afterwards.', 'Pressing several times at once into a spacer.', 'Using an inhaler that is empty or expired.']
      })) +
      card({ bm: 'Penjagaan inhaler', en: 'Caring for your inhaler' }, 'shield', ul({
        bm: ['Cuci pemegang plastik sekurang-kurangnya seminggu sekali: keluarkan bekas logam, bilas dengan air suam, biar kering sendiri.', 'Semak kaunter dos atau tarikh luput. Dapatkan bekalan baharu sebelum habis.', 'Simpan pada suhu bilik, jauh dari panas dan cahaya matahari terus.'],
        en: ['Wash the plastic holder at least once a week: remove the metal canister, rinse in warm water, let it air-dry.', 'Check the dose counter or expiry date. Get a new supply before it runs out.', 'Store at room temperature, away from heat and direct sunlight.']
      })) +
      notice('red', 'siren', p({ bm: 'Jika semput teruk, sukar bercakap, bibir kebiruan, atau inhaler pelega tidak membantu — maklumkan petugas SEGERA atau hubungi 999.', en: 'If very breathless, unable to speak in full sentences, lips turning blue, or the reliever inhaler is not helping — tell a health worker IMMEDIATELY or call 999.' })) +
      '<p><a class="btn btn--ghost" href="#/topik/asma">' + icon('book') + esc(L({ bm: 'Ketahui lebih lanjut tentang asma', en: 'Learn more about asthma' })) + '</a></p>';
    return {
      html: html, after: function (root) {
        var svg = root.querySelector('.mdi-svg'), cap = root.querySelector('#mdi-cap'), listEl = root.querySelector('#mdi-steps');
        var playBtn = root.querySelector('[data-kact="mdi-play"]'), timerN = root.querySelector('.mdi-timer__n');
        var reduce = false; try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
        var st = { mode: 'plain', i: 0, playing: false, el: 0 };
        function steps() { return MDI_STEPS[st.mode]; }
        function draw(restart) {
          var s = steps()[st.i];
          var cls = 'mdi-svg ' + s.c + (st.playing ? '' : ' paused') + (reduce ? ' reduce' : '');
          if (restart) { svg.setAttribute('class', 'mdi-svg ' + steps()[st.i].c.replace(/\b(shaking|exhale|press|inhale|draw)\b/g, '') + ' paused'); void svg.getBoundingClientRect(); }
          svg.setAttribute('class', cls);
          timerN.textContent = String(Math.max(0, 10 - Math.floor(st.el / 1000)));
          cap.innerHTML = '<span class="mdi-cap__n">' + esc(L({ bm: 'Langkah ' + (st.i + 1) + ' daripada ' + steps().length, en: 'Step ' + (st.i + 1) + ' of ' + steps().length })) + '</span>' +
            '<strong class="mdi-cap__h">' + esc(L(s.h)) + '</strong><p>' + esc(L(s.x)) + '</p>';
          each(listEl.querySelectorAll('li'), function (li, k) { li.classList.toggle('is-on', k === st.i); var b = li.querySelector('button'); if (k === st.i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
          playBtn.innerHTML = icon(st.playing ? 'pause' : 'play') + '<span>' + esc(st.playing ? L({ bm: 'Jeda', en: 'Pause' }) : (st.i === steps().length - 1 && st.el > 0 ? L({ bm: 'Main semula', en: 'Play again' }) : L({ bm: 'Main demo', en: 'Play demo' }))) + '</span>';
          playBtn.setAttribute('aria-pressed', st.playing ? 'true' : 'false');
        }
        function buildList() {
          listEl.innerHTML = steps().map(function (s, k) { return '<li><button type="button" data-kact="mdi-go" data-i="' + k + '"><span class="mdi-steps__n">' + (k + 1) + '</span><span>' + esc(L(s.h)) + '</span></button></li>'; }).join('');
        }
        function go(i) { st.i = Math.max(0, Math.min(steps().length - 1, i)); st.el = 0; draw(true); }
        var last = 0, timer = setInterval(function () {
          if (!document.body.contains(root)) { clearInterval(timer); return; }
          var now = Date.now(), dt = last ? now - last : 0; last = now;
          if (!st.playing) return;
          st.el += dt;
          var s = steps()[st.i];
          if (/hold/.test(s.c)) timerN.textContent = String(Math.max(0, 10 - Math.floor(st.el / 1000)));
          if (st.el >= s.t) {
            if (st.i < steps().length - 1) go(st.i + 1);
            else { st.playing = false; draw(); }
          }
        }, 200);
        root.addEventListener('click', function (e) {
          var sg = e.target.closest('[data-seg="mode"]');
          if (sg) { st.mode = sg.getAttribute('data-val'); each(root.querySelectorAll('[data-seg="mode"]'), function (x) { x.setAttribute('aria-pressed', x === sg ? 'true' : 'false'); }); st.playing = false; buildList(); go(0); return; }
          var b = e.target.closest('[data-kact]'); if (!b) return;
          var a = b.getAttribute('data-kact');
          if (a === 'mdi-play') {
            if (!st.playing && st.i === steps().length - 1 && st.el > 0) go(0);
            st.playing = !st.playing; last = Date.now(); draw();
          } else if (a === 'mdi-next') { go(st.i + 1); }
          else if (a === 'mdi-prev') { go(st.i - 1); }
          else if (a === 'mdi-go') { go(+b.getAttribute('data-i')); }
          else if (a === 'video') {
            if (navigator.onLine === false) { S.toast(L({ bm: 'Video memerlukan internet. Ikuti demo animasi di atas.', en: 'The video needs internet. Follow the animated demo above.' })); return; }
            var id = b.getAttribute('data-yt'), ttl = b.getAttribute('data-ttl');
            if (!/^[\w-]{11}$/.test(id)) return;
            var holder = b.parentNode;
            holder.innerHTML = '<div class="vid__frame"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0&amp;autoplay=1&amp;playsinline=1" title="' + esc(ttl) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>' +
              '<p class="vid__alt small"><a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener noreferrer">' + esc(L({ bm: 'Tidak dapat dimainkan? Buka di YouTube', en: 'Will not play? Open on YouTube' })) + icon('external', 'width="14" height="14"') + '</a></p>';
          }
        });
        buildList(); go(0);
      }
    };
  };

  /* Pembantu untuk modul kalkulator tambahan (kalkulator2.js, klinikal.js) */
  S.kalk.h = { stepper: stepper, seg: seg, setStepper: setStepper, read: read, bind: bind, result: result, bandList: bandList,
    notice: notice, p: p, ul: ul, card: card, urgentBox: urgentBox, helplines: helplines, fmt: fmt, each: each, isEn: isEn,
    idxIn: idxIn, fmtDate: fmtDate, reading: reading, SEX: SEX, LV_ICON: LV_ICON };
})();
