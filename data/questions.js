/* =========================================================
   BANK SOALAN & KANDUNGAN PERMAINAN
   - questions : Kuiz 60 Saat & Roda Ilmu (d: 1 Mudah, 2 Sederhana, 3 Mencabar)
   - myths     : Mitos atau Fakta?
   - detective : Detektif Kesihatan
   - pairs     : Padankan Penyakit
   - foodDuels : Pilih Makanan Sihat
   - plateFoods: Jom Bina Pinggan Sihat
   - handwash  : Jom Cuci Tangan
   - fastQuiz  : Kenali Tanda Strok
   Format soalan: { q, o:[pilihan], a: indeks jawapan betul, e: penerangan }
   Pilihan dipaparkan secara rawak semasa permainan.
   ========================================================= */
window.SST = window.SST || {};
SST.data = SST.data || {};

SST.data.quizCats = [
  { id: 'makan', emoji: '🥗', color: '#DDF3E3', name: { bm: 'Pemakanan', en: 'Nutrition' }, short: { bm: 'Makan', en: 'Food' } },
  { id: 'aktif', emoji: '🏃', color: '#FFE6CC', name: { bm: 'Aktiviti Fizikal', en: 'Physical Activity' }, short: { bm: 'Aktif', en: 'Active' } },
  { id: 'jangkit', emoji: '🦠', color: '#FBE3E1', name: { bm: 'Penyakit Berjangkit', en: 'Infections' }, short: { bm: 'Jangkitan', en: 'Infection' } },
  { id: 'kronik', emoji: '❤️', color: '#D7EFEC', name: { bm: 'Penyakit Kronik', en: 'Chronic Disease' }, short: { bm: 'Kronik', en: 'Chronic' } },
  { id: 'mental', emoji: '🧠', color: '#DCEBFA', name: { bm: 'Kesihatan Mental', en: 'Mental Health' }, short: { bm: 'Mental', en: 'Mental' } },
  { id: 'ibuanak', emoji: '🤱', color: '#EDE5FA', name: { bm: 'Ibu dan Anak', en: 'Mother & Child' }, short: { bm: 'Ibu & Anak', en: 'Mum & Baby' } },
  { id: 'emas', emoji: '👴', color: '#FFF4CC', name: { bm: 'Warga Emas', en: 'Older People' }, short: { bm: 'Warga Emas', en: 'Elderly' } },
  { id: 'ubat', emoji: '💊', color: '#F1E4F7', name: { bm: 'Keselamatan Ubat', en: 'Medicine Safety' }, short: { bm: 'Ubat', en: 'Medicine' } }
];

