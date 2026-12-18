/* =========================================================
   KALKULATOR KESIHATAN (v1.7) — enjin skor + kalkulator awam tambahan
   Rujukan reka bentuk: senarai alat KK Buloh Kasap (kkbulohkasap.com).
   Semua pengiraan dalam peranti; nilai tidak disimpan.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  if (!S.kalk || !S.kalk.h) return;
  var H = S.kalk.h, K = S.kira;
  var esc = function (s) { return S.esc(s); };
  var L = function (o) { return S.L(o); };
  var icon = function (n, x) { return S.icon(n, x); };
  function T(bm, en) { return { bm: bm, en: en || bm }; }
  var YN = [[1, T('Ya', 'Yes')], [0, T('Tidak', 'No')]];

  /* =========================================================
     ENJIN SKOR — soal selidik / skor klinikal (satu atau lebih tab)
     ========================================================= */
  function qHtml(sc, it, n) {
    var opts = it.opts || YN;
    return '<fieldset class="k-q" data-q="' + sc.key + ':' + it.id + '"><legend><span class="k-q__n">' + n + '</span>' + esc(L(it.q)) + '</legend>' +
      (it.hint ? '<p class="field__hint">' + esc(L(it.hint)) + '</p>' : '') +
      '<div class="k-qopts' + (opts.length > 3 || it.stack ? ' k-qopts--stack' : '') + '">' + opts.map(function (o, i) {
        return '<button type="button" class="k-qopt" data-sq="' + sc.key + ':' + it.id + '" data-i="' + i + '" aria-pressed="false">' +
          (it.showPts !== false && sc.showPts ? '<span class="k-qopt__pts" aria-hidden="true">' + (o[0] > 0 ? '+' : '') + o[0] + '</span>' : '') +
          '<span>' + esc(L(o[1])) + '</span></button>';
      }).join('') + '</div></fieldset>';
  }
  function scoreTool(scores, extra, extraAfter) {
    return function () {
      var tabs = scores.length > 1 ? H.seg('ktab', L(T('Pilih skor', 'Choose a score')), scores.map(function (s) { return [s.key, s.label]; }), scores[0].key) : '';
      var html = '<section class="card k-card"><div class="explorer">' + tabs +
        scores.map(function (sc, si) {
          return '<div class="k-sc" data-sc="' + sc.key + '"' + (si ? ' hidden' : '') + '>' +
            (sc.intro ? '<p class="k-scope">' + esc(L(sc.intro)) + '</p>' : '') +
            (sc.pre ? sc.pre() : '') +
            sc.items.map(function (it, i) { return qHtml(sc, it, i + 1); }).join('') +
            '<div class="k-out" id="k-out-' + sc.key + '" role="status" aria-live="polite"></div></div>';
        }).join('') + '</div></section>' + (extra ? extra() : '');
      return {
        html: html, after: function (root, ctx) {
          var ans = {};
          scores.forEach(function (sc) { ans[sc.key] = {}; });
          function compute(sc) {
            var a = ans[sc.key], done = 0, total = 0;
            sc.items.forEach(function (it) { var i = a[it.id]; if (i != null) { done++; total += (it.opts || YN)[i][0]; } });
            var out = root.querySelector('#k-out-' + sc.key);
            if (done < sc.items.length) {
              out.innerHTML = '<p class="k-prog-txt muted">' + esc(L(T('Dijawab ' + done + ' daripada ' + sc.items.length + '. Jawab semua untuk melihat keputusan.', 'Answered ' + done + ' of ' + sc.items.length + '. Answer all to see the result.'))) + '</p>' +
                (sc.early ? sc.early(a, ctx) : '');
              return;
            }
            var r = sc.interpret(total, a, ctx);
            out.innerHTML = (r.bands ? H.bandList(r.bands, r.active, r.bandsTitle) : '') +
              H.result(r.level, '<b class="k-big">' + esc(String(r.value != null ? r.value : total)) + '</b>' + (sc.max ? ' <span class="k-unit">/ ' + sc.max + '</span>' : '') + '<span class="k-lab">' + esc(L(r.label)) + '</span>', r.body || '') + (r.extra || '');
          }
          root.addEventListener('click', function (e) {
            var b = e.target.closest('[data-sq]');
            if (b) {
              var parts = b.getAttribute('data-sq').split(':'), sc = null;
              scores.forEach(function (x) { if (x.key === parts[0]) sc = x; });
              H.each(root.querySelectorAll('[data-sq="' + b.getAttribute('data-sq') + '"]'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
              ans[parts[0]][parts[1]] = +b.getAttribute('data-i');
              compute(sc); return;
            }
            var t = e.target.closest('[data-seg="ktab"]');
            if (t) {
              H.each(root.querySelectorAll('[data-seg="ktab"]'), function (x) { x.setAttribute('aria-pressed', x === t ? 'true' : 'false'); });
              H.each(root.querySelectorAll('.k-sc'), function (x) { x.hidden = x.getAttribute('data-sc') !== t.getAttribute('data-val'); });
            }
          });
          scores.forEach(function (sc) { compute(sc); });
          if (extraAfter) extraAfter(root, ctx);
        }
      };
    };
  }
  function band(level, label, range) { return { level: level, label: label, range: range }; }
  function pick(bands, cuts, v) { var i = 0; while (i < cuts.length && v >= cuts[i]) i++; return i; }
  S.kalk.scoreTool = scoreTool; S.kalk.T = T; S.kalk.YN = YN; S.kalk.band = band; S.kalk.pick = pick;

  /* =========================================================
     FUNGSI TULEN BAHARU
     ========================================================= */
  /* Framingham 10-year general CVD (D'Agostino 2008). TC & HDL dalam mmol/L. */
  K.MGDL_PER_MMOL_CHOL = 38.67;
  var FRS = {
    m: { age: 3.06117, tc: 1.12370, hdl: -0.93263, sbpT: 1.99881, sbpU: 1.93303, smk: 0.65451, dm: 0.57367, mean: 23.9802, s0: 0.88936 },
    f: { age: 2.32888, tc: 1.20904, hdl: -0.70833, sbpT: 2.82263, sbpU: 2.76157, smk: 0.52873, dm: 0.69154, mean: 26.1931, s0: 0.95012 }
  };
  K.framingham = function (sex, age, tcMmol, hdlMmol, sbp, treated, smoker, dm) {
    var c = FRS[sex === 'f' ? 'f' : 'm'];
    var tc = tcMmol * K.MGDL_PER_MMOL_CHOL, hdl = hdlMmol * K.MGDL_PER_MMOL_CHOL;
    var sum = c.age * Math.log(age) + c.tc * Math.log(tc) + c.hdl * Math.log(hdl) + (treated ? c.sbpT : c.sbpU) * Math.log(sbp) + (smoker ? c.smk : 0) + (dm ? c.dm : 0);
    var risk = 1 - Math.pow(c.s0, Math.exp(sum - c.mean));
    var heartAge = Math.exp((sum - c.tc * Math.log(180) - c.hdl * Math.log(45) - c.sbpU * Math.log(125)) / c.age);
    return { risk: risk * 100, heartAge: heartAge };
  };
  /* Hemoglobin WHO 2024 (g/dL): [had anemia, had ringan bawah, had sederhana bawah] */
  K.HB = {
    c623: [10.5, 9.5, 7.0], c2459: [11.0, 10.0, 7.0], c511: [11.5, 11.0, 8.0], c1214: [12.0, 11.0, 8.0],
    f: [12.0, 11.0, 8.0], m: [13.0, 11.0, 8.0], p1: [11.0, 10.0, 7.0], p2: [10.5, 9.5, 7.0], p3: [11.0, 10.0, 7.0]
  };
  K.hbLevel = function (grp, hb) { var c = K.HB[grp]; if (!c) return null; return hb >= c[0] ? 0 : hb >= c[1] ? 1 : hb >= c[2] ? 2 : 3; };
  /* Zon aliran puncak (PEFR) berbanding bacaan terbaik peribadi */
  K.pefrZone = function (now, best) { var pc = now / best * 100; return { pct: pc, zone: pc >= 80 ? 0 : pc >= 50 ? 1 : 2 }; };
  /* STOP-Bang */
  K.stopBang = function (a) {
    var stop = a.s + a.t + a.o + a.p, total = stop + a.b + a.a + a.n + a.g;
    var lvl = total >= 5 ? 2 : total >= 3 ? 1 : 0;
    if (lvl === 1 && stop >= 2 && (a.g || a.b || a.n)) lvl = 2;
    return { total: total, level: lvl };
  };

  /* =========================================================
     1. RISIKO PENYAKIT JANTUNG (Framingham)
     ========================================================= */
  var CVD_BANDS = [band('ok', T('Risiko rendah', 'Low risk'), '< 10%'), band('watch', T('Risiko sederhana', 'Intermediate risk'), '10–20%'), band('see', T('Risiko tinggi', 'High risk'), '> 20%')];
  S.kalk.add({ id: 'jantung', icon: 'heart', tone: 'red', spot: 'heart', status: 'source', aud: ['public', 'hcw'],
    title: T('Risiko Penyakit Jantung', 'Heart Disease Risk'), desc: T('Risiko 10 tahun & umur jantung', '10-year risk & heart age'),
    sub: T('Anggarkan risiko serangan jantung, strok dan penyakit salur darah dalam 10 tahun (skor Framingham).', 'Estimate your 10-year risk of heart attack, stroke and vascular disease (Framingham score).'),
    terms: ['risiko jantung', 'framingham', 'cvd risk', 'heart risk', 'umur jantung', 'heart age', 'kolesterol', 'serangan jantung', 'strok', 'vascular age', 'ncd'],
    refs: ['framingham-2008', 'cpg-cvd-2017'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      '<p class="k-scope small muted">' + esc(L(T('Untuk umur 30–74 tahun yang belum pernah menghidap penyakit jantung atau strok. Gunakan nilai kolesterol daripada laporan ujian darah.', 'For ages 30–74 without known heart disease or stroke. Use cholesterol values from your blood test report.'))) + '</p>' +
      H.seg('sex', L(T('Jantina', 'Sex')), H.SEX, 'm') +
      H.stepper('k-age', L(T('Umur', 'Age')), 50, 30, 74, 1, L(T('tahun', 'years'))) +
      H.stepper('k-tc', L(T('Kolesterol jumlah', 'Total cholesterol')), 5.2, 2, 12, 0.1, 'mmol/L') +
      H.stepper('k-hdl', L(T('Kolesterol HDL (baik)', 'HDL ("good") cholesterol')), 1.2, 0.5, 3.5, 0.1, 'mmol/L') +
      H.stepper('k-sbp', L(T('Tekanan darah sistolik (nombor atas)', 'Systolic blood pressure (top number)')), 130, 90, 220, 1, 'mmHg') +
      H.seg('tx', L(T('Makan ubat darah tinggi?', 'On blood pressure medicine?')), [['n', T('Tidak', 'No')], ['y', T('Ya', 'Yes')]], 'n') +
      H.seg('smk', L(T('Merokok (termasuk vape)?', 'Do you smoke (including vaping)?')), [['n', T('Tidak', 'No')], ['y', T('Ya', 'Yes')]], 'n') +
      H.seg('dm', L(T('Menghidap diabetes?', 'Do you have diabetes?')), [['n', T('Tidak', 'No')], ['y', T('Ya', 'Yes')]], 'n') +
      H.seg('cvd', L(T('Pernah serangan jantung, strok atau penyakit salur darah?', 'Ever had a heart attack, stroke or vascular disease?')), [['n', T('Tidak', 'No')], ['y', T('Ya', 'Yes')]], 'n') +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      H.card(T('Cara menurunkan risiko', 'How to lower your risk'), 'heart', H.ul(T(
        ['Berhenti merokok — manfaatnya bermula dalam beberapa minggu.', 'Kawal tekanan darah, gula dan kolesterol; makan ubat seperti diarahkan.', 'Bersenam sekurang-kurangnya 150 minit seminggu.', 'Kurangkan garam, gula dan lemak tepu; banyakkan sayur dan buah.', 'Kekalkan berat dan lilitan pinggang yang sihat.'],
        ['Stop smoking — the benefit starts within weeks.', 'Control blood pressure, sugar and cholesterol; take medicines as directed.', 'Exercise at least 150 minutes a week.', 'Cut down salt, sugar and saturated fat; eat more vegetables and fruit.', 'Keep a healthy weight and waist size.']))) +
      '<p><a class="btn btn--ghost" href="#/kalkulator/bmi">' + icon('scale') + esc(L(T('Kira BMI dan lilitan pinggang', 'Check BMI and waist'))) + '</a></p>';
    return { html: html, after: function (root) {
      var st = { sex: 'm', tx: 'n', smk: 'n', dm: 'n', cvd: 'n' };
      function update() {
        var out = root.querySelector('#k-out');
        if (st.cvd === 'y') {
          out.innerHTML = H.result('see', '<span class="k-lab">' + esc(L(T('Risiko sangat tinggi', 'Very high risk'))) + '</span>', H.p(T('Anda sudah pernah menghidap penyakit jantung, strok atau penyakit salur darah. Kalkulator ini tidak sesuai untuk anda — risiko anda dianggap sangat tinggi. Teruskan rawatan dan temujanji susulan dengan doktor.', 'You already have heart disease, stroke or vascular disease. This calculator does not apply — your risk is considered very high. Keep up your treatment and follow-up with your doctor.')));
          return;
        }
        var age = H.read(root, 'k-age'), tc = H.read(root, 'k-tc'), hdl = H.read(root, 'k-hdl'), sbp = H.read(root, 'k-sbp');
        if (age == null || tc == null || hdl == null || sbp == null) { out.innerHTML = ''; return; }
        var r = K.framingham(st.sex, age, tc, hdl, sbp, st.tx === 'y', st.smk === 'y', st.dm === 'y');
        var i = r.risk < 10 ? 0 : r.risk <= 20 ? 1 : 2, b = CVD_BANDS[i];
        var ha = r.heartAge < 30 ? '< 30' : r.heartAge > 80 ? '> 80' : String(Math.round(r.heartAge));
        var notes = [
          T('Risiko rendah. Teruskan gaya hidup sihat dan saringan berkala.', 'Low risk. Keep up a healthy lifestyle and regular screening.'),
          T('Risiko sederhana. Bincang dengan doktor tentang langkah gaya hidup dan sama ada anda memerlukan ubat (contohnya ubat kolesterol).', 'Intermediate risk. Discuss lifestyle steps with your doctor and whether you need medicine (for example a cholesterol medicine).'),
          T('Risiko tinggi. Berjumpa doktor untuk rawatan bagi menurunkan risiko — biasanya termasuk ubat dan perubahan gaya hidup.', 'High risk. See a doctor for treatment to lower your risk — usually medicines plus lifestyle changes.')
        ];
        var body = '<p>' + esc(L(notes[i])) + '</p><dl class="k-dl"><div><dt>' + esc(L(T('Umur jantung anggaran', 'Estimated heart age'))) + '</dt><dd>' + esc(ha) + ' ' + esc(L(T('tahun', 'years'))) + '</dd></div><div><dt>' + esc(L(T('Umur sebenar', 'Actual age'))) + '</dt><dd>' + age + ' ' + esc(L(T('tahun', 'years'))) + '</dd></div></dl>' +
          (st.dm === 'y' ? H.p(T('Bagi pesakit diabetes, doktor biasanya menetapkan sasaran rawatan yang lebih ketat walaupun peratus ini rendah.', 'For people with diabetes, doctors usually set stricter treatment targets even when this percentage is low.')) : '') +
          '<p class="small muted">' + esc(L(T('Skor Framingham dibina daripada data penduduk Amerika Syarikat dan mungkin kurang tepat bagi rakyat Malaysia. Gunakan sebagai panduan.', 'The Framingham score was built from US population data and may be less accurate for Malaysians. Use it as a guide.'))) + '</p>';
        out.innerHTML = H.bandList(CVD_BANDS, i, L(T('Kategori risiko 10 tahun (CPG Pencegahan CVD 2017)', '10-year risk categories (CVD Prevention CPG 2017)'))) +
          H.result(b.level, '<b class="k-big">' + H.fmt(r.risk, 1) + '%</b><span class="k-lab">' + esc(L(b.label)) + '</span>', body);
      }
      H.bind(root, st, update); update();
    } };
  });

  /* =========================================================
     2. KAWALAN ASMA (GINA) + ZON PEFR
     ========================================================= */
  var GINA_BANDS = [band('ok', T('Terkawal baik', 'Well controlled'), '0'), band('watch', T('Terkawal sebahagian', 'Partly controlled'), '1–2'), band('see', T('Tidak terkawal', 'Uncontrolled'), '3–4')];
  S.kalk.add({ id: 'asma', icon: 'lungs', tone: 'blue', spot: 'lungs', status: 'source', aud: ['public', 'hcw'],
    title: T('Kawalan Asma', 'Asthma Control'), desc: T('Semak kawalan & zon bacaan aliran puncak', 'Check control & peak flow zones'),
    sub: T('Semak sama ada asma anda terkawal dalam 4 minggu lalu, dan zon bacaan aliran puncak (peak flow) anda.', 'Check whether your asthma was controlled over the past 4 weeks, and your peak flow zone.'),
    terms: ['asma', 'asthma', 'lelah', 'semput', 'gina', 'kawalan asma', 'asthma control', 'peak flow', 'pefr', 'aliran puncak'],
    refs: ['gina', 'cpg-asthma-2024'] }, scoreTool([{
      key: 'gina', label: T('Kawalan asma', 'Asthma control'),
      intro: T('Untuk dewasa dan kanak-kanak 6 tahun ke atas. Dalam 4 minggu yang lalu:', 'For adults and children aged 6 and over. In the past 4 weeks:'),
      items: [
        { id: 'd', q: T('Ada simptom asma pada waktu siang lebih daripada 2 kali seminggu?', 'Daytime asthma symptoms more than twice a week?') },
        { id: 'n', q: T('Pernah terjaga pada waktu malam kerana asma?', 'Any night waking due to asthma?') },
        { id: 'r', q: T('Perlu inhaler pelega (biru) lebih daripada 2 kali seminggu?', 'Needed a reliever (blue) inhaler more than twice a week?'), hint: T('Tidak termasuk sedutan sebelum bersenam.', 'Not counting puffs taken before exercise.') },
        { id: 'a', q: T('Ada aktiviti yang terhad kerana asma?', 'Any activity limited by asthma?') }
      ],
      interpret: function (t) {
        var i = t === 0 ? 0 : t <= 2 ? 1 : 2;
        var notes = [
          T('Asma anda terkawal baik. Teruskan ubat pencegah seperti diarahkan dan bawa inhaler pelega ke mana-mana.', 'Your asthma is well controlled. Keep taking your preventer as directed and carry your reliever everywhere.'),
          T('Asma anda terkawal sebahagian. Semak teknik inhaler dan pastikan ubat pencegah diambil setiap hari. Bincang dengan doktor pada lawatan ini.', 'Your asthma is partly controlled. Check your inhaler technique and make sure you take your preventer every day. Discuss it with the doctor at this visit.'),
          T('Asma anda tidak terkawal. Maklumkan doktor hari ini — rawatan anda mungkin perlu diubah.', 'Your asthma is uncontrolled. Tell the doctor today — your treatment may need changing.')
        ];
        return { level: GINA_BANDS[i].level, label: GINA_BANDS[i].label, value: t + ' / 4', bands: GINA_BANDS, active: i, bandsTitle: L(T('Tahap kawalan (GINA)', 'Level of control (GINA)')),
          body: '<p>' + esc(L(notes[i])) + '</p>' + (i ? '<p><a href="#/kalkulator/inhaler">' + esc(L(T('Semak cara guna inhaler', 'Check inhaler technique'))) + '</a></p>' : '') };
      }
    }], function () {
      return '<section class="card k-card"><h2>' + icon('chart') + esc(L(T('Zon aliran puncak (peak flow)', 'Peak flow zones'))) + '</h2><div class="explorer">' +
        H.stepper('k-best', L(T('Bacaan terbaik peribadi anda', 'Your personal best')), 400, 60, 900, 10, 'L/min') +
        H.stepper('k-now', L(T('Bacaan hari ini', "Today's reading")), 350, 30, 900, 10, 'L/min') +
        '<div class="k-out" id="k-pefr" role="status" aria-live="polite"></div></div></section>' +
        H.notice('red', 'siren', H.p(T('Jika semput teruk, sukar bercakap, bibir kebiruan atau inhaler pelega tidak membantu — maklumkan petugas SEGERA atau hubungi 999.', 'If very breathless, unable to speak in sentences, lips turning blue or the reliever is not helping — tell a health worker IMMEDIATELY or call 999.')));
    }, function (root) { H.bind(root, {}, function () { pefrUpdate(root); }); pefrUpdate(root); }));
  /* PEFR dikendalikan oleh pemerhati berasingan (pada halaman asma) */
  var ZONES = [
    { level: 'ok', label: T('Zon hijau', 'Green zone'), note: T('80% atau lebih daripada bacaan terbaik: asma terkawal. Teruskan ubat biasa.', '80% or more of your best: asthma under control. Continue your usual medicines.') },
    { level: 'watch', label: T('Zon kuning', 'Yellow zone'), note: T('50–79% daripada bacaan terbaik: berhati-hati. Ambil inhaler pelega mengikut pelan tindakan asma anda dan berjumpa doktor jika tidak pulih.', '50–79% of your best: caution. Use your reliever as in your asthma action plan and see a doctor if you do not improve.') },
    { level: 'urgent', label: T('Zon merah', 'Red zone'), note: T('Bawah 50% daripada bacaan terbaik: bahaya. Ambil inhaler pelega sekarang dan dapatkan rawatan SEGERA.', 'Below 50% of your best: danger. Take your reliever now and get care IMMEDIATELY.') }
  ];
  function pefrUpdate(root) {
    var out = root.querySelector('#k-pefr'); if (!out) return;
    var best = H.read(root, 'k-best'), now = H.read(root, 'k-now');
    if (best == null || now == null) { out.innerHTML = ''; return; }
    var z = K.pefrZone(now, best), zz = ZONES[z.zone];
    var g = Math.round(best * 0.8), y = Math.round(best * 0.5);
    out.innerHTML = H.bandList([band('ok', ZONES[0].label, '≥ ' + g), band('watch', ZONES[1].label, y + '–' + (g - 1)), band('urgent', ZONES[2].label, '< ' + y)], z.zone, L(T('Zon anda (L/min)', 'Your zones (L/min)'))) +
      H.result(zz.level, '<b class="k-big">' + Math.round(z.pct) + '%</b> <span class="k-unit">' + esc(L(T('daripada terbaik', 'of best'))) + '</span><span class="k-lab">' + esc(L(zz.label)) + '</span>', H.p(zz.note));
  }

  /* =========================================================
     3. RISIKO APNEA TIDUR (STOP-Bang)
     ========================================================= */
  var SB_BANDS = [band('ok', T('Risiko rendah', 'Low risk'), '0–2'), band('watch', T('Risiko sederhana', 'Intermediate risk'), '3–4'), band('see', T('Risiko tinggi', 'High risk'), '5–8')];
  S.kalk.add({ id: 'apnea', icon: 'bed', tone: 'purple', spot: 'brain', status: 'source', aud: ['public', 'hcw'],
    title: T('Risiko Apnea Tidur (STOP-Bang)', 'Sleep Apnoea Risk (STOP-Bang)'), desc: T('Dengkur, mengantuk & berhenti bernafas', 'Snoring, sleepiness & pauses in breathing'),
    sub: T('8 soalan ringkas untuk menilai risiko apnea tidur obstruktif (OSA).', '8 short questions to assess the risk of obstructive sleep apnoea (OSA).'),
    terms: ['apnea tidur', 'sleep apnea', 'osa', 'stop-bang', 'stop bang', 'dengkur', 'berdengkur', 'snoring', 'mengantuk', 'tidur'],
    refs: ['stopbang-2008', 'stopbang-2016'] }, scoreTool([{
      key: 'sb', label: T('STOP-Bang', 'STOP-Bang'), max: 8,
      items: [
        { id: 's', q: T('Adakah anda berdengkur dengan kuat (lebih kuat daripada bercakap, atau boleh didengar dari bilik lain)?', 'Do you snore loudly (louder than talking or loud enough to be heard through a closed door)?') },
        { id: 't', q: T('Adakah anda sering berasa letih, lesu atau mengantuk pada waktu siang?', 'Do you often feel tired, fatigued or sleepy during the day?') },
        { id: 'o', q: T('Pernahkah sesiapa melihat anda berhenti bernafas, tercekik atau tercungap-cungap semasa tidur?', 'Has anyone seen you stop breathing, choke or gasp during sleep?') },
        { id: 'p', q: T('Adakah anda menghidap atau sedang dirawat untuk tekanan darah tinggi?', 'Do you have or are you being treated for high blood pressure?') },
        { id: 'b', q: T('Adakah BMI anda lebih daripada 35 kg/m²?', 'Is your BMI more than 35 kg/m²?'), hint: T('Tidak pasti? Kira di Kalkulator BMI.', 'Not sure? Use the BMI calculator.') },
        { id: 'a', q: T('Adakah umur anda lebih daripada 50 tahun?', 'Are you older than 50?') },
        { id: 'n', q: T('Adakah lilitan leher anda lebih daripada 40 cm?', 'Is your neck circumference more than 40 cm?'), hint: T('Ukur di paras halkum.', "Measure at the level of the Adam's apple.") },
        { id: 'g', q: T('Adakah anda lelaki?', 'Are you male?') }
      ],
      interpret: function (t, a) {
        var v = {}; ['s', 't', 'o', 'p', 'b', 'a', 'n', 'g'].forEach(function (k) { v[k] = a[k] === 0 ? 1 : 0; });
        var r = K.stopBang(v);
        var notes = [
          T('Risiko apnea tidur rendah.', 'Low risk of sleep apnoea.'),
          T('Risiko apnea tidur sederhana. Bincang dengan doktor jika anda kerap mengantuk atau berdengkur kuat.', 'Intermediate risk of sleep apnoea. Talk to a doctor if you are often sleepy or snore loudly.'),
          T('Risiko apnea tidur tinggi. Bincang dengan doktor — anda mungkin memerlukan kajian tidur (sleep study). Apnea tidur yang tidak dirawat meningkatkan risiko darah tinggi, strok dan kemalangan jalan raya.', 'High risk of sleep apnoea. Talk to a doctor — you may need a sleep study. Untreated sleep apnoea raises the risk of high blood pressure, stroke and road accidents.')
        ];
        return { level: SB_BANDS[r.level].level, label: SB_BANDS[r.level].label, value: r.total, bands: SB_BANDS, active: r.level, bandsTitle: 'STOP-Bang',
          body: '<p>' + esc(L(notes[r.level])) + '</p>' + (r.level === 2 && r.total < 5 ? '<p class="small muted">' + esc(L(T('Dikira risiko tinggi kerana 2 atau lebih jawapan “Ya” bagi 4 soalan pertama, bersama jantina lelaki, BMI > 35 atau leher > 40 cm.', 'Counted as high risk because of 2 or more “Yes” answers to the first 4 questions, together with male sex, BMI > 35 or neck > 40 cm.'))) + '</p>' : '') +
            (v.t ? H.notice('yellow', 'info', H.p(T('Jika anda mengantuk semasa memandu, berhenti dan berehat. Jangan memandu dalam keadaan mengantuk.', 'If you feel sleepy while driving, stop and rest. Do not drive drowsy.'))) : '') };
      }
    }]));

  /* =========================================================
     4. SIMPTOM PROSTAT (IPSS)
     ========================================================= */
  var FREQ = [[0, T('Tidak sama sekali', 'Not at all')], [1, T('Kurang daripada 1 dalam 5 kali', 'Less than 1 time in 5')], [2, T('Kurang daripada separuh masa', 'Less than half the time')], [3, T('Kira-kira separuh masa', 'About half the time')], [4, T('Lebih daripada separuh masa', 'More than half the time')], [5, T('Hampir selalu', 'Almost always')]];
  var NOCT = [[0, T('Tiada', 'None')], [1, T('1 kali', '1 time')], [2, T('2 kali', '2 times')], [3, T('3 kali', '3 times')], [4, T('4 kali', '4 times')], [5, T('5 kali atau lebih', '5 or more times')]];
  var IPSS_BANDS = [band('ok', T('Ringan', 'Mild'), '0–7'), band('watch', T('Sederhana', 'Moderate'), '8–19'), band('see', T('Teruk', 'Severe'), '20–35')];
  var QOL = [T('Gembira sekali', 'Delighted'), T('Gembira', 'Pleased'), T('Kebanyakannya berpuas hati', 'Mostly satisfied'), T('Bercampur-campur', 'Mixed'), T('Kebanyakannya tidak berpuas hati', 'Mostly dissatisfied'), T('Tidak gembira', 'Unhappy'), T('Sangat teruk', 'Terrible')];
  var ipssItems = [
    ['e', T('Berapa kerap anda rasa pundi kencing tidak kosong sepenuhnya selepas habis kencing?', 'How often have you had a sensation of not emptying your bladder completely after you finish urinating?')],
    ['f', T('Berapa kerap anda perlu kencing semula kurang daripada 2 jam selepas kencing?', 'How often have you had to urinate again less than two hours after you finished urinating?')],
    ['i', T('Berapa kerap aliran kencing berhenti dan bermula semula beberapa kali?', 'How often have you found you stopped and started again several times when you urinated?')],
    ['u', T('Berapa kerap anda sukar menahan kencing?', 'How often have you found it difficult to postpone urination?')],
    ['w', T('Berapa kerap aliran kencing anda lemah?', 'How often have you had a weak urinary stream?')],
    ['s', T('Berapa kerap anda perlu meneran untuk mula kencing?', 'How often have you had to push or strain to begin urination?')]
  ].map(function (x) { return { id: x[0], q: x[1], opts: FREQ }; });
  ipssItems.push({ id: 'n', q: T('Biasanya, berapa kali anda bangun untuk kencing dari waktu tidur hingga bangun pagi?', 'How many times did you most typically get up to urinate from going to bed until getting up in the morning?'), opts: NOCT });
  S.kalk.add({ id: 'prostat', icon: 'water', tone: 'blue', spot: 'drop', status: 'source', aud: ['public', 'hcw'],
    title: T('Simptom Prostat (IPSS)', 'Prostate Symptoms (IPSS)'), desc: T('Masalah kencing pada lelaki', 'Urinary symptoms in men'),
    sub: T('Skor Simptom Prostat Antarabangsa (IPSS) untuk lelaki dengan masalah kencing, berdasarkan sebulan yang lalu.', 'International Prostate Symptom Score (IPSS) for men with urinary symptoms, over the past month.'),
    terms: ['prostat', 'prostate', 'ipss', 'bph', 'kencing', 'susah kencing', 'kerap kencing', 'kencing malam', 'urinary', 'luts'],
    refs: ['ipss-aua'] }, scoreTool([{
      key: 'ipss', label: T('IPSS', 'IPSS'), max: 35,
      intro: T('Untuk lelaki. Sepanjang sebulan yang lalu:', 'For men. Over the past month:'),
      items: ipssItems,
      interpret: function (t) {
        var i = t <= 7 ? 0 : t <= 19 ? 1 : 2;
        var notes = [
          T('Simptom ringan. Biasanya cukup dengan langkah gaya hidup: kurangkan minum pada waktu malam, kurangkan kafein dan alkohol, dan semak semula jika bertambah.', 'Mild symptoms. Lifestyle steps are usually enough: drink less in the evening, cut down caffeine and alcohol, and recheck if things get worse.'),
          T('Simptom sederhana. Bincang dengan doktor — ubat mungkin membantu.', 'Moderate symptoms. Talk to a doctor — medicine may help.'),
          T('Simptom teruk. Berjumpa doktor untuk penilaian lanjut dan rawatan.', 'Severe symptoms. See a doctor for further assessment and treatment.')
        ];
        return { level: IPSS_BANDS[i].level, label: IPSS_BANDS[i].label, bands: IPSS_BANDS, active: i, bandsTitle: 'IPSS', body: '<p>' + esc(L(notes[i])) + '</p>' };
      }
    }, {
      key: 'qol', label: T('Kualiti hidup', 'Quality of life'), max: 6,
      items: [{ id: 'q', q: T('Jika anda terpaksa hidup dengan keadaan kencing seperti sekarang sepanjang hayat, bagaimana perasaan anda?', 'If you were to spend the rest of your life with your urinary condition just the way it is now, how would you feel about that?'), opts: QOL.map(function (x, i) { return [i, x]; }) }],
      interpret: function (t) { return { level: t <= 2 ? 'ok' : t <= 3 ? 'watch' : 'see', label: QOL[t], body: H.p(T('Skor kualiti hidup membantu doktor memutuskan rawatan bersama skor IPSS.', 'The quality-of-life score helps the doctor decide treatment together with the IPSS score.')) }; }
    }], function () {
      return H.notice('red', 'siren', H.p(T('Dapatkan rawatan SEGERA jika anda tidak dapat kencing langsung dengan perut bawah sakit, ada darah dalam air kencing, atau demam dengan sakit semasa kencing.', 'Get care IMMEDIATELY if you cannot pass urine at all with lower belly pain, there is blood in the urine, or fever with pain when passing urine.')));
    }));

  /* =========================================================
     5. KEMURUNGAN & KEBIMBANGAN (PHQ-9, GAD-7)
     ========================================================= */
  var F4 = [[0, T('Tidak pernah', 'Not at all')], [1, T('Beberapa hari', 'Several days')], [2, T('Lebih separuh daripada hari-hari', 'More than half the days')], [3, T('Hampir setiap hari', 'Nearly every day')]];
  function items4(list) { return list.map(function (x, i) { return { id: 'q' + i, q: x, opts: F4 }; }); }
  var PHQ = items4([
    T('Kurang berminat atau kurang seronok melakukan sesuatu', 'Little interest or pleasure in doing things'),
    T('Berasa murung, sedih atau putus asa', 'Feeling down, depressed, or hopeless'),
    T('Susah tidur, tidur terganggu, atau tidur terlalu banyak', 'Trouble falling or staying asleep, or sleeping too much'),
    T('Berasa letih atau kurang tenaga', 'Feeling tired or having little energy'),
    T('Kurang selera makan atau makan berlebihan', 'Poor appetite or overeating'),
    T('Berasa diri tidak berguna — atau rasa diri gagal atau telah mengecewakan diri sendiri atau keluarga', 'Feeling bad about yourself — or that you are a failure or have let yourself or your family down'),
    T('Sukar memberi tumpuan, contohnya semasa membaca surat khabar atau menonton televisyen', 'Trouble concentrating on things, such as reading the newspaper or watching television'),
    T('Bergerak atau bercakap terlalu perlahan sehingga disedari orang lain — atau sebaliknya, terlalu resah dan gelisah sehingga lebih banyak bergerak daripada biasa', 'Moving or speaking so slowly that other people could have noticed — or the opposite, being so fidgety or restless that you have been moving around a lot more than usual'),
    T('Terfikir bahawa lebih baik anda mati, atau terfikir untuk mencederakan diri dengan apa-apa cara', 'Thoughts that you would be better off dead, or of hurting yourself in some way')
  ]);
  var GAD = items4([
    T('Berasa gementar, cemas atau tidak tenteram', 'Feeling nervous, anxious, or on edge'),
    T('Tidak dapat berhenti atau mengawal rasa bimbang', 'Not being able to stop or control worrying'),
    T('Terlalu bimbang tentang pelbagai perkara', 'Worrying too much about different things'),
    T('Sukar untuk bertenang', 'Trouble relaxing'),
    T('Terlalu gelisah sehingga sukar untuk duduk diam', 'Being so restless that it is hard to sit still'),
    T('Mudah marah atau rasa jengkel', 'Becoming easily annoyed or irritable'),
    T('Berasa takut seolah-olah sesuatu yang buruk akan berlaku', 'Feeling afraid, as if something awful might happen')
  ]);
  var PHQ_BANDS = [band('ok', T('Minimum', 'Minimal'), '0–4'), band('watch', T('Ringan', 'Mild'), '5–9'), band('see', T('Sederhana', 'Moderate'), '10–14'), band('see', T('Sederhana teruk', 'Moderately severe'), '15–19'), band('urgent', T('Teruk', 'Severe'), '20–27')];
  var GAD_BANDS = [band('ok', T('Minimum', 'Minimal'), '0–4'), band('watch', T('Ringan', 'Mild'), '5–9'), band('see', T('Sederhana', 'Moderate'), '10–14'), band('urgent', T('Teruk', 'Severe'), '15–21')];
  function supportCard() {
    return '<section class="card card--red k-dass__help"><h2>' + icon('heart') + esc(L(T('Anda tidak bersendirian', 'You are not alone'))) + '</h2>' +
      H.p(T('Anda menjawab bahawa anda pernah terfikir lebih baik mati atau mencederakan diri. Terima kasih kerana jujur. Sila beritahu petugas di kaunter atau doktor hari ini, atau hubungi talian di bawah. Jika ada bahaya segera, hubungi 999.', 'You answered that you have had thoughts of being better off dead or of hurting yourself. Thank you for being honest. Please tell the staff at the counter or the doctor today, or call a line below. If there is immediate danger, call 999.')) +
      H.helplines() + '</section>';
  }
  var MINDA_INTRO = T('Dalam 2 minggu yang lalu, berapa kerap anda terganggu oleh masalah berikut?', 'Over the last 2 weeks, how often have you been bothered by the following problems?');
  S.kalk.add({ id: 'minda', icon: 'brain', tone: 'green', spot: 'brain', status: 'source', aud: ['public', 'hcw'],
    title: T('Saringan Kemurungan & Kebimbangan', 'Depression & Anxiety Screening'), desc: T('PHQ-9 dan GAD-7', 'PHQ-9 and GAD-7'),
    sub: T('Soal selidik ringkas PHQ-9 (kemurungan) dan GAD-7 (kebimbangan) untuk 2 minggu lalu.', 'Short PHQ-9 (depression) and GAD-7 (anxiety) questionnaires for the past 2 weeks.'),
    terms: ['phq-9', 'phq9', 'gad-7', 'gad7', 'kemurungan', 'depression', 'kebimbangan', 'anxiety', 'murung', 'cemas', 'kesihatan mental', 'mental health', 'psy'],
    refs: ['phq-pfizer', 'phq9-malay', 'gad7-malay', 'talian-heal', 'befrienders'] }, scoreTool([{
      key: 'phq', label: T('PHQ-9 (kemurungan)', 'PHQ-9 (depression)'), max: 27, intro: MINDA_INTRO, items: PHQ,
      early: function (a) { return a.q8 > 0 ? supportCard() : ''; },
      interpret: function (t, a) {
        var i = t <= 4 ? 0 : t <= 9 ? 1 : t <= 14 ? 2 : t <= 19 ? 3 : 4;
        var notes = [
          T('Simptom kemurungan minimum.', 'Minimal depressive symptoms.'),
          T('Simptom ringan. Jaga diri: tidur cukup, bersenam, berhubung dengan orang tersayang. Ulang saringan jika berterusan.', 'Mild symptoms. Look after yourself: enough sleep, exercise, stay connected. Repeat the screening if it continues.'),
          T('Skor anda menunjukkan simptom kemurungan sederhana. Kami galakkan anda berbincang dengan doktor — anda boleh tunjukkan keputusan ini.', 'Your score suggests moderate depressive symptoms. We encourage you to talk to a doctor — you can show them this result.'),
          T('Skor anda menunjukkan simptom kemurungan yang ketara. Sila berbincang dengan doktor hari ini.', 'Your score suggests significant depressive symptoms. Please talk to a doctor today.'),
          T('Skor anda menunjukkan simptom kemurungan yang teruk. Sila berbincang dengan doktor hari ini — bantuan dan rawatan ada.', 'Your score suggests severe depressive symptoms. Please talk to a doctor today — help and treatment are available.')
        ];
        return { level: PHQ_BANDS[i].level, label: PHQ_BANDS[i].label, bands: PHQ_BANDS, active: i, bandsTitle: 'PHQ-9',
          body: '<p>' + esc(L(notes[i])) + '</p><p class="small muted">' + esc(L(T('Saringan, bukan diagnosis.', 'Screening, not a diagnosis.'))) + '</p>', extra: a.q8 > 0 ? supportCard() : '' };
      }
    }, {
      key: 'gad', label: T('GAD-7 (kebimbangan)', 'GAD-7 (anxiety)'), max: 21, intro: MINDA_INTRO, items: GAD,
      interpret: function (t) {
        var i = t <= 4 ? 0 : t <= 9 ? 1 : t <= 14 ? 2 : 3;
        var notes = [
          T('Simptom kebimbangan minimum.', 'Minimal anxiety symptoms.'),
          T('Simptom ringan. Cuba teknik pernafasan perlahan, senaman dan kurangkan kafein. Ulang saringan jika berterusan.', 'Mild symptoms. Try slow breathing, exercise and less caffeine. Repeat the screening if it continues.'),
          T('Skor anda menunjukkan kebimbangan sederhana. Kami galakkan anda berbincang dengan doktor.', 'Your score suggests moderate anxiety. We encourage you to talk to a doctor.'),
          T('Skor anda menunjukkan kebimbangan yang teruk. Sila berbincang dengan doktor hari ini.', 'Your score suggests severe anxiety. Please talk to a doctor today.')
        ];
        return { level: GAD_BANDS[i].level, label: GAD_BANDS[i].label, bands: GAD_BANDS, active: i, bandsTitle: 'GAD-7',
          body: '<p>' + esc(L(notes[i])) + '</p><p class="small muted">' + esc(L(T('Saringan, bukan diagnosis.', 'Screening, not a diagnosis.'))) + '</p>' };
      }
    }], function () {
      return H.card(T('Talian sokongan', 'Support lines'), 'phone', H.helplines()) +
        '<p class="small muted">' + esc(L(T('PHQ-9 dan GAD-7: Spitzer, Williams, Kroenke dan rakan (geran pendidikan Pfizer); boleh digunakan tanpa kebenaran. Terjemahan Bahasa Melayu untuk aplikasi ini. Jawapan tidak disimpan.', 'PHQ-9 and GAD-7: Spitzer, Williams, Kroenke and colleagues (Pfizer educational grant); free to use without permission. Malay translation for this app. Answers are not stored.'))) + '</p>';
    }));

  /* =========================================================
     6. SARINGAN SIMPTOM TIBI (TB)
     ========================================================= */
  function checklist(id, items) {
    return '<fieldset class="k-check"><legend class="k-label">' + esc(L(id.legend)) + '</legend>' + items.map(function (x) {
      return '<label class="check"><input type="checkbox" data-ck="' + x[0] + '"> <span>' + esc(L(x[1])) + '</span></label>';
    }).join('') + '</fieldset>';
  }
  function checked(root) { var o = {}; H.each(root.querySelectorAll('[data-ck]'), function (c) { o[c.getAttribute('data-ck')] = c.checked; }); return o; }
  S.kalk.checklist = checklist; S.kalk.checked = checked;
  S.kalk.add({ id: 'tibi', icon: 'lungs', tone: 'orange', spot: 'lungs', status: 'partial', aud: ['public'],
    title: T('Saringan Simptom Tibi (TB)', 'TB Symptom Check'), desc: T('Batuk lama, demam, berpeluh malam', 'Long cough, fever, night sweats'),
    sub: T('Semak simptom dan faktor risiko batuk kering (tuberkulosis).', 'Check symptoms and risk factors for tuberculosis.'),
    terms: ['tibi', 'tb', 'batuk kering', 'tuberkulosis', 'tuberculosis', 'batuk lama', 'batuk darah', 'berpeluh malam', 'saringan tb'],
    refs: ['cpg-tb-2021', 'who-tb-screen'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      checklist({ legend: T('Simptom (tandakan yang ada)', 'Symptoms (tick any you have)') }, [
        ['cough', T('Batuk berterusan 2 minggu atau lebih', 'Cough lasting 2 weeks or more')],
        ['blood', T('Batuk berdarah', 'Coughing up blood')],
        ['fever', T('Demam berpanjangan, terutamanya petang atau malam', 'Long-lasting fever, especially in the evening or night')],
        ['sweat', T('Berpeluh banyak pada waktu malam', 'Heavy night sweats')],
        ['wt', T('Berat badan turun tanpa sebab', 'Weight loss without trying')],
        ['app', T('Hilang selera makan', 'Loss of appetite')],
        ['chest', T('Sakit dada atau sesak nafas', 'Chest pain or breathlessness')]
      ]) +
      checklist({ legend: T('Faktor risiko', 'Risk factors') }, [
        ['contact', T('Tinggal serumah atau rapat dengan pesakit TB', 'Living with or in close contact with someone with TB')],
        ['hiv', T('Menghidap HIV', 'Living with HIV')],
        ['dm', T('Menghidap diabetes', 'Having diabetes')],
        ['prev', T('Pernah dirawat untuk TB', 'Previously treated for TB')]
      ]) +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      H.card(T('Perlu tahu', 'Good to know'), 'info', H.ul(T(
        ['TB boleh dirawat sepenuhnya. Ujian dan ubat TB adalah percuma di klinik kerajaan.', 'Tutup mulut dan hidung apabila batuk, dan pakai pelitup muka jika batuk berpanjangan.', 'Ubat TB mesti diambil setiap hari hingga tamat (biasanya 6 bulan), walaupun sudah rasa sihat.'],
        ['TB can be fully cured. TB tests and medicines are free at government clinics.', 'Cover your mouth and nose when coughing, and wear a mask if the cough goes on.', 'TB medicines must be taken every day until the end (usually 6 months), even after feeling better.'])));
    return { html: html, after: function (root) {
      function update() {
        var c = checked(root), out = root.querySelector('#k-out');
        var sym = ['fever', 'sweat', 'wt', 'app', 'chest'].filter(function (k) { return c[k]; }).length;
        var risk = c.contact || c.hiv || c.dm || c.prev;
        var r;
        if (c.cough || c.blood) r = { level: 'see', label: T('Perlu saringan TB', 'TB testing needed'), note: T('Batuk 2 minggu atau lebih, atau batuk berdarah, ialah tanda TB yang penting. Maklumkan petugas hari ini — anda mungkin perlu ujian kahak dan X-ray dada.', 'A cough of 2 weeks or more, or coughing up blood, is an important sign of TB. Tell the staff today — you may need a sputum test and chest X-ray.') };
        else if (sym >= 2 || (sym >= 1 && risk)) r = { level: 'watch', label: T('Perlu penilaian doktor', 'Needs a doctor’s assessment'), note: T('Anda ada simptom yang boleh berkaitan dengan TB. Bincang dengan doktor pada lawatan ini.', 'You have symptoms that could be related to TB. Discuss them with the doctor at this visit.') };
        else if (c.contact) r = { level: 'watch', label: T('Kontak rapat TB', 'Close TB contact'), note: T('Kontak rapat pesakit TB disyorkan menjalani saringan walaupun tiada simptom. Maklumkan petugas atau doktor.', 'Close contacts of people with TB are advised to be screened even without symptoms. Tell the staff or doctor.') };
        else if (sym === 1) r = { level: 'watch', label: T('Pantau simptom', 'Watch your symptoms'), note: T('Satu simptom sahaja biasanya disebabkan oleh perkara lain. Berjumpa doktor jika berterusan lebih 2 minggu.', 'A single symptom is usually due to something else. See a doctor if it lasts more than 2 weeks.') };
        else r = { level: 'ok', label: T('Tiada tanda utama TB', 'No main TB signs'), note: T('Tiada simptom utama TB dilaporkan.', 'No main TB symptoms reported.') };
        out.innerHTML = H.result(r.level, '<span class="k-lab">' + esc(L(r.label)) + '</span>', H.p(r.note));
      }
      root.addEventListener('change', update); update();
    } };
  });

  /* =========================================================
     7. DENGGI — HARI DEMAM & TANDA AMARAN
     ========================================================= */
  S.kalk.add({ id: 'denggi', icon: 'mosquito', tone: 'red', spot: 'thermo', status: 'partial', aud: ['public'],
    title: T('Semak Demam Denggi', 'Dengue Fever Check'), desc: T('Fasa kritikal & tanda amaran', 'Critical phase & warning signs'),
    sub: T('Ketahui fasa demam denggi berdasarkan hari demam, dan semak tanda amaran yang memerlukan rawatan segera.', 'Know the dengue phase from the day of fever, and check warning signs that need urgent care.'),
    terms: ['denggi', 'dengue', 'demam denggi', 'tanda amaran denggi', 'warning signs', 'fasa kritikal', 'critical phase', 'platelet'],
    refs: ['cpg-dengue-2015', 'cpg-dengue-child-2020'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      H.stepper('k-day', L(T('Hari demam ke-', 'Day of fever')), 3, 1, 14, 1, '', L(T('Hari pertama demam dikira hari ke-1.', 'The first day of fever counts as day 1.'))) +
      checklist({ legend: T('Tanda amaran (tandakan jika ada)', 'Warning signs (tick if present)') }, [
        ['abd', T('Sakit perut berterusan, atau perut sakit apabila ditekan', 'Ongoing abdominal pain, or tummy tender when pressed')],
        ['vom', T('Muntah berterusan (3 kali atau lebih dalam sehari)', 'Persistent vomiting (3 or more times a day)')],
        ['diar', T('Cirit-birit berterusan', 'Persistent diarrhoea')],
        ['bleed', T('Berdarah: gusi, hidung, muntah darah, najis hitam, atau haid luar biasa banyak', 'Bleeding: gums, nose, vomiting blood, black stools, or unusually heavy periods')],
        ['lethargy', T('Sangat lemah, mengantuk luar biasa, gelisah atau keliru', 'Very weak, unusually drowsy, restless or confused')],
        ['cold', T('Tangan dan kaki sejuk, atau tidak kencing 4–6 jam', 'Cold hands and feet, or no urine for 4–6 hours')],
        ['breath', T('Sesak nafas atau perut membengkak', 'Breathlessness or swollen tummy')]
      ]) +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      H.card(T('Penjagaan di rumah', 'Care at home'), 'home', H.ul(T(
        ['Minum air dengan banyak: air kosong, susu, jus buah, sup atau larutan garam penghidratan (ORS).', 'Untuk demam, ambil paracetamol sahaja. JANGAN ambil ibuprofen, aspirin, asid mefenamik atau ubat tahan sakit jenis NSAID lain.', 'Rehat secukupnya dan hadir ujian darah susulan seperti ditetapkan.', 'Elakkan gigitan nyamuk (ubat nyamuk, kelambu) supaya tidak menjangkiti ahli keluarga.'],
        ['Drink plenty: water, milk, fruit juice, soup or oral rehydration solution (ORS).', 'For fever, take paracetamol only. Do NOT take ibuprofen, aspirin, mefenamic acid or other NSAID painkillers.', 'Rest well and attend follow-up blood tests as scheduled.', 'Avoid mosquito bites (repellent, nets) so you do not infect your family.']))) +
      '<p><a class="btn btn--ghost" href="#/topik/denggi">' + icon('book') + esc(L(T('Ketahui lebih lanjut tentang denggi', 'Learn more about dengue'))) + '</a></p>';
    return { html: html, after: function (root) {
      function update() {
        var out = root.querySelector('#k-out'), c = checked(root), d = H.read(root, 'k-day');
        var any = Object.keys(c).some(function (k) { return c[k]; });
        var html2 = '';
        if (any) html2 += H.result('urgent', '<span class="k-lab">' + esc(L(T('Ada tanda amaran — dapatkan rawatan SEGERA', 'Warning sign present — get care IMMEDIATELY'))) + '</span>', H.p(T('Pergi ke hospital atau klinik terdekat sekarang. Jika di klinik ini, maklumkan petugas segera. Tanda amaran boleh bermaksud denggi teruk.', 'Go to the nearest hospital or clinic now. If you are at this clinic, tell a staff member immediately. Warning signs can mean severe dengue.'))) + H.urgentBox();
        if (d != null) {
          var ph = d <= 2 ? { level: 'watch', label: T('Fasa demam (hari 1–2)', 'Febrile phase (days 1–2)'), note: T('Demam tinggi biasa berlaku. Minum banyak air dan pantau tanda amaran. Fasa kritikal boleh bermula dari hari ke-3.', 'High fever is common. Drink plenty and watch for warning signs. The critical phase can start from day 3.') }
            : d <= 7 ? { level: 'see', label: T('Fasa kritikal (hari 3–7)', 'Critical phase (days 3–7)'), note: T('Paling berbahaya, terutamanya apabila demam mula turun. Jangan anggap sudah sembuh — pantau tanda amaran dengan rapi dan hadir ujian darah susulan.', 'The most dangerous time, especially as the fever starts to go down. Do not assume you have recovered — watch closely for warning signs and attend follow-up blood tests.') }
              : { level: 'ok', label: T('Fasa pemulihan (selepas hari ke-7)', 'Recovery phase (after day 7)'), note: T('Kebanyakan pesakit mula pulih. Teruskan rehat dan minum air; dapatkan rawatan jika tanda amaran muncul.', 'Most patients start to recover. Keep resting and drinking; get care if any warning sign appears.') };
          html2 += H.result(ph.level, '<b class="k-big">' + esc(L(T('Hari ', 'Day '))) + d + '</b><span class="k-lab">' + esc(L(ph.label)) + '</span>', H.p(ph.note));
        }
        out.innerHTML = html2;
      }
      H.bind(root, {}, update); update();
    } };
  });

  /* =========================================================
     8. KUNING BAYI (untuk ibu bapa)
     ========================================================= */
  S.kalk.add({ id: 'kuning-bayi', icon: 'baby', tone: 'yellow', spot: 'baby', status: 'partial', aud: ['public'],
    title: T('Kuning Bayi', 'Newborn Jaundice'), desc: T('Bila perlu bawa bayi ke klinik', 'When to take baby to the clinic'),
    sub: T('Panduan untuk ibu bapa: semak tanda kuning bayi yang memerlukan ujian darah atau rawatan segera.', 'A guide for parents: check signs of newborn jaundice that need a blood test or urgent care.'),
    terms: ['kuning bayi', 'jaundis', 'jaundice', 'nnj', 'bayi kuning', 'bilirubin', 'neonatal jaundice', 'fototerapi', 'phototherapy'],
    refs: ['cpg-nnj-2014'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      H.stepper('k-days', L(T('Umur bayi', "Baby's age")), 3, 0, 60, 1, L(T('hari', 'days'))) +
      H.seg('term', L(T('Bayi lahir cukup bulan (37 minggu atau lebih)?', 'Was baby born at full term (37 weeks or more)?')), [['y', T('Ya', 'Yes')], ['n', T('Tidak / pramatang', 'No / premature')]], 'y') +
      H.seg('yellow', L(T('Adakah bayi kelihatan kuning?', 'Does baby look yellow?')), [['y', T('Ya', 'Yes')], ['n', T('Tidak', 'No')]], 'y', true) +
      '<div id="k-yellow-box">' +
      checklist({ legend: T('Tanda bahaya (tandakan jika ada)', 'Danger signs (tick if present)') }, [
        ['weak', T('Bayi sangat lemah, susah dikejutkan, atau tidak mahu menyusu', 'Baby is very weak, hard to wake, or not feeding')],
        ['cry', T('Tangisan nyaring luar biasa, badan melengkung ke belakang, atau kejang', 'Unusual high-pitched cry, arching backwards, or fits')],
        ['temp', T('Demam, atau badan terasa sejuk', 'Fever, or feels cold')]
      ]) +
      checklist({ legend: T('Tanda yang perlu ujian darah hari ini', 'Signs that need a blood test today') }, [
        ['d1', T('Kuning muncul dalam 24 jam pertama selepas lahir', 'Yellow within the first 24 hours after birth')],
        ['spread', T('Kuning sampai ke perut, peha, tapak tangan atau tapak kaki', 'Yellow down to the tummy, thighs, palms or soles')],
        ['stool', T('Najis pucat (putih, kelabu atau seperti dempul) atau air kencing kuning gelap', 'Pale stools (white, grey or putty-coloured) or dark yellow urine')]
      ]) +
      checklist({ legend: T('Faktor risiko', 'Risk factors') }, [
        ['g6pd', T('Bayi kekurangan G6PD', 'Baby has G6PD deficiency')],
        ['blood', T('Ibu berkumpulan darah O atau Rh negatif', 'Mother is blood group O or Rh negative')],
        ['sib', T('Abang atau kakak pernah perlu rawatan cahaya (fototerapi)', 'A sibling needed light treatment (phototherapy)')]
      ]) + '</div>' +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      H.card(T('Cara memeriksa kuning', 'How to check for yellowness'), 'eye', H.ul(T(
        ['Periksa setiap hari dalam cahaya siang dekat tingkap.', 'Tekan kulit dahi atau dada dengan jari perlahan-lahan dan lepaskan — lihat sama ada kulit kekuningan.', 'Periksa juga bahagian putih mata dan gusi.', 'Susukan bayi dengan kerap, 8–12 kali sehari.', 'Penilaian mata kasar tidak tepat — jika ragu-ragu, minta ujian bilirubin di klinik.'],
        ['Check every day in daylight near a window.', 'Gently press the skin of the forehead or chest with a finger and release — see whether the skin looks yellow.', 'Also check the whites of the eyes and the gums.', 'Feed baby often, 8–12 times a day.', 'Checking by eye is not accurate — if unsure, ask for a bilirubin test at the clinic.'])));
    return { html: html, after: function (root) {
      var st = { term: 'y', yellow: 'y' };
      function update() {
        var out = root.querySelector('#k-out'), c = checked(root), d = H.read(root, 'k-days');
        root.querySelector('#k-yellow-box').hidden = st.yellow !== 'y';
        if (d == null) { out.innerHTML = ''; return; }
        if (st.yellow !== 'y') { out.innerHTML = H.result('ok', '<span class="k-lab">' + esc(L(T('Tiada kuning dilihat', 'No yellowness seen'))) + '</span>', H.p(T('Teruskan memeriksa setiap hari dalam cahaya siang, terutamanya dalam minggu pertama.', 'Keep checking every day in daylight, especially in the first week.'))); return; }
        var limit = st.term === 'y' ? 14 : 21;
        var danger = c.weak || c.cry || c.temp;
        var warn = c.d1 || c.spread || c.stool || d > limit || st.term === 'n';
        var risk = c.g6pd || c.blood || c.sib;
        var r;
        if (danger) r = { level: 'urgent', label: T('Bawa bayi ke hospital SEGERA', 'Take baby to hospital IMMEDIATELY'), note: T('Tanda ini boleh bermaksud bilirubin sangat tinggi yang boleh merosakkan otak. Pergi ke hospital terdekat sekarang.', 'These signs can mean very high bilirubin that can harm the brain. Go to the nearest hospital now.') };
        else if (warn) r = { level: 'see', label: T('Perlu ujian bilirubin hari ini', 'Needs a bilirubin test today'), note: d > limit
          ? T('Kuning yang berlarutan lebih ' + limit + ' hari perlu diperiksa doktor (termasuk warna najis) untuk mencari punca lain.', 'Jaundice lasting more than ' + limit + ' days must be checked by a doctor (including stool colour) to look for other causes.')
          : T('Bawa bayi ke klinik hari ini untuk ujian darah bilirubin.', 'Take baby to the clinic today for a bilirubin blood test.') };
        else if (risk) r = { level: 'watch', label: T('Lebih berisiko — dapatkan ujian', 'Higher risk — get tested'), note: T('Bayi dengan faktor risiko ini lebih mudah mendapat kuning yang teruk. Bawa bayi ke klinik untuk ujian bilirubin.', 'Babies with these risk factors are more likely to get severe jaundice. Take baby to the clinic for a bilirubin test.') };
        else r = { level: 'watch', label: T('Pantau setiap hari', 'Check every day'), note: T('Kuning ringan biasa berlaku dalam minggu pertama. Pantau setiap hari dan bawa bayi ke klinik jika kuning merebak ke perut atau bawah, atau jika ada tanda di atas.', 'Mild jaundice is common in the first week. Check every day and take baby to the clinic if the yellow spreads to the tummy or below, or if any sign above appears.') };
        out.innerHTML = H.result(r.level, '<span class="k-lab">' + esc(L(r.label)) + '</span>', H.p(r.note)) + (danger ? H.urgentBox() : '');
      }
      H.bind(root, st, update); update();
    } };
  });

  /* =========================================================
     9. BACAAN HEMOGLOBIN (anemia) — WHO 2024
     ========================================================= */
  var HB_GROUPS = [
    ['f', T('Wanita (15 tahun ke atas, tidak hamil)', 'Woman (15+, not pregnant)')], ['m', T('Lelaki (15 tahun ke atas)', 'Man (15+)')],
    ['p1', T('Hamil — trimester pertama', 'Pregnant — first trimester')], ['p2', T('Hamil — trimester kedua', 'Pregnant — second trimester')], ['p3', T('Hamil — trimester ketiga', 'Pregnant — third trimester')],
    ['c623', T('Kanak-kanak 6–23 bulan', 'Child 6–23 months')], ['c2459', T('Kanak-kanak 24–59 bulan', 'Child 24–59 months')], ['c511', T('Kanak-kanak 5–11 tahun', 'Child 5–11 years')], ['c1214', T('Remaja 12–14 tahun', 'Teen 12–14 years')]
  ];
  var HB_LV = [T('Tiada anemia', 'No anaemia'), T('Anemia ringan', 'Mild anaemia'), T('Anemia sederhana', 'Moderate anaemia'), T('Anemia teruk', 'Severe anaemia')];
  S.kalk.add({ id: 'hb', icon: 'drop', tone: 'red', spot: 'drop', status: 'source', aud: ['public', 'hcw'],
    title: T('Bacaan Hemoglobin (Anemia)', 'Haemoglobin Reading (Anaemia)'), desc: T('Kurang darah mengikut umur & kehamilan', 'Anaemia by age & pregnancy'),
    sub: T('Fahami bacaan hemoglobin (Hb) daripada laporan ujian darah anda, mengikut had WHO 2024.', 'Understand the haemoglobin (Hb) value on your blood test, using WHO 2024 cut-offs.'),
    terms: ['hemoglobin', 'haemoglobin', 'hb', 'anemia', 'anaemia', 'kurang darah', 'darah rendah', 'pucat'],
    refs: ['who-hb-2024'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      '<div class="form-row"><label for="k-grp">' + esc(L(T('Kumpulan', 'Group'))) + '</label><select class="input" id="k-grp">' +
      HB_GROUPS.map(function (g) { return '<option value="' + g[0] + '">' + esc(L(g[1])) + '</option>'; }).join('') + '</select></div>' +
      H.stepper('k-hb', L(T('Hemoglobin (Hb)', 'Haemoglobin (Hb)')), 12, 3, 22, 0.1, 'g/dL', L(T('Jika laporan dalam g/L, bahagi 10 (contoh 115 g/L = 11.5 g/dL).', 'If the report shows g/L, divide by 10 (e.g. 115 g/L = 11.5 g/dL).'))) +
      '<div class="k-out" id="k-out" role="status" aria-live="polite"></div></div></section>' +
      H.card(T('Perlu tahu', 'Good to know'), 'info', H.ul(T(
        ['Anemia ialah tanda — doktor perlu mencari puncanya (contohnya kekurangan zat besi, talasemia, pendarahan).', 'Makanan kaya zat besi: daging merah, hati, ikan, kekacang, sayur hijau. Vitamin C membantu penyerapan.', 'Ibu hamil: ambil pil zat besi dan asid folik seperti yang dibekalkan klinik.'],
        ['Anaemia is a sign — the doctor needs to find the cause (for example iron deficiency, thalassaemia, bleeding).', 'Iron-rich foods: red meat, liver, fish, beans, green vegetables. Vitamin C helps absorption.', 'Pregnant women: take the iron and folic acid tablets supplied by the clinic.'])));
    return { html: html, after: function (root) {
      var sel = root.querySelector('#k-grp');
      function update() {
        var out = root.querySelector('#k-out'), hb = H.read(root, 'k-hb');
        if (hb == null) { out.innerHTML = ''; return; }
        var g = sel.value, c = K.HB[g], i = K.hbLevel(g, hb);
        var bands = [
          band('ok', HB_LV[0], '≥ ' + H.fmt(c[0], 1)), band('watch', HB_LV[1], H.fmt(c[1], 1) + '–' + H.fmt(c[0] - 0.1, 1)),
          band('see', HB_LV[2], H.fmt(c[2], 1) + '–' + H.fmt(c[1] - 0.1, 1)), band('urgent', HB_LV[3], '< ' + H.fmt(c[2], 1))
        ];
        var notes = [
          T('Hemoglobin dalam julat normal bagi kumpulan ini.', 'Haemoglobin is in the normal range for this group.'),
          T('Anemia ringan. Bincang dengan doktor untuk mencari punca.', 'Mild anaemia. Discuss with a doctor to find the cause.'),
          T('Anemia sederhana. Berjumpa doktor untuk siasatan dan rawatan.', 'Moderate anaemia. See a doctor for tests and treatment.'),
          T('Anemia teruk. Berjumpa doktor SEGERA, terutamanya jika sesak nafas, pening, berdebar atau pengsan.', 'Severe anaemia. See a doctor URGENTLY, especially if breathless, dizzy, with palpitations or fainting.')
        ];
        out.innerHTML = H.bandList(bands, i, 'WHO 2024 (g/dL)') + H.result(bands[i].level, '<b class="k-big">' + H.fmt(hb, 1) + '</b> <span class="k-unit">g/dL</span><span class="k-lab">' + esc(L(HB_LV[i])) + '</span>', H.p(notes[i]));
      }
      sel.addEventListener('change', update);
      H.bind(root, {}, update); update();
    } };
  });
})();
