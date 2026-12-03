"""Seragamkan background foto menjadi 1 warna studio (navy).

Pemakaian:
  python scripts/studio_bg.py            # proses semua foto ke navy
  python scripts/studio_bg.py --color 23,36,58 --model u2net_human_seg
  python scripts/studio_bg.py anak-3.jpeg anak-2.jpeg   # foto tertentu

Foto asli tidak diubah; hasil ditulis ke public/images/studio/.
"""
import argparse
import os
import sys

from PIL import Image, ImageFilter
from rembg import new_session, remove

NAVY = (23, 36, 58)
SRC_DIR = os.path.join('public', 'images')
DST_DIR = os.path.join('public', 'images', 'studio')

PHOTOS = [
    'anak-1.jpeg',
    'anak-2.jpeg',
    'anak-2.1.jpeg',
    'anak-3.jpeg',
    'anak-anak.jpeg',
    'anak-anak-2.jpeg',
]


def process(path_in: str, path_out: str, color: tuple, session) -> None:
    img = Image.open(path_in).convert('RGB')
    cut = remove(img, session=session)

    # Haluskan tepi mask sedikit agar tidak bergerigi
    alpha = cut.split()[3].filter(ImageFilter.GaussianBlur(radius=0.8))

    bg = Image.new('RGB', img.size, color)
    bg.paste(cut, mask=alpha)
    bg.save(path_out, quality=92, subsampling=0)
    print(f'  ok {os.path.basename(path_out)} {img.size[0]}x{img.size[1]}')


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument('photos', nargs='*', help='nama file (default: semua)')
    ap.add_argument('--color', default='23,36,58', help='R,G,B')
    ap.add_argument('--model', default='u2net', help='model rembg')
    args = ap.parse_args()

    color = tuple(int(x) for x in args.color.split(','))
    names = args.photos or PHOTOS
    os.makedirs(DST_DIR, exist_ok=True)

    print(f'model={args.model} color={color} -> {DST_DIR}')
    session = new_session(args.model)
    for name in names:
        src = os.path.join(SRC_DIR, name)
        if not os.path.exists(src):
            print(f'  lewati {name} (tidak ada)', file=sys.stderr)
            continue
        process(src, os.path.join(DST_DIR, name), color, session)
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
