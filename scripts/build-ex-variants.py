#!/usr/bin/env python3
"""EX pagos e EX de custo 0 sob condição, mais Daze de Cadeia e Ultimate (nível 12), dos 6 agentes que o dono do projeto levantou em 14/11/2026
(Fandom Wiki, Prydwen, gacha.gg, Honey Hunter). Uso: python3 scripts/build-ex-variants.py (grava src/games/zzz/data/exVariants.json)

`patch`: ajusta a linha do combo do ZO que casa com `match` (marca sem custo, contagem, Daze próprio, casts sem custo).
`add`: linhas extras (categoria EX, contagem por 30 s, Daze próprio). `replace`: troca a linha que casa com `match` pelas linhas dadas.
`chainUlt`: dano e Daze de Cadeia e Ultimate (conferem com o combo do ZO; o Daze deles não entra na barra porque acontecem dentro da janela).
Banyue paga o EX com Adrenalina (sem limite de energia): só os dados ficam guardados."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = {
 'Dialyn': {
  'add': [{'label': 'EX: Get Lost! (custo 0)', 'multiplier': 1099.7, 'daze': 5.048, 'count': 1.5, 'noEnergy': True}],  # >=1 + 1 por Ultimate (0,5)
  'note': 'Rock/Scissors/Paper! custam 25 cada; Get Lost! custa 0 (1 Customer Complaint ou 90 Positive Reviews / Ultimate).',
  'chainUlt': {'chain': [1240.8, 272.8], 'ult': [3245.0, 1151.7]},
 },
 'NangongYu': {
  'patch': [{'match': 'The Unbearable', 'freeCount': 1}],  # o próximo EX é grátis por 15 s depois do Stun de um aliado (1 por Stun / 30 s)
  'note': 'The Unbearable Weight of Love custa 40; 0 depois que um aliado atordoa o inimigo (CD 15 s): 1 por ciclo de 30 s.',
  'chainUlt': {'chain': [1596.8, 355.3], 'ult': [4203.8, 1794.5]},
 },
 'Promeia': {
  # a linha do ZO é o Merciless Judgment (custo 0, 1 Trial by Cold): ~3 a 4 por 30 s; o EX pago é o Glacial Death (40)
  'patch': [{'match': 'Execution - Merciless', 'noEnergy': True, 'count': 3.5, 'daze': 1.832}],
  'add': [{'label': 'EX: Glacial Death (40)', 'multiplier': 159.6, 'daze': 0.0, 'count': 1.5, 'noEnergy': False}],  # Daze do Glacial Death: indisponível ("—"), 0 por ora
  'note': 'Glacial Death custa 40 (Daze indisponível); Merciless Judgment custa 0 e gasta 1 Trial by Cold (máx. 2; 50 Corrosive Chill por ponto).',
  'chainUlt': {'chain': [1662.4, 397.2], 'ult': [3077.3, 374.8]},
 },
 'Velina': {
  'add': [{'label': 'EX: Eye of the Storm (90 Windbloom)', 'multiplier': 433.4, 'daze': 2.758, 'count': 1.5, 'noEnergy': True}],  # ~1 a 2 por 30 s
  'note': 'Purifying Rise (45) + Triple Deathblow (45) = 90 no combo duplo (a linha do ZO é o Triple Deathblow); Eye of the Storm custa 0 (consome 90 Windbloom, máx. 135).',
  'chainUlt': {'chain': [1601.2, 358.3], 'ult': [4377.3, 572.7]},
 },
 'Phoenix': {
  # a linha do ZO é a soma dos três: Dazzling Flare (40) + Falling Sun (40) + Blazing Slash (0, 1 Ascension ganha no Falling Sun)
  'replace': [{'match': 'EX: Dazzling Flare', 'rows': [
    {'label': 'EX: Dazzling Flare (40)', 'multiplier': 915.2, 'daze': 4.681, 'count': 1, 'noEnergy': False},
    {'label': 'EX: Falling Sun (40)', 'multiplier': 1246.7, 'daze': 6.162, 'count': 1, 'noEnergy': False},
    {'label': 'EX: Blazing Slash (custo 0)', 'multiplier': 761.1, 'daze': 3.851, 'count': 1, 'noEnergy': True},
  ]}],
  'note': 'Blazing Slash custa 0 (1 Ascension, máx. 1, ganha no Falling Sun): ~1 a 2 por 30 s no M0; usei 1 por ciclo, com 1 Dazzling Flare e 1 Falling Sun.',
  'chainUlt': {'chain': [1766.0, 397.2], 'ult': [3627.8, 275.3]},
 },
 'Banyue': {
  'note': 'Rupture: EX pago com Adrenalina (20 nos 4 EX comuns, 40 nos 2 Wrath); em Visage of Wrath qualquer EX custa 0 (4 usos por ciclo de Stun, devolve +10). Earth Shaker 510,0/371,9; Mountain Tremor 342,9/236,3; One\'s Path 325,2/222,3; Lion\'s Roar 307,7/207,4; Mountain Tremor - Wrath 650,6/332,3; Lion\'s Roar - Wrath 600,4/303,3. Só dados guardados.',
  'chainUlt': {'chain': [1121.9, 394.3], 'ult': [3197.8, 401.9]},
 },
}
for k, v in D.items():
    for r in v.get('add', []):
        r['damageType'] = 'exSpecial'
        r['daze'] = round(r['daze'], 4)
    for rep in v.get('replace', []):
        for r in rep['rows']:
            r['damageType'] = 'exSpecial'
json.dump({'meta': {'source': 'dono do projeto, 14/11/2026 (Fandom Wiki, Prydwen, gacha.gg, Honey Hunter)'}, 'agents': D},
          open(os.path.join(ROOT, 'src/games/zzz/data/exVariants.json'), 'w'), indent=1, ensure_ascii=False)
print(len(D), 'agentes')
