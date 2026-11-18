import { aftershockRowsOf } from '../games/zzz/aftershock'
import { F } from '../games/zzz/calc'
import { AGENT_BY_KEY, defaultWengineFor } from '../games/zzz/data'
import { recommendedFor } from '../games/zzz/kit'
import { IDX, type StatKey } from '../games/zzz/layout'
import { describeDiscs, prepareZzz } from '../games/zzz/problem'
import { benchmarkReference, makeFullEvaluator } from '../games/zzz/score'
import { SET_BY_KEY } from '../games/zzz/sets'
import type { TeammateConfig } from '../games/zzz/team'
import { benchTeammate, ruleTeammates } from '../games/zzz/teamRules'
import type { TeammateStats } from '../games/zzz/kits'
import type { Disc, FinalStat } from '../games/zzz/types'
import type { AppState } from '../state/store'
import { benchEnemy, benchmarkScenario, benchSetupFor, benchStatsFor, preparePlayerStats } from './benchmark'
import { evaluationKey, stateFor } from './evaluate'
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

const NO_DISCS: Disc[] = []
const cache = new Map<string, TeamValue | null>()
const carryBaseCache = new Map<string, { vNone: number; delta: Float64Array }>()

const discSignature = (discs: Disc[]) => discs.map((d) => `${d.id}:${d.setKey}:${d.level}:${d.mainStatKey}:${d.substats.map((s) => `${s.key}${s.upgrades}`).join('')}`).join('|')

export const isCarry = (k: string) => ['attack', 'anomaly', 'rupture', 'armorer'].includes(AGENT_BY_KEY[k]?.specialty ?? '')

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
  const baseKey = `${evaluationKey({ ...stateFor(state, carryKey), discs: NO_DISCS }, carryKey)}|${otherKey ?? ''}`
  let base = carryBaseCache.get(baseKey)
  if (!base) {
    const none = prepFor(other)
    // build de benchmark do atacante, fixa: o que varia entre os times são só os buffs do agente
    const { full } = benchmarkReference(none.prep, recommendedFor(carryKey))
    const delta = Float64Array.from(full, (v, i) => v - none.prep.config.constants[i])
    const vNone = makeFullEvaluator(none.prep.config)(Float64Array.from(none.prep.config.constants, (c, i) => c + delta[i]))
    if (carryBaseCache.size > 120) carryBaseCache.clear()
    base = { vNone, delta }
    carryBaseCache.set(baseKey, base)
  }
  const { vNone, delta } = base
  const dmg = (prep: ReturnType<typeof prepFor>['prep']) => makeFullEvaluator(prep.config)(Float64Array.from(prep.config.constants, (c, i) => c + delta[i]))
  return {
    wengineKey,
    prog,
    vNone,
    /** Dano do atacante com o agente de stats `stats` (e o 4p de time `teamSet`) no time. */
    withStats: (stats: TeammateStats, teamSet: string | null) => {
      const side = prepFor([asMate({ source: 'manual', manual: stats, manualFourSet: teamSet }), ...other])
      return { v: dmg(side.prep), ctx: side.ctx }
    },
    withBench: () => dmg(prepFor([asMate({ source: 'benchmark' }), ...other]).prep),
  }
}


/**
 * O cenário do Aftershock fora de campo do agente: as linhas do aftershock.json (nunca o combo on-field, que é dano do próprio agente) com os
 * stats dele em solo e sem buffs de time, iguais para a build avaliada e a de benchmark. A build de benchmark é a do combo completo (a mesma de
 * `benchStatsFor` e do resto do Valor no time), não uma otimizada só para o Aftershock. null se o agente não tem Aftershock.
 */
function offFieldScenario(state: AppState, agentKey: string, wengineKey: string, progress?: AppState['progressByAgent'][string]) {
  const rows = aftershockRowsOf(agentKey, () => `off-${rowId++}`)
  if (!rows.length) return null
  const solo: AppState = { ...state, mode: 'solo', manualBuffs: [], enemy: benchEnemy(state), progressByAgent: progress ? { ...state.progressByAgent, [agentKey]: progress } : state.progressByAgent }
  const base = { ...stateFor(solo, agentKey), wengineKey }
  const s = { ...base, rowsByAgent: { ...base.rowsByAgent, [agentKey]: rows } }
  const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
  const whole = prepareZzz({ ...buildInput(base, teamContext(base)), discs: [] })
  const { full } = benchmarkReference(whole, recommendedFor(agentKey))
  const evalOff = makeFullEvaluator(prep.config)
  /** Vetor de stats em `f` (0 a 1) do caminho entre os stats base e a build de benchmark. */
  const at = (f: number) => Float64Array.from(prep.config.constants, (c, i) => c + f * (full[i] - whole.config.constants[i]))
  return { prep, evalOff, at }
}

