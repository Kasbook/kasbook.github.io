# Status Landing Page Kasbook

Terakhir diperbarui: 3 Desember 2026, dini hari.

## Ringkasan
- **Website sudah online:** https://kasbook.github.io/
- **Organisasi GitHub `kasbook`** (dibuat 3 Des 2026) menampung semua repo:
  - `kasbook/kasbook.github.io` (publik): website ini. Setiap push ke `main` otomatis membangun ulang dan mempublikasikan website lewat GitHub Actions (`.github/workflows/deploy.yml`).
  - `kasbook/releases` (publik): installer di GitHub Releases.
  - `kasbook/app` (private): kode aplikasi.
- Dulu ada di akun pribadi (`kasbook-landing`, `kasbook-releases`, `kasbook`). Link repo lama dialihkan GitHub, tapi alamat website lama `…-ux.github.io/kasbook-landing` sudah mati.
- **Folder lokal:** `E:\My Project\Coding\WEB\kasbook-landing`
- **Stack:** Astro 5 + Tailwind v4, output statis, font Playfair Display + Plus Jakarta Sans.

## Asal-usul
- Dibangun oleh Antigravity di `.gemini\antigravity\scratch\kasbook-landing`, lalu dipindah ke folder ini dan dilanjutkan dengan Claude Code.
- Rencana aslinya ada di [antigravity/implementation_plan.md](antigravity/implementation_plan.md).

## Progres
- [x] Tahap 1–4 dari plan: semua section, halaman `/kebijakan-privasi`, tema gelap/terang
- [x] Git + GitHub + deploy otomatis ke GitHub Pages (situs di root `/`; link internal tetap lewat helper `src/utils/url.ts`)
- [x] Kredit pembuat di footer + halaman `/kredit` (atribusi font, ikon, framework)
- [ ] Tahap 5 (sisa):
  - [x] Link installer Windows v1.0.0 + catatan SmartScreen di bawah tombol (lihat "Rilis versi baru")
  - [ ] Endpoint waitlist asli (form masih "mode pratinjau")
  - [x] Email kontak: `nurhanifshiddiqagustian@gmail.com` (bisa diklik; ganti bila ada email di domain sendiri)
  - [ ] Script analytics (konfigurasi sudah ada, belum dipasang di BaseLayout)
  - [ ] `og-image` untuk preview link di WhatsApp/sosmed
  - [ ] Audit Lighthouse (target ≥ 90 di mobile) + cek navigasi keyboard
  - [ ] Screenshot Android (slot di ProductShowcase), testimoni/angka asli (PrivacySection)

## Keputusan yang masih terbuka
1. **Nama produk.** `kasbook.com` sudah dipakai produk Indonesia sejenis ("KasBook AI — Catat Keuangan Semudah Chat", terdaftar Maret 2026). Sebelum beli domain: cek merek "kasbook" di https://pdki-indonesia.dgip.go.id (kelas 9 & 36), lalu putuskan tetap pakai "Kasbook" atau ganti nama sekarang, mumpung Android belum rilis.
2. **Domain.** Hasil cek RDAP: kasbook.id, kasbook.app, kasbook.my.id, kasbookapp.com, dan getkasbook.com masih tersedia. Jangan beli sebelum poin 1 jelas. Jangan pilih kasbook.online (perpanjangan sekitar Rp626 ribu/tahun, reputasi .online kurang baik). Kalau domain sudah ada: isi Custom domain di GitHub Pages (repo `kasbook.github.io`), lalu set `SITE_URL`.

## Rilis versi baru
- Penomoran versi aplikasi di-reset: rilis publik pertama adalah **Windows v1.0.0** (3 Des 2026). Build lama 0.1.x–0.2.5 tidak pernah dirilis.
- Installer ada di GitHub Releases repo publik `kasbook/releases`; kode aplikasi ada di repo private `kasbook/app`.
- Tombol download memakai link tetap: `https://github.com/kasbook/releases/releases/latest/download/Kasbook-Setup.exe` (bawaan di `site.ts`).
- Setiap rilis baru:
  1. Di `kasbook/releases`: Release baru dengan tag `vX.Y.Z`, upload berkas bernama persis `Kasbook-Setup.exe`.
  2. Di website: ubah `version` di `src/config/site.ts`. Semua teks versi di situs ikut berubah. Link tidak perlu diganti.
- Installer belum ditandatangani (code signing berbayar). Di bawah tombol download ada catatan cara melewati peringatan SmartScreen. Opsi gratis bertanda tangan nanti: Microsoft Store (tunggu keputusan nama).

## Preview lokal
`npx astro dev --host`, lalu buka `http://localhost:4321/` (dari HP: pakai IP komputer, port sama).

## Catatan dari pemilik
<!-- Isi di sini: bagian mana yang belum disukai, error yang sempat terlihat, dsb. -->
-
