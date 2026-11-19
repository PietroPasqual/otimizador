import { AGENT_BY_KEY } from '../games/zzz/data'
import { MAX_PROGRESS } from '../games/zzz/level'
import { describeDiscs, prepareZzz } from '../games/zzz/problem'
import { equippedDiscs } from '../games/zzz/team'
import type { AppState } from '../state/store'
import { benchmarkScenario } from './benchmark'
import { stateFor } from './evaluate'
import { buildInput, teamContext } from './optimize'
import { teamValue } from './teamValue'

export interface MindscapeRow {
  mindscape: number
  /** Dano do combo do agente ou Valor no time (para suporte, atordoamento e defesa). */
  value: number
  /** Ganho percentual em relação a M0 (fração; M0 é 0). */
  diffFromM0: number
  /** Ganho percentual em relação ao Mindscape atual do agente (fração; o atual é 0). */
  diffFromCurrent: number
  isCurrent: boolean
}

/**
 * Compara os Mindscapes M0 a M6 do agente com os mesmos discos, W-Engine, time e cenário.
 * Devolve null se o agente não existir ou não tiver discos equipados.
 */
export function compareMindscapes(state: AppState, agentKey: string): MindscapeRow[] | null {
  if (!AGENT_BY_KEY[agentKey]) return null
  const discs = equippedDiscs(agentKey, state.discs)
  if (!discs.length) return null
  const prog = state.progressByAgent[agentKey] ?? MAX_PROGRESS
  const currentM = Math.max(0, Math.min(6, prog.mindscape ?? 0))
  const useTeamVal = !!teamValue(state, agentKey, discs)
  const baseSc = useTeamVal ? null : benchmarkScenario(stateFor(state, agentKey), agentKey)
  const baseCtx = baseSc ? teamContext(baseSc) : null

  const values: number[] = []
  for (let m = 0; m <= 6; m++) {
    const nextProg = { ...prog, mindscape: m }
    if (useTeamVal) {
      const next: AppState = {
        ...state,
        progressByAgent: { ...state.progressByAgent, [agentKey]: nextProg },
      }
      const tv = teamValue(next, agentKey, discs)
      if (!tv || !(tv.player > 0)) return null
      values.push(tv.player)
    } else {
      const s: AppState = {
        ...baseSc!,
        progressByAgent: { ...baseSc!.progressByAgent, [agentKey]: nextProg },
      }
      const prep = prepareZzz({ ...buildInput(s, baseCtx!), discs: [] })
      const total = describeDiscs(prep, discs).total
      if (!(total > 0)) return null
      values.push(total)
    }
  }

  const baseM0 = values[0]
  const baseCur = values[currentM]
  if (!(baseM0 > 0) || !(baseCur > 0)) return null

  return values.map((value, mindscape) => ({
    mindscape,
    value,
    diffFromM0: value / baseM0 - 1,
    diffFromCurrent: value / baseCur - 1,
    isCurrent: mindscape === currentM,
  }))
}
