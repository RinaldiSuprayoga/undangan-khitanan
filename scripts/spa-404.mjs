/**
 * spa-404.mjs — dijalankan otomatis setelah `vite build`.
 *
 * Menyalin dist/index.html → dist/404.html agar link path seperti
 * https://domain-anda/Udin bisa dibuka langsung di hosting statis
 * (GitHub Pages, Netlify, dsb.) tanpa konfigurasi rewrite —
 * hosting akan menyajikan 404.html untuk path yang tidak dikenal,
 * dan aplikasi tetap membaca nama tamu dari URL.
 *
 * Penting: link dibagikan tanpa slash di akhir (…/Udin, bukan …/Udin/).
 */
import { copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const indexHtml = join(distDir, 'index.html');

if (!existsSync(indexHtml)) {
  console.error('[spa-404] dist/index.html tidak ada — jalankan vite build dulu.');
  process.exit(1);
}

copyFileSync(indexHtml, join(distDir, '404.html'));
console.log('[spa-404] dist/404.html dibuat (fallback untuk link per tamu)');
