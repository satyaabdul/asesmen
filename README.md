# Tes Refleksi Diri

Website tes berbahasa Indonesia. Saat ini berisi Tes Love Language dan Tes Personality Plus. Website ini berjalan sepenuhnya di browser:
jawaban tidak dikirim ke server mana pun, hasil dan penjelasan langsung muncul, dan hasilnya bisa diunduh sebagai PDF.

## Struktur folder

```
index.html              Halaman utama + pengaturan situs + daftar tes yang dimuat
css/style.css           Tampilan
js/app.js               Mesin tes (navigasi soal, skoring, hasil, PDF)
tests/love-language.js  Isi Tes Love Language (soal, kategori, penjelasan)
tests/personality-plus.js Isi Tes Personality Plus (40 soal, 4 temperamen)
tests/mbti.js           Isi Tes MBTI (44 soal, 16 tipe kepribadian)
tests/big-five.js       Isi Tes Big Five (50 soal skala, 5 sifat)
tests/attachment-style.js Isi Tes Attachment Style (9 soal skala, peta dua dimensi)
```

## Deploy ke GitHub Pages (lewat browser, tanpa perlu Git)

1. Masuk ke github.com, lalu klik **New repository**.
2. Isi nama repo, misalnya `tes-refleksi`. Pilih **Public**, lalu klik **Create repository**.
   - Kalau repo diberi nama `<username>.github.io`, situsnya akan tampil langsung di `https://<username>.github.io`.
   - Dengan nama lain, situsnya ada di `https://<username>.github.io/tes-refleksi/`.
3. Di halaman repo, klik **uploading an existing file** (atau **Add file → Upload files**).
4. Ekstrak file zip, lalu seret **isi** folder `tes-psikologi` (index.html, folder css, js, tests, README.md) ke halaman upload. Pastikan `index.html` berada di root repo, bukan di dalam subfolder.
5. Klik **Commit changes**.
6. Buka **Settings → Pages**. Di bagian **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**, lalu klik **Save**.
7. Tunggu 1–2 menit. Muat ulang halaman Settings → Pages sampai muncul tulisan
   "Your site is live at …". Buka tautan itu.
8. Selesai. Setiap kali ada file yang diubah dan di-commit, situs akan otomatis diperbarui dalam 1–2 menit.

## Deploy lewat Git (alternatif)

```bash
cd tes-psikologi
git init
git add .
git commit -m "Versi pertama tes love language"
git branch -M main
git remote add origin https://github.com/<username>/tes-refleksi.git
git push -u origin main
```
Lalu aktifkan Pages seperti langkah 6 di atas.

## Mencoba di komputer sebelum deploy

Buka `index.html` langsung di browser. Fitur PDF membutuhkan koneksi internet karena library-nya dimuat dari cdnjs.
Kalau library gagal dimuat, tombol "Unduh PDF" otomatis membuka dialog cetak, lalu pilih **Simpan sebagai PDF**.

## Mengubah isi

- **Nama situs dan tagline**: ubah `window.SITE` di `index.html`.
- **Soal dan penjelasan love language**: ubah `tests/love-language.js`.
  Setiap soal adalah pasangan `[teks, kode]`. Kode A–E harus tetap seimbang (masing-masing 12 kali).
- **Soal dan penjelasan MBTI**: ubah `tests/mbti.js`.
  Soal dikelompokkan per pasangan huruf (E/I, S/N, T/F, J/P), masing-masing 11 soal. Jaga jumlahnya tetap sama dan ganjil supaya tidak ada hasil seri.
- **Soal dan penjelasan Big Five**: ubah `tests/big-five.js`.
  Setiap soal adalah `[pernyataan, arah]` di dalam kelompok sifatnya. Arah `-1` berarti nilainya dibalik. Batas Rendah/Sedang/Tinggi diatur di `scoring.bands`.
- **Warna**: palet ada di bagian atas `css/style.css` (token `--raspberry`, `--plum`, `--kuning`, dan seterusnya). Mode gelap memakai turunan palet yang sama.
  Warna khas tes diatur lewat `theme` di file tes. Warna kategori (`color`) memakai token data, misalnya `"var(--d-koral)"`, supaya otomatis menyesuaikan di mode gelap.

## Menambah tes baru

1. Salin salah satu file di `tests/`, beri nama baru, misalnya `tests/temperamen.js`.
   Pakai `personality-plus.js` atau `love-language.js` sebagai contoh skoring `ranking`, `mbti.js` untuk skoring `dimensions`, dan `big-five.js` untuk skoring `likert`.
2. Ubah `id` (huruf kecil tanpa spasi), judul, kategori, dan soal.
3. Tambahkan baris berikut di `index.html` di bawah baris tes lainnya:
   `<script src="tests/temperamen.js"></script>`
4. Tes baru otomatis muncul di beranda.

Tiga jenis skoring yang didukung (`scoring.type`):

