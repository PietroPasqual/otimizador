import assets from './data/assets.json'
import { AGENTS, WENGINE_BY_KEY } from './data'
import { DISC_MAX_LEVEL, SLOT_MAIN_KEYS, SUB_ROLL } from './discs'
import { type AgentProgress, accountProgress } from './level'
import { SET_INDEX } from './sets'
import { DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscRarity, type DiscSlot, type DiscSubKey } from './types'

/** Perfil puxado pelo UID na API do Enka.Network (vitrine de agentes do jogo). */
export interface EnkaImport {
  uid: string
  nickname: string
  /** Foto de perfil do Inter-Knot (ProfileDetail.ProfileId); null se o jogo não mandou. */
  profileId: string | null
  /** Nível do Inter-Knot. */
  level: number | null
  ttl: number
  discs: Disc[]
  wengineByAgent: Record<string, string>
  progressByAgent: Record<string, AgentProgress>
  /** Nível, núcleo e nível do W-Engine reais da conta, só para avisar na tela (a nota usa nível 60, núcleo F e W-Engine 60). */
  realByAgent: Record<string, { level: number; core: number; wengineLevel: number | null }>
  /** Agentes da vitrine, na ordem do jogo. */
  agents: string[]
  warnings: string[]
}

const AGENT_BY_ID: Record<string, string> = Object.fromEntries(AGENTS.map((a) => [a.id, a.key]))
const WENGINE_BY_ID = assets.wengineIds as Record<string, string>
const SET_BY_SUIT = assets.suitIds as Record<string, string>
const RARITY: Record<number, DiscRarity> = { 4: 'S', 3: 'A', 2: 'B' }

/** Ids de stat do Enka para as chaves de disco. */
const MAIN_BY_PROP: Record<number, DiscMainKey> = {
  11103: 'hp',
  11102: 'hp_',
  12103: 'atk',
  12102: 'atk_',
  13103: 'def',
  13102: 'def_',
  20103: 'crit_',
  21103: 'crit_dmg_',
  23103: 'pen_',
  31203: 'anomProf',
  31402: 'anomMas_',
  12202: 'impact_',
  30502: 'enerRegen_',
  31503: 'physical_dmg_',
  31603: 'fire_dmg_',
  31703: 'ice_dmg_',
  31803: 'electric_dmg_',
  31903: 'ether_dmg_',
  32303: 'wind_dmg_',
}
const SUB_BY_PROP: Record<number, DiscSubKey> = {
  11103: 'hp',
  11102: 'hp_',
  12103: 'atk',
  12102: 'atk_',
  13103: 'def',
  13102: 'def_',
  20103: 'crit_',
  21103: 'crit_dmg_',
  23203: 'pen',
  31203: 'anomProf',
}
/** Valor de 1 roll no formato do Enka (% em centésimos de ponto). */
const enkaRoll = (k: DiscSubKey, r: DiscRarity) => (k.endsWith('_') ? Math.round(SUB_ROLL[k][r] * 10000) : SUB_ROLL[k][r])

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null
const num = (x: unknown, d = 0) => (typeof x === 'number' && Number.isFinite(x) ? x : d)
const list = (x: unknown): unknown[] => (Array.isArray(x) ? x : [])

export class EnkaError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
  }
}

export function enkaErrorMessage(status: number): string {
  switch (status) {
    case 400:
      return 'UID inválido. Use o número que aparece no seu perfil do jogo (9 ou 10 dígitos).'
    case 404:
      return 'Nenhuma conta encontrada com esse UID.'
    case 424:
      return 'O jogo está em manutenção ou acabou de atualizar. Tente de novo mais tarde.'
    case 429:
      return 'Muitas consultas seguidas. Espere um minuto e tente de novo.'
    case 504:
      return 'O Enka.Network demorou demais para responder. Tente de novo em alguns instantes.'
    default:
      return `O Enka.Network não respondeu (erro ${status}). Tente de novo em alguns minutos.`
  }
}

export const isValidUid = (uid: string) => /^\d{8,10}$/.test(uid)

export async function fetchEnka(uid: string, signal?: AbortSignal): Promise<EnkaImport> {
  const clean = uid.trim()
  if (!isValidUid(clean)) throw new EnkaError(enkaErrorMessage(400), 400)
  let res: Response
  try {
    res = await fetch(`/api/zzz/${clean}`, { signal, headers: { accept: 'application/json' } })
  } catch (e) {
    if (e instanceof DOMException && e.name === 'AbortError') throw e
    throw new EnkaError('Sem conexão com o servidor. Confira a internet e tente de novo.', 0)
  }
  if (!res.ok) throw new EnkaError(enkaErrorMessage(res.status), res.status)
  let data: unknown
  try {
    data = await res.json()
  } catch {
    throw new EnkaError('A resposta do Enka.Network veio em um formato inesperado.', 502)
  }
  return parseEnka(data, clean)
}

