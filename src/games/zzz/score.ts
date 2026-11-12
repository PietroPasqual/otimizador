import { compileConversions, compileRow, computeFinals, FINAL_COUNT, rowDamage, type ZzzEvalConfig } from './calc'
import { mainStatValue, SLOT_MAIN_KEYS, SUB_ROLL } from './discs'
import { DISC_STAT_TO_KEY, FULL_DIMS, IDX } from './layout'
import { fullVector, type ZzzPrepared } from './problem'
import { DISC_SETS, SET_INDEX } from './sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscSlot, type DiscSubKey } from './types'

/** Rolls de um disco S +15: 4 substats iniciais + 5 upgrades. */
export const ROLLS_PER_DISC = 9
export const MAX_SUB_ROLLS = 6
const SUBS = DISC_SUB_KEYS
const SUB_IDX = SUBS.map((k) => IDX[DISC_STAT_TO_KEY[k]])
const SUB_STEP = SUBS.map((k) => SUB_ROLL[k].S)

export const GRADES = ['WTF+', 'WTF', 'SSS+', 'SSS', 'SS+', 'SS', 'S+', 'S', 'A+', 'A', 'B+', 'B', 'C+', 'C', 'D+', 'D'] as const
export type Grade = (typeof GRADES)[number]

/**
 * Faixas da nota da build (progresso entre a build sem substats úteis = 0% e a de referência = 100%).
 * Como no Fribbels, a referência não é teto: builds acima dela (sets que rendem mais que os dos guias neste cálculo,
 * ou rolls melhores que a distribuição de referência) ganham SSS+, WTF e WTF+.
 */
export const BUILD_GRADES: [number, Grade][] = [
  [1.1, 'WTF+'],
  [1.0, 'WTF'],
  [0.85, 'SSS+'],
  [0.75, 'SSS'],
  [0.7, 'SS+'],
  [0.65, 'SS'],
  [0.6, 'S+'],
  [0.55, 'S'],
  [0.5, 'A+'],
  [0.45, 'A'],
  [0.4, 'B+'],
  [0.35, 'B'],
  [0.3, 'C+'],
  [0.25, 'C'],
  [0.15, 'D+'],
]
export const DISC_GRADES: [number, Grade][] = [
  [0.96, 'SSS+'],
  [0.9, 'SSS'],
  [0.84, 'SS+'],
  [0.78, 'SS'],
  [0.72, 'S+'],
  [0.66, 'S'],
  [0.6, 'A+'],
  [0.54, 'A'],
  [0.48, 'B+'],
  [0.42, 'B'],
  [0.36, 'C+'],
  [0.3, 'C'],
  [0.2, 'D+'],
]

/** Classe CSS da nota ("SS+" vira "SSp"). */
export const gradeClass = (g: Grade) => g.replace('+', 'p')

export const gradeOf = (x: number, table = BUILD_GRADES): Grade => table.find(([t]) => x >= t)?.[1] ?? 'D'
export const discGradeOf = (x: number): Grade => gradeOf(x, DISC_GRADES)

export interface SetCombo {
  four: string | null
  two: string[]
}

export interface IdealBuild {
  value: number
  sets: SetCombo
  mains: Record<'4' | '5' | '6', DiscMainKey>
  rolls: Partial<Record<DiscSubKey, number>>
}

export interface DiscScore {
  disc: Disc
  usefulRolls: number
  maxUsefulRolls: number
  ratio: number
  grade: Grade
  /** Main stat do slot 4/5/6: dano com ela dividido pelo dano com a melhor main possível. */
  mainRatio: number
  bestMain: DiscMainKey
  /** A main está entre as recomendadas pelos guias (quando o agente tem preset). */
  mainRecommended: boolean
  /** Ganho de dano se este disco fosse trocado por um perfeito do mesmo set. */
  upside: number
}

