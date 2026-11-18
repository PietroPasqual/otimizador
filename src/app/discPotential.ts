import { DISC_MAX_LEVEL, SUB_ROLL } from '../games/zzz/discs'
import { recommendedFor } from '../games/zzz/kit'
import { prepareZzz } from '../games/zzz/problem'
import { benchmarkReference, makeFullEvaluator, maxUseful, subWeights } from '../games/zzz/score'
import { DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscSubKey } from '../games/zzz/types'
import type { AppState } from '../state/store'
import { benchmarkScenario } from './benchmark'
import { evaluationKey, stateFor } from './evaluate'
import { buildInput, teamContext } from './optimize'
import { teamValueWeights } from './teamValue'

/** Quanto cada substat vale para um agente (1 = o melhor) e as mains recomendadas dos discos 4, 5 e 6. */
export interface AgentWeights {
  agentKey: string
  weights: Record<DiscSubKey, number>
  mains: Partial<Record<'4' | '5' | '6', DiscMainKey[]>>
}

const NO_DISCS: Disc[] = []
const cache = new Map<string, AgentWeights>()

/** Os pesos não dependem dos discos da conta: são medidos na build de benchmark do agente, no cenário de referência. */
const weightsKey = (state: AppState, agentKey: string) => evaluationKey({ ...state, discs: NO_DISCS }, agentKey)

export const peekWeights = (state: AppState, agentKey: string): AgentWeights | undefined => cache.get(weightsKey(state, agentKey))

/** Pesos dos substats do agente (dezenas de milissegundos na primeira vez; depois, cache). */
export function agentWeights(state: AppState, agentKey: string): AgentWeights {
  const key = weightsKey(state, agentKey)
  const hit = cache.get(key)
  if (hit) return hit
  const s = benchmarkScenario(stateFor({ ...state, discs: NO_DISCS }, agentKey), agentKey)
  const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
  const rec = recommendedFor(agentKey)
  const tw = teamValueWeights(state, agentKey)
  const { full } = benchmarkReference(prep, rec, undefined, tw?.weights)
  const out: AgentWeights = { agentKey, weights: subWeights(makeFullEvaluator(prep.config, tw?.weights), Float64Array.from(full)), mains: rec?.mains ?? {} }
  if (cache.size > 120) cache.clear()
  cache.set(key, out)
  return out
}

export interface DiscPotential {
  /** Substats atuais, em fração do melhor disco possível com a mesma main (0 a 1). */
  now: number
  /** Teto: os upgrades que faltam caindo todos no substat mais útil que o disco pode ter. */
  max: number
  /** Upgrades que ainda faltam até o nível máximo. */
  remaining: number
  /** Discos 4, 5 e 6: a main está entre as recomendadas? (null nos slots de main fixa ou sem guia). */
  mainOk: boolean | null
}

const scale = (k: DiscSubKey, d: Disc) => SUB_ROLL[k][d.rarity] / SUB_ROLL[k].S

/**
 * Potencial de um disco para um agente, como o "potencial" das relíquias do Fribbels: rolls úteis dos substats
 * (cada roll vale o peso do substat para o agente) divididos pelos de um disco perfeito com a mesma main.
 */
export function discPotential(d: Disc, w: AgentWeights): DiscPotential {
  const perfect = maxUseful(w.weights, d.mainStatKey)
  const useful = d.substats.reduce((a, s) => a + w.weights[s.key] * s.upgrades * scale(s.key, d), 0)
  const remaining = Math.max(0, Math.floor(DISC_MAX_LEVEL[d.rarity] / 3) - Math.floor(d.level / 3))
  const own = d.substats.map((s) => s.key)
  // discos com menos de 4 substats gastam os primeiros upgrades desbloqueando substats inéditos (não podem dar 6 rolls num único substat)
  const addable =
    d.substats.length < 4
      ? DISC_SUB_KEYS.filter((k) => !own.includes(k) && k !== (d.mainStatKey as string))
          .map((k) => ({ key: k, val: w.weights[k] * scale(k, d) }))
          .sort((a, b) => b.val - a.val)
      : []
  const unlocks = Math.min(remaining, addable.length, Math.max(0, 4 - d.substats.length))
  const unlocked = addable.slice(0, unlocks)
  const unlockGain = unlocked.reduce((a, x) => a + Math.max(0, x.val), 0)
  const rollsLeft = remaining - unlocks
  const best = Math.max(0, ...own.map((k) => w.weights[k] * scale(k, d)), ...unlocked.map((x) => x.val))
  const slot = d.slotKey
  const mains = slot === '4' || slot === '5' || slot === '6' ? w.mains[slot] : undefined
  return {
    now: perfect > 0 ? useful / perfect : 0,
    max: perfect > 0 ? Math.min(1, (useful + unlockGain + rollsLeft * best) / perfect) : 0,
    remaining,
    mainOk: mains?.length ? mains.includes(d.mainStatKey) : null,
  }
}
