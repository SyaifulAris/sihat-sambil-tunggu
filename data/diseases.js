/* =========================================================
   PERPUSTAKAAN TOPIK KESIHATAN
   ---------------------------------------------------------
   Cara menambah/mengemas kini topik:
   1. Salin satu blok { id: ..., } dan ubah kandungannya.
   2. "id" mesti unik, huruf kecil, tanpa ruang (guna -).
   3. "aliases" = istilah carian (BM, EN, istilah harian).
   4. "redFlags" WAJIB ada dalam bm & en (mesej keselamatan).
   5. Medan tidak berkaitan boleh dibiarkan null.
   6. "labels" (pilihan) menukar tajuk bahagian untuk topik
      yang bukan penyakit (cth. penyusuan susu ibu).
   7. Selepas semakan klinikal, isi reviewedDate & reviewedBy.
   Status lalai semua topik: DRAF – menunggu semakan klinikal.
   ========================================================= */
window.SST = window.SST || {};
SST.data = SST.data || {};

SST.data.categories = [
  { id: 'ncd', icon: 'heart', tone: 'teal', name: { bm: 'Penyakit Tidak Berjangkit', en: 'Non-Communicable Diseases' }, desc: { bm: 'Diabetes, darah tinggi, jantung, strok dan lain-lain.', en: 'Diabetes, hypertension, heart disease, stroke and more.' } },
  { id: 'cd', icon: 'virus', tone: 'orange', name: { bm: 'Penyakit Berjangkit', en: 'Communicable Diseases' }, desc: { bm: 'Denggi, batuk kering, influenza dan lain-lain.', en: 'Dengue, tuberculosis, influenza and more.' } },
  { id: 'mch', icon: 'baby', tone: 'purple', name: { bm: 'Kesihatan Ibu dan Anak', en: 'Maternal and Child Health' }, desc: { bm: 'Kehamilan, penyusuan, imunisasi dan tumbesaran anak.', en: 'Pregnancy, breastfeeding, immunisation and child growth.' } },
  { id: 'mental', icon: 'brain', tone: 'blue', name: { bm: 'Kesihatan Mental', en: 'Mental Health' }, desc: { bm: 'Kemurungan, kebimbangan, stres, tidur dan sokongan.', en: 'Depression, anxiety, stress, sleep and support.' } },
  { id: 'elderly', icon: 'elder', tone: 'yellow', name: { bm: 'Kesihatan Warga Emas', en: 'Elderly Health' }, desc: { bm: 'Cegah jatuh, demensia, tulang rapuh dan penuaan sihat.', en: 'Falls, dementia, osteoporosis and healthy ageing.' } },
  { id: 'oral', icon: 'tooth', tone: 'green', name: { bm: 'Kesihatan Mulut dan Pergigian', en: 'Oral and Dental Health' }, desc: { bm: 'Gigi berlubang, penyakit gusi dan kanser mulut.', en: 'Tooth decay, gum disease and oral cancer.' } },
  { id: 'env', icon: 'factory', tone: 'teal', name: { bm: 'Kesihatan Persekitaran dan Pekerjaan', en: 'Environmental and Occupational Health' }, desc: { bm: 'Haba, bising, bahan kimia, ergonomik dan kebersihan.', en: 'Heat, noise, chemicals, ergonomics and hygiene.' } }
];

SST.data.diseases = [];

/* ===================== PENYAKIT TIDAK BERJANGKIT ===================== */
SST.data.diseases.push(
{
  id: 'diabetes', cat: 'ncd', icon: 'drop',
  name: { bm: 'Kencing Manis (Diabetes)', en: 'Diabetes' },
  aliases: ['kencing manis', 'diabetes', 'diabetis', 'diabetik', 'sakit gula', 'gula tinggi', 'gula darah tinggi', 'dm', 'sugar', 'kencing manis jenis 2', 'type 2 diabetes'],
  summary: { bm: 'Paras gula dalam darah kekal tinggi kerana badan tidak menghasilkan cukup insulin atau tidak dapat menggunakannya dengan baik.', en: 'Blood sugar stays high because the body does not make enough insulin or cannot use it well.' },
  what: 'Diabetes (kencing manis) ialah penyakit kronik di mana paras glukosa (gula) dalam darah kekal tinggi. Diabetes jenis 2 paling biasa dalam kalangan orang dewasa. Ramai pesakit tidak tahu mereka menghidapnya kerana tiada simptom pada peringkat awal.',
  cause: ['Badan tidak menghasilkan insulin yang mencukupi atau tidak bertindak balas dengan baik terhadap insulin.', 'Faktor keturunan dan umur.', 'Berat badan berlebihan, kurang aktif dan pemakanan tidak seimbang meningkatkan risiko diabetes jenis 2.'],
  symptoms: ['Selalu dahaga dan kerap membuang air kecil.', 'Cepat letih dan berat badan turun tanpa sebab.', 'Penglihatan kabur.', 'Luka lambat sembuh dan kerap mendapat jangkitan.', 'Ramai pesakit TIDAK mempunyai sebarang simptom.'],
  risk: ['Berumur 30 tahun ke atas.', 'Ahli keluarga terdekat menghidap diabetes.', 'Berat badan berlebihan atau lilitan pinggang besar.', 'Kurang aktif secara fizikal.', 'Pernah mengalami diabetes semasa hamil.', 'Mempunyai darah tinggi atau kolesterol tinggi.'],
  spread: null,
  prevent: ['Amalkan Pinggan Sihat (Suku-Suku-Separuh) dan kurangkan minuman manis.', 'Aktif secara fizikal — sasarkan sekurang-kurangnya 150 minit seminggu aktiviti sederhana seperti berjalan pantas.', 'Kekalkan berat badan yang sihat.', 'Jalani saringan kesihatan secara berkala, terutamanya jika berisiko.', 'Jangan merokok.'],
  complications: ['Kerosakan mata (retinopati) yang boleh menyebabkan buta.', 'Kerosakan buah pinggang.', 'Kerosakan saraf, terutama pada kaki — luka kaki dan risiko amputasi.', 'Serangan jantung dan strok.'],
  treatment: ['Perubahan gaya hidup: pemakanan sihat, aktiviti fizikal dan kawalan berat badan.', 'Ubat seperti metformin atau insulin mengikut preskripsi doktor.', 'Pemeriksaan berkala termasuk HbA1c, mata, kaki dan buah pinggang.', 'Pendidikan pengurusan diri dan sokongan pasukan kesihatan.'],
  seeDoctor: ['Jika anda mempunyai simptom seperti selalu dahaga atau kerap kencing.', 'Jika anda berisiko dan belum pernah membuat saringan.', 'Jika bacaan gula di rumah sentiasa tinggi atau sering rendah.', 'Jika terdapat luka di kaki yang tidak sembuh.'],
  redFlags: {
    bm: ['Tanda gula rendah (hipoglisemia): menggeletar, berpeluh, berdebar, keliru atau mengantuk luar biasa.', 'Muntah berterusan, sakit perut, nafas laju atau dalam, sangat mengantuk.', 'Pengsan atau tidak sedarkan diri.', 'Luka kaki yang merah, bengkak, berbau atau berwarna hitam.'],
    en: ['Signs of low sugar (hypoglycaemia): shaking, sweating, palpitations, confusion or unusual drowsiness.', 'Persistent vomiting, abdominal pain, fast or deep breathing, extreme drowsiness.', 'Fainting or unconsciousness.', 'A foot wound that is red, swollen, smelly or black.']
  },
  ask: ['Berapakah sasaran HbA1c dan gula darah saya?', 'Bagaimanakah saya mengenali dan merawat gula rendah?', 'Bilakah saya perlu membuat pemeriksaan mata dan kaki?', 'Adakah ubat saya perlu diambil sebelum atau selepas makan?'],
  quiz: [
    { q: 'Adakah semua pesakit diabetes jenis 2 mempunyai simptom pada peringkat awal?', o: ['Ya, simptomnya sentiasa jelas', 'Tidak, ramai tiada simptom', 'Hanya kanak-kanak tiada simptom'], a: 1, e: 'Ramai pesakit diabetes jenis 2 tidak mempunyai simptom. Sebab itu saringan berkala penting.' },
    { q: 'Yang manakah membantu mencegah diabetes jenis 2?', o: ['Minum air manis setiap hari', 'Aktif secara fizikal dan kawal berat badan', 'Tidur lewat setiap malam'], a: 1, e: 'Aktiviti fizikal, pemakanan seimbang dan berat badan sihat mengurangkan risiko diabetes jenis 2.' }
  ],
  refs: ['cpg-t2dm-2020', 'who-diabetes', 'infosihat']
},
{
  id: 'darah-tinggi', cat: 'ncd', icon: 'pulse',
  name: { bm: 'Darah Tinggi (Hipertensi)', en: 'High Blood Pressure (Hypertension)' },
  aliases: ['darah tinggi', 'hipertensi', 'hypertension', 'high blood pressure', 'tekanan darah tinggi', 'bp tinggi', 'hbp', 'darah naik', 'hpt'],
  summary: { bm: 'Tekanan darah yang tinggi secara berterusan (140/90 mmHg atau lebih). Selalunya tiada simptom — "pembunuh senyap".', en: 'Persistently raised blood pressure (140/90 mmHg or higher). Often has no symptoms — a "silent killer".' },
  what: 'Darah tinggi (hipertensi) berlaku apabila tekanan dalam saluran darah kekal tinggi. Menurut CPG Malaysia, hipertensi ialah tekanan darah sistolik 140 mmHg atau lebih dan/atau diastolik 90 mmHg atau lebih secara berterusan. Ia sering tidak menunjukkan simptom.',
  cause: ['Kebanyakan kes tiada punca tunggal (hipertensi primer) — berkait dengan umur, keturunan dan gaya hidup.', 'Pengambilan garam tinggi, berat badan berlebihan, kurang aktif, merokok dan alkohol.', 'Sebilangan kecil disebabkan penyakit lain seperti penyakit buah pinggang atau masalah hormon.'],
  symptoms: ['Kebanyakan pesakit TIDAK mempunyai simptom.', 'Sesetengahnya mungkin mengalami sakit kepala, pening atau penglihatan kabur, terutamanya jika tekanan darah sangat tinggi.'],
  risk: ['Umur meningkat.', 'Ahli keluarga menghidap darah tinggi.', 'Berat badan berlebihan dan kurang aktif.', 'Kerap makan makanan masin dan diproses.', 'Merokok, stres berpanjangan dan diabetes.'],
  spread: null,
  prevent: ['Kurangkan garam, kicap, sos dan makanan diproses.', 'Banyakkan sayur dan buah.', 'Bersenam secara berkala dan kekalkan berat badan sihat.', 'Berhenti merokok dan elakkan alkohol.', 'Periksa tekanan darah secara berkala.'],
  complications: ['Strok.', 'Serangan jantung dan kegagalan jantung.', 'Kerosakan buah pinggang.', 'Kerosakan mata.'],
  treatment: ['Perubahan gaya hidup untuk semua pesakit.', 'Ubat darah tinggi mengikut preskripsi — ramai pesakit memerlukan lebih daripada satu ubat.', 'Ambil ubat setiap hari walaupun berasa sihat.', 'Pemantauan tekanan darah dan rawatan susulan berkala.'],
  seeDoctor: ['Jika bacaan tekanan darah anda 140/90 mmHg atau lebih pada beberapa kali bacaan.', 'Jika anda berumur 18 tahun ke atas dan belum pernah memeriksa tekanan darah.', 'Jika anda mengalami kesan sampingan ubat.'],
  redFlags: {
    bm: ['Tekanan darah sangat tinggi (cth. 180/110 mmHg atau lebih) bersama sakit kepala teruk, sakit dada, sesak nafas atau penglihatan kabur.', 'Tanda strok: muka herot, lengan lemah, percakapan pelat.', 'Sakit dada yang menekan atau menjalar ke lengan atau rahang.'],
    en: ['Very high blood pressure (e.g. 180/110 mmHg or above) with severe headache, chest pain, breathlessness or blurred vision.', 'Stroke signs: facial droop, arm weakness, slurred speech.', 'Pressing chest pain or pain spreading to the arm or jaw.']
  },
  ask: ['Berapakah sasaran tekanan darah saya?', 'Perlukah saya memeriksa tekanan darah di rumah? Bagaimana caranya?', 'Apakah kesan sampingan ubat saya?', 'Bolehkah saya mengambil ubat lain atau ubat tradisional bersama ubat ini?'],
  quiz: [
    { q: 'Mengapakah darah tinggi digelar "pembunuh senyap"?', o: ['Kerana ia sering tiada simptom', 'Kerana ia hanya berlaku pada waktu malam', 'Kerana ia tidak berbahaya'], a: 0, e: 'Kebanyakan pesakit tiada simptom, tetapi darah tinggi boleh menyebabkan strok dan serangan jantung. Periksa tekanan darah secara berkala.' },
    { q: 'Jika tekanan darah sudah terkawal dengan ubat, apa yang patut dilakukan?', o: ['Berhenti makan ubat sendiri', 'Teruskan ubat dan hadir susulan', 'Gandakan dos ubat'], a: 1, e: 'Tekanan darah terkawal kerana ubat berfungsi. Jangan berhenti sendiri — bincang dengan doktor.' }
  ],
  refs: ['cpg-htn-2018', 'who-htn', 'infosihat']
},
{
  id: 'kolesterol-tinggi', cat: 'ncd', icon: 'drop',
  name: { bm: 'Kolesterol Tinggi (Hiperkolesterolemia)', en: 'High Cholesterol (Hypercholesterolaemia)' },
  aliases: ['kolesterol', 'kolesterol tinggi', 'hiperkolesterolemia', 'hypercholesterolaemia', 'hypercholesterolemia', 'lemak darah', 'lemak dalam darah', 'dislipidemia', 'dyslipidaemia', 'ldl', 'cholesterol'],
  summary: { bm: 'Paras kolesterol (lemak) dalam darah yang tinggi, boleh menyempitkan saluran darah tanpa disedari.', en: 'High levels of cholesterol (fat) in the blood that can silently narrow blood vessels.' },
  what: 'Kolesterol ialah sejenis lemak dalam darah. Kolesterol LDL ("kolesterol jahat") yang tinggi boleh berkumpul di dinding saluran darah dan menyebabkan penyempitan. Ia biasanya tiada simptom dan hanya dapat dikesan melalui ujian darah.',
  cause: ['Pemakanan tinggi lemak tepu dan lemak trans (cth. makanan bergoreng, santan pekat, makanan diproses).', 'Kurang aktif dan berat badan berlebihan.', 'Faktor keturunan — sesetengah keluarga mempunyai kolesterol sangat tinggi sejak muda.', 'Penyakit lain seperti diabetes atau masalah tiroid.'],
  symptoms: ['Biasanya TIADA simptom.', 'Hanya dapat dikesan melalui ujian darah (profil lipid).'],
  risk: ['Ahli keluarga menghidap kolesterol tinggi atau penyakit jantung pada usia muda.', 'Diabetes, darah tinggi, merokok dan obesiti.', 'Umur meningkat.'],
  spread: null,
  prevent: ['Pilih kaedah masakan seperti kukus, rebus dan bakar.', 'Kurangkan makanan bergoreng, berlemak dan diproses.', 'Banyakkan sayur, buah, bijirin penuh dan kekacang.', 'Bersenam secara berkala dan berhenti merokok.'],
  complications: ['Serangan jantung.', 'Strok.', 'Penyakit saluran darah kaki.'],
  treatment: ['Perubahan gaya hidup.', 'Ubat penurun kolesterol seperti statin jika perlu, berdasarkan risiko kardiovaskular yang dinilai doktor.', 'Ujian darah susulan untuk memantau keberkesanan rawatan.'],
  seeDoctor: ['Untuk saringan kolesterol jika anda dewasa dan berisiko.', 'Jika ahli keluarga mengalami serangan jantung pada usia muda.', 'Jika anda mengalami sakit otot semasa mengambil ubat kolesterol.'],
  redFlags: {
    bm: ['Sakit dada, sesak nafas atau berpeluh sejuk — mungkin serangan jantung.', 'Tanda strok: muka herot, lengan lemah, percakapan pelat.'],
    en: ['Chest pain, breathlessness or cold sweat — possibly a heart attack.', 'Stroke signs: facial droop, arm weakness, slurred speech.']
  },
  ask: ['Apakah tahap risiko jantung saya?', 'Berapakah sasaran kolesterol LDL saya?', 'Bilakah saya perlu mengulang ujian darah?'],
  quiz: [
    { q: 'Bagaimanakah kolesterol tinggi biasanya dikesan?', o: ['Melalui ujian darah', 'Dengan melihat warna kulit', 'Melalui sakit kepala'], a: 0, e: 'Kolesterol tinggi biasanya tiada simptom dan hanya dapat dikesan melalui ujian darah.' },
    { q: 'Kaedah masakan manakah yang lebih sihat untuk jantung?', o: ['Goreng rangup', 'Kukus atau rebus', 'Masak lemak santan pekat'], a: 1, e: 'Mengukus, merebus dan membakar menggunakan kurang minyak berbanding menggoreng.' }
  ],
  refs: ['cpg-lipid-2017', 'who-cvd', 'infosihat']
},
{
  id: 'obesiti', cat: 'ncd', icon: 'scale',
  name: { bm: 'Obesiti (Berat Badan Berlebihan)', en: 'Obesity' },
  aliases: ['obesiti', 'obesity', 'gemuk', 'berat badan berlebihan', 'overweight', 'berat badan', 'bmi tinggi', 'buncit', 'perut buncit', 'kurus badan'],
  summary: { bm: 'Lebihan lemak badan yang meningkatkan risiko pelbagai penyakit. Bagi orang dewasa Malaysia, BMI 27.5 kg/m² ke atas dikategorikan obes.', en: 'Excess body fat that increases the risk of many diseases. For Malaysian adults, a BMI of 27.5 kg/m² or above is classified as obese.' },
  what: 'Obesiti ialah keadaan kronik di mana lemak badan berlebihan sehingga boleh menjejaskan kesihatan. CPG Malaysia (2023) menggunakan titik potong BMI Asia: berat badan berlebihan 23.0–27.4 kg/m² dan obes 27.5 kg/m² ke atas. Lilitan pinggang juga penting kerana lemak perut lebih berbahaya.',
  cause: ['Pengambilan tenaga (kalori) melebihi tenaga yang digunakan.', 'Makanan tinggi gula dan lemak, minuman manis dan saiz hidangan besar.', 'Kurang aktif dan duduk terlalu lama.', 'Kurang tidur, stres, faktor keturunan dan sesetengah ubat.'],
  symptoms: ['Berat badan dan lilitan pinggang meningkat.', 'Mudah penat dan sesak nafas ketika aktiviti.', 'Berdengkur atau sakit lutut.'],
  risk: ['Gaya hidup kurang aktif.', 'Kerap mengambil minuman manis dan makanan segera.', 'Ahli keluarga obes.', 'Kurang tidur.'],
  spread: null,
  prevent: ['Amalkan Pinggan Sihat dan kawal saiz hidangan.', 'Pilih air kosong berbanding minuman manis.', 'Aktif secara fizikal setiap hari dan kurangkan masa duduk.', 'Tidur secukupnya.'],
  complications: ['Diabetes jenis 2.', 'Darah tinggi, kolesterol tinggi, penyakit jantung dan strok.', 'Sakit sendi lutut, apnea tidur dan sesetengah kanser.'],
  treatment: ['Perubahan gaya hidup secara berperingkat — pemakanan, aktiviti fizikal dan tingkah laku.', 'Sokongan pegawai dietetik atau pemakanan.', 'Ubat atau pembedahan untuk kes tertentu, mengikut penilaian doktor.', 'Penurunan berat badan yang sederhana (cth. 5–10%) pun boleh memberi manfaat kesihatan.'],
  seeDoctor: ['Jika BMI anda 23 kg/m² ke atas atau lilitan pinggang melebihi had.', 'Jika anda ingin menyertai program pengurusan berat badan.', 'Jika berdengkur kuat dan mengantuk pada waktu siang.'],
  redFlags: {
    bm: ['Sakit dada, sesak nafas teruk atau bengkak kaki yang tiba-tiba.'],
    en: ['Chest pain, severe breathlessness or sudden leg swelling.']
  },
  ask: ['Berapakah berat badan sasaran yang sesuai untuk saya?', 'Adakah saya layak menyertai program pengurusan berat badan?', 'Aktiviti fizikal apakah yang selamat untuk saya?'],
  quiz: [
    { q: 'Menurut CPG Malaysia (2023), BMI berapakah dikategorikan obes bagi orang dewasa?', o: ['20 kg/m² ke atas', '25 kg/m² ke atas', '27.5 kg/m² ke atas'], a: 2, e: 'CPG Malaysia menggunakan titik potong Asia: obes ialah BMI 27.5 kg/m² dan ke atas.' },
    { q: 'Minuman manakah pilihan terbaik untuk diminum setiap hari?', o: ['Air kosong', 'Air sirap', 'Minuman bergas'], a: 0, e: 'Air kosong tiada gula dan kalori. Minuman manis menyumbang kepada lebihan berat badan.' }
  ],
  refs: ['cpg-obesity-2023', 'who-obesity', 'pinggan-sihat']
},
{
  id: 'penyakit-buah-pinggang', cat: 'ncd', icon: 'kidney',
  name: { bm: 'Penyakit Buah Pinggang Kronik', en: 'Chronic Kidney Disease' },
  aliases: ['buah pinggang', 'buah pinggang rosak', 'penyakit buah pinggang', 'ckd', 'chronic kidney disease', 'kidney', 'kegagalan buah pinggang', 'dialisis', 'cuci darah', 'ginjal', 'kencing berbuih'],
  summary: { bm: 'Kerosakan buah pinggang yang berlaku perlahan-lahan dan kekal, selalunya akibat diabetes dan darah tinggi.', en: 'Slow, permanent kidney damage, often caused by diabetes and high blood pressure.' },
  what: 'Penyakit buah pinggang kronik (CKD) ialah keadaan di mana buah pinggang rosak secara berperingkat dan tidak dapat menapis sisa daripada darah dengan baik. Pada peringkat awal ia selalunya tiada simptom.',
  cause: ['Diabetes yang tidak terkawal (punca utama).', 'Darah tinggi yang tidak terkawal.', 'Jangkitan atau keradangan buah pinggang, batu karang, penyakit keturunan.', 'Penggunaan ubat tahan sakit tertentu (NSAID) secara berlebihan dan produk tidak berdaftar.'],
  symptoms: ['Peringkat awal: biasanya TIADA simptom.', 'Bengkak kaki atau muka.', 'Kencing berbuih atau kurang kencing.', 'Cepat letih, loya, gatal-gatal dan kurang selera makan.'],
  risk: ['Pesakit diabetes dan darah tinggi.', 'Ahli keluarga menghidap penyakit buah pinggang.', 'Warga emas.', 'Kerap mengambil ubat tahan sakit tanpa nasihat.'],
  spread: null,
  prevent: ['Kawal gula darah dan tekanan darah.', 'Jangan ambil ubat tahan sakit, ubat tradisional atau suplemen tanpa nasihat profesional kesihatan.', 'Minum air secukupnya dan kurangkan garam.', 'Jalani ujian air kencing dan darah secara berkala jika berisiko.'],
  complications: ['Kegagalan buah pinggang yang memerlukan dialisis atau pemindahan buah pinggang.', 'Penyakit jantung.', 'Kurang darah (anemia) dan tulang lemah.'],
  treatment: ['Kawalan diabetes dan darah tinggi.', 'Ubat untuk melindungi buah pinggang mengikut preskripsi.', 'Nasihat pemakanan khusus (garam, protein, kalium).', 'Dialisis atau pemindahan buah pinggang untuk peringkat akhir.'],
  seeDoctor: ['Jika anda menghidap diabetes atau darah tinggi — untuk saringan buah pinggang berkala.', 'Jika kaki bengkak atau air kencing berbuih.', 'Sebelum mengambil sebarang ubat baharu atau suplemen.'],
  redFlags: {
    bm: ['Sesak nafas teruk atau bengkak seluruh badan.', 'Tidak kencing atau sangat kurang kencing.', 'Keliru, sangat mengantuk atau sawan.'],
    en: ['Severe breathlessness or whole-body swelling.', 'Passing no urine or very little urine.', 'Confusion, extreme drowsiness or seizures.']
  },
  ask: ['Bagaimanakah fungsi buah pinggang saya (eGFR)?', 'Adakah ubat saya selamat untuk buah pinggang?', 'Apakah makanan yang perlu saya hadkan?'],
  quiz: [
    { q: 'Apakah punca utama penyakit buah pinggang kronik?', o: ['Minum air kosong', 'Diabetes dan darah tinggi yang tidak terkawal', 'Bersenam'], a: 1, e: 'Diabetes dan darah tinggi yang tidak terkawal ialah punca utama penyakit buah pinggang kronik.' },
    { q: 'Yang manakah amalan baik untuk melindungi buah pinggang?', o: ['Ambil ubat tahan sakit setiap hari tanpa nasihat', 'Kawal gula dan tekanan darah', 'Ambil suplemen tanpa label'], a: 1, e: 'Kawalan gula dan tekanan darah melindungi buah pinggang. Elakkan ubat tanpa nasihat.' }
  ],
  refs: ['kkm', 'infosihat', 'cpg-t2dm-2020']
},
{
  id: 'penyakit-jantung', cat: 'ncd', icon: 'heart',
  name: { bm: 'Penyakit Jantung Koronari', en: 'Coronary Heart Disease' },
  aliases: ['penyakit jantung', 'sakit jantung', 'jantung', 'heart disease', 'serangan jantung', 'heart attack', 'angina', 'sakit dada', 'jantung tersumbat', 'koronari', 'salur darah tersumbat'],
  summary: { bm: 'Berlaku apabila saluran darah yang membekalkan jantung tersumbat atau menyempit.', en: 'Occurs when the blood vessels supplying the heart become narrowed or blocked.' },
  what: 'Penyakit jantung koronari berlaku apabila saluran darah yang membekalkan oksigen ke otot jantung menjadi sempit akibat pengumpulan lemak (plak). Jika saluran tersumbat sepenuhnya, serangan jantung boleh berlaku.',
  cause: ['Pengumpulan lemak (plak) dalam saluran darah jantung.', 'Darah tinggi, diabetes, kolesterol tinggi dan merokok mempercepatkan kerosakan saluran darah.'],
  symptoms: ['Sakit atau rasa tertekan di dada ketika aktiviti yang reda apabila berehat (angina).', 'Sesak nafas dan cepat letih.', 'Sesetengah orang — terutama warga emas, wanita dan pesakit diabetes — mungkin hanya rasa tidak selesa, loya atau sangat penat.'],
  risk: ['Merokok.', 'Darah tinggi, diabetes dan kolesterol tinggi.', 'Obesiti dan kurang aktif.', 'Sejarah keluarga penyakit jantung pada usia muda.', 'Umur meningkat.'],
  spread: null,
  prevent: ['Berhenti merokok — perkhidmatan berhenti merokok ada di Klinik Kesihatan.', 'Kawal tekanan darah, gula dan kolesterol.', 'Makan secara sihat dan aktif secara fizikal.', 'Urus stres dan tidur secukupnya.'],
  complications: ['Serangan jantung.', 'Kegagalan jantung.', 'Degupan jantung tidak sekata.', 'Kematian mengejut.'],
  treatment: ['Perubahan gaya hidup.', 'Ubat seperti aspirin, statin dan ubat darah tinggi mengikut preskripsi.', 'Prosedur seperti angioplasti atau pembedahan pintasan untuk kes tertentu.', 'Program pemulihan jantung.'],
  seeDoctor: ['Jika anda mengalami sakit dada ketika aktiviti.', 'Jika anda mudah sesak nafas atau kaki bengkak.', 'Jika anda mempunyai beberapa faktor risiko dan belum disaring.'],
  redFlags: {
    bm: ['Sakit dada yang menekan, berat atau ketat lebih daripada beberapa minit.', 'Sakit yang menjalar ke lengan, leher, rahang atau belakang.', 'Sesak nafas, berpeluh sejuk, loya, pening atau pengsan.'],
    en: ['Pressing, heavy or tight chest pain lasting more than a few minutes.', 'Pain spreading to the arm, neck, jaw or back.', 'Breathlessness, cold sweat, nausea, dizziness or fainting.']
  },
  ask: ['Apakah tahap risiko kardiovaskular saya?', 'Apakah yang perlu saya lakukan jika sakit dada berlaku?', 'Aktiviti fizikal apakah yang selamat untuk saya?'],
  quiz: [
    { q: 'Apakah tindakan pertama jika seseorang mengalami sakit dada teruk dan berpeluh sejuk?', o: ['Tunggu sehingga esok', 'Hubungi 999 atau maklumkan petugas kesihatan segera', 'Urut dada dengan minyak angin'], a: 1, e: 'Sakit dada teruk dengan peluh sejuk boleh jadi serangan jantung. Dapatkan bantuan kecemasan segera.' },
    { q: 'Faktor risiko manakah yang boleh diubah?', o: ['Umur', 'Merokok', 'Jantina'], a: 1, e: 'Merokok boleh dihentikan. Berhenti merokok mengurangkan risiko penyakit jantung.' }
  ],
  refs: ['who-cvd', 'kkm', 'cpg-lipid-2017']
},
{
  id: 'strok', cat: 'ncd', icon: 'brain',
  name: { bm: 'Strok (Angin Ahmar)', en: 'Stroke' },
  aliases: ['strok', 'stroke', 'angin ahmar', 'lumpuh', 'lumpuh sebelah', 'mulut herot', 'muka herot', 'cva', 'serangan otak', 'pelat tiba-tiba', 'fast'],
  summary: { bm: 'Berlaku apabila bekalan darah ke otak tersekat atau saluran darah otak pecah. Ia kecemasan — setiap minit penting.', en: 'Happens when blood supply to the brain is blocked or a brain blood vessel bursts. It is an emergency — every minute counts.' },
  what: 'Strok (angin ahmar) ialah kecemasan perubatan yang berlaku apabila bekalan darah ke sebahagian otak terhenti, sama ada kerana saluran darah tersumbat atau pecah. Sel otak mula rosak dalam beberapa minit.',
  cause: ['Saluran darah ke otak tersumbat oleh darah beku (strok iskemia — paling biasa).', 'Saluran darah dalam otak pecah (strok pendarahan).'],
  symptoms: ['Ingat F.A.S.T.:', 'F — Face: muka herot sebelah.', 'A — Arm: lengan atau kaki lemah sebelah.', 'S — Speech: percakapan pelat atau sukar difahami.', 'T — Time: hubungi 999 segera.', 'Juga: hilang penglihatan atau keseimbangan secara tiba-tiba, sakit kepala teruk yang mengejut.'],
  risk: ['Darah tinggi (faktor risiko utama).', 'Diabetes, kolesterol tinggi dan merokok.', 'Degupan jantung tidak sekata (atrial fibrilasi).', 'Umur meningkat dan pernah mengalami strok.'],
  spread: null,
  prevent: ['Kawal tekanan darah, gula dan kolesterol.', 'Ambil ubat secara konsisten.', 'Berhenti merokok, makan sihat dan kekal aktif.', 'Kenali tanda strok supaya bantuan diperoleh dengan cepat.'],
  complications: ['Lumpuh sebelah badan.', 'Masalah bercakap dan menelan.', 'Masalah ingatan dan kemurungan.', 'Kematian.'],
  treatment: ['Rawatan kecemasan di hospital secepat mungkin — sesetengah rawatan hanya berkesan dalam tempoh beberapa jam pertama.', 'Pemulihan seperti fisioterapi, terapi pertuturan dan terapi cara kerja.', 'Ubat untuk mencegah strok berulang.'],
  seeDoctor: ['Jika anda pernah mengalami simptom strok walaupun sekejap dan hilang sendiri (strok kecil/TIA) — perlu dinilai SEGERA.', 'Untuk kawalan faktor risiko seperti darah tinggi.'],
  redFlags: {
    bm: ['Muka herot, lengan lemah atau percakapan pelat secara tiba-tiba — HUBUNGI 999 SEGERA.', 'Kebas atau lemah sebelah badan secara mengejut.', 'Hilang penglihatan atau keseimbangan secara tiba-tiba.', 'Sakit kepala teruk secara mengejut.'],
    en: ['Sudden facial droop, arm weakness or slurred speech — CALL 999 IMMEDIATELY.', 'Sudden numbness or weakness on one side of the body.', 'Sudden loss of vision or balance.', 'Sudden severe headache.']
  },
  ask: ['Apakah punca strok saya dan bagaimana mencegahnya berulang?', 'Apakah program pemulihan yang ada?', 'Apakah tanda yang perlu diawasi oleh keluarga?'],
  quiz: [
    { q: 'Dalam F.A.S.T., apakah maksud huruf "T"?', o: ['Tidur dahulu', 'Time — hubungi 999 segera', 'Tunggu simptom hilang'], a: 1, e: '"T" bermaksud Time — masa sangat penting. Rawatan awal menyelamatkan sel otak.' },
    { q: 'Apakah faktor risiko utama strok?', o: ['Darah tinggi', 'Minum air kosong', 'Tidur cukup'], a: 0, e: 'Darah tinggi ialah faktor risiko utama strok. Kawalannya mengurangkan risiko.' }
  ],
  refs: ['who-cvd', 'cpg-htn-2018', 'kkm']
},
{
  id: 'asma', cat: 'ncd', icon: 'lungs',
  name: { bm: 'Asma (Lelah)', en: 'Asthma' },
  aliases: ['asma', 'asthma', 'lelah', 'semput', 'sesak nafas', 'nafas berbunyi', 'wheezing', 'inhaler', 'pam asma', 'mengah'],
  summary: { bm: 'Penyakit kronik saluran pernafasan yang menyebabkan semput berulang. Boleh dikawal dengan rawatan yang betul.', en: 'A long-term airway condition causing recurring breathlessness. It can be controlled with the right treatment.' },
  what: 'Asma ialah keradangan kronik saluran pernafasan yang menyebabkan saluran menjadi sempit apabila terdedah kepada pencetus. Ini menyebabkan semput, batuk dan bunyi berdesing. Dengan rawatan yang betul, kebanyakan pesakit boleh hidup aktif.',
  cause: ['Saluran pernafasan yang sensitif — dipengaruhi keturunan dan alahan.', 'Pencetus: habuk, hama, bulu haiwan, asap rokok, jerebu, selesema, udara sejuk, senaman dan sesetengah ubat.'],
  symptoms: ['Semput atau sesak nafas.', 'Bunyi berdesing (wheezing) ketika bernafas.', 'Batuk terutama waktu malam atau awal pagi.', 'Dada rasa ketat.'],
  risk: ['Sejarah alahan atau ekzema.', 'Ahli keluarga menghidap asma.', 'Pendedahan kepada asap rokok dan pencemaran udara.'],
  spread: null,
  prevent: ['Kenal pasti dan elakkan pencetus.', 'Jangan merokok dan elakkan asap rokok.', 'Gunakan inhaler pencegah (preventer) setiap hari jika dipreskripsi.', 'Dapatkan pelan tindakan asma bertulis daripada doktor.'],
  complications: ['Serangan asma teruk yang boleh mengancam nyawa.', 'Gangguan tidur, sekolah dan kerja.'],
  treatment: ['Inhaler pelega (reliever) untuk melegakan simptom dengan cepat.', 'Inhaler pencegah (preventer) untuk mengawal keradangan jangka panjang.', 'Teknik penggunaan inhaler yang betul, dengan spacer jika perlu.', 'Susulan berkala.'],
  seeDoctor: ['Jika anda menggunakan inhaler pelega lebih kerap daripada biasa.', 'Jika simptom mengganggu tidur atau aktiviti harian.', 'Untuk menyemak teknik penggunaan inhaler.'],
  redFlags: {
    bm: ['Sukar bercakap dalam ayat penuh kerana semput.', 'Bibir atau kuku kebiruan.', 'Inhaler pelega tidak membantu atau kesannya cepat hilang.', 'Mengantuk atau keliru akibat sesak nafas.'],
    en: ['Unable to speak in full sentences due to breathlessness.', 'Bluish lips or nails.', 'Reliever inhaler not helping or effect wears off quickly.', 'Drowsiness or confusion from breathlessness.']
  },
  ask: ['Apakah beza inhaler pelega dan pencegah saya?', 'Adakah teknik penggunaan inhaler saya betul?', 'Bolehkah saya mendapatkan pelan tindakan asma?'],
  quiz: [
    { q: 'Inhaler manakah digunakan setiap hari untuk mengawal asma jangka panjang?', o: ['Inhaler pencegah (preventer)', 'Inhaler pelega sahaja', 'Tiada inhaler diperlukan'], a: 0, e: 'Inhaler pencegah mengawal keradangan saluran pernafasan dan perlu diambil setiap hari jika dipreskripsi.' },
    { q: 'Yang manakah tanda serangan asma yang teruk?', o: ['Batuk sekali-sekala', 'Sukar bercakap dalam ayat penuh', 'Bersin selepas bangun tidur'], a: 1, e: 'Sukar bercakap dalam ayat penuh ialah tanda bahaya. Dapatkan bantuan segera.' }
  ],
  refs: ['who-asthma', 'kkm']
},
{
  id: 'copd', cat: 'ncd', icon: 'lungs',
  name: { bm: 'Penyakit Paru-paru Obstruktif Kronik (COPD)', en: 'Chronic Obstructive Pulmonary Disease (COPD)' },
  aliases: ['copd', 'paru-paru', 'paru paru', 'penyakit paru-paru', 'emfisema', 'bronkitis kronik', 'semput perokok', 'batuk perokok', 'sesak nafas kronik'],
  summary: { bm: 'Penyakit paru-paru kronik yang menyebabkan sesak nafas berpanjangan, terutamanya akibat merokok.', en: 'A long-term lung disease causing ongoing breathlessness, mainly due to smoking.' },
  what: 'COPD ialah penyakit paru-paru jangka panjang yang menyebabkan saluran pernafasan menyempit dan sukar untuk bernafas. Ia semakin teruk dari semasa ke semasa tetapi boleh dikawal.',
  cause: ['Merokok (punca utama), termasuk asap rokok orang lain.', 'Asap dapur kayu api atau bahan bakar biomas.', 'Debu dan bahan kimia di tempat kerja serta pencemaran udara.'],
  symptoms: ['Sesak nafas yang semakin teruk, terutama ketika aktiviti.', 'Batuk berpanjangan dengan kahak.', 'Bunyi berdesing dan cepat letih.'],
  risk: ['Perokok dan bekas perokok.', 'Pekerja yang terdedah kepada debu atau asap.', 'Berumur 40 tahun ke atas.'],
  spread: null,
  prevent: ['Jangan merokok — dapatkan bantuan berhenti merokok di Klinik Kesihatan.', 'Elakkan asap dan debu; gunakan pelindung pernafasan di tempat kerja.', 'Dapatkan vaksin seperti yang dinasihatkan doktor.'],
  complications: ['Serangan COPD (eksaserbasi) yang memerlukan rawatan hospital.', 'Jangkitan paru-paru berulang.', 'Masalah jantung.'],
  treatment: ['Berhenti merokok — langkah paling penting.', 'Inhaler mengikut preskripsi.', 'Pemulihan paru-paru (latihan pernafasan dan senaman).', 'Vaksin dan rawatan awal jangkitan.'],
  seeDoctor: ['Jika batuk berkahak berlarutan beberapa minggu atau sesak nafas bertambah.', 'Jika anda perokok dan ingin berhenti.'],
  redFlags: {
    bm: ['Sesak nafas teruk sehingga sukar bercakap.', 'Bibir kebiruan, keliru atau sangat mengantuk.', 'Sakit dada, atau demam tinggi dengan sesak nafas.'],
    en: ['Severe breathlessness making it hard to speak.', 'Bluish lips, confusion or extreme drowsiness.', 'Chest pain, or high fever with breathlessness.']
  },
  ask: ['Bagaimanakah cara menggunakan inhaler saya dengan betul?', 'Apakah pelan tindakan jika simptom bertambah teruk?', 'Vaksin apakah yang sesuai untuk saya?'],
  quiz: [
    { q: 'Apakah punca utama COPD?', o: ['Merokok', 'Minum susu', 'Tidur lewat'], a: 0, e: 'Merokok ialah punca utama COPD. Berhenti merokok melambatkan kerosakan paru-paru.' },
    { q: 'Apakah langkah paling penting bagi pesakit COPD yang merokok?', o: ['Tukar kepada rokok elektronik', 'Berhenti merokok sepenuhnya', 'Kurangkan sebatang sehari'], a: 1, e: 'Berhenti merokok sepenuhnya ialah langkah paling berkesan. Klinik Kesihatan menyediakan bantuan berhenti merokok.' }
  ],
  refs: ['who-copd', 'who-tobacco']
},
{
  id: 'gout', cat: 'ncd', icon: 'gout',
  name: { bm: 'Gout (Asid Urik Tinggi)', en: 'Gout' },
  aliases: ['gout', 'asid urik', 'uric acid', 'sakit sendi', 'sendi bengkak', 'ibu jari kaki bengkak', 'sakit lutut', 'radang sendi', 'gaut', 'sengal sendi'],
  summary: { bm: 'Radang sendi yang sangat sakit akibat pengumpulan kristal asid urik, selalunya di ibu jari kaki.', en: 'A very painful joint inflammation caused by uric acid crystals, often in the big toe.' },
  what: 'Gout berlaku apabila paras asid urik dalam darah tinggi dan membentuk kristal di dalam sendi. Ini menyebabkan serangan sakit, bengkak dan merah pada sendi secara tiba-tiba.',
  cause: ['Paras asid urik yang tinggi dalam darah.', 'Pencetus serangan: alkohol, minuman manis, daging merah dan organ dalaman (hati, limpa), sesetengah makanan laut dan kekurangan air.', 'Sesetengah ubat seperti ubat diuretik.'],
  symptoms: ['Sakit sendi yang teruk secara tiba-tiba, selalunya pada waktu malam.', 'Sendi bengkak, merah, panas dan sangat sensitif — biasanya ibu jari kaki, buku lali atau lutut.'],
  risk: ['Lelaki dewasa dan wanita selepas menopaus.', 'Obesiti, darah tinggi dan penyakit buah pinggang.', 'Pengambilan alkohol dan minuman manis.'],
  spread: null,
  prevent: ['Minum air kosong secukupnya.', 'Hadkan organ dalaman, daging merah dan minuman manis; elakkan alkohol.', 'Turunkan berat badan secara beransur-ansur jika berlebihan.', 'Ambil ubat pencegah gout secara konsisten jika dipreskripsi.'],
  complications: ['Serangan berulang dan kerosakan sendi.', 'Benjolan kristal (tofus) di bawah kulit.', 'Batu karang dan masalah buah pinggang.'],
  treatment: ['Ubat untuk melegakan serangan akut mengikut nasihat doktor.', 'Ubat penurun asid urik jangka panjang untuk kes tertentu — jangan berhenti tanpa nasihat.', 'Rehatkan dan tinggikan sendi yang sakit semasa serangan.'],
  seeDoctor: ['Jika sendi tiba-tiba sakit, bengkak dan merah.', 'Jika serangan gout berulang.'],
  redFlags: {
    bm: ['Sendi bengkak dan merah bersama demam tinggi — mungkin jangkitan sendi.', 'Tidak dapat menggerakkan sendi langsung atau sakit yang sangat teruk.'],
    en: ['A swollen red joint with high fever — possibly a joint infection.', 'Unable to move the joint at all or extremely severe pain.']
  },
  ask: ['Adakah saya perlukan ubat penurun asid urik?', 'Makanan apakah yang perlu saya hadkan?', 'Ubat tahan sakit apakah yang selamat untuk saya?'],
  quiz: [
    { q: 'Sendi manakah paling kerap terjejas oleh gout?', o: ['Ibu jari kaki', 'Telinga', 'Jari kelingking tangan'], a: 0, e: 'Gout paling kerap menyerang ibu jari kaki, tetapi boleh juga menjejaskan buku lali dan lutut.' },
    { q: 'Minuman manakah boleh mencetuskan serangan gout?', o: ['Air kosong', 'Alkohol dan minuman manis', 'Air suam'], a: 1, e: 'Alkohol dan minuman tinggi gula boleh meningkatkan asid urik dan mencetuskan serangan.' }
  ],
  refs: ['kkm', 'infosihat']
},
{
  id: 'kanser', cat: 'ncd', icon: 'shield',
  name: { bm: 'Kanser yang Biasa', en: 'Common Cancers' },
  aliases: ['kanser', 'cancer', 'barah', 'ketumbuhan', 'tumor', 'kanser payudara', 'breast cancer', 'kanser usus', 'colorectal', 'kanser serviks', 'pap smear', 'kanser paru-paru', 'kanser hidung', 'npc', 'benjolan', 'saringan kanser'],
  summary: { bm: 'Antara kanser yang sering dilaporkan di Malaysia termasuk kanser payudara, usus besar, paru-paru dan nasofarinks. Pengesanan awal menyelamatkan nyawa.', en: 'Commonly reported cancers in Malaysia include breast, colorectal, lung and nasopharyngeal cancer. Early detection saves lives.' },
  what: 'Kanser berlaku apabila sel dalam badan membiak secara tidak terkawal dan boleh merebak ke bahagian lain. Banyak kanser boleh dirawat dengan lebih berkesan jika dikesan awal.',
  cause: ['Gabungan faktor keturunan, umur dan persekitaran.', 'Merokok, alkohol, pemakanan tidak sihat dan kurang aktif.', 'Jangkitan tertentu seperti HPV (kanser serviks) dan Hepatitis B/C (kanser hati).'],
  symptoms: ['Benjolan atau bengkak baharu (cth. pada payudara atau leher).', 'Perubahan tabiat buang air besar atau darah dalam najis.', 'Batuk berpanjangan atau batuk berdarah.', 'Berat badan turun tanpa sebab.', 'Pendarahan luar biasa (cth. selepas menopaus).', 'Hidung tersumbat sebelah, darah dari hidung atau telinga berdengung berpanjangan.'],
  risk: ['Umur meningkat.', 'Sejarah keluarga kanser.', 'Merokok dan alkohol.', 'Obesiti dan kurang aktif.'],
  spread: null,
  prevent: ['Jangan merokok.', 'Makan banyak sayur, buah dan serat; hadkan daging diproses.', 'Kekal aktif dan kekalkan berat badan sihat.', 'Dapatkan vaksin HPV dan Hepatitis B mengikut program kebangsaan.', 'Sertai program saringan seperti pemeriksaan payudara, ujian saringan serviks dan ujian najis untuk kanser usus mengikut kelayakan.'],
  complications: ['Kanser merebak ke organ lain.', 'Kesan sampingan rawatan.', 'Kesan emosi kepada pesakit dan keluarga.'],
  treatment: ['Bergantung kepada jenis dan peringkat: pembedahan, kemoterapi, radioterapi atau rawatan lain.', 'Rawatan paliatif untuk keselesaan dan kualiti hidup.', 'Sokongan emosi dan sosial.'],
  seeDoctor: ['Jika anda perasan mana-mana tanda amaran di atas lebih daripada 2–3 minggu.', 'Untuk bertanya tentang saringan kanser yang sesuai dengan umur anda.'],
  redFlags: {
    bm: ['Batuk atau muntah darah dalam jumlah banyak.', 'Pendarahan yang tidak berhenti.', 'Sesak nafas teruk atau kesakitan yang sangat teruk.'],
    en: ['Coughing or vomiting large amounts of blood.', 'Bleeding that will not stop.', 'Severe breathlessness or very severe pain.']
  },
  ask: ['Saringan kanser apakah yang sesuai untuk umur dan risiko saya?', 'Di manakah saya boleh membuat saringan?', 'Apakah tanda yang perlu saya perhatikan?'],
  quiz: [
    { q: 'Vaksin manakah membantu mencegah kanser serviks?', o: ['Vaksin HPV', 'Vaksin campak', 'Vaksin influenza'], a: 0, e: 'Vaksin HPV melindungi daripada jenis virus HPV yang menyebabkan kebanyakan kanser serviks.' },
    { q: 'Mengapakah saringan kanser penting?', o: ['Untuk mengesan kanser lebih awal ketika rawatan lebih berkesan', 'Kerana ia menyebabkan kanser', 'Saringan tidak penting'], a: 0, e: 'Saringan membantu mengesan kanser atau perubahan awal sebelum simptom muncul.' }
  ],
  refs: ['who-cancer', 'kkm', 'infosihat']
}
);