(function () {
  var Q = [];
  function add(cat, d, q, o, e) { Q.push({ id: cat + '-' + (Q.length + 1), cat: cat, d: d, q: q, o: o, a: 0, e: e }); }

  /* ---- Pemakanan ---- */
  add('makan', 1, 'Menurut Pinggan Sihat Malaysia, berapa bahagian pinggan patut diisi dengan sayur dan buah?', ['Separuh', 'Suku', 'Tiada langsung'], 'Konsep Suku-Suku-Separuh: separuh pinggan sayur dan buah, suku karbohidrat dan suku protein.');
  add('makan', 1, 'Minuman manakah paling sihat untuk diminum setiap hari?', ['Air kosong', 'Air bergas', 'Air sirap'], 'Air kosong tiada gula dan tiada kalori.');
  add('makan', 1, 'Nasi, mi dan roti tergolong dalam kumpulan makanan apa?', ['Karbohidrat (bijirin)', 'Protein', 'Sayur-sayuran'], 'Ia sumber tenaga utama. Isi suku pinggan dengan karbohidrat.');
  add('makan', 1, 'Ikan, ayam, telur dan kekacang ialah sumber...', ['Protein', 'Gula', 'Garam'], 'Protein membina dan membaiki tisu badan. Isi suku pinggan dengan protein.');
  add('makan', 2, 'Pilihan karbohidrat manakah lebih kaya dengan serat?', ['Roti mil penuh', 'Roti putih', 'Kuih bergula'], 'Bijirin penuh lebih berserat dan membantu kenyang lebih lama.');
  add('makan', 2, 'Cara memasak manakah menggunakan kurang minyak?', ['Mengukus', 'Menggoreng', 'Menggoreng rangup'], 'Mengukus, merebus dan membakar menggunakan kurang minyak.');
  add('makan', 2, 'Bagaimanakah cara mengurangkan garam dalam masakan?', ['Gunakan herba dan rempah untuk menambah rasa', 'Tambah lebih kicap', 'Tambah serbuk perasa'], 'Herba dan rempah memberi rasa tanpa menambah garam.');
  add('makan', 2, 'Apakah risiko kerap mengambil minuman manis?', ['Berat badan bertambah dan risiko diabetes', 'Tulang menjadi lebih kuat', 'Penglihatan lebih tajam'], 'Minuman manis tinggi gula dan kalori.');
  add('makan', 3, 'Gula tersembunyi banyak terdapat dalam...', ['Minuman berperisa dan sos botol', 'Sayur hijau', 'Air kosong'], 'Baca label makanan — banyak minuman dan sos mengandungi gula tambahan.');
  add('makan', 3, 'Dalam Pinggan Sihat Malaysia, ubi-ubian diletakkan dalam kumpulan apa?', ['Karbohidrat (bijirin dan ubi)', 'Sayur-sayuran', 'Protein'], 'Ubi seperti keledek dan kentang ialah sumber karbohidrat, jadi letak di suku pinggan karbohidrat.');
  add('makan', 3, 'Mengapakah buah segar lebih baik daripada jus buah?', ['Buah segar mempunyai serat dan kurang gula bebas', 'Jus lebih berserat', 'Tiada beza'], 'Serat dalam buah segar membantu kawalan gula darah dan rasa kenyang.');
  add('makan', 3, 'Lemak manakah pilihan yang lebih sihat?', ['Minyak sayuran tidak tepu dalam jumlah sederhana', 'Lemak trans dalam makanan diproses', 'Minyak yang digunakan berulang kali'], 'Pilih minyak tidak tepu secara sederhana; hadkan lemak trans dan minyak terpakai berulang kali.');

  /* ---- Aktiviti fizikal ---- */
  add('aktif', 1, 'Yang manakah contoh aktiviti fizikal sederhana?', ['Berjalan pantas', 'Menonton TV', 'Tidur'], 'Berjalan pantas meningkatkan kadar nadi dan pernafasan secara sederhana.');
  add('aktif', 1, 'Apakah manfaat aktiviti fizikal?', ['Menguatkan jantung dan otot', 'Menambah stres', 'Melemahkan tulang'], 'Aktiviti fizikal baik untuk jantung, otot, tulang dan minda.');
  add('aktif', 1, 'Selepas duduk lama, apakah yang baik dilakukan?', ['Bangun dan bergerak seketika', 'Terus duduk', 'Tidur'], 'Kurangkan masa duduk dengan bergerak sekali-sekala.');
  add('aktif', 1, 'Aktiviti manakah sesuai dilakukan sambil menunggu di klinik?', ['Regangan ringan di tempat duduk', 'Lari pecut', 'Angkat berat'], 'Regangan ringan selamat dan membantu melegakan otot.');
  add('aktif', 2, 'Berapa minit aktiviti fizikal sederhana disyorkan WHO untuk orang dewasa setiap minggu?', ['Sekurang-kurangnya 150 minit', '10 minit', 'Tidak perlu langsung'], 'WHO mengesyorkan sekurang-kurangnya 150 minit aktiviti sederhana seminggu bagi orang dewasa.');
  add('aktif', 2, 'Bagaimanakah mengenal aktiviti berintensiti sederhana?', ['Masih boleh bercakap tetapi tidak boleh menyanyi', 'Tidak dapat bernafas langsung', 'Tiada perubahan pada pernafasan'], 'Ujian bercakap: anda masih boleh bercakap tetapi agak tercungap.');
  add('aktif', 2, 'Latihan kekuatan otot disyorkan sekurang-kurangnya...', ['2 hari seminggu', 'Sekali setahun', 'Tidak perlu'], 'Latihan kekuatan sekurang-kurangnya 2 hari seminggu membantu otot dan tulang.');
  add('aktif', 2, 'Apakah yang perlu dilakukan sebelum bersenam?', ['Memanaskan badan', 'Makan hidangan berat', 'Minum minuman bergas'], 'Memanaskan badan menyediakan otot dan sendi serta mengurangkan risiko kecederaan.');
  add('aktif', 3, 'Warga emas digalakkan melakukan aktiviti apa untuk mencegah jatuh?', ['Latihan keseimbangan dan kekuatan', 'Duduk sepanjang hari', 'Berjalan dalam gelap'], 'Latihan keseimbangan dan kekuatan mengurangkan risiko jatuh.');
  add('aktif', 3, 'Kanak-kanak dan remaja (5–17 tahun) disyorkan aktif secara purata berapa lama sehari?', ['Sekurang-kurangnya 60 minit', '5 minit', 'Tidak perlu'], 'WHO mengesyorkan purata sekurang-kurangnya 60 minit aktiviti sederhana hingga cergas sehari.');
  add('aktif', 3, 'Pesakit diabetes yang menggunakan insulin perlu berhati-hati semasa bersenam kerana risiko...', ['Gula darah rendah', 'Rambut gugur', 'Gigi berlubang'], 'Senaman menurunkan gula darah. Bawa sumber gula dan ikut nasihat doktor.');
  add('aktif', 3, 'Tanda manakah bermaksud anda perlu berhenti bersenam dan dapatkan bantuan?', ['Sakit dada atau sesak nafas luar biasa', 'Berpeluh sedikit', 'Nadi meningkat sedikit'], 'Sakit dada atau sesak nafas luar biasa boleh menandakan masalah jantung.');

  /* ---- Penyakit berjangkit ---- */
  add('jangkit', 1, 'Cara paling mudah mencegah jangkitan ialah...', ['Mencuci tangan dengan sabun', 'Berkongsi tuala', 'Tidak mandi'], 'Mencuci tangan dengan sabun dan air membuang kuman.');
  add('jangkit', 1, 'Nyamuk yang membawa virus denggi ialah nyamuk...', ['Aedes', 'Culex', 'Anopheles'], 'Nyamuk Aedes membawa denggi; Anopheles membawa malaria.');
  add('jangkit', 1, 'Apabila batuk atau bersin, kita patut...', ['Tutup mulut dengan tisu atau lengan', 'Batuk ke arah orang lain', 'Tidak perlu tutup'], 'Menutup mulut mengurangkan penyebaran titisan berkuman.');
  add('jangkit', 1, 'Penyakit manakah merebak melalui udara apabila pesakit batuk?', ['Tuberkulosis (TB)', 'Gigi berlubang', 'Gout'], 'TB paru-paru merebak melalui udara.');
  add('jangkit', 2, 'Yang manakah boleh menjadi tempat pembiakan nyamuk Aedes?', ['Piring pasu bunga yang bertakung air', 'Tong air yang bertutup rapat', 'Lantai yang kering'], 'Aedes bertelur dalam air bertakung yang bersih, walaupun sedikit.');
  add('jangkit', 2, 'Antibiotik berkesan untuk merawat...', ['Jangkitan bakteria', 'Selesema biasa', 'Influenza'], 'Antibiotik tidak berkesan terhadap virus seperti selesema.');
  add('jangkit', 2, 'Bagaimanakah leptospirosis merebak?', ['Melalui air atau tanah yang tercemar air kencing tikus', 'Melalui gigitan nyamuk', 'Melalui bersalaman'], 'Bakteria memasuki badan melalui luka atau selaput mata, hidung dan mulut.');
  add('jangkit', 2, 'Vaksin BCG diberikan kepada bayi untuk melindungi daripada...', ['Tuberkulosis yang teruk', 'Denggi', 'Kencing manis'], 'BCG melindungi kanak-kanak daripada bentuk TB yang teruk.');
  add('jangkit', 3, 'Selepas digigit anjing, cuci luka dengan sabun dan air mengalir sekurang-kurangnya...', ['15 minit', '5 saat', 'Tidak perlu dicuci'], 'Pencucian segera dan menyeluruh mengurangkan risiko rabies. Kemudian dapatkan rawatan segera.');
  add('jangkit', 3, 'Hepatitis B merebak terutamanya melalui...', ['Darah dan cecair badan', 'Berkongsi makanan', 'Bersalaman'], 'Hepatitis B tidak merebak melalui makan bersama atau sentuhan biasa.');
  add('jangkit', 3, 'Mengapakah pesakit TB perlu menghabiskan ubat walaupun sudah berasa sihat?', ['Untuk sembuh sepenuhnya dan mengelakkan TB rintang ubat', 'Supaya ubat tidak membazir sahaja', 'Tidak perlu habiskan'], 'Rawatan yang tidak lengkap boleh menyebabkan TB berulang dan rintang ubat.');
  add('jangkit', 3, 'Mengapakah pesakit demam dengan ruam (disyaki campak) patut memaklumkan klinik sebelum datang?', ['Supaya tidak menjangkiti orang lain di ruang menunggu', 'Kerana klinik akan tutup', 'Tidak perlu dimaklumkan'], 'Campak merebak melalui udara dan sangat mudah berjangkit.');

  /* ---- Penyakit kronik ---- */
  add('kronik', 1, 'Darah tinggi sering tiada simptom. Cara terbaik mengesannya ialah...', ['Mengukur tekanan darah', 'Melihat warna kulit', 'Merasa sakit kepala'], 'Periksa tekanan darah secara berkala.');
  add('kronik', 1, 'Penyakit manakah juga dikenali sebagai kencing manis?', ['Diabetes', 'Asma', 'Gout'], 'Diabetes ialah keadaan paras gula darah yang tinggi.');
  add('kronik', 1, 'Merokok meningkatkan risiko...', ['Penyakit jantung dan kanser', 'Rambut lebih lebat', 'Penglihatan lebih tajam'], 'Merokok merosakkan saluran darah dan paru-paru.');
  add('kronik', 1, 'F.A.S.T. membantu kita mengenal tanda...', ['Strok', 'Selesema', 'Gigi berlubang'], 'Face, Arm, Speech, Time — hubungi 999 segera.');
  add('kronik', 2, 'Menurut CPG Malaysia, tekanan darah berapakah dikategorikan sebagai hipertensi?', ['140/90 mmHg atau lebih secara berterusan', '100/60 mmHg', '120/80 mmHg'], 'Hipertensi: sistolik ≥140 dan/atau diastolik ≥90 mmHg secara berterusan (CPG 2018).');
  add('kronik', 2, 'Apakah punca utama penyakit buah pinggang kronik?', ['Diabetes dan darah tinggi', 'Minum air kosong', 'Bersenam'], 'Kawalan gula dan tekanan darah melindungi buah pinggang.');
  add('kronik', 2, 'Mengapakah pesakit diabetes perlu memeriksa kaki setiap hari?', ['Untuk mengesan luka awal kerana deria rasa mungkin berkurangan', 'Untuk mengira jari', 'Tidak perlu'], 'Kerosakan saraf menyebabkan luka tidak terasa dan mudah dijangkiti.');
  add('kronik', 2, 'Ubat statin digunakan untuk menurunkan...', ['Kolesterol', 'Suhu badan', 'Asid urik'], 'Statin menurunkan kolesterol LDL dan risiko serangan jantung serta strok.');
  add('kronik', 3, 'Menurut CPG Malaysia (2020), bacaan HbA1c berapakah menunjukkan diabetes?', ['6.3% atau lebih', '4.0%', '5.0%'], 'CPG T2DM Edisi ke-6 menggunakan HbA1c ≥6.3% sebagai diagnostik diabetes.');
  add('kronik', 3, 'Bagi orang dewasa Malaysia, BMI 23.0–27.4 kg/m² dikategorikan sebagai...', ['Berat badan berlebihan', 'Normal', 'Kurang berat badan'], 'CPG Obesiti (2023) menggunakan titik potong Asia.');
  add('kronik', 3, 'Saringan diabetes disyorkan untuk orang dewasa bermula sekitar umur...', ['30 tahun (atau lebih awal jika berisiko)', '70 tahun sahaja', 'Tidak perlu saringan'], 'Ramai pesakit diabetes tidak tahu mereka menghidapnya. Saringan awal penting.');
  add('kronik', 3, 'Inhaler manakah perlu diambil setiap hari bagi pesakit asma yang memerlukan rawatan pencegahan?', ['Inhaler pencegah (preventer)', 'Inhaler pelega sahaja ketika semput', 'Tiada inhaler'], 'Inhaler pencegah mengawal keradangan saluran pernafasan jangka panjang.');

  /* ---- Kesihatan mental ---- */
  add('mental', 1, 'Apakah nombor Talian HEAL KKM untuk sokongan kesihatan mental?', ['15555', '100', '1300'], 'Talian HEAL 15555 beroperasi setiap hari 8 pagi hingga 12 tengah malam. Kecemasan: 999.');
  add('mental', 1, 'Mendapatkan bantuan kesihatan mental ialah tanda...', ['Kekuatan', 'Kelemahan', 'Kegagalan'], 'Mendapatkan bantuan menunjukkan keberanian.');
  add('mental', 1, 'Yang manakah cara sihat mengurus stres?', ['Bersenam dan berbual dengan orang yang dipercayai', 'Merokok', 'Berjaga sepanjang malam'], 'Aktiviti fizikal dan sokongan sosial membantu mengurus stres.');
  add('mental', 1, 'Tidur yang cukup membantu...', ['Kesihatan mental dan fizikal', 'Menambah stres', 'Melemahkan imun'], 'Tidur berkualiti penting untuk mood, tumpuan dan imuniti.');
  add('mental', 2, 'Kemurungan ialah perasaan sedih atau hilang minat yang berlarutan sekurang-kurangnya...', ['2 minggu', '1 jam', '1 hari'], 'Jika berlarutan 2 minggu atau lebih dan menjejaskan kehidupan, dapatkan bantuan.');
  add('mental', 2, 'Jika rakan bercakap tentang mahu mencederakan diri, apakah tindakan terbaik?', ['Dengar, jangan tinggalkan dia bersendirian dan dapatkan bantuan', 'Ketawakan dia', 'Abaikan'], 'Ambil serius. Jika ada bahaya segera, hubungi 999.');
  add('mental', 2, 'Teknik pernafasan perlahan membantu...', ['Menenangkan badan dan minda', 'Meningkatkan stres', 'Menyebabkan sakit'], 'Pernafasan perlahan mengaktifkan tindak balas tenang badan.');
  add('mental', 2, 'Apakah amalan baik sebelum tidur?', ['Jauhkan skrin sekurang-kurangnya sejam', 'Minum kopi pekat', 'Bermain permainan video'], 'Cahaya skrin dan aktiviti merangsang mengganggu tidur.');
  add('mental', 3, 'Menurut WHO, burnout dikaitkan dengan...', ['Tekanan kerja kronik yang tidak diurus dengan baik', 'Jangkitan virus', 'Kekurangan vitamin C'], 'WHO mengklasifikasikan burnout sebagai fenomena pekerjaan.');
  add('mental', 3, 'Serangan panik boleh menyebabkan simptom seperti...', ['Jantung berdebar dan sesak nafas', 'Rambut gugur serta-merta', 'Ruam campak'], 'Simptom fizikal panik boleh menyerupai masalah jantung — dapatkan pemeriksaan jika ragu.');
  add('mental', 3, 'Befrienders KL (03-7627 2929) menyediakan sokongan emosi...', ['24 jam', 'Hanya pada hujung minggu', 'Hanya waktu pejabat'], 'Befrienders KL beroperasi 24 jam sehari, percuma dan sulit.');
  add('mental', 3, 'Kemurungan selepas bersalin...', ['Boleh berlaku dan boleh dirawat', 'Tidak pernah berlaku', 'Tanda ibu tidak sayangkan anak'], 'Ia keadaan perubatan yang biasa dan boleh dirawat. Dapatkan bantuan awal.');

  /* ---- Ibu dan anak ---- */
  add('ibuanak', 1, 'Bayi digalakkan diberi susu ibu sahaja selama...', ['6 bulan pertama', '1 minggu', '3 tahun'], 'Penyusuan eksklusif 6 bulan, kemudian diteruskan bersama makanan pelengkap.');
  add('ibuanak', 1, 'Ibu hamil patut mendaftar pemeriksaan antenatal...', ['Seawal mungkin', 'Selepas bersalin', 'Tidak perlu'], 'Pendaftaran awal membantu mengesan masalah lebih awal.');
  add('ibuanak', 1, 'Di manakah rekod imunisasi anak dicatatkan?', ['Buku rekod kesihatan bayi dan kanak-kanak', 'Kalendar dinding', 'Tiada rekod'], 'Bawa buku rekod setiap kali ke klinik.');
  add('ibuanak', 1, 'Imunisasi melindungi kanak-kanak daripada...', ['Penyakit berbahaya seperti campak', 'Gigi berlubang sahaja', 'Rabun'], 'Vaksin melindungi daripada penyakit yang boleh membawa maut atau kecacatan.');
  add('ibuanak', 2, 'Makanan pelengkap untuk bayi dimulakan pada usia...', ['6 bulan', '1 bulan', '2 tahun'], 'Pada usia 6 bulan, bayi memerlukan makanan tambahan selain susu ibu.');
  add('ibuanak', 2, 'Vaksin Tdap untuk ibu hamil melindungi bayi daripada...', ['Batuk kokol (pertusis)', 'Denggi', 'Diabetes'], 'Perlindungan dipindahkan kepada bayi pada bulan-bulan awal kehidupan.');
  add('ibuanak', 2, 'Yang manakah tanda bahaya semasa hamil?', ['Pergerakan bayi berkurangan', 'Selera makan bertambah', 'Mengantuk selepas makan'], 'Pergerakan bayi berkurangan perlu diperiksa segera.');
  add('ibuanak', 2, 'Perlukah garam atau gula ditambah pada makanan bayi?', ['Tidak', 'Ya, banyak', 'Ya, setiap hidangan'], 'Bayi tidak memerlukan tambahan garam atau gula.');
  add('ibuanak', 3, 'Diabetes semasa hamil biasanya dikesan melalui...', ['Ujian Toleransi Glukosa Oral (OGTT)', 'Ujian penglihatan', 'Ujian pendengaran'], 'GDM selalunya tiada simptom dan dikesan melalui ujian saringan.');
  add('ibuanak', 3, 'Pre-eklampsia biasanya berlaku selepas...', ['20 minggu kehamilan', '1 minggu kehamilan', 'Anak berumur 5 tahun'], 'Pantau tekanan darah dan kenali tanda bahaya pada separuh kedua kehamilan.');
  add('ibuanak', 3, 'Kaedah perancang keluarga manakah juga melindungi daripada jangkitan seksual?', ['Kondom', 'Implan', 'Pil perancang'], 'Hanya kondom memberi perlindungan terhadap jangkitan seksual.');
  add('ibuanak', 3, 'Jika anak tertinggal satu dos vaksin, apakah yang perlu dibuat?', ['Tanya jururawat tentang dos susulan', 'Mula semula semua vaksin dari awal', 'Abaikan'], 'Dos tertinggal boleh disambung tanpa bermula semula.');

  /* ---- Warga emas ---- */
  add('emas', 1, 'Yang manakah langkah mencegah jatuh di rumah?', ['Lampu terang dan pemegang di tandas', 'Lantai licin', 'Karpet longgar'], 'Persekitaran rumah yang selamat mengurangkan risiko jatuh.');
  add('emas', 1, 'Pemeriksaan apakah penting untuk warga emas?', ['Penglihatan dan pendengaran', 'Tiada', 'Hanya warna rambut'], 'Masalah penglihatan dan pendengaran boleh menjejaskan keselamatan dan kualiti hidup.');
  add('emas', 1, 'Aktiviti sosial membantu warga emas...', ['Kekal ceria dan sihat mental', 'Menjadi lebih sunyi', 'Lebih mudah jatuh'], 'Hubungan sosial melindungi kesihatan mental.');
  add('emas', 1, 'Bangun dari katil sebaiknya dilakukan...', ['Perlahan-lahan', 'Dengan melompat', 'Secepat mungkin'], 'Bangun perlahan mengelakkan pening akibat tekanan darah turun.');
  add('emas', 2, 'Keliru yang berlaku secara tiba-tiba pada warga emas mungkin disebabkan...', ['Jangkitan atau masalah perubatan (delirium)', 'Penuaan biasa', 'Makan sayur'], 'Keliru mengejut perlu diperiksa segera.');
  add('emas', 2, 'Makanan manakah kaya dengan kalsium?', ['Susu, ikan bilis dan tauhu', 'Gula-gula', 'Minuman bergas'], 'Kalsium membantu menguatkan tulang.');
  add('emas', 2, 'Semakan ubat bagi warga emas disyorkan sekurang-kurangnya...', ['Setahun sekali', 'Sepuluh tahun sekali', 'Tidak perlu'], 'Semakan berkala mengurangkan interaksi dan kesan sampingan ubat.');
  add('emas', 2, 'Demensia ialah...', ['Penyakit otak, bukan penuaan biasa', 'Bahagian biasa penuaan', 'Penyakit kulit'], 'Demensia disebabkan penyakit yang menjejaskan otak.');
  add('emas', 3, 'Kerapuhan (frailty) boleh dicegah dengan...', ['Latihan kekuatan dan protein yang cukup', 'Duduk sepanjang hari', 'Mengurangkan makan'], 'Otot yang kuat membantu warga emas kekal berdikari.');
  add('emas', 3, 'Selepas jatuh dengan kecederaan kepala, warga emas yang mengambil ubat pencair darah perlu...', ['Diperiksa segera', 'Tidur dahulu', 'Tunggu seminggu'], 'Risiko pendarahan dalam kepala lebih tinggi — dapatkan pemeriksaan segera.');
  add('emas', 3, 'Masalah pendengaran yang tidak dirawat pada warga emas dikaitkan dengan risiko...', ['Kesunyian dan demensia', 'Gigi berlubang', 'Rambut gugur'], 'Rawatan masalah pendengaran membantu komunikasi dan kesihatan otak.');
  add('emas', 3, 'Patah tulang akibat jatuh ringan boleh menjadi tanda...', ['Osteoporosis', 'Darah tinggi', 'Selesema'], 'Tulang rapuh mudah patah walaupun jatuh ringan.');

  /* ---- Keselamatan ubat ---- */
  add('ubat', 1, 'Jika tidak faham arahan ubat, siapakah yang patut ditanya?', ['Ahli farmasi atau doktor', 'Jiran', 'Tiada siapa'], 'Ahli farmasi dan doktor boleh menerangkan cara mengambil ubat dengan betul.');
  add('ubat', 1, 'Ubat patut disimpan...', ['Jauh daripada jangkauan kanak-kanak', 'Di atas meja makan yang terbuka', 'Di dalam kereta yang panas'], 'Simpan ubat dengan selamat, di tempat sejuk dan kering.');
  add('ubat', 1, 'Bolehkah kita berkongsi ubat preskripsi dengan orang lain?', ['Tidak', 'Ya, jika simptom sama', 'Ya, bila-bila masa'], 'Ubat preskripsi disesuaikan untuk individu tertentu.');
  add('ubat', 1, 'Apakah yang perlu dibawa semasa temujanji doktor?', ['Semua ubat dan rekod rawatan', 'Hanya telefon', 'Tiada apa-apa'], 'Ini membantu doktor menyemak rawatan anda dengan tepat.');
  add('ubat', 2, 'Antibiotik TIDAK berkesan untuk...', ['Selesema yang disebabkan virus', 'Jangkitan bakteria', 'Jangkitan kulit bakteria'], 'Penggunaan antibiotik yang tidak perlu menyumbang kepada rintangan antimikrob.');
  add('ubat', 2, 'Mengapakah dos paracetamol tidak boleh melebihi had?', ['Boleh merosakkan hati', 'Menyebabkan rambut gugur', 'Tiada kesan'], 'Dos berlebihan paracetamol boleh menyebabkan kerosakan hati yang serius.');
  add('ubat', 2, 'Insulin yang belum dibuka patut disimpan...', ['Di dalam peti sejuk, bukan di bahagian beku', 'Di dalam peti beku', 'Di bawah cahaya matahari'], 'Insulin yang beku atau terlalu panas boleh rosak.');
  add('ubat', 2, 'Selepas menggunakan inhaler steroid, apakah yang patut dilakukan?', ['Berkumur dan ludah', 'Terus makan gula-gula', 'Tiada apa-apa'], 'Berkumur mengurangkan risiko kulat mulut dan suara serak.');
  add('ubat', 3, 'Apakah maksud rintangan antimikrob (AMR)?', ['Kuman tidak lagi mati dengan ubat antimikrob', 'Badan alah kepada semua makanan', 'Ubat menjadi lebih kuat'], 'AMR menjadikan jangkitan lebih sukar dirawat.');
  add('ubat', 3, 'Ubat darah tinggi jenis ACE inhibitor (cth. perindopril) boleh menyebabkan kesan sampingan...', ['Batuk kering', 'Rambut tumbuh', 'Penglihatan lebih tajam'], 'Batuk kering ialah kesan sampingan biasa ACE inhibitor — beritahu doktor.');
  add('ubat', 3, 'Bagaimanakah memastikan produk kesihatan berdaftar dengan KKM?', ['Semak nombor pendaftaran dan label keselamatan pada pembungkusan', 'Lihat iklan di media sosial', 'Tanya penjual sahaja'], 'Produk berdaftar mempunyai nombor pendaftaran dan label keselamatan.');
  add('ubat', 3, 'Apakah yang perlu dilakukan dengan ubat yang tamat tempoh?', ['Pulangkan ke farmasi untuk dilupuskan dengan selamat', 'Buang ke dalam sungai', 'Simpan untuk kegunaan akan datang'], 'Pelupusan yang betul melindungi keluarga dan alam sekitar.');

  SST.data.questions = Q;
})();

