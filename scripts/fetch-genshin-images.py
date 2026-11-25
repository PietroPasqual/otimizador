#!/usr/bin/env python3
"""Baixa todas as imagens e ícones oficiais de Genshin Impact (Enka.Network, Project Amber e site oficial) em public/genshin/ como WebP.

Saída:
- public/genshin/avatars/<slug>.webp (160x160, ícone oficial UI_AvatarIcon_*)
- public/genshin/cards/<slug>.webp (retrato vertical oficial UI_AvatarIcon_*_Card, até 420x620)
- public/genshin/art/<slug>.webp (arte de desejo UI_Gacha_AvatarImg_*, aparada até 1100x1100)
- public/genshin/elements/{pyro,hydro,anemo,electro,dendro,cryo,geo}.webp (64x64)
- public/genshin/weapon-types/{espada,espadao,lanca,arco,catalisador}.webp (96x96)
- public/genshin/artifacts/<slug>.webp (128x128, Flor da Vida oficial de cada conjunto)
- public/genshin/weapons/<slug>.webp (128x128, ícone oficial de cada arma)
- public/genshin/ui/{emblem,primogem,fate,resin,paimon,wing-l,wing-r}.webp

Uso: python3 scripts/fetch-genshin-images.py [--force]
"""

import io
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ENKA = "https://enka.network/ui"
YATTA = "https://gi.yatta.moe/assets/UI"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "genshin"
UA = {"User-Agent": "Mozilla/5.0 (compatible; otimizador-genshin-assets/2.0)"}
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
    ("columbina", "Columbina"),
    ("skirk", "SkirkNew"),
    ("escoffier", "Escoffier"),
    ("flins", "Flins"),
    ("ineffa", "Ineffa"),
    ("varesa", "Varesa"),
    ("clorinde", "Clorinde"),
    ("iansan", "Iansan"),
    ("kamisato-ayaka", "Ayaka"),
    ("jean", "Qin"),
    ("lisa", "Lisa"),
    ("barbara", "Barbara"),
    ("kaeya", "Kaeya"),
    ("diluc", "Diluc"),
    ("razor", "Razor"),
    ("amber", "Ambor"),
    ("venti", "Venti"),
    ("beidou", "Beidou"),
    ("xiao", "Xiao"),
    ("ningguang", "Ningguang"),
    ("klee", "Klee"),
    ("tartaglia", "Tartaglia"),
    ("noelle", "Noel"),
    ("qiqi", "Qiqi"),
    ("chongyun", "Chongyun"),
    ("ganyu", "Ganyu"),
    ("albedo", "Albedo"),
    ("diona", "Diona"),
    ("mona", "Mona"),
    ("keqing", "Keqing"),
    ("sucrose", "Sucrose"),
    ("xinyan", "Xinyan"),
    ("rosaria", "Rosaria"),
    ("hu-tao", "Hutao"),
    ("yanfei", "Feiyan"),
    ("yoimiya", "Yoimiya"),
    ("thoma", "Tohma"),
    ("eula", "Eula"),
    ("sayu", "Sayu"),
    ("sangonomiya-kokomi", "Kokomi"),
    ("gorou", "Gorou"),
    ("kujou-sara", "Sara"),
    ("arataki-itto", "Itto"),
    ("yae-miko", "Yae"),
    ("shikanoin-heizou", "Heizo"),
    ("kirara", "Momoka"),
    ("aloy", "Aloy"),
    ("shenhe", "Shenhe"),
    ("yun-jin", "Yunjin"),
    ("kamisato-ayato", "Ayato"),
    ("collei", "Collei"),
    ("dori", "Dori"),
    ("tighnari", "Tighnari"),
    ("nilou", "Nilou"),
    ("cyno", "Cyno"),
    ("candace", "Candace"),
    ("layla", "Layla"),
    ("andarilho", "Wanderer"),
    ("faruzan", "Faruzan"),
    ("yaoyao", "Yaoyao"),
    ("alhaitham", "Alhatham"),
    ("dehya", "Dehya"),
    ("mika", "Mika"),
    ("kaveh", "Kaveh"),
    ("baizhu", "Baizhuer"),
    ("lynette", "Linette"),
    ("lyney", "Liney"),
    ("freminet", "Freminet"),
    ("wriothesley", "Wriothesley"),
    ("charlotte", "Charlotte"),
    ("gaming", "Gaming"),
    ("xianyun", "Liuyun"),
    ("chiori", "Chiori"),
    ("sigewinne", "Sigewinne"),
    ("sethos", "Sethos"),
    ("emilie", "Emilie"),
    ("kachina", "Kachina"),
    ("kinich", "Kinich"),
    ("mualani", "Mualani"),
    ("chasca", "Chasca"),
    ("ororon", "Olorun"),
    ("lan-yan", "Lanyan"),
    ("yumemizuki-mizuki", "Mizuki"),
    ("ifa", "Ifa"),
    ("dahlia", "Dahlia"),
    ("lauma", "Lauma"),
    ("aino", "Aino"),
    ("nefer", "Nefer"),
    ("durin", "Durin"),
    ("jahoda", "Jahoda"),
    ("zibai", "Zibai"),
    ("illuga", "Illuga"),
    ("varka", "Varka"),
    ("lohen", "Lohen"),
    ("linnea", "Linnea"),
    ("nicole", "Nicole"),
    ("prune", "Prune"),
    ("sandrone", "MarionetteNew"),
    ("mitya", "Mitya"),
    ("valeriy", "Valeriy"),
    ("vodyanitsa", "Vodyanitsa"),
    ("vesna", "Vesna"),
    ("alyosha", "Alyosha"),
    ("odette", "Odette"),
]

