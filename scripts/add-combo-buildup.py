#!/usr/bin/env python3
"""Acrescenta `buildup` (acúmulo de anomalia do golpe, a soma de AttributeInfliction das partes) a cada linha de combo de
src/games/zzz/data/kits.json, sem precisar de um clone inteiro do Zenless Optimizer.

Uso: python3 scripts/add-combo-buildup.py caminho/para/libs/zzz/stats/src/allStat_gen.json
(o mesmo cálculo está em scripts/extract-zzz-kits.py, em skills_of, para quando o kits.json for regenerado por completo)."""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
KITS = ROOT / "src" / "games" / "zzz" / "data" / "kits.json"


def main():
    all_stat = json.loads(Path(sys.argv[1]).read_text())["char"]
    kits = json.loads(KITS.read_text())
    n = 0
    for key, entry in kits["agents"].items():
        skills = all_stat.get(key, {}).get("skillParams", {})
        for row in entry.get("combo", []):
            hits = skills.get(row.get("group"), {}).get(row["skill"])
            if hits is None:
                hits = next((v[row["skill"]] for v in skills.values() if row["skill"] in v), [])
            row["buildup"] = round(sum(h.get("AttributeInfliction", 0) for h in hits if isinstance(h, dict)), 2)
            n += 1
    KITS.write_text(json.dumps(kits, separators=(",", ":"), ensure_ascii=False) + "\n")
    print(f"{n} linhas de combo com buildup")


main()