/* ===================== PENYAKIT BERJANGKIT ===================== */
SST.data.diseases.push(
{
  id: 'denggi', cat: 'cd', icon: 'mosquito',
  name: { bm: 'Demam Denggi', en: 'Dengue Fever' },
  aliases: ['denggi', 'dengue', 'demam denggi', 'dengi', 'denggue', 'aedes', 'nyamuk', 'demam nyamuk', 'fogging', 'semburan'],
  summary: { bm: 'Jangkitan virus yang disebarkan oleh nyamuk Aedes. Kenali tanda bahaya dan musnahkan tempat pembiakan nyamuk.', en: 'A viral infection spread by Aedes mosquitoes. Know the warning signs and destroy mosquito breeding sites.' },
  what: 'Demam denggi disebabkan oleh virus denggi yang dibawa oleh nyamuk Aedes. Kebanyakan pesakit pulih, tetapi sesetengahnya boleh mengalami denggi teruk yang mengancam nyawa — biasanya ketika demam mula reda.',
  cause: ['Virus denggi (4 jenis) yang dipindahkan melalui gigitan nyamuk Aedes yang dijangkiti.', 'Nyamuk Aedes membiak dalam air bertakung yang bersih, walaupun sedikit.'],
  symptoms: ['Demam tinggi secara tiba-tiba.', 'Sakit kepala dan sakit di belakang mata.', 'Sakit otot dan sendi.', 'Loya, muntah dan ruam.', 'Pendarahan ringan seperti gusi berdarah atau bintik merah pada kulit.'],
  risk: ['Sesiapa sahaja yang tinggal atau bekerja di kawasan yang ada nyamuk Aedes.', 'Pernah dijangkiti denggi sebelum ini — risiko denggi teruk lebih tinggi.', 'Bayi, warga emas, ibu hamil dan pesakit penyakit kronik.'],
  spread: ['Melalui gigitan nyamuk Aedes yang membawa virus.', 'Nyamuk Aedes aktif menggigit terutamanya pada waktu pagi dan petang.', 'Tidak berjangkit terus dari orang ke orang melalui sentuhan.'],
  prevent: ['Periksa dan musnahkan tempat pembiakan nyamuk sekurang-kurangnya seminggu sekali.', 'Tutup bekas simpanan air; buang tayar, botol dan tin terpakai; bersihkan longkang bumbung.', 'Gunakan ubat penghalau nyamuk, pakaian berlengan panjang dan kelambu.', 'Benarkan petugas kesihatan memeriksa premis anda.'],
  complications: ['Denggi teruk: kebocoran plasma, renjatan (shock), pendarahan teruk dan kerosakan organ.', 'Boleh membawa maut jika lewat dirawat.'],
  treatment: ['Tiada ubat khusus untuk membunuh virus denggi.', 'Rehat dan minum air secukupnya.', 'Paracetamol untuk demam mengikut dos yang betul. Elakkan aspirin dan ubat NSAID (cth. ibuprofen) kecuali dinasihatkan doktor.', 'Pemantauan oleh doktor dan ujian darah berkala.'],
  seeDoctor: ['Jika demam lebih daripada 2 hari, terutamanya di kawasan wabak.', 'Hadir temujanji susulan yang ditetapkan walaupun demam sudah reda.'],
  redFlags: {
    bm: ['Sakit perut yang teruk.', 'Muntah berterusan.', 'Pendarahan: gusi, hidung, muntah atau najis berdarah/hitam.', 'Sesak nafas atau nafas laju.', 'Sangat letih, gelisah atau keliru.', 'Kulit sejuk dan pucat, atau kurang kencing.', 'Tanda bahaya sering muncul ketika demam mula reda.'],
    en: ['Severe abdominal pain.', 'Persistent vomiting.', 'Bleeding: gums, nose, blood in vomit or bloody/black stools.', 'Breathlessness or fast breathing.', 'Extreme tiredness, restlessness or confusion.', 'Cold, pale skin or passing little urine.', 'Warning signs often appear as the fever starts to subside.']
  },
  ask: ['Bilakah saya perlu datang untuk ujian darah susulan?', 'Berapa banyak air yang perlu saya minum?', 'Ubat apakah yang selamat untuk demam?'],
  quiz: [
    { q: 'Bilakah tanda bahaya denggi sering muncul?', o: ['Ketika demam mula reda', 'Sebelum digigit nyamuk', 'Hanya pada hari pertama'], a: 0, e: 'Tanda bahaya denggi sering muncul ketika demam mula turun (fasa kritikal). Teruskan pemantauan.' },
    { q: 'Berapa kerapkah kita patut memeriksa dan memusnahkan tempat pembiakan Aedes?', o: ['Setahun sekali', 'Sekurang-kurangnya seminggu sekali', 'Hanya selepas ada kes'], a: 1, e: 'Kitaran hidup nyamuk dari telur ke dewasa adalah kira-kira seminggu, jadi periksa sekurang-kurangnya seminggu sekali.' }
  ],
  refs: ['who-dengue', 'kkm', 'infosihat']
},
{
  id: 'tibi', cat: 'cd', icon: 'lungs',
  name: { bm: 'Batuk Kering (Tuberkulosis / TB)', en: 'Tuberculosis (TB)' },
  aliases: ['batuk kering', 'tibi', 'tb', 'tuberculosis', 'tuberkulosis', 'batuk berdarah', 'batuk lama', 'batuk berpanjangan', 'dots', 'peluh malam'],
  summary: { bm: 'Jangkitan kuman yang biasanya menyerang paru-paru dan merebak melalui udara. Boleh dirawat dan disembuhkan.', en: 'A bacterial infection that usually affects the lungs and spreads through the air. It is treatable and curable.' },
  what: 'Tuberkulosis (TB) atau batuk kering disebabkan oleh kuman Mycobacterium tuberculosis. Ia biasanya menyerang paru-paru tetapi boleh juga menjejaskan bahagian lain badan. TB boleh dicegah dan disembuhkan dengan rawatan lengkap.',
  cause: ['Kuman Mycobacterium tuberculosis.'],
  symptoms: ['Batuk berpanjangan selama 2 minggu atau lebih.', 'Batuk berdarah.', 'Demam terutama waktu petang atau malam, dan berpeluh malam.', 'Hilang selera makan dan berat badan turun.'],
  risk: ['Tinggal atau bekerja rapat dengan pesakit TB.', 'Pesakit HIV, diabetes, kekurangan zat makanan atau mengambil ubat yang melemahkan imun.', 'Perokok.', 'Tinggal di tempat sesak dan kurang pengudaraan.'],
  spread: ['Melalui udara apabila pesakit TB paru-paru batuk, bersin atau bercakap.', 'TIDAK merebak melalui berkongsi pinggan, bersalaman atau pakaian.'],
  prevent: ['Vaksin BCG untuk bayi mengikut jadual imunisasi kebangsaan.', 'Tutup mulut dan hidung ketika batuk; pakai pelitup muka jika batuk.', 'Pastikan rumah mempunyai pengudaraan yang baik.', 'Kontak rapat pesakit TB perlu menjalani saringan.'],
  complications: ['Kerosakan paru-paru kekal.', 'TB rintang ubat jika rawatan tidak lengkap.', 'Merebak ke organ lain dan boleh membawa maut jika tidak dirawat.'],
  treatment: ['Gabungan beberapa ubat anti-TB, biasanya selama 6 bulan (mengikut jenis TB dan rejimen yang ditetapkan doktor).', 'Rawatan diselia secara langsung (DOTS) oleh petugas kesihatan.', 'Penting: ambil ubat setiap hari sehingga tamat walaupun sudah berasa sihat.'],
  seeDoctor: ['Batuk 2 minggu atau lebih.', 'Jika anda kontak rapat pesakit TB.', 'Jika mengalami kesan sampingan ubat TB seperti mata atau kulit kuning, muntah atau ruam.'],
  redFlags: {
    bm: ['Batuk darah dalam jumlah banyak.', 'Sesak nafas teruk.', 'Kulit atau mata kuning semasa mengambil ubat TB.'],
    en: ['Coughing up large amounts of blood.', 'Severe breathlessness.', 'Yellow skin or eyes while taking TB medicines.']
  },
  ask: ['Berapa lamakah saya perlu mengambil ubat TB?', 'Bilakah saya tidak lagi berjangkit?', 'Adakah ahli keluarga saya perlu disaring?'],
  quiz: [
    { q: 'Batuk selama berapa lamakah perlu diperiksa untuk TB?', o: ['2 minggu atau lebih', '1 hari', '1 jam'], a: 0, e: 'Batuk berpanjangan selama 2 minggu atau lebih perlu diperiksa untuk TB.' },
    { q: 'Bolehkah TB disembuhkan?', o: ['Ya, dengan rawatan yang lengkap', 'Tidak sama sekali', 'Hanya dengan ubat tradisional'], a: 0, e: 'TB boleh disembuhkan jika ubat diambil dengan lengkap mengikut tempoh yang ditetapkan.' }
  ],
  refs: ['who-tb', 'kkm', 'infosihat']
},
{
  id: 'influenza', cat: 'cd', icon: 'thermo',
  name: { bm: 'Influenza (Selesema)', en: 'Influenza (Flu)' },
  aliases: ['influenza', 'flu', 'selesema', 'selsema', 'demam selesema', 'ili', 'batuk selesema', 'hidung berair', 'vaksin flu'],
  summary: { bm: 'Jangkitan virus pernafasan yang mudah merebak. Vaksin tahunan membantu melindungi golongan berisiko.', en: 'A contagious respiratory virus. A yearly vaccine helps protect at-risk groups.' },
  what: 'Influenza ialah jangkitan virus pada hidung, tekak dan paru-paru. Kebanyakan orang pulih dalam seminggu, tetapi ia boleh menjadi teruk bagi golongan berisiko.',
  cause: ['Virus influenza (jenis A dan B).'],
  symptoms: ['Demam secara tiba-tiba.', 'Batuk kering, sakit tekak dan hidung berair.', 'Sakit badan, sakit kepala dan sangat letih.'],
  risk: ['Warga emas.', 'Ibu hamil dan kanak-kanak kecil.', 'Pesakit penyakit kronik seperti diabetes, penyakit jantung, paru-paru atau buah pinggang.'],
  spread: ['Melalui titisan apabila pesakit batuk atau bersin.', 'Menyentuh permukaan tercemar kemudian menyentuh mata, hidung atau mulut.'],
  prevent: ['Vaksin influenza setiap tahun bagi golongan berisiko — tanya doktor anda.', 'Cuci tangan dengan kerap.', 'Tutup mulut ketika batuk dan pakai pelitup muka jika bergejala.', 'Berehat di rumah apabila sakit.'],
  complications: ['Radang paru-paru (pneumonia).', 'Memburukkan penyakit kronik.'],
  treatment: ['Rehat, minum banyak air dan ubat demam.', 'Antibiotik TIDAK berkesan untuk virus influenza.', 'Ubat antivirus untuk kes tertentu mengikut penilaian doktor.'],
  seeDoctor: ['Jika anda dalam golongan berisiko dan bergejala.', 'Jika demam tidak reda selepas 3 hari atau simptom bertambah teruk.'],
  redFlags: {
    bm: ['Sesak nafas atau nafas laju.', 'Sakit dada.', 'Keliru atau sangat mengantuk.', 'Tanda dehidrasi seperti sangat kurang kencing.'],
    en: ['Breathlessness or fast breathing.', 'Chest pain.', 'Confusion or extreme drowsiness.', 'Signs of dehydration such as passing very little urine.']
  },
  ask: ['Adakah saya layak mendapat vaksin influenza?', 'Bilakah saya boleh kembali bekerja?'],
  quiz: [
    { q: 'Adakah antibiotik berkesan untuk merawat influenza?', o: ['Ya', 'Tidak, kerana influenza disebabkan virus'], a: 1, e: 'Antibiotik hanya berkesan untuk jangkitan bakteria, bukan virus seperti influenza.' },
    { q: 'Siapakah yang paling digalakkan mendapat vaksin influenza?', o: ['Golongan berisiko seperti warga emas dan pesakit kronik', 'Tiada siapa', 'Hanya atlet'], a: 0, e: 'Golongan berisiko lebih mudah mendapat komplikasi influenza, jadi vaksin amat digalakkan.' }
  ],
  refs: ['who-flu', 'kkm']
},
{
  id: 'covid-19', cat: 'cd', icon: 'virus',
  name: { bm: 'COVID-19', en: 'COVID-19' },
  aliases: ['covid', 'covid-19', 'covid 19', 'koronavirus', 'coronavirus', 'sars-cov-2', 'long covid', 'hilang deria bau'],
  summary: { bm: 'Jangkitan virus SARS-CoV-2 yang menjejaskan sistem pernafasan. Vaksinasi dan amalan kebersihan melindungi golongan berisiko.', en: 'An infection by the SARS-CoV-2 virus affecting the respiratory system. Vaccination and hygiene protect at-risk groups.' },
  what: 'COVID-19 disebabkan oleh virus SARS-CoV-2. Kebanyakan orang mengalami simptom ringan, tetapi warga emas dan pesakit penyakit kronik berisiko mendapat penyakit teruk.',
  cause: ['Virus SARS-CoV-2.'],
  symptoms: ['Demam, batuk, sakit tekak dan selesema.', 'Letih dan sakit badan.', 'Hilang deria bau atau rasa.', 'Sesetengah orang tiada simptom.'],
  risk: ['Warga emas.', 'Pesakit penyakit kronik atau yang mempunyai imuniti lemah.', 'Ibu hamil.'],
  spread: ['Melalui titisan dan udara ketika bercakap, batuk atau bersin, terutamanya di tempat sesak dan tertutup.'],
  prevent: ['Dapatkan vaksin mengikut nasihat terkini KKM, terutamanya golongan berisiko.', 'Pakai pelitup muka jika bergejala atau berada di tempat sesak.', 'Cuci tangan dan pastikan pengudaraan yang baik.', 'Berehat di rumah apabila sakit.'],
  complications: ['Radang paru-paru dan kegagalan pernafasan.', 'Simptom berpanjangan selepas jangkitan (Long COVID) seperti letih dan sesak nafas.'],
  treatment: ['Rehat, minum air dan ubat untuk melegakan simptom.', 'Rawatan antivirus untuk golongan berisiko mengikut penilaian doktor.', 'Pantau tanda bahaya.'],
  seeDoctor: ['Jika anda dalam golongan berisiko dan bergejala.', 'Jika simptom berlarutan lebih daripada beberapa minggu.'],
  redFlags: {
    bm: ['Sesak nafas atau sukar bernafas.', 'Sakit atau tekanan dada berterusan.', 'Keliru, sukar dikejutkan atau bibir kebiruan.'],
    en: ['Breathlessness or difficulty breathing.', 'Persistent chest pain or pressure.', 'Confusion, hard to wake, or bluish lips.']
  },
  ask: ['Perlukah saya mendapatkan dos vaksin tambahan?', 'Bilakah saya boleh kembali bekerja?'],
  quiz: [
    { q: 'Apakah amalan baik jika anda mengalami simptom selesema?', o: ['Pakai pelitup muka dan berehat di rumah', 'Pergi ke majlis ramai orang', 'Berkongsi cawan minuman'], a: 0, e: 'Memakai pelitup muka dan berehat di rumah mengurangkan risiko jangkitan kepada orang lain.' },
    { q: 'Siapakah yang berisiko mendapat COVID-19 yang teruk?', o: ['Warga emas dan pesakit kronik', 'Hanya kanak-kanak sihat', 'Tiada siapa'], a: 0, e: 'Warga emas dan pesakit penyakit kronik lebih berisiko mendapat komplikasi.' }
  ],
  refs: ['who-covid', 'kkm']
},
{
  id: 'hfmd', cat: 'cd', icon: 'hand',
  name: { bm: 'Penyakit Tangan, Kaki dan Mulut (HFMD)', en: 'Hand, Foot and Mouth Disease (HFMD)' },
  aliases: ['hfmd', 'tangan kaki mulut', 'penyakit tangan kaki mulut', 'kaki tangan mulut', 'ptkm', 'ulser mulut kanak-kanak', 'hand foot mouth', 'lepuh tapak tangan'],
  summary: { bm: 'Jangkitan virus yang biasa dalam kalangan kanak-kanak kecil — ulser mulut dan ruam di tapak tangan dan kaki.', en: 'A common viral infection in young children — mouth ulcers and rash on the palms and soles.' },
  what: 'Penyakit Tangan, Kaki dan Mulut (HFMD) disebabkan oleh enterovirus. Ia biasa dalam kalangan kanak-kanak bawah 5 tahun dan mudah merebak di taska dan tadika. Kebanyakan kes ringan dan sembuh sendiri dalam 7–10 hari.',
  cause: ['Enterovirus seperti Coxsackievirus dan Enterovirus 71 (EV71).'],
  symptoms: ['Demam.', 'Ulser atau luka di dalam mulut — kanak-kanak enggan makan atau minum.', 'Ruam atau lepuh kecil di tapak tangan, tapak kaki dan punggung.'],
  risk: ['Kanak-kanak bawah 5 tahun.', 'Kanak-kanak di taska, tadika atau sekolah.'],
  spread: ['Sentuhan rapat dengan pesakit.', 'Air liur, cecair lepuh, najis, atau titisan batuk dan bersin.', 'Permukaan dan mainan yang tercemar.'],
  prevent: ['Cuci tangan dengan sabun dan air, terutama selepas menukar lampin dan sebelum makan.', 'Bersihkan mainan dan permukaan dengan kerap.', 'Kanak-kanak yang sakit perlu berehat di rumah sehingga sembuh.', 'Jangan berkongsi sudu, cawan atau tuala.'],
  complications: ['Dehidrasi kerana enggan minum.', 'Jarang berlaku: jangkitan otak (ensefalitis) dan masalah jantung, terutama akibat EV71.'],
  treatment: ['Tiada ubat khusus; rawatan untuk melegakan simptom.', 'Beri minum sedikit tetapi kerap; makanan lembut dan sejuk.', 'Ubat demam mengikut dos yang sesuai dengan berat badan anak seperti dinasihatkan.'],
  seeDoctor: ['Jika anak enggan minum atau kurang kencing.', 'Jika demam tinggi berterusan.'],
  redFlags: {
    bm: ['Anak sangat lemah, mengantuk atau sukar dikejutkan.', 'Muntah berterusan.', 'Tersentak-sentak ketika tidur, menggigil atau sawan.', 'Sesak nafas atau nafas laju.', 'Tanda dehidrasi: mulut kering, mata cengkung atau sangat kurang kencing.'],
    en: ['Child is very weak, drowsy or hard to wake.', 'Persistent vomiting.', 'Jerking movements during sleep, trembling or seizures.', 'Breathlessness or fast breathing.', 'Dehydration: dry mouth, sunken eyes or very little urine.']
  },
  ask: ['Bilakah anak saya boleh kembali ke taska atau sekolah?', 'Bagaimanakah memastikan anak cukup minum?'],
  quiz: [
    { q: 'Bagaimanakah HFMD paling mudah dicegah?', o: ['Mencuci tangan dengan sabun dan air', 'Memakai jaket tebal', 'Makan ubat cacing'], a: 0, e: 'Mencuci tangan dengan sabun dan air serta membersihkan mainan mengurangkan penularan HFMD.' },
    { q: 'Apakah tanda bahaya HFMD?', o: ['Anak sangat lemah atau tersentak-sentak', 'Anak mahu makan aiskrim', 'Anak tidur awal'], a: 0, e: 'Lemah teramat, tersentak-sentak atau sawan boleh menandakan komplikasi. Dapatkan rawatan segera.' }
  ],
  refs: ['kkm', 'infosihat']
},
{
  id: 'keracunan-makanan', cat: 'cd', icon: 'utensils',
  name: { bm: 'Keracunan Makanan', en: 'Food Poisoning' },
  aliases: ['keracunan makanan', 'food poisoning', 'cirit birit', 'cirit-birit', 'muntah cirit', 'gastro', 'gastroenteritis', 'sakit perut', 'diarrhoea', 'diarrhea', 'muntah', 'ors'],
  summary: { bm: 'Penyakit akibat makan atau minum makanan yang tercemar kuman atau toksin — muntah dan cirit-birit.', en: 'Illness from eating or drinking food contaminated with germs or toxins — vomiting and diarrhoea.' },
  what: 'Keracunan makanan berlaku selepas mengambil makanan atau minuman yang tercemar dengan kuman (bakteria, virus atau parasit) atau toksin. Simptom boleh bermula dalam beberapa jam hingga beberapa hari.',
  cause: ['Makanan tidak dimasak dengan sempurna atau disimpan pada suhu tidak sesuai.', 'Pengendali makanan tidak mencuci tangan.', 'Pencemaran silang antara makanan mentah dan makanan masak.', 'Air minuman yang tidak selamat.'],
  symptoms: ['Loya dan muntah.', 'Cirit-birit.', 'Sakit atau kejang perut.', 'Demam.'],
  risk: ['Kanak-kanak kecil, warga emas, ibu hamil dan mereka yang mempunyai imuniti lemah lebih berisiko mendapat penyakit teruk.'],
  spread: ['Melalui makanan atau air yang tercemar.', 'Sesetengah kuman boleh merebak melalui tangan yang tidak bersih.'],
  prevent: ['Amalkan 5 kunci keselamatan makanan: bersih, asingkan mentah dan masak, masak sempurna, simpan pada suhu selamat, guna air dan bahan mentah yang selamat.', 'Cuci tangan sebelum mengendalikan makanan dan selepas ke tandas.', 'Jangan makan makanan yang berbau atau tamat tempoh.'],
  complications: ['Dehidrasi (kekurangan air badan).', 'Kes jarang: masalah buah pinggang atau jangkitan darah.'],
  treatment: ['Minum air dan larutan garam pemulihan (ORS) sedikit demi sedikit.', 'Makan makanan ringan apabila selera kembali.', 'Antibiotik hanya diberi jika perlu oleh doktor.'],
  seeDoctor: ['Jika cirit-birit atau muntah berterusan lebih daripada sehari.', 'Jika kanak-kanak kecil, warga emas atau ibu hamil yang terjejas.', 'Jika beberapa orang sakit selepas makan makanan yang sama — maklumkan klinik.'],
  redFlags: {
    bm: ['Tanda dehidrasi teruk: sangat dahaga, mulut kering, kurang atau tidak kencing, pening ketika berdiri, mata cengkung.', 'Najis berdarah atau hitam.', 'Muntah berterusan sehingga tidak dapat minum.', 'Demam tinggi, sangat lemah atau keliru.'],
    en: ['Severe dehydration: very thirsty, dry mouth, little or no urine, dizzy on standing, sunken eyes.', 'Bloody or black stools.', 'Persistent vomiting and unable to drink.', 'High fever, extreme weakness or confusion.']
  },
  ask: ['Bagaimanakah cara menyediakan ORS dengan betul?', 'Bilakah saya boleh kembali bekerja (terutamanya pengendali makanan)?'],
  quiz: [
    { q: 'Apakah minuman terbaik untuk menggantikan air yang hilang akibat cirit-birit?', o: ['Larutan garam pemulihan (ORS)', 'Minuman bergas', 'Kopi pekat'], a: 0, e: 'ORS menggantikan air dan garam badan yang hilang dengan seimbang.' },
    { q: 'Yang manakah satu daripada 5 kunci keselamatan makanan?', o: ['Asingkan makanan mentah dan makanan masak', 'Biarkan makanan di luar semalaman', 'Cuci tangan hanya selepas makan'], a: 0, e: 'Mengasingkan makanan mentah dan masak mencegah pencemaran silang.' }
  ],
  refs: ['who-food', 'kkm']
},
{
  id: 'leptospirosis', cat: 'cd', icon: 'water',
  name: { bm: 'Leptospirosis (Penyakit Kencing Tikus)', en: 'Leptospirosis' },
  aliases: ['leptospirosis', 'kencing tikus', 'penyakit kencing tikus', 'lepto', 'demam tikus', 'tikus', 'air banjir', 'mandi sungai'],
  summary: { bm: 'Jangkitan bakteria daripada air kencing tikus dan haiwan, terutamanya melalui air banjir, sungai atau tanah yang tercemar.', en: 'A bacterial infection from the urine of rats and other animals, mainly through floodwater, rivers or contaminated soil.' },
  what: 'Leptospirosis atau "penyakit kencing tikus" disebabkan oleh bakteria Leptospira. Bakteria ini terdapat dalam air kencing haiwan yang dijangkiti, terutamanya tikus, dan boleh hidup lama dalam air dan tanah lembap.',
  cause: ['Bakteria Leptospira daripada air kencing tikus dan haiwan lain.'],
  symptoms: ['Demam tinggi secara tiba-tiba.', 'Sakit kepala dan sakit otot, terutamanya di betis.', 'Mata merah.', 'Loya, muntah dan cirit-birit.'],
  risk: ['Pekerja ladang, pertanian, penternak, pekerja pembetung dan pembersihan.', 'Aktiviti rekreasi air seperti mandi sungai atau air terjun.', 'Mangsa banjir dan mereka yang membersihkan kawasan selepas banjir.'],
  spread: ['Bakteria memasuki badan melalui luka pada kulit, mata, hidung atau mulut apabila bersentuhan dengan air atau tanah tercemar.', 'Jarang merebak dari orang ke orang.'],
  prevent: ['Pakai but dan sarung tangan ketika bekerja di kawasan berair atau berlumpur.', 'Tutup luka dengan pembalut kalis air.', 'Elakkan mandi sungai atau air terjun selepas hujan lebat atau banjir.', 'Kawal tikus: simpan makanan dalam bekas tertutup dan buang sampah dengan betul.'],
  complications: ['Kerosakan buah pinggang dan hati (penyakit kuning).', 'Pendarahan paru-paru.', 'Boleh membawa maut jika lewat dirawat.'],
  treatment: ['Antibiotik mengikut preskripsi doktor — lebih berkesan jika dimulakan awal.', 'Kes teruk memerlukan rawatan hospital.'],
  seeDoctor: ['Jika demam selepas bekerja di kawasan berair, aktiviti rekreasi air atau banjir — beritahu doktor tentang pendedahan ini.'],
  redFlags: {
    bm: ['Mata atau kulit kuning.', 'Kurang kencing.', 'Batuk berdarah atau sesak nafas.', 'Sangat lemah atau keliru.'],
    en: ['Yellow eyes or skin.', 'Passing little urine.', 'Coughing blood or breathlessness.', 'Extreme weakness or confusion.']
  },
  ask: ['Perlukah saya membuat ujian leptospirosis?', 'Apakah langkah perlindungan untuk pekerjaan saya?'],
  quiz: [
    { q: 'Haiwan manakah paling dikaitkan dengan leptospirosis?', o: ['Tikus', 'Burung', 'Ikan'], a: 0, e: 'Leptospirosis dikenali sebagai penyakit kencing tikus kerana tikus ialah pembawa utama.' },
    { q: 'Apakah yang perlu diberitahu kepada doktor jika demam selepas banjir?', o: ['Pendedahan kepada air banjir', 'Warna baju kegemaran', 'Tiada apa-apa'], a: 0, e: 'Sejarah pendedahan kepada air banjir atau sungai membantu doktor mempertimbangkan leptospirosis.' }
  ],
  refs: ['kkm', 'infosihat']
},
{
  id: 'rabies', cat: 'cd', icon: 'bandage',
  name: { bm: 'Rabies (Penyakit Anjing Gila)', en: 'Rabies' },
  aliases: ['rabies', 'anjing gila', 'penyakit anjing gila', 'gigitan anjing', 'gigitan kucing', 'cakaran kucing', 'gigitan monyet', 'digigit anjing', 'gigitan haiwan'],
  summary: { bm: 'Jangkitan virus yang hampir selalu membawa maut apabila simptom muncul — tetapi boleh dicegah dengan rawatan segera selepas gigitan.', en: 'A viral infection that is almost always fatal once symptoms appear — but preventable with prompt treatment after a bite.' },
  what: 'Rabies ialah jangkitan virus yang menyerang otak dan saraf. Ia merebak melalui gigitan atau cakaran haiwan yang dijangkiti seperti anjing, kucing dan monyet. Malaysia pernah mengalami wabak rabies, terutamanya di Sarawak.',
  cause: ['Virus rabies dalam air liur haiwan yang dijangkiti.'],
  symptoms: ['Awal: demam, sakit kepala, kebas atau gatal di tempat gigitan.', 'Kemudian: takut air, gelisah, keliru, kekejangan dan lumpuh.', 'Simptom boleh muncul beberapa minggu hingga bulan selepas gigitan.'],
  risk: ['Digigit, dicakar atau dijilat pada luka oleh anjing, kucing, monyet atau haiwan liar.', 'Kanak-kanak (lebih kerap bermain dengan haiwan).'],
  spread: ['Gigitan, cakaran atau jilatan pada kulit yang luka oleh haiwan yang dijangkiti.'],
  prevent: ['Vaksin haiwan peliharaan mengikut jadual.', 'Jangan mengusik atau memberi makan haiwan liar dan terbiar.', 'Selepas digigit: cuci luka dengan sabun dan air mengalir sekurang-kurangnya 15 minit, kemudian dapatkan rawatan SEGERA.'],
  complications: ['Hampir selalu membawa maut apabila simptom telah muncul.'],
  treatment: ['Rawatan selepas pendedahan: pencucian luka, vaksin rabies dan imunoglobulin mengikut penilaian doktor.', 'Rawatan mesti dimulakan secepat mungkin selepas gigitan.'],
  seeDoctor: ['SEGERA selepas sebarang gigitan atau cakaran haiwan, walaupun luka kecil.', 'Maklumkan jenis haiwan dan keadaannya kepada doktor.'],
  redFlags: {
    bm: ['Sebarang gigitan atau cakaran haiwan — jangan tunggu simptom.', 'Gigitan di muka, kepala, leher atau tangan, atau luka yang dalam.'],
    en: ['Any animal bite or scratch — do not wait for symptoms.', 'Bites on the face, head, neck or hands, or deep wounds.']
  },
  ask: ['Perlukah saya vaksin rabies dan berapa dos?', 'Apakah yang perlu dilakukan terhadap haiwan yang menggigit?'],
  quiz: [
    { q: 'Apakah langkah pertama selepas digigit anjing?', o: ['Cuci luka dengan sabun dan air mengalir sekurang-kurangnya 15 minit, kemudian dapatkan rawatan', 'Sapu minyak dan abaikan', 'Tunggu sehingga demam'], a: 0, e: 'Mencuci luka dengan segera dan mendapatkan rawatan boleh mencegah rabies.' },
    { q: 'Bilakah rawatan rabies perlu dimulakan?', o: ['Secepat mungkin selepas gigitan', 'Selepas simptom muncul', 'Setahun kemudian'], a: 0, e: 'Apabila simptom muncul, rabies hampir selalu membawa maut. Rawatan awal selepas pendedahan sangat penting.' }
  ],
  refs: ['who-rabies', 'kkm']
},
{
  id: 'hepatitis-b-c', cat: 'cd', icon: 'drop',
  name: { bm: 'Hepatitis B dan C', en: 'Hepatitis B and C' },
  aliases: ['hepatitis', 'hepatitis b', 'hepatitis c', 'hep b', 'hep c', 'sakit kuning', 'penyakit hati', 'radang hati', 'jaundis', 'kuning', 'sirosis'],
  summary: { bm: 'Jangkitan virus yang menyerang hati dan merebak melalui darah dan cecair badan. Hepatitis B boleh dicegah dengan vaksin; Hepatitis C boleh dirawat.', en: 'Viral infections of the liver spread through blood and body fluids. Hepatitis B is vaccine-preventable; Hepatitis C is treatable.' },
  what: 'Hepatitis B dan C ialah jangkitan virus yang menyebabkan radang hati. Ramai pesakit tidak tahu mereka dijangkiti kerana tiada simptom selama bertahun-tahun. Jangkitan kronik boleh menyebabkan sirosis dan kanser hati.',
  cause: ['Virus Hepatitis B (HBV) dan virus Hepatitis C (HCV).'],
  symptoms: ['Kebanyakan TIADA simptom.', 'Letih, loya dan hilang selera makan.', 'Mata dan kulit kuning, air kencing berwarna gelap.'],
  risk: ['Bayi yang lahir daripada ibu yang dijangkiti (Hepatitis B).', 'Berkongsi jarum, alat cukur atau berus gigi.', 'Hubungan seks tanpa perlindungan.', 'Tatu atau tindik dengan alatan tidak steril.'],
  spread: ['Melalui darah dan cecair badan.', 'TIDAK merebak melalui makan bersama, bersalaman atau berpelukan.'],
  prevent: ['Vaksin Hepatitis B diberikan kepada bayi dalam jadual imunisasi kebangsaan; orang dewasa berisiko boleh bertanya doktor.', 'Jangan berkongsi jarum, alat cukur atau berus gigi.', 'Amalkan hubungan seks selamat.', 'Pastikan alatan tatu dan tindik steril.'],
  complications: ['Sirosis (pengerasan hati).', 'Kanser hati.', 'Kegagalan hati.'],
  treatment: ['Hepatitis B kronik: pemantauan berkala dan ubat antivirus jika perlu.', 'Hepatitis C: ubat antivirus moden boleh menyembuhkan kebanyakan pesakit.', 'Elakkan alkohol dan ubat yang membebankan hati.'],
  seeDoctor: ['Jika anda berisiko dan ingin membuat saringan.', 'Jika ahli keluarga menghidap Hepatitis B.', 'Jika mata atau kulit kuning.'],
  redFlags: {
    bm: ['Muntah darah atau najis hitam.', 'Perut membengkak dengan cepat.', 'Keliru atau sangat mengantuk.', 'Kulit dan mata sangat kuning dengan sakit perut teruk.'],
    en: ['Vomiting blood or black stools.', 'Rapidly swelling abdomen.', 'Confusion or extreme drowsiness.', 'Very yellow skin and eyes with severe abdominal pain.']
  },
  ask: ['Perlukah saya membuat saringan Hepatitis B atau C?', 'Adakah ahli keluarga saya perlu divaksin atau disaring?', 'Bolehkah Hepatitis C saya dirawat?'],
  quiz: [
    { q: 'Bagaimanakah Hepatitis B boleh dicegah?', o: ['Dengan vaksin Hepatitis B', 'Dengan makan sayur sahaja', 'Tidak boleh dicegah'], a: 0, e: 'Vaksin Hepatitis B ialah sebahagian daripada imunisasi kebangsaan dan sangat berkesan.' },
    { q: 'Adakah Hepatitis C merebak melalui makan bersama?', o: ['Ya', 'Tidak, ia merebak melalui darah'], a: 1, e: 'Hepatitis C merebak terutamanya melalui darah, contohnya berkongsi jarum.' }
  ],
  refs: ['who-hepb', 'who-hepc', 'kkm']
},
{
  id: 'hiv', cat: 'cd', icon: 'shield',
  name: { bm: 'HIV dan AIDS', en: 'HIV and AIDS' },
  aliases: ['hiv', 'aids', 'hiv/aids', 'virus hiv', 'ujian hiv', 'prep', 'art', 'imunodefisiensi'],
  summary: { bm: 'Virus yang melemahkan sistem imun. Ujian adalah sulit, dan rawatan membolehkan pesakit hidup sihat.', en: 'A virus that weakens the immune system. Testing is confidential, and treatment lets people live healthy lives.' },
  what: 'HIV menyerang sel imun badan. Tanpa rawatan, ia boleh menyebabkan AIDS iaitu peringkat lanjut jangkitan. Dengan rawatan antiretroviral (ART) yang konsisten, orang yang hidup dengan HIV boleh menjalani kehidupan yang panjang dan sihat.',
  cause: ['Virus HIV (Human Immunodeficiency Virus).'],
  symptoms: ['Ramai tiada simptom selama bertahun-tahun.', 'Sesetengah mengalami simptom seperti selesema beberapa minggu selepas jangkitan.', 'Peringkat lanjut: berat badan turun, jangkitan berulang dan demam berpanjangan.'],
  risk: ['Hubungan seks tanpa kondom.', 'Berkongsi jarum suntikan.', 'Bayi daripada ibu yang hidup dengan HIV tanpa rawatan.'],
  spread: ['Melalui darah, air mani, cecair faraj dan susu ibu.', 'TIDAK merebak melalui bersalaman, berpelukan, berkongsi pinggan, tandas atau gigitan nyamuk.'],
  prevent: ['Amalkan hubungan seks selamat dan gunakan kondom.', 'Jangan berkongsi jarum.', 'Ibu hamil menjalani saringan HIV semasa pemeriksaan antenatal.', 'Tanya tentang ubat pencegahan (PrEP) di klinik jika berisiko.'],
  complications: ['AIDS dan jangkitan oportunistik seperti TB.', 'Sesetengah jenis kanser.'],
  treatment: ['Ubat antiretroviral (ART) setiap hari sepanjang hayat.', 'Rawatan yang konsisten mengawal virus, melindungi kesihatan dan mengurangkan risiko jangkitan kepada pasangan.', 'Susulan dan ujian darah berkala.'],
  seeDoctor: ['Untuk ujian HIV secara sulit jika anda pernah berisiko.', 'Jika anda hamil — saringan HIV ialah sebahagian pemeriksaan antenatal.'],
  redFlags: {
    bm: ['Demam tinggi berpanjangan, sesak nafas atau sakit kepala teruk pada orang yang hidup dengan HIV.', 'Keliru atau sawan.'],
    en: ['Prolonged high fever, breathlessness or severe headache in a person living with HIV.', 'Confusion or seizures.']
  },
  ask: ['Di manakah saya boleh membuat ujian HIV secara sulit?', 'Adakah saya sesuai menggunakan PrEP?'],
  quiz: [
    { q: 'Bolehkah HIV merebak melalui bersalaman atau berkongsi pinggan?', o: ['Ya', 'Tidak'], a: 1, e: 'HIV tidak merebak melalui sentuhan harian, berkongsi pinggan atau tandas.' },
    { q: 'Apakah kesan rawatan ART yang diambil dengan konsisten?', o: ['Membolehkan hidup lebih panjang dan sihat', 'Tiada kesan', 'Memburukkan penyakit'], a: 0, e: 'ART mengawal virus, melindungi sistem imun dan mengurangkan risiko jangkitan.' }
  ],
  refs: ['who-hiv', 'kkm']
},
{
  id: 'kudis-buta', cat: 'cd', icon: 'bug',
  name: { bm: 'Kudis Buta (Skabies)', en: 'Scabies' },
  aliases: ['kudis buta', 'scabies', 'skabies', 'gatal malam', 'kudis', 'gatal-gatal', 'gatal celah jari', 'hama kulit'],
  summary: { bm: 'Jangkitan kulit oleh hama halus yang menyebabkan gatal teruk, terutama waktu malam. Mudah merebak melalui sentuhan rapat.', en: 'A skin infestation by tiny mites causing intense itch, especially at night. Spreads easily through close contact.' },
  what: 'Kudis buta (skabies) disebabkan oleh hama sangat kecil (Sarcoptes scabiei) yang menggali di bawah kulit. Ia boleh menjangkiti sesiapa sahaja tanpa mengira tahap kebersihan.',
  cause: ['Hama Sarcoptes scabiei.'],
  symptoms: ['Gatal teruk, terutama waktu malam.', 'Ruam atau bintil kecil di celah jari, pergelangan tangan, ketiak, pinggang dan kemaluan.', 'Garisan halus pada kulit (lorong hama).'],
  risk: ['Tinggal bersama atau bersentuhan rapat dengan pesakit.', 'Tempat tinggal yang sesak seperti asrama atau rumah jagaan.'],
  spread: ['Sentuhan kulit ke kulit yang lama.', 'Berkongsi tilam, cadar, tuala atau pakaian.'],
  prevent: ['Rawat semua ahli keluarga dan kontak rapat pada masa yang sama.', 'Basuh cadar, tuala dan pakaian dengan air panas dan jemur di bawah matahari.', 'Barang yang tidak boleh dibasuh disimpan dalam beg plastik tertutup selama beberapa hari.'],
  complications: ['Jangkitan bakteria pada kulit akibat garuan.', 'Bentuk teruk (skabies berkerak) pada mereka yang imunitinya lemah.'],
  treatment: ['Krim atau losyen ubat skabies mengikut arahan — biasanya disapu ke seluruh badan dari leher ke bawah.', 'Gatal mungkin berterusan beberapa minggu selepas rawatan yang berkesan.', 'Ulang rawatan jika diarahkan doktor.'],
  seeDoctor: ['Jika gatal teruk berpanjangan, terutama jika ahli keluarga lain juga gatal.', 'Jika kulit bernanah atau bengkak.'],
  redFlags: {
    bm: ['Kulit merah, panas, bengkak dan bernanah dengan demam.'],
    en: ['Red, hot, swollen, pus-filled skin with fever.']
  },
  ask: ['Bagaimanakah cara menyapu ubat skabies dengan betul?', 'Siapakah dalam keluarga yang perlu dirawat?'],
  quiz: [
    { q: 'Mengapakah semua ahli keluarga perlu dirawat serentak bagi kudis buta?', o: ['Untuk mengelakkan jangkitan berulang', 'Kerana ubatnya murah', 'Tidak perlu dirawat'], a: 0, e: 'Merawat semua kontak rapat serentak mencegah hama berpindah semula antara ahli keluarga.' },
    { q: 'Adakah kudis buta hanya berlaku kepada orang yang tidak mandi?', o: ['Ya', 'Tidak, sesiapa sahaja boleh dijangkiti'], a: 1, e: 'Kudis buta merebak melalui sentuhan rapat dan boleh menjangkiti sesiapa sahaja.' }
  ],
  refs: ['who-scabies', 'kkm']
},
{
  id: 'campak', cat: 'cd', icon: 'virus',
  name: { bm: 'Campak (Measles)', en: 'Measles' },
  aliases: ['campak', 'measles', 'demam campak', 'ruam campak', 'rubeola', 'mmr', 'ruam merah'],
  summary: { bm: 'Jangkitan virus yang sangat mudah merebak dan boleh menyebabkan komplikasi serius. Boleh dicegah dengan vaksin.', en: 'A highly contagious viral infection that can cause serious complications. Preventable by vaccination.' },
  what: 'Campak disebabkan oleh virus dan merupakan antara penyakit paling mudah berjangkit. Ia boleh menyebabkan radang paru-paru, jangkitan otak dan kematian, terutamanya dalam kalangan kanak-kanak yang tidak divaksin.',
  cause: ['Virus campak (measles virus).'],
  symptoms: ['Demam tinggi.', 'Batuk, hidung berair dan mata merah berair.', 'Ruam merah yang bermula di muka dan merebak ke seluruh badan.'],
  risk: ['Kanak-kanak dan orang dewasa yang tidak lengkap vaksin.', 'Bayi yang belum cukup umur untuk divaksin.', 'Kanak-kanak yang kekurangan zat makanan.'],
  spread: ['Melalui udara ketika pesakit batuk atau bersin.', 'Virus boleh kekal di udara dalam bilik selama beberapa jam.'],
  prevent: ['Vaksin campak (MMR) mengikut jadual imunisasi kebangsaan.', 'Semak buku rekod imunisasi anak anda.', 'Asingkan pesakit di rumah dan elakkan tempat awam semasa berjangkit.'],
  complications: ['Radang paru-paru.', 'Cirit-birit teruk dan dehidrasi.', 'Jangkitan otak (ensefalitis).', 'Buta dan kematian.'],
  treatment: ['Tiada ubat khusus untuk virus campak; rawatan bersifat sokongan.', 'Rehat, cecair dan ubat demam.', 'Vitamin A mungkin diberikan oleh doktor untuk kanak-kanak.'],
  seeDoctor: ['Jika demam dengan ruam — telefon klinik dahulu supaya tidak menjangkiti orang lain di ruang menunggu.', 'Jika anak belum lengkap vaksin.'],
  redFlags: {
    bm: ['Sesak nafas atau nafas laju.', 'Sangat mengantuk, keliru atau sawan.', 'Tidak boleh minum atau ada tanda dehidrasi.'],
    en: ['Breathlessness or fast breathing.', 'Extreme drowsiness, confusion or seizures.', 'Unable to drink or signs of dehydration.']
  },
  ask: ['Adakah vaksin anak saya lengkap?', 'Bilakah anak saya boleh kembali ke sekolah?'],
  quiz: [
    { q: 'Bagaimanakah campak dicegah dengan berkesan?', o: ['Vaksin MMR', 'Minum air kelapa', 'Antibiotik'], a: 0, e: 'Vaksin MMR sangat berkesan mencegah campak dan diberikan dalam jadual imunisasi kebangsaan.' },
    { q: 'Bagaimanakah campak merebak?', o: ['Melalui udara', 'Melalui gigitan nyamuk', 'Melalui makanan sahaja'], a: 0, e: 'Campak merebak melalui udara dan sangat mudah berjangkit.' }
  ],
  refs: ['who-measles', 'mygov-kanak']
},
{
  id: 'batuk-kokol', cat: 'cd', icon: 'baby',
  name: { bm: 'Batuk Kokol (Pertusis)', en: 'Whooping Cough (Pertussis)' },
  aliases: ['batuk kokol', 'pertussis', 'pertusis', 'whooping cough', 'batuk 100 hari', 'batuk rejan', 'tdap'],
  summary: { bm: 'Jangkitan bakteria yang menyebabkan batuk teruk berpanjangan. Sangat berbahaya untuk bayi kecil.', en: 'A bacterial infection causing severe, prolonged coughing fits. Very dangerous for young babies.' },
  what: 'Pertusis atau batuk kokol disebabkan oleh bakteria Bordetella pertussis. Ia menyebabkan serangan batuk yang teruk dan berpanjangan. Bayi yang belum lengkap vaksin paling berisiko mendapat komplikasi serius.',
  cause: ['Bakteria Bordetella pertussis.'],
  symptoms: ['Bermula seperti selesema biasa.', 'Serangan batuk bertubi-tubi diikuti bunyi "whoop" ketika menarik nafas.', 'Muntah selepas batuk.', 'Bayi mungkin tidak batuk kuat tetapi berhenti bernafas seketika atau menjadi biru.'],
  risk: ['Bayi bawah 6 bulan.', 'Kanak-kanak yang tidak lengkap vaksin.'],
  spread: ['Melalui titisan ketika batuk atau bersin.', 'Bayi selalunya dijangkiti oleh ahli keluarga yang batuk.'],
  prevent: ['Vaksin pertusis (dalam suntikan kombinasi) mengikut jadual imunisasi kebangsaan.', 'Vaksin Tdap untuk ibu hamil pada trimester kedua atau ketiga melindungi bayi selepas lahir.', 'Jauhkan bayi daripada orang yang batuk.'],
  complications: ['Radang paru-paru.', 'Berhenti bernafas, sawan dan kerosakan otak pada bayi.', 'Kematian dalam kalangan bayi kecil.'],
  treatment: ['Antibiotik mengikut preskripsi doktor.', 'Bayi kecil selalunya perlu dirawat di hospital.', 'Ahli keluarga terdekat mungkin perlu ubat pencegahan.'],
  seeDoctor: ['Batuk teruk berpanjangan, terutamanya jika ada bayi di rumah.', 'Batuk yang diikuti muntah atau bunyi "whoop".'],
  redFlags: {
    bm: ['Bayi berhenti bernafas seketika, menjadi biru atau sukar bernafas.', 'Bayi tidak mahu menyusu atau sangat lemah.', 'Sawan.'],
    en: ['Baby stops breathing briefly, turns blue or struggles to breathe.', 'Baby refuses to feed or is very weak.', 'Seizures.']
  },
  ask: ['Perlukah saya vaksin Tdap semasa hamil?', 'Perlukah ahli keluarga saya ubat pencegahan?'],
  quiz: [
    { q: 'Siapakah yang paling berisiko mendapat komplikasi batuk kokol?', o: ['Bayi kecil', 'Remaja yang sihat', 'Atlet'], a: 0, e: 'Bayi kecil paling berisiko mendapat komplikasi serius seperti berhenti bernafas.' },
    { q: 'Vaksin apakah diberikan kepada ibu hamil untuk melindungi bayi daripada batuk kokol?', o: ['Tdap', 'Vaksin campak', 'Vaksin rabies'], a: 0, e: 'Vaksin Tdap semasa hamil memindahkan perlindungan kepada bayi pada bulan-bulan awal.' }
  ],
  refs: ['mygov-ibu', 'kkm']
}
);

