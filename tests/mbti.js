/*
 * Tes MBTI (16 tipe kepribadian), disusun dalam bahasa sehari-hari.
 * 44 soal: 11 soal untuk tiap pasangan huruf (E/I, S/N, T/F, J/P).
 * Jumlah soal per pasangan sengaja ganjil supaya tidak ada hasil seri.
 *
 * Format tiap soal: [pertanyaan, [teks pilihan, kode], [teks pilihan, kode]]
 */
(function () {
  var ei = [
    ["Di acara yang ramai, kamu biasanya…", ["Mengobrol dengan banyak orang, termasuk yang baru dikenal", "E"], ["Mengobrol dengan beberapa orang yang sudah dikenal", "I"]],
    ["Setelah seharian bertemu banyak orang, kamu merasa…", ["Masih bersemangat, bahkan ingin lanjut berkumpul", "E"], ["Lelah dan butuh waktu sendiri untuk mengisi tenaga", "I"]],
    ["Saat menghadapi masalah, kamu lebih suka…", ["Membicarakannya dengan orang lain supaya pikiran lebih jernih", "E"], ["Memikirkannya sendiri dulu sebelum bercerita", "I"]],
    ["Di lingkungan baru, kamu biasanya…", ["Cepat menyapa dan memulai obrolan", "E"], ["Mengamati dulu sebelum ikut terlibat", "I"]],
    ["Akhir pekan yang ideal buatmu adalah…", ["Pergi keluar dan bertemu teman", "E"], ["Di rumah dengan kegiatan yang tenang", "I"]],
    ["Saat memikirkan sesuatu, kamu cenderung…", ["Berpikir sambil bicara", "E"], ["Berpikir dulu, baru bicara", "I"]],
    ["Lingkaran pertemananmu biasanya…", ["Luas, dari berbagai lingkungan", "E"], ["Tidak terlalu luas, tapi sangat dekat", "I"]],
    ["Dalam rapat atau diskusi, kamu biasanya…", ["Cepat menyampaikan pendapat", "E"], ["Lebih banyak mendengarkan, lalu bicara saat sudah yakin", "I"]],
    ["Orang yang baru mengenalmu biasanya melihatmu sebagai orang yang…", ["Terbuka dan mudah didekati", "E"], ["Tenang dan agak tertutup sampai sudah akrab", "I"]],
    ["Kamu lebih senang bekerja…", ["Bersama tim, sambil banyak bertukar ide", "E"], ["Sendiri, dengan sedikit gangguan", "I"]],
    ["Saat ada kabar gembira, kamu…", ["Segera membagikannya ke banyak orang", "E"], ["Menikmatinya dulu, lalu bercerita ke orang terdekat", "I"]]
  ];
  var sn = [
    ["Saat mempelajari hal baru, kamu lebih suka…", ["Contoh nyata dan langkah yang jelas", "S"], ["Gambaran besar dan konsep di baliknya", "N"]],
    ["Kamu lebih tertarik pada…", ["Apa yang sedang terjadi sekarang", "S"], ["Apa yang mungkin terjadi nanti", "N"]],
    ["Saat bercerita, kamu cenderung…", ["Menyebutkan detail dan urutan kejadian", "S"], ["Menyampaikan inti dan kesan keseluruhannya", "N"]],
    ["Kamu lebih percaya pada…", ["Pengalaman dan fakta yang sudah terbukti", "S"], ["Firasat dan pola yang kamu tangkap", "N"]],
    ["Orang lain lebih sering menyebutmu…", ["Realistis dan praktis", "S"], ["Imajinatif dan penuh ide", "N"]],
    ["Saat mengerjakan tugas, kamu lebih suka…", ["Memakai cara yang sudah terbukti berhasil", "S"], ["Mencoba cara baru yang belum pernah dipakai", "N"]],
    ["Kamu lebih menikmati obrolan tentang…", ["Hal-hal nyata sehari-hari", "S"], ["Gagasan, kemungkinan, dan masa depan", "N"]],
    ["Saat membaca petunjuk pemakaian, kamu…", ["Mengikutinya langkah demi langkah", "S"], ["Membaca sekilas, lalu mencari cara sendiri", "N"]],
    ["Kamu lebih mudah mengingat…", ["Fakta, angka, dan detail", "S"], ["Makna dan hubungan antarhal", "N"]],
    ["Saat melihat sebuah lukisan, kamu lebih dulu memperhatikan…", ["Warna, bentuk, dan teknik yang dipakai", "S"], ["Pesan atau makna yang ingin disampaikan", "N"]],
    ["Kamu lebih menghargai orang yang…", ["Masuk akal dan berpijak pada kenyataan", "S"], ["Kreatif dan punya visi", "N"]]
  ];
  var tf = [
    ["Saat mengambil keputusan penting, kamu lebih mengandalkan…", ["Logika dan pertimbangan untung-rugi", "T"], ["Perasaan dan dampaknya pada orang lain", "F"]],
    ["Saat teman bercerita tentang masalahnya, kamu cenderung…", ["Membantu mencari jalan keluar", "T"], ["Mendengarkan dan menunjukkan empati dulu", "F"]],
    ["Kamu lebih ingin dikenal sebagai orang yang…", ["Adil dan objektif", "T"], ["Hangat dan pengertian", "F"]],
    ["Saat ada kesalahan dalam pekerjaan tim, kamu…", ["Langsung menunjukkan letak kesalahannya", "T"], ["Memilih kata dengan hati-hati supaya tidak menyinggung", "F"]],
    ["Dalam perdebatan, yang lebih penting buatmu adalah…", ["Menemukan mana yang benar", "T"], ["Menjaga hubungan tetap baik", "F"]],
    ["Kamu lebih mudah diyakinkan oleh…", ["Argumen yang kuat dan masuk akal", "T"], ["Cerita yang menyentuh hati", "F"]],
    ["Saat menilai sebuah ide, kamu lebih dulu bertanya…", ["\"Apakah ini masuk akal dan efektif?\"", "T"], ["\"Bagaimana orang-orang akan terdampak?\"", "F"]],
    ["Menurutmu, kritik yang jujur…", ["Perlu disampaikan apa adanya, walau terdengar keras", "T"], ["Perlu disampaikan dengan lembut supaya bisa diterima", "F"]],
    ["Kamu lebih nyaman bekerja dengan atasan yang…", ["Tegas dan konsisten pada aturan", "T"], ["Peduli dan memperhatikan kondisi tim", "F"]],
    ["Saat harus menolak permintaan orang, kamu…", ["Menolak dengan jelas jika memang tidak masuk akal", "T"], ["Merasa tidak enak dan berusaha mencari jalan tengah", "F"]],
    ["Menurutmu, aturan sebaiknya…", ["Berlaku sama untuk semua orang", "T"], ["Mempertimbangkan keadaan tiap orang", "F"]]
  ];
  var jp = [
    ["Sebelum bepergian, kamu biasanya…", ["Menyusun rencana dan jadwal dengan jelas", "J"], ["Menentukan garis besarnya saja, sisanya lihat nanti", "P"]],
    ["Saat ada tenggat waktu, kamu…", ["Menyelesaikannya jauh sebelum tenggat", "J"], ["Bekerja paling efektif saat tenggat sudah dekat", "P"]],
    ["Kamu merasa lebih tenang saat…", ["Keputusan sudah diambil", "J"], ["Pilihan masih terbuka", "P"]],
    ["Meja kerja atau kamarmu biasanya…", ["Rapi dan teratur", "J"], ["Agak berantakan, tapi kamu tahu letak barang-barangnya", "P"]],
    ["Saat rencana mendadak berubah, kamu…", ["Perlu waktu untuk menyusun ulang rencana", "J"], ["Mudah menyesuaikan diri, bahkan bisa jadi seru", "P"]],
    ["Kamu lebih suka hari yang…", ["Terjadwal dan bisa diperkirakan", "J"], ["Mengalir dan penuh kejutan", "P"]],
    ["Saat mengerjakan beberapa tugas, kamu cenderung…", ["Menyelesaikan satu per satu sampai tuntas", "J"], ["Berpindah-pindah sesuai minat saat itu", "P"]],
    ["Bagimu, daftar tugas (to-do list) adalah…", ["Alat penting yang selalu dipakai", "J"], ["Kadang dibuat, tapi jarang diikuti", "P"]],
    ["Saat berbelanja, kamu biasanya…", ["Membawa daftar dan membeli sesuai rencana", "J"], ["Melihat-lihat dan memutuskan di tempat", "P"]],
    ["Orang lain lebih sering menyebutmu…", ["Teratur dan bisa diandalkan", "J"], ["Fleksibel dan mudah menyesuaikan diri", "P"]],
    ["Kamu lebih senang…", ["Menyelesaikan pekerjaan dulu, baru bersantai", "J"], ["Bersantai dulu, pekerjaan bisa sambil jalan", "P"]]
  ];

  // Soal disusun bergantian: E/I, S/N, T/F, J/P, lalu ulang.
  var questions = [];
  for (var i = 0; i < ei.length; i++) {
    [ei, sn, tf, jp].forEach(function (group) {
      var q = group[i];
      questions.push({ prompt: q[0], options: [{ text: q[1][0], code: q[1][1] }, { text: q[2][0], code: q[2][1] }] });
    });
  }

  function type(name, nameAlt, summary, overview, strengths, challenges, tips) {
    return {
      name: name,
      nameAlt: nameAlt,
      summary: summary,
      sections: [
        { title: "Gambaran umum", text: overview },
        { title: "Kekuatan khas", tone: "strength", list: strengths },
        { title: "Tantangan khas", tone: "weakness", list: challenges },
        { title: "Tips bertumbuh", list: tips }
      ]
    };
  }

  window.TESTS.push({
    id: "mbti",
    title: "Tes MBTI",
    subtitle: "Kenali tipe kepribadianmu dari 16 kombinasi empat pasang kecenderungan.",
    duration: "8–10 menit",
    theme: { light: "var(--raspberry)", text: "var(--putih)" },
    intro: "Tes ini memetakan kecenderunganmu pada empat pasang sifat: dari mana kamu mendapat energi, bagaimana kamu menangkap informasi, bagaimana kamu mengambil keputusan, dan bagaimana kamu mengatur hidup sehari-hari. Gabungan keempatnya membentuk salah satu dari 16 tipe kepribadian.",
    instructions: [
      "Ada 44 nomor, masing-masing berisi 2 pilihan. Pilih SATU yang paling menggambarkan dirimu.",
      "Tidak ada jawaban yang benar atau salah. Setiap tipe punya kekuatan dan tantangannya sendiri.",
      "Jawab berdasarkan kebiasaanmu sehari-hari, bukan yang kamu inginkan atau yang diharapkan orang lain.",
      "Kalau keduanya terasa cocok, pilih yang lebih sering terjadi. Kalau bingung, pilih yang paling cepat terlintas."
    ],
    resultNoun: "Tipe kepribadian",
    readingGuide: "Persentase menunjukkan seberapa kuat kecenderunganmu di tiap pasangan. Kalau angkanya hampir seimbang (misalnya 55% dan 45%), kamu cukup luwes di kedua sisi, dan huruf tersebut bisa berbeda saat tes diulang.",
    scoring: { type: "dimensions", dimensions: [["E", "I"], ["S", "N"], ["T", "F"], ["J", "P"]] },
    attributionBeforeDetails: true,
    attribution: "Konsep 16 tipe kepribadian berasal dari Myers-Briggs Type Indicator (MBTI), yang dikembangkan dari teori tipe psikologis Carl Jung. Soal di tes ini disusun sendiri dan bukan instrumen resmi MBTI.",
    categories: [
      { code: "E", name: "Extraversion", nameAlt: "Ekstrovert", color: "var(--d-koral)", sections: [
        { title: "Artinya", text: "Kamu cenderung mendapat energi dari interaksi dan kegiatan di luar diri. Kamu lebih mudah berpikir sambil berbicara." },
        { title: "Ciri-cirinya", list: ["Senang bertemu dan mengobrol dengan banyak orang.", "Cepat bertindak dan menyampaikan pendapat.", "Merasa jenuh jika terlalu lama sendirian."] }
      ]},
      { code: "I", name: "Introversion", nameAlt: "Introvert", color: "var(--d-plum)", sections: [
        { title: "Artinya", text: "Kamu cenderung mendapat energi dari waktu tenang dan dunia batinmu. Kamu lebih suka berpikir dulu sebelum berbicara." },
        { title: "Ciri-cirinya", list: ["Nyaman dengan sedikit teman yang dekat.", "Lebih banyak mendengarkan dan mengamati.", "Butuh waktu sendiri setelah banyak berinteraksi."] }
      ]},
      { code: "S", name: "Sensing", nameAlt: "Konkret", color: "var(--d-kuning)", sections: [
        { title: "Artinya", text: "Kamu cenderung memperhatikan fakta, detail, dan hal-hal nyata yang bisa dilihat dan dialami." },
        { title: "Ciri-cirinya", list: ["Praktis dan realistis.", "Teliti dan ingat detail.", "Lebih percaya pada pengalaman daripada teori."] }
      ]},
      { code: "N", name: "Intuition", nameAlt: "Intuitif", color: "var(--d-raspberry)", sections: [
        { title: "Artinya", text: "Kamu cenderung memperhatikan pola, makna, dan kemungkinan di balik apa yang terlihat." },
        { title: "Ciri-cirinya", list: ["Imajinatif dan kaya ide.", "Fokus pada gambaran besar dan masa depan.", "Senang dengan hal baru dan konsep yang abstrak."] }
      ]},
      { code: "T", name: "Thinking", nameAlt: "Logis", color: "var(--d-plum)", sections: [
        { title: "Artinya", text: "Kamu cenderung mengambil keputusan berdasarkan logika, prinsip, dan pertimbangan yang objektif." },
        { title: "Ciri-cirinya", list: ["Mengutamakan keadilan dan konsistensi.", "Lugas saat memberi pendapat.", "Menimbang untung-rugi sebelum memutuskan."] }
      ]},
      { code: "F", name: "Feeling", nameAlt: "Perasa", color: "var(--d-koral)", sections: [
        { title: "Artinya", text: "Kamu cenderung mengambil keputusan berdasarkan nilai-nilai pribadi dan dampaknya pada orang lain." },
        { title: "Ciri-cirinya", list: ["Peka terhadap perasaan orang lain.", "Mengutamakan keharmonisan.", "Mudah berempati dan menghargai orang."] }
      ]},
      { code: "J", name: "Judging", nameAlt: "Terstruktur", color: "var(--d-raspberry)", sections: [
        { title: "Artinya", text: "Kamu cenderung menyukai keteraturan, rencana yang jelas, dan keputusan yang tuntas." },
        { title: "Ciri-cirinya", list: ["Senang membuat jadwal dan daftar.", "Menyelesaikan tugas sebelum tenggat.", "Merasa tenang saat semuanya sudah pasti."] }
      ]},
      { code: "P", name: "Perceiving", nameAlt: "Fleksibel", color: "var(--d-kuning)", sections: [
        { title: "Artinya", text: "Kamu cenderung fleksibel, terbuka pada banyak pilihan, dan suka menyesuaikan diri dengan keadaan." },
        { title: "Ciri-cirinya", list: ["Mudah beradaptasi dengan perubahan.", "Senang mencoba hal baru secara spontan.", "Lebih bersemangat saat tenggat sudah dekat."] }
      ]}
    ],
    types: {
      ISTJ: type("The Duty Fulfiller", "Si Pengemban Tugas",
        "Kamu cenderung teliti, bertanggung jawab, dan memegang teguh komitmen. Orang bisa mengandalkanmu untuk menyelesaikan apa yang sudah disepakati.",
        "Kamu menghargai ketertiban, aturan yang jelas, dan cara yang sudah terbukti berhasil. Kamu bekerja tekun, memperhatikan detail, dan merasa puas saat tugas selesai dengan benar.",
        ["Bisa diandalkan dan konsisten menepati janji.", "Teliti dan rapi dalam bekerja.", "Tenang dan logis saat menghadapi masalah praktis."],
        ["Sulit menerima perubahan mendadak atau cara yang belum teruji.", "Bisa terlihat kaku atau terlalu serius.", "Jarang mengungkapkan perasaan, sehingga terkesan dingin."],
        ["Coba cara baru dalam skala kecil dulu.", "Ungkapkan apresiasi dan perasaanmu secara langsung.", "Ingat bahwa orang lain bisa mencapai hasil yang baik dengan cara berbeda."]),
      ISFJ: type("The Nurturer", "Si Pemelihara",
        "Kamu cenderung hangat, setia, dan penuh perhatian. Kamu senang merawat orang lain lewat tindakan nyata.",
        "Kamu peka terhadap kebutuhan orang di sekitarmu dan ingat detail kecil tentang mereka. Kamu bekerja tekun di balik layar, serta menghargai tradisi dan suasana yang harmonis.",
        ["Penuh perhatian dan sigap membantu.", "Setia dan bertanggung jawab.", "Ingat detail penting tentang orang lain."],
        ["Sulit berkata tidak, sehingga mudah kewalahan.", "Cenderung memendam kebutuhan dan perasaan sendiri.", "Kurang nyaman dengan perubahan dan konflik."],
        ["Latih menolak dengan sopan saat bebanmu sudah penuh.", "Sampaikan kebutuhanmu, jangan menunggu orang lain menebak.", "Sisihkan waktu untuk merawat dirimu sendiri."]),
      INFJ: type("The Protector", "Si Pelindung",
        "Kamu cenderung reflektif, berprinsip, dan peka terhadap perasaan orang lain. Kamu ingin hidupmu bermakna dan membawa kebaikan.",
        "Kamu sering bisa menangkap hal yang tidak diucapkan orang lain. Kamu punya nilai-nilai yang kuat dan gambaran tentang bagaimana sesuatu seharusnya, lalu bekerja dengan tenang dan tekun untuk mewujudkannya.",
        ["Berwawasan dalam dan memahami orang dengan baik.", "Teguh pada nilai dan tujuan.", "Menginspirasi lewat ketulusan."],
        ["Mudah lelah secara emosional karena ikut merasakan beban orang lain.", "Perfeksionis dan keras pada diri sendiri.", "Sulit membuka diri sepenuhnya, bahkan pada orang dekat."],
        ["Jaga batas supaya tidak terkuras oleh masalah orang lain.", "Terima bahwa tidak semua hal harus ideal.", "Bagikan isi pikiranmu, jangan hanya disimpan sendiri."]),
      INTJ: type("The Scientist", "Si Ilmuwan",
        "Kamu cenderung mandiri, analitis, dan berpikir jauh ke depan. Kamu senang menyusun strategi untuk mewujudkan gagasanmu.",
        "Kamu melihat pola dan kemungkinan, lalu merancang cara paling efektif untuk mencapainya. Kamu menetapkan standar tinggi, terutama untuk dirimu sendiri, dan tidak mudah terpengaruh pendapat orang.",
        ["Berpikir strategis dan visioner.", "Mandiri dan tegas pada tujuan.", "Mampu memecahkan masalah yang rumit."],
        ["Bisa terkesan dingin atau merasa paling benar.", "Kurang sabar terhadap hal yang dianggap tidak efisien.", "Cenderung mengabaikan sisi perasaan dalam keputusan."],
        ["Jelaskan alasan di balik idemu supaya orang lain bisa ikut.", "Perhatikan perasaan orang yang terdampak keputusanmu.", "Hargai masukan, termasuk dari yang berbeda pendapat."]),
      ISTP: type("The Mechanic", "Si Mekanik",
        "Kamu cenderung tenang, praktis, dan cekatan. Kamu senang memahami cara kerja sesuatu dan langsung memperbaikinya.",
        "Kamu belajar paling baik dengan mencoba sendiri. Kamu tetap tenang saat keadaan darurat, cepat menemukan solusi praktis, dan menghargai kebebasan untuk bekerja dengan caramu sendiri.",
        ["Tenang dan sigap saat ada masalah.", "Terampil dan praktis.", "Fleksibel dan mudah beradaptasi."],
        ["Mudah bosan dengan rutinitas dan rencana jangka panjang.", "Jarang mengungkapkan perasaan.", "Bisa mengambil risiko tanpa banyak pertimbangan."],
        ["Buat rencana sederhana untuk tujuan jangka panjang.", "Beri tahu orang terdekat apa yang kamu rasakan.", "Pertimbangkan akibatnya sebelum mengambil risiko besar."]),
      ISFP: type("The Artist", "Si Seniman",
        "Kamu cenderung lembut, peka, dan menghargai keindahan. Kamu menjalani hidup sesuai nilai-nilai pribadimu.",
        "Kamu menikmati saat ini dan peka terhadap suasana, warna, suara, dan perasaan. Kamu ramah dan rendah hati, tidak suka memaksakan kehendak, dan sering mengekspresikan diri lewat tindakan atau karya.",
        ["Peka, hangat, dan tulus.", "Kreatif dengan selera estetika yang baik.", "Fleksibel dan tidak menghakimi."],
        ["Menghindari konflik sampai masalah menumpuk.", "Mudah tersinggung oleh kritik.", "Kurang suka perencanaan jangka panjang."],
        ["Sampaikan ketidaksetujuan lebih awal, dengan caramu yang lembut.", "Lihat kritik sebagai masukan, bukan penilaian atas dirimu.", "Tetapkan satu atau dua tujuan jangka panjang yang bermakna."]),
      INFP: type("The Idealist", "Si Idealis",
        "Kamu cenderung idealis, setia pada nilai, dan penuh empati. Kamu ingin hidup selaras dengan apa yang kamu yakini.",
        "Kamu punya dunia batin yang kaya dan imajinatif. Kamu ingin memahami orang lain dan membantu mereka berkembang. Kamu tampak tenang dan santai, tapi sangat teguh jika nilai-nilaimu disinggung.",
        ["Empati yang dalam dan tulus.", "Kreatif dan penuh imajinasi.", "Setia pada prinsip dan orang-orang yang disayang."],
        ["Mudah kecewa saat kenyataan jauh dari harapan.", "Sulit menyelesaikan urusan praktis yang membosankan.", "Menyimpan perasaan terlalu lama."],
        ["Pecah tujuan besar menjadi langkah kecil yang nyata.", "Rayakan kemajuan, bukan hanya hasil yang sempurna.", "Ungkapkan perasaanmu sebelum menumpuk."]),
      INTP: type("The Thinker", "Si Pemikir",
        "Kamu cenderung logis, ingin tahu, dan senang menganalisis. Kamu menikmati gagasan dan teori yang menantang pikiran.",
        "Kamu ingin memahami bagaimana sesuatu bekerja sampai ke dasarnya. Kamu mandiri dalam berpikir, cepat melihat celah dalam argumen, dan lebih tertarik pada ide daripada urusan sehari-hari.",
        ["Analitis dan objektif.", "Kreatif dalam memecahkan masalah rumit.", "Mandiri dan terbuka pada ide baru."],
        ["Sering larut dalam pikiran dan lupa urusan praktis.", "Kurang peka terhadap perasaan orang lain.", "Menunda karena terus menyempurnakan gagasan."],
        ["Tetapkan batas waktu untuk berpikir, lalu mulai bertindak.", "Sampaikan idemu dengan bahasa yang mudah dipahami.", "Tanyakan perasaan orang lain, bukan hanya pendapatnya."]),
      ESTP: type("The Doer", "Si Pelaku",
        "Kamu cenderung energik, berani, dan suka beraksi. Kamu cepat bertindak dan menikmati tantangan langsung.",
        "Kamu hidup di saat ini dan belajar lewat pengalaman. Kamu pandai membaca situasi, cepat mengambil keputusan, dan suka membuat sesuatu terjadi, bukan hanya membicarakannya.",
        ["Berani dan cepat bertindak.", "Praktis dan pandai mencari jalan keluar.", "Mudah bergaul dan menyenangkan."],
        ["Kurang sabar dengan teori dan perencanaan panjang.", "Bisa bertindak gegabah.", "Mudah bosan dengan rutinitas."],
        ["Ambil jeda sebentar sebelum membuat keputusan besar.", "Pikirkan dampak jangka panjang dari pilihanmu.", "Tuntaskan komitmen walau sudah tidak seru lagi."]),
      ESFP: type("The Performer", "Si Penghibur",
        "Kamu cenderung ceria, spontan, dan hangat. Kamu senang membuat orang di sekitarmu merasa gembira.",
        "Kamu menikmati hidup, orang-orang, dan pengalaman baru. Kamu peka terhadap suasana hati orang lain, mudah menghidupkan suasana, dan suka membantu dengan cara yang nyata.",
        ["Hangat, ramah, dan murah hati.", "Spontan dan menyenangkan.", "Praktis dalam membantu orang lain."],
        ["Mudah terdistraksi dan menunda hal yang membosankan.", "Kurang suka perencanaan jangka panjang.", "Menghindari pembicaraan yang berat atau konflik."],
        ["Gunakan pengingat untuk tugas dan tenggat penting.", "Sisihkan waktu untuk merencanakan keuangan dan masa depan.", "Hadapi masalah lebih awal sebelum membesar."]),
      ENFP: type("The Inspirer", "Si Inspirator",
        "Kamu cenderung antusias, kreatif, dan penuh ide. Kamu senang melihat potensi dalam diri orang lain dan dalam setiap kesempatan.",
        "Kamu mudah bersemangat terhadap ide dan orang baru. Kamu hangat, ekspresif, dan pandai menyemangati orang. Bagimu, hidup penuh kemungkinan yang menarik untuk dijelajahi.",
        ["Antusias dan menularkan semangat.", "Kreatif dan kaya ide.", "Peka dan mudah memahami orang lain."],
        ["Mudah memulai, tapi sulit menuntaskan.", "Kurang teliti pada detail.", "Mudah kewalahan saat terlalu banyak yang ingin dikerjakan."],
        ["Pilih beberapa prioritas dan tuntaskan sebelum mengambil yang baru.", "Minta bantuan orang yang teliti untuk urusan detail.", "Sisihkan waktu tenang untuk mengisi ulang energi."]),
      ENTP: type("The Visionary", "Si Visioner",
        "Kamu cenderung cerdas, banyak akal, dan suka tantangan. Kamu senang menemukan cara baru untuk melakukan sesuatu.",
        "Kamu cepat menangkap peluang dan melihat masalah dari berbagai sisi. Kamu suka berdiskusi dan berdebat untuk menguji ide, dan mudah bosan jika harus mengikuti cara yang sama terus-menerus.",
        ["Inovatif dan cepat berpikir.", "Pandai berargumen dan meyakinkan orang.", "Mudah beradaptasi dengan situasi baru."],
        ["Mudah bosan setelah bagian yang menantang selesai.", "Suka berdebat sampai menyinggung orang lain.", "Kurang konsisten dengan rutinitas dan detail."],
        ["Tuntaskan proyek, atau serahkan bagian akhirnya dengan jelas.", "Bedakan diskusi untuk menguji ide dengan obrolan yang menyentuh perasaan.", "Bangun kebiasaan kecil untuk urusan rutin."]),
      ESTJ: type("The Guardian", "Si Penjaga",
        "Kamu cenderung tegas, terorganisasi, dan bertanggung jawab. Kamu senang memastikan segala sesuatu berjalan sesuai rencana.",
        "Kamu menghargai aturan, struktur, dan hasil yang jelas. Kamu cepat mengambil alih kendali saat dibutuhkan, mengatur orang dan sumber daya dengan efisien, dan memegang teguh komitmen.",
        ["Pemimpin yang terorganisasi.", "Tegas dan bisa diandalkan.", "Jujur dan lugas."],
        ["Bisa terlalu kaku pada aturan.", "Kurang sabar dengan cara yang berbeda.", "Kurang memperhatikan perasaan saat mengejar hasil."],
        ["Dengarkan alasan orang lain sebelum menilai.", "Beri ruang untuk cara yang berbeda selama tujuannya tercapai.", "Sampaikan penghargaan, bukan hanya koreksi."]),
      ESFJ: type("The Caregiver", "Si Pengasuh",
        "Kamu cenderung hangat, ramah, dan senang melayani. Kamu ingin semua orang di sekitarmu merasa diterima dan diperhatikan.",
        "Kamu peduli pada keharmonisan dan kebutuhan orang lain. Kamu teratur, bertanggung jawab, dan sering menjadi orang yang menyatukan keluarga atau kelompok.",
        ["Perhatian dan suka menolong.", "Setia dan bertanggung jawab.", "Pandai menjaga hubungan dan suasana."],
        ["Terlalu memikirkan pendapat orang lain.", "Mudah terluka saat tidak dihargai.", "Sulit menghadapi konflik secara langsung."],
        ["Ingat bahwa nilai dirimu tidak ditentukan oleh pujian orang.", "Sampaikan kebutuhanmu dengan jujur.", "Beri waktu juga untuk dirimu sendiri."]),
      ENFJ: type("The Giver", "Si Pemberi",
        "Kamu cenderung hangat, karismatik, dan peduli pada perkembangan orang lain. Kamu senang menyatukan dan menggerakkan orang.",
        "Kamu mudah memahami apa yang dibutuhkan orang lain dan pandai menyampaikannya dengan kata-kata yang menyentuh. Kamu senang membantu orang bertumbuh dan sering menjadi penggerak dalam kelompok.",
        ["Komunikatif dan menginspirasi.", "Empatik dan peduli.", "Pandai membangun kerja sama."],
        ["Terlalu fokus pada orang lain sampai lupa diri sendiri.", "Sulit menerima kritik atau penolakan.", "Kadang terlalu ikut campur, walau niatnya baik."],
        ["Tanyakan dulu apakah bantuanmu dibutuhkan.", "Jaga waktu dan energi untuk kebutuhanmu sendiri.", "Lihat kritik sebagai masukan, bukan penolakan atas dirimu."]),
      ENTJ: type("The Executive", "Si Eksekutif",
        "Kamu cenderung tegas, ambisius, dan berpikir strategis. Kamu senang memimpin dan mewujudkan tujuan besar.",
        "Kamu cepat melihat apa yang perlu diperbaiki dan bagaimana caranya. Kamu suka mengatur orang dan rencana untuk mencapai hasil, serta menghargai kemampuan dan efisiensi.",
        ["Pemimpin yang tegas dan percaya diri.", "Strategis dan berorientasi hasil.", "Efisien dan terorganisasi."],
        ["Bisa terkesan mendominasi atau tidak sabar.", "Kurang memperhatikan perasaan orang lain.", "Sulit beristirahat dan cenderung gila kerja."],
        ["Libatkan orang lain dalam keputusan, bukan hanya memberi arahan.", "Tunjukkan penghargaan atas usaha, bukan hanya hasil.", "Jadwalkan waktu istirahat dengan sengaja."])
    },
    questions: questions
  });
})();
