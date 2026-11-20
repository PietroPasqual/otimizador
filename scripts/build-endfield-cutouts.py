#!/usr/bin/env python3
"""Recorta cada operador do Endfield sem o fundo, para as cartas da tiragem da página inicial e a busca
(public/endfield/cutout/<slug>.webp).

As cartas do ZZZ e do Silver Palace são o personagem recortado sobre o fundo escuro da carta; a arte do Endfield (a
splash art da Endfield Talos Wiki) vem com fundo próprio, colorido e opaco, e destoava. Aqui:
1. recorta da splash um enquadramento alto (cabeça aos pés, na proporção das cartas), centrado no personagem pela
   posição do retrato oficial dentro dela (scripts/data/endfield-splash-frames.json);
2. tira o fundo com o modelo isnet-anime do rembg (feito para arte de anime);
3. salva em WebP com transparência.

Precisa do rembg (pip install "rembg[cpu]"; na primeira vez ele baixa o modelo, ~176 MB). Só precisa rodar de novo
quando entra operador novo. Uso: python3 scripts/build-endfield-cutouts.py [--force] [slug ...]
"""

import importlib.util
import io
import json
import sys
from pathlib import Path

from PIL import Image
from rembg import new_session, remove

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "public" / "endfield" / "cutout"
WIDTH = 300  # as cartas têm ~105 px de largura (108 no celular): 300 sobra para tela 2x
RATIO = 0.42  # largura / altura do enquadramento, perto da proporção das cartas
# enquadramento à mão (centro x, topo, altura, em frações da splash) onde a posição automática não serve: o
# Endministrator tem o encaixe mais fraco com o retrato oficial, e a Purrchena é um gato largo com a cabeça baixa
MANUAL = {
    "endministrator": (0.48, 0.24, 0.48),
    "purrchena": (0.46, 0.27, 0.48),
}


def load_fetch_module():
    spec = importlib.util.spec_from_file_location("ef_images", REPO / "scripts" / "fetch-endfield-images.py")
    mod = importlib.util.module_from_spec(spec)
    assert spec.loader
    spec.loader.exec_module(mod)
    return mod


def main() -> int:
    force = "--force" in sys.argv
    only = [a for a in sys.argv[1:] if not a.startswith("--")]
    ef = load_fetch_module()
    names = ef.operator_names()
    frames = json.loads(ef.FRAMES.read_text())
    slugs = only or sorted(frames)
    jobs = [s for s in slugs if force or not (OUT / f"{s}.webp").exists()]
    if not jobs:
        print("nada a fazer")
        return 0
    OUT.mkdir(parents=True, exist_ok=True)
    urls = ef.resolve_wiki_urls([ef.splash_title(s, names) for s in jobs])
    session = new_session("isnet-anime")
    for slug in jobs:
        im = Image.open(io.BytesIO(ef.get(urls[ef.splash_title(slug, names)]))).convert("RGBA")
        if slug in MANUAL:
            cx, ty, fy = MANUAL[slug]
            fh = fy * im.height
            fw = fh * RATIO
            left, top = cx * im.width - fw / 2, ty * im.height
        else:
            x0, y0, x1, y1 = frames[slug]["rect"]
            h = y1 - y0
            fh = min(im.height, h * 3.4)  # o retrato oficial vai do alto da cabeça ao peito: 3,4x cobre até os pés
            fw = fh * RATIO
            left, top = (x0 + x1) / 2 - fw / 2, y0 - 0.15 * h
        left = min(max(0.0, left), im.width - fw)
        top = min(max(0.0, top), im.height - fh)
        crop = im.crop((round(left), round(top), round(left + fw), round(top + fh)))
        cut = remove(crop, session=session)
        cut = cut.resize((WIDTH, round(WIDTH / cut.width * cut.height)), Image.LANCZOS)
        dest = OUT / f"{slug}.webp"
        cut.save(dest, "WEBP", quality=80, method=6)
        print(f"cutout/{slug}.webp: {cut.width}x{cut.height} {dest.stat().st_size // 1024} KB", flush=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
