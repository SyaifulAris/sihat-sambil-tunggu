/* =========================================================
   PEMBURU AEDES — 4 peringkat
   1 Rumah · 2 Taman Perumahan · 3 Tapak Binaan  (cari & musnah,
   dengan nyamuk terbang dan jentik-jentik beranimasi)
   4 Tepuk Aedes 3D (serangga terbang dalam ruang 3D)
   Fakta: KKM/RTM (2 cm air jernih, telur tahan 8 bulan, 10 minit
   seminggu) dan CDC (kitaran hidup 7–10 hari, hanya betina menggigit).
   ========================================================= */
(function () {
  'use strict';
  var S = window.SST, G = S && S._games;
  if (!G) return;
  var esc = function (x) { return S.esc(x); }, L = function (o) { return S.L(o); }, icon = function (n, x) { return S.icon(n, x); };
  var T = G.T, byId = G.byId;

  var W = 'class="ae-water" ';
  function wet(art) { return art.replace(/fill="#(7FD3F0|6EC6E8)"/g, function (m) { return W + m; }); }

  /* ---------- Objek peringkat 2: Taman perumahan ---------- */
  var SPOTS2 = [
    { id: 'buluh', breed: true, label: { bm: 'Tunggul buluh berisi air', en: 'Bamboo stumps holding water' }, tip: { bm: 'Potong tunggul buluh pada paras ruas atau isi dengan pasir supaya air tidak bertakung.', en: 'Cut bamboo stumps at the node or fill them with sand so water cannot collect.' }, ring: '<rect class="hs-ring" x="10" y="168" width="54" height="56" rx="8"/>',
      art: '<rect x="16" y="186" width="12" height="34" rx="3" fill="#7DB03F"/><rect x="31" y="178" width="13" height="42" rx="3" fill="#8BC34A"/><rect x="47" y="192" width="11" height="28" rx="3" fill="#6E9F36"/><path d="M16 196h12M31 194h13M47 204h11" stroke="#557A2A" stroke-width="1.6"/><ellipse cx="22" cy="186" rx="6" ry="2.2" fill="#557A2A"/><ellipse cx="37.5" cy="178" rx="6.5" ry="2.3" fill="#557A2A"/><ellipse cx="37.5" cy="178.4" rx="4.6" ry="1.4" fill="#7FD3F0"/><ellipse cx="52.5" cy="192" rx="5.5" ry="2" fill="#557A2A"/><ellipse cx="52.5" cy="192.3" rx="3.8" ry="1.2" fill="#7FD3F0"/>' },
    { id: 'tayartaman', breed: true, label: { bm: 'Tayar taman permainan menakung air', en: 'Playground tyre holding water' }, tip: { bm: 'Tebuk lubang di bahagian bawah tayar permainan atau isi dengan tanah supaya air tidak bertakung.', en: 'Drill drainage holes in playground tyres or fill them with soil so water cannot collect.' }, ring: '<rect class="hs-ring" x="38" y="236" width="76" height="44" rx="12"/>',
      art: '<ellipse cx="76" cy="260" rx="34" ry="15" fill="#2B2B2B"/><ellipse cx="76" cy="257" rx="19" ry="7.5" fill="#4A4A4A"/><ellipse cx="76" cy="259" rx="16" ry="5" fill="#7FD3F0"/><path d="M44 262c8 10 56 10 64 0" stroke="#F2B705" stroke-width="3" fill="none"/>' },
    { id: 'polistirena', breed: true, label: { bm: 'Bekas makanan dan cawan terbuang', en: 'Discarded food boxes and cups' }, tip: { bm: 'Buang sampah bekas makanan dan minuman ke dalam tong sampah bertutup. Bekas sekecil syiling pun boleh menakung air.', en: 'Put food and drink containers in a covered bin. Even a coin-sized container can hold water.' }, ring: '<rect class="hs-ring" x="196" y="262" width="62" height="34" rx="8"/>',
      art: '<path d="M202 276h26l-3 14h-20z" fill="#F7F7F2" stroke="#C9C9BE" stroke-width="1.2"/><ellipse cx="215" cy="276" rx="13" ry="3" fill="#E4E4DA"/><ellipse cx="215" cy="276.3" rx="10" ry="1.9" fill="#7FD3F0"/><path d="M236 272l16 4-3 12-14-3z" fill="#E86A5C"/><ellipse cx="244" cy="274" rx="8" ry="2.4" fill="#C9473A" transform="rotate(14 244 274)"/><ellipse cx="244" cy="274.2" rx="5.6" ry="1.4" fill="#7FD3F0" transform="rotate(14 244 274)"/>' },
    { id: 'lubangpokok', breed: true, label: { bm: 'Lubang pada batang pokok', en: 'Hole in a tree trunk' }, tip: { bm: 'Tutup lubang pokok dengan pasir atau simen supaya air hujan tidak bertakung.', en: 'Fill tree holes with sand or cement so rainwater cannot collect.' }, ring: '<rect class="hs-ring" x="284" y="146" width="40" height="50" rx="8"/>',
      art: '<rect x="294" y="118" width="20" height="98" rx="5" fill="#8A5A36"/><circle cx="304" cy="96" r="34" fill="#3FAE62"/><circle cx="280" cy="108" r="19" fill="#2E9150"/><circle cx="330" cy="106" r="20" fill="#2E9150"/><ellipse cx="304" cy="170" rx="6.5" ry="9" fill="#4A2E18"/><ellipse cx="304" cy="174" rx="4.6" ry="3.6" fill="#7FD3F0"/>' },
    { id: 'kanvas', breed: true, label: { bm: 'Kanvas penutup bertakung air', en: 'Tarpaulin cover holding water' }, tip: { bm: 'Tegangkan kanvas atau plastik penutup supaya tiada lekukan yang menakung air hujan.', en: 'Pull covers and tarpaulins tight so no dips can hold rainwater.' }, ring: '<rect class="hs-ring" x="214" y="186" width="72" height="54" rx="10"/>',
      art: '<circle cx="230" cy="232" r="7" fill="#333"/><circle cx="270" cy="232" r="7" fill="#333"/><path d="M218 230c2-22 14-34 32-36 18 2 30 12 32 36z" fill="#2F6DB5"/><path d="M226 206c10-5 38-5 48 2" stroke="#245690" stroke-width="2" fill="none"/><ellipse cx="250" cy="200" rx="12" ry="3.4" fill="#245690"/><ellipse cx="250" cy="200.5" rx="9" ry="2.2" fill="#7FD3F0"/>' },
    { id: 'longkang2', breed: true, label: { bm: 'Longkang tersumbat sampah', en: 'Drain blocked with rubbish' }, tip: { bm: 'Bersihkan sampah dalam longkang supaya air mengalir dan tidak bertakung.', en: 'Clear rubbish from drains so water flows and does not stagnate.' }, ring: '<rect class="hs-ring" x="0" y="280" width="150" height="20" rx="6"/>',
      art: '<rect x="0" y="284" width="148" height="14" rx="3" fill="#9EA7AA"/><rect x="4" y="287" width="140" height="8" rx="3" fill="#6EC6E8"/><rect x="40" y="285" width="12" height="7" rx="2" fill="#F2F2F2" transform="rotate(-10 46 288)"/><circle cx="92" cy="290" r="4" fill="#5E8C3A"/><rect x="104" y="286" width="9" height="8" rx="2" fill="#E86A5C"/>' },
    { id: 'gelongsor', breed: false, label: { bm: 'Gelongsor taman permainan', en: 'Playground slide' }, tip: { bm: 'Permainan yang kering tanpa takungan air bukan tempat pembiakan. Tetapi periksa jika ada lekukan yang menakung air selepas hujan.', en: 'Dry play equipment with no standing water is not a breeding site — but check for dips that hold rainwater.' }, ring: '<rect class="hs-ring" x="110" y="168" width="78" height="66" rx="10"/>',
      art: '<rect x="118" y="176" width="6" height="56" fill="#3B7FC4"/><rect x="142" y="176" width="6" height="56" fill="#3B7FC4"/><rect x="116" y="174" width="34" height="6" rx="2" fill="#F28C28"/><path d="M150 176c12 4 24 30 34 54h-10c-8-20-16-40-26-46z" fill="#F2B705"/><path d="M121 186h24M121 198h24M121 210h24M121 222h24" stroke="#3B7FC4" stroke-width="2"/>' },
    { id: 'bangku', breed: false, label: { bm: 'Bangku taman', en: 'Park bench' }, tip: { bm: 'Bangku tidak menakung air, jadi ia bukan tempat pembiakan.', en: 'A bench does not hold water, so it is not a breeding site.' }, ring: '<rect class="hs-ring" x="150" y="236" width="56" height="32" rx="8"/>',
      art: '<rect x="154" y="244" width="48" height="6" rx="2" fill="#B5835A"/><rect x="154" y="238" width="48" height="4" rx="2" fill="#9A6B45"/><rect x="158" y="250" width="4" height="14" fill="#555"/><rect x="194" y="250" width="4" height="14" fill="#555"/>' },
    { id: 'tongsampah2', breed: false, label: { bm: 'Tong sampah bertutup', en: 'Covered rubbish bin' }, tip: { bm: 'Bagus! Tong sampah bertutup menghalang sampah daripada menakung air hujan.', en: 'Good! A covered bin keeps rubbish from collecting rainwater.' }, ring: '<rect class="hs-ring" x="318" y="226" width="40" height="50" rx="8"/>',
      art: '<path d="M323 242h30l-3 30h-24z" fill="#2E7D5B"/><rect x="321" y="235" width="34" height="8" rx="3" fill="#1F5C42"/><rect x="333" y="230" width="10" height="6" rx="2" fill="#1F5C42"/>' }
  ];

  /* ---------- Objek peringkat 3: Tapak binaan ---------- */
  var SPOTS3 = [
    { id: 'lantaibumbung', breed: true, label: { bm: 'Air bertakung di lantai konkrit atas', en: 'Water pooling on an upper concrete floor' }, tip: { bm: 'Sapu atau salirkan air yang bertakung di lantai dan bumbung rata selepas hujan.', en: 'Sweep or drain water pooling on floors and flat roofs after rain.' }, ring: '<rect class="hs-ring" x="20" y="92" width="130" height="22" rx="6"/>',
      art: '<ellipse cx="70" cy="101" rx="26" ry="3.2" fill="#6EC6E8"/><ellipse cx="118" cy="102" rx="14" ry="2.4" fill="#6EC6E8"/>' },
    { id: 'drum', breed: true, label: { bm: 'Tong dram terbuka berisi air', en: 'Open drum full of water' }, tip: { bm: 'Tutup tong dram dengan rapat, atau terbalikkan jika tidak digunakan.', en: 'Cover drums tightly, or turn them over when not in use.' }, ring: '<rect class="hs-ring" x="20" y="214" width="56" height="70" rx="8"/>',
      art: '<rect x="27" y="226" width="42" height="54" rx="5" fill="#C0562F"/><path d="M27 240h42M27 264h42" stroke="#8F3B1D" stroke-width="2.4"/><ellipse cx="48" cy="226" rx="21" ry="6" fill="#8F3B1D"/><ellipse cx="48" cy="227" rx="17" ry="4" fill="#7FD3F0"/>' },
    { id: 'tincat', breed: true, label: { bm: 'Tin cat dan baldi simen terbiar', en: 'Abandoned paint tins and cement buckets' }, tip: { bm: 'Kumpul dan buang tin cat serta baldi yang tidak digunakan, atau simpan secara terbalik.', en: 'Collect and dispose of unused paint tins and buckets, or store them upside down.' }, ring: '<rect class="hs-ring" x="84" y="252" width="70" height="44" rx="8"/>',
      art: '<rect x="90" y="266" width="24" height="26" rx="3" fill="#E0E0E0"/><rect x="90" y="272" width="24" height="8" fill="#E53935"/><ellipse cx="102" cy="266" rx="12" ry="3.2" fill="#BDBDBD"/><ellipse cx="102" cy="266.3" rx="9" ry="2" fill="#7FD3F0"/><path d="M122 264h26l-3 28h-20z" fill="#455A64"/><ellipse cx="135" cy="264" rx="13" ry="3.4" fill="#37474F"/><ellipse cx="135" cy="264.4" rx="10" ry="2.2" fill="#7FD3F0"/>' },
    { id: 'terpal', breed: true, label: { bm: 'Terpal penutup bahan binaan bertakung', en: 'Tarp over building materials holding water' }, tip: { bm: 'Tegangkan terpal dan pastikan tiada lekukan yang menakung air.', en: 'Pull tarps tight so no dips hold water.' }, ring: '<rect class="hs-ring" x="160" y="196" width="80" height="50" rx="10"/>',
      art: '<path d="M164 242c4-24 18-38 36-40 18 2 32 16 36 40z" fill="#2F6DB5"/><path d="M174 222c12-6 40-6 52 2" stroke="#245690" stroke-width="2" fill="none"/><ellipse cx="200" cy="212" rx="13" ry="3.4" fill="#245690"/><ellipse cx="200" cy="212.5" rx="10" ry="2.2" fill="#7FD3F0"/>' },
    { id: 'paip', breed: true, label: { bm: 'Paip terbiar yang hujungnya terbuka', en: 'Abandoned pipes with open ends' }, tip: { bm: 'Tutup hujung paip atau simpan paip di tempat berbumbung.', en: 'Cap pipe ends or store pipes under cover.' }, ring: '<rect class="hs-ring" x="248" y="262" width="76" height="34" rx="8"/>',
      art: '<rect x="258" y="272" width="60" height="10" rx="5" fill="#90A4AE"/><rect x="262" y="282" width="56" height="10" rx="5" fill="#78909C"/><ellipse cx="258" cy="277" rx="4" ry="5" fill="#546E7A"/><ellipse cx="258" cy="278" rx="2.6" ry="3" fill="#7FD3F0"/><ellipse cx="262" cy="287" rx="4" ry="5" fill="#455A64"/><ellipse cx="262" cy="288" rx="2.6" ry="3" fill="#7FD3F0"/>' },
    { id: 'tayarjentera', breed: true, label: { bm: 'Tayar jentera terbiar', en: 'Discarded machinery tyre' }, tip: { bm: 'Buang tayar terpakai atau simpan di tempat berbumbung.', en: 'Dispose of old tyres or store them under cover.' }, ring: '<rect class="hs-ring" x="282" y="196" width="76" height="52" rx="12"/>',
      art: '<ellipse cx="320" cy="224" rx="36" ry="19" fill="#262626"/><ellipse cx="320" cy="221" rx="19" ry="8" fill="#474747"/><ellipse cx="320" cy="223" rx="16" ry="5.4" fill="#7FD3F0"/><path d="M288 228l6-4M300 236l5-5M340 236l-5-5M352 228l-6-4" stroke="#555" stroke-width="3"/>' },
    { id: 'bata', breed: false, label: { bm: 'Batu-bata tersusun', en: 'Stacked bricks' }, tip: { bm: 'Batu-bata yang tersusun rapat tidak menakung air.', en: 'Neatly stacked bricks do not hold water.' }, ring: '<rect class="hs-ring" x="84" y="208" width="66" height="40" rx="8"/>',
      art: '<g fill="#C1543A" stroke="#8E3A26" stroke-width="1"><rect x="90" y="236" width="18" height="8"/><rect x="108" y="236" width="18" height="8"/><rect x="126" y="236" width="18" height="8"/><rect x="99" y="228" width="18" height="8"/><rect x="117" y="228" width="18" height="8"/><rect x="108" y="220" width="18" height="8"/></g>' },
    { id: 'simen', breed: false, label: { bm: 'Guni simen di bawah bumbung', en: 'Cement bags under a shelter' }, tip: { bm: 'Bahan kering yang disimpan di bawah bumbung tidak menakung air.', en: 'Dry materials stored under a shelter do not hold water.' }, ring: '<rect class="hs-ring" x="250" y="132" width="98" height="58" rx="8"/>',
      art: '<path d="M252 146h94l-8-12h-78z" fill="#8E9A9D"/><rect x="258" y="146" width="4" height="42" fill="#78909C"/><rect x="336" y="146" width="4" height="42" fill="#78909C"/><rect x="272" y="168" width="24" height="18" rx="3" fill="#D7CCC8"/><rect x="298" y="168" width="24" height="18" rx="3" fill="#BCAAA4"/><rect x="285" y="152" width="24" height="16" rx="3" fill="#D7CCC8"/>' },
    { id: 'tangki2', breed: false, label: { bm: 'Tangki air bertutup rapat', en: 'Tightly covered water tank' }, tip: { bm: 'Bagus! Tangki yang bertutup rapat menghalang nyamuk bertelur.', en: 'Good! A tightly covered tank stops mosquitoes laying eggs.' }, ring: '<rect class="hs-ring" x="200" y="128" width="44" height="62" rx="8"/>',
      art: '<rect x="205" y="140" width="34" height="46" rx="5" fill="#9AA5A8"/><ellipse cx="222" cy="140" rx="18" ry="6" fill="#56606A"/><rect x="216" y="131" width="12" height="6" rx="2" fill="#3E4A52"/>' }
  ];

  /* ---------- Latar belakang setiap pemandangan ---------- */
  function flyers(n) {
    var out = '';
    for (var i = 1; i <= n; i++) {
      out += '<g class="ae-fly ae-fly--' + i + '" aria-hidden="true"><g class="ae-mos">' +
        '<ellipse class="ae-wing" cx="-1" cy="-4.5" rx="5" ry="2" fill="#E3F4FF" fill-opacity=".8" stroke="#8FB8C9" stroke-width=".4"/>' +
        '<path d="M2 1l-3 6M4 1l1 6M5.5 .5l4 5" stroke="#1B1B1B" stroke-width=".8"/><path d="M2 1l-3 6M4 1l1 6M5.5 .5l4 5" stroke="#fff" stroke-width=".8" stroke-dasharray="1 1.2"/>' +
        '<ellipse cx="0" cy="0" rx="6" ry="1.9" fill="#1B1B1B"/><path d="M-3.2-1.5v3M-.8-1.8v3.6M1.6-1.7v3.4" stroke="#fff" stroke-width=".9"/>' +
        '<circle cx="7" cy="-.5" r="1.9" fill="#1B1B1B"/><path d="M8.6-.2 13 1.2" stroke="#1B1B1B" stroke-width=".7"/></g></g>';
    }
    return out;
  }
  var BG = {
    rumah: '<rect width="360" height="300" fill="#E8F4FB"/><circle cx="318" cy="36" r="18" fill="#FFD9A8"/>' +
      '<path d="M0 60c30-8 50 4 80-2s40-12 70-4" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/>' +
      '<rect y="208" width="360" height="92" fill="#CDEBC0"/><path d="M110 300c8-30 20-60 26-92h22c4 32 14 62 24 92z" fill="#E9DCC4"/>' +
      '<rect x="30" y="104" width="190" height="106" fill="#FFF7E8" stroke="#8A6B4A" stroke-width="2.5"/>' +
      '<path d="M18 104 125 48 232 104z" fill="#D9734A" stroke="#9E4E2E" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<rect x="222" y="106" width="6" height="100" fill="#8E9A9D"/>' +
      '<rect x="48" y="128" width="40" height="32" rx="3" fill="#BFE1F7" stroke="#8A6B4A" stroke-width="2"/><path d="M68 128v32M48 144h40" stroke="#8A6B4A" stroke-width="1.6"/>' +
      '<rect x="112" y="150" width="32" height="60" rx="3" fill="#B5835A" stroke="#8A6B4A" stroke-width="2"/><circle cx="138" cy="182" r="2.2" fill="#6B4B2A"/>' +
      '<rect x="166" y="128" width="40" height="32" rx="3" fill="#BFE1F7" stroke="#8A6B4A" stroke-width="2"/><path d="M186 128v32M166 144h40" stroke="#8A6B4A" stroke-width="1.6"/>',
    taman: '<rect width="360" height="300" fill="#E3F2FB"/><circle cx="40" cy="34" r="16" fill="#FFE0A8"/>' +
      '<path d="M210 40c24-8 40 4 64-2s34-10 56-2" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".9"/>' +
      '<g stroke="#8A6B4A" stroke-width="1.5"><rect x="0" y="92" width="80" height="62" fill="#FCEFD9"/><rect x="80" y="92" width="80" height="62" fill="#E8F1FA"/><rect x="160" y="92" width="80" height="62" fill="#FDE7E4"/><rect x="240" y="92" width="120" height="62" fill="#EAF6E6"/></g>' +
      '<path d="M-4 94 40 66 84 94zM76 94l44-28 44 28zM156 94l44-28 44 28zM236 94l62-28 66 28z" fill="#C8643B" stroke="#9E4E2E" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<g fill="#BFE1F7" stroke="#8A6B4A" stroke-width="1.2"><rect x="14" y="108" width="22" height="18"/><rect x="94" y="108" width="22" height="18"/><rect x="174" y="108" width="22" height="18"/><rect x="254" y="108" width="22" height="18"/></g>' +
      '<rect y="152" width="360" height="148" fill="#CDEBC0"/><path d="M0 276c60-10 130-6 200 4s110 6 160-2v18H0z" fill="#E9DCC4"/>',
    binaan: '<rect width="360" height="300" fill="#EAF1F5"/><circle cx="320" cy="30" r="15" fill="#FFE0A8"/>' +
      '<path d="M226 40c-4-60 0-38 0-38M226 4h120M330 4v22" stroke="#F2B705" stroke-width="4" fill="none"/><path d="M330 26v8" stroke="#555" stroke-width="1.5"/>' +
      '<g fill="#BDBDBD" stroke="#8E8E8E" stroke-width="1.5"><rect x="18" y="104" width="140" height="8"/><rect x="18" y="58" width="140" height="8"/><rect x="22" y="66" width="10" height="94"/><rect x="82" y="66" width="10" height="94"/><rect x="144" y="66" width="10" height="94"/></g>' +
      '<rect y="190" width="360" height="110" fill="#D9C29C"/><path d="M0 190h360" stroke="#BFA57A" stroke-width="3"/>' +
      '<g stroke="#E65100" stroke-width="2"><path d="M168 188v-30M196 188v-30"/><path d="M164 160h36M164 170h36" stroke="#fff" stroke-width="5"/><path d="M164 160h36M164 170h36" stroke="#E65100" stroke-width="5" stroke-dasharray="6 6"/></g>'
  };

  var STAGES = [
    { n: 1, id: 'rumah', emoji: '🏠', title: { bm: 'Rumah Saya', en: 'My Home' }, spots: function () { return G.SPOTS; },
      scene: { bm: 'Rumah dan halaman. Cari tempat pembiakan nyamuk Aedes.', en: 'House and garden. Find Aedes breeding sites.' },
      fact: { bm: 'Nyamuk Aedes hanya perlukan kira-kira 2 sentimeter air jernih yang bertakung untuk bertelur.', en: 'Aedes mosquitoes need only about 2 centimetres of clean standing water to lay eggs.' } },
    { n: 2, id: 'taman', emoji: '🌳', title: { bm: 'Taman Perumahan', en: 'Housing Park' }, spots: function () { return SPOTS2; },
      scene: { bm: 'Taman perumahan dengan taman permainan. Cari tempat pembiakan nyamuk Aedes.', en: 'Housing area with a playground. Find Aedes breeding sites.' },
      fact: { bm: 'Telur Aedes melekat pada dinding bekas dan boleh tahan sehingga 8 bulan walaupun bekas kering. Sebab itu bekas perlu disental, bukan sekadar dibuang airnya.', en: 'Aedes eggs stick to container walls and can survive up to 8 months even when dry. That is why containers need scrubbing, not just emptying.' } },
    { n: 3, id: 'binaan', emoji: '🏗️', title: { bm: 'Tapak Binaan', en: 'Building Site' }, spots: function () { return SPOTS3; },
      scene: { bm: 'Tapak binaan. Cari tempat pembiakan nyamuk Aedes.', en: 'Building site. Find Aedes breeding sites.' },
      fact: { bm: 'Telur Aedes boleh menjadi nyamuk dewasa dalam masa 7 hingga 10 hari. Periksa dan musnahkan tempat pembiakan sekurang-kurangnya seminggu sekali.', en: 'An Aedes egg can become an adult mosquito in 7 to 10 days. Check and destroy breeding sites at least once a week.' } },
    { n: 4, id: 'tepuk', emoji: '🦟', title: { bm: 'Tepuk Aedes 3D', en: 'Swat the Aedes 3D' },
      fact: { bm: 'Kenali Aedes: badan dan kakinya berbelang hitam-putih, dan ia aktif menggigit pada waktu siang.', en: 'Know the Aedes: black-and-white stripes on its body and legs, and it bites during the day.' } }
  ];

  function prog() { var a = S.store.state('aedes') || {}; a.stars = a.stars || {}; return a; }
  function saveStars(n, stars) {
    var a = prog(); if (!a.stars[n] || stars > a.stars[n]) a.stars[n] = stars; S.store.setState('aedes', a);
  }
  function starStr(n) { return '<span class="stars" aria-label="' + esc(n + ' ' + T('bintang', 'stars')) + '">' + '★★★'.slice(0, n) + '<span class="stars__off">' + '★★★'.slice(0, 3 - n) + '</span></span>'; }

  /* ---------- Peta peringkat ---------- */
  function stageMap(root, g, sh) {
    var a = prog();
    setTimeout(function () { G.toTop(sh.body); }, 0);
    sh.stat(T('Pilih peringkat', 'Choose a stage'));
    sh.body.innerHTML = '<p>' + esc(T('Selesaikan setiap peringkat untuk membuka yang seterusnya. Tiada had masa kecuali mod Cabaran.', 'Finish each stage to unlock the next. No time limit except Challenge mode.')) + '</p>' +
      '<ol class="stage-list">' + STAGES.map(function (st) {
        var open = st.n === 1 || !!a.stars[st.n - 1], got = a.stars[st.n] || 0;
        return '<li><button type="button" class="stage-card' + (got ? ' is-done' : '') + '" data-stage="' + st.n + '"' + (open ? '' : ' disabled aria-disabled="true"') + '>' +
          '<span class="stage-card__emo" aria-hidden="true">' + (open ? st.emoji : '🔒') + '</span>' +
          '<span class="stage-card__txt"><span class="stage-card__n">' + esc(T('Peringkat ', 'Stage ') + st.n) + '</span><strong>' + esc(L(st.title)) + '</strong>' +
          (got ? starStr(got) : '<span class="small">' + esc(open ? T('Sedia dimainkan', 'Ready to play') : T('Selesaikan peringkat sebelumnya', 'Finish the previous stage')) + '</span>') + '</span>' +
          icon('chev', 'class="chev"') + '</button></li>';
      }).join('') + '</ol>';
    sh.body.onclick = function (e) {
      var b = e.target.closest('[data-stage]');
      if (b && !b.disabled) startStage(root, g, sh, +b.getAttribute('data-stage'));
    };
    var first = sh.body.querySelector('[data-stage]:not([disabled])'); if (first) { var all = sh.body.querySelectorAll('[data-stage]:not([disabled])'); all[all.length - 1].focus({ preventScroll: true }); }
  }

  function intro(sh, st, go) {
    setTimeout(function () { G.toTop(sh.body); }, 0);
    sh.stat(T('Peringkat ', 'Stage ') + st.n + '/4');
    sh.body.innerHTML = '<div class="stage-intro"><span class="stage-intro__emo" aria-hidden="true">' + st.emoji + '</span>' +
      '<h2>' + esc(T('Peringkat ', 'Stage ') + st.n + ': ' + L(st.title)) + '</h2>' +
      '<div class="feedback feedback--info" style="text-align:left"><strong>' + icon('bulb') + esc(T('Tahukah anda?', 'Did you know?')) + '</strong>' + esc(L(st.fact)) + '</div>' +
      '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn--accent btn--lg" data-go>' + esc(T('Mula', 'Start')) + ' ' + icon('arrowRight') + '</button><button type="button" class="btn btn--ghost" data-map>' + esc(T('Peta peringkat', 'Stage map')) + '</button></div></div>';
    sh.body.onclick = function (e) { if (e.target.closest('[data-go]')) go(); else if (e.target.closest('[data-map]')) sh.toMap(); };
    sh.body.querySelector('[data-go]').focus({ preventScroll: true });
  }

  function stageDone(sh, st, stars, found, total, lesson) {
    saveStars(st.n, stars);
    S.store.recordGame('aedes', found, st.n === 4, found);
    var fresh = S.checkBadges();
    var last = st.n === 4;
    setTimeout(function () { G.toTop(sh.body); }, 0);
    sh.stat('');
    sh.body.innerHTML = '<div class="result" role="status"><div class="result__art">' + (last ? S.trophyArt() : S.medal('mosquito', 'green')) + '</div>' +
      '<h2 style="margin:.2rem 0">' + esc(last ? T('Tahniah! Semua peringkat selesai!', 'Congratulations! All stages complete!') : T('Peringkat ' + st.n + ' selesai!', 'Stage ' + st.n + ' complete!')) + '</h2>' +
      '<p class="result__score">' + starStr(stars) + '</p>' +
      (total ? '<p><strong>' + esc(T('Ditemui: ', 'Found: ') + found + ' / ' + total) + '</strong></p>' : '') +
      '<span class="result__points">⭐ +' + (found * 10 + (last ? 20 : 5)) + ' ' + esc(S.t('pointsEarned')) + '</span>' +
      '<div class="feedback feedback--info" style="text-align:left"><strong>' + icon('bulb') + esc(T('Ingat', 'Remember')) + '</strong>' + esc(lesson) + '</div>' +
      S.badgeHtml(fresh) +
      '<div class="btn-row" style="justify-content:center">' +
      (last ? '' : '<button type="button" class="btn btn--accent" data-nextstage>' + esc(T('Peringkat seterusnya', 'Next stage')) + ' ' + icon('arrowRight') + '</button>') +
      '<button type="button" class="btn btn--ghost" data-replay>' + icon('refresh') + esc(T('Main semula peringkat ini', 'Replay this stage')) + '</button>' +
      '<button type="button" class="btn btn--ghost" data-map>' + esc(T('Peta peringkat', 'Stage map')) + '</button></div></div>';
    sh.body.onclick = function (e) {
      if (e.target.closest('[data-nextstage]')) sh.toStage(st.n + 1);
      else if (e.target.closest('[data-replay]')) sh.toStage(st.n);
      else if (e.target.closest('[data-map]')) sh.toMap();
    };
    var b = sh.body.querySelector('[data-nextstage]') || sh.body.querySelector('[data-replay]'); if (b) b.focus({ preventScroll: true });
  }

  /* ---------- Peringkat 1–3: cari & musnah ---------- */
  function searchStage(sh, st) {
    var SP = st.spots();
    var targets = SP.filter(function (s) { return s.breed; }).length;
    var found = {}, wrong = 0, checked = {}, hints = 0;
    var svgHtml = '<svg viewBox="0 0 360 300" role="group" aria-label="' + esc(L(st.scene)) + '">' + BG[st.id] +
      SP.map(function (s) { return '<g class="hotspot" data-spot="' + s.id + '" role="button" tabindex="0" aria-label="' + esc(L(s.label)) + '">' + wet(s.art) + s.ring + '<g class="hs-mark"></g></g>'; }).join('') +
      flyers(3) + '</svg>';
    sh.body.innerHTML = '<div id="ae-bar"></div><div class="scene-wrap ae-scene">' + svgHtml + '</div>' +
      '<div class="btn-row"><button type="button" class="btn btn--ghost" data-hint>' + icon('bulb') + esc(T('Petunjuk', 'Hint')) + '</button><button type="button" class="btn btn--ghost" data-map>' + esc(T('Peta peringkat', 'Stage map')) + '</button></div>' +
      '<div id="ae-fb" aria-live="polite"></div><ul class="found-list" id="ae-list" aria-label="' + esc(T('Tempat pembiakan ditemui', 'Breeding sites found')) + '"></ul>';
    var fb = sh.body.querySelector('#ae-fb'), svg = sh.body.querySelector('svg');
    G.toTop(sh.body);
    function upd() { var n = Object.keys(found).length; sh.stat(T('Peringkat ', 'Stage ') + st.n + ' · ' + T('Ditemui ', 'Found ') + n + '/' + targets); sh.body.querySelector('#ae-bar').innerHTML = sh.bar(n / targets); }
    upd();
    function mark(el, ok) {
      var bb = el.querySelector('.hs-ring').getBBox();
      el.querySelector('.hs-mark').innerHTML = '<circle cx="' + (bb.x + bb.width - 4) + '" cy="' + (bb.y + 4) + '" r="10" fill="' + (ok ? '#1E7B3A' : '#3B7FC4') + '" stroke="#fff" stroke-width="2"/>' +
        (ok ? '<path d="m' + (bb.x + bb.width - 9) + ' ' + (bb.y + 4) + ' 3.5 3.5 6.5-7" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round"/>' : '<text x="' + (bb.x + bb.width - 4) + '" y="' + (bb.y + 8.5) + '" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Arial">i</text>');
    }
    /* Jentik-jentik bergerak dalam air, kemudian air "dimusnahkan" */
    function larvae(el) {
      var w = el.querySelector('.ae-water'); if (!w) return;
      var b = w.getBBox(), cx = b.x + b.width / 2, cy = b.y + b.height / 2, sc = Math.max(0.6, Math.min(1.4, b.width / 22));
      var g = '<g class="ae-larvae" transform="translate(' + cx + ' ' + cy + ') scale(' + sc + ')">' +
        '<path class="ae-larva" d="M-6 0c1-2 2 2 3 0s2 2 3 0" stroke="#3E2A14" stroke-width="1.1" fill="none" stroke-linecap="round"/>' +
        '<path class="ae-larva ae-larva--b" d="M1 -.6c1-2 2 2 3 0s2 2 3 0" stroke="#3E2A14" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>';
      w.insertAdjacentHTML('afterend', g);
      el.classList.add('is-larvae');
      setTimeout(function () { el.classList.remove('is-larvae'); el.classList.add('is-cleared'); var lv = el.querySelector('.ae-larvae'); if (lv) lv.remove(); }, S.reducedMotion() ? 300 : 1400);
    }
    function choose(el) {
      var s = byId(SP, el.getAttribute('data-spot'));
      Array.prototype.forEach.call(svg.querySelectorAll('.hotspot.is-hint'), function (h) { h.classList.remove('is-hint'); });
      if (s.breed) {
        if (found[s.id]) { fb.innerHTML = '<div class="feedback feedback--info"><strong>' + icon('info') + esc(T('Sudah dimusnahkan.', 'Already destroyed.')) + '</strong>' + esc(L(s.tip)) + '</div>'; return; }
        found[s.id] = true; el.classList.add('is-found'); mark(el, true); larvae(el); S.beep(true);
        sh.body.querySelector('#ae-list').insertAdjacentHTML('beforeend', '<li class="chip chip--ok">' + icon('check') + esc(L(s.label)) + '</li>');
        fb.innerHTML = '<div class="feedback feedback--ok"><strong>' + icon('check') + esc(T('Jumpa jentik-jentik! ', 'Larvae found! ') + L(s.label)) + '</strong>' + esc(T('Cara musnahkan: ', 'How to destroy it: ') + L(s.tip)) + '</div>';
        upd();
        if (Object.keys(found).length === targets) {
          var stars = (wrong + hints === 0) ? 3 : (wrong + hints <= 2 ? 2 : 1);
          setTimeout(function () {
            stageDone(sh, st, stars, targets, targets, st.n === 3 ? T('Luangkan 10 minit setiap minggu untuk mencari dan memusnahkan tempat pembiakan Aedes — di rumah, di taman dan di tempat kerja.', 'Spend 10 minutes every week finding and destroying Aedes breeding sites — at home, in the neighbourhood and at work.') : T('Buang, terbalikkan, tutup atau sental bekas yang boleh menakung air.', 'Throw away, turn over, cover or scrub containers that can hold water.'));
          }, S.reducedMotion() ? 400 : 1700);
        }
      } else {
        if (!checked[s.id]) { wrong++; checked[s.id] = true; }
        mark(el, false); S.beep(false);
        fb.innerHTML = '<div class="feedback feedback--no"><strong>' + icon('info') + esc(T('Bukan tempat pembiakan: ', 'Not a breeding site: ') + L(s.label)) + '</strong>' + esc(L(s.tip)) + '</div>';
      }
    }
    svg.addEventListener('click', function (e) { var h = e.target.closest('.hotspot'); if (h) choose(h); });
    svg.addEventListener('keydown', function (e) { var h = e.target.closest('.hotspot'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(h); } });
    sh.body.onclick = function (e) {
      if (e.target.closest('[data-map]')) { sh.toMap(); return; }
      if (!e.target.closest('[data-hint]')) return;
      var left = SP.filter(function (s) { return s.breed && !found[s.id]; });
      if (!left.length) return;
      hints++;
      var s = left[Math.floor(Math.random() * left.length)];
      svg.querySelector('[data-spot="' + s.id + '"]').classList.add('is-hint');
      fb.innerHTML = '<div class="feedback feedback--info"><strong>' + icon('bulb') + esc(T('Petunjuk', 'Hint')) + '</strong>' + esc(T('Lihat objek yang ditanda dengan garis putus-putus oren.', 'Look at the object marked with an orange dashed line.')) + '</div>';
    };
  }

  /* ---------- Peringkat 4: Tepuk Aedes 3D ---------- */
  var BUGS = {
    aedes: { name: { bm: 'Nyamuk Aedes', en: 'Aedes mosquito' },
      svg: '<svg viewBox="-16 -14 32 28" aria-hidden="true"><g class="bug-wings"><ellipse cx="-2" cy="-7" rx="8" ry="3.2" fill="#E3F4FF" fill-opacity=".85" stroke="#8FB8C9" stroke-width=".5" transform="rotate(-18 -2 -7)"/><ellipse cx="1" cy="-7" rx="7" ry="2.8" fill="#E3F4FF" fill-opacity=".7" stroke="#8FB8C9" stroke-width=".5" transform="rotate(14 1 -7)"/></g><path d="M0 2-7 11M3 2l0 10M6 1l7 9M2 2l-10 4" stroke="#111" stroke-width="1.3"/><path d="M0 2-7 11M3 2l0 10M6 1l7 9M2 2l-10 4" stroke="#fff" stroke-width="1.3" stroke-dasharray="1.6 1.6"/><ellipse cx="-3" cy="0" rx="9" ry="3" fill="#111"/><path d="M-9-2.4v4.8M-6-2.9v5.8M-3-3v6M0-2.9v5.8" stroke="#fff" stroke-width="1.2"/><circle cx="8" cy="-1" r="3.4" fill="#111"/><path d="M7-3.8h2.6" stroke="#fff" stroke-width="1.1"/><path d="M11-.5 16 2" stroke="#111" stroke-width="1"/></svg>' },
    culex: { name: { bm: 'Nyamuk Culex', en: 'Culex mosquito' }, info: { bm: 'Ini nyamuk Culex — berwarna perang tanpa belang putih, dan biasanya aktif pada waktu malam.', en: 'This is a Culex mosquito — brown without white stripes, usually active at night.' },
      svg: '<svg viewBox="-16 -14 32 28" aria-hidden="true"><g class="bug-wings"><ellipse cx="-2" cy="-7" rx="8" ry="3.2" fill="#F3EEE4" fill-opacity=".85" stroke="#B8A88C" stroke-width=".5" transform="rotate(-18 -2 -7)"/><ellipse cx="1" cy="-7" rx="7" ry="2.8" fill="#F3EEE4" fill-opacity=".7" stroke="#B8A88C" stroke-width=".5" transform="rotate(14 1 -7)"/></g><path d="M0 2-7 11M3 2l0 10M6 1l7 9M2 2l-10 4" stroke="#8A6A3E" stroke-width="1.2"/><ellipse cx="-3" cy="0" rx="9" ry="3" fill="#A27B48"/><circle cx="8" cy="-1" r="3.4" fill="#8A6A3E"/><path d="M11-.5 16 2" stroke="#8A6A3E" stroke-width="1"/></svg>' },
    lebah: { name: { bm: 'Lebah', en: 'Bee' }, info: { bm: 'Ini lebah — ia membantu pendebungaan bunga. Biarkan ia terbang.', en: 'This is a bee — it helps pollinate flowers. Let it fly.' },
      svg: '<svg viewBox="-16 -14 32 28" aria-hidden="true"><g class="bug-wings"><ellipse cx="-2" cy="-9" rx="6" ry="4" fill="#E8F6FF" fill-opacity=".85" stroke="#9CC" stroke-width=".5"/><ellipse cx="4" cy="-9" rx="5" ry="3.4" fill="#E8F6FF" fill-opacity=".75" stroke="#9CC" stroke-width=".5"/></g><ellipse cx="-1" cy="0" rx="10" ry="7" fill="#F6B800"/><path d="M-6-6.4v12.8M-1-7v14M4-6.4v12.8" stroke="#222" stroke-width="2.6"/><circle cx="10" cy="-1" r="4.2" fill="#222"/><circle cx="11.6" cy="-2.2" r="1" fill="#fff"/><path d="M-11 0h-3" stroke="#222" stroke-width="1.6"/></svg>' },
    rama: { name: { bm: 'Rama-rama', en: 'Butterfly' }, info: { bm: 'Ini rama-rama — ia tidak menggigit dan tidak menyebarkan denggi.', en: 'This is a butterfly — it does not bite or spread dengue.' },
      svg: '<svg viewBox="-16 -14 32 28" aria-hidden="true"><g class="bug-wings"><path d="M0 0C-4-12-16-13-14-3-13 2-6 2 0 0zM0 0C4-12 16-13 14-3 13 2 6 2 0 0z" fill="#F28C28" stroke="#8A4300" stroke-width=".8"/><path d="M0 1C-4 10-12 11-11 5-10 2-5 1 0 1zM0 1C4 10 12 11 11 5 10 2 5 1 0 1z" fill="#FFB74D" stroke="#8A4300" stroke-width=".8"/><circle cx="-9" cy="-5" r="1.8" fill="#fff"/><circle cx="9" cy="-5" r="1.8" fill="#fff"/></g><ellipse cx="0" cy="0" rx="1.4" ry="7" fill="#3E2A14"/><path d="M0-7-2-11M0-7l2-4" stroke="#3E2A14" stroke-width=".8"/></svg>' },
    pepatung: { name: { bm: 'Pepatung', en: 'Dragonfly' }, info: { bm: 'Ini pepatung — ia memakan nyamuk! Pepatung ialah kawan kita.', en: 'This is a dragonfly — it eats mosquitoes! Dragonflies are our friends.' },
      svg: '<svg viewBox="-16 -14 32 28" aria-hidden="true"><g class="bug-wings"><ellipse cx="3" cy="-6" rx="3" ry="9" fill="#DFF6FF" fill-opacity=".8" stroke="#7FB" stroke-width=".5" transform="rotate(-70 3 -6)"/><ellipse cx="3" cy="6" rx="3" ry="9" fill="#DFF6FF" fill-opacity=".8" stroke="#7FB" stroke-width=".5" transform="rotate(70 3 6)"/></g><rect x="-15" y="-1.3" width="18" height="2.6" rx="1.3" fill="#1E88E5"/><ellipse cx="6" cy="0" rx="4.4" ry="2.8" fill="#1565C0"/><circle cx="11" cy="0" r="3" fill="#43A047"/></svg>' }
  };
  var AEDES_FACTS = [
    { bm: 'Pap! Belang hitam-putih pada badan dan kaki — itulah Aedes.', en: 'Swat! Black-and-white stripes on body and legs — that is Aedes.' },
    { bm: 'Pap! Aedes aktif menggigit pada waktu siang, terutamanya pagi dan petang.', en: 'Swat! Aedes bites during the day, especially morning and late afternoon.' },
    { bm: 'Pap! Hanya nyamuk betina yang menggigit — ia memerlukan darah untuk menghasilkan telur.', en: 'Swat! Only female mosquitoes bite — they need blood to produce eggs.' },
    { bm: 'Pap! Lindungi diri dengan ubat penghalau nyamuk serta baju berlengan dan seluar panjang.', en: 'Swat! Protect yourself with insect repellent, long sleeves and long trousers.' }
  ];

  function swatStage(sh, st) {
    var reduced = S.reducedMotion();
    sh.stat(T('Peringkat 4 · Pilih mod', 'Stage 4 · Choose a mode'));
    sh.body.innerHTML = '<p>' + esc(T('Nyamuk dan serangga lain terbang dalam ruang 3D — yang dekat nampak lebih besar. Ketik HANYA nyamuk Aedes (belang hitam-putih). Jangan ketik serangga lain.', 'Mosquitoes and other insects fly in 3D space — closer ones look bigger. Tap ONLY Aedes mosquitoes (black-and-white stripes). Do not tap other insects.')) + '</p>' +
      '<div class="bug-legend">' + ['aedes', 'culex', 'lebah', 'pepatung'].map(function (k) { return '<span class="bug-legend__i' + (k === 'aedes' ? ' is-target' : '') + '"><span class="bug-legend__svg">' + BUGS[k].svg + '</span>' + esc(L(BUGS[k].name)) + (k === 'aedes' ? ' ✓' : ' ✗') + '</span>'; }).join('') + '</div>' +
      '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn--accent btn--lg" data-mode="santai">🐢 ' + esc(T('Mod Santai (tiada had masa)', 'Relaxed mode (no time limit)')) + '</button>' +
      (reduced ? '' : '<button type="button" class="btn btn--lg" data-mode="cabaran">⚡ ' + esc(T('Mod Cabaran (45 saat)', 'Challenge mode (45 seconds)')) + '</button>') + '</div>' +
      (reduced ? '<p class="small muted">' + esc(T('Kurangkan pergerakan dihidupkan: serangga bergerak perlahan.', 'Reduce motion is on: insects move slowly.')) + '</p>' : '');
    sh.body.onclick = function (e) { var b = e.target.closest('[data-mode]'); if (b) play(b.getAttribute('data-mode')); };
    sh.body.querySelector('[data-mode]').focus({ preventScroll: true });

    function play(mode) {
      var GOAL = 8, timed = mode === 'cabaran', timeLeft = 45, caught = 0, mistakes = 0, over = false, factI = 0;
      var speed = reduced ? 0.12 : (timed ? 0.55 : 0.32);
      sh.body.innerHTML = '<div id="sw-bar"></div><div class="swat-arena" role="group" aria-label="' + esc(T('Ruang 3D dengan serangga terbang. Ketik nyamuk Aedes.', '3D space with flying insects. Tap the Aedes mosquitoes.')) + '">' +
        '<svg class="swat-bg" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="swSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E7F5FB"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient></defs>' +
        '<rect width="400" height="300" fill="url(#swSky)"/><path d="M0 170h400v130H0z" fill="#DCEFD3"/>' +
        '<g stroke="#B9D8AC" stroke-width="1.2">' + (function () { var o = ''; for (var i = -8; i <= 8; i++) o += '<path d="M' + (200 + i * 14) + ' 170 L' + (200 + i * 60) + ' 300"/>'; for (var j = 0; j < 6; j++) { var y = 170 + Math.pow(j / 6, 1.6) * 130; o += '<path d="M0 ' + y.toFixed(1) + 'H400"/>'; } return o; })() + '</g>' +
        '<rect x="20" y="96" width="70" height="74" fill="#FFF7E8" stroke="#8A6B4A" stroke-width="2"/><path d="M12 98 55 64 98 98z" fill="#D9734A"/><rect x="300" y="122" width="10" height="48" fill="#8A5A36"/><circle cx="305" cy="110" r="26" fill="#3FAE62"/><circle cx="350" cy="40" r="14" fill="#FFE0A8"/></svg>' +
        '<div class="swat-layer"></div><div class="swat-pop" aria-hidden="true"></div></div>' +
        '<div id="sw-fb" aria-live="polite"></div>' +
        '<div class="btn-row"><button type="button" class="btn btn--ghost" data-stop>' + esc(T('Berhenti', 'Stop')) + '</button></div>';
      G.toTop(sh.body);
      var arena = sh.body.querySelector('.swat-arena'), layer = arena.querySelector('.swat-layer'), pop = arena.querySelector('.swat-pop'), fb = sh.body.querySelector('#sw-fb');
      function stat() {
        sh.stat('Aedes ' + caught + '/' + GOAL + (timed ? ' · ⏱ ' + Math.ceil(timeLeft) + 's' : ''));
        sh.body.querySelector('#sw-bar').innerHTML = sh.bar(caught / GOAL);
      }
      stat();
      var bugs = [], nextId = 1;
      function spawn(kind) {
        var kinds = ['culex', 'lebah', 'rama', 'pepatung'];
        kind = kind || (Math.random() < 0.55 ? 'aedes' : kinds[Math.floor(Math.random() * kinds.length)]);
        var el = document.createElement('button');
        el.type = 'button'; el.className = 'bug bug--' + kind; el.setAttribute('data-k', kind);
        el.setAttribute('aria-label', L(BUGS[kind].name));
        el.innerHTML = BUGS[kind].svg;
        layer.appendChild(el);
        var b = { id: nextId++, k: kind, el: el,
          x: (Math.random() * 2 - 1) * 1.2, y: Math.random() * 0.9 - 0.25, z: Math.random() * 2.2,
          vx: (Math.random() * 2 - 1), vy: (Math.random() * 2 - 1) * 0.4, vz: (Math.random() * 2 - 1) * 0.8, ph: Math.random() * 6 };
        el._bug = b; bugs.push(b);
        return b;
      }
      for (var i = 0; i < 6; i++) spawn(i < 3 ? 'aedes' : null);
      function project(b, w, h) {
        var d = 2.6 + b.z, k = 2.4 / d;
        return { x: w / 2 + b.x * k * w * 0.42, y: h * 0.52 - b.y * k * h * 0.55, s: k };
      }
      var stop = S.M3.loop(function (dt, t) {
        if (over) return false;
        var w = arena.clientWidth, h = arena.clientHeight;
        if (timed) { timeLeft -= dt; if (timeLeft <= 0) { timeLeft = 0; stat(); end(); return false; } if (Math.floor(timeLeft * 10) % 5 === 0) stat(); }
        bugs.forEach(function (b) {
          b.ph += dt * 1.7;
          b.vx += Math.sin(b.ph * 1.3) * dt * 0.8; b.vy += Math.cos(b.ph) * dt * 0.5; b.vz += Math.sin(b.ph * 0.7) * dt * 0.6;
          var vl = Math.sqrt(b.vx * b.vx + b.vy * b.vy + b.vz * b.vz) || 1; b.vx /= vl; b.vy /= vl; b.vz /= vl;
          b.x += b.vx * speed * dt; b.y += b.vy * speed * dt * 0.6; b.z += b.vz * speed * dt;
          if (b.x < -1.3 || b.x > 1.3) b.vx *= -1; if (b.y < -0.45 || b.y > 0.75) b.vy *= -1; if (b.z < 0 || b.z > 2.6) b.vz *= -1;
          b.x = S.M3.clamp(b.x, -1.3, 1.3); b.y = S.M3.clamp(b.y, -0.45, 0.75); b.z = S.M3.clamp(b.z, 0, 2.6);
          var p = project(b, w, h), size = Math.max(46, 74 * p.s), flip = b.vx < 0 ? -1 : 1;
          b.el.style.transform = 'translate(' + (p.x - size / 2).toFixed(1) + 'px,' + (p.y - size / 2).toFixed(1) + 'px)';
          b.el.style.width = b.el.style.height = size.toFixed(0) + 'px';
          b.el.style.zIndex = String(100 - Math.round(b.z * 30));
          b.el.style.filter = b.z > 1.6 ? 'blur(.6px) saturate(.85)' : '';
          b.el.firstChild.style.transform = 'scaleX(' + flip + ')';
        });
      });
      G.onCleanup(stop);
      function burst(x, y, txt, ok) {
        pop.innerHTML = '<span class="swat-pop__t ' + (ok ? 'is-ok' : 'is-no') + '" style="left:' + x + 'px;top:' + y + 'px">' + esc(txt) + '</span>';
      }
      layer.addEventListener('click', function (e) {
        var el = e.target.closest('.bug'); if (!el || over) return;
        var b = el._bug, r = el.getBoundingClientRect(), ar = arena.getBoundingClientRect();
        var cx = r.left - ar.left + r.width / 2, cy = r.top - ar.top;
        if (b.k === 'aedes') {
          caught++; S.beep(true);
          burst(cx, cy, T('Pap!', 'Swat!'), true);
          fb.innerHTML = '<div class="feedback feedback--ok"><strong>' + icon('check') + esc(L(AEDES_FACTS[factI++ % AEDES_FACTS.length])) + '</strong></div>';
        } else {
          mistakes++; S.beep(false);
          burst(cx, cy, '✗', false);
          fb.innerHTML = '<div class="feedback feedback--no"><strong>' + icon('info') + esc(T('Bukan Aedes!', 'Not an Aedes!')) + '</strong>' + esc(L(BUGS[b.k].info)) + '</div>';
        }
        el.classList.add('is-hit');
        bugs = bugs.filter(function (x) { return x !== b; });
        setTimeout(function () { el.remove(); }, 260);
        var aedesLeft = bugs.filter(function (x) { return x.k === 'aedes'; }).length;
        spawn(aedesLeft < 2 ? 'aedes' : null);
        stat();
        if (caught >= GOAL) end();
      });
      sh.body.querySelector('[data-stop]').addEventListener('click', function () { over = true; stop(); sh.toMap(); });
      function end() {
        if (over) return; over = true; stop();
        var ok = caught >= (timed ? 5 : GOAL);
        if (!ok) {
          sh.stat('');
          sh.body.innerHTML = '<div class="result" role="status"><p class="result__score">Aedes ' + caught + ' / ' + GOAL + '</p><p>' + esc(T('Masa tamat! Tepuk sekurang-kurangnya 5 Aedes untuk lulus. Cuba lagi, atau pilih Mod Santai.', 'Time is up! Swat at least 5 Aedes to pass. Try again, or choose Relaxed mode.')) + '</p>' +
            '<div class="btn-row" style="justify-content:center"><button type="button" class="btn btn--accent" data-replay>' + icon('refresh') + esc(T('Cuba lagi', 'Try again')) + '</button><button type="button" class="btn btn--ghost" data-map>' + esc(T('Peta peringkat', 'Stage map')) + '</button></div></div>';
          sh.body.onclick = function (e) { if (e.target.closest('[data-replay]')) sh.toStage(4); else if (e.target.closest('[data-map]')) sh.toMap(); };
          sh.body.querySelector('[data-replay]').focus({ preventScroll: true });
          return;
        }
        var stars = mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1;
        if (timed && caught >= GOAL && mistakes <= 1) stars = 3;
        stageDone(sh, st, stars, caught, 0, T('Cegah gigitan: pakai baju berlengan panjang, guna ubat penghalau nyamuk, dan musnahkan tempat pembiakan setiap minggu. Jika demam, dapatkan rawatan segera.', 'Prevent bites: wear long sleeves, use repellent and destroy breeding sites every week. If you have a fever, seek treatment early.'));
      }
    }
  }

  function startStage(root, g, sh, n) {
    S.stopGame();
    var st = STAGES[n - 1]; if (!st) { stageMap(root, g, sh); return; }
    intro(sh, st, function () { if (st.n === 4) swatStage(sh, st); else searchStage(sh, st); });
  }

  G.RUN.aedes = function (root, g) {
    var sh = G.shell(root, g, T('Cari dan musnahkan tempat pembiakan nyamuk Aedes dalam 3 lokasi, kemudian tepuk nyamuk Aedes dalam ruang 3D.', 'Find and destroy Aedes breeding sites in 3 places, then swat Aedes mosquitoes in 3D space.'));
    sh.toMap = function () { S.stopGame(); stageMap(root, g, sh); };
    sh.toStage = function (n) { startStage(root, g, sh, n); };
    stageMap(root, g, sh);
  };
})();