ELEMENTS: list[tuple[str, str]] = [
    ("pyro", f"{ENKA}/UI_Buff_Element_Fire.png"),
    ("hydro", f"{ENKA}/UI_Buff_Element_Water.png"),
    ("anemo", f"{ENKA}/UI_Buff_Element_Wind.png"),
    ("electro", f"{ENKA}/UI_Buff_Element_Electric.png"),
    ("dendro", f"{ENKA}/UI_Buff_Element_Grass.png"),
    ("cryo", f"{YATTA}/UI_Buff_Element_Ice.png"),
    ("geo", f"{ENKA}/UI_Buff_Element_Rock.png"),
]

WEAPON_TYPES: list[tuple[str, str]] = [
    ("espada", f"{ENKA}/UI_GachaTypeIcon_Sword.png"),
    ("espadao", f"{ENKA}/UI_GachaTypeIcon_Claymore.png"),
    ("lanca", f"{ENKA}/UI_GachaTypeIcon_Pole.png"),
    ("arco", f"{ENKA}/UI_GachaTypeIcon_Bow.png"),
    ("catalisador", f"{ENKA}/UI_GachaTypeIcon_Catalyst.png"),
]

ARTIFACTS: list[tuple[str, str]] = [
    ("cacador-das-sombras", "UI_RelicIcon_15031_4"),
    ("trupe-dourada", "UI_RelicIcon_15032_4"),
    ("codice-de-obsidiana", "UI_RelicIcon_15038_4"),
    ("pergaminho-do-heroi", "UI_RelicIcon_15037_4"),
    ("harmonia-fantasiosa", "UI_RelicIcon_15035_4"),
    ("sombra-verde", "UI_RelicIcon_15002_4"),
    ("selo-da-insulacao", "UI_RelicIcon_15020_4"),
    ("memorias-da-floresta", "UI_RelicIcon_15025_4"),
    ("sonhos-dourados", "UI_RelicIcon_15026_4"),
    ("paraiso-perdido", "UI_RelicIcon_15028_4"),
    ("antigo-ritual-real", "UI_RelicIcon_15007_4"),
    ("millelith-firmes", "UI_RelicIcon_15017_4"),
    ("sussurro-noturno", "UI_RelicIcon_15034_4"),
    ("epilogo-do-corredor", "UI_RelicIcon_15040_4"),
    ("juramento-da-noite-eterna", "UI_RelicIcon_15039_4"),
    ("noite-da-revelacao", "UI_RelicIcon_15041_4"),
    ("serenata-da-lua", "UI_RelicIcon_15042_4"),
]