export interface BuildScore {
  value: number
  /** 0 = sets e mains de referência sem nenhum substat útil, 1 = referência (54 rolls no melhor lugar); pode passar de 1. */
  normalized: number
  grade: Grade
  ofPerfect: number
  ofSameSets: number
  perfect: IdealBuild
  sameSets: IdealBuild
  baseline: number
  weights: Record<DiscSubKey, number>
  usefulRolls: number
  critValue: number
  discs: DiscScore[]
  missingSlots: DiscSlot[]
}

type EvalFn = (full: Float64Array) => number

export function makeFullEvaluator(config: ZzzEvalConfig): EvalFn {
  const rows = config.rows.map(compileRow)
  const fin = new Float64Array(FINAL_COUNT)
  const { base, rupture, enemy, critMode } = config
  const conv = compileConversions(config.conversions)
  return (full) => {
    computeFinals(full, base, rupture, fin, conv)
    let t = 0
    for (let r = 0; r < rows.length; r++) t += rowDamage(full, fin, rows[r], enemy, critMode)
    return t
  }
}

const mainIdx = (k: DiscMainKey) => IDX[DISC_STAT_TO_KEY[k]]
const mainS15 = (k: DiscMainKey) => mainStatValue('S', k, 15)
const FIXED_MAINS: Record<'1' | '2' | '3', DiscMainKey> = { '1': 'hp', '2': 'atk', '3': 'def' }

function addSets(full: Float64Array, prep: ZzzPrepared, sets: SetCombo) {
  const { two, four } = prep.fullBonus
  const add = (v: Float64Array) => {
    for (let k = 0; k < FULL_DIMS; k++) full[k] += v[k]
  }
  if (sets.four) {
    const s = SET_INDEX[sets.four]
    add(two[s])
    add(four[s])
  }
  for (const t of sets.two) add(two[SET_INDEX[t]])
}

/**
 * Distribui os 54 rolls de substat de 6 discos S +15 de forma gulosa (cada roll vai para o stat com maior ganho
 * de dano naquele momento), respeitando: 4 substats distintos por disco, nenhum igual à main, no máximo 6 rolls
 * num mesmo substat e 9 rolls por disco.
 */
export function greedySubs(evaluate: EvalFn, start: Float64Array, mains: DiscMainKey[]): { value: number; rolls: number[] } {
  const cur = Float64Array.from(start)
  const nD = mains.length
  const has = Array.from({ length: nD }, () => new Int8Array(SUBS.length))
  const subsOn = new Int8Array(nD)
  const used = new Int8Array(nD)
  const totals = new Array<number>(SUBS.length).fill(0)
  const blocked = mains.map((m) => SUBS.indexOf(m as DiscSubKey))
  let value = evaluate(cur)
  const gains = new Float64Array(SUBS.length)
  const order = SUBS.map((_, i) => i)

  const pickDisc = (k: number): number => {
    let best = -1
    let bestRoom = -1
    for (let d = 0; d < nD; d++) {
      if (has[d][k] > 0 && has[d][k] < MAX_SUB_ROLLS && used[d] + 1 + (4 - subsOn[d]) <= ROLLS_PER_DISC) {
        const room = ROLLS_PER_DISC - used[d]
        if (room > bestRoom) {
          best = d
          bestRoom = room
        }
      }
    }
    if (best >= 0) return best
    for (let d = 0; d < nD; d++) {
      if (has[d][k] === 0 && blocked[d] !== k && subsOn[d] < 4 && used[d] + 1 + (3 - subsOn[d]) <= ROLLS_PER_DISC) {
        const room = ROLLS_PER_DISC - used[d]
        if (room > bestRoom) {
          best = d
          bestRoom = room
        }
      }
    }
    return best
  }

  for (let step = 0; step < nD * ROLLS_PER_DISC; step++) {
    for (let k = 0; k < SUBS.length; k++) {
      const i = SUB_IDX[k]
      cur[i] += SUB_STEP[k]
      gains[k] = evaluate(cur) - value
      cur[i] -= SUB_STEP[k]
    }
    order.sort((a, b) => gains[b] - gains[a])
    let placed = false
    for (const k of order) {
      if (gains[k] <= value * 1e-12) break
      const d = pickDisc(k)
      if (d < 0) continue
      if (has[d][k] === 0) subsOn[d]++
      has[d][k]++
      used[d]++
      totals[k]++
      cur[SUB_IDX[k]] += SUB_STEP[k]
      value += gains[k]
      placed = true
      break
    }
    if (!placed) break
  }
  return { value: evaluate(cur), rolls: totals }
}

