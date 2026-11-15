import { AGENT_BY_KEY, WENGINES, WENGINE_BY_KEY } from '../games/zzz/data'
import { signatureWengine } from '../games/zzz/assets'
import { MAX_PROGRESS } from '../games/zzz/level'
import type { Grade } from '../games/zzz/score'
import type { AppState } from '../state/store'
import { evaluateAgent } from './evaluate'

/** Refino usado na comparação: S-Rank no R1 (o que quase todo mundo tem), A-Rank e B-Rank no R5 (o que se consegue juntando cópias). */
export const COMPARE_REFINE = { S: 1, A: 5, B: 5 } as const

export type WengineKind = 'equipped' | 'signature' | 's' | 'a' | 'b'

export interface WengineOption {
  key: string
  refine: number
  kind: WengineKind
}

export interface WengineRow extends WengineOption {
  /** O que a busca mede: dano do combo do agente ou, em suporte/atordoamento/defesa, o dano do atacante com os buffs dele (Valor no time). */
  value: number
  /** Diferença do `value` para o W-Engine equipado (fração; o equipado é 0). */
  diff: number
  /** Nota composta (1 = 100%) e a diferença em pontos de nota para o equipado (fração). */
  score: number
  scoreDiff: number
  grade: Grade
}

/**
 * Os W-Engines a comparar para o agente: o equipado (base, no refino em uso), a assinatura no R1, os outros S-Rank da especialidade no R1 e os
 * A-Rank e B-Rank no R5. A assinatura equipada no mesmo refino não repete; a mesma arma em outro refino entra como opção à parte.
 */
export function wengineOptions(agentKey: string, equippedKey: string | null, equippedRefine: number): WengineOption[] {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent) return []
  const out: WengineOption[] = []
  if (equippedKey && WENGINE_BY_KEY[equippedKey]) out.push({ key: equippedKey, refine: equippedRefine, kind: 'equipped' })
  const sig = signatureWengine(agentKey)
  const seen = new Set(out.map((o) => `${o.key}:${o.refine}`))
  const add = (key: string, kind: WengineKind) => {
    const w = WENGINE_BY_KEY[key]
    if (!w) return
    const refine = COMPARE_REFINE[w.rarity]
    if (seen.has(`${key}:${refine}`)) return
    seen.add(`${key}:${refine}`)
    out.push({ key, refine, kind })
  }
  if (sig) add(sig, 'signature')
  for (const w of WENGINES.filter((x) => x.type === agent.specialty && x.key !== sig)) add(w.key, w.rarity === 'S' ? 's' : w.rarity === 'A' ? 'a' : 'b')
  return out
}

/** Avalia o agente com um W-Engine e refino no lugar do equipado, com os mesmos discos, time e cenário. Não mexe no estado do site. */
export function evaluateWengine(state: AppState, agentKey: string, o: WengineOption) {
  const prog = state.progressByAgent[agentKey] ?? MAX_PROGRESS
  const next: AppState = {
    ...state,
    wengineKey: agentKey === state.agentKey ? o.key : state.wengineKey,
    wengineByAgent: { ...state.wengineByAgent, [agentKey]: o.key },
    progressByAgent: { ...state.progressByAgent, [agentKey]: { ...prog, wenginePhase: o.refine } },
  }
  const ev = evaluateAgent(next, agentKey)
  if (!ev.composite || !ev.detail) return null
  return { value: ev.teamValue ? ev.teamValue.player : ev.detail.total, score: ev.composite.overall, grade: ev.composite.grade }
}

export type WengineEval = NonNullable<ReturnType<typeof evaluateWengine>>

/** A linha de uma opção, com a diferença para a base (o W-Engine equipado). */
export const wengineRow = (o: WengineOption, r: WengineEval, base: WengineEval): WengineRow => ({ ...o, ...r, diff: r.value / base.value - 1, scoreDiff: r.score - base.score })

/** Compara as opções de W-Engine (a primeira, o equipado, é a base). Devolve as linhas já com a diferença para o equipado; null sem discos para avaliar. */
export function compareWengines(state: AppState, agentKey: string, options: WengineOption[]): WengineRow[] | null {
  const base = options[0] && evaluateWengine(state, agentKey, options[0])
  if (!base || !(base.value > 0)) return null
  const rows: WengineRow[] = []
  for (const o of options) {
    const r = o === options[0] ? base : evaluateWengine(state, agentKey, o)
    if (r) rows.push(wengineRow(o, r, base))
  }
  return rows
}