/* ===================== KESIHATAN IBU DAN ANAK ===================== */
SST.data.diseases.push(
{
  id: 'pemeriksaan-antenatal', cat: 'mch', icon: 'pregnant',
  name: { bm: 'Pemeriksaan Antenatal (Ibu Hamil)', en: 'Antenatal Care' },
  aliases: ['antenatal', 'ibu hamil', 'mengandung', 'hamil', 'pemeriksaan kehamilan', 'buku pink', 'kehamilan', 'pregnancy', 'pregnant', 'daftar hamil', 'asid folik'],
  summary: { bm: 'Pemeriksaan kesihatan berkala semasa hamil untuk memastikan ibu dan bayi sihat.', en: 'Regular health check-ups during pregnancy to keep mother and baby healthy.' },
  labels: { what: { bm: 'Apakah pemeriksaan antenatal?', en: 'What is antenatal care?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Apa yang dibuat semasa pemeriksaan?', en: 'What happens at a check-up?' }, risk: { bm: 'Siapakah yang memerlukannya?', en: 'Who needs it?' }, prevent: { bm: 'Tip kehamilan sihat', en: 'Healthy pregnancy tips' }, complications: { bm: 'Risiko jika tidak hadir pemeriksaan', en: 'Risks of missing check-ups' }, treatment: { bm: 'Perkhidmatan yang mungkin diberikan', en: 'Services that may be provided' }, seeDoctor: { bm: 'Bilakah perlu mula?', en: 'When to start?' } },
  what: 'Penjagaan antenatal ialah pemeriksaan dan nasihat kesihatan yang diterima oleh ibu sepanjang kehamilan. Ia membantu mengesan masalah lebih awal seperti darah tinggi, diabetes atau kurang darah.',
  cause: ['Mengesan awal masalah seperti darah tinggi, diabetes dan anemia.', 'Memantau pertumbuhan bayi.', 'Memberi suplemen dan vaksin yang diperlukan.', 'Menyediakan ibu untuk bersalin dan menjaga bayi.'],
  symptoms: ['Pemeriksaan berat badan, tekanan darah dan air kencing.', 'Ujian darah seperti hemoglobin, kumpulan darah dan saringan jangkitan.', 'Saringan diabetes kehamilan bagi ibu berisiko.', 'Pemeriksaan perut dan degupan jantung bayi.', 'Rekod dalam buku rekod kesihatan ibu.'],
  risk: ['Semua ibu hamil.', 'Ibu berisiko tinggi — contohnya mempunyai penyakit kronik, pernah mengalami komplikasi kehamilan, atau hamil kembar — memerlukan pemantauan lebih rapi.'],
  spread: null,
  prevent: ['Daftar kehamilan seawal mungkin di Klinik Kesihatan.', 'Ambil suplemen asid folik, zat besi dan lain-lain seperti yang dibekalkan.', 'Makan makanan seimbang — bukan "makan untuk dua orang".', 'Kekal aktif dengan senaman ringan yang selamat.', 'Elakkan merokok, asap rokok dan ubat tanpa nasihat.'],
  complications: ['Masalah seperti darah tinggi atau diabetes kehamilan lambat dikesan.', 'Risiko komplikasi kepada ibu dan bayi meningkat.'],
  treatment: ['Pemeriksaan berkala mengikut jadual.', 'Vaksin Tdap pada trimester kedua atau ketiga.', 'Pendidikan penyusuan susu ibu, persediaan bersalin dan penjagaan bayi.', 'Rujukan kepada pakar jika perlu.'],
  seeDoctor: ['Daftar sebaik sahaja anda tahu anda hamil.', 'Hadir setiap temujanji walaupun berasa sihat.'],
  redFlags: {
    bm: ['Pendarahan dari faraj.', 'Sakit kepala teruk, penglihatan kabur atau bengkak muka dan tangan secara tiba-tiba.', 'Sakit perut yang teruk.', 'Pergerakan bayi berkurangan atau tiada.', 'Air ketuban pecah atau keluar cecair dari faraj.', 'Demam tinggi atau sawan.'],
    en: ['Vaginal bleeding.', 'Severe headache, blurred vision or sudden swelling of the face and hands.', 'Severe abdominal pain.', 'Reduced or no baby movements.', 'Waters breaking or fluid leaking from the vagina.', 'High fever or seizures.']
  },
  ask: ['Bilakah temujanji saya seterusnya?', 'Apakah keputusan ujian darah saya?', 'Ubat atau suplemen apakah yang perlu saya ambil?', 'Di manakah saya dirancang untuk bersalin?'],
  quiz: [
    { q: 'Bilakah ibu hamil patut mendaftar untuk pemeriksaan antenatal?', o: ['Seawal mungkin selepas tahu hamil', 'Hanya pada bulan kelapan', 'Tidak perlu mendaftar'], a: 0, e: 'Pendaftaran awal membolehkan masalah dikesan dan dirawat lebih awal.' },
    { q: 'Yang manakah tanda bahaya semasa hamil?', o: ['Pergerakan bayi berkurangan', 'Selera makan bertambah', 'Mengantuk selepas makan'], a: 0, e: 'Pergerakan bayi yang berkurangan atau tiada perlu diperiksa segera.' }
  ],
  refs: ['mygov-ibu', 'kkm']
},
{
  id: 'diabetes-kehamilan', cat: 'mch', icon: 'drop',
  name: { bm: 'Diabetes Semasa Hamil (GDM)', en: 'Gestational Diabetes' },
  aliases: ['diabetes kehamilan', 'kencing manis semasa hamil', 'kencing manis hamil', 'gdm', 'gestational diabetes', 'gula tinggi hamil', 'ogtt'],
  summary: { bm: 'Paras gula darah tinggi yang dikesan semasa hamil. Boleh dikawal dengan pemakanan, aktiviti dan ubat jika perlu.', en: 'High blood sugar first detected in pregnancy. Managed with diet, activity and medicine if needed.' },
  what: 'Diabetes kehamilan (GDM) ialah paras gula dalam darah yang tinggi yang pertama kali dikesan semasa hamil. Ia biasanya hilang selepas bersalin, tetapi ibu berisiko lebih tinggi mendapat diabetes jenis 2 kemudian.',
  cause: ['Hormon kehamilan menyebabkan badan kurang sensitif kepada insulin.', 'Risiko meningkat dengan berat badan berlebihan dan sejarah keluarga diabetes.'],
  symptoms: ['Biasanya TIADA simptom — dikesan melalui ujian saringan seperti Ujian Toleransi Glukosa Oral (OGTT).'],
  risk: ['Berat badan berlebihan.', 'Sejarah keluarga diabetes.', 'Pernah mengalami diabetes kehamilan atau melahirkan bayi besar.', 'Umur ibu yang lebih tua.'],
  spread: null,
  prevent: ['Kawal berat badan sebelum dan semasa hamil.', 'Makan secara seimbang dan hadkan gula.', 'Kekal aktif mengikut nasihat petugas kesihatan.'],
  complications: ['Bayi besar dan kesukaran bersalin.', 'Gula rendah pada bayi selepas lahir.', 'Darah tinggi semasa hamil.', 'Risiko diabetes jenis 2 kepada ibu dan anak pada masa hadapan.'],
  treatment: ['Nasihat pemakanan dan aktiviti fizikal.', 'Pemantauan gula darah.', 'Insulin atau ubat lain jika perlu, mengikut preskripsi.', 'Ujian gula susulan selepas bersalin.'],
  seeDoctor: ['Hadir untuk ujian saringan seperti yang dijadualkan.', 'Ujian susulan selepas bersalin untuk memastikan gula kembali normal.'],
  redFlags: {
    bm: ['Pergerakan bayi berkurangan.', 'Tanda gula rendah jika menggunakan insulin: menggeletar, berpeluh atau keliru.', 'Sakit kepala teruk atau penglihatan kabur.'],
    en: ['Reduced baby movements.', 'Signs of low sugar if using insulin: shaking, sweating or confusion.', 'Severe headache or blurred vision.']
  },
  ask: ['Berapakah sasaran gula darah saya semasa hamil?', 'Bilakah ujian gula selepas bersalin?', 'Bagaimanakah saya boleh mengurangkan risiko diabetes pada masa hadapan?'],
  quiz: [
    { q: 'Bagaimanakah diabetes kehamilan biasanya dikesan?', o: ['Melalui ujian saringan gula darah', 'Melalui warna kulit', 'Melalui rasa air liur'], a: 0, e: 'Diabetes kehamilan biasanya tiada simptom dan dikesan melalui ujian seperti OGTT.' },
    { q: 'Selepas diabetes kehamilan, ibu lebih berisiko mendapat apa pada masa hadapan?', o: ['Diabetes jenis 2', 'Campak', 'Gigi berlubang sahaja'], a: 0, e: 'Ibu yang pernah mengalami diabetes kehamilan lebih berisiko mendapat diabetes jenis 2 dan perlu saringan berkala.' }
  ],
  refs: ['mygov-ibu', 'cpg-t2dm-2020']
},
{
  id: 'darah-tinggi-kehamilan', cat: 'mch', icon: 'pulse',
  name: { bm: 'Darah Tinggi Semasa Hamil (Pre-eklampsia)', en: 'High Blood Pressure in Pregnancy (Pre-eclampsia)' },
  aliases: ['darah tinggi semasa hamil', 'darah tinggi hamil', 'preeklampsia', 'pre-eklampsia', 'pre-eclampsia', 'preeclampsia', 'eklampsia', 'hipertensi kehamilan', 'pih', 'bengkak kaki hamil'],
  summary: { bm: 'Tekanan darah tinggi semasa hamil, termasuk pre-eklampsia yang boleh membahayakan ibu dan bayi.', en: 'High blood pressure during pregnancy, including pre-eclampsia, which can endanger mother and baby.' },
  what: 'Gangguan hipertensi dalam kehamilan termasuk darah tinggi kronik, darah tinggi kehamilan dan pre-eklampsia. Pre-eklampsia ialah darah tinggi bersama tanda kerosakan organ, biasanya selepas 20 minggu kehamilan, dan boleh menjadi teruk dengan cepat.',
  cause: ['Punca pre-eklampsia tidak difahami sepenuhnya; ia berkait dengan masalah uri (plasenta).'],
  symptoms: ['Selalunya TIADA simptom — dikesan melalui bacaan tekanan darah dan ujian air kencing.', 'Bengkak muka dan tangan yang tiba-tiba.', 'Sakit kepala teruk, penglihatan kabur atau sakit di bahagian atas perut.'],
  risk: ['Kehamilan pertama atau kehamilan kembar.', 'Darah tinggi, diabetes atau penyakit buah pinggang sebelum hamil.', 'Pernah mengalami pre-eklampsia.', 'Obesiti.'],
  spread: null,
  prevent: ['Hadir pemeriksaan antenatal secara berkala.', 'Ibu berisiko tinggi mungkin diberi ubat pencegahan (cth. aspirin dos rendah) oleh doktor — jangan ambil sendiri.'],
  complications: ['Eklampsia (sawan).', 'Strok serta kerosakan hati dan buah pinggang ibu.', 'Pertumbuhan bayi terbantut dan kelahiran pramatang.'],
  treatment: ['Pemantauan rapi tekanan darah dan ujian makmal.', 'Ubat darah tinggi yang selamat untuk kehamilan.', 'Kelahiran bayi mungkin dirancang lebih awal bagi keselamatan ibu dan bayi.'],
  seeDoctor: ['Jika bacaan tekanan darah tinggi semasa pemeriksaan.', 'Jika bengkak bertambah dengan cepat.'],
  redFlags: {
    bm: ['Sakit kepala teruk yang tidak hilang.', 'Penglihatan kabur atau nampak cahaya berkelip.', 'Sakit teruk di bahagian atas perut atau di bawah rusuk kanan.', 'Bengkak muka atau tangan secara tiba-tiba.', 'Sawan — HUBUNGI 999.', 'Sesak nafas.'],
    en: ['Severe headache that does not go away.', 'Blurred vision or flashing lights.', 'Severe pain in the upper abdomen or under the right ribs.', 'Sudden swelling of the face or hands.', 'Seizure — CALL 999.', 'Breathlessness.']
  },
  ask: ['Berapakah tekanan darah saya hari ini?', 'Perlukah saya aspirin dos rendah?', 'Apakah tanda yang memerlukan saya ke hospital segera?'],
  quiz: [
    { q: 'Yang manakah tanda bahaya pre-eklampsia?', o: ['Sakit kepala teruk dan penglihatan kabur', 'Selera makan bertambah', 'Mengidam buah'], a: 0, e: 'Sakit kepala teruk dan penglihatan kabur boleh menandakan pre-eklampsia teruk. Dapatkan rawatan segera.' },
    { q: 'Bolehkah ibu hamil mengambil aspirin sendiri untuk mencegah pre-eklampsia?', o: ['Ya, tanpa nasihat', 'Tidak, hanya jika dipreskripsi doktor'], a: 1, e: 'Aspirin dos rendah diberikan kepada ibu berisiko tinggi oleh doktor sahaja.' }
  ],
  refs: ['mygov-ibu', 'cpg-htn-2018']
},
{
  id: 'penyusuan-susu-ibu', cat: 'mch', icon: 'baby',
  name: { bm: 'Penyusuan Susu Ibu', en: 'Breastfeeding' },
  aliases: ['penyusuan susu ibu', 'susu ibu', 'menyusu', 'menyusukan', 'breastfeeding', 'susu badan', 'penyusuan', 'perah susu', 'puting luka'],
  summary: { bm: 'Susu ibu sahaja untuk 6 bulan pertama, kemudian diteruskan bersama makanan pelengkap sehingga 2 tahun atau lebih.', en: 'Breast milk only for the first 6 months, then continued with complementary foods up to 2 years or beyond.' },
  labels: { what: { bm: 'Apakah penyusuan susu ibu?', en: 'What is breastfeeding?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Tanda bayi mendapat susu yang cukup', en: 'Signs baby is getting enough milk' }, prevent: { bm: 'Tip penyusuan berjaya', en: 'Tips for successful breastfeeding' }, complications: { bm: 'Masalah biasa', en: 'Common problems' }, treatment: { bm: 'Bantuan yang ada', en: 'Help available' } },
  what: 'Penyusuan susu ibu ialah cara terbaik memberi makan bayi. WHO mengesyorkan penyusuan susu ibu secara eksklusif selama 6 bulan pertama dan diteruskan bersama makanan pelengkap sehingga 2 tahun atau lebih.',
  cause: ['Susu ibu mengandungi semua zat yang diperlukan bayi dalam 6 bulan pertama.', 'Melindungi bayi daripada jangkitan seperti cirit-birit dan radang paru-paru.', 'Membantu ikatan kasih sayang antara ibu dan bayi.', 'Mengurangkan risiko kanser payudara dan ovari bagi ibu.'],
  symptoms: ['Bayi menyusu dengan kerap — biasanya 8 hingga 12 kali sehari.', 'Lampin basah beberapa kali sehari selepas minggu pertama.', 'Berat badan bayi meningkat mengikut carta pertumbuhan.'],
  risk: null,
  spread: null,
  prevent: ['Mulakan penyusuan dalam masa sejam selepas lahir.', 'Susukan mengikut kehendak bayi, siang dan malam.', 'Pastikan pelekapan (latch) yang betul — mulut bayi terbuka luas.', 'Ibu bekerja boleh memerah dan menyimpan susu ibu.'],
  complications: ['Puting luka atau merekah — selalunya kerana pelekapan kurang betul.', 'Payudara bengkak (engorgement).', 'Saluran susu tersumbat atau mastitis.'],
  treatment: ['Kaunseling penyusuan di Klinik Kesihatan.', 'Bantuan teknik pelekapan dan posisi menyusu.', 'Nasihat penyimpanan susu perahan.'],
  seeDoctor: ['Jika bayi kurang lampin basah atau berat badan tidak naik.', 'Jika payudara merah, sakit dan anda demam.'],
  redFlags: {
    bm: ['Bayi sangat mengantuk, tidak mahu menyusu atau lemah.', 'Bayi kuning yang bertambah teruk.', 'Ibu demam tinggi dengan payudara merah, panas dan sangat sakit.'],
    en: ['Baby very sleepy, refusing feeds or weak.', 'Baby’s jaundice getting worse.', 'Mother has high fever with a red, hot, very painful breast.']
  },
  ask: ['Adakah pelekapan bayi saya betul?', 'Bagaimanakah menyimpan susu perahan dengan selamat?', 'Adakah ubat saya selamat semasa menyusu?'],
  quiz: [
    { q: 'Berapa lamakah bayi digalakkan diberi susu ibu sahaja (eksklusif)?', o: ['6 bulan pertama', '1 bulan', '2 minggu'], a: 0, e: 'Susu ibu secara eksklusif selama 6 bulan pertama memberi semua zat yang diperlukan bayi.' },
    { q: 'Apakah punca biasa puting luka?', o: ['Pelekapan yang kurang betul', 'Bayi terlalu kenyang', 'Minum air kosong'], a: 0, e: 'Pelekapan yang betul (mulut bayi terbuka luas) mengurangkan puting luka.' }
  ],
  refs: ['who-iycf', 'mygov-ibu']
},
{
  id: 'imunisasi-kanak-kanak', cat: 'mch', icon: 'syringe',
  name: { bm: 'Imunisasi Kanak-kanak', en: 'Childhood Immunisation' },
  aliases: ['imunisasi', 'vaksin', 'vaksinasi', 'suntikan bayi', 'vaccination', 'immunisation', 'immunization', 'jadual imunisasi', 'cucuk', 'jarum bayi', 'buku rekod kesihatan'],
  summary: { bm: 'Vaksin mengikut jadual kebangsaan melindungi kanak-kanak daripada penyakit berbahaya.', en: 'Vaccines on the national schedule protect children from dangerous diseases.' },
  labels: { what: { bm: 'Apakah imunisasi?', en: 'What is immunisation?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Kesan sampingan biasa selepas vaksin', en: 'Common side effects after vaccines' }, risk: { bm: 'Siapakah yang perlu?', en: 'Who needs it?' }, prevent: { bm: 'Tip semasa imunisasi', en: 'Tips on vaccination day' }, complications: { bm: 'Risiko jika tidak divaksin', en: 'Risks of not vaccinating' }, treatment: { bm: 'Jadual dan rekod', en: 'Schedule and records' } },
  what: 'Imunisasi melindungi kanak-kanak daripada penyakit berbahaya seperti campak, batuk kokol, difteria, polio dan Hepatitis B. Di Malaysia, vaksin dalam Program Imunisasi Kebangsaan diberikan di Klinik Kesihatan dan direkodkan dalam buku rekod kesihatan bayi dan kanak-kanak.',
  cause: ['Melindungi anak daripada penyakit yang boleh membawa maut atau kecacatan.', 'Melindungi masyarakat — termasuk bayi yang belum cukup umur untuk divaksin.'],
  symptoms: ['Demam ringan.', 'Sakit, merah atau bengkak di tempat suntikan.', 'Anak lebih rewel selama sehari dua.'],
  risk: ['Semua bayi dan kanak-kanak mengikut jadual umur.', 'Anak yang tertinggal dos perlu mendapatkan dos susulan.'],
  spread: null,
  prevent: ['Bawa buku rekod kesihatan anak setiap kali hadir.', 'Beritahu jururawat jika anak sedang sakit teruk atau pernah mengalami alahan teruk.', 'Susukan atau peluk anak semasa dan selepas suntikan untuk menenangkannya.'],
  complications: ['Anak terdedah kepada penyakit seperti campak, batuk kokol dan difteria.', 'Wabak boleh berlaku dalam komuniti.'],
  treatment: ['Ikut jadual dalam buku rekod kesihatan anak.', 'Jika tertinggal dos, tidak perlu bermula semula — tanya jururawat tentang dos susulan.'],
  seeDoctor: ['Jika demam berpanjangan lebih daripada 2 hari selepas vaksin.', 'Jika anda ragu tentang jadual vaksin anak.'],
  redFlags: {
    bm: ['Tanda alahan teruk dalam masa beberapa minit hingga jam selepas vaksin: sesak nafas, bengkak muka atau bibir, ruam meluas, pucat dan lemah.', 'Sawan.', 'Menangis berterusan dalam tempoh yang sangat lama atau anak sangat lemah.'],
    en: ['Signs of severe allergy within minutes to hours after a vaccine: breathlessness, swollen face or lips, widespread rash, pale and floppy.', 'Seizures.', 'Very prolonged inconsolable crying or a very weak child.']
  },
  ask: ['Vaksin apakah yang diberikan hari ini?', 'Bilakah temujanji vaksin seterusnya?', 'Apakah yang perlu saya lakukan jika anak demam selepas vaksin?'],
  quiz: [
    { q: 'Jika anak tertinggal satu dos vaksin, apakah yang patut dilakukan?', o: ['Tanya jururawat tentang dos susulan', 'Abaikan sahaja', 'Mula semula semua vaksin'], a: 0, e: 'Dos yang tertinggal boleh disambung semula tanpa perlu bermula dari awal.' },
    { q: 'Apakah kesan sampingan biasa selepas vaksin?', o: ['Demam ringan dan sakit di tempat suntikan', 'Rambut gugur', 'Gigi tercabut'], a: 0, e: 'Demam ringan dan sakit di tempat suntikan adalah biasa dan biasanya hilang dalam sehari dua.' }
  ],
  refs: ['mygov-kanak', 'kkm']
},
{
  id: 'pemakanan-kanak-kanak', cat: 'mch', icon: 'apple',
  name: { bm: 'Pemakanan Kanak-kanak', en: 'Child Nutrition' },
  aliases: ['pemakanan kanak-kanak', 'pemakanan anak', 'makanan bayi', 'makanan pelengkap', 'anak kurus', 'anak gemuk', 'berat badan anak', 'tumbesaran', 'bantut', 'anak tak nak makan', 'child nutrition'],
  summary: { bm: 'Makanan seimbang menyokong pertumbuhan dan perkembangan anak. Mulakan makanan pelengkap pada usia 6 bulan.', en: 'Balanced food supports a child’s growth and development. Start complementary foods at 6 months.' },
  labels: { what: { bm: 'Apakah pemakanan kanak-kanak yang baik?', en: 'What is good child nutrition?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Tanda pertumbuhan yang baik', en: 'Signs of good growth' }, risk: { bm: 'Siapakah berisiko masalah pemakanan?', en: 'Who is at risk of nutrition problems?' }, prevent: { bm: 'Tip pemakanan anak', en: 'Child feeding tips' }, complications: { bm: 'Masalah jika pemakanan tidak seimbang', en: 'Problems from an unbalanced diet' }, treatment: { bm: 'Bantuan yang ada', en: 'Help available' } },
  what: 'Pemakanan yang baik penting untuk pertumbuhan fizikal, perkembangan otak dan daya tahan anak. Bayi memerlukan makanan pelengkap mulai usia 6 bulan bersama susu ibu.',
  cause: ['Zat makanan membina otot, tulang dan otak.', 'Tabiat makan yang baik bermula sejak kecil.'],
  symptoms: ['Berat dan tinggi meningkat mengikut carta pertumbuhan dalam buku rekod kesihatan.', 'Anak aktif dan ceria.'],
  risk: ['Anak yang kerap sakit atau cirit-birit.', 'Kerap mengambil makanan ringan dan minuman manis.', 'Keluarga yang menghadapi kesukaran mendapatkan makanan.'],
  spread: null,
  prevent: ['Mulakan makanan pelengkap pada usia 6 bulan — bubur lembut, kemudian makanan pelbagai tekstur.', 'Beri makanan daripada pelbagai kumpulan: bijirin, sayur, buah, ikan, ayam, telur dan kekacang.', 'Elakkan minuman manis dan makanan ringan bergula atau masin.', 'Jangan tambah garam atau gula pada makanan bayi.', 'Makan bersama keluarga dan jadi contoh yang baik.'],
  complications: ['Kekurangan berat badan atau terbantut.', 'Berat badan berlebihan dan obesiti.', 'Anemia kekurangan zat besi.', 'Gigi berlubang.'],
  treatment: ['Pemantauan pertumbuhan di Klinik Kesihatan.', 'Kaunseling oleh pegawai pemakanan.', 'Program bantuan makanan untuk kanak-kanak yang layak.'],
  seeDoctor: ['Jika berat anak tidak naik atau turun.', 'Jika anak sangat memilih makanan sehingga menjejaskan pertumbuhan.'],
  redFlags: {
    bm: ['Anak sangat lemah, tidak mahu minum atau ada tanda dehidrasi.', 'Bengkak kaki pada anak yang kurus.'],
    en: ['Child very weak, refusing to drink or showing signs of dehydration.', 'Swollen feet in a thin child.']
  },
  ask: ['Adakah pertumbuhan anak saya normal mengikut carta?', 'Makanan apakah yang sesuai untuk umur anak saya?'],
  quiz: [
    { q: 'Pada usia berapakah makanan pelengkap patut dimulakan?', o: ['6 bulan', '1 bulan', '2 tahun'], a: 0, e: 'Makanan pelengkap dimulakan pada usia 6 bulan, sambil meneruskan susu ibu.' },
    { q: 'Perlukah gula atau garam ditambah pada makanan bayi?', o: ['Ya, supaya sedap', 'Tidak'], a: 1, e: 'Bayi tidak memerlukan tambahan garam atau gula. Ini membantu membentuk tabiat makan yang sihat.' }
  ],
  refs: ['who-iycf', 'mygov-kanak']
},
{
  id: 'tahap-perkembangan', cat: 'mch', icon: 'family',
  name: { bm: 'Tahap Perkembangan Anak', en: 'Developmental Milestones' },
  aliases: ['tahap perkembangan', 'perkembangan anak', 'milestone', 'milestones', 'lambat bercakap', 'lambat berjalan', 'autisme', 'autism', 'kelewatan perkembangan', 'speech delay'],
  summary: { bm: 'Kemahiran baharu yang biasanya dicapai anak mengikut umur — seperti senyum, duduk, berjalan dan bercakap.', en: 'New skills children usually reach by certain ages — smiling, sitting, walking and talking.' },
  labels: { what: { bm: 'Apakah tahap perkembangan?', en: 'What are developmental milestones?' }, cause: { bm: 'Apa yang mempengaruhi perkembangan?', en: 'What affects development?' }, symptoms: { bm: 'Contoh tahap perkembangan (anggaran umur)', en: 'Example milestones (approximate ages)' }, risk: { bm: 'Bila perlu lebih perhatian?', en: 'Who needs closer attention?' }, prevent: { bm: 'Cara menyokong perkembangan anak', en: 'How to support development' }, complications: { bm: 'Mengapa pengesanan awal penting?', en: 'Why early detection matters' }, treatment: { bm: 'Bantuan yang ada', en: 'Help available' } },
  what: 'Tahap perkembangan ialah kemahiran yang biasanya dicapai oleh kanak-kanak dalam lingkungan umur tertentu, merangkumi pergerakan, pertuturan, sosial dan pembelajaran. Setiap anak berkembang pada kadar sendiri, tetapi kelewatan perlu dikesan awal.',
  cause: ['Genetik, kesihatan, pemakanan dan rangsangan daripada persekitaran.', 'Interaksi dengan ibu bapa — bercakap, bermain dan membaca bersama.'],
  symptoms: ['Sekitar 2 bulan: senyum apabila diajak berbual.', 'Sekitar 6 bulan: berguling dan mula duduk dengan sokongan.', 'Sekitar 12 bulan: berdiri sambil berpaut dan menyebut perkataan mudah seperti "mama".', 'Sekitar 18 bulan: berjalan sendiri.', 'Sekitar 2 tahun: menyambung dua perkataan.'],
  risk: ['Bayi pramatang atau berat lahir rendah.', 'Komplikasi semasa kelahiran.', 'Ahli keluarga dengan masalah perkembangan.'],
  spread: null,
  prevent: ['Bercakap, bernyanyi dan membaca bersama anak setiap hari.', 'Beri peluang bermain dan bergerak bebas dengan selamat.', 'Hadkan masa skrin, terutamanya bagi anak bawah 2 tahun.', 'Hadir pemeriksaan kesihatan anak secara berkala.'],
  complications: ['Intervensi awal memberi hasil yang lebih baik untuk pertuturan, pembelajaran dan kemahiran sosial anak.'],
  treatment: ['Penilaian perkembangan di Klinik Kesihatan.', 'Rujukan kepada pakar pediatrik, terapi cara kerja, terapi pertuturan atau fisioterapi jika perlu.'],
  seeDoctor: ['Jika anak kehilangan kemahiran yang sudah dikuasai.', 'Jika anak tidak memandang mata, tidak menoleh apabila dipanggil, atau tidak bercakap seperti kanak-kanak sebaya.', 'Jika anda risau tentang perkembangan anak — kebimbangan ibu bapa penting.'],
  redFlags: {
    bm: ['Sawan.', 'Anak tiba-tiba lemah sebelah badan atau sangat mengantuk.'],
    en: ['Seizures.', 'Sudden one-sided weakness or extreme drowsiness in a child.']
  },
  ask: ['Adakah perkembangan anak saya sesuai dengan umurnya?', 'Aktiviti apakah yang boleh saya buat di rumah?', 'Perlukah anak saya dirujuk?'],
  quiz: [
    { q: 'Apakah yang perlu dilakukan jika anak kehilangan kemahiran yang sudah dikuasai?', o: ['Dapatkan penilaian doktor', 'Tunggu beberapa tahun', 'Abaikan'], a: 0, e: 'Kehilangan kemahiran perlu dinilai segera oleh doktor.' },
    { q: 'Aktiviti manakah menyokong perkembangan bahasa anak?', o: ['Bercakap dan membaca bersama anak', 'Menonton skrin sepanjang hari', 'Membiarkan anak bersendirian'], a: 0, e: 'Interaksi seperti bercakap, bernyanyi dan membaca merangsang perkembangan bahasa.' }
  ],
  refs: ['mygov-kanak', 'kkm']
},
{
  id: 'perancang-keluarga', cat: 'mch', icon: 'family',
  name: { bm: 'Perancang Keluarga', en: 'Family Planning' },
  aliases: ['perancang keluarga', 'kontraseptif', 'kontrasepsi', 'pil perancang', 'family planning', 'jarak kelahiran', 'kondom', 'iud', 'implan', 'suntikan perancang'],
  summary: { bm: 'Membantu pasangan merancang bilangan anak dan jarak kehamilan untuk kesihatan ibu dan anak.', en: 'Helps couples plan the number and spacing of pregnancies for the health of mother and child.' },
  labels: { what: { bm: 'Apakah perancang keluarga?', en: 'What is family planning?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Kaedah yang ada', en: 'Available methods' }, risk: { bm: 'Siapakah yang boleh mendapatkannya?', en: 'Who can use it?' }, prevent: { bm: 'Tip memilih kaedah', en: 'Choosing a method' }, complications: { bm: 'Perkara yang perlu diketahui', en: 'Things to know' }, treatment: { bm: 'Perkhidmatan di klinik', en: 'Clinic services' } },
  what: 'Perancang keluarga membolehkan pasangan merancang bila dan berapa ramai anak yang diingini. Jarak kehamilan yang sesuai membantu ibu pulih dan mengurangkan risiko komplikasi kepada ibu dan bayi.',
  cause: ['Memberi masa untuk badan ibu pulih antara kehamilan.', 'Mengurangkan risiko komplikasi kehamilan.', 'Membantu perancangan kewangan dan keluarga.', 'Penting bagi wanita dengan penyakit kronik untuk merancang kehamilan ketika penyakit terkawal.'],
  symptoms: ['Kaedah jangka pendek: pil, suntikan, kondom.', 'Kaedah jangka panjang: implan, alat dalam rahim (IUD).', 'Kaedah kekal: pengikatan tiub (wanita) atau vasektomi (lelaki).'],
  risk: ['Pasangan yang ingin merancang kehamilan.', 'Ibu selepas bersalin.', 'Wanita dengan penyakit kronik seperti diabetes, darah tinggi atau sakit jantung.'],
  spread: null,
  prevent: ['Bincang bersama pasangan dan petugas kesihatan.', 'Pilih kaedah mengikut kesihatan, umur dan rancangan keluarga.', 'Beritahu doktor tentang penyakit dan ubat yang diambil.'],
  complications: ['Setiap kaedah ada kelebihan dan kesan sampingan.', 'Hanya kondom melindungi daripada jangkitan seksual.', 'Kesuburan biasanya kembali selepas berhenti kebanyakan kaedah sementara.'],
  treatment: ['Kaunseling dan pemberian kaedah perancang keluarga di Klinik Kesihatan.', 'Kaunseling pra-kehamilan.'],
  seeDoctor: ['Selepas bersalin untuk merancang kaedah yang sesuai.', 'Jika mengalami kesan sampingan kaedah semasa.'],
  redFlags: {
    bm: ['Sakit perut teruk atau pendarahan luar biasa.', 'Sakit dada, sesak nafas, sakit dan bengkak betis sebelah, atau sakit kepala teruk ketika menggunakan pil atau suntikan hormon.'],
    en: ['Severe abdominal pain or unusual bleeding.', 'Chest pain, breathlessness, a painful swollen calf, or severe headache while using hormonal pills or injections.']
  },
  ask: ['Kaedah manakah yang paling sesuai untuk saya?', 'Apakah kesan sampingannya?', 'Bilakah saya boleh mula selepas bersalin?'],
  quiz: [
    { q: 'Kaedah perancang manakah yang juga melindungi daripada jangkitan seksual?', o: ['Kondom', 'Pil perancang', 'Implan'], a: 0, e: 'Hanya kondom memberi perlindungan terhadap jangkitan seksual.' },
    { q: 'Mengapakah jarak kehamilan penting?', o: ['Memberi masa untuk badan ibu pulih', 'Tidak penting', 'Supaya bayi lebih besar'], a: 0, e: 'Jarak kehamilan yang sesuai membantu ibu pulih dan mengurangkan risiko komplikasi.' }
  ],
  refs: ['mygov-ibu', 'kkm']
}
);

