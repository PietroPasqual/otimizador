#!/usr/bin/env python3
"""Gera docs/inconsistencias.md: onde as fontes (Prydwen, GenshinBuilds, Zenlesslab, guia 3.3) e o motor divergem, para o usuário confirmar.
Usa src/games/zzz/data/{prydwenBuilds,recommended,zenlesslabBuilds,guiaV33,bestDiscs,agents,discSetNames}.json (rode npm run study:discs antes)."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
J = lambda n: json.load(open(os.path.join(ROOT, 'src/games/zzz/data', n)))
P = J('prydwenBuilds.json')['agents']; R = J('recommended.json'); Z = J('zenlesslabBuilds.json'); G = J('guiaV33.json')['agents']
B = J('bestDiscs.json'); B.pop('_meta'); N = J('discSetNames.json'); AG = {a['key']: a for a in J('agents.json')}
STAT = {'crit_': 'Taxa Crít.', 'crit_dmg_': 'Dano Crít.', 'atk_': 'ATK%', 'pen_': 'PEN Ratio', 'anomProf': 'Proficiência', 'anomMas_': 'Maestria', 'impact_': 'Impacto',
        'enerRegen_': 'Regen. Energia', 'def_': 'DEF%', 'hp_': 'HP%'}
st = lambda k: STAT.get(k) or k.replace('_dmg_', '').replace('_', ' ').capitalize() + ' (dano)'
sn = lambda k: N.get(k, k)
nm = lambda k: AG[k]['name'] if k in AG else k

# grupo de cada agente no guia 3.3 (as seções da tabela colada)
GROUP = {}
for g, ks in {
    'attack': 'Soldier0Anby Anton Billy Cissia Corin Ellen Evelyn Harumasa Hugo Nekomata OrphieMagus Pyrois Seed Severian Sigrid Soldier11 YeShunguang ZhuYuan',
    'anomaly': 'Alice Aria Burnice Grace Jane Miyabi Phoenix Piper Promeia Remielle Velina Vivian Yanagi',
    'stun': 'Anby Dialyn JuFufu Koleda Lighter Lycaon NangongYu Norma Pulchra Qingyi Roxy Trigger',
    'support': 'AstraYao Lucia Lucy Nicole Rina Soukaku Sunna Yuzuha',
    'rupture': 'Banyue StarlightBilly Manato Yidhari Yixuan', 'defense': 'Ben Caesar PanYinhu Seth Zhao', 'armorer': 'Claret'}.items():
    for k in ks.split():
        GROUP[k] = g
GUIDE_ATTR = {'Miyabi': 'ice', 'Yixuan': 'ether', 'YeShunguang': 'physical', 'Remielle': 'ether'}

out = []
w = out.append
w('# Informações incongruentes para confirmar')
w('')
w('Gerado por `scripts/build-inconsistencies.py` a partir dos dados do projeto (14/11/2026). Cada item diz **o que cada fonte afirma** e o que o projeto usa hoje. Marque o que está certo e eu ajusto os dados.')
w('')

# 1. função (especialidade) e atributo
w('## 1. Função e atributo dos agentes (guia 3.3 × dados do projeto)')
w('')
rows = []
for k, g in GROUP.items():
    a = AG[k]
    if a['specialty'] != g:
        rows.append(f"- **{a['name']}**: o guia lista como {g}, os dados do jogo (Zenless Optimizer) dizem **{a['specialty']}**.")
    if k in GUIDE_ATTR and a['attribute'] != GUIDE_ATTR[k]:
        rows.append(f"- **{a['name']}**: o guia diz atributo {GUIDE_ATTR[k]}, os dados dizem **{a['attribute']}** (atributos especiais como Frost, Auric Ink e Lumiflux podem estar guardados como o atributo base).")
w('\n'.join(rows) if rows else 'Sem divergências.')
w('')

# 2. 4p
w('## 2. Set de 4 peças: guia 3.3 × as outras fontes × motor')
w('')
w('O guia diz basear-se no Prydwen: nos 23 agentes em que o Prydwen lista o 4p (aba Build), o 1º set e as mains do guia **batem** com ele (nenhuma divergência). Para os outros 39, a comparação é com a lista do GenshinBuilds (`recommended.json`) e com o Zenlesslab. Abaixo, os agentes em que o 1º set do guia **não está** em nenhuma outra fonte, ou não é o 1º da outra fonte.')
w('')
n2 = 0
for k in sorted(AG, key=lambda x: AG[x]['name']):
    g = G[k]
    pf = sorted([s for s in P.get(k, {}).get('sets', []) if s.get('key') and s['pcs'] == 4], key=lambda s: -s['perf'])
    if pf:
        continue
    g1 = g['four'][0]
    old = R.get(k, {}).get('four', [])
    zl = [x for d in (Z.get(k, {}).get('discs') or []) for x in d['four']]
    free = B[k]['free']['sets'][0]['four']
    others = old + zl
    if others and g1 not in others:
        n2 += 1
        w(f"- **{AG[k]['name']}** (sem 4p no Prydwen): guia → **{sn(g1)}** (2º: {sn(g['four'][1]) if len(g['four']) > 1 else '—'}); GenshinBuilds → {', '.join(sn(x) for x in old) or '—'}; Zenlesslab → {', '.join(sn(x) for x in dict.fromkeys(zl)) or '—'}; melhor só por dano → {sn(free)}.")
w('')
w(f'_{n2} agentes: o 1º set do guia não aparece em nenhuma outra fonte._')
w('')
n2b = 0
w('### 2b. Mesmo set, mas em outra posição')
w('')
for k in sorted(AG, key=lambda x: AG[x]['name']):
    g = G[k]
    pf = [s for s in P.get(k, {}).get('sets', []) if s.get('key') and s['pcs'] == 4]
    old = R.get(k, {}).get('four', [])
    if not pf and old and g['four'][0] in old and old[0] != g['four'][0]:
        n2b += 1
        w(f"- **{AG[k]['name']}**: 1º no guia → {sn(g['four'][0])}; 1º no GenshinBuilds → {sn(old[0])}.")
w('')
w(f'_{n2b} agentes._')
w('')

# 3. mains
w('## 3. Main stats: guia 3.3 × outras fontes')
w('')
w('Slots em que nenhuma main do guia aparece na lista do GenshinBuilds (agentes sem lista de mains no Prydwen) ou no Prydwen.')
w('')
n3 = 0
for k in sorted(AG, key=lambda x: AG[x]['name']):
    g = G[k]
    bs = P.get(k, {}).get('builds') or []
    for slot in '456':
        pm = {m for b in bs for tier in (b['mains'].get(slot) or []) for m in tier}
        om = set(R.get(k, {}).get('mains', {}).get(slot, []))
        ref, src = (pm, 'Prydwen') if pm else (om, 'GenshinBuilds')
        if ref and not (set(g['mains'][slot]) & ref):
            n3 += 1
            w(f"- **{AG[k]['name']}**, disco {slot}: guia → {', '.join(st(m) for m in g['mains'][slot])}; {src} → {', '.join(st(m) for m in sorted(ref))}.")
w('')
w(f'_{n3} casos._')
w('')

# 4. times
w('## 4. Time de referência do projeto × times do guia 3.3')
w('')
w('O time de referência (Game8/Prydwen) não aparece em nenhum dos times do guia, nem em parte (nenhum colega em comum).')
w('')
n4 = 0
for k in sorted(AG, key=lambda x: AG[x]['name']):
    team = set(B[k].get('team') or [])
    gt = [set(t) - {k} for t in G[k]['teams']]
    if team and not any(team & t for t in gt):
        n4 += 1
        w(f"- **{AG[k]['name']}**: projeto → {' + '.join(nm(x) for x in B[k]['team'])}; guia → " + '; '.join(' + '.join(nm(x) for x in t) for t in G[k]['teams']) + '.')
if not n4:
    w('Sem divergências.')
w('')

# 5. manual
w('## 5. Energia e atordoamento: dados do ZSim × afirmações do guia')
w('')
w('- **Piper**: o guia diz "2 Ablooms por EX de 20 Energia"; os dados do ZSim dão custo **0** no EX da Piper (sem limite de energia no modelo). Qual vale?')
w('- **Anton**: o guia diz "DPS de Burst Mode dependente de Energia"; os dados do ZSim dão custo **0** no EX dele. Confirmar o custo.')
w('- **Anby (Stun)**: o guia diz "+7,2 de Energia no Dodge Counter"; o ZSim dá **2,2** de energia no contra-ataque de esquiva dela. Provável diferença de versão (a Habilidade Adicional é nova).')
w('- **Soldier 11**: o ZSim dá custo **80** por EX (o maior); o guia não cita custo. Confirmar, porque faz o modelo de energia cortar quase 9% do dano dela.')
w('- **Orphie & Magus**: o guia diz EX de **30** de energia; o ZSim não tem a Orphie (24 agentes lançados depois não têm dados). Sem limite de energia no modelo.')
w('- **Dialyn, Norma, Roxy, Velina, Sunna, Aria, Phoenix, Remielle** e os outros 24 agentes novos: sem custo de energia nem Daze próprio; o Daze usa a média da especialidade.')
w('- **Astra Yao**: o guia diz que o Elegant Vanity dá energia "ao entrar um colega"; o modelo conta 1 vez a cada 5 s (4 por rotação de 20 s). O guia não diz o intervalo. Confirmar.')
w('- **Yuzuha**: o guia e o ZSim concordam (25 de energia ao time na Ultimate).')
w('- **Seed**: o guia diz "2 de energia por segundo ao Vanguard"; o ZSim dá 2 de energia a cada 1 s, só com o Vanguard definido. Ainda não entra no modelo.')
w('- **Barra de Daze e janela**: o guia dá chefes de 5.500 a 11.000 (e Shiyu com ×2,28 no nível 70) e janelas de 2 a 15 s; o projeto usa **5.543 e 12 s** como padrão (valor comum nos dados do ZSim). Qual chefe devemos usar como referência?')
w('')

# 6. guia
w('## 6. Pontos do próprio guia 3.3 que se contradizem ou dependem de condição')
w('')
w('- **Ellen e Corin**: o 1º set é Puffer Electro, mas o texto diz "Puffer é 1º só com Dialyn; sem Dialyn, use Woodpecker/Hormone Punk". O time de referência da Ellen é Lighter + Astra Yao, sem Dialyn. Para a nota, qual vale como 1º?')
w('- **Billy**: "Puffer Electro 4p é 3º com Dialyn", enquanto para Ellen e Corin o Puffer com Dialyn é 1º. A condição é a mesma e a posição muda.')
w('- **Kit da Anby (Stun)**: o guia diz que ela "não possui buffs de dano para o time"; ao mesmo tempo a recomenda só como F2P de Qingyi. O projeto trata como Atordoamento com Impacto no disco 6.')
w('- **Ye Shunguang**: o Mobalytics (citado) dá White Water Ballad 4p; o Prydwen lista outros sets. Confirmar qual é a fonte.')
w('- **Zhao**: o guia lista Bunny in Wonderland 4p como 1º (Timesaver); o Prydwen não. Fonte única.')
w('- **Nicole**: "evite PEN Ratio com Nicole" aparece em vários agentes (Pyrois, Ben, Ye Shunguang), mas ela mesma recomenda DEF Shred de 40%, que reduz o ganho do PEN. O modelo já mede isso quando ela está no time.')
w('- **Remielle**: o guia diz "ATK% nos espaços 5 e 6 para 4.000 ATK", o que depende de ela ser o buffer do time (1.600 de ATK com 3 Anomalias). O motor mede o dano próprio, não esse buff.')
w('- **Contagem de agentes**: o guia diz "62 agentes jogáveis" e soma 18 + 13 + 12 + 8 + 11 = 62, mas lista Ye Shunguang como Atacante, Zhao como Defesa e Claret como Armorer; o projeto usa as especialidades dos dados do jogo (seção 1).')
w('')

# 7. zenlesslab
w('## 7. Zenlesslab')
w('')
w('- A página inicial diz 20 agentes, lista 23; 6 páginas são resumidas, sem discos; a da Lucy é cópia da do Koleda.')
w('- A tabela de mains do Koleda e da Lucy tem Taxa Crít. nos discos 5 e 6; o texto da mesma página diz Dano de Fogo e Regen. de Energia.')
w('- Os times são do lançamento (Ellen com Lycaon e Soukaku, Anby com Grace e Anton), enquanto o Game8 e o guia 3.3 usam Dialyn, Lighter e Astra Yao.')
w('')
open(os.path.join(ROOT, 'docs/inconsistencias.md'), 'w').write('\n'.join(out))
print('ok', n2, n3, n4)