/** Stat final do agente, o stat em combate (fixo) que o move sem passar por conversões e o tamanho do passo da diferença finita. */
const OFF_STEPS: { f: number; stat: FinalStat; raw: StatKey; step: number }[] = [
  { f: F.atk, stat: 'atk', raw: 'c_atk', step: 100 },
  { f: F.hp, stat: 'hp', raw: 'c_hp', step: 500 },
  { f: F.def, stat: 'def', raw: 'c_def', step: 50 },
  { f: F.crit_, stat: 'crit_', raw: 'c_crit_', step: 0.02 },
  { f: F.crit_dmg_, stat: 'crit_dmg_', raw: 'c_crit_dmg_', step: 0.04 },
  { f: F.pen_, stat: 'pen_', raw: 'c_pen_', step: 0.02 },
  { f: F.anomProf, stat: 'anomProf', raw: 'c_anomProf', step: 20 },
  { f: F.anomMas, stat: 'anomMas', raw: 'c_anomMas', step: 20 },
  { f: F.impact, stat: 'impact', raw: 'c_impact', step: 10 },
]

/** Passo de diferença finita nos stats percentuais de TeammateStats (evita saltar +100 p.p. acima dos tetos de Taxa Crít./PEN%). */
const TEAM_STAT_STEP: Partial<Record<keyof TeammateStats, number>> = {
  crit_: 0.02,
  crit_dmg_: 0.04,
  pen_: 0.02,
  enerRegenInitial: 0.1,
  enerRegen: 0.1,
  dazeInc_: 0.05,
}

/**
 * Quanto cada stat final do agente rende de dano de Aftershock fora de campo (diferenças finitas a 60%, 85% e 100% da build de benchmark, como
 * os pesos do dano ao atacante, para não parar num teto como o de 100% de Taxa Crít.). Mesma unidade (dano na rotação) que os pesos do atacante,
 * então os dois somam, como `player` soma os dois danos.
 */
function offFieldWeights(state: AppState, agentKey: string, wengineKey: string, progress?: AppState['progressByAgent'][string]): Map<number, { stat: FinalStat; w: number }> {
  const out = new Map<number, { stat: FinalStat; w: number }>()
  const sc = offFieldScenario(state, agentKey, wengineKey, progress)
  if (!sc) return out
  for (const f of [0.6, 0.85, 1]) {
    const v0 = sc.evalOff(sc.at(f))
    for (const o of OFF_STEPS) {
      const v = sc.at(f)
      v[IDX[o.raw]] += o.step
      const g = Math.max(0, (sc.evalOff(v) - v0) / o.step) / 3
      if (g > 0) out.set(o.f, { stat: o.stat, w: (out.get(o.f)?.w ?? 0) + g })
    }
  }
  return out
}

let rowId = 0

function teamFourSetFromDiscs(discs: Disc[]): string | null {
  const counts = new Map<string, number>()
  for (const d of discs) {
    const n = (counts.get(d.setKey) ?? 0) + 1
    if (n >= 4 && (d.setKey === 'ShockstarDisco' || SET_BY_KEY[d.setKey]?.four.some((e) => e.scope === 'team'))) return d.setKey
    counts.set(d.setKey, n)
  }
  return null
}

/**
 * Prepara o avaliador de Valor no time para avaliar várias combinações de discos do mesmo agente sem reconstruir o cenário do atacante,
 * a build de benchmark dele nem o cenário de Aftershock a cada candidato (usado na Etapa 2 de `optimizeTeam`).
 */
