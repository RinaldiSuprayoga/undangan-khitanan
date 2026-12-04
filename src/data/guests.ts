/**
 * MOCKDATA TAMU — satu-satunya tempat daftar tamu undangan.
 * Isi file ini saja; tidak perlu menyentuh kode komponen.
 *
 * ─── FORMAT ───────────────────────────────────────────────
 *   'slug-url': { salutation: 'Sapaan', name: 'Nama Tamu' },
 *
 * - slug-url  : jadi bagian link undangan, huruf kecil + strip,
 *               contoh 'warga-rt-03' → https://domain-anda/warga-rt-03
 * - salutation: baris sapaan kecil di atas nama (abu-abu)
 * - name      : nama tamu yang tampil menonjol (emas)
 *
 * Tambah entri baru cukup menyalin satu baris di bawah dan
 * mengubah slug, salutation, serta name. Slug yang tidak ada
 * di daftar ini otomatis memakai defaultGuestSlug.
 * ──────────────────────────────────────────────────────────
 */

export interface Guest {
  salutation: string;
  name: string;
}

/** Slug yang dipakai buka link tanpa nama tamu (base URL saja) */
export const defaultGuestSlug = 'warga-rt-03';

export const guests: Record<string, Guest> = {
  'warga-rt-03': { salutation: 'Kpd. Bapak/Ibu/Saudara/i', name: 'Warga RT 03' },
  'warga-rt-01': { salutation: 'Kpd. Bapak/Ibu/Saudara/i', name: 'Warga RT 01' },
  'warga-rt-02': { salutation: 'Kpd. Bapak/Ibu/Saudara/i', name: 'Warga RT 02' },
  'tamu-contoh': { salutation: 'Kpd. Bapak', name: 'Nama Tamu & Keluarga' },
};

/**
 * Ambil data tamu dari URL. Urutan pembacaan:
 * 1. Path   : /warga-rt-03
 * 2. Hash   : /#warga-rt-03  (cadangan untuk hosting tanpa SPA rewrite)
 * 3. Default: defaultGuestSlug
 */
export function resolveGuest(): Guest & { slug: string } {
  const segments = window.location.pathname
    .split('/')
    .map((s) => {
      try {
        return decodeURIComponent(s);
      } catch {
        return s;
      }
    })
    .filter(Boolean);

  const fromPath = [...segments].reverse().find((s) => s in guests);

  const hash = window.location.hash.replace(/^#\/?/, '');
  const fromHash = hash in guests ? hash : undefined;

  const slug = fromPath ?? fromHash ?? defaultGuestSlug;
  const guest = guests[slug] ?? guests[defaultGuestSlug];

  return { slug, ...guest };
}
