#!/usr/bin/env python3
"""Baixa as imagens de agentes, W-Engines e sets de discos do ZZZ e grava em public/zzz/ como WebP.
Também gera src/games/zzz/data/assets.json (cores, W-Engine de assinatura, IDs do jogo) e growth.json (stats por nível).

Fonte: os dados públicos do Enka.Network (github.com/EnkaNetwork/API-docs, pasta store/zzz) e as
imagens servidas em enka.network/ui/zzz/. As imagens são da HoYoverse.

Uso: python3 scripts/fetch-zzz-images.py [--force] [--pfps-only]   (precisa de Pillow com suporte a WebP)
Sem --force, imagens que já existem não são baixadas de novo.
--pfps-only baixa só as fotos de perfil (pfps.json) e atualiza só a lista "pfps" em assets.json.
"""

import io
import json
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

STORE = "https://raw.githubusercontent.com/EnkaNetwork/API-docs/master/store/zzz/"
UI = "https://enka.network"
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "zzz"
DATA = ROOT / "src" / "games" / "zzz" / "data"
UA = {"User-Agent": "otimizador-zzz-assets/1.0"}


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def get_json(name: str):
    return json.loads(get(STORE + name))


FORCE = "--force" in sys.argv
AGENT_BOX = (1000, 1500)


def save(url: str, dest: Path, box: tuple[int, int], quality: int) -> int:
    if dest.exists() and not FORCE:
        return dest.stat().st_size
    img = Image.open(io.BytesIO(get(url))).convert("RGBA")
    img.thumbnail(box, Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "WEBP", quality=quality, method=6)
    return dest.stat().st_size


# Stats do núcleo (CoreEnhancementProps): id do Enka -> (chave nossa, divisor)
CORE_PROPS = {
    "11101": ("hp", 1),
    "11102": ("hp_", 10000),
    "12101": ("atk", 1),
    "12102": ("atk_", 10000),
    "13101": ("def", 1),
    "12201": ("impact", 1),
    "20101": ("crit_", 10000),
    "21101": ("crit_dmg_", 10000),
    "23101": ("pen_", 10000),
    "30501": ("enerRegen", 100),
    "31201": ("anomProf", 1),
    "31401": ("anomMas", 1),
}


def growth_of(av: dict) -> dict:
    """Base, crescimento por nível, bônus de ascensão e núcleo (A-F) de HP/ATK/DEF, no formato do Enka."""
    out = {}
    for key, pid in (("hp", "11101"), ("atk", "12101"), ("def", "13101")):
        out[key] = {
            "base": av["BaseProps"].get(pid, 0),
            "growth": av["GrowthProps"].get(pid, 0) / 10000,
            "promotion": [p.get(pid, 0) for p in av["PromotionProps"]],
        }
    core = []
    for c in av["CoreEnhancementProps"]:
        row = {}
        for pid, v in c.items():
            if pid in CORE_PROPS and v:
                k, div = CORE_PROPS[pid]
                row[k] = round(v / div, 6)
            elif v:
                raise SystemExit(f"stat de núcleo desconhecido {pid} em {av['Name']}")
        core.append(row)
    out["core"] = core
    return out


def norm(s: str) -> str:
    return "".join(ch for ch in s.lower() if ch.isalnum())


def pfp_jobs() -> tuple[list[tuple[str, Path, tuple[int, int], int]], list[str]]:
    """Fotos de perfil do Inter-Knot (ProfileDetail.ProfileId da API): id do jogo -> public/zzz/pfps/<id>.webp."""
    pfps = get_json("pfps.json")
    jobs = []
    ids = []
    for pid, entry in pfps.items():
        icon = entry.get("Icon") if isinstance(entry, dict) else None
        if not icon:
            continue
        jobs.append((UI + icon, OUT / "pfps" / f"{pid}.webp", (96, 96), 85))
        ids.append(str(pid))
    return jobs, sorted(ids, key=int)


def save_pfps(jobs) -> tuple[list[str], int]:
    """Baixa as fotos de perfil; a tabela do Enka lista algumas que o servidor não tem (404): ficam de fora."""
    def one(job):
        try:
            return job[1].stem, save(*job)
        except urllib.error.HTTPError as e:
            return job[1].stem, -e.code

    with ThreadPoolExecutor(max_workers=8) as pool:
        done = list(pool.map(one, jobs))
    ok = sorted((pid for pid, size in done if size >= 0), key=int)
    lost = [f"{pid} ({-size})" for pid, size in done if size < 0]
    if lost:
        print("fotos de perfil indisponíveis:", ", ".join(lost))
    return ok, sum(size for _, size in done if size >= 0)


