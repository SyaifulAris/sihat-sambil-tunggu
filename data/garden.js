/* =========================================================
   KANDUNGAN: Taman Minda Hijau (permainan kesejahteraan mental)
   Status: DRAF — perlu semakan Pegawai Psikologi / Pakar Psikiatri /
   Pegawai Perubatan sebelum digunakan secara rasmi.
   Prinsip: aktiviti ringkas, selamat dan umum (bukan terapi).
   Tiada input pengguna yang disimpan (pilihan syukur dsb. tidak direkod).
   ========================================================= */
(function () {
  'use strict';
  var S = (window.SST = window.SST || {});
  var D = (S.data = S.data || {});

  /* Jenis pokok. kind: 'bunga' atau 'buah'. Warna dalam hex. */
  D.gardenPlants = [
    { id: 'bungaraya', emoji: '🌺', kind: 'bunga', name: { bm: 'Bunga Raya', en: 'Hibiscus' },
      fact: { bm: 'Bunga raya ialah bunga kebangsaan Malaysia.', en: 'The hibiscus is Malaysia’s national flower.' },
      leaf: '#3E8E41', leaf2: '#2E7031', stem: '#6B4F2A', bloom: '#D7263D', center: '#F9C80E', height: 2.3 },
    { id: 'limau', emoji: '🍋', kind: 'buah', name: { bm: 'Limau Kasturi', en: 'Calamansi Lime' },
      fact: { bm: 'Limau kasturi mudah ditanam dalam pasu di rumah dan buahnya digunakan dalam masakan.', en: 'Calamansi grows easily in a pot at home and its fruit is used in cooking.' },
      leaf: '#2F7D32', leaf2: '#1F5E23', stem: '#5D4A32', bloom: '#F39C12', unripe: '#7CB342', height: 2.1 },
    { id: 'cili', emoji: '🌶️', kind: 'buah', name: { bm: 'Pokok Cili', en: 'Chilli Plant' },
      fact: { bm: 'Pokok cili boleh ditanam dalam pasu kecil di beranda yang mendapat cahaya matahari.', en: 'Chilli plants grow well in small pots on a sunny balcony.' },
      leaf: '#43A047', leaf2: '#2E7D32', stem: '#4E6B2F', bloom: '#D62828', unripe: '#66BB6A', height: 1.9 }
  ];

  D.gardenStages = [
    { bm: 'Biji benih', en: 'Seed' }, { bm: 'Bercambah', en: 'Sprouting' }, { bm: 'Anak pokok', en: 'Seedling' },
    { bm: 'Berdaun', en: 'Leafy' }, { bm: 'Rimbun', en: 'Bushy' }, { bm: 'Berkuntum', en: 'Budding' }, { bm: 'Berbunga / Berbuah!', en: 'Flowering / Fruiting!' }
  ];

  /* Pingat: diberi apabila pokok mencapai peringkat tertentu */
  D.gardenMedals = [
    { id: 'gangsa', at: 3, tone: 'bronze', name: { bm: 'Pingat Gangsa', en: 'Bronze Medal' }, why: { bm: 'Daun pertama tumbuh!', en: 'The first leaves have grown!' } },
    { id: 'perak', at: 5, tone: 'silver', name: { bm: 'Pingat Perak', en: 'Silver Medal' }, why: { bm: 'Kuntum mula muncul!', en: 'Buds are appearing!' } },
    { id: 'emas', at: 6, tone: 'gold', name: { bm: 'Pingat Emas', en: 'Gold Medal' }, why: { bm: 'Pokok anda berbunga atau berbuah!', en: 'Your plant is flowering or fruiting!' } }
  ];

  /* Lima aktiviti penjagaan pokok + kesejahteraan minda */
  D.gardenActs = [
    { id: 'siram', emoji: '💧', label: { bm: 'Siram air', en: 'Water' }, sub: { bm: 'Pernafasan tenang', en: 'Calm breathing' } },
    { id: 'cahaya', emoji: '☀️', label: { bm: 'Cahaya matahari', en: 'Sunlight' }, sub: { bm: 'Saat bersyukur', en: 'Gratitude moment' } },
    { id: 'baja', emoji: '🌱', label: { bm: 'Baja', en: 'Fertiliser' }, sub: { bm: 'Minda bijak', en: 'Mind quiz' } },
    { id: 'udara', emoji: '🍃', label: { bm: 'Udara segar', en: 'Fresh air' }, sub: { bm: 'Regangan ringkas', en: 'Gentle stretch' } },
    { id: 'kasih', emoji: '🤝', label: { bm: 'Kasih sayang', en: 'Care' }, sub: { bm: 'Hubungi seseorang', en: 'Reach out' } }
  ];

  /* Pernafasan: tarik 4 saat, hembus 6 saat (hembusan lebih panjang) × 3 kitaran */
  D.gardenBreath = { cycles: 3, inhale: 4, exhale: 6,
    safety: { bm: 'Jika rasa pening atau tidak selesa, berhenti dan bernafas seperti biasa.', en: 'If you feel dizzy or uncomfortable, stop and breathe normally.' } };

  D.gardenGratitude = [
    { bm: 'Keluarga', en: 'Family' }, { bm: 'Kesihatan hari ini', en: 'Today’s health' }, { bm: 'Kawan', en: 'Friends' }, { bm: 'Makanan', en: 'Food' },
    { bm: 'Tempat tinggal', en: 'A home' }, { bm: 'Kepercayaan / agama', en: 'Faith' }, { bm: 'Alam semula jadi', en: 'Nature' }, { bm: 'Petugas kesihatan', en: 'Health workers' },
    { bm: 'Tidur yang lena', en: 'Good sleep' }, { bm: 'Senyuman seseorang', en: 'Someone’s smile' }
  ];

  D.gardenStretch = [
    { bm: 'Duduk tegak. Angkat kedua-dua bahu ke arah telinga, tahan 3 saat, kemudian lepaskan perlahan. Ulang 3 kali.', en: 'Sit upright. Lift both shoulders towards your ears, hold 3 seconds, then relax slowly. Repeat 3 times.' },
    { bm: 'Putar bahu perlahan ke belakang 5 kali.', en: 'Roll your shoulders slowly backwards 5 times.' },
    { bm: 'Genggam kedua-dua tangan, kemudian buka dan regangkan jari. Ulang 5 kali.', en: 'Make two fists, then open and stretch your fingers. Repeat 5 times.' },
    { bm: 'Angkat sedikit kaki dan pusingkan buku lali ke kiri dan ke kanan, 5 kali setiap arah.', en: 'Lift one foot slightly and circle the ankle left and right, 5 times each way.' }
  ];
  D.gardenStretchSafety = { bm: 'Buat perlahan-lahan. Berhenti jika sakit atau tidak selesa.', en: 'Go slowly. Stop if it hurts or feels uncomfortable.' };

  D.gardenConnect = [
    { bm: 'Ahli keluarga', en: 'A family member' }, { bm: 'Kawan lama', en: 'An old friend' }, { bm: 'Jiran', en: 'A neighbour' },
    { bm: 'Rakan sekerja', en: 'A colleague' }, { bm: 'Pemimpin agama / komuniti', en: 'A faith or community leader' }
  ];

  /* Kuiz minda: s = kenyataan, fact = benar/salah, e = penerangan */
  D.gardenQuiz = [
    { s: { bm: 'Masalah kesihatan mental ialah tanda seseorang itu lemah.', en: 'Mental health problems are a sign of weakness.' }, fact: false,
      e: { bm: 'Mitos. Masalah kesihatan mental boleh berlaku kepada sesiapa sahaja dan boleh dirawat.', en: 'Myth. Mental health problems can happen to anyone and can be treated.' } },
    { s: { bm: 'Bercakap dengan orang yang dipercayai boleh membantu meringankan beban perasaan.', en: 'Talking to someone you trust can help lighten your feelings.' }, fact: true,
      e: { bm: 'Fakta. Berkongsi perasaan membantu kita rasa disokong dan tidak keseorangan.', en: 'Fact. Sharing feelings helps us feel supported and less alone.' } },
    { s: { bm: 'Bersenam atau bergerak aktif secara berkala boleh membantu memperbaiki mood.', en: 'Regular exercise or being active can help improve mood.' }, fact: true,
      e: { bm: 'Fakta. Aktiviti fizikal membantu mengurangkan stres dan menyokong kesihatan mental.', en: 'Fact. Physical activity helps reduce stress and supports mental health.' } },
    { s: { bm: 'Perasaan sedih yang berpanjangan akan hilang sendiri, jadi tidak perlu dapatkan bantuan.', en: 'Long-lasting sadness will go away by itself, so there is no need to seek help.' }, fact: false,
      e: { bm: 'Mitos. Jika perasaan sedih berlarutan atau mengganggu kehidupan harian, berjumpalah dengan doktor atau kaunselor.', en: 'Myth. If sadness lasts or affects daily life, see a doctor or counsellor.' } },
    { s: { bm: 'Meluangkan masa di kawasan hijau atau alam semula jadi boleh membantu menenangkan fikiran.', en: 'Spending time in green spaces or nature can help calm the mind.' }, fact: true,
      e: { bm: 'Fakta. Kawasan hijau dikaitkan dengan stres yang lebih rendah dan kesejahteraan yang lebih baik.', en: 'Fact. Green spaces are linked with lower stress and better wellbeing.' } },
    { s: { bm: 'Hanya orang dewasa yang boleh mengalami masalah kesihatan mental.', en: 'Only adults can have mental health problems.' }, fact: false,
      e: { bm: 'Mitos. Kanak-kanak, remaja dan warga emas juga boleh terjejas.', en: 'Myth. Children, teenagers and older people can be affected too.' } },
    { s: { bm: 'Bernafas perlahan dengan hembusan yang panjang boleh membantu badan berasa lebih tenang.', en: 'Breathing slowly with a long out-breath can help the body feel calmer.' }, fact: true,
      e: { bm: 'Fakta. Pernafasan perlahan membantu menenangkan tindak balas tekanan badan.', en: 'Fact. Slow breathing helps calm the body’s stress response.' } },
    { s: { bm: 'Tidur yang cukup tiada kaitan dengan kesihatan mental.', en: 'Getting enough sleep has nothing to do with mental health.' }, fact: false,
      e: { bm: 'Mitos. Kurang tidur boleh menjejaskan mood, tumpuan dan daya tahan terhadap stres.', en: 'Myth. Poor sleep can affect mood, focus and how we cope with stress.' } },
    { s: { bm: 'Merokok atau minum alkohol ialah cara yang baik untuk mengurangkan stres.', en: 'Smoking or drinking alcohol is a good way to reduce stress.' }, fact: false,
      e: { bm: 'Mitos. Kesannya hanya sementara dan boleh memburukkan kesihatan fizikal serta mental.', en: 'Myth. The effect is short-lived and can harm both physical and mental health.' } },
    { s: { bm: 'Meminta bantuan profesional ialah langkah yang berani dan bijak.', en: 'Asking for professional help is a brave and wise step.' }, fact: true,
      e: { bm: 'Fakta. Doktor, kaunselor dan talian sokongan sedia membantu.', en: 'Fact. Doctors, counsellors and support lines are there to help.' } },
    { s: { bm: 'Berbuat baik kepada orang lain juga boleh membuatkan kita berasa lebih gembira.', en: 'Being kind to others can also make us feel happier.' }, fact: true,
      e: { bm: 'Fakta. Kebaikan dan hubungan sosial menyokong kesejahteraan diri.', en: 'Fact. Kindness and social connection support our own wellbeing.' } },
    { s: { bm: 'Stres sentiasa buruk dan mesti dielakkan sepenuhnya.', en: 'Stress is always bad and must be avoided completely.' }, fact: false,
      e: { bm: 'Mitos. Sedikit stres adalah normal. Yang penting ialah cara kita menguruskannya dan mendapatkan bantuan jika ia berlebihan.', en: 'Myth. Some stress is normal. What matters is how we manage it and getting help when it becomes too much.' } }
  ];
})();
