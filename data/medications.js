/* =========================================================
   PENDIDIKAN UBAT — maklumat umum SAHAJA.
   Tiada dos peribadi, tiada nasihat menukar/menghentikan ubat.
   Status: DRAF — perlu disemak oleh Pegawai Farmasi.
   ========================================================= */
window.SST = window.SST || {};
SST.data = SST.data || {};

SST.data.medications = [
  {
    id: 'paracetamol', icon: 'pill',
    name: { bm: 'Paracetamol', en: 'Paracetamol' },
    aliases: ['paracetamol', 'parasetamol', 'panadol', 'acetaminophen', 'ubat demam', 'ubat sakit kepala', 'ubat tahan sakit'],
    short: { bm: 'Ubat untuk demam dan sakit ringan hingga sederhana.', en: 'Medicine for fever and mild to moderate pain.' },
    examples: { bm: 'Paracetamol (pelbagai jenama, tablet dan sirap).', en: 'Paracetamol (many brands, tablets and syrup).' },
    purpose: ['Melegakan demam.', 'Melegakan sakit ringan hingga sederhana seperti sakit kepala, sakit gigi dan sakit badan.', 'Ubat demam yang biasanya dipilih bagi pesakit yang disyaki denggi, berbanding aspirin atau ibuprofen.'],
    adherence: ['Ambil hanya apabila perlu, mengikut dos dan selang masa pada label atau arahan doktor.', 'Jika demam atau sakit berterusan lebih daripada beberapa hari, berjumpa doktor — jangan terus menambah dos.'],
    sideEffects: ['Jarang berlaku jika diambil mengikut dos yang betul.', 'Ruam atau alahan (jarang).'],
    safety: ['JANGAN melebihi dos maksimum sehari yang tertera pada label — dos berlebihan boleh merosakkan hati secara serius.', 'Banyak ubat selesema dan batuk juga mengandungi paracetamol — elakkan mengambil dua produk serentak.', 'Dos kanak-kanak bergantung kepada berat badan — gunakan sukatan yang disertakan dan ikut arahan profesional kesihatan.', 'Beritahu doktor jika anda mempunyai penyakit hati atau kerap minum alkohol.'],
    storage: ['Simpan di tempat sejuk dan kering, jauh daripada cahaya matahari.', 'Simpan jauh daripada jangkauan kanak-kanak.'],
    ask: ['Berapakah dos yang sesuai untuk saya atau anak saya?', 'Bolehkah saya mengambilnya bersama ubat lain?'],
    urgent: ['Tertelan lebih daripada dos yang dibenarkan — dapatkan rawatan SEGERA walaupun tiada simptom, kerana kerosakan hati mungkin lewat muncul.'],
    refs: ['kkm', 'infosihat']
  },
  {
    id: 'metformin', icon: 'pill',
    name: { bm: 'Metformin', en: 'Metformin' },
    aliases: ['metformin', 'ubat kencing manis', 'ubat diabetes', 'ubat gula', 'glucophage'],
    short: { bm: 'Ubat utama untuk mengawal gula darah dalam diabetes jenis 2.', en: 'A main medicine to control blood sugar in type 2 diabetes.' },
    examples: { bm: 'Metformin tablet biasa atau tablet pelepasan lanjutan.', en: 'Metformin standard or extended-release tablets.' },
    purpose: ['Mengawal paras gula darah bagi pesakit diabetes jenis 2.', 'Selalunya ubat pertama yang digunakan untuk diabetes jenis 2.'],
    adherence: ['Ambil setiap hari seperti yang diarahkan walaupun berasa sihat.', 'Ubat ini berfungsi bersama pemakanan sihat dan aktiviti fizikal.'],
    sideEffects: ['Loya, cirit-birit, kembung atau sakit perut — biasanya pada minggu-minggu awal dan berkurangan dengan masa.', 'Rasa logam di mulut.', 'Penggunaan jangka panjang boleh mengurangkan paras vitamin B12.'],
    safety: ['Ambil bersama atau selepas makan untuk mengurangkan masalah perut.', 'Beritahu doktor jika anda mempunyai penyakit buah pinggang atau hati.', 'Maklumkan doktor sebelum pembedahan atau ujian X-ray yang menggunakan bahan kontras.', 'Hadkan alkohol.', 'Metformin sahaja jarang menyebabkan gula rendah, tetapi risiko meningkat jika digabungkan dengan insulin atau ubat diabetes tertentu.'],
    storage: ['Simpan pada suhu bilik, di tempat kering.', 'Simpan jauh daripada jangkauan kanak-kanak.'],
    ask: ['Perlukah saya mengambilnya sebelum atau selepas makan?', 'Apakah yang perlu dilakukan jika saya muntah atau cirit-birit teruk?'],
    urgent: ['Muntah teruk, sakit perut, nafas laju, sangat lemah atau mengantuk — dapatkan rawatan segera.'],
    refs: ['cpg-t2dm-2020', 'who-diabetes']
  },
  {
    id: 'amlodipine', icon: 'pill',
    name: { bm: 'Amlodipine', en: 'Amlodipine' },
    aliases: ['amlodipine', 'amlodipin', 'norvasc', 'ubat darah tinggi', 'calcium channel blocker'],
    short: { bm: 'Ubat untuk menurunkan tekanan darah.', en: 'A medicine to lower blood pressure.' },
    examples: { bm: 'Amlodipine tablet (penyekat saluran kalsium).', en: 'Amlodipine tablets (calcium channel blocker).' },
    purpose: ['Menurunkan tekanan darah.', 'Kadang-kadang digunakan untuk sakit dada (angina).'],
    adherence: ['Ambil pada waktu yang sama setiap hari.', 'Teruskan walaupun tekanan darah sudah terkawal — ia terkawal kerana ubat berfungsi.'],
    sideEffects: ['Buku lali atau kaki bengkak.', 'Muka merah atau rasa panas.', 'Sakit kepala atau pening, terutamanya pada awal rawatan.'],
    safety: ['Bangun perlahan-lahan daripada duduk atau baring untuk mengelakkan pening.', 'Beritahu doktor tentang ubat lain yang anda ambil.', 'Jangan berhenti tanpa nasihat doktor.'],
    storage: ['Simpan pada suhu bilik, di tempat kering dan jauh daripada cahaya matahari.'],
    ask: ['Berapakah sasaran tekanan darah saya?', 'Kaki saya bengkak — apakah yang perlu saya lakukan?'],
    urgent: ['Pening teruk atau pengsan.', 'Sakit dada yang bertambah teruk.'],
    refs: ['cpg-htn-2018']
  },
  {
    id: 'ubat-darah-tinggi', icon: 'pulse',
    name: { bm: 'Ubat Darah Tinggi Lain', en: 'Other Blood Pressure Medicines' },
    aliases: ['ubat darah tinggi', 'antihipertensi', 'antihypertensive', 'perindopril', 'enalapril', 'losartan', 'telmisartan', 'hydrochlorothiazide', 'hctz', 'indapamide', 'atenolol', 'bisoprolol', 'ace inhibitor', 'arb', 'diuretik', 'beta blocker', 'ubat air'],
    short: { bm: 'ACE inhibitor, ARB, diuretik dan penyekat beta untuk mengawal tekanan darah.', en: 'ACE inhibitors, ARBs, diuretics and beta-blockers to control blood pressure.' },
    examples: { bm: 'Perindopril, enalapril (ACE inhibitor); losartan, telmisartan (ARB); hydrochlorothiazide, indapamide (diuretik); atenolol, bisoprolol (penyekat beta).', en: 'Perindopril, enalapril (ACE inhibitors); losartan, telmisartan (ARBs); hydrochlorothiazide, indapamide (diuretics); atenolol, bisoprolol (beta-blockers).' },
    purpose: ['Menurunkan tekanan darah dan melindungi jantung, otak dan buah pinggang.', 'Sesetengahnya juga digunakan untuk kegagalan jantung atau untuk melindungi buah pinggang pesakit diabetes.'],
    adherence: ['Ambil setiap hari pada waktu yang sama.', 'Ramai pesakit memerlukan gabungan dua atau lebih ubat untuk mencapai sasaran.', 'Teruskan walaupun berasa sihat.'],
    sideEffects: ['ACE inhibitor: batuk kering yang berterusan.', 'Diuretik: kerap kencing (biasanya diambil pada waktu pagi).', 'Penyekat beta: letih, tangan dan kaki sejuk, nadi perlahan.', 'Semua jenis: pening jika tekanan darah turun terlalu rendah.'],
    safety: ['ACE inhibitor dan ARB tidak sesuai semasa hamil — beritahu doktor jika anda hamil atau merancang hamil.', 'Elakkan ubat tahan sakit jenis NSAID tanpa nasihat kerana boleh menaikkan tekanan darah dan menjejaskan buah pinggang.', 'Ujian darah berkala mungkin diperlukan untuk memeriksa buah pinggang dan garam badan.', 'Jangan berhenti penyekat beta secara mengejut.'],
    storage: ['Simpan pada suhu bilik, di tempat kering.', 'Simpan dalam bekas asal berlabel.'],
    ask: ['Apakah jenis ubat darah tinggi saya dan apakah kesan sampingannya?', 'Bolehkah saya hamil semasa mengambil ubat ini?'],
    urgent: ['Bengkak muka, bibir atau lidah — KECEMASAN, hubungi 999.', 'Pengsan atau nadi sangat perlahan.'],
    refs: ['cpg-htn-2018', 'who-htn']
  },
  {
    id: 'statin', icon: 'heart',
    name: { bm: 'Statin (Ubat Kolesterol)', en: 'Statins (Cholesterol Medicines)' },
    aliases: ['statin', 'simvastatin', 'atorvastatin', 'rosuvastatin', 'lovastatin', 'ubat kolesterol', 'ubat lemak darah'],
    short: { bm: 'Menurunkan kolesterol dan risiko serangan jantung serta strok.', en: 'Lower cholesterol and the risk of heart attack and stroke.' },
    examples: { bm: 'Simvastatin, atorvastatin, rosuvastatin.', en: 'Simvastatin, atorvastatin, rosuvastatin.' },
    purpose: ['Menurunkan kolesterol LDL.', 'Mengurangkan risiko serangan jantung dan strok.'],
    adherence: ['Ambil setiap hari untuk jangka panjang.', 'Manfaatnya berterusan hanya jika diambil secara konsisten.'],
    sideEffects: ['Sakit atau lenguh otot.', 'Gangguan perut ringan.', 'Perubahan ujian fungsi hati (dipantau melalui ujian darah jika perlu).'],
    safety: ['Sesetengah statin (cth. simvastatin) biasanya diambil pada waktu malam — ikut arahan pada label.', 'Beritahu doktor tentang ubat lain kerana ada interaksi ubat.', 'Tidak sesuai semasa hamil atau menyusu.', 'Teruskan pemakanan sihat dan aktiviti fizikal.'],
    storage: ['Simpan pada suhu bilik, di tempat kering.'],
    ask: ['Berapakah sasaran kolesterol saya?', 'Apakah yang perlu dilakukan jika saya sakit otot?'],
    urgent: ['Sakit otot yang teruk dan lemah, terutamanya dengan air kencing berwarna gelap — dapatkan rawatan segera.'],
    refs: ['cpg-lipid-2017']
  },
  {
    id: 'insulin', icon: 'syringe',
    name: { bm: 'Insulin', en: 'Insulin' },
    aliases: ['insulin', 'suntikan insulin', 'pen insulin', 'cucuk insulin', 'jarum insulin'],
    short: { bm: 'Hormon yang disuntik untuk menurunkan gula darah.', en: 'An injected hormone that lowers blood sugar.' },
    examples: { bm: 'Insulin tindakan pendek, sederhana, panjang dan campuran (pen atau vial).', en: 'Short-, intermediate-, long-acting and premixed insulin (pens or vials).' },
    purpose: ['Menurunkan gula darah apabila badan tidak menghasilkan insulin yang cukup atau ubat oral tidak mencukupi.', 'Digunakan untuk diabetes jenis 1, sesetengah diabetes jenis 2 dan diabetes semasa hamil.'],
    adherence: ['Suntik mengikut dos dan masa yang ditetapkan, biasanya berkait dengan waktu makan.', 'Jangan langkau makan selepas menyuntik insulin yang perlu diambil bersama makanan.', 'Pantau gula darah seperti yang diarahkan.'],
    sideEffects: ['Gula rendah (hipoglisemia): menggeletar, berpeluh, berdebar, lapar dan keliru.', 'Benjolan di tempat suntikan jika menyuntik di tempat yang sama berulang kali.', 'Berat badan bertambah.'],
    safety: ['Kenali dan rawat gula rendah: jika sedar dan boleh menelan, ambil minuman manis atau gula segera, kemudian makan.', 'Tukar tempat suntikan (perut, peha, lengan) secara bergilir.', 'Jangan berkongsi pen insulin atau jarum.', 'Periksa label dan tarikh luput sebelum menyuntik.', 'Beritahu doktor jika kerap mengalami gula rendah.'],
    storage: ['Insulin yang belum dibuka: simpan di dalam peti sejuk, bukan di bahagian beku. Jangan biarkan ia beku.', 'Insulin yang sedang digunakan: boleh disimpan pada suhu bilik untuk tempoh tertentu — ikut arahan pada risalah produk.', 'Jauhkan daripada cahaya matahari dan haba (cth. di dalam kereta).', 'Jangan gunakan insulin yang berubah warna atau berketul (kecuali jenis keruh yang memang perlu digoncang perlahan).'],
    ask: ['Berapakah dos dan bilakah saya perlu menyuntik?', 'Apakah yang perlu dilakukan jika saya terlupa satu dos?', 'Bolehkah anda menyemak teknik suntikan saya?'],
    urgent: ['Gula rendah dengan keliru teruk, mengantuk, sawan atau tidak sedarkan diri — JANGAN beri makanan atau minuman melalui mulut; HUBUNGI 999.'],
    refs: ['cpg-t2dm-2020', 'who-diabetes']
  },
  {
    id: 'inhaler', icon: 'inhaler',
    name: { bm: 'Inhaler (Pam Asma)', en: 'Inhalers' },
    aliases: ['inhaler', 'pam asma', 'pam semput', 'salbutamol', 'ventolin', 'budesonide', 'beclomethasone', 'reliever', 'preventer', 'spacer', 'mdi'],
    short: { bm: 'Ubat sedut untuk asma dan COPD — pelega dan pencegah.', en: 'Inhaled medicines for asthma and COPD — relievers and preventers.' },
    examples: { bm: 'Pelega (cth. salbutamol); pencegah steroid (cth. budesonide, beclomethasone); dalam bentuk inhaler bermeter (MDI) atau serbuk kering.', en: 'Relievers (e.g. salbutamol); steroid preventers (e.g. budesonide, beclomethasone); as metered-dose or dry-powder inhalers.' },
    purpose: ['Inhaler pelega: melegakan semput dengan cepat.', 'Inhaler pencegah: mengurangkan keradangan saluran pernafasan dan mencegah serangan — perlu diambil setiap hari jika dipreskripsi.'],
    adherence: ['Teruskan inhaler pencegah setiap hari walaupun tiada simptom.', 'Jika perlu menggunakan inhaler pelega lebih kerap, berjumpa doktor — penyakit mungkin tidak terkawal.'],
    sideEffects: ['Pelega: berdebar dan tangan menggeletar untuk seketika.', 'Pencegah steroid: suara serak atau kulat mulut.'],
    safety: ['Teknik yang betul sangat penting — minta jururawat atau ahli farmasi menyemak teknik anda.', 'Gunakan spacer jika dinasihatkan, terutamanya untuk kanak-kanak dan warga emas.', 'Berkumur dan ludah selepas menggunakan inhaler steroid.', 'Bawa inhaler pelega bersama anda setiap masa.'],
    storage: ['Simpan pada suhu bilik, jauh daripada haba.', 'Periksa kaunter dos atau baki ubat.', 'Bersihkan corong mengikut arahan.'],
    ask: ['Yang manakah inhaler pelega dan yang manakah pencegah?', 'Bolehkah anda semak teknik penggunaan inhaler saya?'],
    urgent: ['Semput teruk yang tidak lega dengan inhaler pelega, sukar bercakap, atau bibir kebiruan — HUBUNGI 999.'],
    refs: ['who-asthma', 'who-copd']
  },
  {
    id: 'antibiotik', icon: 'shield',
    name: { bm: 'Antibiotik', en: 'Antibiotics' },
    aliases: ['antibiotik', 'antibiotic', 'antibiotics', 'amoxicillin', 'amoksisilin', 'cloxacillin', 'erythromycin', 'ubat kuman', 'amr', 'rintangan antibiotik'],
    short: { bm: 'Ubat untuk jangkitan bakteria — tidak berkesan untuk virus seperti selesema.', en: 'Medicines for bacterial infections — not effective against viruses such as colds.' },
    examples: { bm: 'Amoxicillin, cloxacillin, erythromycin dan lain-lain.', en: 'Amoxicillin, cloxacillin, erythromycin and others.' },
    purpose: ['Merawat jangkitan BAKTERIA seperti sesetengah jangkitan tekak, kulit, saluran kencing dan paru-paru.', 'TIDAK berkesan untuk jangkitan virus seperti selesema, influenza atau kebanyakan batuk dan sakit tekak.'],
    adherence: ['Ambil tepat seperti yang diarahkan — dos, masa dan tempoh yang ditetapkan oleh doktor, walaupun sudah berasa lebih baik, kecuali doktor menasihatkan sebaliknya.', 'Jangan simpan baki antibiotik untuk kegunaan lain atau berkongsi dengan orang lain.'],
    sideEffects: ['Cirit-birit, loya atau sakit perut.', 'Ruam.', 'Jangkitan kulat (yis) pada mulut atau kemaluan.'],
    safety: ['Beritahu doktor jika anda pernah alah kepada antibiotik (cth. penisilin).', 'Jangan mendesak doktor memberi antibiotik untuk selesema.', 'Sesetengah antibiotik perlu diambil sebelum makan dan sesetengahnya selepas makan — ikut label.'],
    storage: ['Simpan mengikut arahan — sesetengah sirap antibiotik perlu disimpan di dalam peti sejuk dan dibuang selepas tempoh tertentu.'],
    ask: ['Adakah jangkitan saya disebabkan bakteria atau virus?', 'Berapa lama saya perlu mengambil antibiotik ini?'],
    urgent: ['Tanda alahan teruk: bengkak muka atau bibir, sesak nafas, ruam meluas — HUBUNGI 999.', 'Cirit-birit yang teruk atau berdarah.'],
    refs: ['who-amr', 'kkm']
  }
];

