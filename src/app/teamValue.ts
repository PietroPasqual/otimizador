import { aftershockRowsOf } from '../games/zzz/aftershock'
import { F } from '../games/zzz/calc'
import { AGENT_BY_KEY, defaultWengineFor } from '../games/zzz/data'
import { recommendedFor } from '../games/zzz/kit'
import type { StatKey } from '../games/zzz/layout'
import { describeDiscs, prepareZzz } from '../games/zzz/problem'
import { benchmarkReference, makeFullEvaluator } from '../games/zzz/score'
import { SET_BY_KEY } from '../games/zzz/sets'
import { computeTeammate, emptyManualStats, type TeammateConfig } from '../games/zzz/team'
import { benchTeammate, ruleTeammates } from '../games/zzz/teamRules'
import type { TeammateStats } from '../games/zzz/kits'
import type { Disc, FinalStat } from '../games/zzz/types'
import type { AppState } from '../state/store'
import { benchEnemy, benchmarkScenario, benchSetupFor, benchStatsFor, playerStatsFor } from './benchmark'
import { stateFor } from './evaluate'
import { buildInput, teamContext } from './optimize'

/**
 * Valor de um agente de suporte, atordoamento ou defesa no time: o dano dele próprio não é a função dele, os buffs são.
 * Mede o dano do combo de um atacante de referência (a build de benchmark dele, no cenário de referência) em três times:
 * sem o agente, com o agente na build do jogador e com o agente na build de benchmark. Os buffs do agente (ATK do time,
 * Dano Crít., ignorar DEF...) dependem dos stats dele, então a build do jogador muda o que o atacante recebe.
 */
export const TEAM_VALUE_SPECIALTIES = ['support', 'stun', 'defense']

export interface TeamValueBuff {
  label: string
  stat?: StatKey
  value: number
  /** Efeito só de certos golpes (dano do atacante nesses golpes). */
  row?: boolean
}

export interface TeamValue {
  carryKey: string
  carryName: string
  /** Dano do combo do atacante sem o agente, com a sua build e com a build de benchmark do agente. */
  none: number
  player: number
  bench: number
  /** Ganho de dano do atacante: com a sua build / com a de benchmark. */
  gainPlayer: number
  gainBench: number
  /** Contribuição da sua build / contribuição da build de benchmark (1 = igual ao benchmark). */
  ofBench: number
  buffs: TeamValueBuff[]
  playerStats: TeammateStats
  /**
   * Dano de Aftershock do próprio agente fora de campo (Trigger, Pulchra, Ju Fufu), já somado em `player` e `bench`: não é buff, é dano
   * dele. Com os stats dele (solo, sem buffs de time), nas linhas do aftershock.json, nas duas pontas da comparação. null sem Aftershock.
   */
  offField: { player: number; bench: number } | null
}

const cache = new Map<string, TeamValue | null>()

const discSignature = (discs: Disc[]) => discs.map((d) => `${d.id}:${d.setKey}:${d.level}:${d.mainStatKey}:${d.substats.map((s) => `${s.key}${s.upgrades}`).join('')}`).join('|')

const isCarry = (k: string) => ['attack', 'anomaly', 'rupture', 'armorer'].includes(AGENT_BY_KEY[k]?.specialty ?? '')

/** O atacante (carry) e o outro colega do valor no time: os forçados ou os do time que está na tela (o editado ou o da regra do agente). */
function carryAndOther(state: AppState, agentKey: string, forced?: { carry: string; other: string | null }): { carryKey: string; otherKey: string | null } | null {
  const selected = benchSetupFor(state, agentKey).team.map((t) => t.agentKey).filter((k): k is string => !!k && k !== agentKey && !!AGENT_BY_KEY[k])
  const carryKey = forced?.carry ?? selected.find(isCarry) ?? ruleTeammates(agentKey).find(isCarry)
  if (!carryKey || !AGENT_BY_KEY[carryKey]) return null
  const otherKey = forced ? forced.other : (selected.find((k) => k !== carryKey) ?? ruleTeammates(carryKey).find((k) => k !== agentKey && k !== carryKey) ?? null)
  return { carryKey, otherKey }
}

