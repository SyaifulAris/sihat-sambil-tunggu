/* =========================================================
   PERKHIDMATAN KLINIK KESIHATAN
   Ketersediaan berbeza mengikut fasiliti. Pilih perkhidmatan
   yang ditawarkan klinik anda dalam data/config.js
   (servicesOffered: ['rawatan-pesakit-luar', ...]).
   ========================================================= */
window.SST = window.SST || {};
SST.data = SST.data || {};

SST.data.services = [
  { id: 'rawatan-pesakit-luar', icon: 'clinic', name: { bm: 'Rawatan Pesakit Luar', en: 'Outpatient Services' }, aliases: ['pesakit luar', 'outpatient', 'rawatan am', 'jumpa doktor'],
    desc: { bm: 'Pemeriksaan dan rawatan masalah kesihatan seperti demam, batuk, cirit-birit dan luka ringan.', en: 'Examination and treatment of health problems such as fever, cough, diarrhoea and minor wounds.' }, who: { bm: 'Semua lapisan umur.', en: 'All ages.' } },
  { id: 'penyakit-kronik', icon: 'pulse', name: { bm: 'Rawatan Susulan Penyakit Kronik', en: 'Chronic Disease Follow-up' }, aliases: ['susulan', 'penyakit kronik', 'ncd', 'follow up', 'klinik diabetes', 'klinik darah tinggi'],
    desc: { bm: 'Pemantauan dan rawatan berterusan bagi diabetes, darah tinggi, kolesterol tinggi, asma dan penyakit kronik lain, termasuk pendidikan pengurusan diri.', en: 'Ongoing monitoring and care for diabetes, hypertension, high cholesterol, asthma and other chronic diseases, including self-management education.' }, who: { bm: 'Pesakit penyakit kronik.', en: 'People with chronic diseases.' } },
  { id: 'ibu-anak', icon: 'baby', name: { bm: 'Kesihatan Ibu dan Anak', en: 'Maternal and Child Health' }, aliases: ['kkia', 'ibu dan anak', 'antenatal', 'posnatal', 'maternal', 'child health'],
    desc: { bm: 'Pemeriksaan antenatal dan posnatal, serta pemantauan tumbesaran dan perkembangan bayi dan kanak-kanak.', en: 'Antenatal and postnatal check-ups, and monitoring of infant and child growth and development.' }, who: { bm: 'Ibu hamil, ibu selepas bersalin, bayi dan kanak-kanak.', en: 'Pregnant women, new mothers, babies and children.' } },
  { id: 'imunisasi', icon: 'syringe', name: { bm: 'Imunisasi', en: 'Immunisation' }, aliases: ['imunisasi', 'vaksin', 'suntikan', 'vaccination'],
    desc: { bm: 'Vaksin mengikut Program Imunisasi Kebangsaan untuk bayi dan kanak-kanak, serta vaksin tertentu untuk ibu hamil dan golongan berisiko.', en: 'Vaccines under the National Immunisation Programme for babies and children, and selected vaccines for pregnant women and at-risk groups.' }, who: { bm: 'Bayi, kanak-kanak, ibu hamil dan golongan berisiko.', en: 'Babies, children, pregnant women and at-risk groups.' } },
  { id: 'perancang-keluarga', icon: 'family', name: { bm: 'Perancang Keluarga', en: 'Family Planning' }, aliases: ['perancang keluarga', 'kontraseptif', 'family planning'],
    desc: { bm: 'Kaunseling dan perkhidmatan kaedah perancang keluarga serta kaunseling pra-kehamilan.', en: 'Counselling and family planning methods, plus pre-pregnancy counselling.' }, who: { bm: 'Pasangan dan wanita usia reproduktif.', en: 'Couples and women of reproductive age.' } },
  { id: 'saringan-kesihatan', icon: 'clipboard', name: { bm: 'Saringan Kesihatan', en: 'Health Screening' }, aliases: ['saringan', 'screening', 'pemeriksaan kesihatan', 'check up', 'medical check up'],
    desc: { bm: 'Saringan seperti tekanan darah, gula, kolesterol, BMI, kesihatan mental dan saringan kanser tertentu mengikut kelayakan.', en: 'Screening such as blood pressure, sugar, cholesterol, BMI, mental health and selected cancer screening according to eligibility.' }, who: { bm: 'Orang dewasa, terutamanya yang berisiko.', en: 'Adults, especially those at risk.' } },
  { id: 'berhenti-merokok', icon: 'cigarette', name: { bm: 'Perkhidmatan Berhenti Merokok', en: 'Quit Smoking Services' }, aliases: ['berhenti merokok', 'quit smoking', 'rokok', 'vape', 'nikotin', 'mquit'],
    desc: { bm: 'Kaunseling dan sokongan untuk berhenti merokok atau vape, termasuk ubat bantuan berhenti merokok jika sesuai.', en: 'Counselling and support to quit smoking or vaping, including stop-smoking medicines if suitable.' }, who: { bm: 'Perokok dan pengguna vape yang ingin berhenti.', en: 'Smokers and vapers who want to quit.' } },
  { id: 'kesihatan-mental', icon: 'chat', name: { bm: 'Perkhidmatan Kesihatan Mental', en: 'Mental Health Services' }, aliases: ['kesihatan mental', 'kaunseling', 'mental health', 'psikologi'],
    desc: { bm: 'Saringan, rawatan dan kaunseling kesihatan mental, serta rujukan kepada pakar jika perlu.', en: 'Mental health screening, treatment and counselling, with specialist referral if needed.' }, who: { bm: 'Sesiapa yang memerlukan sokongan.', en: 'Anyone who needs support.' } },
  { id: 'saringan-tb', icon: 'lungs', name: { bm: 'Saringan dan Rawatan Tuberkulosis', en: 'Tuberculosis Screening and Treatment' }, aliases: ['saringan tb', 'tibi', 'batuk kering', 'dots', 'tuberculosis'],
    desc: { bm: 'Saringan bagi mereka yang batuk berpanjangan atau kontak rapat, serta rawatan TB yang diselia (DOTS).', en: 'Screening for people with prolonged cough or close contacts, and supervised TB treatment (DOTS).' }, who: { bm: 'Pesakit bergejala dan kontak rapat pesakit TB.', en: 'People with symptoms and close contacts of TB patients.' } },
  { id: 'kaunseling-pemakanan', icon: 'apple', name: { bm: 'Kaunseling Pemakanan', en: 'Nutrition Counselling' }, aliases: ['pemakanan', 'dietitian', 'nutrition', 'pegawai pemakanan', 'diet'],
    desc: { bm: 'Nasihat pemakanan untuk pengurusan berat badan, diabetes, ibu hamil dan kanak-kanak.', en: 'Nutrition advice for weight management, diabetes, pregnancy and children.' }, who: { bm: 'Pesakit yang dirujuk dan orang awam.', en: 'Referred patients and the public.' } },
  { id: 'farmasi', icon: 'pill', name: { bm: 'Perkhidmatan Farmasi', en: 'Pharmacy Services' }, aliases: ['farmasi', 'pharmacy', 'ambil ubat', 'ubat melalui pos', 'ahli farmasi'],
    desc: { bm: 'Pembekalan ubat dan kaunseling penggunaan ubat. Sesetengah fasiliti juga menawarkan perkhidmatan seperti ubat melalui pos atau farmasi pandu lalu.', en: 'Dispensing and medicine counselling. Some facilities also offer services such as medicine-by-post or drive-through pharmacy.' }, who: { bm: 'Pesakit yang menerima preskripsi.', en: 'Patients with prescriptions.' } },
  { id: 'pemulihan', icon: 'run', name: { bm: 'Perkhidmatan Pemulihan', en: 'Rehabilitation Services' }, aliases: ['pemulihan', 'fisioterapi', 'rehabilitation', 'physiotherapy', 'terapi cara kerja'],
    desc: { bm: 'Fisioterapi dan terapi cara kerja di fasiliti tertentu untuk membantu pemulihan selepas strok, kecederaan atau penyakit kronik.', en: 'Physiotherapy and occupational therapy at selected facilities to aid recovery after stroke, injury or chronic illness.' }, who: { bm: 'Pesakit yang dirujuk.', en: 'Referred patients.' } },
  { id: 'kesihatan-remaja', icon: 'users', name: { bm: 'Kesihatan Remaja', en: 'Adolescent Health' }, aliases: ['remaja', 'adolescent', 'teenager', 'belia'],
    desc: { bm: 'Saringan kesihatan remaja, kaunseling, pendidikan kesihatan reproduktif dan sokongan kesihatan mental yang mesra remaja.', en: 'Adolescent health screening, counselling, reproductive health education and youth-friendly mental health support.' }, who: { bm: 'Remaja.', en: 'Adolescents.' } },
  { id: 'kesihatan-warga-emas', icon: 'elder', name: { bm: 'Kesihatan Warga Emas', en: 'Elderly Health Services' }, aliases: ['warga emas', 'elderly', 'geriatrik', 'orang tua'],
    desc: { bm: 'Penilaian kesihatan warga emas, pencegahan jatuh, semakan ubat dan sokongan penjaga.', en: 'Health assessment for older people, fall prevention, medicine review and carer support.' }, who: { bm: 'Warga emas dan penjaga.', en: 'Older people and carers.' } }
];

