import type { SolverProblem } from '../../core/types'
import { type BaseStats, type Conversion, describeFull, type ResolvedRow, type ZzzEvalConfig } from './calc'
import { comboBuildup } from './anomaly'
import { isDotAnomaly, thresholdFor } from './anomalyMath'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from './data'
import { discStats } from './discs'
import { type AgentProgress, agentStatsAt, wengineStatsAt } from './level'
import { attrDmgKey, FULL_DIMS, IDX, STAT_KEYS, type StatKey, typeDmgKey } from './layout'
import { DISC_SETS, effectMultiplier, type EffectContext, SET_INDEX } from './sets'
import {
  type AgentData,
  type ComboRow,
  type CritMode,
  DISC_SLOTS,
  type Disc,
  type DiscMainKey,
  type EnemyConfig,
  type FinalStat,
  type MinConstraint,
  type WengineData,
} from './types'

export interface ZzzFilters {
  setFour: string | null
  setTwo: string[]
  mains: Partial<Record<'4' | '5' | '6', DiscMainKey[]>>
  minLevel: number
  onlyS: boolean
  reserved: string[]
  lockedAgents?: string[]
  allowEquippedByOthers: boolean
  includeNoFour: boolean
  constraints: MinConstraint[]
}

export interface ZzzOptimizeInput {
  agentKey: string
  wengineKey: string | null
  discs: Disc[]
  rows: ComboRow[]
  critMode: CritMode
  enemy: EnemyConfig
  buffs: Partial<Record<StatKey, number>>
  setControls: Record<string, number>
  teamProvidedSets: string[]
  filters: ZzzFilters
  topK: number
  /** Nível real do agente e do W-Engine; sem isso, nível 60, núcleo F e W-Engine 60/60. */
  progress?: AgentProgress
  /** Efeitos do kit que dependem de stats do próprio agente (ver kit/). */
  conversions?: Conversion[]
  /** Objetivo substituto por stat final (ver `ZzzEvalConfig.surrogate`); os stats dele entram na busca mesmo que o combo não os use. */
  surrogate?: { f: number; stat: FinalStat; w: number }[]
}

export interface ZzzPrepared {
  problem: SolverProblem
  config: ZzzEvalConfig
  activeKeys: StatKey[]
  fullBonus: { two: Float64Array[]; four: Float64Array[] }
  discById: Map<string, Disc>
  counts: { total: number; perSlot: number[] }
}

const WENGINE_SECOND_TO_KEY: Record<string, StatKey> = {
  atk_: 'atk_',
  hp_: 'hp_',
  def_: 'def_',
  crit_: 'crit_',
  crit_dmg_: 'crit_dmg_',
  pen_: 'pen_',
  impact_: 'impact_',
  anomMas_: 'anomMas_',
  anomProf: 'anomProf',
  enerRegen_: 'enerRegen_',
}

const CORE_FLAT_TO_BASE = new Set(['atk', 'hp', 'def', 'impact', 'anomMas', 'anomProf', 'enerRegen'])

export function agentBase(agent: AgentData, wengine: WengineData | null, progress?: AgentProgress): { base: BaseStats; constants: Float64Array } {
  const base: BaseStats = { ...agent.base }
  const at = progress ? agentStatsAt(agent, progress) : null
  if (at) {
    base.hp = at.hp
    base.atk = at.atk
    base.def = at.def
  }
  const constants = new Float64Array(FULL_DIMS)
  constants[IDX.crit_] += 0.05
  constants[IDX.crit_dmg_] += 0.5
  for (const [k, v] of Object.entries(at ? at.core : agent.core)) {
    if (CORE_FLAT_TO_BASE.has(k)) base[k as keyof BaseStats] += v
    else if (k in IDX) constants[IDX[k as StatKey]] += v
  }
  if (wengine) {
    const w = progress ? wengineStatsAt(wengine, progress) : { base: wengine.baseValue, second: wengine.secondValue }
    if (wengine.baseStat === 'def') base.def += w.base
    else base.atk += w.base
    const key = WENGINE_SECOND_TO_KEY[wengine.secondStat]
    if (key) constants[IDX[key]] += w.second
  }
  return { base, constants }
}

/**
 * `anomalyFreq`: a frequência de gatilhos entra no dano (cenário de referência). As linhas marcadas como anomalia padrão
 * (`trigger`) recebem o acúmulo base da rotação padrão do agente, o limiar da barra e se a anomalia é contínua.
 */