function parseDisc(raw: unknown, agentKey: string, warnings: Set<string>): Disc | null {
  if (!isObj(raw)) return null
  const eq = isObj(raw.Equipment) ? raw.Equipment : null
  if (!eq) return null
  const id = num(eq.Id)
  const setKey = SET_BY_SUIT[String(Math.floor(id / 100) * 100)]
  if (!setKey || SET_INDEX[setKey] === undefined) {
    warnings.add(`set de disco desconhecido (id ${id}), talvez de uma versão nova do jogo`)
    return null
  }
  const rarity = RARITY[Math.floor(id / 10) % 10] ?? 'S'
  const slotKey = String(num(raw.Slot, id % 10)) as DiscSlot
  const mainProp = num(isObj(list(eq.MainPropertyList)[0]) ? (list(eq.MainPropertyList)[0] as Record<string, unknown>).PropertyId : 0)
  const mainStatKey = MAIN_BY_PROP[mainProp]
  if (!mainStatKey || !SLOT_MAIN_KEYS[slotKey]?.includes(mainStatKey)) {
    warnings.add(`main stat desconhecida (${mainProp}) no slot ${slotKey}`)
    return null
  }
  const substats: Disc['substats'] = []
  for (const p of list(eq.RandomPropertyList)) {
    if (!isObj(p)) continue
    const key = SUB_BY_PROP[num(p.PropertyId)]
    if (!key || !DISC_SUB_KEYS.includes(key)) {
      warnings.add(`substat desconhecido (${num(p.PropertyId)})`)
      continue
    }
    const upgrades = Math.max(1, Math.min(6, num(p.PropertyLevel, 1)))
    if (Math.abs(num(p.PropertyValue) - enkaRoll(key, rarity)) > 0.51) warnings.add(`valor de roll diferente do esperado em ${key}`)
    substats.push({ key, upgrades })
  }
  const uidNum = num(eq.Uid)
  return {
    id: uidNum > 0 ? `enka_${uidNum}` : `enka_${agentKey}_${slotKey}_${id}`,
    setKey,
    slotKey,
    level: Math.max(0, Math.min(DISC_MAX_LEVEL[rarity], num(eq.Level))),
    rarity,
    mainStatKey,
    substats,
    location: agentKey,
    lock: Boolean(eq.IsLocked),
  }
}

export function parseEnka(data: unknown, uid = ''): EnkaImport {
  if (!isObj(data) || !isObj(data.PlayerInfo)) throw new EnkaError('A resposta do Enka.Network veio em um formato inesperado.', 502)
  const info = data.PlayerInfo
  const social = isObj(info.SocialDetail) ? info.SocialDetail : {}
  const profile = isObj(social.ProfileDetail) ? social.ProfileDetail : {}
  const showcase = isObj(info.ShowcaseDetail) ? info.ShowcaseDetail : {}
  const warnings = new Set<string>()
  const discs: Disc[] = []
  const wengineByAgent: Record<string, string> = {}
  const progressByAgent: Record<string, AgentProgress> = {}
  const realByAgent: Record<string, { level: number; core: number; wengineLevel: number | null }> = {}
  const agents: string[] = []

  for (const a of list(showcase.AvatarList)) {
    if (!isObj(a)) continue
    const agentKey = AGENT_BY_ID[String(num(a.Id))]
    if (!agentKey) {
      warnings.add(`agente desconhecido (id ${num(a.Id)}), talvez de uma versão nova do jogo`)
      continue
    }
    agents.push(agentKey)
    const w = isObj(a.Weapon) ? a.Weapon : null
    const wengineKey = w ? WENGINE_BY_ID[String(num(w.Id))] : undefined
    if (wengineKey && WENGINE_BY_KEY[wengineKey]) wengineByAgent[agentKey] = wengineKey
    else if (w) warnings.add(`W-Engine desconhecido (id ${num(w.Id)})`)
    // Da conta só valem mindscape e refino do W-Engine; nível, núcleo e nível do W-Engine são tratados como no máximo.
    progressByAgent[agentKey] = accountProgress(num(a.TalentLevel), w ? num(w.UpgradeLevel, 1) : 1)
    realByAgent[agentKey] = { level: num(a.Level, 60), core: num(a.CoreSkillEnhancement, 6), wengineLevel: w ? num(w.Level, 60) : null }
    for (const raw of list(a.EquippedList)) {
      const d = parseDisc(raw, agentKey, warnings)
      if (d) discs.push(d)
    }
  }

  return {
    uid: String(data.uid ?? uid),
    nickname: String(profile.Nickname ?? ''),
    profileId: num(profile.ProfileId) > 0 ? String(num(profile.ProfileId)) : null,
    level: num(profile.Level) > 0 ? num(profile.Level) : null,
    ttl: num(data.ttl, 60),
    discs,
    wengineByAgent,
    progressByAgent,
    realByAgent,
    agents,
    warnings: [...warnings],
  }
}
