# Rencana Implementasi Landing Page — Kasbook

> [!IMPORTANT]
> Dokumen ini adalah rencana desain dan teknis sebelum penulisan kode. Seluruh copy, visual, dan klaim produk disusun dengan prinsip kejujuran ketat berdasarkan fitur Kasbook **v0.2.5** yang sudah berjalan di Windows.

---

## 1. Ringkasan Strategi Pesan

### Value Proposition (1 Kalimat)
> **Kasbook membantu kamu mengatur anggaran harian, memantau tagihan dan cicilan, serta melihat kondisi uangmu dengan tenang—semua tersimpan lokal di perangkatmu, tanpa akun wajib, tanpa iklan, dan gratis.**

### 3 Pilar Pesan Utama
1. **Tenang Tahu Batas Aman Harian** — Bukan sekadar mencatat transaksi yang sudah lewat, Kasbook menghitung **Sisa Aman Dibelanjakan** per hari dan mengingatkan **Tagihan Terdekat** sebelum jatuh tempo.
2. **Privasi Tanpa Kompromi (Lokal di Perangkat)** — Data keuanganmu adalah urusanmu. Catatan, buku kas, dan riwayat transaksi tersimpan lokal di perangkat tanpa dikirim ke server mana pun, tanpa login wajib, dan bebas iklan.
3. **Alat Rapi yang Serius, Bahasa yang Membumi** — Punya fitur lengkap layaknya software desktop (grafik saldo, jurnal, ekspor XLSX/PDF, glosarium Belajar), tapi disajikan dengan bahasa sederhana yang mudah dipahami pekerja awal, freelancer, dan anak kos.

---

## 2. Alternatif Headline & Subheadline Hero

### Opsi A — Fokus Ketenangan & Masalah Sehari-hari *(Rekomendasi)*
- **Headline:**
  *Uangmu rapi, tanpa drama akhir bulan.*
- **Subheadline:**
  Catat pemasukan, pantau cicilan & tagihan kos, dan cek sisa aman belanja harianmu—semua tersimpan privat di perangkatmu. Sudah tersedia untuk Windows, versi Android gratis segera menyusul.

> **Alasan direkomendasikan:** Langsung menyentuh keresahan audiens (20–35 tahun, anak kos/pekerja awal/freelancer) tanpa jargon keuangan yang kaku, sekaligus merangkum fitur inti + keunggulan privasi + konteks Windows vs waitlist Android dalam dua kalimat yang mengalir alami.

### Opsi B — Fokus Privasi & Kontrol Penuh
- **Headline:**
  *Atur keuanganmu, datanya tetap milikmu.*
- **Subheadline:**
  Aplikasi keuangan pribadi tanpa akun wajib, tanpa iklan, dan tanpa kirim data ke server. Cek batas belanja aman per hari, pengingat tagihan, dan arus kas bulanan dari satu layar yang tenang.

### Opsi C — Fokus Kejelasan Angka Harian ("Sisa Aman")
- **Headline:**
  *Tahu persis berapa yang aman dibelanjakan hari ini.*
- **Subheadline:**
  Kasbook memisahkan uang untuk tagihan dan anggaranmu supaya kamu tidak menebak-nebak sisa saldo. Gratis untuk fitur inti, tanpa iklan, dan tersimpan lokal di perangkatmu.

---

## 3. Kritik Struktur & Copy Draft Final (Bahasa Indonesia)

### Catatan Perbaikan atas Usulan Struktur Awal
1. **Tambah *Trust Strip* tepat di bawah Hero:** Sebelum pengunjung menggulir jauh, berikan 4 penanda ringkas (*Tersimpan Lokal · Tanpa Akun Wajib · Tanpa Iklan · Fitur Inti Gratis*) untuk langsung membangun kepercayaan agar mereka yakin mengisi email waitlist.
2. **Penanganan CTA Download Windows di Mobile:** Karena mayoritas pengunjung datang dari HP sedangkan CTA #1 adalah waitlist Android, tombol *Download Windows v0.2.5* di tampilan mobile sebaiknya diposisikan sebagai tautan sekunder yang jelas (*"Pakai laptop? Download versi Windows v0.2.5"*) agar pengunjung mobile tidak bingung mengira Kasbook hanya untuk PC.
3. **Visual Produk yang Jujur:** Di Hero, tampilkan screenshot asli aplikasi desktop (`tips.png`) dalam bingkai jendela desktop yang rapi, didampingi pratinjau kartu kecil atau placeholder berlabel jelas *"Versi Android — Sedera Hadir"* (alih-alih mockup HP palsu).
4. **Slot Testimoni / Angka Pengguna:** Tidak menampilkan angka atau testimoni fiktif. Di kode nanti, kita siapkan komponen/komentar `TODO: isi data asli` dalam kondisi nonaktif agar bisa langsung diaktifkan setelah ada ulasan nyata dari pengguna Windows atau Play Store.
5. **Kepatuhan Widget Pasar:** Berikan keterangan eksplisit bahwa *Widget Pasar* bersifat **informasi semata, bukan saran atau rekomendasi investasi**.

