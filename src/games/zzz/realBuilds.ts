import { evaluateAgent, type Evaluation } from '../../app/evaluate'
import { MAX_PROGRESS } from './level'
import { useStore } from '../../state/store'
import type { Disc, DiscMainKey, DiscSubKey } from './types'

/** Builds reais (Enka) e de referência (Prydwen) em JSON, convertidas para o formato do avaliador. */
export const AGENT_KEYS: Record<string, string> = { 'Ye Shunguang': 'YeShunguang', 'Jane Doe': 'Jane', 'Hoshimi Miyabi': 'Miyabi', 'Remielle Dan': 'Remielle', 'Velina Airgid': 'Velina', 'Phoenix Reffaella': 'Phoenix', Yixuan: 'Yixuan', Trigger: 'Trigger', 'Nangong Yu': 'NangongYu', Roxy: 'Roxy', Sunna: 'Sunna', 'Caesar King': 'Caesar', Zhao: 'Zhao', 'Evelyn Chevalier': 'Evelyn', 'Alice Thymefield': 'Alice', 'Astra Yao': 'AstraYao' }
export const WENGINE_KEYS: Record<string, string> = { 'The Brimstone': 'TheBrimstone', 'Sharpened Stinger': 'SharpenedStinger', 'Hailstorm Shrine': 'HailstormShrine', 'Ode of Resurrected Wings': 'OdeOfResurrectedWings', 'Boisterous Echoes': 'BoisterousEchoes', 'Electro-Lip Gloss': 'ElectroLipGloss', 'Qingming Birdcage': 'QingmingBirdcage', 'Heartstring Nocturne': 'HeartstringNocturne', 'Bashful Demon': 'BashfulDemon', 'Spectral Gaze': 'SpectralGaze', 'Neon Fantasies': 'NeonFantasies', 'Hellfire Gears': 'HellfireGears', Thoughtbop: 'Thoughtbop', 'Tusks of Fury': 'TusksOfFury', 'Original Transmorpher': 'OriginalTransmorpher' }
export const SET_KEYS: Record<string, string> = { 'Canção das Ondas': 'BranchBladeSong', 'Branch & Blade Song': 'BranchBladeSong', 'Fanged Metal': 'FangedMetal', 'Freedom Blues': 'FreedomBlues', 'Woodpecker Electro': 'WoodpeckerElectro', 'Feathered Fate': 'FeatheredFate', 'Swing Jazz': 'SwingJazz', 'Wuthering Salon': 'WutheringSalon', "Phaethon's Melody": 'PhaethonsMelody', 'Yunkui Tales': 'YunkuiTales', 'Astral Voice': 'AstralVoice', 'King of the Summit': 'KingOfTheSummit', 'Moonlight Lullaby': 'MoonlightLullaby', 'Proto Punk': 'ProtoPunk', 'Shockstar Disco': 'ShockstarDisco', 'Bunny in Wonderland': 'BunnyInWonderland' }
export const SUB_KEYS: Record<string, DiscSubKey> = { 'CRIT Rate': 'crit_', 'CRIT DMG': 'crit_dmg_', 'ATK%': 'atk_', ATK: 'atk', 'HP%': 'hp_', HP: 'hp', PEN: 'pen', 'Anomaly Proficiency': 'anomProf' }
export function mainKey(slot: number, m: string): DiscMainKey {
  if (slot === 1) return 'hp'
  if (slot === 2) return 'atk'
  if (slot === 3) return 'def'
  if (m.startsWith('CRIT Rate')) return 'crit_'
  if (m.startsWith('CRIT DMG')) return 'crit_dmg_'
  if (m.startsWith('Anomaly Proficiency')) return 'anomProf'
  if (m.startsWith('Anomaly Mastery')) return 'anomMas_'
  if (m.startsWith('Energy Regen')) return 'enerRegen_'
  if (m.startsWith('Impact')) return 'impact_'
  if (m.startsWith('PEN Ratio')) return 'pen_'
  if (m.startsWith('ATK')) return 'atk_'
  if (m.startsWith('HP')) return 'hp_'
  for (const [p, k] of [['Physical', 'physical_dmg_'], ['Fire', 'fire_dmg_'], ['Ice', 'ice_dmg_'], ['Wind', 'wind_dmg_'], ['Ether', 'ether_dmg_'], ['Electric', 'electric_dmg_']] as const) if (m.startsWith(p)) return k
  throw new Error('main ' + m)
}


export interface RealBuild {
  uid?: string
  tag?: string
  agent: string
  mindscape: number
  wEngine: { name: string; phase: number }
  sets: { fourPiece: string; twoPiece: string }
  discs: { slot: number; main: string; substats: { stat: string; rolls: number }[] }[]
  [k: string]: unknown
}

export function discsOf(b: RealBuild, over?: { main?: Partial<Record<number, string>> }): Disc[] {
  const key = AGENT_KEYS[b.agent]
  const four = SET_KEYS[b.sets.fourPiece]
  const two = SET_KEYS[b.sets.twoPiece] === four ? four : SET_KEYS[b.sets.twoPiece]
  return b.discs.map((d, i) => ({
    id: `${b.uid ?? b.tag}_${key}_${d.slot}_${over ? JSON.stringify(over) : ''}`,
    setKey: i < 4 ? four : two,
    slotKey: String(d.slot) as Disc['slotKey'],
    level: 15,
    rarity: 'S',
    mainStatKey: mainKey(d.slot, over?.main?.[d.slot] ?? d.main),
    substats: d.substats.map((s) => ({ key: SUB_KEYS[s.stat] as DiscSubKey, upgrades: s.rolls })),
    location: key,
  }))
}

export function evaluateReal(b: RealBuild, over?: { main?: Partial<Record<number, string>> }): Evaluation {
  const key = AGENT_KEYS[b.agent]
  const st = useStore.getState()
  const state = {
    ...st,
    discs: discsOf(b, over),
    wengineByAgent: { ...st.wengineByAgent, [key]: WENGINE_KEYS[b.wEngine.name] },
    progressByAgent: { ...st.progressByAgent, [key]: { ...MAX_PROGRESS, mindscape: b.mindscape, wenginePhase: b.wEngine.phase } },
    energyLimit: true,
    stunModel: true,
  }
  return evaluateAgent(state, key)
}
