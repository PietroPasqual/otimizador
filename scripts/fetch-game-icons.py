#!/usr/bin/env python3
"""Baixa e gera os ícones oficiais dos 5 jogos do Helper em public/home/icons/<id>.webp (96x96).

Fontes oficiais:
- ZZZ, Endfield, Genshin Impact e Honkai: Star Rail: ícones oficiais de aplicativo (512x512 via Apple App Store CDN).
- Silver Palace: brasão oficial `public/silverpalace/ui/crest.webp` composto sobre o azul-noite do palácio com moldura dourada.

Uso: python3 scripts/fetch-game-icons.py [--force]
"""

import io
import sys
import urllib.request
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "home" / "icons"
UA = {"User-Agent": "otimizador-game-icons/1.0"}
FORCE = "--force" in sys.argv

APP_ICONS: dict[str, str] = {
    "zzz": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/c8/ee/27/c8ee2769-fe15-e1ea-aeb7-2247a535767a/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "endfield": "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/5e/a4/53/5ea453a8-f819-f42e-aae4-28f21b8c7166/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
    "genshin": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/15/9e/b1/159eb1a7-fc58-2b43-b330-c5e619a77e2d/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg",
    "star-rail": "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/b9/19/0a/b9190ac1-9dfc-6d88-5ac4-96dd4e6d6ff4/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg",
}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=45) as r:
        return r.read()


def build_silver_palace_icon(dest: Path) -> int:
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    size = 128
    bg = Image.new("RGBA", (size, size), (18, 21, 56, 255))
    draw = ImageDraw.Draw(bg)
    draw.rectangle([5, 5, size - 6, size - 6], outline=(232, 204, 134, 210), width=2)
    draw.rectangle([9, 9, size - 10, size - 10], outline=(196, 202, 244, 90), width=1)
    crest = Image.open(ROOT / "public" / "silverpalace" / "ui" / "crest.webp").convert("RGBA")
    crest.thumbnail((88, 88), Image.LANCZOS)
    bg.paste(crest, ((size - crest.width) // 2, (size - crest.height) // 2), crest)
    bg.thumbnail((96, 96), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    bg.save(dest, "WEBP", quality=92, method=6)
    return dest.stat().st_size


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    for gid, url in APP_ICONS.items():
        dest = OUT / f"{gid}.webp"
        if not dest.exists() or FORCE:
            im = Image.open(io.BytesIO(get(url))).convert("RGBA")
            im = im.resize((96, 96), Image.LANCZOS)
            im.save(dest, "WEBP", quality=90, method=6)
        print(f"home/icons/{gid}.webp: {dest.stat().st_size // 1024} KB")
    sp_size = build_silver_palace_icon(OUT / "silver-palace.webp")
    print(f"home/icons/silver-palace.webp: {sp_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
