import aftershockJson from './data/aftershock.json'
import type { ComboRow } from './types'

/**
 * Aftershock (nível 12, dados do dono do projeto, `scripts/build-aftershock.py`). Todo Aftershock usa os stats do dono do golpe e soma Daze
 * com o Impacto dele, então entra como linhas extras no combo do próprio agente: categoria primária (Basic, Special, EX, Chain...) mais o
 * bônus de Aftershock, contagem por ciclo de 30 s e Daze próprio. Os golpes do combo do ZO que também contam como Aftershock só ganham a marca.
 */
interface Raw {
  label: string
  damageType: ComboRow['damageType']
  multiplier: number
  daze: number
  count: number
  noEnergy: boolean
}
const DATA = aftershockJson as unknown as { rows: Record<string, Raw[]>; flags: Record<string, ComboRow['damageType'][]> }

/** Só as linhas extras de Aftershock do agente (o golpe fora de campo do aftershock.json), sem os golpes do combo que apenas ganham a marca. */
export function aftershockRowsOf(agentKey: string, newId: () => string): ComboRow[] {
  return (DATA.rows[agentKey] ?? []).map((x) => ({
    id: newId(),
    label: `Aftershock: ${x.label}`,
    kind: 'standard',
    damageType: x.damageType,
    attribute: 'agent',
    scaling: 'atk',
    multiplier: x.multiplier,
    count: x.count,
    aftershock: true,
    daze: x.daze,
    ...(x.noEnergy ? { noEnergy: true } : {}),
  }))
}

/** Linhas extras de Aftershock do agente (já na rotação de 30 s) e a marca dos golpes do combo que também são Aftershock. */
export function withAftershock<T extends Omit<ComboRow, 'id'>>(agentKey: string, rows: T[], newId: () => string): (T | ComboRow)[] {
  const flags = DATA.flags[agentKey] ?? []
  const marked = rows.map((r) => (flags.includes(r.damageType) && (r.kind === 'standard' || r.kind === 'sheer') ? { ...r, aftershock: true } : r))
  return [...marked, ...aftershockRowsOf(agentKey, newId)]
}

export const hasAftershock = (agentKey: string) => !!DATA.rows[agentKey]?.length || !!DATA.flags[agentKey]?.length
