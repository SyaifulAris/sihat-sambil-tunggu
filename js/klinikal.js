/* =========================================================
   KALKULATOR KLINIKAL (v1.7) — untuk petugas kesihatan
   Disusun berdasarkan senarai alat KK Buloh Kasap (kkbulohkasap.com),
   disemak silang dengan sumber asal. Rujukan klinikal sahaja.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  if (!S.kalk || !S.kalk.scoreTool) return;
  var H = S.kalk.h, K = S.kira, T = S.kalk.T, band = S.kalk.band, scoreTool = S.kalk.scoreTool;
  var esc = function (s) { return S.esc(s); };
  var L = function (o) { return S.L(o); };
  var icon = function (n, x) { return S.icon(n, x); };
  var HCW = ['hcw'];
  function YNp(pts) { return [[pts, T('Ya', 'Yes')], [0, T('Tidak', 'No')]]; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function f1(v) { return r1(v).toFixed(1).replace(/\.0$/, ''); }

  /* =========================================================
     FUNGSI TULEN (boleh diuji)
     ========================================================= */
  /* Anggaran berat daripada umur (APLS) */
  K.estWeight = function (ageMonths, formula) {
    if (ageMonths < 12) return 0.5 * ageMonths + 4;
    var y = ageMonths / 12;
    if (formula === 'mpp') return 2 * (y + 4);
    return y <= 5 ? 2 * y + 8 : 3 * y + 7;
  };
  K.hollidaySegar = function (w) {
    var hr = w <= 10 ? 4 * w : w <= 20 ? 40 + 2 * (w - 10) : 60 + (w - 20);
    var day = w <= 10 ? 100 * w : w <= 20 ? 1000 + 50 * (w - 10) : 1500 + 20 * (w - 20);
    return { hr: hr, day: day };
  };
  K.ett = function (ageYears) {
    if (ageYears < 1) return null;
    function half(x) { return Math.round(x * 2) / 2; }
    return { uncuffed: half(ageYears / 4 + 4), cuffed: half(ageYears / 4 + 3.5), depth: ageYears / 2 + 12 };
  };
  K.oseltamivir = function (ageMonths, w) {
    if (ageMonths < 9) return { mg: 3 * w, rule: '3 mg/kg' };
    if (ageMonths < 12) return { mg: 3.5 * w, rule: '3.5 mg/kg' };
    return { mg: w <= 15 ? 30 : w <= 23 ? 45 : w <= 40 ? 60 : 75, rule: 'band' };
  };
  K.desloratadine = function (ageMonths) {
    if (ageMonths < 6) return null;
    if (ageMonths < 12) return 1; if (ageMonths < 72) return 1.25; if (ageMonths < 144) return 2.5; return 5;
  };
  K.predMax = function (ageMonths) { return ageMonths == null ? 40 : ageMonths < 24 ? 20 : ageMonths < 72 ? 30 : 40; };
  K.suppPcm = function (w) {
    var max = Math.min(20 * w, 1000), d = Math.floor(max / 125) * 125;
    return d < 125 ? null : d;
  };
  K.tbFdcAdult = function (w) { return w < 30 ? 0 : w < 38 ? 2 : w <= 54 ? 3 : w <= 70 ? 4 : 5; };
  K.tbFdcChild = function (w) { return w < 4 ? 0 : w < 8 ? 1 : w < 12 ? 2 : w < 16 ? 3 : w < 25 ? 4 : -1; };
  K.ganzoni = function (w, actual, target) {
    var depot = w > 35 ? 500 : 15 * w;
    return Math.max(0, w * (target - actual) * 2.4) + depot;
  };
  K.fib4 = function (age, ast, alt, plt) { return age * ast / (plt * Math.sqrt(alt)); };
  K.apri = function (ast, astUln, plt) { return (ast / astUln) * 100 / plt; };
  K.rFactor = function (alt, altUln, alp, alpUln) { return (alt / altUln) / (alp / alpUln); };
  K.ibw = function (sex, cm) { return (sex === 'f' ? 45.5 : 50) + 0.91 * (cm - 152.4); };
  K.dengueWeight = function (sex, kg, cm) {
    var bmi = kg / Math.pow(cm / 100, 2), ibw = K.ibw(sex, cm);
    return bmi >= 27.5 ? { w: ibw + 0.4 * (kg - ibw), bmi: bmi, adj: true } : { w: kg, bmi: bmi, adj: false };
  };
  K.goldGroup = function (exacHigh, mmrc, cat) { return exacHigh ? 'E' : (mmrc >= 2 || (cat != null && cat >= 10)) ? 'B' : 'A'; };
  K.goldGrade = function (fev1) { return fev1 >= 80 ? 1 : fev1 >= 50 ? 2 : fev1 >= 30 ? 3 : 4; };

  /* =========================================================
     1. DOS UBAT PEDIATRIK & KECEMASAN
     ========================================================= */
  function dose(name, form, rule, val) {
    return '<li class="k-dose"><div class="k-dose__name"><strong>' + esc(name) + '</strong>' + (form ? ' <small>' + esc(form) + '</small>' : '') + '</div>' +
      '<div class="k-dose__rule">' + esc(L(rule)) + '</div><div class="k-dose__val">' + val + '</div></li>';
  }
  function ml(mg, mgPerMl) { return f1(mg / mgPerMl) + ' ml'; }
  function group(title, iconName, items) { return '<section class="card k-dosecard"><h2>' + icon(iconName) + esc(L(title)) + '</h2><ul class="k-doses">' + items.join('') + '</ul></section>'; }
  S.kalk.add({ id: 'dos-pediatrik', icon: 'medkit', tone: 'purple', spot: 'baby', status: 'draft', aud: HCW,
    title: T('Dos Ubat Pediatrik', 'Paediatric Drug Doses'), desc: T('Dos ikut berat, cecair & resusitasi', 'Weight-based doses, fluids & resuscitation'),
    sub: T('Kira dos ubat lazim Klinik Kesihatan, cecair penyelenggaraan dan dos kecemasan berdasarkan berat kanak-kanak.', 'Calculate common clinic medicine doses, maintenance fluids and emergency doses from the child’s weight.'),
    terms: ['dos pediatrik', 'paeds dose', 'paediatric dose', 'dos kanak-kanak', 'ubat kanak-kanak', 'paracetamol', 'amoxicillin', 'augmentin', 'erythromycin', 'cloxacillin', 'chlorpheniramine', 'chlorphenamine', 'desloratadine', 'bromhexine', 'oseltamivir', 'tamiflu', 'prednisolone', 'hydrocortisone', 'lactulose', 'adrenaline', 'amiodarone', 'resusitasi', 'apls', 'broselow', 'holliday segar', 'ett'],
    refs: ['kkbk-paeds', 'apls', 'bnfc', 'cdc-oseltamivir', 'gina'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      H.seg('wmode', L(T('Berat badan', 'Body weight')), [['w', T('Berat ditimbang', 'Measured weight')], ['est', T('Anggar daripada umur', 'Estimate from age')]], 'w') +
      H.stepper('k-w', L(T('Berat', 'Weight')), 10, 1, 80, 0.1, 'kg') +
      H.seg('aunit', L(T('Umur dalam', 'Age in')), [['m', T('Bulan', 'Months')], ['y', T('Tahun', 'Years')]], 'y') +
      H.stepper('k-age', L(T('Umur', 'Age')), 1, 0, 17, 1, L(T('tahun', 'years'))) +
      '<div id="k-frm">' + H.seg('frm', L(T('Formula anggaran berat (1 tahun ke atas)', 'Weight estimate formula (1 year and over)')), [['apls', T('APLS baharu', 'New APLS')], ['mpp', T('MPP / APLS lama: 2 × (umur + 4)', 'MPP / old APLS: 2 × (age + 4)')]], 'apls', true) + '</div>' +
      '<div class="k-out" id="k-wout" role="status" aria-live="polite"></div></div></section>' +
      '<div id="k-doses"></div>' +
      H.notice('yellow', 'info', H.p(T('Dos disusun berdasarkan kalkulator KK Buloh Kasap dan disemak silang dengan APLS, BNF for Children dan GINA. Perbezaan dengan protokol tempatan dinyatakan. Sentiasa sahkan dengan Paediatric Protocols for Malaysian Hospitals edisi terkini dan pegawai farmasi.', 'Doses follow the KK Buloh Kasap calculator, cross-checked with APLS, the BNF for Children and GINA. Differences from local protocol are noted. Always verify with the current Paediatric Protocols for Malaysian Hospitals and a pharmacist.')));
    return { html: html, after: function (root) {
      var st = { wmode: 'w', aunit: 'y', frm: 'apls' };
      function update(changed, prev) {
        if (changed === 'aunit' && prev !== st.aunit) {
          var cur = parseFloat(root.querySelector('#k-age').value);
          if (st.aunit === 'm') H.setStepper(root, 'k-age', { min: 0, max: 216, step: 1, unit: L(T('bulan', 'months')), val: isNaN(cur) ? 12 : Math.round(cur * 12) });
          else H.setStepper(root, 'k-age', { min: 0, max: 17, step: 1, unit: L(T('tahun', 'years')), val: isNaN(cur) ? 1 : Math.floor(cur / 12) });
        }
        var ageV = H.read(root, 'k-age');
        var ageM = ageV == null ? null : st.aunit === 'm' ? ageV : ageV * 12;
        var est = st.wmode === 'est';
        root.querySelector('[data-row="k-w"]').hidden = est;
        root.querySelector('#k-frm').hidden = !est;
        var wout = root.querySelector('#k-wout'), out = root.querySelector('#k-doses');
        var w = est ? (ageM == null ? null : K.estWeight(ageM, st.frm)) : H.read(root, 'k-w');
        if (w == null || ageM == null) { wout.innerHTML = ''; out.innerHTML = ''; return; }
        if (est && ageM > 144) wout.innerHTML = H.notice('yellow', 'info', H.p(T('Formula anggaran berat hanya untuk umur 0–12 tahun. Timbang kanak-kanak.', 'Weight-estimate formulas are only for ages 0–12. Weigh the child.')));
        else wout.innerHTML = H.result('ok', '<b class="k-big">' + f1(w) + ' kg</b><span class="k-lab">' + esc(L(est ? T('Berat anggaran', 'Estimated weight') : T('Berat digunakan', 'Weight used'))) + '</span>',
          est ? '<p class="small muted">' + esc(ageM < 12 ? '(0.5 × ' + L(T('umur bulan', 'age in months')) + ') + 4' : st.frm === 'mpp' ? '2 × (' + L(T('umur', 'age')) + ' + 4)' : ageM <= 60 ? '(2 × ' + L(T('umur', 'age')) + ') + 8' : '(3 × ' + L(T('umur', 'age')) + ') + 7') + '</p>' : '');
        if (est && ageM > 144) { out.innerHTML = ''; return; }
        var ageY = ageM / 12;
        var pcm = Math.min(15 * w, 1000), supp = K.suppPcm(w);
        var chl = Math.min(0.1 * w, 4), brom = Math.min(0.15 * w, 8);
        var des = K.desloratadine(ageM), ose = K.oseltamivir(ageM, w);
        var amx = Math.min(25 * w, 500), amxCapLo = Math.min(40 * w, 1500), amxCapHi = Math.min(45 * w, 1500);
        var aug = Math.min(22.5 * w, 1000), ery = Math.min(20 * w, 800);
        var clxC = Math.min(12.5 * w, 500), clxI = Math.min(12.5 * w, 250);
        var pmax = K.predMax(ageM), pred = Math.min(w, pmax), hc = Math.min(4 * w, 100), lac = Math.min(0.5 * w, 15);
        var fl = K.hollidaySegar(w), et = K.ett(ageY);
        var under3m = ageM < 3;
        out.innerHTML =
          (under3m ? H.notice('red', 'siren', H.p(T('Bayi bawah 3 bulan: kebanyakan dos di bawah tidak sesuai — rujuk doktor/pakar pediatrik dan protokol neonatal.', 'Infants under 3 months: most doses below do not apply — refer to a doctor/paediatrician and the neonatal protocol.'))) : '') +
          group(T('Demam & sakit', 'Fever & pain'), 'thermo', [
            dose('Syr Paracetamol', '120 mg/5 ml · 250 mg/5 ml', T('15 mg/kg/dos setiap 4–6 jam (maks 4 dos/24 jam; maks 1 g/dos)', '15 mg/kg/dose every 4–6 h (max 4 doses/24 h; max 1 g/dose)'), '<b>' + Math.round(pcm) + ' mg</b> = ' + ml(pcm, 24) + ' (120/5) · ' + ml(pcm, 50) + ' (250/5)'),
            dose('Supp Paracetamol', '125 mg · 250 mg', T('15–20 mg/kg STAT/PRN; dibundarkan ke bawah kepada kekuatan supositori', '15–20 mg/kg STAT/PRN; rounded down to suppository strengths'), supp ? '<b>' + supp + ' mg</b> (' + f1(supp / w) + ' mg/kg)' : '<b>—</b> ' + esc(L(T('terlalu kecil untuk 125 mg', 'too small for 125 mg'))))
          ]) +
          group(T('Alahan & batuk', 'Allergy & cough'), 'wind', [
            dose('Syr Chlorphenamine', '2 mg/5 ml', T('0.1 mg/kg/dos TDS (maks 4 mg/dos). Elakkan bawah 1 tahun.', '0.1 mg/kg/dose TDS (max 4 mg/dose). Avoid under 1 year.'), ageM < 12 ? '<b>—</b> ' + esc(L(T('bawah 1 tahun', 'under 1 year'))) : '<b>' + f1(chl) + ' mg</b> = ' + ml(chl, 0.4) + ' TDS'),
            dose('Syr Desloratadine', '2.5 mg/5 ml', T('Ikut umur: 6–11 bln 1 mg; 1–5 th 1.25 mg; 6–11 th 2.5 mg; ≥12 th 5 mg — OD', 'By age: 6–11 mo 1 mg; 1–5 y 1.25 mg; 6–11 y 2.5 mg; ≥12 y 5 mg — OD'), des == null ? '<b>—</b> ' + esc(L(T('bawah 6 bulan', 'under 6 months'))) : '<b>' + des + ' mg</b> = ' + ml(des, 0.5) + ' OD'),
            dose('Syr Bromhexine', '4 mg/5 ml', T('0.15 mg/kg/dos TDS (maks 8 mg/dos)', '0.15 mg/kg/dose TDS (max 8 mg/dose)'), '<b>' + f1(brom) + ' mg</b> = ' + ml(brom, 0.8) + ' TDS')
          ]) +
          group(T('Antiviral', 'Antiviral'), 'virus', [
            dose('Syr Oseltamivir', '6 mg/ml', T('BD × 5 hari. <9 bln: 3 mg/kg; 9–11 bln: 3.5 mg/kg; ≥1 th: ≤15 kg 30 mg, 15.1–23 kg 45 mg, 23.1–40 kg 60 mg, >40 kg 75 mg', 'BD × 5 days. <9 mo: 3 mg/kg; 9–11 mo: 3.5 mg/kg; ≥1 y: ≤15 kg 30 mg, 15.1–23 kg 45 mg, 23.1–40 kg 60 mg, >40 kg 75 mg'), '<b>' + f1(ose.mg) + ' mg</b> = ' + ml(ose.mg, 6) + ' BD')
          ]) +
          group(T('Antibiotik', 'Antibiotics'), 'pill', [
            dose('Syr Amoxicillin (URTI)', '125 mg/5 ml · 250 mg/5 ml', T('25 mg/kg/dos BD (maks 500 mg/dos)', '25 mg/kg/dose BD (max 500 mg/dose)'), '<b>' + Math.round(amx) + ' mg</b> = ' + ml(amx, 25) + ' (125/5) · ' + ml(amx, 50) + ' (250/5) BD'),
            dose('Syr Amoxicillin (CAP, dos tinggi)', '125 mg/5 ml · 250 mg/5 ml', T('80–90 mg/kg/hari dibahagi BD (maks 3 g/hari)', '80–90 mg/kg/day divided BD (max 3 g/day)'), '<b>' + Math.round(amxCapLo) + '–' + Math.round(amxCapHi) + ' mg</b> BD = ' + f1(amxCapLo / 50) + '–' + ml(amxCapHi, 50) + ' (250/5)'),
            dose('Syr Amoxicillin-clavulanate 7:1', '228 mg/5 ml · 457 mg/5 ml', T('45 mg/kg/hari (amoxicillin) dibahagi BD (maks 1 g/dos)', '45 mg/kg/day (amoxicillin) divided BD (max 1 g/dose)'), '<b>' + Math.round(aug) + ' mg</b> = ' + ml(aug, 40) + ' (228/5) · ' + ml(aug, 80) + ' (457/5) BD'),
            dose('Syr Erythromycin', '200 mg/5 ml', T('20 mg/kg/dos BD (maks 800 mg/dos)', '20 mg/kg/dose BD (max 800 mg/dose)'), '<b>' + Math.round(ery) + ' mg</b> = ' + ml(ery, 40) + ' BD'),
            dose('Syr Cloxacillin', '125 mg/5 ml', T('12.5 mg/kg/dos QID — selulitis maks 500 mg/dos; impetigo maks 250 mg/dos', '12.5 mg/kg/dose QID — cellulitis max 500 mg/dose; impetigo max 250 mg/dose'), '<b>' + Math.round(clxC) + ' mg</b> = ' + ml(clxC, 25) + ' QID' + (clxI < clxC ? ' · ' + esc(L(T('impetigo', 'impetigo'))) + ' ' + Math.round(clxI) + ' mg = ' + ml(clxI, 25) : ''))
          ]) +
          group(T('Steroid & lain-lain', 'Steroids & others'), 'syringe', [
            dose('Syr Prednisolone (asma akut)', '5 mg/5 ml', T('1–2 mg/kg OD × 3–5 hari. Maks GINA: <2 th 20 mg; 2–5 th 30 mg; 6–11 th 40 mg (KK Buloh Kasap: maks 60 mg)', '1–2 mg/kg OD × 3–5 days. GINA max: <2 y 20 mg; 2–5 y 30 mg; 6–11 y 40 mg (KK Buloh Kasap: max 60 mg)'), '<b>' + Math.round(pred) + ' mg</b> = ' + ml(pred, 1) + ' OD (1 mg/kg, maks ' + pmax + ' mg)'),
            dose('IV Hydrocortisone', '', T('4 mg/kg STAT (maks 100 mg/dos — BNFc; KK Buloh Kasap: maks 200 mg)', '4 mg/kg STAT (max 100 mg/dose — BNFc; KK Buloh Kasap: max 200 mg)'), '<b>' + Math.round(hc) + ' mg</b>'),
            dose('Syr Lactulose', '', T('0.5 ml/kg/dos BD (maks 15 ml/dos)', '0.5 ml/kg/dose BD (max 15 ml/dose)'), '<b>' + f1(lac) + ' ml</b> BD')
          ]) +
          group(T('Cecair IV penyelenggaraan (Holliday-Segar)', 'Maintenance IV fluids (Holliday-Segar)'), 'water', [
            dose(L(T('Kadar sejam (4-2-1)', 'Hourly rate (4-2-1)')), '', T('4 ml/kg (10 kg pertama) + 2 ml/kg (10 kg kedua) + 1 ml/kg (selebihnya)', '4 ml/kg (first 10 kg) + 2 ml/kg (next 10 kg) + 1 ml/kg (rest)'), '<b>' + f1(fl.hr) + ' ml/jam</b>'),
            dose(L(T('Jumlah sehari (100-50-20)', 'Daily total (100-50-20)')), '', T('100 ml/kg + 50 ml/kg + 20 ml/kg', '100 ml/kg + 50 ml/kg + 20 ml/kg'), '<b>' + Math.round(fl.day) + ' ml/hari</b>')
          ]) +
          group(T('Kecemasan & resusitasi', 'Emergency & resuscitation'), 'siren', [
            dose('IV/IO Adrenaline 1:10,000', '0.1 mg/ml', T('0.01 mg/kg = 0.1 ml/kg (maks 1 mg = 10 ml)', '0.01 mg/kg = 0.1 ml/kg (max 1 mg = 10 ml)'), '<b>' + f1(Math.min(0.1 * w, 10)) + ' ml</b> (' + (Math.min(0.01 * w, 1)).toFixed(2) + ' mg)'),
            dose(L(T('Bolus cecair NS 0.9%', 'Fluid bolus NS 0.9%')), '', T('10–20 ml/kg (APLS: 10 ml/kg, nilai semula selepas setiap bolus)', '10–20 ml/kg (APLS: 10 ml/kg, reassess after each bolus)'), '<b>' + Math.round(Math.min(10 * w, 500)) + '–' + Math.round(Math.min(20 * w, 1000)) + ' ml</b>'),
            dose('IV Amiodarone', '', T('5 mg/kg untuk VF/VT tanpa nadi (maks 300 mg)', '5 mg/kg for VF/pulseless VT (max 300 mg)'), '<b>' + Math.round(Math.min(5 * w, 300)) + ' mg</b>'),
            dose('IV Dextrose 10%', '', T('2 ml/kg untuk hipoglisemia (APLS); sesetengah protokol hingga 5 ml/kg', '2 ml/kg for hypoglycaemia (APLS); some protocols up to 5 ml/kg'), '<b>' + Math.round(2 * w) + ' ml</b> (2 ml/kg) · ' + Math.round(Math.min(5 * w, 250)) + ' ml (5 ml/kg)'),
            dose(L(T('Defibrilasi', 'Defibrillation')), '', T('4 J/kg (APLS/ERC). AHA: 2 J/kg pertama, 4 J/kg seterusnya. Maks dos dewasa.', '4 J/kg (APLS/ERC). AHA: 2 J/kg first, then 4 J/kg. Max adult dose.'), '<b>' + Math.round(Math.min(4 * w, 200)) + ' J</b> · ' + esc(L(T('pertama (AHA)', 'first (AHA)'))) + ' ' + Math.round(Math.min(2 * w, 200)) + ' J'),
            dose(L(T('Kardioversi segerak', 'Synchronised cardioversion')), '', T('1 J/kg, kemudian 2 J/kg', '1 J/kg, then 2 J/kg'), '<b>' + Math.round(Math.min(w, 100)) + ' J</b> → ' + Math.round(Math.min(2 * w, 200)) + ' J'),
            dose(L(T('Tiub endotrakea', 'Endotracheal tube')), '', T('Tanpa cuff: umur/4 + 4; dengan cuff: umur/4 + 3.5; kedalaman oral: umur/2 + 12 cm (≥1 tahun)', 'Uncuffed: age/4 + 4; cuffed: age/4 + 3.5; oral depth: age/2 + 12 cm (≥1 year)'),
              et ? '<b>ID ' + et.uncuffed.toFixed(1) + '</b> ' + esc(L(T('tanpa cuff', 'uncuffed'))) + ' · ' + et.cuffed.toFixed(1) + ' ' + esc(L(T('dengan cuff', 'cuffed'))) + ' · ' + esc(L(T('kedalaman', 'depth'))) + ' ' + f1(et.depth) + ' cm'
                : esc(L(T('Bawah 1 tahun: rujuk carta neonatal/bayi (kedalaman neonat ≈ berat kg + 6 cm).', 'Under 1 year: use the neonatal/infant chart (neonatal depth ≈ weight kg + 6 cm).'))))
          ]);
      }
      H.bind(root, st, update); update();
    } };
  });

  /* =========================================================
     2. DOS UBAT TB
     ========================================================= */
  function tbRow(name, perKg, lo, hi, max, w) {
    var t = Math.min(perKg * w, max);
    return dose(name, '', T(perKg + ' mg/kg (' + lo + '–' + hi + ' mg/kg), maks ' + max + ' mg', perKg + ' mg/kg (' + lo + '–' + hi + ' mg/kg), max ' + max + ' mg'),
      '<b>' + Math.round(t) + ' mg</b> <small>(' + Math.round(Math.min(lo * w, max)) + '–' + Math.round(Math.min(hi * w, max)) + ' mg)</small>');
  }
  S.kalk.add({ id: 'tb-dos', icon: 'lungs', tone: 'orange', spot: 'lungs', status: 'draft', aud: HCW,
    title: T('Dos Ubat TB', 'TB Drug Doses'), desc: T('HRZE ikut berat, dewasa & kanak-kanak', 'Weight-based HRZE, adults & children'),
    sub: T('Dos harian isoniazid, rifampicin, pyrazinamide dan ethambutol serta bilangan tablet FDC mengikut berat.', 'Daily isoniazid, rifampicin, pyrazinamide and ethambutol doses and FDC tablet counts by weight.'),
    terms: ['tb dose', 'dos tb', 'ubat tb', 'hrze', 'akurit', 'fdc', 'isoniazid', 'rifampicin', 'pyrazinamide', 'ethambutol', 'anti-tb', 'tuberculosis treatment'],
    refs: ['cpg-tb-2021', 'who-tb-dosing', 'kkbk-tb'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      H.seg('pop', L(T('Pesakit', 'Patient')), [['a', T('Dewasa', 'Adult')], ['c', T('Kanak-kanak (<25 kg)', 'Child (<25 kg)')]], 'a') +
      H.stepper('k-w', L(T('Berat', 'Weight')), 55, 2, 150, 0.5, 'kg') +
      '<div id="k-out"></div></div></section>' +
      H.notice('yellow', 'info', H.p(T('Fasa intensif 2 bulan HRZE, diikuti fasa sambungan 4 bulan HR bagi kebanyakan TB paru sensitif ubat. Tambah pyridoxine. Pantau LFT dan penglihatan (ethambutol). Rujuk CPG Management of Tuberculosis (Edisi ke-4) untuk keadaan khas.', 'Intensive phase 2 months HRZE, then 4 months HR continuation for most drug-sensitive pulmonary TB. Add pyridoxine. Monitor LFTs and vision (ethambutol). See the CPG Management of Tuberculosis (4th Ed) for special situations.')));
    return { html: html, after: function (root) {
      var st = { pop: 'a' };
      function update() {
        var out = root.querySelector('#k-out'), w = H.read(root, 'k-w');
        if (w == null) { out.innerHTML = ''; return; }
        var adult = st.pop === 'a', items;
        if (adult) {
          var n = K.tbFdcAdult(w);
          items = [tbRow('Isoniazid (H)', 5, 4, 6, 300, w), tbRow('Rifampicin (R)', 10, 8, 12, 600, w), tbRow('Pyrazinamide (Z)', 25, 20, 30, 2000, w), tbRow('Ethambutol (E)', 15, 15, 20, 1600, w),
            dose('Pyridoxine (B6)', '', T('Tambahan harian', 'Daily add-on'), '<b>10–20 mg</b>'),
            dose('FDC 4 ubat (HRZE 75/150/400/275)', '', T('30–37 kg: 2 · 38–54 kg: 3 · 55–70 kg: 4 · >70 kg: 5 tablet', '30–37 kg: 2 · 38–54 kg: 3 · 55–70 kg: 4 · >70 kg: 5 tablets'), n ? '<b>' + n + ' ' + esc(L(T('tablet sehari', 'tablets daily'))) + '</b>' : '<b>—</b> ' + esc(L(T('bawah 30 kg: guna dos ubat berasingan', 'under 30 kg: use separate drugs'))))];
        } else {
          var c = K.tbFdcChild(w);
          items = [tbRow('Isoniazid (H)', 10, 7, 15, 300, w), tbRow('Rifampicin (R)', 15, 10, 20, 600, w), tbRow('Pyrazinamide (Z)', 35, 30, 40, 2000, w), tbRow('Ethambutol (E)', 20, 15, 25, 1000, w),
            dose('Pyridoxine (B6)', '', T('Tambahan harian', 'Daily add-on'), '<b>5–10 mg</b>'),
            dose('FDC kanak-kanak (RHZ 75/50/150, boleh larut)', '', T('4–7.9 kg: 1 · 8–11.9 kg: 2 · 12–15.9 kg: 3 · 16–24.9 kg: 4 tablet', '4–7.9 kg: 1 · 8–11.9 kg: 2 · 12–15.9 kg: 3 · 16–24.9 kg: 4 tablets'),
              c > 0 ? '<b>' + c + ' ' + esc(L(T('tablet sehari', 'tablets daily'))) + '</b>' : c === 0 ? '<b>' + esc(L(T('Rujuk pakar', 'Refer to specialist'))) + '</b> (<4 kg)' : '<b>' + esc(L(T('Guna dos dewasa', 'Use adult dosing'))) + '</b> (≥25 kg)')];
        }
        out.innerHTML = '<ul class="k-doses">' + items.join('') + '</ul>';
      }
      H.bind(root, st, update); update();
    } };
  });

  /* =========================================================
     3. DEFISIT BESI IV (Ganzoni)
     ========================================================= */
  S.kalk.add({ id: 'besi', icon: 'drop', tone: 'red', spot: 'drop', status: 'draft', aud: HCW,
    title: T('Dos Besi IV (Ganzoni)', 'IV Iron Dose (Ganzoni)'), desc: T('Cosmofer & Venofer', 'Cosmofer & Venofer'),
    sub: T('Kira jumlah defisit besi dan bilangan ampul/vial besi intravena.', 'Calculate total iron deficit and the number of IV iron ampoules/vials.'),
    terms: ['besi iv', 'iron iv', 'ganzoni', 'cosmofer', 'venofer', 'iron dextran', 'iron sucrose', 'iron deficit', 'anemia hamil', 'anaemia pregnancy'],
    refs: ['ganzoni-1970', 'kkbk-anemia'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      H.stepper('k-w', L(T('Berat (ibu hamil: berat sebelum hamil)', 'Weight (pregnancy: pre-pregnancy weight)')), 55, 20, 150, 0.5, 'kg') +
      H.stepper('k-hb', L(T('Hb semasa', 'Current Hb')), 8.5, 3, 15, 0.1, 'g/dL') +
      H.stepper('k-th', L(T('Hb sasaran', 'Target Hb')), 11, 8, 15, 0.1, 'g/dL', L(T('Ikut protokol tempatan (contoh 11–12 g/dL dalam kehamilan).', 'Follow local protocol (e.g. 11–12 g/dL in pregnancy).'))) +
      '<div id="k-out" role="status" aria-live="polite"></div></div></section>' +
      H.notice('yellow', 'info', H.p(T('Defisit besi = berat × (Hb sasaran − Hb semasa) × 2.4 + simpanan besi (500 mg jika berat > 35 kg; 15 mg/kg jika ≤ 35 kg). Ikut protokol pemberian, dos ujian dan pemantauan tempatan (borang RK35/RK19 PKD Segamat).', 'Iron deficit = weight × (target Hb − current Hb) × 2.4 + iron stores (500 mg if weight > 35 kg; 15 mg/kg if ≤ 35 kg). Follow local administration, test-dose and monitoring protocol (PKD Segamat RK35/RK19 forms).')));
    return { html: html, after: function (root) {
      function update() {
        var out = root.querySelector('#k-out'), w = H.read(root, 'k-w'), hb = H.read(root, 'k-hb'), th = H.read(root, 'k-th');
        if (w == null || hb == null || th == null) { out.innerHTML = ''; return; }
        if (hb >= th) { out.innerHTML = H.notice('teal', 'check', H.p(T('Hb semasa sudah mencapai sasaran.', 'Current Hb is already at target.'))); return; }
        var d = K.ganzoni(w, hb, th), d100 = Math.ceil(d / 100) * 100, per = Math.min(7 * w, 500);
        out.innerHTML = H.result('watch', '<b class="k-big">' + Math.round(d) + ' mg</b><span class="k-lab">' + esc(L(T('Jumlah defisit besi', 'Total iron deficit'))) + '</span>',
          '<dl class="k-dl"><div><dt>' + esc(L(T('Dibundarkan (100 mg)', 'Rounded (100 mg)'))) + '</dt><dd>' + d100 + ' mg</dd></div>' +
          '<div><dt>Cosmofer (100 mg/2 ml)</dt><dd>' + (d100 / 100) + ' ' + esc(L(T('ampul', 'ampoules'))) + '</dd></div>' +
          '<div><dt>Venofer (100 mg/5 ml)</dt><dd>' + (d100 / 100) + ' ' + esc(L(T('vial', 'vials'))) + '</dd></div>' +
          '<div><dt>' + esc(L(T('Venofer maks satu sesi (7 mg/kg)', 'Venofer max per session (7 mg/kg)'))) + '</dt><dd>' + Math.round(per) + ' mg</dd></div></dl>');
      }
      H.bind(root, {}, update); update();
    } };
  });

  /* =========================================================
     4. DENGGI DEWASA — CECAIR & SYOK
     ========================================================= */
  S.kalk.add({ id: 'denggi-klinikal', icon: 'mosquito', tone: 'red', spot: 'thermo', status: 'draft', aud: HCW,
    title: T('Denggi Dewasa: Cecair & Syok', 'Adult Dengue: Fluids & Shock'), desc: T('Berat laras, kadar cecair, tekanan nadi', 'Adjusted weight, fluid rate, pulse pressure'),
    sub: T('Kira isipadu cecair mengikut berat (berat laras jika obes) dan nilai tanda syok bagi pesakit denggi dewasa.', 'Calculate fluid volumes by weight (adjusted weight if obese) and assess signs of shock in adult dengue.'),
    terms: ['denggi klinikal', 'dengue fluid', 'cecair denggi', 'shock index', 'indeks syok', 'pulse pressure', 'tekanan nadi', 'adjusted body weight', 'ideal body weight'],
    refs: ['cpg-dengue-2015', 'kkbk-dengue'] }, function () {
    var html = '<section class="card k-card"><h2>' + icon('water') + esc(L(T('Kiraan cecair', 'Fluid calculation'))) + '</h2><div class="explorer">' +
      H.seg('sex', L(T('Jantina', 'Sex')), H.SEX, 'm') +
      H.stepper('k-w', L(T('Berat', 'Weight')), 70, 30, 200, 0.5, 'kg') + H.stepper('k-h', L(T('Tinggi', 'Height')), 165, 130, 210, 1, 'cm') +
      H.stepper('k-rate', L(T('Kadar', 'Rate')), 3, 1, 20, 0.5, 'ml/kg/jam') + H.stepper('k-hrs', L(T('Tempoh', 'Duration')), 4, 1, 24, 1, L(T('jam', 'hours'))) +
      '<div id="k-fout" role="status" aria-live="polite"></div></div></section>' +
      '<section class="card k-card"><h2>' + icon('pulse') + esc(L(T('Penilaian syok', 'Shock assessment'))) + '</h2><div class="explorer">' +
      H.stepper('k-sbp', L(T('Sistolik', 'Systolic')), 110, 40, 250, 1, 'mmHg') + H.stepper('k-dbp', L(T('Diastolik', 'Diastolic')), 80, 20, 150, 1, 'mmHg') + H.stepper('k-hr', L(T('Kadar nadi', 'Heart rate')), 90, 30, 220, 1, '/min') +
      '<div id="k-sout" role="status" aria-live="polite"></div></div></section>' +
      H.card(T('Hematokrit rujukan (median penduduk Malaysia)', 'Reference haematocrit (Malaysian median)'), 'flask', H.ul(T(['Lelaki ≤ 60 tahun: 46%', 'Lelaki > 60 tahun: 42%', 'Wanita (semua umur): 40%', 'HCT meningkat bersama penurunan platelet yang cepat ialah tanda amaran.'], ['Men ≤ 60 years: 46%', 'Men > 60 years: 42%', 'Women (all ages): 40%', 'Rising HCT with a rapid fall in platelets is a warning sign.'])));
    return { html: html, after: function (root) {
      var st = { sex: 'm' };
      function update() {
        var fo = root.querySelector('#k-fout'), so = root.querySelector('#k-sout');
        var w = H.read(root, 'k-w'), h = H.read(root, 'k-h'), rate = H.read(root, 'k-rate'), hrs = H.read(root, 'k-hrs');
        if (w != null && h != null && rate != null && hrs != null) {
          var dw = K.dengueWeight(st.sex, w, h);
          fo.innerHTML = H.result(dw.adj ? 'watch' : 'ok', '<b class="k-big">' + Math.round(dw.w * rate) + ' ml/jam</b><span class="k-lab">' + esc(L(T('Jumlah ', 'Total '))) + Math.round(dw.w * rate * hrs) + ' ml / ' + hrs + ' ' + esc(L(T('jam', 'h'))) + '</span>',
            '<p>BMI ' + H.fmt(dw.bmi, 1) + ' · ' + esc(L(dw.adj ? T('BMI ≥ 27.5: berat laras digunakan', 'BMI ≥ 27.5: adjusted body weight used') : T('Berat sebenar digunakan', 'Actual body weight used'))) + ': <strong>' + H.fmt(dw.w, 1) + ' kg</strong></p>' +
            (dw.adj ? '<p class="small muted">' + esc(L(T('Berat ideal (Devine) + 0.4 × (berat sebenar − berat ideal).', 'Ideal weight (Devine) + 0.4 × (actual − ideal weight).'))) + '</p>' : ''));
        } else fo.innerHTML = '';
        var sbp = H.read(root, 'k-sbp'), dbp = H.read(root, 'k-dbp'), hr = H.read(root, 'k-hr');
        if (sbp == null || dbp == null || hr == null) { so.innerHTML = ''; return; }
        var pp = sbp - dbp, si = hr / sbp, lv, lab;
        if (pp <= 20 || si >= 1 || sbp < 90) { lv = 'urgent'; lab = T('Kemungkinan syok — rawat segera ikut CPG', 'Possible shock — treat urgently per CPG'); }
        else if (pp < 30 || hr > 100) { lv = 'see'; lab = T('Kemungkinan syok terkompensasi', 'Possible compensated shock'); }
        else { lv = 'ok'; lab = T('Tiada tanda syok pada bacaan ini', 'No sign of shock on these readings'); }
        so.innerHTML = H.result(lv, '<b class="k-big">PP ' + pp + '</b> <span class="k-unit">mmHg · SI ' + si.toFixed(2) + '</span><span class="k-lab">' + esc(L(lab)) + '</span>',
          '<p class="small muted">' + esc(L(T('Tekanan nadi ≤ 20 mmHg (sempit), indeks syok (nadi ÷ sistolik) ≥ 1.0 atau hipotensi menunjukkan syok. Takikardia dengan tekanan nadi 20–30 mmHg boleh menunjukkan syok terkompensasi.', 'Pulse pressure ≤ 20 mmHg (narrow), shock index (HR ÷ SBP) ≥ 1.0 or hypotension indicate shock. Tachycardia with pulse pressure 20–30 mmHg may indicate compensated shock.'))) + '</p>');
      }
      H.bind(root, st, update); update();
    } };
  });

  /* =========================================================
     5. HATI — FIB-4, APRI, R-FACTOR
     ========================================================= */
  S.kalk.add({ id: 'hati', icon: 'flask', tone: 'yellow', spot: 'flask', status: 'source', aud: HCW,
    title: T('Penilaian Hati', 'Liver Assessment'), desc: T('FIB-4, APRI & R-factor', 'FIB-4, APRI & R-factor'),
    sub: T('Anggarkan risiko fibrosis hati (FIB-4, APRI) dan corak kecederaan hati (R-factor).', 'Estimate liver fibrosis risk (FIB-4, APRI) and pattern of liver injury (R-factor).'),
    terms: ['fib-4', 'fib4', 'apri', 'r factor', 'r-factor', 'hati', 'liver', 'fibrosis', 'cirrhosis', 'sirosis', 'masld', 'nafld', 'hepatitis', 'dili'],
    refs: ['fib4-sterling', 'aasld-masld-2023', 'who-hcv-2014', 'dili-acg'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      H.seg('ctx', L(T('Konteks', 'Context')), [['m', T('MASLD / NAFLD', 'MASLD / NAFLD')], ['v', T('Hepatitis B/C, HIV', 'Hepatitis B/C, HIV')]], 'm') +
      H.stepper('k-age', L(T('Umur', 'Age')), 50, 18, 100, 1, L(T('tahun', 'years'))) +
      H.stepper('k-ast', 'AST', 40, 1, 5000, 1, 'U/L') + H.stepper('k-astu', L(T('Had atas normal AST', 'AST upper limit of normal')), 40, 10, 100, 1, 'U/L') +
      H.stepper('k-alt', 'ALT', 40, 1, 5000, 1, 'U/L') + H.stepper('k-altu', L(T('Had atas normal ALT', 'ALT upper limit of normal')), 40, 10, 100, 1, 'U/L') +
      H.stepper('k-plt', L(T('Platelet', 'Platelets')), 250, 5, 1000, 1, '×10⁹/L') +
      H.stepper('k-alp', 'ALP', 100, 10, 3000, 1, 'U/L') + H.stepper('k-alpu', L(T('Had atas normal ALP', 'ALP upper limit of normal')), 120, 50, 200, 1, 'U/L') +
      '<div id="k-out" role="status" aria-live="polite"></div></div></section>';
    return { html: html, after: function (root) {
      var st = { ctx: 'm' };
      function update() {
        var out = root.querySelector('#k-out'), v = {};
        ['age', 'ast', 'astu', 'alt', 'altu', 'plt', 'alp', 'alpu'].forEach(function (k) { v[k] = H.read(root, 'k-' + k); });
        if (Object.keys(v).some(function (k) { return v[k] == null; })) { out.innerHTML = ''; return; }
        var f = K.fib4(v.age, v.ast, v.alt, v.plt), a = K.apri(v.ast, v.astu, v.plt), r = K.rFactor(v.alt, v.altu, v.alp, v.alpu);
        var fi, fb;
        if (st.ctx === 'm') {
          var lo = v.age >= 65 ? 2.0 : 1.3;
          fi = f < lo ? 0 : f <= 2.67 ? 1 : 2;
          fb = [band('ok', T('Risiko rendah fibrosis lanjut', 'Low risk of advanced fibrosis'), '< ' + lo.toFixed(2)), band('watch', T('Tidak pasti — pertimbang elastografi', 'Indeterminate — consider elastography'), lo.toFixed(2) + '–2.67'), band('see', T('Risiko tinggi — rujuk', 'High risk — refer'), '> 2.67')];
        } else {
          fi = f < 1.45 ? 0 : f <= 3.25 ? 1 : 2;
          fb = [band('ok', T('Fibrosis lanjut tidak mungkin', 'Advanced fibrosis unlikely'), '< 1.45'), band('watch', T('Tidak pasti', 'Indeterminate'), '1.45–3.25'), band('see', T('Fibrosis lanjut mungkin', 'Advanced fibrosis likely'), '> 3.25')];
        }
        var ai = a < 1 ? 0 : a < 2 ? 1 : 2;
        var ab = [band('ok', T('Sirosis tidak mungkin', 'Cirrhosis unlikely'), '< 1.0'), band('watch', T('Tidak pasti', 'Indeterminate'), '1.0–2.0'), band('see', T('Sirosis mungkin', 'Cirrhosis likely'), '≥ 2.0')];
        var ri = r >= 5 ? 0 : r > 2 ? 1 : 2;
        var rl = [T('Hepatoselular', 'Hepatocellular'), T('Bercampur', 'Mixed'), T('Kolestatik', 'Cholestatic')];
        out.innerHTML = H.bandList(fb, fi, 'FIB-4') + H.result(fb[fi].level, 'FIB-4 <b class="k-big">' + f.toFixed(2) + '</b><span class="k-lab">' + esc(L(fb[fi].label)) + '</span>', v.age < 35 ? H.p(T('FIB-4 kurang tepat bawah umur 35 tahun.', 'FIB-4 is less accurate under age 35.')) : '') +
          H.bandList(ab, ai, 'APRI (WHO)') + H.result(ab[ai].level, 'APRI <b class="k-big">' + a.toFixed(2) + '</b><span class="k-lab">' + esc(L(ab[ai].label)) + '</span>', '<p class="small muted">' + esc(L(T('Fibrosis ketara (≥F2): APRI < 0.5 tidak mungkin, > 1.5 mungkin.', 'Significant fibrosis (≥F2): APRI < 0.5 unlikely, > 1.5 likely.'))) + '</p>') +
          H.result('watch', 'R <b class="k-big">' + r.toFixed(1) + '</b><span class="k-lab">' + esc(L(rl[ri])) + '</span>', '<p class="small muted">R = (ALT/ULN) ÷ (ALP/ULN): ≥ 5 ' + esc(L(rl[0]).toLowerCase()) + '; 2–5 ' + esc(L(rl[1]).toLowerCase()) + '; ≤ 2 ' + esc(L(rl[2]).toLowerCase()) + '.</p>');
      }
      H.bind(root, st, update); update();
    } };
  });

  /* =========================================================
     6. AF — CHA2DS2-VASc & HAS-BLED
     ========================================================= */
  var CHA_BANDS = [band('ok', T('Rendah', 'Low'), 'L 0 · P 1'), band('watch', T('Pertimbang antikoagulan', 'Consider anticoagulation'), 'L 1 · P 2'), band('see', T('Antikoagulan disyorkan', 'Anticoagulation recommended'), 'L ≥2 · P ≥3')];
  S.kalk.add({ id: 'af', icon: 'heart', tone: 'red', spot: 'heart', status: 'source', aud: HCW,
    title: T('Fibrilasi Atrium (AF)', 'Atrial Fibrillation (AF)'), desc: T('CHA₂DS₂-VASc & HAS-BLED', 'CHA₂DS₂-VASc & HAS-BLED'),
    sub: T('Risiko strok (CHA₂DS₂-VASc) dan risiko pendarahan (HAS-BLED) bagi AF bukan valvular.', 'Stroke risk (CHA₂DS₂-VASc) and bleeding risk (HAS-BLED) in non-valvular AF.'),
    terms: ['af', 'atrial fibrillation', 'fibrilasi atrium', 'cha2ds2-vasc', 'chads', 'has-bled', 'hasbled', 'antikoagulan', 'anticoagulation', 'warfarin', 'doac'],
    refs: ['esc-af-2020', 'esc-af-2024', 'hasbled-2010'] }, scoreTool([{
      key: 'cha', label: T('CHA₂DS₂-VASc', 'CHA₂DS₂-VASc'), max: 9, showPts: true,
      items: [
        { id: 'c', q: T('Gagal jantung kongestif / disfungsi LV', 'Congestive heart failure / LV dysfunction'), opts: YNp(1) },
        { id: 'h', q: T('Hipertensi', 'Hypertension'), opts: YNp(1) },
        { id: 'a', q: T('Umur', 'Age'), opts: [[0, T('< 65 tahun', '< 65 years')], [1, T('65–74 tahun', '65–74 years')], [2, T('≥ 75 tahun', '≥ 75 years')]] },
        { id: 'd', q: T('Diabetes melitus', 'Diabetes mellitus'), opts: YNp(1) },
        { id: 's', q: T('Strok / TIA / tromboembolisme', 'Stroke / TIA / thromboembolism'), opts: YNp(2) },
        { id: 'v', q: T('Penyakit vaskular (MI, PAD, plak aorta)', 'Vascular disease (MI, PAD, aortic plaque)'), opts: YNp(1) },
        { id: 'x', q: T('Jantina', 'Sex'), opts: [[0, T('Lelaki', 'Male')], [1, T('Perempuan', 'Female')]] }
      ],
      interpret: function (t, a) {
        var fem = a.x === 1, nf = fem ? t - 1 : t;
        var i = nf <= 0 ? 0 : nf === 1 ? 1 : 2;
        return { level: CHA_BANDS[i].level, label: CHA_BANDS[i].label, bands: CHA_BANDS, active: i, bandsTitle: 'ESC 2020',
          body: '<p class="small muted">' + esc(L(T('ESC 2024 menggunakan CHA₂DS₂-VA (tanpa jantina): antikoagulan disyorkan pada skor ≥ 2 dan dipertimbangkan pada skor 1. Skor tanpa jantina: ', 'ESC 2024 uses CHA₂DS₂-VA (no sex criterion): anticoagulation recommended at ≥ 2 and considered at 1. Score without sex: '))) + nf + '.</p>' };
      }
    }, {
      key: 'hb', label: T('HAS-BLED', 'HAS-BLED'), max: 9, showPts: true,
      items: [
        { id: 'h', q: T('Hipertensi tidak terkawal (sistolik > 160 mmHg)', 'Uncontrolled hypertension (SBP > 160 mmHg)'), opts: YNp(1) },
        { id: 'r', q: T('Fungsi buah pinggang abnormal (dialisis, pemindahan, kreatinin > 200 µmol/L)', 'Abnormal renal function (dialysis, transplant, creatinine > 200 µmol/L)'), opts: YNp(1) },
        { id: 'l', q: T('Fungsi hati abnormal (sirosis, atau bilirubin > 2× ULN dengan AST/ALT/ALP > 3× ULN)', 'Abnormal liver function (cirrhosis, or bilirubin > 2× ULN with AST/ALT/ALP > 3× ULN)'), opts: YNp(1) },
        { id: 's', q: T('Sejarah strok', 'Prior stroke'), opts: YNp(1) },
        { id: 'b', q: T('Sejarah atau kecenderungan pendarahan (contoh anemia)', 'Bleeding history or predisposition (e.g. anaemia)'), opts: YNp(1) },
        { id: 'i', q: T('INR labil (TTR < 60%)', 'Labile INR (TTR < 60%)'), opts: YNp(1) },
        { id: 'e', q: T('Warga emas (> 65 tahun)', 'Elderly (> 65 years)'), opts: YNp(1) },
        { id: 'd', q: T('Ubat yang meningkatkan pendarahan (antiplatelet, NSAID)', 'Drugs predisposing to bleeding (antiplatelets, NSAIDs)'), opts: YNp(1) },
        { id: 'k', q: T('Alkohol ≥ 8 unit seminggu', 'Alcohol ≥ 8 units a week'), opts: YNp(1) }
      ],
      interpret: function (t) {
        var hi = t >= 3;
        return { level: hi ? 'see' : 'ok', label: hi ? T('Risiko pendarahan tinggi', 'High bleeding risk') : T('Risiko pendarahan rendah–sederhana', 'Low–moderate bleeding risk'),
          body: H.p(T('Skor ≥ 3: tangani faktor yang boleh diubah dan pantau dengan rapi. Skor tinggi bukan alasan untuk tidak memberi antikoagulan.', 'Score ≥ 3: address modifiable factors and monitor closely. A high score alone is not a reason to withhold anticoagulation.')) };
      }
    }]));

  /* =========================================================
     7. APENDISITIS — Alvarado & RIPASA
     ========================================================= */
  var ALV = [band('ok', T('Tidak mungkin', 'Unlikely'), '0–4'), band('watch', T('Mungkin (samar)', 'Possible (equivocal)'), '5–6'), band('see', T('Berkemungkinan', 'Probable'), '7–8'), band('urgent', T('Sangat berkemungkinan', 'Very probable'), '9–10')];
  var RIP = [band('ok', T('Tidak mungkin', 'Unlikely'), '< 5'), band('watch', T('Kebarangkalian rendah — pantau', 'Low probability — observe'), '5–7'), band('see', T('Kebarangkalian tinggi — rujuk surgeri', 'High probability — surgical referral'), '7.5–11.5'), band('urgent', T('Pasti — surgeri', 'Definite — surgery'), '≥ 12')];
  S.kalk.add({ id: 'apendisitis', icon: 'medkit', tone: 'orange', spot: 'medkit', status: 'source', aud: HCW,
    title: T('Apendisitis', 'Appendicitis'), desc: T('Skor Alvarado & RIPASA', 'Alvarado & RIPASA scores'),
    sub: T('Stratifikasi risiko apendisitis akut. RIPASA dibangunkan untuk populasi Asia.', 'Risk stratification for acute appendicitis. RIPASA was developed for Asian populations.'),
    terms: ['apendisitis', 'appendicitis', 'alvarado', 'ripasa', 'mantrels', 'sakit perut kanan', 'rif pain'],
    refs: ['alvarado-1986', 'ripasa-2010'] }, scoreTool([{
      key: 'alv', label: T('Alvarado', 'Alvarado'), max: 10, showPts: true,
      items: [
        { id: 'm', q: T('Sakit berpindah ke fosa iliak kanan', 'Migration of pain to the right iliac fossa'), opts: YNp(1) },
        { id: 'a', q: T('Anoreksia (atau keton dalam air kencing)', 'Anorexia (or ketonuria)'), opts: YNp(1) },
        { id: 'n', q: T('Loya atau muntah', 'Nausea or vomiting'), opts: YNp(1) },
        { id: 't', q: T('Kesakitan apabila ditekan di RIF/RLQ', 'Tenderness in the RIF/RLQ'), opts: YNp(2) },
        { id: 'r', q: T('Sakit lantunan (rebound)', 'Rebound tenderness'), opts: YNp(1) },
        { id: 'e', q: T('Suhu ≥ 37.3 °C', 'Temperature ≥ 37.3 °C'), opts: YNp(1) },
        { id: 'l', q: T('Leukositosis (WBC > 10 × 10⁹/L)', 'Leucocytosis (WBC > 10 × 10⁹/L)'), opts: YNp(2) },
        { id: 's', q: T('Anjakan ke kiri (neutrofil > 75%)', 'Shift to the left (neutrophils > 75%)'), opts: YNp(1) }
      ],
      interpret: function (t) { var i = t <= 4 ? 0 : t <= 6 ? 1 : t <= 8 ? 2 : 3; return { level: ALV[i].level, label: ALV[i].label, bands: ALV, active: i, bandsTitle: 'Alvarado' }; }
    }, {
      key: 'rip', label: T('RIPASA', 'RIPASA'), max: 16, showPts: true,
      items: [
        { id: 'g', q: T('Jantina', 'Sex'), opts: [[1, T('Lelaki', 'Male')], [0.5, T('Perempuan', 'Female')]] },
        { id: 'a', q: T('Umur', 'Age'), opts: [[1, T('< 40 tahun', '< 40 years')], [0.5, T('≥ 40 tahun', '≥ 40 years')]] },
        { id: 'p', q: T('Sakit fosa iliak kanan', 'Right iliac fossa pain'), opts: YNp(0.5) },
        { id: 'm', q: T('Sakit berpindah ke RIF', 'Migration of pain to RIF'), opts: YNp(0.5) },
        { id: 'an', q: T('Anoreksia', 'Anorexia'), opts: YNp(1) },
        { id: 'n', q: T('Loya dan muntah', 'Nausea and vomiting'), opts: YNp(1) },
        { id: 'd', q: T('Tempoh simptom', 'Duration of symptoms'), opts: [[1, T('< 48 jam', '< 48 hours')], [0.5, T('≥ 48 jam', '≥ 48 hours')]] },
        { id: 't', q: T('Kesakitan apabila ditekan di RIF', 'RIF tenderness'), opts: YNp(1) },
        { id: 'gu', q: T('Guarding', 'Guarding'), opts: YNp(2) },
        { id: 'r', q: T('Sakit lantunan (rebound)', 'Rebound tenderness'), opts: YNp(1) },
        { id: 'ro', q: T('Tanda Rovsing', "Rovsing's sign"), opts: YNp(2) },
        { id: 'f', q: T('Demam (> 37 °C hingga < 39 °C)', 'Fever (> 37 °C to < 39 °C)'), opts: YNp(1) },
        { id: 'w', q: T('WBC meningkat', 'Raised WBC'), opts: YNp(1) },
        { id: 'u', q: T('Urinalisis negatif', 'Negative urinalysis'), opts: YNp(1) },
        { id: 'fn', q: T('Warga asing', 'Foreign national'), opts: [[1, T('Ya', 'Yes')], [0, T('Tidak (warganegara)', 'No (citizen)')]] }
      ],
      interpret: function (t) { var i = t < 5 ? 0 : t <= 7 ? 1 : t < 12 ? 2 : 3; return { level: RIP[i].level, label: RIP[i].label, bands: RIP, active: i, bandsTitle: 'RIPASA', value: t.toFixed(1) }; }
    }]));

  /* =========================================================
     8. RIBUT TIROID — Burch-Wartofsky (BWPS)
     ========================================================= */
  var BW = [band('ok', T('Ribut tiroid tidak mungkin', 'Thyroid storm unlikely'), '< 25'), band('see', T('Ribut tiroid akan berlaku (impending)', 'Impending thyroid storm'), '25–44'), band('urgent', T('Sangat mencadangkan ribut tiroid', 'Highly suggestive of thyroid storm'), '≥ 45')];
  S.kalk.add({ id: 'tiroid', icon: 'thermo', tone: 'purple', spot: 'thermo', status: 'source', aud: HCW,
    title: T('Ribut Tiroid (BWPS)', 'Thyroid Storm (BWPS)'), desc: T('Skala Burch-Wartofsky', 'Burch-Wartofsky Point Scale'),
    sub: T('Menilai kemungkinan ribut tiroid pada pesakit tirotoksikosis.', 'Assess the likelihood of thyroid storm in thyrotoxicosis.'),
    terms: ['tiroid', 'thyroid', 'thyroid storm', 'ribut tiroid', 'bwps', 'burch-wartofsky', 'tirotoksikosis', 'thyrotoxicosis'],
    refs: ['bwps-1993'] }, scoreTool([{
      key: 'bw', label: T('BWPS', 'BWPS'), max: 140, showPts: true,
      items: [
        { id: 't', q: T('Suhu', 'Temperature'), opts: [[0, T('< 37.2 °C', '< 37.2 °C')], [5, T('37.2–37.7 °C', '37.2–37.7 °C')], [10, T('37.8–38.3 °C', '37.8–38.3 °C')], [15, T('38.4–38.8 °C', '38.4–38.8 °C')], [20, T('38.9–39.4 °C', '38.9–39.4 °C')], [25, T('39.5–39.9 °C', '39.5–39.9 °C')], [30, T('≥ 40.0 °C', '≥ 40.0 °C')]] },
        { id: 'c', q: T('Kesan sistem saraf pusat', 'Central nervous system effects'), opts: [[0, T('Tiada', 'Absent')], [10, T('Ringan (agitasi)', 'Mild (agitation)')], [20, T('Sederhana (delirium, psikosis, letargi melampau)', 'Moderate (delirium, psychosis, extreme lethargy)')], [30, T('Teruk (sawan, koma)', 'Severe (seizure, coma)')]] },
        { id: 'g', q: T('Disfungsi gastrousus-hati', 'Gastrointestinal-hepatic dysfunction'), opts: [[0, T('Tiada', 'Absent')], [10, T('Sederhana (cirit-birit, loya/muntah, sakit perut)', 'Moderate (diarrhoea, nausea/vomiting, abdominal pain)')], [20, T('Teruk (jaundis tanpa sebab jelas)', 'Severe (unexplained jaundice)')]] },
        { id: 'h', q: T('Kadar nadi', 'Heart rate'), opts: [[0, T('< 90 /min', '< 90 /min')], [5, T('90–109 /min', '90–109 /min')], [10, T('110–119 /min', '110–119 /min')], [15, T('120–129 /min', '120–129 /min')], [20, T('130–139 /min', '130–139 /min')], [25, T('≥ 140 /min', '≥ 140 /min')]] },
        { id: 'f', q: T('Kegagalan jantung', 'Heart failure'), opts: [[0, T('Tiada', 'Absent')], [5, T('Ringan (edema kaki)', 'Mild (pedal oedema)')], [10, T('Sederhana (krepitasi bibasal)', 'Moderate (bibasal crepitations)')], [15, T('Teruk (edema pulmonari)', 'Severe (pulmonary oedema)')]] },
        { id: 'a', q: T('Fibrilasi atrium', 'Atrial fibrillation'), opts: [[0, T('Tiada', 'Absent')], [10, T('Ada', 'Present')]] },
        { id: 'p', q: T('Peristiwa pencetus (jangkitan, pembedahan, trauma, henti ubat antitiroid)', 'Precipitating event (infection, surgery, trauma, stopping antithyroid drugs)'), opts: [[0, T('Tiada', 'Absent')], [10, T('Ada', 'Present')]] }
      ],
      interpret: function (t) { var i = t < 25 ? 0 : t < 45 ? 1 : 2; return { level: BW[i].level, label: BW[i].label, bands: BW, active: i, bandsTitle: 'BWPS' }; }
    }]));

  /* =========================================================
     9. COPD — GOLD
     ========================================================= */
  var MMRC = [
    T('Gred 0: sesak nafas hanya semasa senaman berat', 'Grade 0: breathless only with strenuous exercise'),
    T('Gred 1: sesak nafas apabila tergesa-gesa di tempat rata atau mendaki bukit kecil', 'Grade 1: short of breath when hurrying on the level or walking up a slight hill'),
    T('Gred 2: berjalan lebih perlahan daripada orang sebaya, atau perlu berhenti bernafas pada kadar sendiri', 'Grade 2: walks slower than people of the same age, or has to stop for breath at own pace'),
    T('Gred 3: berhenti bernafas selepas berjalan kira-kira 100 m atau beberapa minit', 'Grade 3: stops for breath after about 100 m or a few minutes'),
    T('Gred 4: terlalu sesak untuk keluar rumah, atau sesak semasa berpakaian', 'Grade 4: too breathless to leave the house, or breathless when dressing')
  ];
  S.kalk.add({ id: 'copd', icon: 'lungs', tone: 'teal', spot: 'lungs', status: 'source', aud: HCW,
    title: T('COPD (GOLD)', 'COPD (GOLD)'), desc: T('Gred GOLD & kumpulan A/B/E', 'GOLD grade & A/B/E group'),
    sub: T('Klasifikasi keterukan aliran udara dan kumpulan penilaian GOLD (A, B, E) untuk rawatan awal.', 'Airflow severity and GOLD assessment group (A, B, E) for initial treatment.'),
    terms: ['copd', 'gold', 'mmrc', 'cat score', 'emfisema', 'bronkitis kronik', 'fev1', 'spirometri', 'spirometry'],
    refs: ['gold-2027', 'gold-2026-changes', 'mmrc'] }, function () {
    var html = '<section class="card k-card"><div class="explorer">' +
      H.seg('ratio', L(T('FEV1/FVC selepas bronkodilator < 0.70?', 'Post-bronchodilator FEV1/FVC < 0.70?')), [['y', T('Ya', 'Yes')], ['n', T('Tidak', 'No')]], 'y') +
      H.stepper('k-fev', L(T('FEV1 selepas bronkodilator', 'Post-bronchodilator FEV1')), 60, 5, 150, 1, L(T('% jangkaan', '% predicted'))) +
      H.seg('exa', L(T('Eksaserbasi dalam 12 bulan lalu', 'Exacerbations in the past 12 months')), [['l', T('Tiada eksaserbasi sederhana/teruk', 'No moderate/severe exacerbation')], ['h', T('≥ 1 eksaserbasi sederhana atau teruk', '≥ 1 moderate or severe exacerbation')]], 'l', true) +
      '<div class="form-row"><label for="k-mmrc">' + esc(L(T('Skala sesak nafas mMRC', 'mMRC dyspnoea scale'))) + '</label><select class="input" id="k-mmrc">' + MMRC.map(function (m, i) { return '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + esc(L(m)) + '</option>'; }).join('') + '</select></div>' +
      '<label class="check"><input type="checkbox" id="k-caton"> <span>' + esc(L(T('Saya ada skor CAT', 'I have a CAT score'))) + '</span></label>' +
      '<div id="k-catrow" hidden>' + H.stepper('k-cat', L(T('Skor CAT', 'CAT score')), 10, 0, 40, 1, '/ 40') + '</div>' +
      '<div id="k-out" role="status" aria-live="polite"></div></div></section>';
    return { html: html, after: function (root) {
      var st = { ratio: 'y', exa: 'l' };
      function update() {
        var out = root.querySelector('#k-out'), catOn = root.querySelector('#k-caton').checked;
        root.querySelector('#k-catrow').hidden = !catOn;
        if (st.ratio !== 'y') { out.innerHTML = H.notice('yellow', 'info', H.p(T('FEV1/FVC selepas bronkodilator ≥ 0.70 — spirometri tidak mengesahkan COPD. Pertimbangkan diagnosis lain.', 'Post-bronchodilator FEV1/FVC ≥ 0.70 — spirometry does not confirm COPD. Consider other diagnoses.'))); return; }
        var fev = H.read(root, 'k-fev'), cat = catOn ? H.read(root, 'k-cat') : null, mm = +root.querySelector('#k-mmrc').value;
        if (fev == null || (catOn && cat == null)) { out.innerHTML = ''; return; }
        var gr = K.goldGrade(fev), grp = K.goldGroup(st.exa === 'h', mm, cat);
        var gl = [null, T('Ringan', 'Mild'), T('Sederhana', 'Moderate'), T('Teruk', 'Severe'), T('Sangat teruk', 'Very severe')];
        var tx = { A: T('LAMA (GOLD 2027; sebelum ini: mana-mana bronkodilator).', 'LAMA (GOLD 2027; previously: any bronchodilator).'), B: T('LABA + LAMA.', 'LABA + LAMA.'), E: T('LABA + LAMA; pertimbang LABA + LAMA + ICS jika eosinofil darah ≥ 300 sel/µL.', 'LABA + LAMA; consider LABA + LAMA + ICS if blood eosinophils ≥ 300 cells/µL.') };
        out.innerHTML = H.result(gr <= 2 ? 'watch' : 'see', 'GOLD <b class="k-big">' + gr + '</b><span class="k-lab">' + esc(L(gl[gr])) + ' · FEV1 ' + fev + '%</span>', '') +
          H.result(grp === 'A' ? 'ok' : grp === 'B' ? 'watch' : 'see', esc(L(T('Kumpulan', 'Group'))) + ' <b class="k-big">' + grp + '</b>', '<p><strong>' + esc(L(T('Rawatan awal (GOLD 2027): ', 'Initial treatment (GOLD 2027): '))) + '</strong>' + esc(L(tx[grp])) + '</p>' +
            '<p class="small muted">' + esc(L(T('A: tiada eksaserbasi, mMRC 0–1 dan CAT < 10. B: tiada eksaserbasi, mMRC ≥ 2 atau CAT ≥ 10. E: ≥ 1 eksaserbasi sederhana atau teruk dalam setahun (ambang GOLD 2026; sebelum ini ≥ 2 atau ≥ 1 kemasukan wad). Pemulihan pulmonari dan berhenti merokok penting untuk B dan E.', 'A: no exacerbation, mMRC 0–1 and CAT < 10. B: no exacerbation, mMRC ≥ 2 or CAT ≥ 10. E: ≥ 1 moderate or severe exacerbation in a year (GOLD 2026 threshold; previously ≥ 2 or ≥ 1 admission). Pulmonary rehabilitation and smoking cessation are essential for B and E.'))) + '</p>');
      }
      root.querySelector('#k-mmrc').addEventListener('change', update);
      H.bind(root, st, update); update();
    } };
  });

  /* =========================================================
     PAUTAN LUAR — alat KK Buloh Kasap yang tidak disalin
     ========================================================= */
  var KK = 'https://kkbulohkasap.com/';
  [
    [KK + 'NNJ2025.php', T('Kalkulator NNJ 2025 (≥ 35 minggu)', 'NNJ Calculator 2025 (≥ 35 weeks)'), T('Paras fototerapi & tukar darah — Paediatric Protocol edisi ke-5, dengan carta trend.', 'Phototherapy & exchange levels — Paediatric Protocol 5th ed, with trend chart.')],
    [KK + 'NNJPreterm.php', T('Kalkulator NNJ pramatang (< 35 minggu)', 'Preterm NNJ Calculator (< 35 weeks)'), T('Paras fototerapi bayi pramatang.', 'Phototherapy levels for preterm babies.')],
    [KK + 'NNJ2019.php', T('Kalkulator NNJ 2019', 'NNJ Calculator 2019'), T('Berdasarkan Paediatric Protocol edisi ke-4.', 'Based on Paediatric Protocol 4th ed.')],
    [KK + 'ThalaDecoder.php', T('Thalassemia Decoder', 'Thalassemia Decoder'), T('Tafsiran kod analisis Hb / DNA dan tindakan susulan.', 'Interpretation of Hb analysis / DNA codes and follow-up actions.')],
    [KK + 'DenverCalculator.php', T('Perkembangan Kanak-kanak (Denver II & M-CHAT)', 'Child Development (Denver II & M-CHAT)'), T('Pencapaian perkembangan ikut umur dan saringan autisme.', 'Developmental milestones by age and autism screening.')],
    [KK + 'NCDCalculator.php', T('NCD Calculator & QR algoritma', 'NCD Calculator & algorithm QR'), T('Algoritma rawatan T2DM & hipertensi, dos ubat dalam CKD.', 'T2DM & hypertension treatment algorithms, drug dosing in CKD.')],
    [KK + 'AsthmaCalculator.php', T('Penilaian eksaserbasi asma', 'Asthma exacerbation assessment'), T('Keterukan serangan akut dan PEFR jangkaan.', 'Acute attack severity and predicted PEFR.')]
  ].forEach(function (x) { S.kalk.addLink({ url: x[0], title: x[1], desc: x[2] }); });
})();
