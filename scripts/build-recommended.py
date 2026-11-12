#!/usr/bin/env python3
"""Gera src/games/zzz/data/recommended.json: build recomendada pelos guias para cada agente.

Os dados abaixo foram copiados das páginas de build de cada agente no GenshinBuilds
(https://genshin-builds.com/en/zenless/characters/<agente>) em novembro de 2026, e os do Severian de Icy Veins,
U7BUY e TopUpLive (o GenshinBuilds não tem página dele). O script converte os nomes para as chaves do otimizador e
valida sets e main stats por slot; erros evidentes da fonte estão corrigidos e comentados.
"""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src/games/zzz/data/recommended.json"
SET_NAMES = json.loads((ROOT / "src/games/zzz/data/discSetNames.json").read_text())
SET_BY_NAME = {v.lower(): k for k, v in SET_NAMES.items()}

SLOT_MAINS = {
    "4": {"hp_", "atk_", "def_", "crit_", "crit_dmg_", "anomProf"},
    "5": {"hp_", "atk_", "def_", "pen_", "physical_dmg_", "fire_dmg_", "ice_dmg_", "electric_dmg_", "ether_dmg_", "wind_dmg_"},
    "6": {"hp_", "atk_", "def_", "anomMas_", "impact_", "enerRegen_"},
}
MAIN = {
    "atk": "atk_", "hp": "hp_", "def": "def_", "crit rate": "crit_", "crit dmg": "crit_dmg_", "ap": "anomProf",
    "am": "anomMas_", "impact": "impact_", "er": "enerRegen_", "pen ratio": "pen_",
    "physical": "physical_dmg_", "fire": "fire_dmg_", "ice": "ice_dmg_", "electric": "electric_dmg_",
    "ether": "ether_dmg_", "wind": "wind_dmg_",
}
SUB = {"crit rate": "crit_", "crit dmg": "crit_dmg_", "atk%": "atk_", "atk": "atk", "pen": "pen", "ap": "anomProf", "hp%": "hp_", "hp": "hp", "def%": "def_", "def": "def"}

GB = "https://genshin-builds.com/en/zenless/characters/"

