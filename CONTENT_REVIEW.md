# Semakan Kandungan Klinikal — Saya Sihat

**Status keseluruhan:** DRAF — menunggu semakan klinikal
**Disediakan:** 2 Disember 2026 · Reka bentuk oleh Dr Syaiful Aris (PKD Segamat)

Dokumen ini ialah senarai semak untuk pegawai perubatan / Pakar Perubatan Kesihatan Awam / Pakar Perubatan Keluarga / Pegawai Farmasi / Pegawai Pemakanan yang dilantik untuk mengesahkan kandungan sebelum perintis.

> **Penting:** Tiada kandungan dalam aplikasi ini telah disemak secara klinikal. Tarikh semakan dalam aplikasi dibiarkan kosong ("Belum disemak secara klinikal") sehingga semakan sebenar direkodkan.

---

## 1. Proses semakan yang dicadangkan

1. Penyemak membaca setiap topik dalam aplikasi (atau terus dalam fail `data/*.js`).
2. Tandakan pembetulan terus dalam fail, atau dalam salinan dokumen ini.
3. Bagi setiap item yang lulus, tambah dalam fail data:
   ```js
   reviewedDate: 'YYYY-MM-DD',
   reviewedBy: 'Nama, Jawatan'
   ```
4. Kemas kini jadual di bawah (☐ → ☑) dan tandatangani bahagian 8.
5. Naikkan `CACHE_VERSION` dalam `sw.js` dan terbitkan semula.

### Kriteria semakan bagi setiap topik
- [ ] Fakta tepat dan selaras dengan CPG Malaysia / KKM terkini
- [ ] Bahasa mudah difahami (sasaran: tahap literasi kesihatan rendah, warga emas)
- [ ] Tiada nasihat yang boleh dianggap diagnosis, preskripsi atau dos peribadi
- [ ] Tiada jaminan palsu ("false reassurance") atau nasihat menangguhkan rawatan
- [ ] **Tanda bahaya** lengkap untuk konteks pendidikan, dan versi BM = EN
- [ ] Rujukan wujud, betul dan terkini
- [ ] Kuiz: jawapan betul dan penerangan tepat

---

## 2. Perkara keutamaan tinggi untuk disahkan