export function resolveRows(rows: ComboRow[], agent: AgentData, anomalyFreq = false): ResolvedRow[] {
  const base = anomalyFreq ? comboBuildup(agent.key).reduce((a, r) => a + r.count * r.each, 0) : 0
  return rows
    .filter((r) => r.count > 0 && r.multiplier > 0)
    .map((r) => ({
      ...r,
      attribute: r.attribute === 'agent' ? agent.attribute : r.attribute,
      ...(agent.specialty === 'armorer' && r.kind === 'standard' ? { sharp: true } : {}),
      ...(anomalyFreq && (r.trigger || r.disorderTeam !== undefined) && base > 0 ? { trig: { base, threshold: thresholdFor(agent.attribute), dot: isDotAnomaly(agent.attribute) } } : {}),
    }))
}

function relevantKeys(rows: ResolvedRow[], constraints: MinConstraint[], rupture: boolean, conversions: Conversion[] = []): Set<StatKey> {
  const rel = new Set<StatKey>()
  const add = (...keys: StatKey[]) => keys.forEach((k) => rel.add(k))
  const atk = () => add('atk', 'atk_', 'c_atk', 'c_atk_')
  const hp = () => add('hp', 'hp_', 'c_hp', 'c_hp_')
  const def = () => add('def', 'def_', 'c_def', 'c_def_')
  const crit = () => add('crit_', 'crit_dmg_', 'c_crit_', 'c_crit_dmg_', 'ind_bbs', 'ind_thorned', 'ind_kots')
  const pen = () => add('pen', 'pen_', 'c_pen', 'c_pen_', 'defIgn_', 'defRed_')
  const ap = () => add('anomProf', 'anomProf_', 'c_anomProf', 'c_anomProf_')
  const sf = () => {
    if (rupture) {
      atk()
      hp()
    }
    add('c_sheerForce')
  }
  for (const r of rows) {
    add('dmg_', attrDmgKey(r.attribute), 'resIgn_', 'resRed_', 'dmgInc_', 'stunBonus_')
    if (r.energy) add('enerRegen', 'enerRegen_', 'c_enerRegen', 'c_enerRegen_')
    if (r.stun) add('impact', 'impact_', 'c_impact', 'c_impact_', 'dazeBasic_', 'dazeInc_')
    const t = typeDmgKey(r.damageType)
    if (t) add(t)
    if (r.aftershock) add('dmg_aftershock')
    if (r.kind === 'standard') {
      if (r.sharp) add('laceration_dmg_', 'sharp_dmg_')
      crit()
      pen()
      add('direct_dmg_')
      if (r.scaling === 'hp') hp()
      else if (r.scaling === 'def') def()
      else atk()
    } else if (r.kind === 'sheer') {
      crit()
      sf()
      add('direct_dmg_', 'sheer_dmg_')
    } else {
      atk()
      ap()
      pen()
      if (r.scaleStat === 'anomMas') add('anomMas', 'anomMas_', 'c_anomMas', 'c_anomMas_')
      if (r.trig) add('anomMas', 'anomMas_', 'c_anomMas', 'c_anomMas_', 'anomBuildup_', 'anomBuildupRes_', 'anomBuildupResRed_')
      add('anom_base_', 'anom_crit_', 'anom_crit_dmg_', r.kind === 'anomaly' ? 'buff_anomaly_' : 'buff_disorder_')
      add(r.kind === 'anomaly' ? 'dmg_anomaly' : 'dmg_disorder')
    }
  }
  for (const c of constraints) {
    if (c.stat === 'atk') atk()
    else if (c.stat === 'hp') hp()
    else if (c.stat === 'def') def()
    else if (c.stat === 'crit_' || c.stat === 'crit_dmg_') crit()
    else if (c.stat === 'pen_' || c.stat === 'pen') pen()
    else if (c.stat === 'anomProf') ap()
    else if (c.stat === 'anomMas') add('anomMas', 'anomMas_', 'c_anomMas', 'c_anomMas_')
    else if (c.stat === 'impact') add('impact', 'impact_', 'c_impact', 'c_impact_', 'dazeBasic_', 'dazeInc_')
    else if (c.stat === 'enerRegen') add('enerRegen', 'enerRegen_', 'c_enerRegen', 'c_enerRegen_')
    else if (c.stat === 'sheerForce') sf()
  }
  for (const c of conversions) {
    const stat = c.source.split('.')[1]
    if (stat === 'anomProf') ap()
    else if (stat === 'anomMas') add('anomMas', 'anomMas_', 'c_anomMas', 'c_anomMas_')
    else if (stat === 'enerRegen') add('enerRegen', 'enerRegen_', 'c_enerRegen', 'c_enerRegen_')
    else if (stat === 'atk') atk()
    else if (stat === 'hp') hp()
    else if (stat === 'def') def()
    else if (stat === 'crit_' || stat === 'crit_dmg_') crit()
    else if (stat === 'impact') add('impact', 'impact_', 'c_impact', 'c_impact_', 'dazeBasic_', 'dazeInc_')
    else if (stat === 'pen_') pen()
    else if (stat === 'sheerForce') sf()
  }
  if (rel.has('ind_bbs')) add('anomMas', 'anomMas_', 'c_anomMas', 'c_anomMas_')
  if (rel.has('ind_thorned')) add('def', 'def_')
  return rel
}

