import { ANOMALY_MULTIPLIER } from './data'
import { presetRows } from './kit'
import { withAftershock } from './aftershock'
import { withExVariants } from './exVariants'
import { rotationFor } from './rotation'
import type { AgentData, ComboRow } from './types'

let counter = 0
export const rowId = () => `r${Date.now().toString(36)}${(counter++).toString(36)}`

const ROTATION_GROUPS: [ComboRow['damageType'], 'basic' | 'ex' | 'dodge' | 'assist' | 'chain' | 'ult'][] = [
  ['basic', 'basic'],
  ['exSpecial', 'ex'],
  ['dodgeCounter', 'dodge'],
  ['assist', 'assist'],
  ['chain', 'chain'],
  ['ult', 'ult'],
]

/**
 * Escala as contagens do combo para a rotação de 30 s do agente (`rotation.ts`): cada grupo de golpes (básico, EX, esquiva,
 * assistência, Cadeia, Ultimate) passa a somar o que a rotação manda, na mesma proporção entre as linhas do grupo. Assim o dano, a
 * energia, o Daze e a anomalia saem dos mesmos golpes. Linhas de anomalia, Disorder e de outros tipos não mudam.
 */
/** Linhas do preset que contam como um tipo de golpe só para receber bônus, sem serem casts da rotação (o Sear da Phoenix). */
const isPseudo = (r: ComboRow) => /^Sear\b|conta como/i.test(r.label)

export function scaleToRotation(agentKey: string, rows: ComboRow[]): ComboRow[] {
  const rot = rotationFor(agentKey)
  return rows.map((r) => {
    if (isPseudo(r)) return { ...r, noEnergy: true } // não é cast: não gasta nem escala
    if (r.kind !== 'standard' && r.kind !== 'sheer') return r
    const g = ROTATION_GROUPS.find(([t]) => t === r.damageType)
    if (!g) return r
    const total = rows.filter((x) => x.damageType === g[0] && (x.kind === 'standard' || x.kind === 'sheer') && !isPseudo(x)).reduce((a, x) => a + x.count, 0)
    return total > 0 ? { ...r, count: (r.count * rot[g[1]]) / total } : r
  })
}

/** Combo padrão: o do preset do agente, quando existe; senão um golpe genérico da especialidade. Escalado para a rotação de 30 s. */
export function defaultRows(agent: AgentData): ComboRow[] {
  const preset = presetRows(agent.key)
  // o combo na rotação de 30 s, mais os golpes de Aftershock do agente (com contagem e Daze próprios, fora da escala)
  if (preset) return withAftershock(agent.key, withExVariants(agent.key, scaleToRotation(agent.key, preset.map((r) => ({ ...r, id: rowId() }))), rowId) as ComboRow[], rowId) as ComboRow[]
  if (agent.specialty === 'rupture') {
    return [{ id: rowId(), label: 'Golpe Sheer', kind: 'sheer', damageType: 'exSpecial', attribute: 'agent', scaling: 'atk', multiplier: 500, count: 1 }]
  }
  if (agent.specialty === 'anomaly') {
    return [
      { id: rowId(), label: 'Golpe direto', kind: 'standard', damageType: 'exSpecial', attribute: 'agent', scaling: 'atk', multiplier: 500, count: 1 },
      {
        id: rowId(),
        label: 'Anomalia',
        kind: 'anomaly',
        damageType: 'other',
        attribute: 'agent',
        scaling: 'atk',
        multiplier: ANOMALY_MULTIPLIER[agent.attribute] ?? 500,
        count: agent.attribute === 'fire' || agent.attribute === 'ether' ? 20 : agent.attribute === 'electric' ? 10 : 1,
        trigger: true,
      },
    ]
  }
  return [{ id: rowId(), label: 'Golpe principal', kind: 'standard', damageType: 'exSpecial', attribute: 'agent', scaling: 'atk', multiplier: 500, count: 1 }]
}
