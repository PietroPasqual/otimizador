import { ANOMALY_MULTIPLIER } from './data'
import { presetRows } from './kit'
import type { AgentData, ComboRow } from './types'

let counter = 0
export const rowId = () => `r${Date.now().toString(36)}${(counter++).toString(36)}`

/** Combo padrão: o do preset do agente, quando existe; senão um golpe genérico da especialidade. */
export function defaultRows(agent: AgentData): ComboRow[] {
  const preset = presetRows(agent.key)
  if (preset) return preset.map((r) => ({ ...r, id: rowId() }))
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