| # | Perkara | Lokasi | Catatan penyedia |
|---|---|---|---|
| 1 | Klasifikasi tekanan darah (Optimum <120/<80 … Peringkat 3 ≥180/≥110) | `data/readings.js` → `tekanan-darah` | Dirujuk silang dengan CPG Hipertensi Ed. 5 (2018). Sahkan dengan dokumen asal. |
| 2 | Ambang diabetes: puasa ≥7.0, rawak ≥11.1 mmol/L; HbA1c ≥6.3% | `readings.js` → `gula-darah`, `hba1c` | Dirujuk silang dengan CPG T2DM Ed. 6 (2020). |
| 3 | Glukosa puasa terjejas 6.1–6.9; pra-diabetes HbA1c 5.7–6.2%; hipoglisemia <3.9 | `readings.js` | **DRAF** — belum disahkan dengan CPG. |
| 4 | BMI Asia: <18.5 / 18.5–22.9 / 23.0–27.4 / ≥27.5 | `readings.js` → `bmi` | Dirujuk silang dengan CPG Obesiti Ed. 2 (2023). |
| 5 | Lilitan pinggang lelaki ≥90 cm, wanita ≥80 cm | `readings.js` → `lilitan-pinggang` | **DRAF** — sumber sekunder; sahkan dengan CPG Obesiti 2023. |
| 6 | Jumlah kolesterol <5.2 / 5.2–6.1 / ≥6.2 mmol/L | `readings.js` → `kolesterol` | **DRAF** — sahkan dengan CPG Dislipidemia 2017. Pertimbangkan sama ada wajar dipaparkan. |
| 7 | Suhu, nadi, SpO₂ (julat umum) | `readings.js` | **DRAF** — tentukan julat yang dipersetujui klinik. |
| 8 | Arahan kecemasan (strok, sawan, anafilaksis, gula rendah, dll.) | `data/emergency.js` | Sahkan selaras dengan latihan BLS/pertolongan cemas KKM. |
| 9 | Talian HEAL 15555 (8 pagi–12 tengah malam) & Befrienders KL 03-7627 2929 (24 jam) | `emergency.js`, `i18n.js` | Disahkan daripada laporan media & laman rasmi Dis 2026; waktu operasi Talian HEAL mungkin dilanjutkan — semak semula secara berkala. |
| 10 | Pendidikan ubat (terutamanya penyimpanan insulin, paracetamol, ACEi/ARB semasa hamil) | `data/medications.js` | Perlu semakan Pegawai Farmasi. |
| 11 | Peraturan 60/60 fon telinga; petua "menjerit sejauh sedepa" | `diseases.js` → `hilang-pendengaran`, `bising-tempat-kerja` | Panduan umum — sahkan dengan JKKP/WHO. |
| 12 | Tahap perkembangan anak (anggaran umur) | `diseases.js` → `tahap-perkembangan` | Sahkan dengan Buku Rekod Kesihatan Kanak-kanak KKM. |
| 13 | Langkah mencuci tangan (9 langkah) | `questions.js` → `handwash` | Sahkan dengan bahan KKM/WHO yang digunakan di klinik. |
| 14 | Pinggan Sihat Malaysia (½ sayur & buah, ¼ karbohidrat termasuk ubi, ¼ protein) | `questions.js` → `plateFoods` | Dirujuk silang dengan bahan KKM; sahkan klasifikasi setiap makanan. |
| 15 | Senarai 11 Klinik Kesihatan, alamat & nombor telefon | `data/config.js` → `clinics` | Daripada laman web PKD Segamat (Dis 2026). Sahkan nombor terkini; KK Pemanis tiada nombor tetap. |
| 16 | Teks skrin mula & notis privasi (nama hanya dalam telefon) | `js/app.js` → `R.start`, halaman Tentang | Semak oleh pegawai perlindungan data / unit undang-undang jika perlu. |
| 17 | Fakta Aedes dalam permainan: ~2 cm air jernih mencukupi; telur tahan hingga 8 bulan kering; telur → dewasa 7–10 hari; 10 minit seminggu; hanya betina menggigit; aktif siang | `js/game-aedes.js` → `STAGES`, `AEDES_FACTS` | Dirujuk silang dengan kenyataan KKM (Berita RTM, `rtm-10minit`) dan CDC (`cdc-aedes`). |
| 18 | Objek tempat pembiakan peringkat 2–3 (lubang pokok, tunggul buluh, terpal, paip, lantai konkrit) dan cara musnahkan | `js/game-aedes.js` → `SPOTS2`, `SPOTS3` | Amalan umum kawalan vektor — sahkan dengan Unit Kawalan Vektor PKD. |
| 19 | Serangga bukan sasaran: Culex (perang, aktif malam), lebah, rama-rama, pepatung (memakan nyamuk) | `js/game-aedes.js` → `BUGS` | Pengetahuan entomologi umum — sahkan dengan Unit Entomologi. |
| 20 | Aktiviti kesejahteraan & 12 kenyataan kuiz minda; mesej sokongan (Talian HEAL 15555) di akhir permainan | `data/garden.js`, `js/game-taman.js` | **Wajib** disemak oleh Pegawai Psikologi / Pakar Psikiatri. Aktiviti ialah amalan umum, bukan terapi; arahan keselamatan (berhenti jika pening/sakit) disertakan. |

---

## 3. Topik kesihatan (56)