---

### Struktur Halaman Final & Copy Draft

#### 1. Navbar (Sticky, Minimalis)
- **Kiri:** Logo Kasbook + teks `Kasbook`
- **Tengah/Kanan (Desktop):** `Fitur` · `Privasi` · `Cara Kerja` · `Roadmap` · `FAQ`
- **Aksi Kanan:** Toggle Tema (Gelap/Terang) · Switcher Bahasa (`ID` | `EN — segera` atau siap i18n) · Tombol primer **`Gabung waitlist`**

#### 2. Hero Section
- **Badge kecil:** `Versi Android sedang disiapkan · Windows v0.2.5 sudah tersedia`
- **Headline (Playfair Display):** `Uangmu rapi, tanpa drama akhir bulan.`
- **Subheadline:** `Catat pemasukan, pantau cicilan & tagihan rutin, dan cek sisa aman belanja harianmu. Semua tersimpan lokal di perangkatmu—gratis, tanpa iklan, tanpa akun wajib.`
- **Form CTA Utama (Waitlist Android):**
  - Input: `Email kamu (untuk kabar rilis Android)`
  - Tombol: `Gabung waitlist`
  - Mikro-teks di bawah form: `Kami hanya mengirim 1–2 email saat versi Android siap diuji atau dirilis. Tanpa spam.`
- **CTA Sekunder (Desktop Windows):**
  - Tombol/Link: `Download untuk Windows (v0.2.5)` *(+ catatan ukuran file / link aman)*
- **Visual Produk:**
  - Bingkai aplikasi desktop menampilkan `tips.png` (Dasbor + Kalender + Widget Pasar + Panel Saran Untukmu) + *floating indicator* kecil `Android v1 · Dalam Pengembangan` atau preview frame placeholder siap ganti.

#### 3. Trust Strip (Ringkas, 4 Kolom)
- **Tersimpan Lokal** — Data tidak dikirim ke server
- **Tanpa Akun Wajib** — Langsung pakai tanpa login
- **Tanpa Iklan** — Layar bersih, fokus ke uangmu
- **Fitur Inti Gratis** — Dipakai kapan saja tanpa paywall dasar

#### 4. Masalah → Solusi
- **Eyebrow:** `KENAPA SERING KECOLONGAN?`
- **Judul Section:** `Bukan karena boros, tapi karena angkanya tidak kelihatan.`
- **3 Kartu Masalah → Solusi:**
  1. **Masalah:** Saldo di rekening terlihat masih aman, padahal ada sewa kos, listrik, atau cicilan yang belum terpotong.
     **Solusi Kasbook:** Fitur **Arus Kas** menghitung **Sisa Aman Dibelanjakan** per hari dan menaruh **Tagihan Terdekat** di depan mata.
  2. **Masalah:** Lupa tanggal jatuh tempo paylater atau tagihan bulanan sampai kena denda.
     **Solusi Kasbook:** Pengingat jatuh tempo otomatis dan pengelompokan tagihan per kategori, lengkap dengan panel **Saran untukmu** yang memberi peringatan saat ada tagihan mepet atau anggaran terlewat.
  3. **Masalah:** Malas pakai aplikasi keuangan karena harus daftar akun, penuh iklan, atau takut data transaksi dipakai untuk promosi pinjaman.
     **Solusi Kasbook:** Cukup buka aplikasi dan catat. Seluruh **Buku Kas**, **Jurnal**, dan **Saldo Terkunci** disimpan langsung di perangkatmu.

