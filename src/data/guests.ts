/**
 * NAMA TAMU DINAMIS DARI URL — tidak ada daftar nama yang perlu disimpan.
 *
 * Cara pakai: tempel nama tamu di akhir link undangan.
 *   https://domain-anda/Udin         → "Udin"
 *   https://domain-anda/Kipli        → "Kipli"
 *   https://domain-anda/warga-rt-03  → "Warga RT 03"  (strip dibaca sebagai spasi)
 *   https://domain-anda/Warga RT 03  → "Warga RT 03"  (spasi boleh juga)
 *   https://domain-anda/#Udin        → format cadangan (hash), untuk hosting
 *                                      yang tidak menjalankan fallback 404
 *
 * Aturan tampilan:
 * - Strip (-) dan underscore (_) dibaca sebagai spasi
 * - Tiap kata dikapitalkan dengan rapi (/udin dan /UDIN → "Udin")
 * - Kata "rt"/"rw" selalu tampil "RT"/"RW"
 * - Karakter selain huruf, angka, spasi, . ' & ( ) dibuang — maks 40 karakter
 * - Hasil kosong/tidak valid → nama default (lihat DEFAULT_GUEST_NAME)
 *
 * Catatan: jangan tambahkan slash di akhir link (…/Udin, bukan …/Udin/).
 */

const DEFAULT_GUEST_NAME = 'Warga RT 03';

/** Kapitalisasi satu kata: rt/rw → RT/RW, kata huruf murni → Title Case */
function fixWord(word: string): string {
  const lower = word.toLowerCase();
  if (lower === 'rt' || lower === 'rw') return lower.toUpperCase();
  if (/^\p{L}+$/u.test(word)) {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }
  // Kata campuran (ada angka/tanda): kapitalkan huruf pertama saja
  return word.replace(/^\p{L}/u, (c) => c.toUpperCase());
}

/** Normalisasi potongan URL menjadi nama tampilan; null bila kosong/tak valid */
function sanitizeToName(raw: string): string | null {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    /* pakai apa adanya bila encoding rusak */
  }

  const cleaned = decoded
    .replace(/[+_]+/g, ' ')
    .replace(/-+/g, ' ')
    .replace(/[^\p{L}\p{N} .,'&()]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40)
    .trim();

  if (!cleaned) return null;
  return cleaned.split(' ').map(fixWord).join(' ');
}

/**
 * Ambil nama tamu dari URL. Urutan pembacaan:
 * 1. Path terakhir : /Udin
 * 2. Hash          : /#Udin (cadangan)
 * 3. Default       : DEFAULT_GUEST_NAME
 */
export function resolveGuestName(): string {
  const segments = window.location.pathname.split('/').filter(Boolean);
  const last = segments[segments.length - 1];

  if (last && last.toLowerCase() !== 'index.html') {
    const name = sanitizeToName(last);
    if (name) return name;
  }

  const hash = window.location.hash.replace(/^#\/?/, '');
  if (hash) {
    const name = sanitizeToName(hash);
    if (name) return name;
  }

  return DEFAULT_GUEST_NAME;
}
