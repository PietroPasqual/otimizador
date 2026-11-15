#!/usr/bin/env python3
"""Gera docs/calibracao.md a partir de docs/calibracao.json (npm run calibration)."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
d = json.load(open(os.path.join(ROOT, 'docs/calibracao.json')))
ROLE = {'dps': 'DPS em campo', 'burst': 'DPS de explosão', 'sub': 'Sub-DPS fora de campo', 'stunOn': 'Atordoador em campo', 'stunOff': 'Atordoador fora de campo', 'buffer': 'Suporte/Defesa'}
STAT = {'crit_': 'Taxa Crít.', 'crit_dmg_': 'Dano Crít.', 'atk_': 'ATK%', 'pen_': 'PEN', 'anomProf': 'Prof.', 'anomMas_': 'Maestria', 'impact_': 'Impacto', 'enerRegen_': 'Regen.', 'def_': 'DEF%', 'hp_': 'HP%'}
st = lambda k: STAT.get(k, k)
pc = lambda x: f'{x * 100:.0f}%'
f1 = lambda x: f'{x:.1f}'.replace('.', ',')

rows = sorted(d.items(), key=lambda kv: kv[1]['name'])
lim = [(k, v) for k, v in rows if v['after']['energy'] and v['after']['energy']['factor'] < 0.999]
chg6 = [(k, v) for k, v in rows if v['before']['m6'] != v['after']['m6']]
gradechg = [(k, v) for k, v in rows if v['before']['grade'] != v['after']['grade']]
out = []
w = out.append
w('# Calibração: energia e atordoamento ligados por padrão')
w('')
w('Parâmetros (definidos pelo dono do projeto em 14/11/2026, versão 3.3):')
w('')
w('- **Rotação de 30 s** (ciclo de endgame: acúmulo de Daze, janela de atordoamento de ~12 s e a explosão), em vez de 20 s.')
w('- **Rotação por função** (`src/games/zzz/rotation.ts`): DPS em campo 3,5 básicos, 1,5 EX, 1 esquiva e 1 assistência; DPS de explosão (Zhu Yuan, Corin, Harumasa, Hugo) 1,5 básico e 1,5 EX; sub-DPS (Burnice, Vivian, Orphie & Magus, Remielle) 0,5 básico, 1 EX e 1 assistência; atordoador em campo 2,5 básicos, 1,5 EX e 1,5 assistência; atordoador fora de campo (Trigger, Ju Fufu, Pulchra) 1 EX e 1,5 assistência; suporte e defesa (Astra Yao, Nicole, Lucy, Yuzuha, Lucia, Zhao, Caesar) 1 EX e 1,5 assistência. Exceções: Soldier 11 e Anton 1 EX, Piper 1,5 EX, Orphie & Magus 2 EX. Cadeia e Ultimate não gastam energia nem somam Daze (acontecem na janela).')
w('- **Chefe de referência:** Shiyu/Deadly Assault (barra de 11.031 e atordoamento de 12 s).')
w('- **Escala da nota:** a build de benchmark é calculada com o mesmo modelo, então continua valendo 100% por construção; as faixas (S, SS...) mantêm o significado e só passam a punir quem ignora Regen. de Energia ou Impacto.')
w('')
w('"Antes" = energia e atordoamento desligados (o inimigo sempre atordoado e o EX sempre disponível). "Depois" = ligados com os parâmetros acima. A nota é a **composta** (dano ou valor no time, discos, metas e build recomendada) de uma build de exemplo de qualidade média (0,6, montada só pelo dano), igual nos dois casos, para comparar só o efeito do modelo.')
w('')
w('## Resumo')
w('')
nd = [v['after']['norm'] - v['before']['norm'] for _, v in rows]
w(f'- Nota média: {sum(nd) / len(nd) * 100:+.2f} pontos percentuais; maior queda {min(nd) * 100:+.1f} pontos, maior alta {max(nd) * 100:+.1f}; {sum(1 for x in nd if x < -0.005)} agentes caem mais de meio ponto e {sum(1 for x in nd if x > 0.005)} sobem mais de meio ponto.')
w(f'- Faixa de nota muda em **{len(gradechg)}** dos 62 agentes' + (': ' + ', '.join(f"{v['name']} ({v['before']['grade']} → {v['after']['grade']})" for _, v in gradechg) if gradechg else '') + '.')
w(f'- Energia limita o EX em **{len(lim)}** agentes com os parâmetros novos (os que têm EX caro e rotação com poucos golpes): ' + ', '.join(f"{v['name']} ({pc(v['after']['energy']['factor'])} dos EX)" for _, v in lim) + '. Nos outros, os golpes e o Regen. base já bastam.')
ups = sorted(v['after']['stun']['uptime'] for _, v in rows if v['after']['stun'])
w(f'- Tempo atordoado do time de referência: de {pc(ups[0])} a {pc(ups[-1])} (mediana {pc(ups[len(ups) // 2])}) com a barra de 11.031; a barra de 5.543 daria o dobro. Impacto passa a valer, mas pouco para o dano próprio: o ganho está no time.')
w(f'- Disco 6 do benchmark muda em **{len(chg6)}** agentes: ' + (', '.join(f"{v['name']} ({st(v['before']['m6'])} → {st(v['after']['m6'])})" for _, v in chg6) if chg6 else 'nenhum') + '.')
w('')
w('## Os 62 agentes, antes e depois')
w('')
w('| Agente | Função da rotação | Regen. (/s) | Energia: entra ÷ gasta | EX sustentados | Impacto | Tempo atordoado | Nota antes | Nota depois | Disco 6 do benchmark |')
w('| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |')
for k, v in rows:
    a, b = v['after'], v['before']
    e = a['energy']
    s = a['stun']
    en = f"{f1(e['income'])} ÷ {f1(e['need'])}" if e else '—'
    fx = pc(e['factor']) if e else '—'
    up = pc(s['uptime']) if s else '—'
    m6 = st(a['m6']) if a['m6'] == b['m6'] else f"{st(b['m6'])} → **{st(a['m6'])}**"
    w(f"| {v['name']} | {ROLE[v['role']]} | {f1(a['er'])} | {en} | {fx} | {f1(a['impact'])} | {up} | {b['grade']} ({pc(b['norm'])}) | {a['grade']} ({pc(a['norm'])}) | {m6} |")
w('')
w('"—" em energia = o agente não tem custo de EX nos dados (sem limite de energia); em tempo atordoado = sem dados de Daze nem para a média da especialidade.')
w('')
open(os.path.join(ROOT, 'docs/calibracao.md'), 'w').write('\n'.join(out))
print('ok')