#### 5. Fitur Unggulan (6 Kartu + Visual Halaman Belajar)
- **Eyebrow:** `FITUR YANG SUDAH BERJALAN DI v0.2.5`
- **Judul Section:** `Lengkap untuk merapikan uang, tetap ringan dibaca.`
- **Kartu 1 — Sisa Aman Dibelanjakan & Arus Kas:** Atur anggaran per kategori dan lihat jatah belanja aman harianmu secara otomatis sebelum uang terpakai ke pos lain.
- **Kartu 2 — Tagihan, Utang & Cicilan:** Catat cicilan atau tagihan rutin sekali saja. Tagihan dikenali otomatis per kategori dan muncul sebagai pengingat sebelum jatuh tempo.
- **Kartu 3 — Panel "Saran untukmu":** Pengingat otomatis yang dihitung langsung dari angka keuanganmu sendiri—misalnya saat tagihan jatuh tempo hari ini atau kategori makan belum punya batas anggaran.
- **Kartu 4 — Dasbor, Kalender & Buku Kas:** Pantau tren pemasukan dan pengeluaran bulanan lewat grafik saldo (garis atau candlestick), cek ringkasan harian di kalender, kelola transfer antar akun, jurnal, hingga saldo terkunci.
- **Kartu 5 — Widget Pasar & Ekspor Laporan:** Pantau kurs USD/SGD/EUR ke IDR, harga emas & perak per gram, BTC/ETH, IHSG, dan BI-Rate dalam satu panel (*hanya untuk referensi informasi, bukan rekomendasi investasi*). Butuh laporan rapi? Ekspor kapan saja ke **XLSX** dan **PDF**.
- **Kartu 6 — Halaman Belajar & Personalisasi:** Bingung istilah keuangan atau alur mencatat? Ada **Panduan Kasbook**, **Glosarium**, dan tutorial singkat 3–4 menit. Tersedia dalam 5 bahasa, mode gelap/terang, serta 6 pilihan warna aksen.
- **Sorotan Visual Pendamping:** Showcase interaktif/tab switcher antara screenshot `tips.png` (Dasbor & Saran) dan `learn.png` (Halaman Belajar) + slot placeholder frame Android (`TODO: ganti dengan screenshot Android saat siap`).

#### 6. Privasi: "Datamu tetap di perangkatmu"
- **Eyebrow:** `PRINSIP PRIVASI KASBOOK`
- **Judul Section:** `Data keuanganmu bukan produk kami.`
- **Penjelasan Sederhana (2 kolom: Narasi + Diagram Alur Lokal):**
  - Berbeda dari layanan yang menyimpan catatan transaksimu di cloud untuk dianalisis atau dijadikan target iklan, Kasbook menyimpan database keuangan langsung di penyimpanan perangkatmu.
  - Tidak ada kewajiban membuat akun, tidak ada pelacak transaksi, dan tidak ada iklan. Kamu tetap memegang kendali penuh—termasuk mengekspor datamu ke XLSX atau PDF kapan pun dibutuhkan.
- **Slot Komentar Kode (Hidden):** `// TODO: isi data asli (testimoni pengguna awal / jumlah unduhan terverifikasi setelah rilis)`

#### 7. Cara Kerja (3 Langkah Sederhana)
- **Eyebrow:** `MULAI DALAM HITUNGAN MENIT`
- **Judul Section:** `Tiga langkah merapikan alur uangmu.`
- **Langkah 1 — Buat Buku Kas & Masukkan Saldo:** Pilih mata uang, pisahkan akun atau saldo terkunci jika perlu, tanpa perlu menghubungkan rekening bank.
- **Langkah 2 — Tentukan Anggaran & Tagihan Rutin:** Masukkan pos pengeluaran bulanan dan tanggal jatuh tempo cicilan atau sewa kos agar Kasbook bisa menghitung **Sisa Aman Dibelanjakan**.
- **Langkah 3 — Catat Harian & Ikuti Pengingatnya:** Pantau kalender harian, cek panel **Saran untukmu**, dan lihat tren pemasukan maupun pengeluaranmu membaik dari bulan ke bulan.

#### 8. Segera Hadir (Roadmap Terbuka)
- **Eyebrow:** `PETA JALAN PRODUK`
- **Judul Section:** `Sedang kami siapkan berikutnya.`
- **Subteks jujur:** `Kasbook saat ini aktif di Windows v0.2.5. Ini hal-hal yang sedang kami kerjakan—ditandai jelas sebagai rencana ke depan.`
- **2–3 Kartu Roadmap:**
  1. **`ROADMAP · FOKUS UTAMA` — Aplikasi Android (Gratis):** Pengalaman pencatatan harian, pengingat tagihan, dan sisa aman dibelanjakan langsung dari genggamanmu. *(Ajak gabung waitlist).*
  2. **`ROADMAP · OPSIONAL` — Backup & Sinkronisasi Opsional (Langganan):** Bagi yang ingin cadangan data atau menyinkronkan catatan antar perangkat (Windows ↔ Android). Fitur inti di perangkat tetap selalu gratis.
  3. **`ROADMAP · OPSIONAL` — Konten Edukasi Keuangan Lanjutan:** Pendalaman materi literasi keuangan yang terintegrasi dengan halaman Belajar.