# agente: (slug, [(4p, 2p)...], d4, d5, d6, subs, nota)
DATA = {
    "Alice": ("alice", [("Fanged Metal", "Phaethon's Melody")], "ap", "physical|pen ratio", "am", "ap|atk%|pen", None),
    "Anby": ("anby", [("Shockstar Disco", "Swing Jazz")], "crit rate|crit dmg", "electric", "impact", "crit dmg|crit rate|atk%|atk", None),
    # Fonte lista ATK no disco 4 e crítico no 6 (impossível no jogo): invertido.
    "Anton": ("anton", [("Dawn's Bloom", "Swing Jazz")], "crit rate|crit dmg", "electric|pen ratio", "atk", "crit rate|crit dmg|atk%|pen", None),
    "Aria": ("aria", [("Shining Aria", "Phaethon's Melody")], "ap", "ether", "am", "ap|atk%|pen", None),
    "AstraYao": ("astra_yao", [("Astral Voice", "Swing Jazz")], "atk", "atk", "er|atk", "atk%|crit rate|crit dmg", None),
    "Banyue": ("banyue", [("Yunkui Tales", "Branch & Blade Song")], "crit dmg|crit rate", "fire", "hp", "crit rate|crit dmg|hp%|atk%", None),
    "Ben": ("ben", [("Swing Jazz", "Soul Rock")], "def", "def", "er|impact", "def%|crit rate|crit dmg", None),
    "Billy": ("billy", [("Dawn's Bloom", "Puffer Electro")], "crit rate|crit dmg", "physical", "atk", "crit dmg|crit rate|atk%", None),
    "Burnice": ("burnice", [("Chaos Jazz", "Inferno Metal")], "ap", "fire|pen ratio", "am", "ap|atk%|pen", None),
    "Caesar": ("caesar", [("Proto Punk", "Shockstar Disco")], "crit rate", "physical|pen ratio", "impact", "crit rate|crit dmg|atk%|pen", None),
    "Cissia": ("cissia", [("Dawn's Bloom", "Swing Jazz")], "crit rate|crit dmg", "atk|electric", "er", "crit rate|atk%|atk|crit dmg", None),
    # Fonte lista Taxa Crít. no disco 6 (impossível no jogo): trocado por DEF%, que é o que ela escala.
    "Claret": ("claret", [("Thorned Rose", "Woodpecker Electro")], "def", "electric|pen ratio", "def", "crit rate|def%", None),
    "Corin": ("corin", [("Fanged Metal", "Woodpecker Electro")], "crit rate|crit dmg", "physical", "atk", "crit dmg|crit rate|atk%", None),
    # Fonte sem main no disco 5: usado o comum para atordoadores Físicos.
    "Dialyn": ("dialyn", [("King of the Summit", "Woodpecker Electro")], "crit rate", "physical|atk", "impact|er", "crit rate|crit dmg|atk%", None),
    "Ellen": ("ellen", [("Polar Metal", "Woodpecker Electro")], "crit rate|crit dmg", "ice", "atk", "crit dmg|crit rate|atk%", None),
    "Evelyn": ("evelyn", [("Woodpecker Electro", "Inferno Metal")], "crit rate|crit dmg", "fire", "atk", "crit rate|crit dmg|atk%|pen", None),
    "Grace": ("grace", [("Freedom Blues", "Swing Jazz")], "ap", "electric|pen ratio", "am", "ap|atk%|pen", None),
    "Harumasa": ("harumasa", [("Shadow Harmony", "Branch & Blade Song")], "crit rate|crit dmg", "electric", "atk", "crit dmg|crit rate|atk%|pen", None),
    "Hugo": ("hugo", [("Puffer Electro", "Woodpecker Electro")], "crit rate|crit dmg", "ice", "atk", "crit rate|crit dmg|atk%", None),
    "JuFufu": ("ju_fufu", [("King of the Summit", "Woodpecker Electro")], "crit rate|atk", "atk", "impact", "atk%|crit rate", None),
    # Fonte sem main no disco 5: usado o comum para atordoadores de Fogo.
    "Koleda": ("koleda", [("King of the Summit", "Shockstar Disco")], "crit rate", "fire|atk", "impact", "crit dmg|crit rate", None),
    "Lighter": ("lighter", [("King of the Summit", "Swing Jazz")], "crit rate|crit dmg", "fire|atk", "impact", "crit dmg|crit rate|atk%", None),
    "Lucia": ("lucia", [("Moonlight Lullaby", "Yunkui Tales")], "hp", "hp", "hp|er", "hp%|hp|crit rate", None),
    "Lucy": ("lucy", [("Astral Voice", "Swing Jazz")], "crit rate|crit dmg|atk", "atk", "atk|er", "crit dmg|crit rate|atk%", None),
    "Lycaon": ("lycaon", [("Shockstar Disco", "Swing Jazz")], "crit rate|crit dmg", "ice", "impact", "crit dmg|crit rate", None),
    "Manato": ("manato", [("Yunkui Tales", "Branch & Blade Song")], "crit rate|crit dmg", "fire", "hp", "crit rate|crit dmg|hp%|atk%", None),
    "NangongYu": ("nangong_yu", [("Phaethon's Melody", "Freedom Blues")], "ap", "ether|pen ratio", "am", "ap|atk%|atk|pen", None),
    "Nekomata": ("nekomata", [("Puffer Electro", "Woodpecker Electro")], "crit rate", "physical|pen ratio", "atk", "crit dmg|crit rate|atk%|pen", None),
    "Nicole": ("nicole", [("Swing Jazz", "Chaotic Metal")], "ap", "ether", "er", "ap", None),
    "Norma": ("norma", [("King of the Summit", "Woodpecker Electro")], "crit rate", "fire|atk", "impact|er", "crit rate|crit dmg|atk%", None),
    "OrphieMagus": ("orphie_magus", [("Shadow Harmony", "Swing Jazz")], "atk|crit rate", "atk", "er", "crit rate|crit dmg|atk%", None),
    "PanYinhu": ("pan_yinhu", [("Astral Voice", "Swing Jazz")], "atk", "atk", "er|atk", "atk%|crit rate|crit dmg", None),
    "Piper": ("piper", [("Freedom Blues", "Swing Jazz")], "ap", "physical|pen ratio", "am", "ap|atk%|pen", None),
    # Fonte inverte os discos 4 e 6 (Maestria só sai no 6 e Proficiência no 4): corrigido.
    "Promeia": ("promeia", [("Notes From the Chained", "Phaethon's Melody")], "ap", "ice", "am", "ap", None),
    "Pulchra": ("pulchra", [("King of the Summit", "Shockstar Disco")], "crit rate", "physical", "impact", "crit dmg|crit rate|atk%", None),
    "Pyrois": ("pyrois", [("The Sky Ablaze", "Woodpecker Electro")], "crit rate|crit dmg", "ether|atk", "atk", "crit rate|crit dmg|atk%|atk", None),
    "Qingyi": ("qingyi", [("Shockstar Disco", "Swing Jazz")], "crit rate|crit dmg", "electric|pen ratio", "impact", "crit rate|crit dmg|atk%|pen", None),
    "Rina": ("rina", [("Moonlight Lullaby", "Puffer Electro")], "ap", "pen ratio", "am|er", "ap|pen|atk%", None),
    "Roxy": ("roxy", [("Swing Jazz", "Woodpecker Electro")], "crit rate", "pen ratio|wind|atk", "er", "crit rate|crit dmg|atk%", None),
    "Seed": ("seed", [("Dawn's Bloom", "Woodpecker Electro")], "crit rate", "electric", "atk", "crit rate|crit dmg|atk%", None),
    "Seth": ("seth", [("Proto Punk", "Hormone Punk")], "atk", "atk", "er", "atk%|ap", None),
    "Severian": (None, [("Dawn's Bloom", "Woodpecker Electro")], "crit rate|crit dmg", "wind|pen ratio|atk", "atk", "crit rate|crit dmg|atk%|pen", None),
    "Sigrid": ("sigrid", [("Dawn's Bloom", "Branch & Blade Song")], "crit dmg", "ice", "atk", "crit dmg|crit rate|atk%", None),
    "Soldier0Anby": ("soldier_0_anby", [("Shadow Harmony", "Woodpecker Electro")], "crit rate", "electric", "atk", "crit dmg|crit rate|atk%|pen", None),
    "Soldier11": ("soldier_11", [("Dawn's Bloom", "Woodpecker Electro")], "crit rate|crit dmg", "fire", "atk", "crit dmg|crit rate|atk%", None),
    "Soukaku": ("soukaku", [("Moonlight Lullaby", "Hormone Punk")], "atk", "atk", "atk|er", "atk%|crit rate|crit dmg", None),
    "StarlightBilly": ("starlight_billy", [("Yunkui Tales", "Woodpecker Electro")], "crit rate|crit dmg", "physical|hp", "hp", "crit rate|crit dmg|hp%", None),
    "Sunna": ("sunna", [("Moonlight Lullaby", "Astral Voice")], "atk", "atk", "er|atk", "atk%|crit rate|crit dmg", None),
    "Trigger": ("trigger", [("Shadow Harmony", "Woodpecker Electro")], "crit rate", "electric", "impact", "crit rate|crit dmg|atk%", None),
    "Vivian": ("vivian", [("Phaethon's Melody", "Chaos Jazz")], "ap", "ether|pen ratio", "am", "ap|atk%|pen", None),
    "Yanagi": ("yanagi", [("Thunder Metal", "Chaos Jazz")], "ap", "electric|pen ratio", "atk|am", "ap|atk%|pen", None),
    "Yidhari": ("yidhari", [("Yunkui Tales", "Woodpecker Electro")], "crit rate|crit dmg", "ice|hp", "hp", "crit rate|crit dmg|hp%|atk%", None),
    "Yixuan": ("yixuan", [("Yunkui Tales", "Woodpecker Electro")], "crit rate|crit dmg", "ether", "hp", "crit rate|crit dmg|hp%|atk%", None),
    # Fonte sem prioridade de substats.
    "Yuzuha": ("yuzuha", [("Moonlight Lullaby", "Phaethon's Melody")], "atk", "atk", "am", "atk%|ap", None),
    "Zhao": ("zhao", [("Bunny in Wonderland", "Yunkui Tales")], "hp|crit dmg", "hp", "hp|er", "hp%|hp|crit dmg", None),
    "ZhuYuan": ("zhu_yuan", [("Dawn's Bloom", "Woodpecker Electro")], "crit rate|crit dmg", "ether", "atk", "crit dmg|crit rate|atk%|pen", None),
}

