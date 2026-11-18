#!/usr/bin/env python3
"""Baixa a arte oficial dos operadores de Arknights: Endfield e grava em public/endfield/operators/ como WebP.

Fonte: a página de operadores do site oficial (endfield.gryphline.com/en-us/operator). O HTML vem pronto do servidor e
traz, para cada operador, um retrato recortado (303x386, fundo transparente) com um hash no nome que muda a cada
versão do site; o script lê a página e acha os nomes atuais. As imagens são arte do jogo, da GRYPHLINE / Hypergryph.

Uso: python3 scripts/fetch-endfield-images.py [--force]   (precisa de Pillow com suporte a WebP)
Sem --force, imagens que já existem não são baixadas de novo.
"""

import io
import re
import sys
import urllib.request
from pathlib import Path

from PIL import Image

PAGE = "https://endfield.gryphline.com/en-us/operator"
MEDIA = "https://web-static.hg-cdn.com/endfield/official-v4/_next/static/media/"
UA = "otimizador-endfield/1.0 (fan site; image fetch)"
ROOT = Path(__file__).resolve().parent.parent / "public" / "endfield"
OUT = ROOT / "operators"
ICONS = ROOT / "icons"

# ícones de elemento e de classe do mesmo site (jpg quadrado) -> nome usado nas fichas. Eles não aparecem no HTML
# (vêm de um módulo carregado depois), então os nomes com hash ficam fixos aqui, conferidos em novembro de 2026.
ICON_TO_NAME = {
    "ele-physic.2c205b7a": "physical",
    "ele-fire.97dcd67b": "heat",
    "ele-ice.134e8d15": "cryo",
    "ele-electric.a3874677": "electric",
    "ele-nature.0606ebde": "nature",
    "prof-vanguard.b957cec2": "vanguard",
    "prof-guard.78502de4": "guard",
    "prof-assault.2aeeaf48": "striker",
    "prof-caster.d469c805": "caster",
    "prof-shielder.a3c6ffc9": "defender",
    "prof-support.532f02bd": "supporter",
}

# nome do arquivo no site oficial -> slug das fichas (src/games/endfield/operators.ts). Os nomes que não batem com o
# do operador foram conferidos pela ordem dos cartões na página (o site mostra o nome ao lado de cada retrato).
# O Endministrator tem dois retratos (as duas aparências); usamos o primeiro da página.
FILE_TO_SLUG = {
    "akekuri": "akekuri",
    "alesh": "alesh",
    "antal": "antal",
    "arclight": "arclight",
    "ardelia": "ardelia",
    "avywenna": "avywenna",
    "camille": "camille",
    "catcher": "catcher",
    "chen": "chen-qianyu",
    "dapan": "da-pan",
    "ember": "ember",
    "endministrator2": "endministrator",
    "estella": "estella",
    "fluorite": "fluorite",
    "gilberta": "gilberta",
    "jsspsi": "si",
    "laevatain": "laevatain",
    "lastrite": "last-rite",
    "lifeng": "lifeng",
    "liino": "liino",
    "lizhiyan": "arcane",
    "mifu": "mi-fu",
    "minghe": "argent-flow",
    "pogranichnik": "pogranichnik",
    "prelica": "perlica",
    "purrche": "purrchena",
    "rossi": "rossi",
    "snowshine": "snowshine",
    "tangtang": "tangtang",
    "typhoea": "typhoeus",
    "wulfgard": "wulfgard",
    "xaihi": "xaihi",
    "yvonne": "yvonne",
    "zhuangfy": "zhuang-fangyi",
}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def main() -> int:
    force = "--force" in sys.argv
    html = get(PAGE).decode("utf-8", "replace")
    found = dict(re.findall(r"_next/static/media/([a-z0-9]+)\.([0-9a-f]{8})\.png", html))
    missing = [f for f in FILE_TO_SLUG if f not in found]
    if missing:
        print("não achei na página:", ", ".join(missing), file=sys.stderr)
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    for name, slug in FILE_TO_SLUG.items():
        dest = OUT / f"{slug}.webp"
        if dest.exists() and not force:
            continue
        im = Image.open(io.BytesIO(get(f"{MEDIA}{name}.{found[name]}.png"))).convert("RGBA")
        im.save(dest, "WEBP", quality=84, method=6)
        print(f"{slug}: {dest.stat().st_size // 1024} KB")
    ICONS.mkdir(parents=True, exist_ok=True)
    for name, out in ICON_TO_NAME.items():
        dest = ICONS / f"{out}.webp"
        if dest.exists() and not force:
            continue
        im = Image.open(io.BytesIO(get(f"{MEDIA}{name}.jpg"))).convert("RGB").resize((64, 64), Image.LANCZOS)
        im.save(dest, "WEBP", quality=88, method=6)
        print(f"ícone {out}: {dest.stat().st_size} B")
    return 0


if __name__ == "__main__":
    sys.exit(main())
