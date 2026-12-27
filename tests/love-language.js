/*
 * Tes Love Language (versi bahasa sehari-hari).
 * Setiap soal: dua pernyataan, masing-masing punya kode kategori A–E.
 * Tiap kategori muncul 12 kali, jadi skor maksimal tiap kategori 12.
 */
(function () {
  var pairs = [
    [["Aku senang dapat chat atau pesan manis dari pasangan, walau tanpa alasan khusus.", "A"], ["Aku senang dipeluk pasangan.", "E"]],
    [["Aku senang punya waktu berdua saja dengan pasangan.", "B"], ["Aku merasa disayang saat pasangan membantuku dengan hal-hal praktis.", "D"]],
    [["Aku senang dapat hadiah kecil dari pasangan.", "C"], ["Aku senang jalan santai atau ngobrol lama berdua dengan pasangan.", "B"]],
    [["Aku merasa disayang saat pasangan diam-diam membantu, misalnya cuci piring atau isi bensin.", "D"], ["Aku merasa disayang saat pasangan menyentuh atau merangkulku.", "E"]],
    [["Aku merasa disayang saat pasangan merangkulku, termasuk di depan orang lain.", "E"], ["Aku merasa disayang saat pasangan memberi kejutan hadiah.", "C"]],
    [["Aku senang pergi ke mana saja, asal bareng pasangan.", "B"], ["Aku senang bergandengan tangan dengan pasangan.", "E"]],
    [["Hadiah dari pasangan, sekecil apa pun, berarti banyak buatku.", "C"], ["Aku senang mendengar pasangan bilang \"aku sayang kamu\".", "A"]],
    [["Aku senang duduk berdekatan dengan pasangan.", "E"], ["Aku senang saat pasangan bilang aku kelihatan menarik.", "A"]],
    [["Aku senang sekadar nongkrong berdua dengan pasangan.", "B"], ["Aku senang tiba-tiba dapat hadiah kecil dari pasangan.", "C"]],
    [["Aku merasa disayang saat pasangan bilang \"aku bangga sama kamu\".", "A"], ["Aku tahu pasangan sayang padaku saat dia membantu pekerjaanku.", "D"]],
    [["Aku senang melakukan apa pun bersama pasangan.", "B"], ["Aku senang mendengar kata-kata yang menyemangati dari pasangan.", "A"]],
    [["Bagiku, apa yang pasangan lakukan lebih berarti daripada apa yang dia katakan.", "D"], ["Pelukan membuatku merasa dekat dengan pasangan.", "E"]],
    [["Pujian dari pasangan sangat berarti buatku.", "A"], ["Beberapa hadiah kecil yang dipilih dengan perhatian lebih berarti daripada satu hadiah mahal.", "C"]],
    [["Aku merasa dekat saat kami ngobrol atau melakukan sesuatu bersama.", "B"], ["Aku merasa dekat saat pasangan memijat atau mengusap punggungku.", "E"]],
    [["Aku senang saat pasangan menghargai pencapaianku.", "A"], ["Aku merasa disayang saat pasangan mau mengerjakan sesuatu untukku, walau dia sebenarnya tidak suka.", "D"]],
    [["Aku senang saat pasangan menyentuhku sambil lewat, misalnya mengusap bahu.", "E"], ["Aku senang saat pasangan sungguh-sungguh tertarik pada hal-hal yang aku sukai.", "B"]],
    [["Aku merasa disayang saat pasangan ikut membantu urusan atau proyekku.", "D"], ["Aku masih deg-degan senang setiap membuka hadiah dari pasangan.", "C"]],
    [["Aku senang dipuji pasangan soal penampilanku.", "A"], ["Aku merasa disayang saat pasangan meluangkan waktu untuk benar-benar memahami perasaanku.", "B"]],
    [["Aku merasa aman saat pasangan menggenggam tanganku atau memelukku.", "E"], ["Aku senang saat pasangan menawarkan diri mengurus keperluanku, misalnya belanja atau bayar tagihan.", "D"]],
    [["Aku menghargai banyak hal kecil yang pasangan kerjakan untukku.", "D"], ["Aku senang dapat hadiah yang jelas dipilih atau dibuat dengan sepenuh hati.", "C"]],
    [["Aku senang saat pasangan memberi perhatian penuh, tidak sambil main HP.", "B"], ["Aku senang saat pasangan melakukan sesuatu supaya bebanku berkurang.", "D"]],
    [["Aku merasa disayang saat ulang tahunku dirayakan dengan hadiah.", "C"], ["Aku merasa disayang saat ulang tahunku dirayakan dengan kata-kata yang bermakna, lisan atau tulisan.", "A"]],
    [["Aku tahu pasangan memikirkanku saat dia membawakan oleh-oleh.", "C"], ["Aku merasa disayang saat pasangan mengambil alih tugasku waktu aku sedang stres.", "D"]],
    [["Aku senang saat pasangan mendengarkan dengan sabar tanpa memotong omonganku.", "B"], ["Aku senang saat pasangan mengingat hari-hari spesial dengan hadiah.", "C"]],
    [["Aku senang saat pasangan membantu tanpa diminta waktu aku capek.", "D"], ["Aku senang pergi jalan-jalan atau liburan berdua dengan pasangan.", "B"]],
    [["Aku merasa disayang saat pasangan menciumku tiba-tiba.", "E"], ["Aku merasa disayang saat pasangan memberi hadiah tanpa ada momen khusus.", "C"]],
    [["Aku senang saat pasangan bilang dia menghargaiku.", "A"], ["Aku senang punya hobi atau kegiatan yang kami lakukan bersama.", "B"]],
    [["Hadiah dari pasangan selalu terasa istimewa buatku.", "C"], ["Aku senang kalau sehari-hari kami banyak bersentuhan, seperti gandengan atau rangkulan.", "E"]],
    [["Aku merasa disayang saat pasangan tetap membantuku walau dia sedang sibuk.", "D"], ["Aku merasa disayang saat pasangan bilang betapa berartinya aku buat dia.", "A"]],
    [["Aku butuh pelukan dari pasangan setiap hari.", "E"], ["Aku butuh kata-kata penyemangat dari pasangan setiap hari.", "A"]]
  ];

  window.TESTS.push({
    id: "love-language",
    title: "Tes Love Language",
    subtitle: "Cari tahu cara yang paling membuatmu merasa disayang oleh pasangan.",
    duration: "5–7 menit",
    theme: { light: "var(--koral)", text: "var(--tinta)" },
    chart: { type: "radar" },
    intro: "Setiap orang bisa merasa disayang lewat banyak cara. Tes ini membantumu melihat cara mana yang paling terasa bermakna buatmu, supaya lebih mudah dibicarakan bersama pasangan.",
    instructions: [
      "Ada 30 nomor. Di tiap nomor, pilih SATU pernyataan yang paling terasa benar buatmu.",
      "Kalau keduanya terasa benar, pilih yang sedikit lebih kuat. Kalau keduanya kurang cocok, pilih yang paling mendekati.",
      "Jawab berdasarkan apa yang kamu rasakan, bukan apa yang menurutmu seharusnya.",
      "Belum punya pasangan? Bayangkan orang terdekatmu atau hubungan yang pernah kamu jalani."
    ],
    questionPrompt: "Mana yang lebih terasa benar buatmu?",
    resultNoun: "Love language",
    othersTitle: "Love language lainnya",
    readingGuide: "Skor menunjukkan kecenderungan, bukan kotak yang mengurungmu. Kebanyakan orang menghargai kelima cara ini, hanya dengan kadar yang berbeda.",
    scoring: { type: "ranking" },
    categories: [
      {
        code: "A",
        name: "Kata-kata Penghargaan",
        nameEn: "Words of Affirmation",
        color: "var(--d-raspberry)",
        summary: "Kamu paling merasa disayang lewat kata-kata yang tulus: pujian, terima kasih, dan dorongan semangat.",
        sections: [
          { title: "Artinya", text: "Buatmu, kata-kata bukan basa-basi. Ucapan seperti \"makasih ya\", \"aku bangga sama kamu\", atau \"aku sayang kamu\" adalah bukti bahwa kamu dilihat dan dihargai. Kata-kata yang baik bisa bertahan lama di ingatanmu." },
          { title: "Tanda-tandanya", list: [
            "Kamu masih ingat pujian kecil yang diucapkan orang terdekat bertahun-tahun lalu.",
            "Pesan singkat di tengah hari bisa mengubah suasana hatimu.",
            "Kata-kata kasar atau kritik tajam terasa sangat menyakitkan dan lama hilangnya."
          ]},
          { title: "Bentuk perhatian yang paling terasa", list: [
            "Ucapan terima kasih yang spesifik, misalnya \"Makasih ya sudah jemput aku tadi.\"",
            "Penghargaan atas usaha, bukan hanya hasil.",
            "Pesan singkat yang hangat tanpa alasan khusus.",
            "Catatan kecil di momen penting."
          ]},
          { title: "Hal yang terasa menyakitkan", list: [
            "Kritik yang kasar, apalagi di depan orang lain.",
            "Diam berkepanjangan saat sedang ada masalah.",
            "Pujian yang terasa hafalan atau tidak tulus."
          ]},
          { title: "Catatan", text: "Butuh kata-kata yang hangat bukan berarti haus pujian. Yang paling berarti adalah ketulusannya, jadi tidak perlu ragu menyampaikan kata-kata seperti apa yang terasa bermakna buatmu." }
        ]
      },
      {
        code: "B",
        name: "Waktu Berkualitas",
        nameEn: "Quality Time",
        color: "var(--d-plum)",
        summary: "Kamu paling merasa disayang saat mendapat perhatian penuh dan waktu bersama yang benar-benar hadir.",
        sections: [
          { title: "Artinya", text: "Yang penting bukan lamanya waktu, tapi kehadirannya. Ngobrol tanpa distraksi, melakukan sesuatu bersama, dan merasa sungguh-sungguh didengarkan adalah cara utamamu merasakan kedekatan." },
          { title: "Tanda-tandanya", list: [
            "Kamu kecewa sekali kalau rencana berdua dibatalkan.",
            "Pasangan yang sibuk dengan HP saat ngobrol terasa mengganggu.",
            "Kenangan terbaikmu biasanya tentang momen bersama, bukan barang."
          ]},
          { title: "Bentuk perhatian yang paling terasa", list: [
            "Waktu rutin berdua tanpa HP, walau hanya 15 menit.",
            "Didengarkan sampai selesai sebelum ditanggapi.",
            "Hobi atau kegiatan kecil yang dilakukan bersama.",
            "Obrolan tentang kabar sehari-hari yang sungguh-sungguh, bukan basa-basi."
          ]},
          { title: "Hal yang terasa menyakitkan", list: [
            "Janji bertemu yang sering dibatalkan.",
            "Kehadiran secara fisik dengan pikiran di tempat lain.",
            "Obrolan yang didengarkan sambil mengerjakan hal lain."
          ]},
          { title: "Catatan", text: "Waktu berkualitas bukan berarti harus selalu bersama. Waktu singkat dengan perhatian penuh sering lebih berarti daripada seharian bersama tapi sibuk masing-masing." }
        ]
      },
      {
        code: "C",
        name: "Menerima Hadiah",
        nameEn: "Receiving Gifts",
        color: "var(--d-kuning)",
        summary: "Kamu paling merasa disayang lewat hadiah sebagai tanda bahwa kamu diingat dan dipikirkan.",
        sections: [
          { title: "Artinya", text: "Nilai hadiah bagimu bukan pada harganya, melainkan pada pesan \"aku memikirkanmu\". Oleh-oleh kecil, bunga di hari biasa, atau barang yang dipilih dengan cermat bisa terasa sangat bermakna." },
          { title: "Tanda-tandanya", list: [
            "Kamu menyimpan hadiah lama, bahkan yang kecil sekali.",
            "Kamu ingat siapa memberi apa dan kapan.",
            "Perayaan hari spesial sangat berarti buatmu."
          ]},
          { title: "Bentuk perhatian yang paling terasa", list: [
            "Oleh-oleh kecil yang dipilih dengan penuh perhatian.",
            "Tanggal-tanggal penting yang selalu diingat.",
            "Hadiah berupa barang yang pernah disebut ingin dimiliki.",
            "Hadiah buatan tangan atau yang dipilih dengan cermat."
          ]},
          { title: "Hal yang terasa menyakitkan", list: [
            "Hari spesial yang terlupakan.",
            "Hadiah asal-asalan di menit terakhir.",
            "Hadiah pemberian yang diremehkan."
          ]},
          { title: "Catatan", text: "Bahasa ini sering disalahpahami sebagai materialistis. Sebenarnya yang dicari adalah bukti nyata bahwa kamu diingat." }
        ]
      },
      {
        code: "D",
        name: "Bantuan Nyata",
        nameEn: "Acts of Service",
        color: "var(--d-koral)",
        summary: "Kamu paling merasa disayang lewat tindakan nyata yang meringankan bebanmu.",
        sections: [
          { title: "Artinya", text: "Buatmu, rasa sayang terlihat dari apa yang dilakukan, bukan hanya apa yang diucapkan. Bantuan tanpa diminta, apalagi saat kamu lelah atau stres, terasa seperti pelukan." },
          { title: "Tanda-tandanya", list: [
            "Kamu sangat menghargai bantuan yang datang tanpa diminta.",
            "Janji yang tidak ditepati terasa berat bagimu.",
            "Kamu sendiri sering menunjukkan sayang dengan membantu."
          ]},
          { title: "Bentuk perhatian yang paling terasa", list: [
            "Bantuan mengambil alih tugas di saat lelah atau stres.",
            "Tawaran sederhana seperti \"Ada yang bisa aku bantu hari ini?\"",
            "Janji-janji kecil yang ditepati.",
            "Bantuan yang diberikan dengan senang hati, tanpa menggerutu."
          ]},
          { title: "Hal yang terasa menyakitkan", list: [
            "Janji bantuan yang tidak ditepati.",
            "Bantuan yang disertai keluhan atau diungkit-ungkit.",
            "Pekerjaan yang justru bertambah."
          ]},
          { title: "Catatan", text: "Kalau kamu butuh bantuan, sampaikan sebagai permintaan, bukan tuntutan. Permintaan membuat orang ingin membantu, tuntutan membuat orang bertahan." }
        ]
      },
      {
        code: "E",
        name: "Sentuhan Fisik",
        nameEn: "Physical Touch",
        color: "var(--d-lembut)",
        summary: "Kamu paling merasa disayang lewat sentuhan: pelukan, gandengan, dan kedekatan fisik.",
        sections: [
          { title: "Artinya", text: "Sentuhan memberimu rasa aman dan terhubung, sering lebih kuat daripada kata-kata. Pelukan saat bertemu, gandengan saat berjalan, atau duduk berdekatan bisa menenangkanmu." },
          { title: "Tanda-tandanya", list: [
            "Pelukan menenangkanmu saat sedang stres atau sedih.",
            "Kamu suka duduk atau berjalan berdekatan dengan pasangan.",
            "Jarak fisik saat sedang ada masalah terasa seperti penolakan."
          ]},
          { title: "Bentuk perhatian yang paling terasa", list: [
            "Pelukan saat bertemu dan berpisah.",
            "Gandengan tangan saat berjalan bersama.",
            "Sentuhan kecil sambil lewat, misalnya usapan di bahu.",
            "Kehadiran secara fisik di masa-masa sulit."
          ]},
          { title: "Hal yang terasa menyakitkan", list: [
            "Sentuhan yang sengaja ditahan sebagai \"hukuman\" saat marah.",
            "Pelukan yang ditolak dengan dingin.",
            "Jarak fisik yang dibiarkan berlarut-larut tanpa penjelasan."
          ]},
          { title: "Catatan", text: "Sentuhan selalu harus nyaman dan disetujui kedua pihak. Bentuk sentuhan yang disukai juga berbeda-beda, jadi tanyakan dan bicarakan." }
        ]
      }
    ],
    questions: pairs.map(function (p) {
      return { options: [{ text: p[0][0], code: p[0][1] }, { text: p[1][0], code: p[1][1] }] };
    }),
    attribution: "Konsep \"The 5 Love Languages\" berasal dari buku Dr. Gary Chapman (1992). Tes ini adalah adaptasi tidak resmi untuk tujuan edukasi. Kuis resminya tersedia gratis di 5lovelanguages.com."
  });
})();