function setBonusFull(
  agent: AgentData,
  ctx: EffectContext,
  provided: Set<string>,
): { two: Float64Array[]; four: Float64Array[] } {
  const two: Float64Array[] = []
  const four: Float64Array[] = []
  for (const set of DISC_SETS) {
    const t = new Float64Array(FULL_DIMS)
    for (const [k, v] of Object.entries(set.two)) t[IDX[k as StatKey]] += v
    const f = new Float64Array(FULL_DIMS)
    for (const e of set.four) {
      if (e.scope === 'team' && provided.has(set.key)) continue
      const m = effectMultiplier(e, set, ctx)
      if (!m) continue
      if (e.special === 'bbs') f[IDX.ind_bbs] += 1
      else if (e.special === 'thorned') f[IDX.ind_thorned] += 1
      else if (e.special === 'kots') {
        if (agent.specialty === 'stun') f[IDX.ind_kots] += 1
      } else if (e.stat) f[IDX[e.stat]] += (e.value ?? 0) * m
    }
    two.push(t)
    four.push(f)
  }
  return { two, four }
}

export function discAllowed(d: Disc, input: ZzzOptimizeInput): boolean {
  const f = input.filters
  if (d.level < f.minLevel) return false
  if (f.onlyS && d.rarity !== 'S') return false
  if (f.reserved.includes(d.location) && d.location !== input.agentKey) return false
  if (f.lockedAgents?.includes(d.location) && d.location !== input.agentKey) return false
  if (!f.allowEquippedByOthers && d.location && d.location !== input.agentKey) return false
  if (d.slotKey === '4' || d.slotKey === '5' || d.slotKey === '6') {
    const allowed = f.mains[d.slotKey]
    if (allowed && allowed.length && !allowed.includes(d.mainStatKey)) return false
  }
  if (f.setFour && f.setTwo.length && d.setKey !== f.setFour && !f.setTwo.includes(d.setKey)) return false
  return SET_INDEX[d.setKey] !== undefined
}

