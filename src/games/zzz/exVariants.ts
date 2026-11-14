import exVariantsJson from './data/exVariants.json'
import type { ComboRow } from './types'

/**
 * EX pagos e EX de custo 0 sob condição (Dialyn, Nangong Yu, Promeia, Velina, Phoenix) e Daze de Cadeia e Ultimate (dados do dono do projeto,
 * `scripts/build-ex-variants.py`). A linha de EX do combo do ZO vira, conforme o agente: marcada como custo 0 com contagem própria (Promeia),
 * com casts sem custo (Nangong Yu), trocada pelas variantes (Phoenix) ou acompanhada de linhas extras (Dialyn, Velina, Promeia).
 */
interface Variant {
  label: string
  damageType: ComboRow['damageType']
  multiplier: number
  daze: number
  count: number
  noEnergy: boolean
}
interface Patch {
  match: string
  noEnergy?: boolean
  count?: number
  daze?: number
  freeCount?: number
}
interface Entry {
  add?: Variant[]
  patch?: Patch[]
  replace?: { match: string; rows: Variant[] }[]
  chainUlt: { chain: [number, number]; ult: [number, number] }
}
const DATA = (exVariantsJson as unknown as { agents: Record<string, Entry> }).agents

const toRow = (v: Variant, newId: () => string): ComboRow => ({
  id: newId(),
  label: v.label,
  kind: 'standard',
  damageType: v.damageType,
  attribute: 'agent',
  scaling: 'atk',
  multiplier: v.multiplier,
  count: v.count,
  daze: v.daze,
  ...(v.noEnergy ? { noEnergy: true } : {}),
})

export function withExVariants<T extends Omit<ComboRow, 'id'>>(agentKey: string, rows: T[], newId: () => string): (T | ComboRow)[] {
  const e = DATA[agentKey]
  if (!e) return rows
  let out: (T | ComboRow)[] = rows.map((r) => {
    const p = e.patch?.find((x) => r.label.includes(x.match))
    return p ? { ...r, ...(p.noEnergy ? { noEnergy: true } : {}), ...(p.count !== undefined ? { count: p.count } : {}), ...(p.daze !== undefined ? { daze: p.daze } : {}), ...(p.freeCount !== undefined ? { freeCount: p.freeCount } : {}) } : r
  })
  for (const rep of e.replace ?? []) {
    const i = out.findIndex((r) => r.label.includes(rep.match))
    if (i >= 0) out = [...out.slice(0, i), ...rep.rows.map((v) => toRow(v, newId)), ...out.slice(i + 1)]
  }
  return [...out, ...(e.add ?? []).map((v) => toRow(v, newId))]
}

/** Dano e Daze de Cadeia e Ultimate (conferem com o combo; o Daze deles não soma na barra: acontecem dentro da janela de atordoamento). */
export const chainUltData = (agentKey: string) => DATA[agentKey]?.chainUlt ?? null
