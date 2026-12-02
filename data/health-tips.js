/* =========================================================
   TIP KESIHATAN HARIAN — 110 tip ringkas, dwibahasa.
   Tip berbeza dipaparkan setiap hari secara automatik.
   Tambah tip: { cat: 'id kategori', text: { bm: '', en: '' } }
   Elakkan dakwaan berlebihan atau tanpa sokongan bukti.
   ========================================================= */
window.SST = window.SST || {};
SST.data = SST.data || {};

SST.data.tipCategories = [
  { id: 'makan', icon: 'apple', tone: 'green', name: { bm: 'Pemakanan Sihat', en: 'Healthy Eating' } },
  { id: 'aktif', icon: 'run', tone: 'orange', name: { bm: 'Aktiviti Fizikal', en: 'Physical Activity' } },
  { id: 'diabetes', icon: 'drop', tone: 'blue', name: { bm: 'Cegah Diabetes', en: 'Diabetes Prevention' } },
  { id: 'jantung', icon: 'heart', tone: 'red', name: { bm: 'Kesihatan Jantung', en: 'Heart Health' } },
  { id: 'mental', icon: 'smile', tone: 'purple', name: { bm: 'Kesejahteraan Mental', en: 'Mental Wellbeing' } },
  { id: 'tidur', icon: 'bed', tone: 'blue', name: { bm: 'Tidur Sihat', en: 'Healthy Sleep' } },
  { id: 'bersih', icon: 'hand', tone: 'teal', name: { bm: 'Kebersihan Diri', en: 'Personal Hygiene' } },
  { id: 'jangkitan', icon: 'shield', tone: 'orange', name: { bm: 'Cegah Jangkitan', en: 'Infection Prevention' } },
  { id: 'ubat', icon: 'pill', tone: 'purple', name: { bm: 'Keselamatan Ubat', en: 'Medication Safety' } },
  { id: 'emas', icon: 'elder', tone: 'yellow', name: { bm: 'Penuaan Sihat', en: 'Healthy Ageing' } },
  { id: 'persekitaran', icon: 'leaf', tone: 'green', name: { bm: 'Kesihatan Persekitaran', en: 'Environmental Health' } }
];

