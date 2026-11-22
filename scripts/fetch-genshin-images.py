#!/usr/bin/env python3
"""Baixa as imagens oficiais dos personagens de Genshin Impact (via Enka.Network CDN) e grava em public/genshin/ como WebP.

Para cada personagem:
- public/genshin/avatars/<slug>.webp (160x160, ícone oficial UI_AvatarIcon_*)
- public/genshin/art/<slug>.webp (arte de desejo UI_Gacha_AvatarImg_*, aparada nas bordas transparentes até 1100x1100)

Uso: python3 scripts/fetch-genshin-images.py [--force]
"""

import io
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

UI = "https://enka.network/ui"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "genshin"
UA = {"User-Agent": "otimizador-genshin-assets/1.0"}
FORCE = "--force" in sys.argv

CHARACTERS: list[tuple[str, str]] = [
    ("furina", "Furina"),
    ("neuvillette", "Neuvillette"),
    ("mavuika", "Mavuika"),
    ("arlecchino", "Arlecchino"),
    ("xilonen", "Xilonen"),
    ("citlali", "Citlali"),
    ("nahida", "Nahida"),
    ("kazuha", "Kazuha"),
    ("raiden", "Shougun"),
    ("yelan", "Yelan"),
    ("zhongli", "Zhongli"),
    ("navia", "Navia"),
    ("bennett", "Bennett"),
    ("xiangling", "Xiangling"),
    ("xingqiu", "Xingqiu"),
    ("fischl", "Fischl"),
    ("kuki-shinobu", "Shinobu"),
    ("chevreuse", "Chevreuse"),
]


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


def save_avatar(slug: str, internal: str) -> int:
    dest = OUT / "avatars" / f"{slug}.webp"
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    im = Image.open(io.BytesIO(get(f"{UI}/UI_AvatarIcon_{internal}.png"))).convert("RGBA")
    im.thumbnail((160, 160), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=88, method=6)
    return dest.stat().st_size


def save_art(slug: str, internal: str) -> int:
    dest = OUT / "art" / f"{slug}.webp"
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    im = Image.open(io.BytesIO(get(f"{UI}/UI_Gacha_AvatarImg_{internal}.png"))).convert("RGBA")
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    w, h = im.size
    # Se a splash for muito larga por causa de efeitos de fundo, foca na faixa central de retrato
    if w > h * 1.15:
        target_w = round(h * 1.05)
        left = max(0, (w - target_w) // 2)
        im = im.crop((left, 0, min(w, left + target_w), h))
    im.thumbnail((1100, 1100), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=80, method=6)
    return dest.stat().st_size


def main() -> int:
    def one(entry: tuple[str, str]) -> tuple[str, int, int]:
        slug, internal = entry
        av = save_avatar(slug, internal)
        art = save_art(slug, internal)
        return slug, av, art

    with ThreadPoolExecutor(max_workers=6) as pool:
        results = list(pool.map(one, CHARACTERS))
    total = sum(av + art for _, av, art in results)
    for slug, av, art in results:
        print(f"genshin/{slug}: avatar {av // 1024} KB, art {art // 1024} KB")
    print(f"Total Genshin Impact: {len(results)} personagens, {total // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