function mainOptions(evaluate: EvalFn, base: Float64Array, slot: '4' | '5' | '6', allowed?: DiscMainKey[]): DiscMainKey[] {
  const v0 = evaluate(base)
  const pool = allowed?.length ? SLOT_MAIN_KEYS[slot].filter((k) => allowed.includes(k)) : SLOT_MAIN_KEYS[slot]
  const scored = (pool.length ? pool : SLOT_MAIN_KEYS[slot]).map((k) => {
    const i = mainIdx(k)
    base[i] += mainS15(k)
    const v = evaluate(base)
    base[i] -= mainS15(k)
    return { k, gain: v - v0 }
  })
  scored.sort((a, b) => b.gain - a.gain)
  const useful = scored.filter((s) => s.gain > v0 * 1e-9)
  return (useful.length ? useful : scored.slice(0, 1)).map((s) => s.k)
}

function withMains(base: Float64Array, mains: DiscMainKey[]): Float64Array {
  const full = Float64Array.from(base)
  for (const m of mains) full[mainIdx(m)] += mainS15(m)
  return full
}

function idealFor(
  prep: ZzzPrepared,
  evaluate: EvalFn,
  sets: SetCombo,
  exhaustiveMains: boolean,
  mainsHint?: DiscMainKey[],
  allowedMains?: AllowedSets['mains'],
): IdealBuild {
  const base = Float64Array.from(prep.config.constants)
  addSets(base, prep, sets)
  const fixed = [FIXED_MAINS['1'], FIXED_MAINS['2'], FIXED_MAINS['3']]
  for (const m of fixed) base[mainIdx(m)] += mainS15(m)
  const opts = (['4', '5', '6'] as const).map((s) => mainOptions(evaluate, base, s, allowedMains?.[s]))
  const combos: DiscMainKey[][] = []
  if (exhaustiveMains) {
    for (const a of opts[0]) for (const b of opts[1]) for (const c of opts[2]) combos.push([a, b, c])
  } else {
    combos.push(mainsHint ?? [opts[0][0], opts[1][0], opts[2][0]])
  }
  let best: IdealBuild | null = null
  for (const m of combos) {
    const mains = [...fixed, ...m]
    const r = greedySubs(evaluate, withMains(base, m), mains)
    if (!best || r.value > best.value) {
      const rolls: Partial<Record<DiscSubKey, number>> = {}
      r.rolls.forEach((n, k) => n && (rolls[SUBS[k]] = n))
      best = { value: r.value, sets, mains: { '4': m[0], '5': m[1], '6': m[2] }, rolls }
    }
  }
  return best!
}

export function setsOf(discs: Disc[]): SetCombo {
  const counts = new Map<string, number>()
  for (const d of discs) counts.set(d.setKey, (counts.get(d.setKey) ?? 0) + 1)
  let four: string | null = null
  const two: string[] = []
  for (const [k, n] of [...counts].sort((a, b) => b[1] - a[1])) {
    if (n >= 4 && !four) four = k
    else if (n >= 2) two.push(k)
  }
  return { four, two }
}

/** Sets e mains aceitos na build perfeita (os recomendados pelos guias, quando o agente tem preset). */
export interface AllowedSets {
  four: string[]
  two: string[]
  mains?: Partial<Record<'4' | '5' | '6', DiscMainKey[]>>
}

