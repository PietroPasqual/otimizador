#!/usr/bin/env python3
"""Baixa a arte oficial dos operadores, tipos de arma, armas e equipamentos de Arknights: Endfield em WebP.

Fontes:
- Retratos e ícones de elemento/classe: página oficial (endfield.gryphline.com/en-us/operator), arte da GRYPHLINE / Hypergryph.
- Ícones de tipos de arma, armas e peças dos sets T4: API pública do Endfield Talos Wiki (endfield.wiki.gg), arte do jogo.

Uso: python3 scripts/fetch-endfield-images.py [--force]   (precisa de Pillow com suporte a WebP)
Sem --force, imagens que já existem não são baixadas de novo.
"""

from concurrent.futures import ThreadPoolExecutor
import io
import json
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

PAGE = "https://endfield.gryphline.com/en-us/operator"
MEDIA = "https://web-static.hg-cdn.com/endfield/official-v4/_next/static/media/"
WIKI_API = "https://endfield.wiki.gg/api.php"
UA = "otimizador-endfield/1.0 (fan site; image fetch)"
REPO = Path(__file__).resolve().parent.parent
ROOT = REPO / "public" / "endfield"
OUT = ROOT / "operators"
ICONS = ROOT / "icons"
WEAPON_TYPES_DIR = ROOT / "weapon-types"
WEAPONS_DIR = ROOT / "weapons"
GEAR_DIR = ROOT / "gear"
UI_DIR = ROOT / "ui"

# Ornamentos do site oficial (página inicial), com o nome do arquivo com hash conferido em novembro de 2026:
# as cinco paisagens de Talos-II e o emblema do jogo (já desfocado no site). Saem como WebP em public/endfield/ui/.
DECOR = {
    "01.aae95e75.png": ("scene-1", 1280),
    "02.e58f9497.png": ("scene-2", 1280),
    "03.722342c9.png": ("scene-3", 1280),
    "04.924992fa.png": ("scene-4", 1280),
    "05.bc9f3f37.png": ("scene-5", 1280),
    "blurred_logo.eccbe4f3.png": ("emblem", 480),
}
OPS_DATA = REPO / "src" / "games" / "endfield" / "operators.data.ts"

# ícones de elemento e de classe do site oficial -> nome usado nas fichas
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

# nome do arquivo no site oficial -> slug das fichas (src/games/endfield/operators.ts)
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

WEAPON_TYPE_FILES = {
    "sword": "File:Sword.png",
    "great-sword": "File:Great_Sword.png",
    "polearm": "File:Polearm.png",
    "handcannon": "File:Handcannon.png",
    "arts-unit": "File:Arts_Unit.png",
}

