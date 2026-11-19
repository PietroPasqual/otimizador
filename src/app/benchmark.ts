import { compileConversions, computeFinals, F, FINAL_COUNT } from '../games/zzz/calc'
import { DISC_SETS } from '../games/zzz/sets'
import { recommendedFor } from '../games/zzz/kit'
import type { TeammateStats } from '../games/zzz/kits'
import { describeDiscs, prepareZzz } from '../games/zzz/problem'
import { benchmarkReference } from '../games/zzz/score'
import { emptyManualStats, equippedDiscs, type TeammateConfig } from '../games/zzz/team'
import type { Disc, EnemyConfig } from '../games/zzz/types'
import { accountProgress, type AgentProgress } from '../games/zzz/level'
import { type AppState, benchFor, useStore } from '../state/store'
import { refId, stateFor } from './evaluate'
import { buildInput, teamContext } from './optimize'

/**
 * Inimigo do cenário de referência da avaliação de builds: vida infinita, sem resistência, DEF 953 (chefe nível 60) e
 * sempre atordoado, com o multiplicador base (150%) mais o que o time der de bônus de atordoamento.
 */
export const BENCH_ENEMY: EnemyConfig = { def: 953, res: 0, stunned: true, stunMultiplier: 150 }

/** O inimigo do cenário com a duração da rotação para os gatilhos de anomalia (0 = o dano usa a contagem fixa do combo). */
export const benchEnemy = (state: AppState): EnemyConfig => ({ ...BENCH_ENEMY, ...(state.anomalyRotation > 0 ? { anomalyRotation: state.anomalyRotation } : {}) })

const TEAM_SETS = new Set(DISC_SETS.filter((s) => s.key === 'ShockstarDisco' || s.four.some((e) => e.scope === 'team')).map((s) => s.key))

export interface BenchStats {
  stats: TeammateStats
  /** Set 4p com buff de time da build de benchmark, se tiver. */
  fourSet: string | null
}

const finalStats = (fin: Float64Array): TeammateStats => ({
  atkInitial: fin[F.atkInitial],
  atk: fin[F.atk],
  hpInitial: fin[F.hpInitial],
  hp: fin[F.hp],
  def: fin[F.def],
  crit_: fin[F.crit_],
  crit_dmg_: fin[F.crit_dmg_],
  pen_: fin[F.pen_],
  anomProf: fin[F.anomProf],
  anomMas: fin[F.anomMas],
  impact: fin[F.impact],
  enerRegenInitial: fin[F.enerRegenInitial],
  enerRegen: fin[F.enerRegen],
  dazeInc_: fin[F.dazeInc],
})

/**
 * Stats do agente com os discos da conta, pelo mesmo caminho da build de benchmark (benchStatsFor): inclui as conversões do núcleo
 * (ex.: Maestria em Impacto da Nangong Yu) e o 4p próprio, fora os buffs de time. Sem isso o jogador ficava abaixo do benchmark só por
 * a conversão faltar do lado dele.
 */
/** Prepara o cálculo dos stats finais do agente em solo (com conversões e 4p próprio) para avaliar várias builds sem refazer o preparo. */
export function preparePlayerStats(state: AppState, agentKey: string, wengineKey: string | null, progress?: AgentProgress): (discs: Disc[]) => TeammateStats {
  const prog = progress ?? state.progressByAgent[agentKey]
  const solo: AppState = { ...state, mode: 'solo', manualBuffs: [], enemy: benchEnemy(state), progressByAgent: prog ? { ...state.progressByAgent, [agentKey]: prog } : state.progressByAgent }
  const s = { ...stateFor(solo, agentKey), wengineKey }
  const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
  return (discs: Disc[]) => finalStats(describeDiscs(prep, discs).finals)
}

export function playerStatsFor(state: AppState, agentKey: string, wengineKey: string | null, discs: Disc[], progress?: AgentProgress): TeammateStats {
  return preparePlayerStats(state, agentKey, wengineKey, progress)(discs)
}

const cache = new Map<string, BenchStats>()
const BENCH_CACHE_MAX = 200