| # | ID | Topik | Kategori | Rujukan | Disemak oleh | Tarikh | Status |
|---|---|---|---|---|---|---|---|
| 1 | `diabetes` | Kencing Manis (Diabetes) | Penyakit Tidak Berjangkit | cpg-t2dm-2020, who-diabetes, infosihat |  |  | ☐ Draf |
| 2 | `darah-tinggi` | Darah Tinggi (Hipertensi) | Penyakit Tidak Berjangkit | cpg-htn-2018, who-htn, infosihat |  |  | ☐ Draf |
| 3 | `kolesterol-tinggi` | Kolesterol Tinggi (Hiperkolesterolemia) | Penyakit Tidak Berjangkit | cpg-lipid-2017, who-cvd, infosihat |  |  | ☐ Draf |
| 4 | `obesiti` | Obesiti (Berat Badan Berlebihan) | Penyakit Tidak Berjangkit | cpg-obesity-2023, who-obesity, pinggan-sihat |  |  | ☐ Draf |
| 5 | `penyakit-buah-pinggang` | Penyakit Buah Pinggang Kronik | Penyakit Tidak Berjangkit | kkm, infosihat, cpg-t2dm-2020 |  |  | ☐ Draf |
| 6 | `penyakit-jantung` | Penyakit Jantung Koronari | Penyakit Tidak Berjangkit | who-cvd, kkm, cpg-lipid-2017 |  |  | ☐ Draf |
| 7 | `strok` | Strok (Angin Ahmar) | Penyakit Tidak Berjangkit | who-cvd, cpg-htn-2018, kkm |  |  | ☐ Draf |
| 8 | `asma` | Asma (Lelah) | Penyakit Tidak Berjangkit | who-asthma, kkm |  |  | ☐ Draf |
| 9 | `copd` | Penyakit Paru-paru Obstruktif Kronik (COPD) | Penyakit Tidak Berjangkit | who-copd, who-tobacco |  |  | ☐ Draf |
| 10 | `gout` | Gout (Asid Urik Tinggi) | Penyakit Tidak Berjangkit | kkm, infosihat |  |  | ☐ Draf |
| 11 | `kanser` | Kanser yang Biasa | Penyakit Tidak Berjangkit | who-cancer, kkm, infosihat |  |  | ☐ Draf |
| 12 | `denggi` | Demam Denggi | Penyakit Berjangkit | who-dengue, kkm, infosihat |  |  | ☐ Draf |
| 13 | `tibi` | Batuk Kering (Tuberkulosis / TB) | Penyakit Berjangkit | who-tb, kkm, infosihat |  |  | ☐ Draf |
| 14 | `influenza` | Influenza (Selesema) | Penyakit Berjangkit | who-flu, kkm |  |  | ☐ Draf |
| 15 | `covid-19` | COVID-19 | Penyakit Berjangkit | who-covid, kkm |  |  | ☐ Draf |
| 16 | `hfmd` | Penyakit Tangan, Kaki dan Mulut (HFMD) | Penyakit Berjangkit | kkm, infosihat |  |  | ☐ Draf |
| 17 | `keracunan-makanan` | Keracunan Makanan | Penyakit Berjangkit | who-food, kkm |  |  | ☐ Draf |
| 18 | `leptospirosis` | Leptospirosis (Penyakit Kencing Tikus) | Penyakit Berjangkit | kkm, infosihat |  |  | ☐ Draf |
| 19 | `rabies` | Rabies (Penyakit Anjing Gila) | Penyakit Berjangkit | who-rabies, kkm |  |  | ☐ Draf |
| 20 | `hepatitis-b-c` | Hepatitis B dan C | Penyakit Berjangkit | who-hepb, who-hepc, kkm |  |  | ☐ Draf |
| 21 | `hiv` | HIV dan AIDS | Penyakit Berjangkit | who-hiv, kkm |  |  | ☐ Draf |
| 22 | `kudis-buta` | Kudis Buta (Skabies) | Penyakit Berjangkit | who-scabies, kkm |  |  | ☐ Draf |
| 23 | `campak` | Campak (Measles) | Penyakit Berjangkit | who-measles, mygov-kanak |  |  | ☐ Draf |
| 24 | `batuk-kokol` | Batuk Kokol (Pertusis) | Penyakit Berjangkit | mygov-ibu, kkm |  |  | ☐ Draf |
| 25 | `pemeriksaan-antenatal` | Pemeriksaan Antenatal (Ibu Hamil) | Kesihatan Ibu dan Anak | mygov-ibu, kkm |  |  | ☐ Draf |
| 26 | `diabetes-kehamilan` | Diabetes Semasa Hamil (GDM) | Kesihatan Ibu dan Anak | mygov-ibu, cpg-t2dm-2020 |  |  | ☐ Draf |
| 27 | `darah-tinggi-kehamilan` | Darah Tinggi Semasa Hamil (Pre-eklampsia) | Kesihatan Ibu dan Anak | mygov-ibu, cpg-htn-2018 |  |  | ☐ Draf |
| 28 | `penyusuan-susu-ibu` | Penyusuan Susu Ibu | Kesihatan Ibu dan Anak | who-iycf, mygov-ibu |  |  | ☐ Draf |
| 29 | `imunisasi-kanak-kanak` | Imunisasi Kanak-kanak | Kesihatan Ibu dan Anak | mygov-kanak, kkm |  |  | ☐ Draf |
| 30 | `pemakanan-kanak-kanak` | Pemakanan Kanak-kanak | Kesihatan Ibu dan Anak | who-iycf, mygov-kanak |  |  | ☐ Draf |
| 31 | `tahap-perkembangan` | Tahap Perkembangan Anak | Kesihatan Ibu dan Anak | mygov-kanak, kkm |  |  | ☐ Draf |
| 32 | `perancang-keluarga` | Perancang Keluarga | Kesihatan Ibu dan Anak | mygov-ibu, kkm |  |  | ☐ Draf |
| 33 | `kemurungan` | Kemurungan (Depresi) | Kesihatan Mental | who-depression, talian-heal, befrienders |  |  | ☐ Draf |
| 34 | `kebimbangan` | Kebimbangan (Anzieti) | Kesihatan Mental | who-anxiety, talian-heal |  |  | ☐ Draf |
| 35 | `stres` | Stres | Kesihatan Mental | who-mental, talian-heal |  |  | ☐ Draf |
| 36 | `masalah-tidur` | Masalah Tidur | Kesihatan Mental | who-mental, kkm |  |  | ☐ Draf |
| 37 | `burnout` | Burnout (Lesu Kerja) | Kesihatan Mental | who-mental, talian-heal |  |  | ☐ Draf |
| 38 | `sokongan-kesihatan-mental` | Sokongan Kesihatan Mental yang Ada | Kesihatan Mental | talian-heal, befrienders, who-mental |  |  | ☐ Draf |
| 39 | `pencegahan-jatuh` | Pencegahan Jatuh | Kesihatan Warga Emas | who-falls, who-ageing |  |  | ☐ Draf |
| 40 | `demensia` | Demensia (Nyanyuk) | Kesihatan Warga Emas | who-dementia, who-ageing |  |  | ☐ Draf |
| 41 | `osteoporosis` | Osteoporosis (Tulang Rapuh) | Kesihatan Warga Emas | who-ageing, kkm |  |  | ☐ Draf |
| 42 | `kerapuhan` | Kerapuhan Warga Emas (Frailty) | Kesihatan Warga Emas | who-ageing |  |  | ☐ Draf |
| 43 | `kepatuhan-ubat` | Kepatuhan Mengambil Ubat | Kesihatan Warga Emas | kkm, infosihat |  |  | ☐ Draf |
| 44 | `penuaan-sihat` | Penuaan Sihat | Kesihatan Warga Emas | who-ageing, kkm |  |  | ☐ Draf |
| 45 | `gigi-berlubang` | Gigi Berlubang (Karies) | Kesihatan Mulut dan Pergigian | who-oral, mygov-gigi |  |  | ☐ Draf |
| 46 | `penyakit-gusi` | Penyakit Gusi | Kesihatan Mulut dan Pergigian | who-oral, mygov-gigi |  |  | ☐ Draf |
| 47 | `memberus-gigi` | Cara Memberus Gigi yang Betul | Kesihatan Mulut dan Pergigian | who-oral, mygov-gigi |  |  | ☐ Draf |
| 48 | `kanser-mulut` | Kesedaran Kanser Mulut | Kesihatan Mulut dan Pergigian | who-oral, mygov-gigi |  |  | ☐ Draf |
| 49 | `penyakit-haba` | Penyakit Berkaitan Haba | Kesihatan Persekitaran dan Pekerjaan | who-heat, kkm |  |  | ☐ Draf |
| 50 | `bising-tempat-kerja` | Pendedahan Bising di Tempat Kerja | Kesihatan Persekitaran dan Pekerjaan | dosh, who-hearing |  |  | ☐ Draf |
| 51 | `hilang-pendengaran` | Pencegahan Hilang Pendengaran | Kesihatan Persekitaran dan Pekerjaan | who-hearing |  |  | ☐ Draf |
| 52 | `pendedahan-kimia` | Pencegahan Pendedahan Bahan Kimia | Kesihatan Persekitaran dan Pekerjaan | dosh, kkm |  |  | ☐ Draf |
| 53 | `ergonomik` | Ergonomik (Postur dan Cara Kerja) | Kesihatan Persekitaran dan Pekerjaan | dosh |  |  | ☐ Draf |
| 54 | `kebersihan-diri` | Kebersihan Diri | Kesihatan Persekitaran dan Pekerjaan | who-hand, kkm |  |  | ☐ Draf |
| 55 | `air-minuman-selamat` | Air Minuman Selamat | Kesihatan Persekitaran dan Pekerjaan | who-water, kkm |  |  | ☐ Draf |
| 56 | `kebersihan-makanan` | Kebersihan dan Keselamatan Makanan | Kesihatan Persekitaran dan Pekerjaan | who-food, kkm |  |  | ☐ Draf |