def pfps_only() -> int:
    jobs, _ = pfp_jobs()
    ids, total = save_pfps(jobs)
    meta = json.loads((DATA / "assets.json").read_text())
    meta["pfps"] = ids
    (DATA / "assets.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(ids)} fotos de perfil, {total / 1024:.0f} KB")
    return 0


def main() -> int:
    if "--pfps-only" in sys.argv:
        return pfps_only()
    avatars = get_json("avatars.json")
    weapons = get_json("weapons.json")
    suits = get_json("equipments.json")["Suits"]
    en = get_json("locs.json")["en"]

    agents = json.loads((DATA / "agents.json").read_text())
    wengines = json.loads((DATA / "wengines.json").read_text())
    set_names = json.loads((DATA / "discSetNames.json").read_text())

    weapon_by_name = {norm(en.get(w["ItemName"], "")): w for w in weapons.values()}
    wengine_key_by_id = {}
    for w in wengines:
        for wid, src in weapons.items():
            if norm(en.get(src["ItemName"], "")) == norm(w["name"]):
                wengine_key_by_id[str(wid)] = w["key"]
    suit_by_name = {norm(en.get(s["Name"], "")): s for s in suits.values()}

    jobs: list[tuple[str, Path, tuple[int, int], int]] = []
    meta: dict = {"agents": {}, "wengines": [], "discs": [], "wengineIds": {}, "suitIds": {}}
    growth: dict = {}
    missing: list[str] = []

    for a in agents:
        av = avatars.get(a["id"])
        if not av:
            missing.append(f"agente {a['key']}")
            continue
        # o retrato só aparece grande (ficha, cartão do Avaliar, painel do otimizador): 1000x1500 para ficar nítido em tela 2x
        jobs.append((UI + av["Image"], OUT / "agents" / f"{a['key']}.webp", AGENT_BOX, 80))
        jobs.append((UI + av["CircleIcon"], OUT / "icons" / f"{a['key']}.webp", (128, 128), 85))
        growth[a["key"]] = growth_of(av)
        colors = av.get("Colors") or {}
        meta["agents"][a["key"]] = {
            "accent": colors.get("Accent"),
            "accent2": colors.get("AccentExtra"),
            "signature": wengine_key_by_id.get(str(av.get("WeaponId"))),
        }

    for w in wengines:
        src = weapon_by_name.get(norm(w["name"]))
        if not src:
            missing.append(f"w-engine {w['key']}")
            continue
        jobs.append((UI + src["ImagePath"], OUT / "wengines" / f"{w['key']}.webp", (160, 160), 85))
        meta["wengines"].append(w["key"])

    for key, name in set_names.items():
        src = suit_by_name.get(norm(name))
        if not src:
            missing.append(f"set {key}")
            continue
        jobs.append((UI + src["Icon"], OUT / "discs" / f"{key}.webp", (112, 112), 85))
        meta["discs"].append(key)
        for sid, suit in suits.items():
            if suit is src:
                meta["suitIds"][str(sid)] = key

    pjobs, _ = pfp_jobs()
    meta["pfps"], _ = save_pfps(pjobs)

    total = 0
    with ThreadPoolExecutor(max_workers=8) as pool:
        for size in pool.map(lambda j: save(*j), jobs):
            total += size

    meta["wengineIds"] = dict(sorted(wengine_key_by_id.items()))
    meta["suitIds"] = dict(sorted(meta["suitIds"].items()))
    meta["agents"] = dict(sorted(meta["agents"].items()))
    meta["wengines"].sort()
    meta["discs"].sort()
    (DATA / "growth.json").write_text(json.dumps(dict(sorted(growth.items())), separators=(",", ":")) + "\n")
    (DATA / "assets.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(jobs)} imagens, {total / 1024 / 1024:.1f} MB")
    if missing:
        print("sem imagem:", ", ".join(missing))
    return 0


if __name__ == "__main__":
    sys.exit(main())
