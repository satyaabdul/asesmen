/*
 * Mesin tes: membaca data dari window.TESTS lalu menampilkan
 * beranda, soal, dan hasil. Isi tes ada di folder tests/.
 *
 * Tiga cara skoring yang didukung:
 *  - "ranking"    : setiap pilihan memberi 1 poin ke satu kategori, lalu
 *                   kategori diurutkan (contoh: love language, temperamen).
 *  - "dimensions" : kategori berpasangan (misalnya E/I, S/N), hasilnya
 *                   gabungan huruf pemenang tiap pasangan (gaya MBTI).
 *  - "likert"     : pernyataan dengan skala sesuai–tidak sesuai, skor tiap
 *                   kategori 0–100% dengan pita Rendah/Sedang/Tinggi (Big Five).
 */
(function () {
  "use strict";

  var SITE = window.SITE || { title: "Tes", tagline: "" };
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

  // ---------- Tema terang/gelap ----------
  var root = document.documentElement;
  var THEME_KEY = "tema";
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function savedTheme() {
    try { return window.localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }
  var theme = savedTheme() || (darkQuery && darkQuery.matches ? "dark" : "light");
  function applyTheme() {
    root.setAttribute("data-theme", theme);
    var b = document.getElementById("theme-toggle");
    if (b) b.textContent = theme === "dark" ? "Mode terang" : "Mode gelap";
  }
  // PDF dan cetakan selalu terang.
  function forceLight() { root.setAttribute("data-theme", "light"); }

  // ---------- Warna per tes ----------
  // theme: { light, text, dark, darkText } — warna bidang kartu/hasil dan teks di atasnya,
  // untuk mode terang dan gelap. Nilainya boleh kode warna atau token CSS, misalnya "var(--plum)".
  function toneVars(t) {
    var th = t && t.theme;
    if (!th) return {};
    return {
      "--tone": th.light, "--on-tone": th.text || "var(--putih)",
      "--tone-dark": th.dark || th.light, "--on-tone-dark": th.darkText || th.text || "var(--putih)"
    };
  }
  function toneStyle(t) {
    var v = toneVars(t);
    return Object.keys(v).map(function (k) { return k + ":" + v[k]; }).join(";");
  }
  function setPage(kind, t) {
    document.body.setAttribute("data-page", kind);
    var v = toneVars(t);
    ["--tone", "--on-tone", "--tone-dark", "--on-tone-dark"].forEach(function (k) {
      if (v[k]) root.style.setProperty(k, v[k]); else root.style.removeProperty(k);
    });
    var link = document.getElementById("home-link");
    if (link) link.hidden = kind !== "question";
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
    setPage("home", null);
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

    html += '<div class="test-grid">';
    TESTS.forEach(function (t) {
      var s = store[t.id];
      var done = s ? answeredCount(s) : 0;
      var total = t.questions.length;
      var inProgress = s && s.started && done > 0;
      var pct = Math.round((done / total) * 100);
      html += '<section class="test-card toned" style="' + esc(toneStyle(t)) + '">' +
        '<h2 class="test-card-head">' + esc(t.title) + '</h2>' +
        '<div class="test-card-body">' +
        '<p>' + esc(t.subtitle || "") + '</p>' +
        '<div class="meta"><span>' + total + ' soal</span>' +
        (t.duration ? '<span>± ' + esc(t.duration) + '</span>' : '') + '</div>' +
        (inProgress ? '<div class="card-progress"><div class="progress-info"><span>' + done + ' dari ' + total + ' terjawab</span><span>' + pct + '%</span></div>' +
          '<div class="progress"><span style="width:' + pct + '%"></span></div></div>' : '') +
        '<div class="btn-row"><a class="btn" href="#/tes/' + esc(t.id) + '">' + (inProgress ? "Lanjutkan" : "Mulai tes") + '</a>' +
        (inProgress ? '<button type="button" class="btn ghost reset-test" data-id="' + esc(t.id) + '">Mulai dari awal</button>' : '') +
        '</div></div></section>';
    });
    html += '</div>';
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
    if (!s.started) { setPage("intro", t); return renderIntro(t, s); }
    setPage("question", t);

    var total = t.questions.length;
    var i = Math.min(s.index, total - 1);
    var q = t.questions[i];
    var done = answeredCount(s);
    var pct = Math.round((done / total) * 100);

    var opts = s.order[i].map(function (optIdx, pos) {
      var o = q.options[optIdx];
      var sel = s.answers[i] === optIdx ? " selected" : "";
      return '<button type="button" class="option' + sel + '" data-opt="' + optIdx + '">' +
        '<span class="opt-letter">' + String.fromCharCode(65 + pos) + '</span><span class="opt-text">' + esc(o.text) +
        (o.note ? ' <span class="opt-note">' + esc(o.note) + '</span>' : '') + '</span></button>';
    }).join("");

    var allDone = done === total;
    app.innerHTML =
      '<p class="muted small">' + esc(t.title) + '</p>' +
      '<div class="progress-info"><span>Soal ' + (i + 1) + ' dari ' + total + '</span><span>' + pct + '% terjawab</span></div>' +
      '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
      '<div class="card question-card' + sectionTone(t, q.section) + '">' +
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
        s.pdfSaved = false;
        saveStore();
        Array.prototype.forEach.call(app.querySelectorAll(".option"), function (b) { b.classList.remove("selected"); });
        btn.classList.add("selected");
        setTimeout(function () {
          // Abaikan jika pengguna sudah pindah halaman atau soal.
          if (!document.body.contains(btn)) return;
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

  // Hasil dihapus begitu kembali ke beranda, jadi tanyakan dulu bila belum diunduh.
  function confirmLeave(s) {
    return s.pdfSaved || window.confirm("PDF hasil belum diunduh. Hasil akan dihapus dan tidak bisa dikembalikan. Tetap lanjut?");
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
        '<input type="text" id="nama" maxlength="60" placeholder="Nama kamu" value="' + esc(s.name) + '">' +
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
    setPage("result", t);

    var mode = (t.scoring && t.scoring.type) || "ranking";
    var body = mode === "dimensions" ? resultDimensions(t, s)
      : mode === "likert" ? resultLikert(t, s)
      : resultRanking(t, s);

    app.innerHTML =
      '<div id="report" class="report">' +
        '<div class="report-head">' +
          '<p class="muted small report-site" style="margin:0">' + esc(SITE.title) + '</p>' +
          '<h1>Hasil ' + esc(t.title) + '</h1>' +
          '<p class="muted small" style="margin:0">' + (s.name ? esc(s.name) + ' · ' : '') + todayId() + '</p>' +
        '</div>' +
        body +
        (t.disclaimer ? '<p class="note avoid-break">' + esc(t.disclaimer) + '</p>' : '') +
        (t.attribution ? '<p class="note avoid-break' + (t.attributionBeforeDetails ? ' no-pdf' : '') + '">' + esc(t.attribution) + '</p>' : '') +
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
    bind("done", function () { if (!confirmLeave(s)) return; delete store[t.id]; saveStore(); go("#/"); });
    bind("redo", function () {
      if (confirmRestart()) { var n = s.name; store[t.id] = freshState(t); store[t.id].name = n; saveStore(); go("#/tes/" + t.id); }
    });
  }

  // Kelas warna untuk bagian kekuatan/kelemahan (lihat .tone-* di style.css).
  function toneClass(tone) {
    return tone === "strength" || tone === "weakness" ? " tone-" + tone : "";
  }
  function sectionTone(t, name) {
    return toneClass(t.sectionTones && t.sectionTones[name]);
  }

  function explainBlock(c) {
    return (c.sections || []).map(function (sec) {
      var inner = sec.list
        ? '<ul>' + sec.list.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>'
        : '<p>' + esc(sec.text) + '</p>';
      return '<div class="avoid-break' + toneClass(sec.tone) + '">' + (sec.title ? '<h3>' + esc(sec.title) + '</h3>' : '') + inner + '</div>';
    }).join("");
  }

  // Judul bagian dan box pertamanya dijaga tetap satu halaman di PDF.
  function keepTogether(title, cards) {
    if (!cards.length) return "";
    return '<div class="avoid-break"><h2>' + esc(title) + '</h2>' + cards[0] + '</div>' + cards.slice(1).join("");
  }

  function catTitle(c) {
    // Nama kedua dalam kurung: nameAlt (terjemahan) atau nameEn (istilah Inggris).
    var alt = c.nameAlt || c.nameEn;
    return esc(c.name) + (alt ? ' <span class="en">(' + esc(alt) + ')</span>' : '');
  }

  // ---------- Grafik hasil (hanya di layar, tidak ikut PDF) ----------
  function chartHtml(t, r) {
    var type = t.chart && t.chart.type;
    var order = (t.chart && t.chart.order) || t.categories.map(function (c) { return c.code; });
    var cm = categoryMap(t);
    var cats = order.map(function (code) { return cm[code]; }).filter(Boolean);
    if (type === "radar" && cats.length > 2) return radarChart(cats, r);
    if (type === "donut") return donutChart(cats, r);
    return "";
  }
  // Grafik SVG. Saat membuat PDF, grafik diubah sementara menjadi gambar (lihat chartsToImages).
  function svgWrap(label, w, h, inner, extraClass) {
    return '<svg class="chart' + (extraClass ? ' ' + extraClass : '') + '" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(label) + '">' + inner + '</svg>';
  }
  function chartLabel(x, y, anchor, lines, value) {
    var sx = x.toFixed(1);
    return '<text x="' + sx + '" y="' + y.toFixed(1) + '" text-anchor="' + anchor + '">' +
      lines.map(function (line, i) {
        return '<tspan class="chart-name" x="' + sx + '" dy="' + (i ? 17 : 0) + '">' + esc(line) + '</tspan>';
      }).join("") +
      '<tspan class="chart-value" x="' + sx + '" dy="17">' + esc(value) + '</tspan></text>';
  }
  function radarChart(cats, r) {
    var cx = 190, cy = 142, R = 82, n = cats.length;
    function pt(i, f) {
      var a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
      return [cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f];
    }
    function poly(fn) {
      return cats.map(function (c, i) { return pt(i, fn(c)).map(function (v) { return v.toFixed(1); }).join(","); }).join(" ");
    }
    function frac(c) { return r.counts[c.code] / (r.maxes[c.code] || 1); }
    var grid = [1 / 3, 2 / 3, 1].map(function (f) {
      return '<polygon class="chart-grid" points="' + poly(function () { return f; }) + '"/>';
    }).join("");
    var axes = "", dots = "", labels = "";
    cats.forEach(function (c, i) {
      var end = pt(i, 1), p = pt(i, frac(c)), l = pt(i, 1.15);
      var score = r.counts[c.code] + " / " + r.maxes[c.code];
      var dx = l[0] - cx, dy = l[1] - cy;
      var anchor = Math.abs(dx) < 5 ? "middle" : dx > 0 ? "start" : "end";
      axes += '<line class="chart-grid" x1="' + cx + '" y1="' + cy + '" x2="' + end[0].toFixed(1) + '" y2="' + end[1].toFixed(1) + '"/>';
      dots += '<circle class="chart-dot" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5" style="fill:' + esc(c.color) + '">' +
        '<title>' + esc(c.name + ": " + score) + '</title></circle>';
      labels += chartLabel(l[0], l[1] + (dy < -R ? -18 : dy > 0 ? 12 : -12), anchor,
        anchor === "middle" ? [c.name] : c.name.split(" "), score);
    });
    return svgWrap("Grafik radar skor: " + cats.map(function (c) { return c.name + " " + r.counts[c.code] + " dari " + r.maxes[c.code]; }).join(", "),
      380, 276, grid + axes + '<polygon class="chart-area" points="' + poly(frac) + '"/>' + dots + labels);
  }
  function donutChart(cats, r) {
    var cx = 176, cy = 120, R = 62, C = 2 * Math.PI * R, total = r.answered || 1;
    var shown = cats.filter(function (c) { return r.counts[c.code] > 0; });
    var gap = shown.length > 1 ? 2 : 0, acc = 0, rings = "", labels = [];
    shown.forEach(function (c) {
      var f = r.counts[c.code] / total, pct = Math.round(f * 100) + "%";
      var mid = -Math.PI / 2 + (acc + f / 2) * 2 * Math.PI;
      rings += '<circle class="chart-slice" cx="' + cx + '" cy="' + cy + '" r="' + R + '" style="stroke:' + esc(c.color) + '" stroke-dasharray="' +
        (f * C - gap).toFixed(2) + ' ' + C.toFixed(2) + '" transform="rotate(' + (acc * 360 - 90).toFixed(2) + ' ' + cx + ' ' + cy + ')">' +
        '<title>' + esc(c.name + ": " + pct) + '</title></circle>';
      labels.push({ c: c, pct: pct, right: Math.cos(mid) >= 0, x: cx + Math.cos(mid) * 88, y: cy + Math.sin(mid) * 88 });
      acc += f;
    });
    // Beri jarak antarlabel di sisi yang sama supaya tidak bertumpuk.
    [true, false].forEach(function (side) {
      var list = labels.filter(function (l) { return l.right === side; }).sort(function (a, b) { return a.y - b.y; });
      list.forEach(function (l, i) { if (i) l.y = Math.max(l.y, list[i - 1].y + 36); });
      var over = list.length ? list[list.length - 1].y - 216 : 0;
      if (over > 0) list.forEach(function (l) { l.y -= over; });
      // Label yang digeser diletakkan di luar lingkaran.
      list.forEach(function (l) {
        var d = l.y - cy, min = Math.sqrt(Math.max(0, 88 * 88 - d * d));
        l.x = cx + (side ? 1 : -1) * Math.max(min, 12);
      });
    });
    return svgWrap("Grafik donat: " + shown.map(function (c) { return c.name + " " + Math.round((r.counts[c.code] / total) * 100) + "%"; }).join(", "),
      352, 240, rings + labels.map(function (l) { return chartLabel(l.x, l.y - 4 + (l.y - cy) / 8, l.right ? "start" : "end", [l.c.name], l.pct); }).join("") +
      '<text class="chart-total" x="' + cx + '" y="' + (cy + 4) + '" text-anchor="middle">' + r.answered + '</text>' +
      '<text class="chart-value" x="' + cx + '" y="' + (cy + 22) + '" text-anchor="middle">jawaban</text>');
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
      sub = "Kamu punya " + winners.length + " " + esc(noun.toLowerCase()) + " utama dengan skor sama kuat. " +
        (winners.length > 2 ? "Semuanya" : "Keduanya") + " sama penting buatmu.";
    } else if (second && top - r.counts[second.code] <= 1) {
      var near = cats.filter(function (c) { return r.counts[c.code] === r.counts[second.code]; }).map(function (c) { return esc(c.name); });
      var nearText = near.length > 2 ? near.slice(0, -1).join(", ") + ", dan " + near[near.length - 1] : near.join(" dan ");
      sub = esc(winners[0].summary || "") + " Skornya sangat dekat dengan " + nearText + ", jadi " +
        (near.length > 1 ? "semuanya" : "keduanya") + " sama-sama penting buatmu.";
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

    // Kombinasi: dua teratas jika nilai ke-2 dan ke-3 berbeda, tiga teratas jika
    // sama persis. Kalau ke-4 ikut seri atau nilainya terlalu kecil, tidak ada
    // kombinasi yang tampil dan hasil mengacu ke kategori utama saja.
    function blendCard(title, n, bl) {
      return '<div class="card avoid-break"><p class="label muted small" style="margin:0">' + esc(title) +
        '</p><h2 style="margin-top:4px">' + cats.slice(0, n).map(function (c) { return esc(c.name); }).join(" – ") +
        (bl.name ? ' · ' + esc(bl.name) : '') + '</h2><p>' + esc(bl.text) + '</p>' +
        (n === 2 && t.blendNote ? '<p class="muted small">' + esc(t.blendNote) + '</p>' : '') + '</div>';
    }
    function blendKey(n) { return cats.slice(0, n).map(function (c) { return c.code; }).sort().join(""); }
    function countAt(i) { return cats[i] ? r.counts[cats[i].code] : -1; }
    var blendHtml = "";
    if (countAt(1) !== countAt(2)) {
      var b2 = t.blends && cats.length > 1 && t.blends[blendKey(2)];
      if (b2) blendHtml = blendCard(t.blendTitle || "Kombinasi", 2, b2);
    } else if (countAt(2) !== countAt(3) && countAt(2) / (r.answered || 1) >= (t.blend3MinShare || 0)) {
      var b3 = t.blends3 && t.blends3[blendKey(3)];
      if (b3) blendHtml = blendCard(t.blend3Title || "Kombinasi tiga kategori", 3, b3);
    }

    var sectionHtml = "";
    if (t.scoring && t.scoring.bySection && r.sectionOrder.length > 1) {
      var head = '<tr><th></th>' + r.sectionOrder.map(function (sec) { return '<th class="' + sectionTone(t, sec).trim() + '">' + esc(sec) + '</th>'; }).join("") + '<th>Total</th></tr>';
      var bodyRows = cats.map(function (c) {
        return '<tr><td><span class="dot" style="background:' + esc(c.color) + '"></span>' + esc(c.name) + '</td>' +
          r.sectionOrder.map(function (sec) { return '<td class="' + sectionTone(t, sec).trim() + '">' + (r.bySection[sec][c.code] || 0) + '</td>'; }).join("") +
          '<td><b>' + r.counts[c.code] + '</b></td></tr>';
      }).join("");
      sectionHtml = '<div class="card avoid-break"><h2 style="margin-top:0">' + esc(t.bySectionTitle || "Rincian per bagian") + '</h2>' +
        '<table class="score-table">' + head + bodyRows + '</table>' +
        (t.bySectionNote ? '<p class="muted small">' + esc(t.bySectionNote) + '</p>' : '') + '</div>';
    }

    var mainExplain = winners.map(function (c) {
      return '<div class="card explain avoid-break" style="border-top:4px solid ' + esc(c.color) + '">' +
        '<h2 style="margin-top:0">' + catTitle(c) + '</h2>' + explainBlock(c) + '</div>';
    });

    var others = cats.filter(function (c) { return winners.indexOf(c) === -1; }).map(function (c) {
      return '<details class="card avoid-break"><summary><span class="dot" style="background:' + esc(c.color) + '"></span>' +
        catTitle(c) + ' · ' + r.counts[c.code] + ' poin</summary><div class="explain">' + explainBlock(c) + '</div></details>';
    });

    return '<div class="card hero avoid-break">' +
        '<p class="label">' + esc(noun) + ' utama</p>' +
        '<p class="big">' + headline + '</p><p>' + sub + '</p></div>' +
      '<div class="card avoid-break"><h2 style="margin-top:0">Skor lengkap</h2>' + chartHtml(t, r) + bars + '</div>' +
      blendHtml +
      // Tabel, panduan baca, dan sumber dijaga satu halaman di PDF.
      '<div class="avoid-break">' + sectionHtml +
      (t.readingGuide ? '<p class="muted small">' + esc(t.readingGuide) + '</p>' : '') +
      (t.attribution && t.attributionBeforeDetails ? '<p class="note avoid-break pdf-only">' + esc(t.attribution) + '</p>' : '') + '</div>' +
      keepTogether("Penjelasan hasil utamamu", mainExplain) +
      keepTogether(t.othersTitle || "Kategori lainnya", others);
  }

  // ---------- Skala Likert (misalnya Big Five) ----------
  // Pilihan ke-i bernilai i+1 (1–5); soal "reverse" dibalik (5–1).
  // Skor tiap kategori diubah ke 0–100% dari rentang skala, lalu diberi pita
  // (scoring.bands) seperti Rendah/Sedang/Tinggi.
  function tallyLikert(t, s) {
    var size = t.scoring.scale.length;
    var sum = {}, n = {};
    t.categories.forEach(function (c) { sum[c.code] = 0; n[c.code] = 0; });
    t.questions.forEach(function (q, qi) {
      var a = s.answers[qi];
      if (a === null || a === undefined) return;
      sum[q.code] += q.reverse ? size - a : a + 1;
      n[q.code] += 1;
    });
    var pct = {};
    t.categories.forEach(function (c) {
      var k = n[c.code] || 1;
      pct[c.code] = Math.round(((sum[c.code] - k) / (k * (size - 1))) * 100);
    });
    return pct;
  }
  function likertBand(t, p) {
    var bands = t.scoring.bands;
    for (var i = 0; i < bands.length; i++) if (p <= bands[i].max) return bands[i];
    return bands[bands.length - 1];
  }

  function resultLikert(t, s) {
    var pct = tallyLikert(t, s);
    var cats = t.categories;
    var ranked = cats.slice().sort(function (a, b) { return pct[b.code] - pct[a.code]; });
    // Sifat menonjol: dua teratas, ditambah sifat lain yang skornya sama dengan yang ke-2.
    var top = ranked.filter(function (c, i) { return i < 2 || pct[c.code] === pct[ranked[1].code]; });

    var ticks = t.scoring.bands.slice(0, -1).map(function (b) {
      return '<i style="left:' + (b.max + 0.5) + '%"></i>';
    }).join("");
    var bars = cats.map(function (c) {
      var p = pct[c.code], band = likertBand(t, p);
      return '<div class="bar-row avoid-break">' +
        '<div class="bar-top"><span class="name"><span class="dot" style="background:' + esc(c.color) + '"></span>' + catTitle(c) + '</span>' +
        '<span>' + p + '% · ' + esc(band.label) + '</span></div>' +
        '<div class="bar likert-bar"><span style="width:' + p + '%;background:' + esc(c.color) + '"></span>' + ticks + '</div></div>';
    }).join("");

    var cards = cats.map(function (c) {
      var p = pct[c.code], band = likertBand(t, p), info = (c.bands && c.bands[band.key]) || {};
      var secs = [];
      if (info.summary) secs.push({ title: "Skormu " + band.label.toLowerCase() + " (" + p + "%)", text: info.summary });
      if (info.traits) secs.push({ title: "Ciri-cirinya", list: info.traits });
      var pair = [];
      if (info.strengths) pair.push({ title: "Kekuatan", tone: "strength", list: info.strengths });
      if (info.challenges) pair.push({ title: "Tantangan", tone: "weakness", list: info.challenges });
      return '<div class="card explain avoid-break" style="border-top:4px solid ' + esc(c.color) + '">' +
        '<h2 style="margin-top:0">' + (t.showCodes === false ? '' : esc(c.code) + ' · ') + catTitle(c) + '</h2>' +
        (c.about ? '<p class="muted small">' + esc(c.about) + '</p>' : '') +
        explainBlock({ sections: secs }) +
        (pair.length ? '<div class="two-col">' + explainBlock({ sections: pair }) + '</div>' : '') + '</div>';
    });

    var summary = top.map(function (c) {
      var info = c.bands && c.bands[likertBand(t, pct[c.code]).key];
      return info && info.summary ? esc(info.summary) : "";
    }).filter(Boolean).join(" ");

    var names = top.map(function (c) { return esc(c.name); });
    var headline = names.length > 1 ? names.slice(0, -1).join(", ") + " & " + names[names.length - 1] : names[0];
    if (top.length === cats.length) {
      // Semua skor sama: tidak ada yang lebih menonjol.
      headline = esc(t.balancedTitle || "Profil seimbang");
      summary = esc(t.balancedText || "Skor semua kategorimu sama.");
    }

    // Peta wilayah (opsional): dua kategori sebagai sumbu x dan y, misalnya
    // attachment anxiety dan avoidance. Hasil dibaca sebagai titik di peta;
    // wilayah terdekat hanya dipakai sebagai nama untuk posisi itu.
    var reg = t.regions, regionHtml = "", mapHtml = "";
    if (reg) {
      var px = pct[reg.x], py = pct[reg.y];
      var key = (px > reg.split ? "1" : "0") + (py > reg.split ? "1" : "0");
      var area = reg.areas[key];
      var near = Math.abs(px - reg.split) <= (reg.near || 0) || Math.abs(py - reg.split) <= (reg.near || 0);
      headline = catTitle(area);
      summary = esc(area.summary || "") + (near && reg.nearText ? " " + esc(reg.nearText) : "");
      mapHtml = regionMap(t, reg, px, py, key);
      regionHtml = keepTogether(reg.detailsTitle || "Penjelasan wilayah", [
        '<div class="card explain avoid-break" style="border-top:4px solid var(--surface)">' +
        '<h2 style="margin-top:0">' + catTitle(area) + '</h2>' + explainBlock(area) + '</div>'
      ]);
    }

    var heroHtml = '<div class="card hero avoid-break"><p class="label">' + esc((reg && reg.label) || t.resultNoun || "Sifat paling menonjol") + '</p>' +
        '<p class="big">' + headline + '</p>' +
        (summary ? '<p>' + summary + '</p>' : '') + '</div>';
    var profileHtml = '<div class="card avoid-break"><h2 style="margin-top:0">' + esc(t.profileTitle || "Profil") + '</h2>' + mapHtml + bars +
        (t.readingGuide ? '<p class="muted small">' + esc(t.readingGuide) + '</p>' : '') +
        (t.attribution && t.attributionBeforeDetails ? '<p class="note avoid-break pdf-only">' + esc(t.attribution) + '</p>' : '') + '</div>';
    // regions.mapFirst: peta tampil lebih dulu, lalu kartu hasil di bawahnya.
    return (reg && reg.mapFirst ? profileHtml + heroHtml : heroHtml + profileHtml) +
      regionHtml +
      keepTogether(t.detailsTitle || "Penjelasan tiap kategori", cards);
  }

  // Peta dua sumbu: x dan y 0–100%, garis tengah putus-putus di reg.split,
  // nama wilayah di luar bingkai, dan titik posisi pengguna. Hanya di layar.
  function regionMap(t, reg, px, py, key) {
    var cm = categoryMap(t);
    var x0 = 48, y0 = 30, size = 280, x1 = x0 + size, y1 = y0 + size;
    function X(v) { return x0 + (v / 100) * size; }
    function Y(v) { return y1 - (v / 100) * size; }
    var mx = X(reg.split), my = Y(reg.split);
    var boxes = { "00": [x0, my, mx, y1], "10": [mx, my, x1, y1], "01": [x0, y0, mx, my], "11": [mx, y0, x1, my] };
    var inner = "";
    Object.keys(boxes).forEach(function (k) {
      var b = boxes[k], a = reg.areas[k];
      var mine = k === key;
      inner += '<rect x="' + b[0] + '" y="' + b[1] + '" width="' + (b[2] - b[0]) + '" height="' + (b[3] - b[1]) + '" class="region' + (mine ? ' region-mine' : '') + '"/>';
      var right = k.charAt(0) === "1", topSide = k.charAt(1) === "1";
      // Nama wilayah di luar bingkai (atas untuk wilayah atas, bawah untuk wilayah bawah)
      // supaya tidak tertutup titik posisi.
      var tx = right ? b[2] - 4 : b[0] + 4, ty = topSide ? y0 - 10 : y1 + 22;
      inner += '<text x="' + tx + '" y="' + ty + '" text-anchor="' + (right ? "end" : "start") + '" class="chart-name region-text' + (mine ? ' region-label-mine' : '') + '">' + esc(a.name) + '</text>';
    });
    inner += '<line x1="' + mx + '" y1="' + y0 + '" x2="' + mx + '" y2="' + y1 + '" class="region-split"/>' +
      '<line x1="' + x0 + '" y1="' + my + '" x2="' + x1 + '" y2="' + my + '" class="region-split"/>' +
      '<rect x="' + x0 + '" y="' + y0 + '" width="' + size + '" height="' + size + '" class="region-frame"/>' +
      '<text x="' + (x0 + size / 2) + '" y="' + (y1 + 50) + '" text-anchor="middle" class="chart-value region-text">' + esc(cm[reg.x].name) + ' →</text>' +
      '<text x="' + (x0 - 18) + '" y="' + (y0 + size / 2) + '" text-anchor="middle" class="chart-value region-text" transform="rotate(-90 ' + (x0 - 18) + ' ' + (y0 + size / 2) + ')">' + esc(cm[reg.y].name) + ' →</text>' +
      // Titik dijaga tetap di dalam bingkai, juga untuk skor 0% atau 100%.
      '<circle cx="' + Math.min(x1 - 12, Math.max(x0 + 12, X(px))).toFixed(1) + '" cy="' + Math.min(y1 - 12, Math.max(y0 + 12, Y(py))).toFixed(1) + '" r="9" class="region-dot"/>';
    var label = "Peta posisimu: " + cm[reg.x].name + " " + px + "%, " + cm[reg.y].name + " " + py + "%, paling dekat dengan wilayah " + reg.areas[key].name + ".";
    return svgWrap(label, x1 + 12, y1 + 60, inner, "chart-map");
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
      return c ? '<div class="card explain avoid-break"><h2 style="margin-top:0">' + esc(code) + ' · ' + catTitle(c) + '</h2>' + explainBlock(c) + '</div>' : "";
    }).filter(Boolean);

    return '<div class="card hero avoid-break"><p class="label">' + esc(t.resultNoun || "tipe") + '</p>' +
        '<p class="big">' + esc(type) + (typeInfo && typeInfo.name ? ' · ' + catTitle(typeInfo) : '') + '</p>' +
        (typeInfo && typeInfo.summary ? '<p>' + esc(typeInfo.summary) + '</p>' : '') + '</div>' +
      '<div class="card avoid-break"><h2 style="margin-top:0">Kecenderungan per dimensi</h2>' + rows +
        (t.readingGuide ? '<p class="muted small">' + esc(t.readingGuide) + '</p>' : '') +
        (t.attribution && t.attributionBeforeDetails ? '<p class="note avoid-break pdf-only">' + esc(t.attribution) + '</p>' : '') + '</div>' +
      (typeInfo && typeInfo.sections ? keepTogether("Penjelasan tipe " + type, ['<div class="card explain">' + explainBlock(typeInfo) + '</div>']) : '') +
      keepTogether("Penjelasan tiap huruf", letters);
  }

  // ---------- PDF ----------
  // ---------- Grafik untuk PDF ----------
  // html2canvas tidak bisa menggambar SVG yang gayanya berasal dari CSS (warna token,
  // garis, ukuran huruf) dan yang hanya punya viewBox. Jadi sebelum PDF dibuat, setiap
  // grafik digambar ulang menjadi PNG: gaya hasil hitungan browser ditanam ke tiap
  // elemen, ukurannya ditetapkan, lalu SVG ditukar dengan gambar itu. Setelah PDF
  // selesai, SVG aslinya dikembalikan. Huruf di dalam gambar memakai huruf sistem,
  // karena SVG yang dijadikan gambar tidak bisa memuat Plus Jakarta Sans.
  var SVG_STYLE_PROPS = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-dasharray",
    "stroke-linejoin", "stroke-linecap", "opacity", "font-size", "font-weight", "font-family"];
  function svgToImage(svg) {
    return new Promise(function (resolve) {
      var box = svg.getBoundingClientRect();
      if (!box.width || !box.height) { resolve(null); return; }
      var clone = svg.cloneNode(true);
      var from = svg.querySelectorAll("*"), to = clone.querySelectorAll("*");
      for (var i = 0; i < from.length; i++) {
        var cs = window.getComputedStyle(from[i]);
        SVG_STYLE_PROPS.forEach(function (prop) {
          var v = cs.getPropertyValue(prop);
          if (v) to[i].style.setProperty(prop, v);
        });
      }
      clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      clone.setAttribute("width", box.width);
      clone.setAttribute("height", box.height);
      var src = new Image();
      src.onload = function () {
        var scale = 3, canvas = document.createElement("canvas");
        canvas.width = Math.round(box.width * scale);
        canvas.height = Math.round(box.height * scale);
        canvas.getContext("2d").drawImage(src, 0, 0, canvas.width, canvas.height);
        var img = document.createElement("img");
        img.className = (svg.getAttribute("class") || "chart") + " chart-img";
        img.alt = svg.getAttribute("aria-label") || "";
        img.style.width = box.width + "px";
        img.onload = function () { resolve({ svg: svg, img: img }); };
        img.onerror = function () { resolve(null); };
        try { img.src = canvas.toDataURL("image/png"); } catch (e) { resolve(null); }
      };
      src.onerror = function () { resolve(null); };
      src.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    });
  }
  // Menukar semua grafik dengan gambar. Mengembalikan fungsi untuk menukarnya kembali.
  // Grafik yang gagal diubah disembunyikan dari PDF, bukan digambar rusak.
  function chartsToImages(el) {
    var svgs = Array.prototype.slice.call(el.querySelectorAll("svg.chart"));
    return Promise.all(svgs.map(svgToImage)).then(function (results) {
      var swaps = [], hidden = [];
      results.forEach(function (r, i) {
        if (r) { r.svg.parentNode.replaceChild(r.img, r.svg); swaps.push(r); }
        else { svgs[i].style.display = "none"; hidden.push(svgs[i]); }
      });
      return function undo() {
        swaps.forEach(function (r) { if (r.img.parentNode) r.img.parentNode.replaceChild(r.svg, r.img); });
        hidden.forEach(function (svg) { svg.style.display = ""; });
      };
    });
  }

  function downloadPdf(t, s) {
    var el = document.getElementById("report");
    var scrollBack = window.scrollY;
    window.scrollTo(0, 0);
    var details = el.querySelectorAll("details");
    var prev = Array.prototype.map.call(details, function (d) { return d.open; });
    Array.prototype.forEach.call(details, function (d) { d.open = true; });
    forceLight();
    document.body.classList.add("pdf-mode");
    var btn = document.getElementById("pdf");
    if (btn) { btn.disabled = true; btn.textContent = "Menyiapkan PDF…"; }

    var undoCharts = function () {};
    function restore() {
      undoCharts();
      Array.prototype.forEach.call(details, function (d, i) { d.open = prev[i]; });
      document.body.classList.remove("pdf-mode");
      applyTheme();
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
    // Area isi dibuat pas 700 x 1020 px. Dengan scale 1.6 tinggi halaman jadi
    // bilangan bulat, sehingga titik potong halaman tidak bergeser dan teks
    // tidak terpotong. Jika scale diubah, pastikan 1020 * scale tetap bulat.
    var MM = 25.4 / 96;
    var side = (210 - 700.1 * MM) / 2;
    chartsToImages(el).then(function (undo) {
      undoCharts = undo;
      window.html2pdf().set({
        margin: [12, side, 297 - 12 - 1020.2 * MM, side],
        filename: filename,
        image: { type: "jpeg", quality: 0.95 },
        html2canvas: { scale: 1.6, scrollX: 0, scrollY: 0, backgroundColor: "#ffffff" },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        pagebreak: { mode: ["css", "legacy"], avoid: [".avoid-break", ".bar-row", "li", "h2", "h3"] }
      }).from(el).save().then(function () { s.pdfSaved = true; saveStore(); restore(); }, function () { restore(); window.print(); });
    });
  }

  // ---------- Mulai ----------
  applyTheme();
  bind("theme-toggle", function () {
    theme = theme === "dark" ? "light" : "dark";
    try { window.localStorage.setItem(THEME_KEY, theme); } catch (e) { /* abaikan */ }
    applyTheme();
  });
  if (darkQuery && darkQuery.addEventListener) {
    darkQuery.addEventListener("change", function (e) {
      if (!savedTheme()) { theme = e.matches ? "dark" : "light"; applyTheme(); }
    });
  }
  window.addEventListener("beforeprint", forceLight);
  window.addEventListener("afterprint", applyTheme);
  var homeLink = document.getElementById("home-link");
  if (homeLink) homeLink.addEventListener("click", function (e) {
    var t = findTest(location.hash.split("/")[2]);
    var s = t && store[t.id];
    if (s && answeredCount(s) === t.questions.length && !confirmLeave(s)) e.preventDefault();
  });
  window.addEventListener("hashchange", route);
  route();
})();