/* ---- Mitos atau Fakta ---- */
SST.data.myths = [
  { s: 'Kencing manis hanya disebabkan oleh makan terlalu banyak gula.', fact: false, e: 'Diabetes jenis 2 disebabkan gabungan faktor seperti keturunan, umur, berat badan berlebihan dan kurang aktif — bukan gula semata-mata.' },
  { s: 'Darah tinggi selalunya tidak mempunyai simptom.', fact: true, e: 'Kebanyakan pesakit darah tinggi tiada simptom. Sebab itu tekanan darah perlu diperiksa secara berkala.' },
  { s: 'Jika bacaan tekanan darah sudah normal, ubat boleh dihentikan sendiri.', fact: false, e: 'Tekanan darah normal kerana ubat berfungsi. Jangan berhenti tanpa nasihat doktor.' },
  { s: 'Antibiotik boleh menyembuhkan selesema biasa.', fact: false, e: 'Selesema disebabkan virus. Antibiotik hanya berkesan untuk jangkitan bakteria.' },
  { s: 'Nyamuk Aedes boleh membiak dalam air bersih yang bertakung walaupun sedikit.', fact: true, e: 'Penutup botol, piring pasu dan daun yang menakung air pun boleh menjadi tempat pembiakan.' },
  { s: 'Semburan kabus (fogging) sahaja sudah cukup untuk mencegah denggi.', fact: false, e: 'Fogging membunuh nyamuk dewasa sahaja. Memusnahkan tempat pembiakan setiap minggu adalah kunci pencegahan.' },
  { s: 'Batuk kering (TB) boleh dirawat sehingga sembuh.', fact: true, e: 'TB boleh disembuhkan dengan mengambil ubat secara lengkap mengikut tempoh yang ditetapkan.' },
  { s: 'Vaksin menyebabkan autisme.', fact: false, e: 'Kajian saintifik yang luas tidak menemui kaitan antara vaksin dan autisme.' },
  { s: 'Insulin menyebabkan kerosakan buah pinggang.', fact: false, e: 'Gula darah tinggi yang tidak terkawal yang merosakkan buah pinggang. Insulin membantu mengawal gula.' },
  { s: 'Ubat tradisional atau herba sentiasa selamat kerana ia semula jadi.', fact: false, e: 'Sesetengah produk boleh berinteraksi dengan ubat atau mengandungi bahan berbahaya. Beritahu doktor jika anda mengambilnya.' },
  { s: 'Strok boleh berlaku kepada orang muda.', fact: true, e: 'Walaupun lebih biasa pada warga emas, strok boleh berlaku pada sebarang umur.' },
  { s: 'Sakit dada yang hilang sendiri tidak perlu diambil berat.', fact: false, e: 'Sakit dada boleh menandakan masalah jantung. Dapatkan pemeriksaan, dan bantuan segera jika teruk.' },
  { s: 'Susu ibu sahaja sudah mencukupi untuk bayi sehingga umur 6 bulan.', fact: true, e: 'Susu ibu memberi semua zat yang diperlukan bayi dalam 6 bulan pertama.' },
  { s: 'Memberus gigi dengan kuat menjadikan gigi lebih bersih.', fact: false, e: 'Memberus terlalu kuat boleh merosakkan gusi dan lapisan gigi. Gosok dengan lembut.' },
  { s: 'Kemurungan berlaku kerana seseorang itu lemah semangat.', fact: false, e: 'Kemurungan ialah keadaan kesihatan yang dipengaruhi pelbagai faktor dan boleh dirawat.' },
  { s: 'Jatuh dalam kalangan warga emas adalah perkara biasa dan tidak boleh dicegah.', fact: false, e: 'Banyak kejadian jatuh boleh dicegah melalui senaman, semakan ubat dan rumah yang selamat.' },
  { s: 'Minum air kelapa boleh menyembuhkan denggi.', fact: false, e: 'Tiada makanan atau minuman yang menyembuhkan denggi. Cecair membantu, tetapi pemantauan doktor tetap penting.' },
  { s: 'Orang yang kurus tidak boleh menghidap kencing manis.', fact: false, e: 'Sesiapa sahaja boleh menghidap diabetes, termasuk mereka yang tidak berlebihan berat badan.' },
  { s: 'Merokok sedikit setiap hari masih membahayakan kesihatan.', fact: true, e: 'Tiada tahap merokok yang selamat. Berhenti sepenuhnya memberi manfaat terbesar.' },
  { s: 'Rokok elektronik (vape) langsung tidak berbahaya.', fact: false, e: 'Vape mengandungi nikotin dan bahan kimia yang boleh memudaratkan kesihatan.' },
  { s: 'Mencuci tangan dengan sabun dan air boleh mengurangkan jangkitan penyakit.', fact: true, e: 'Mencuci tangan ialah antara cara paling berkesan mencegah jangkitan.' },
  { s: 'Air kencing tikus boleh menyebabkan penyakit leptospirosis.', fact: true, e: 'Bakteria Leptospira dalam air kencing tikus boleh mencemarkan air dan tanah.' },
  { s: 'Kita boleh tahu air selamat diminum hanya dengan melihat warnanya.', fact: false, e: 'Kuman tidak dapat dilihat. Air yang jernih juga boleh tercemar — didihkan jika ragu.' },
  { s: 'Kanser tidak boleh dikesan awal.', fact: false, e: 'Saringan seperti pemeriksaan payudara, ujian serviks dan ujian najis boleh mengesan kanser lebih awal.' },
  { s: 'Garam laut atau garam bukit lebih sihat, jadi boleh diambil sebanyak mana pun.', fact: false, e: 'Semua jenis garam mengandungi natrium. Hadkan pengambilan garam.' },
  { s: 'Senaman ringan seperti berjalan pantas memberi manfaat kepada jantung.', fact: true, e: 'Aktiviti sederhana secara berkala menguatkan jantung dan menurunkan risiko penyakit.' },
  { s: 'HIV boleh berjangkit melalui berkongsi pinggan atau bersalaman.', fact: false, e: 'HIV tidak merebak melalui sentuhan harian, berkongsi pinggan atau tandas.' },
  { s: 'Ibu hamil perlu makan untuk dua orang (dua kali ganda).', fact: false, e: 'Ibu hamil memerlukan makanan seimbang dan berkhasiat, bukan dua kali ganda kuantiti.' },
  { s: 'Jika gigi tidak sakit, tidak perlu berjumpa doktor gigi.', fact: false, e: 'Masalah gigi dan gusi boleh berlaku tanpa sakit. Pemeriksaan berkala membantu pengesanan awal.' },
  { s: 'Tidur yang mencukupi penting untuk kesihatan mental dan fizikal.', fact: true, e: 'Tidur berkualiti membantu mood, tumpuan, imuniti dan kesihatan jantung.' },
  { s: 'Paracetamol selamat diambil sebanyak mana pun.', fact: false, e: 'Dos berlebihan paracetamol boleh merosakkan hati. Ikut dos pada label.' },
  { s: 'Bunyi bising di tempat kerja boleh merosakkan pendengaran secara kekal.', fact: true, e: 'Pendedahan bising yang lama boleh merosakkan sel pendengaran secara kekal. Gunakan pelindung telinga.' },
  { s: 'Gigitan anjing yang kecil dan tidak berdarah tidak perlu dirawat.', fact: false, e: 'Sebarang gigitan atau cakaran haiwan perlu dicuci dan dinilai segera kerana risiko rabies.' },
  { s: 'Pesakit kencing manis langsung tidak boleh makan buah.', fact: false, e: 'Buah boleh dimakan dalam saiz hidangan yang sesuai sebagai sebahagian pemakanan seimbang.' },
  { s: 'Kudis buta hanya berlaku kepada orang yang tidak menjaga kebersihan.', fact: false, e: 'Kudis buta merebak melalui sentuhan rapat dan boleh menjangkiti sesiapa sahaja.' },
  { s: 'Ubat darah tinggi perlu diambil setiap hari walaupun tiada simptom.', fact: true, e: 'Darah tinggi biasanya tiada simptom, tetapi kawalan berterusan mencegah strok dan serangan jantung.' },
  { s: 'Kanak-kanak yang demam perlu diselimutkan tebal supaya berpeluh.', fact: false, e: 'Selimut tebal boleh menaikkan suhu badan. Pakaikan pakaian nipis dan beri minum secukupnya.' },
  { s: 'Memakai pelitup muka ketika batuk membantu melindungi orang lain.', fact: true, e: 'Pelitup muka mengurangkan penyebaran titisan berkuman.' },
  { s: 'Senaman tidak sesuai untuk warga emas.', fact: false, e: 'Senaman yang sesuai membantu warga emas kekal kuat, seimbang dan berdikari.' },
  { s: 'Gula perang (brown sugar) jauh lebih sihat dan boleh diambil tanpa had.', fact: false, e: 'Gula perang tetap gula dengan kalori yang hampir sama. Hadkan semua jenis gula.' },
  { s: 'Kesihatan mulut berkait dengan kesihatan badan, termasuk diabetes.', fact: true, e: 'Penyakit gusi dan diabetes saling mempengaruhi. Jaga kebersihan mulut setiap hari.' },
  { s: 'Jika demam denggi sudah turun, pesakit pasti sudah pulih.', fact: false, e: 'Fasa kritikal denggi sering berlaku ketika demam mula reda. Teruskan pemantauan dan kenali tanda bahaya.' }
];

