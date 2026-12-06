/* =========================================================
   PROFIL KLINIK — ubah fail ini untuk kegunaan klinik anda.
   Hanya teks biasa. Jangan masukkan maklumat peribadi pesakit di sini.
   ========================================================= */
window.SST = window.SST || {};
SST.config = {
  appName: 'Sihat Sambil Tunggu',
  tagline: {
    bm: 'Sambil Menunggu, Tambah Ilmu Kesihatan',
    en: 'Learn About Health While You Wait'
  },

  /* Maklumat klinik yang dipaparkan di laman utama & halaman Servis Klinik.
     Biarkan '' (kosong) untuk menyembunyikan sesuatu medan. */
  clinic: {
    name: 'Klinik Kesihatan',                          // cth. 'Klinik Kesihatan Segamat'
    district: 'Pejabat Kesihatan Daerah Segamat',
    state: 'Johor',
    address: '',
    phone: '',                                         // cth. '07-XXX XXXX' (nombor klinik, bukan nombor peribadi)
    hours: { bm: '', en: '' },                         // cth. { bm: 'Isnin–Jumaat, 8.00 pagi–5.00 petang', en: 'Mon–Fri, 8.00am–5.00pm' }
    note: {                                            // Mesej tambahan klinik (pilihan)
      bm: '',
      en: ''
    }
  },

  /* SKRIN MULA — pesakit memasukkan nama, memilih klinik dan kumpulan umur.
     Nama HANYA disimpan dalam telefon pesakit (localStorage), tidak dihantar
     ke mana-mana. Tukar kepada false untuk mematikan skrin mula. */
  askVisitorName: true,

  /* Kumpulan umur di skrin mula (untuk statistik tanpa nama). Jangan tukar
     'id' selepas data mula dikumpul — ia juga disemak oleh firestore.rules. */
  ageGroups: [
    { id: '0-12',  bm: '12 tahun ke bawah', en: '12 or under' },
    { id: '13-17', bm: '13–17 tahun', en: '13–17' },
    { id: '18-29', bm: '18–29 tahun', en: '18–29' },
    { id: '30-39', bm: '30–39 tahun', en: '30–39' },
    { id: '40-49', bm: '40–49 tahun', en: '40–49' },
    { id: '50-59', bm: '50–59 tahun', en: '50–59' },
    { id: '60-69', bm: '60–69 tahun', en: '60–69' },
    { id: '70+',   bm: '70 tahun ke atas', en: '70 or over' },
    { id: 'na',    bm: 'Tidak mahu nyatakan', en: 'Prefer not to say' }
  ],

  /* PELAYAN (Firebase) — untuk pengumuman klinik, akaun pendaftar dan
     statistik penggunaan tanpa nama. Konfigurasi web Firebase BUKAN rahsia;
     keselamatan dikawal oleh firestore.rules. Biarkan projectId '' untuk
     menjalankan aplikasi tanpa pelayan (luar talian sepenuhnya). */
  firebase: {
    apiKey: 'AIzaSyDWDGlSdyGUQn_whm2JVje0P5d1CluLRZ4',
    authDomain: 'sihat-sambil-tunggu.firebaseapp.com',
    projectId: 'sihat-sambil-tunggu',
    appId: '1:826503602723:web:02aea77f3e438d90bbc796'
  },
  /* Superadmin: boleh menambah/membuang pendaftar. Emel yang sama juga
     ditetapkan dalam firestore.rules (wajib dikemas kini serentak). */
  superAdmins: ['syaifularis88@gmail.com'],

  /* Senarai klinik untuk dipilih pesakit. Sumber: laman web PKD Segamat,
     "Senarai Klinik Kesihatan" (jknjohor.moh.gov.my/pkdsegamat), dirujuk 2 Dis 2026.
     - id   : huruf kecil & '-' sahaja. Digunakan dalam kod QR khusus klinik:
              https://.../sihat-sambil-tunggu/?klinik=kk-segamat
     - phone: nombor rasmi klinik (bukan nombor peribadi). Biarkan '' jika tiada.
     Untuk daerah lain, gantikan senarai ini dengan klinik daerah anda. */
  clinics: [
    { id: 'kk-bandar-putra',     name: 'Klinik Kesihatan Bandar Putra',     address: 'KM 7 Jalan Segamat–Labis, 85000 Segamat',      phone: '07-943 6099' },
    { id: 'kk-batu-anam',        name: 'Klinik Kesihatan Batu Anam',        address: 'Rumah Rakyat, 85100 Batu Anam',                 phone: '07-949 9249' },
    { id: 'kk-bekok',            name: 'Klinik Kesihatan Bekok',            address: 'Kampung Bekok, 85400 Bekok',                    phone: '07-922 1241' },
    { id: 'kk-buloh-kasap',      name: 'Klinik Kesihatan Buloh Kasap',      address: 'Jalan Tasik Alai, Buloh Kasap',                 phone: '07-944 1241' },
    { id: 'kk-chaah',            name: 'Klinik Kesihatan Chaah',            address: 'Chaah, Segamat',                                phone: '07-926 2696' },
    { id: 'kk-jementah',         name: 'Klinik Kesihatan Jementah',         address: 'Jalan Muar, Kampung Gelugor, 85200 Jementah',   phone: '07-947 1321' },
    { id: 'kk-labis',            name: 'Klinik Kesihatan Labis',            address: '85300 Labis',                                   phone: '07-925 1500' },
    { id: 'kk-palong-timur',     name: 'Klinik Kesihatan Palong Timur',     address: 'Palong Timur, Batu Anam',                       phone: '06-466 2506' },
    { id: 'kk-pekan-air-panas',  name: 'Klinik Kesihatan Pekan Air Panas',  address: 'Pekan Air Panas, 85300 Labis',                  phone: '07-928 7008' },
    { id: 'kk-pemanis',          name: 'Klinik Kesihatan Pemanis',          address: 'Felda Pemanis, Segamat',                        phone: '' },
    { id: 'kk-segamat',          name: 'Klinik Kesihatan Segamat',          address: '6, Jalan Sultan, 85000 Segamat',                phone: '07-931 3334' }
  ],
  /* Benarkan pesakit menaip nama klinik lain jika tiada dalam senarai */
  allowOtherClinic: true,

  /* Perkhidmatan yang ditawarkan klinik ini. Senarai id dalam data/services.js.
     Biarkan kosong [] untuk memaparkan semua perkhidmatan dengan nota
     "ketersediaan berbeza mengikut fasiliti". */
  servicesOffered: [],

  credit: {
    designer: 'Dr Syaiful Aris',
    org: 'PKD Segamat'
  },

  emergencyNumber: '999',
  version: '1.4.0',
  releaseDate: '2026-12-06',

  /* Status keseluruhan kandungan. Tukar kepada 'disemak' hanya selepas
     semakan klinikal rasmi direkodkan dalam CONTENT_REVIEW.md. */
  contentStatus: 'draf'
};