/** Melhor build teórica: testa todo 4p + 2p, refina as mais promissoras com todas as combinações de main. */
export function perfectBuild(prep: ZzzPrepared, evaluate: EvalFn, allowed?: AllowedSets | null): IdealBuild {
  const keys = DISC_SETS.map((s) => s.key)
  const fours = allowed?.four.length ? allowed.four.filter((k) => keys.includes(k)) : keys
  const twos = allowed?.two.length ? allowed.two.filter((k) => keys.includes(k)) : keys
  const mains = allowed?.mains
  const rough = idealFor(prep, evaluate, { four: null, two: [] }, false, undefined, mains)
  const mainsHint = [rough.mains['4'], rough.mains['5'], rough.mains['6']]
  const probe = Float64Array.from(prep.config.constants)
  for (const m of [...Object.values(FIXED_MAINS), ...mainsHint]) probe[mainIdx(m)] += mainS15(m)
  for (const [k, n] of Object.entries(rough.rolls)) probe[IDX[DISC_STAT_TO_KEY[k]]] += n! * SUB_ROLL[k as DiscSubKey].S
  const ranked: { sets: SetCombo; v: number }[] = []
  for (const f of fours.length ? fours : keys) {
    for (const t of twos.length ? twos : keys) {
      if (t === f) continue
      const full = Float64Array.from(probe)
      const sets = { four: f, two: [t] }
      addSets(full, prep, sets)
      ranked.push({ sets, v: evaluate(full) })
    }
  }
  ranked.sort((a, b) => b.v - a.v)
  const refined = ranked.slice(0, 10).map((r) => idealFor(prep, evaluate, r.sets, false, mainsHint, mains))
  refined.sort((a, b) => b.value - a.value)
  const finalists = refined.slice(0, 3).map((r) => idealFor(prep, evaluate, r.sets, true, undefined, mains))
  return finalists.reduce((a, b) => (b.value > a.value ? b : a))
}

export function subWeights(evaluate: EvalFn, full: Float64Array): Record<DiscSubKey, number> {
  const v0 = evaluate(full)
  const gains = SUBS.map((_, k) => {
    full[SUB_IDX[k]] += SUB_STEP[k]
    const g = evaluate(full) - v0
    full[SUB_IDX[k]] -= SUB_STEP[k]
    return Math.max(0, g)
  })
  const max = Math.max(...gains)
  return Object.fromEntries(SUBS.map((k, i) => [k, max > 0 ? gains[i] / max : 0])) as Record<DiscSubKey, number>
}

function maxUseful(weights: Record<DiscSubKey, number>, main: DiscMainKey): number {
  const w = SUBS.filter((k) => k !== (main as string))
    .map((k) => weights[k])
    .sort((a, b) => b - a)
  return w[0] * MAX_SUB_ROLLS + w[1] + w[2] + w[3]
}

function discVector(d: Disc): [number, number][] {
  const out: [number, number][] = [[mainIdx(d.mainStatKey), mainStatValue(d.rarity, d.mainStatKey, d.level)]]
  for (const s of d.substats) out.push([IDX[DISC_STAT_TO_KEY[s.key]], SUB_ROLL[s.key][d.rarity] * s.upgrades])
  return out
}

/** Melhor disco possível para o slot, mantendo o set: melhor main + 9 rolls gulosos. */
function bestDiscValue(evaluate: EvalFn, without: Float64Array, slot: DiscSlot): { value: number; main: DiscMainKey } {
  let best = { value: -Infinity, main: SLOT_MAIN_KEYS[slot][0] }
  for (const m of SLOT_MAIN_KEYS[slot]) {
    const full = Float64Array.from(without)
    full[mainIdx(m)] += mainS15(m)
    const r = greedySubs(evaluate, full, [m])
    if (r.value > best.value) best = { value: r.value, main: m }
  }
  return best
}

