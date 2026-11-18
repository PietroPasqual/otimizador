import { type BuildDetail, conversionStates, F, type InitialStats, initialStats } from '../games/zzz/calc'
import { AGENT_BY_KEY, defaultWengineFor } from '../games/zzz/data'
import { defaultRows } from '../games/zzz/defaults'
import type { AgentProgress } from '../games/zzz/level'
import { describeDiscs, prepareZzz } from '../games/zzz/problem'
import { recommendedFor, type ResolvedKit } from '../games/zzz/kit'
import { type Composite, type MainVerdicts, compositeScore, scoreRecommended, scoreTargets } from '../games/zzz/prydwenScore'
import { type BuildScore, isVerified, scoreBuild } from '../games/zzz/score'
import { equippedDiscs } from '../games/zzz/team'
import type { Disc } from '../games/zzz/types'
import type { AppState } from '../state/store'
import { buildInput, kitFor, stunModelFor, teamContext } from './optimize'
import { benchmarkScenario } from './benchmark'
import { type TeamValue, teamValue, teamValueByCarry, teamValueWeights } from './teamValue'
import { guiaFor } from '../games/zzz/kit'
import { type AnomalyInfo, anomalyInfo } from '../games/zzz/anomaly'
import { IDX } from '../games/zzz/layout'
import { SET_BY_KEY } from '../games/zzz/sets'
import { type StunModel, type StunReport, stunReport, stunUptime } from '../games/zzz/stun'
import { ENERGY_ROTATION_DEFAULT, type EnergyModel, type EnergyReport, energyFactor, energyModel, energyReport } from '../games/zzz/energy'

export interface EnergyView {
  model: EnergyModel
  report: EnergyReport
  /** O limite de energia já está no dano desta avaliação. */
  limited: boolean
  /** Dano que a falta de energia tira do combo (fração do dano sem limite). */
  loss: number
  /** Quanto o dano sobe com +0,1 de Regen. de Energia (fração do dano atual). */
  gainPer01: number
}

/** Energia dos EX Specials: o que entra, o que falta e quanto isso custa em dano, com o Regen. de Energia da build. */
function energyView(input: ReturnType<typeof buildInput>, detail: BuildDetail, agentKey: string, team: string[], wengineKey: string | null, refine: number, seconds: number): EnergyView | null {
  const model = energyModel({ agentKey, rows: input.rows, seconds, team, wengineKey, refine })
  if (!model) return null
  const report = energyReport(model, detail.finals[F.enerRegen])
  const limited = input.rows.some((r) => r.energy)
  const exIds = new Set(input.rows.filter((r) => r.damageType === 'exSpecial' && !r.noEnergy && (r.kind === 'standard' || r.kind === 'sheer')).map((r) => r.id))
  const ex = detail.rows.filter((r) => exIds.has(r.id)).reduce((a, r) => a + r.total, 0)
  const exFull = limited ? ex / Math.max(report.factor, 1e-9) : ex
  const totalFull = detail.total - ex + exFull
  const f2 = energyFactor(model, report.er + 0.1)
  const now = totalFull - exFull * (1 - report.factor)
  return {
    model,
    report,
    limited,
    loss: totalFull > 0 ? (exFull * (1 - report.factor)) / totalFull : 0,
    gainPer01: now > 0 ? (exFull * (f2 - report.factor)) / now : 0,
  }
}

export interface StunView {
  model: StunModel
  report: StunReport
  limited: boolean
  /** Multiplicador de atordoamento médio (1 = nunca atordoado) e o de quando está atordoado. */
  avgMult: number
  fullMult: number
  /** Dano que o tempo sem atordoamento tira, em relação a "sempre atordoado" (o cenário padrão). */
  loss: number
  /** Quanto o dano sobe com +10 de Impacto (fração do dano atual). */
  gainPer10: number
}

export interface Evaluation {
  agentKey: string
  wengineKey: string | null
  discs: Disc[]
  detail: BuildDetail | null
  /** Stats da ficha, sem os bônus de combate. */
  initial: InitialStats | null
  /** Acúmulo de anomalia da rotação padrão (agentes de Anomalia). */
  anomaly: AnomalyInfo | null
  /** Atordoamento pelo Daze: tempo atordoado e o que o Impacto muda. */
  stun: StunView | null
  /** Energia do EX Special na rotação (agentes com dados do ZSim). */
  energy: EnergyView | null
  /** Valor no time (suporte, atordoamento, defesa): dano de um atacante de referência com o agente. */
  teamValue: TeamValue | null
  /** O mesmo valor para cada atacante dos times do guia 3.3. */
  teamValues: TeamValue[]
  score: BuildScore | null
  /** Nota composta: dano, discos, metas de stat e build recomendada do Prydwen. */
  composite: Composite | null
  error: string | null
  teamMode: boolean
  rowCount: number
  progress: AgentProgress | null
  kit: ResolvedKit
}

