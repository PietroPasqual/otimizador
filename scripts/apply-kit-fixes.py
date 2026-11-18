#!/usr/bin/env python3
"""Correções de kits conferidas no Prydwen (https://www.prydwen.gg/zenless/w-engines, lido em 12/11/2026).

Rode depois de `extract-zzz-kits.py`: o extrator reproduz o texto do Zenless Optimizer (ZO, commit c080b5d) e estes
ajustes sobrescrevem só o que o Prydwen mostra diferente ou que o extrator não conseguiu converter. É idempotente.
Uso: python scripts/apply-kit-fixes.py
"""
import json
from pathlib import Path

KITS = Path(__file__).resolve().parent.parent / "src/games/zzz/data/kits.json"
PHASE = lambda arr: {"sub": {"v": "phase"}, "arr": [-1.0, *arr]}


def fix_steel_cushion(w):
    # Prydwen: "Increases Physical DMG by 20/25/30/35/40%" (o ZO tinha 25-50%); o 25/31.5/38/44/50% é só de ataque por trás.
    for b in w["SteelCushion"]["buffs"]:
        if b["name"] == "passive_physical_dmg_":
            b["value"] = {"specEq": PHASE([0.20, 0.25, 0.30, 0.35, 0.40])}


def fix_roaring_furnace(w):
    # Prydwen: Chain/Ult de dano de Fogo dá +10/11.5/13/14.5/16% de Dano a todo o time, até 2 stacks. O extrator
    # deixou o valor como texto ("RoaringFurnace"), então o buff nunca entrava na conta.
    for b in w["RoaringFurnace"]["buffs"]:
        if b["name"] == "team_chainOrUlt_fire_dmg_":
            b["value"] = {"specEq": {"op": "prod", "args": [{"condref": "chainOrUlt"}, PHASE([0.10, 0.115, 0.13, 0.145, 0.16])]}}


def fix_faction_clause(agents):
    # Prydwen: Severian ("Suporte ou Atordoador, ou mesma facção") e Dialyn ("Ataque ou Ruptura, ou mesma facção").
    # O ZO só contava as especialidades. teamCount inclui o próprio agente, então a facção precisa de 2 ou mais.
    for key, faction in (("Severian", "CriminalInvestigationSpecialResponseTeam"), ("Dialyn", "KrampusComplianceAuthority")):
        def walk(o):
            if isinstance(o, dict):
                if o.get("op") == "max" and faction in json.dumps(o):
                    return  # já corrigido
                args = o.get("args")
                if o.get("op") == "sum" and isinstance(args, list) and len(args) == 2 and all(isinstance(a, dict) and set(a) == {"teamCount"} and set(a["teamCount"]) == {"specialty"} for a in args):
                    spec = {a["teamCount"]["specialty"] for a in args}
                    if spec in ({"support", "stun"}, {"attack", "rupture"}):
                        inner = {"op": "sum", "args": args}
                        o.clear()
                        o.update({"op": "max", "args": [inner, {"op": "sum", "args": [{"teamCount": {"faction": faction}}, -1.0]}]})
                        return
                for v in list(o.values()):
                    walk(v)
            elif isinstance(o, list):
                for v in o:
                    walk(v)
        for b in agents[key]["buffs"]:
            walk(b["value"])


def fix_roxy_core(agents):
    # Núcleo da Roxy (nanoka 3.3): "a cada 0,01 de Regen acima de 1,2: +5 de ATK e +0,4 de Impacto". O extrator pôs o passo (0,01)
    # como multiplicador em vez de dividir por ele (como nas outras fichas, ex. Orphie "a cada 0,1" = 10), e o bônus saía 10 mil vezes menor.
    def walk(o):
        if isinstance(o, dict):
            args = o.get("args")
            if o.get("op") == "prod" and isinstance(args, list) and 0.01 in args:
                args[args.index(0.01)] = 100.0
            for v in o.values():
                walk(v)
        elif isinstance(o, list):
            for v in o:
                walk(v)
    for b in agents["Roxy"]["buffs"]:
        if b["name"] in ("core_atk", "core_impact"):
            walk(b["value"])


def fix_caesar_defensive_assist(agents):
    # Habilidade Adicional da Caesar (Mobalytics e Prydwen, confirmado em 14/11/2026): vale com outro agente dos Sons of Calydon OU
    # com qualquer colega que execute Defensive Assist (56 agentes; 6 têm Evasive Assist, ver EVASIVE_ASSIST em kit/index.ts). O ZO deixava
    # isso numa condição manual (`can_defensive_assist`), que ficava desligada. Troca por "há pelo menos um colega com Defensive Assist"
    # (teamCount inclui a própria Caesar, então 2 ou mais; sem time, teamCount já conta como cumprido).
    has_mate = {"cmp": "GE", "a": {"teamCount": {"assist": "defensive"}}, "b": 2.0, "then": 1.0, "else": 0.0}
    old = {"if": "can_defensive_assist", "then": 1.0, "else": 0.0}

    def walk(o):
        if isinstance(o, dict):
            for k, v in list(o.items()):
                if v == old:
                    o[k] = has_mate
                else:
                    walk(v)
        elif isinstance(o, list):
            for i, v in enumerate(o):
                if v == old:
                    o[i] = has_mate
                else:
                    walk(v)

    walk(agents["Caesar"]["buffs"])


def fix_lucia_sheer(agents):
    # EX Special (Darkbreaker): Sheer Force do time +3,7% do HP inicial da Lucia + 12 (nível 12), até 900 (aos 24.000 de HP).
    # O extrator deixou esse buff de fora de kits.json (estava em src/games/zzz/kits.ts).
    buffs = agents["Lucia"]["buffs"]
    if any(b.get("name") == "exSpecial_sheerForce" for b in buffs):
        return
    buffs.append(
        {
            "scope": "teamBuff",
            "path": ["combat", "sheerForce"],
            "value": {
                "if": "darkbreaker",
                "then": {
                    "op": "min",
                    "args": [
                        900.0,
                        {"op": "sum", "args": [12.0, {"op": "prod", "args": [{"stat": "initial.hp"}, 0.037]}]},
                    ],
                },
                "else": 0.0,
            },
            "name": "exSpecial_sheerForce",
            "perHit": False,
        }
    )


def main():
    d = json.loads(KITS.read_text(encoding="utf8"))
    fix_steel_cushion(d["wengines"])
    fix_roaring_furnace(d["wengines"])
    fix_faction_clause(d["agents"])
    fix_roxy_core(d["agents"])
    fix_caesar_defensive_assist(d["agents"])
    fix_lucia_sheer(d["agents"])
    KITS.write_text(json.dumps(d, separators=(",", ":"), ensure_ascii=False) + "\n", encoding="utf8")
    print("ok")


if __name__ == "__main__":
    main()
