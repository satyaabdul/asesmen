/*
 * CONTOH / TEMPLATE untuk tes bergaya dimensi (seperti MBTI).
 * Belum aktif. Untuk mencoba, buka komentar baris <script> di index.html.
 * Soal di bawah hanya contoh singkat, bukan instrumen yang tervalidasi.
 *
 * Cara kerja: setiap pilihan memberi poin ke satu huruf.
 * Untuk tiap pasangan di scoring.dimensions, huruf dengan poin lebih
 * banyak menang, lalu huruf-huruf pemenang digabung menjadi tipe (misal "IN").
 */
(function () {
  window.TESTS.push({
    id: "contoh-dimensi",
    title: "Contoh Tes Dimensi",
    subtitle: "Template untuk tes bergaya dimensi. Ganti isinya dengan instrumen sungguhan.",
    duration: "1 menit",
    intro: "Ini hanya contoh struktur data.",
    instructions: ["Pilih pernyataan yang paling menggambarkan dirimu."],
    resultNoun: "Tipe",
    scoring: { type: "dimensions", dimensions: [["E", "I"], ["S", "N"]] },
    categories: [
      { code: "E", name: "Ekstrovert", color: "#E07A5F", sections: [{ title: "Artinya", text: "Mendapat energi dari interaksi dengan orang lain." }] },
      { code: "I", name: "Introvert", color: "#3D85C6", sections: [{ title: "Artinya", text: "Mendapat energi dari waktu sendiri." }] },
      { code: "S", name: "Konkret", color: "#C9A227", sections: [{ title: "Artinya", text: "Lebih fokus pada fakta dan pengalaman nyata." }] },
      { code: "N", name: "Intuitif", color: "#2A9D8F", sections: [{ title: "Artinya", text: "Lebih fokus pada pola dan kemungkinan." }] }
    ],
    types: {
      "EN": { name: "Contoh nama tipe", summary: "Penjelasan singkat untuk tipe ini." }
    },
    questions: [
      { options: [{ text: "Setelah acara ramai, aku merasa bersemangat.", code: "E" }, { text: "Setelah acara ramai, aku butuh waktu sendiri.", code: "I" }] },
      { options: [{ text: "Aku lebih suka mengobrol dengan banyak orang.", code: "E" }, { text: "Aku lebih suka mengobrol berdua secara mendalam.", code: "I" }] },
      { options: [{ text: "Aku lebih percaya pada pengalaman nyata.", code: "S" }, { text: "Aku lebih percaya pada firasat dan pola.", code: "N" }] },
      { options: [{ text: "Aku suka instruksi yang jelas langkah demi langkah.", code: "S" }, { text: "Aku suka gambaran besar dulu, detail belakangan.", code: "N" }] }
    ],
    disclaimer: "Contoh ini bukan alat ukur kepribadian yang tervalidasi."
  });
})();
