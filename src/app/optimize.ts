import { runSolver } from '../core/solver/pool'
import { countBuilds, pruneDominated, sortCandidates, topPerSlot } from '../core/solver/reduce'
import type { SearchProgress, SearchStats } from '../core/types'
import { type BuildDetail, compileZzz } from '../games/zzz/calc'
import { disorderRow } from '../games/zzz/anomaly'
import { AGENT_BY_KEY } from '../games/zzz/data'
import type { StatKey } from '../games/zzz/layout'
import { describeDiscs, discAllowed, prepareZzz, type ZzzOptimizeInput, type ZzzPrepared } from '../games/zzz/problem'
import { type BuffLine, computeTeammate, equippedDiscs, sumBuffs, teamBuffs, type TeammateInfo, type TeammateKitView } from '../games/zzz/team'
import { applyRowLines, resolveKit } from '../games/zzz/kit'
import type { Disc } from '../games/zzz/types'
import type { AppState } from '../state/store'

export const FAST_PER_SLOT = 60

export interface TeamContext {
  infos: TeammateInfo[]
  lines: BuffLine[]
  providedSets: string[]
  views: TeammateKitView[]
}

export function teamContext(state: AppState): TeamContext {
  const main = AGENT_BY_KEY[state.agentKey]
  if (state.mode !== 'team' || !main) {
    return { infos: [], lines: manualLines(state), providedSets: [], views: [] }
  }
  const infos = state.teammates
    .filter((t) => t.agentKey && t.agentKey !== state.agentKey)
    .map((t) => computeTeammate(t, state.discs, t.agentKey ? state.progressByAgent[t.agentKey] : undefined))
    .filter((x): x is TeammateInfo => !!x)
  const wengineByAgent = Object.fromEntries(state.teammates.filter((t) => t.agentKey).map((t) => [t.agentKey!, t.wengineKey]))
  const { lines, providedSets, views } = teamBuffs(main, infos, state.setControls, state.kitControls, state.enemy.stunned, {
    disabled: state.kitDisabled,
    condValues: state.condValues,
    progressByAgent: state.progressByAgent,
    wengineByAgent,
  })
  return { infos, lines: [...lines, ...manualLines(state)], providedSets, views }
}

function manualLines(state: AppState): BuffLine[] {
  return state.manualBuffs.filter((b) => b.value).map((b) => ({ source: 'Manual', label: b.label || 'Buff manual', stat: b.stat, value: b.value }))
}

export function kitFor(state: AppState) {
  const main = AGENT_BY_KEY[state.agentKey]
  const team =
    state.mode === 'team' && main
      ? [main, ...state.teammates.map((t) => (t.agentKey ? AGENT_BY_KEY[t.agentKey] : undefined)).filter((a): a is NonNullable<typeof a> => !!a && a.key !== main.key)]
      : null
  return resolveKit(state.agentKey, state.wengineKey, state.progressByAgent[state.agentKey], {
    disabled: state.kitDisabled,
    condValues: state.condValues,
    enemyStunned: state.enemy.stunned,
    team,
  })
}

/** Filtros da busca como o otimizador usa (os discos dos colegas com "discos equipados" ficam reservados para eles). */
export function searchFilters(state: AppState): ZzzOptimizeInput['filters'] {
  const f = state.filters
  const reserved = state.mode === 'team' ? state.teammates.filter((t) => t.agentKey && t.source === 'equipped').map((t) => t.agentKey!) : []
  return {
    setFour: f.setFour,
    setTwo: f.setTwo,
    mains: f.mains,
    minLevel: f.minLevel,
    onlyS: f.onlyS,
    reserved,
    allowEquippedByOthers: f.allowEquippedByOthers,
    includeNoFour: false,
    constraints: f.constraints,
  }
}

/**
 * Quantos discos de cada slot passam nos filtros e quantas combinações isso dá, sem preparar a busca (como o painel
 * de permutações do Fribbels). É a mesma conta que aparece depois em "combinações possíveis".
 */
export function searchSize(state: AppState): { perSlot: Record<string, number>; total: number } {
  const input = { agentKey: state.agentKey, filters: searchFilters(state) } as ZzzOptimizeInput
  const perSlot: Record<string, number> = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, '6': 0 }
  for (const d of state.discs) if (discAllowed(d, input)) perSlot[d.slotKey]++
  return { perSlot, total: Object.values(perSlot).reduce((a, n) => a * n, 1) }
}

export function buildInput(state: AppState, team: TeamContext): ZzzOptimizeInput {
  const kit = kitFor(state)
  const comboRows = applyRowLines(state.rowsByAgent[state.agentKey] ?? [], [...kit.rowLines, ...team.lines.filter((l) => l.row).map((l) => ({ row: l.row, on: true }))])
  // Disorder das anomalias do agente (só com a frequência de gatilhos no dano e anomalia padrão no combo)
  const agent = AGENT_BY_KEY[state.agentKey]
  const dis =
    state.enemy.anomalyRotation && agent && comboRows.some((r) => r.trigger)
      ? disorderRow(agent, team.infos.map((i) => ({ agent: i.agent, anomMas: i.stats.anomMas })))
      : null
  const buffs = sumBuffs(team.lines) as Partial<Record<StatKey, number>>
  for (const [k, v] of Object.entries(kit.buffs)) buffs[k as StatKey] = (buffs[k as StatKey] ?? 0) + (v ?? 0)
  return {
    agentKey: state.agentKey,
    wengineKey: state.wengineKey,
    discs: state.discs,
    rows: [
      ...comboRows,
      ...(dis ? [{ ...dis, id: 'disorder' }] : []),
      ...[...kit.lines.filter((l) => l.on && l.extraRow), ...team.lines.filter((l) => l.extraRow)].map((l, i) => ({ ...l.extraRow!, id: `extra-${i}` })),
    ],
    critMode: state.critMode,
    enemy: state.enemy,
    buffs,
    setControls: state.setControls,
    teamProvidedSets: team.providedSets,
    filters: searchFilters(state),
    topK: state.filters.topK,
    progress: state.progressByAgent[state.agentKey],
    conversions: kit.conversions,
  }
}

export interface ResultRow {
  value: number
  discs: Disc[]
  detail: BuildDetail
}

export interface OptimizeOutcome {
  agentKey: string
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
    agentKey: state.agentKey,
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
