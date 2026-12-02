# Status Landing Page Kasbook

Terakhir diperbarui: 2 Desember 2026, malam.

## Ringkasan
- **Website sudah online:** https://nurhanifshiddiqagustian-ux.github.io/kasbook-landing/
- **Repo:** https://github.com/nurhanifshiddiqagustian-ux/kasbook-landing (publik). Setiap push ke `main` otomatis membangun ulang dan mempublikasikan website lewat GitHub Actions (`.github/workflows/deploy.yml`).
- **Folder lokal:** `E:\My Project\Coding\WEB\kasbook-landing`
- **Stack:** Astro 5 + Tailwind v4, output statis, font Playfair Display + Plus Jakarta Sans.

## Asal-usul
- Dibangun oleh Antigravity di `.gemini\antigravity\scratch\kasbook-landing`, lalu dipindah ke folder ini dan dilanjutkan dengan Claude Code.
- Rencana aslinya ada di [antigravity/implementation_plan.md](antigravity/implementation_plan.md).

## Progres
- [x] Tahap 1–4 dari plan: semua section, halaman `/kebijakan-privasi`, tema gelap/terang
- [x] Git + GitHub + deploy otomatis ke GitHub Pages (base path `/kasbook-landing`, lewat helper `src/utils/url.ts`)
- [x] Kredit pembuat di footer + halaman `/kredit` (atribusi font, ikon, framework)
- [ ] Tahap 5 (sisa):
  - [ ] Link installer Windows (lihat "Langkah berikutnya")
  - [ ] Endpoint waitlist asli (form masih "mode pratinjau")
  - [ ] Email kontak resmi (`site.ts` masih `TODO: halo@kasbook.app`)
  - [ ] Script analytics (konfigurasi sudah ada, belum dipasang di BaseLayout)
  - [ ] `og-image` untuk preview link di WhatsApp/sosmed
  - [ ] Audit Lighthouse (target ≥ 90 di mobile) + cek navigasi keyboard
  - [ ] Screenshot Android (slot di ProductShowcase), testimoni/angka asli (PrivacySection)

## Keputusan yang masih terbuka
1. **Nama produk.** `kasbook.com` sudah dipakai produk Indonesia sejenis ("KasBook AI — Catat Keuangan Semudah Chat", terdaftar Maret 2026). Sebelum beli domain: cek merek "kasbook" di https://pdki-indonesia.dgip.go.id (kelas 9 & 36), lalu putuskan tetap pakai "Kasbook" atau ganti nama sekarang, mumpung Android belum rilis.
2. **Domain.** Hasil cek RDAP: kasbook.id, kasbook.app, kasbook.my.id, kasbookapp.com, dan getkasbook.com masih tersedia. Jangan beli sebelum poin 1 jelas. Jangan pilih kasbook.online (perpanjangan sekitar Rp626 ribu/tahun, reputasi .online kurang baik). Kalau domain sudah ada: isi Custom domain di GitHub Pages, lalu set `SITE_URL` + `BASE_PATH=/`.
3. **Ejaan nama di kredit.** Website memakai "Nurhanif Shiddiq Agustian **Ayubinata**", sedangkan akun GitHub memakai "**Alayyubi**". Pastikan mana yang benar (`src/config/site.ts` → `developerName`).

## Langkah berikutnya: link download Windows
1. Buat repo **publik** `kasbook-releases` (dengan README).
2. Releases → Draft a new release → tag `v0.2.5` → upload `.exe` → Publish.
3. Salin link file `.exe` dan pasang di website (bisa lewat `site.ts`, atau di variabel `PUBLIC_WINDOWS_DOWNLOAD_URL` pada Settings → Secrets and variables → Actions → Variables).
4. Opsional: tambahkan catatan soal peringatan Windows SmartScreen (installer belum ditandatangani).
5. Sementara link belum ada, tulisan oranye "TODO: Tautan installer…" **terlihat oleh pengunjung**. Sebaiknya diganti dengan teks yang lebih rapi.

## Preview lokal
`npx astro dev --host`, lalu buka `http://localhost:4321/kasbook-landing/` (dari HP: pakai IP komputer, port sama).

## Catatan dari pemilik
<!-- Isi di sini: bagian mana yang belum disukai, error yang sempat terlihat, dsb. -->
-
