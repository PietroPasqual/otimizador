#!/usr/bin/env python3
"""Baixa todas as imagens e ícones oficiais de Honkai: Star Rail (via StarRailRes) e grava em public/starrail/ como WebP.

Saída:
- public/starrail/avatars/<slug>.webp (160x160, icon/character/<id>.png)
- public/starrail/cards/<slug>.webp (retrato vertical limpo image/character_preview/<id>.png, até 520x700)
- public/starrail/art/<slug>.webp (splash completa image/character_portrait/<id>.png até 1100x1100)
- public/starrail/elements/<id>.webp (96x96) e public/starrail/paths/<id>.webp (96x96)
- public/starrail/relics/<slug>.webp (128x128, 12 Caverna + 9 Ornamentos Planares)
- public/starrail/cones/<slug>.webp (arte oficial de carta dos 25 Cones de Luz, até 200x280)
- public/starrail/ui/{logo,express-crest,pass,jade,pompom,warp}.webp

Uso: python3 scripts/fetch-starrail-images.py [--force]
"""

import io
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

BASE = "https://raw.githubusercontent.com/Mar-7th/StarRailRes/master"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "starrail"
UA = {"User-Agent": "Mozilla/5.0 (compatible; otimizador-starrail-assets/2.0)"}
FORCE = "--force" in sys.argv

CHARACTERS: list[tuple[str, str]] = [
    ("acheron", "1308"),
    ("firefly", "1310"),
    ("feixiao", "1220"),
    ("castorice", "1407"),
    ("the-herta", "1401"),
    ("sunday", "1313"),
    ("robin", "1309"),
    ("ruan-mei", "1303"),
    ("aventurine", "1304"),
    ("lingsha", "1222"),
    ("kafka", "1005"),
    ("black-swan", "1307"),
    ("gallagher", "1301"),
    ("pela", "1106"),
    ("tingyun", "1202"),
    ("herta", "1013"),
    ("march-7th-hunt", "1224"),
    ("moze", "1223"),
    ("tribbie", "1403"),
    ("hyacine", "1409"),
    ("phainon", "1408"),
    ("anaxa", "1405"),
    ("fugue", "1225"),
    ("jiaoqiu", "1218"),
    ("cyrene", "1415"),
    ("yao-guang", "1502"),
    ("march-7th", "1001"),
    ("dan-heng", "1002"),
    ("himeko", "1003"),
    ("welt", "1004"),
    ("silver-wolf", "1006"),
    ("arlan", "1008"),
    ("asta", "1009"),
    ("saber", "1014"),
    ("archer", "1015"),
    ("bronya", "1101"),
    ("seele", "1102"),
    ("serval", "1103"),
    ("gepard", "1104"),
    ("natasha", "1105"),
    ("clara", "1107"),
    ("sampo", "1108"),
    ("hook", "1109"),
    ("lynx", "1110"),
    ("luka", "1111"),
    ("topaz", "1112"),
    ("qingque", "1201"),
    ("luocha", "1203"),
    ("jing-yuan", "1204"),
    ("blade", "1205"),
    ("sushang", "1206"),
    ("yukong", "1207"),
    ("fu-xuan", "1208"),
    ("yanqing", "1209"),
    ("guinaifen", "1210"),
    ("bailu", "1211"),
    ("jingliu", "1212"),
    ("dan-heng-il", "1213"),
    ("xueyi", "1214"),
    ("hanya", "1215"),
    ("huohuo", "1217"),
    ("yunli", "1221"),
    ("7-de-marco", "1224"),
    ("argenti", "1302"),
    ("dr-ratio", "1305"),
    ("sparkle", "1306"),
    ("cisne-negro", "1307"),
    ("vaga-lume", "1310"),
    ("misha", "1312"),
    ("jade", "1314"),
    ("boothill", "1315"),
    ("rappa", "1317"),
    ("dahlia", "1321"),
    ("a-herta", "1401"),
    ("aglaea", "1402"),
    ("mydei", "1404"),
    ("cipher", "1406"),
    ("hysilens", "1410"),
    ("cerydra", "1412"),
    ("evernight", "1413"),
    ("dan-heng-pt", "1414"),
    ("sparxie", "1501"),
    ("pearl", "1503"),
    ("ashveil", "1504"),
    ("evanescia", "1505"),
    ("silver-wolf-999", "1506"),
    ("mortenax-blade", "1507"),
    ("rin-tohsaka", "1508"),
    ("gilgamesh", "1509"),
    ("himeko-nova", "1510"),
    ("aha", "1511"),
    ("robin-summeretto", "1512"),
    ("aventurine-veraneio", "1513"),
]

ELEMENTS = ["Physical", "Fire", "Ice", "Thunder", "Wind", "Quantum", "Imaginary"]

PATHS = [
    ("Destruction", "Destruction"),
    ("Hunt", "Hunt"),
    ("Erudition", "Erudition"),
    ("Harmony", "Harmony"),
    ("Nihility", "Nihility"),
    ("Preservation", "Preservation"),
    ("Abundance", "Abundance"),
    ("Remembrance", "Memory"),
    ("Elation", "Elation"),
]