---

## 4. Pendidikan ubat (8)

| ID | Ubat | Rujukan | Disemak oleh (Pegawai Farmasi) | Tarikh | Status |
|---|---|---|---|---|---|
| `paracetamol` | Paracetamol | kkm, infosihat |  |  | ☐ Draf |
| `metformin` | Metformin | cpg-t2dm-2020, who-diabetes |  |  | ☐ Draf |
| `amlodipine` | Amlodipine | cpg-htn-2018 |  |  | ☐ Draf |
| `ubat-darah-tinggi` | Ubat Darah Tinggi Lain | cpg-htn-2018, who-htn |  |  | ☐ Draf |
| `statin` | Statin (Ubat Kolesterol) | cpg-lipid-2017 |  |  | ☐ Draf |
| `insulin` | Insulin | cpg-t2dm-2020, who-diabetes |  |  | ☐ Draf |
| `inhaler` | Inhaler (Pam Asma) | who-asthma, who-copd |  |  | ☐ Draf |
| `antibiotik` | Antibiotik | who-amr, kkm |  |  | ☐ Draf |

Bahagian umum (`medGeneral`): Rintangan Antimikrob · Penggunaan ubat selamat · Penyimpanan & pelupusan — ☐ Draf

---

## 5. Bacaan kesihatan (9)

