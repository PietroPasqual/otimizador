#!/usr/bin/env python3
"""Baixa os ornamentos do site oficial de Zenless Zone Zero (zenless.hoyoverse.com) em WebP, para public/zzz/site/.

São desenhos em preto e branco sobre fundo transparente; no tema escuro o CSS inverte as cores (filter: invert):
- loading: a animação "NOW LOADING · BANGBOO N.E.T." (30 quadros empilhados, um embaixo do outro);
- bangboo-404 e bangboo-500: os Bangboos das páginas de erro do site;
- logo-z: o "Z" do logo do jogo.

Nomes com hash conferidos em novembro de 2026; se o site trocar um arquivo, o download falha e o nome novo aparece
no código da página (procure por "img/" nos scripts /_nuxt/ ou por "static-resource-v2" no caso da animação).

Arte da HoYoverse / COGNOSPHERE. Uso: python3 scripts/fetch-zzz-site-images.py [--force]   (precisa de Pillow com WebP)
"""

import io
import sys
import urllib.request
from pathlib import Path

from PIL import Image

UA = "otimizador-zzz/1.0 (fan site; image fetch)"
SITE = "https://zenless.hoyoverse.com/_nuxt/img/"
CDN = "https://fastcdn.hoyoverse.com/static-resource-v2/"
OUT = Path(__file__).resolve().parent.parent / "public" / "zzz" / "site"

# nome de saída -> (endereço, largura final). A animação tem 30 quadros de 150 px de altura na largura original
# (530 px); 318 px de largura (60%) deixa cada quadro com 90 px exatos, para o passo do CSS não tremer.
DECOR = {
    "loading": (CDN + "2024/05/17/ce1888e31d79d6d4b2f4ad9b25fbbd68_1850626400856033913.png", 318),
    "bangboo-404": (SITE + "error-404.afeccea.png", 461),
    "bangboo-500": (SITE + "error-500.f8bc7de.png", 976),
    "logo-z": (SITE + "logo.1e072ee.png", 229),
}
LOADING_FRAMES = 30


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def main() -> int:
    force = "--force" in sys.argv
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (url, width) in DECOR.items():
        dest = OUT / f"{name}.webp"
        if dest.exists() and not force:
            continue
        im = Image.open(io.BytesIO(get(url))).convert("RGBA")
        if im.width != width:
            im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
        if name == "loading" and im.height % LOADING_FRAMES:
            print(f"aviso: {name} tem {im.height} px de altura, que não divide em {LOADING_FRAMES} quadros", file=sys.stderr)
        # a animação é grande (30 quadros); com perda e o alfa a 50 ela cai de ~200 KB para ~80 KB sem diferença visível
        opts = {"quality": 50, "alpha_quality": 50} if name == "loading" else {"lossless": True}
        im.save(dest, "WEBP", method=6, **opts)
        print(f"site/{name}.webp: {im.width}x{im.height} {dest.stat().st_size // 1024} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