WEAPONS: list[tuple[str, str]] = [
    ("esplendor-das-aguas", "UI_EquipIcon_Sword_Regalis"),
    ("rito-do-fluxo-eterno", "UI_EquipIcon_Catalyst_Iudex"),
    ("mil-sois-ardentes", "UI_EquipIcon_Claymore_RadianceSword"),
    ("semblante-da-lua-carmesim", "UI_EquipIcon_Pole_BloodMoon"),
    ("cancao-da-patrulha", "UI_EquipIcon_Sword_XochitlsTube"),
    ("vigilia-do-chamador", "UI_EquipIcon_Catalyst_Figurines"),
    ("sonhos-flutuantes", "UI_EquipIcon_Catalyst_Ayus"),
    ("juramento-pela-liberdade", "UI_EquipIcon_Sword_Widsith"),
    ("luz-do-cortador-de-grama", "UI_EquipIcon_Pole_Narukami"),
    ("aqua-simulacra", "UI_EquipIcon_Bow_Kirin"),
    ("veredito", "UI_EquipIcon_Claymore_GoldenVerdict"),
    ("falcao", "UI_EquipIcon_Sword_Falcon"),
    ("espada-de-favonius", "UI_EquipIcon_Sword_Zephyrus"),
    ("lanca-de-favonius", "UI_EquipIcon_Pole_Zephyrus"),
    ("a-fisgada", "UI_EquipIcon_Pole_Mori"),
    ("fleuve-cendre", "UI_EquipIcon_Sword_Machination"),
    ("espada-do-sacrificio", "UI_EquipIcon_Sword_Fossil"),
    ("ultimo-acorde", "UI_EquipIcon_Bow_Troupe"),
    ("espinho-de-ferro", "UI_EquipIcon_Sword_Exotic"),
    ("historias-de-dragoes", "UI_EquipIcon_Catalyst_Pulpfic"),
    ("espinha-dorsal-da-serpente", "UI_EquipIcon_Claymore_Kione"),
    ("borla-branca", "UI_EquipIcon_Pole_Ruby"),
    ("prototipo-ambar", "UI_EquipIcon_Catalyst_Proto"),
    ("absolvicao", "UI_EquipIcon_Sword_Estoc"),
    ("azul-brilhante", "UI_EquipIcon_Sword_OuterSword"),
    ("sinfonista-de-aromas", "UI_EquipIcon_Pole_Trident"),
    ("resplendor-fragmentado", "UI_EquipIcon_Pole_Perdix"),
    ("ruinas-ensanguentadas", "UI_EquipIcon_Pole_TummaLyhty"),
    ("coracao-resplandecente", "UI_EquipIcon_Catalyst_VaresaTransformer"),
    ("cortinas-noturnas", "UI_EquipIcon_Catalyst_Brisingamen"),
    ("sinfonia-dos-indolentes", "UI_EquipIcon_Catalyst_Troupe"),
]

UI_ASSETS: list[tuple[str, str, tuple[int, int]]] = [
    ("emblem", "https://fastcdn.hoyoverse.com/static-resource-v2/2024/08/19/929753488ed9abdb8d6c48050da4e0eb_2788618069477720962.png", (200, 144)),
    ("wing-l", "https://fastcdn.hoyoverse.com/static-resource-v2/2024/08/19/bd35cf94d58753ca8d1512c907f97ae4_2258090926944326502.png", (120, 80)),
    ("wing-r", "https://fastcdn.hoyoverse.com/static-resource-v2/2024/08/19/40a2ed2ed3a6cb6596edd4bb5268ff24_5091933417970259165.png", (80, 60)),
    ("primogem", f"{ENKA}/UI_ItemIcon_201.png", (96, 96)),
    ("fate", f"{ENKA}/UI_ItemIcon_223.png", (96, 96)),
    ("resin", f"{ENKA}/UI_ItemIcon_210.png", (96, 96)),
    ("paimon", f"{ENKA}/UI_AvatarIcon_Paimon.png", (160, 160)),
]


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


def get_with_fallback(icon_name: str) -> bytes:
    for base in (ENKA, YATTA):
        try:
            return get(f"{base}/{icon_name}.png")
        except Exception:
            continue
    raise RuntimeError(f"Falha ao baixar {icon_name}")


