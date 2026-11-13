#!/usr/bin/env python3
"""Converte as abas "Build" do Prydwen (scripts/data/prydwen-builds-raw.txt) em src/games/zzz/data/prydwenBuilds.json.

O texto bruto vem de https://www.prydwen.gg/zenless/characters/<agente> (aba Build, lida em 12/11/2026): "Best W-Engines" e
"Best Disk Drives Sets" com a performance relativa (%), "Best Disk Drives Stats" (mains dos discos 4/5/6 e prioridade de
substats) e "Best Endgame Stats (Level 60)" (as metas de stat). Cada linha do arquivo é `slug ## {json}`.

Uso: python scripts/extract-prydwen-builds.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "scripts/data/prydwen-builds-raw.txt"
OUT = ROOT / "src/games/zzz/data/prydwenBuilds.json"
SET_NAMES = json.loads((ROOT / "src/games/zzz/data/discSetNames.json").read_text(encoding="utf8"))
WENGINES = {w["name"]: w["key"] for w in json.loads((ROOT / "src/games/zzz/data/wengines.json").read_text(encoding="utf8"))}
AGENTS = {a["key"]: a for a in json.loads((ROOT / "src/games/zzz/data/agents.json").read_text(encoding="utf8"))}

# slug do Prydwen -> chave do agente no projeto
SLUG = {
    "anby-demara": "Anby", "anby-demara-soldier-0": "Soldier0Anby", "astra-yao": "AstraYao", "billy-kid": "Billy",
    "billy-starlight": "StarlightBilly", "grace-howard": "Grace", "jane-doe": "Jane", "ju-fufu": "JuFufu",
    "nangong-yu": "NangongYu", "nicole-demara": "Nicole", "orphie-and-magus": "OrphieMagus", "pan-yinhu": "PanYinhu",
    "soldier-11": "Soldier11", "ukinami-yuzuha": "Yuzuha", "ye-shunguang": "YeShunguang", "zhu-yuan": "ZhuYuan",
}


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())


SET_BY_NORM = {norm(v): k for k, v in SET_NAMES.items()}
WENGINE_BY_NORM = {norm(k): v for k, v in WENGINES.items()}

# nomes de stat do Prydwen -> chave (main ou substat)
MAIN = {
    "crit rate": "crit_", "crit dmg": "crit_dmg_", "atk": "atk_", "hp": "hp_", "def": "def_",
    "anomaly proficiency": "anomProf", "anomaly profiency": "anomProf", "anomaly mastery": "anomMas_",
    "impact": "impact_", "energy regen": "enerRegen_", "pen ratio": "pen_",
}
SUB = {
    "crit rate": "crit_", "crit dmg": "crit_dmg_", "atk%": "atk_", "hp%": "hp_", "def%": "def_",
    "atk": "atk", "flat atk": "atk", "hp": "hp", "flat hp": "hp", "def": "def", "flat def": "def",
    "pen": "pen", "flat pen": "pen", "anomaly proficiency": "anomProf", "anomaly profiency": "anomProf",
}
ATTR = {"physical", "fire", "ice", "electric", "ether", "wind"}


def clean(tok):
    tok = re.sub(r"\([^)]*\)", "", tok)  # (until 100%) etc.
    return re.sub(r"\s+", " ", tok).strip()


def main_key(tok):
    t = clean(tok).lower()
    m = re.match(r"(\w+) dmg\s*%", t)
    if m and m.group(1) in ATTR:
        return m.group(1) + "_dmg_"
    if t in ("crit dmg%", "crit dmg"):
        return "crit_dmg_"
    t = t.replace("%", "").strip()
    return MAIN.get(t)


def sub_key(tok):
    t = clean(tok).lower()
    t = t.replace("crit rate%", "crit rate").replace("crit dmg%", "crit dmg")
    return SUB.get(t)


def tiers(text, conv):
    """'A > B = C >= D' -> [[A], [B, C], [D]] (chaves já convertidas; desconhecidas saem)."""
    out = []
    for part in re.split(r">=|>>>|>", text):
        keys = []
        for tok in re.split(r"=|/", part):
            k = conv(tok)
            if k and k not in keys:
                keys.append(k)
        if keys:
            out.append(keys)
    return out


def parse_builds(st):
    """Um ou mais blocos 'Disk 4 .. Disk 5 .. Disk 6 .. Substats: ..' antes de BEST ENDGAME STATS."""
    head = st.split("BEST ENDGAME STATS")[0]
    parts = [p.strip() for p in head.split("¦")]
    builds, cur, label = [], None, None
    i = 0
    while i < len(parts):
        p = parts[i]
        m = re.fullmatch(r"Disk ([456])", p)
        if m and i + 1 < len(parts):
            if cur is None or m.group(1) in cur["mains"]:
                cur = {"label": label, "mains": {}, "subs": []}
                builds.append(cur)
            cur["mains"][m.group(1)] = tiers(parts[i + 1], main_key)
            i += 2
            continue
        if p.startswith("Substats:") and cur is not None:
            cur["subs"] = tiers(p[len("Substats:"):], sub_key)
            i += 1
            continue
        if p and not p.startswith("BEST DISK") and cur is None:
            label = p
        elif p and cur is not None and not p.startswith("Substats:") and not re.fullmatch(r"Disk [456]", p):
            label = p
            cur = None
        i += 1
    return builds


STAT = [  # (regex do nome, chave, unidade)
    (r"sheer force", "sheerForce", "num"), (r"atk", "atk", "num"), (r"hp", "hp", "num"), (r"def", "def", "num"),
    (r"impact", "impact", "num"), (r"anomaly proficiency|ap", "anomProf", "num"), (r"anomaly mastery|am", "anomMas", "num"),
    (r"crit rate", "crit_", "pct"), (r"crit dmg", "crit_dmg_", "pct"), (r"pen ratio", "pen_", "pct"),
    (r"energy regen", "enerRegen", "num"),
]


def num(s):
    s = s.strip()
    if re.fullmatch(r"\d{1,3}(,\d{3})+", s):
        return float(s.replace(",", ""))
    return float(s.replace(",", "."))


def parse_targets(st):
    body = st.split("BEST ENDGAME STATS (LEVEL 60)")[-1]
    out = []
    for line in [x.strip() for x in body.split("¦") if x.strip()]:
        m = re.match(r"^([A-Za-z ]+?)\s*:\s*(.*)$", line)
        if not m:
            continue
        name, rest = m.group(1).strip().lower(), m.group(2)
        hit = next(((k, u) for rx, k, u in STAT if re.fullmatch(rx, name)), None)
        if not hit:
            continue
        key, unit = hit
        nums = re.findall(r"\d[\d.,]*\d|\d", rest.split("(")[0])
        if not nums:
            continue
        vals = [num(n) for n in nums[:2]]
        pct = "%" in rest.split("(")[0]
        if unit == "pct" and not pct:
            pct = True
        if unit == "num" and pct and key == "enerRegen":
            continue  # "Energy Regen: 80%+" é ambíguo (soma ao 120% base?)
        if key in ("sheerForce", "enerRegen"):
            continue  # o painel de stats não traz Sheer Force; Regen. só como número absoluto, ainda não pontuado
        if unit == "pct":
            vals = [v / 100 for v in vals]
        lo, hi = min(vals), max(vals)
        low = line.lower()
        out.append({
            "stat": key, "min": lo, "max": hi if len(vals) > 1 else None,
            "optional": "optional" in low,
            "cap": any(w in low for w in ("not more", "overcap", "max.")),
            "text": line,
        })
    return out


# agentes com alternativas ("escolha 1"): as chaves de cada alternativa; as demais metas valem sempre
ALTERNATIVES = {
    "Caesar": [["anomProf", "anomMas"], ["crit_", "crit_dmg_"]],
    "Pulchra": [["anomProf", "anomMas"], ["crit_", "crit_dmg_"]],
    "AstraYao": [["crit_", "crit_dmg_"], ["anomProf"]],
}


def main():
    agents = {}
    for line in RAW.read_text(encoding="utf8").splitlines():
        if not line.strip():
            continue
        slug, js = line.split(" ## ", 1)
        key = SLUG.get(slug, next((k for k in AGENTS if norm(k) == norm(slug)), None))
        if key is None or key not in AGENTS:
            raise SystemExit(f"agente desconhecido: {slug}")
        d = json.loads(js)
        engines = []
        for e in d["E"]:
            name, refine, perf = e.split("|")
            engines.append({"name": name, "key": WENGINE_BY_NORM.get(norm(name)), "refine": int(refine[1:]), "perf": float(perf)})
        sets = []
        for s in d["S"]:
            name, pcs, perf = s.split("|")
            sets.append({"name": name, "key": SET_BY_NORM.get(norm(name)), "pcs": int(pcs), "perf": float(perf)})
        two = []
        for t in d["two"]:
            k = SET_BY_NORM.get(norm(t))
            if k and k not in [x["key"] for x in two]:
                two.append({"name": t, "key": k})
        builds = parse_builds(d["st"])
        targets = parse_targets(d["st"])
        agents[key] = {"slug": slug, "engines": engines, "sets": sets, "twoPc": two, "builds": builds, "targets": targets}
        if key in ALTERNATIVES:
            agents[key]["alternatives"] = ALTERNATIVES[key]
    missing = [k for k in AGENTS if k not in agents]
    unmapped_engines = sorted({e["name"] for a in agents.values() for e in a["engines"] if e["key"] is None})
    unmapped_sets = sorted({s["name"] for a in agents.values() for s in a["sets"] if s["key"] is None})
    out = {"meta": {"source": "https://www.prydwen.gg/zenless/characters/<agente> (aba Build)", "date": "2026-11-12"}, "agents": agents}
    OUT.write_text(json.dumps(out, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf8")
    print(f"{len(agents)} agentes; sem Prydwen: {missing}")
    print("W-Engines sem chave:", unmapped_engines)
    print("sets sem chave:", unmapped_sets)


if __name__ == "__main__":
    main()
