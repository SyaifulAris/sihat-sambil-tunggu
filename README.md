# Saya Sihat

*(dahulu dikenali sebagai “Sihat Sambil Tunggu”; alamat web dan kod QR kekal sama)*

**Sambil Menunggu, Tambah Ilmu Kesihatan**

Platform pendidikan kesihatan digital untuk pesakit yang menunggu giliran di Klinik Kesihatan. Pesakit mengimbas kod QR di ruang menunggu, memasukkan nama, klinik dan kumpulan umur, dan terus belajar melalui telefon — tanpa akaun, tanpa Play Store/App Store. Nama kekal dalam telefon pesakit; hanya statistik **tanpa nama** (klinik, kumpulan umur, bahasa) dihantar supaya klinik dapat melihat analisis penggunaan. Petugas klinik log masuk ke **Portal Pendaftar** untuk mengemas kini pengumuman dan melihat analisis.

🌐 **Aplikasi:** <https://syaifularis.github.io/sihat-sambil-tunggu/>
🖨️ **Poster QR:** <https://syaifularis.github.io/sihat-sambil-tunggu/poster.html>
🔑 **Portal Pendaftar:** <https://syaifularis.github.io/sihat-sambil-tunggu/admin.html>

> Reka bentuk oleh **Dr Syaiful Aris (PKD Segamat)**
> Versi 1.5.0 · Disember 2026 · Status kandungan: **DRAF — menunggu semakan klinikal**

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
9. [Portal Pendaftar, pengumuman & analisis](#portal-pendaftar-pengumuman--analisis)
10. [Privasi & keselamatan](#privasi--keselamatan)
11. [Laporan pengujian](#laporan-pengujian)
12. [Senarai semak pelaksanaan](#senarai-semak-pelaksanaan)
13. [Had yang diketahui](#had-yang-diketahui)

---

## Ciri-ciri

| Modul | Apa yang ada |
|---|---|
| 👤 **Skrin mula** | Pesakit memasukkan nama (atau nama panggilan), memilih klinik yang dikunjungi (11 Klinik Kesihatan daerah Segamat + "Lain-lain") dan **kumpulan umur** (butang besar; ada pilihan "Tidak mahu nyatakan"). Laman utama menyapa "Selamat datang, Mak Som!". Kod QR khusus klinik memilih klinik secara automatik. Halaman kecemasan tetap boleh dibuka tanpa mengisi nama. |
| 📣 **Pengumuman klinik** | Pengumuman daripada pendaftar dipaparkan di laman utama (klinik pesakit + "Semua klinik"; "Penting" dipaparkan dahulu) dan di `#/pengumuman`. Disimpan dalam telefon untuk bacaan luar talian. |
| 🔑 **Portal Pendaftar** (`admin.html`) | Log masuk dengan Google atau emel/kata laluan. **Analisis**: jumlah lawatan, mengikut hari, klinik, kumpulan umur dan waktu; penapis tempoh & klinik; jadual & CSV. **Pengumuman**: cipta, sunting, jadualkan, nyahaktif, padam (dengan pratonton telefon). **Pendaftar** (superadmin): tambah/buang petugas, peranan & klinik. Butang **Pendaftar** 🔑 di kepala aplikasi. |
| 📲 **Pasang di telefon** | Butang **Pasang sekarang** (Android/Chrome) dan panduan langkah demi langkah untuk **iPhone (Safari, termasuk iOS 26)** dan **Android**. Selepas dipasang, ikon muncul di skrin utama dan aplikasi dibuka seperti aplikasi biasa. |
| 🔍 **Cari Penyakit** | Carian kabur BM/EN dengan istilah harian & salah ejaan (cth. "kencing manis", "semput", "angin ahmar", "kencng manis"). Hasil carian tidak membayangkan diagnosis. |
| 📚 **Jom Belajar Kesihatan** | **56 topik** dalam 7 kategori. Setiap topik: 13 bahagian berstruktur (apakah, punca, gejala, risiko, cara merebak, pencegahan, komplikasi, rawatan umum, bila jumpa doktor, tanda bahaya, soalan untuk doktor, kuiz, rujukan & status semakan). |
| 🎮 **11 Permainan** | Mitos atau Fakta · Jom Bina Pinggan Sihat (ketik atau seret) · **Pemburu Aedes — 4 peringkat** (Rumah, Taman Perumahan, Tapak Binaan dengan nyamuk terbang & jentik-jentik beranimasi, kemudian **Tepuk Aedes 3D**) · **Taman Minda Hijau 3D** (tanam pokok 3D yang boleh diputar hingga berbunga/berbuah melalui 5 aktiviti kesejahteraan minda; pingat gangsa, perak & emas) · Kenali Tanda Strok (F.A.S.T.) · Padankan Penyakit · Jom Cuci Tangan · Pilih Makanan Sihat · Roda Ilmu Kesihatan · Kuiz 60 Saat (3 tahap, mod bermasa/tanpa masa) · Detektif Kesihatan |
| 🩺 **Bacaan Kesihatan** | 9 bacaan (tekanan darah, glukosa, HbA1c, kolesterol, BMI, lilitan pinggang, suhu, nadi, SpO₂) dengan jadual rujukan, penerokaan nilai hipotetikal (tidak disimpan) dan **kalkulator BMI dewasa** (titik potong Asia, CPG 2023). |
| 🧮 **Kalkulator Kesihatan** (`#/kalkulator`) | 8 alat untuk orang awam: **BMI** (dengan julat berat sihat & lilitan pinggang), **minggu kehamilan** (daripada haid terakhir atau tarikh jangka bersalin, laras panjang kitaran), **bacaan tekanan darah**, **bacaan gula (GM)** dalam mmol/L atau mg/dL (puasa / 2 jam selepas makan / rawak; sasaran bagi pesakit diabetes), **eGFR** (CKD-EPI 2021, kreatinin µmol/L atau mg/dL, kategori KDIGO), **saringan DASS-21** (versi BM, satu kenyataan sekali, talian sokongan jika skor tinggi), **lemak badan** (kaedah pita ukur US Navy) dan **cara guna inhaler MDI** (demo animasi luar talian, dengan/tanpa spacer, serta video rasmi). Semua pengiraan dalam peranti; nilai tidak disimpan. |
| 🩺 **Kalkulator Klinikal** (`#/klinikal`) | Pautan berasingan **untuk petugas kesihatan sahaja** (skrin pengesahan sekali setiap sesi): **dos ubat pediatrik** (paracetamol, antihistamin, oseltamivir, antibiotik, prednisolone, hydrocortisone, lactulose, cecair Holliday-Segar, dos resusitasi, saiz ETT; berat ditimbang atau dianggar ikut umur), **dos ubat TB** (dewasa/kanak-kanak + FDC), **besi IV Ganzoni** (Cosmofer/Venofer), **denggi dewasa** (berat laras, kadar cecair, tekanan nadi, indeks syok), **hati** (FIB-4, APRI, R-factor), **AF** (CHA₂DS₂-VASc, HAS-BLED), **apendisitis** (Alvarado, RIPASA), **ribut tiroid** (BWPS), **COPD** (gred GOLD & kumpulan A/B/E) serta 7 pautan luar ke alat KK Buloh Kasap (NNJ, talasemia, Denver/M-CHAT dll.). |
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

**Reka bentuk v1.5:** laman utama bergaya profesional — gambar doktor wanita berhijab dan jururawat (dijana AI, bukan kakitangan sebenar — sejak v1.5.2), ikon garis dalam petak berwarna lembut, dan mesej keselamatan “Rasa tidak sihat? Maklumkan petugas di kaunter”. Foto boleh ditukar dengan foto petugas sebenar (dengan kebenaran) dengan menggantikan fail dalam `assets/photos/`.

**v1.7:** 9 kalkulator awam baharu (risiko jantung Framingham & umur jantung, kawalan asma GINA + zon aliran puncak, STOP-Bang, IPSS, PHQ-9/GAD-7, saringan simptom TB, semak demam denggi, kuning bayi untuk ibu bapa, bacaan hemoglobin WHO 2024) dan hab **Kalkulator Klinikal** berasingan (`#/klinikal`) dengan 9 alat untuk petugas kesihatan. Susunan alat berdasarkan kkbulohkasap.com; setiap formula disemak silang dengan sumber asal.

**v1.6:** modul **Kalkulator Kesihatan** — kad utama di laman utama, hab `#/kalkulator`, 8 kalkulator, boleh dicari (cth. “bmi”, “egfr”, “dass”, “inhaler”). Video inhaler (Pharmaceutical Society of Singapore melalui HealthHub) hanya dimuatkan dari `youtube-nocookie.com` selepas pengguna menekan butang; demo animasi berfungsi tanpa internet.

**v1.5.1–1.5.2:** di telefon, butang kepala aplikasi menjadi ikon sahaja supaya nama “Saya Sihat” dipaparkan penuh. Pengguna lama yang belum memilih umur hanya nampak satu skrin “Berapakah umur anda?” — tekan satu butang dan terus ke laman utama (nama dan klinik tidak perlu diisi semula). Gambar laman utama ditukar kepada doktor wanita Melayu berhijab bersama jururawat.

**Reka bentuk v1.4:** ilustrasi utama dan ikon modul, kategori, permainan serta kepala halaman menggunakan **imej 3D** (Microsoft Fluent Emoji 3D, lesen MIT) yang dihoskan sendiri dalam `assets/3d/` (WebP, ±5 KB setiap satu, berfungsi luar talian). Fon **Atkinson Hyperlegible Next** (Braille Institute, SIL OFL) direka khas untuk pembaca berpenglihatan rendah — sesuai untuk warga emas. Ikon garis dan ilustrasi lain dilukis dalam SVG. Tiada logo rasmi.

---

## Struktur fail

```
sihat-sambil-tunggu/
├── index.html              ← aplikasi utama
├── poster.html             ← poster kod QR untuk dicetak
├── admin.html              ← Portal Pendaftar (log masuk petugas)
├── firestore.rules         ← ★ peraturan keselamatan Firebase
├── manifest.json           ← tetapan PWA
├── sw.js                   ← service worker (luar talian)
├── .nojekyll               ← wajib untuk GitHub Pages
├── README.md
├── CONTENT_REVIEW.md       ← senarai semak semakan klinikal
├── LICENSE
├── css/styles.css          ← sistem reka bentuk
├── css/admin.css           ← gaya Portal Pendaftar
├── js/
│   ├── app.js              ← penghala & semua halaman
│   ├── admin.js            ← Portal Pendaftar: log masuk, analisis, pengumuman, pendaftar
│   ├── cloud.js            ← statistik tanpa nama & pengumuman (pesakit)
│   ├── fsrest.js           ← pelanggan REST Firestore ringan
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
│   └── vendor/             ← qrcode.js (MIT) · firebase-app/auth-compat.js (Apache 2.0, portal sahaja)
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
    ├── photos/             ← gambar laman utama (janaan AI) — boleh diganti
    ├── 3d/                 ← ikon 3D WebP (Fluent Emoji 3D, MIT)
    ├── fonts/              ← Atkinson Hyperlegible Next (OFL)
    ├── icons/              ← favicon & ikon PWA
    └── images/             ← ilustrasi SVG
```

Tiada npm, tiada proses binaan, tiada API berbayar. Ciri dalam talian (pengumuman, statistik, portal) menggunakan Firebase pelan percuma; konfigurasi web Firebase dalam `data/config.js` bukan rahsia.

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

## Portal Pendaftar, pengumuman & analisis

Ciri dalam talian menggunakan **Firebase** (Google) — pelan percuma *Spark*, tiada bil. Aplikasi pesakit dan portal bercakap terus dengan Firestore melalui REST; **keselamatan dikuatkuasakan oleh `firestore.rules`**, bukan oleh antara muka.

| Koleksi | Siapa boleh tulis | Siapa boleh baca |
|---|---|---|
| `visits` (statistik tanpa nama) | Sesiapa — format ketat sahaja: klinik, kumpulan umur, bahasa, dipasang?, versi, masa pelayan | Pendaftar sahaja. Tiada siapa boleh mengubah; superadmin boleh memadam |
| `announcements` | Pendaftar klinik (klinik sendiri), Pentadbir daerah & superadmin (semua klinik) | Orang awam: yang **aktif** sahaja. Pendaftar: semua |
| `staff` (emel pendaftar) | Superadmin sahaja | Superadmin; setiap pendaftar boleh membaca rekod sendiri |

**Peranan:** *Superadmin* (`syaifularis88@gmail.com`, ditetapkan dalam `data/config.js` dan `firestore.rules`) · *Pentadbir daerah* · *Pendaftar klinik*. Semua boleh melihat analisis.

**Satu lawatan** = satu telefon yang membuka aplikasi pada satu hari (dihantar sekali sehari selepas skrin mula).

### Menyediakan Firebase (sekali sahaja)
1. <https://console.firebase.google.com> → *Create a project* (Google Analytics: **matikan**). Akaun Google perlu Pengesahan 2 Langkah.
2. *Build → Authentication → Get started* → hidupkan **Google** dan **Email/Password**. Di *Settings → Authorized domains* tambah `syaifularis.github.io`.
3. *Build → Firestore Database → Create database* → lokasi `asia-southeast1 (Singapore)` → mod *production*.
4. *Firestore → Rules* → tampal kandungan `firestore.rules` → **Publish**.
5. *Project settings → Your apps → Web (</>)* → daftar aplikasi → salin `apiKey`, `authDomain`, `projectId`, `appId` ke `data/config.js` → `firebase: { … }`.
6. Naikkan `CACHE_VERSION` dalam `sw.js`, terbitkan, kemudian log masuk di `admin.html` dengan akaun superadmin dan tambah pendaftar.

Jika `projectId` dibiarkan kosong, aplikasi berjalan seperti v1.3 (luar talian sepenuhnya, tanpa pengumuman, statistik atau butang Pendaftar).

---

## Privasi & keselamatan

- **Pesakit tidak perlu log masuk.** Log masuk hanya untuk petugas klinik (Portal Pendaftar).
- **Nama (atau nama panggilan)** hanya disimpan dalam telefon pesakit (`localStorage`) untuk ucapan selamat datang — **tidak pernah dihantar**.
- Sekali sehari aplikasi menghantar rekod **tanpa nama**: id klinik (atau `lain`), kumpulan umur, bahasa, sama ada aplikasi dipasang, versi aplikasi dan masa pelayan. Tiada nama, pengecam peranti, lokasi atau alamat IP dalam rekod. Nama klinik "lain-lain" yang ditaip tidak dihantar. Pesakit boleh mematikannya di **Tetapan → Statistik tanpa nama**; skrin mula dan halaman Tentang menerangkannya.
- Data disimpan di Firestore `asia-southeast1` (Singapura). Pihak PKD perlu menilai keperluan PDPA 2010/dasar data KKM sebelum perintis.
- Skrin mula menolak input yang kelihatan seperti nombor MyKad/telefon.
- Tiada MyKad, nombor telefon, lokasi atau rekod perubatan diminta atau dikumpul.
- **Permainan Unit NCD** dibuka di laman luar (Wordwall, Canva, Game Jolt) dalam tab baharu dengan `rel="noopener noreferrer"`; aplikasi tidak menghantar apa-apa data. Pautan Wordwall ialah pautan *tugasan* yang meminta nama pemain sebelum mula — nama itu disimpan dalam akaun Wordwall Unit NCD, bukan dalam aplikasi ini. Pengguna dinasihatkan memasukkan nama panggilan sahaja.
- Tiada iklan, penjejak pihak ketiga, Google Analytics, fon luar atau CDN. Aplikasi pesakit hanya berhubung dengan `firestore.googleapis.com`; SDK Firebase Auth dihoskan sendiri dan dimuatkan di `admin.html` sahaja.
- Pengumuman ditapis: teks dipaparkan sebagai teks biasa (`esc()`), pautan mesti `https://` (disemak juga oleh `firestore.rules`).
- `localStorage` menyimpan nama, klinik, umur, tetapan, kemajuan permainan dan salinan pengumuman. Pengguna boleh memadam semuanya: **Tetapan → Padam semua data saya**.
- Nilai yang dimasukkan dalam **Kalkulator Kesihatan** (termasuk jawapan DASS-21) dan penerokaan bacaan **tidak disimpan dan tidak dihantar** — ia hilang apabila pengguna keluar dari halaman.
- Video inhaler dimuatkan dari YouTube (`youtube-nocookie.com`) **hanya selepas pengguna menekan butang main**; sebelum itu tiada sambungan ke YouTube.
- *Content Security Policy*: aplikasi pesakit `script-src 'self'`, `connect-src 'self' https://firestore.googleapis.com`, `frame-src https://www.youtube-nocookie.com` (video inhaler sahaja); portal juga membenarkan perkhidmatan log masuk Google/Firebase sahaja.

---

## Laporan pengujian

Pengujian dijalankan pada 2 dan 6 Disember 2026 menggunakan Google Chrome (headless, Playwright) dan semakan kod. Ujian v1.4 untuk pelayan menggunakan Firebase yang disimulasi; peraturan `firestore.rules` disemak semula pada projek Firebase sebenar selepas ia disediakan.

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
| **Kalkulator v1.6 — ujian unit (43)**: BMI 70/175 → 22.86; eGFR CKD-EPI 2021 (L 50 th, kreatinin 88.4 µmol/L → 91.7; P 60 th, 70.7 → 84.3); sempadan kategori G1–G5; US Navy (L 180/38/85 → 16.1%; P 165/33/75/100 → 29.4%); kehamilan HPHT 1 Jun 2026 pada 6 Dis 2026 → 26 minggu 6 hari, EDD 8 Mac 2027 (juga kitaran 35 hari & mod EDD); setiap sempadan gula mmol/L dan mg/dL (125/126, 139/140 dll.); titik potong DASS-21 bagi ketiga-tiga subskala | Lulus |
| **Kalkulator v1.6 — antara muka**: 8 halaman, ralat input di luar julat, tukar unit (mmol/L↔mg/dL, µmol/L↔mg/dL), DASS-21 penuh 21 soalan (butang Kembali kekal jawapan, kad sokongan), demo inhaler (main/jeda/langkah, mod spacer), video dimuat selepas ditekan tanpa pelanggaran CSP, carian “bmi”/“inhaler” | Lulus — axe-core tiada pelanggaran; tiada limpahan pada 320 px (Sangat Besar), 360 px (EN) dan 1280 px |
| **Kalkulator v1.7 — ujian unit (50)**: Framingham contoh kertas asal (P 61 th, TC 180, HDL 47, SBP 124, merokok → 10.48%); umur jantung = umur bagi profil rujukan; had Hb WHO 2024 (termasuk 6–23 bulan & trimester kedua); zon PEFR; STOP-Bang (termasuk peraturan ≥2 STOP + lelaki/BMI/leher); anggaran berat APLS & MPP; Holliday-Segar; ETT; oseltamivir (9–11 bulan 3.5 mg/kg tanpa had 8 mg); desloratadine ikut umur; had prednisolone GINA; supositori paracetamol; FDC TB dewasa/kanak-kanak; Ganzoni; FIB-4; APRI; R-factor; berat laras denggi; gred & kumpulan GOLD | Lulus |
| **Kalkulator v1.7 — antara muka**: hab awam (17 alat) tanpa alat klinikal; skrin pengesahan petugas di `#/klinikal` dan pautan terus `#/kalkulator/dos-pediatrik`; hab klinikal (18 alat + 7 pautan luar `noopener noreferrer`); 18 halaman baharu diuji dengan input; PHQ-9 item 9 > 0 memaparkan kad sokongan; carian “paracetamol” → `#/klinikal/dos-pediatrik` | Lulus — axe-core tiada pelanggaran; tiada limpahan pada 320 px (Sangat Besar, kontras tinggi) |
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
| **v1.4 — Skrin mula**: kumpulan umur wajib (atau "Tidak mahu nyatakan"); pengguna sedia ada diminta sekali sahaja | Lulus |
| **v1.4 — Statistik tanpa nama** (Firestore disimulasi): satu rekod sehari, tiada nama/teks bebas dihantar, tiada rekod apabila dimatikan di Tetapan | Lulus |
| **v1.4 — Pengumuman** (disimulasi): ikut klinik pesakit + "Semua klinik", "Penting" dahulu, halaman `#/pengumuman`, salinan luar talian | Lulus |
| **v1.4 — Portal Pendaftar** (Firebase Auth & Firestore disimulasi): log masuk Google/emel, kata laluan salah, superadmin vs pendaftar klinik vs emel tidak berdaftar, analisis + penapis tempoh/klinik + petua alat + jadual + CSV, cipta/aktif/padam pengumuman, tambah pendaftar, pendaftar klinik hanya boleh mengurus klinik sendiri | Lulus |
| **v1.4 — axe-core** pada laman utama, pengumuman, tetapan, permainan, kategori, skrin mula (320 px Sangat Besar, 412 px, kontras tinggi) dan portal (360 px, 1280 px) | **0 pelanggaran**, tiada limpahan mendatar |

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
8. Statistik tanpa nama boleh dihantar oleh sesiapa yang mengetahui format (peraturan mengehadkan format, bukan jumlah). Untuk perlindungan tambahan, hidupkan **Firebase App Check** kemudian. Pesakit yang mematikan statistik atau tiada internet tidak dikira; satu telefon dikongsi dikira sekali sehari.
9. Nombor telefon klinik diambil daripada laman web PKD Segamat (Dis 2026); Klinik Kesihatan Pemanis dibiarkan tanpa nombor kerana laman itu hanya menyenaraikan nombor sementara.
10. Permainan Unit NCD memerlukan internet dan bergantung kepada laman luar; jika pautan Wordwall/Canva ditukar atau tamat tempoh, kemas kini `data/ncd-games.js`. Untuk mengelakkan permintaan nama, Unit NCD boleh menjadikan aktiviti Wordwall *awam* dan berkongsi pautan sumber (*resource*).

---

## Kredit & lesen

- Konsep, reka bentuk dan kandungan: **Dr Syaiful Aris (PKD Segamat)**
- Kod sumber: Lesen MIT — lihat `LICENSE`
- Penjana QR: `qrcode-generator` oleh Kazuhiko Arase (MIT). "QR Code" ialah tanda dagangan berdaftar DENSO WAVE INCORPORATED.
- Rujukan kesihatan: KKM, CPG Malaysia, WHO — lihat halaman **Rujukan** dalam aplikasi.
- Ikon 3D: Microsoft Fluent Emoji 3D (MIT). Fon: Atkinson Hyperlegible Next (SIL OFL 1.1). Firebase JS SDK (Apache 2.0) untuk log masuk portal.
- Gambar laman utama: dijana AI (Google Gemini), dipotong dan diubah saiz; watak rekaan, bukan kakitangan klinik sebenar.
- DASS-21: Lovibond & Lovibond (1995), domain awam (www.psy.unsw.edu.au/dass); versi Bahasa Malaysia oleh Musa, Fadzil & Zain (2007). Item tidak diubah.
- Video inhaler: Pharmaceutical Society of Singapore, disiarkan melalui HealthHub (Kementerian Kesihatan Singapura); dipautkan/dibenamkan dari YouTube, tidak disalin.
- Formula: CKD-EPI 2021 (Inker et al., NEJM 2021), US Navy (Hodgdon & Beckett, 1984), Peraturan Naegele.