/* ---- Detektif Kesihatan ---- */
SST.data.detective = [
  { who: 'Pak Ali, 62 tahun', emo: '👴', tone: 'teal', story: 'Pak Ali menghidap darah tinggi. Bacaan tekanan darahnya terkawal sejak tiga bulan dan dia berasa sihat. Dia bercadang berhenti makan ubat.', q: 'Apakah tindakan terbaik?', o: ['Teruskan ubat dan bincang dengan doktor semasa temujanji', 'Berhenti makan ubat sendiri', 'Ambil ubat hanya apabila sakit kepala'], a: 0, e: 'Tekanan darah terkawal kerana ubat berfungsi. Hanya doktor boleh menilai sama ada rawatan perlu diubah.' },
  { who: 'Mak Som, 55 tahun', emo: '👵', tone: 'orange', story: 'Mak Som demam sejak empat hari. Hari ini demamnya mula turun, tetapi dia muntah berulang kali dan sakit perut. Kawasan rumahnya ada kes denggi.', q: 'Apakah yang patut dilakukan?', o: ['Dapatkan rawatan segera di hospital atau klinik', 'Tunggu di rumah kerana demam sudah turun', 'Makan ubat tahan sakit ibuprofen'], a: 0, e: 'Muntah berterusan dan sakit perut ketika demam reda ialah tanda bahaya denggi.' },
  { who: 'Adik Aina, 3 tahun', emo: '👧', tone: 'purple', story: 'Aina ada ulser di mulut dan bintik berair di tapak tangan. Sejak pagi dia enggan minum dan lampinnya kering.', q: 'Apakah tindakan yang betul?', o: ['Bawa ke klinik segera kerana ada tanda dehidrasi', 'Hantar ke taska seperti biasa', 'Beri gula-gula sahaja'], a: 0, e: 'Enggan minum dan lampin kering menunjukkan dehidrasi. Dapatkan rawatan.' },
  { who: 'Encik Raju, 45 tahun', emo: '👨', tone: 'blue', story: 'Encik Raju batuk sejak tiga minggu, berpeluh pada waktu malam dan berat badannya turun.', q: 'Apakah langkah yang sesuai?', o: ['Berjumpa doktor untuk saringan TB', 'Beli ubat batuk dan tunggu', 'Abaikan kerana hanya batuk'], a: 0, e: 'Batuk 2 minggu atau lebih dengan peluh malam dan berat badan turun perlu disaring untuk TB.' },
  { who: 'Puan Mei Ling, 30 tahun', emo: '🤰', tone: 'purple', story: 'Puan Mei Ling hamil 32 minggu. Sejak pagi dia sakit kepala teruk, penglihatannya kabur dan mukanya bengkak.', q: 'Apakah yang perlu dilakukan?', o: ['Pergi ke hospital segera', 'Tidur dan tunggu esok', 'Ambil ubat sakit kepala dan abaikan'], a: 0, e: 'Ini tanda bahaya pre-eklampsia yang memerlukan rawatan segera.' },
  { who: 'Atuk Hassan, 70 tahun', emo: '👴', tone: 'red', story: 'Semasa makan tengah hari, Atuk tiba-tiba bercakap pelat dan mulutnya herot sebelah.', q: 'Apakah tindakan pertama?', o: ['Hubungi 999 segera dan catat masa simptom bermula', 'Suruh Atuk berehat dan tidur', 'Urut muka dengan minyak'], a: 0, e: 'Ini tanda strok (F.A.S.T.). Setiap minit penting.' },
  { who: 'Kak Zura, 40 tahun', emo: '👩‍🍳', tone: 'orange', story: 'Kak Zura menjual makanan di gerai. Dia cirit-birit sejak semalam tetapi mahu tetap membuka gerai.', q: 'Apakah keputusan terbaik?', o: ['Berehat dan tidak mengendalikan makanan sehingga sembuh', 'Teruskan memasak seperti biasa', 'Pakai sarung tangan dan teruskan'], a: 0, e: 'Pengendali makanan yang sakit boleh menyebarkan kuman kepada pelanggan.' },
  { who: 'Abang Faiz, 28 tahun', emo: '👷', tone: 'yellow', story: 'Faiz bekerja di tapak binaan di bawah panas terik. Dia mula keliru, bercakap merapu dan kulitnya terasa panas.', q: 'Apakah tindakan rakan sekerja?', o: ['Hubungi 999 dan sejukkan badannya segera', 'Beri kopi dan suruh sambung kerja', 'Biarkan dia berbaring di bawah panas'], a: 0, e: 'Ini tanda strok haba — kecemasan perubatan.' },
  { who: 'Mak Cik Ros, 58 tahun', emo: '👵', tone: 'blue', story: 'Mak Cik Ros menggunakan insulin. Sebelum makan tengah hari dia menggeletar, berpeluh dan keliru. Dia masih sedar dan boleh menelan.', q: 'Apakah tindakan yang betul?', o: ['Beri minuman manis atau gula segera, kemudian makanan, dan maklumkan petugas kesihatan', 'Beri insulin tambahan', 'Suruh dia tidur'], a: 0, e: 'Ini tanda gula rendah. Jika tidak sedar, jangan beri apa-apa melalui mulut dan hubungi 999.' },
  { who: 'Amir, 10 tahun', emo: '👦', tone: 'green', story: 'Amir digigit anjing liar di kaki. Lukanya kecil sahaja.', q: 'Apakah yang perlu dilakukan?', o: ['Cuci luka dengan sabun dan air mengalir sekurang-kurangnya 15 minit dan dapatkan rawatan segera', 'Sapu minyak dan abaikan', 'Tunggu sehingga demam'], a: 0, e: 'Sebarang gigitan haiwan perlu dicuci dan dinilai segera kerana risiko rabies.' },
  { who: 'Puan Lakshmi, 50 tahun', emo: '👩', tone: 'teal', story: 'Puan Lakshmi selesema dan batuk biasa sejak dua hari. Dia mahu meminta antibiotik.', q: 'Apakah nasihat yang tepat?', o: ['Rehat, minum air dan berjumpa doktor jika simptom teruk — antibiotik tidak berkesan untuk virus', 'Desak doktor memberi antibiotik', 'Ambil baki antibiotik jiran'], a: 0, e: 'Selesema biasa disebabkan virus. Antibiotik yang tidak perlu menyumbang kepada rintangan antimikrob.' },
  { who: 'Pak Long Daud, 66 tahun', emo: '🧓', tone: 'yellow', story: 'Pak Long terjatuh di bilik air semalam tetapi tidak cedera. Dia selalu rasa pening ketika bangun.', q: 'Apakah langkah yang bijak?', o: ['Beritahu doktor untuk penilaian risiko jatuh dan semakan ubat', 'Tidak perlu beritahu sesiapa', 'Berhenti berjalan langsung'], a: 0, e: 'Jatuh sebelum ini dan pening meningkatkan risiko jatuh lagi. Penilaian boleh mencegahnya.' },
  { who: 'Siti, 25 tahun', emo: '🧕', tone: 'blue', story: 'Siti berasa sedih, hilang minat dan susah tidur selama sebulan. Dia tidak tahu kepada siapa hendak bercakap.', q: 'Apakah langkah pertama yang baik?', o: ['Berbincang dengan doktor di klinik atau hubungi Talian HEAL 15555', 'Pendam sahaja', 'Tunggu sehingga hilang sendiri'], a: 0, e: 'Perasaan ini berlarutan lebih 2 minggu. Bantuan tersedia dan kemurungan boleh dirawat.' },
  { who: 'Encik Tan, 52 tahun', emo: '👨‍🦳', tone: 'red', story: 'Semasa menunggu giliran, Encik Tan rasa sakit dada yang menekan, menjalar ke lengan kiri dan dia berpeluh sejuk.', q: 'Apakah yang patut dilakukan?', o: ['Maklumkan petugas kesihatan di kaunter SEGERA', 'Tunggu giliran seperti biasa', 'Keluar berjalan-jalan'], a: 0, e: 'Ini mungkin serangan jantung. Jangan tunggu — maklumkan petugas segera.' }
];

