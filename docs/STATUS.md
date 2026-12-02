# Status Landing Page Kasbook

Terakhir dicek: 2 Desember 2026, 23:05 WIB.

## Asal-usul
- Dibangun oleh Antigravity di `C:\Users\kylee\.gemini\antigravity\scratch\kasbook-landing`, lalu disalin ke folder ini. Isinya identik dengan salinan scratch (sudah dicek pakai diff).
- Rencana aslinya ada di [antigravity/implementation_plan.md](antigravity/implementation_plan.md). Antigravity tidak membuat `task.md`, jadi progres di bawah ini disusun dari transcript-nya.
- Stack: Astro 5 + Tailwind v4, output statis, font Playfair Display + Plus Jakarta Sans.

## Progres (bagian 8 dari plan)
- [x] Tahap 1: inisialisasi, design system, toggle tema
- [x] Tahap 2: BaseLayout, Navbar, Hero, form waitlist (UI), TrustStrip
- [x] Tahap 3: ProblemSolution, FeaturesGrid, ProductShowcase, PrivacySection
- [x] Tahap 4: HowItWorks, Roadmap, FAQ, ClosingCta, Footer, `/kebijakan-privasi` (sudah diverifikasi di browser oleh Antigravity: 0 error di console)
- [ ] Tahap 5: **baru dimulai saat kuota habis**
  - [x] `site.ts` membaca env (`PUBLIC_WAITLIST_URL`, `PUBLIC_WINDOWS_DOWNLOAD_URL`, Umami/CF Beacon), plus `.env.example`
  - [x] Kamus `id.ts` lengkap, `types.ts` lengkap, `en.ts` masih kerangka
  - [ ] Script analytics belum dipasang di BaseLayout (konfigurasinya ada, tapi belum dipakai di mana pun)
  - [ ] Pengiriman waitlist ke endpoint asli (form masih "mode pratinjau")
  - [ ] `og-image.png` (sekarang `og:image` masih pakai `logo-512.png`)
  - [ ] Audit Lighthouse (target ≥ 90 di mobile) dan cek navigasi keyboard
  - [ ] Panduan deploy

## Kondisi saat ini
- `npm run build` **lolos**: 2 halaman, sitemap jadi.
- Tidak ada file setengah jadi yang membuat build gagal.
- `astro check` belum dijalankan (`@astrojs/check` belum terpasang).

## Masih placeholder (butuh keputusan pemilik)
- URL installer Windows v0.2.5
- Endpoint waitlist (Apps Script / Supabase / Cloudflare D1)
- Email kontak (`site.ts`: masih `TODO: ...`). Nama pengembang sudah diisi.
- Domain produksi: sementara GitHub Pages (https://nurhanifshiddiqagustian-ux.github.io/kasbook-landing/). Domain sendiri: set env `SITE_URL` + `BASE_PATH=/`
- Screenshot Android (slot di ProductShowcase)
- Testimoni/angka asli (PrivacySection, baris 89)

## Catatan dari pemilik
<!-- Isi di sini: bagian mana yang belum disukai, error yang sempat terlihat, dsb. -->
-
