import { SLOT_MAIN_KEYS } from './discs'
import { DISC_SETS } from './sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type Disc, type DiscSubKey } from './types'

export function rng(seed: number) {
  let s = seed >>> 0 || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return (s >>> 0) / 4294967296
  }
}

const FAVORITES = [
  'WoodpeckerElectro',
  'HormonePunk',
  'BranchBladeSong',
  'FangedMetal',
  'ChaoticMetal',
  'PufferElectro',
  'SwingJazz',
  'FreedomBlues',
  'AstralVoice',
  'ShadowHarmony',
  'PolarMetal',
  'YunkuiTales',
]

export function sampleDiscs(count = 900, seed = 42): Disc[] {
  const r = rng(seed)
  const pick = <T,>(arr: readonly T[]) => arr[Math.floor(r() * arr.length)]
  const favorites = FAVORITES.filter((k) => DISC_SETS.some((s) => s.key === k))
  const allSets = DISC_SETS.map((s) => s.key)
  const discs: Disc[] = []
  for (let i = 0; i < count; i++) {
    const slotKey = pick(DISC_SLOTS)
    const mainStatKey = pick(SLOT_MAIN_KEYS[slotKey])
    const setKey = r() < 0.75 ? pick(favorites) : pick(allSets)
    const pool = DISC_SUB_KEYS.filter((k) => k !== (mainStatKey as string))
    const subs: DiscSubKey[] = []
    while (subs.length < 4) {
      const k = pick(pool)
      if (!subs.includes(k)) subs.push(k)
    }
    const upgrades = [1, 1, 1, 1]
    const extra = r() < 0.5 ? 5 : 4
    for (let u = 0; u < extra; u++) upgrades[Math.floor(r() * 4)]++
    discs.push({
      id: `amostra_${i}`,
      setKey,
      slotKey,
      level: 15,
      rarity: 'S',
      mainStatKey,
      substats: subs.map((key, j) => ({ key, upgrades: upgrades[j] })),
      location: '',
    })
  }
  return discs
}