/** O cenário do valor no time: dano do combo do atacante (com a build de benchmark dele fixa) para cada versão do agente no time. */
function scenarioFor(state: AppState, agentKey: string, carryKey: string, otherKey: string | null) {
  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(AGENT_BY_KEY[agentKey])
  const mindscape = prog?.mindscape ?? 0
  const refine = prog?.wenginePhase ?? 1
  const asMate = (patch: Partial<TeammateConfig>): TeammateConfig => ({ ...benchTeammate(agentKey), wengineKey, mindscape, refine, ...patch })
  const other = otherKey ? [{ ...benchTeammate(otherKey) }] : []

  const prepFor = (team: TeammateConfig[]) => {
    const st = stateFor({ ...state, benchByAgent: { ...state.benchByAgent, [carryKey]: { team, bangboo: { name: '', buffs: [] } } } }, carryKey)
    const sc = benchmarkScenario(st, carryKey)
    const ctx = teamContext(sc)
    return { prep: prepareZzz({ ...buildInput(sc, ctx), discs: [] }), ctx }
  }
  const none = prepFor(other)
  // build de benchmark do atacante, fixa: o que varia entre os times são só os buffs do agente
  const { full } = benchmarkReference(none.prep, recommendedFor(carryKey))
  const delta = Float64Array.from(full, (v, i) => v - none.prep.config.constants[i])
  const dmg = (prep: ReturnType<typeof prepFor>['prep']) => makeFullEvaluator(prep.config)(Float64Array.from(prep.config.constants, (c, i) => c + delta[i]))
  return {
    wengineKey,
    prog,
    vNone: dmg(none.prep),
    /** Dano do atacante com o agente de stats `stats` (e o 4p de time `teamSet`) no time. */
    withStats: (stats: TeammateStats, teamSet: string | null) => {
      const side = prepFor([asMate({ source: 'manual', manual: stats, manualFourSet: teamSet }), ...other])
      return { v: dmg(side.prep), ctx: side.ctx }
    },
    withBench: () => dmg(prepFor([asMate({ source: 'benchmark' }), ...other]).prep),
  }
}

let rowId = 0

/**
 * Dano de Aftershock fora de campo do agente na sua build e na de benchmark, pelos stats dele (as linhas do aftershock.json, nunca o combo
 * on-field, que é dano do próprio agente e não entra no Valor no time). Solo e sem buffs de time, igual nas duas pontas, então só a build muda.
 */
function offFieldDamage(state: AppState, agentKey: string, wengineKey: string, discs: Disc[], progress?: AppState['progressByAgent'][string]): { player: number; bench: number } | null {
  const rows = aftershockRowsOf(agentKey, () => `off-${rowId++}`)
  if (!rows.length) return null
  const solo: AppState = { ...state, mode: 'solo', manualBuffs: [], enemy: benchEnemy(state), progressByAgent: progress ? { ...state.progressByAgent, [agentKey]: progress } : state.progressByAgent }
  const base = { ...stateFor(solo, agentKey), wengineKey }
  const s = { ...base, rowsByAgent: { ...base.rowsByAgent, [agentKey]: rows } }
  const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
  const player = describeDiscs(prep, discs).total
  // a build de benchmark é a do combo completo (a mesma de benchStatsFor e do resto do Valor no time), não uma otimizada só para o Aftershock
  const whole = prepareZzz({ ...buildInput(base, teamContext(base)), discs: [] })
  const { full } = benchmarkReference(whole, recommendedFor(agentKey))
  const evalOff = makeFullEvaluator(prep.config)
  const bench = evalOff(Float64Array.from(prep.config.constants, (c, i) => c + (full[i] - whole.config.constants[i])))
  return player > 0 || bench > 0 ? { player, bench } : null
}

/** Valor do agente no time com os discos equipados dele; null se o agente não é de suporte, atordoamento ou defesa ou não dá buff relevante. */
export function teamValue(state: AppState, agentKey: string, discs: Disc[], forced?: { carry: string; other: string | null }): TeamValue | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty) || !discs.length) return null
  const mates = carryAndOther(state, agentKey, forced)
  if (!mates) return null
  const { carryKey, otherKey } = mates

  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const key = JSON.stringify([agentKey, carryKey, otherKey, discSignature(discs), prog?.mindscape ?? 0, prog?.wenginePhase ?? 1, wengineKey, state.anomalyRotation, state.energyLimit, state.stunModel, state.stunBar, state.stunWindow, forced ? 'f' : ''])
  if (cache.has(key)) return cache.get(key)!

  const info = computeTeammate({ agentKey, wengineKey, source: 'equipped', manual: emptyManualStats(), manualFourSet: null }, discs, prog)
  const playerStats = info ? playerStatsFor(state, agentKey, wengineKey, discs, prog) : emptyManualStats()
  const teamSet = info?.fourSets.find((k) => SET_BY_KEY[k]?.four.some((e) => e.scope === 'team')) ?? null
  const sc = scenarioFor(state, agentKey, carryKey, otherKey)
  const vNone = sc.vNone
  const playerSide = sc.withStats(playerStats, teamSet)
  // o Aftershock do próprio agente (dano fora de campo) soma dos dois lados: na sua build e na de benchmark; sem o agente (vNone) é zero
  const off = offFieldDamage(state, agentKey, wengineKey, discs, prog)
  const vPlayer = playerSide.v + (off?.player ?? 0)
  const vBench = sc.withBench() + (off?.bench ?? 0)

  const buffs: TeamValueBuff[] = playerSide.ctx.lines
    .filter((l) => l.source === agent.name && l.value)
    .map((l) => ({ label: l.label, stat: l.stat, value: l.value, row: !!l.row }))
  const out: TeamValue | null =
    vNone > 0 && vBench > vNone * 1.001
      ? {
          carryKey,
          carryName: AGENT_BY_KEY[carryKey].name,
          none: vNone,
          player: vPlayer,
          bench: vBench,
          gainPlayer: vPlayer / vNone - 1,
          gainBench: vBench / vNone - 1,
          ofBench: (vPlayer - vNone) / (vBench - vNone),
          buffs,
          playerStats,
          offField: off,
        }
      : null
  if (cache.size > 600) cache.clear()
  cache.set(key, out)
  return out
}