SST.data.medGeneral = [
  {
    icon: 'shield', tone: 'red',
    title: { bm: 'Rintangan Antimikrob (AMR)', en: 'Antimicrobial Resistance (AMR)' },
    body: {
      bm: ['AMR berlaku apabila kuman berubah dan tidak lagi mati dengan ubat seperti antibiotik.', 'Penggunaan antibiotik yang tidak perlu (cth. untuk selesema) atau tidak mengikut arahan mempercepatkan AMR.', 'Jangkitan akibat kuman rintang lebih sukar dirawat, lebih lama dan lebih mahal.', 'Anda boleh membantu: guna antibiotik hanya apabila dipreskripsi, ikut arahan, jangan berkongsi atau menyimpan baki, dan cegah jangkitan dengan mencuci tangan serta mendapatkan vaksin.'],
      en: ['AMR happens when germs change and are no longer killed by medicines such as antibiotics.', 'Unnecessary antibiotic use (e.g. for colds) or not following instructions speeds up AMR.', 'Infections from resistant germs are harder, longer and more costly to treat.', 'You can help: use antibiotics only when prescribed, follow instructions, never share or keep leftovers, and prevent infections through handwashing and vaccination.']
    }
  },
  {
    icon: 'check', tone: 'teal',
    title: { bm: 'Penggunaan ubat yang selamat', en: 'Using medicines safely' },
    body: {
      bm: ['Ketahui nama dan kegunaan setiap ubat anda.', 'Bawa senarai ubat (atau ubat itu sendiri) setiap kali berjumpa doktor.', 'Beritahu doktor dan ahli farmasi tentang alahan, kehamilan, penyusuan, serta suplemen dan ubat tradisional yang diambil.', 'Beli ubat daripada sumber yang sah. Produk berdaftar KKM mempunyai nombor pendaftaran dan label keselamatan pada pembungkusan.', 'Jangan berkongsi ubat preskripsi dengan orang lain.'],
      en: ['Know the name and purpose of each of your medicines.', 'Bring a medicine list (or the medicines) to every doctor visit.', 'Tell your doctor and pharmacist about allergies, pregnancy, breastfeeding, and any supplements or traditional remedies.', 'Buy medicines from legitimate sources. MOH-registered products carry a registration number and security label on the pack.', 'Never share prescription medicines.']
    }
  },
  {
    icon: 'home', tone: 'blue',
    title: { bm: 'Menyimpan dan melupuskan ubat', en: 'Storing and disposing of medicines' },
    body: {
      bm: ['Simpan ubat dalam bekas asal berlabel, di tempat sejuk dan kering.', 'Jauhkan daripada jangkauan kanak-kanak.', 'Jangan simpan ubat di dalam kereta atau bilik mandi yang panas dan lembap.', 'Pulangkan ubat yang tidak digunakan atau tamat tempoh ke farmasi klinik atau hospital untuk dilupuskan dengan selamat.'],
      en: ['Keep medicines in their original labelled containers, in a cool dry place.', 'Keep them out of children’s reach.', 'Do not store medicines in a hot car or humid bathroom.', 'Return unused or expired medicines to the clinic or hospital pharmacy for safe disposal.']
    }
  }
];