/** Stats do agente com a sua build de benchmark (100%): igual para qualquer conta; só mindscape e refino vêm da conta. */
export function benchStatsFor(
  state: AppState,
  agentKey: string,
  wengineKey: string | null,
  progress?: AgentProgress,
  sets?: { four?: string | null; two?: string | null },
): BenchStats {
  const prog = progress ?? state.progressByAgent[agentKey]
  const key = [
    agentKey,
    wengineKey ?? '',
    prog?.mindscape ?? 0,
    prog?.wenginePhase ?? 1,
    sets?.four ?? '',
    sets?.two ?? '',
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
    refId(state.rowsByAgent[agentKey]),
  ].join('|')
  const hit = cache.get(key)
  if (hit) {
    cache.delete(key)
    cache.set(key, hit)
    return hit
  }
  const solo: AppState = { ...state, mode: 'solo', manualBuffs: [], enemy: benchEnemy(state), progressByAgent: prog ? { ...state.progressByAgent, [agentKey]: prog } : state.progressByAgent }
  const s = { ...stateFor(solo, agentKey), wengineKey }
  const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
  const { ideal, full } = benchmarkReference(prep, recommendedFor(agentKey), sets)
  const fin = new Float64Array(FINAL_COUNT)
  computeFinals(full, prep.config.base, prep.config.rupture, fin, compileConversions(prep.config.conversions))
  const out: BenchStats = {
    stats: finalStats(fin),
    fourSet: ideal.sets.four && TEAM_SETS.has(ideal.sets.four) ? ideal.sets.four : null,
  }
  cache.set(key, out)
  if (cache.size > BENCH_CACHE_MAX) {
    const oldest = cache.keys().next().value
    if (oldest !== undefined) cache.delete(oldest)
  }
  return out
}

/** Mindscape e refino do colega no cenário (padrão M0 e R1): vêm da configuração do time, não da conta. */
export const teammateProgress = (t: TeammateConfig): AgentProgress => accountProgress(t.mindscape ?? 0, t.refine ?? 1)

/** Time e Bangboo do cenário do agente: o que o usuário editou ou, sem edição, o da regra do agente (teamRules.ts). */
export const benchSetupFor = (state: AppState, agentKey: string) => benchFor(state.benchByAgent, agentKey, state.teammatePresets)

/** Colega do cenário: 'benchmark' vira stats fixos da build de benchmark dele; 'manual' fica como o usuário digitou. */
export function resolveBenchTeammate(state: AppState, t: TeammateConfig): TeammateConfig {
  if (t.source !== 'benchmark' || !t.agentKey) return t
  const b = benchStatsFor(state, t.agentKey, t.wengineKey, teammateProgress(t), { four: t.fourSet, two: t.twoSet })
  return { ...t, source: 'manual', manual: b.stats, manualFourSet: b.fourSet }
}

/**
 * O estado visto pela avaliação de builds: inimigo padrão e o time de referência (colegas com stats fixos, não os discos
 * da conta). O agente avaliado sai do time se estiver nele. Buffs extras do otimizador não entram, nem os do Bangboo (desligado por enquanto).
 */
export function benchmarkScenario(state: AppState, agentKey: string): AppState {
  const setup = benchSetupFor(state, agentKey)
  const team = setup.team.filter((t) => t.agentKey && t.agentKey !== agentKey)
  const teammates = team.map((t) => resolveBenchTeammate(state, t))
  const progressByAgent = { ...state.progressByAgent, ...Object.fromEntries(team.map((t) => [t.agentKey!, teammateProgress(t)])) }
  // Bangboo fora dos times por enquanto: os bônus digitados ficam salvos, mas não entram na nota
  return { ...state, mode: 'team', teammates, progressByAgent, manualBuffs: [], enemy: benchEnemy(state) }
}

/**
 * Converte o time configurado em Avaliar builds (`benchSetupFor`) para os 2 slots do Otimizador:
 * se o colega já tem 6 discos equipados na conta, usa `source: 'equipped'` (reservando os discos dele na busca e mantendo
 * os stats de benchmark preenchidos caso o usuário troque para `manual`); caso contrário, usa os stats resolvidos do benchmark.
 */
export function optimizerTeamFromBench(state: AppState, agentKey = state.agentKey): TeammateConfig[] {
  const setup = benchSetupFor(state, agentKey)
  const list = setup.team
    .filter((t) => t.agentKey && t.agentKey !== agentKey)
    .slice(0, 2)
    .map((t) => {
      const resolved = resolveBenchTeammate(state, t)
      const k = t.agentKey!
      if (t.source === 'benchmark' && equippedDiscs(k, state.discs).length === 6) {
        return { ...resolved, wengineKey: state.wengineByAgent[k] ?? resolved.wengineKey, source: 'equipped' as const }
      }
      return resolved
    })
  while (list.length < 2) {
    list.push({ agentKey: null, wengineKey: null, source: 'manual', manual: emptyManualStats(), manualFourSet: null })
  }
  return list
}

/** Sincroniza o time da aba Otimizar com o time de referência da Avaliação para o agente (e ativa `mode: 'team'`). */
export function syncTeamFromBench(agentKey?: string): void {
  const cur = useStore.getState()
  const target = agentKey ?? cur.agentKey
  if (target !== cur.agentKey) cur.setAgent(target)
  const next = useStore.getState()
  next.setTeammates(optimizerTeamFromBench(next, target), 'team')
}

