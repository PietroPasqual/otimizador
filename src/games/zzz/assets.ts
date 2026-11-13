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

// Ícones de interface (scripts/fetch-zzz-icons.py): atributo, especialidade, rank, stat, facção e habilidade.
const UI = `${BASE}zzz/ui`
const FACTIONS = new Set([
  'AngelsOfDelusion',
  'BelebogHeavyIndustries',
  'CovenantOfDayat',
  'CriminalInvestigationSpecialResponseTeam',
  'CunningHares',
  'HollowSpecialOoperationsSection6',
  'KrampusComplianceAuthority',
  'Mockingbird',
  'NewEriduDefenseForce',
  'Phaethon',
  'RoscaeliferExternalStrategyDepartment',
  'SonsOfCalydon',
  'SpookShack',
  'StarsOfLyra',
  'VictoriaHousekeepingCo',
  'YunkuiSummit',
])
const ELEMENTS = new Set(['physical', 'fire', 'ice', 'electric', 'ether', 'wind', 'lumiflux', 'frost'])
const SPECIALTY_ICONS = new Set(['attack', 'anomaly', 'stun', 'support', 'defense', 'rupture', 'armorer'])

export const elementIcon = (attr: string): string | null => (ELEMENTS.has(attr) ? `${UI}/element/${attr}.svg` : null)
export const specialtyIcon = (spec: string): string | null => (SPECIALTY_ICONS.has(spec) ? `${UI}/specialty/${spec}.webp` : null)
export const rankIcon = (rank: string): string | null => (rank === 'S' || rank === 'A' || rank === 'B' ? `${UI}/rank/${rank}.webp` : null)
export const factionIcon = (faction: string): string | null => (FACTIONS.has(faction) ? `${UI}/faction/${faction}.webp` : null)

/** Ícone de um stat (chave de disco, de layout ou de combate). Bônus de dano de atributo usam o ícone do atributo. */
export function statIcon(key: string): { src: string; element: boolean } | null {
  const k = key.replace(/^c_/, '').replace(/^(initial|final)[._]/, '')
  const dmg = /^([a-z]+)_dmg_$/.exec(k) ?? /^dmg_([a-z]+)$/.exec(k)
  if (dmg && ELEMENTS.has(dmg[1])) return { src: `${UI}/element/${dmg[1]}.svg`, element: true }
  const base = k.replace(/_$/, '').replace(/_base$/, '')
  const file: Record<string, string> = {
    hp: 'hp',
    atk: 'atk',
    def: 'def',
    crit: 'crit',
    crit_dmg: 'critDmg',
    pen: k === 'pen_' ? 'penRatio' : 'pen',
    impact: 'impact',
    anomProf: 'anomProf',
    anomMas: 'anomMas',
    enerRegen: 'enerRegen',
    sheerForce: 'sheerForce',
  }
  return file[base] ? { src: `${UI}/stat/${file[base]}.svg`, element: false } : null
}

/** Ícone da habilidade de uma categoria de golpe do combo. */
export function skillIcon(damageType: string): string {
  const map: Record<string, string> = {
    basic: 'basic',
    dash: 'dodge',
    dodgeCounter: 'dodge',
    special: 'special',
    exSpecial: 'special',
    chain: 'chain',
    ult: 'ultimate',
    assist: 'assist',
    aftershock: 'assist',
  }
  return `${UI}/skill/${map[damageType] ?? 'core'}.webp`
}