# Peças canônicas (Corpo, Luvas, Kit) de cada um dos 16 sets T4 na wiki
GEAR_SET_FILES = {
    "aic-fieldwork": ("AIC_Fieldwork_Plate.png", "AIC_Fieldwork_Hands.png", "AIC_Fieldwork_Ember.png"),
    "bonekrusha": ("Bonekrusha_Poncho.png", "Bonekrusha_Wristband.png", "Bonekrusha_Figurine.png"),
    "deep-rampart": ("Deep_Rampart_Armor.png", "Deep_Rampart_Gauntlets.png", "Deep_Rampart_Comms.png"),
    "eternal-xiranite": ("Eternal_Xiranite_Armor.png", "Eternal_Xiranite_Gloves.png", "Eternal_Xiranite_Auxiliary_Arm.png"),
    "frontiers": ("Frontiers_Armor.png", "Frontiers_Blight_RES_Gloves.png", "Frontiers_Comm.png"),
    "grizzled-edge": ("Grizzled_Edge_Armor.png", "Grizzled_Edge_Gauntlets.png", "Grizzled_Edge_Push_Knife.png"),
    "hot-work": ("Hot_Work_Exo-Rig.png", "Hot_Work_Gauntlets.png", "Hot_Work_Pyrometer.png"),
    "lynx": ("LYNX_Heavy_Armor.png", "LYNX_Gauntlets.png", "LYNX_Slab.png"),
    "mi-security": ("MI_Security_Armor.png", "MI_Security_Gloves.png", "MI_Security_Scope.png"),
    "pulser-labs": ("Pulser_Labs_Disruptor_Suit.png", "Pulser_Labs_Gloves.png", "Pulser_Labs_Armor_Slab.png"),
    "qingbo": ("Qingbo_Heavy_Armor.png", "Qingbo_Gauntlets.png", "Qingbo_Positioning_Kit.png"),
    "swordmancer": ("Swordmancer_Heavy_Armor.png", "Swordmancer_TAC_Gauntlets.png", "Swordmancer_Flint.png"),
    "tide-surge": ("Wave_Swell_Heavy_Armor.png", "Tide_Surge_Gauntlets.png", "Turbid_Cutting_Torch.png"),
    "type-50-yinglung": ("Type_50_Yinglung_Heavy_Armor.png", "Type_50_Yinglung_Gloves.png", "Type_50_Yinglung_Radar.png"),
    "xiranflow": ("Xiranflow_Light_Armor.png", "Xiranflow_Gloves.png", "Xiranflow_Baton.png"),
    "aethertech": ("Æthertech_Plating.png", "Æthertech_Gloves.png", "Æthertech_Analysis_Band.png"),
}

WEAPON_FILE_OVERRIDES: dict[str, str] = {}


