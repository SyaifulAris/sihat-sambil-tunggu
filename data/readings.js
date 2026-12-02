/* =========================================================
   BACAAN KESIHATAN — julat rujukan PENDIDIKAN sahaja.
   thresholdStatus:
     'source' = ambang dirujuk silang dengan CPG Malaysia (perlu semakan klinikal formal)
     'draft'  = ambang DRAF, BELUM disahkan — wajib disemak sebelum guna rasmi
   Explorer: nilai hipotetikal, TIDAK disimpan.
   ========================================================= */
window.SST = window.SST || {};
SST.data = SST.data || {};

SST.data.readings = [
  {
    id: 'tekanan-darah', icon: 'pulse', thresholdStatus: 'source',
    name: { bm: 'Tekanan Darah', en: 'Blood Pressure' },
    aliases: ['tekanan darah', 'blood pressure', 'bp', 'bacaan bp', 'sistolik', 'diastolik', 'mmhg'],
    short: { bm: 'Nombor atas (sistolik) dan nombor bawah (diastolik) dalam mmHg.', en: 'Top (systolic) and bottom (diastolic) numbers in mmHg.' },
    what: { bm: 'Tekanan darah ialah daya darah menolak dinding saluran darah. Ia ditulis sebagai dua nombor, contohnya 120/80 mmHg. Nombor atas (sistolik) ialah tekanan ketika jantung mengepam; nombor bawah (diastolik) ialah tekanan ketika jantung berehat antara degupan.', en: 'Blood pressure is the force of blood pushing against the artery walls. It is written as two numbers, e.g. 120/80 mmHg. The top number (systolic) is the pressure when the heart pumps; the bottom (diastolic) is when the heart rests between beats.' },
    how: {
      bm: ['Duduk dan berehat sekurang-kurangnya 5 minit sebelum mengukur.', 'Duduk dengan belakang bersandar, kaki rata di lantai dan tidak bersilang.', 'Letakkan lengan di atas meja setinggi aras jantung; gunakan saiz manset yang sesuai.', 'Elakkan kafein, rokok dan senaman sekurang-kurangnya 30 minit sebelum mengukur.', 'Jangan bercakap semasa mengukur. Ambil 2 bacaan dan catat puratanya.'],
      en: ['Sit and rest for at least 5 minutes before measuring.', 'Sit with your back supported, feet flat and legs uncrossed.', 'Rest your arm on a table at heart level; use the right cuff size.', 'Avoid caffeine, smoking and exercise for at least 30 minutes before.', 'Do not talk during measurement. Take 2 readings and record the average.']
    },
    tableHead: { bm: ['Kategori (dewasa ≥18 tahun)', 'Sistolik (mmHg)', 'Diastolik (mmHg)'], en: ['Category (adults ≥18 years)', 'Systolic (mmHg)', 'Diastolic (mmHg)'] },
    table: [
      { label: { bm: 'Optimum', en: 'Optimal' }, cells: ['< 120', { bm: 'dan < 80', en: 'and < 80' }], level: 'ok' },
      { label: { bm: 'Normal', en: 'Normal' }, cells: ['120–129', { bm: 'dan/atau 80–84', en: 'and/or 80–84' }], level: 'ok' },
      { label: { bm: 'Normal tinggi', en: 'High normal' }, cells: ['130–139', { bm: 'dan/atau 85–89', en: 'and/or 85–89' }], level: 'watch' },
      { label: { bm: 'Hipertensi peringkat 1', en: 'Stage 1 hypertension' }, cells: ['140–159', { bm: 'dan/atau 90–99', en: 'and/or 90–99' }], level: 'see' },
      { label: { bm: 'Hipertensi peringkat 2', en: 'Stage 2 hypertension' }, cells: ['160–179', { bm: 'dan/atau 100–109', en: 'and/or 100–109' }], level: 'see' },
      { label: { bm: 'Hipertensi peringkat 3', en: 'Stage 3 hypertension' }, cells: ['≥ 180', { bm: 'dan/atau ≥ 110', en: 'and/or ≥ 110' }], level: 'urgent' }
    ],
    tableNote: { bm: 'Sumber: CPG Management of Hypertension, Edisi ke-5 (2018). Klasifikasi untuk orang dewasa yang tidak mengambil ubat darah tinggi dan tidak sakit akut. Diagnosis dibuat oleh doktor berdasarkan purata beberapa bacaan pada lawatan yang berbeza.', en: 'Source: CPG Management of Hypertension, 5th Edition (2018). Classification for adults not on blood pressure medicines and not acutely ill. Diagnosis is made by a doctor from the average of several readings on different visits.' },
    targets: { bm: 'Sasaran tekanan darah bagi pesakit yang sedang dirawat ditentukan oleh doktor mengikut umur, penyakit lain (cth. diabetes atau penyakit buah pinggang) dan tahap risiko. Tanya doktor anda tentang sasaran peribadi anda.', en: 'Blood pressure targets for treated patients are set by the doctor based on age, other conditions (e.g. diabetes or kidney disease) and risk level. Ask your doctor about your personal target.' },
    seek: {
      bm: ['Bacaan 140/90 mmHg atau lebih pada beberapa kali pengukuran — buat temujanji dengan doktor.', 'Bacaan sistolik di bawah 90 mmHg bersama rasa pening, lemah atau pengsan.', 'Bacaan di rumah yang sentiasa jauh daripada sasaran anda.'],
      en: ['Readings of 140/90 mmHg or above on several occasions — make an appointment with a doctor.', 'Systolic below 90 mmHg with dizziness, weakness or fainting.', 'Home readings that are consistently far from your target.']
    },
    urgent: { bm: 'Bacaan 180/110 mmHg atau lebih, terutamanya bersama sakit kepala teruk, sakit dada, sesak nafas, penglihatan kabur, lemah sebelah badan atau keliru.', en: 'Readings of 180/110 mmHg or above, especially with severe headache, chest pain, breathlessness, blurred vision, one-sided weakness or confusion.' },
    refs: ['cpg-htn-2018', 'who-htn'],
    explorer: {
      kind: 'bp',
      bands: [
        { sysLt: 120, diaLt: 80, level: 'ok', label: { bm: 'Optimum', en: 'Optimal' }, range: '<120/<80', note: { bm: 'Teruskan gaya hidup sihat dan periksa tekanan darah secara berkala.', en: 'Keep up a healthy lifestyle and check regularly.' } },
        { sysLt: 130, diaLt: 85, level: 'ok', label: { bm: 'Normal', en: 'Normal' }, range: '120–129', note: { bm: 'Teruskan gaya hidup sihat dan periksa tekanan darah secara berkala.', en: 'Keep up a healthy lifestyle and check regularly.' } },
        { sysLt: 140, diaLt: 90, level: 'watch', label: { bm: 'Normal tinggi', en: 'High normal' }, range: '130–139', note: { bm: 'Kurangkan garam, kekal aktif dan periksa semula secara berkala.', en: 'Cut down on salt, stay active and recheck regularly.' } },
        { sysLt: 160, diaLt: 100, level: 'see', label: { bm: 'Tahap 1', en: 'Stage 1' }, range: '140–159', note: { bm: 'Jika bacaan ini berulang pada beberapa kali pengukuran, berjumpa doktor untuk penilaian.', en: 'If repeated on several occasions, see a doctor for assessment.' } },
        { sysLt: 180, diaLt: 110, level: 'see', label: { bm: 'Tahap 2', en: 'Stage 2' }, range: '160–179', note: { bm: 'Bacaan ini tinggi. Berjumpa doktor untuk penilaian dalam masa terdekat.', en: 'This is high. See a doctor for assessment soon.' } },
        { sysLt: Infinity, diaLt: Infinity, level: 'urgent', label: { bm: 'Tahap 3', en: 'Stage 3' }, range: '≥180/≥110', note: { bm: 'Bacaan sangat tinggi.', en: 'Very high reading.' } }
      ],
      low: { level: 'low', label: { bm: 'Rendah', en: 'Low' }, note: { bm: 'Tekanan darah rendah mungkin normal bagi sesetengah orang, tetapi jika disertai pening, lemah atau pengsan, berjumpa doktor.', en: 'Low blood pressure may be normal for some people, but see a doctor if you feel dizzy, weak or faint.' } }
    }
  },
  {
    id: 'gula-darah', icon: 'drop', thresholdStatus: 'draft',
    name: { bm: 'Gula Dalam Darah (Glukosa)', en: 'Blood Glucose' },
    aliases: ['gula darah', 'glukosa', 'blood sugar', 'blood glucose', 'gula dalam darah', 'dextrostix', 'glucometer', 'gula puasa', 'mmol'],
    short: { bm: 'Paras gula dalam darah, diukur dalam mmol/L.', en: 'The level of sugar in the blood, measured in mmol/L.' },
    what: { bm: 'Glukosa ialah sumber tenaga badan. Paras gula darah berubah sepanjang hari mengikut makanan, aktiviti dan ubat. Ujian gula puasa diambil selepas tidak makan sekurang-kurangnya 8 jam. Bacaan jari (glukometer) membantu pemantauan, tetapi diagnosis diabetes memerlukan ujian makmal.', en: 'Glucose is the body’s fuel. Blood sugar changes during the day with food, activity and medicines. A fasting test is taken after no food for at least 8 hours. Finger-prick readings help monitoring, but diagnosing diabetes needs laboratory tests.' },
    how: {
      bm: ['Cuci dan keringkan tangan sebelum ujian jari.', 'Gunakan jalur ujian yang belum luput dan sesuai dengan meter.', 'Catat masa ujian dan hubungannya dengan waktu makan.', 'Bawa rekod bacaan semasa temujanji.'],
      en: ['Wash and dry hands before a finger-prick test.', 'Use in-date strips that match your meter.', 'Record the time and how it relates to meals.', 'Bring your records to appointments.']
    },
    tableHead: { bm: ['Kategori', 'Puasa (mmol/L)', 'Rawak (mmol/L)'], en: ['Category', 'Fasting (mmol/L)', 'Random (mmol/L)'] },
    table: [
      { label: { bm: 'Rendah (hipoglisemia)', en: 'Low (hypoglycaemia)' }, cells: ['< 3.9', '< 3.9'], level: 'urgent' },
      { label: { bm: 'Normal', en: 'Normal' }, cells: ['3.9–6.0', { bm: '—', en: '—' }], level: 'ok' },
      { label: { bm: 'Glukosa puasa terjejas (pra-diabetes)', en: 'Impaired fasting glucose (prediabetes)' }, cells: ['6.1–6.9', { bm: '—', en: '—' }], level: 'watch' },
      { label: { bm: 'Dalam julat diabetes (perlu pengesahan)', en: 'In the diabetes range (needs confirmation)' }, cells: ['≥ 7.0', '≥ 11.1'], level: 'see' }
    ],
    tableNote: { bm: 'Ambang diabetes (puasa ≥7.0, rawak ≥11.1 mmol/L, plasma vena) dirujuk daripada CPG T2DM Malaysia. Ambang lain dalam jadual ini ialah DRAF dan perlu semakan klinikal. Diagnosis memerlukan ujian makmal dan penilaian doktor.', en: 'Diabetes thresholds (fasting ≥7.0, random ≥11.1 mmol/L, venous plasma) are referenced from the Malaysian T2DM CPG. Other thresholds here are DRAFT and need clinical review. Diagnosis needs laboratory tests and a doctor’s assessment.' },
    targets: { bm: 'Bagi pesakit diabetes, sasaran gula darah sebelum dan selepas makan ditetapkan secara individu oleh doktor. Tanya sasaran anda dan cara mengenali gula rendah.', en: 'For people with diabetes, before- and after-meal targets are set individually by the doctor. Ask about your targets and how to recognise low sugar.' },
    seek: {
      bm: ['Bacaan puasa 6.1 mmol/L atau lebih, atau rawak 11.1 mmol/L atau lebih — berjumpa doktor untuk penilaian.', 'Bacaan pemantauan yang sentiasa tinggi atau sering rendah.'],
      en: ['Fasting 6.1 mmol/L or above, or random 11.1 mmol/L or above — see a doctor for assessment.', 'Monitoring readings that are often high or often low.']
    },
    urgent: { bm: 'Gula rendah dengan menggeletar, berpeluh, keliru atau mengantuk; atau bacaan sangat tinggi bersama muntah, sangat dahaga, nafas laju atau mengantuk.', en: 'Low sugar with shaking, sweating, confusion or drowsiness; or very high readings with vomiting, extreme thirst, fast breathing or drowsiness.' },
    refs: ['cpg-t2dm-2020', 'who-diabetes'],
    explorer: {
      kind: 'single', label: { bm: 'Bacaan gula darah', en: 'Blood glucose reading' }, unit: 'mmol/L', decimals: 1,
      modeLabel: { bm: 'Jenis bacaan', en: 'Type of reading' },
      modes: [
        { label: { bm: 'Puasa', en: 'Fasting' }, min: 1.5, max: 30, step: 0.1, def: 5.4, bands: [
          { lt: 3.9, level: 'urgent', label: { bm: 'Rendah', en: 'Low' }, range: '<3.9', note: { bm: 'Gula rendah. Jika ada simptom, ambil gula segera (jika sedar dan boleh menelan) dan maklumkan petugas kesihatan.', en: 'Low sugar. If symptomatic, take sugar at once (if awake and able to swallow) and tell a health worker.' } },
          { lt: 6.1, level: 'ok', label: { bm: 'Normal', en: 'Normal' }, range: '3.9–6.0', note: { bm: 'Teruskan gaya hidup sihat.', en: 'Keep up a healthy lifestyle.' } },
          { lt: 7.0, level: 'watch', label: { bm: 'Pra-diabetes', en: 'Prediabetes' }, range: '6.1–6.9', note: { bm: 'Gaya hidup sihat boleh mengurangkan risiko diabetes. Bincang dengan doktor.', en: 'Healthy living can lower diabetes risk. Discuss with a doctor.' } },
          { lt: Infinity, level: 'see', label: { bm: 'Julat diabetes', en: 'Diabetes range' }, range: '≥7.0', note: { bm: 'Perlu pengesahan melalui ujian makmal oleh doktor. Jika sangat tinggi bersama muntah, sangat dahaga atau mengantuk, maklumkan petugas kesihatan segera.', en: 'Needs laboratory confirmation by a doctor. If very high with vomiting, extreme thirst or drowsiness, tell a health worker immediately.' } }
        ] },
        { label: { bm: 'Rawak', en: 'Random' }, min: 1.5, max: 30, step: 0.1, def: 7.0, bands: [
          { lt: 3.9, level: 'urgent', label: { bm: 'Rendah', en: 'Low' }, range: '<3.9', note: { bm: 'Gula rendah. Jika ada simptom, ambil gula segera (jika sedar dan boleh menelan) dan maklumkan petugas kesihatan.', en: 'Low sugar. If symptomatic, take sugar at once (if awake and able to swallow) and tell a health worker.' } },
          { lt: 11.1, level: 'ok', label: { bm: 'Bawah ambang', en: 'Below threshold' }, range: '3.9–11.0', note: { bm: 'Di bawah ambang diagnostik rawak. Bacaan rawak dipengaruhi waktu makan — saringan yang tepat memerlukan ujian lain.', en: 'Below the random diagnostic threshold. Random readings depend on meal timing — proper screening needs other tests.' } },
          { lt: Infinity, level: 'see', label: { bm: 'Julat diabetes', en: 'Diabetes range' }, range: '≥11.1', note: { bm: 'Perlu pengesahan oleh doktor. Jika sangat tinggi bersama muntah, sangat dahaga atau mengantuk, maklumkan petugas kesihatan segera.', en: 'Needs confirmation by a doctor. If very high with vomiting, extreme thirst or drowsiness, tell a health worker immediately.' } }
        ] }
      ]
    }
  },
  {
    id: 'hba1c', icon: 'drop', thresholdStatus: 'draft',
    name: { bm: 'HbA1c (Purata Gula 3 Bulan)', en: 'HbA1c (3-Month Average Sugar)' },
    aliases: ['hba1c', 'a1c', 'hemoglobin a1c', 'purata gula', 'gula 3 bulan'],
    short: { bm: 'Menunjukkan purata kawalan gula darah dalam 2–3 bulan lepas, dalam %.', en: 'Shows average blood sugar control over the past 2–3 months, in %.' },
    what: { bm: 'HbA1c mengukur peratus hemoglobin (dalam sel darah merah) yang terikat dengan gula. Ia menggambarkan purata gula darah dalam 2–3 bulan dan tidak memerlukan puasa. Ia digunakan untuk saringan, diagnosis dan pemantauan diabetes.', en: 'HbA1c measures the percentage of haemoglobin bound to sugar. It reflects average blood sugar over 2–3 months and does not need fasting. It is used for screening, diagnosis and monitoring of diabetes.' },
    how: null,
    tableHead: { bm: ['Kategori', 'HbA1c (%)'], en: ['Category', 'HbA1c (%)'] },
    table: [
      { label: { bm: 'Normal', en: 'Normal' }, cells: ['< 5.7'], level: 'ok' },
      { label: { bm: 'Pra-diabetes', en: 'Prediabetes' }, cells: ['5.7–6.2'], level: 'watch' },
      { label: { bm: 'Dalam julat diabetes (Malaysia)', en: 'Diabetes range (Malaysia)' }, cells: ['≥ 6.3'], level: 'see' }
    ],
    tableNote: { bm: 'Ambang diabetes HbA1c ≥6.3% dirujuk daripada CPG T2DM Malaysia Edisi ke-6 (2020). Julat pra-diabetes ialah DRAF dan perlu semakan klinikal. Keadaan seperti anemia boleh menjejaskan ketepatan HbA1c.', en: 'The HbA1c diabetes threshold of ≥6.3% is referenced from the Malaysian T2DM CPG 6th Edition (2020). The prediabetes range is DRAFT and needs clinical review. Conditions such as anaemia can affect HbA1c accuracy.' },
    targets: { bm: 'Sasaran HbA1c bagi pesakit diabetes ditetapkan secara individu — contohnya lebih longgar bagi warga emas atau mereka yang kerap mengalami gula rendah. Tanya doktor anda.', en: 'HbA1c targets for people with diabetes are individualised — for example less strict for older people or those prone to low sugar. Ask your doctor.' },
    seek: { bm: ['HbA1c 5.7% atau lebih — bincang dengan doktor tentang risiko dan langkah seterusnya.', 'HbA1c yang meningkat berbanding ujian sebelumnya.'], en: ['HbA1c 5.7% or above — discuss risk and next steps with a doctor.', 'HbA1c rising compared to your previous test.'] },
    urgent: null,
    refs: ['cpg-t2dm-2020'],
    explorer: { kind: 'single', label: { bm: 'Nilai HbA1c', en: 'HbA1c value' }, unit: '%', decimals: 1, min: 4, max: 15, step: 0.1, def: 5.6, bands: [
      { lt: 5.7, level: 'ok', label: { bm: 'Normal', en: 'Normal' }, range: '<5.7', note: { bm: 'Teruskan gaya hidup sihat.', en: 'Keep up a healthy lifestyle.' } },
      { lt: 6.3, level: 'watch', label: { bm: 'Pra-diabetes', en: 'Prediabetes' }, range: '5.7–6.2', note: { bm: 'Risiko diabetes meningkat — gaya hidup sihat boleh membantu. Bincang dengan doktor.', en: 'Higher diabetes risk — healthy living can help. Discuss with a doctor.' } },
      { lt: Infinity, level: 'see', label: { bm: 'Julat diabetes', en: 'Diabetes range' }, range: '≥6.3', note: { bm: 'Perlu pengesahan dan penilaian oleh doktor.', en: 'Needs confirmation and assessment by a doctor.' } }
    ] }
  },
  {
    id: 'kolesterol', icon: 'heart', thresholdStatus: 'draft',
    name: { bm: 'Kolesterol', en: 'Cholesterol' },
    aliases: ['kolesterol', 'cholesterol', 'ldl', 'hdl', 'trigliserida', 'triglyceride', 'profil lipid', 'lipid', 'lemak darah'],
    short: { bm: 'Paras lemak dalam darah: jumlah kolesterol, LDL, HDL dan trigliserida.', en: 'Blood fat levels: total cholesterol, LDL, HDL and triglycerides.' },
    what: { bm: 'Profil lipid mengukur lemak dalam darah. LDL ("kolesterol jahat") boleh menyumbat saluran darah; HDL ("kolesterol baik") membantu membuang kolesterol. Trigliserida ialah sejenis lemak lain yang boleh meningkat dengan gula dan alkohol.', en: 'A lipid profile measures blood fats. LDL ("bad cholesterol") can clog arteries; HDL ("good cholesterol") helps remove cholesterol. Triglycerides are another fat that can rise with sugar and alcohol.' },
    how: { bm: ['Ikut arahan klinik sama ada perlu berpuasa sebelum ujian.', 'Bawa keputusan ujian lepas untuk perbandingan.'], en: ['Follow the clinic’s instructions on whether to fast before the test.', 'Bring previous results for comparison.'] },
    tableHead: { bm: ['Jumlah kolesterol', 'mmol/L'], en: ['Total cholesterol', 'mmol/L'] },
    table: [
      { label: { bm: 'Diingini', en: 'Desirable' }, cells: ['< 5.2'], level: 'ok' },
      { label: { bm: 'Sempadan tinggi', en: 'Borderline high' }, cells: ['5.2–6.1'], level: 'watch' },
      { label: { bm: 'Tinggi', en: 'High' }, cells: ['≥ 6.2'], level: 'see' }
    ],
    tableNote: { bm: 'DRAF: julat jumlah kolesterol ini ialah rujukan umum dan PERLU disahkan dengan CPG Dyslipidaemia 2017 oleh penyemak klinikal. Rawatan kolesterol di Malaysia berpandukan sasaran LDL mengikut tahap risiko kardiovaskular, bukan jumlah kolesterol semata-mata.', en: 'DRAFT: these total cholesterol ranges are general references and MUST be verified against the 2017 Dyslipidaemia CPG by a clinical reviewer. Cholesterol treatment in Malaysia is guided by LDL targets based on cardiovascular risk, not total cholesterol alone.' },
    targets: { bm: 'Sasaran LDL anda bergantung kepada tahap risiko kardiovaskular (cth. diabetes, penyakit jantung, strok sebelum ini). Doktor akan menentukan sasaran yang sesuai.', en: 'Your LDL target depends on your cardiovascular risk (e.g. diabetes, heart disease, previous stroke). Your doctor will set a suitable target.' },
    seek: { bm: ['Jika keputusan anda tinggi atau anda mempunyai faktor risiko penyakit jantung.', 'Jika ahli keluarga terdekat mengalami serangan jantung pada usia muda.'], en: ['If your results are high or you have heart disease risk factors.', 'If a close relative had a heart attack at a young age.'] },
    urgent: null,
    refs: ['cpg-lipid-2017'],
    explorer: { kind: 'single', label: { bm: 'Jumlah kolesterol', en: 'Total cholesterol' }, unit: 'mmol/L', decimals: 1, min: 2, max: 12, step: 0.1, def: 4.8, bands: [
      { lt: 5.2, level: 'ok', label: { bm: 'Diingini', en: 'Desirable' }, range: '<5.2', note: { bm: 'Teruskan pemakanan sihat. Sasaran LDL anda bergantung kepada risiko.', en: 'Keep eating healthily. Your LDL target depends on risk.' } },
      { lt: 6.2, level: 'watch', label: { bm: 'Sempadan', en: 'Borderline' }, range: '5.2–6.1', note: { bm: 'Bincang dengan doktor tentang risiko kardiovaskular anda.', en: 'Discuss your cardiovascular risk with a doctor.' } },
      { lt: Infinity, level: 'see', label: { bm: 'Tinggi', en: 'High' }, range: '≥6.2', note: { bm: 'Berjumpa doktor untuk penilaian risiko dan pelan rawatan.', en: 'See a doctor for risk assessment and a treatment plan.' } }
    ] }
  },
  {
    id: 'bmi', icon: 'scale', thresholdStatus: 'source',
    name: { bm: 'Indeks Jisim Badan (BMI)', en: 'Body Mass Index (BMI)' },
    aliases: ['bmi', 'indeks jisim badan', 'body mass index', 'berat badan', 'kalkulator bmi', 'bmi calculator', 'berat ideal'],
    short: { bm: 'Kalkulator BMI dewasa menggunakan titik potong Asia (CPG Malaysia 2023).', en: 'Adult BMI calculator using Asian cut-offs (Malaysian CPG 2023).' },
    what: { bm: 'BMI ialah berat badan (kg) dibahagi dengan tinggi (m) kuasa dua. Ia anggaran mudah sama ada berat badan sesuai dengan ketinggian. CPG Malaysia menggunakan titik potong Asia yang lebih rendah kerana risiko penyakit meningkat pada BMI yang lebih rendah dalam populasi Asia.', en: 'BMI is weight (kg) divided by height (m) squared. It is a simple estimate of whether weight suits height. The Malaysian CPG uses lower Asian cut-offs because disease risk rises at lower BMI in Asian populations.' },
    how: { bm: ['Timbang tanpa kasut dan pakaian tebal.', 'Ukur tinggi tanpa kasut, berdiri tegak.'], en: ['Weigh without shoes or heavy clothing.', 'Measure height without shoes, standing straight.'] },
    tableHead: { bm: ['Kategori (dewasa)', 'BMI (kg/m²)'], en: ['Category (adults)', 'BMI (kg/m²)'] },
    table: [
      { label: { bm: 'Kurang berat badan', en: 'Underweight' }, cells: ['< 18.5'], level: 'low' },
      { label: { bm: 'Normal', en: 'Normal' }, cells: ['18.5–22.9'], level: 'ok' },
      { label: { bm: 'Berat badan berlebihan', en: 'Overweight' }, cells: ['23.0–27.4'], level: 'watch' },
      { label: { bm: 'Obes', en: 'Obese' }, cells: ['≥ 27.5'], level: 'see' }
    ],
    tableNote: { bm: 'Sumber: CPG Management of Obesity, Edisi ke-2 (2023). Had dan pengecualian: tidak sesuai untuk kanak-kanak dan remaja bawah 18 tahun (gunakan carta pertumbuhan), ibu hamil, atlet atau individu yang sangat berotot, serta mereka yang kehilangan anggota badan. BMI tidak membezakan lemak dan otot — lilitan pinggang juga penting.', en: 'Source: CPG Management of Obesity, 2nd Edition (2023). Limits and exclusions: not suitable for children and teenagers under 18 (use growth charts), pregnant women, athletes or very muscular people, or those with limb loss. BMI does not distinguish fat from muscle — waist circumference also matters.' },
    targets: { bm: 'Berat badan sasaran ditetapkan bersama doktor atau pegawai pemakanan. Penurunan berat badan yang sederhana dan berterusan pun boleh memberi manfaat kesihatan.', en: 'Target weight is set with your doctor or nutritionist. Even modest, sustained weight loss can bring health benefits.' },
    seek: { bm: ['BMI 23 kg/m² ke atas — bincang tentang risiko dan sokongan pengurusan berat badan.', 'BMI di bawah 18.5 kg/m² atau berat badan turun tanpa sebab.'], en: ['BMI 23 kg/m² or above — discuss risks and weight management support.', 'BMI under 18.5 kg/m² or unexplained weight loss.'] },
    urgent: null,
    refs: ['cpg-obesity-2023', 'who-obesity'],
    explorer: { kind: 'bmi', bands: [
      { lt: 18.5, level: 'low', label: { bm: 'Kurang', en: 'Under' }, range: '<18.5', note: { bm: 'Berat badan kurang. Bincang dengan doktor jika berat badan turun tanpa sebab.', en: 'Underweight. Talk to a doctor if weight loss is unexplained.' } },
      { lt: 23, level: 'ok', label: { bm: 'Normal', en: 'Normal' }, range: '18.5–22.9', note: { bm: 'Teruskan pemakanan seimbang dan aktiviti fizikal.', en: 'Keep up balanced eating and physical activity.' } },
      { lt: 27.5, level: 'watch', label: { bm: 'Berlebihan', en: 'Overweight' }, range: '23.0–27.4', note: { bm: 'Risiko penyakit meningkat. Amalkan Pinggan Sihat dan kekal aktif; bincang dengan doktor.', en: 'Higher disease risk. Follow the Healthy Plate and stay active; discuss with a doctor.' } },
      { lt: Infinity, level: 'see', label: { bm: 'Obes', en: 'Obese' }, range: '≥27.5', note: { bm: 'Bincang dengan doktor tentang program pengurusan berat badan dan saringan penyakit berkaitan.', en: 'Discuss weight management programmes and related screening with a doctor.' } }
    ] }
  },
  {
    id: 'lilitan-pinggang', icon: 'ruler', thresholdStatus: 'draft',
    name: { bm: 'Lilitan Pinggang', en: 'Waist Circumference' },
    aliases: ['lilitan pinggang', 'ukuran pinggang', 'waist', 'waist circumference', 'perut buncit', 'lemak perut'],
    short: { bm: 'Ukuran lemak perut yang berkait dengan risiko diabetes dan penyakit jantung.', en: 'A measure of belly fat linked to diabetes and heart disease risk.' },
    what: { bm: 'Lemak di sekitar perut lebih berbahaya kepada kesihatan berbanding lemak di bahagian lain. Lilitan pinggang membantu menilai risiko walaupun BMI kelihatan normal.', en: 'Fat around the belly is more harmful than fat elsewhere. Waist circumference helps assess risk even when BMI looks normal.' },
    how: { bm: ['Berdiri tegak dan bernafas seperti biasa.', 'Ukur di pertengahan antara rusuk paling bawah dan bahagian atas tulang pinggul.', 'Pita ukur rata dan tidak terlalu ketat.', 'Baca ukuran selepas menghembus nafas perlahan.'], en: ['Stand straight and breathe normally.', 'Measure midway between the lowest rib and the top of the hip bone.', 'Keep the tape flat and not too tight.', 'Read after a gentle breath out.'] },
    tableHead: { bm: ['Jantina', 'Risiko meningkat (cm)'], en: ['Sex', 'Increased risk (cm)'] },
    table: [
      { label: { bm: 'Lelaki', en: 'Men' }, cells: ['≥ 90'], level: 'watch' },
      { label: { bm: 'Wanita', en: 'Women' }, cells: ['≥ 80'], level: 'watch' }
    ],
    tableNote: { bm: 'DRAF: titik potong Asia yang biasa digunakan (lelaki ≥90 cm, wanita ≥80 cm) — perlu disahkan dengan CPG Obesiti 2023 oleh penyemak klinikal.', en: 'DRAFT: commonly used Asian cut-offs (men ≥90 cm, women ≥80 cm) — must be verified against the 2023 Obesity CPG by a clinical reviewer.' },
    targets: { bm: 'Kurangkan lilitan pinggang melalui pemakanan seimbang, aktiviti fizikal dan tidur yang cukup.', en: 'Reduce waist size through balanced eating, physical activity and enough sleep.' },
    seek: { bm: ['Lilitan pinggang melebihi had — bincang dengan doktor tentang saringan diabetes, tekanan darah dan kolesterol.'], en: ['Waist above the cut-off — discuss screening for diabetes, blood pressure and cholesterol with a doctor.'] },
    urgent: null,
    refs: ['cpg-obesity-2023'],
    explorer: { kind: 'single', label: { bm: 'Lilitan pinggang', en: 'Waist circumference' }, unit: 'cm', decimals: 0, modeLabel: { bm: 'Jantina', en: 'Sex' }, modes: [
      { label: { bm: 'Lelaki', en: 'Male' }, min: 50, max: 160, step: 1, def: 85, bands: [
        { lt: 90, level: 'ok', label: { bm: 'Bawah had', en: 'Below' }, range: '<90', note: { bm: 'Teruskan gaya hidup sihat.', en: 'Keep up a healthy lifestyle.' } },
        { lt: Infinity, level: 'watch', label: { bm: 'Risiko meningkat', en: 'Increased risk' }, range: '≥90', note: { bm: 'Lemak perut berlebihan. Bincang dengan doktor tentang saringan dan pengurusan berat badan.', en: 'Excess belly fat. Discuss screening and weight management with a doctor.' } }
      ] },
      { label: { bm: 'Wanita', en: 'Female' }, min: 50, max: 160, step: 1, def: 76, bands: [
        { lt: 80, level: 'ok', label: { bm: 'Bawah had', en: 'Below' }, range: '<80', note: { bm: 'Teruskan gaya hidup sihat.', en: 'Keep up a healthy lifestyle.' } },
        { lt: Infinity, level: 'watch', label: { bm: 'Risiko meningkat', en: 'Increased risk' }, range: '≥80', note: { bm: 'Lemak perut berlebihan. Bincang dengan doktor tentang saringan dan pengurusan berat badan.', en: 'Excess belly fat. Discuss screening and weight management with a doctor.' } }
      ] }
    ] }
  },
  {
    id: 'suhu-badan', icon: 'thermo', thresholdStatus: 'draft',
    name: { bm: 'Suhu Badan', en: 'Body Temperature' },
    aliases: ['suhu badan', 'suhu', 'demam', 'temperature', 'body temperature', 'fever', 'termometer', 'panas badan'],
    short: { bm: 'Mengukur sama ada badan demam, diukur dalam °C.', en: 'Shows whether the body has a fever, measured in °C.' },
    what: { bm: 'Suhu badan normal berubah sedikit sepanjang hari dan mengikut cara pengukuran (mulut, ketiak, telinga atau dahi). Demam ialah tindak balas badan terhadap jangkitan atau penyakit lain.', en: 'Normal body temperature varies a little through the day and by method (mouth, armpit, ear or forehead). Fever is the body’s response to infection or other illness.' },
    how: { bm: ['Gunakan termometer digital mengikut arahan pengeluar.', 'Tunggu 15–30 minit selepas makan, minum atau mandi sebelum mengukur suhu mulut.', 'Catat suhu dan masa.'], en: ['Use a digital thermometer as instructed.', 'Wait 15–30 minutes after eating, drinking or bathing before an oral reading.', 'Record the temperature and time.'] },
    tableHead: { bm: ['Kategori', 'Suhu (°C)'], en: ['Category', 'Temperature (°C)'] },
    table: [
      { label: { bm: 'Terlalu rendah', en: 'Too low' }, cells: ['< 35.0'], level: 'urgent' },
      { label: { bm: 'Biasa', en: 'Usual' }, cells: ['35.0–37.4'], level: 'ok' },
      { label: { bm: 'Sedikit tinggi', en: 'Slightly raised' }, cells: ['37.5–37.9'], level: 'watch' },
      { label: { bm: 'Demam', en: 'Fever' }, cells: ['38.0–39.9'], level: 'see' },
      { label: { bm: 'Demam sangat tinggi', en: 'Very high fever' }, cells: ['≥ 40.0'], level: 'urgent' }
    ],
    tableNote: { bm: 'DRAF: julat rujukan umum yang perlu disemak secara klinikal. Ambang sebenar boleh berbeza mengikut kaedah pengukuran dan umur.', en: 'DRAFT: general reference ranges that need clinical review. Actual thresholds vary by measuring method and age.' },
    targets: { bm: 'Tiada "sasaran" suhu. Yang penting ialah keadaan keseluruhan pesakit — minum, kencing, tahap kesedaran dan pernafasan.', en: 'There is no temperature "target". What matters is the person’s overall state — drinking, passing urine, alertness and breathing.' },
    seek: { bm: ['Bayi bawah 3 bulan yang demam (38°C atau lebih) — berjumpa doktor SEGERA.', 'Demam lebih daripada 2–3 hari, atau demam di kawasan wabak denggi.', 'Demam bersama ruam, sakit kepala teruk atau leher kaku.'], en: ['Babies under 3 months with fever (38°C or above) — see a doctor IMMEDIATELY.', 'Fever for more than 2–3 days, or fever in a dengue outbreak area.', 'Fever with rash, severe headache or stiff neck.'] },
    urgent: { bm: 'Demam bersama sawan, sangat mengantuk, keliru, sesak nafas, atau tanda bahaya denggi.', en: 'Fever with seizures, extreme drowsiness, confusion, breathlessness, or dengue warning signs.' },
    refs: ['kkm'],
    explorer: { kind: 'single', label: { bm: 'Suhu badan', en: 'Body temperature' }, unit: '°C', decimals: 1, min: 33, max: 42, step: 0.1, def: 36.8, bands: [
      { lt: 35, level: 'urgent', label: { bm: 'Rendah', en: 'Low' }, range: '<35', note: { bm: 'Suhu terlalu rendah boleh berbahaya, terutamanya bagi warga emas dan bayi.', en: 'Very low temperature can be dangerous, especially for older people and babies.' } },
      { lt: 37.5, level: 'ok', label: { bm: 'Biasa', en: 'Usual' }, range: '35–37.4', note: { bm: 'Dalam julat biasa.', en: 'Within the usual range.' } },
      { lt: 38, level: 'watch', label: { bm: 'Sedikit', en: 'Raised' }, range: '37.5–37.9', note: { bm: 'Sedikit tinggi. Rehat, minum air dan pantau.', en: 'Slightly raised. Rest, drink fluids and monitor.' } },
      { lt: 40, level: 'see', label: { bm: 'Demam', en: 'Fever' }, range: '38–39.9', note: { bm: 'Demam. Minum air secukupnya dan dapatkan nasihat jika berpanjangan atau ada tanda bahaya. Bayi bawah 3 bulan perlu dibawa ke doktor segera.', en: 'Fever. Drink enough fluids and seek advice if prolonged or if danger signs appear. Babies under 3 months need a doctor immediately.' } },
      { lt: Infinity, level: 'urgent', label: { bm: 'Sangat tinggi', en: 'Very high' }, range: '≥40', note: { bm: 'Demam sangat tinggi.', en: 'Very high fever.' } }
    ] }
  },
  {
    id: 'kadar-nadi', icon: 'heart', thresholdStatus: 'draft',
    name: { bm: 'Kadar Nadi', en: 'Pulse Rate' },
    aliases: ['nadi', 'kadar nadi', 'pulse', 'pulse rate', 'degupan jantung', 'heart rate', 'berdebar'],
    short: { bm: 'Bilangan degupan jantung seminit ketika berehat.', en: 'Number of heartbeats per minute at rest.' },
    what: { bm: 'Kadar nadi ialah bilangan degupan jantung dalam seminit. Nadi berehat bagi kebanyakan orang dewasa biasanya antara 60 hingga 100 seminit. Orang yang sangat cergas atau mengambil ubat tertentu mungkin mempunyai nadi lebih perlahan.', en: 'Pulse rate is the number of heartbeats per minute. For most adults, the resting pulse is usually 60 to 100 per minute. Very fit people or those on certain medicines may have a slower pulse.' },
    how: { bm: ['Berehat duduk 5 minit.', 'Letakkan dua jari pada pergelangan tangan di bawah ibu jari.', 'Kira degupan selama 30 saat dan darab dua (atau kira 60 saat jika tidak sekata).'], en: ['Rest seated for 5 minutes.', 'Place two fingers on the wrist below the thumb.', 'Count beats for 30 seconds and multiply by two (or count 60 seconds if irregular).'] },
    tableHead: { bm: ['Kategori (dewasa berehat)', 'Degupan seminit'], en: ['Category (adult at rest)', 'Beats per minute'] },
    table: [
      { label: { bm: 'Perlahan', en: 'Slow' }, cells: ['< 60'], level: 'watch' },
      { label: { bm: 'Biasa', en: 'Usual' }, cells: ['60–100'], level: 'ok' },
      { label: { bm: 'Laju', en: 'Fast' }, cells: ['101–120'], level: 'watch' },
      { label: { bm: 'Sangat laju', en: 'Very fast' }, cells: ['> 120'], level: 'see' }
    ],
    tableNote: { bm: 'DRAF: julat umum untuk orang dewasa yang berehat; perlu semakan klinikal. Julat kanak-kanak berbeza mengikut umur.', en: 'DRAFT: general ranges for resting adults; need clinical review. Children’s ranges differ by age.' },
    targets: { bm: 'Doktor anda boleh memberi panduan jika anda mempunyai penyakit jantung atau mengambil ubat yang mempengaruhi nadi.', en: 'Your doctor can guide you if you have heart disease or take medicines that affect the pulse.' },
    seek: { bm: ['Nadi tidak sekata, atau sentiasa sangat perlahan atau sangat laju ketika berehat.', 'Berdebar-debar yang kerap.'], en: ['An irregular pulse, or one that is often very slow or very fast at rest.', 'Frequent palpitations.'] },
    urgent: { bm: 'Nadi sangat laju atau sangat perlahan bersama sakit dada, sesak nafas, pening atau pengsan.', en: 'A very fast or very slow pulse with chest pain, breathlessness, dizziness or fainting.' },
    refs: ['kkm'],
    explorer: { kind: 'single', label: { bm: 'Kadar nadi', en: 'Pulse rate' }, unit: '/min', decimals: 0, min: 30, max: 200, step: 1, def: 76, bands: [
      { lt: 60, level: 'watch', label: { bm: 'Perlahan', en: 'Slow' }, range: '<60', note: { bm: 'Mungkin normal bagi orang yang cergas atau mengambil ubat tertentu. Jika pening atau pengsan, berjumpa doktor.', en: 'May be normal for fit people or on certain medicines. See a doctor if dizzy or faint.' } },
      { lt: 101, level: 'ok', label: { bm: 'Biasa', en: 'Usual' }, range: '60–100', note: { bm: 'Dalam julat biasa untuk orang dewasa yang berehat.', en: 'Within the usual range for a resting adult.' } },
      { lt: 121, level: 'watch', label: { bm: 'Laju', en: 'Fast' }, range: '101–120', note: { bm: 'Boleh disebabkan demam, kebimbangan, kafein atau aktiviti. Periksa semula selepas berehat.', en: 'May be due to fever, anxiety, caffeine or activity. Recheck after resting.' } },
      { lt: Infinity, level: 'see', label: { bm: 'Sangat laju', en: 'Very fast' }, range: '>120', note: { bm: 'Jika berlaku ketika berehat, dapatkan penilaian. Jika bersama sakit dada, sesak nafas atau pening, maklumkan petugas kesihatan segera.', en: 'If at rest, get it assessed. With chest pain, breathlessness or dizziness, tell a health worker immediately.' } }
    ] }
  },
  {
    id: 'oksigen', icon: 'lungs', thresholdStatus: 'draft',
    name: { bm: 'Tepu Oksigen (SpO₂)', en: 'Oxygen Saturation (SpO₂)' },
    aliases: ['oksigen', 'spo2', 'oxygen', 'oxygen saturation', 'oksimeter', 'pulse oximeter', 'tepu oksigen', 'paras oksigen'],
    short: { bm: 'Peratus oksigen dalam darah, diukur dengan oksimeter jari.', en: 'The percentage of oxygen in the blood, measured with a finger oximeter.' },
    what: { bm: 'SpO₂ menunjukkan berapa banyak oksigen dibawa oleh darah. Bagi kebanyakan orang sihat, bacaan biasanya 95% hingga 100%. Pesakit penyakit paru-paru kronik mungkin mempunyai sasaran yang berbeza seperti ditetapkan oleh doktor.', en: 'SpO₂ shows how much oxygen the blood carries. For most healthy people it is usually 95% to 100%. People with chronic lung disease may have a different target set by their doctor.' },
    how: { bm: ['Panaskan tangan jika sejuk.', 'Tanggalkan pewarna kuku atau kuku palsu.', 'Duduk diam dan tunggu sehingga bacaan stabil (kira-kira 30 saat).', 'Bacaan mungkin kurang tepat pada sesetengah warna kulit atau jika peredaran darah lemah.'], en: ['Warm your hands if cold.', 'Remove nail polish or false nails.', 'Stay still until the reading is steady (about 30 seconds).', 'Readings may be less accurate on some skin tones or with poor circulation.'] },
    tableHead: { bm: ['Kategori', 'SpO₂ (%)'], en: ['Category', 'SpO₂ (%)'] },
    table: [
      { label: { bm: 'Biasa', en: 'Usual' }, cells: ['95–100'], level: 'ok' },
      { label: { bm: 'Rendah — perlu penilaian', en: 'Low — needs assessment' }, cells: ['90–94'], level: 'see' },
      { label: { bm: 'Sangat rendah', en: 'Very low' }, cells: ['< 90'], level: 'urgent' }
    ],
    tableNote: { bm: 'DRAF: julat umum yang perlu semakan klinikal. Pertimbangkan sentiasa simptom pesakit, bukan nombor sahaja.', en: 'DRAFT: general ranges that need clinical review. Always consider symptoms, not just the number.' },
    targets: { bm: 'Pesakit COPD atau penyakit paru-paru kronik mungkin mempunyai sasaran lebih rendah yang ditetapkan oleh doktor.', en: 'People with COPD or chronic lung disease may have a lower target set by their doctor.' },
    seek: { bm: ['Bacaan 94% atau kurang, terutamanya jika anda sesak nafas.'], en: ['A reading of 94% or below, especially if you are breathless.'] },
    urgent: { bm: 'Bacaan di bawah 90%, atau sesak nafas teruk, bibir kebiruan atau keliru.', en: 'A reading below 90%, or severe breathlessness, bluish lips or confusion.' },
    refs: ['kkm'],
    explorer: { kind: 'single', label: { bm: 'Bacaan SpO₂', en: 'SpO₂ reading' }, unit: '%', decimals: 0, min: 70, max: 100, step: 1, def: 97, bands: [
      { lt: 90, level: 'urgent', label: { bm: 'Sangat rendah', en: 'Very low' }, range: '<90', note: { bm: 'Paras oksigen sangat rendah.', en: 'Very low oxygen level.' } },
      { lt: 95, level: 'see', label: { bm: 'Rendah', en: 'Low' }, range: '90–94', note: { bm: 'Perlu penilaian klinikal, terutamanya jika sesak nafas.', en: 'Needs clinical assessment, especially if breathless.' } },
      { lt: Infinity, level: 'ok', label: { bm: 'Biasa', en: 'Usual' }, range: '95–100', note: { bm: 'Dalam julat biasa bagi kebanyakan orang sihat.', en: 'Within the usual range for most healthy people.' } }
    ] }
  }
];