/* ---- Padankan Penyakit ---- */
SST.data.pairs = [
  { d: 'Denggi', de: '🦟', p: 'Musnahkan tempat pembiakan nyamuk', pe: '🪣', e: 'Periksa dan musnahkan air bertakung sekurang-kurangnya seminggu sekali.' },
  { d: 'Kencing manis', de: '🩸', p: 'Kurangkan minuman manis dan kekal aktif', pe: '🚶', e: 'Pemakanan sihat dan aktiviti fizikal mengurangkan risiko diabetes jenis 2.' },
  { d: 'Darah tinggi', de: '❤️', p: 'Kurangkan garam', pe: '🧂', e: 'Garam berlebihan meningkatkan tekanan darah.' },
  { d: 'Batuk kering (TB)', de: '😷', p: 'Tutup mulut ketika batuk dan habiskan ubat', pe: '💊', e: 'TB merebak melalui udara; rawatan lengkap menyembuhkan.' },
  { d: 'Keracunan makanan', de: '🤢', p: 'Masak makanan dengan sempurna', pe: '🍳', e: 'Memasak dengan sempurna membunuh kuman dalam makanan.' },
  { d: 'HFMD', de: '✋', p: 'Cuci tangan dan bersihkan mainan', pe: '🧼', e: 'HFMD merebak melalui sentuhan, air liur dan permukaan tercemar.' },
  { d: 'Leptospirosis', de: '🐀', p: 'Pakai but di kawasan berair', pe: '🥾', e: 'But melindungi kaki daripada air dan lumpur tercemar.' },
  { d: 'Rabies', de: '🐕', p: 'Vaksin haiwan peliharaan', pe: '💉', e: 'Haiwan peliharaan yang divaksin melindungi keluarga.' },
  { d: 'Gigi berlubang', de: '🦷', p: 'Berus gigi berfluorida dua kali sehari', pe: '🪥', e: 'Fluorida menguatkan gigi dan memberus membuang plak.' },
  { d: 'Strok', de: '🧠', p: 'Kawal tekanan darah dan berhenti merokok', pe: '🚭', e: 'Darah tinggi dan merokok ialah faktor risiko utama strok.' },
  { d: 'Campak', de: '🔴', p: 'Vaksin MMR', pe: '💉', e: 'Vaksin MMR sangat berkesan mencegah campak.' },
  { d: 'Hepatitis B', de: '🫀', p: 'Vaksin Hepatitis B', pe: '🛡️', e: 'Vaksin Hepatitis B diberikan sejak bayi dalam jadual kebangsaan.' },
  { d: 'Tulang rapuh', de: '🦴', p: 'Senaman dan makanan kaya kalsium', pe: '🥛', e: 'Senaman menanggung berat dan kalsium membantu menguatkan tulang.' },
  { d: 'Strok haba', de: '🌡️', p: 'Minum air dan elak panas terik', pe: '💧', e: 'Minum air dan berehat di tempat teduh mencegah penyakit haba.' },
  { d: 'Hilang pendengaran', de: '👂', p: 'Pakai pelindung telinga di tempat bising', pe: '🎧', e: 'Pelindung telinga mengurangkan pendedahan bunyi bising.' }
];

