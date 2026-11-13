import { compileConversions, computeFinals, F, FINAL_COUNT } from '../games/zzz/calc'
import { DISC_SETS } from '../games/zzz/sets'
import { recommendedFor } from '../games/zzz/kit'
import type { TeammateStats } from '../games/zzz/kits'
import { prepareZzz } from '../games/zzz/problem'
import { benchmarkReference } from '../games/zzz/score'
import type { TeammateConfig } from '../games/zzz/team'
import type { EnemyConfig } from '../games/zzz/types'
import type { AppState } from '../state/store'
import { stateFor } from './evaluate'
import { buildInput, teamContext } from './optimize'

/**
 * Inimigo do cenário de referência da avaliação de builds: vida infinita, sem resistência, DEF 953 (chefe nível 60) e
 * sempre atordoado, com o multiplicador base (150%) mais o que o time der de bônus de atordoamento.
 */
export const BENCH_ENEMY: EnemyConfig = { def: 953, res: 0, stunned: true, stunMultiplier: 150 }

const TEAM_SETS = new Set(DISC_SETS.filter((s) => s.four.some((e) => e.scope === 'team')).map((s) => s.key))

export interface BenchStats {
  stats: TeammateStats
  /** Set 4p com buff de time da build de benchmark, se tiver. */
  fourSet: string | null
}

const cache = new Map<string, BenchStats>()

/** Stats do agente com a sua build de benchmark (100%): igual para qualquer conta; só mindscape e refino vêm da conta. */
export function benchStatsFor(state: AppState, agentKey: string, wengineKey: string | null): BenchStats {
  const prog = state.progressByAgent[agentKey]
  const key = `${agentKey}|${wengineKey}|${prog?.mindscape ?? 0}|${prog?.wenginePhase ?? 1}`
  const hit = cache.get(key)
  if (hit) return hit
  const solo: AppState = { ...state, mode: 'solo', manualBuffs: [], enemy: BENCH_ENEMY }
  const s = { ...stateFor(solo, agentKey), wengineKey }
  const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
  const { ideal, full } = benchmarkReference(prep, recommendedFor(agentKey))
  const fin = new Float64Array(FINAL_COUNT)
  computeFinals(full, prep.config.base, prep.config.rupture, fin, compileConversions(prep.config.conversions))
  const out: BenchStats = {
    stats: {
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
    },
    fourSet: ideal.sets.four && TEAM_SETS.has(ideal.sets.four) ? ideal.sets.four : null,
  }
  cache.set(key, out)
  return out
}

/** Colega do cenário: 'benchmark' vira stats fixos da build de benchmark dele; 'manual' fica como o usuário digitou. */
export function resolveBenchTeammate(state: AppState, t: TeammateConfig): TeammateConfig {
  if (t.source !== 'benchmark' || !t.agentKey) return t
  const b = benchStatsFor(state, t.agentKey, t.wengineKey)
  return { ...t, source: 'manual', manual: b.stats, manualFourSet: b.fourSet }
}

/**
 * O estado visto pela avaliação de builds: inimigo padrão e o time de referência (colegas com stats fixos, não os discos
 * da conta). O agente avaliado sai do time se estiver nele. Buffs extras do otimizador não entram.
 */
export function benchmarkScenario(state: AppState, agentKey: string): AppState {
  const teammates = state.benchTeam.filter((t) => t.agentKey && t.agentKey !== agentKey).map((t) => resolveBenchTeammate(state, t))
  return { ...state, mode: 'team', teammates, manualBuffs: [], enemy: BENCH_ENEMY }
}