#### 9. FAQ (Accordion)
1. **Apakah Kasbook benar-benar gratis?**
   Ya. Seluruh fitur inti pencatatan, anggaran, tagihan, dasbor, ekspor XLSX/PDF, dan halaman Belajar gratis. Nantinya akan ada langganan opsional untuk fitur tambahan seperti backup/sinkronisasi lintas perangkat dan konten edukasi lanjutan, namun fitur inti tetap gratis.
2. **Apakah data keuangan saya aman? Di mana data disimpan?**
   Semua data keuanganmu disimpan secara lokal di perangkatmu sendiri, tidak dikirim atau disimpan di server kami. Kamu tidak perlu membuat akun atau menghubungkan rekening bank untuk memakai Kasbook.
3. **Kapan versi Android rilis?**
   Versi Android saat ini masih dalam tahap pengembangan dan belum rilis di Play Store. Kamu bisa mendaftarkan email di waitlist agar menjadi yang pertama mendapat kabar saat versi uji coba atau rilis perdananya tersedia.
4. **Apakah ada iklan atau promosi pinjaman di dalam aplikasi?**
   Tidak ada. Kasbook bebas iklan, bebas pop-up promosi produk keuangan, dan tidak menjual data pengguna.
5. **Apakah Widget Pasar di Kasbook memberi rekomendasi investasi?**
   Tidak. Widget Pasar (kurs, emas/perak, kripto, IHSG, BI-Rate) hanya menampilkan ringkasan informasi pasar sebagai referensi harian, bukan nasihat atau rekomendasi investasi.
6. **Bagaimana cara mencadangkan data sebelum fitur sinkronisasi tersedia?**
   Kamu bisa mengekspor data dan laporanmu langsung ke format XLSX maupun PDF dari dalam aplikasi Windows, serta mencadangkan file data lokal di komputermu.

#### 10. CTA Penutup & Footer
- **CTA Penutup:**
  - Judul: `Siap rapikan keuanganmu tanpa ribet?`
  - Deskripsi: `Daftar waitlist untuk versi Android gratis, atau langsung coba versi desktop Windows v0.2.5 sekarang.`
  - Form input email waitlist + tombol `Gabung waitlist` + tautan `Download Windows v0.2.5`.
- **Footer:**
  - Kolom Brand: Logo + `Kasbook v0.2.5` + deskripsi singkat 1 baris.
  - Kolom Navigasi: Fitur · Privasi · Roadmap · FAQ.
  - Kolom Legal & Kontak: Email kontak (`TODO: isi email resmi`) · Halaman Kebijakan Privasi (`/kebijakan-privasi`) · Catatan disclaimer Widget Pasar.

---

## 4. Design System Ringkas

Selaras dengan tampilan asli aplikasi desktop Kasbook (`tips.png` & `learn.png`) yang tenang, presisi, dan kontras tinggi:

### Palet Warna (CSS Custom Properties)
| Token | Dark Mode (Default) | Light Mode (Toggle) | Penggunaan |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#181818` | `#FAF9F6` | Latar utama halaman |
| `--bg-surface` | `#1E1E1E` | `#FFFFFF` | Latar section alternatif / container |
| `--bg-panel` | `#252526` | `#F3F2EE` | Kartu fitur, modal, FAQ, form card |
| `--bg-elevated` | `#2D2D30` | `#E8E6E0` | Hover state kartu, input fill |
| `--border-subtle` | `#333336` | `#E2DFD7` | Garis pemisah tipis `1px` |
| `--text-primary` | `#F4F4F5` | `#18181B` | Judul & teks utama |
| `--text-secondary` | `#A1A1AA` | `#52525B` | Subheadline, deskripsi, label |
| `--accent` | `#F59E0B` | `#F59E0B` | Tombol utama, highlight aktif |
| `--accent-on` | `#1C1400` | `#1C1400` | Teks di atas tombol `#F59E0B` (kontras > 9:1) |
| `--accent-link` | `#FBBF24` | `#B45309` | Link inline & teks aksen *(Light pakai `#B45309` agar lolos WCAG AA)* |
| `--semantic-up` | `#10B981` | `#059669` | Pemasukan / saldo naik / status sukses |
| `--semantic-down` | `#EF4444` | `#DC2626` | Pengeluaran / saldo turun / error validasi |
| `--semantic-info` | `#38BDF8` | `#0284C7` | Badge/kartu `Saran` & info roadmap |