/* ===================== KESIHATAN MENTAL ===================== */
SST.data.diseases.push(
{
  id: 'kemurungan', cat: 'mental', icon: 'brain',
  name: { bm: 'Kemurungan (Depresi)', en: 'Depression' },
  aliases: ['kemurungan', 'depression', 'murung', 'sedih', 'depresi', 'tertekan', 'tiada semangat', 'putus asa', 'sedih berpanjangan', 'meroyan'],
  summary: { bm: 'Perasaan sedih atau hilang minat yang berpanjangan dan menjejaskan kehidupan harian. Ia boleh dirawat.', en: 'Persistent sadness or loss of interest that affects daily life. It is treatable.' },
  what: 'Kemurungan ialah masalah kesihatan mental yang biasa. Ia lebih daripada rasa sedih sementara — perasaan sedih, kosong atau hilang minat berlarutan sekurang-kurangnya dua minggu dan menjejaskan kerja, hubungan dan kehidupan harian. Kemurungan bukan tanda kelemahan dan boleh dirawat.',
  cause: ['Gabungan faktor biologi, psikologi dan sosial.', 'Peristiwa hidup yang sukar seperti kehilangan, masalah kewangan atau konflik.', 'Penyakit kronik, kesakitan berpanjangan, atau selepas bersalin.'],
  symptoms: ['Sedih, kosong atau mudah menangis hampir setiap hari.', 'Hilang minat terhadap aktiviti yang dahulu disukai.', 'Gangguan tidur dan selera makan.', 'Letih, sukar fokus, rasa tidak berguna atau bersalah.', 'Fikiran tentang kematian atau mencederakan diri.'],
  risk: ['Sejarah keluarga.', 'Tekanan hidup, kesunyian dan penyakit kronik.', 'Penggunaan alkohol atau dadah.', 'Wanita selepas bersalin.'],
  spread: null,
  prevent: ['Kekal berhubung dengan keluarga dan rakan.', 'Aktif secara fizikal dan tidur secukupnya.', 'Kongsi perasaan dengan orang yang dipercayai.', 'Dapatkan bantuan awal apabila rasa tidak seperti biasa.'],
  complications: ['Menjejaskan kerja, pelajaran dan hubungan.', 'Memburukkan penyakit kronik.', 'Risiko mencederakan diri.'],
  treatment: ['Kaunseling atau terapi psikologi.', 'Ubat antidepresan jika perlu, mengikut preskripsi doktor.', 'Sokongan keluarga dan komuniti.', 'Pemulihan mengambil masa — teruskan rawatan.'],
  seeDoctor: ['Jika perasaan sedih atau hilang minat berlarutan lebih daripada 2 minggu.', 'Jika ia menjejaskan kerja, keluarga atau penjagaan diri.'],
  redFlags: {
    bm: ['Fikiran atau rancangan untuk membunuh diri atau mencederakan diri — dapatkan bantuan SEGERA (999).', 'Tidak dapat menjaga diri sendiri (tidak makan atau minum).', 'Mendengar suara atau melihat perkara yang orang lain tidak nampak.'],
    en: ['Thoughts or plans of suicide or self-harm — get help IMMEDIATELY (999).', 'Unable to look after oneself (not eating or drinking).', 'Hearing voices or seeing things others do not.']
  },
  ask: ['Apakah pilihan rawatan untuk saya?', 'Bagaimanakah saya boleh mendapatkan kaunseling?', 'Berapa lama rawatan diperlukan?'],
  quiz: [
    { q: 'Adakah kemurungan boleh dirawat?', o: ['Ya', 'Tidak'], a: 0, e: 'Kemurungan boleh dirawat melalui kaunseling, ubat dan sokongan sosial.' },
    { q: 'Apakah yang perlu dilakukan jika seseorang mempunyai fikiran untuk mencederakan diri?', o: ['Dapatkan bantuan segera — 999 atau talian sokongan', 'Biarkan dia bersendirian', 'Tunggu sehingga minggu depan'], a: 0, e: 'Ini keadaan kecemasan. Kekal bersamanya dan dapatkan bantuan segera.' }
  ],
  refs: ['who-depression', 'talian-heal', 'befrienders']
},
{
  id: 'kebimbangan', cat: 'mental', icon: 'pulse',
  name: { bm: 'Kebimbangan (Anzieti)', en: 'Anxiety' },
  aliases: ['kebimbangan', 'anxiety', 'anzieti', 'risau', 'cemas', 'panik', 'serangan panik', 'panic attack', 'gelisah', 'berdebar'],
  summary: { bm: 'Rasa risau atau takut yang berlebihan dan berpanjangan sehingga mengganggu kehidupan harian.', en: 'Excessive, persistent worry or fear that interferes with daily life.' },
  what: 'Rasa bimbang adalah normal sekali-sekala. Gangguan kebimbangan (anzieti) berlaku apabila rasa takut atau risau berlebihan, sukar dikawal dan berlarutan sehingga menjejaskan kehidupan harian. Ia boleh dirawat.',
  cause: ['Gabungan faktor genetik, personaliti dan pengalaman hidup.', 'Tekanan berpanjangan, trauma atau penyakit fizikal.', 'Kafein berlebihan, alkohol atau sesetengah bahan.'],
  symptoms: ['Risau berlebihan dan sukar berehat.', 'Jantung berdebar, berpeluh, menggeletar atau sesak nafas.', 'Sukar tidur dan sukar fokus.', 'Serangan panik: rasa takut melampau secara tiba-tiba dengan simptom fizikal.'],
  risk: ['Sejarah keluarga.', 'Pengalaman trauma atau tekanan.', 'Penyakit kronik.'],
  spread: null,
  prevent: ['Amalkan teknik pernafasan perlahan dan relaksasi.', 'Aktif secara fizikal dan tidur secukupnya.', 'Hadkan kafein.', 'Bercakap dengan orang yang dipercayai.'],
  complications: ['Kemurungan.', 'Mengelak aktiviti harian, kerja atau sekolah.'],
  treatment: ['Terapi psikologi seperti terapi kognitif tingkah laku (CBT).', 'Ubat jika perlu, mengikut preskripsi doktor.', 'Teknik bantu diri seperti pernafasan dan relaksasi.'],
  seeDoctor: ['Jika kebimbangan berlarutan dan mengganggu kehidupan.', 'Jika serangan panik berulang.'],
  redFlags: {
    bm: ['Sakit dada, sesak nafas atau pengsan — dapatkan pemeriksaan segera kerana ia juga boleh disebabkan masalah jantung atau paru-paru.', 'Fikiran untuk mencederakan diri.'],
    en: ['Chest pain, breathlessness or fainting — get checked immediately as these can also be caused by heart or lung problems.', 'Thoughts of self-harm.']
  },
  ask: ['Adakah simptom saya disebabkan anzieti atau masalah fizikal?', 'Apakah teknik yang boleh saya amalkan di rumah?'],
  quiz: [
    { q: 'Teknik manakah boleh membantu menenangkan kebimbangan?', o: ['Pernafasan perlahan dan dalam', 'Minum banyak kopi', 'Tidak tidur'], a: 0, e: 'Pernafasan perlahan membantu menenangkan badan dan minda.' },
    { q: 'Jika mengalami sakit dada dan sesak nafas, apakah tindakan yang betul?', o: ['Dapatkan pemeriksaan segera', 'Anggap ia hanya kebimbangan', 'Abaikan'], a: 0, e: 'Sakit dada dan sesak nafas perlu diperiksa untuk menolak masalah jantung atau paru-paru.' }
  ],
  refs: ['who-anxiety', 'talian-heal']
},
{
  id: 'stres', cat: 'mental', icon: 'brain',
  name: { bm: 'Stres', en: 'Stress' },
  aliases: ['stres', 'stress', 'tekanan', 'tekanan perasaan', 'tension', 'penat fikiran', 'tertekan kerja', 'serabut'],
  summary: { bm: 'Tindak balas semula jadi terhadap cabaran. Stres berpanjangan boleh menjejaskan kesihatan fizikal dan mental.', en: 'A natural response to challenges. Long-term stress can harm physical and mental health.' },
  what: 'Stres ialah tindak balas badan dan minda terhadap tekanan atau cabaran. Stres jangka pendek boleh membantu kita bertindak, tetapi stres berpanjangan boleh menjejaskan kesihatan.',
  cause: ['Tekanan kerja, kewangan, keluarga atau penyakit.', 'Perubahan hidup yang besar.', 'Kurang sokongan sosial.'],
  symptoms: ['Mudah marah, risau atau sedih.', 'Sakit kepala, sakit otot atau masalah perut.', 'Sukar tidur atau tidur berlebihan.', 'Perubahan selera makan.'],
  risk: ['Sesiapa sahaja — terutamanya penjaga pesakit, pekerja syif dan mereka yang menghadapi masalah kewangan.'],
  spread: null,
  prevent: ['Rancang masa dan tetapkan keutamaan.', 'Bersenam, tidur secukupnya dan makan seimbang.', 'Luangkan masa untuk aktiviti yang menenangkan dan amalan kerohanian.', 'Bercakap dengan keluarga atau rakan.'],
  complications: ['Darah tinggi dan penyakit jantung.', 'Kemurungan dan kebimbangan.', 'Tabiat tidak sihat seperti merokok atau makan berlebihan.'],
  treatment: ['Teknik pengurusan stres.', 'Kaunseling.', 'Rawatan masalah kesihatan yang berkaitan.'],
  seeDoctor: ['Jika stres menjejaskan tidur, kerja atau hubungan untuk tempoh yang lama.'],
  redFlags: {
    bm: ['Fikiran untuk mencederakan diri atau orang lain.', 'Sakit dada atau sesak nafas.'],
    en: ['Thoughts of harming yourself or others.', 'Chest pain or breathlessness.']
  },
  ask: ['Di manakah saya boleh mendapatkan kaunseling?', 'Adakah simptom fizikal saya berkaitan dengan stres?'],
  quiz: [
    { q: 'Yang manakah cara sihat mengurus stres?', o: ['Bersenam dan bercakap dengan orang yang dipercayai', 'Merokok lebih banyak', 'Tidak tidur'], a: 0, e: 'Senaman dan sokongan sosial membantu mengurus stres dengan sihat.' },
    { q: 'Stres berpanjangan boleh meningkatkan risiko apa?', o: ['Darah tinggi', 'Rambut lebih lebat', 'Penglihatan lebih tajam'], a: 0, e: 'Stres kronik berkait dengan darah tinggi dan penyakit jantung.' }
  ],
  refs: ['who-mental', 'talian-heal']
},
{
  id: 'masalah-tidur', cat: 'mental', icon: 'bed',
  name: { bm: 'Masalah Tidur', en: 'Sleep Problems' },
  aliases: ['masalah tidur', 'insomnia', 'susah tidur', 'tak boleh tidur', 'tidak boleh tidur', 'berdengkur', 'dengkur', 'sleep apnea', 'apnea tidur', 'tidur', 'mengantuk siang'],
  summary: { bm: 'Sukar tidur, kerap terjaga atau tidur tidak berkualiti boleh menjejaskan kesihatan dan keselamatan.', en: 'Trouble sleeping, frequent waking or poor-quality sleep can affect health and safety.' },
  what: 'Masalah tidur termasuk insomnia (sukar tidur atau kekal tidur) dan apnea tidur obstruktif (saluran pernafasan tersekat semasa tidur). Kebanyakan orang dewasa memerlukan sekitar 7 jam tidur atau lebih setiap malam.',
  cause: ['Stres, kebimbangan atau kemurungan.', 'Kafein, rokok atau alkohol.', 'Penggunaan skrin sebelum tidur.', 'Kerja syif.', 'Obesiti (apnea tidur), kesakitan atau kerap kencing pada waktu malam.'],
  symptoms: ['Sukar tidur atau kerap terjaga.', 'Bangun terlalu awal.', 'Mengantuk dan letih pada waktu siang.', 'Berdengkur kuat dan tercungap ketika tidur (apnea tidur).'],
  risk: ['Warga emas.', 'Pekerja syif.', 'Obesiti (untuk apnea tidur).', 'Masalah kesihatan mental.'],
  spread: null,
  prevent: ['Tidur dan bangun pada waktu yang sama setiap hari.', 'Elakkan kafein pada lewat petang dan malam.', 'Jauhkan telefon dan skrin sekurang-kurangnya sejam sebelum tidur.', 'Pastikan bilik tidur gelap, tenang dan selesa.', 'Bersenam pada waktu siang.'],
  complications: ['Kemalangan akibat mengantuk.', 'Darah tinggi, diabetes dan obesiti.', 'Masalah emosi dan tumpuan.'],
  treatment: ['Amalan kebersihan tidur.', 'Terapi tingkah laku untuk insomnia.', 'Rawatan apnea tidur seperti alat CPAP selepas penilaian.', 'Pil tidur hanya untuk jangka pendek atas nasihat doktor.'],
  seeDoctor: ['Jika masalah tidur berlarutan lebih daripada beberapa minggu.', 'Jika berdengkur kuat dan tercungap atau sangat mengantuk pada waktu siang.'],
  redFlags: {
    bm: ['Pernah hampir tertidur ketika memandu — elakkan memandu dan dapatkan penilaian segera.', 'Sesak nafas atau sakit dada pada waktu malam.'],
    en: ['Nearly falling asleep while driving — avoid driving and get assessed promptly.', 'Breathlessness or chest pain at night.']
  },
  ask: ['Perlukah saya ujian apnea tidur?', 'Adakah ubat saya mengganggu tidur?'],
  quiz: [
    { q: 'Yang manakah amalan baik sebelum tidur?', o: ['Jauhkan skrin sekurang-kurangnya sejam sebelum tidur', 'Minum kopi pekat', 'Bermain telefon di atas katil'], a: 0, e: 'Cahaya skrin dan aktiviti yang merangsang boleh mengganggu tidur.' },
    { q: 'Berdengkur kuat dengan tercungap ketika tidur mungkin tanda apa?', o: ['Apnea tidur', 'Tidur yang sangat sihat', 'Demam'], a: 0, e: 'Ia boleh menjadi tanda apnea tidur obstruktif yang perlu dinilai doktor.' }
  ],
  refs: ['who-mental', 'kkm']
},
{
  id: 'burnout', cat: 'mental', icon: 'sun',
  name: { bm: 'Burnout (Lesu Kerja)', en: 'Burnout' },
  aliases: ['burnout', 'burn out', 'lesu kerja', 'keletihan kerja', 'penat kerja', 'tekanan kerja', 'letih mental'],
  summary: { bm: 'Keletihan fizikal dan emosi akibat tekanan kerja berpanjangan yang tidak diurus dengan baik.', en: 'Physical and emotional exhaustion from long-term work stress that has not been well managed.' },
  what: 'Burnout ialah keadaan yang berpunca daripada tekanan kerja kronik yang tidak berjaya diurus. Ia dicirikan oleh rasa sangat letih, menjauhkan diri atau sinis terhadap kerja, dan rasa kurang berkesan. WHO mengklasifikasikannya sebagai fenomena pekerjaan, bukan penyakit, tetapi ia boleh menjejaskan kesihatan.',
  cause: ['Beban kerja berlebihan dan waktu kerja yang panjang.', 'Kurang kawalan atau sokongan di tempat kerja.', 'Konflik atau rasa tidak adil di tempat kerja.', 'Kurang masa rehat dan pemulihan.'],
  symptoms: ['Letih yang tidak hilang walaupun selepas berehat.', 'Hilang semangat dan rasa sinis terhadap kerja.', 'Prestasi menurun dan sukar fokus.', 'Sakit kepala, gangguan tidur dan mudah sakit.'],
  risk: ['Pekerja kesihatan, guru, penjaga dan pekerja syif.', 'Mereka yang sukar berkata "tidak" atau kurang sokongan.'],
  spread: null,
  prevent: ['Tetapkan sempadan waktu kerja dan rehat.', 'Ambil cuti dan rehat yang mencukupi.', 'Bincang beban kerja dengan penyelia.', 'Kekalkan hobi, senaman dan hubungan sosial.'],
  complications: ['Kemurungan dan kebimbangan.', 'Masalah fizikal seperti darah tinggi.', 'Kesilapan dan kemalangan di tempat kerja.'],
  treatment: ['Pengurusan stres dan rehat.', 'Kaunseling atau Program Bantuan Pekerja jika ada.', 'Perubahan beban dan persekitaran kerja.'],
  seeDoctor: ['Jika letih dan hilang semangat berlarutan berminggu-minggu.', 'Jika muncul tanda kemurungan.'],
  redFlags: {
    bm: ['Fikiran untuk mencederakan diri.', 'Tidak dapat berfungsi langsung atau menjaga diri.'],
    en: ['Thoughts of self-harm.', 'Unable to function at all or look after oneself.']
  },
  ask: ['Adakah ini burnout atau kemurungan?', 'Bagaimanakah saya boleh mendapatkan kaunseling?'],
  quiz: [
    { q: 'Apakah antara tanda burnout?', o: ['Letih berpanjangan dan hilang semangat terhadap kerja', 'Semangat kerja yang sangat tinggi', 'Tidur nyenyak setiap malam'], a: 0, e: 'Burnout dicirikan oleh keletihan, sinis terhadap kerja dan rasa kurang berkesan.' },
    { q: 'Yang manakah langkah mencegah burnout?', o: ['Tetapkan masa rehat dan ambil cuti', 'Bekerja tanpa rehat', 'Abaikan hobi'], a: 0, e: 'Rehat dan sempadan kerja yang sihat membantu mencegah burnout.' }
  ],
  refs: ['who-mental', 'talian-heal']
},
{
  id: 'sokongan-kesihatan-mental', cat: 'mental', icon: 'chat',
  name: { bm: 'Sokongan Kesihatan Mental yang Ada', en: 'Available Mental Health Support' },
  aliases: ['sokongan kesihatan mental', 'kaunseling', 'talian heal', 'heal 15555', '15555', 'befrienders', 'bantuan emosi', 'mental health support', 'kaunselor', 'psikologi', 'psikiatri', 'talian bantuan'],
  summary: { bm: 'Bantuan kesihatan mental tersedia — di Klinik Kesihatan, melalui Talian HEAL 15555 dan pertubuhan sokongan.', en: 'Mental health help is available — at health clinics, through Talian HEAL 15555 and support organisations.' },
  labels: { what: { bm: 'Apakah sokongan yang ada?', en: 'What support is available?' }, cause: { bm: 'Mengapa mendapatkan bantuan penting?', en: 'Why getting help matters' }, symptoms: { bm: 'Bilakah perlu mendapatkan sokongan?', en: 'When to seek support?' }, risk: { bm: 'Siapakah yang boleh mendapatkannya?', en: 'Who can get it?' }, prevent: { bm: 'Cara menyokong orang lain', en: 'How to support others' }, complications: { bm: 'Halangan biasa', en: 'Common barriers' }, treatment: { bm: 'Saluran bantuan', en: 'Where to get help' }, seeDoctor: { bm: 'Langkah pertama', en: 'First steps' } },
  what: 'Sokongan kesihatan mental termasuk kaunseling, rawatan di Klinik Kesihatan, talian bantuan krisis dan sokongan komuniti. Mendapatkan bantuan ialah tanda kekuatan, bukan kelemahan.',
  cause: ['Rawatan awal memberi hasil yang lebih baik.', 'Anda tidak perlu menghadapi masalah bersendirian.'],
  symptoms: ['Rasa sedih, risau atau tertekan yang berpanjangan.', 'Sukar menguruskan kehidupan harian.', 'Menggunakan alkohol atau bahan lain untuk mengatasi perasaan.', 'Ingin bercakap dengan seseorang secara sulit.'],
  risk: ['Sesiapa sahaja — semua orang berhak mendapat sokongan.'],
  spread: null,
  prevent: ['Dengar tanpa menghakimi.', 'Tanya khabar dengan ikhlas dan kerap.', 'Galakkan mereka mendapatkan bantuan profesional.', 'Jika ada risiko bahaya, jangan tinggalkan mereka bersendirian dan hubungi 999.'],
  complications: ['Stigma dan rasa malu — masalah kesihatan mental boleh berlaku kepada sesiapa sahaja.', 'Tidak tahu di mana untuk mendapatkan bantuan.'],
  treatment: ['Klinik Kesihatan: saringan dan rawatan kesihatan mental, serta rujukan kepada pakar psikiatri atau kaunselor.', 'Talian HEAL 15555 (KKM): sokongan emosi dan intervensi krisis, setiap hari 8 pagi hingga 12 tengah malam.', 'Befrienders KL: 03-7627 2929, 24 jam, percuma dan sulit.', 'Kecemasan: 999.'],
  seeDoctor: ['Berbincang dengan doktor atau jururawat di Klinik Kesihatan hari ini.', 'Hubungi talian sokongan jika anda perlu bercakap dengan seseorang.'],
  redFlags: {
    bm: ['Fikiran atau rancangan untuk membunuh diri atau mencederakan diri — hubungi 999 atau pergi ke Jabatan Kecemasan terdekat.', 'Ancaman untuk mencederakan orang lain.'],
    en: ['Thoughts or plans of suicide or self-harm — call 999 or go to the nearest Emergency Department.', 'Threats to harm others.']
  },
  ask: ['Bolehkah saya dirujuk kepada kaunselor?', 'Adakah rawatan ini sulit?'],
  quiz: [
    { q: 'Apakah nombor Talian HEAL KKM untuk sokongan kesihatan mental?', o: ['15555', '999', '123'], a: 0, e: 'Talian HEAL 15555 menyediakan sokongan emosi dan intervensi krisis. Untuk kecemasan segera, hubungi 999.' },
    { q: 'Mendapatkan bantuan kesihatan mental ialah tanda...', o: ['Kekuatan', 'Kelemahan', 'Kegagalan'], a: 0, e: 'Mendapatkan bantuan menunjukkan keberanian dan kekuatan.' }
  ],
  refs: ['talian-heal', 'befrienders', 'who-mental']
}
);