def save_webp(raw: bytes, dest: Path, box: tuple[int, int], quality: int = 88, trim: bool = False) -> int:
    im = Image.open(io.BytesIO(raw)).convert("RGBA")
    if trim:
        bbox = im.getbbox()
        if bbox:
            im = im.crop(bbox)
    im.thumbnail(box, Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    return dest.stat().st_size


# Recorte (cx, top_y, height_frac) sobre a splash art (public/genshin/art/<slug>.webp) para gerar retratos 3:4 limpos
# centrados no rosto e busto de cada personagem (sem bordas de carta TCG nem personagens minúsculos).
CARD_CROPS: dict[str, tuple[float, float, float]] = {
    "arlecchino": (0.50, 0.09, 0.62),
    "bennett": (0.58, 0.20, 0.56),
    "chevreuse": (0.49, 0.21, 0.56),
    "citlali": (0.51, 0.14, 0.58),
    "clorinde": (0.50, 0.12, 0.58),
    "columbina": (0.50, 0.13, 0.58),
    "escoffier": (0.50, 0.13, 0.58),
    "fischl": (0.50, 0.11, 0.58),
    "flins": (0.50, 0.12, 0.58),
    "furina": (0.51, 0.12, 0.58),
    "iansan": (0.50, 0.18, 0.56),
    "ineffa": (0.50, 0.13, 0.58),
    "kazuha": (0.35, 0.08, 0.60),
    "kuki-shinobu": (0.52, 0.09, 0.58),
    "mavuika": (0.44, 0.25, 0.56),
    "nahida": (0.49, 0.27, 0.55),
    "navia": (0.50, 0.10, 0.60),
    "neuvillette": (0.49, 0.12, 0.60),
    "raiden": (0.26, 0.06, 0.60),
    "skirk": (0.50, 0.12, 0.58),
    "varesa": (0.50, 0.14, 0.58),
    "xiangling": (0.42, 0.16, 0.58),
    "xilonen": (0.48, 0.11, 0.60),
    "xingqiu": (0.51, 0.09, 0.58),
    "yelan": (0.51, 0.13, 0.58),
    "zhongli": (0.47, 0.10, 0.60),
}


def make_card_crop(art_im: Image.Image, slug: str) -> Image.Image:
    cx, top_f, h_f = CARD_CROPS.get(slug, (0.50, 0.12, 0.60))
    w, h = art_im.size
    crop_h = max(120, round(h * h_f))
    crop_w = round(crop_h * 0.75)  # proporção 3:4 limpa para cartões e tiragem x10
    top = max(0, min(h - crop_h, round(h * top_f)))
    left = max(0, min(w - crop_w, round(w * cx - crop_w / 2)))
    cropped = art_im.crop((left, top, left + crop_w, top + crop_h))
    return cropped.resize((450, 600), Image.LANCZOS)


def fetch_character(entry: tuple[str, str]) -> tuple[str, int]:
    slug, internal = entry
    total = 0
    av = OUT / "avatars" / f"{slug}.webp"
    if FORCE or not av.exists():
        total += save_webp(get_with_fallback(f"UI_AvatarIcon_{internal}"), av, (160, 160), 88)
    else:
        total += av.stat().st_size

    art = OUT / "art" / f"{slug}.webp"
    if FORCE or not art.exists():
        im = Image.open(io.BytesIO(get_with_fallback(f"UI_Gacha_AvatarImg_{internal}"))).convert("RGBA")
        bbox = im.getbbox()
        if bbox:
            im = im.crop(bbox)
        w, h = im.size
        if w > h * 1.15:
            target_w = round(h * 1.05)
            left = max(0, (w - target_w) // 2)
            im = im.crop((left, 0, min(w, left + target_w), h))
        im.thumbnail((1100, 1100), Image.LANCZOS)
        art.parent.mkdir(parents=True, exist_ok=True)
        im.save(art, "WEBP", quality=80, method=6)
    art_im = Image.open(art).convert("RGBA")
    total += art.stat().st_size

    card = OUT / "cards" / f"{slug}.webp"
    if FORCE or not card.exists():
        card_im = make_card_crop(art_im, slug)
        card.parent.mkdir(parents=True, exist_ok=True)
        card_im.save(card, "WEBP", quality=86, method=6)
    total += card.stat().st_size
    return slug, total


def main() -> int:
    with ThreadPoolExecutor(max_workers=8) as pool:
        char_res = list(pool.map(fetch_character, CHARACTERS))

        def dl_simple(args: tuple[Path, str, tuple[int, int], int, bool]) -> tuple[str, int]:
            dest, url, box, q, trim = args
            if not FORCE and dest.exists():
                return dest.name, dest.stat().st_size
            raw = get(url) if url.startswith("http") else get_with_fallback(url)
            return dest.name, save_webp(raw, dest, box, q, trim=trim)

        jobs: list[tuple[Path, str, tuple[int, int], int, bool]] = []
        for slug, url in ELEMENTS:
            jobs.append((OUT / "elements" / f"{slug}.webp", url, (64, 64), 92, False))
        for slug, url in WEAPON_TYPES:
            jobs.append((OUT / "weapon-types" / f"{slug}.webp", url, (96, 96), 92, True))
        for slug, icon in ARTIFACTS:
            jobs.append((OUT / "artifacts" / f"{slug}.webp", icon, (128, 128), 88, True))
        for slug, icon in WEAPONS:
            jobs.append((OUT / "weapons" / f"{slug}.webp", icon, (128, 128), 88, True))
        for slug, url, box in UI_ASSETS:
            jobs.append((OUT / "ui" / f"{slug}.webp", url, box, 92, True))

        icon_res = list(pool.map(dl_simple, jobs))

    print(f"Genshin personagens: {len(char_res)}, ícones/equipamentos/UI: {len(icon_res)}")
    total_kb = (sum(s for _, s in char_res) + sum(s for _, s in icon_res)) // 1024
    print(f"Total Genshin Impact: {total_kb} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
