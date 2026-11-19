import { AGENT_BY_KEY, WENGINES, WENGINE_BY_KEY } from '../games/zzz/data'
import { signatureWengine } from '../games/zzz/assets'
import { MAX_PROGRESS } from '../games/zzz/level'
import { describeDiscs, prepareZzz } from '../games/zzz/problem'
import { equippedDiscs } from '../games/zzz/team'
import type { AppState } from '../state/store'
import { benchmarkScenario } from './benchmark'
import { stateFor } from './evaluate'
import { buildInput, teamContext } from './optimize'
import { prepareWengineTeamValue, teamValue } from './teamValue'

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
}

/**
 * Os W-Engines a comparar para o agente: o equipado (base, no refino em uso — ou "Sem W-Engine" quando vazio),
 * a assinatura no refino escolhido (R1 padrão, ou R5), os outros S-Rank da especialidade no mesmo refino e os
 * A-Rank e B-Rank no R5. A assinatura equipada no mesmo refino não repete; a mesma arma em outro refino entra como opção à parte.
 */
export function wengineOptions(agentKey: string, equippedKey: string | null, equippedRefine: number, sRefine: number = COMPARE_REFINE.S): WengineOption[] {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent) return []
  const out: WengineOption[] = []
  if (equippedKey && WENGINE_BY_KEY[equippedKey]) {
    out.push({ key: equippedKey, refine: equippedRefine, kind: 'equipped' })
  } else if (equippedKey === null) {
    out.push({ key: '', refine: 1, kind: 'equipped' })
  }
  const sig = signatureWengine(agentKey)
  const seen = new Set(out.map((o) => `${o.key}:${o.refine}`))
  const add = (key: string, kind: WengineKind) => {
    const w = WENGINE_BY_KEY[key]
    if (!w) return
    const refine = w.rarity === 'S' ? sRefine : COMPARE_REFINE[w.rarity]
    if (seen.has(`${key}:${refine}`)) return
    seen.add(`${key}:${refine}`)
    out.push({ key, refine, kind })
  }
  if (sig) add(sig, 'signature')
  for (const w of WENGINES.filter((x) => x.type === agent.specialty && x.key !== sig)) add(w.key, w.rarity === 'S' ? 's' : w.rarity === 'A' ? 'a' : 'b')
  return out
}

function withWengineMap(map: Record<string, string>, agentKey: string, wkey: string | null): Record<string, string> {
  const out = { ...map }
  if (wkey) out[agentKey] = wkey
  else delete out[agentKey]
  return out
}

/** Avalia o agente com um W-Engine e refino no lugar do equipado, com os mesmos discos, time e cenário (sem rodar scoreBuild/lookahead). */
export function evaluateWengine(state: AppState, agentKey: string, o: WengineOption) {
  const discs = equippedDiscs(agentKey, state.discs)
  if (!discs.length) return null
  const wkey = o.key || null
  const prog = state.progressByAgent[agentKey] ?? MAX_PROGRESS
  const next: AppState = {
    ...state,
    agentKey,
    wengineKey: wkey,
    wengineByAgent: withWengineMap(state.wengineByAgent, agentKey, wkey),
    progressByAgent: { ...state.progressByAgent, [agentKey]: { ...prog, wenginePhase: o.refine } },
  }
  const tv = teamValue(next, agentKey, discs)
  if (tv) return { value: tv.player }
  const s = { ...benchmarkScenario(stateFor(next, agentKey), agentKey), wengineKey: wkey }
  const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
  return { value: describeDiscs(prep, discs).total }
}

export type WengineEval = NonNullable<ReturnType<typeof evaluateWengine>>

/**
 * Prepara a avaliação de múltiplos W-Engines para o mesmo agente sem reconstruir o cenário do atacante nem o contexto dos colegas a cada arma.
 */
export function prepareWengineEvaluator(state: AppState, agentKey: string): ((o: WengineOption) => WengineEval | null) | null {
  const discs = equippedDiscs(agentKey, state.discs)
  if (!discs.length) return null
  const prog = state.progressByAgent[agentKey] ?? MAX_PROGRESS
  const fastTv = prepareWengineTeamValue(state, agentKey, discs)
  let checkedTv: boolean | null = null
  const baseSc = benchmarkScenario(stateFor(state, agentKey), agentKey)
  const baseCtx = teamContext(baseSc)
  return (o: WengineOption) => {
    const wkey = o.key || null
    if (fastTv) {
      if (checkedTv === null) {
        const first = evaluateWengine(state, agentKey, o)
        checkedTv = !!first && !!teamValue(
          {
            ...state,
            agentKey,
            wengineKey: wkey,
            wengineByAgent: withWengineMap(state.wengineByAgent, agentKey, wkey),
            progressByAgent: { ...state.progressByAgent, [agentKey]: { ...prog, wenginePhase: o.refine } },
          },
          agentKey,
          discs,
        )
        if (checkedTv && first) return first
      } else if (checkedTv) {
        const v = fastTv(wkey, o.refine)
        if (v !== null) return { value: v }
      }
    }
    const s: AppState = {
      ...baseSc,
      wengineKey: wkey,
      wengineByAgent: withWengineMap(baseSc.wengineByAgent, agentKey, wkey),
      progressByAgent: { ...baseSc.progressByAgent, [agentKey]: { ...prog, wenginePhase: o.refine } },
    }
    const prep = prepareZzz({ ...buildInput(s, baseCtx), discs: [] })
    return { value: describeDiscs(prep, discs).total }
  }
}

/** A linha de uma opção, com a diferença para a base (o W-Engine equipado). */
export const wengineRow = (o: WengineOption, r: WengineEval, base: WengineEval): WengineRow => ({ ...o, ...r, diff: r.value / base.value - 1 })

/** Compara as opções de W-Engine (a primeira, o equipado, é a base). Devolve as linhas já com a diferença para o equipado; null sem discos para avaliar. */
export function compareWengines(state: AppState, agentKey: string, options: WengineOption[]): WengineRow[] | null {
  if (!options.length) return null
  const evalFn = prepareWengineEvaluator(state, agentKey)
  if (!evalFn) return null
  const base = evalFn(options[0])
  if (!base || !(base.value > 0)) return null
  const rows: WengineRow[] = [wengineRow(options[0], base, base)]
  for (let i = 1; i < options.length; i++) {
    const r = evalFn(options[i])
    if (r) rows.push(wengineRow(options[i], r, base))
  }
  return rows
}
