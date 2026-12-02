/**
 * Tambahkan base path (mis. `/kasbook-landing` di GitHub Pages) ke path internal.
 * `withBase('/kredit')` → `/kasbook-landing/kredit`, `withBase('/#faq')` → `/kasbook-landing/#faq`.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path.startsWith('/')) return path;
  return `${base}${path}` || '/';
}