SEVERIAN_SOURCES = [
    {"label": "Icy Veins: Severian", "url": "https://www.icy-veins.com/zenless-zone-zero/severian-guide-best-builds"},
    {"label": "U7BUY: Severian", "url": "https://www.u7buy.com/blog/zenless-zone-zero-severian-build/"},
    {"label": "TopUpLive: Severian", "url": "https://www.topuplive.com/news/zzz-severian-build-guide.html"},
]


def set_key(name):
    k = SET_BY_NAME.get(name.lower())
    if not k:
        raise SystemExit(f"set desconhecido: {name}")
    return k


def mains(slot, spec):
    out = []
    for token in spec.split("|"):
        key = MAIN[token.strip()]
        if key not in SLOT_MAINS[slot]:
            raise SystemExit(f"main {key} não existe no disco {slot}")
        if key not in out:
            out.append(key)
    return out


def main():
    agents = json.loads((ROOT / "src/games/zzz/data/agents.json").read_text())
    names = {a["key"]: a["name"] for a in agents}
    out = {}
    for key, (slug, builds, d4, d5, d6, subs, note) in DATA.items():
        if key not in names:
            raise SystemExit(f"agente desconhecido: {key}")
        four, two = [], []
        for f, t in builds:
            if set_key(f) not in four:
                four.append(set_key(f))
            if set_key(t) not in two:
                two.append(set_key(t))
        entry = {
            "four": four,
            "two": two,
            "mains": {"4": mains("4", d4), "5": mains("5", d5), "6": mains("6", d6)},
            "subs": [SUB[s.strip()] for s in subs.split("|")],
            "sources": SEVERIAN_SOURCES if slug is None else [{"label": f"GenshinBuilds: {names[key]}", "url": GB + slug}],
        }
        if note:
            entry["note"] = note
        out[key] = entry
    OUT.write_text(json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(out)} agentes")


if __name__ == "__main__":
    main()