RELICS: list[tuple[str, str]] = [
    ("mergulhadora-pioneira", "117"),
    ("cavalaria-de-ferro", "119"),
    ("valente-de-voo-rasante", "120"),
    ("poetisa-do-colapso", "124"),
    ("erudita-perdida", "122"),
    ("sofrimento-de-sacerdos", "121"),
    ("prisioneiro-profundo", "116"),
    ("grao-duque-chamas", "115"),
    ("cavaleiro-da-pureza", "103"),
    ("mosqueteira-trigo", "102"),
    ("mensageira-hackerspace", "114"),
    ("aguia-do-crepusculo", "110"),
    ("deusa-guerreira", "125"),
    ("capitao-navegante", "126"),
    ("portador-da-reconstrucao", "127"),
    ("profeta-distante", "130"),
    ("izumo-gensei", "314"),
    ("forja-kalpagni", "316"),
    ("duran-lobos", "315"),
    ("dominio-dos-ossos", "319"),
    ("lushaka-mares", "317"),
    ("quilha-quebrada", "310"),
    ("vonwacq-vivaz", "308"),
    ("glamoth", "311"),
    ("salsotto-inerte", "306"),
    ("arvore-gigante", "320"),
    ("amphoreus-eterna", "323"),
    ("arcadia-sonhos", "321"),
]

CONES: list[tuple[str, str]] = [
    ("margem-transitoria", "23024"),
    ("sonhos-devem-repousar", "23025"),
    ("aventuro-para-cacar", "23031"),
    ("despedidas-mais-belas", "23040"),
    ("direcao-ao-inalcancavel", "23037"),
    ("ascensao-aterrada", "23034"),
    ("noite-iluminada", "23026"),
    ("passado-no-espelho", "23019"),
    ("destino-injusto", "23023"),
    ("perfume-verdadeiro", "23032"),
    ("so-precisa-de-paciencia", "23006"),
    ("recordacao-reforjada", "23022"),
    ("incontaveis-primaveras", "23029"),
    ("longa-estrada", "23035"),
    ("tempo-fosse-flor", "23038"),
    ("vida-em-chamas", "23041"),
    ("arco-iris-no-ceu", "23042"),
    ("assim-arde-alvorada", "23044"),
    ("instante-eterno-amor", "23052"),
    ("quando-decidiu-ver", "23054"),
    ("queda-de-um-aeon", "24000"),
    ("mar-estelar", "24001"),
    ("calculo-incessante", "24004"),
    ("cortinas-da-memoria", "24005"),
    ("euforia-repleta", "24006"),
    ("boa-noite-durma-bem", "21001"),
    ("gotas-de-suor", "21015"),
    ("olhos-da-presa", "21008"),
    ("danca-danca-danca", "21018"),
    ("memorias-do-passado", "21004"),
    ("jornada-do-amanha", "22002"),
    ("troca-equivalente", "21021"),
    ("o-que-e-real", "21035"),
    ("mercado-universal", "21016"),
    ("piscar-de-olhos", "21050"),
]

UI_ASSETS: list[tuple[str, str, tuple[int, int]]] = [
    ("logo", "icon/logo/en.png", (520, 260)),
    ("express-crest", "icon/logo/bg.png", (560, 280)),
    ("pass", "icon/item/102.png", (128, 128)),
    ("jade", "icon/item/900001.png", (128, 128)),
    ("pompom", "icon/sign/ShopTrainIcon.png", (128, 128)),
    ("warp", "icon/sign/DrawcardIcon.png", (128, 128)),
]


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


def save_webp(rel_url: str, dest: Path, box: tuple[int, int], quality: int = 88, trim: bool = False) -> int:
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    im = Image.open(io.BytesIO(get(f"{BASE}/{rel_url}"))).convert("RGBA")
    if trim:
        bbox = im.getbbox()
        if bbox:
            im = im.crop(bbox)
    im.thumbnail(box, Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    return dest.stat().st_size


def main() -> int:
    jobs: list[tuple[str, Path, tuple[int, int], int, bool]] = []
    for slug, cid in CHARACTERS:
        jobs.append((f"icon/character/{cid}.png", OUT / "avatars" / f"{slug}.webp", (160, 160), 88, False))
        jobs.append((f"image/character_preview/{cid}.png", OUT / "cards" / f"{slug}.webp", (520, 700), 86, True))
        jobs.append((f"image/character_portrait/{cid}.png", OUT / "art" / f"{slug}.webp", (1100, 1100), 80, True))

    for el in ELEMENTS:
        jobs.append((f"icon/element/{el}.png", OUT / "elements" / f"{el.lower()}.webp", (96, 96), 90, False))
    for key, src_name in PATHS:
        jobs.append((f"icon/path/{src_name}.png", OUT / "paths" / f"{key.lower()}.webp", (96, 96), 90, False))
    for slug, rid in RELICS:
        jobs.append((f"icon/relic/{rid}.png", OUT / "relics" / f"{slug}.webp", (128, 128), 88, True))
    for slug, cid in CONES:
        jobs.append((f"image/light_cone_preview/{cid}.png", OUT / "cones" / f"{slug}.webp", (200, 280), 86, True))
    for slug, rel, box in UI_ASSETS:
        jobs.append((rel, OUT / "ui" / f"{slug}.webp", box, 90, True))

    with ThreadPoolExecutor(max_workers=8) as pool:
        sizes = list(pool.map(lambda j: save_webp(*j), jobs))

    print(f"Honkai: Star Rail: {len(jobs)} arquivos oficiais prontos ({sum(sizes) // 1024} KB total)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