/* ---- Pilih Makanan Sihat ---- */
SST.data.foodDuels = [
  { a: { n: 'Teh tarik biasa', emo: '☕' }, b: { n: 'Teh tarik kurang manis', emo: '🍵' }, best: 'b', e: 'Kurang manis mengurangkan gula. Lebih baik lagi, pilih air kosong.' },
  { a: { n: 'Air sirap', emo: '🧃' }, b: { n: 'Air kosong', emo: '💧' }, best: 'b', e: 'Air kosong tiada gula dan kalori. Air sirap boleh dinikmati sekali-sekala dalam kuantiti kecil.' },
  { a: { n: 'Nasi lemak ayam goreng, sambal lebih', emo: '🍗' }, b: { n: 'Nasi lemak telur rebus, timun, sambal sedikit', emo: '🥚' }, best: 'b', e: 'Pilihan ini kurang lemak dan garam. Kawal juga saiz nasi.' },
  { a: { n: 'Roti putih', emo: '🍞' }, b: { n: 'Roti mil penuh', emo: '🌾' }, best: 'b', e: 'Roti mil penuh lebih berserat dan membantu kenyang lebih lama.' },
  { a: { n: 'Ikan goreng bertepung', emo: '🍤' }, b: { n: 'Ikan bakar', emo: '🐟' }, best: 'b', e: 'Membakar menggunakan kurang minyak berbanding menggoreng bertepung.' },
  { a: { n: 'Pisang segar', emo: '🍌' }, b: { n: 'Jus buah dalam kotak', emo: '🧃' }, best: 'a', e: 'Buah segar mempunyai serat dan kurang gula bebas berbanding jus berkotak.' },
  { a: { n: 'Mi goreng berminyak', emo: '🍝' }, b: { n: 'Mi sup dengan sayur', emo: '🍜' }, best: 'b', e: 'Mi sup dengan sayur kurang minyak dan menambah serat. Perhatikan garam dalam kuah.' },
  { a: { n: 'Kerepek', emo: '🥔' }, b: { n: 'Buah-buahan potong', emo: '🍉' }, best: 'b', e: 'Buah memberi vitamin dan serat; kerepek tinggi garam dan lemak.' },
  { a: { n: 'Ayam goreng berkulit', emo: '🍗' }, b: { n: 'Sup ayam tanpa kulit', emo: '🍲' }, best: 'b', e: 'Membuang kulit dan merebus mengurangkan lemak.' },
  { a: { n: 'Nasi penuh sepinggan', emo: '🍚' }, b: { n: 'Nasi suku pinggan dengan separuh pinggan sayur', emo: '🥗' }, best: 'b', e: 'Ikut Pinggan Sihat: suku karbohidrat, suku protein, separuh sayur dan buah.' },
  { a: { n: 'Cucur udang goreng', emo: '🍘' }, b: { n: 'Jagung rebus', emo: '🌽' }, best: 'b', e: 'Jagung rebus lebih berserat dan tidak digoreng.' },
  { a: { n: 'Minuman bergas', emo: '🥤' }, b: { n: 'Susu rendah lemak tanpa gula', emo: '🥛' }, best: 'b', e: 'Susu rendah lemak memberi kalsium dan protein tanpa gula tambahan.' },
  { a: { n: 'Sayur masak lemak santan pekat', emo: '🥘' }, b: { n: 'Sayur kukus atau tumis sedikit minyak', emo: '🥦' }, best: 'b', e: 'Kurangkan santan pekat dan minyak untuk kesihatan jantung.' },
  { a: { n: 'Capati', emo: '🫓' }, b: { n: 'Roti canai bermarjerin', emo: '🥞' }, best: 'a', e: 'Capati biasanya disediakan dengan kurang minyak berbanding roti canai.' }
];

