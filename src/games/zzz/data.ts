import { signatureWengine } from './assets'
import agentsJson from './data/agents.json'
import meta from './data/meta.json'
import wenginesJson from './data/wengines.json'
import type { AgentData, Attribute, Specialty, WengineData } from './types'

export const AGENTS = agentsJson as unknown as AgentData[]
export const WENGINES = wenginesJson as unknown as WengineData[]
export const DATA_META = meta as { source: string; license: string; commit: string; level: number; wengineModification: number }

export const AGENT_BY_KEY: Record<string, AgentData> = Object.fromEntries(AGENTS.map((a) => [a.key, a]))
export const WENGINE_BY_KEY: Record<string, WengineData> = Object.fromEntries(WENGINES.map((w) => [w.key, w]))

export const ATTRIBUTE_LABELS: Record<Attribute, string> = {
  physical: 'Físico',
  fire: 'Fogo',
  ice: 'Gelo',
  electric: 'Elétrico',
  ether: 'Etéreo',
  wind: 'Vento',
  lumiflux: 'Lumiflux',
}

export const SPECIALTY_LABELS: Record<Specialty, string> = {
  attack: 'Ataque',
  anomaly: 'Anomalia',
  stun: 'Atordoamento',
  support: 'Suporte',
  defense: 'Defesa',
  rupture: 'Ruptura',
  armorer: 'Armeiro',
}

export const AGENT_LEVEL = 60
export const DEF_LEVEL_FACTOR = 794
export const ANOMALY_LEVEL_MULT = 1 + (AGENT_LEVEL - 1) / 59

export const ANOMALY_MULTIPLIER: Partial<Record<Attribute, number>> = {
  fire: 50,
  electric: 125,
  ether: 62.5,
  ice: 500,
  physical: 713,
  wind: 1250,
}

export const ANOMALY_NAMES: Partial<Record<Attribute, string>> = {
  fire: 'Queimadura (por tick)',
  electric: 'Choque (por tick)',
  ether: 'Corrupção (por tick)',
  ice: 'Estilhaço',
  physical: 'Assalto',
  wind: 'Anomalia de Vento',
}

export function defaultWengineFor(agent: AgentData): string | null {
  const sig = signatureWengine(agent.key)
  if (sig && WENGINE_BY_KEY[sig]) return sig
  const own = WENGINES.filter((w) => w.type === agent.specialty)
  const best = own.find((w) => w.rarity === 'S') ?? own[0] ?? WENGINES[0]
  return best?.key ?? null
}
