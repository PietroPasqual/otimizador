import assets from './data/assets.json'

interface AgentAsset {
  accent: string | null
  accent2: string | null
  signature: string | null
}

const AGENTS = assets.agents as Record<string, AgentAsset>
const WENGINES = new Set(assets.wengines)
const DISCS = new Set(assets.discs)
const BASE = import.meta.env?.BASE_URL ?? '/'

export const agentPortrait = (key: string): string | null => (AGENTS[key] ? `${BASE}zzz/agents/${key}.webp` : null)
export const agentIcon = (key: string): string | null => (AGENTS[key] ? `${BASE}zzz/icons/${key}.webp` : null)
export const wengineImage = (key: string): string | null => (WENGINES.has(key) ? `${BASE}zzz/wengines/${key}.webp` : null)
export const discSetImage = (key: string): string | null => (DISCS.has(key) ? `${BASE}zzz/discs/${key}.webp` : null)
export const agentAccent = (key: string): string => AGENTS[key]?.accent ?? '#ffd447'
export const signatureWengine = (key: string): string | null => AGENTS[key]?.signature ?? null
