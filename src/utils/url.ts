/**
 * Tambahkan base path (bila situs tidak di root, mis. `/sub`) ke path internal.
 * Dengan base `/sub`: `withBase('/kredit')` → `/sub/kredit`. Dengan base `/` (sekarang): path tidak berubah.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path.startsWith('/')) return path;
  return `${base}${path}` || '/';
}