/** O estado do otimizador visto como se `agentKey` fosse o agente selecionado. */
/** Veredito de dano de cada main 4/5/6 (só as que o dano mede) para a nota da build recomendada. */
function mainVerdicts(score: NonNullable<Evaluation['score']>): MainVerdicts {
  const out: MainVerdicts = {}
  for (const d of score.discs) if ((d.disc.slotKey === '4' || d.disc.slotKey === '5' || d.disc.slotKey === '6') && !d.mainUnmeasured) out[d.disc.slotKey] = d.mainVerdict
  return out
}

export function stateFor(state: AppState, agentKey: string): AppState {
  const agent = AGENT_BY_KEY[agentKey]
  const hasRows = (state.rowsByAgent[agentKey]?.length ?? 0) > 0
  if (agentKey === state.agentKey && hasRows) return state
  return {
    ...state,
    agentKey,
    wengineKey: agentKey === state.agentKey ? state.wengineKey : (state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)),
    rowsByAgent: hasRows || !agent ? state.rowsByAgent : { ...state.rowsByAgent, [agentKey]: defaultRows(agent) },
  }
}

/** Atordoamento: tempo atordoado, perda frente a "sempre atordoado" e o ganho de +10 de Impacto. */
function stunView(s: AppState, team: ReturnType<typeof teamContext>, input: ReturnType<typeof buildInput>, detail: BuildDetail): StunView | null {
  const model = stunModelFor(s, team, input.rows)
  if (model.perImpact <= 0 && model.team <= 0) return null
  const impact = detail.finals[F.impact]
  const dazeBonus = detail.full[IDX.dazeBasic_]
  const dazeInc = detail.finals[F.dazeInc]
  const report = stunReport(model, impact, dazeBonus, dazeInc)
  const fullMult = s.enemy.stunMultiplier / 100 + detail.full[IDX.stunBonus_]
  const mult = (u: number) => 1 + u * (fullMult - 1)
  const avgMult = mult(report.uptime)
  return {
    model,
    report,
    limited: input.rows.some((r) => r.stun),
    avgMult,
    fullMult,
    loss: s.enemy.stunned ? 1 - avgMult / fullMult : 0,
    gainPer10: mult(stunUptime(model, impact + 10, dazeBonus, dazeInc)) / avgMult - 1,
  }
}

export function evaluateAgent(state: AppState, agentKey: string): Evaluation {
  const s = benchmarkScenario(stateFor(state, agentKey), agentKey)
  const discs = equippedDiscs(agentKey, state.discs)
  const base = {
    agentKey,
    wengineKey: s.wengineKey,
    discs,
    teamMode: s.mode === 'team',
    rowCount: (s.rowsByAgent[agentKey] ?? []).length,
    progress: state.progressByAgent[agentKey] ?? null,
    kit: kitFor(s),
  }
  if (!discs.length) return { ...base, detail: null, initial: null, anomaly: null, energy: null, stun: null, teamValue: null, teamValues: [], score: null, composite: null, error: null }
  try {
    const input = buildInput(s, teamContext(s))
    const prep = prepareZzz({ ...input, discs: [] })
    const rec = recommendedFor(agentKey)
    const detail = describeDiscs(prep, discs)
    const agent = AGENT_BY_KEY[agentKey]
    const team = teamContext(s)
    const resRed = detail.full[IDX.anomBuildupResRed_]
    const setBuildupLines = resRed > 0 && agent
      ? [{ key: 'set|FreedomBlues', source: 'Kit' as const, label: `${SET_BY_KEY.FreedomBlues.name} 4p`, on: true, buildup: { kind: 'res' as const, value: -resRed, attr: agent.attribute } }]
      : []
    const convStates = prep.config.conversions?.length ? conversionStates(prep.config, detail.full) : []
    const ownBuildupLines = base.kit.lines.map((l) => {
      if (!l.buildup || !l.conversion) return l
      const ci = prep.config.conversions?.indexOf(l.conversion) ?? -1
      return ci >= 0 && convStates[ci] ? { ...l, buildup: { ...l.buildup, value: convStates[ci].value } } : l
    })
    const anomaly = agent?.specialty === 'anomaly' ? anomalyInfo(agent, detail.finals[F.anomMas], [...ownBuildupLines, ...team.views.flatMap((v) => v.lines), ...setBuildupLines], state.kitDisabled, s.enemy.anomalyRotation ?? 0, team.infos.map((i) => ({ agent: i.agent, anomMas: i.stats.anomMas })), input.rows.some((r) => r.trigger)) : null
    const initial = initialStats(detail.full, prep.config.base)
    const stun = stunView(s, team, input, detail)
    const energy = energyView(input, detail, agentKey, team.infos.map((i) => i.agent.key), s.wengineKey, state.progressByAgent[agentKey]?.wenginePhase ?? 1, ENERGY_ROTATION_DEFAULT)
    const tw = teamValueWeights(state, agentKey)
    const score = scoreBuild(prep, discs, undefined, rec, { verified: isVerified(discs), teamTerms: tw?.weights })
    const tv = teamValue(state, agentKey, discs)
    // suporte, atordoador e defesa: o valor no time (o que a build entrega do ganho do benchmark) no lugar do dano próprio
    const teamAxis = tv ? { value: Math.max(0, Math.min(1.5, tv.ofBench)), detail: `${Math.round(tv.ofBench * 100)}% do ganho do benchmark para ${tv.carryName} (+${(tv.gainPlayer * 100).toFixed(0)}% de dano com a sua build)` } : null
    const composite = compositeScore(score, scoreTargets(agentKey, initial), scoreRecommended(agentKey, discs, s.wengineKey, mainVerdicts(score)), teamAxis)
    return { ...base, detail, initial, anomaly, energy, stun, teamValue: tv, teamValues: teamValueByCarry(state, agentKey, discs, guiaFor(agentKey)?.teams ?? []), score, composite, error: null }
  } catch (e) {
    return { ...base, detail: null, initial: null, anomaly: null, energy: null, stun: null, teamValue: null, teamValues: [], score: null, composite: null, error: e instanceof Error ? e.message : String(e) }
  }
}

