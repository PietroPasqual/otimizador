#!/usr/bin/env python3
"""Aftershock (Nv.12) dos agentes que o dono do projeto levantou em 14/11/2026 (Fandom Wiki, Prydwen, Mobalytics, Honey Hunter, HoYoWiki).
Uso: python3 scripts/build-aftershock.py   (grava src/games/zzz/data/aftershock.json)

Regras: todo Aftershock usa os stats do dono do golpe (nunca os do agente em campo), soma Daze com o Impacto do dono (exceto os de 0%) e
mantém a categoria primária (Basic, Special, EX, Chain, Ultimate) além do dano de Aftershock. `count` é por ciclo de 30 s (ponto médio das
faixas informadas, com a rotação por função do projeto). `flag` marca golpes que o combo do ZO já tem e que passam a contar como Aftershock."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# linhas novas: (rótulo, categoria, dano %ATK, Daze %, contagem em 30 s, sem custo de energia)
ROWS = {
 'Pulchra': [
  ('Nightmare Shadow (golpe normal)', 'special', 93.6, 44.4, 12.5, True),
  ('Nightmare Shadow (finalizador)', 'special', 107.4, 52.4, 2.5, True),
 ],
 'Trigger': [
  # 10 de base + 4 por EX e 6 por Ultimate na rotação (1 EX e 0,5 Ultimate)
  ('Harmonizing Shot', 'basic', 192.6, 109.2, 17, True),
  ('Harmonizing Shot - Tartarus', 'basic', 228.5, 129.0, 4, True),
 ],
 'JuFufu': [
  ('Suppressing Tiger Cauldron', 'chain', 709.8, 332.7, 4, True),
 ],
 'Soldier0Anby': [
  ('White Thunder (Azure Flash)', 'special', 334.4, 0.0, 10.5, True),
  ('Thunder Smite', 'special', 376.2, 0.0, 3.5, True),
  ('Azure Flash - Boundary', 'special', 499.1, 143.8, 3.5, True),
 ],
 'OrphieMagus': [
  ('Corrosive Flash', 'special', 990.0, 82.5, 3.5, True),
  ('Heat Charge', 'exSpecial', 778.8, 49.5, 1.5, True),
  ('Fiery Eruption', 'exSpecial', 519.2, 33.0, 1.5, True),
 ],
}
# golpes do combo do ZO que também contam como Aftershock
FLAGS = {
 'Soldier0Anby': ['chain', 'ult'],  # Habilidade Adicional
 'OrphieMagus': ['basic', 'exSpecial', 'chain', 'ult'],  # Core: quase todo o kit (o EX do combo é o Crimson Vortex)
}
out = {'meta': {'source': 'dono do projeto, 14/11/2026 (Fandom Wiki, Prydwen, Mobalytics, Honey Hunter, HoYoWiki)', 'seconds': 30}, 'rows': {}, 'flags': FLAGS}
for k, rows in ROWS.items():
    out['rows'][k] = [{'label': l, 'damageType': t, 'multiplier': d, 'daze': round(z / 100, 4), 'count': c, 'noEnergy': ne} for l, t, d, z, c, ne in rows]
json.dump(out, open(os.path.join(ROOT, 'src/games/zzz/data/aftershock.json'), 'w'), indent=1, ensure_ascii=False)
print(sum(len(v) for v in ROWS.values()), 'linhas')
