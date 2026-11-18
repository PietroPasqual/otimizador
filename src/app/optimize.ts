import { runSolver } from '../core/solver/pool'
import type { BuildResult, SearchProgress, SearchStats, SolverProblem } from '../core/types'
import { countBuilds, pruneDominated, remapResults, sortCandidates, topPerSlot } from '../core/solver/reduce'
import { type BuildDetail, compileZzz, surrogatePoint } from '../games/zzz/calc'
import { disorderRow } from '../games/zzz/anomaly'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { defaultRows } from '../games/zzz/defaults'
import { ENERGY_ROTATION_DEFAULT, energyModel } from '../games/zzz/energy'
import { accountProgress } from '../games/zzz/level'
import { dazeBasicPerImpact, dazePerImpact, type StunModel } from '../games/zzz/stun'
import type { StatKey } from '../games/zzz/layout'
import { describeDiscs, discAllowed, prepareZzz, type ZzzOptimizeInput, type ZzzPrepared } from '../games/zzz/problem'
import { type BuffLine, computeTeammate, equippedDiscs, sumBuffs, teamBuffs, type TeammateConfig, type TeammateInfo, type TeammateKitView } from '../games/zzz/team'
import { applyRowLines, resolveKit } from '../games/zzz/kit'
import type { ComboRow, Disc } from '../games/zzz/types'
import { DISC_SETS } from '../games/zzz/sets'
import type { AppState } from '../state/store'
import { isCarry, TEAM_VALUE_SPECIALTIES, teamValueEvaluator, teamValueWeights } from './teamValue'

export const FAST_PER_SLOT = 60
/** Acima disso, uma busca rápida antes da exata dá um piso de poda (o top-K da rápida já é alcançável). */
export const SEED_PER_SLOT = 30
export const SEED_MIN_COMBINATIONS = 2_000_000

export interface TeamContext {
  infos: TeammateInfo[]
  lines: BuffLine[]
  providedSets: string[]
  views: TeammateKitView[]
}

const teammateProgressFor = (state: AppState, t: TeammateConfig) =>
  t.agentKey ? (state.progressByAgent[t.agentKey] ?? (t.mindscape !== undefined || t.refine !== undefined ? accountProgress(t.mindscape ?? 0, t.refine ?? 1) : undefined)) : undefined

