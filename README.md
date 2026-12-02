# Sihat Sambil Tunggu

**Sambil Menunggu, Tambah Ilmu Kesihatan**

Platform pendidikan kesihatan digital untuk pesakit yang menunggu giliran di Klinik Kesihatan. Pesakit mengimbas kod QR di ruang menunggu, memasukkan nama dan klinik yang dikunjungi, dan terus belajar melalui telefon — tanpa akaun, tanpa Play Store/App Store. Nama dan klinik hanya disimpan dalam telefon pesakit; tiada data dihantar ke mana-mana.

🌐 **Aplikasi:** <https://syaifularis.github.io/sihat-sambil-tunggu/>
🖨️ **Poster QR:** <https://syaifularis.github.io/sihat-sambil-tunggu/poster.html>

> Reka bentuk oleh **Dr Syaiful Aris (PKD Segamat)**
> Versi 1.3.0 · Disember 2026 · Status kandungan: **DRAF — menunggu semakan klinikal**

⚠️ Aplikasi ini ialah platform **pendidikan** sahaja — bukan untuk diagnosis atau rawatan. Ia **bukan** aplikasi rasmi Kementerian Kesihatan Malaysia dan tidak menggunakan logo rasmi KKM.

---

## Kandungan

1. [Ciri-ciri](#ciri-ciri)
2. [Struktur fail](#struktur-fail)
3. [Pasang di GitHub Pages (langkah demi langkah)](#pasang-di-github-pages)
4. [Jana kod QR & poster](#jana-kod-qr--poster)
5. [Tukar nama klinik](#tukar-nama-klinik)
6. [Kemas kini kandungan kesihatan](#kemas-kini-kandungan-kesihatan)
7. [Kemas kini aplikasi tanpa merosakkannya](#kemas-kini-aplikasi-tanpa-merosakkannya)
8. [Pasang di iPhone & Android](#pasang-di-iphone--android)
9. [Privasi & keselamatan](#privasi--keselamatan)
10. [Laporan pengujian](#laporan-pengujian)
11. [Senarai semak pelaksanaan](#senarai-semak-pelaksanaan)
12. [Had yang diketahui](#had-yang-diketahui)

---

## Ciri-ciri

| Modul | Apa yang ada |
|---|---|
| 👤 **Skrin mula** | Pesakit memasukkan nama (atau nama panggilan) dan memilih klinik yang dikunjungi (11 Klinik Kesihatan daerah Segamat + "Lain-lain"). Laman utama menyapa "Selamat datang, Mak Som!". Kod QR khusus klinik memilih klinik secara automatik. Halaman kecemasan tetap boleh dibuka tanpa mengisi nama. |
| 📲 **Pasang di telefon** | Butang **Pasang sekarang** (Android/Chrome) dan panduan langkah demi langkah untuk **iPhone (Safari, termasuk iOS 26)** dan **Android**. Selepas dipasang, ikon muncul di skrin utama dan aplikasi dibuka seperti aplikasi biasa. |
| 🔍 **Cari Penyakit** | Carian kabur BM/EN dengan istilah harian & salah ejaan (cth. "kencing manis", "semput", "angin ahmar", "kencng manis"). Hasil carian tidak membayangkan diagnosis. |
| 📚 **Jom Belajar Kesihatan** | **56 topik** dalam 7 kategori. Setiap topik: 13 bahagian berstruktur (apakah, punca, gejala, risiko, cara merebak, pencegahan, komplikasi, rawatan umum, bila jumpa doktor, tanda bahaya, soalan untuk doktor, kuiz, rujukan & status semakan). |
| 🎮 **11 Permainan** | Mitos atau Fakta · Jom Bina Pinggan Sihat (ketik atau seret) · **Pemburu Aedes — 4 peringkat** (Rumah, Taman Perumahan, Tapak Binaan dengan nyamuk terbang & jentik-jentik beranimasi, kemudian **Tepuk Aedes 3D**) · **Taman Minda Hijau 3D** (tanam pokok 3D yang boleh diputar hingga berbunga/berbuah melalui 5 aktiviti kesejahteraan minda; pingat gangsa, perak & emas) · Kenali Tanda Strok (F.A.S.T.) · Padankan Penyakit · Jom Cuci Tangan · Pilih Makanan Sihat · Roda Ilmu Kesihatan · Kuiz 60 Saat (3 tahap, mod bermasa/tanpa masa) · Detektif Kesihatan |
| 🩺 **Bacaan Kesihatan** | 9 bacaan (tekanan darah, glukosa, HbA1c, kolesterol, BMI, lilitan pinggang, suhu, nadi, SpO₂) dengan jadual rujukan, penerokaan nilai hipotetikal (tidak disimpan) dan **kalkulator BMI dewasa** (titik potong Asia, CPG 2023). |
| 💊 **Kenali Ubat Anda** | 8 kumpulan ubat + rintangan antimikrob (AMR), penggunaan & penyimpanan ubat yang selamat. Tiada dos peribadi. |
| 🏥 **Permainan Unit NCD PKD Segamat** | 8 permainan oleh Unit Kawalan Penyakit Tidak Berjangkit PKD Segamat (6 Wordwall, Escape Room di Canva, *Lari Bob!* untuk komputer di Game Jolt) — dipaparkan sebagai **pautan luar** di halaman Main → *Permainan Unit NCD* (`#/permainan-ncd`) dan boleh dicari. Senarai dalam `data/ncd-games.js`. |
| ✅ **Mitos atau Fakta?** | 42 kenyataan dengan penerangan. |
| 🚨 **Kenali Tanda Bahaya** | 10 kecemasan, butang **Hubungi 999** (klik-untuk-panggil), talian sokongan mental (Talian HEAL 15555, Befrienders KL). Dwibahasa sepenuhnya. |
| 🏥 **Perkhidmatan Klinik** | 14 perkhidmatan + senarai semak "Persediaan Sebelum Berjumpa Doktor". |
| 💡 **Tip Kesihatan Hari Ini** | **110 tip** dwibahasa dalam 11 kategori; tip baharu setiap hari. |
| 🏅 **Pencapaian** | Mata, topik diterokai, kuiz selesai, **10 lencana** — disimpan di peranti sahaja. Tiada papan pendahulu. |
| ♿ **Mesra warga emas** | Tulisan 19px lalai (Normal/Besar/Sangat Besar), sasaran sentuh ≥48px, kontras tinggi, kurangkan pergerakan, navigasi papan kekunci, pembaca skrin, **🔊 Bacakan kepada saya** (suara pelayar). |
| 📱 **PWA** | Boleh dipasang di skrin utama iPhone & Android dan berfungsi **luar talian** selepas lawatan pertama (melalui HTTPS). |
| 🖨️ **Poster QR** | `poster.html` menjana kod QR secara automatik untuk dicetak (A4) — umum atau **khusus bagi setiap klinik**. |
| 🌐 **Dwibahasa** | Bahasa Melayu (lalai) dan English. Mesej keselamatan konsisten dalam kedua-dua bahasa. |

Semua ilustrasi dilukis khas dalam SVG (ringan, tajam pada semua skrin, berfungsi luar talian) — tiada imej luar, tiada logo rasmi.

---

## Struktur fail

```
sihat-sambil-tunggu/
├── index.html              ← aplikasi utama
├── poster.html             ← poster kod QR untuk dicetak
├── manifest.json           ← tetapan PWA
├── sw.js                   ← service worker (luar talian)
├── .nojekyll               ← wajib untuk GitHub Pages
├── README.md
├── CONTENT_REVIEW.md       ← senarai semak semakan klinikal
├── LICENSE
├── css/styles.css          ← sistem reka bentuk
├── js/
│   ├── app.js              ← penghala & semua halaman
│   ├── games.js            ← 9 permainan + kerangka permainan
│   ├── game-aedes.js       ← Pemburu Aedes (4 peringkat, 3D)
│   ├── game-taman.js       ← Taman Minda Hijau 3D
│   ├── mini3d.js           ← enjin 3D ringan (kanvas, tiada pustaka luar)
│   ├── search.js           ← carian kabur
│   ├── calculators.js      ← BMI & penerokaan bacaan
│   ├── accessibility.js    ← saiz tulisan, kontras, bacaan suara
│   ├── storage.js          ← storan tempatan & lencana
│   ├── i18n.js             ← teks BM/EN & mesej keselamatan
│   ├── illustrations.js    ← ikon & ilustrasi SVG
│   ├── poster.js
│   └── vendor/qrcode.js    ← penjana QR (MIT, Kazuhiko Arase)
├── data/                   ← KANDUNGAN (boleh disunting petugas kesihatan)
│   ├── config.js           ← ★ profil klinik & senarai klinik
│   ├── diseases.js         ← 56 topik + kategori
│   ├── questions.js        ← bank soalan & kandungan permainan
│   ├── garden.js           ← kandungan Taman Minda Hijau (aktiviti, kuiz minda)
│   ├── ncd-games.js        ← pautan permainan Unit NCD PKD Segamat
│   ├── medications.js
│   ├── readings.js         ← julat rujukan bacaan
│   ├── emergency.js        ← tanda bahaya & talian bantuan
│   ├── services.js         ← perkhidmatan & persediaan
│   ├── health-tips.js      ← 110 tip
│   └── references.js       ← senarai rujukan pusat
└── assets/
    ├── icons/              ← favicon & ikon PWA
    └── images/             ← ilustrasi (hero, ambulans)
```

Tiada npm, tiada proses binaan, tiada pelayan, tiada API berbayar, tiada kunci API.

---

## Pasang di GitHub Pages

### 1. Cipta repositori GitHub
1. Log masuk ke <https://github.com>.
2. Klik **+** (atas kanan) → **New repository**.
3. Nama repositori: `sihat-sambil-tunggu` (huruf kecil, tanpa ruang).
4. Pilih **Public** (GitHub Pages percuma memerlukan repositori awam bagi akaun percuma).
5. Klik **Create repository**.

### 2. Muat naik fail aplikasi
1. Ekstrak fail ZIP di komputer anda.
2. Dalam repositori baharu, klik **uploading an existing file** (atau **Add file → Upload files**).
3. Seret **kandungan** folder `sihat-sambil-tunggu` (bukan folder itu sendiri) — iaitu `index.html`, `css/`, `js/`, `data/`, `assets/`, dsb. — ke dalam tetingkap.
4. ⚠️ Pastikan fail tersembunyi **`.nojekyll`** turut dimuat naik. Jika tidak kelihatan, cipta melalui **Add file → Create new file**, namakan `.nojekyll`, biarkan kosong, dan simpan.
5. Klik **Commit changes**.

### 3. Aktifkan GitHub Pages
1. Dalam repositori, pergi ke **Settings → Pages**.
2. Di bawah **Build and deployment → Source**, pilih **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)** → klik **Save**.
4. Tunggu 1–3 minit.

### 4. Dapatkan URL awam
Halaman **Settings → Pages** akan memaparkan:
`https://NAMA-PENGGUNA.github.io/sihat-sambil-tunggu/`
Buka URL ini di telefon untuk menguji.

### 5. Jana kod QR
Lihat bahagian [Jana kod QR & poster](#jana-kod-qr--poster).

> Aplikasi menggunakan laluan relatif dan penghalaan `#`, jadi ia berfungsi dalam sub-direktori GitHub Pages tanpa sebarang tetapan tambahan. Fungsi teras juga boleh diuji dengan membuka `index.html` terus dari komputer (tanpa luar talian/PWA, yang memerlukan HTTPS).

---

## Jana kod QR & poster

1. Buka `https://syaifularis.github.io/sihat-sambil-tunggu/poster.html`
2. Alamat aplikasi diisi secara automatik dan kod QR dijana serta-merta (tanpa internet, tanpa laman pihak ketiga).
3. Pilih **Klinik untuk poster ini**:
   - *Semua klinik* → pesakit memilih klinik sendiri di skrin mula.
   - *Klinik tertentu* (cth. Klinik Kesihatan Labis) → kod QR mengandungi `?klinik=kk-labis` dan klinik dipilih secara automatik. Cetak satu poster bagi setiap klinik.
4. **Imbas kod QR dengan telefon untuk menguji** sebelum mencetak.
5. Klik **🖨️ Cetak poster (A4)**. Cadangan: cetak berwarna, laminasi, tampal di ruang menunggu pada paras mata.

Pautan terus untuk poster klinik tertentu: `poster.html?klinik=kk-segamat`

Poster juga boleh dibuka dari aplikasi: **Tetapan → Tentang aplikasi → Cetak poster kod QR**.

---

## Tukar nama klinik

### Senarai klinik di skrin mula
Senarai klinik yang dipilih pesakit berada dalam `clinics` dalam **`data/config.js`** (kini 11 Klinik Kesihatan daerah Segamat, daripada laman web PKD Segamat):

```js
clinics: [
  { id: 'kk-segamat', name: 'Klinik Kesihatan Segamat', address: '6, Jalan Sultan, 85000 Segamat', phone: '07-931 3334' },
  ...
],
allowOtherClinic: true,   // pilihan "Lain-lain (taip nama klinik)"
askVisitorName: true,     // false = matikan skrin mula
```
- `id` digunakan dalam kod QR khusus (`?klinik=id`) — jangan tukar `id` selepas poster dicetak.
- Alamat & telefon klinik yang dipilih dipaparkan di halaman **Perkhidmatan Klinik**.
- Daerah lain: gantikan senarai dengan klinik daerah anda.

### Profil umum
Sunting **`data/config.js`** (terus di GitHub: buka fail → ikon pensel ✏️ → **Commit changes**):

```js
clinic: {
  name: 'Klinik Kesihatan Segamat',            // nama klinik anda
  district: 'Pejabat Kesihatan Daerah Segamat',
  state: 'Johor',
  address: 'Jalan ..., 85000 Segamat',         // pilihan
  phone: '07-XXX XXXX',                        // nombor klinik (bukan peribadi)
  hours: { bm: 'Isnin–Jumaat, 8.00 pagi–5.00 petang', en: 'Mon–Fri, 8.00am–5.00pm' },
  note: { bm: '', en: '' }
},
servicesOffered: ['rawatan-pesakit-luar', 'penyakit-kronik', 'ibu-anak', 'imunisasi', 'farmasi'],
```

- Biarkan medan kosong `''` untuk menyembunyikannya.
- `servicesOffered: []` (kosong) = papar semua perkhidmatan dengan nota "ketersediaan berbeza". Senarai `id` perkhidmatan ada dalam `data/services.js`.
- Setiap Klinik Kesihatan / PKD boleh membuat salinan (fork) repositori sendiri dengan `config.js` masing-masing.

---

## Kemas kini kandungan kesihatan

Semua kandungan berada dalam folder **`data/`** sebagai fail JavaScript teks biasa. Setiap fail mempunyai arahan di bahagian atas.

**Contoh — tambah tip baharu** (`data/health-tips.js`):
```js
{ cat: 'makan', text: { bm: 'Tip baharu anda.', en: 'Your new tip.' } },
```

**Contoh — tambah topik** (`data/diseases.js`): salin satu blok topik sedia ada, tukar `id` (unik, huruf kecil, guna `-`), dan isi setiap bahagian. Medan `redFlags` **mesti** ada dalam `bm` dan `en`.

**Selepas semakan klinikal** sesuatu topik, tambah:
```js
reviewedDate: '2027-01-15',
reviewedBy: 'Dr Nama, Pakar Perubatan Keluarga',
```
Status topik akan bertukar daripada "Draf" kepada "Disemak" secara automatik. Rekodkan juga dalam `CONTENT_REVIEW.md`.

**Peraturan penting:**
- Jangan reka rujukan, URL atau ambang klinikal. Tambah rujukan dalam `data/references.js` dan rujuk melalui `id`.
- Ambang bacaan yang belum disahkan mesti kekal `thresholdStatus: 'draft'`.
- Tanda koma (`,`) antara blok dan tanda petikan (`'`) mesti betul. Jika ada apostrof dalam teks, gunakan `’` atau `\'`.

---

## Kemas kini aplikasi tanpa merosakkannya

1. **Uji dahulu** di komputer: buka `index.html` dalam pelayar, semak halaman yang diubah, tekan F12 → tab **Console** untuk memastikan tiada ralat merah.
2. Selepas sebarang perubahan, **naikkan versi cache** dalam `sw.js`:
   ```js
   var CACHE_VERSION = 'sst-v1.0.1-2027-01-15';
   ```
   Ini memastikan telefon pengguna mendapat kandungan terbaharu dan bukan salinan lama luar talian.
3. Jika menambah fail baharu, tambah laluannya dalam senarai `ASSETS` dalam `sw.js`.
4. Kemas kini `version` dalam `data/config.js`.
5. Simpan salinan versi lama (GitHub menyimpan sejarah setiap perubahan — anda boleh kembali ke versi sebelumnya melalui **History**).

---

## Pasang di iPhone & Android

Aplikasi ini ialah *Progressive Web App* — dipasang terus dari pelayar, **tanpa Play Store atau App Store**. Panduan bergambar ada dalam aplikasi: **Tetapan → Pasang di telefon** (`#/pasang`).

**Android (Chrome)**
1. Buka pautan aplikasi dalam Google Chrome.
2. Tekan **Pasang sekarang** pada kad oren di laman utama, *atau* tekan **⋮** → **Pasang aplikasi / Tambah ke skrin utama**.
3. Tekan **Pasang**.

**iPhone / iPad (Safari)**
1. Buka pautan aplikasi dalam Safari.
2. Tekan butang **Kongsi** (pada iOS 26: tekan **•••** di sebelah bar alamat → **Kongsi**).
3. Pilih **Tambah ke Skrin Utama** (*Add to Home Screen*), pastikan *Open as Web App* dihidupkan, tekan **Tambah**.

Jika pautan dibuka dari WhatsApp/Facebook, buka dalam Chrome/Safari dahulu (aplikasi akan memaparkan notis).

> Jika kelak diperlukan fail APK untuk Play Store, laman <https://www.pwabuilder.com> boleh membungkus URL aplikasi ini (memerlukan akaun Google Play Console). Untuk App Store, akaun Apple Developer diperlukan.

---

## Privasi & keselamatan

- Tiada log masuk, tiada akaun, tiada pelayan.
- **Nama (atau nama panggilan) dan klinik** yang dimasukkan di skrin mula **hanya disimpan dalam telefon pesakit** (`localStorage`) untuk ucapan selamat datang. Ia tidak dihantar kepada sesiapa — termasuk klinik atau pembangun. Pihak klinik tidak dapat melihat siapa yang menggunakan aplikasi.
- Skrin mula menolak input yang kelihatan seperti nombor MyKad/telefon.
- Tiada MyKad, nombor telefon, lokasi atau rekod perubatan diminta atau dikumpul.
- **Permainan Unit NCD** dibuka di laman luar (Wordwall, Canva, Game Jolt) dalam tab baharu dengan `rel="noopener noreferrer"`; aplikasi tidak menghantar apa-apa data. Pautan Wordwall ialah pautan *tugasan* yang meminta nama pemain sebelum mula — nama itu disimpan dalam akaun Wordwall Unit NCD, bukan dalam aplikasi ini. Pengguna dinasihatkan memasukkan nama panggilan sahaja.
- Tiada analitik, iklan, penjejak, fon luar atau CDN — semua fail dihoskan sendiri.
- `localStorage` menyimpan nama, klinik, tetapan paparan dan kemajuan permainan. Pengguna boleh memadam semuanya: **Tetapan → Padam semua data saya** (juga untuk telefon/tablet yang dikongsi — skrin mula akan dipaparkan semula).
- Nilai yang dimasukkan dalam kalkulator BMI dan penerokaan bacaan **tidak disimpan**.
- *Content Security Policy* menyekat skrip luar dan skrip sebaris; semua teks dimasukkan melalui fungsi `esc()` (penapisan HTML) atau `textContent`.

---

## Laporan pengujian

Pengujian dijalankan pada 2 Disember 2026 menggunakan Google Chrome (headless, Playwright) dan semakan kod.

### ✅ Diuji secara automatik dalam pelayar
| Perkara | Keputusan |
|---|---|
| Semua 28 laluan/halaman dimuatkan (termasuk halaman 404) | Lulus, tiada ralat JavaScript atau amaran konsol |
| Lebar skrin 320 px (tulisan Sangat Besar), 375, 390, 414 px, tablet 768 px, desktop 1280 px | Lulus — tiada limpahan mendatar selepas pembetulan |
| Membuka `index.html` terus melalui `file://` | Lulus (fungsi teras) |
| Kesemua 11 permainan dimainkan hingga skrin keputusan, termasuk keempat-empat peringkat Pemburu Aedes dan pokok Taman Minda (biji benih → berbunga, pingat gangsa/perak/emas, lencana) | Lulus |
| Grafik 3D (Bunga Raya, Limau Kasturi, Cili) dipaparkan pada setiap peringkat pertumbuhan; putar dengan seret/butang | Lulus (tangkapan skrin disemak) |
| Mod *Kurangkan pergerakan*: serangga bergerak perlahan, tiada mod bermasa, pokok tidak berputar sendiri | Lulus |
| Carian: "darah tinggi", "semput", "kencng manis" (salah ejaan), "sakit sendi", "batuk kering", "angin ahmar", "buah pinggang rosak" | Lulus — topik yang betul di kedudukan teratas |
| Kalkulator BMI (80 kg/165 cm → 29.4 Obes) dan pengesahan umur/kehamilan | Lulus |
| Penerokaan tekanan darah (5 senario termasuk ≥180/110 → mesej segera) | Lulus |
| Tukar saiz tulisan, bahasa BM↔EN, kontras tinggi, kurangkan pergerakan | Lulus |
| Padam semua data (dengan pengesahan) | Lulus |
| Pautan dalam (`#/kecemasan?buka=sawan`), pautan `tel:999` | Lulus |
| Service worker didaftar & **mod luar talian** (topik + poster QR dimuatkan tanpa rangkaian) | Lulus (melalui `http://localhost`) |
| Lencana & mata dikemas kini selepas permainan | Lulus |
| **Skrin mula**: ralat medan kosong, tolak nombor gaya MyKad, pilihan "Lain-lain", simpan & ucapan "Selamat datang, …!", sunting di Tetapan, padam data → skrin mula semula | Lulus |
| Halaman Kecemasan/999 boleh dibuka **tanpa** mengisi nama | Lulus |
| Kod QR khusus `?klinik=` memilih klinik secara automatik; imbas klinik lain mengemas kini klinik; id tidak sah diabaikan | Lulus |
| Percubaan suntikan HTML dalam nama tidak dilaksanakan (dipaparkan sebagai teks) | Lulus |
| Butang **Pasang sekarang** memanggil gesaan pemasangan Android (disimulasi); iPhone diarahkan ke panduan Safari; butang "Nanti" disimpan | Lulus |
| Poster: pilihan klinik menukar URL kod QR dan nama klinik pada poster | Lulus |
| Imbasan kebolehcapaian **axe-core (WCAG 2.1 A/AA)** pada 12 halaman utama | **0 pelanggaran** selepas pembetulan |
| CSP menyekat skrip sebaris yang disuntik | Lulus |

### 🔎 Disemak melalui pemeriksaan kod sahaja (belum diuji pada peranti sebenar)
- **Bacaan suara (🔊)**: pelayar ujian tiada suara; mesej sandaran dipaparkan dengan betul. Perlu diuji pada Android (Google TTS) dan iPhone (Siri voices). Suara Bahasa Melayu mungkin tiada pada sesetengah peranti — aplikasi akan menggunakan suara Indonesia/lain dengan notis.
- **Seret & lepas dengan jari** dalam Pinggan Sihat (ketik-pilih telah diuji).
- **Pemasangan sebenar ke skrin utama** pada telefon Android dan iPhone (gesaan Android diuji secara simulasi; langkah iPhone berdasarkan panduan iOS 26 semasa).
- Pembaca skrin sebenar (TalkBack/VoiceOver).
- Safari iOS dan pelayar lama.

### 🩺 Ketepatan kandungan perubatan
Disediakan berdasarkan sumber KKM, CPG Malaysia dan WHO, dengan semakan silang ambang utama (lihat `CONTENT_REVIEW.md`). **Belum disemak secara klinikal rasmi** — wajib disemak sebelum perintis.

---

## Senarai semak pelaksanaan

- [ ] Kemas kini `data/config.js` (senarai klinik, daerah, waktu, perkhidmatan) — sahkan nombor telefon klinik
- [ ] Cetak poster QR khusus bagi setiap klinik (`poster.html` → pilih klinik)
- [ ] Semakan klinikal lengkap mengikut `CONTENT_REVIEW.md`
- [ ] Sahkan semua URL rujukan bertanda ⚠️
- [ ] Muat naik ke GitHub dan aktifkan Pages; pastikan `.nojekyll` ada
- [ ] Uji URL pada sekurang-kurangnya satu Android dan satu iPhone: skrin mula, **pasang ke skrin utama**, 🔊 dan luar talian
- [ ] Jana dan uji kod QR melalui `poster.html`; cetak dan laminasi
- [ ] Taklimat kepada petugas kaunter: aplikasi untuk pendidikan; pesakit bertanda bahaya mesti dimaklumkan segera
- [ ] Tetapkan pegawai bertanggungjawab untuk kemas kini kandungan dan semakan berkala (cadangan: setiap 12 bulan)
- [ ] Dapatkan kelulusan pentadbiran PKD/JKN yang berkaitan sebelum perintis

---

## Had yang diketahui

1. **Semua kandungan berstatus DRAF** — belum disemak oleh pegawai perubatan/pakar yang dilantik.
2. **33 daripada 52 URL rujukan** belum disahkan secara automatik (kebanyakan helaian fakta WHO dan portal MyHEALTH yang tidak dapat dicapai semasa semakan). Ditanda dalam aplikasi dan `CONTENT_REVIEW.md`.
3. **Ambang DRAF**: glukosa (selain ambang diagnostik), julat pra-diabetes HbA1c, kolesterol, lilitan pinggang, suhu, nadi dan SpO₂ perlu disahkan secara klinikal.
4. **Versi English**: antara muka, mesej keselamatan, tanda bahaya setiap topik, kecemasan, bacaan kesihatan, ringkasan topik, tip dan perkhidmatan adalah dwibahasa. **Kandungan terperinci topik, ubat dan permainan masih dalam BM** (notis dipaparkan dalam mod English) — dicadangkan sebagai fasa 2.
5. Bacaan suara bergantung kepada suara yang dipasang pada peranti pengguna.
6. Kemajuan permainan disimpan setempat sahaja — hilang jika pengguna membersihkan data pelayar (ini disengajakan untuk privasi).
7. Kod QR mesti dijana semula jika URL repositori ditukar.
8. Nama & klinik tidak dihantar ke pelayan, jadi **tiada statistik penggunaan** bagi setiap klinik. Jika statistik diperlukan, ia memerlukan pelayan/borang berasingan, notis privasi PDPA dan persetujuan pengguna.
9. Nombor telefon klinik diambil daripada laman web PKD Segamat (Dis 2026); Klinik Kesihatan Pemanis dibiarkan tanpa nombor kerana laman itu hanya menyenaraikan nombor sementara.
10. Permainan Unit NCD memerlukan internet dan bergantung kepada laman luar; jika pautan Wordwall/Canva ditukar atau tamat tempoh, kemas kini `data/ncd-games.js`. Untuk mengelakkan permintaan nama, Unit NCD boleh menjadikan aktiviti Wordwall *awam* dan berkongsi pautan sumber (*resource*).

---

## Kredit & lesen

- Konsep, reka bentuk dan kandungan: **Dr Syaiful Aris (PKD Segamat)**
- Kod sumber: Lesen MIT — lihat `LICENSE`
- Penjana QR: `qrcode-generator` oleh Kazuhiko Arase (MIT). "QR Code" ialah tanda dagangan berdaftar DENSO WAVE INCORPORATED.
- Rujukan kesihatan: KKM, CPG Malaysia, WHO — lihat halaman **Rujukan** dalam aplikasi.