### Tipografi
- **Display / Judul Besar (`H1`, `H2`):** `Playfair Display`, serif — bobot `600`/`700`, `line-height: 1.15`, `letter-spacing: -0.02em`.
  - `H1`: `clamp(2.25rem, 4.5vw, 3.5rem)`
  - `H2`: `clamp(1.75rem, 3vw, 2.35rem)`
- **UI & Teks (`H3`, Body, Form, Nav):** `Google Sans` *(dengan fallback stack `'Plus Jakarta Sans', system-ui, -apple-system, sans-serif` — lihat catatan lisensi font di Bagian 9)*.
  - Body: `1rem` (`16px`), `line-height: 1.65`.
  - Angka & nominal (`Rp`, tanggal, versi): `font-variant-numeric: tabular-nums`.

### Spacing, Radius & Komponen
- **Skala Spacing:** Kelipatan `4px` / `8px` (`16px` mobile padding, `24px` tablet, `64px–96px` antar section). Max width konten: `1120px`.
- **Radius:** Tajam-terstruktur seperti aplikasi desktop (`8px` tombol & input, `12px` kartu, `9999px` hanya untuk badge kecil).
- **Komponen Inti:**
  - **Button Primary:** Fill `#F59E0B`, teks `#1C1400`, bold `600`, hover `#FBBF24`, focus ring `2px solid #FBBF24` dengan `offset-2`.
  - **Button Secondary:** Border `1px solid #3F3F46` (dark) / `#D4D4D8` (light), transparan, teks primary, hover surface elevated.
  - **Card:** Background `--bg-panel`, border `1px solid --border-subtle`, padding `24px`, transisi halus border ke `--accent` (30% opacity) saat hover.
  - **Waitlist Input Group:** Input tinggi `48px` (`min-height: 44px` wajib untuk touch target mobile), inline bersama tombol di desktop, stacked vertikal di mobile (`< 640px`), disertai state *idle / loading / success / error* yang ramah pembaca layar (`aria-live="polite"`).
  - **Animasi:** CSS scroll-reveal ringan (`opacity` + `translateY(12px)`) menggunakan `IntersectionObserver`, otomatis dinonaktifkan saat `@media (prefers-reduced-motion: reduce)`.

---

## 5. Wireframe Teks (ASCII)

### A. Mobile (`375px`) — Hero & Fitur
```text
+---------------------------------------+
| [Logo] Kasbook      [☀/🌙] [Waitlist] |  <-- Sticky Navbar
+---------------------------------------+
|  [Android segera hadir · Win v0.2.5]  |
|                                       |
|  Uangmu rapi, tanpa                   |
|  drama akhir bulan.                   |  <-- Playfair Display
|                                       |
|  Catat pemasukan, pantau cicilan,     |
|  dan cek sisa aman belanja harian.    |
|  Tersimpan lokal, gratis, no iklan.   |
|                                       |
|  +---------------------------------+  |
|  | emailkamu@gmail.com             |  |
|  +---------------------------------+  |
|  |       Gabung waitlist           |  |  <-- Primary #F59E0B
|  +---------------------------------+  |
|  Tanpa spam. Kabar rilis Android saja.|
|                                       |
|  Pakai laptop? Download Windows v0.2.5|  <-- Link sekunder jelas
|                                       |
|  +---------------------------------+  |
|  | [ Frame Desktop Kasbook ]       |  |
|  |   (tips.png - aspek 16:10)      |  |
|  +---------------------------------+  |
+---------------------------------------+
| ✓ Lokal   ✓ No Akun   ✓ No Iklan      |  <-- Trust Strip (2x2 grid)
| ✓ Fitur Inti Gratis                   |
+---------------------------------------+
|  FITUR YANG SUDAH BERJALAN            |
|  Lengkap merapikan uang,              |
|  tetap ringan dibaca.                 |
|                                       |
|  +---------------------------------+  |
|  | [Icon] Sisa Aman Dibelanjakan   |  |
|  | Hitung jatah aman per hari...   |  |
|  +---------------------------------+  |
|  +---------------------------------+  |
|  | [Icon] Tagihan & Cicilan        |  |
|  | Pengingat jatuh tempo...        |  |
|  +---------------------------------+  |
|  +---------------------------------+  |
|  | [Pratinjau UI: Tab Dasbor/Belajar] |
|  | [Slot TODO: Mockup HP Android]  |  |
|  +---------------------------------+  |
+---------------------------------------+
```

