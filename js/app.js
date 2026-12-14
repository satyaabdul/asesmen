/*
 * Mesin tes: membaca data dari window.TESTS lalu menampilkan
 * beranda, soal, dan hasil. Isi tes ada di folder tests/.
 *
 * Dua cara skoring yang didukung:
 *  - "ranking"    : setiap pilihan memberi 1 poin ke satu kategori, lalu
 *                   kategori diurutkan (contoh: love language, temperamen).
 *  - "dimensions" : kategori berpasangan (misalnya E/I, S/N), hasilnya
 *                   gabungan huruf pemenang tiap pasangan (gaya MBTI).
 */
(function () {
  "use strict";

  var SITE = window.SITE || { title: "Tes", tagline: "", author: "" };
  var TESTS = window.TESTS || [];
  var app = document.getElementById("app");
  var STORE_KEY = "tes-refleksi-v1";

  // ---------- Penyimpanan progres (opsional, aman jika diblokir) ----------
  // Progres disimpan di sessionStorage: hilang otomatis saat tab/browser ditutup,
  // sehingga orang berikutnya selalu mulai dari awal. Hasil yang sudah selesai
  // juga dihapus saat kembali ke beranda (lihat renderHome).
  function storage() {
    try { return window.sessionStorage; } catch (e) { return null; }
  }
  function loadStore() {
    try { var st = storage(); return (st && JSON.parse(st.getItem(STORE_KEY))) || {}; } catch (e) { return {}; }
  }
  function saveStore() {
    try { var st = storage(); if (st) st.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* abaikan */ }
  }
  // Bersihkan sisa data dari versi lama yang memakai localStorage.
  try { window.localStorage.removeItem(STORE_KEY); } catch (e) { /* abaikan */ }
  var store = loadStore();

  // ---------- Utilitas ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function go(hash) { location.hash = hash; }
  function findTest(id) {
    for (var i = 0; i < TESTS.length; i++) if (TESTS[i].id === id) return TESTS[i];
    return null;
  }
  function categoryMap(t) {
    var m = {};
    t.categories.forEach(function (c) { m[c.code] = c; });
    return m;
  }
  function todayId() {
    return new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  }

  // ---------- State per tes ----------
  function freshState(t) {
    return {
      answers: t.questions.map(function () { return null; }),
      order: t.questions.map(function (q) {
        var idx = q.options.map(function (_, i) { return i; });
        return t.shuffleOptions === false ? idx : shuffle(idx);
      }),
      index: 0,
      started: false,
      name: ""
    };
  }
  function getState(t) {
    var s = store[t.id];
    if (!s || !s.order || s.order.length !== t.questions.length) {
      s = freshState(t);
      store[t.id] = s;
      saveStore();
    }
    return s;
  }
  function answeredCount(s) {
    return s.answers.filter(function (a) { return a !== null; }).length;
  }

  // ---------- Router ----------
  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    var parts = h.split("/");
    if (parts[0] === "tes" && parts[1]) {
      var t = findTest(parts[1]);
      if (t) {
        if (parts[2] === "hasil") renderResult(t);
        else renderTest(t);
        window.scrollTo(0, 0);
        return;
      }
    }
    renderHome();
    window.scrollTo(0, 0);
  }

  // ---------- Beranda ----------
  function renderHome() {
    document.title = SITE.title;
    var html = '<h1>' + esc(SITE.title) + '</h1><p class="muted">' + esc(SITE.tagline) + '</p>';
    if (!TESTS.length) html += '<div class="card">Belum ada tes yang dimuat.</div>';
    // Kembali ke beranda = sesi selesai: hapus tes yang sudah tuntas
    // (beserta nama) supaya orang berikutnya tidak melihat hasilnya.
    var changed = false;
    TESTS.forEach(function (t) {
      var st = store[t.id];
      if (st && answeredCount(st) === t.questions.length) { delete store[t.id]; changed = true; }
    });
    if (changed) saveStore();

    TESTS.forEach(function (t) {
      var s = store[t.id];
      var done = s ? answeredCount(s) : 0;
      var total = t.questions.length;
      var inProgress = s && s.started && done > 0;
      var label = inProgress ? "Lanjutkan (" + done + "/" + total + ")" : "Mulai tes";
      var target = "#/tes/" + t.id;
      html += '<div class="card test-card">' +
        '<h2>' + esc(t.title) + '</h2>' +
        '<p>' + esc(t.subtitle || "") + '</p>' +
        '<div class="meta"><span>' + total + ' soal</span>' +
        (t.duration ? '<span>± ' + esc(t.duration) + '</span>' : '') + '</div>' +
        '<div class="btn-row"><a class="btn" href="' + target + '">' + label + '</a>' +
        (inProgress ? '<button type="button" class="btn ghost reset-test" data-id="' + esc(t.id) + '">Mulai dari awal</button>' : '') +
        '</div></div>';
    });
    app.innerHTML = html;
    Array.prototype.forEach.call(app.querySelectorAll(".reset-test"), function (b) {
      b.addEventListener("click", function () {
        delete store[b.getAttribute("data-id")];
        saveStore();
        renderHome();
      });
    });
  }

  // ---------- Halaman tes ----------
  function renderTest(t) {
    var s = getState(t);
    document.title = t.title + " · " + SITE.title;
    if (!s.started) return renderIntro(t, s);

    var total = t.questions.length;
    var i = Math.min(s.index, total - 1);
    var q = t.questions[i];
    var done = answeredCount(s);
    var pct = Math.round((done / total) * 100);

    var opts = s.order[i].map(function (optIdx) {
      var o = q.options[optIdx];
      var sel = s.answers[i] === optIdx ? " selected" : "";
      return '<button type="button" class="option' + sel + '" data-opt="' + optIdx + '">' + esc(o.text) +
        (o.note ? ' <span class="opt-note">' + esc(o.note) + '</span>' : '') + '</button>';
    }).join("");

    var allDone = done === total;
    app.innerHTML =
      '<p class="muted small">' + esc(t.title) + '</p>' +
      '<div class="progress-info"><span>Soal ' + (i + 1) + ' dari ' + total + '</span><span>' + pct + '% terjawab</span></div>' +
      '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
      '<div class="card">' +
        (q.section ? '<p class="section-label">' + esc(q.section) + '</p>' : '') +
        '<p class="prompt">' + esc(q.prompt || t.questionPrompt || "Mana yang lebih terasa benar buatmu?") + '</p>' +
        opts +
      '</div>' +
      '<div class="btn-row spread">' +
        '<button type="button" class="btn secondary" id="prev"' + (i === 0 ? " disabled" : "") + '>← Sebelumnya</button>' +
        (i < total - 1
          ? '<button type="button" class="btn secondary" id="next"' + (s.answers[i] === null ? " disabled" : "") + '>Berikutnya →</button>'
          : '<button type="button" class="btn" id="finish"' + (allDone ? "" : " disabled") + '>Lihat hasil</button>') +
      '</div>' +
      (allDone && i < total - 1 ? '<div class="btn-row"><button type="button" class="btn" id="finish2">Semua terjawab · Lihat hasil</button></div>' : '') +
      '<div class="btn-row"><button type="button" class="btn ghost" id="restart">Ulangi dari awal</button></div>';

    Array.prototype.forEach.call(app.querySelectorAll(".option"), function (btn) {
      btn.addEventListener("click", function () {
        s.answers[i] = parseInt(btn.getAttribute("data-opt"), 10);
        saveStore();
        Array.prototype.forEach.call(app.querySelectorAll(".option"), function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        setTimeout(function () {
          if (i < total - 1) { s.index = i + 1; saveStore(); renderTest(t); }
          else if (answeredCount(s) === total) { go("#/tes/" + t.id + "/hasil"); }
          else { s.index = s.answers.indexOf(null); saveStore(); renderTest(t); }
        }, 220);
      });
    });
    bind("prev", function () { s.index = Math.max(0, i - 1); saveStore(); renderTest(t); });
    bind("next", function () { s.index = i + 1; saveStore(); renderTest(t); });
    bind("finish", function () { go("#/tes/" + t.id + "/hasil"); });
    bind("finish2", function () { go("#/tes/" + t.id + "/hasil"); });
    bind("restart", function () {
      if (confirmRestart()) { store[t.id] = freshState(t); store[t.id].started = true; store[t.id].name = s.name; saveStore(); renderTest(t); }
    });
  }

  function confirmRestart() {
    return window.confirm("Hapus semua jawaban dan mulai dari awal?");
  }

  function renderIntro(t, s) {
    var steps = (t.instructions || []).map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    app.innerHTML =
      '<h1>' + esc(t.title) + '</h1>' +
      '<p>' + esc(t.intro || "") + '</p>' +
      '<div class="card">' +
        '<h3 style="margin-top:0">Cara mengisi</h3>' +
        (steps ? '<ul>' + steps + '</ul>' : '') +
        '<label class="field" for="nama">Nama (opsional, untuk laporan PDF)</label>' +
        '<input type="text" id="nama" maxlength="60" placeholder="Misalnya: Satya" value="' + esc(s.name) + '">' +
        '<div class="btn-row"><button type="button" class="btn" id="start">Mulai tes</button>' +
        '<a class="btn ghost" href="#/">Kembali</a></div>' +
      '</div>' +
      (t.disclaimer ? '<p class="note">' + esc(t.disclaimer) + '</p>' : '');
    bind("start", function () {
      s.name = (document.getElementById("nama").value || "").trim();
      s.started = true;
      s.index = Math.max(0, s.answers.indexOf(null));
      saveStore();
      renderTest(t);
      window.scrollTo(0, 0);
    });
  }

  function bind(id, fn) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("click", fn);
  }

  // ---------- Skoring ----------
  function tally(t, s) {
    var counts = {}, maxes = {}, bySection = {}, sectionOrder = [];
    t.categories.forEach(function (c) { counts[c.code] = 0; maxes[c.code] = 0; });
    t.questions.forEach(function (q, qi) {
      var seen = {};
      q.options.forEach(function (o) {
        if (!seen[o.code]) { maxes[o.code] = (maxes[o.code] || 0) + 1; seen[o.code] = true; }
      });
      var a = s.answers[qi];
      if (a !== null && q.options[a]) {
        var code = q.options[a].code;
        counts[code] = (counts[code] || 0) + (q.options[a].weight || 1);
        if (q.section) {
          if (!bySection[q.section]) { bySection[q.section] = {}; sectionOrder.push(q.section); }
          bySection[q.section][code] = (bySection[q.section][code] || 0) + 1;
        }
      }
    });
    var answered = s.answers.filter(function (a) { return a !== null; }).length;
    return { counts: counts, maxes: maxes, bySection: bySection, sectionOrder: sectionOrder, answered: answered };
  }

  // ---------- Halaman hasil ----------
  function renderResult(t) {
    var s = getState(t);
    if (answeredCount(s) < t.questions.length) { go("#/tes/" + t.id); return; }
    document.title = "Hasil " + t.title + " · " + SITE.title;

    var mode = (t.scoring && t.scoring.type) || "ranking";
    var body = mode === "dimensions" ? resultDimensions(t, s) : resultRanking(t, s);

    app.innerHTML =
      '<div id="report" class="report">' +
        '<div class="report-head">' +
          '<p class="muted small report-site" style="margin:0">' + esc(SITE.title) + '</p>' +
          '<h1>Hasil ' + esc(t.title) + '</h1>' +
          '<p class="muted small" style="margin:0">' + (s.name ? esc(s.name) + ' · ' : '') + todayId() + '</p>' +
        '</div>' +
        body +
        (t.disclaimer ? '<p class="note avoid-break">' + esc(t.disclaimer) + '</p>' : '') +
        (t.attribution ? '<p class="note avoid-break">' + esc(t.attribution) + '</p>' : '') +
      '</div>' +
      '<div class="card no-print finish-card">' +
        '<p style="margin-top:0">Ingin menyimpan hasil ini? Unduh PDF-nya dulu. ' +
        'Setelah kamu menekan <b>Selesai</b>, hasil akan dihapus dari perangkat ini supaya siap dipakai orang berikutnya.</p>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn" id="pdf">Unduh PDF</button>' +
          '<button type="button" class="btn secondary" id="done">Selesai</button>' +
          '<button type="button" class="btn ghost" id="redo">Ulangi tes</button>' +
        '</div>' +
      '</div>';

    bind("pdf", function () { downloadPdf(t, s); });
    bind("done", function () { delete store[t.id]; saveStore(); go("#/"); });
    bind("redo", function () {
      if (confirmRestart()) { var n = s.name; store[t.id] = freshState(t); store[t.id].name = n; saveStore(); go("#/tes/" + t.id); }
    });
  }

  function explainBlock(c) {
    return (c.sections || []).map(function (sec) {
      var inner = sec.list
        ? '<ul>' + sec.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>'
        : '<p>' + esc(sec.text) + '</p>';
      return '<div class="avoid-break">' + (sec.title ? '<h3>' + esc(sec.title) + '</h3>' : '') + inner + '</div>';
    }).join("");
  }

  function catTitle(c) {
    return esc(c.name) + (c.nameEn ? ' <span class="en">(' + esc(c.nameEn) + ')</span>' : '');
  }

  function resultRanking(t, s) {
    var r = tally(t, s);
    var cats = t.categories.slice().sort(function (a, b) { return r.counts[b.code] - r.counts[a.code]; });
    var top = r.counts[cats[0].code];
    var winners = cats.filter(function (c) { return r.counts[c.code] === top; });
    var second = cats.find(function (c) { return r.counts[c.code] < top; });
    var noun = t.resultNoun || "hasil";

    var headline = winners.map(function (c) { return esc(c.name); }).join(" & ");
    var sub;
    if (winners.length > 1) {
      sub = "Kamu punya " + winners.length + " " + esc(noun.toLowerCase()) + " utama dengan skor sama kuat. Keduanya sama penting buatmu.";
    } else if (second && top - r.counts[second.code] <= 1) {
      sub = esc(winners[0].summary || "") + " Skornya sangat dekat dengan " + esc(second.name) + ", jadi keduanya sama-sama penting buatmu.";
    } else {
      sub = esc(winners[0].summary || "");
    }

    var bars = cats.map(function (c) {
      var max = r.maxes[c.code] || 1;
      var asPercent = t.scoring && t.scoring.show === "percent";
      var pct = asPercent ? Math.round((r.counts[c.code] / (r.answered || 1)) * 100)
                          : Math.round((r.counts[c.code] / max) * 100);
      var scoreLabel = asPercent ? pct + "%" : r.counts[c.code] + " / " + max;
      return '<div class="bar-row avoid-break">' +
        '<div class="bar-top"><span class="name"><span class="dot" style="background:' + esc(c.color) + '"></span>' + catTitle(c) + '</span>' +
        '<span>' + scoreLabel + '</span></div>' +
        '<div class="bar"><span style="width:' + pct + '%;background:' + esc(c.color) + '"></span></div></div>';
    }).join("");

    var blendHtml = "";
    if (t.blends && cats.length > 1) {
      var key = [cats[0].code, cats[1].code].sort().join("");
      var bl = t.blends[key];
      if (bl) {
        blendHtml = '<div class="card avoid-break"><p class="label muted small" style="margin:0">' +
          esc(t.blendTitle || "Kombinasi") + '</p><h2 style="margin-top:4px">' + esc(cats[0].name) + ' – ' + esc(cats[1].name) +
          (bl.name ? ' · ' + esc(bl.name) : '') + '</h2><p>' + esc(bl.text) + '</p>' +
          (t.blendNote ? '<p class="muted small">' + esc(t.blendNote) + '</p>' : '') + '</div>';
      }
    }

    var sectionHtml = "";
    if (t.scoring && t.scoring.bySection && r.sectionOrder.length > 1) {
      var head = '<tr><th></th>' + r.sectionOrder.map(function (sec) { return '<th>' + esc(sec) + '</th>'; }).join("") + '<th>Total</th></tr>';
      var bodyRows = cats.map(function (c) {
        return '<tr><td><span class="dot" style="background:' + esc(c.color) + '"></span>' + esc(c.name) + '</td>' +
          r.sectionOrder.map(function (sec) { return '<td>' + (r.bySection[sec][c.code] || 0) + '</td>'; }).join("") +
          '<td><b>' + r.counts[c.code] + '</b></td></tr>';
      }).join("");
      sectionHtml = '<div class="card avoid-break"><h2 style="margin-top:0">' + esc(t.bySectionTitle || "Rincian per bagian") + '</h2>' +
        '<table class="score-table">' + head + bodyRows + '</table>' +
        (t.bySectionNote ? '<p class="muted small">' + esc(t.bySectionNote) + '</p>' : '') + '</div>';
    }

    var mainExplain = winners.map(function (c) {
      return '<div class="card explain" style="border-top:4px solid ' + esc(c.color) + '">' +
        '<h2 style="margin-top:0">' + catTitle(c) + '</h2>' + explainBlock(c) + '</div>';
    }).join("");

    var others = cats.filter(function (c) { return winners.indexOf(c) === -1; }).map(function (c) {
      return '<details class="card"><summary><span class="dot" style="background:' + esc(c.color) + '"></span>' +
        catTitle(c) + ' · ' + r.counts[c.code] + ' poin</summary><div class="explain">' + explainBlock(c) + '</div></details>';
    }).join("");

    return '<div class="card hero avoid-break">' +
        '<p class="label">' + esc(noun) + ' utama</p>' +
        '<p class="big">' + headline + '</p><p>' + sub + '</p></div>' +
      '<div class="card avoid-break"><h2 style="margin-top:0">Skor lengkap</h2>' + bars + '</div>' +
      blendHtml + sectionHtml +
      (t.readingGuide ? '<p class="muted small">' + esc(t.readingGuide) + '</p>' : '') +
      '<h2>Penjelasan hasil utamamu</h2>' + mainExplain +
      (others ? '<h2>' + esc(t.othersTitle || "Kategori lainnya") + '</h2>' + others : '');
  }

  function resultDimensions(t, s) {
    var r = tally(t, s);
    var cm = categoryMap(t);
    var type = "";
    var rows = t.scoring.dimensions.map(function (pair) {
      var a = pair[0], b = pair[1];
      var ca = r.counts[a] || 0, cb = r.counts[b] || 0;
      var total = (ca + cb) || 1;
      var win = ca >= cb ? a : b; // jika seri, huruf pertama dipakai
      type += win;
      var pa = Math.round((ca / total) * 100);
      return '<div class="dim-row avoid-break">' +
        '<div class="dim-labels"><span><b>' + esc(a) + '</b> ' + esc(cm[a] ? cm[a].name : a) + ' · ' + pa + '%</span>' +
        '<span>' + (100 - pa) + '% · ' + esc(cm[b] ? cm[b].name : b) + ' <b>' + esc(b) + '</b></span></div>' +
        '<div class="dim-bar"><span style="width:' + pa + '%;background:' + esc(cm[a] ? cm[a].color : "#888") + '"></span>' +
        '<span style="width:' + (100 - pa) + '%;background:' + esc(cm[b] ? cm[b].color : "#bbb") + '"></span></div></div>';
    }).join("");

    var typeInfo = (t.types && t.types[type]) || null;
    var letters = type.split("").map(function (code) {
      var c = cm[code];
      return c ? '<div class="card explain"><h2 style="margin-top:0">' + esc(code) + ' · ' + catTitle(c) + '</h2>' + explainBlock(c) + '</div>' : "";
    }).join("");

    return '<div class="card hero avoid-break"><p class="label">' + esc(t.resultNoun || "tipe") + '</p>' +
        '<p class="big">' + esc(type) + (typeInfo && typeInfo.name ? ' · ' + esc(typeInfo.name) : '') + '</p>' +
        (typeInfo && typeInfo.summary ? '<p>' + esc(typeInfo.summary) + '</p>' : '') + '</div>' +
      '<div class="card"><h2 style="margin-top:0">Kecenderungan per dimensi</h2>' + rows + '</div>' +
      (typeInfo && typeInfo.sections ? '<div class="card explain">' + explainBlock(typeInfo) + '</div>' : '') +
      '<h2>Penjelasan tiap huruf</h2>' + letters;
  }

  // ---------- PDF ----------
  function downloadPdf(t, s) {
    var el = document.getElementById("report");
    var scrollBack = window.scrollY;
    window.scrollTo(0, 0);
    var details = el.querySelectorAll("details");
    var prev = Array.prototype.map.call(details, function (d) { return d.open; });
    Array.prototype.forEach.call(details, function (d) { d.open = true; });
    document.body.classList.add("pdf-mode");
    var btn = document.getElementById("pdf");
    if (btn) { btn.disabled = true; btn.textContent = "Menyiapkan PDF…"; }

    function restore() {
      Array.prototype.forEach.call(details, function (d, i) { d.open = prev[i]; });
      document.body.classList.remove("pdf-mode");
      window.scrollTo(0, scrollBack);
      if (btn) { btn.disabled = false; btn.textContent = "Unduh PDF"; }
    }

    var safeName = (s.name || "").replace(/[^A-Za-z0-9 _-]/g, "").trim().replace(/\s+/g, "-");
    var filename = "hasil-" + t.id + (safeName ? "-" + safeName : "") + ".pdf";

    if (typeof window.html2pdf !== "function") {
      restore();
      window.print(); // cadangan: simpan sebagai PDF dari dialog cetak
      return;
    }
    window.html2pdf().set({
      margin: [12, 12, 14, 12],
      filename: filename,
      image: { type: "jpeg", quality: 0.95 },
      html2canvas: { scale: 1.6, scrollX: 0, scrollY: 0, backgroundColor: "#ffffff" },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: ["css", "legacy"], avoid: [".avoid-break", ".bar-row", "li", "h2", "h3"] }
    }).from(el).save().then(restore, function () { restore(); window.print(); });
  }

  // ---------- Mulai ----------
  var footer = document.getElementById("footer-text");
  if (footer) footer.textContent = (SITE.author ? "Dibuat oleh " + SITE.author + ". " : "") +
    "Jawaban tidak dikirim ke mana pun, dan otomatis terhapus setelah tes selesai atau browser ditutup.";
  window.addEventListener("hashchange", route);
  route();
})();