export function teamContext(state: AppState): TeamContext {
  const main = AGENT_BY_KEY[state.agentKey]
  if (state.mode !== 'team' || !main) {
    return { infos: [], lines: manualLines(state), providedSets: [], views: [] }
  }
  const teamAgents = [
    main,
    ...state.teammates.map((t) => (t.agentKey ? AGENT_BY_KEY[t.agentKey] : undefined)).filter((a): a is NonNullable<typeof a> => !!a && a.key !== main.key),
  ]
  const infos = state.teammates
    .filter((t) => t.agentKey && t.agentKey !== state.agentKey)
    .map((t) =>
      computeTeammate(t, state.discs, teammateProgressFor(state, t), {
        setControls: state.setControls,
        disabled: state.kitDisabled,
        condValues: state.condValues,
        enemyStunned: state.enemy.stunned,
        team: teamAgents,
      }),
    )
    .filter((x): x is TeammateInfo => !!x)
  const wengineByAgent = Object.fromEntries(state.teammates.filter((t) => t.agentKey).map((t) => [t.agentKey!, t.wengineKey]))
  const progressByAgent = {
    ...state.progressByAgent,
    ...Object.fromEntries(
      state.teammates
        .map((t) => [t.agentKey, teammateProgressFor(state, t)] as const)
        .filter((e): e is [string, NonNullable<ReturnType<typeof teammateProgressFor>>] => !!e[0] && !!e[1]),
    ),
  }
  const { lines, providedSets, views } = teamBuffs(main, infos, state.setControls, state.kitControls, state.enemy.stunned, {
    disabled: state.kitDisabled,
    condValues: state.condValues,
    progressByAgent,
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
    lockedAgents: f.lockedAgents ?? [],
    allowEquippedByOthers: f.allowEquippedByOthers,
    includeNoFour: f.includeNoFour && !f.setFour,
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

/** Modelo de atordoamento do cenário: Daze do agente (por Impacto) e dos colegas (com o Impacto e bônus de Daze deles). */
export function stunModelFor(state: AppState, team: TeamContext, rows: ComboRow[]): StunModel {
  const squadDazeInc = team.lines.filter((l) => l.stat === 'dazeInc_').reduce((a, l) => a + l.value, 0)
  return {
    seconds: ENERGY_ROTATION_DEFAULT,
    bar: state.stunBar,
    window: state.stunWindow,
    team: team.infos.reduce((a, i) => {
      const tRows = defaultRows(i.agent)
      const bonus = i.fourSets.includes('ShockstarDisco') ? 0.2 : 0
      const inc = (i.stats.dazeInc_ ?? 0) + squadDazeInc
      return a + (dazePerImpact(i.agent.key, tRows) * Math.max(0, 1 + inc) + bonus * dazeBasicPerImpact(i.agent.key, tRows)) * i.stats.impact
    }, 0),
    perImpact: dazePerImpact(state.agentKey, rows),
    perImpactBasic: dazeBasicPerImpact(state.agentKey, rows),
  }
}

export function buildInput(state: AppState, team: TeamContext): ZzzOptimizeInput {
  const kit = kitFor(state)
  const comboRows = applyRowLines(state.rowsByAgent[state.agentKey] ?? [], [...kit.rowLines, ...team.lines.filter((l) => l.row).map((l) => ({ row: l.row, on: true }))])
  const anomalyRotation = state.enemy.anomalyRotation ?? (state.anomalyRotation > 0 ? state.anomalyRotation : undefined)
  const enemy = anomalyRotation ? { ...state.enemy, anomalyRotation } : state.enemy
  // Disorder das anomalias do agente (só com a frequência de gatilhos no dano e anomalia padrão no combo)
  const agent = AGENT_BY_KEY[state.agentKey]
  const dis =
    enemy.anomalyRotation && agent && comboRows.some((r) => r.trigger)
      ? disorderRow(agent, team.infos.map((i) => ({ agent: i.agent, anomMas: i.stats.anomMas })))
      : null
  // limite de energia dos EX Specials (opcional): o Regen. de Energia passa a render dano quando a rotação gasta mais do que entra
  const energy = state.energyLimit
    ? energyModel({
        agentKey: state.agentKey,
        rows: comboRows,
        seconds: ENERGY_ROTATION_DEFAULT,
        team: team.infos.map((i) => i.agent.key),
        wengineKey: state.wengineKey,
        refine: state.progressByAgent[state.agentKey]?.wenginePhase ?? 1,
      })
    : null
  const limitedRows = energy ? comboRows.map((r) => (r.damageType === 'exSpecial' && !r.noEnergy && (r.kind === 'standard' || r.kind === 'sheer') ? { ...r, energy: { need: energy.need, extra: energy.extra, seconds: energy.seconds } } : r)) : comboRows
  const stun = state.stunModel ? stunModelFor(state, team, comboRows) : null
  const finalRows = stun ? limitedRows.map((r) => ({ ...r, stun })) : limitedRows
  const buffs = sumBuffs(team.lines) as Partial<Record<StatKey, number>>
  for (const [k, v] of Object.entries(kit.buffs)) buffs[k as StatKey] = (buffs[k as StatKey] ?? 0) + (v ?? 0)
  return {
    agentKey: state.agentKey,
    wengineKey: state.wengineKey,
    discs: state.discs,
    rows: [
      ...finalRows,
      ...(dis ? [{ ...dis, id: 'disorder' }] : []),
      ...[...kit.lines.filter((l) => l.on && l.extraRow), ...team.lines.filter((l) => l.extraRow)].map((l, i) => ({ ...l.extraRow!, id: `extra-${i}` })),
    ],
    critMode: state.critMode,
    enemy,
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
  /** Em buscas por Valor no time, fração do ganho da build de benchmark (1 = 100% do benchmark). */
  ofBench?: number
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
  /** O que o ranking mede: o dano do combo do agente ou o dano do atacante do time com os buffs dele (Valor no time). */
  objective: { kind: 'self' } | { kind: 'team'; carryName: string; finalists: number; teamTerms?: { f: number; w: number }[] }
}

export function currentBuild(prep: ZzzPrepared, state: AppState): ResultRow | null {
  const discs = equippedDiscs(state.agentKey, state.discs)
  if (discs.length !== 6) return null
  const detail = describeDiscs(prep, discs)
  return { value: detail.total, discs, detail }
}

/** Finalistas da etapa 1 (busca com objetivo substituto) que a etapa 2 reordena pelo Valor no time exato. */
export const TEAM_FINALISTS = 80
/** Finalistas extras de cada set de 4 peças de time (o objetivo substituto não vê o buff de time do set). */
export const TEAM_SET_FINALISTS = 30

/** O objetivo efetivo da busca: o escolhido nos filtros ou, no automático, o Valor no time para suporte, atordoamento e defesa. */
export function wantsTeamObjective(state: AppState): boolean {
  const o = state.filters.objective ?? 'auto'
  if (o === 'self') return false
  const agent = AGENT_BY_KEY[state.agentKey]
  return !!agent && TEAM_VALUE_SPECIALTIES.includes(agent.specialty)
}

/**
 * Quando o usuário ligou "Com equipe" no otimizador e escolheu um atacante em `state.teammates`, o Valor no time da busca
 * otimiza exatamente para esse atacante (e o outro colega da equipe); sem atacante na equipe do otimizador, cai no time de referência.
 */
export function optimizerForcedMates(state: AppState): { carry: string; other: string | null } | undefined {
  if (state.mode !== 'team') return undefined
  const selected = state.teammates.map((t) => t.agentKey).filter((k): k is string => !!k && k !== state.agentKey && !!AGENT_BY_KEY[k])
  const carry = selected.find(isCarry)
  if (!carry) return undefined
  return { carry, other: selected.find((k) => k !== carry) ?? null }
}

/** Sets de 4 peças cujo efeito vai para o time e que o agente pode usar (o `gateSpecialty` e `sameAttribute` do set, quando há, batem com o time). */
function teamFourSets(agentKey: string, carryKey?: string, stunModel = false): string[] {
  const agent = AGENT_BY_KEY[agentKey]
  const carryAttr = carryKey ? AGENT_BY_KEY[carryKey]?.attribute : undefined
  return DISC_SETS.filter(
    (st) =>
      (stunModel && st.key === 'ShockstarDisco') ||
      st.four.some(
        (e) =>
          e.scope === 'team' &&
          (!e.gateSpecialty || e.gateSpecialty === agent?.specialty) &&
          (!e.sameAttribute || !carryAttr || carryAttr === agent?.attribute),
      ),
  ).map((st) => st.key)
}

const tick = () => new Promise<void>((r) => setTimeout(r, 0))

export async function optimize(state: AppState, onProgress: (p: SearchProgress) => void, signal: AbortSignal): Promise<OptimizeOutcome> {
  if (wantsTeamObjective(state)) {
    const forced = optimizerForcedMates(state)
    const w = teamValueWeights(state, state.agentKey, { forced })
    if (w) return optimizeTeam(state, w, forced, onProgress, signal)
  }
  return optimizeSelf(state, onProgress, signal)
}

async function optimizeSelf(state: AppState, onProgress: (p: SearchProgress) => void, signal: AbortSignal): Promise<OptimizeOutcome> {
  const team = teamContext(state)
  const prep = prepareZzz(buildInput(state, team))
  const evaluator = compileZzz(prep.config)
  let problem = pruneDominated(sortCandidates(prep.problem, evaluator)).problem
  if (state.filters.fast) problem = topPerSlot(problem, FAST_PER_SLOT)
  let seed: BuildResult[] | undefined
  if (!state.filters.fast && countBuilds(problem) >= SEED_MIN_COMBINATIONS) {
    // topPerSlot pode resgatar peças além do corte via SET_QUOTA, então remapeamos os índices de volta para `problem`
    const sub = topPerSlot(problem, SEED_PER_SLOT)
    const quick = await runSolver({ gameId: 'zzz', config: prep.config, problem: sub, onProgress, signal })
    const mapped = remapResults(quick.results, sub, problem)
    if (quick.cancelled) {
      return {
        agentKey: state.agentKey,
        prep,
        results: mapped.map((r) => {
          const discs = r.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
          return { value: r.value, discs, detail: describeDiscs(prep, discs) }
        }),
        current: currentBuild(prep, state),
        stats: quick.stats,
        elapsedMs: quick.elapsedMs,
        cancelled: true,
        combinations: countBuilds(prep.problem),
        candidates: problem.slots.map((s) => s.ids.length),
        fast: state.filters.fast,
        objective: { kind: 'self' },
      }
    }
    seed = mapped
  }
  const out = await runSolver({ gameId: 'zzz', config: prep.config, problem, onProgress, signal, seed })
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
    objective: { kind: 'self' },
  }
}

/**
 * Busca por Valor no time em duas etapas. Etapa 1: o solver exato maximiza um objetivo substituto (soma dos stats finais do agente
 * ponderada pelo quanto cada um rende de dano ao atacante) e guarda os melhores candidatos; para cada set de 4p de time, uma busca
 * própria com aquele set fixo, porque o objetivo substituto não enxerga o buff de time do set. Etapa 2: o Valor no time exato
 * (`teamValue`, o mesmo da nota do avaliador) só nesses finalistas define a ordem final.
 */
/** Sub-buscas da Etapa 1 de `optimizeTeam` (incluindo a busca restrita a `crit_ >= 50%` para `KingOfTheSummit` em atordoadores). */
export function teamStage1Inputs(state: AppState, tw: NonNullable<ReturnType<typeof teamValueWeights>>): { input: ZzzOptimizeInput; topK: number }[] {
  const team = teamContext(state)
  const input = { ...buildInput(state, team), surrogate: tw.weights }
  // etapa 1: a busca do usuário e, com o 4p livre, uma por set de 4p de time
  const runs: { input: ZzzOptimizeInput; topK: number }[] = [{ input: { ...input, topK: TEAM_FINALISTS }, topK: TEAM_FINALISTS }]
  const addKotsCritRun = () => {
    if (AGENT_BY_KEY[state.agentKey]?.specialty !== 'stun') return
    if (input.filters.constraints.some((c) => c.stat === 'crit_' && c.min >= 0.5)) return
    const constraints = [...input.filters.constraints.filter((c) => c.stat !== 'crit_'), { stat: 'crit_' as const, min: 0.5 }]
    runs.push({ input: { ...input, filters: { ...input.filters, setFour: 'KingOfTheSummit', constraints }, topK: TEAM_SET_FINALISTS }, topK: TEAM_SET_FINALISTS })
  }
  if (!state.filters.setFour) {
    for (const key of teamFourSets(state.agentKey, tw.carryKey, state.stunModel)) {
      runs.push({ input: { ...input, filters: { ...input.filters, setFour: key }, topK: TEAM_SET_FINALISTS }, topK: TEAM_SET_FINALISTS })
      if (key === 'KingOfTheSummit') addKotsCritRun()
    }
  } else if (state.filters.setFour === 'KingOfTheSummit') {
    addKotsCritRun()
  }
  return runs
}

async function optimizeTeam(
  state: AppState,
  tw: NonNullable<ReturnType<typeof teamValueWeights>>,
  forced: { carry: string; other: string | null } | undefined,
  onProgress: (p: SearchProgress) => void,
  signal: AbortSignal,
): Promise<OptimizeOutcome> {
  const start = performance.now()
  const team = teamContext(state)
  const runs = teamStage1Inputs(state, tw)
  const STAGE1 = 60 // % do progresso para a etapa 1
  const stats = { nodes: 0, leaves: 0, pruned: 0 }
  const finalists = new Map<string, Disc[]>()
  let main: { prep: ZzzPrepared; problem: SolverProblem } | null = null
  let cancelled = false
  for (let r = 0; r < runs.length && !cancelled; r++) {
    const prep = prepareZzz(runs[r].input)
    // linearizado numa build típica, o objetivo substituto ganha o limite linear do solver (sem ele a busca quase não poda)
    prep.config = { ...prep.config, surrogate: { terms: prep.config.surrogate!.terms, at: surrogatePoint(prep.config, prep.problem.slots, prep.problem.dims) } }
    const evaluator = compileZzz(prep.config)
    let problem = pruneDominated(sortCandidates(prep.problem, evaluator)).problem
    if (state.filters.fast) problem = topPerSlot(problem, FAST_PER_SLOT)
    const out = await runSolver({
      gameId: 'zzz',
      config: prep.config,
      problem,
      signal,
      onProgress: (p) => {
        const frac = p.tasksTotal ? p.tasksDone / p.tasksTotal : 0
        onProgress({ ...p, tasksDone: Math.round(((r + frac) / runs.length) * STAGE1), tasksTotal: 100, leaves: stats.leaves + p.leaves })
      },
    })
    stats.nodes += out.stats.nodes
    stats.leaves += out.stats.leaves
    stats.pruned += out.stats.pruned
    cancelled = out.cancelled
    for (const res of out.results) {
      const discs = res.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
      finalists.set(discs.map((d) => d.id).sort().join('|'), discs)
    }
    if (r === 0) main = { prep, problem }
  }
  if (!main) throw new Error('Busca sem resultado.')

  // etapa 2: o Valor no time exato dos finalistas (cenário do atacante e Aftershock pré-computados uma vez só)
  // o preparo completo (com os stats do combo) é o dos detalhes de cada build; o da etapa 1 só tem os stats do objetivo substituto
  const prep = prepareZzz(buildInput(state, team))
  const evalTv = teamValueEvaluator(state, state.agentKey, forced)
  if (!evalTv) return optimizeSelf(state, onProgress, signal)
  const scored: ResultRow[] = []
  // a build atual sempre entra: o resultado nunca fica abaixo dela só porque a etapa 1 não a viu
  const cur = currentBuild(prep, state)
  if (cur) finalists.set(cur.discs.map((d) => d.id).sort().join('|'), cur.discs)
  const list = [...finalists.values()]
  let carryName = AGENT_BY_KEY[tw.carryKey]?.name ?? tw.carryKey
  for (let i = 0; i < list.length && !signal.aborted; i++) {
    const tv = evalTv(list[i])
    if (tv) {
      carryName = tv.carryName
      scored.push({ value: tv.player, discs: list[i], detail: describeDiscs(prep, list[i]), ofBench: tv.ofBench })
    }
    if (i % 24 === 23) {
      onProgress({ ...stats, tasksDone: STAGE1 + Math.round(((i + 1) / list.length) * (100 - STAGE1)), tasksTotal: 100, elapsedMs: performance.now() - start, best: scored.reduce((a, x) => Math.max(a, x.value), 0), threshold: 0 })
      await tick()
    }
  }
  cancelled = cancelled || signal.aborted
  if (!scored.length) return optimizeSelf(state, onProgress, signal)
  scored.sort((a, b) => b.value - a.value)
  // a build atual no mesmo objetivo, para a comparação do ranking ser justa
  const curTv = cur ? evalTv(cur.discs) : null
  return {
    agentKey: state.agentKey,
    prep,
    results: scored.slice(0, state.filters.topK),
    current: cur && curTv ? { ...cur, value: curTv.player, ofBench: curTv.ofBench } : null,
    stats,
    elapsedMs: performance.now() - start,
    cancelled,
    combinations: countBuilds(main.prep.problem),
    candidates: main.problem.slots.map((s) => s.ids.length),
    fast: state.filters.fast,
    objective: { kind: 'team', carryName, finalists: list.length, teamTerms: tw.weights },
  }
}
