/**
 * SUMBER INFORMASI UNDANGAN â€” satu-satunya tempat data acara.
 * Disinkronkan dari docs/event-information.md. Jangan mengarang data.
 */

export interface Child {
  id: 'anak-1' | 'anak-2' | 'anak-3';
  order: number;
  nickname: string;
  fullName: string;
  fatherName: string;
  motherName: string;
  photo: string;
  /** Crop khusus untuk foto bersama (anak kedua) */
  objectPosition?: string;
  /** Zoom crop untuk memfokuskan wajah pada foto non-solo */
  zoom?: { scale: number; origin: string };
  photoNote?: string;
}

export interface EventInfo {
  title: string;
  subtitle: string;
  day: string;
  date: string;
  /** ISO datetime untuk countdown, contoh: "2026-12-20T09:00" â€” kosongkan bila belum ada */
  dateISO: string;
  startTime: string;
  endTime: string;
  address: string;
  mapsUrl: string;
  mapsEmbed: string;
  /** Nama keluarga/orang tua untuk tanda tangan penutup */
  family: string;
  /** Sampul — sapaan tamu (sebelum tombol buka) */
  coverTo: string;
  coverTarget: string;
  /** Sampul — kalimat undangan */
  coverNote: string;
}

export const children: Child[] = [
  {
    id: 'anak-1',
    order: 1,
    nickname: 'Rayhaan',
    fullName: 'Muhammad Rayhaan Alfarezy',
    fatherName: 'Dani Koswara',
    motherName: 'Iis Nurismawati',
    photo: './images/studio/anak-3.jpeg',
    objectPosition: 'center 22%',
  },
  {
    id: 'anak-2',
    order: 2,
    nickname: 'Zaidan',
    fullName: 'Muhammad Zaidan Syabani',
    fatherName: 'Dani Koswara',
    motherName: 'Iis Nurismawati',
    photo: './images/studio/anak-anak-2.jpeg',
    objectPosition: '77% 33%',
    zoom: { scale: 3, origin: '77% 33%' },
    photoNote: 'Foto bersama â€” zoom ke anak baju hijau (kanan), tidak ada foto solo',
  },
  {
    id: 'anak-3',
    order: 3,
    nickname: 'Arshaka',
    fullName: 'Muhammad Arshaka Atharrazqa',
    fatherName: 'Dani Koswara',
    motherName: 'Iis Nurismawati',
    photo: './images/studio/anak-2.jpeg',
    objectPosition: 'center 20%',
  },
];

export const event: EventInfo = {
  title: 'Walimatul Khitan',
  subtitle: 'Undangan Khitanan',
  day: 'Minggu',
  date: '13 Desember 2026',
  dateISO: '2026-12-13T08:00',
  startTime: '08.00',
  endTime: '11.00',
  address: 'Kp. Sirnagalih RT 03 RW 01 (Samping Kantor Desa Citalem)',
  mapsUrl: 'https://maps.app.goo.gl/xrGbGdzaUsLb4eka8',
  mapsEmbed: 'https://www.google.com/maps?q=-6.9544249,107.3897629&z=17&output=embed',
  family: 'Dani Koswara & Iis Nurismawati',
  coverTo: 'Kpd. Bapak/Ibu/Saudara/i',
  coverTarget: 'Warga RT 03',
  coverNote:
    'Tanpa mengurangi rasa hormat, kami mengundang Anda untuk menghadiri acara tasyakuran khitan putra kami.',
};

/** Galeri: foto dari folder public/images/galery */
export const gallery: { src: string; alt: string; wide?: boolean }[] = [
  { src: './images/galery/galery 1.jpeg', alt: 'Dua anak berbusana tradisional', wide: true },
  { src: './images/galery/galery 2.jpeg', alt: 'Anak berbusana hitam bermelati' },
  { src: './images/galery/galery 3.jpeg', alt: 'Anak berbaju beludru marun' },
  { src: './images/galery/galery 4.jpeg', alt: 'Dua anak berjas hitam' },
  { src: './images/galery/galery 5.jpeg', alt: 'Anak berjas hitam berpose' },
  { src: './images/galery/galery 6.jpeg', alt: 'Tiga anak berjas hitam' },
];

/** Ganti dengan file musik Anda: public/music/background-music.mp3 */
export const MUSIC_SRC = './music/background-music.mp3';

/** Ganti setelah event-information terisi */
export const RSVP_WHATSAPP = '';




