#!/usr/bin/env python3
"""Baixa as imagens oficiais dos personagens, elementos e caminhos de Honkai: Star Rail (via StarRailRes) e grava em public/starrail/ como WebP.

Para cada personagem:
- public/starrail/avatars/<slug>.webp (160x160, icon/character/<id>.png)
- public/starrail/art/<slug>.webp (image/character_portrait/<id>.png aparado até 1100x1100)
Para elementos e caminhos:
- public/starrail/elements/<id>.webp (96x96)
- public/starrail/paths/<id>.webp (96x96)

Uso: python3 scripts/fetch-starrail-images.py [--force]
"""

import io
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

BASE = "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "starrail"
UA = {"User-Agent": "otimizador-starrail-assets/1.0"}
FORCE = "--force" in sys.argv

CHARACTERS: list[tuple[str, str]] = [
    ("acheron", "1308"),
    ("firefly", "1310"),
    ("feixiao", "1220"),
    ("castorice", "1407"),
    ("the-herta", "1401"),
    ("sunday", "1313"),
    ("robin", "1309"),
    ("ruan-mei", "1303"),
    ("aventurine", "1304"),
    ("lingsha", "1222"),
    ("kafka", "1005"),
    ("black-swan", "1307"),
    ("gallagher", "1301"),
    ("pela", "1106"),
    ("tingyun", "1202"),
    ("herta", "1013"),
    ("march-7th-hunt", "1224"),
    ("moze", "1223"),
]

ELEMENTS = ["Physical", "Fire", "Ice", "Thunder", "Wind", "Quantum", "Imaginary"]

PATHS = [
    ("Destruction", "Destruction"),
    ("Hunt", "Hunt"),
    ("Erudition", "Erudition"),
    ("Harmony", "Harmony"),
    ("Nihility", "Nihility"),
    ("Preservation", "Preservation"),
    ("Abundance", "Abundance"),
    ("Remembrance", "Memory"),
]


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


def save_icon(rel_url: str, dest: Path, box: tuple[int, int] = (96, 96), quality: int = 88) -> int:
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    im = Image.open(io.BytesIO(get(f"{BASE}/{rel_url}"))).convert("RGBA")
    im.thumbnail(box, Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    return dest.stat().st_size


def save_art(slug: str, cid: str) -> int:
    dest = OUT / "art" / f"{slug}.webp"
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    im = Image.open(io.BytesIO(get(f"{BASE}/image/character_portrait/{cid}.png"))).convert("RGBA")
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im.thumbnail((1100, 1100), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=80, method=6)
    return dest.stat().st_size


def main() -> int:
    def one_char(entry: tuple[str, str]) -> tuple[str, int, int]:
        slug, cid = entry
        av = save_icon(f"icon/character/{cid}.png", OUT / "avatars" / f"{slug}.webp", (160, 160), 88)
        art = save_art(slug, cid)
        return slug, av, art

    with ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(one_char, CHARACTERS))

    for el in ELEMENTS:
        save_icon(f"icon/element/{el}.png", OUT / "elements" / f"{el.lower()}.webp", (96, 96), 90)
    for key, src_name in PATHS:
        save_icon(f"icon/path/{src_name}.png", OUT / "paths" / f"{key.lower()}.webp", (96, 96), 90)

    total = sum(av + art for _, av, art in results)
    for slug, av, art in results:
        print(f"starrail/{slug}: avatar {av // 1024} KB, art {art // 1024} KB")
    print(f"Total Honkai: Star Rail: {len(results)} personagens, {total // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
