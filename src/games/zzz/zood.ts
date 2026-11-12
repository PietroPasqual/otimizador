import { DISC_MAX_LEVEL, SLOT_MAIN_KEYS } from './discs'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from './data'
import { SET_INDEX } from './sets'
import { DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscRarity, type DiscSlot, type DiscSubKey } from './types'

export interface ImportResult {
  discs: Disc[]
  wengineByAgent: Record<string, string>
  skipped: number
  warnings: string[]
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null

export function parseZood(text: string): ImportResult {
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    throw new Error('O arquivo não é um JSON válido.')
  }
  const rawDiscs: unknown[] = Array.isArray(data) ? data : isObj(data) && Array.isArray(data.discs) ? data.discs : []
  if (!rawDiscs.length) throw new Error('Nenhum disco encontrado. Use um export no formato ZOOD (Zenless Optimizer).')

  const warnings: string[] = []
  const discs: Disc[] = []
  let skipped = 0
  const unknownSets = new Set<string>()

  rawDiscs.forEach((raw, i) => {
    const d = parseDisc(raw, i, unknownSets)
    if (d) discs.push(d)
    else skipped++
  })
  if (unknownSets.size) warnings.push(`Sets desconhecidos ignorados: ${[...unknownSets].join(', ')}`)

  const wengineByAgent: Record<string, string> = {}
  if (isObj(data) && Array.isArray(data.wengines)) {
    for (const w of data.wengines) {
      if (!isObj(w)) continue
      const key = String(w.key ?? '')
      const loc = String(w.location ?? '')
      if (loc && AGENT_BY_KEY[loc] && WENGINE_BY_KEY[key]) wengineByAgent[loc] = key
    }
  }
  return { discs, wengineByAgent, skipped, warnings }
}

function parseDisc(raw: unknown, i: number, unknownSets: Set<string>): Disc | null {
  if (!isObj(raw)) return null
  const setKey = String(raw.setKey ?? '')
  if (SET_INDEX[setKey] === undefined) {
    if (setKey) unknownSets.add(setKey)
    return null
  }
  const slotKey = String(raw.slotKey ?? '') as DiscSlot
  const mains = SLOT_MAIN_KEYS[slotKey]
  if (!mains) return null
  const mainStatKey = String(raw.mainStatKey ?? '') as DiscMainKey
  if (!mains.includes(mainStatKey)) return null
  const rarity = (['S', 'A', 'B'].includes(String(raw.rarity)) ? raw.rarity : 'S') as DiscRarity
  const level = Math.max(0, Math.min(DISC_MAX_LEVEL[rarity], Number(raw.level ?? 0) || 0))
  const substats: Disc['substats'] = []
  if (Array.isArray(raw.substats)) {
    for (const s of raw.substats) {
      if (!isObj(s)) continue
      const key = String(s.key ?? '') as DiscSubKey
      const upgrades = Math.max(0, Math.min(6, Number(s.upgrades ?? 0) || 0))
      if (!DISC_SUB_KEYS.includes(key) || !upgrades || key === (mainStatKey as string)) continue
      if (substats.some((x) => x.key === key)) continue
      substats.push({ key, upgrades })
    }
  }
  const location = String(raw.location ?? '')
  return {
    id: String(raw.id ?? `disc_${i}`),
    setKey,
    slotKey,
    level,
    rarity,
    mainStatKey,
    substats,
    location: AGENT_BY_KEY[location] ? location : '',
    lock: Boolean(raw.lock),
  }
}

export function toZood(discs: Disc[]): string {
  return JSON.stringify(
    {
      format: 'ZOOD',
      version: 1,
      source: 'otimizador',
      exportDate: Date.now(),
      discs: discs.map(({ id, setKey, slotKey, level, rarity, mainStatKey, substats, location, lock }) => ({
        id,
        setKey,
        slotKey,
        level,
        rarity,
        mainStatKey,
        substats,
        location,
        lock: !!lock,
        trash: false,
      })),
    },
    null,
    1,
  )
}