| ID | Bacaan | Status ambang | Rujukan | Disemak oleh | Status |
|---|---|---|---|---|---|
| `tekanan-darah` | Tekanan Darah | Dirujuk silang dengan CPG | cpg-htn-2018, who-htn |  | ☐ Draf |
| `gula-darah` | Gula Dalam Darah (Glukosa) | **DRAF — perlu disahkan** | cpg-t2dm-2020, who-diabetes |  | ☐ Draf |
| `hba1c` | HbA1c (Purata Gula 3 Bulan) | **DRAF — perlu disahkan** | cpg-t2dm-2020 |  | ☐ Draf |
| `kolesterol` | Kolesterol | **DRAF — perlu disahkan** | cpg-lipid-2017 |  | ☐ Draf |
| `bmi` | Indeks Jisim Badan (BMI) | Dirujuk silang dengan CPG | cpg-obesity-2023, who-obesity |  | ☐ Draf |
| `lilitan-pinggang` | Lilitan Pinggang | **DRAF — perlu disahkan** | cpg-obesity-2023 |  | ☐ Draf |
| `suhu-badan` | Suhu Badan | **DRAF — perlu disahkan** | kkm |  | ☐ Draf |
| `kadar-nadi` | Kadar Nadi | **DRAF — perlu disahkan** | kkm |  | ☐ Draf |
| `oksigen` | Tepu Oksigen (SpO₂) | **DRAF — perlu disahkan** | kkm |  | ☐ Draf |

---

## 5b. Kalkulator Kesihatan (8) — `js/kalkulator.js`