def ascii_slug(name: str) -> str:
    s = name.replace("Æ", "Ae").replace("æ", "ae").lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def get(url: str) -> bytes:
    parsed = urllib.parse.urlsplit(url)
    safe_path = urllib.parse.quote(urllib.parse.unquote(parsed.path), safe="/:@!$&'()*+,;=")
    safe_url = urllib.parse.urlunsplit((parsed.scheme, parsed.netloc, safe_path, parsed.query, parsed.fragment))
    req = urllib.request.Request(safe_url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def resolve_wiki_urls(titles: list[str]) -> dict[str, str]:
    resolved: dict[str, str] = {}
    for i in range(0, len(titles), 40):
        chunk = "|".join(titles[i : i + 40])
        url = f"{WIKI_API}?action=query&prop=imageinfo&iiprop=url&format=json&titles={urllib.parse.quote(chunk)}"
        data = json.loads(get(url).decode("utf-8"))
        norm = {n["from"]: n["to"] for n in data["query"].get("normalized", [])}
        pages = {p["title"]: p for p in data["query"]["pages"].values()}
        for title in titles[i : i + 40]:
            canonical = norm.get(title, title)
            info = pages.get(canonical, {}).get("imageinfo")
            if info:
                resolved[title] = info[0]["url"]
    return resolved


def save_square_webp(raw: bytes, dest: Path, size: int, quality: int = 86) -> None:
    im = Image.open(io.BytesIO(raw)).convert("RGBA")
    im = ImageOps.pad(im, (size, size), method=Image.LANCZOS, color=(0, 0, 0, 0), centering=(0.5, 0.5))
    im.save(dest, "WEBP", quality=quality, method=6)


def collect_weapon_names() -> list[str]:
    text = OPS_DATA.read_text("utf-8")
    names = set(re.findall(r'bestWeapon:\s*\{\s*name:\s*"([^"]+)"', text))
    for m in re.finditer(r"otherWeapons:\s*\[([^\]]+)\]", text):
        names.update(re.findall(r'"([^"]+)"', m.group(1)))
    return sorted(names)


def fetch_official_assets(force: bool) -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    ICONS.mkdir(parents=True, exist_ok=True)
    need_ops = [n for n, s in FILE_TO_SLUG.items() if force or not (OUT / f"{s}.webp").exists()]
    if need_ops:
        html = get(PAGE).decode("utf-8", "replace")
        found = dict(re.findall(r"_next/static/media/([a-z0-9]+)\.([0-9a-f]{8})\.png", html))
        missing = [f for f in need_ops if f not in found]
        if missing:
            print("não achei na página:", ", ".join(missing), file=sys.stderr)
            return 1
        for name in need_ops:
            slug = FILE_TO_SLUG[name]
            dest = OUT / f"{slug}.webp"
            im = Image.open(io.BytesIO(get(f"{MEDIA}{name}.{found[name]}.png"))).convert("RGBA")
            im.save(dest, "WEBP", quality=84, method=6)
            print(f"{slug}: {dest.stat().st_size // 1024} KB")
    for name, out in ICON_TO_NAME.items():
        dest = ICONS / f"{out}.webp"
        if dest.exists() and not force:
            continue
        im = Image.open(io.BytesIO(get(f"{MEDIA}{name}.jpg"))).convert("RGB").resize((64, 64), Image.LANCZOS)
        im.save(dest, "WEBP", quality=88, method=6)
        print(f"ícone {out}: {dest.stat().st_size} B")
    return 0


def fetch_equipment_assets(force: bool) -> int:
    WEAPON_TYPES_DIR.mkdir(parents=True, exist_ok=True)
    WEAPONS_DIR.mkdir(parents=True, exist_ok=True)
    GEAR_DIR.mkdir(parents=True, exist_ok=True)

    jobs: list[tuple[str, Path, int]] = []
    for key, wiki_title in WEAPON_TYPE_FILES.items():
        dest = WEAPON_TYPES_DIR / f"{key}.webp"
        if force or not dest.exists():
            jobs.append((wiki_title, dest, 64))

    for wname in collect_weapon_names():
        dest = WEAPONS_DIR / f"{ascii_slug(wname)}.webp"
        if force or not dest.exists():
            fn = WEAPON_FILE_OVERRIDES.get(wname) or (wname.replace(":", "").replace(" ", "_") + "_icon.png")
            jobs.append((f"File:{fn}", dest, 96))

    slots = ("body", "gloves", "kit")
    for set_slug, files in GEAR_SET_FILES.items():
        for slot, fn in zip(slots, files):
            dest = GEAR_DIR / f"{set_slug}-{slot}.webp"
            if force or not dest.exists():
                jobs.append((f"File:{fn}", dest, 96))

    if not jobs:
        return 0

    titles = sorted({t for t, _, _ in jobs})
    urls = resolve_wiki_urls(titles)
    missing = [t for t in titles if t not in urls]
    if missing:
        print("não achei na wiki:", ", ".join(missing), file=sys.stderr)
        return 1

    def worker(item: tuple[str, Path, int]) -> str:
        title, dest, sz = item
        raw = get(urls[title])
        save_square_webp(raw, dest, sz)
        return f"{dest.relative_to(ROOT)}: {dest.stat().st_size} B"

    with ThreadPoolExecutor(max_workers=8) as pool:
        for msg in pool.map(worker, jobs):
            print(msg)
    return 0


def fetch_decor(force: bool) -> int:
    UI_DIR.mkdir(parents=True, exist_ok=True)
    for fname, (out, width) in DECOR.items():
        dest = UI_DIR / f"{out}.webp"
        if dest.exists() and not force:
            continue
        im = Image.open(io.BytesIO(get(f"{MEDIA}{fname}")))
        im = im.convert("RGBA" if out == "emblem" else "RGB")
        im.thumbnail((width, width), Image.LANCZOS)
        im.save(dest, "WEBP", quality=80 if out.startswith("scene") else 88, method=6)
        print(f"ui/{out}.webp: {im.width}x{im.height} {dest.stat().st_size // 1024} KB")
    return 0


def main() -> int:
    force = "--force" in sys.argv
    rc = fetch_official_assets(force) or fetch_decor(force)
    if rc != 0:
        return rc
    return fetch_equipment_assets(force)


if __name__ == "__main__":
    sys.exit(main())