SST.data.prepare = [
  { title: { bm: 'Bawa rekod rawatan dan ubat', en: 'Bring treatment records and medicines' }, detail: { bm: 'Bawa kad atau buku rekod, keputusan ujian dan semua ubat yang anda ambil — termasuk suplemen dan ubat tradisional.', en: 'Bring your card or record book, test results and all medicines you take — including supplements and traditional remedies.' } },
  { title: { bm: 'Sediakan soalan untuk doktor', en: 'Prepare questions for the doctor' }, detail: { bm: 'Tulis 2–3 soalan paling penting yang ingin anda tanya.', en: 'Write down the 2–3 most important questions you want to ask.' } },
  { title: { bm: 'Fahami sebab kehadiran anda', en: 'Know why you are attending' }, detail: { bm: 'Rawatan susulan, simptom baharu, keputusan ujian atau mengambil ubat?', en: 'Follow-up, new symptoms, test results or collecting medicines?' } },
  { title: { bm: 'Maklumkan tentang alahan ubat', en: 'Tell the doctor about medicine allergies' }, detail: { bm: 'Beritahu jika anda pernah alah kepada mana-mana ubat atau makanan.', en: 'Say if you have ever reacted to any medicine or food.' } },
  { title: { bm: 'Ceritakan simptom dan kebimbangan', en: 'Describe your symptoms and concerns' }, detail: { bm: 'Bila simptom bermula, bagaimana ia berubah, dan apa yang paling membimbangkan anda.', en: 'When symptoms started, how they changed, and what worries you most.' } },
  { title: { bm: 'Bawa peneman jika perlu', en: 'Bring a companion if needed' }, detail: { bm: 'Warga emas boleh membawa ahli keluarga untuk membantu mengingati nasihat doktor.', en: 'Older people may bring a family member to help remember the doctor’s advice.' } }
];