| ID | Kalkulator | Asas / ambang | Perlu disemak khususnya | Disemak oleh | Status |
|---|---|---|---|---|---|
| `bmi` | BMI dewasa | CPG Obesiti 2023: <18.5 / 18.5–22.9 / 23.0–27.4 / ≥27.5; pinggang ≥90 cm (L), ≥80 cm (P) | Teks nasihat setiap kategori |  | ☐ Draf |
| `hamil` | Minggu kehamilan | Peraturan Naegele (HPHT + 280 hari, laras kitaran); trimester 0–13+6 / 14–27+6 / ≥28 minggu; daftar <12 minggu (MyGOV) | Senarai tanda bahaya; nasihat ≥41 minggu |  | ☐ Draf |
| `tekanan-darah` | Bacaan tekanan darah | CPG Hipertensi 2018 (jadual yang sama dengan Bacaan Kesihatan); bacaan rumah ≥135/85 | Ambang “rendah” (<90/60) |  | ☐ Draf |
| `gula` | Bacaan glukometer | CPG T2DM 2020: puasa <6.1 / 6.1–6.9 / ≥7.0; 2 jam <7.8 / 7.8–11.0 / ≥11.1; rawak ≥11.1; sasaran DM 4.4–7.0 (puasa) & 4.4–8.5 (selepas makan) | **DRAF:** langkah rawatan gula rendah (3 sudu teh gula / ½ gelas air manis, semak semula 15 minit); ambang “sangat tinggi” ≥16.7 mmol/L |  | ☐ Draf |
| `egfr` | eGFR | CKD-EPI 2021 tanpa kaum (NKF); kreatinin µmol/L ÷ 88.4; kategori GFR KDIGO G1–G5 | Teks nasihat setiap kategori |  | ☐ Draf |
| `dass` | Saringan DASS-21 | Item BM Musa et al. 2007 (verbatim); skor ×2; titik potong Lovibond 1995 | Ambang paparan kad sokongan (D ≥ teruk, A/S sangat teruk, atau item 21 ≥2); laluan rujukan klinik |  | ☐ Draf |
| `lemak` | Lemak badan | Formula US Navy (cm) | **DRAF:** kategori ACE bukan panduan Malaysia |  | ☐ Draf |
| `inhaler` | Cara guna MDI | HealthHub / CGH Singapura: goncang 3–5 s, sembur 2 kali jika baru/lama tidak digunakan, tahan nafas ~10 s, tunggu ~1 minit antara sedutan | Langkah spacer; video sumber Singapura — pertimbangkan video KKM jika ada |  | ☐ Draf |

---

## 6. Kandungan lain

| Kandungan | Fail | Jumlah | Disemak oleh | Status |
|---|---|---|---|---|
| Tanda bahaya & kecemasan (dwibahasa) | `data/emergency.js` | 10 | | ☐ Draf |
| Talian bantuan | `data/emergency.js` | 3 | | ☐ Draf |
| Perkhidmatan klinik + Persediaan | `data/services.js` | 14 + 6 | | ☐ Draf |
| Tip kesihatan harian (dwibahasa) | `data/health-tips.js` | 110 | | ☐ Draf |
| Soalan kuiz (Kuiz 60 Saat & Roda) | `data/questions.js` | 96 | | ☐ Draf |
| Soalan kuiz dalam topik | `data/diseases.js` | 112 | | ☐ Draf |
| Mitos atau Fakta | `data/questions.js` | 42 | | ☐ Draf |
| Detektif Kesihatan (senario) | `data/questions.js` | 14 | | ☐ Draf |
| Padankan Penyakit | `data/questions.js` | 15 pasangan | | ☐ Draf |
| Pilih Makanan Sihat | `data/questions.js` | 14 | | ☐ Draf |
| Kenali Tanda Strok (F.A.S.T.) | `data/questions.js` | 4 kad + 7 soalan | | ☐ Draf |
| Pemburu Aedes — 3 pemandangan (25 objek), 4 fakta peringkat, 4 fakta Tepuk Aedes, maklumat 4 serangga lain | `js/game-aedes.js` | — | | ☐ Draf |
| Taman Minda Hijau — 5 aktiviti (pernafasan 4–6 saat × 3, syukur, regangan 4 langkah, hubungi seseorang), 12 kuiz minda, 3 pokok | `data/garden.js` | — | | ☐ Draf |
| Permainan Unit NCD PKD Segamat — 8 pautan luar (kandungan milik Unit NCD; tidak disalin) | `data/ncd-games.js` | 8 | Unit NCD PKD Segamat | ☐ Sahkan pautan & keterangan |
| Pemburu Aedes (10 objek) | `js/games.js` → `SPOTS` | 10 | | ☐ Draf |
| Penafian & mesej keselamatan | `js/i18n.js` → `SAFETY` | — | | ☐ Draf |
| Notis privasi statistik tanpa nama (skrin mula, Tetapan, Tentang) | `js/app.js` | 3 | Pegawai perlindungan data / PKD | ☐ Sahkan kepatuhan PDPA 2010 & dasar data KKM |
| Kumpulan umur skrin mula | `data/config.js` → `ageGroups` | 9 | | ☐ Draf |
| Pengumuman klinik (dimasukkan oleh pendaftar melalui Portal Pendaftar) | Firestore `announcements` | — | Ketua klinik / PKD | ☐ Tetapkan siapa meluluskan pengumuman |