/**
 * Pesos do objetivo substituto da busca por Valor no time: quanto cada stat final do agente rende de dano ao atacante, medido por
 * diferenças finitas em torno da build de benchmark (a 60%, 85% e 100% dos stats dela, para não parar num teto do kit, como o ATK
 * que a Astra Yao dá até 1.200). Pesos negativos viram 0. Não vê o 4p de time (Astral Voice etc.): quem trata disso é a busca.
 */
export function teamValueWeights(state: AppState, agentKey: string): { carryKey: string; weights: { f: number; stat: FinalStat; w: number }[] } | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty)) return null
  const mates = carryAndOther(state, agentKey)
  if (!mates) return null
  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const key = JSON.stringify(['w', agentKey, mates, prog?.mindscape ?? 0, prog?.wenginePhase ?? 1, wengineKey, state.anomalyRotation, state.stunModel, state.stunBar, state.stunWindow])
  if (weightsCache.has(key)) return weightsCache.get(key)!
  const sc = scenarioFor(state, agentKey, mates.carryKey, mates.otherKey)
  const bench = benchStatsFor(state, agentKey, wengineKey, prog)
  const keys = Object.keys(bench.stats) as (keyof TeammateStats)[]
  const acc: Record<string, number> = {}
  for (const scale of [0.6, 0.85, 1]) {
    const at = Object.fromEntries(keys.map((k) => [k, bench.stats[k] * scale])) as unknown as TeammateStats
    const v0 = sc.withStats(at, bench.fourSet).v
    for (const k of keys) {
      const step = Math.max(Math.abs(at[k]) * 0.1, 1)
      const v1 = sc.withStats({ ...at, [k]: at[k] + step }, bench.fourSet).v
      acc[k] = (acc[k] ?? 0) + Math.max(0, (v1 - v0) / step) / 3
    }
  }
  const map: Partial<Record<keyof TeammateStats, { f: number; stat: FinalStat }>> = {
    atkInitial: { f: F.atkInitial, stat: 'atk' },
    atk: { f: F.atk, stat: 'atk' },
    hpInitial: { f: F.hpInitial, stat: 'hp' },
    hp: { f: F.hp, stat: 'hp' },
    def: { f: F.def, stat: 'def' },
    crit_: { f: F.crit_, stat: 'crit_' },
    crit_dmg_: { f: F.crit_dmg_, stat: 'crit_dmg_' },
    pen_: { f: F.pen_, stat: 'pen_' },
    anomProf: { f: F.anomProf, stat: 'anomProf' },
    anomMas: { f: F.anomMas, stat: 'anomMas' },
    impact: { f: F.impact, stat: 'impact' },
  }
  const weights = keys.flatMap((k) => (map[k] && acc[k] > 0 ? [{ ...map[k]!, w: acc[k] }] : []))
  const out = weights.length ? { carryKey: mates.carryKey, weights } : null
  weightsCache.set(key, out)
  return out
}

const weightsCache = new Map<string, ReturnType<typeof teamValueWeights>>()

/**
 * Valor do agente para cada atacante dos times do guia 3.3 (além do atacante da regra): o mesmo cálculo, trocando o atacante e o
 * outro colega pelos do time do guia. Ordenado do maior para o menor ganho com a build de benchmark.
 */
export function teamValueByCarry(state: AppState, agentKey: string, discs: Disc[], teams: string[][]): TeamValue[] {
  const seen = new Set<string>()
  const out: TeamValue[] = []
  for (const t of teams) {
    const mates = t.filter((k) => k !== agentKey && AGENT_BY_KEY[k])
    const carry = mates.find((k) => ['attack', 'anomaly', 'rupture', 'armorer'].includes(AGENT_BY_KEY[k].specialty))
    if (!carry || seen.has(carry)) continue
    seen.add(carry)
    const tv = teamValue(state, agentKey, discs, { carry, other: mates.find((k) => k !== carry) ?? null })
    if (tv) out.push(tv)
  }
  return out.sort((a, b) => b.gainBench - a.gainBench)
}
