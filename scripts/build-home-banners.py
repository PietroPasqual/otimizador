#!/usr/bin/env python3
"""Gera a arte principal dos banners de jogo da página inicial (public/home/banner-<jogo>.webp).

Cada banner mostra um personagem grande, recortado da cabeça à cintura a partir da arte original em alta resolução
(as cópias das fichas são reduzidas e, ampliadas no banner, ficavam borradas):
- ZZZ: Miyabi, retrato do Enka.Network (enka.network/ui/zzz/, arte da HoYoverse), original 1516x2128;
- Silver Palace: Cinderella, arte do site oficial (silverpalace.elementagames.com, arte da Elementa), original 1694x1392;
- Endfield: Perlica, splash art do Endfield Talos Wiki (endfield.wiki.gg, arte da GRYPHLINE / Hypergryph), 2048x2048.

O recorte é dado em frações da imagem original (esquerda, topo, direita, base), conferido em novembro de 2026.

Uso: python3 scripts/build-home-banners.py   (precisa de Pillow com WebP)
"""

import importlib.util
import io
import json
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "public" / "home"
UA = "otimizador-home/1.0 (fan site; image fetch)"
SIZE = 1100  # lado maior; no tablet o banner de linha inteira mostra a arte com ~550 px de largura (2x = 1100)
QUALITY = 80


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def zzz_source() -> bytes:
    return get("https://enka.network/ui/zzz/IconRole13.png")  # Miyabi


def silver_palace_source() -> bytes:
    # o nome do arquivo no site tem hash; o script das imagens do Silver Palace sabe achá-lo
    spec = importlib.util.spec_from_file_location("sp_images", REPO / "scripts" / "fetch-silverpalace-images.py")
    sp = importlib.util.module_from_spec(spec)
    assert spec.loader
    spec.loader.exec_module(sp)
    index = next(i for i, slug in sp.INDEX_TO_SLUG.items() if slug == "cinderella")
    fname = sp.find_assets()[("char_2d_img", index)]
    return sp.get(f"{sp.SITE}/_nuxt/{fname}")


def endfield_source() -> bytes:
    query = urllib.parse.urlencode(
        {"action": "query", "prop": "imageinfo", "iiprop": "url", "format": "json", "titles": "File:Perlica_Splash_Art.png"}
    )
    data = json.loads(get(f"https://endfield.wiki.gg/api.php?{query}"))
    page = next(iter(data["query"]["pages"].values()))
    return get(page["imageinfo"][0]["url"])


def genshin_source() -> bytes:
    return get("https://enka.network/ui/UI_Gacha_AvatarImg_Furina.png")


def star_rail_source() -> bytes:
    return get("https://raw.githubusercontent.com/Mar-7th/StarRailRes/master/image/character_portrait/1308.png")


BANNERS = {
    "zzz": (zzz_source, (0.06, 0.0, 0.94, 0.63)),
    "silver-palace": (silver_palace_source, (0.36, 0.13, 0.86, 0.74)),
    "endfield": (endfield_source, (0.29, 0.26, 0.71, 0.68)),
    "genshin": (genshin_source, (0.28, 0.06, 0.72, 0.74)),
    "star-rail": (star_rail_source, (0.24, 0.08, 0.76, 0.66)),
}


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    for game, (source, (left, top, right, bottom)) in BANNERS.items():
        im = Image.open(io.BytesIO(source())).convert("RGBA")
        w, h = im.size
        im = im.crop((round(left * w), round(top * h), round(right * w), round(bottom * h)))
        im.thumbnail((SIZE, SIZE), Image.LANCZOS)
        dest = OUT / f"banner-{game}.webp"
        im.save(dest, "WEBP", quality=QUALITY, method=6)
        print(f"home/banner-{game}.webp: {im.width}x{im.height} {dest.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
