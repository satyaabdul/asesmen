/*
 * Tes Attachment Style, diadaptasi dari Experiences in Close Relationships –
 * Relationship Structures (ECR-RS; Fraley, Heffernan, Vicary, dan Brumbaugh, 2011).
 * 9 butir untuk satu hubungan, skala 1–7.
 *   Avoidance: butir 1–6 (butir 1–4 dibalik)
 *   Anxiety  : butir 7–9
 * Urutan tampil diselang-seling, tetapi nomor asli dicatat di komentar.
 *
 * Hasil dibaca sebagai titik di peta dua sumbu (anxiety × avoidance), sesuai
 * saran Fraley untuk tidak mengelompokkan orang ke kategori. Nama empat wilayah
 * (Bartholomew dan Horowitz, 1991) dipakai sebagai peta, bukan label.
 */
(function () {
  // [pernyataan, kode, dibalik?]
  var items = [
    ["Saat butuh dukungan, aku merasa terbantu bisa datang kepadanya.", "AVO", true],   // 1
    ["Aku sering khawatir dia sebenarnya tidak peduli padaku.", "ANX", false],          // 7
    ["Aku biasa menceritakan masalah dan kekhawatiranku kepadanya.", "AVO", true],      // 2
    ["Aku biasa membicarakan berbagai hal bersamanya.", "AVO", true],                   // 3
    ["Aku takut dia akan meninggalkanku.", "ANX", false],                               // 8
    ["Aku merasa mudah untuk bergantung kepadanya.", "AVO", true],                      // 4
    ["Aku tidak nyaman membuka diri kepadanya.", "AVO", false],                         // 5
    ["Aku khawatir dia tidak peduli padaku sebesar aku peduli padanya.", "ANX", false], // 9
    ["Aku lebih suka tidak menunjukkan perasaanku yang terdalam kepadanya.", "AVO", false] // 6
  ];

  var scale = ["Sangat tidak sesuai", "Tidak sesuai", "Agak tidak sesuai", "Netral", "Agak sesuai", "Sesuai", "Sangat sesuai"];

  var questions = items.map(function (it) {
    return {
      section: "Tentang hubunganmu dengan orang ini",
      prompt: it[0],
      code: it[1],
      reverse: it[2],
      options: scale.map(function (label) { return { text: label }; })
    };
  });

  function band(summary, traits) { return { summary: summary, traits: traits }; }

  window.TESTS.push({
    id: "attachment-style",
    title: "Tes Attachment Style",
    subtitle: "Lihat posisimu dalam satu hubungan dekat lewat dua dimensi: Attachment Anxiety dan Attachment Avoidance.",
    duration: "2–3 menit",
    theme: { light: "var(--tinta-lembut)", text: "var(--putih)", dark: "#7A566C" },
    shuffleOptions: false,
    showCodes: false,
    intro: "Attachment style menggambarkan cara kita mendekat dan menjaga jarak dalam hubungan yang dekat. Rasa aman kita bisa berbeda dari satu hubungan ke hubungan lain, jadi tes ini mengajakmu memikirkan satu orang tertentu.",
    instructions: [
      "Pilih satu orang yang dekat denganmu, misalnya pasangan, sahabat, ibu, atau ayah. Ingat orang itu selama mengisi semua pernyataan.",
      "Ada 9 pernyataan. Pilih seberapa sesuai setiap pernyataan dengan hubunganmu dengan orang itu, dari \"Sangat tidak sesuai\" sampai \"Sangat sesuai\".",
      "Jawab berdasarkan apa yang biasanya kamu rasakan, bukan apa yang menurutmu seharusnya.",
      "Ingin tahu polamu dengan orang lain? Ulangi tes ini sambil memikirkan orang yang berbeda."
    ],
    resultNoun: "Posisimu paling dekat dengan wilayah",
    profileTitle: "Peta attachment",
    detailsTitle: "Penjelasan tiap dimensi",
    readingGuide: "Titik di peta menunjukkan posisimu: makin ke kanan, makin tinggi anxiety; makin ke atas, makin tinggi avoidance. Garis tengah putus-putus karena tidak ada batas tegas antarwilayah. Hasil ini adalah cermin awal untuk satu hubungan, dan posisinya bisa bergeser seiring waktu dan pengalaman.",
    scoring: {
      type: "likert",
      scale: scale,
      bands: [
        { key: "low", label: "Rendah", max: 39 },
        { key: "mid", label: "Sedang", max: 60 },
        { key: "high", label: "Tinggi", max: 100 }
      ]
    },
    regions: {
      x: "ANX",
      y: "AVO",
      split: 50,
      near: 10,
      mapFirst: true,
      label: "Posisimu paling dekat dengan wilayah",
      detailsTitle: "Penjelasan wilayahmu",
      nearText: "Posisimu dekat garis tengah, jadi kamu mungkin juga mengenali dirimu di wilayah sebelahnya.",
      // Kunci: [x tinggi?][y tinggi?], yaitu anxiety lalu avoidance.
      areas: {
        "00": {
          name: "Secure", nameAlt: "Aman",
          summary: "Dalam hubungan ini, kamu cenderung nyaman dekat dan juga nyaman memberi ruang. Kamu tidak terlalu khawatir ditinggalkan.",
          sections: [
            { title: "Gambaran umum", text: "Kamu cenderung memandang dirimu layak disayangi dan memandang orang ini bisa diandalkan. Kamu mudah meminta dukungan, dan saat ada masalah kamu cenderung membicarakannya lalu lebih cepat pulih." },
            { title: "Kekuatan", tone: "strength", list: ["Mudah terbuka dan meminta dukungan.", "Bisa dekat tanpa kehilangan diri sendiri.", "Cenderung tenang saat ada konflik."] },
            { title: "Perlu diingat", tone: "weakness", list: ["Secure bukan berarti tanpa masalah. Rasa aman juga bisa naik-turun mengikuti pengalaman.", "Orang terdekat dengan pola berbeda mungkin butuh lebih banyak kepastian atau ruang daripada kamu."] },
            { title: "Langkah bertumbuh", list: ["Rawat hal-hal kecil yang membuat hubungan ini terasa aman.", "Pahami pola orang terdekatmu untuk berempati, bukan untuk menilai.", "Jadilah sumber rasa aman bagi orang lain yang sedang belajar percaya."] }
          ]
        },
        "10": {
          name: "Preoccupied", nameAlt: "Cemas",
          summary: "Dalam hubungan ini, kamu cenderung sangat ingin dekat dan butuh kepastian. Kamu peka terhadap tanda-tanda menjauh.",
          sections: [
            { title: "Gambaran umum", text: "Kamu cenderung memandang orang ini sangat berharga, tetapi tidak yakin dirimu cukup berharga baginya. Diam atau balasan pendek mudah terasa sebagai penolakan, sehingga kamu cenderung mengejar atau terus memikirkannya." },
            { title: "Kekuatan", tone: "strength", list: ["Hangat dan sungguh-sungguh merawat hubungan.", "Peka terhadap perasaan orang lain.", "Berani menunjukkan bahwa kamu peduli."] },
            { title: "Tantangan", tone: "weakness", list: ["Mudah membaca diam atau jarak sebagai tanda ditolak.", "Cenderung bertanya berulang atau mengejar saat cemas.", "Rasa tenang terlalu bergantung pada respons orang ini."] },
            { title: "Langkah bertumbuh", list: ["Saat cemas, beri jeda sebelum mengirim pesan berikutnya.", "Bangun rasa percaya diri lewat hal lain, misalnya pekerjaan, hobi, atau pertemanan.", "Sampaikan kebutuhanmu dengan jelas, misalnya \"kabari aku kalau akan terlambat\"."] }
          ]
        },
        "01": {
          name: "Dismissing", nameAlt: "Menjaga jarak",
          summary: "Dalam hubungan ini, kamu cenderung mandiri dan lebih nyaman mengandalkan diri sendiri. Kedekatan yang terlalu dalam bisa terasa menyesakkan.",
          sections: [
            { title: "Gambaran umum", text: "Kamu cenderung merasa bergantung pada orang lain tidak terlalu perlu. Saat ada masalah, kamu cenderung menyibukkan diri, mengalihkan pembicaraan, atau menahan emosi. Dari luar terlihat tenang, tetapi menjauh tidak sama dengan tidak merasakan apa-apa." },
            { title: "Kekuatan", tone: "strength", list: ["Tenang saat keadaan genting.", "Mandiri dan bisa diandalkan untuk urusan praktis.", "Menghargai ruang pribadi, milikmu dan milik orang lain."] },
            { title: "Tantangan", tone: "weakness", list: ["Sulit menunjukkan perasaan yang terdalam.", "Cenderung menarik diri saat hubungan terasa terlalu dekat.", "Orang ini bisa merasa kamu sulit dijangkau."] },
            { title: "Langkah bertumbuh", list: ["Coba bergantung sedikit, misalnya meminta bantuan kecil, lalu perhatikan rasanya.", "Ceritakan satu hal yang kamu rasakan, walau singkat.", "Kenali saat kamu sedang menjauh, lalu beri tahu bahwa kamu butuh waktu, bukan pergi."] }
          ]
        },
        "11": {
          name: "Fearful", nameAlt: "Takut-menghindar",
          summary: "Dalam hubungan ini, kamu cenderung ingin dekat, tetapi juga takut terluka. Akibatnya kamu bisa maju-mundur.",
          sections: [
            { title: "Gambaran umum", text: "Kamu cenderung ingin dekat, tetapi tidak yakin dirimu layak dan tidak yakin orang ini aman. Kamu bisa mendekat karena rindu, lalu menjauh karena takut, sehingga membingungkan dirimu sendiri dan orang lain." },
            { title: "Kekuatan", tone: "strength", list: ["Sangat peka terhadap suasana dan perasaan.", "Memahami rasa sakit orang lain.", "Punya keinginan kuat untuk hubungan yang tulus."] },
            { title: "Tantangan", tone: "weakness", list: ["Tarik-ulur antara ingin dekat dan ingin menjauh.", "Sulit percaya, bahkan pada orang yang baik.", "Mudah lelah secara emosional dalam hubungan."] },
            { title: "Langkah bertumbuh", list: ["Kenali kapan kamu sedang mengejar dan kapan sedang menjauh.", "Cari hubungan yang konsisten dan responsif sebagai tempat belajar merasa aman.", "Pertimbangkan berbicara dengan psikolog atau konselor. Pola ini sering paling terbantu oleh dukungan profesional."] }
          ]
        }
      }
    },
    attributionBeforeDetails: true,
    attribution: "Butir soal diadaptasi dari Experiences in Close Relationships – Relationship Structures (ECR-RS; Fraley, Heffernan, Vicary, dan Brumbaugh, 2011). Nama empat wilayah dari Bartholomew dan Horowitz (1991). Dipakai untuk refleksi diri, bukan untuk tujuan komersial.",
    disclaimer: "Kalau rasa cemas atau takut dalam hubungan terasa berat dan mengganggu keseharianmu, berbicara dengan psikolog atau konselor bisa membantu. Bila hubungan ini menyakitimu, misalnya kamu sering direndahkan atau merasa tidak aman, keselamatanmu lebih penting daripada memperbaiki pola.",
    categories: [
      {
        code: "ANX", name: "Attachment Anxiety", nameAlt: "Kecemasan", color: "var(--d-koral)",
        about: "Seberapa besar kekhawatiranmu akan ditolak atau ditinggalkan oleh orang ini.",
        bands: {
          high: band("Kamu cenderung sering khawatir apakah orang ini benar-benar peduli dan akan tetap ada.",
            ["Butuh kepastian bahwa hubungan baik-baik saja.", "Peka terhadap tanda-tanda menjauh.", "Mudah terus memikirkan arti sebuah respons."]),
          mid: band("Kamu kadang khawatir tentang hubungan ini, tetapi biasanya bisa kembali tenang.",
            ["Sesekali butuh kepastian, terutama saat ada masalah.", "Bisa cemas, tetapi tidak berlarut-larut.", "Cukup percaya pada kedekatan kalian."]),
          low: band("Kamu cenderung merasa yakin dengan hubungan ini dan jarang khawatir ditinggalkan.",
            ["Tenang saat orang ini sedang sibuk atau jauh.", "Tidak mudah membaca diam sebagai penolakan.", "Merasa cukup berharga dalam hubungan ini."])
        }
      },
      {
        code: "AVO", name: "Attachment Avoidance", nameAlt: "Penghindaran", color: "var(--d-plum)",
        about: "Seberapa tidak nyaman kamu dengan kedekatan dan bergantung pada orang ini.",
        bands: {
          high: band("Kamu cenderung menjaga jarak dan lebih nyaman tidak terlalu bergantung pada orang ini.",
            ["Jarang menceritakan masalah atau perasaan.", "Lebih suka menyelesaikan sesuatu sendiri.", "Kedekatan yang dalam bisa terasa menyesakkan."]),
          mid: band("Kamu cukup nyaman dekat dengan orang ini, tetapi tetap menjaga sebagian hal untuk dirimu sendiri.",
            ["Terbuka untuk sebagian hal, tidak untuk semuanya.", "Mau bergantung, tetapi tidak sepenuhnya.", "Butuh ruang pribadi pada waktu tertentu."]),
          low: band("Kamu cenderung nyaman terbuka dan bergantung pada orang ini.",
            ["Mudah menceritakan masalah dan perasaan.", "Merasa terbantu saat datang kepadanya.", "Nyaman menunjukkan sisi dirimu yang terdalam."])
        }
      }
    ],
    questions: questions
  });
})();