| Jenis | Cocok untuk | Cara kerja |
| --- | --- | --- |
| `ranking` | Love language, 4 temperamen, dsb. | Setiap pilihan memberi 1 poin ke satu kategori, lalu kategori diurutkan. Soal boleh punya 2, 3, atau 4 pilihan. |
| `dimensions` | Gaya MBTI (E/I, S/N, T/F, J/P) | Huruf dengan poin terbanyak di tiap pasangan menang, lalu digabung menjadi tipe. Penjelasan per tipe ditulis di `types`. Jika seri, huruf pertama dipakai. |
| `likert` | Big Five, skala sesuai–tidak sesuai | Setiap soal punya `code` dan `reverse` (opsional). Pilihan ke-1 sampai ke-5 bernilai 1–5 (dibalik jika `reverse`). Skor tiap kategori dijadikan 0–100% dan diberi pita dari `scoring.bands`. Penjelasan per pita ditulis di `bands` tiap kategori. Pasang `shuffleOptions: false` supaya urutan skala tidak diacak. |

Pengaturan tambahan yang bisa dipakai di file tes:

- `nameEn` atau `nameAlt` pada kategori atau tipe: nama kedua yang tampil dalam kurung, misalnya istilah Inggris atau terjemahannya.
- `regions` (likert): peta dua sumbu. `x` dan `y` adalah kode kategori, `split` garis tengah (misalnya 50), `near` jarak dari garis tengah yang dianggap dekat, dan `areas` berisi empat wilayah dengan kunci `"00"`, `"10"`, `"01"`, `"11"` (x tinggi? lalu y tinggi?). Hasil utama menjadi nama wilayah terdekat. Pasang `mapFirst: true` supaya peta tampil sebelum kartu hasil.
- `showCodes: false`: sembunyikan kode kategori di judul kartu penjelasan.
- `profileTitle`, `detailsTitle`, `balancedTitle`, `balancedText` (likert): judul kartu profil, judul bagian penjelasan, serta judul dan teks jika semua skor sama.
- `readingGuide`: keterangan singkat cara membaca skor, tampil di bawah grafik atau tabel skor.
- `note` pada pilihan: keterangan kecil di bawah teks pilihan (misalnya istilah aslinya).
- `section` dan `prompt` pada soal: label bagian dan pertanyaan khusus per soal.
- `scoring.show: "percent"`: skor ditampilkan sebagai persentase dari semua jawaban.
- `scoring.bySection: true`: tabel rincian skor per bagian (misalnya kekuatan vs kelemahan).
- `theme`: warna khas tes untuk kartu di beranda dan kartu hasil, misalnya `{ light: "var(--plum)", text: "var(--putih)", dark: "#6B2D57" }`. `light` adalah warna bidang, `text` warna teks di atasnya, sedangkan `dark` dan `darkText` (opsional) untuk mode gelap. Pakai token palet di bagian atas `css/style.css`, dan pastikan kontras teksnya minimal 4,5:1.
- `chart`: grafik di halaman hasil untuk skoring `ranking`, yaitu `{ type: "radar" }` atau `{ type: "donut" }`. `order` (opsional) mengatur urutan kategori. Grafik tidak ikut di PDF.
- `blends`: penjelasan kombinasi dua kategori teratas. Kuncinya dua kode yang diurutkan alfabet, misalnya `"CM"`. Tampil jika nilai ke-2 dan ke-3 berbeda.
- `sectionTones`: warna pembeda tiap `section` soal, `"strength"` atau `"weakness"`. Bagian penjelasan kategori juga bisa diberi `tone` yang sama.
- `blends3`: penjelasan kombinasi tiga kategori teratas, misalnya kunci `"CMS"`. Menggantikan `blends` jika nilai ke-2 dan ke-3 sama persis. Tidak tampil jika nilai ke-4 ikut sama, atau porsinya di bawah `blend3MinShare` (misalnya `0.2` untuk 20%).
- `attributionBeforeDetails: true`: di PDF, sumber ditampilkan sebelum penjelasan, bukan di halaman terakhir.

## Catatan hak cipta

"The 5 Love Languages" adalah merek dagang milik Gary Chapman / Moody Publishers. Tes ini adaptasi tidak resmi untuk edukasi.
Personality Plus diadaptasi dari kuesioner dalam buku Florence Littauer; daftar kata aslinya berhak cipta.
Big Five memakai butir IPIP Big-Five Factor Markers (Goldberg, 1992) dari ipip.ori.org, yang berstatus domain publik.
Attachment Style memakai butir ECR-RS (Fraley dkk., 2011). Fraley membolehkan pemakaian non-komersial; untuk pemakaian lain, minta izin dulu.
MBTI adalah merek dagang, dan butir soal resminya berhak cipta. Soal dan penjelasan di `tests/mbti.js` disusun sendiri,
bukan terjemahan instrumen resmi. Untuk tes kepribadian lain, gunakan instrumen terbuka seperti IPIP
atau tulis butir soal sendiri.
