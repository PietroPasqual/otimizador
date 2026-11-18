#!/usr/bin/env python3
"""Gera docs/melhores-discos.md a partir de src/games/zzz/data/bestDiscs.json (npm run study:discs)."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(ROOT, 'src/games/zzz/data/bestDiscs.json')))
meta = d.pop('_meta')
names = json.load(open(os.path.join(ROOT, 'src/games/zzz/data/discSetNames.json')))
STAT = {'crit_': 'Taxa Crít.', 'crit_dmg_': 'Dano Crít.', 'atk_': 'ATK%', 'atk': 'ATK', 'pen_': 'PEN Ratio', 'pen': 'PEN', 'anomProf': 'Proficiência',
        'anomMas_': 'Maestria', 'impact_': 'Impacto', 'enerRegen_': 'Regen. Energia', 'def_': 'DEF%', 'def': 'DEF', 'hp_': 'HP%', 'hp': 'HP',
        'physical_dmg_': 'Dano Físico', 'fire_dmg_': 'Dano de Fogo', 'ice_dmg_': 'Dano de Gelo', 'electric_dmg_': 'Dano Elétrico', 'ether_dmg_': 'Dano Etéreo', 'wind_dmg_': 'Dano de Vento'}
SPEC = {'attack': 'Ataque', 'anomaly': 'Anomalia', 'rupture': 'Ruptura', 'stun': 'Atordoamento', 'support': 'Suporte', 'defense': 'Defesa', 'armorer': 'Armeiro'}
DPS = {'attack', 'anomaly', 'rupture'}
st = lambda k: STAT.get(k, k)
sn = lambda k: names.get(k, k) if k else '—'
pct = lambda x: f'{x * 100:.1f}%'.replace('.', ',')


def sets_cell(v):
    best = v['free']['sets'][0]
    twos = [t['two'] for t in best['twos'] if t['rel'] >= best['rel'] - 0.005]
    mark = '*' if best['four'] in meta['unmodeledFour'] else ''
    return f"{sn(best['four'])}{mark} + {' / '.join(sn(t) for t in twos[:3])}"


def mains_cell(v, slot):
    opts = v['free']['mains'][slot]
    top = opts[0]
    alts = [f"{st(o['main'])} −{(1 - o['rel']) * 100:.1f}%".replace('.', ',') for o in opts[1:] if o['rel'] >= 0.95]
    return st(top['main']) + (f" (ou {', '.join(alts)})" if alts else '')


out = []
w = out.append
w('# Melhores discos de cada agente')
w('')
w(f"Estudo feito pelo próprio motor de dano do projeto em {meta['date']} (`npm run study:discs`, dados em `src/games/zzz/data/bestDiscs.json`), no cenário de referência da nota: inimigo DEF 953 sempre atordoado, time de 2 colegas da regra do agente e W-Engine de assinatura no 60/60.")
w('')
w('## Como foi medido')
w('')
w('- **Sem olhar guia:** todos os 30 sets de 4p combinados com todos os de 2p, e todas as mains possíveis de cada slot, medidos pelo dano do combo da build **inteira**. Os substats são reotimizados em valor esperado, como a build de benchmark (4 substats iniciais e 5 upgrades; só 60% dos rolls em stats úteis).')
w('- **Main stat:** cada alternativa é forçada com o resto da build reotimizado. "−2,0%" é quanto o dano cai usando aquela main no lugar da melhor.')
w('- **Substats:** peso de 1 roll no dano, com o melhor stat valendo 100%.')
w('- **Comparação com os guias:** "Guia/medido" é o dano da melhor build que usa só sets e mains das fontes (Prydwen, GenshinBuilds e o guia 3.3) dividido pelo da melhor build livre. 100% = os guias já acertam o ótimo do motor.')
w('')
w('## O que o estudo não mede')
w('')
w('- **Só dano por golpe, anomalia e Disorder.** Acúmulo de anomalia (o 4p do Freedom Blues, por exemplo), atordoamento/Impacto, energia e buffs de time que o motor não calcula ficam de fora. Os sets marcados com `*` (' + ', '.join(sn(k) for k in meta['unmodeledFour']) + ') têm o 4p sem efeito medido, então o dano deles é subestimado.')
w('- **Suporte, Atordoamento e Defesa:** o dano próprio não é a função deles. Para esses, a coluna "Melhor medido" mostra só o que o dano próprio pede; siga o guia (Regen. de Energia, Impacto, buffs de time) e veja o "Valor no time" na tela.')
w('- Os guias refletem a meta e as sinergias de time; o motor, só a conta. Quando os dois divergem por pouco (até 3%), as duas opções servem.')
w('')

dps = {k: v for k, v in d.items() if v['specialty'] in DPS}
w('## Atacantes, Anomalia e Ruptura')
w('')
w('| Agente | Melhor medido (4p + 2p) | Melhor dos guias (4p + 2p) | Disco 4 | Disco 5 | Disco 6 | Substats (peso do roll) | Guia/medido |')
w('| --- | --- | --- | --- | --- | --- | --- | --- |')
for k, v in sorted(dps.items(), key=lambda x: x[1]['name']):
    subs = ' > '.join(f"{st(s['key'])} {s['weight'] * 100:.0f}%" for s in v['free']['subs'][:4])
    gb = v['guide']['sets'][0]
    w(f"| {v['name']} | {sets_cell(v)} | {sn(gb['four'])} + {sn(gb['twos'][0]['two'])} | {mains_cell(v, '4')} | {mains_cell(v, '5')} | {mains_cell(v, '6')} | {subs} | {pct(v['guideVsFree'])} |")
w('')
low = sorted([(v['guideVsFree'], k) for k, v in dps.items() if v['guideVsFree'] < 0.95])
w('### Onde os guias ficam abaixo do ótimo do motor (menos de 95%)')
w('')
for g, k in low:
    v = d[k]
    gb = v['guide']['sets'][0]
    best_four = v['free']['sets'][0]['four']
    if gb['four'] == best_four:
        m = v['free']['mains']
        w(f"- **{v['name']}** ({pct(g)}): o set 4p coincide ({sn(gb['four'])}), mas a diferença vem das mains ou do 2p dos guias frente a {sets_cell(v)} ({st(m['4'][0]['main'])} / {st(m['5'][0]['main'])} / {st(m['6'][0]['main'])}).")
    else:
        w(f"- **{v['name']}** ({pct(g)}): o motor prefere {sets_cell(v)}; a melhor das fontes é {sn(gb['four'])} + {sn(gb['twos'][0]['two'])}. Confira se o efeito do 4p dos guias (acúmulo de anomalia, Abloom, buffs de time) compensa os {(1 - g) * 100:.0f}% de dano por golpe.")
w('')
w('### Onde os guias acertam (98% ou mais)')
w('')
ok = sorted(v['name'] for v in dps.values() if v['guideVsFree'] >= 0.98)
w(', '.join(ok) + '.')
w('')

oth = {k: v for k, v in d.items() if v['specialty'] not in DPS}
w('## Suporte, Atordoamento, Defesa e Armeiro (dano próprio, só como referência)')
w('')
w('| Agente | Função | O que o dano próprio pede | Guia/medido |')
w('| --- | --- | --- | --- |')
for k, v in sorted(oth.items(), key=lambda x: x[1]['name']):
    w(f"| {v['name']} | {SPEC[v['specialty']]} | {sets_cell(v)}; {st(v['free']['mains']['4'][0]['main'])} / {st(v['free']['mains']['5'][0]['main'])} / {st(v['free']['mains']['6'][0]['main'])} | {pct(v['guideVsFree'])} |")
w('')
w('Para esses agentes vale o guia (Prydwen, GenshinBuilds e o guia 3.3): a diferença para o dano próprio é a função deles (Regen. de Energia para a passiva, Impacto para o atordoamento, sets de buff de time).')
w('')
open(os.path.join(ROOT, 'docs/melhores-discos.md'), 'w').write('\n'.join(out))
print('ok', len(d))
