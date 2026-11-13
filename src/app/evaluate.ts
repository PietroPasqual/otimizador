import { type BuildDetail, type InitialStats, initialStats } from '../games/zzz/calc'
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
import { buildInput, kitFor, teamContext } from './optimize'
import { benchmarkScenario } from './benchmark'
import { type TeamValue, teamValue } from './teamValue'
import { type AnomalyInfo, anomalyInfo } from '../games/zzz/anomaly'
import { F } from '../games/zzz/calc'

export interface Evaluation {
  agentKey: string
  wengineKey: string | null
  discs: Disc[]
  detail: BuildDetail | null
  /** Stats da ficha, sem os bônus de combate. */
  initial: InitialStats | null
  /** Acúmulo de anomalia da rotação padrão (agentes de Anomalia). */
  anomaly: AnomalyInfo | null
  /** Valor no time (suporte, atordoamento, defesa): dano de um atacante de referência com o agente. */
  teamValue: TeamValue | null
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
  if (agentKey === state.agentKey) return state
  const agent = AGENT_BY_KEY[agentKey]
  return {
    ...state,
    agentKey,
    wengineKey: state.wengineByAgent[agentKey] ?? defaultWengineFor(agent),
    rowsByAgent: state.rowsByAgent[agentKey] ? state.rowsByAgent : { ...state.rowsByAgent, [agentKey]: defaultRows(agent) },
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
  if (!discs.length) return { ...base, detail: null, initial: null, anomaly: null, teamValue: null, score: null, composite: null, error: null }
  try {
    const input = buildInput(s, teamContext(s))
    const prep = prepareZzz({ ...input, discs: [] })
    const rec = recommendedFor(agentKey)
    const detail = describeDiscs(prep, discs)
    const agent = AGENT_BY_KEY[agentKey]
    const team = teamContext(s)
    const anomaly = agent?.specialty === 'anomaly' ? anomalyInfo(agent, detail.finals[F.anomMas], [...base.kit.lines, ...team.views.flatMap((v) => v.lines)], state.kitDisabled, s.enemy.anomalyRotation ?? 0, team.infos.map((i) => ({ agent: i.agent, anomMas: i.stats.anomMas })), input.rows.some((r) => r.trigger)) : null
    const initial = initialStats(detail.full, prep.config.base)
    const score = scoreBuild(prep, discs, undefined, rec, { verified: isVerified(discs) })
    const composite = compositeScore(score, scoreTargets(agentKey, initial), scoreRecommended(agentKey, discs, s.wengineKey, mainVerdicts(score)))
    return { ...base, detail, initial, anomaly, teamValue: teamValue(state, agentKey, discs), score, composite, error: null }
  } catch (e) {
    return { ...base, detail: null, initial: null, anomaly: null, teamValue: null, score: null, composite: null, error: e instanceof Error ? e.message : String(e) }
  }
}

/** Agentes com pelo menos um disco equipado no inventário, na ordem em que aparecem. */
export function equippedAgents(discs: Disc[]): string[] {
  const seen = new Map<string, number>()
  for (const d of discs) if (d.location && AGENT_BY_KEY[d.location]) seen.set(d.location, (seen.get(d.location) ?? 0) + 1)
  return [...seen.keys()]
}