/* ===================== KESIHATAN WARGA EMAS ===================== */
SST.data.diseases.push(
{
  id: 'pencegahan-jatuh', cat: 'elderly', icon: 'elder',
  name: { bm: 'Pencegahan Jatuh', en: 'Fall Prevention' },
  aliases: ['jatuh', 'pencegahan jatuh', 'fall', 'falls', 'tergelincir', 'jatuh warga emas', 'terjatuh', 'tongkat', 'keseimbangan'],
  summary: { bm: 'Jatuh adalah biasa dalam kalangan warga emas tetapi banyak kejadian boleh dicegah.', en: 'Falls are common in older people, but many can be prevented.' },
  labels: { what: { bm: 'Mengapa jatuh perlu diambil berat?', en: 'Why do falls matter?' }, cause: { bm: 'Apakah punca jatuh?', en: 'What causes falls?' }, symptoms: { bm: 'Tanda risiko jatuh', en: 'Signs of fall risk' }, complications: { bm: 'Apakah akibat jatuh?', en: 'Consequences of falls' } },
  what: 'Jatuh ialah antara punca utama kecederaan dalam kalangan warga emas. Ia bukan sekadar "nasib" — kebanyakan faktor risiko boleh dikenal pasti dan dikurangkan.',
  cause: ['Otot lemah dan keseimbangan kurang baik.', 'Penglihatan kurang jelas.', 'Ubat yang menyebabkan pening atau mengantuk.', 'Lantai licin, pencahayaan malap dan karpet longgar.', 'Tekanan darah turun ketika bangun berdiri.'],
  symptoms: ['Pernah jatuh dalam setahun yang lalu.', 'Rasa tidak stabil ketika berdiri atau berjalan.', 'Takut untuk jatuh.', 'Perlu berpaut pada perabot ketika berjalan.'],
  risk: ['Warga emas berumur 65 tahun ke atas.', 'Mengambil banyak jenis ubat.', 'Penyakit seperti strok, Parkinson, arthritis atau diabetes.'],
  spread: null,
  prevent: ['Lakukan senaman keseimbangan dan kekuatan secara berkala.', 'Pastikan rumah terang dan lantai kering; pasang pemegang di tandas.', 'Pakai kasut yang sesuai dan tidak licin.', 'Periksa mata secara berkala.', 'Minta doktor menyemak ubat yang boleh menyebabkan pening.', 'Bangun perlahan-lahan daripada baring atau duduk.'],
  complications: ['Patah tulang, terutama tulang pinggul.', 'Kecederaan kepala.', 'Hilang keyakinan dan keupayaan berdikari.'],
  treatment: ['Penilaian risiko jatuh di klinik.', 'Fisioterapi dan program senaman.', 'Semakan ubat.', 'Alat bantu berjalan jika perlu.'],
  seeDoctor: ['Jika pernah jatuh, walaupun tidak cedera.', 'Jika kerap pening atau rasa tidak stabil.'],
  redFlags: {
    bm: ['Selepas jatuh: tidak dapat bangun atau menggerakkan kaki, atau sakit pinggul yang teruk.', 'Kecederaan kepala dengan muntah, mengantuk, keliru atau sakit kepala teruk — terutamanya jika mengambil ubat pencair darah.'],
    en: ['After a fall: unable to get up or move the leg, or severe hip pain.', 'Head injury with vomiting, drowsiness, confusion or severe headache — especially if taking blood thinners.']
  },
  ask: ['Adakah ubat saya meningkatkan risiko jatuh?', 'Senaman apakah yang sesuai untuk keseimbangan saya?'],
  quiz: [
    { q: 'Yang manakah langkah mencegah jatuh di rumah?', o: ['Pasang lampu yang terang dan pemegang di tandas', 'Biarkan lantai basah', 'Pakai selipar licin'], a: 0, e: 'Pencahayaan yang baik dan pemegang di tandas mengurangkan risiko jatuh.' },
    { q: 'Jika warga emas pernah jatuh tanpa cedera, apakah yang patut dibuat?', o: ['Beritahu doktor untuk penilaian risiko jatuh', 'Abaikan', 'Berhenti berjalan sepenuhnya'], a: 0, e: 'Jatuh sebelum ini meningkatkan risiko jatuh lagi. Penilaian boleh membantu mencegahnya.' }
  ],
  refs: ['who-falls', 'who-ageing']
},
{
  id: 'demensia', cat: 'elderly', icon: 'brain',
  name: { bm: 'Demensia (Nyanyuk)', en: 'Dementia' },
  aliases: ['demensia', 'dementia', 'nyanyuk', 'nyanyok', 'pelupa', 'alzheimer', 'lupa ingatan', 'mudah lupa', 'hilang ingatan'],
  summary: { bm: 'Penurunan ingatan dan fungsi otak yang menjejaskan kehidupan harian — bukan sebahagian normal penuaan.', en: 'A decline in memory and brain function that affects daily life — not a normal part of ageing.' },
  what: 'Demensia ialah sekumpulan simptom akibat kerosakan otak yang menjejaskan ingatan, pemikiran, tingkah laku dan keupayaan menjalankan aktiviti harian. Penyakit Alzheimer ialah punca paling biasa. Demensia bukan bahagian biasa penuaan.',
  cause: ['Penyakit Alzheimer.', 'Strok atau masalah saluran darah otak (demensia vaskular).', 'Penyakit otak yang lain.'],
  symptoms: ['Lupa perkara yang baru berlaku dan mengulang soalan yang sama.', 'Keliru tentang masa dan tempat; sesat di tempat biasa.', 'Sukar melakukan tugasan harian seperti memasak atau mengurus wang.', 'Perubahan personaliti dan tingkah laku.'],
  risk: ['Umur meningkat.', 'Darah tinggi, diabetes, merokok dan kurang aktif.', 'Kurang interaksi sosial dan masalah pendengaran yang tidak dirawat.', 'Sejarah keluarga.'],
  spread: null,
  prevent: ['Kawal darah tinggi, diabetes dan kolesterol.', 'Kekal aktif secara fizikal, mental dan sosial.', 'Jangan merokok dan elakkan alkohol.', 'Rawat masalah pendengaran.'],
  complications: ['Kehilangan keupayaan berdikari.', 'Risiko jatuh, sesat dan kekurangan zat makanan.', 'Tekanan kepada penjaga.'],
  treatment: ['Tiada penawar, tetapi rawatan dan sokongan boleh membantu.', 'Ubat untuk sesetengah simptom mengikut penilaian doktor.', 'Rutin harian yang konsisten dan persekitaran yang selamat.', 'Sokongan dan latihan untuk penjaga.'],
  seeDoctor: ['Jika ingatan atau tingkah laku berubah dan menjejaskan kehidupan harian.', 'Jika penjaga berasa tertekan dan memerlukan sokongan.'],
  redFlags: {
    bm: ['Keliru yang berlaku secara tiba-tiba (dalam beberapa jam atau hari) — mungkin delirium akibat jangkitan atau masalah lain.', 'Tanda strok.', 'Sesat dan hilang dari rumah.'],
    en: ['Sudden confusion (over hours or days) — possibly delirium from an infection or other problem.', 'Stroke signs.', 'Wandering and going missing from home.']
  },
  ask: ['Adakah perubahan ingatan ini disebabkan demensia atau perkara lain?', 'Apakah sokongan yang ada untuk penjaga?'],
  quiz: [
    { q: 'Adakah demensia sebahagian biasa penuaan?', o: ['Ya, semua warga emas akan mengalaminya', 'Tidak'], a: 1, e: 'Demensia disebabkan penyakit otak dan bukan bahagian normal penuaan.' },
    { q: 'Keliru yang berlaku secara tiba-tiba pada warga emas perlu...', o: ['Diperiksa segera kerana mungkin delirium', 'Diabaikan', 'Dirawat dengan tidur sahaja'], a: 0, e: 'Keliru mengejut boleh disebabkan jangkitan atau masalah perubatan yang perlu dirawat segera.' }
  ],
  refs: ['who-dementia', 'who-ageing']
},
{
  id: 'osteoporosis', cat: 'elderly', icon: 'bone',
  name: { bm: 'Osteoporosis (Tulang Rapuh)', en: 'Osteoporosis' },
  aliases: ['osteoporosis', 'tulang rapuh', 'reput tulang', 'tulang lemah', 'patah tulang', 'kalsium', 'vitamin d', 'tulang reput'],
  summary: { bm: 'Tulang menjadi nipis dan rapuh sehingga mudah patah walaupun jatuh ringan.', en: 'Bones become thin and fragile, breaking easily even from a minor fall.' },
  what: 'Osteoporosis ialah keadaan di mana ketumpatan tulang berkurangan, menjadikan tulang rapuh dan mudah patah. Ia sering tiada simptom sehingga berlaku patah tulang, terutamanya di pinggul, tulang belakang dan pergelangan tangan.',
  cause: ['Kehilangan tulang semula jadi dengan usia.', 'Kekurangan hormon estrogen selepas menopaus.', 'Kurang kalsium, vitamin D dan aktiviti fizikal.', 'Sesetengah ubat seperti steroid jangka panjang.'],
  symptoms: ['Biasanya TIADA simptom.', 'Ketinggian berkurangan dan badan membongkok.', 'Sakit belakang akibat retak tulang belakang.', 'Patah tulang selepas jatuh ringan.'],
  risk: ['Wanita selepas menopaus.', 'Warga emas.', 'Badan kecil atau kurus.', 'Merokok dan alkohol.', 'Sejarah keluarga patah pinggul.'],
  spread: null,
  prevent: ['Ambil makanan kaya kalsium seperti susu, ikan bilis dan tauhu.', 'Dapatkan vitamin D melalui cahaya matahari dan makanan.', 'Lakukan senaman menanggung berat seperti berjalan dan latihan kekuatan.', 'Berhenti merokok dan elakkan alkohol.', 'Cegah jatuh.'],
  complications: ['Patah tulang pinggul yang menjejaskan pergerakan dan keupayaan berdikari.', 'Sakit belakang kronik.'],
  treatment: ['Ubat untuk menguatkan tulang mengikut preskripsi.', 'Suplemen kalsium dan vitamin D jika perlu.', 'Senaman dan pencegahan jatuh.'],
  seeDoctor: ['Jika pernah patah tulang akibat jatuh ringan.', 'Jika anda berisiko tinggi — tanya tentang penilaian kesihatan tulang.'],
  redFlags: {
    bm: ['Sakit pinggul teruk dan tidak dapat berdiri selepas jatuh.', 'Sakit belakang yang teruk secara tiba-tiba.'],
    en: ['Severe hip pain and unable to stand after a fall.', 'Sudden severe back pain.']
  },
  ask: ['Perlukah saya membuat ujian ketumpatan tulang?', 'Perlukah saya suplemen kalsium atau vitamin D?'],
  quiz: [
    { q: 'Senaman manakah membantu menguatkan tulang?', o: ['Berjalan dan latihan kekuatan', 'Duduk sepanjang hari', 'Tidur lebih lama'], a: 0, e: 'Senaman menanggung berat merangsang pembinaan tulang.' },
    { q: 'Siapakah yang paling berisiko mendapat osteoporosis?', o: ['Wanita selepas menopaus', 'Kanak-kanak', 'Remaja lelaki yang aktif'], a: 0, e: 'Kekurangan estrogen selepas menopaus mempercepatkan kehilangan tulang.' }
  ],
  refs: ['who-ageing', 'kkm']
},
{
  id: 'kerapuhan', cat: 'elderly', icon: 'elder',
  name: { bm: 'Kerapuhan Warga Emas (Frailty)', en: 'Frailty' },
  aliases: ['kerapuhan', 'frailty', 'frail', 'lemah badan', 'uzur', 'tak bermaya', 'warga emas lemah', 'otot lemah', 'sarkopenia', 'berat badan turun'],
  summary: { bm: 'Keadaan warga emas menjadi lemah dan kurang daya tahan, menyebabkan mudah jatuh sakit atau hilang keupayaan berdikari.', en: 'A state where older people become weak with low reserves, making illness and loss of independence more likely.' },
  what: 'Kerapuhan (frailty) ialah keadaan di mana tubuh warga emas kehilangan kekuatan, tenaga dan daya tahan. Mereka lebih mudah jatuh, sakit teruk atau bergantung kepada orang lain. Ia boleh dicegah dan diperbaiki.',
  cause: ['Kehilangan otot (sarkopenia) dan kurang aktif.', 'Pemakanan yang tidak mencukupi, terutamanya protein.', 'Penyakit kronik dan banyak jenis ubat.', 'Kesunyian.'],
  symptoms: ['Berat badan turun tanpa sengaja.', 'Rasa sangat letih.', 'Berjalan perlahan dan genggaman tangan lemah.', 'Kurang aktif.'],
  risk: ['Warga emas, terutama berumur 75 tahun ke atas.', 'Mempunyai beberapa penyakit kronik.', 'Tinggal bersendirian.'],
  spread: null,
  prevent: ['Aktif secara fizikal termasuk latihan kekuatan otot.', 'Makan makanan seimbang dengan protein yang cukup.', 'Kekal aktif dalam aktiviti sosial.', 'Semakan ubat secara berkala.'],
  complications: ['Jatuh dan patah tulang.', 'Kerap dimasukkan ke hospital.', 'Hilang keupayaan berdikari.'],
  treatment: ['Program senaman dan fisioterapi.', 'Nasihat pemakanan.', 'Penilaian geriatrik dan semakan ubat.'],
  seeDoctor: ['Jika berat badan turun tanpa sebab atau semakin lemah.', 'Jika aktiviti harian semakin sukar.'],
  redFlags: {
    bm: ['Tidak dapat makan atau minum langsung.', 'Keliru tiba-tiba, demam atau sesak nafas.'],
    en: ['Unable to eat or drink at all.', 'Sudden confusion, fever or breathlessness.']
  },
  ask: ['Adakah saya mengalami kerapuhan (frailty)?', 'Senaman apakah yang selamat untuk menguatkan otot saya?'],
  quiz: [
    { q: 'Apakah yang membantu mencegah kerapuhan?', o: ['Latihan kekuatan otot dan protein yang cukup', 'Duduk sepanjang hari', 'Langkau makan'], a: 0, e: 'Senaman kekuatan dan pemakanan seimbang membantu mengekalkan otot.' },
    { q: 'Yang manakah tanda kerapuhan?', o: ['Berat badan turun tanpa sengaja dan berjalan perlahan', 'Bertenaga tinggi', 'Selera makan bertambah'], a: 0, e: 'Penurunan berat badan tanpa sengaja, letih dan berjalan perlahan ialah tanda kerapuhan.' }
  ],
  refs: ['who-ageing']
},
{
  id: 'kepatuhan-ubat', cat: 'elderly', icon: 'pill',
  name: { bm: 'Kepatuhan Mengambil Ubat', en: 'Medication Adherence' },
  aliases: ['kepatuhan ubat', 'lupa makan ubat', 'makan ubat', 'medication adherence', 'ambil ubat', 'ubat tertinggal', 'kotak ubat', 'berhenti ubat', 'banyak ubat'],
  summary: { bm: 'Mengambil ubat dengan betul — dos, masa dan tempoh yang ditetapkan — supaya rawatan berkesan.', en: 'Taking medicines correctly — right dose, right time, right duration — so treatment works.' },
  labels: { what: { bm: 'Apakah kepatuhan ubat?', en: 'What is medication adherence?' }, cause: { bm: 'Mengapa ubat sering tertinggal?', en: 'Why are doses missed?' }, symptoms: { bm: 'Tanda kepatuhan kurang baik', en: 'Signs of poor adherence' }, risk: { bm: 'Siapakah berisiko?', en: 'Who is at risk?' }, prevent: { bm: 'Tip mengambil ubat dengan betul', en: 'Tips for taking medicines correctly' }, complications: { bm: 'Kesan tidak mengambil ubat', en: 'Effects of not taking medicines' }, treatment: { bm: 'Bantuan yang ada', en: 'Help available' }, seeDoctor: { bm: 'Bilakah perlu berbincang dengan doktor atau ahli farmasi?', en: 'When to talk to a doctor or pharmacist?' } },
  what: 'Kepatuhan ubat bermaksud mengambil ubat tepat seperti yang diarahkan oleh doktor atau ahli farmasi — dos yang betul, pada masa yang betul dan untuk tempoh yang ditetapkan.',
  cause: ['Lupa, terutama jika banyak jenis ubat.', 'Takut kesan sampingan.', 'Rasa sudah sihat lalu berhenti.', 'Kurang faham tentang kegunaan ubat.'],
  symptoms: ['Ubat berbaki banyak di rumah.', 'Penyakit tidak terkawal walaupun ubat dibekalkan.', 'Mengambil ubat hanya apabila ada simptom.'],
  risk: ['Warga emas yang mengambil banyak ubat.', 'Penyakit kronik tanpa simptom seperti darah tinggi.', 'Masalah ingatan atau penglihatan.'],
  spread: null,
  prevent: ['Gunakan kotak ubat mingguan atau penggera telefon.', 'Ambil ubat pada waktu rutin harian yang sama.', 'Bawa semua ubat (termasuk suplemen dan ubat tradisional) semasa temujanji.', 'Tanya ahli farmasi jika tidak faham arahan.', 'Jangan berhenti ubat sendiri — bincang dahulu.'],
  complications: ['Penyakit tidak terkawal dan komplikasi seperti strok atau kerosakan buah pinggang.', 'Kemasukan ke hospital.', 'Rintangan ubat (cth. antibiotik dan ubat TB).'],
  treatment: ['Kaunseling ubat oleh ahli farmasi.', 'Perkhidmatan semakan ubat.', 'Penyederhanaan jadual ubat oleh doktor jika sesuai.'],
  seeDoctor: ['Jika mengalami kesan sampingan.', 'Jika sukar mengambil ubat mengikut jadual.', 'Sebelum mengambil ubat lain, suplemen atau ubat tradisional.'],
  redFlags: {
    bm: ['Tersalah ambil dos berlebihan — hubungi petugas kesihatan, atau 999 jika ada simptom teruk.', 'Tanda alahan teruk: bengkak muka atau bibir, sesak nafas, ruam meluas.'],
    en: ['Accidental overdose — contact a health worker, or 999 if symptoms are severe.', 'Signs of severe allergy: swollen face or lips, breathlessness, widespread rash.']
  },
  ask: ['Untuk apakah ubat ini?', 'Apakah yang perlu saya lakukan jika terlupa satu dos?', 'Bolehkah ubat ini diambil bersama ubat lain?'],
  quiz: [
    { q: 'Apakah yang patut dilakukan jika anda rasa sudah sihat semasa mengambil ubat darah tinggi?', o: ['Teruskan ubat dan bincang dengan doktor', 'Berhenti terus', 'Ambil sekali seminggu sahaja'], a: 0, e: 'Darah tinggi sering tiada simptom — ubat perlu diteruskan kecuali doktor menasihatkan sebaliknya.' },
    { q: 'Alat manakah boleh membantu mengingatkan masa makan ubat?', o: ['Kotak ubat mingguan atau penggera telefon', 'Kalendar tahun lepas', 'Tiada'], a: 0, e: 'Kotak ubat dan penggera membantu mengelakkan dos tertinggal.' }
  ],
  refs: ['kkm', 'infosihat']
},
{
  id: 'penuaan-sihat', cat: 'elderly', icon: 'sun',
  name: { bm: 'Penuaan Sihat', en: 'Healthy Ageing' },
  aliases: ['penuaan sihat', 'warga emas', 'orang tua', 'healthy ageing', 'healthy aging', 'aging', 'umur emas', 'pesara', 'warga tua'],
  summary: { bm: 'Kekal aktif, berdikari dan bermakna semasa usia emas melalui gaya hidup sihat dan pemeriksaan berkala.', en: 'Staying active, independent and engaged in later life through healthy living and regular check-ups.' },
  labels: { what: { bm: 'Apakah penuaan sihat?', en: 'What is healthy ageing?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Ciri penuaan sihat', en: 'Features of healthy ageing' }, risk: { bm: 'Cabaran biasa', en: 'Common challenges' }, prevent: { bm: 'Tip penuaan sihat', en: 'Healthy ageing tips' }, complications: { bm: 'Akibat jika diabaikan', en: 'If neglected' }, treatment: { bm: 'Perkhidmatan untuk warga emas', en: 'Services for older people' }, seeDoctor: { bm: 'Pemeriksaan yang disyorkan', en: 'Recommended check-ups' } },
  what: 'Penuaan sihat bermaksud mengekalkan keupayaan untuk melakukan perkara yang penting bagi diri anda semasa usia meningkat — bergerak, berfikir, bersosial dan berdikari.',
  cause: ['Membolehkan warga emas hidup berkualiti dan berdikari lebih lama.', 'Mengurangkan risiko penyakit kronik, jatuh dan demensia.'],
  symptoms: ['Aktif secara fizikal setiap hari.', 'Kekal berhubung dengan keluarga dan komuniti.', 'Minda aktif — membaca dan belajar perkara baharu.'],
  risk: ['Penyakit kronik, kesunyian, masalah penglihatan dan pendengaran, serta banyak jenis ubat.'],
  spread: null,
  prevent: ['Bergerak setiap hari: berjalan, senaman ringan dan aktiviti keseimbangan.', 'Makan seimbang dengan protein, sayur dan buah; minum air secukupnya.', 'Kekal aktif secara sosial dan mental.', 'Periksa penglihatan, pendengaran dan gigi.', 'Dapatkan vaksin seperti yang disyorkan doktor.'],
  complications: ['Kehilangan kekuatan dan keupayaan berdikari.', 'Kesunyian dan kemurungan.'],
  treatment: ['Perkhidmatan kesihatan warga emas dan pemeriksaan berkala.', 'Fisioterapi dan pemulihan.', 'Aktiviti komuniti dan pusat aktiviti warga emas.'],
  seeDoctor: ['Pemeriksaan kesihatan berkala termasuk tekanan darah, gula dan kolesterol.', 'Saringan penglihatan, pendengaran dan risiko jatuh.', 'Semakan ubat sekurang-kurangnya setahun sekali.'],
  redFlags: {
    bm: ['Keliru tiba-tiba, lemah sebelah badan, sakit dada atau sesak nafas.', 'Jatuh dengan kecederaan kepala.'],
    en: ['Sudden confusion, one-sided weakness, chest pain or breathlessness.', 'A fall with head injury.']
  },
  ask: ['Pemeriksaan apakah yang sesuai untuk umur saya?', 'Vaksin apakah yang disyorkan untuk warga emas?'],
  quiz: [
    { q: 'Yang manakah amalan penuaan sihat?', o: ['Kekal aktif dan bersosial', 'Duduk di rumah sepanjang hari', 'Langkau makan'], a: 0, e: 'Aktiviti fizikal dan sosial membantu mengekalkan kesihatan fizikal dan mental.' },
    { q: 'Berapa kerapkah semakan ubat warga emas disyorkan?', o: ['Sekurang-kurangnya setahun sekali', 'Tidak perlu', 'Setiap 10 tahun'], a: 0, e: 'Semakan ubat berkala mengurangkan risiko interaksi dan kesan sampingan.' }
  ],
  refs: ['who-ageing', 'kkm']
}
);

