import { describe, expect, it } from 'vitest'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { DISC_SETS } from '../games/zzz/sets'
import { benchTeammate, ROLE_OVERRIDES, ruleTeam, ruleTeammates, teamRuleText } from '../games/zzz/teamRules'
import { useStore } from '../state/store'
import { BENCH_ENEMY, benchmarkScenario, benchStatsFor } from './benchmark'
import { assistOf, DEFAULT_KIT_OPTIONS, GENERATED_AGENTS, resolveKit } from '../games/zzz/kit'
import { evaluateAgent, stateFor } from './evaluate'
import { MAX_PROGRESS } from '../games/zzz/level'
import { buildInput, kitFor, teamContext } from './optimize'

const base = () => useStore.getState()

describe('cenário de referência da avaliação de builds', () => {
  it('o inimigo é fixo (DEF 953, sem resistência, atordoado), não o do otimizador', () => {
    const s = { ...base(), enemy: { def: 0, res: 0.5, stunned: false, stunMultiplier: 100 } }
    const sc = benchmarkScenario(s, 'Ellen')
    expect(sc.enemy).toEqual({ ...BENCH_ENEMY, anomalyRotation: 30 })
    expect(sc.enemy).toMatchObject({ def: 953, res: 0, stunned: true, stunMultiplier: 150 })
    // duração 0 desliga a frequência de gatilhos de anomalia
    expect(benchmarkScenario({ ...base(), anomalyRotation: 0 }, 'Ellen').enemy).toEqual(BENCH_ENEMY)
    expect(sc.mode).toBe('team')
  })

  it('os colegas têm stats fixos da build de benchmark, que não dependem dos discos da conta', () => {
    const inv = sampleInventory(3)
    const a = { ...base(), discs: [] as typeof inv.discs }
    const b = { ...base(), discs: inv.discs }
    const ta = benchmarkScenario(a, 'Ellen').teammates
    const tb = benchmarkScenario(b, 'Ellen').teammates
    expect(ta.length).toBe(2)
    expect(tb.map((t) => t.manual)).toEqual(ta.map((t) => t.manual))
    for (const t of ta) {
      expect(t.source).toBe('manual')
      expect(t.manual.atk).toBeGreaterThan(1000)
      expect(t.manual.crit_).toBeGreaterThan(0.2)
    }
  })

  it('o agente avaliado nunca é colega de si mesmo; a regra padrão (atacante: atordoador e suporte) fica de reserva para quem não tem regra própria', () => {
    expect(ruleTeammates('AgenteNovo').map((k) => AGENT_BY_KEY[k].specialty)).toEqual(['stun', 'support'])
    // todos os 62 agentes têm time próprio (Prydwen, 12/11/2026)
    expect(Object.keys(AGENT_BY_KEY).filter((k) => !ROLE_OVERRIDES[k])).toEqual([])
    expect(benchmarkScenario(base(), 'Ellen').teammates).toHaveLength(2)
    for (const k of Object.keys(AGENT_BY_KEY)) {
      const mates = ruleTeammates(k)
      expect(mates, k).not.toContain(k)
      expect(new Set(mates).size, k).toBe(mates.length)
    }
  })

  it('times recomendados: Claret, Severian (Game8) e Dialyn (Prydwen) recebem os colegas certos', () => {
    expect(ruleTeammates('Claret')).toEqual(['Roxy', 'Rina'])
    expect(ruleTeammates('Severian')).toEqual(['Norma', 'AstraYao'])
    expect(ruleTeammates('Dialyn')).toEqual(['YeShunguang', 'Sunna']) // guia 3.3 (confirmado em 14/11/2026)
    expect(ruleTeammates('Jane')).toEqual(['Yuzuha', 'Velina'])
    // times do Game8 (13/11/2026)
    expect(ruleTeammates('Ellen')).toEqual(['Lighter', 'AstraYao'])
    expect(ruleTeammates('Velina')).toEqual(['Promeia', 'Yuzuha'])
    expect(ruleTeammates('Phoenix')).toEqual(['Velina', 'Remielle'])
    // agentes sem condição de composição no kit
    expect(ruleTeammates('AstraYao')).toEqual(['Evelyn', 'Lycaon'])
    expect(ruleTeammates('Velina')).toEqual(['Promeia', 'Yuzuha'])
    // Norma (Ataque ou Ruptura, ou mesma facção) e Sunna (Ataque, ou mesma facção)
    expect(ruleTeammates('Norma').some((k) => ['attack', 'rupture'].includes(AGENT_BY_KEY[k].specialty))).toBe(true)
    expect(ruleTeammates('Sunna').some((k) => AGENT_BY_KEY[k].specialty === 'attack')).toBe(true)
    expect(benchmarkScenario(base(), 'Claret').teammates.map((t) => t.agentKey)).toEqual(['Roxy', 'Rina'])
  })

  it('todo time de ROLE_OVERRIDES existe, tem 2 colegas e cumpre ao menos uma condição de composição do kit', () => {
    const conds = (o: unknown, acc: [string, string][] = []): [string, string][] => {
      if (Array.isArray(o)) o.forEach((v) => conds(v, acc))
      else if (o && typeof o === 'object') {
        const tc = (o as { teamCount?: Record<string, string> }).teamCount
        if (tc) acc.push(...(Object.entries(tc) as [string, string][]))
        Object.values(o).forEach((v) => conds(v, acc))
      }
      return acc
    }
    for (const [k, roles] of Object.entries(ROLE_OVERRIDES)) {
      expect(AGENT_BY_KEY[k], k).toBeTruthy()
      expect(roles, k).toHaveLength(2)
      if (k === 'Remielle') continue
      const mates = ruleTeammates(k)
      expect(mates, k).toHaveLength(2)
      const need = conds(GENERATED_AGENTS[k]?.buffs)
      if (need.length === 0) continue
      const met = need.filter(([t, v]) => mates.some((m) => (t === 'assist' ? assistOf(m) : (AGENT_BY_KEY[m] as unknown as Record<string, string>)[t]) === v))
      expect(met.length, `${k}: ${mates.join(' + ')}`).toBeGreaterThan(0)
    }
  })

  it('regras por agente: Remielle usa 3 agentes de Anomalia; atacante usa atordoador e suporte', () => {
    const rem = ruleTeammates('Remielle')
    expect(rem).toHaveLength(2)
    expect(rem).not.toContain('Remielle')
    for (const k of rem) expect(AGENT_BY_KEY[k].specialty).toBe('anomaly')
    // time do Game8: Promeia + Velina, também de Anomalia (3 anomalias no time)
    expect(teamRuleText('Remielle')).toBe('Promeia + Velina')
    // Ellen (Game8): Lighter (atordoador) e Astra Yao (suporte)
    const ellen = ruleTeammates('Ellen').map((k) => AGENT_BY_KEY[k].specialty)
    expect(ellen).toEqual(['stun', 'support'])
    // o cenário usa a regra do agente, e cada agente tem o seu time
    expect(benchmarkScenario(base(), 'Remielle').teammates.map((t) => t.agentKey)).toEqual(rem)
    expect(benchmarkScenario(base(), 'Ellen').teammates.map((t) => t.agentKey)).not.toEqual(rem)
  })

  it('o time editado de um agente não muda o de outro', () => {
    const edited = { ...base(), benchByAgent: { Ellen: { team: [], bangboo: { name: '', buffs: [] } } } }
    expect(benchmarkScenario(edited, 'Ellen').teammates).toHaveLength(0)
    expect(benchmarkScenario(edited, 'Jane').teammates.length).toBeGreaterThan(0)
  })

  it('a nota de um agente não muda com os discos que os colegas têm na conta', () => {
    const inv = sampleInventory(5)
    const ellen = inv.discs.filter((d) => d.location === 'Ellen')
    expect(ellen.length).toBeGreaterThan(0)
    const withOthers = evaluateAgent({ ...base(), discs: inv.discs }, 'Ellen')
    const onlyEllen = evaluateAgent({ ...base(), discs: ellen }, 'Ellen')
    expect(withOthers.score!.normalized).toBeCloseTo(onlyEllen.score!.normalized, 9)
  })

  it('stats de benchmark de um agente de suporte: ATK e Taxa Crít. razoáveis e set de time só se tiver', () => {
    const b = benchStatsFor(base(), 'AstraYao', null)
    expect(b.stats.atkInitial).toBeGreaterThan(1500)
    expect(b.stats.crit_).toBeLessThanOrEqual(1.5)
  })

  it('o Bangboo está fora do cenário por enquanto: bônus salvos não mudam o dano', () => {
    const inv = sampleInventory(5)
    const discs = inv.discs.filter((d) => d.location === 'Ellen')
    const none = evaluateAgent({ ...base(), discs }, 'Ellen')
    const withBb = { ...base(), discs, benchByAgent: { Ellen: { team: ruleTeam('Ellen'), bangboo: { name: 'Teste', buffs: [{ id: 'x', label: 'ATK', stat: 'c_atk_' as const, value: 0.3 }] } } } }
    const sc = benchmarkScenario(withBb, 'Ellen')
    expect(sc.manualBuffs).toEqual([])
    expect(evaluateAgent(withBb, 'Ellen').detail!.total).toBeCloseTo(none.detail!.total, 6)
  })

  it('Remielle: o ATK do time é 6% / 12% / 40% do ATK inicial com 1 / 2 / 3 agentes de Anomalia (regra de 3 anomalias = 40%)', () => {
    const pct = (team: string[]) => {
      const kit = resolveKit('Remielle', null, undefined, { ...DEFAULT_KIT_OPTIONS, team: team.map((k) => AGENT_BY_KEY[k]) })
      return kit.lines.find((l) => l.conversion)?.conversion?.b
    }
    expect(pct(['Remielle', 'Lycaon', 'AstraYao'])).toBeCloseTo(0.06, 9)
    expect(pct(['Remielle', 'Vivian', 'AstraYao'])).toBeCloseTo(0.12, 9)
    expect(pct(['Remielle', 'Vivian', 'Burnice'])).toBeCloseTo(0.4, 9)
    // no cenário de referência a regra monta o time de 3 anomalias
    const sc = benchmarkScenario(stateFor(base(), 'Remielle'), 'Remielle')
    expect(kitFor(sc).lines.find((l) => l.conversion)?.conversion?.b).toBeCloseTo(0.4, 9)
  })

  it('Sunna no time de um Atacante: o Cat Gaze entra no combo da nota como golpe extra', () => {
    const withSunna = { ...base(), benchByAgent: { Ellen: { team: [benchTeammate('Sunna')], bangboo: { name: '', buffs: [] } } } }
    const sc = benchmarkScenario(withSunna, 'Ellen')
    const rows = buildInput(sc, teamContext(sc)).rows
    expect(rows.some((r) => r.label === 'Cat Gaze (Sunna)')).toBe(true)
    const without = buildInput(benchmarkScenario(base(), 'Ellen'), teamContext(benchmarkScenario(base(), 'Ellen'))).rows
    expect(without.some((r) => r.label === 'Cat Gaze (Sunna)')).toBe(false)
  })

  it('o set 4p escolhido para o colega vale na build de benchmark dele', () => {
    const team = DISC_SETS.find((x) => x.four.some((e) => e.scope === 'team'))!
    const other = DISC_SETS.find((x) => x.key !== team.key && !x.four.some((e) => e.scope === 'team'))!
    expect(benchStatsFor(base(), 'AstraYao', null, undefined, { four: team.key }).fourSet).toBe(team.key)
    expect(benchStatsFor(base(), 'AstraYao', null, undefined, { four: other.key }).fourSet).toBeNull()
  })

  it('Norma no M6: os mísseis entram no combo da nota; sem o M6, não', () => {
    const rowsAt = (m: number) => {
      const st = { ...base(), progressByAgent: { ...base().progressByAgent, Norma: { ...MAX_PROGRESS, mindscape: m } } }
      const sc = benchmarkScenario(stateFor(st, 'Norma'), 'Norma')
      return buildInput(sc, teamContext(sc)).rows.map((r) => r.label)
    }
    expect(rowsAt(6)).toContain('Mísseis do M6 (8 × 200%)')
    expect(rowsAt(5)).not.toContain('Mísseis do M6 (8 × 200%)')
  })

  it('Promeia no time da Velina: os Abloom dela ignoram 40% de DEF no combo da nota, e a Windswept não', () => {
    const withPromeia = { ...base(), benchByAgent: { Velina: { team: [benchTeammate('Promeia')], bangboo: { name: '', buffs: [] } } } }
    const rows = (st: typeof withPromeia) => {
      const sc = benchmarkScenario(stateFor(st, 'Velina'), 'Velina')
      return buildInput(sc, teamContext(sc)).rows
    }
    const abl = rows(withPromeia).filter((r) => r.label.startsWith('Abloom'))
    expect(abl.length).toBeGreaterThan(0)
    for (const r of abl) expect(r.defIgn).toBeCloseTo(0.4, 9)
    expect(rows(withPromeia).find((r) => r.label.startsWith('Windswept'))!.defIgn ?? 0).toBe(0)
    const none = { ...base(), benchByAgent: { Velina: { team: [], bangboo: { name: '', buffs: [] } } } }
    for (const r of rows(none).filter((r) => r.label.startsWith('Abloom'))) expect(r.defIgn ?? 0).toBe(0)
  })

  it('Promeia no time da Vivian: o Abloom da Vivian também ignora 40% de DEF', () => {
    const rowsFor = (team: string[]) => {
      const st = { ...base(), benchByAgent: { Vivian: { team: team.map((k) => benchTeammate(k)), bangboo: { name: '', buffs: [] } } } }
      const sc = benchmarkScenario(stateFor(st, 'Vivian'), 'Vivian')
      return buildInput(sc, teamContext(sc)).rows
    }
    const withP = rowsFor(['Promeia']).filter((r) => r.abloom)
    expect(withP.length).toBeGreaterThan(0)
    for (const r of withP) expect(r.defIgn).toBeCloseTo(0.4, 9)
    expect(rowsFor([]).filter((r) => r.abloom).every((r) => !r.defIgn)).toBe(true)
  })

  it('Jane: o disco 6 é medido pela build inteira (ATK% ou Maestria) e a combinação viável do jogador vira a referência', () => {
    const jane = sampleInventory(5).discs.filter((d) => d.location === 'Jane')
    expect(jane.length).toBe(6)
    // mains do disco 4 e 5 dentro das listas recomendadas; só o 6 muda
    const mains = { '4': 'anomProf', '5': 'pen_', '6': '' } as const
    const withMain = (m: 'atk_' | 'anomMas_') =>
      jane.map((d) => {
        const main = d.slotKey === '6' ? m : d.slotKey === '4' || d.slotKey === '5' ? mains[d.slotKey] : null
        return main ? { ...d, mainStatKey: main, substats: d.substats.filter((x) => x.key !== (main as string)) } : d
      })
    const res = (m: 'atk_' | 'anomMas_', anomalyRotation = 0) => evaluateAgent({ ...base(), anomalyRotation, discs: withMain(m) }, 'Jane').score!
    const a = res('atk_')
    const b = res('anomMas_')
    for (const [name, sc] of [['atk_', a], ['anomMas_', b]] as const) {
      const d6 = sc.discs.find((d) => d.disc.slotKey === '6')!
      expect(sc.archetype.playerMains['6'], name).toBe(name)
      // mainRatio e o ganho da melhor alternativa são a mesma medida
      expect(d6.mainRatio, name).toBeCloseTo(1 / (1 + d6.mainAltGain), 9)
      expect(['best', 'equivalent', 'better']).toContain(d6.mainVerdict)
      // combinação viável e diferente da melhor: a referência usa as mains do jogador
      if (sc.archetype.viable) expect(sc.benchmark.mains['6'], name).toBe(name)
      expect(sc.archetype.ratio, name).toBeLessThanOrEqual(1 + 1e-9)
    }
    // Maestria vale por acúmulo de anomalia, que o dano por golpe não mede: a nota não pune a escolha e usa as suas mains como referência
    const d6b = b.discs.find((d) => d.disc.slotKey === '6')!
    expect(d6b.mainUnmeasured).toBe(true)
    expect(b.archetype.viable).toBe(true)
    expect(b.benchmark.mains['6']).toBe('anomMas_')
    expect(a.discs.find((d) => d.disc.slotKey === '6')!.mainUnmeasured).toBe(false)
    // as duas mains do disco 6 estão entre as recomendadas (Prydwen: Maestria; lista antiga: ATK%)
    expect(a.discs.find((d) => d.disc.slotKey === '6')!.mainRecommended).toBe(true)
    expect(b.discs.find((d) => d.disc.slotKey === '6')!.mainRecommended).toBe(true)
    // quando uma delas é pior na build inteira, a outra aparece como a melhor alternativa dela
    const worse = a.archetype.ratio < b.archetype.ratio ? a : b
    const d6 = worse.discs.find((d) => d.disc.slotKey === '6')!
    if (worse.archetype.ratio < 0.999) expect(d6.mainAltGain).toBeGreaterThan(0)
  })

  it('combo vazio no otimizador faz fallback para defaultRows em stateFor/evaluateAgent/benchStatsFor sem quebrar', () => {
    const inv = sampleInventory(3)
    const st = {
      ...base(),
      agentKey: 'Trigger',
      discs: inv.discs,
      rowsByAgent: { Trigger: [], Ellen: [] },
    }
    const ev = evaluateAgent(st, 'Trigger')
    expect(ev.error).toBeNull()
    expect(benchStatsFor(st, 'Trigger', null).stats.impact).toBeGreaterThan(0)
    const evEllen = evaluateAgent({ ...st, agentKey: 'Ellen' }, 'Ellen')
    expect(evEllen.error).toBeNull()
    expect(evEllen.detail!.total).toBeGreaterThan(0)
  })
})
