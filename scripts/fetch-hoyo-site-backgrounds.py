#!/usr/bin/env python3
"""Baixa os fundos e os recortes de personagens dos sites oficiais de Genshin Impact e Honkai: Star Rail em WebP.

Saída:
- public/genshin/cutouts/<slug>.webp: o personagem recortado (fundo transparente) da página oficial de Personagens,
  aparado nas bordas vazias e com até 900 px de altura, para o palco da seção (o palco do site oficial);
- public/genshin/ui/nations/<nação>.webp: a paisagem de cada nação da página oficial de Personagens
  (genshin.hoyoverse.com/en/character/<nação>), na versão do entardecer, 1600x900;
- public/starrail/ui/starfield.webp: o céu estrelado das páginas de hsr.hoyoverse.com (Início e Notícias), 1920x1080;
- public/starrail/ui/nebula.webp: a nebulosa azul atrás da página oficial de Personagens, 1920x1080.

Endereços conferidos em novembro de 2026 (são os fundos `.character__bg` de cada nação e as imagens `star_bg` e
`pc-normal-bg` dos scripts /_nuxt/). Se o site trocar um arquivo, o download falha e o endereço novo aparece no
código da página.

Arte da HoYoverse / COGNOSPHERE. Uso: python3 scripts/fetch-hoyo-site-backgrounds.py [--force]   (Pillow com WebP)
"""

import io
import sys
import urllib.request
from pathlib import Path

from PIL import Image

UA = "otimizador-hoyo/1.0 (fan site; image fetch)"
ROOT = Path(__file__).resolve().parent.parent
FORCE = "--force" in sys.argv

WS = "https://webstatic.hoyoverse.com/upload/"
CDN = "https://fastcdn.hoyoverse.com/content-v2/hk4e/"

# nação -> endereço da paisagem (a versão do entardecer, a mais calma para pôr texto por cima)
NATIONS = {
    "mondstadt": WS + "uploadstatic/contentweb/20200211/2020021114281985438.jpg",
    "liyue": WS + "uploadstatic/contentweb/20200526/2020052612332536813.jpg",
    "inazuma": WS + "uploadstatic/contentweb/20210715/2021071516524062780.jpg",
    "sumeru": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/08/15/ab72edd8acc105904aa50da90e4e788e_3591306224895288914.jpg",
    "fontaine": WS + "op-public/2023/08/10/3ce8f43e9de08e1988aafc00fdff2410_3910309663611760914.jpg",
    "natlan": CDN + "125278/946566c3eb2ad6908ca7767927907b03_7229107994831182510.jpg",
    "snezhnaya": "https://fastcdn.hoyoverse.com/content-v2/hk4e/157828/624f840d5121ebf1df4987e575a0c8e1_6325790891021876294.jpeg",
}

# os 18 personagens do Helper, na página de Personagens de cada nação (imagem `.character__person` de cada um)
CUTOUTS = {
    "bennett": WS + "uploadstatic/contentweb/20200312/2020031220001589124.png",
    "fischl": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/96297a7f2679bf0dce4fb9d11120b882_6701280931940281887.png",
    "zhongli": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/e699d7e2413ed5dfb384ee48c2b872d3_2081056854784197634.png",
    "xiangling": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/1169862f9fa35734b06ce09c96dad9ae_3683516363976115873.png",
    "xingqiu": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/4569d28adb1d8fa4394b8d02886abe7a_3572531197847481774.png",
    "yelan": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/073932dc472fa00623cefb70a18df516_1986871510991586178.png",
    "raiden": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/fdcbc9ef8859b7077d92ae38d925e15e_4430297517104014075.png",
    "kazuha": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/44e2d916d9c13bca863d56423004fd98_6715584262683208581.png",
    "kuki-shinobu": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/07/22/ef220a612a40dc5d4d7c9136345f4967_781122695746863474.png",
    "nahida": "https://act-webstatic.hoyoverse.com/upload/contentweb/2022/10/26/fe684624008db25ac4b44ea4704f9ba0_3756826627935711351.png",
    "furina": CDN + "113447/e8d153da1a2dca7a07fd76397cd60612_2043628622447437530.png",
    "neuvillette": WS + "op-public/2023/09/14/a542b56a05524520a116d57372fa6d3c_208786747272956585.png",
    "navia": CDN + "113799/c765b3ba5e3b25ce6e8afd3e758251a8_8182638561484390418.png",
    "chevreuse": CDN + "113800/88545e86d7e4c748c1590e86721a6867_2441793563748391899.png",
    "mavuika": CDN + "127512/e9723ff077a4324c98bf82bd383a8a72_5027320209157426444.png",
    "xilonen": CDN + "126103/5f5dbb9dd7736b1eb380a25484960df7_6112433626571298766.png",
    "citlali": CDN + "127513/fe1da72a75427bb2fcc15c9d25ab1a55_714281873978873956.png",
    "arlecchino": CDN + "123167/09b68aea83b1b09fa1315b1e37c6432a_6945918150669353426.png",
}

HSR = {
    "starfield": "https://hsr.hoyoverse.com/_nuxt/img/star_bg.7b1db4d.jpg",
    "nebula": "https://hsr.hoyoverse.com/_nuxt/img/pc-normal-bg.3870807.png",
}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


def save(url: str, out: Path, size: tuple[int, int], quality: int) -> None:
    if out.exists() and not FORCE:
        print(f"já existe: {out.relative_to(ROOT)}")
        return
    im = Image.open(io.BytesIO(get(url))).convert("RGB")
    # cobre o tamanho final e corta o excesso pelo centro (as fontes são 16:9, então quase nada sai)
    scale = max(size[0] / im.width, size[1] / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    left = (im.width - size[0]) // 2
    top = (im.height - size[1]) // 2
    im = im.crop((left, top, left + size[0], top + size[1]))
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=quality, method=6)
    print(f"{out.relative_to(ROOT)}: {im.width}x{im.height}, {out.stat().st_size // 1024} KB")


def save_cutout(url: str, out: Path) -> None:
    if out.exists() and not FORCE:
        print(f"já existe: {out.relative_to(ROOT)}")
        return
    im = Image.open(io.BytesIO(get(url))).convert("RGBA")
    box = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if box:
        im = im.crop(box)
    scale = min(1.0, 900 / im.height, 1000 / im.width)
    if scale < 1:
        im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=80, method=6)
    print(f"{out.relative_to(ROOT)}: {im.width}x{im.height}, {out.stat().st_size // 1024} KB")


def main() -> None:
    for slug, url in CUTOUTS.items():
        save_cutout(url, ROOT / "public" / "genshin" / "cutouts" / f"{slug}.webp")
    for name, url in NATIONS.items():
        save(url, ROOT / "public" / "genshin" / "ui" / "nations" / f"{name}.webp", (1600, 900), 68)
    for name, url in HSR.items():
        save(url, ROOT / "public" / "starrail" / "ui" / f"{name}.webp", (1920, 1080), 70)


if __name__ == "__main__":
    main()