/* ===================== KESIHATAN MULUT DAN PERGIGIAN ===================== */
SST.data.diseases.push(
{
  id: 'gigi-berlubang', cat: 'oral', icon: 'tooth',
  name: { bm: 'Gigi Berlubang (Karies)', en: 'Tooth Decay (Dental Caries)' },
  aliases: ['gigi berlubang', 'karies', 'sakit gigi', 'gigi rosak', 'gigi reput', 'dental caries', 'cavity', 'tooth decay', 'gigi ngilu', 'gigi'],
  summary: { bm: 'Kerosakan gigi akibat asid daripada bakteria dan gula. Boleh dicegah dengan berus gigi berfluorida dan kurang gula.', en: 'Tooth damage from acids made by bacteria and sugar. Preventable with fluoride toothpaste and less sugar.' },
  what: 'Gigi berlubang (karies) berlaku apabila bakteria dalam plak menukar gula kepada asid yang menghakis lapisan gigi. Tanpa rawatan, lubang bertambah besar dan menyebabkan sakit serta jangkitan.',
  cause: ['Plak bakteria pada gigi.', 'Kerap makan atau minum makanan bergula, termasuk minuman manis.', 'Tidak memberus gigi dengan ubat gigi berfluorida.'],
  symptoms: ['Tompok putih atau perang pada gigi.', 'Ngilu apabila makan makanan manis, panas atau sejuk.', 'Lubang yang kelihatan dan sakit gigi.'],
  risk: ['Kanak-kanak dan warga emas.', 'Kerap mengambil snek dan minuman manis.', 'Mulut kering.', 'Tidak membuat pemeriksaan gigi berkala.'],
  spread: null,
  prevent: ['Berus gigi dua kali sehari dengan ubat gigi berfluorida.', 'Kurangkan kekerapan makanan dan minuman bergula.', 'Jangan biarkan bayi tidur dengan botol susu.', 'Periksa gigi secara berkala walaupun tiada sakit.'],
  complications: ['Sakit gigi dan bengkak bernanah (abses).', 'Gigi perlu dicabut.', 'Mengganggu makan, tidur dan pelajaran kanak-kanak.'],
  treatment: ['Tampalan gigi.', 'Rawatan saluran akar atau cabutan untuk kes teruk.', 'Sapuan fluorida atau pengedap fisur untuk pencegahan.'],
  seeDoctor: ['Jika gigi ngilu atau sakit.', 'Untuk pemeriksaan pergigian berkala.'],
  redFlags: {
    bm: ['Bengkak muka atau rahang yang merebak dengan demam.', 'Sukar menelan atau bernafas akibat bengkak.'],
    en: ['Spreading facial or jaw swelling with fever.', 'Difficulty swallowing or breathing due to swelling.']
  },
  ask: ['Perlukah gigi saya ditampal?', 'Berapa kerapkah saya perlu membuat pemeriksaan pergigian?'],
  quiz: [
    { q: 'Berapa kalikah kita patut memberus gigi sehari?', o: ['Dua kali', 'Sekali seminggu', 'Tidak perlu'], a: 0, e: 'Berus gigi dua kali sehari dengan ubat gigi berfluorida membantu mencegah gigi berlubang.' },
    { q: 'Apakah yang paling menyumbang kepada gigi berlubang?', o: ['Kerap makan dan minum makanan bergula', 'Minum air kosong', 'Makan sayur'], a: 0, e: 'Kekerapan pengambilan gula memberi bakteria peluang menghasilkan asid.' }
  ],
  refs: ['who-oral', 'mygov-gigi']
},
{
  id: 'penyakit-gusi', cat: 'oral', icon: 'tooth',
  name: { bm: 'Penyakit Gusi', en: 'Gum Disease' },
  aliases: ['penyakit gusi', 'gusi berdarah', 'gingivitis', 'periodontitis', 'gusi bengkak', 'gigi goyang', 'bau mulut', 'karang gigi', 'gusi'],
  summary: { bm: 'Radang gusi akibat plak yang boleh menyebabkan gusi berdarah dan gigi goyang.', en: 'Gum inflammation from plaque that can cause bleeding gums and loose teeth.' },
  what: 'Penyakit gusi bermula sebagai gingivitis (gusi merah dan berdarah). Jika tidak dirawat, ia boleh menjadi periodontitis yang merosakkan tulang penyokong gigi sehingga gigi goyang dan tercabut.',
  cause: ['Plak dan karang gigi di garis gusi.', 'Merokok.', 'Diabetes yang tidak terkawal.'],
  symptoms: ['Gusi merah, bengkak atau berdarah ketika memberus gigi.', 'Bau mulut berterusan.', 'Gusi surut dan gigi goyang.'],
  risk: ['Perokok.', 'Pesakit diabetes.', 'Kebersihan mulut yang kurang baik.', 'Ibu hamil (perubahan hormon).'],
  spread: null,
  prevent: ['Berus gigi dua kali sehari termasuk di garis gusi.', 'Bersihkan celah gigi dengan flos atau berus celah gigi.', 'Berhenti merokok.', 'Kawal gula darah.', 'Cuci karang gigi (penskeleran) di klinik pergigian.'],
  complications: ['Gigi tercabut.', 'Berkait dengan kawalan diabetes yang lebih sukar.'],
  treatment: ['Pembersihan karang gigi (penskeleran).', 'Rawatan gusi lanjutan untuk kes teruk.', 'Penjagaan kebersihan mulut di rumah.'],
  seeDoctor: ['Jika gusi kerap berdarah atau gigi goyang.'],
  redFlags: {
    bm: ['Bengkak gusi bernanah dengan demam atau bengkak muka.'],
    en: ['Swollen gums with pus, fever or facial swelling.']
  },
  ask: ['Perlukah saya cuci karang gigi?', 'Bagaimanakah teknik membersihkan celah gigi yang betul?'],
  quiz: [
    { q: 'Gusi berdarah ketika memberus gigi biasanya tanda apa?', o: ['Radang gusi (gingivitis)', 'Gigi yang sihat', 'Berus terlalu lembut'], a: 0, e: 'Gusi berdarah ialah tanda awal radang gusi yang boleh dipulihkan dengan penjagaan yang baik.' },
    { q: 'Penyakit manakah berkait rapat dengan penyakit gusi?', o: ['Diabetes', 'Campak', 'Rabies'], a: 0, e: 'Diabetes yang tidak terkawal meningkatkan risiko penyakit gusi, dan sebaliknya.' }
  ],
  refs: ['who-oral', 'mygov-gigi']
},
{
  id: 'memberus-gigi', cat: 'oral', icon: 'tooth',
  name: { bm: 'Cara Memberus Gigi yang Betul', en: 'Proper Toothbrushing' },
  aliases: ['memberus gigi', 'berus gigi', 'cara berus gigi', 'gosok gigi', 'toothbrushing', 'ubat gigi', 'fluorida', 'fluoride', 'brushing teeth', 'gigi palsu'],
  summary: { bm: 'Berus gigi dua kali sehari selama kira-kira 2 minit dengan ubat gigi berfluorida — asas mulut yang sihat.', en: 'Brush twice a day for about 2 minutes with fluoride toothpaste — the foundation of a healthy mouth.' },
  labels: { what: { bm: 'Mengapa memberus gigi dengan betul?', en: 'Why brush properly?' }, cause: { bm: 'Apa yang diperlukan?', en: 'What you need' }, symptoms: { bm: 'Langkah memberus gigi', en: 'Brushing steps' }, risk: { bm: 'Kesilapan biasa', en: 'Common mistakes' }, prevent: { bm: 'Tip tambahan', en: 'Extra tips' } },
  what: 'Memberus gigi dengan teknik yang betul membuang plak, mencegah gigi berlubang dan penyakit gusi.',
  cause: ['Berus gigi berbulu lembut dengan kepala kecil.', 'Ubat gigi berfluorida.', 'Kanak-kanak kecil: gunakan sedikit sahaja ubat gigi (secalit hingga sebesar kacang pea mengikut umur) dan diselia ibu bapa.'],
  symptoms: ['Letakkan berus bersudut ke arah garis gusi.', 'Gosok perlahan dengan gerakan bulatan kecil pada permukaan luar setiap gigi.', 'Bersihkan permukaan dalam dan permukaan kunyah.', 'Berus lidah dengan lembut.', 'Ludahkan ubat gigi — tidak perlu berkumur banyak supaya fluorida kekal lebih lama.', 'Ambil masa kira-kira 2 minit.'],
  risk: ['Memberus terlalu kuat — boleh merosakkan gusi.', 'Menggunakan berus yang bulunya sudah kembang — tukar setiap 3 bulan.', 'Terlupa membersihkan bahagian dalam dan gigi belakang.'],
  spread: null,
  prevent: ['Berus pada waktu pagi dan sebelum tidur malam.', 'Ibu bapa membantu dan menyelia kanak-kanak memberus gigi.', 'Bersihkan celah gigi setiap hari.', 'Pemakai gigi palsu: bersihkan gigi palsu setiap hari dan tanggalkan semasa tidur.'],
  complications: null,
  treatment: null,
  seeDoctor: ['Pemeriksaan pergigian berkala.', 'Jika gusi berdarah atau gigi ngilu.'],
  redFlags: {
    bm: ['Bengkak muka atau rahang yang merebak dengan demam.'],
    en: ['Spreading facial or jaw swelling with fever.']
  },
  ask: ['Adakah teknik memberus gigi saya betul?', 'Ubat gigi apakah yang sesuai untuk anak saya?'],
  quiz: [
    { q: 'Berapa lamakah masa yang disyorkan untuk memberus gigi?', o: ['Kira-kira 2 minit', '10 saat', '15 minit'], a: 0, e: 'Memberus selama kira-kira 2 minit membolehkan semua permukaan gigi dibersihkan.' },
    { q: 'Berapa kerapkah berus gigi perlu ditukar?', o: ['Setiap 3 bulan atau apabila bulunya kembang', 'Setiap 5 tahun', 'Tidak perlu ditukar'], a: 0, e: 'Bulu berus yang kembang kurang berkesan membersihkan gigi.' }
  ],
  refs: ['who-oral', 'mygov-gigi']
},
{
  id: 'kanser-mulut', cat: 'oral', icon: 'tooth',
  name: { bm: 'Kesedaran Kanser Mulut', en: 'Oral Cancer Awareness' },
  aliases: ['kanser mulut', 'oral cancer', 'ulser mulut', 'luka mulut tak sembuh', 'tompok putih mulut', 'sirih', 'makan sirih', 'pinang', 'sirih pinang', 'benjolan mulut'],
  summary: { bm: 'Kanser pada bibir, lidah, pipi atau gusi. Ulser atau tompok yang tidak sembuh lebih 2 minggu perlu diperiksa.', en: 'Cancer of the lips, tongue, cheeks or gums. An ulcer or patch that has not healed in over 2 weeks should be checked.' },
  what: 'Kanser mulut boleh berlaku pada bibir, lidah, lantai mulut, pipi dalam dan gusi. Pengesanan awal meningkatkan peluang rawatan berjaya.',
  cause: ['Merokok dan penggunaan tembakau.', 'Mengunyah sirih pinang.', 'Pengambilan alkohol.', 'Jangkitan HPV jenis tertentu.'],
  symptoms: ['Ulser atau luka dalam mulut yang tidak sembuh lebih daripada 2 minggu.', 'Tompok putih atau merah dalam mulut.', 'Benjolan atau penebalan pada pipi atau lidah.', 'Sukar mengunyah, menelan atau menggerakkan lidah.', 'Gigi goyang tanpa sebab.'],
  risk: ['Perokok dan pengunyah sirih pinang.', 'Peminum alkohol.', 'Orang dewasa yang lebih berumur.'],
  spread: null,
  prevent: ['Jangan merokok atau mengunyah sirih pinang.', 'Elakkan alkohol.', 'Periksa mulut sendiri di hadapan cermin setiap bulan.', 'Pemeriksaan pergigian berkala.'],
  complications: ['Kanser merebak ke kelenjar leher dan organ lain.', 'Kesukaran bercakap dan makan selepas rawatan.'],
  treatment: ['Pembedahan, radioterapi atau kemoterapi bergantung kepada peringkat.', 'Pemulihan pertuturan dan pemakanan.'],
  seeDoctor: ['Jika ulser, tompok atau benjolan dalam mulut tidak sembuh lebih daripada 2 minggu.'],
  redFlags: {
    bm: ['Pendarahan mulut yang tidak berhenti.', 'Sukar bernafas atau menelan secara tiba-tiba.'],
    en: ['Mouth bleeding that will not stop.', 'Sudden difficulty breathing or swallowing.']
  },
  ask: ['Perlukah tompok ini diperiksa lanjut (biopsi)?', 'Di manakah saya boleh mendapatkan bantuan berhenti merokok atau berhenti makan sirih?'],
  quiz: [
    { q: 'Ulser mulut yang tidak sembuh selama berapa lama perlu diperiksa?', o: ['Lebih daripada 2 minggu', '1 hari', 'Tidak perlu diperiksa'], a: 0, e: 'Ulser yang tidak sembuh lebih daripada 2 minggu perlu diperiksa oleh doktor atau doktor gigi.' },
    { q: 'Tabiat manakah meningkatkan risiko kanser mulut?', o: ['Mengunyah sirih pinang dan merokok', 'Memberus gigi', 'Minum air kosong'], a: 0, e: 'Sirih pinang, tembakau dan alkohol ialah faktor risiko utama kanser mulut.' }
  ],
  refs: ['who-oral', 'mygov-gigi']
}
);