export function teamValueEvaluator(state: AppState, agentKey: string, forced?: { carry: string; other: string | null }): ((discs: Disc[]) => TeamValue | null) | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty)) return null
  const mates = carryAndOther(state, agentKey, forced)
  if (!mates) return null
  const { carryKey, otherKey } = mates
  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const sc = scenarioFor(state, agentKey, carryKey, otherKey)
  const vNone = sc.vNone
  if (!(vNone > 0)) return null
  const offSc = offFieldScenario(state, agentKey, wengineKey, prog)
  const offBench = offSc ? offSc.evalOff(offSc.at(1)) : 0
  const vBench = sc.withBench() + offBench
  if (!(vBench > vNone * 1.001)) return null
  const statsOf = preparePlayerStats(state, agentKey, wengineKey, prog)

  return (discs: Disc[]): TeamValue | null => {
    if (!discs.length) return null
    const playerStats = statsOf(discs)
    const teamSet = teamFourSetFromDiscs(discs)
    const playerSide = sc.withStats(playerStats, teamSet)
    const offPlayer = offSc ? describeDiscs(offSc.prep, discs).total : 0
    const off = offSc && (offPlayer > 0 || offBench > 0) ? { player: offPlayer, bench: offBench } : null
    const vPlayer = playerSide.v + (off?.player ?? 0)
    const buffs: TeamValueBuff[] = playerSide.ctx.lines
      .filter((l) => l.source === agent.name && l.value)
      .map((l) => ({ label: l.label, stat: l.stat, value: l.value, row: !!l.row }))
    return {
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
  }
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

  const evalFn = teamValueEvaluator(state, agentKey, forced)
  const out = evalFn ? evalFn(discs) : null
  if (cache.size > 600) cache.clear()
  cache.set(key, out)
  return out
}

/**
 * Pesos do objetivo substituto da busca por Valor no time: quanto cada stat final do agente rende de dano ao atacante, medido por
 * diferenças finitas em torno da build de benchmark (a 60%, 85% e 100% dos stats dela, para não parar num teto do kit, como o ATK
 * que a Astra Yao dá até 1.200). Pesos negativos viram 0. Não vê o 4p de time (Astral Voice etc.): quem trata disso é a busca.
 */
export function teamValueWeights(
  state: AppState,
  agentKey: string,
  opts: { offField?: boolean; forced?: { carry: string; other: string | null } } = {},
): { carryKey: string; weights: { f: number; stat: FinalStat; w: number }[] } | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty)) return null
  const mates = carryAndOther(state, agentKey, opts.forced)
  if (!mates) return null
  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const key = JSON.stringify(['w', opts.offField !== false, agentKey, mates, prog?.mindscape ?? 0, prog?.wenginePhase ?? 1, wengineKey, state.anomalyRotation, state.energyLimit, state.stunModel, state.stunBar, state.stunWindow])
  if (weightsCache.has(key)) return weightsCache.get(key)!
  const sc = scenarioFor(state, agentKey, mates.carryKey, mates.otherKey)
  const bench = benchStatsFor(state, agentKey, wengineKey, prog)
  const keys = Object.keys(bench.stats) as (keyof TeammateStats)[]
  const acc: Record<string, number> = {}
  for (const scale of [0.6, 0.85, 1]) {
    const at = Object.fromEntries(keys.map((k) => [k, (bench.stats[k] ?? 0) * scale])) as unknown as TeammateStats
    const v0 = sc.withStats(at, bench.fourSet).v
    for (const k of keys) {
      const cur = at[k] ?? 0
      const step = TEAM_STAT_STEP[k] ?? Math.max(Math.abs(cur) * 0.1, 10)
      const v1 = sc.withStats({ ...at, [k]: cur + step }, bench.fourSet).v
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
    enerRegenInitial: { f: F.enerRegenInitial, stat: 'enerRegen' },
    enerRegen: { f: F.enerRegen, stat: 'enerRegen' },
    dazeInc_: { f: F.dazeInc, stat: 'impact' },
  }
  // + o Aftershock do próprio agente (Trigger, Pulchra, Ju Fufu): a etapa 2 já o soma em `player`, e sem ele aqui a etapa 1 nem acharia builds ofensivas
  const merged = new Map<number, { stat: FinalStat; w: number }>()
  for (const k of keys) if (map[k] && acc[k] > 0) merged.set(map[k]!.f, { stat: map[k]!.stat, w: (merged.get(map[k]!.f)?.w ?? 0) + acc[k] })
  for (const [f, x] of opts.offField === false ? [] : offFieldWeights(state, agentKey, wengineKey, prog)) merged.set(f, { stat: x.stat, w: (merged.get(f)?.w ?? 0) + x.w })
  const weights = [...merged].map(([f, x]) => ({ f, stat: x.stat, w: x.w }))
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