/** Agentes com pelo menos um disco equipado no inventário, na ordem em que aparecem. */
export function equippedAgents(discs: Disc[]): string[] {
  const seen = new Map<string, number>()
  for (const d of discs) if (d.location && AGENT_BY_KEY[d.location]) seen.set(d.location, (seen.get(d.location) ?? 0) + 1)
  return [...seen.keys()]
}

/** Identidade de um objeto do estado como número (o Zustand troca a referência só quando o conteúdo muda). */
const refIds = new WeakMap<object, number>()
let refCounter = 0
const refId = (o: object | null | undefined) => {
  if (!o) return 0
  let id = refIds.get(o)
  if (!id) refIds.set(o, (id = ++refCounter))
  return id
}

/** Combo sem os ids das linhas (que mudam a cada combo padrão gerado, sem mudar o dano). */
const rowsSignature = (state: AppState, agentKey: string) => {
  // como em stateFor: o agente selecionado usa as linhas como estão; os outros, o combo padrão quando não têm linhas
  const rows = state.rowsByAgent[agentKey] ?? (agentKey === state.agentKey ? [] : defaultRows(AGENT_BY_KEY[agentKey]))
  return JSON.stringify(rows.map(({ id: _id, ...r }) => r))
}

/**
 * Chave do que muda a avaliação de um agente. A avaliação usa o cenário de referência (inimigo e time fixos), então o
 * time, os buffs extras e o inimigo do otimizador não entram; dos dados por agente, só os do próprio agente entram
 * (os colegas do time de referência têm stats fixos, sem os discos da conta). O que é global e muda pouco (kit
 * desligado, condicionais, presets dos colegas, filtros) entra pela identidade do objeto.
 */
export function evaluationKey(state: AppState, agentKey: string): string {
  const agent = AGENT_BY_KEY[agentKey]
  const wengine = agentKey === state.agentKey ? state.wengineKey : (state.wengineByAgent[agentKey] ?? (agent ? defaultWengineFor(agent) : null))
  return JSON.stringify([
    agentKey,
    wengine,
    agent ? rowsSignature(state, agentKey) : '',
    state.progressByAgent[agentKey] ?? null,
    equippedDiscs(agentKey, state.discs),
    // o valor no time também usa o time de referência dos atacantes, então entra o mapa inteiro (muda pouco)
    refId(state.benchByAgent),
    state.anomalyRotation,
    state.energyLimit,
    state.stunModel,
    state.stunBar,
    state.stunWindow,
    state.critMode,
    refId(state.kitDisabled),
    refId(state.condValues),
    refId(state.setControls),
    refId(state.kitControls),
    refId(state.teammatePresets),
    refId(state.filters),
  ])
}

const evalCache = new Map<string, Evaluation>()
const EVAL_CACHE_MAX = 80

/** `evaluateAgent` com cache: trocar de agente, de aba ou mexer em outro agente não refaz as contas de quem não mudou. */
export function evaluateAgentCached(state: AppState, agentKey: string): Evaluation {
  const key = evaluationKey(state, agentKey)
  const hit = evalCache.get(key)
  if (hit) {
    // mais recente vai para o fim (o mais antigo sai primeiro quando enche)
    evalCache.delete(key)
    evalCache.set(key, hit)
    return hit
  }
  const ev = evaluateAgent(state, agentKey)
  evalCache.set(key, ev)
  if (evalCache.size > EVAL_CACHE_MAX) evalCache.delete(evalCache.keys().next().value!)
  return ev
}

/** A avaliação pronta no cache, sem calcular (undefined se ainda não foi feita). */
export const peekEvaluation = (state: AppState, agentKey: string): Evaluation | undefined => evalCache.get(evaluationKey(state, agentKey))
