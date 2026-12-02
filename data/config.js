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

  /* SKRIN MULA — pesakit memasukkan nama dan memilih klinik yang dikunjungi.
     Nama & klinik HANYA disimpan dalam telefon pesakit (localStorage),
     tidak dihantar ke mana-mana. Tukar kepada false untuk mematikan. */
  askVisitorName: true,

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
  version: '1.3.0',
  releaseDate: '2026-12-02',

  /* Status keseluruhan kandungan. Tukar kepada 'disemak' hanya selepas
     semakan klinikal rasmi direkodkan dalam CONTENT_REVIEW.md. */
  contentStatus: 'draf'
};