/* ===================== KESIHATAN PERSEKITARAN DAN PEKERJAAN ===================== */
SST.data.diseases.push(
{
  id: 'penyakit-haba', cat: 'env', icon: 'sun',
  name: { bm: 'Penyakit Berkaitan Haba', en: 'Heat-related Illness' },
  aliases: ['penyakit haba', 'strok haba', 'heat stroke', 'heatstroke', 'cuaca panas', 'gelombang haba', 'heat exhaustion', 'keletihan haba', 'kepanasan', 'panas terik', 'heatwave'],
  summary: { bm: 'Masalah kesihatan akibat badan terlalu panas — daripada keletihan haba hingga strok haba yang mengancam nyawa.', en: 'Health problems from overheating — from heat exhaustion to life-threatening heat stroke.' },
  what: 'Penyakit berkaitan haba berlaku apabila badan tidak dapat menyejukkan diri. Ia termasuk ruam panas, kejang otot, keletihan haba dan strok haba. Strok haba ialah kecemasan perubatan.',
  cause: ['Cuaca panas dan lembap.', 'Bekerja atau bersenam berat di bawah panas.', 'Tidak minum air yang cukup.'],
  symptoms: ['Keletihan haba: berpeluh banyak, pening, sakit kepala, loya, lemah dan kejang otot.', 'Strok haba: suhu badan sangat tinggi, keliru, bercakap merapu, pengsan atau sawan, dengan kulit yang panas.'],
  risk: ['Pekerja luar seperti pekerja binaan, peladang dan petani.', 'Warga emas dan kanak-kanak kecil.', 'Pesakit penyakit kronik atau yang mengambil ubat tertentu.', 'Atlet dan anggota beruniform yang berlatih di bawah panas.'],
  spread: null,
  prevent: ['Minum air kosong dengan kerap walaupun tidak dahaga.', 'Elakkan aktiviti berat pada waktu paling panas (tengah hari).', 'Pakai pakaian longgar, berwarna cerah dan topi.', 'Berehat di tempat teduh; majikan menyediakan waktu rehat dan air minuman.', 'Jangan tinggalkan kanak-kanak atau warga emas di dalam kenderaan.'],
  complications: ['Kerosakan otak, buah pinggang dan organ lain.', 'Kematian jika strok haba lewat dirawat.'],
  treatment: ['Keletihan haba: berehat di tempat sejuk, minum air dan longgarkan pakaian.', 'Strok haba: hubungi 999 dan sejukkan badan segera dengan air dan kipas sementara menunggu bantuan.'],
  seeDoctor: ['Jika simptom keletihan haba tidak membaik dalam masa sejam.'],
  redFlags: {
    bm: ['Keliru, bercakap merapu, pengsan atau sawan dalam cuaca panas — HUBUNGI 999.', 'Suhu badan sangat tinggi dengan kulit panas.'],
    en: ['Confusion, slurred or strange speech, fainting or seizure in hot weather — CALL 999.', 'Very high body temperature with hot skin.']
  },
  ask: ['Adakah ubat saya meningkatkan risiko penyakit haba?', 'Berapa banyak air yang patut saya minum ketika bekerja di luar?'],
  quiz: [
    { q: 'Yang manakah tanda strok haba?', o: ['Keliru dan suhu badan sangat tinggi', 'Rasa sedikit dahaga', 'Lapar'], a: 0, e: 'Keliru dengan suhu badan sangat tinggi ialah tanda strok haba — kecemasan perubatan.' },
    { q: 'Bilakah waktu terbaik untuk mengelakkan kerja berat di luar?', o: ['Waktu tengah hari yang paling panas', 'Awal pagi', 'Petang yang redup'], a: 0, e: 'Elakkan kerja berat pada waktu paling panas, biasanya tengah hari.' }
  ],
  refs: ['who-heat', 'kkm']
},
{
  id: 'bising-tempat-kerja', cat: 'env', icon: 'factory',
  name: { bm: 'Pendedahan Bising di Tempat Kerja', en: 'Workplace Noise Exposure' },
  aliases: ['bising', 'bunyi bising', 'noise', 'bising tempat kerja', 'kebisingan', 'occupational noise', 'mesin bising', 'kilang bising', 'workplace noise'],
  summary: { bm: 'Bunyi bising yang kuat dan lama di tempat kerja boleh merosakkan pendengaran secara kekal.', en: 'Loud, prolonged noise at work can permanently damage hearing.' },
  what: 'Bunyi bising di tempat kerja seperti mesin, kilang atau tapak binaan boleh merosakkan sel pendengaran dalam telinga. Kerosakan ini biasanya berlaku perlahan-lahan, tanpa rasa sakit, dan kekal.',
  cause: ['Bunyi kuat daripada mesin, alat kuasa, kilang, tapak binaan atau lapangan terbang.', 'Pendedahan yang lama tanpa pelindung pendengaran.'],
  symptoms: ['Telinga berdengung (tinnitus) selepas kerja.', 'Sukar mendengar perbualan, terutama di tempat bising.', 'Perlu menguatkan suara TV atau telefon.'],
  risk: ['Pekerja kilang, binaan, perlombongan, penerbangan dan industri hiburan.', 'Pekerja yang tidak menggunakan pelindung telinga.'],
  spread: null,
  prevent: ['Majikan perlu menilai dan mengawal bunyi bising mengikut undang-undang keselamatan dan kesihatan pekerjaan.', 'Gunakan pelindung telinga (palam atau penutup telinga) dengan betul.', 'Jauhkan diri daripada sumber bising apabila boleh.', 'Jalani ujian pendengaran (audiometri) berkala jika terdedah.', 'Petua mudah: jika anda perlu menjerit untuk bercakap dengan orang sejauh sedepa, bunyi mungkin terlalu kuat.'],
  complications: ['Kehilangan pendengaran kekal.', 'Telinga berdengung kekal.', 'Kemalangan kerana tidak mendengar amaran.'],
  treatment: ['Kerosakan pendengaran akibat bising tidak boleh dipulihkan — pencegahan sangat penting.', 'Alat bantu pendengaran untuk kes tertentu.'],
  seeDoctor: ['Jika telinga berdengung atau pendengaran berkurang.', 'Untuk saringan pendengaran jika bekerja di tempat bising.'],
  redFlags: {
    bm: ['Hilang pendengaran secara tiba-tiba pada satu atau kedua-dua telinga — dapatkan rawatan segera.'],
    en: ['Sudden hearing loss in one or both ears — get treatment urgently.']
  },
  ask: ['Perlukah saya membuat ujian pendengaran?', 'Jenis pelindung telinga manakah yang sesuai untuk saya?'],
  quiz: [
    { q: 'Bolehkah kerosakan pendengaran akibat bunyi bising dipulihkan?', o: ['Biasanya tidak, ia kekal', 'Ya, dengan ubat titis', 'Ya, dengan tidur'], a: 0, e: 'Kerosakan sel pendengaran akibat bising biasanya kekal. Pencegahan amat penting.' },
    { q: 'Apakah petua mudah untuk mengenal bunyi yang terlalu kuat?', o: ['Perlu menjerit untuk bercakap dengan orang sejauh sedepa', 'Boleh berbisik dengan jelas', 'Tiada bunyi langsung'], a: 0, e: 'Jika perlu menjerit untuk didengari dari jarak sedepa, bunyi itu mungkin berbahaya.' }
  ],
  refs: ['dosh', 'who-hearing']
},
{
  id: 'hilang-pendengaran', cat: 'env', icon: 'ear',
  name: { bm: 'Pencegahan Hilang Pendengaran', en: 'Hearing Loss Prevention' },
  aliases: ['hilang pendengaran', 'pekak', 'pendengaran', 'hearing loss', 'telinga berdengung', 'tinnitus', 'alat bantu dengar', 'kurang dengar', 'tahi telinga', 'fon telinga', 'telinga'],
  summary: { bm: 'Kebanyakan kehilangan pendengaran boleh dicegah — lindungi telinga daripada bunyi kuat dan jangkitan.', en: 'Much hearing loss is preventable — protect your ears from loud noise and infections.' },
  what: 'Kehilangan pendengaran boleh berlaku pada semua peringkat umur akibat bunyi kuat, jangkitan telinga, penuaan, ubat tertentu atau keturunan. Ia menjejaskan komunikasi, pembelajaran dan kesihatan mental.',
  cause: ['Pendedahan kepada bunyi kuat (tempat kerja atau muzik kuat melalui fon telinga).', 'Jangkitan telinga dan tahi telinga yang tersumbat.', 'Penuaan.', 'Sesetengah ubat dan penyakit.'],
  symptoms: ['Sukar mendengar perbualan.', 'Kerap meminta orang mengulang.', 'Telinga berdengung.', 'Kanak-kanak lambat bercakap atau tidak bertindak balas kepada bunyi.'],
  risk: ['Pekerja di tempat bising.', 'Pengguna fon telinga pada kelantangan tinggi.', 'Warga emas.', 'Bayi pramatang atau yang mengalami komplikasi semasa lahir.'],
  spread: null,
  prevent: ['Ikut peraturan 60/60: kelantangan fon telinga tidak melebihi 60% dan tidak lebih daripada 60 minit sekali dengar.', 'Pakai pelindung telinga di tempat bising.', 'Jangan masukkan objek seperti putik kapas jauh ke dalam telinga.', 'Dapatkan rawatan awal untuk jangkitan telinga.', 'Saringan pendengaran untuk bayi baru lahir.'],
  complications: ['Kesukaran berkomunikasi dan bekerja.', 'Kesunyian, kemurungan dan risiko demensia yang lebih tinggi pada warga emas.', 'Kelewatan pertuturan pada kanak-kanak.'],
  treatment: ['Pembersihan tahi telinga oleh petugas kesihatan jika perlu.', 'Rawatan jangkitan telinga.', 'Alat bantu pendengaran atau implan koklea mengikut penilaian.'],
  seeDoctor: ['Jika pendengaran berkurang atau telinga berdengung berterusan.', 'Jika telinga sakit atau keluar cecair.'],
  redFlags: {
    bm: ['Hilang pendengaran secara mengejut.', 'Sakit telinga teruk dengan demam tinggi, bengkak di belakang telinga atau pening yang teruk.'],
    en: ['Sudden hearing loss.', 'Severe ear pain with high fever, swelling behind the ear or severe dizziness.']
  },
  ask: ['Perlukah saya membuat ujian pendengaran?', 'Adakah alat bantu pendengaran sesuai untuk saya?'],
  quiz: [
    { q: 'Apakah peraturan 60/60 untuk fon telinga?', o: ['Kelantangan tidak lebih 60% dan dengar tidak lebih 60 minit sekali', 'Dengar 60 jam sehari', 'Kelantangan 100%'], a: 0, e: 'Peraturan 60/60 membantu melindungi pendengaran apabila menggunakan fon telinga.' },
    { q: 'Adakah selamat membersihkan telinga dengan putik kapas jauh ke dalam?', o: ['Tidak', 'Ya, setiap hari'], a: 0, e: 'Putik kapas boleh menolak tahi telinga ke dalam dan mencederakan gegendang telinga.' }
  ],
  refs: ['who-hearing']
},
{
  id: 'pendedahan-kimia', cat: 'env', icon: 'flask',
  name: { bm: 'Pencegahan Pendedahan Bahan Kimia', en: 'Chemical Exposure Prevention' },
  aliases: ['bahan kimia', 'pendedahan kimia', 'racun', 'racun serangga', 'racun rumpai', 'racun perosak', 'pestisid', 'pesticide', 'chemical exposure', 'keracunan kimia', 'pelarut', 'peluntur', 'clorox'],
  summary: { bm: 'Bahan kimia di tempat kerja dan di rumah boleh memudaratkan jika terhidu, tertelan atau terkena kulit.', en: 'Chemicals at work and at home can be harmful if inhaled, swallowed or in contact with skin.' },
  what: 'Bahan kimia seperti racun perosak, pelarut, cat, bahan pencuci dan gas boleh memasuki badan melalui pernafasan, kulit atau mulut. Kesannya boleh berlaku serta-merta atau selepas pendedahan jangka panjang.',
  cause: ['Mengendalikan bahan kimia tanpa perlindungan.', 'Pengudaraan yang tidak mencukupi.', 'Menyimpan bahan kimia dalam bekas makanan atau botol minuman.', 'Mencampurkan bahan pencuci (cth. peluntur dengan bahan berasid atau ammonia).'],
  symptoms: ['Pening, sakit kepala dan loya.', 'Mata pedih, kulit gatal atau melecur.', 'Batuk dan sesak nafas.', 'Kesan jangka panjang bergantung kepada jenis bahan.'],
  risk: ['Pekerja pertanian, kilang, pembersihan dan makmal.', 'Kanak-kanak di rumah (tertelan bahan pencuci atau racun).'],
  spread: null,
  prevent: ['Baca label dan Risalah Data Keselamatan (SDS) sebelum menggunakan.', 'Pakai kelengkapan perlindungan diri (PPE) seperti sarung tangan, pelitup dan cermin mata keselamatan.', 'Pastikan pengudaraan yang baik.', 'Simpan bahan kimia dalam bekas asal berlabel, berkunci dan jauh daripada kanak-kanak.', 'Jangan makan, minum atau merokok semasa mengendalikan bahan kimia; cuci tangan selepasnya.'],
  complications: ['Keracunan akut.', 'Kerosakan paru-paru, hati, buah pinggang atau saraf.', 'Sesetengah bahan kimia boleh menyebabkan kanser.'],
  treatment: ['Jauhkan diri daripada sumber pendedahan.', 'Kulit atau mata: bilas dengan air bersih yang banyak.', 'Dapatkan rawatan dan bawa label atau bekas bahan kimia kepada doktor.', 'Jangan cuba memuntahkan bahan yang tertelan kecuali diarahkan oleh petugas kesihatan.'],
  seeDoctor: ['Selepas sebarang pendedahan yang menyebabkan simptom.', 'Untuk pemeriksaan kesihatan berkala jika bekerja dengan bahan kimia berbahaya.'],
  redFlags: {
    bm: ['Sesak nafas, pengsan, sawan atau keliru selepas pendedahan — HUBUNGI 999.', 'Tertelan racun perosak atau bahan kimia — dapatkan rawatan SEGERA dan bawa bekasnya.', 'Kecederaan mata akibat bahan kimia.'],
    en: ['Breathlessness, fainting, seizure or confusion after exposure — CALL 999.', 'Swallowed pesticide or chemical — get treatment IMMEDIATELY and bring the container.', 'Chemical injury to the eye.']
  },
  ask: ['Apakah kesan jangka panjang bahan kimia ini?', 'Perlukah saya menjalani pemeriksaan kesihatan berkala?'],
  quiz: [
    { q: 'Di manakah bahan kimia patut disimpan?', o: ['Dalam bekas asal berlabel dan jauh daripada kanak-kanak', 'Dalam botol air minuman', 'Di bawah sinki tanpa kunci'], a: 0, e: 'Bekas asal berlabel mencegah salah guna dan keracunan tidak sengaja.' },
    { q: 'Apakah tindakan jika bahan kimia terkena mata?', o: ['Bilas dengan air bersih yang banyak dan dapatkan rawatan', 'Gosok mata kuat-kuat', 'Biarkan sahaja'], a: 0, e: 'Membilas dengan banyak air bersih mengurangkan kerosakan. Kemudian dapatkan rawatan.' }
  ],
  refs: ['dosh', 'kkm']
},
{
  id: 'ergonomik', cat: 'env', icon: 'desk',
  name: { bm: 'Ergonomik (Postur dan Cara Kerja)', en: 'Ergonomics' },
  aliases: ['ergonomik', 'ergonomics', 'sakit belakang', 'sakit pinggang', 'sakit leher', 'postur', 'duduk lama', 'mengangkat barang', 'angkat berat', 'sakit bahu', 'sakit sendi', 'lenguh'],
  summary: { bm: 'Menyesuaikan kerja dengan badan untuk mengelakkan sakit belakang, leher dan sendi.', en: 'Fitting the work to the body to prevent back, neck and joint pain.' },
  what: 'Ergonomik ialah ilmu menyesuaikan tempat kerja, peralatan dan cara bekerja dengan keupayaan badan. Amalan ergonomik yang baik mencegah masalah otot dan rangka seperti sakit belakang, leher dan pergelangan tangan.',
  cause: ['Postur yang tidak baik untuk jangka masa lama.', 'Mengangkat barang berat dengan teknik yang salah.', 'Pergerakan berulang tanpa rehat.', 'Duduk terlalu lama.'],
  symptoms: ['Sakit atau kaku di belakang, leher dan bahu.', 'Kebas atau kesemutan di tangan dan jari.', 'Otot cepat letih.'],
  risk: ['Pekerja pejabat dan pengguna komputer.', 'Pekerja yang mengangkat beban atau melakukan kerja berulang.', 'Pemandu jarak jauh.'],
  spread: null,
  prevent: ['Laraskan kerusi supaya kaki rata di lantai dan belakang disokong.', 'Letakkan skrin komputer setinggi aras mata.', 'Angkat barang dengan membengkokkan lutut, belakang lurus dan beban dekat dengan badan.', 'Berehat dan regangkan badan setiap 30 hingga 60 minit.', 'Gunakan alat bantu mengangkat jika ada.'],
  complications: ['Sakit belakang kronik.', 'Sindrom terowong karpal.', 'Tidak dapat bekerja.'],
  treatment: ['Rehat aktif dan senaman regangan.', 'Fisioterapi.', 'Pengubahsuaian tempat kerja.', 'Ubat tahan sakit jangka pendek atas nasihat profesional kesihatan.'],
  seeDoctor: ['Jika sakit berlarutan lebih daripada beberapa minggu.', 'Jika kebas atau lemah di tangan atau kaki.'],
  redFlags: {
    bm: ['Sakit belakang dengan kebas di kawasan kemaluan atau punggung, atau sukar mengawal kencing atau buang air besar — dapatkan rawatan SEGERA.', 'Kaki lemah secara tiba-tiba.', 'Sakit belakang dengan demam atau berat badan turun tanpa sebab.'],
    en: ['Back pain with numbness around the genitals or buttocks, or loss of bladder or bowel control — get treatment IMMEDIATELY.', 'Sudden leg weakness.', 'Back pain with fever or unexplained weight loss.']
  },
  ask: ['Senaman regangan apakah yang sesuai untuk saya?', 'Perlukah saya dirujuk kepada fisioterapi?'],
  quiz: [
    { q: 'Bagaimanakah cara yang betul untuk mengangkat barang berat?', o: ['Bengkokkan lutut, belakang lurus, beban dekat badan', 'Bengkokkan belakang dan angkat dengan cepat', 'Angkat dengan satu tangan sahaja'], a: 0, e: 'Teknik ini mengurangkan tekanan pada tulang belakang.' },
    { q: 'Pada aras manakah skrin komputer patut diletakkan?', o: ['Setinggi aras mata', 'Di atas lantai', 'Jauh di atas kepala'], a: 0, e: 'Skrin setinggi aras mata mengurangkan tekanan pada leher.' }
  ],
  refs: ['dosh']
},
{
  id: 'kebersihan-diri', cat: 'env', icon: 'hand',
  name: { bm: 'Kebersihan Diri', en: 'Personal Hygiene' },
  aliases: ['kebersihan diri', 'cuci tangan', 'basuh tangan', 'hand washing', 'handwashing', 'mandi', 'kebersihan', 'sanitasi tangan', 'hand sanitizer', 'hygiene', 'personal hygiene'],
  summary: { bm: 'Amalan harian seperti mencuci tangan dengan sabun membantu mencegah banyak penyakit berjangkit.', en: 'Daily habits like washing hands with soap help prevent many infectious diseases.' },
  labels: { what: { bm: 'Apakah kebersihan diri?', en: 'What is personal hygiene?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Amalan harian', en: 'Daily habits' }, risk: { bm: 'Siapakah perlu lebih berhati-hati?', en: 'Who needs extra care?' }, prevent: { bm: 'Bilakah perlu mencuci tangan?', en: 'When to wash hands?' }, complications: { bm: 'Akibat kebersihan diri yang kurang', en: 'Effects of poor hygiene' }, treatment: { bm: 'Jika sabun dan air tiada', en: 'If soap and water are unavailable' } },
  what: 'Kebersihan diri termasuk mencuci tangan, mandi, menjaga kebersihan kuku, gigi dan pakaian. Mencuci tangan dengan sabun dan air ialah antara cara paling mudah dan berkesan mencegah jangkitan.',
  cause: ['Mencegah penyakit seperti cirit-birit, HFMD, influenza dan jangkitan kulit.', 'Melindungi diri dan keluarga.'],
  symptoms: ['Cuci tangan dengan sabun dan air, gosok sekurang-kurangnya 20 saat.', 'Mandi setiap hari dan pakai pakaian bersih.', 'Potong kuku pendek dan bersih.', 'Berus gigi dua kali sehari.', 'Tutup mulut dan hidung dengan tisu atau lengan ketika batuk dan bersin.'],
  risk: ['Pengendali makanan, penjaga bayi dan penjaga warga emas.', 'Petugas kesihatan.'],
  spread: null,
  prevent: ['Sebelum makan dan menyediakan makanan.', 'Selepas ke tandas atau menukar lampin.', 'Selepas batuk, bersin atau menghembus hidung.', 'Selepas menyentuh haiwan atau sampah.', 'Sebelum dan selepas menjaga orang sakit.'],
  complications: ['Jangkitan berulang dan penyebaran penyakit kepada orang lain.'],
  treatment: ['Gunakan pembersih tangan berasaskan alkohol — tetapi cuci dengan sabun dan air apabila tangan nampak kotor.'],
  seeDoctor: ['Jika jangkitan kulit atau cirit-birit berulang.'],
  redFlags: {
    bm: ['Cirit-birit dengan tanda dehidrasi teruk.', 'Jangkitan kulit yang merebak dengan cepat bersama demam.'],
    en: ['Diarrhoea with signs of severe dehydration.', 'A rapidly spreading skin infection with fever.']
  },
  ask: ['Bagaimanakah teknik mencuci tangan yang betul?', 'Bilakah pembersih tangan sesuai digunakan?'],
  quiz: [
    { q: 'Berapa lamakah sekurang-kurangnya kita patut menggosok tangan dengan sabun?', o: ['20 saat', '2 saat', '2 jam'], a: 0, e: 'Menggosok tangan dengan sabun sekurang-kurangnya 20 saat membantu membuang kuman.' },
    { q: 'Bilakah kita mesti mencuci tangan?', o: ['Selepas ke tandas dan sebelum makan', 'Hanya sebelum tidur', 'Sekali seminggu'], a: 0, e: 'Mencuci tangan selepas ke tandas dan sebelum makan mencegah banyak jangkitan.' }
  ],
  refs: ['who-hand', 'kkm']
},
{
  id: 'air-minuman-selamat', cat: 'env', icon: 'water',
  name: { bm: 'Air Minuman Selamat', en: 'Safe Drinking Water' },
  aliases: ['air minuman', 'air selamat', 'air bersih', 'masak air', 'didih air', 'air paip', 'air perigi', 'air telaga', 'drinking water', 'air banjir', 'penapis air'],
  summary: { bm: 'Air minuman yang bersih dan selamat mencegah penyakit seperti cirit-birit, kolera dan tifoid.', en: 'Clean, safe drinking water prevents diseases such as diarrhoea, cholera and typhoid.' },
  labels: { what: { bm: 'Apakah air minuman selamat?', en: 'What is safe drinking water?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: 'Tanda air mungkin tidak selamat', en: 'Signs water may be unsafe' }, risk: { bm: 'Siapakah paling berisiko?', en: 'Who is most at risk?' }, prevent: { bm: 'Cara memastikan air selamat', en: 'How to keep water safe' }, complications: { bm: 'Penyakit bawaan air', en: 'Waterborne diseases' } },
  what: 'Air minuman selamat ialah air yang bebas daripada kuman dan bahan kimia berbahaya. Air yang tercemar boleh menyebarkan penyakit bawaan air.',
  cause: ['Mencegah penyakit bawaan air seperti cirit-birit, kolera, tifoid dan Hepatitis A.'],
  symptoms: ['Air berwarna, keruh atau berbau.', 'Sumber air terdedah kepada banjir, sampah atau najis.', 'Namun air yang kelihatan jernih juga boleh mengandungi kuman.'],
  risk: ['Kanak-kanak kecil dan warga emas.', 'Penduduk yang menggunakan air perigi, sungai atau tadahan hujan.', 'Mangsa banjir.'],
  spread: null,
  prevent: ['Didihkan air sehingga mendidih sepenuhnya sebelum diminum jika ragu.', 'Simpan air dalam bekas bersih yang bertutup.', 'Gunakan cawan atau senduk bersih untuk mengambil air.', 'Bersihkan tangki air secara berkala.', 'Selepas banjir, ikut nasihat pihak berkuasa tentang keselamatan air.'],
  complications: ['Cirit-birit dan dehidrasi.', 'Kolera, tifoid dan Hepatitis A.'],
  treatment: ['Rawat cirit-birit dengan larutan garam pemulihan (ORS) dan dapatkan rawatan jika teruk.'],
  seeDoctor: ['Jika ramai dalam keluarga atau komuniti mengalami cirit-birit selepas minum air yang sama — maklumkan klinik.'],
  redFlags: {
    bm: ['Cirit-birit seperti air beras dalam jumlah banyak, muntah dan tanda dehidrasi teruk.'],
    en: ['Large amounts of rice-water diarrhoea, vomiting and signs of severe dehydration.']
  },
  ask: ['Perlukah air perigi saya diuji?', 'Bagaimanakah cara merawat air selepas banjir?'],
  quiz: [
    { q: 'Bagaimanakah cara mudah memastikan air minuman selamat jika ragu?', o: ['Didihkan air sehingga mendidih', 'Letak ais', 'Biarkan semalaman'], a: 0, e: 'Mendidihkan air membunuh kebanyakan kuman.' },
    { q: 'Adakah air yang kelihatan jernih sentiasa selamat diminum?', o: ['Tidak semestinya', 'Ya, sentiasa'], a: 0, e: 'Kuman tidak dapat dilihat dengan mata kasar. Air yang jernih juga boleh tercemar.' }
  ],
  refs: ['who-water', 'kkm']
},
{
  id: 'kebersihan-makanan', cat: 'env', icon: 'utensils',
  name: { bm: 'Kebersihan dan Keselamatan Makanan', en: 'Food Hygiene and Safety' },
  aliases: ['kebersihan makanan', 'keselamatan makanan', 'food hygiene', 'food safety', 'pengendali makanan', 'simpan makanan', '5 kunci', 'lima kunci', 'suntikan tifoid', 'kenduri'],
  summary: { bm: 'Mengendalikan, memasak dan menyimpan makanan dengan betul untuk mencegah keracunan makanan.', en: 'Handling, cooking and storing food correctly to prevent food poisoning.' },
  labels: { what: { bm: 'Apakah kebersihan makanan?', en: 'What is food hygiene?' }, cause: { bm: 'Mengapa ia penting?', en: 'Why is it important?' }, symptoms: { bm: '5 kunci keselamatan makanan', en: '5 keys to safer food' }, risk: { bm: 'Siapakah paling berisiko?', en: 'Who is most at risk?' }, prevent: { bm: 'Tip di dapur', en: 'Kitchen tips' }, complications: { bm: 'Akibat kebersihan makanan yang lemah', en: 'Effects of poor food hygiene' } },
  what: 'Kebersihan makanan ialah amalan selamat semasa membeli, menyediakan, memasak, menyimpan dan menghidang makanan supaya makanan bebas daripada kuman dan bahan berbahaya.',
  cause: ['Mencegah keracunan makanan dan penyakit bawaan makanan.', 'Melindungi keluarga dan pelanggan.'],
  symptoms: ['Kekalkan kebersihan — tangan, peralatan dan permukaan dapur.', 'Asingkan makanan mentah dan makanan masak.', 'Masak makanan dengan sempurna, terutama daging, ayam, telur dan makanan laut.', 'Simpan makanan pada suhu selamat — sejukkan makanan masak dengan segera.', 'Gunakan air dan bahan mentah yang selamat.'],
  risk: ['Ibu hamil, bayi, warga emas dan pesakit yang imunitinya lemah.', 'Majlis kenduri dengan makanan yang disediakan terlalu awal.'],
  spread: null,
  prevent: ['Cuci tangan sebelum dan semasa menyediakan makanan.', 'Gunakan papan pemotong berasingan untuk makanan mentah.', 'Jangan biarkan makanan masak pada suhu bilik terlalu lama.', 'Panaskan semula makanan sehingga benar-benar panas.', 'Pengendali makanan yang sakit (cirit-birit atau muntah) tidak patut menyediakan makanan.', 'Pengendali makanan perlu menghadiri latihan pengendalian makanan dan mendapatkan suntikan tifoid.'],
  complications: ['Keracunan makanan, termasuk wabak dalam majlis kenduri atau di sekolah.'],
  treatment: null,
  seeDoctor: ['Jika ramai orang sakit selepas makan makanan yang sama — maklumkan klinik atau pejabat kesihatan.'],
  redFlags: {
    bm: ['Muntah dan cirit-birit dengan tanda dehidrasi teruk, najis berdarah, atau sukar bernafas atau menelan selepas makan.'],
    en: ['Vomiting and diarrhoea with severe dehydration, bloody stools, or difficulty breathing or swallowing after eating.']
  },
  ask: ['Perlukah saya suntikan tifoid sebagai pengendali makanan?', 'Bagaimanakah menyimpan lebihan makanan dengan selamat?'],
  quiz: [
    { q: 'Mengapakah papan pemotong berasingan digunakan untuk daging mentah?', o: ['Untuk mengelakkan pencemaran silang', 'Supaya nampak cantik', 'Tiada sebab'], a: 0, e: 'Kuman daripada makanan mentah boleh berpindah ke makanan yang sudah dimasak.' },
    { q: 'Pengendali makanan yang mengalami cirit-birit patut...', o: ['Tidak menyediakan makanan sehingga sembuh', 'Terus memasak', 'Memasak dengan sarung tangan sahaja'], a: 0, e: 'Pengendali yang sakit boleh menyebarkan kuman melalui makanan.' }
  ],
  refs: ['who-food', 'kkm']
}
);