/* ---- Pinggan Sihat: zon 'veg' (separuh), 'protein' (suku), 'carb' (suku) ---- */
SST.data.plateFoods = [
  { n: 'Nasi', emo: '🍚', z: 'carb' }, { n: 'Roti mil penuh', emo: '🍞', z: 'carb' }, { n: 'Mi', emo: '🍜', z: 'carb' }, { n: 'Ubi keledek', emo: '🍠', z: 'carb' },
  { n: 'Ikan', emo: '🐟', z: 'protein' }, { n: 'Ayam', emo: '🍗', z: 'protein' }, { n: 'Telur', emo: '🥚', z: 'protein' }, { n: 'Kekacang (dhal)', emo: '🫘', z: 'protein' },
  { n: 'Sayur hijau', emo: '🥬', z: 'veg' }, { n: 'Brokoli', emo: '🥦', z: 'veg' }, { n: 'Lobak merah', emo: '🥕', z: 'veg' }, { n: 'Tomato', emo: '🍅', z: 'veg' },
  { n: 'Timun', emo: '🥒', z: 'veg' }, { n: 'Pisang', emo: '🍌', z: 'veg' }, { n: 'Tembikai', emo: '🍉', z: 'veg' }, { n: 'Epal', emo: '🍎', z: 'veg' }
];

