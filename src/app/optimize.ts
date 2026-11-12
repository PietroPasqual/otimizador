import { runSolver } from '../core/solver/pool'
import { countBuilds, pruneDominated, sortCandidates, topPerSlot } from '../core/solver/reduce'
import type { SearchProgress, SearchStats } from '../core/types'
import { type BuildDetail, compileZzz } from '../games/zzz/calc'
import { AGENT_BY_KEY } from '../games/zzz/data'
import type { StatKey } from '../games/zzz/layout'
import { describeDiscs, prepareZzz, type ZzzOptimizeInput, type ZzzPrepared } from '../games/zzz/problem'
import { type BuffLine, computeTeammate, equippedDiscs, sumBuffs, teamBuffs, type TeammateInfo } from '../games/zzz/team'
import type { Disc } from '../games/zzz/types'
import type { AppState } from '../state/store'

export const FAST_PER_SLOT = 60

export interface TeamContext {
  infos: TeammateInfo[]
  lines: BuffLine[]
  providedSets: string[]
}

export function teamContext(state: AppState): TeamContext {
  const main = AGENT_BY_KEY[state.agentKey]
  if (state.mode !== 'team' || !main) {
    return { infos: [], lines: manualLines(state), providedSets: [] }
  }
  const infos = state.teammates
    .filter((t) => t.agentKey && t.agentKey !== state.agentKey)
    .map((t) => computeTeammate(t, state.discs, t.agentKey ? state.progressByAgent[t.agentKey] : undefined))
    .filter((x): x is TeammateInfo => !!x)
  const { lines, providedSets } = teamBuffs(main, infos, state.setControls, state.kitControls, state.enemy.stunned)
  return { infos, lines: [...lines, ...manualLines(state)], providedSets }
}

function manualLines(state: AppState): BuffLine[] {
  return state.manualBuffs.filter((b) => b.value).map((b) => ({ source: 'Manual', label: b.label || 'Buff manual', stat: b.stat, value: b.value }))
}

export function buildInput(state: AppState, team: TeamContext): ZzzOptimizeInput {
  const reserved = state.mode === 'team' ? state.teammates.filter((t) => t.agentKey && t.source === 'equipped').map((t) => t.agentKey!) : []
  const f = state.filters
  return {
    agentKey: state.agentKey,
    wengineKey: state.wengineKey,
    discs: state.discs,
    rows: state.rowsByAgent[state.agentKey] ?? [],
    critMode: state.critMode,
    enemy: state.enemy,
    buffs: sumBuffs(team.lines) as Partial<Record<StatKey, number>>,
    setControls: state.setControls,
    teamProvidedSets: team.providedSets,
    filters: {
      setFour: f.setFour,
      setTwo: f.setTwo,
      mains: f.mains,
      minLevel: f.minLevel,
      onlyS: f.onlyS,
      reserved,
      allowEquippedByOthers: f.allowEquippedByOthers,
      includeNoFour: false,
      constraints: f.constraints,
    },
    topK: f.topK,
    progress: state.progressByAgent[state.agentKey],
  }
}

export interface ResultRow {
  value: number
  discs: Disc[]
  detail: BuildDetail
}

export interface OptimizeOutcome {
  prep: ZzzPrepared
  results: ResultRow[]
  current: ResultRow | null
  stats: SearchStats
  elapsedMs: number
  cancelled: boolean
  combinations: number
  candidates: number[]
  fast: boolean
}

export function currentBuild(prep: ZzzPrepared, state: AppState): ResultRow | null {
  const discs = equippedDiscs(state.agentKey, state.discs)
  if (discs.length !== 6) return null
  const detail = describeDiscs(prep, discs)
  return { value: detail.total, discs, detail }
}

export async function optimize(state: AppState, onProgress: (p: SearchProgress) => void, signal: AbortSignal): Promise<OptimizeOutcome> {
  const team = teamContext(state)
  const prep = prepareZzz(buildInput(state, team))
  const evaluator = compileZzz(prep.config)
  let problem = pruneDominated(sortCandidates(prep.problem, evaluator)).problem
  if (state.filters.fast) problem = topPerSlot(problem, FAST_PER_SLOT)
  const out = await runSolver({ gameId: 'zzz', config: prep.config, problem, onProgress, signal })
  const results = out.results.map((r) => {
    const discs = r.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
    const detail = describeDiscs(prep, discs)
    return { value: r.value, discs, detail }
  })
  return {
    prep,
    results,
    current: currentBuild(prep, state),
    stats: out.stats,
    elapsedMs: out.elapsedMs,
    cancelled: out.cancelled,
    combinations: countBuilds(prep.problem),
    candidates: problem.slots.map((s) => s.ids.length),
    fast: state.filters.fast,
  }
}
