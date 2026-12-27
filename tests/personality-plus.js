/*
 * Tes Personality Plus (4 temperamen), adaptasi dari kuesioner Florence Littauer.
 * 40 soal: 20 kekuatan + 20 kelemahan, masing-masing 4 pilihan.
 * Kode: S = Sanguinis, C = Koleris, M = Melankolis, P = Plegmatis.
 *
 * Format tiap soal: [kode pilihan A–D, [[teks, istilah asli], ...]]
 * Urutan kode mengikuti kunci jawaban kuesioner asli.
 */
(function () {
  var strengths = [
    ["CPSM", [["Berani mencoba hal baru dan bertekad menguasainya", "Adventurous"], ["Mudah menyesuaikan diri di situasi apa pun", "Adaptable"], ["Ekspresif, banyak gerak tubuh dan mimik saat bicara", "Animated"], ["Suka menganalisis sesuatu secara logis dan rinci", "Analytical"]]],
    ["MSCP", [["Menyelesaikan satu hal sampai tuntas sebelum mulai yang lain", "Persistent"], ["Suka bercanda dan punya selera humor yang baik", "Playful"], ["Pandai meyakinkan orang dengan logika dan fakta", "Persuasive"], ["Tenang, tidak mudah terusik, menghindari keributan", "Peaceful"]]],
    ["PMSC", [["Mudah mengikuti pendapat orang lain tanpa perlu berdebat", "Submissive"], ["Rela berkorban demi kebutuhan orang lain", "Self-sacrificing"], ["Senang berkumpul dan melihatnya sebagai kesempatan bersenang-senang", "Sociable"], ["Punya kemauan kuat dan yakin dengan caranya sendiri", "Strong-willed"]]],
    ["MPCS", [["Peka dan menghargai kebutuhan serta perasaan orang lain", "Considerate"], ["Punya perasaan, tapi jarang menunjukkannya", "Controlled"], ["Suka bersaing dan selalu ingin menang", "Competitive"], ["Bisa memikat hati orang lewat pesona pribadinya", "Convincing"]]],
    ["SMPC", [["Membuat suasana segar dan orang lain jadi senang", "Refreshing"], ["Memperlakukan orang lain dengan hormat", "Respectful"], ["Cenderung menahan diri dalam menunjukkan emosi atau antusiasme", "Reserved"], ["Cekatan mencari jalan keluar di hampir semua situasi", "Resourceful"]]],
    ["PMCS", [["Mudah menerima keadaan apa adanya", "Satisfied"], ["Sangat memperhatikan perasaan orang lain dan apa yang terjadi di sekitar", "Sensitive"], ["Mandiri, mengandalkan kemampuan sendiri", "Self-reliant"], ["Penuh semangat dan gairah hidup", "Spirited"]]],
    ["MPCS", [["Suka menyusun rencana yang rinci sebelum bertindak", "Planner"], ["Sabar, tidak gelisah saat harus menunggu", "Patient"], ["Yakin semuanya akan beres kalau dia yang memimpin", "Positive"], ["Pandai mengajak dan menyemangati orang lain", "Promoter"]]],
    ["CSMP", [["Yakin pada diri sendiri, jarang ragu", "Sure"], ["Spontan, suka hidup tanpa terlalu terikat rencana", "Spontaneous"], ["Hidup teratur mengikuti jadwal harian", "Scheduled"], ["Pendiam dan tidak mudah memulai obrolan", "Shy"]]],
    ["MPCS", [["Rapi dan mengatur segala sesuatu secara sistematis", "Orderly"], ["Mudah mengalah dan menyesuaikan diri dengan keinginan orang lain", "Obliging"], ["Blak-blakan, bicara apa adanya tanpa menahan diri", "Outspoken"], ["Optimis dan yakin semuanya akan baik-baik saja", "Optimistic"]]],
    ["PMSC", [["Ramah, tapi lebih sering menanggapi daripada memulai obrolan", "Friendly"], ["Setia dan bisa diandalkan secara konsisten", "Faithful"], ["Lucu dan pandai membuat cerita jadi seru", "Funny"], ["Kepribadiannya kuat dan dominan, orang segan membantah", "Forceful"]]],
    ["CSPM", [["Berani mengambil risiko", "Daring"], ["Menyenangkan untuk dijadikan teman", "Delightful"], ["Diplomatis, sabar dan bijak dalam menghadapi orang", "Diplomatic"], ["Teliti, mengerjakan segala sesuatu secara berurutan dan detail", "Detailed"]]],
    ["SPMC", [["Selalu ceria dan menularkan kebahagiaan", "Cheerful"], ["Emosinya stabil dan konsisten", "Consistent"], ["Tertarik pada hal-hal intelektual dan seni", "Cultured"], ["Percaya diri dan yakin akan keberhasilannya", "Confident"]]],
    ["MCPS", [["Idealis, ingin segala sesuatu sempurna sesuai standar", "Idealistic"], ["Mandiri, jarang butuh bantuan orang lain", "Independent"], ["Tidak pernah menyinggung atau menyusahkan orang lain", "Inoffensive"], ["Menginspirasi orang lain untuk ikut serta dan bersenang-senang", "Inspiring"]]],
    ["SCPM", [["Terbuka menunjukkan emosi dan rasa sayang", "Demonstrative"], ["Cepat dan tegas dalam mengambil keputusan", "Decisive"], ["Punya humor kering atau sindiran yang tajam", "Dry humor"], ["Mendalam dan reflektif, tidak suka obrolan basa-basi", "Deep"]]],
    ["PMCS", [["Sering menjadi penengah saat ada pertengkaran", "Mediator"], ["Sangat menghargai musik dan seni", "Musical"], ["Selalu ingin produktif, sulit duduk diam", "Mover"], ["Mudah berbaur, tidak canggung dengan orang baru", "Mixes easily"]]],
    ["MCSP", [["Penuh perhatian dan ingat momen-momen penting orang lain", "Thoughtful"], ["Gigih, tidak menyerah sampai tujuan tercapai", "Tenacious"], ["Senang bicara dan menghibur orang di sekitarnya", "Talker"], ["Mudah menerima pendapat dan cara orang lain", "Tolerant"]]],
    ["PMCS", [["Pendengar yang baik", "Listener"], ["Sangat setia pada orang atau prinsip yang diyakini", "Loyal"], ["Pemimpin alami, terdorong untuk mengarahkan", "Leader"], ["Lincah dan penuh energi", "Lively"]]],
    ["PCMS", [["Mudah puas dengan yang dimiliki, jarang iri", "Contented"], ["Suka memegang kendali dan berharap orang lain mengikuti", "Chief"], ["Mengatur hidup dengan daftar, tabel, atau jadwal", "Chartmaker"], ["Menggemaskan dan sering jadi pusat perhatian", "Cute"]]],
    ["MPCS", [["Perfeksionis, punya standar tinggi dan ingin semuanya teratur", "Perfectionist"], ["Menyenangkan, mudah bergaul dan diajak bicara", "Pleasant"], ["Harus selalu produktif, sulit beristirahat", "Productive"], ["Disukai banyak orang dan menghidupkan suasana", "Popular"]]],
    ["SCMP", [["Ceria dan penuh tenaga", "Bouncy"], ["Berani dan tidak kenal takut", "Bold"], ["Selalu menjaga sikap sesuai aturan", "Behaved"], ["Seimbang dan stabil, tidak berlebihan ke arah mana pun", "Balanced"]]]
  ];

  var weaknesses = [
    ["PMSC", [["Datar, jarang menunjukkan ekspresi atau emosi", "Blank"], ["Pemalu, menghindari perhatian", "Bashful"], ["Suka tampil mencolok, suaranya keras dan heboh", "Brassy"], ["Suka memerintah dan mendominasi", "Bossy"]]],
    ["SCPM", [["Kurang disiplin dan kurang teratur dalam banyak hal", "Undisciplined"], ["Sulit memahami masalah atau perasaan orang lain", "Unsympathetic"], ["Kurang bersemangat, sering merasa sesuatu tidak akan berhasil", "Unenthusiastic"], ["Sulit memaafkan dan bisa menyimpan dendam", "Unforgiving"]]],
    ["PMCS", [["Enggan terlibat, terutama dalam urusan yang rumit", "Reticent"], ["Mudah menyimpan rasa tersinggung", "Resentful"], ["Sulit menerima cara selain caranya sendiri", "Resistant"], ["Sering mengulang cerita yang sama tanpa sadar", "Repetitious"]]],
    ["MPSC", [["Rewel soal hal-hal kecil dan detail yang tidak penting", "Fussy"], ["Mudah cemas dan khawatir", "Fearful"], ["Pelupa, terutama untuk hal yang tidak menyenangkan", "Forgetful"], ["Terlalu blak-blakan dalam mengatakan isi pikiran", "Frank"]]],
    ["CMPS", [["Tidak sabar menghadapi kesalahan atau menunggu orang lain", "Impatient"], ["Sering merasa kurang percaya diri", "Insecure"], ["Sulit mengambil keputusan", "Indecisive"], ["Sering memotong pembicaraan orang lain", "Interrupts"]]],
    ["MPSC", [["Tuntutan kesempurnaannya membuat orang menjauh", "Unpopular"], ["Kurang tertarik terlibat dalam kehidupan orang lain", "Uninvolved"], ["Sulit ditebak: sebentar bersemangat, sebentar murung, sering lupa janji", "Unpredictable"], ["Sulit menunjukkan kasih sayang, lewat kata maupun sentuhan", "Unaffectionate"]]],
    ["CSMP", [["Keras kepala, memaksakan caranya sendiri", "Headstrong"], ["Tidak punya cara yang konsisten, serba asal-asalan", "Haphazard"], ["Sulit dipuaskan karena standarnya sangat tinggi", "Hard to please"], ["Ragu-ragu dan lambat untuk mulai terlibat", "Hesitant"]]],
    ["PMCS", [["Biasa-biasa saja, jarang menunjukkan emosi", "Plain"], ["Pesimis, cenderung melihat sisi buruk lebih dulu", "Pessimistic"], ["Gengsi tinggi, merasa dirinya paling benar", "Proud"], ["Terlalu membiarkan orang lain berbuat sesukanya agar tetap disukai", "Permissive"]]],
    ["SPCM", [["Mudah marah dan meledak-ledak, lalu cepat reda", "Angered easily"], ["Tidak punya tujuan yang jelas dan tidak terlalu peduli", "Aimless"], ["Suka berdebat karena merasa selalu benar", "Argumentative"], ["Mudah merasa terasing atau tidak diterima", "Alienated"]]],
    ["SMCP", [["Polos dan kurang memikirkan akibat", "Naive"], ["Sering bersikap negatif", "Negative attitude"], ["Terlalu nekat dan percaya diri sampai terkesan lancang", "Nervy"], ["Cuek dan masa bodoh", "Nonchalant"]]],
    ["PMCS", [["Sering khawatir dan gelisah", "Worrier"], ["Suka menarik diri dan butuh banyak waktu sendiri", "Withdrawn"], ["Gila kerja, merasa bersalah kalau beristirahat", "Workaholic"], ["Sangat butuh pujian dan pengakuan", "Wants credit"]]],
    ["MCPS", [["Terlalu perasa dan mudah tersinggung", "Too sensitive"], ["Kurang peka, ucapannya sering menyinggung orang", "Tactless"], ["Penakut, mundur saat menghadapi situasi sulit", "Timid"], ["Terlalu banyak bicara dan sulit mendengarkan", "Talkative"]]],
    ["PSCM", [["Sering ragu dan kurang yakin sesuatu akan berhasil", "Doubtful"], ["Berantakan, sulit mengatur hidup dengan teratur", "Disorganized"], ["Suka menguasai situasi dan orang lain", "Domineering"], ["Sering merasa murung dan tertekan", "Depressed"]]],
    ["SMCP", [["Tidak konsisten, tindakan dan emosinya berubah-ubah", "Inconsistent"], ["Pikirannya lebih banyak diarahkan ke dalam diri", "Introvert"], ["Sulit menoleransi sikap atau cara orang lain", "Intolerant"], ["Acuh tak acuh, merasa kebanyakan hal tidak penting", "Indifferent"]]],
    ["SMPC", [["Berantakan, sering lupa menaruh barang", "Messy"], ["Suasana hatinya mudah turun, apalagi saat merasa tidak dihargai", "Moody"], ["Bicara pelan dan kurang jelas", "Mumbles"], ["Memengaruhi orang lain dengan cara licik demi kepentingan sendiri", "Manipulative"]]],
    ["PCSM", [["Lamban dalam bertindak dan berpikir", "Slow"], ["Keras kepala, sulit dibujuk", "Stubborn"], ["Suka pamer dan ingin jadi pusat perhatian", "Show-off"], ["Sulit percaya, sering mempertanyakan niat orang", "Skeptical"]]],
    ["MCPS", [["Penyendiri, cenderung menghindari orang lain", "Loner"], ["Suka menunjukkan bahwa dirinya yang benar dan berkuasa", "Lord over others"], ["Malas, menilai pekerjaan dari seberapa banyak tenaga yang dibutuhkan", "Lazy"], ["Suara atau tawanya paling keras di antara orang lain", "Loud"]]],
    ["PMCS", [["Lambat memulai, butuh dorongan untuk bergerak", "Sluggish"], ["Mudah curiga pada orang atau gagasan baru", "Suspicious"], ["Mudah marah karena tidak sabar", "Short-tempered"], ["Sulit berkonsentrasi, pikirannya mudah melompat-lompat", "Scatterbrained"]]],
    ["MSPC", [["Pendendam, ingin membalas orang yang menyakitinya", "Revengeful"], ["Gelisah, selalu ingin kegiatan baru dan cepat bosan", "Restless"], ["Enggan dan setengah hati untuk terlibat", "Reluctant"], ["Gegabah, bertindak tanpa berpikir karena tidak sabar", "Rash"]]],
    ["PCSM", [["Mudah mengalah meski benar, demi menghindari konflik", "Compromising"], ["Cerdik, selalu menemukan cara untuk mendapatkan yang diinginkan", "Crafty"], ["Mudah bosan, perlu banyak variasi", "Changeable"], ["Kritis, sering menilai dan berkomentar negatif", "Critical"]]]
  ];

  function build(list, section, prompt) {
    return list.map(function (item) {
      var codes = item[0];
      return {
        section: section,
        prompt: prompt,
        options: item[1].map(function (o, i) { return { text: o[0], note: o[1], code: codes.charAt(i) }; })
      };
    });
  }

  window.TESTS.push({
    id: "personality-plus",
    title: "Tes Personality Plus",
    subtitle: "Kenali temperamen dominanmu: Sanguinis, Koleris, Melankolis, atau Plegmatis.",
    duration: "10–15 menit",
    theme: { light: "var(--kuning)", text: "var(--tinta)" },
    // Urutan potongan donat: oranye dan merah dipisah supaya mudah dibedakan.
    chart: { type: "donut", order: ["S", "M", "C", "P"] },
    intro: "Tes ini memetakan kecenderungan temperamenmu lewat 40 soal: 20 tentang kekuatan dan 20 tentang kelemahan. Hasilnya membantumu memahami gaya bawaanmu dalam bekerja, berelasi, dan menghadapi tekanan.",
    instructions: [
      "Ada 40 nomor, masing-masing berisi 4 pilihan. Pilih SATU yang paling menggambarkan dirimu.",
      "Bagian 1 berisi kekuatan, Bagian 2 berisi kelemahan. Jawab jujur di kedua bagian, karena kelemahan sama pentingnya untuk dikenali.",
      "Jawab berdasarkan dirimu sehari-hari di rumah, bukan dirimu di tempat kerja atau yang kamu inginkan.",
      "Kalau bingung, pilih yang paling cepat terlintas. Kamu juga bisa meminta orang terdekat menilai pilihanmu."
    ],
    resultNoun: "Temperamen",
    othersTitle: "Temperamen lainnya",
    readingGuide: "Persentase menunjukkan seberapa sering pilihanmu jatuh pada tiap temperamen. Kebanyakan orang adalah campuran, biasanya satu temperamen utama dan satu pendukung.",
    scoring: { type: "ranking", show: "percent", bySection: true },
    blendTitle: "Kombinasi temperamen (utama – pendukung)",
    blends: {
      CS: { name: "Pemimpin yang memikat", text: "Energik, karismatik, dan berani. Kamu punya dorongan Koleris untuk mencapai tujuan dan pesona Sanguinis untuk mengajak orang ikut. Tantangannya: bisa terlalu cepat bicara dan bertindak, dan kurang sabar dengan detail." },
      MS: { name: "Ekspresif yang mendalam", text: "Kreatif dan ekspresif, tapi juga peka dan reflektif. Suasana hatimu bisa naik-turun cukup tajam. Menurut Littauer, kombinasi ini jarang dan bisa jadi tanda ada sisi diri yang sedang menyesuaikan tuntutan lingkungan." },
      PS: { name: "Santai dan menyenangkan", text: "Ramah, mudah bergaul, dan disukai banyak orang. Kamu membuat suasana nyaman. Tantangannya ada di disiplin dan menyelesaikan hal-hal yang membosankan." },
      CM: { name: "Perfeksionis yang produktif", text: "Berorientasi tujuan dengan standar tinggi. Kamu bisa merencanakan dengan detail lalu mengeksekusinya dengan tegas. Tantangannya: mudah kritis, terhadap diri sendiri maupun orang lain." },
      CP: { name: "Tegas tapi tenang", text: "Kamu bisa memimpin dengan stabil tanpa banyak drama. Menurut Littauer, kombinasi ini jarang karena dua temperamen ini saling berlawanan, jadi perhatikan sisi mana yang paling alami buatmu." },
      MP: { name: "Bijak dan konsisten", text: "Tenang, hati-hati, dan bisa diandalkan, dengan integritas tinggi. Tantangannya: cenderung pesimis atau ragu memulai, dan memendam perasaan alih-alih mengungkapkannya." }
    },
    // Kombinasi tiga temperamen: tampil menggantikan kombinasi dua jika nilai ke-2
    // dan ke-3 sama persis, dan porsinya minimal blend3MinShare dari semua jawaban.
    blend3Title: "Kombinasi tiga temperamen",
    blend3MinShare: 0.2,
    blends3: {
      CMS: { name: "Penggerak berstandar tinggi", text: "Energik, ambisius, dan teliti. Kamu bisa mengajak orang lain bergerak, menetapkan arah, sekaligus menjaga kualitas hasilnya. Tantangannya: ritme yang berubah-ubah antara spontan dan perfeksionis, serta mudah lelah karena menuntut banyak hal dari diri sendiri." },
      CPS: { name: "Pemimpin yang luwes", text: "Berani memimpin, mudah bergaul, dan tetap tenang. Kamu bisa mendorong orang mencapai tujuan tanpa membuat suasana tegang. Tantangannya: detail dan perencanaan mudah terlewat, dan ada tarik-menarik antara ingin bergerak cepat dan ingin santai." },
      MPS: { name: "Sahabat yang hangat dan peka", text: "Ramah, perhatian, dan suka menjaga keharmonisan. Kamu peka terhadap perasaan orang lain dan nyaman dijadikan tempat bercerita. Tantangannya: sulit bersikap tegas, menunda keputusan, dan memendam kebutuhan sendiri supaya suasana tetap baik." },
      CMP: { name: "Perencana yang tegas dan tenang", text: "Terencana, fokus pada hasil, dan tidak mudah panik. Kamu bisa menyusun langkah dengan matang lalu menjalankannya dengan konsisten. Tantangannya: terlihat kaku atau berjarak, dan jarang menunjukkan perasaan maupun merayakan pencapaian." }
    },
    attributionBeforeDetails: true,
    // Warna pembeda bagian: "strength" (hijau toska) atau "weakness" (kuning tua).
    sectionTones: { "Bagian 1 · Kekuatan": "strength", "Bagian 2 · Kelemahan": "weakness" },
    bySectionTitle: "Rincian kekuatan dan kelemahan",
    bySectionNote: "Bandingkan kedua kolom. Kalau temperamen di kolom kekuatan berbeda dari kolom kelemahan, coba renungkan: apakah salah satunya adalah sisi yang kamu tampilkan karena tuntutan lingkungan?",
    categories: [
      {
        code: "S",
        name: "Sanguinis",
        nameEn: "Si Populer",
        color: "var(--d-kuning)",
        summary: "Kamu cenderung ceria, ekspresif, dan mudah bergaul. Kamu membawa energi dan keceriaan ke mana pun kamu pergi.",
        sections: [
          { title: "Gambaran umum", text: "Sanguinis hidup dari interaksi. Kamu senang bercerita, mudah akrab dengan orang baru, dan bisa menghidupkan suasana. Kebutuhan terdalammu adalah perhatian, penerimaan, dan kesenangan." },
          { title: "Kekuatan khas", tone: "strength", list: ["Mudah membangun relasi dan jaringan.", "Optimis dan menularkan semangat.", "Kreatif, spontan, dan cepat beradaptasi dengan suasana.", "Pandai mencairkan ketegangan dengan humor."] },
          { title: "Tantangan khas", tone: "weakness", list: ["Mudah terdistraksi dan kurang konsisten menyelesaikan tugas.", "Terlalu banyak bicara dan kurang mendengarkan.", "Pelupa dan kurang teratur.", "Emosi cepat naik, cepat turun."] },
          { title: "Dalam relasi dan keluarga", text: "Kamu membawa kehangatan dan kesenangan, tapi pasangan atau anak bisa merasa kurang didengarkan atau kesulitan dengan janji yang terlupa. Rutinitas bersama dan daftar sederhana bisa sangat membantu." },
          { title: "Tips bertumbuh", list: ["Latih mendengarkan sampai orang lain selesai bicara.", "Gunakan pengingat dan daftar untuk janji dan tugas.", "Selesaikan satu hal sebelum memulai yang baru."] },
          { title: "Dukungan yang paling membantu", list: ["Pujian dan apresiasi yang disampaikan secara terbuka.", "Ajakan ikut dalam kegiatan bersama yang menyenangkan.", "Bantuan mengatur jadwal dan tugas, tanpa omelan."] }
        ]
      },
      {
        code: "C",
        name: "Koleris",
        nameEn: "Si Kuat",
        color: "var(--d-koral)",
        summary: "Kamu cenderung tegas, berorientasi tujuan, dan siap memimpin. Kamu suka hasil yang nyata dan cepat.",
        sections: [
          { title: "Gambaran umum", text: "Koleris digerakkan oleh tujuan dan pencapaian. Kamu cepat mengambil keputusan, percaya diri, dan tidak takut tantangan. Kebutuhan terdalammu adalah rasa memegang kendali, pencapaian, dan penghargaan atas hasil kerja." },
          { title: "Kekuatan khas", tone: "strength", list: ["Pemimpin alami yang berani mengambil keputusan.", "Produktif dan fokus pada hasil.", "Tidak mudah menyerah menghadapi hambatan.", "Mampu bekerja mandiri dan mengorganisasi orang."] },
          { title: "Tantangan khas", tone: "weakness", list: ["Tidak sabar dan mudah marah saat hal berjalan lambat.", "Cenderung mendominasi dan sulit mengakui salah.", "Kurang peka terhadap perasaan orang lain.", "Sulit beristirahat, bisa menjadi gila kerja."] },
          { title: "Dalam relasi dan keluarga", text: "Kamu bisa diandalkan saat krisis dan sering jadi penggerak keluarga. Tapi pasangan atau anak bisa merasa diatur atau kurang didengar. Belajar bertanya sebelum memutuskan sangat membantu kedekatan." },
          { title: "Tips bertumbuh", list: ["Tanyakan pendapat orang lain sebelum memutuskan.", "Ucapkan maaf dan terima kasih secara eksplisit.", "Jadwalkan waktu istirahat seperti menjadwalkan rapat."] },
          { title: "Dukungan yang paling membantu", list: ["Inti masalah yang disampaikan dengan langsung dan jelas.", "Penghargaan atas pencapaian dan inisiatif.", "Ruang untuk memimpin di bidang yang tepat."] }
        ]
      },
      {
        code: "M",
        name: "Melankolis",
        nameEn: "Si Sempurna",
        color: "var(--d-plum)",
        summary: "Kamu cenderung teliti, mendalam, dan berstandar tinggi. Kamu memikirkan segala sesuatu dengan sungguh-sungguh.",
        sections: [
          { title: "Gambaran umum", text: "Melankolis adalah pemikir yang mendalam. Kamu peka, terorganisasi, dan peduli pada kualitas. Kebutuhan terdalammu adalah keteraturan, ruang untuk berpikir, dan dipahami secara mendalam." },
          { title: "Kekuatan khas", tone: "strength", list: ["Teliti, analitis, dan terencana.", "Setia dan sungguh-sungguh dalam relasi.", "Peka terhadap perasaan dan kebutuhan orang lain.", "Kreatif dan menghargai keindahan, seni, serta ide."] },
          { title: "Tantangan khas", tone: "weakness", list: ["Mudah kritis terhadap diri sendiri dan orang lain.", "Cenderung pesimis dan memendam perasaan.", "Mudah tersinggung atau murung saat merasa tidak dihargai.", "Terlalu lama merencanakan sehingga sulit memulai."] },
          { title: "Dalam relasi dan keluarga", text: "Kamu pasangan dan orang tua yang setia dan penuh perhatian pada detail. Tapi standar tinggi bisa terasa berat bagi orang di sekitarmu, dan perasaan yang dipendam bisa menumpuk. Mengungkapkan kebutuhan dengan jelas lebih sehat daripada berharap dipahami tanpa diminta." },
          { title: "Tips bertumbuh", list: ["Bedakan antara 'cukup baik' dan 'sempurna'.", "Ungkapkan perasaan lebih awal, sebelum menumpuk.", "Latih self-compassion: perlakukan dirimu seperti sahabat."] },
          { title: "Dukungan yang paling membantu", list: ["Waktu untuk berpikir sebelum diminta memutuskan.", "Perhatian yang tulus dan konsisten.", "Penghargaan yang spesifik atas kerja keras."] }
        ]
      },
      {
        code: "P",
        name: "Plegmatis",
        nameEn: "Si Damai",
        color: "var(--d-lembut)",
        summary: "Kamu cenderung tenang, sabar, dan mudah diajak bekerja sama. Kamu membawa ketenangan di tengah keributan.",
        sections: [
          { title: "Gambaran umum", text: "Plegmatis adalah penyeimbang. Kamu tenang, sabar, dan menghindari konflik. Kebutuhan terdalammu adalah kedamaian, rasa aman, dan dihargai apa adanya." },
          { title: "Kekuatan khas", tone: "strength", list: ["Pendengar yang baik dan penengah alami.", "Stabil secara emosi dan tidak mudah panik.", "Mudah bergaul dan diterima banyak orang.", "Konsisten dan bisa diandalkan."] },
          { title: "Tantangan khas", tone: "weakness", list: ["Menghindari konflik sehingga masalah tidak tuntas.", "Sulit mengambil keputusan dan memulai sesuatu.", "Kurang antusias atau terlihat tidak peduli.", "Mudah mengalah meski sebenarnya tidak setuju."] },
          { title: "Dalam relasi dan keluarga", text: "Kamu membawa kedamaian dan jarang memicu pertengkaran. Tapi menghindari konflik terus-menerus bisa membuat kebutuhanmu sendiri tidak terdengar. Konflik yang dikelola dengan baik justru menguatkan hubungan." },
          { title: "Tips bertumbuh", list: ["Latih menyatakan pendapat dan kebutuhan secara asertif.", "Pecah tugas besar jadi langkah kecil agar mudah dimulai.", "Tetapkan tenggat untuk keputusan penting."] },
          { title: "Dukungan yang paling membantu", list: ["Pertanyaan langsung tentang pendapat, dengan waktu untuk menjawab.", "Suasana tanpa tekanan atau bentakan.", "Dorongan lembut untuk memulai dan apresiasi atas kemajuan."] }
        ]
      }
    ],
    questions: build(strengths, "Bagian 1 · Kekuatan", "Mana yang paling menggambarkan dirimu?")
      .concat(build(weaknesses, "Bagian 2 · Kelemahan", "Mana kelemahan yang paling menggambarkan dirimu?")),
    attribution: "Diadaptasi dari kuesioner dalam buku \"Personality Plus\" karya Florence Littauer (1983). Ini adaptasi tidak resmi untuk tujuan edukasi."
  });
})();