### B. Desktop (`1280px`) — Hero & Fitur
```text
+------------------------------------------------------------------------------+
| [Logo] Kasbook         Fitur   Privasi   Cara Kerja   Roadmap   FAQ   [☀][Waitlist] |
+------------------------------------------------------------------------------+
|                                                                              |
|  [Android segera hadir · Windows v0.2.5]                                     |
|                                                                              |
|  Uangmu rapi, tanpa                  +------------------------------------+  |
|  drama akhir bulan.                  | o o o  Kasbook — Dasbor            |  |
|                                      |------------------------------------|  |
|  Catat pemasukan, pantau cicilan,    | [ Kalender ] [ Grafik ] [ Saran ]  |  |
|  dan cek sisa aman harian—semua      |            (tips.png)              |  |
|  tersimpan lokal di perangkatmu.     |                                    |  |
|                                      +------------------------------------+  |
|  [ emailkamu@gmail.com ] [Gabung waitlist]  |  [Android Preview: Segera Hadir] |
|  Tanpa spam. Khusus kabar rilis Android.                                     |
|  [ ↓ Download untuk Windows (v0.2.5) ]                                       |
|                                                                              |
+------------------------------------------------------------------------------+
|  [✓ Tersimpan Lokal]  [✓ Tanpa Akun]  [✓ Tanpa Iklan]  [✓ Fitur Inti Gratis] |
+------------------------------------------------------------------------------+
|                                                                              |
|                     Lengkap untuk merapikan uang,                            |
|                          tetap ringan dibaca.                                |
|                                                                              |
|  +-----------------------+ +-----------------------+ +---------------------+ |
|  | Sisa Aman Dibelanjakan| | Tagihan & Cicilan     | | Saran untukmu       | |
|  +-----------------------+ +-----------------------+ +---------------------+ |
|  +-----------------------+ +-----------------------+ +---------------------+ |
|  | Dasbor, Kalender &    | | Widget Pasar & Ekspor | | Halaman Belajar &   | |
|  | Buku Kas              | | (Info non-investasi)  | | Personalisasi       | |
|  +-----------------------+ +-----------------------+ +---------------------+ |
|                                                                              |
|  +------------------------------------------------------------------------+  |
|  |  [Tab: Dasbor & Saran (tips.png)]  [Tab: Belajar (learn.png)]          |  |
|  |  [Area Visual Desktop]            | [Frame Placeholder Android (TODO)] |  |
|  +------------------------------------------------------------------------+  |
+------------------------------------------------------------------------------+
```

---

## 6. Pilihan Tech Stack, Struktur Folder & Library

### Rekomendasi Stack: **Astro 5 + Tailwind CSS v4 (Static Output)**
**Mengapa Astro + Tailwind v4 paling cocok dibanding Vite + React SPA?**
1. **Performa Mobile & Lighthouse ≥ 90:** Landing page adalah konten statis dengan sedikit interaktivitas (form waitlist, toggle tema, tab preview, accordion FAQ). Astro mengirimkan HTML murni dengan JS minimal (< 5 KB), sehingga waktu muat di HP mid-range dan koneksi 4G Indonesia sangat cepat.
2. **Optimasi Gambar Bawaan:** Komponen `<Image />` dan `<Picture />` di Astro otomatis mengonversi `tips.png` dan `learn.png` ke format **AVIF/WebP**, menghasilkan `srcset` responsif, dan mencegah CLS (layout shift).
3. **SEO & Multi-bahasa (i18n):** Halaman ter-render penuh di build time dengan `<meta>`, Open Graph, dan `@astrojs/sitemap` siap pakai, serta mendukung routing i18n (`/id` dan `/en`) hanya lewat file kamus JSON/TS.

*(Catatan: Jika kamu lebih nyaman memakai **Vite + React + Tailwind v4** karena satu ekosistem dengan aplikasi Electron, itu juga sangat bisa dilakukan—namun perlu tambahan setup pre-render/SSG dan optimasi gambar manual agar skor Lighthouse mobile setara.)*

