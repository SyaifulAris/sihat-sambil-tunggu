/* =========================================================
   PERMAINAN UNIT NCD PKD SEGAMAT (pautan luar)
   Sumber: https://sites.google.com/moh.gov.my/unitncd/permainan
   Pemilik kandungan: Unit Kawalan Penyakit Tidak Berjangkit (NCD),
   Pejabat Kesihatan Daerah Segamat.
   Permainan dihoskan di laman luar (Wordwall, Canva, Game Jolt) —
   ia dibuka dalam tab baharu dan memerlukan internet. Aplikasi ini
   tidak menghantar sebarang maklumat ke laman tersebut.
   Pautan disemak berfungsi pada 2 Disember 2026.
   Nota: pautan Wordwall ialah pautan "tugasan" yang meminta nama
   pemain sebelum mula (nama dihantar ke akaun Wordwall Unit NCD).
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var D = (S.data = S.data || {});

  D.ncdGames = {
    source: {
      unit: { bm: 'Unit Kawalan Penyakit Tidak Berjangkit (NCD), Pejabat Kesihatan Daerah Segamat', en: 'Non-Communicable Disease (NCD) Control Unit, Segamat District Health Office' },
      page: 'https://sites.google.com/moh.gov.my/unitncd/permainan',
      bulletin: 'https://sites.google.com/moh.gov.my/unitncd/buletin/2026',
      email: 'ncd_pkdsegamat@yahoo.com',
      phone: '07-931 3355',
      checked: '2026-12-02'
    },
    games: [
      { id: 'ncd-kenali', emoji: '🏃', platform: 'Wordwall', device: 'semua', name: true, url: 'https://wordwall.net/play/104292/582/138',
        title: { bm: 'Kenali NCD', en: 'Know NCDs' },
        desc: { bm: 'Lari ke jawapan yang betul dan elakkan musuh. Jaga nyawa anda!', en: 'Run to the correct answer and avoid the enemies. Watch your lives!' },
        aliases: ['ncd', 'penyakit tidak berjangkit', 'kenali ncd'] },
      { id: 'ncd-cari-kata', emoji: '🔎', platform: 'Wordwall', device: 'semua', name: true, url: 'https://wordwall.net/play/104033/497/460',
        title: { bm: 'Penyakit Tidak Berjangkit', en: 'Non-Communicable Diseases' },
        desc: { bm: 'Cari perkataan tersembunyi, kemudian pilih gambar yang sepadan.', en: 'Find the hidden words, then pick the matching pictures.' },
        aliases: ['cari kata', 'word search', 'penyakit tidak berjangkit'] },
      { id: 'ncd-diabetes', emoji: '🎈', platform: 'Wordwall', device: 'semua', name: true, url: 'https://wordwall.net/play/104029/342/201',
        title: { bm: 'Tanda-Tanda Diabetes', en: 'Signs of Diabetes' },
        desc: { bm: 'Pecahkan belon tanda diabetes dan bawa ke gerabak kereta api yang sepadan.', en: 'Pop the diabetes-sign balloons and guide them into the matching train carriage.' },
        aliases: ['diabetes', 'kencing manis', 'tanda diabetes', 'gula'] },
      { id: 'ncd-darah-tinggi', emoji: '🐹', platform: 'Wordwall', device: 'semua', name: true, url: 'https://wordwall.net/play/104046/010/996',
        title: { bm: 'Punca Darah Tinggi (Hipertensi)', en: 'Causes of High Blood Pressure' },
        desc: { bm: 'Ketuk tikus mondok yang menunjukkan punca darah tinggi.', en: 'Whack the moles that show causes of high blood pressure.' },
        aliases: ['darah tinggi', 'hipertensi', 'tekanan darah', 'high blood pressure'] },
      { id: 'ncd-teka', emoji: '🍉', platform: 'Wordwall', device: 'semua', name: true, url: 'https://wordwall.net/play/104291/309/277',
        title: { bm: 'Teka-Teki NCD', en: 'NCD Riddles' },
        desc: { bm: 'Baca teka-teki dan ketik buah terbang yang membawa jawapan betul.', en: 'Read the riddle and tap the flying fruit with the right answer.' },
        aliases: ['teka teki', 'riddle', 'jom teka'] },
      { id: 'ncd-stres', emoji: '🧘', platform: 'Wordwall', device: 'semua', name: true, url: 'https://wordwall.net/play/104323/260/579',
        title: { bm: 'Kaedah Menangani Stress', en: 'Ways to Manage Stress' },
        desc: { bm: 'Ingat 5 cara menangani stres yang terbang di skrin, kemudian pilih yang sepadan.', en: 'Remember 5 stress-management methods flying across the screen, then pick the matching ones.' },
        aliases: ['stres', 'stress', 'tekanan', 'kesihatan mental', 'tenang'] },
      { id: 'ncd-escape', emoji: '🔐', platform: 'Canva', device: 'semua', name: false, url: 'https://ncd-seg.my.canva.site/escape-room-ncd',
        title: { bm: 'Escape Room NCD', en: 'NCD Escape Room' },
        desc: { bm: 'Bilik lolos (escape room) interaktif tentang penyakit tidak berjangkit.', en: 'An interactive escape room about non-communicable diseases.' },
        aliases: ['escape room', 'bilik lolos', 'teka teki'] },
      { id: 'ncd-lari-bob', emoji: '🎮', platform: 'Game Jolt', device: 'pc', name: false, url: 'https://gamejolt.com/games/laribob/748971',
        title: { bm: 'Lari Bob!', en: 'Run Bob!' },
        desc: { bm: 'Permainan komputer untuk dimuat turun: buka laman, muat turun, ekstrak fail, kemudian pilih fail x64.', en: 'A downloadable computer game: open the page, download, extract the file, then choose the x64 file.' },
        aliases: ['lari bob', 'laribob', 'permainan komputer'] }
    ]
  };
})();
