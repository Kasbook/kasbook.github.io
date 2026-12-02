export const siteConfig = {
  version: '0.2.5',
  // TODO: Isi URL installer resmi Kasbook Windows (.exe / GitHub Releases)
  windowsDownloadUrl: (import.meta.env.PUBLIC_WINDOWS_DOWNLOAD_URL as string | undefined) ?? '',
  // TODO: Isi endpoint waitlist (Google Apps Script / Supabase / Cloudflare D1)
  waitlistEndpoint: (import.meta.env.PUBLIC_WAITLIST_URL as string | undefined) ?? '',
  // TODO: Isi email kontak resmi & nama pengembang
  contactEmail: 'TODO: halo@kasbook.app',
  developerName: 'TODO: Tim Kasbook',
  // Analytics ramah privasi (opsional, cookie-less; hanya aktif jika diisi)
  umamiScriptUrl: (import.meta.env.PUBLIC_UMAMI_SCRIPT_URL as string | undefined) ?? '',
  umamiWebsiteId: (import.meta.env.PUBLIC_UMAMI_WEBSITE_ID as string | undefined) ?? '',
  cfBeaconToken: (import.meta.env.PUBLIC_CF_BEACON_TOKEN as string | undefined) ?? '',
} as const;
