/**
 * generate-guest-pages.mjs — dijalankan otomatis setelah `vite build`.
 *
 * Membuat dist/<slug>/index.html untuk setiap tamu di src/data/guests.ts
 * agar link seperti https://domain-anda/warga-rt-03 bisa dibuka langsung
 * di hosting statis (GitHub Pages dsb.) yang tidak punya SPA rewrite.
 *
 * Halaman salinan diberi <base href="../"> supaya aset (./assets, ./images)
 * tetap tersolusi dari root meski dibuka di subfolder.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const guestsPath = join(root, 'src', 'data', 'guests.ts');
const distDir = join(root, 'dist');

if (!existsSync(distDir)) {
  console.error('[guest-pages] dist/ tidak ada — jalankan vite build dulu.');
  process.exit(1);
}

const src = readFileSync(guestsPath, 'utf8');

// Ambil isi objek `guests`, lalu ekstrak semua key slug: 'nama-slug': {
const block = src.match(/export const guests[^{]*\{([\s\S]*?)\n\};/)?.[1] ?? '';
const slugs = [...block.matchAll(/['"]([a-z0-9-]+)['"]\s*:\s*\{/g)].map((m) => m[1]);

if (slugs.length === 0) {
  console.error(
    '[guest-pages] Tidak menemukan slug di src/data/guests.ts.\n' +
      "  Format yang dibaca: 'slug-url': { salutation: '...', name: '...' },",
  );
  process.exit(1);
}

const indexHtml = readFileSync(join(distDir, 'index.html'), 'utf8');
const withBase = indexHtml.includes('<base')
  ? indexHtml
  : indexHtml.replace(/<head([^>]*)>/i, '<head$1><base href="../">');

for (const slug of slugs) {
  if (slug === 'index') continue;
  const dir = join(distDir, slug);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), withBase);
}

console.log(`[guest-pages] ${slugs.length} halaman tamu dibuat: ${slugs.join(', ')}`);