export function prepareZzz(input: ZzzOptimizeInput): ZzzPrepared {
  const agent = AGENT_BY_KEY[input.agentKey]
  if (!agent) throw new Error(`Agente desconhecido: ${input.agentKey}`)
  const wengine = input.wengineKey ? WENGINE_BY_KEY[input.wengineKey] ?? null : null
  const { base, constants } = agentBase(agent, wengine, input.progress)
  for (const [k, v] of Object.entries(input.buffs)) if (v) constants[IDX[k as StatKey]] += v

  const rows = resolveRows(input.rows, agent, !!input.enemy.anomalyRotation)
  if (!rows.length) throw new Error('Adicione pelo menos um golpe ao combo.')
  const rupture = agent.specialty === 'rupture'
  // com objetivo substituto só os stats dele contam (o combo não entra): menos dimensões, mais discos dominados e busca bem mais rápida
  const relevant = relevantKeys(input.surrogate?.length ? [] : rows, [...input.filters.constraints, ...(input.surrogate ?? []).map((x) => ({ stat: x.stat, min: 0 }))], rupture, input.conversions)

  const ctx: EffectContext = {
    specialty: agent.specialty,
    attribute: agent.attribute,
    enemyStunned: input.enemy.stunned,
    controls: input.setControls,
  }
  const bonus = setBonusFull(agent, ctx, new Set(input.teamProvidedSets))

  const discs = input.discs.filter((d) => discAllowed(d, input))
  const discVecs = new Map<string, Partial<Record<StatKey, number>>>()
  const touched = new Set<StatKey>()
  for (const d of discs) {
    const st = discStats(d)
    discVecs.set(d.id, st)
    for (const k of Object.keys(st)) touched.add(k as StatKey)
  }
  for (let s = 0; s < DISC_SETS.length; s++) {
    for (let k = 0; k < FULL_DIMS; k++) {
      if (bonus.two[s][k] || bonus.four[s][k]) touched.add(STAT_KEYS[k])
    }
  }
  const activeKeys = [...touched].filter((k) => relevant.has(k)).sort((a, b) => IDX[a] - IDX[b])
  const active = activeKeys.map((k) => IDX[k])
  const dims = active.length

  const slots = DISC_SLOTS.map((slotKey) => {
    const list = discs.filter((d) => d.slotKey === slotKey)
    const stats = new Float64Array(list.length * dims)
    list.forEach((d, i) => {
      const st = discVecs.get(d.id)!
      activeKeys.forEach((k, j) => (stats[i * dims + j] = st[k] ?? 0))
    })
    return { ids: list.map((d) => d.id), sets: Uint8Array.from(list.map((d) => SET_INDEX[d.setKey])), stats }
  })

  const setCount = DISC_SETS.length
  const twoBonus = new Float64Array(setCount * dims)
  const fourBonus = new Float64Array(setCount * dims)
  for (let s = 0; s < setCount; s++) {
    active.forEach((k, j) => {
      twoBonus[s * dims + j] = bonus.two[s][k]
      fourBonus[s * dims + j] = bonus.four[s][k]
    })
  }

  const setFour = input.filters.setFour ? SET_INDEX[input.filters.setFour] ?? null : null
  const setTwo = input.filters.setTwo.map((k) => SET_INDEX[k]).filter((x) => x !== undefined)

  const config: ZzzEvalConfig = {
    active,
    constants: Array.from(constants),
    base,
    rupture,
    rows,
    critMode: input.critMode,
    enemy: input.enemy,
    constraints: input.filters.constraints.filter((c) => c.min > 0),
    conversions: input.conversions?.length ? input.conversions : undefined,
    ...(input.surrogate?.length ? { surrogate: { terms: input.surrogate.map((x) => ({ f: x.f, w: x.w })) } } : {}),
  }

  const problem: SolverProblem = {
    dims,
    setCount,
    slots,
    twoBonus,
    fourBonus,
    setFilter: { four: setFour, two: setTwo },
    includeNoFour: input.filters.includeNoFour,
    topK: Math.max(1, Math.min(500, input.topK)),
  }

  return {
    problem,
    config,
    activeKeys,
    fullBonus: bonus,
    discById: new Map(input.discs.map((d) => [d.id, d])),
    counts: { total: discs.length, perSlot: slots.map((s) => s.ids.length) },
  }
}

export function buildVector(prep: ZzzPrepared, discs: Disc[]): Float64Array {
  const { activeKeys, problem } = prep
  const dims = activeKeys.length
  const s = new Float64Array(dims)
  const counts = new Map<string, number>()
  for (const d of discs) {
    const st = discStats(d)
    activeKeys.forEach((k, j) => (s[j] += st[k] ?? 0))
    counts.set(d.setKey, (counts.get(d.setKey) ?? 0) + 1)
  }
  for (const [key, c] of counts) {
    const si = SET_INDEX[key]
    if (si === undefined) continue
    if (c >= 2) for (let j = 0; j < dims; j++) s[j] += problem.twoBonus[si * dims + j]
    if (c >= 4) for (let j = 0; j < dims; j++) s[j] += problem.fourBonus[si * dims + j]
  }
  return s
}

export function fullVector(prep: ZzzPrepared, discs: Disc[]): Float64Array {
  const full = Float64Array.from(prep.config.constants)
  const counts = new Map<string, number>()
  for (const d of discs) {
    for (const [k, v] of Object.entries(discStats(d))) full[IDX[k as StatKey]] += v ?? 0
    counts.set(d.setKey, (counts.get(d.setKey) ?? 0) + 1)
  }
  for (const [key, c] of counts) {
    const si = SET_INDEX[key]
    if (si === undefined) continue
    if (c >= 2) for (let k = 0; k < FULL_DIMS; k++) full[k] += prep.fullBonus.two[si][k]
    if (c >= 4) for (let k = 0; k < FULL_DIMS; k++) full[k] += prep.fullBonus.four[si][k]
  }
  return full
}

export function describeDiscs(prep: ZzzPrepared, discs: Disc[]) {
  return describeFull(prep.config, fullVector(prep, discs))
}
