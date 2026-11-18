import { AGENT_BY_KEY, AGENTS, WENGINE_BY_KEY } from './data'
import { DISC_MAX_LEVEL, SLOT_MAIN_KEYS } from './discs'
import { type AgentProgress, accountProgress } from './level'
import { SET_BY_KEY } from './sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscRarity, type DiscSlot, type DiscSubKey } from './types'

/** Arquivo de inventário (backup e edição à mão): só os discos, no formato que o otimizador usa. */
export const INVENTORY_FORMAT = 'zzz-optimizer-discs'
export const INVENTORY_VERSION = 1
const MAX_ERRORS = 8
const MAX_DISCS = 5000

const normName = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const AGENT_BY_NORM: Record<string, string> = Object.fromEntries(
  AGENTS.flatMap((a) => [
    [normName(a.key), a.key],
    [normName(a.name), a.key],
  ]),
)

function resolveAgentLocation(loc: unknown): string {
  if (typeof loc !== 'string' || !loc) return ''
  if (AGENT_BY_KEY[loc]) return loc
  return AGENT_BY_NORM[normName(loc)] ?? ''
}

export function exportInventory(discs: Disc[]): string {
  return JSON.stringify({ format: INVENTORY_FORMAT, version: INVENTORY_VERSION, discs }, null, 2)
}

export interface ParsedInventory {
  discs: Disc[]
  /** W-Engines equipados nos agentes (quando o arquivo está no formato ZOOD/ZOD de scanner ou Zenless Optimizer). */
  wengineByAgent?: Record<string, string>
  /** Progresso de mindscape e refino dos agentes (quando o arquivo está no formato ZOOD/ZOD). */
  progressByAgent?: Record<string, AgentProgress>
  /** Discos recusados, cada um com o motivo (limitado aos primeiros). */
  errors: string[]
  skipped: number
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const isInt = (x: unknown, min: number, max: number): x is number => typeof x === 'number' && Number.isInteger(x) && x >= min && x <= max

/** Confere um disco do arquivo; devolve o disco limpo ou o motivo da recusa. */
function checkDisc(raw: unknown, fallbackId: string): Disc | string {
  if (!isObj(raw)) return 'não é um objeto'
  const id = raw.id === undefined ? fallbackId : raw.id
  if (typeof id !== 'string' || !id || id.length > 80) return 'id inválido'
  if (typeof raw.setKey !== 'string' || !SET_BY_KEY[raw.setKey]) return `set desconhecido (${String(raw.setKey)})`
  const slot = String(raw.slotKey) as DiscSlot
  if (!(DISC_SLOTS as readonly string[]).includes(slot)) return `slot inválido (${String(raw.slotKey)})`
  const rarity = raw.rarity as DiscRarity
  if (rarity !== 'S' && rarity !== 'A' && rarity !== 'B') return `raridade inválida (${String(raw.rarity)})`
  if (!isInt(raw.level, 0, DISC_MAX_LEVEL[rarity])) return `nível inválido (${String(raw.level)}; máximo ${DISC_MAX_LEVEL[rarity]} no rank ${rarity})`
  const main = raw.mainStatKey as DiscMainKey
  if (!SLOT_MAIN_KEYS[slot].includes(main)) return `main ${String(raw.mainStatKey)} não existe no slot ${slot}`
  if (!Array.isArray(raw.substats)) return 'substats inválidos'
  // arquivos ZOOD/Zenless Optimizer preenchem slots não desbloqueados com { key: '', upgrades: 0 }
  const rawSubs = raw.substats.filter((s) => !(isObj(s) && s.key === '' && (s.upgrades === 0 || s.upgrades === undefined)))
  if (rawSubs.length > 4) return 'substats: no máximo 4'
  const seen = new Set<string>()
  const substats: Disc['substats'] = []
  const maxUpgrades = Math.floor(raw.level / 3)
  let totalRolls = 0
  for (const s of rawSubs) {
    if (!isObj(s) || !(DISC_SUB_KEYS as readonly string[]).includes(s.key as string)) return `substat inválido (${isObj(s) ? String(s.key) : '?'})`
    if (s.key === main) return `substat igual à main (${String(s.key)})`
    if (seen.has(s.key as string)) return `substat repetido (${String(s.key)})`
    if (!isInt(s.upgrades, 1, 1 + maxUpgrades)) return `rolls inválidos em ${String(s.key)} (1 a ${1 + maxUpgrades} no nível ${raw.level})`
    seen.add(s.key as string)
    totalRolls += s.upgrades
    substats.push({ key: s.key as DiscSubKey, upgrades: s.upgrades })
  }
  if (totalRolls > 4 + maxUpgrades) return `rolls demais no disco (${totalRolls}; máximo ${4 + maxUpgrades} no nível ${raw.level})`
  const location = resolveAgentLocation(raw.location)
  return {
    id,
    setKey: raw.setKey,
    slotKey: slot,
    level: raw.level,
    rarity,
    mainStatKey: main,
    substats,
    location,
    ...(raw.lock === true ? { lock: true } : {}),
    ...(id.startsWith('enka_') ? { fromFile: true } : {}),
  }
}

/** Lê o texto de um arquivo de inventário (o objeto do site, ZOOD/ZOD do Zenless Optimizer ou lista pura de discos); discos inválidos são pulados com o motivo. */
export function parseInventory(text: string): ParsedInventory {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { discs: [], errors: ['O arquivo não é um JSON válido.'], skipped: 0 }
  }
  const list = Array.isArray(data) ? data : isObj(data) && Array.isArray(data.discs) ? data.discs : null
  if (!list) return { discs: [], errors: ['Não achei a lista de discos (esperava { "discs": [...] } ou uma lista).'], skipped: 0 }
  if (list.length > MAX_DISCS) return { discs: [], errors: [`Arquivo com discos demais (${list.length}; máximo ${MAX_DISCS}).`], skipped: 0 }
  const discs: Disc[] = []
  const ids = new Set<string>()
  const errors: string[] = []
  let skipped = 0
  list.forEach((raw, i) => {
    const r = checkDisc(raw, `arq_${i + 1}`)
    const reason = typeof r === 'string' ? r : ids.has(r.id) ? `id repetido (${r.id})` : null
    if (reason || typeof r === 'string') {
      skipped++
      if (errors.length < MAX_ERRORS) errors.push(`Disco ${i + 1}: ${reason}`)
      return
    }
    ids.add(r.id)
    discs.push(r)
  })

