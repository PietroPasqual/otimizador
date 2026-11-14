#!/usr/bin/env python3
"""Gera docs/dossie-agentes.md a partir de docs/dossie-agentes.json (npm run dossier)."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = json.load(open(os.path.join(ROOT, 'docs/dossie-agentes.json')))
SETN = json.load(open(os.path.join(ROOT, 'src/games/zzz/data/discSetNames.json')))
NAME = {k: v['name'] for k, v in D.items()}
STAT = {'crit_': 'Taxa Crít.', 'crit_dmg_': 'Dano Crít.', 'atk_': 'ATK%', 'atk': 'ATK', 'pen_': 'PEN Ratio', 'pen': 'PEN', 'anomProf': 'Prof.', 'anomMas_': 'Maestria', 'impact_': 'Impacto',
        'enerRegen_': 'Regen.', 'def_': 'DEF%', 'def': 'DEF', 'hp_': 'HP%', 'hp': 'HP', 'sheerForce': 'Sheer'}
SPEC = {'attack': 'Ataque', 'anomaly': 'Anomalia', 'rupture': 'Ruptura', 'stun': 'Atordoamento', 'support': 'Suporte', 'defense': 'Defesa', 'armorer': 'Armorer'}
ROLE = {'dps': 'DPS em campo', 'burst': 'DPS de explosão', 'sub': 'Sub-DPS fora de campo', 'stunOn': 'Atordoador em campo', 'stunOff': 'Atordoador fora de campo', 'buffer': 'Suporte/Defesa'}
ATTR = {'physical': 'Físico', 'fire': 'Fogo', 'ice': 'Gelo', 'electric': 'Elétrico', 'ether': 'Éter', 'wind': 'Vento', 'frost': 'Frost', 'lumiflux': 'Lumiflux'}
st = lambda k: STAT.get(k) or k.replace('_dmg_', '').replace('_', ' ').capitalize() + ' (dano)'
sn = lambda k: SETN.get(k, k) if k else '—'
nm = lambda k: NAME.get(k, k)
f1 = lambda x: ('—' if x is None else f'{x:.1f}'.replace('.', ','))
pc = lambda x: f'{x * 100:.0f}%'
mains = lambda m: ' · '.join(f"{s}: {', '.join(st(x) for x in (m or {}).get(s, [])) or '—'}" for s in '456')

out = []
w = out.append
w('# Dossiê dos 62 agentes')
w('')
w('Tudo o que o avaliador usa ou sabe de cada agente, num só lugar (gerado por `npm run dossier` + `scripts/build-dossier.py`, 14/11/2026). Dados em `docs/dossie-agentes.json`. Para a visão geral do avaliador, veja `docs/avaliador.md`.')
w('')
w('Legenda: **Kit** = de onde vêm os efeitos (ficha gerada do Zenless Optimizer, preset à mão, ou os dois). **Referência** = o que a build de benchmark usa. **Medido** = melhor build só por dano (`docs/melhores-discos.md`).')
w('')
w('## Índice')
w('')
for g, label in [('attack', 'Ataque'), ('anomaly', 'Anomalia'), ('rupture', 'Ruptura'), ('stun', 'Atordoamento'), ('support', 'Suporte'), ('defense', 'Defesa'), ('armorer', 'Armorer')]:
    ks = sorted([k for k, v in D.items() if v['specialty'] == g], key=lambda k: NAME[k])
    w(f"- **{label}** ({len(ks)}): " + ', '.join(f"[{NAME[k]}](#{NAME[k].lower().replace(' ', '-').replace('&', '').replace('.', '').replace('--', '-')})" for k in ks))
w('')
for g in ['attack', 'anomaly', 'rupture', 'stun', 'support', 'defense', 'armorer']:
    for k in sorted([k for k, v in D.items() if v['specialty'] == g], key=lambda k: NAME[k]):
        v = D[k]
        w(f"## {v['name']}")
        w('')
        w(f"{SPEC[v['specialty']]} · {ATTR.get(v['attribute'], v['attribute'])} · {v['rarity']}-Rank · facção {v['faction']} · papel na rotação: **{ROLE[v['rotation']['role']]}**")
        w('')
        b = v['base']
        w(f"- **Stats base (nível 60):** HP {b['hp']:.0f} · ATK {b['atk']:.0f} · DEF {b['def']:.0f} · Impacto {b['impact']:.0f} · Maestria {b['anomMas']:.0f} · Prof. {b['anomProf']:.0f} · Regen. {b['enerRegen']}; núcleo: " + ', '.join(f"{st(a)} {c}" for a, c in v['core'].items()))
        kit = v['kit']
        src = []
        if kit['generated']:
            src.append(f"ficha do Zenless Optimizer ({kit['generatedBuffs']} buffs, {len(kit['conds'])} condições)")
        if kit['preset']:
            p = kit['preset']
            src.append(f"preset à mão ({p['confidence']}" + (', combo próprio' if p['hasRows'] else '') + (', buffs de time' if p['hasTeam'] else '') + (', golpes extras' if p['hasExtraRows'] else '') + (', efeitos por golpe nos colegas' if p['hasTeamRows'] else '') + ')')
        w(f"- **Kit:** {' + '.join(src) or 'sem ficha'}" + (f"; resumo do preset: {kit['preset']['summary']}" if kit['preset'] else ''))
        if kit['teamEffects']:
            w(f"- **Efeitos no time/inimigo (ficha):** {', '.join(kit['teamEffects'])}")
        if kit['conds']:
            w(f"- **Condições do kit:** {', '.join(kit['conds'][:10])}" + (' …' if len(kit['conds']) > 10 else ''))
        w('- **Combo padrão (nível 12):** ' + '; '.join(f"{c['label'].split(':')[0]} ×{c['count']} ({c['mult']}%)" for c in v['combo']))
        we = v['wengine']
        pe = ' · '.join(f"{e['name']} S{e['refine']} {e['perf']:.0f}%" for e in v['prydwenEngines'][:4])
        w(f"- **W-Engine:** padrão {we['name'] if we else '—'} ({we['secondStat'] if we else ''}); Prydwen: {pe or '—'}")
        t = v['team']
        w(f"- **Time de referência:** {' + '.join(nm(x) for x in t['rule'])} ({'regra própria' if t['override'] else 'regra padrão da especialidade'}); times do guia 3.3: " + ('; '.join(' + '.join(nm(x) for x in tt) for tt in t['guide']) or '—'))
        bd = v['build']
        pf = ', '.join(f"{sn(s['key'])} {s['perf']:.0f}" for s in bd['prydwenFour'][:3])
        w(f"- **4p:** Prydwen {pf or '—'} · guia 3.3 {', '.join(sn(x) for x in bd['guideFour']) or '—'} · GenshinBuilds {', '.join(sn(x) for x in bd['oldFour']) or '—'}" + (f" · **referência:** {sn(bd['referenceFourOverride'][0])}" if bd['referenceFourOverride'] else ''))
        w(f"- **2p:** Prydwen {', '.join(sn(x) for x in bd['prydwenTwo']) or '—'} · guia 3.3 {', '.join(sn(x) for x in bd['guideTwo']) or '—'} · GenshinBuilds {', '.join(sn(x) for x in bd['oldTwo']) or '—'}")
        w(f"- **Mains aceitas (união):** {mains(bd['mainsRecommended'])}")
        if bd['mainsPrydwen']:
            w('- **Mains Prydwen:** ' + ' / '.join(' · '.join(f"{s}: {' > '.join('='.join(st(x) for x in tier) for tier in m.get(s, [])) or '—'}" for s in '456') for m in bd['mainsPrydwen']))
        subs = bd['subsPrydwen'][0] if bd['subsPrydwen'] else None
        if subs:
            w('- **Substats Prydwen:** ' + ' > '.join('='.join(st(x) for x in tier) for tier in subs))
        if bd['targets']:
            w('- **Metas de stat (Prydwen):** ' + ' · '.join(bd['targets']))
        m = v['measured']
        if m:
            s0 = m['sets'][0]
            w(f"- **Medido (só dano):** {sn(s0['four'])} + {sn(s0['twos'][0]['two'])}; mains {mains({s: [x['main'] for x in lst[:2]] for s, lst in m['mains'].items()})}; substats " + ' > '.join(f"{st(x['key'])} {x['weight'] * 100:.0f}%" for x in m['subs'][:4]) + f"; guia/medido {pc(m['guideVsFree'])}")
        e = v['energy']
        ep = e['profile']
        dz = v['daze']
        rot = v['rotation']
        w(f"- **Energia:** " + (f"EX custa {ep['exCost']:.0f} ({e['resource']}); golpes devolvem básico {f1(ep['basic'])} · esquiva {f1(ep['dodge'])} · assistência {f1(ep['assist'])}" if ep else f"sem limite ({e['resource']})") + (f"; marcas: {', '.join(e['flags'])}" if e['flags'] else ''))
        w(f"- **Daze (× Impacto):** " + (f"básico {dz['dazeBasic']:.2f} · EX {dz['dazeEx']:.2f} · esquiva {dz['dazeDodge']:.2f} · assistência {dz['dazeAssist']:.2f}" if dz else 'sem dados') + f"; rotação de 30 s: {rot['basic']} básicos, {rot['ex']} EX, {rot['dodge']} esquivas, {rot['assist']} assistências")
        c = v['calibration']
        if c:
            en = c['energy']
            sn_ = c['stun']
            w(f"- **Na calibração (build de exemplo):** nota {c['grade']} ({pc(c['norm'])}); Regen. {f1(c['er'])}/s, Impacto {f1(c['impact'])}" + (f"; EX sustentados {pc(en['factor'])}" if en else '') + (f"; tempo atordoado {pc(sn_['uptime'])}" if sn_ else '') + f"; disco 4/6 do benchmark: {st(c['m4'])}/{st(c['m6'])}")
        w('')
open(os.path.join(ROOT, 'docs/dossie-agentes.md'), 'w').write('\n'.join(out))
print('ok', len(D))
