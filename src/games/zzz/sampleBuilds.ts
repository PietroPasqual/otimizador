import { AGENT_BY_KEY, defaultWengineFor } from './data'
import { defaultRows } from './defaults'
import { SLOT_MAIN_KEYS } from './discs'
import { prepareZzz } from './problem'
import { rng, sampleDiscs } from './sample'
import { recommendedFor } from './kit'
import { makeFullEvaluator, perfectBuild, subWeights } from './score'
import { defaultSetControls } from './sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscSubKey } from './types'

/** Agentes que recebem uma build equipada no inventário de exemplo, com qualidades diferentes (0 a 1). */
const DEMO: [string, number][] = [
  ['Ellen', 0.85],
  ['Miyabi', 0.7],
  ['Jane', 0.55],
  ['Yixuan', 0.75],
  ['Harumasa', 0.4],
  ['Burnice', 0.6],
]

export function demoBuild(agentKey: string, quality: number, seed: number): Disc[] {
  const agent = AGENT_BY_KEY[agentKey]
  const prep = prepareZzz({
    agentKey,
    wengineKey: defaultWengineFor(agent),
    discs: [],
    rows: defaultRows(agent),
    critMode: 'avg',
    enemy: { def: 953, res: 0, stunned: false, stunMultiplier: 150 },
    buffs: {},
    setControls: defaultSetControls(),
    teamProvidedSets: [],
    filters: {
      setFour: null,
      setTwo: [],
      mains: {},
      minLevel: 0,
      onlyS: false,
      reserved: [],
      allowEquippedByOthers: true,
      includeNoFour: false,
      constraints: [],
    },
    topK: 1,
  })
  const evaluate = makeFullEvaluator(prep.config)
  const ideal = perfectBuild(prep, evaluate, recommendedFor(agentKey))
  const weights = subWeights(evaluate, Float64Array.from(prep.config.constants))
  const r = rng(seed)
  const pickWeighted = <T>(items: T[], w: (x: T) => number): T => {
    const total = items.reduce((a, x) => a + w(x), 0)
    let t = r() * total
    for (const x of items) {
      t -= w(x)
      if (t <= 0) return x
    }
    return items[items.length - 1]
  }
  const twoSlots = new Set<string>()
  while (twoSlots.size < 2) twoSlots.add(DISC_SLOTS[3 + Math.floor(r() * 3)])
  const bias = (k: DiscSubKey) => 0.25 + quality * 3 * weights[k] ** 2

  return DISC_SLOTS.map((slotKey, i): Disc => {
    const mains = SLOT_MAIN_KEYS[slotKey]
    const ideaMain = slotKey === '4' || slotKey === '5' || slotKey === '6' ? ideal.mains[slotKey] : mains[0]
    const mainStatKey: DiscMainKey = r() < 0.5 + quality / 2 ? ideaMain : mains[Math.floor(r() * mains.length)]
    const pool = DISC_SUB_KEYS.filter((k) => k !== (mainStatKey as string))
    const subs: DiscSubKey[] = []
    while (subs.length < 4) {
      const k = pickWeighted(
        pool.filter((x) => !subs.includes(x)),
        bias,
      )
      subs.push(k)
    }
    const upgrades = [1, 1, 1, 1]
    for (let u = 0; u < 5; u++) upgrades[subs.indexOf(pickWeighted(subs, bias))]++
    return {
      id: `exemplo_${agentKey}_${slotKey}`,
      setKey: twoSlots.has(slotKey) && ideal.sets.two[0] ? ideal.sets.two[0] : (ideal.sets.four ?? 'WoodpeckerElectro'),
      slotKey,
      level: 15,
      rarity: 'S',
      mainStatKey,
      substats: subs.map((key, j) => ({ key, upgrades: upgrades[j] })),
      location: agentKey,
      lock: i === 0,
    }
  })
}

export function sampleInventory(seed: number): { discs: Disc[]; wengineByAgent: Record<string, string> } {
  const discs = sampleDiscs(900, seed)
  const wengineByAgent: Record<string, string> = {}
  DEMO.forEach(([key, q], i) => {
    if (!AGENT_BY_KEY[key]) return
    discs.push(...demoBuild(key, q, seed * 31 + i * 7 + 1))
    const w = defaultWengineFor(AGENT_BY_KEY[key])
    if (w) wengineByAgent[key] = w
  })
  return { discs, wengineByAgent }
}