SST.data.tips = [
  /* Pemakanan sihat */
  { cat: 'makan', text: { bm: 'Isi separuh pinggan dengan sayur dan buah, suku dengan nasi atau bijirin, dan suku lagi dengan ikan, ayam atau kekacang.', en: 'Fill half your plate with vegetables and fruit, a quarter with rice or grains, and a quarter with fish, chicken or legumes.' } },
  { cat: 'makan', text: { bm: 'Pilih air kosong sebagai minuman utama anda.', en: 'Make plain water your main drink.' } },
  { cat: 'makan', text: { bm: 'Minta "kurang manis" atau "kosong" apabila memesan teh atau kopi.', en: 'Ask for "less sugar" or "no sugar" when ordering tea or coffee.' } },
  { cat: 'makan', text: { bm: 'Kukus, rebus atau bakar lebih kerap berbanding menggoreng.', en: 'Steam, boil or grill more often than frying.' } },
  { cat: 'makan', text: { bm: 'Kurangkan kicap, sos dan serbuk perasa — gunakan herba dan rempah untuk menambah rasa.', en: 'Use less soy sauce, sauces and flavour powders — add herbs and spices for taste.' } },
  { cat: 'makan', text: { bm: 'Pilih roti mil penuh atau beras perang sekali-sekala untuk tambahan serat.', en: 'Choose wholemeal bread or brown rice sometimes for extra fibre.' } },
  { cat: 'makan', text: { bm: 'Makan buah segar berbanding minum jus berkotak.', en: 'Eat fresh fruit rather than drinking boxed juice.' } },
  { cat: 'makan', text: { bm: 'Baca label makanan untuk membandingkan kandungan gula, garam dan lemak.', en: 'Read food labels to compare sugar, salt and fat.' } },
  { cat: 'makan', text: { bm: 'Makan perlahan-lahan dan berhenti apabila rasa kenyang.', en: 'Eat slowly and stop when you feel full.' } },
  { cat: 'makan', text: { bm: 'Sediakan snek sihat seperti buah atau kacang rebus untuk mengelakkan makanan ringan berlemak.', en: 'Keep healthy snacks like fruit or boiled nuts to avoid fatty junk food.' } },

  /* Aktiviti fizikal */
  { cat: 'aktif', text: { bm: 'Sasarkan sekurang-kurangnya 150 minit aktiviti sederhana seminggu, contohnya 30 minit berjalan pantas, 5 hari seminggu.', en: 'Aim for at least 150 minutes of moderate activity a week, e.g. a 30-minute brisk walk, 5 days a week.' } },
  { cat: 'aktif', text: { bm: 'Gunakan tangga apabila boleh.', en: 'Take the stairs when you can.' } },
  { cat: 'aktif', text: { bm: 'Bangun dan bergerak seketika setiap 30 hingga 60 minit duduk.', en: 'Get up and move for a moment every 30 to 60 minutes of sitting.' } },
  { cat: 'aktif', text: { bm: 'Sambil menunggu, gerakkan bahu dan buku lali secara perlahan untuk melegakan otot.', en: 'While waiting, gently roll your shoulders and ankles to relax your muscles.' } },
  { cat: 'aktif', text: { bm: 'Lakukan latihan kekuatan otot sekurang-kurangnya 2 hari seminggu.', en: 'Do muscle-strengthening exercises at least 2 days a week.' } },
  { cat: 'aktif', text: { bm: 'Mulakan perlahan dan tambah tempoh senaman secara beransur-ansur.', en: 'Start slowly and increase exercise time gradually.' } },
  { cat: 'aktif', text: { bm: 'Aktiviti harian seperti berkebun, menyapu dan membasuh kereta juga dikira sebagai aktiviti fizikal.', en: 'Daily chores like gardening, sweeping and washing the car also count as physical activity.' } },
  { cat: 'aktif', text: { bm: 'Ajak keluarga atau rakan bersenam bersama supaya lebih bersemangat.', en: 'Invite family or friends to exercise together for motivation.' } },
  { cat: 'aktif', text: { bm: 'Panaskan badan sebelum bersenam dan sejukkan badan selepasnya.', en: 'Warm up before exercise and cool down afterwards.' } },
  { cat: 'aktif', text: { bm: 'Berhenti bersenam dan dapatkan bantuan jika anda mengalami sakit dada, pening teruk atau sesak nafas luar biasa.', en: 'Stop exercising and get help if you have chest pain, severe dizziness or unusual breathlessness.' } },

  /* Cegah diabetes */
  { cat: 'diabetes', text: { bm: 'Saringan diabetes penting walaupun anda berasa sihat — ramai pesakit tiada simptom.', en: 'Diabetes screening matters even if you feel well — many people have no symptoms.' } },
  { cat: 'diabetes', text: { bm: 'Kurangkan minuman manis dan pilih air kosong untuk mengurangkan risiko diabetes jenis 2.', en: 'Cut down on sugary drinks and choose water to lower type 2 diabetes risk.' } },
  { cat: 'diabetes', text: { bm: 'Menurunkan berat badan secara sederhana boleh membantu mengurangkan risiko diabetes jenis 2.', en: 'Modest weight loss can help reduce the risk of type 2 diabetes.' } },
  { cat: 'diabetes', text: { bm: 'Pesakit diabetes: periksa kaki setiap hari untuk luka, lepuh atau perubahan warna.', en: 'People with diabetes: check your feet daily for cuts, blisters or colour changes.' } },
  { cat: 'diabetes', text: { bm: 'Bawa gula-gula atau minuman manis jika anda menggunakan insulin, untuk merawat gula rendah.', en: 'Carry sweets or a sugary drink if you use insulin, to treat low sugar.' } },
  { cat: 'diabetes', text: { bm: 'Pemeriksaan mata tahunan membantu mengesan kerosakan mata akibat diabetes lebih awal.', en: 'A yearly eye check helps detect diabetic eye damage early.' } },
  { cat: 'diabetes', text: { bm: 'Ambil ubat diabetes mengikut arahan walaupun gula darah sudah terkawal.', en: 'Take diabetes medicines as directed even when your sugar is controlled.' } },
  { cat: 'diabetes', text: { bm: 'Pilih karbohidrat berserat dan kawal saiz hidangan nasi.', en: 'Choose high-fibre carbohydrates and control your rice portion.' } },
  { cat: 'diabetes', text: { bm: 'Ibu yang pernah mengalami diabetes semasa hamil perlu saringan gula secara berkala selepas bersalin.', en: 'Women who had diabetes in pregnancy need regular sugar screening after delivery.' } },
  { cat: 'diabetes', text: { bm: 'Pakai kasut yang selesa dan jangan berkaki ayam jika anda menghidap diabetes.', en: 'Wear comfortable shoes and avoid walking barefoot if you have diabetes.' } },

  /* Kesihatan jantung */
  { cat: 'jantung', text: { bm: 'Periksa tekanan darah anda secara berkala — darah tinggi selalunya tiada simptom.', en: 'Check your blood pressure regularly — high blood pressure usually has no symptoms.' } },
  { cat: 'jantung', text: { bm: 'Berhenti merokok ialah langkah paling berkesan untuk melindungi jantung. Klinik Kesihatan boleh membantu.', en: 'Quitting smoking is one of the best ways to protect your heart. Health clinics can help.' } },
  { cat: 'jantung', text: { bm: 'Kurangkan garam untuk membantu mengawal tekanan darah.', en: 'Eat less salt to help control blood pressure.' } },
  { cat: 'jantung', text: { bm: 'Hadkan makanan bergoreng dan santan pekat untuk kesihatan saluran darah.', en: 'Limit fried food and thick coconut milk for healthier blood vessels.' } },
  { cat: 'jantung', text: { bm: 'Kenali tanda serangan jantung: sakit dada yang menekan, menjalar ke lengan atau rahang, dengan peluh sejuk.', en: 'Know heart attack signs: pressing chest pain spreading to the arm or jaw, with cold sweat.' } },
  { cat: 'jantung', text: { bm: 'Ingat F.A.S.T. untuk strok: Face, Arm, Speech, Time — hubungi 999.', en: 'Remember F.A.S.T. for stroke: Face, Arm, Speech, Time — call 999.' } },
  { cat: 'jantung', text: { bm: 'Ambil ubat darah tinggi dan kolesterol setiap hari seperti yang dipreskripsi.', en: 'Take your blood pressure and cholesterol medicines daily as prescribed.' } },
  { cat: 'jantung', text: { bm: 'Kekalkan lilitan pinggang yang sihat — lemak perut berkait dengan penyakit jantung.', en: 'Keep a healthy waist size — belly fat is linked to heart disease.' } },
  { cat: 'jantung', text: { bm: 'Elakkan asap rokok orang lain di rumah dan di dalam kereta.', en: 'Avoid second-hand smoke at home and in the car.' } },
  { cat: 'jantung', text: { bm: 'Berjalan pantas setiap hari baik untuk jantung dan saluran darah.', en: 'A daily brisk walk is good for your heart and blood vessels.' } },

  /* Kesejahteraan mental */
  { cat: 'mental', text: { bm: 'Luangkan masa berbual dengan keluarga atau rakan setiap hari.', en: 'Spend some time talking with family or friends every day.' } },
  { cat: 'mental', text: { bm: 'Cuba pernafasan perlahan: tarik nafas 4 kiraan, hembus 6 kiraan, ulang beberapa kali.', en: 'Try slow breathing: breathe in for 4 counts, out for 6, and repeat a few times.' } },
  { cat: 'mental', text: { bm: 'Mendapatkan bantuan kesihatan mental ialah tanda kekuatan, bukan kelemahan.', en: 'Seeking mental health help is a sign of strength, not weakness.' } },
  { cat: 'mental', text: { bm: 'Hadkan masa membaca berita atau media sosial yang meresahkan.', en: 'Limit time on upsetting news or social media.' } },
  { cat: 'mental', text: { bm: 'Lakukan aktiviti yang anda suka setiap minggu — hobi membantu minda berehat.', en: 'Do something you enjoy every week — hobbies help your mind rest.' } },
  { cat: 'mental', text: { bm: 'Aktiviti fizikal juga membantu memperbaiki mood.', en: 'Physical activity also helps improve mood.' } },
  { cat: 'mental', text: { bm: 'Tanya khabar rakan yang kelihatan murung — dengar tanpa menghakimi.', en: 'Check in on a friend who seems down — listen without judging.' } },
  { cat: 'mental', text: { bm: 'Talian HEAL 15555 (KKM) menyediakan sokongan emosi setiap hari, 8 pagi hingga 12 tengah malam.', en: 'Talian HEAL 15555 (MOH) offers emotional support daily, 8am to midnight.' } },
  { cat: 'mental', text: { bm: 'Pecahkan tugasan besar kepada langkah kecil untuk mengurangkan rasa tertekan.', en: 'Break big tasks into small steps to feel less overwhelmed.' } },
  { cat: 'mental', text: { bm: 'Amalan kerohanian dan bersyukur boleh membantu ketenangan minda.', en: 'Spiritual practices and gratitude can help bring calm.' } },

  /* Tidur sihat */
  { cat: 'tidur', text: { bm: 'Tidur dan bangun pada waktu yang sama setiap hari, termasuk hujung minggu.', en: 'Go to bed and wake up at the same time every day, including weekends.' } },
  { cat: 'tidur', text: { bm: 'Jauhkan telefon dan skrin sekurang-kurangnya sejam sebelum tidur.', en: 'Put away phones and screens at least an hour before bed.' } },
  { cat: 'tidur', text: { bm: 'Elakkan kopi, teh pekat dan minuman bertenaga pada lewat petang.', en: 'Avoid coffee, strong tea and energy drinks late in the day.' } },
  { cat: 'tidur', text: { bm: 'Pastikan bilik tidur gelap, tenang dan selesa.', en: 'Keep your bedroom dark, quiet and comfortable.' } },
  { cat: 'tidur', text: { bm: 'Elakkan makan hidangan berat sejurus sebelum tidur.', en: 'Avoid heavy meals just before bedtime.' } },
  { cat: 'tidur', text: { bm: 'Berdengkur kuat dengan tercungap semasa tidur perlu diperiksa doktor.', en: 'Loud snoring with gasping during sleep should be checked by a doctor.' } },
  { cat: 'tidur', text: { bm: 'Jangan memandu jika rasa sangat mengantuk — berhenti dan berehat.', en: 'Do not drive when very sleepy — stop and rest.' } },
  { cat: 'tidur', text: { bm: 'Tidur siang yang singkat boleh menyegarkan, tetapi elakkan tidur terlalu lama pada lewat petang.', en: 'A short daytime nap can refresh you, but avoid long late-afternoon naps.' } },
  { cat: 'tidur', text: { bm: 'Jika tidak dapat tidur selepas kira-kira 20 minit, bangun dan lakukan aktiviti tenang sehingga mengantuk.', en: 'If you cannot sleep after about 20 minutes, get up and do something calm until sleepy.' } },
  { cat: 'tidur', text: { bm: 'Aktiviti fizikal pada waktu siang membantu tidur malam yang lebih nyenyak.', en: 'Daytime physical activity helps you sleep better at night.' } },

  /* Kebersihan diri */
  { cat: 'bersih', text: { bm: 'Cuci tangan dengan sabun dan air, gosok sekurang-kurangnya 20 saat.', en: 'Wash hands with soap and water, scrubbing for at least 20 seconds.' } },
  { cat: 'bersih', text: { bm: 'Cuci tangan sebelum makan dan selepas ke tandas.', en: 'Wash your hands before eating and after using the toilet.' } },
  { cat: 'bersih', text: { bm: 'Tutup mulut dan hidung dengan tisu atau lengan ketika batuk dan bersin.', en: 'Cover your mouth and nose with a tissue or your arm when coughing or sneezing.' } },
  { cat: 'bersih', text: { bm: 'Potong kuku pendek dan bersih untuk mengelakkan kuman.', en: 'Keep nails short and clean to avoid germs.' } },
  { cat: 'bersih', text: { bm: 'Berus gigi dua kali sehari dengan ubat gigi berfluorida.', en: 'Brush your teeth twice a day with fluoride toothpaste.' } },
  { cat: 'bersih', text: { bm: 'Tukar berus gigi setiap 3 bulan atau apabila bulunya kembang.', en: 'Replace your toothbrush every 3 months or when bristles fray.' } },
  { cat: 'bersih', text: { bm: 'Jangan berkongsi tuala, alat cukur atau berus gigi.', en: 'Do not share towels, razors or toothbrushes.' } },
  { cat: 'bersih', text: { bm: 'Gunakan pembersih tangan berasaskan alkohol jika sabun dan air tiada.', en: 'Use alcohol-based hand sanitiser when soap and water are unavailable.' } },
  { cat: 'bersih', text: { bm: 'Basuh cadar dan sarung bantal secara berkala.', en: 'Wash bedsheets and pillowcases regularly.' } },
  { cat: 'bersih', text: { bm: 'Periksa mulut anda di hadapan cermin — ulser yang tidak sembuh lebih 2 minggu perlu diperiksa.', en: 'Check your mouth in the mirror — an ulcer that has not healed in 2 weeks should be checked.' } },

  /* Cegah jangkitan */
  { cat: 'jangkitan', text: { bm: 'Luangkan 10 minit seminggu untuk mencari dan memusnahkan tempat pembiakan nyamuk Aedes.', en: 'Spend 10 minutes a week searching for and destroying Aedes breeding sites.' } },
  { cat: 'jangkitan', text: { bm: 'Pastikan vaksin anak anda lengkap mengikut jadual imunisasi kebangsaan.', en: 'Make sure your child’s vaccines are up to date with the national schedule.' } },
  { cat: 'jangkitan', text: { bm: 'Pakai pelitup muka jika anda batuk atau selesema, terutamanya di tempat sesak.', en: 'Wear a mask if you have a cough or cold, especially in crowded places.' } },
  { cat: 'jangkitan', text: { bm: 'Batuk 2 minggu atau lebih perlu diperiksa untuk tuberkulosis.', en: 'A cough lasting 2 weeks or more should be checked for tuberculosis.' } },
  { cat: 'jangkitan', text: { bm: 'Selepas digigit haiwan, cuci luka dengan sabun dan air mengalir sekurang-kurangnya 15 minit dan dapatkan rawatan segera.', en: 'After an animal bite, wash the wound with soap and running water for at least 15 minutes and seek care immediately.' } },
  { cat: 'jangkitan', text: { bm: 'Pakai but ketika bekerja di kawasan berair atau berlumpur untuk mengelakkan leptospirosis.', en: 'Wear boots in wet or muddy areas to avoid leptospirosis.' } },
  { cat: 'jangkitan', text: { bm: 'Antibiotik tidak menyembuhkan selesema — biarkan badan berehat dan minum air secukupnya.', en: 'Antibiotics do not cure colds — rest and drink enough fluids.' } },
  { cat: 'jangkitan', text: { bm: 'Berehat di rumah apabila sakit supaya tidak menjangkiti orang lain.', en: 'Stay home when sick so you do not infect others.' } },
  { cat: 'jangkitan', text: { bm: 'Golongan berisiko boleh bertanya doktor tentang vaksin influenza tahunan.', en: 'People at risk can ask their doctor about a yearly flu vaccine.' } },
  { cat: 'jangkitan', text: { bm: 'Pastikan rumah mempunyai pengudaraan yang baik — buka tingkap apabila boleh.', en: 'Keep your home well ventilated — open windows when you can.' } },

  /* Keselamatan ubat */
  { cat: 'ubat', text: { bm: 'Bawa semua ubat anda, termasuk suplemen dan ubat tradisional, semasa berjumpa doktor.', en: 'Bring all your medicines, including supplements and traditional remedies, to doctor visits.' } },
  { cat: 'ubat', text: { bm: 'Jangan berhenti atau mengubah dos ubat tanpa nasihat doktor atau ahli farmasi.', en: 'Do not stop or change medicine doses without advice from a doctor or pharmacist.' } },
  { cat: 'ubat', text: { bm: 'Gunakan kotak ubat mingguan atau penggera telefon supaya tidak terlupa.', en: 'Use a weekly pill box or phone alarm so you do not forget.' } },
  { cat: 'ubat', text: { bm: 'Simpan ubat di tempat sejuk dan kering, jauh daripada kanak-kanak.', en: 'Store medicines in a cool, dry place away from children.' } },
  { cat: 'ubat', text: { bm: 'Jangan berkongsi ubat preskripsi dengan orang lain.', en: 'Never share prescription medicines with others.' } },
  { cat: 'ubat', text: { bm: 'Semak nombor pendaftaran dan label keselamatan pada produk kesihatan sebelum membeli.', en: 'Check the registration number and security label on health products before buying.' } },
  { cat: 'ubat', text: { bm: 'Pulangkan ubat yang tamat tempoh ke farmasi untuk dilupuskan dengan selamat.', en: 'Return expired medicines to the pharmacy for safe disposal.' } },
  { cat: 'ubat', text: { bm: 'Tanya ahli farmasi jika anda tidak faham cara mengambil ubat.', en: 'Ask your pharmacist if you are unsure how to take a medicine.' } },
  { cat: 'ubat', text: { bm: 'Beritahu doktor jika anda pernah alah kepada mana-mana ubat.', en: 'Tell your doctor if you have ever been allergic to a medicine.' } },
  { cat: 'ubat', text: { bm: 'Banyak ubat selesema mengandungi paracetamol — jangan ambil dua produk serentak.', en: 'Many cold remedies contain paracetamol — do not take two at the same time.' } },

  /* Penuaan sihat */
  { cat: 'emas', text: { bm: 'Pasang lampu malam dan pemegang di bilik air untuk mencegah jatuh.', en: 'Install night lights and grab bars in the bathroom to prevent falls.' } },
  { cat: 'emas', text: { bm: 'Bangun perlahan-lahan dari katil atau kerusi untuk mengelakkan pening.', en: 'Get up slowly from bed or a chair to avoid dizziness.' } },
  { cat: 'emas', text: { bm: 'Senaman keseimbangan seperti berdiri sebelah kaki sambil berpaut boleh membantu mencegah jatuh.', en: 'Balance exercises such as standing on one leg while holding on can help prevent falls.' } },
  { cat: 'emas', text: { bm: 'Periksa penglihatan dan pendengaran secara berkala.', en: 'Have your eyesight and hearing checked regularly.' } },
  { cat: 'emas', text: { bm: 'Makan protein yang cukup seperti ikan, telur, tauhu dan kekacang untuk mengekalkan otot.', en: 'Eat enough protein like fish, eggs, tofu and legumes to maintain muscle.' } },
  { cat: 'emas', text: { bm: 'Minum air secukupnya walaupun tidak rasa dahaga — warga emas mudah mengalami dehidrasi.', en: 'Drink enough water even if not thirsty — older people dehydrate easily.' } },
  { cat: 'emas', text: { bm: 'Kekal aktif dalam aktiviti masyarakat dan keagamaan untuk kesihatan minda.', en: 'Stay involved in community and religious activities for a healthy mind.' } },
  { cat: 'emas', text: { bm: 'Minta doktor menyemak semua ubat anda sekurang-kurangnya setahun sekali.', en: 'Ask your doctor to review all your medicines at least once a year.' } },
  { cat: 'emas', text: { bm: 'Keliru yang berlaku secara tiba-tiba pada warga emas perlu diperiksa segera.', en: 'Sudden confusion in an older person needs urgent assessment.' } },
  { cat: 'emas', text: { bm: 'Membaca, berbual dan belajar perkara baharu membantu otak kekal aktif.', en: 'Reading, chatting and learning new things help keep the brain active.' } },

  /* Kesihatan persekitaran */
  { cat: 'persekitaran', text: { bm: 'Didihkan air minuman jika anda ragu tentang kebersihannya, terutamanya selepas banjir.', en: 'Boil drinking water if unsure it is clean, especially after floods.' } },
  { cat: 'persekitaran', text: { bm: 'Asingkan makanan mentah dan makanan masak untuk mengelakkan keracunan makanan.', en: 'Keep raw and cooked foods apart to prevent food poisoning.' } },
  { cat: 'persekitaran', text: { bm: 'Minum air dengan kerap dan berehat di tempat teduh semasa cuaca panas.', en: 'Drink water often and rest in the shade during hot weather.' } },
  { cat: 'persekitaran', text: { bm: 'Pakai pelindung telinga di tempat kerja yang bising.', en: 'Wear hearing protection in noisy workplaces.' } },
  { cat: 'persekitaran', text: { bm: 'Simpan racun dan bahan pencuci dalam bekas asal berlabel, jauh daripada kanak-kanak.', en: 'Keep poisons and cleaning products in their original labelled containers, away from children.' } },
  { cat: 'persekitaran', text: { bm: 'Jangan campurkan peluntur dengan bahan pencuci lain — ia boleh menghasilkan gas berbahaya.', en: 'Never mix bleach with other cleaners — it can produce dangerous gases.' } },
  { cat: 'persekitaran', text: { bm: 'Laraskan skrin komputer setinggi aras mata untuk mengelakkan sakit leher.', en: 'Set your computer screen at eye level to avoid neck pain.' } },
  { cat: 'persekitaran', text: { bm: 'Angkat barang dengan membengkokkan lutut dan memastikan belakang lurus.', en: 'Lift with your knees bent and your back straight.' } },
  { cat: 'persekitaran', text: { bm: 'Semasa jerebu, kurangkan aktiviti luar dan dapatkan nasihat jika anda menghidap asma atau penyakit jantung.', en: 'During haze, limit outdoor activity and seek advice if you have asthma or heart disease.' } },
  { cat: 'persekitaran', text: { bm: 'Buang sampah ke dalam tong bertutup supaya tidak menjadi tempat pembiakan tikus dan nyamuk.', en: 'Put rubbish in covered bins so it does not attract rats and mosquitoes.' } }
];
