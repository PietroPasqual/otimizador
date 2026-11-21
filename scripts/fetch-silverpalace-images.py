#!/usr/bin/env python3
"""Baixa a arte oficial dos personagens de Silver Palace e grava em public/silverpalace/ como WebP.

Fonte: o site oficial (silverpalace.elementagames.com), que traz, para cada um dos 15 personagens do beta, um avatar
redondo (char_avatar_N) e a arte 2D de corpo inteiro (char_2d_img_N). Os arquivos têm um hash no nome que muda a cada
versão do site, então o script lê a página, segue os módulos JavaScript que ela importa e acha os nomes atuais.
As imagens são arte do jogo, da Elementa.

Uso: python3 scripts/fetch-silverpalace-images.py [--force]   (precisa de Pillow com suporte a WebP)
Sem --force, imagens que já existem não são baixadas de novo.
"""

import io
import re
import sys
import urllib.request
from pathlib import Path

from PIL import Image

SITE = "https://silverpalace.elementagames.com"
START = f"{SITE}/en-us/home"
UA = "otimizador-silverpalace/1.0 (fan site; image fetch)"
OUT = Path(__file__).resolve().parent.parent / "public" / "silverpalace"

# índice N dos arquivos do site oficial -> slug das fichas (src/games/silverpalace/characters.ts).
# Conferido pela folha de contato com o nome impresso em char_name_N_en (o 0 é a Detetive, sem nome próprio).
INDEX_TO_SLUG = {
    0: "munin",
    1: "hugin",
    2: "alf",
    3: "argos",
    4: "cinderella",
    5: "cynthia-ii",
    6: "firtho",
    7: "lorin",
    8: "red-rose",
    9: "gratia",
    10: "rex",
    11: "bentham",
    12: "grimm",
    13: "captain-kaboom",
    14: "gucia",
}

# Peças decorativas do site oficial -> nome em public/silverpalace/ui/. O site não tem ícones de atributo ou de estilo
# (esses só existem no jogo); o que há são ornamentos: o brasão dos corvos, a flor prateada, o selo da pomba, a
# moldura dourada e a cartela de pergaminho. Quando o site tem duas versões, fica a de maior área.
DECOR = {
    "camp_icon_0": ("crest", (256, 256)),
    "home_flower1": ("flower", (128, 128)),
    "flower-active": ("flower-blue", (96, 96)),
    "news_stamp": ("stamp", (160, 160)),
    # a moldura vai inteira, sem perda: o banner a usa em 9 fatias (border-image), com os cantos no tamanho real
    "frame": ("frame", (1440, 1440)),
    "official-title-frame": ("cartouche", (743, 143)),  # inteiro: o CSS usa as pontas em 9 fatias
}

KINDS = {
    # tipo no site -> (pasta, caixa máxima, qualidade)
    # a arte aparece em tamanho real nas listas e fichas: perto do original (1392) para ficar nítida em tela 2x
    "char_2d_img": ("art", (1300, 1300), 80),
    "char_avatar": ("avatars", (128, 128), 88),
}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


DECOR_FOUND: dict[str, set[str]] = {}


def fetch_decor(force: bool) -> int:
    """Baixa as peças decorativas (a maior versão de cada uma) para public/silverpalace/ui/ como WebP."""
    total = 0
    for name, (out, box) in DECOR.items():
        dest = OUT / "ui" / f"{out}.webp"
        if dest.exists() and not force:
            continue
        best = None
        for fname in sorted(DECOR_FOUND.get(name, ())):
            img = Image.open(io.BytesIO(get(f"{SITE}/_nuxt/{fname}"))).convert("RGBA")
            if best is None or img.width * img.height > best.width * best.height:
                best = img
        if best is None:
            print(f"  aviso: {name} não encontrado no site", file=sys.stderr)
            continue
        best.thumbnail(box, Image.LANCZOS)
        dest.parent.mkdir(parents=True, exist_ok=True)
        opts = {"lossless": True} if out == "frame" else {"quality": 88}
        best.save(dest, "WEBP", method=6, **opts)
        total += dest.stat().st_size
        print(f"  ui/{out}.webp  {best.width}x{best.height}  {dest.stat().st_size // 1024} KB")
    return total


def find_assets() -> dict[tuple[str, int], str]:
    """Segue os scripts da página (até 3 níveis de import) e devolve {(tipo, N): nome do arquivo com hash}."""
    html = get(START).decode("utf-8", "replace")
    queue = sorted(set(re.findall(r"/_nuxt/([\w-]+\.js)", html)))
    seen: set[str] = set()
    found: dict[tuple[str, int], str] = {}
    for _depth in range(4):
        nxt: list[str] = []
        for name in queue:
            if name in seen:
                continue
            seen.add(name)
            try:
                js = get(f"{SITE}/_nuxt/{name}").decode("utf-8", "replace")
            except Exception as e:  # um módulo que falha não impede os outros
                print(f"  aviso: {name}: {e}", file=sys.stderr)
                continue
            for kind, n, h in re.findall(r"(char_2d_img|char_avatar)_(\d+)\.([\w-]+)\.png", js):
                found[(kind, int(n))] = f"{kind}_{n}.{h}.png"
            for name, h in re.findall(r"(?<![\w-])(" + "|".join(map(re.escape, DECOR)) + r")\.([\w-]{6,})\.png", js):
                DECOR_FOUND.setdefault(name, set()).add(f"{name}.{h}.png")
            nxt += re.findall(r'"\./([\w-]+\.js)"', js)
        queue = nxt
        if all((k, i) in found for k in KINDS for i in INDEX_TO_SLUG) and all(n in DECOR_FOUND for n in DECOR):
            break
    return found


def main() -> None:
    force = "--force" in sys.argv
    found = find_assets()
    missing = [(k, i) for k in KINDS for i in INDEX_TO_SLUG if (k, i) not in found]
    if missing:
        print(f"Não achei no site: {missing}", file=sys.stderr)
    total = 0
    for (kind, n), fname in sorted(found.items()):
        slug = INDEX_TO_SLUG.get(n)
        if not slug or kind not in KINDS:
            continue
        folder, box, quality = KINDS[kind]
        dest = OUT / folder / f"{slug}.webp"
        if dest.exists() and not force:
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        img = Image.open(io.BytesIO(get(f"{SITE}/_nuxt/{fname}"))).convert("RGBA")
        img.thumbnail(box, Image.LANCZOS)
        img.save(dest, "WEBP", quality=quality, method=6)
        size = dest.stat().st_size
        total += size
        print(f"  {folder}/{slug}.webp  {img.width}x{img.height}  {size // 1024} KB")
    total += fetch_decor(force)
    print(f"Pronto: {total // 1024} KB gravados em {OUT}")
    if missing:
        sys.exit(1)


if __name__ == "__main__":
    main()
