/*
 * Tes Big Five (OCEAN), diadaptasi dari IPIP Big-Five Factor Markers (50 butir,
 * Goldberg, 1992) dalam International Personality Item Pool (ipip.ori.org),
 * yang berstatus domain publik.
 *
 * Format tiap soal: [pernyataan, kode sifat, arah]
 *   arah  1 = makin sesuai, makin tinggi skornya
 *   arah -1 = dibalik (makin sesuai, makin rendah skornya)
 * Faktor IPIP "Emotional Stability" dipakai dengan arah terbalik sebagai N (Neuroticism).
 */
(function () {
  var items = {
    E: [
      ["Aku sering menjadi pusat keceriaan saat berkumpul.", 1],
      ["Aku tidak banyak bicara.", -1],
      ["Aku merasa nyaman berada di antara banyak orang.", 1],
      ["Aku lebih suka berada di belakang daripada tampil di depan.", -1],
      ["Aku biasanya yang memulai obrolan.", 1],
      ["Aku sering merasa tidak punya banyak hal untuk dibicarakan.", -1],
      ["Di sebuah acara, aku mengobrol dengan banyak orang yang berbeda.", 1],
      ["Aku tidak suka menarik perhatian orang kepadaku.", -1],
      ["Aku tidak keberatan menjadi pusat perhatian.", 1],
      ["Aku cenderung diam di depan orang yang belum kukenal.", -1]
    ],
    A: [
      ["Aku kurang peduli pada orang lain.", -1],
      ["Aku tertarik untuk mengenal orang lain.", 1],
      ["Aku suka merendahkan orang lain.", -1],
      ["Aku bersimpati pada perasaan orang lain.", 1],
      ["Aku tidak tertarik dengan masalah orang lain.", -1],
      ["Aku berhati lembut.", 1],
      ["Sebenarnya aku tidak terlalu tertarik pada orang lain.", -1],
      ["Aku menyempatkan waktu untuk orang lain.", 1],
      ["Aku bisa ikut merasakan emosi orang lain.", 1],
      ["Aku membuat orang lain merasa nyaman di dekatku.", 1]
    ],
    C: [
      ["Aku selalu mempersiapkan segala sesuatu dengan baik.", 1],
      ["Aku sering meninggalkan barang-barangku di mana-mana.", -1],
      ["Aku memperhatikan detail.", 1],
      ["Aku sering membuat segala sesuatu jadi berantakan.", -1],
      ["Aku langsung mengerjakan tugas tanpa menunda.", 1],
      ["Aku sering lupa mengembalikan barang ke tempatnya.", -1],
      ["Aku suka keteraturan.", 1],
      ["Aku suka menghindari tanggung jawabku.", -1],
      ["Aku mengikuti jadwal.", 1],
      ["Aku menuntut ketelitian tinggi dalam pekerjaanku.", 1]
    ],
    N: [
      ["Aku mudah merasa stres.", 1],
      ["Hampir setiap saat aku merasa santai.", -1],
      ["Aku sering khawatir tentang banyak hal.", 1],
      ["Aku jarang merasa sedih atau murung.", -1],
      ["Aku mudah merasa terusik atau gelisah.", 1],
      ["Aku mudah merasa kesal atau sedih.", 1],
      ["Suasana hatiku sering berganti.", 1],
      ["Suasana hatiku sering naik-turun dengan tajam.", 1],
      ["Aku mudah jengkel.", 1],
      ["Aku sering merasa murung.", 1]
    ],
    O: [
      ["Kosakataku kaya.", 1],
      ["Aku kesulitan memahami gagasan yang abstrak.", -1],
      ["Imajinasiku hidup dan kaya.", 1],
      ["Aku tidak tertarik pada gagasan yang abstrak.", -1],
      ["Aku punya ide-ide yang bagus.", 1],
      ["Imajinasiku tidak terlalu kuat.", -1],
      ["Aku cepat memahami sesuatu.", 1],
      ["Aku suka memakai kata-kata yang jarang dipakai orang.", 1],
      ["Aku meluangkan waktu untuk merenungkan berbagai hal.", 1],
      ["Kepalaku penuh dengan ide.", 1]
    ]
  };

  var scale = ["Sangat tidak sesuai", "Tidak sesuai", "Netral", "Sesuai", "Sangat sesuai"];

  // Soal disusun bergantian: E, A, C, N, O, lalu ulang (seperti urutan IPIP).
  var questions = [];
  for (var i = 0; i < 10; i++) {
    ["E", "A", "C", "N", "O"].forEach(function (code) {
      var it = items[code][i];
      questions.push({
        section: "Seberapa sesuai denganmu?",
        prompt: it[0],
        code: code,
        reverse: it[1] === -1,
        options: scale.map(function (label) { return { text: label }; })
      });
    });
  }

  function band(summary, traits, strengths, challenges) {
    return { summary: summary, traits: traits, strengths: strengths, challenges: challenges };
  }

  window.TESTS.push({
    id: "big-five",
    title: "Tes Big Five",
    subtitle: "Lihat profil lima sifat utama kepribadianmu: Openness, Conscientiousness, Extraversion, Agreeableness, dan Neuroticism.",
    duration: "8–10 menit",
    theme: { light: "var(--plum)", text: "var(--putih)", dark: "#6B2D57" },
    shuffleOptions: false,
    intro: "Big Five adalah model kepribadian yang paling banyak dipakai dalam penelitian psikologi. Tes ini tidak mengelompokkanmu ke dalam satu tipe, tapi memetakan seberapa kuat kelima sifat utama ada dalam dirimu.",
    instructions: [
      "Ada 50 pernyataan. Pilih seberapa sesuai setiap pernyataan dengan dirimu, dari \"Sangat tidak sesuai\" sampai \"Sangat sesuai\".",
      "Tidak ada jawaban yang benar atau salah. Setiap sifat punya kekuatan dan tantangannya sendiri.",
      "Jawab berdasarkan dirimu sehari-hari saat ini, bukan yang kamu inginkan atau yang diharapkan orang lain.",
      "Pilih \"Netral\" hanya kalau benar-benar tidak condong ke mana pun."
    ],
    resultNoun: "Sifat paling menonjol",
    profileTitle: "Profil lima sifat",
    detailsTitle: "Penjelasan tiap sifat",
    balancedTitle: "Profil seimbang",
    balancedText: "Skor kelima sifatmu sama, jadi tidak ada yang lebih menonjol. Baca penjelasan tiap sifat di bawah untuk melihat gambaran dirimu.",
    readingGuide: "Persentase menunjukkan posisimu di rentang skala: 0% berarti selalu memilih ujung terendah, 100% ujung tertinggi. Rendah 0–39%, Sedang 40–60%, Tinggi 61–100%. Angka ini bukan perbandingan dengan orang lain, dan tidak ada sifat yang lebih baik daripada yang lain.",
    scoring: {
      type: "likert",
      scale: scale,
      bands: [
        { key: "low", label: "Rendah", max: 39 },
        { key: "mid", label: "Sedang", max: 60 },
        { key: "high", label: "Tinggi", max: 100 }
      ]
    },
    attributionBeforeDetails: true,
    attribution: "Butir soal diadaptasi dari IPIP Big-Five Factor Markers (Goldberg, 1992) dalam International Personality Item Pool (ipip.ori.org), yang berstatus domain publik.",
    categories: [
      {
        code: "O", name: "Openness", nameAlt: "Keterbukaan", color: "var(--d-raspberry)",
        about: "Seberapa besar minatmu pada ide baru, imajinasi, dan hal-hal yang belum pernah dicoba.",
        bands: {
          high: band("Kamu cenderung imajinatif, ingin tahu, dan senang dengan ide-ide baru.",
            ["Senang belajar dan menjelajahi hal baru.", "Menikmati gagasan, seni, atau diskusi yang mendalam.", "Mudah melihat sesuatu dari sudut pandang berbeda."],
            ["Kreatif dan kaya ide.", "Cepat beradaptasi dengan hal baru."],
            ["Mudah bosan dengan rutinitas.", "Kadang terlalu larut dalam ide sampai lupa urusan praktis."]),
          mid: band("Kamu terbuka pada hal baru, tapi tetap menghargai cara yang sudah biasa.",
            ["Mau mencoba hal baru jika manfaatnya jelas.", "Menikmati ide, tapi tetap berpijak pada hal praktis.", "Bisa menyesuaikan diri dengan rutinitas maupun perubahan."],
            ["Seimbang antara kreativitas dan kepraktisan.", "Mudah nyambung dengan orang yang kreatif maupun yang praktis."],
            ["Kadang ragu kapan harus mencoba hal baru.", "Bisa melewatkan peluang karena memilih yang aman."]),
          low: band("Kamu cenderung praktis, realistis, dan nyaman dengan hal yang sudah dikenal.",
            ["Lebih suka cara yang sudah terbukti.", "Fokus pada hal nyata daripada teori.", "Tidak terlalu tertarik pada hal yang abstrak."],
            ["Praktis dan berpijak pada kenyataan.", "Konsisten dan bisa diandalkan dalam rutinitas."],
            ["Kurang nyaman dengan perubahan atau ide yang tidak biasa.", "Bisa melewatkan cara baru yang lebih baik."])
        }
      },
      {
        code: "C", name: "Conscientiousness", nameAlt: "Kesungguhan", color: "var(--d-plum)",
        about: "Seberapa teratur, teliti, dan bertanggung jawab kamu dalam menjalani tugas dan tujuan.",
        bands: {
          high: band("Kamu cenderung teratur, teliti, dan bisa diandalkan.",
            ["Merencanakan sesuatu sebelum bertindak.", "Menyelesaikan tugas tepat waktu.", "Menjaga barang dan pekerjaan tetap rapi."],
            ["Disiplin dan bertanggung jawab.", "Hasil kerjanya teliti dan bisa dipercaya."],
            ["Bisa terlalu perfeksionis.", "Sulit bersantai kalau ada yang belum beres."]),
          mid: band("Kamu cukup teratur, tapi tetap bisa santai dan fleksibel.",
            ["Merencanakan hal yang penting, tapi tidak semuanya.", "Menyelesaikan tugas, kadang mendekati tenggat.", "Rapi untuk hal-hal yang penting buatmu."],
            ["Seimbang antara disiplin dan fleksibilitas.", "Tidak mudah stres saat rencana berubah."],
            ["Kadang menunda hal yang kurang menarik.", "Konsistensimu bisa naik-turun tergantung suasana."]),
          low: band("Kamu cenderung spontan, santai, dan tidak terlalu terikat jadwal.",
            ["Lebih suka mengalir daripada membuat rencana.", "Sering mengerjakan sesuatu mendekati tenggat.", "Barang dan jadwal kadang kurang teratur."],
            ["Fleksibel dan mudah menyesuaikan diri.", "Santai menghadapi perubahan mendadak."],
            ["Mudah menunda dan lupa tugas.", "Orang lain bisa menganggapmu kurang bisa diandalkan."])
        }
      },
      {
        code: "E", name: "Extraversion", nameAlt: "Ekstraversi", color: "var(--d-kuning)",
        about: "Seberapa besar kamu mendapat energi dari interaksi sosial dan keramaian.",
        bands: {
          high: band("Kamu cenderung ramah, aktif, dan bersemangat di tengah orang banyak.",
            ["Mudah memulai obrolan dengan siapa saja.", "Senang menjadi bagian dari keramaian.", "Nyaman tampil dan menjadi pusat perhatian."],
            ["Mudah membangun relasi.", "Menularkan semangat ke orang di sekitar."],
            ["Bisa terlalu banyak bicara dan kurang mendengarkan.", "Mudah jenuh saat harus lama sendirian."]),
          mid: band("Kamu nyaman bergaul, tapi juga menikmati waktu sendiri.",
            ["Bisa mengobrol santai, tapi tidak selalu memulai.", "Menikmati keramaian dalam takaran yang pas.", "Butuh waktu sendiri setelah banyak berinteraksi."],
            ["Bisa menyesuaikan diri di situasi ramai maupun tenang.", "Bisa berbicara dan mendengarkan sama baiknya."],
            ["Kadang sulit menentukan kapan perlu bergaul atau menyendiri.", "Energi sosialmu bisa cepat habis di acara yang panjang."]),
          low: band("Kamu cenderung tenang, pendiam, dan lebih nyaman dalam lingkup kecil.",
            ["Lebih suka mengobrol dengan sedikit orang yang dekat.", "Tidak suka menjadi pusat perhatian.", "Butuh waktu untuk akrab dengan orang baru."],
            ["Pendengar yang baik.", "Fokus dan nyaman bekerja mandiri."],
            ["Bisa dianggap tertutup atau dingin.", "Kurang terlihat, sehingga idemu kadang terlewat."])
        }
      },
      {
        code: "A", name: "Agreeableness", nameAlt: "Keramahan", color: "var(--d-koral)",
        about: "Seberapa besar kepedulian, kehangatan, dan keinginanmu menjaga hubungan baik dengan orang lain.",
        bands: {
          high: band("Kamu cenderung hangat, peduli, dan mudah berempati.",
            ["Mudah ikut merasakan perasaan orang lain.", "Senang membantu dan meluangkan waktu untuk orang lain.", "Membuat orang di sekitarmu merasa nyaman."],
            ["Mudah dipercaya dan disukai.", "Pandai menjaga keharmonisan."],
            ["Sulit menolak permintaan orang.", "Cenderung mengalah demi menghindari konflik."]),
          mid: band("Kamu peduli pada orang lain, tapi tetap bisa tegas saat perlu.",
            ["Mau membantu, tapi tetap menjaga batas.", "Berempati, tapi tidak mudah terbawa perasaan.", "Bisa menyampaikan ketidaksetujuan dengan sopan."],
            ["Seimbang antara peduli dan tegas.", "Bisa bekerja sama tanpa kehilangan pendirian."],
            ["Kadang ragu antara mengalah atau bertahan.", "Sikapmu bisa terasa berbeda-beda tergantung orangnya."]),
          low: band("Kamu cenderung lugas, kritis, dan lebih fokus pada tujuan daripada perasaan.",
            ["Berani menyampaikan pendapat apa adanya.", "Tidak mudah terbawa perasaan orang lain.", "Lebih mementingkan hasil daripada suasana."],
            ["Tegas dan objektif.", "Tidak mudah dimanfaatkan orang lain."],
            ["Bisa terkesan dingin atau keras.", "Ucapanmu kadang menyinggung tanpa disadari."])
        }
      },
      {
        code: "N", name: "Neuroticism", nameAlt: "Kepekaan Emosi", color: "var(--d-lembut)",
        about: "Seberapa mudah kamu merasakan emosi negatif seperti cemas, stres, atau sedih. Skor tinggi bukan berarti buruk, tapi menunjukkan perasaanmu lebih mudah naik-turun.",
        bands: {
          high: band("Kamu cenderung peka secara emosional dan mudah merasakan cemas atau stres.",
            ["Sering memikirkan hal yang mungkin salah.", "Suasana hati mudah berubah.", "Mudah merasa kesal atau sedih saat ada masalah."],
            ["Peka terhadap risiko dan masalah sejak awal.", "Memahami perasaan orang yang sedang kesulitan."],
            ["Mudah lelah karena kecemasan.", "Sulit tenang saat tekanan datang bertubi-tubi."]),
          mid: band("Kamu merasakan emosi negatif dalam takaran yang wajar dan biasanya bisa pulih.",
            ["Kadang cemas, tapi tidak berlarut-larut.", "Suasana hati cukup stabil dalam keseharian.", "Merasa stres saat tekanan besar, lalu bisa bangkit lagi."],
            ["Cukup peka tanpa mudah terguncang.", "Bisa memahami emosi diri sendiri dan orang lain."],
            ["Tekanan yang menumpuk tetap bisa membuatmu goyah.", "Kadang memendam perasaan sampai terasa berat."]),
          low: band("Kamu cenderung tenang, stabil, dan tidak mudah terguncang.",
            ["Jarang merasa cemas atau khawatir berlebihan.", "Suasana hati stabil.", "Tetap tenang saat menghadapi tekanan."],
            ["Bisa menjadi penenang bagi orang lain.", "Mampu berpikir jernih saat krisis."],
            ["Bisa kurang peka pada kecemasan orang lain.", "Kadang meremehkan risiko atau masalah."])
        }
      }
    ],
    questions: questions
  });
})();