### Library & Dependensi Minimal
- `astro` (core static site generator)
- `@tailwindcss/vite` + `tailwindcss` v4
- `@astrojs/sitemap` (generate `sitemap-index.xml` otomatis)
- `lucide-react` atau `lucide-astro` (ikon tipis 1.5px yang rapi dan ringan, tanpa bundle besar)
- Font: self-hosted `.woff2` (`@fontsource/playfair-display` dan `@fontsource/plus-jakarta-sans` atau `Google Sans` jika aset font tersedia) agar tidak ada flash text dan tidak bergantung pada CDN eksternal yang bisa melambat atau melacak IP pengunjung.

### Rencana Struktur Folder
```text
kasbook-landing/
├── astro.config.mjs
├── package.json
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   ├── logo-512.png
│   ├── og-image.png          # Dibuat khusus (1200x630) untuk preview WhatsApp/X
│   └── robots.txt
└── src/
    ├── assets/
    │   ├── tips.png          # Dioptimasi Astro -> AVIF/WebP
    │   └── learn.png
    ├── i18n/
    │   ├── id.ts             # Kamus copy Bahasa Indonesia (utama)
    │   └── en.ts             # Struktur siap pakai untuk English
    ├── styles/
    │   └── global.css        # Tailwind v4 + CSS tokens dark/light theme
    ├── layouts/
    │   └── BaseLayout.astro  # SEO meta, OG tags, theme script anti-flash, analytics
    ├── components/
    │   ├── Navbar.astro
    │   ├── Hero.astro
    │   ├── WaitlistForm.astro
    │   ├── TrustStrip.astro
    │   ├── ProblemSolution.astro
    │   ├── FeaturesGrid.astro
    │   ├── ProductShowcase.astro  # Tab tips.png / learn.png + Android placeholder
    │   ├── PrivacySection.astro
    │   ├── HowItWorks.astro
    │   ├── RoadmapSection.astro
    │   ├── FaqSection.astro
    │   └── Footer.astro
    └── pages/
        ├── index.astro            # Halaman utama Bahasa Indonesia
        └── kebijakan-privasi.astro # Halaman kebijakan privasi website & waitlist
```

---

## 7. Rencana Form Waitlist, Hosting & Analytics

### A. Opsi Form Waitlist Tanpa Backend Sendiri
| Opsi | Kelebihan | Kekurangan / Batasan | Cocok untuk Kasbook? |
| :--- | :--- | :--- | :--- |
| **1. Google Sheets via Apps Script (Web App)** | **Gratis kuota besar**, langsung jadi tabel email rapi untuk undangan beta Play Store, tanpa vendor pihak ke-3 tambahan. | Perlu 1 skrip Apps Script sederhana + proteksi honeypot/rate limit dasar; respon agak ~500ms. | **Sangat cocok** (ekonomis & praktis) |
| **2. Supabase (Free Tier + RLS Insert-Only)** | Aman, profesional, mudah cek duplikat email (`UNIQUE`), bisa diekspor CSV kapan saja, zero redirect. | Project free tier ter-pause jika 7 hari tidak ada aktivitas (bisa dihindari dengan ping atau saat trafik aktif). | **Sangat cocok** (paling rapi secara teknis) |
| **3. Netlify Forms / Cloudflare Pages Function + D1** | Menyatu langsung dengan hosting; jika pakai Cloudflare Pages + D1 gratis kuotanya sangat lega dan cepat. | Mengikat ke provider hosting tertentu (Netlify gratis max 100 submission/bulan). | Cocok jika memilih **Cloudflare Pages** |
| **4. Formspree** | Setup paling cepat (hanya URL endpoint). | Paket gratis dibatasi **50 submission/bulan**—berisiko cepat penuh jika postingan rilis ramai. | Kurang aman jika trafik tinggi |

**Rekomendasi:**
- Hosting di **Cloudflare Pages** (gratis bandwidth tak terbatas, edge CDN cepat di Indonesia) + endpoint waitlist menggunakan **Cloudflare Pages Function + D1** *(atau **Supabase** jika ingin terpisah dari hosting, atau **Google Apps Script** jika ingin nol konfigurasi database)*.
- Tambahkan kolom tersembunyi (*honeypot*) + validasi format email di sisi klien & server + pesan status yang jujur (termasuk penanganan jika email sudah terdaftar atau gagal jaringan).

### B. Analytics Ramah Privasi
- **Rekomendasi Utama:** **Cloudflare Web Analytics** (gratis, tanpa cookie, tidak melacak lintas situs, nol PII) jika host di Cloudflare Pages, **atau Umami Cloud** (tier gratis hingga 100.000 event/bulan, cookie-less, open-source).
- **Keterbukaan di Footer & Kebijakan Privasi:** Jelaskan secara terang-terangan bahwa website ini tidak memakai Google Analytics ataupun pixel iklan; hanya mencatat statistik kunjungan agregat tanpa cookie, dan email waitlist hanya dipakai untuk mengabari rilis Android (bisa dihapus kapan saja).

