/* =========================================================
   TANDA BAHAYA & KECEMASAN — dwibahasa (mesej keselamatan).
   Bukan algoritma triaj. Senarai tidak lengkap.
   ========================================================= */
window.SST = window.SST || {};
SST.data = SST.data || {};

SST.data.emergencies = [
  {
    id: 'strok', icon: 'brain',
    title: { bm: 'Strok (Angin Ahmar)', en: 'Stroke' },
    aliases: ['strok', 'stroke', 'angin ahmar', 'muka herot', 'pelat', 'lumpuh', 'fast'],
    signs: {
      bm: ['Muka herot sebelah (F — Face).', 'Lengan atau kaki lemah sebelah (A — Arm).', 'Percakapan pelat atau sukar difahami (S — Speech).', 'Hilang penglihatan, keseimbangan, atau sakit kepala teruk secara mengejut.'],
      en: ['One side of the face drooping (F — Face).', 'Weakness in one arm or leg (A — Arm).', 'Slurred or confused speech (S — Speech).', 'Sudden loss of vision or balance, or sudden severe headache.']
    },
    action: {
      bm: ['Hubungi 999 SEGERA (T — Time).', 'Catat masa simptom bermula.', 'Jangan beri makan, minum atau ubat melalui mulut.', 'Jika di klinik, maklumkan petugas di kaunter dengan segera.'],
      en: ['Call 999 IMMEDIATELY (T — Time).', 'Note the time symptoms started.', 'Do not give food, drink or medicine by mouth.', 'If at the clinic, tell the counter staff immediately.']
    }
  },
  {
    id: 'serangan-jantung', icon: 'heart',
    title: { bm: 'Serangan Jantung', en: 'Heart Attack' },
    aliases: ['serangan jantung', 'heart attack', 'sakit dada', 'chest pain', 'jantung'],
    signs: {
      bm: ['Sakit dada yang menekan, berat atau ketat.', 'Sakit menjalar ke lengan, leher, rahang atau belakang.', 'Sesak nafas, berpeluh sejuk, loya atau pening.', 'Warga emas, wanita dan pesakit diabetes mungkin hanya rasa tidak selesa atau sangat letih.'],
      en: ['Pressing, heavy or tight chest pain.', 'Pain spreading to the arm, neck, jaw or back.', 'Breathlessness, cold sweat, nausea or dizziness.', 'Older people, women and people with diabetes may only feel unwell or very tired.']
    },
    action: {
      bm: ['Hentikan aktiviti dan duduk berehat.', 'Hubungi 999 atau maklumkan petugas kesihatan SEGERA.', 'Jangan memandu sendiri ke hospital.', 'Jika doktor pernah membekalkan ubat bawah lidah untuk sakit dada, gunakannya mengikut arahan.'],
      en: ['Stop and sit down to rest.', 'Call 999 or tell a health worker IMMEDIATELY.', 'Do not drive yourself to hospital.', 'If a doctor has given you under-the-tongue medicine for chest pain, use it as instructed.']
    }
  },
  {
    id: 'sesak-nafas', icon: 'lungs',
    title: { bm: 'Sesak Nafas Teruk', en: 'Severe Breathing Difficulty' },
    aliases: ['sesak nafas', 'semput teruk', 'sukar bernafas', 'breathless', 'breathing difficulty', 'tercungap'],
    signs: {
      bm: ['Sukar bernafas atau tercungap-cungap.', 'Tidak dapat bercakap dalam ayat penuh.', 'Bibir atau kuku kebiruan.', 'Kanak-kanak: nafas laju, berbunyi atau dada tertarik ke dalam.'],
      en: ['Struggling to breathe or gasping.', 'Unable to speak in full sentences.', 'Bluish lips or nails.', 'Children: fast or noisy breathing, or the chest pulling in.']
    },
    action: {
      bm: ['Maklumkan petugas kesihatan atau hubungi 999 SEGERA.', 'Duduk tegak dan cuba bertenang.', 'Pesakit asma: gunakan inhaler pelega mengikut pelan tindakan anda sementara menunggu bantuan.'],
      en: ['Tell a health worker or call 999 IMMEDIATELY.', 'Sit upright and try to stay calm.', 'People with asthma: use your reliever inhaler as per your action plan while waiting for help.']
    }
  },
  {
    id: 'alahan-teruk', icon: 'shield',
    title: { bm: 'Alahan Teruk (Anafilaksis)', en: 'Severe Allergic Reaction (Anaphylaxis)' },
    aliases: ['alahan teruk', 'alahan', 'anafilaksis', 'anaphylaxis', 'allergy', 'bengkak muka', 'bengkak bibir', 'sengatan'],
    signs: {
      bm: ['Bengkak muka, bibir, lidah atau tekak.', 'Sesak nafas, bunyi berdesing atau suara serak.', 'Ruam gatal yang merebak dengan cepat.', 'Pening, pucat atau pengsan — selalunya selepas makanan, ubat atau sengatan serangga.'],
      en: ['Swelling of the face, lips, tongue or throat.', 'Breathlessness, wheezing or a hoarse voice.', 'An itchy rash spreading quickly.', 'Dizziness, paleness or fainting — often after food, medicine or an insect sting.']
    },
    action: {
      bm: ['Hubungi 999 atau maklumkan petugas kesihatan SEGERA.', 'Jika pesakit mempunyai pen adrenalina (auto-injektor), gunakan mengikut arahan.', 'Baringkan pesakit dengan kaki diangkat jika pening; biarkan duduk jika sukar bernafas.', 'Jangan beri apa-apa melalui mulut jika sukar menelan.'],
      en: ['Call 999 or tell a health worker IMMEDIATELY.', 'If the person has an adrenaline pen (auto-injector), use it as instructed.', 'Lay them down with legs raised if dizzy; let them sit up if breathing is difficult.', 'Give nothing by mouth if swallowing is difficult.']
    }
  },
  {
    id: 'gula-rendah', icon: 'drop',
    title: { bm: 'Gula Darah Rendah (Hipoglisemia)', en: 'Low Blood Sugar (Hypoglycaemia)' },
    aliases: ['gula rendah', 'hipoglisemia', 'hypoglycaemia', 'hypoglycemia', 'hypo', 'low sugar', 'menggeletar'],
    signs: {
      bm: ['Menggeletar, berpeluh, berdebar dan lapar.', 'Pening, keliru, kelakuan luar biasa atau percakapan pelat.', 'Mengantuk, sawan atau pengsan.', 'Selalunya pada pesakit diabetes yang menggunakan insulin atau ubat diabetes tertentu.'],
      en: ['Shaking, sweating, palpitations and hunger.', 'Dizziness, confusion, unusual behaviour or slurred speech.', 'Drowsiness, seizures or fainting.', 'Usually in people with diabetes using insulin or certain diabetes medicines.']
    },
    action: {
      bm: ['Jika SEDAR dan boleh menelan: beri minuman manis, jus atau gula/gula-gula glukosa segera, kemudian makanan.', 'Jika TIDAK SEDAR, sangat mengantuk atau sawan: JANGAN beri apa-apa melalui mulut — hubungi 999.', 'Maklumkan petugas kesihatan.', 'Periksa gula darah jika ada alat.'],
      en: ['If AWAKE and able to swallow: give a sugary drink, juice or sugar/glucose sweets at once, then food.', 'If UNCONSCIOUS, very drowsy or having a seizure: give NOTHING by mouth — call 999.', 'Tell a health worker.', 'Check blood sugar if a meter is available.']
    }
  },
  {
    id: 'dehidrasi-teruk', icon: 'water',
    title: { bm: 'Dehidrasi Teruk', en: 'Severe Dehydration' },
    aliases: ['dehidrasi', 'dehydration', 'kekurangan air', 'kering', 'tak kencing', 'muntah cirit'],
    signs: {
      bm: ['Sangat dahaga, mulut dan lidah kering.', 'Sangat kurang atau tidak kencing.', 'Mata cengkung; bayi: ubun-ubun cekung.', 'Pening ketika berdiri, sangat lemah, mengantuk atau keliru.'],
      en: ['Very thirsty, dry mouth and tongue.', 'Passing very little or no urine.', 'Sunken eyes; babies: sunken soft spot.', 'Dizzy on standing, very weak, drowsy or confused.']
    },
    action: {
      bm: ['Maklumkan petugas kesihatan SEGERA.', 'Jika masih sedar dan boleh minum, beri larutan garam pemulihan (ORS) sedikit demi sedikit sementara menunggu.', 'Bayi dan warga emas lebih cepat mengalami dehidrasi teruk — dapatkan rawatan awal.'],
      en: ['Tell a health worker IMMEDIATELY.', 'If awake and able to drink, give oral rehydration solution (ORS) in small sips while waiting.', 'Babies and older people dehydrate faster — get care early.']
    }
  },
  {
    id: 'denggi-bahaya', icon: 'mosquito',
    title: { bm: 'Tanda Bahaya Denggi', en: 'Dengue Warning Signs' },
    aliases: ['tanda bahaya denggi', 'denggi teruk', 'severe dengue', 'dengue warning', 'denggi'],
    signs: {
      bm: ['Sakit perut yang teruk.', 'Muntah berterusan.', 'Pendarahan gusi atau hidung, muntah darah atau najis hitam.', 'Nafas laju, sangat letih atau gelisah.', 'Kulit sejuk dan pucat, kurang kencing.', 'Tanda ini sering muncul ketika demam mula reda.'],
      en: ['Severe abdominal pain.', 'Persistent vomiting.', 'Bleeding gums or nose, vomiting blood or black stools.', 'Fast breathing, extreme tiredness or restlessness.', 'Cold, pale skin, passing little urine.', 'These signs often appear as the fever starts to subside.']
    },
    action: {
      bm: ['Pergi ke hospital atau maklumkan petugas kesihatan SEGERA.', 'Jangan tunggu sehingga temujanji seterusnya.', 'Elakkan aspirin dan ubat NSAID seperti ibuprofen.'],
      en: ['Go to hospital or tell a health worker IMMEDIATELY.', 'Do not wait for your next appointment.', 'Avoid aspirin and NSAIDs such as ibuprofen.']
    }
  },
  {
    id: 'bahaya-kehamilan', icon: 'pregnant',
    title: { bm: 'Tanda Bahaya Semasa Hamil', en: 'Pregnancy Danger Signs' },
    aliases: ['bahaya kehamilan', 'tanda bahaya hamil', 'pendarahan hamil', 'pregnancy danger', 'bayi kurang bergerak', 'air ketuban'],
    signs: {
      bm: ['Pendarahan dari faraj.', 'Sakit kepala teruk, penglihatan kabur atau bengkak muka dan tangan secara tiba-tiba.', 'Sakit perut yang teruk.', 'Pergerakan bayi berkurangan atau tiada.', 'Air ketuban pecah.', 'Sawan, demam tinggi atau sesak nafas.'],
      en: ['Vaginal bleeding.', 'Severe headache, blurred vision or sudden swelling of the face and hands.', 'Severe abdominal pain.', 'Reduced or no baby movements.', 'Waters breaking.', 'Seizures, high fever or breathlessness.']
    },
    action: {
      bm: ['Pergi ke hospital atau maklumkan petugas kesihatan SEGERA.', 'Hubungi 999 jika sawan, pendarahan banyak atau pengsan.', 'Bawa buku rekod kesihatan ibu.'],
      en: ['Go to hospital or tell a health worker IMMEDIATELY.', 'Call 999 for seizures, heavy bleeding or fainting.', 'Bring the maternal health record book.']
    }
  },
  {
    id: 'sawan', icon: 'siren',
    title: { bm: 'Sawan (Kejang)', en: 'Seizures (Fits)' },
    aliases: ['sawan', 'kejang', 'seizure', 'fits', 'epilepsi', 'epilepsy', 'sawan demam'],
    signs: {
      bm: ['Badan kejang atau tersentak-sentak.', 'Tidak sedarkan diri atau tidak memberi respons.', 'Mulut berbuih atau terkencing.'],
      en: ['Stiffening or jerking of the body.', 'Unconscious or not responding.', 'Frothing at the mouth or wetting themselves.']
    },
    action: {
      bm: ['Kekal tenang dan catat masa sawan bermula.', 'Jauhkan objek keras atau tajam; letakkan sesuatu yang lembut di bawah kepala.', 'JANGAN masukkan apa-apa ke dalam mulut dan jangan tahan pergerakannya.', 'Selepas kejang berhenti, baringkan secara mengiring (posisi pemulihan).', 'Hubungi 999 jika sawan lebih 5 minit, berulang, berlaku kepada ibu hamil, ada kecederaan, atau tidak sedar semula.'],
      en: ['Stay calm and note the time the seizure started.', 'Move hard or sharp objects away; put something soft under the head.', 'Do NOT put anything in the mouth and do not hold them down.', 'When jerking stops, turn them on their side (recovery position).', 'Call 999 if the seizure lasts over 5 minutes, repeats, occurs in pregnancy, causes injury, or they do not wake up.']
    }
  },
  {
    id: 'kecemasan-mental', icon: 'chat',
    title: { bm: 'Kecemasan Kesihatan Mental', en: 'Mental Health Emergencies' },
    aliases: ['kecemasan mental', 'bunuh diri', 'mencederakan diri', 'krisis mental', 'mental health emergency', 'self harm', 'suicide'],
    signs: {
      bm: ['Bercakap tentang mahu mati atau mencederakan diri.', 'Telah mencederakan diri atau mempunyai rancangan untuk berbuat demikian.', 'Sangat gelisah, agresif atau mengancam orang lain.', 'Keliru teruk, mendengar suara atau tidak dapat membezakan realiti.'],
      en: ['Talking about wanting to die or hurt themselves.', 'Has self-harmed or has a plan to do so.', 'Very agitated, aggressive or threatening others.', 'Severely confused, hearing voices or out of touch with reality.']
    },
    action: {
      bm: ['Jika ada bahaya segera, hubungi 999.', 'Jangan tinggalkan orang itu bersendirian jika selamat untuk anda.', 'Dengar dengan tenang dan tanpa menghakimi.', 'Jauhkan objek berbahaya jika selamat untuk berbuat demikian.', 'Sokongan emosi: Talian HEAL 15555 (setiap hari 8 pagi–12 tengah malam) atau Befrienders KL 03-7627 2929 (24 jam).'],
      en: ['If there is immediate danger, call 999.', 'Do not leave the person alone if it is safe for you.', 'Listen calmly without judging.', 'Remove dangerous objects if it is safe to do so.', 'Emotional support: Talian HEAL 15555 (daily 8am–midnight) or Befrienders KL 03-7627 2929 (24 hours).']
    }
  }
];

SST.data.helplines = [
  { name: { bm: 'Kecemasan (Ambulans, Polis, Bomba)', en: 'Emergency (Ambulance, Police, Fire)' }, tel: '999', display: '999', note: { bm: '24 jam', en: '24 hours' } },
  { name: { bm: 'Talian HEAL 15555 (KKM)', en: 'Talian HEAL 15555 (MOH)' }, tel: '15555', display: '15555', note: { bm: 'Sokongan emosi & krisis kesihatan mental. Setiap hari, 8 pagi–12 tengah malam.', en: 'Emotional & mental health crisis support. Daily, 8am–midnight.' } },
  { name: { bm: 'Befrienders Kuala Lumpur', en: 'Befrienders Kuala Lumpur' }, tel: '0376272929', display: '03-7627 2929', note: { bm: 'Sokongan emosi 24 jam, percuma dan sulit.', en: '24-hour emotional support, free and confidential.' } }
];