/* ---- Jom Cuci Tangan (urutan langkah) ---- */
SST.data.handwash = [
  { t: 'Basahkan tangan dengan air bersih', emo: '💧', tip: 'Mulakan dengan tangan yang basah.' },
  { t: 'Sapukan sabun secukupnya', emo: '🧼', tip: 'Sabun membantu menanggalkan kotoran dan kuman.' },
  { t: 'Gosok tapak tangan dengan tapak tangan', emo: '🙏', tip: 'Gosok dengan gerakan bulat.' },
  { t: 'Gosok belakang tangan dengan jari bersilang', emo: '✋', tip: 'Ulang untuk kedua-dua tangan.' },
  { t: 'Gosok celah-celah jari', emo: '🤲', tip: 'Tapak bertemu tapak dengan jari bersilang.' },
  { t: 'Gosok belakang jari dengan menggenggam', emo: '🤜', tip: 'Kunci jari dan gosok ke kiri dan kanan.' },
  { t: 'Gosok ibu jari secara berpusing', emo: '👍', tip: 'Ibu jari sering tertinggal!' },
  { t: 'Gosok hujung jari dan kuku pada tapak tangan', emo: '☝️', tip: 'Kuman suka bersembunyi di bawah kuku.' },
  { t: 'Bilas dengan air bersih dan keringkan dengan tuala bersih', emo: '🚿', tip: 'Gosok sekurang-kurangnya 20 saat sebelum membilas.' }
];

/* ---- Kenali Tanda Strok (F.A.S.T.) ---- */
SST.data.fastCards = [
  { k: 'F', title: 'Face — Muka', text: 'Minta orang itu senyum. Adakah sebelah muka atau mulutnya jatuh (herot)?' },
  { k: 'A', title: 'Arm — Lengan', text: 'Minta angkat kedua-dua tangan. Adakah sebelah tangan lemah atau jatuh ke bawah?' },
  { k: 'S', title: 'Speech — Percakapan', text: 'Minta ulang ayat mudah. Adakah percakapannya pelat, pelik atau sukar difahami?' },
  { k: 'T', title: 'Time — Masa', text: 'Jika ada mana-mana tanda, HUBUNGI 999 SEGERA. Catat masa simptom bermula.' }
];
SST.data.fastQuiz = [
  { q: 'Puan Aminah tiba-tiba tidak boleh senyum dengan sempurna — sebelah mulutnya jatuh. Huruf F.A.S.T. manakah ini?', o: ['F — Face (muka)', 'A — Arm (lengan)', 'S — Speech (percakapan)'], a: 0, e: 'Muka herot sebelah ialah tanda "F".' },
  { q: 'Encik Lim diminta mengangkat kedua-dua tangan, tetapi tangan kanannya jatuh ke bawah. Ini tanda apa?', o: ['A — Arm (lengan)', 'F — Face (muka)', 'T — Time (masa)'], a: 0, e: 'Lengan lemah sebelah ialah tanda "A".' },
  { q: 'Nenek tiba-tiba bercakap pelat dan ayatnya sukar difahami. Ini tanda apa?', o: ['S — Speech (percakapan)', 'A — Arm (lengan)', 'F — Face (muka)'], a: 0, e: 'Percakapan pelat atau pelik ialah tanda "S".' },
  { q: 'Anda mengesyaki seseorang mengalami strok. Apakah tindakan PERTAMA?', o: ['Hubungi 999 segera', 'Beri minum air', 'Tunggu sejam untuk lihat sama ada pulih'], a: 0, e: 'Masa sangat penting — rawatan awal menyelamatkan sel otak.' },
  { q: 'Simptom strok hilang sendiri selepas 10 minit. Apakah yang patut dilakukan?', o: ['Tetap dapatkan rawatan segera — ia mungkin strok kecil (TIA)', 'Abaikan kerana sudah pulih', 'Tidur dan lihat esok'], a: 0, e: 'Strok kecil (TIA) ialah amaran bahawa strok besar boleh berlaku. Perlu dinilai segera.' },
  { q: 'Mengapakah masa simptom bermula perlu dicatat?', o: ['Sesetengah rawatan strok bergantung kepada berapa lama simptom telah berlaku', 'Untuk rekod peribadi sahaja', 'Tidak penting'], a: 0, e: 'Doktor menggunakan masa ini untuk memilih rawatan yang sesuai.' },
  { q: 'Bolehkah pesakit yang disyaki strok diberi makan atau minum?', o: ['Tidak — dia mungkin sukar menelan dan boleh tercekik', 'Ya, beri air manis', 'Ya, beri ubat tahan sakit'], a: 0, e: 'Jangan beri apa-apa melalui mulut sehingga dinilai oleh petugas kesihatan.' }
];
