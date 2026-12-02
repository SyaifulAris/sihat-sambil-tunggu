/* =========================================================
   Penerokaan bacaan hipotetikal & kalkulator BMI dewasa.
   Nilai TIDAK disimpan. Bukan diagnosis, bukan nasihat rawatan.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var esc = function (s) { return S.esc(s); };
  var L = function (o) { return S.L(o); };

  var LEVEL_TXT = {
    ok:     { bm: 'Dalam julat rujukan umum', en: 'Within the general reference range' },
    low:    { bm: 'Di bawah julat rujukan', en: 'Below the reference range' },
    watch:  { bm: 'Perlu perhatian', en: 'Needs attention' },
    see:    { bm: 'Bincang dengan doktor', en: 'Discuss with a doctor' },
    urgent: { bm: 'Maklumkan petugas kesihatan SEGERA', en: 'Inform a health worker IMMEDIATELY' }
  };
  var LEVEL_ICON = { ok: 'check', low: 'info', watch: 'info', see: 'clinic', urgent: 'siren' };

  function fmt(v, d) { return Number(v).toFixed(d || 0); }

  function bandBar(bands, activeIdx) {
    var list = bands.length > 4;
    var you = L({ bm: '◀ nilai ini', en: '◀ this value' });
    return '<div class="band-bar' + (list ? ' band-bar--list' : '') + '" role="presentation">' + bands.map(function (b, i) {
      var act = i === activeIdx;
      return '<div class="band lvl-' + b.level + (act ? ' is-active' : '') + '"><span class="band__label">' + esc(L(b.label)) + (list && act ? ' <b class="band__you">' + esc(you) + '</b>' : '') + '</span>' + (b.range ? '<small>' + esc(b.range) + '</small>' : '') + '</div>';
    }).join('') + '</div>';
  }

  function resultBox(band, valueText) {
    var lvl = band.level;
    var extra = lvl === 'urgent' ? '<p><strong>' + esc(S.safety('alertStaff')) + '</strong> ' + esc(S.safety('call999')) + '</p>' : '';
    return '<div class="explain-result lvl-' + lvl + '" role="status" aria-live="polite">' +
      '<h3 style="display:flex;gap:.4rem;align-items:center">' + S.icon(LEVEL_ICON[lvl] || 'info', 'width="24" height="24"') + esc(valueText) + ' — ' + esc(L(band.label)) + '</h3>' +
      '<p style="margin:.2rem 0"><strong>' + esc(L(LEVEL_TXT[lvl])) + '.</strong> ' + esc(L(band.note || '')) + '</p>' + extra +
      '<p class="small muted" style="margin:0">' + esc(S.safety('readingNote')) + '</p></div>';
  }

  function stepper(id, label, val, min, max, step, unit) {
    return '<div class="form-row"><label for="' + id + '">' + esc(label) + (unit ? ' (' + esc(unit) + ')' : '') + '</label>' +
      '<div class="stepper"><button type="button" data-step="-' + step + '" data-for="' + id + '" aria-label="Kurang">−</button>' +
      '<input type="number" inputmode="decimal" id="' + id + '" value="' + val + '" min="' + min + '" max="' + max + '" step="' + step + '">' +
      '<button type="button" data-step="' + step + '" data-for="' + id + '" aria-label="Tambah">+</button></div>' +
      '<input type="range" aria-hidden="true" tabindex="-1" data-range-for="' + id + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + val + '"></div>';
  }

  function bindSteppers(root, onChange) {
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-step]');
      if (!b) return;
      var inp = root.querySelector('#' + b.getAttribute('data-for'));
      var step = parseFloat(b.getAttribute('data-step'));
      var v = (parseFloat(inp.value) || 0) + step;
      v = Math.min(parseFloat(inp.max), Math.max(parseFloat(inp.min), v));
      var dec = (String(Math.abs(step)).split('.')[1] || '').length;
      inp.value = v.toFixed(dec);
      sync(inp); onChange();
    });
    root.addEventListener('input', function (e) {
      if (e.target.matches('[data-range-for]')) {
        var inp = root.querySelector('#' + e.target.getAttribute('data-range-for'));
        inp.value = e.target.value; onChange();
      } else if (e.target.matches('input[type="number"]')) { sync(e.target); onChange(); }
    });
    function sync(inp) { var r = root.querySelector('[data-range-for="' + inp.id + '"]'); if (r) r.value = inp.value; }
  }
  function num(root, id) {
    var el = root.querySelector('#' + id);
    var v = parseFloat(el.value);
    if (isNaN(v)) return null;
    return Math.min(parseFloat(el.max), Math.max(parseFloat(el.min), v));
  }

  S.calc = {};

  /* ---------- Penerokaan nilai tunggal (dengan mod pilihan) ---------- */
  S.calc.single = function (r, root) {
    var ex = r.explorer;
    var modeIdx = 0;
    function bands() { return ex.modes ? ex.modes[modeIdx].bands : ex.bands; }
    function cfg() { return ex.modes ? Object.assign({}, ex, ex.modes[modeIdx]) : ex; }
    function html() {
      var c = cfg();
      var modes = ex.modes ? '<div class="form-row"><span style="font-weight:800;display:block;margin-bottom:.3rem">' + esc(L(ex.modeLabel)) + '</span><div class="seg" role="group">' +
        ex.modes.map(function (m, i) { return '<button type="button" data-mode="' + i + '" aria-pressed="' + (i === modeIdx) + '">' + esc(L(m.label)) + '</button>'; }).join('') + '</div></div>' : '';
      return '<div class="explorer">' + modes + stepper('ex-val', L(ex.label), c.def, c.min, c.max, c.step, ex.unit) +
        '<div id="ex-bar"></div><div id="ex-out"></div></div>';
    }
    root.innerHTML = html();
    function update() {
      var c = cfg(); var v = num(root, 'ex-val');
      var bs = bands();
      if (v == null) { root.querySelector('#ex-out').innerHTML = ''; return; }
      var idx = bs.length - 1;
      for (var i = 0; i < bs.length; i++) { if (v < bs[i].lt) { idx = i; break; } }
      root.querySelector('#ex-bar').innerHTML = bandBar(bs, idx);
      root.querySelector('#ex-out').innerHTML = resultBox(bs[idx], fmt(v, c.decimals) + ' ' + ex.unit);
    }
    root.addEventListener('click', function (e) {
      var m = e.target.closest('[data-mode]');
      if (!m) return;
      modeIdx = +m.getAttribute('data-mode');
      root.innerHTML = html(); update();
    });
    bindSteppers(root, update);
    update();
  };

  /* ---------- Tekanan darah (sistolik & diastolik) ---------- */
  S.calc.bp = function (r, root) {
    var ex = r.explorer;
    root.innerHTML = '<div class="explorer">' +
      stepper('bp-sys', L({ bm: 'Sistolik (nombor atas)', en: 'Systolic (top number)' }), 125, 70, 240, 1, 'mmHg') +
      stepper('bp-dia', L({ bm: 'Diastolik (nombor bawah)', en: 'Diastolic (bottom number)' }), 82, 40, 140, 1, 'mmHg') +
      '<div id="ex-bar"></div><div id="ex-out"></div></div>';
    function cat(v, key) { for (var i = 0; i < ex.bands.length; i++) { if (v < ex.bands[i][key]) return i; } return ex.bands.length - 1; }
    function update() {
      var s = num(root, 'bp-sys'), d = num(root, 'bp-dia');
      if (s == null || d == null) return;
      var idx = Math.max(cat(s, 'sysLt'), cat(d, 'diaLt'));
      var band = ex.bands[idx];
      if (s < 90) band = ex.low;
      root.querySelector('#ex-bar').innerHTML = bandBar(ex.bands, s < 90 ? -1 : idx);
      var warn = s <= d ? '<p class="notice notice--yellow" style="margin:.5rem 0 0">' + esc(L({ bm: 'Semak semula: nombor atas (sistolik) biasanya lebih tinggi daripada nombor bawah (diastolik).', en: 'Check again: the top number (systolic) is usually higher than the bottom number (diastolic).' })) + '</p>' : '';
      root.querySelector('#ex-out').innerHTML = resultBox(band, s + '/' + d + ' mmHg') + warn;
    }
    bindSteppers(root, update);
    update();
  };

  /* ---------- Kalkulator BMI dewasa ---------- */
  S.calc.bmi = function (r, root) {
    var ex = r.explorer;
    root.innerHTML = '<div class="explorer">' +
      '<p class="small" style="margin-bottom:.6rem">' + esc(L({ bm: 'Sila sahkan dahulu (untuk ketepatan, bukan untuk disimpan):', en: 'Please confirm first (for accuracy, not stored):' })) + '</p>' +
      '<label class="check"><input type="checkbox" id="bmi-adult"> <span>' + esc(L({ bm: 'Saya berumur 18 tahun ke atas', en: 'I am 18 years or older' })) + '</span></label>' +
      '<label class="check"><input type="checkbox" id="bmi-notpreg"> <span>' + esc(L({ bm: 'Saya tidak hamil', en: 'I am not pregnant' })) + '</span></label>' +
      stepper('bmi-w', L({ bm: 'Berat', en: 'Weight' }), 65, 25, 250, 0.5, 'kg') +
      stepper('bmi-h', L({ bm: 'Tinggi', en: 'Height' }), 160, 120, 220, 1, 'cm') +
      '<div id="ex-bar"></div><div id="ex-out"></div></div>';
    function update() {
      var out = root.querySelector('#ex-out'), bar = root.querySelector('#ex-bar');
      var adult = root.querySelector('#bmi-adult').checked, np = root.querySelector('#bmi-notpreg').checked;
      if (!adult || !np) {
        bar.innerHTML = '';
        out.innerHTML = '<div class="notice notice--yellow" role="status">' + S.icon('info') + '<div><p>' + esc(L({
          bm: 'Kalkulator ini hanya untuk orang dewasa (18 tahun ke atas) yang tidak hamil. Kanak-kanak dan remaja dinilai menggunakan carta pertumbuhan; ibu hamil dipantau melalui pemeriksaan antenatal.',
          en: 'This calculator is only for non-pregnant adults (18 years and older). Children and teenagers are assessed using growth charts; pregnant women are monitored through antenatal check-ups.' })) + '</p></div></div>';
        return;
      }
      var w = num(root, 'bmi-w'), h = num(root, 'bmi-h');
      if (w == null || h == null) return;
      var bmi = w / Math.pow(h / 100, 2);
      var bs = ex.bands; var idx = bs.length - 1;
      for (var i = 0; i < bs.length; i++) { if (bmi < bs[i].lt) { idx = i; break; } }
      bar.innerHTML = bandBar(bs, idx);
      out.innerHTML = resultBox(bs[idx], 'BMI ' + fmt(bmi, 1) + ' kg/m²');
    }
    root.addEventListener('change', function (e) { if (e.target.type === 'checkbox') update(); });
    bindSteppers(root, update);
    update();
  };
})();
