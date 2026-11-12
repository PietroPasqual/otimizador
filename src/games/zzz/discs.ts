import { DISC_STAT_TO_KEY, type StatKey } from './layout'
import type { Disc, DiscMainKey, DiscRarity, DiscSlot, DiscSubKey } from './types'

export const DISC_MAX_LEVEL: Record<DiscRarity, number> = { S: 15, A: 12, B: 9 }

export const SUB_ROLL: Record<DiscSubKey, Record<DiscRarity, number>> = {
  hp: { B: 37, A: 75, S: 112 },
  atk: { B: 7, A: 13, S: 19 },
  def: { B: 5, A: 10, S: 15 },
  hp_: { B: 0.01, A: 0.02, S: 0.03 },
  atk_: { B: 0.01, A: 0.02, S: 0.03 },
  def_: { B: 0.016, A: 0.032, S: 0.048 },
  pen: { B: 3, A: 6, S: 9 },
  crit_: { B: 0.008, A: 0.016, S: 0.024 },
  crit_dmg_: { B: 0.016, A: 0.032, S: 0.048 },
  anomProf: { B: 3, A: 6, S: 9 },
}

const m123 = { B: 0.1, A: 0.2, S: 0.3 }

export const MAIN_MAX: Record<DiscMainKey, Record<DiscRarity, number>> = {
  atk_: m123,
  hp_: m123,
  def_: { B: 0.16, A: 0.32, S: 0.48 },
  hp: { B: 734, A: 1468, S: 2200 },
  atk: { B: 104, A: 212, S: 316 },
  def: { B: 60, A: 124, S: 184 },
  anomProf: { B: 32, A: 60, S: 92 },
  crit_: { B: 0.08, A: 0.16, S: 0.24 },
  crit_dmg_: { B: 0.16, A: 0.32, S: 0.48 },
  pen_: { B: 0.08, A: 0.16, S: 0.24 },
  electric_dmg_: m123,
  fire_dmg_: m123,
  ice_dmg_: m123,
  physical_dmg_: m123,
  ether_dmg_: m123,
  wind_dmg_: m123,
  anomMas_: m123,
  enerRegen_: { B: 0.2, A: 0.4, S: 0.6 },
  impact_: { B: 0.06, A: 0.12, S: 0.18 },
}

export const SLOT_MAIN_KEYS: Record<DiscSlot, DiscMainKey[]> = {
  '1': ['hp'],
  '2': ['atk'],
  '3': ['def'],
  '4': ['hp_', 'atk_', 'def_', 'crit_', 'crit_dmg_', 'anomProf'],
  '5': ['hp_', 'atk_', 'def_', 'pen_', 'physical_dmg_', 'fire_dmg_', 'ice_dmg_', 'electric_dmg_', 'ether_dmg_', 'wind_dmg_'],
  '6': ['hp_', 'atk_', 'def_', 'anomMas_', 'impact_', 'enerRegen_'],
}

export function mainStatValue(rarity: DiscRarity, key: DiscMainKey, level: number): number {
  const max = MAIN_MAX[key]?.[rarity] ?? 0
  return max * (0.25 + (0.75 * Math.min(level, DISC_MAX_LEVEL[rarity])) / DISC_MAX_LEVEL[rarity])
}

export function subStatValue(rarity: DiscRarity, key: DiscSubKey, upgrades: number): number {
  return (SUB_ROLL[key]?.[rarity] ?? 0) * upgrades
}

export function discStats(disc: Disc): Partial<Record<StatKey, number>> {
  const out: Partial<Record<StatKey, number>> = {}
  const add = (k: string, v: number) => {
    const key = DISC_STAT_TO_KEY[k]
    if (key) out[key] = (out[key] ?? 0) + v
  }
  add(disc.mainStatKey, mainStatValue(disc.rarity, disc.mainStatKey, disc.level))
  for (const sub of disc.substats) add(sub.key, subStatValue(disc.rarity, sub.key, sub.upgrades))
  return out
}

export const MAIN_LABELS: Record<DiscMainKey, string> = {
  hp: 'HP',
  atk: 'ATK',
  def: 'DEF',
  hp_: 'HP%',
  atk_: 'ATK%',
  def_: 'DEF%',
  crit_: 'Taxa Crít.',
  crit_dmg_: 'Dano Crít.',
  anomProf: 'Prof. Anomalia',
  physical_dmg_: 'Dano Físico',
  fire_dmg_: 'Dano Fogo',
  ice_dmg_: 'Dano Gelo',
  electric_dmg_: 'Dano Elétrico',
  ether_dmg_: 'Dano Etéreo',
  wind_dmg_: 'Dano Vento',
  pen_: 'PEN Ratio',
  anomMas_: 'Maestria Anom.',
  impact_: 'Impacto',
  enerRegen_: 'Regen. Energia',
}

export const SUB_LABELS: Record<DiscSubKey, string> = {
  hp: 'HP',
  atk: 'ATK',
  def: 'DEF',
  hp_: 'HP%',
  atk_: 'ATK%',
  def_: 'DEF%',
  pen: 'PEN',
  crit_: 'Taxa Crít.',
  crit_dmg_: 'Dano Crít.',
  anomProf: 'Prof. Anomalia',
}

export const isPercentDiscKey = (k: string) => k.endsWith('_')