  // metadados opcionais do formato ZOOD/ZOD (personagens e W-Engines escaneados)
  let wengineByAgent: Record<string, string> | undefined
  let progressByAgent: Record<string, AgentProgress> | undefined
  if (isObj(data)) {
    const mindscapes = new Map<string, number>()
    const refines = new Map<string, number>()
    if (Array.isArray(data.characters)) {
      for (const c of data.characters) {
        if (!isObj(c)) continue
        const agentKey = resolveAgentLocation(c.key)
        if (!agentKey) continue
        const m = typeof c.mindscape === 'number' && Number.isFinite(c.mindscape) ? Math.max(0, Math.min(6, Math.trunc(c.mindscape))) : 0
        mindscapes.set(agentKey, m)
      }
    }
    if (Array.isArray(data.wengines)) {
      const wMap: Record<string, string> = {}
      for (const w of data.wengines) {
        if (!isObj(w) || typeof w.key !== 'string' || !WENGINE_BY_KEY[w.key]) continue
        const agentKey = resolveAgentLocation(w.location)
        if (!agentKey) continue
        wMap[agentKey] = w.key
        const phase = typeof w.phase === 'number' && Number.isFinite(w.phase) ? Math.max(1, Math.min(5, Math.trunc(w.phase))) : 1
        refines.set(agentKey, phase)
      }
      if (Object.keys(wMap).length) wengineByAgent = wMap
    }
    const agents = new Set([...mindscapes.keys(), ...refines.keys()])
    if (agents.size) {
      progressByAgent = Object.fromEntries([...agents].map((k) => [k, accountProgress(mindscapes.get(k) ?? 0, refines.get(k) ?? 1)]))
    }
  }

  return {
    discs,
    ...(wengineByAgent ? { wengineByAgent } : {}),
    ...(progressByAgent ? { progressByAgent } : {}),
    errors,
    skipped,
  }
}

function sameDiscStats(a: Disc, b: Disc): boolean {
  if (a.setKey !== b.setKey || a.slotKey !== b.slotKey || a.level !== b.level || a.rarity !== b.rarity || a.mainStatKey !== b.mainStatKey) return false
  if (a.substats.length !== b.substats.length) return false
  const byKey = new Map(a.substats.map((s) => [s.key, s.upgrades]))
  return b.substats.every((s) => byKey.get(s.key) === s.upgrades)
}

/** Mantém o selo de verificação pelo UID nos discos `enka_*` do arquivo que continuam idênticos aos que já vieram do Enka. */
export function preserveVerified(current: Disc[], incoming: Disc[]): Disc[] {
  const prevById = new Map(current.map((d) => [d.id, d]))
  return incoming.map((d) => {
    if (!d.fromFile) return d
    const prev = prevById.get(d.id)
    if (prev && !prev.fromFile && sameDiscStats(prev, d)) {
      const { fromFile: _f, ...rest } = d
      return rest
    }
    return d
  })
}

/**
 * Junta o arquivo ao inventário: disco com o mesmo id é atualizado, os outros ficam. Dois discos não ficam no mesmo
 * slot do mesmo agente: o que já estava equipado e não veio no arquivo é solto.
 */
export function mergeDiscs(current: Disc[], incoming: Disc[]): Disc[] {
  const normalized = preserveVerified(current, incoming)
  const ids = new Set(normalized.map((d) => d.id))
  const taken = new Set(normalized.filter((d) => d.location).map((d) => `${d.location}:${d.slotKey}`))
  const kept = current.filter((d) => !ids.has(d.id)).map((d) => (d.location && taken.has(`${d.location}:${d.slotKey}`) ? { ...d, location: '' } : d))
  return [...kept, ...normalized]
}

/** Dois discos do arquivo no mesmo slot do mesmo agente: o segundo é solto (o jogo só equipa um por slot). */
export function dedupeSlots(discs: Disc[]): Disc[] {
  const used = new Set<string>()
  return discs.map((d) => {
    if (!d.location) return d
    const k = `${d.location}:${d.slotKey}`
    if (used.has(k)) return { ...d, location: '' }
    used.add(k)
    return d
  })
}