export function scoreBuild(prep: ZzzPrepared, discs: Disc[], perfect?: IdealBuild, allowed?: AllowedSets | null): BuildScore {
  const evaluate = makeFullEvaluator(prep.config)
  const cur = fullVector(prep, discs)
  const value = evaluate(cur)
  // Referência fixa: sets e mains dos guias com os rolls distribuídos no melhor lugar. Não é teto: se a build do
  // jogador render mais (por exemplo, com sets que o cálculo prefere), a nota passa de 100%.
  const perf = perfect ?? perfectBuild(prep, evaluate, allowed)
  const sets = setsOf(discs)
  const sameSets = sets.four || sets.two.length ? idealFor(prep, evaluate, sets, true, undefined, allowed?.mains) : perf

  const baseFull = Float64Array.from(prep.config.constants)
  addSets(baseFull, prep, perf.sets)
  for (const m of [...Object.values(FIXED_MAINS), ...Object.values(perf.mains)]) baseFull[mainIdx(m)] += mainS15(m)
  const baseline = evaluate(baseFull)

  const weights = subWeights(evaluate, Float64Array.from(cur))
  const discScores = discs.map((d): DiscScore => {
    const usefulRolls = d.substats.reduce((a, s) => a + weights[s.key] * s.upgrades * (SUB_ROLL[s.key][d.rarity] / SUB_ROLL[s.key].S), 0)
    const maxUsefulRolls = maxUseful(weights, d.mainStatKey)
    const ratio = maxUsefulRolls > 0 ? usefulRolls / maxUsefulRolls : 0
    const without = Float64Array.from(cur)
    for (const [i, v] of discVector(d)) without[i] -= v
    let mainRatio = 1
    let bestMain = d.mainStatKey
    let mainRecommended = false
    if (d.slotKey === '4' || d.slotKey === '5' || d.slotKey === '6') {
      const recMains = allowed?.mains?.[d.slotKey]
      mainRecommended = !!recMains?.includes(d.mainStatKey)
      const subsOnly = Float64Array.from(cur)
      subsOnly[mainIdx(d.mainStatKey)] -= mainStatValue(d.rarity, d.mainStatKey, d.level)
      let bestV = -Infinity
      const pool = recMains?.length ? SLOT_MAIN_KEYS[d.slotKey].filter((m) => recMains.includes(m) || m === d.mainStatKey) : SLOT_MAIN_KEYS[d.slotKey]
      for (const m of pool) {
        if (d.substats.some((s) => s.key === (m as string))) continue
        subsOnly[mainIdx(m)] += mainS15(m)
        const v = evaluate(subsOnly)
        subsOnly[mainIdx(m)] -= mainS15(m)
        if (v > bestV) {
          bestV = v
          bestMain = m
        }
      }
      subsOnly[mainIdx(d.mainStatKey)] += mainS15(d.mainStatKey)
      mainRatio = bestV > 0 ? Math.min(1, evaluate(subsOnly) / bestV) : 1
    }
    const ideal = bestDiscValue(evaluate, without, d.slotKey)
    return {
      disc: d,
      usefulRolls,
      maxUsefulRolls,
      ratio,
      grade: discGradeOf(ratio),
      mainRatio,
      bestMain,
      mainRecommended,
      upside: value > 0 ? Math.max(0, ideal.value / value - 1) : 0,
    }
  })

  let critValue = 0
  for (const d of discs) {
    for (const s of d.substats) {
      if (s.key === 'crit_') critValue += 2 * SUB_ROLL.crit_[d.rarity] * s.upgrades
      if (s.key === 'crit_dmg_') critValue += SUB_ROLL.crit_dmg_[d.rarity] * s.upgrades
    }
  }

  const span = perf.value - baseline
  const normalized = span > 0 ? Math.max(0, (value - baseline) / span) : 1
  const present = new Set(discs.map((d) => d.slotKey))
  return {
    value,
    normalized,
    grade: gradeOf(normalized),
    ofPerfect: perf.value > 0 ? value / perf.value : 0,
    ofSameSets: sameSets.value > 0 ? value / sameSets.value : 0,
    perfect: perf,
    sameSets,
    baseline,
    weights,
    usefulRolls: discScores.reduce((a, d) => a + d.usefulRolls, 0),
    critValue,
    discs: discScores,
    missingSlots: DISC_SLOTS.filter((s) => !present.has(s)),
  }
}
