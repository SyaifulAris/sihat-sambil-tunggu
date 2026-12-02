/* Poster kod QR untuk dicetak dan ditampal di ruang menunggu klinik */
(function () {
  'use strict';
  var cfg = (window.SST && window.SST.config) || {};
  var input = document.getElementById('url');
  var pick = document.getElementById('clinic-pick');
  var qrBox = document.getElementById('qr');
  var urlText = document.getElementById('urltext');
  var note = document.getElementById('note');
  var chip = document.getElementById('clinic');
  var clinics = cfg.clinics || [];

  function defaultUrl() {
    if (location.protocol === 'file:') return 'https://NAMA-PENGGUNA.github.io/sihat-sambil-tunggu/';
    return location.href.split('#')[0].split('?')[0].replace(/poster\.html$/, '');
  }
  function selected() {
    for (var i = 0; i < clinics.length; i++) if (clinics[i].id === pick.value) return clinics[i];
    return null;
  }
  function render() {
    var base = (input.value || '').trim();
    var c = selected();
    var district = cfg.clinic && cfg.clinic.district ? cfg.clinic.district : '';
    chip.textContent = c ? c.name : ((cfg.clinic && cfg.clinic.name ? cfg.clinic.name : 'Klinik Kesihatan') + (district ? ' · ' + district : ''));
    if (!/^https?:\/\//i.test(base)) { qrBox.textContent = ''; urlText.textContent = ''; return; }
    var url = base + (c ? (base.indexOf('?') > -1 ? '&' : '?') + 'klinik=' + encodeURIComponent(c.id) : '');
    try {
      var qr = window.qrcode(0, 'M');
      qr.addData(url, 'Byte');
      qr.make();
      qrBox.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
      urlText.textContent = url;
    } catch (e) {
      qrBox.textContent = 'URL terlalu panjang untuk kod QR.';
    }
  }

  var all = document.createElement('option');
  all.value = ''; all.textContent = 'Semua klinik (pesakit pilih sendiri)';
  pick.appendChild(all);
  clinics.forEach(function (c) {
    var o = document.createElement('option');
    o.value = c.id; o.textContent = c.name;
    pick.appendChild(o);
  });
  try { var pre = new URLSearchParams(location.search).get('klinik'); if (pre) pick.value = pre; if (!selected()) pick.value = ''; } catch (e) { }

  if (cfg.credit) {
    document.getElementById('designer').textContent = cfg.credit.designer || '';
    document.getElementById('org').textContent = cfg.credit.org || '';
  }
  input.value = defaultUrl();
  if (location.protocol === 'file:') note.textContent = 'Anda membuka fail ini secara tempatan. Gantikan alamat di atas dengan URL GitHub Pages sebenar anda, kemudian imbas untuk menguji sebelum mencetak.';
  input.addEventListener('input', render);
  pick.addEventListener('change', render);
  document.getElementById('print').addEventListener('click', function () { window.print(); });
  render();
})();