---

## 7. Rujukan (52)

Lajur "Pengesahan URL" hanya bermaksud alamat web dilihat wujud semasa pembangunan — **bukan** semakan isi kandungan. 19 disahkan, 33 perlu disahkan.

| ID | Tajuk | Pengesahan URL | URL |
|---|---|---|---|
| `kkm` | Portal Rasmi Kementerian Kesihatan Malaysia | ✅ Dilihat wujud (Dis 2026) | https://www.moh.gov.my |
| `infosihat` | InfoSihat — Bahagian Pendidikan Kesihatan KKM | ✅ Dilihat wujud (Dis 2026) | https://infosihat.moh.gov.my |
| `cdc-aedes` | Kitaran Hidup Nyamuk Aedes (CDC) | ✅ Dilihat wujud (Dis 2026) | https://www.cdc.gov/mosquitoes/about/life-cycles/aedes.html |
| `rtm-10minit` | Luang 10 minit seminggu periksa kawasan rumah cegah denggi (kenyataan KKM, Berita RTM) | ✅ Dilihat wujud (Dis 2026) | https://berita.rtm.gov.my/nasional/senarai-berita-nasional/senarai-artikel/luang-10-minit-seminggu-periksa-kawasan-rumah-cegah-denggi/ |
| `myhealth` | Portal MyHEALTH KKM | ⚠️ Perlu disahkan | https://www.myhealth.gov.my |
| `kkm-cpg` | Senarai Panduan Amalan Klinikal (CPG) KKM | ✅ Dilihat wujud (Dis 2026) | https://www.moh.gov.my/penerbitan-dan-laporan/dasar-akta-polisi-garis-panduan/penerbitan-klinikal/senarai-penerbitan-klinikal/panduan-amalan-klinikal-cpg |
| `mygov-fasiliti` | Fasiliti dan Kemudahan Kesihatan — MyGOV | ✅ Dilihat wujud (Dis 2026) | https://www.malaysia.gov.my/categories/kesihatan/fasiliti-dan-kemudahan-kesihatan |
| `mygov-ibu` | Kesihatan Ibu dan Wanita — MyGOV | ✅ Dilihat wujud (Dis 2026) | https://www.malaysia.gov.my/categories/kesihatan/kesihatan-ibu-dan-wanita |
| `mygov-kanak` | Kesihatan Bayi dan Kanak-kanak — MyGOV | ✅ Dilihat wujud (Dis 2026) | https://www.malaysia.gov.my/categories/kesihatan/kesihatan-bayi-dan-kanak-kanak |
| `mygov-gigi` | Kesihatan Gigi — MyGOV | ✅ Dilihat wujud (Dis 2026) | https://www.malaysia.gov.my/my/categories/kesihatan/kesihatan-gigi |
| `cpg-htn-2018` | CPG Management of Hypertension, Edisi ke-5 (2018) | ✅ Dilihat wujud (Dis 2026) | https://mymahtas2.moh.gov.my/files/CPG%20Maagement%20of%20Hypertension%20CPG%202018%20V3.8%20FA.pdf |
| `cpg-t2dm-2020` | CPG Management of Type 2 Diabetes Mellitus, Edisi ke-6 (Disember 2020) | ✅ Dilihat wujud (Dis 2026) | https://www.moh.gov.my/penerbitan-dan-laporan/dasar-akta-polisi-garis-panduan/penerbitan-klinikal/senarai-penerbitan-klinikal/panduan-amalan-klinikal-cpg |
| `cpg-obesity-2023` | CPG Management of Obesity, Edisi ke-2 (2023) | ✅ Dilihat wujud (Dis 2026) | https://www.moh.gov.my/penerbitan-dan-laporan/dasar-akta-polisi-garis-panduan/penerbitan-klinikal/senarai-penerbitan-klinikal/panduan-amalan-klinikal-cpg |
| `cpg-lipid-2017` | CPG Management of Dyslipidaemia, Edisi ke-5 (2017) | ✅ Dilihat wujud (Dis 2026) | https://mymahtas2.moh.gov.my/files/CPG%20Management%20of%20Dyslipidaemia%202017%20(5th%20Edition).pdf |
| `pinggan-sihat` | Pinggan Sihat Malaysia (#SukuSukuSeparuh) | ⚠️ Perlu disahkan | https://hq.moh.gov.my/nutrition/ |
| `talian-heal` | Talian HEAL 15555 — Talian Bantuan Krisis Kesihatan Mental KKM | ✅ Dilihat wujud (Dis 2026) | https://www.moh.gov.my/images/kenyataan-media/2025/September%202025%201/11092025%20SM%20SAMBUTAN%20HARI%20PENCEGAHAN%20BUNUH%20DIRI%20YBTMK.pdf |
| `befrienders` | Befrienders Kuala Lumpur — sokongan emosi 24 jam | ✅ Dilihat wujud (Dis 2026) | https://www.befrienders.org.my |
| `who-htn` | Hypertension — Fact sheet | ✅ Dilihat wujud (Dis 2026) | https://www.who.int/news-room/fact-sheets/detail/hypertension |
| `who-diabetes` | Diabetes — Fact sheet | ✅ Dilihat wujud (Dis 2026) | https://www.who.int/news-room/fact-sheets/detail/diabetes |
| `who-tb` | Tuberculosis — Fact sheet | ✅ Dilihat wujud (Dis 2026) | https://www.who.int/news-room/fact-sheets/detail/tuberculosis |
| `who-dengue` | Dengue and severe dengue — Fact sheet | ✅ Dilihat wujud (Dis 2026) | https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue |
| `who-obesity` | Obesity and overweight — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight |
| `who-cvd` | Cardiovascular diseases (CVDs) — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds) |
| `who-asthma` | Asthma — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/asthma |
| `who-copd` | Chronic obstructive pulmonary disease (COPD) — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-(copd) |
| `who-cancer` | Cancer — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/cancer |
| `who-flu` | Influenza (seasonal) — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal) |
| `who-covid` | Coronavirus disease (COVID-19) — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/coronavirus-disease-(covid-19) |
| `who-food` | Food safety — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/food-safety |
| `who-rabies` | Rabies — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/rabies |
| `who-hepb` | Hepatitis B — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/hepatitis-b |
| `who-hepc` | Hepatitis C — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/hepatitis-c |
| `who-hiv` | HIV and AIDS — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/hiv-aids |
| `who-scabies` | Scabies — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/scabies |
| `who-measles` | Measles — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/measles |
| `who-depression` | Depressive disorder (depression) — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/depression |
| `who-anxiety` | Anxiety disorders — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders |
| `who-dementia` | Dementia — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/dementia |
| `who-falls` | Falls — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/falls |
| `who-ageing` | Ageing and health — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/ageing-and-health |
| `who-oral` | Oral health — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/oral-health |
| `who-hearing` | Deafness and hearing loss — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss |
| `who-water` | Drinking-water — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/drinking-water |
| `who-amr` | Antimicrobial resistance — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance |
| `who-activity` | Physical activity — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/physical-activity |
| `who-diet` | Healthy diet — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/healthy-diet |
| `who-iycf` | Infant and young child feeding — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding |
| `who-tobacco` | Tobacco — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/tobacco |
| `who-heat` | Climate change and heat — health information | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health |
| `who-mental` | Mental health: strengthening our response — Fact sheet | ⚠️ Perlu disahkan | https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response |
| `who-hand` | Kebersihan tangan (Hand hygiene) — WHO | ⚠️ Perlu disahkan | https://www.who.int/campaigns/world-hand-hygiene-day |
| `dosh` | Jabatan Keselamatan dan Kesihatan Pekerjaan (JKKP/DOSH) | ⚠️ Perlu disahkan | https://www.dosh.gov.my |

---

## 8. Pengesahan dan kelulusan

| Peranan | Nama | Jawatan | Tandatangan | Tarikh |
|---|---|---|---|---|
| Penyedia kandungan | Dr Syaiful Aris | PKD Segamat | | |
| Penyemak klinikal (Perubatan) | | | | |
| Penyemak (Farmasi) | | | | |
| Penyemak (Pemakanan) | | | | |
| Pelulus (PKD / JKN) | | | | |

**Kekerapan semakan semula yang dicadangkan:** setiap 12 bulan, atau apabila CPG/garis panduan KKM dikemas kini.
