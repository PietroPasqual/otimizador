#!/usr/bin/env python3
"""Baixa os ícones de interface do ZZZ (atributos, especialidades, stats, ranks, facções e habilidades) e grava em public/zzz/ui/.

Fonte: o Zenless Optimizer (github.com/frzyc/genshin-optimizer, licença MIT), num commit fixo:
  - libs/zzz/svgicons: ícones vetoriais de atributo e de stat (componentes React do MUI), convertidos aqui para .svg puro;
  - libs/zzz/assets/src/common: PNGs de especialidade, rank, facção e habilidade, convertidos para WebP.
As artes originais são da HoYoverse.

Uso: python3 scripts/fetch-zzz-icons.py [--force]   (precisa de Pillow com suporte a WebP)
"""

import io
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

COMMIT = "2c13fc40c4694fd8beae513493c4c8a7537173c6"
RAW = f"https://raw.githubusercontent.com/frzyc/genshin-optimizer/{COMMIT}/libs/zzz/"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "zzz" / "ui"
UA = {"User-Agent": "otimizador-zzz-assets/1.0"}
FORCE = "--force" in sys.argv

# atributo nosso -> componente do svgicons (o "frost" é o gelo da Miyabi; fica disponível como extra)
ELEMENTS = {
    "physical": "Physical",
    "fire": "Fire",
    "ice": "Ice",
    "electric": "Electric",
    "ether": "Ether",
    "wind": "Wind",
    "lumiflux": "Lumiflux",
    "frost": "Frost",
}
# stat -> componente (os mesmos para fixo e %)
STATS = {
    "hp": "HP",
    "atk": "Atk",
    "def": "Def",
    "crit": "Crit",
    "critDmg": "CritDmg",
    "pen": "Pen",
    "penRatio": "PenRatio",
    "impact": "Impact",
    "anomProf": "AnomProf",
    "anomMas": "AnomMas",
    "enerRegen": "EnerRegenRate",
    "sheerForce": "SheerForce",
}
SPECIALTIES = ["attack", "anomaly", "stun", "support", "defense", "rupture", "armorer"]
RANKS = ["S", "A", "B"]
FACTIONS = {
    "AngelsOfDelusion": "IconCampAngelsOfDelusion",
    "BelebogHeavyIndustries": "IconCampBelobogIndustries",
    "CovenantOfDayat": "IconCampCovenantOfDayat",
    "CriminalInvestigationSpecialResponseTeam": "IconCampN.E.P.S.",
    "CunningHares": "IconCampGentleHouse",
    "HollowSpecialOoperationsSection6": "IconCampH.S.O-S6",
    "KrampusComplianceAuthority": "IconCampBlackRoot",
    "Mockingbird": "IconCampMockingBird",
    "NewEriduDefenseForce": "IconCampObols",
    "Phaethon": "IconCampPhaethon",
    "RoscaeliferExternalStrategyDepartment": "IconCampE.S.D",
    "SonsOfCalydon": "IconCampSonsOfCalydon",
    "SpookShack": "IconCampSpookShack",
    "StarsOfLyra": "IconCampStarsOfLyra",
    "VictoriaHousekeepingCo": "IconCampVictoriaHousekeepingCo",
    "YunkuiSummit": "IconCampSuibian",
}
# categoria de golpe do combo -> ícone de habilidade
SKILLS = {
    "basic": "SkillNormal",
    "dodge": "SkillEvade",
    "special": "SkillSpecial",
    "chain": "SkillQTE",
    "assist": "SkillSwitch",
    "core": "SkillCore",
    "ultimate": "IconRoleSkillKeyUltimate",
}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def kebab(name: str) -> str:
    return re.sub(r"[A-Z]", lambda m: "-" + m.group(0).lower(), name)


def jsx_to_svg(src: str) -> str:
    """Converte o JSX de um ícone do svgicons para SVG: style={{ a: 'b' }} vira style="a:b" e fillRule vira fill-rule."""

    def style(m: re.Match) -> str:
        body = m.group(1)
        pairs = re.findall(r"([a-zA-Z]+)\s*:\s*('[^']*'|\"[^\"]*\"|[\d.]+)", body)
        return 'style="' + ";".join(f"{kebab(k)}:{v.strip(chr(39) + chr(34))}" for k, v in pairs) + '"'

    out = re.sub(r"style=\{\{(.*?)\}\}", style, src, flags=re.S)
    out = re.sub(r"\bfillRule=", "fill-rule=", out)
    out = re.sub(r"\bclipRule=", "clip-rule=", out)
    if "{" in out or "}" in out:
        raise SystemExit("JSX não convertido:\n" + out[:400])
    return re.sub(r"\s+", " ", out).replace("> <", "><").strip()


def element_svg(name: str) -> str:
    src = get(RAW + f"svgicons/src/icons/Elements/{name}Icon.tsx").decode()
    m = re.search(r"<svg.*?</svg>", src, flags=re.S)
    if not m:
        raise SystemExit(f"sem <svg> em {name}")
    svg = jsx_to_svg(m.group(0))
    return re.sub(r'width="24px" height="24px"', 'width="24" height="24"', svg) + "\n"


def stat_svg(name: str) -> str:
    """Os de stat usam createSvgIcon(<>paths</>, 'Nome'): viewBox 0 0 24 24, cor do texto (no site, vira máscara)."""
    src = get(RAW + f"svgicons/src/icons/Stats/{name}Icon.tsx").decode()
    m = re.search(r"createSvgIcon\(\s*(.*?),\s*'[^']*'\s*\)", src, flags=re.S)
    if not m:
        raise SystemExit(f"sem createSvgIcon em {name}")
    body = m.group(1).strip()
    body = re.sub(r"^<>|</>$", "", body).strip()
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#fff">{jsx_to_svg(body)}</svg>\n'


def save_text(dest: Path, make) -> int:
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(make())
    return dest.stat().st_size


def save_png(path: str, dest: Path, box: int, quality: int = 88) -> int:
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    img = Image.open(io.BytesIO(get(RAW + "assets/src/common/" + path))).convert("RGBA")
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
    img.thumbnail((box, box), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "WEBP", quality=quality, method=6)
    return dest.stat().st_size


def main() -> int:
    jobs = []
    for key, name in ELEMENTS.items():
        jobs.append(lambda key=key, name=name: save_text(OUT / "element" / f"{key}.svg", lambda: element_svg(name)))
    for key, name in STATS.items():
        jobs.append(lambda key=key, name=name: save_text(OUT / "stat" / f"{key}.svg", lambda: stat_svg(name)))
    for s in SPECIALTIES:
        jobs.append(lambda s=s: save_png(f"specialty/Icon{s.capitalize()}.png", OUT / "specialty" / f"{s}.webp", 72))
    for r in RANKS:
        jobs.append(lambda r=r: save_png(f"rarity/RANK_{r}.png", OUT / "rank" / f"{r}.webp", 96))
    for key, name in FACTIONS.items():
        jobs.append(lambda key=key, name=name: save_png(f"faction/{name}.png", OUT / "faction" / f"{key}.webp", 160, 82))
    for key, name in SKILLS.items():
        jobs.append(lambda key=key, name=name: save_png(f"skill/{name}.png", OUT / "skill" / f"{key}.webp", 72))
    with ThreadPoolExecutor(max_workers=8) as pool:
        total = sum(pool.map(lambda j: j(), jobs))
    print(f"{len(jobs)} ícones, {total / 1024:.0f} KB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