---

## 8. Daftar Tugas Bertahap (Task List)

Setelah rencana disetujui, eksekusi dilakukan bertahap dengan preview di setiap akhir tahap:

1. **Tahap 1 — Inisialisasi Proyek & Design System**
   - Buat proyek di `C:\Users\kylee\.gemini\antigravity\scratch\kasbook-landing` (atau folder pilihanmu), setup Astro + Tailwind v4, font, variabel warna Dark/Light, dan toggle tema anti-flash.
   - *Preview 1:* Verifikasi struktur styling, tipografi, dan tombol/kartu dasar.
2. **Tahap 2 — Layout, Navbar, Hero & Waitlist UI**
   - Implementasi `BaseLayout.astro` (SEO & OG tags), `Navbar`, `Hero` (termasuk form waitlist interaktif + CTA Windows + frame screenshot), dan `TrustStrip`.
   - *Preview 2:* Cek tampilan mobile & desktop di browser (dark & light mode).
3. **Tahap 3 — Section Konten Utama & Showcase Produk**
   - Bangun `ProblemSolution`, `FeaturesGrid`, `ProductShowcase` (tab switcher `tips.png` / `learn.png` + placeholder Android berlabel `TODO`), dan `PrivacySection`.
   - *Preview 3:* Cek tata letak, kontras, dan optimasi gambar WebP/AVIF.
4. **Tahap 4 — Cara Kerja, Roadmap, FAQ, Halaman Kebijakan Privasi & Footer**
   - Lengkapi `HowItWorks`, `RoadmapSection`, `FaqSection` (aksesibel keyboard), `Footer`, dan `/kebijakan-privasi`.
   - *Preview 4:* Uji alur penuh halaman dari atas sampai bawah.
5. **Tahap 5 — Integrasi Endpoint Waitlist, i18n, Aksesibilitas & Audit Lighthouse**
   - Hubungkan endpoint waitlist pilihanmu, rapikan kamus `id.ts` & kerangka `en.ts`, siapkan `og-image.png`, sitemap, serta audit Lighthouse (target ≥ 90 mobile) dan navigasi keyboard.
   - *Preview 5:* Laporan hasil audit final dan panduan deploy.

---

## 9. Pertanyaan & Asumsi untuk Dikonfirmasi

Sebelum saya mulai menulis kode, mohon konfirmasi hal-hal berikut:

1. **Pilihan Tech Stack:** Setuju menggunakan **Astro + Tailwind v4**, atau tetap ingin **Vite + React + Tailwind v4**?
2. **Link Download Windows v0.2.5:** URL apa yang harus dipasang pada tombol *Download untuk Windows* (misalnya GitHub Releases, link installer `.exe` langsung, atau placeholder dulu)?
3. **Backend Waitlist & Hosting:** Dari opsi di Bagian 7, mana yang paling sesuai buatmu? *(Misal: Cloudflare Pages + D1, Vercel + Supabase, atau Google Sheets via Apps Script)*
4. **Font `Google Sans`:** `Google Sans` tidak tersedia secara publik di Google Fonts CDN. Apakah kamu punya file font `.woff2` dari build Electron untuk di-*self-host*, atau boleh memakai **`Plus Jakarta Sans`** / **`DM Sans`** sebagai pasangan `Playfair Display` di web?
5. **Kontak & Kebijakan Privasi:** Email kontak resmi apa yang ingin ditampilkan di footer dan halaman `/kebijakan-privasi`? (Apakah perlu menampilkan nama pengembang/studio atau cukup *Tim Kasbook*?)
6. **Bahasa di V1:** Apakah peluncuran awal cukup Bahasa Indonesia saja (dengan struktur i18n `en.ts` siap diisi), atau ingin tombol ganti bahasa `ID / EN` langsung aktif sejak hari pertama?
7. **Lokasi Aset Gambar:** Saat tahap coding nanti, apakah saya buat dulu dengan aset placeholder sementara atau kamu akan menaruh `logo.svg`, `logo-512.png`, `favicon.ico`, `tips.png`, dan `learn.png` ke folder proyek? *(Untuk sementara saya juga bisa menyalin dari 4 gambar yang barusan kamu unggah jika sesuai).*
