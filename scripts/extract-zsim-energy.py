#!/usr/bin/env python3
"""Custo de energia do EX Special, energia que os golpes devolvem e Daze (atordoamento) por golpe, por agente, a partir do ZSim.

Uso: python3 scripts/extract-zsim-energy.py <clone do ZSim>    (padrão: /home/user/zsim-dev/zsim)
Lê zsim/data/skill.csv (sp_consume, sp_threshold, sp_recovery e stun_ratio/S_LEVEL12 por habilidade) e grava src/games/zzz/data/energy.json.
O ZSim cobre 38 dos 62 agentes (os lançados até o Yixuan/Yuzuha/Seed); os outros ficam sem entrada."""
import csv, json, os, re, subprocess, sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ZSIM = sys.argv[1] if len(sys.argv) > 1 else '/home/user/zsim-dev/zsim'
agents = {a['id']: a['key'] for a in json.load(open(os.path.join(ROOT, 'src/games/zzz/data/agents.json')))}
rows = list(csv.DictReader(open(os.path.join(ZSIM, 'zsim/data/skill.csv'), encoding='utf-8-sig')))
f = lambda s: float(s or 0)
by = defaultdict(list)
for x in rows:
    by[x['CID']].append(x)

EX = '强化特殊技'  # EX Special


def string(cid, L, prefix, col='sp_recovery'):
    """Energia de uma sequência de golpes (NA_1, NA_2, ...): a maior variante de cada posição."""
    best = {}
    for x in L:
        m = re.match(rf'^{cid}_{prefix}_(\d+)', x['skill_tag'])
        if m:
            n = int(m.group(1))
            best[n] = max(best.get(n, 0), f(x[col]))
    return sum(best.values())


out = {}
for cid, L in by.items():
    key = agents.get(cid)
    if not key:
        continue
    ex = [f(x['sp_consume']) for x in L if x['CN_TriggerLevel'] == EX and f(x['sp_threshold']) > 0]
    out[key] = {
        # energia gasta por EX Special (a maior entre as variantes que exigem energia; 0 = o EX não gasta energia nos dados)
        'exCost': max(ex or [0]),
        # energia que uma sequência de ataque básico, o contra-ataque de esquiva e a assistência devolvem
        'basic': round(max(string(cid, L, 'NA'), string(cid, L, 'SNA')), 3),
        'dodge': round(max([f(x['sp_recovery']) for x in L if x['skill_tag'].endswith('_CA')] or [0]), 3),
        # Daze (multiplicador de atordoamento no nível 12; o Daze do golpe = multiplicador × Impacto) das mesmas sequências
        'dazeBasic': round(max(string(cid, L, 'NA', 'S_LEVEL12'), string(cid, L, 'SNA', 'S_LEVEL12')), 3),
        'dazeEx': round(max([f(x['S_LEVEL12']) for x in L if x['CN_TriggerLevel'] == EX] or [0]), 3),
        'dazeDodge': round(max([f(x['S_LEVEL12']) for x in L if x['skill_tag'].endswith('_CA')] or [0]), 3),
        # assistência = Defensive Assist leve + Follow-Up (a definição dos dados novos); sem as duas, a maior assistência
        'dazeAssist': round(
            (lambda light, fol, any_: (light + fol) if light and fol else any_)(
                max([f(x['S_LEVEL12']) for x in L if x['skill_tag'].endswith('_Light_parry_Aid')] or [0]),
                max([f(x['S_LEVEL12']) for x in L if x['skill_tag'].endswith('_Assault_Aid')] or [0]),
                max([f(x['S_LEVEL12']) for x in L if '_Aid' in x['skill_tag'] and 'Assault' not in x['skill_tag']] or [0]),
            ),
            3,
        ),
        'assist': round(max([f(x['sp_recovery']) for x in L if '_Aid' in x['skill_tag'] and 'Assault' not in x['skill_tag']] or [0]), 3),
    }
commit = subprocess.run(['git', '-C', ZSIM, 'rev-parse', 'HEAD'], capture_output=True, text=True).stdout.strip()
json.dump({'meta': {'source': 'ZSim zsim/data/skill.csv', 'commit': commit, 'sp_limit': 120}, 'agents': dict(sorted(out.items()))},
          open(os.path.join(ROOT, 'src/games/zzz/data/energy.json'), 'w'), indent=1, ensure_ascii=False)
print(len(out), 'agentes;', sum(1 for v in out.values() if v['exCost'] > 0), 'com custo de energia no EX')
