/* =========================================================
   Teks antara muka (BM lalai, EN kedua) & mesej keselamatan
   Mesej keselamatan diletakkan di satu tempat supaya kekal
   konsisten dalam kedua-dua bahasa.
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});

  S.SAFETY = {
    disclaimer: {
      bm: 'Aplikasi ini disediakan untuk tujuan pendidikan dan promosi kesihatan sahaja. Maklumat yang diberikan tidak menggantikan pemeriksaan, diagnosis atau nasihat daripada pegawai perubatan atau profesional kesihatan. Sekiranya anda mengalami tanda bahaya atau kecemasan, sila maklumkan kepada petugas kesihatan dengan segera atau hubungi 999.',
      en: 'This application is provided for health education and health promotion purposes only. The information does not replace examination, diagnosis or advice from a medical officer or health professional. If you experience danger signs or an emergency, please inform a health worker immediately or call 999.'
    },
    alertStaff: {
      bm: 'Jika anda berada di klinik sekarang dan mengalami tanda bahaya, maklumkan kepada petugas kesihatan di kaunter dengan segera.',
      en: 'If you are at the clinic now and have danger signs, inform the health staff at the counter immediately.'
    },
    call999: {
      bm: 'Di luar klinik, hubungi 999 untuk bantuan kecemasan.',
      en: 'Outside the clinic, call 999 for emergency help.'
    },
    notExhaustive: {
      bm: 'Senarai ini bukan lengkap. Ketiadaan tanda yang disenaraikan TIDAK bermaksud keadaan anda selamat. Jika anda risau, dapatkan bantuan.',
      en: 'This list is not complete. Not having the listed signs does NOT mean you are safe. If you are worried, get help.'
    },
    notDiagnosis: {
      bm: 'Hasil carian ialah maklumat pendidikan, bukan diagnosis. Hanya doktor boleh menentukan keadaan kesihatan anda.',
      en: 'Search results are educational information, not a diagnosis. Only a doctor can determine your health condition.'
    },
    readingNote: {
      bm: 'Nilai yang anda masukkan hanya untuk penerokaan pendidikan dan TIDAK disimpan. Ini bukan diagnosis dan bukan nasihat rawatan. Satu bacaan sahaja tidak cukup untuk membuat diagnosis.',
      en: 'Values you enter are only for educational exploration and are NOT stored. This is not a diagnosis or treatment advice. A single reading is not enough to make a diagnosis.'
    },
    medNote: {
      bm: 'Jangan ubah dos, berhenti atau mula sebarang ubat tanpa nasihat doktor atau ahli farmasi. Ikut arahan pada label ubat anda.',
      en: 'Do not change the dose, stop or start any medicine without advice from a doctor or pharmacist. Follow the instructions on your medicine label.'
    },
    draft: {
      bm: 'Kandungan ini ialah DRAF dan sedang menunggu semakan klinikal. Rujuk petugas kesihatan untuk nasihat.',
      en: 'This content is a DRAFT pending clinical review. Consult a health worker for advice.'
    },
    mentalCrisis: {
      bm: 'Jika anda atau seseorang berada dalam bahaya segera, hubungi 999. Untuk sokongan emosi: Talian HEAL 15555 (KKM, setiap hari 8 pagi–12 tengah malam) atau Befrienders KL 03-7627 2929 (24 jam).',
      en: 'If you or someone is in immediate danger, call 999. For emotional support: Talian HEAL 15555 (MOH, daily 8am–midnight) or Befrienders KL 03-7627 2929 (24 hours).'
    }
  };

  S.STR = {
    bm: {
      skip: 'Langkau ke kandungan',
      home: 'Utama', search: 'Cari', play: 'Main', emergency: 'Kecemasan', settings: 'Tetapan', back: 'Kembali',
      lang: 'Bahasa', langShort: 'EN',
      welcomeTitle: 'Selamat datang!',
      welcomeMsg: 'Sementara menunggu giliran berjumpa doktor, jom tambah pengetahuan dan belajar cara menjaga kesihatan anda dan keluarga.',
      wantPlay: 'Saya ingin bermain', readToMe: '🔊 Bacakan kepada saya', stopReading: 'Berhenti membaca',
      searchLabel: 'Cari maklumat kesihatan',
      searchPh: 'Apakah penyakit atau maklumat kesihatan yang anda ingin tahu?',
      searchBtn: 'Cari',
      whatToDo: 'Apa yang anda ingin lakukan?',
      mod_cari: 'Cari Penyakit', mod_cari_d: 'Kenali penyakit & cara mencegah',
      mod_belajar: 'Jom Belajar Kesihatan', mod_belajar_d: 'Topik mengikut kategori',
      mod_main: 'Permainan Kesihatan', mod_main_d: '10 permainan santai',
      mod_bacaan: 'Kenali Bacaan Kesihatan Anda', mod_bacaan_d: 'Tekanan darah, gula, BMI',
      mod_ubat: 'Kenali Ubat Anda', mod_ubat_d: 'Guna ubat dengan selamat',
      mod_mitos: 'Mitos atau Fakta?', mod_mitos_d: 'Uji pengetahuan anda',
      mod_kecemasan: 'Kenali Tanda Bahaya', mod_kecemasan_d: 'Bila perlu rawatan segera?',
      mod_klinik: 'Kenali Perkhidmatan Klinik Kesihatan', mod_klinik_d: 'Servis & persediaan',
      mod_tip: 'Tip Kesihatan Hari Ini', mod_tip_d: 'Satu tip baharu setiap hari',
      tipToday: 'Tip Kesihatan Hari Ini', moreTips: 'Lihat tip lain',
      myProgress: 'Pencapaian saya', points: 'Mata', topicsExplored: 'Topik diterokai', quizzesDone: 'Kuiz selesai', badges: 'Lencana',
      disclaimerTitle: 'Penafian',
      designedBy: 'Reka bentuk oleh',
      about: 'Tentang aplikasi', references: 'Rujukan', privacy: 'Privasi',
      notFound: 'Halaman tidak ditemui', notFoundMsg: 'Maaf, halaman ini tiada. Sila kembali ke laman utama.',
      draftChip: 'Draf – menunggu semakan klinikal', sourceChip: 'Sumber dirujuk',
      results: 'Hasil carian', noResults: 'Tiada padanan ditemui. Cuba perkataan lain, contohnya “darah tinggi”, “denggi” atau “gigi”.',
      suggestions: 'Cadangan carian',
      related: 'Maklumat berkaitan',
      quiz: 'Kuiz ringkas', correct: 'Betul!', notQuite: 'Hampir! Jawapan yang tepat:',
      next: 'Seterusnya', finish: 'Selesai', restart: 'Mula semula', exit: 'Keluar', playAgain: 'Main lagi', otherGames: 'Permainan lain',
      question: 'Soalan', score: 'Markah', minutes: 'minit',
      textSize: 'Saiz tulisan', normal: 'Normal', large: 'Besar', xlarge: 'Sangat Besar',
      contrast: 'Kontras tinggi', motion: 'Kurangkan pergerakan', sound: 'Bunyi permainan', on: 'Hidup', off: 'Tutup',
      deleteData: 'Padam semua data saya', deleteConfirm: 'Padam nama, klinik, tetapan dan kemajuan permainan pada peranti ini? Tindakan ini tidak boleh dibatalkan.',
      deleted: 'Semua data tempatan telah dipadam.',
      ttsUnsupported: 'Maaf, fungsi bacaan suara tidak disokong oleh pelayar ini.',
      ttsNoMalay: 'Suara Bahasa Melayu tidak ditemui pada peranti ini. Bacaan menggunakan suara lain yang tersedia — sebutan mungkin kurang tepat.',
      ttsReading: 'Sedang membaca…',
      ttsError: 'Maaf, bacaan suara tidak dapat dimainkan pada peranti ini. Sila semak tetapan suara (text-to-speech) telefon anda atau baca teks di skrin.',
      callNow: 'Hubungi 999',
      learnCats: 'Pilih kategori',
      sections: { what: 'Apakah penyakit ini?', cause: 'Apakah puncanya?', symptoms: 'Apakah tanda dan gejalanya?', risk: 'Siapakah yang berisiko?', spread: 'Bagaimana penyakit ini merebak?', prevent: 'Bagaimana ia boleh dicegah?', complications: 'Apakah komplikasinya?', treatment: 'Apakah rawatan secara umum?', seeDoctor: 'Bilakah perlu berjumpa doktor?', redFlags: 'Tanda bahaya — perlukan rawatan segera', ask: 'Soalan yang boleh ditanya kepada doktor', quiz: 'Kuiz ringkas', refs: 'Rujukan dan status semakan' },
      reviewStatus: 'Status semakan', reviewDate: 'Tarikh semakan', notReviewed: 'Belum disemak secara klinikal',
      urlVerified: 'Pautan disemak', urlUnverified: 'Pautan perlu disahkan',
      langNoteBm: 'Kandungan terperinci ini dalam Bahasa Melayu.',
      badgeEarned: 'Tahniah! Lencana baharu:',
      pointsEarned: 'mata diperoleh'
    },
    en: {
      skip: 'Skip to content',
      home: 'Home', search: 'Search', play: 'Play', emergency: 'Emergency', settings: 'Settings', back: 'Back',
      lang: 'Language', langShort: 'BM',
      welcomeTitle: 'Welcome!',
      welcomeMsg: 'While waiting for your turn to see the doctor, let’s learn how to look after your health and your family’s.',
      wantPlay: 'I want to play', readToMe: '🔊 Read to me', stopReading: 'Stop reading',
      searchLabel: 'Search health information',
      searchPh: 'What disease or health information would you like to know?',
      searchBtn: 'Search',
      whatToDo: 'What would you like to do?',
      mod_cari: 'Find a Disease', mod_cari_d: 'Learn about diseases & prevention',
      mod_belajar: 'Let’s Learn About Health', mod_belajar_d: 'Topics by category',
      mod_main: 'Health Games', mod_main_d: '10 relaxing games',
      mod_bacaan: 'Understand Your Health Readings', mod_bacaan_d: 'Blood pressure, sugar, BMI',
      mod_ubat: 'Know Your Medicines', mod_ubat_d: 'Use medicines safely',
      mod_mitos: 'Myth or Fact?', mod_mitos_d: 'Test your knowledge',
      mod_kecemasan: 'Know the Danger Signs', mod_kecemasan_d: 'When to get urgent care?',
      mod_klinik: 'Know Your Health Clinic Services', mod_klinik_d: 'Services & preparation',
      mod_tip: 'Today’s Health Tip', mod_tip_d: 'A new tip every day',
      tipToday: 'Today’s Health Tip', moreTips: 'See more tips',
      myProgress: 'My progress', points: 'Points', topicsExplored: 'Topics explored', quizzesDone: 'Quizzes done', badges: 'Badges',
      disclaimerTitle: 'Disclaimer',
      designedBy: 'Designed by',
      about: 'About this app', references: 'References', privacy: 'Privacy',
      notFound: 'Page not found', notFoundMsg: 'Sorry, this page does not exist. Please return to the home page.',
      draftChip: 'Draft – pending clinical review', sourceChip: 'Source referenced',
      results: 'Search results', noResults: 'No match found. Try other words, e.g. “high blood pressure”, “dengue” or “teeth”.',
      suggestions: 'Search suggestions',
      related: 'Related information',
      quiz: 'Short quiz', correct: 'Correct!', notQuite: 'Almost! The correct answer:',
      next: 'Next', finish: 'Finish', restart: 'Restart', exit: 'Exit', playAgain: 'Play again', otherGames: 'Other games',
      question: 'Question', score: 'Score', minutes: 'min',
      textSize: 'Text size', normal: 'Normal', large: 'Large', xlarge: 'Extra Large',
      contrast: 'High contrast', motion: 'Reduce motion', sound: 'Game sound', on: 'On', off: 'Off',
      deleteData: 'Delete all my data', deleteConfirm: 'Delete your name, clinic, settings and game progress on this device? This cannot be undone.',
      deleted: 'All local data has been deleted.',
      ttsUnsupported: 'Sorry, read-aloud is not supported in this browser.',
      ttsNoMalay: 'No Malay voice found on this device. Reading with another available voice — pronunciation may be less accurate.',
      ttsReading: 'Reading…',
      ttsError: 'Sorry, read-aloud could not play on this device. Please check your phone’s text-to-speech settings or read the text on screen.',
      callNow: 'Call 999',
      learnCats: 'Choose a category',
      sections: { what: 'What is this condition?', cause: 'What causes it?', symptoms: 'Signs and symptoms', risk: 'Who is at risk?', spread: 'How does it spread?', prevent: 'How can it be prevented?', complications: 'Complications', treatment: 'General treatment', seeDoctor: 'When to see a doctor?', redFlags: 'Danger signs — need urgent care', ask: 'Questions to ask your doctor', quiz: 'Short quiz', refs: 'References and review status' },
      reviewStatus: 'Review status', reviewDate: 'Review date', notReviewed: 'Not yet clinically reviewed',
      urlVerified: 'Link checked', urlUnverified: 'Link needs verification',
      langNoteBm: 'Detailed content is in Bahasa Melayu (English version pending).',
      badgeEarned: 'Congratulations! New badge:',
      pointsEarned: 'points earned'
    }
  };

  S.lang = function () { return (S.prefs && S.prefs.lang) || 'bm'; };
  /* Teks antara muka */
  S.t = function (key) {
    var lang = S.lang();
    var parts = key.split('.');
    var v = S.STR[lang];
    for (var i = 0; i < parts.length && v != null; i++) v = v[parts[i]];
    if (v == null) { v = S.STR.bm; for (var j = 0; j < parts.length && v != null; j++) v = v[parts[j]]; }
    return v == null ? key : v;
  };
  /* Kandungan dwibahasa: {bm, en} atau rentetan BM */
  S.L = function (obj) {
    if (obj == null) return '';
    if (typeof obj === 'string' || Array.isArray(obj)) return obj;
    return obj[S.lang()] != null ? obj[S.lang()] : obj.bm;
  };
  S.safety = function (k) { return S.L(S.SAFETY[k]); };
})();
