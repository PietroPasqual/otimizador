import { withFrozenSteps, compileConversions, compileRow, computeFinals, conversionStates, type ConversionState, F, FINAL_COUNT, rowDamage, type ZzzEvalConfig } from './calc'
import { mainStatValue, SLOT_MAIN_KEYS, SUB_ROLL } from './discs'
import { DISC_STAT_TO_KEY, FULL_DIMS, IDX } from './layout'
import { fullVector, type ZzzPrepared } from './problem'
import { DISC_SETS, SET_INDEX } from './sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscSlot, type DiscSubKey } from './types'

/** Rolls de um disco S +15: 4 substats iniciais + 5 upgrades. */
export const ROLLS_PER_DISC = 9
/**
 * Fração dos rolls de uma build que cai em stats úteis na build de benchmark. No ZZZ ninguém fecha 54/54 úteis: 30 a 33
 * já é uma build forte (0,6 × 54 ≈ 32). A build perfeita continua sendo o teto teórico (54).
 */
export const BENCH_EFFICIENCY = 0.6
/** Meta de rolls úteis por build (o que vale 100% da nota de benchmark). */
export const BENCH_USEFUL_ROLLS = Math.round(6 * ROLLS_PER_DISC * BENCH_EFFICIENCY)
export const MAX_SUB_ROLLS = 6
const SUBS = DISC_SUB_KEYS
const SUB_IDX = SUBS.map((k) => IDX[DISC_STAT_TO_KEY[k]])
const SUB_STEP = SUBS.map((k) => SUB_ROLL[k].S)

export const GRADES = [
  'PHAETHON',
  'WTF+',
  'WTF',
  'SSS+',
  'SSS',
  'SS+',
  'SS',
  'S+',
  'S',
  'A+',
  'A',
  'B+',
  'B',
  'C+',
  'C',
  'D+',
  'D',
  'F+',
  'F',
] as const
export type Grade = (typeof GRADES)[number]

/**
 * Faixas da nota da build, as mesmas do Benchmark Scoring do Fribbels (HSR Optimizer): 100% = benchmark (build forte
 * e realista), 200% = perfeição. A faixa máxima, AEON no Fribbels, aqui se chama PHAETHON (o Proxy lendário de New
 * Eridu) e, como lá, só vale para discos verificados: importados do jogo pelo UID.
 */
export const BUILD_GRADES: [number, Grade][] = [
  [1.5, 'PHAETHON'],
  [1.4, 'WTF+'],
  [1.3, 'WTF'],
  [1.21, 'SSS+'],
  [1.13, 'SSS'],
  [1.06, 'SS+'],
  [1.0, 'SS'],
  [0.95, 'S+'],
  [0.9, 'S'],
  [0.85, 'A+'],
  [0.8, 'A'],
  [0.75, 'B+'],
  [0.7, 'B'],
  [0.65, 'C+'],
  [0.6, 'C'],
  [0.55, 'D+'],
  [0.5, 'D'],
  [0.45, 'F+'],
]
/** Nota por disco: potencial pesado / potencial ideal da mesma main, em passos de 5% (Stat Score do Fribbels). */
export const DISC_GRADES: [number, Grade][] = [
  [0.9, 'PHAETHON'],
  [0.85, 'WTF+'],
  [0.8, 'WTF'],
  [0.75, 'SSS+'],
  [0.7, 'SSS'],
  [0.65, 'SS+'],
  [0.6, 'SS'],
  [0.55, 'S+'],
  [0.5, 'S'],
  [0.45, 'A+'],
  [0.4, 'A'],
  [0.35, 'B+'],
  [0.3, 'B'],
  [0.25, 'C+'],
  [0.2, 'C'],
  [0.15, 'D+'],
  [0.1, 'D'],
  [0.05, 'F+'],
]

/** Classe CSS da nota ("SS+" vira "SSp"). */
export const gradeClass = (g: Grade) => g.replace('+', 'p')

export function gradeOf(x: number, table = BUILD_GRADES, verified = true): Grade {
  const g = table.find(([t]) => x >= t)?.[1] ?? 'F'
  return g === 'PHAETHON' && !verified && table === BUILD_GRADES ? 'WTF+' : g
}
/** Uma peça que só alcança a meta realista (100%) é boa, não excepcional: vale S+ na tabela de peças; as do topo ficam perto da perfeita. */
export const DISC_META_GRADE = 0.55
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
  /** Parte de usefulRolls que vem do valor inicial dos substats (fixo); o resto são upgrades (aleatórios). */
  initialUseful: number
  maxUsefulRolls: number
  /** Fração do dano de uma peça perfeita com a mesma main (0 = sem substats, 1 = 9 rolls no melhor lugar). */
  ratio: number
  /** Nota da peça na mesma escala da build: 100% = peça de benchmark realista (4 substats úteis, upgrades em valor esperado, ~60% úteis); acima disso até a perfeita. */
  normalized: number
  grade: Grade
  /** Main stat do slot 4/5/6: dano com ela dividido pelo dano com a melhor main possível. */
  mainRatio: number
  /** Melhor main para este slot medida pela build inteira (a sua, se nenhuma alternativa rende mais). */
  bestMain: DiscMainKey
  /** Ganho da melhor alternativa de main na build inteira de referência (<= 0: a sua já é a melhor). */
  mainAltGain: number
  /** A sua main vale por efeitos que o dano por golpe não mede (Maestria: acúmulo de anomalia; Regen.: energia; Impacto: atordoamento). */
  mainUnmeasured: boolean
  /** best: a sua main é a melhor; equivalent: há alternativa até 3% melhor (as duas servem); better: alternativa >3% melhor. */
  mainVerdict: 'best' | 'equivalent' | 'better'
  /** A main está entre as recomendadas pelos guias (quando o agente tem preset). */
  mainRecommended: boolean
  /** Ganho de dano se este disco fosse trocado por um perfeito do mesmo set (sorte máxima nos 9 rolls). */
  upside: number
  /** Ganho de dano com um disco de benchmark do mesmo set: melhor main permitida, 4 melhores substats e upgrades esperados. */
  upsideBench: number
  /** Main desse disco de benchmark. */
  benchMain: DiscMainKey
  /** Nota da build (fração, como BuildScore.normalized) depois da troca pelo disco de benchmark. */
  normalizedAfter: number
}

export interface WasteItem {
  /** cap: Taxa Crít. acima de 100% (o único stat com teto de verdade); useless: stat que não faz nada para o agente. */
  kind: 'cap' | 'useless'
  key: DiscSubKey
  /** Rolls (em rolls de disco S) que podem sair sem perder dano. */
  rolls: number
  /** Rolls que a build tem nesse stat. */
  total: number
  /** Melhor stat para onde mover esses rolls e o ganho de dano estimado. */
  moveTo: DiscSubKey | null
  gain: number
}

/** Combinação de mains dos discos 4/5/6 medida pela build inteira de referência (substats reotimizados para cada combinação). */
export interface ArchetypeInfo {
  playerMains: Record<'4' | '5' | '6', DiscMainKey>
  bestMains: Record<'4' | '5' | '6', DiscMainKey>
  /** Dano de referência da sua combinação / o da melhor combinação. */
  ratio: number
  /** Ganho da melhor combinação sobre a sua. */
  bestGain: number
  /** A sua combinação é válida (nas listas recomendadas e com pelo menos 97% da melhor, ou com uma main que o dano não mede): vira a referência da nota. */
  viable: boolean
  /** Alguma main sua (recomendada) vale por efeitos que o dano por golpe não mede. */
  unmeasured: boolean
}

export interface BuildScore {
  archetype: ArchetypeInfo
  value: number
  /** Rolls sobrando (acima do teto) ou em stats sem efeito. */
  waste: WasteItem[]
  /** Ganho de mover todos os rolls sem efeito para o melhor stat. */
  uselessGain: number
  /** Estado das conversões do kit (mesma ordem de config.conversions). */
  conversions: ConversionState[]
  /** Nota em fração: 0 = sem substats úteis, 1 = benchmark realista (100%), 2 = perfeição (200%). */
  normalized: number
  grade: Grade
  ofPerfect: number
  ofBenchmark: number
  benchmark: IdealBuild
  /** Todos os discos vieram do jogo (UID): libera a faixa PHAETHON. */
  verified: boolean
  ofSameSets: number
  perfect: IdealBuild
  sameSets: IdealBuild
  baseline: number
  weights: Record<DiscSubKey, number>
  /** Ganho de +1 roll de cada substat útil na build atual (fração do dano e da nota), do maior para o menor. */
  rollGains: { key: DiscSubKey; gain: number; noteDelta: number }[]
  usefulRolls: number
  critValue: number
  discs: DiscScore[]
  missingSlots: DiscSlot[]
}

type EvalFn = (full: Float64Array) => number

/** Peso do dano próprio em campo quando o agente é avaliado pelo Valor no time: desempata substats secundários sem abafar os buffs dados ao atacante. */
const PERSONAL_TEAM_WEIGHT = 0.15

export function makeFullEvaluator(config: ZzzEvalConfig, teamTerms?: { f: number; w: number }[]): EvalFn {
  const rows = config.rows.map(compileRow)
  const fin = new Float64Array(FINAL_COUNT)
  const { base, rupture, enemy, critMode } = config
  const conv = compileConversions(config.conversions)
  const terms = teamTerms?.length ? teamTerms : null
  const ownWeight = terms ? PERSONAL_TEAM_WEIGHT : 1
  return (full) => {
    computeFinals(full, base, rupture, fin, conv)
    let t = 0
    for (let r = 0; r < rows.length; r++) t += rowDamage(full, fin, rows[r], enemy, critMode)
    t *= ownWeight
    if (terms) for (let i = 0; i < terms.length; i++) t += terms[i].w * fin[terms[i].f]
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

export interface RollRules {
  /** Rolls por disco: 9 na build perfeita (4 iniciais + 5 upgrades), 8 no benchmark realista. */
  rollsPerDisc: number
  /** Rolls colocados antes em cada tipo de substat (2 no benchmark, como no Fribbels). */
  floor: number
  /** Retorno decrescente do Fribbels: acima de 12 - 2·(mains iguais) rolls, os excedentes valem excesso^0,75. */
  diminishing: boolean
  /** Teto de rolls em ATK/HP/DEF fixos. */
  flatCap: number
  /**
   * Os 4 substats iniciais de cada disco são escolhidos (valem 1 roll cada), mas os 5 upgrades são aleatórios entre
   * esses 4: cada substat recebe, em média, 5/4 de roll a mais. Usa o valor esperado em vez de mandar todos os
   * upgrades para o melhor stat.
   */
  expected?: boolean
  /** Só com `expected`: fração dos rolls esperados que cai em stats úteis (o resto vai para stats sem valor). */
  efficiency?: number
  /**
   * Olha vários rolls à frente ao escolher onde pôr o próximo. Efeitos do kit que só começam acima de um valor (ex.:
   * Dano Crít. do JuFufu acima de 2800 de ATK, Taxa Crít. de anomalia da Jane acima de 120 de Proficiência) não dão
   * ganho no 1º roll, e a escolha gulosa de 1 em 1 nunca chegaria lá. Usa o melhor ganho médio por roll entre
   * LOOKAHEAD rolls seguidos.
   */
  lookahead?: boolean
}

export const LOOKAHEAD = [1, 2, 3, 4, 6, 9, 12]

export const PERFECT_RULES: RollRules = { rollsPerDisc: ROLLS_PER_DISC, floor: 0, diminishing: false, flatCap: Infinity, lookahead: true }
export const BENCHMARK_RULES: RollRules = { rollsPerDisc: ROLLS_PER_DISC, floor: 0, diminishing: false, flatCap: Infinity, expected: true, efficiency: BENCH_EFFICIENCY }

const FLAT_SUBS = new Set<DiscSubKey>(['hp', 'atk', 'def'])

/**
 * Distribui os rolls de substat de 6 discos S +15 de forma gulosa (cada roll vai para o stat com maior ganho de dano
 * naquele momento), respeitando: 4 substats distintos por disco, nenhum igual à main, no máximo 6 rolls num mesmo
 * substat e o limite de rolls por disco. Com as regras do benchmark, põe antes o piso de rolls em cada tipo e aplica o
 * retorno decrescente.
 */
export function greedySubs(evaluate: EvalFn, start: Float64Array, mains: DiscMainKey[], rules: RollRules = PERFECT_RULES): { value: number; rolls: number[] } {
  const plain = greedyPass(evaluate, start, mains, { ...rules, lookahead: false })
  if (!rules.lookahead) return plain
  // o olhar à frente nunca pode piorar o resultado: fica com o melhor dos dois
  const ahead = greedyPass(evaluate, start, mains, rules)
  return ahead.value > plain.value ? ahead : plain
}

function greedyPass(evaluate: EvalFn, start: Float64Array, mains: DiscMainKey[], rules: RollRules): { value: number; rolls: number[] } {
  const ROLLS_PER_DISC = rules.rollsPerDisc
  const cur = Float64Array.from(start)
  const nD = mains.length
  const has = Array.from({ length: nD }, () => new Int8Array(SUBS.length))
  const subsOn = new Int8Array(nD)
  const used = new Int8Array(nD)
  const totals = new Array<number>(SUBS.length).fill(0)
  const blocked = mains.map((m) => SUBS.indexOf(m as DiscSubKey))
  const threshold = SUBS.map((k) => 12 - 2 * mains.filter((m) => (m as string) === k).length)
  const eff = (k: number, n: number) => {
    if (!rules.diminishing || n <= threshold[k]) return n
    return threshold[k] + (n - threshold[k]) ** 0.75
  }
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

  const place = (k: number, d: number) => {
    const delta = eff(k, totals[k] + 1) - eff(k, totals[k])
    if (has[d][k] === 0) subsOn[d]++
    has[d][k]++
    used[d]++
    totals[k]++
    cur[SUB_IDX[k]] += delta * SUB_STEP[k]
  }

  let placedTotal = 0
  for (let r = 0; r < rules.floor; r++) {
    for (let k = 0; k < SUBS.length; k++) {
      const d = pickDisc(k)
      if (d >= 0) {
        place(k, d)
        placedTotal++
      }
    }
  }
  let value = evaluate(cur)
  for (let step = placedTotal; step < nD * ROLLS_PER_DISC; step++) {
    for (let k = 0; k < SUBS.length; k++) {
      if (FLAT_SUBS.has(SUBS[k]) && totals[k] >= rules.flatCap) {
        gains[k] = -Infinity
        continue
      }
      const i = SUB_IDX[k]
      let best = -Infinity
      for (const m of rules.lookahead ? LOOKAHEAD : [1]) {
        const delta = (eff(k, totals[k] + m) - eff(k, totals[k])) * SUB_STEP[k]
        cur[i] += delta
        const g = (evaluate(cur) - value) / m
        cur[i] -= delta
        if (g > best) best = g
      }
      gains[k] = best
    }
    order.sort((a, b) => gains[b] - gains[a])
    let placed = false
    for (const k of order) {
      if (!(gains[k] > value * 1e-12)) break
      const d = pickDisc(k)
      if (d < 0) continue
      place(k, d)
      value = evaluate(cur)
      placed = true
      break
    }
    if (!placed) break
  }
  return { value: evaluate(cur), rolls: totals }
}

/**
 * Build de benchmark: cada disco tem 4 substats iniciais (1 roll cada, escolhidos aqui) e 5 upgrades aleatórios entre
 * eles, então cada substat do disco vale 1 + 5/4 rolls em média. Escolhe os 4 substats de cada disco (nenhum igual à
 * main) pelo maior dano com esse valor esperado: começa gulosamente e refina trocando um substat por vez.
 */
export function expectedSubs(evaluate: EvalFn, start: Float64Array, mains: DiscMainKey[], rules: RollRules = BENCHMARK_RULES): { value: number; rolls: number[] } {
  const per = (1 + (rules.rollsPerDisc - 4) / 4) * (rules.efficiency ?? 1)
  const cur = Float64Array.from(start)
  const chosen: number[][] = mains.map(() => [])
  const totals = new Array<number>(SUBS.length).fill(0)
  const toggle = (k: number, sign: 1 | -1) => {
    cur[SUB_IDX[k]] += sign * per * SUB_STEP[k]
    totals[k] += sign * per
  }
  const allowed = (d: number) => SUBS.map((_, k) => k).filter((k) => SUBS[k] !== (mains[d] as string))
  for (let d = 0; d < mains.length; d++) {
    for (let n = 0; n < 4; n++) {
      let bestK = -1
      let bestV = -Infinity
      for (const k of allowed(d)) {
        if (chosen[d].includes(k)) continue
        toggle(k, 1)
        const v = evaluate(cur)
        toggle(k, -1)
        if (v > bestV) {
          bestV = v
          bestK = k
        }
      }
      chosen[d].push(bestK)
      toggle(bestK, 1)
    }
  }
  let value = evaluate(cur)
  for (let sweep = 0; sweep < 5; sweep++) {
    let changed = false
    for (let d = 0; d < mains.length; d++) {
      for (let i = 0; i < 4; i++) {
        const old = chosen[d][i]
        let bestK = old
        toggle(old, -1)
        for (const k of allowed(d)) {
          if (k === old || chosen[d].includes(k)) continue
          toggle(k, 1)
          const v = evaluate(cur)
          toggle(k, -1)
          if (v > value * (1 + 1e-12)) {
            value = v
            bestK = k
          }
        }
        toggle(bestK, 1)
        chosen[d][i] = bestK
        if (bestK !== old) changed = true
      }
    }
    if (!changed) break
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
  rules: RollRules = PERFECT_RULES,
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
    const r = rules.expected ? expectedSubs(evaluate, withMains(base, m), mains, rules) : greedySubs(evaluate, withMains(base, m), mains, rules)
    if (!best || r.value > best.value) {
      const rolls: Partial<Record<DiscSubKey, number>> = {}
      r.rolls.forEach((n, k) => n && (rolls[SUBS[k]] = n))
      best = { value: r.value, sets, mains: { '4': m[0], '5': m[1], '6': m[2] }, rolls }
    }
  }
  return best!
}

/** Vetor de stats de uma build ideal: base do agente + sets + mains + rolls de substat. */
export function idealVector(prep: ZzzPrepared, ideal: IdealBuild): Float64Array {
  const full = Float64Array.from(prep.config.constants)
  addSets(full, prep, ideal.sets)
  for (const m of [...Object.values(FIXED_MAINS), ...Object.values(ideal.mains)]) full[mainIdx(m)] += mainS15(m)
  for (const [k, n] of Object.entries(ideal.rolls)) full[IDX[DISC_STAT_TO_KEY[k]]] += n! * SUB_ROLL[k as DiscSubKey].S
  return full
}

/** Build de benchmark (100%) de um agente sem discos: melhores sets e mains recomendados, 4 substats + upgrades esperados. */
export function benchmarkReference(
  prep: ZzzPrepared,
  allowed?: AllowedSets | null,
  /** Sets escolhidos pelo usuário; o que ficar sem valor usa o melhor do guia. */
  forced?: { four?: string | null; two?: string | null },
  teamTerms?: { f: number; w: number }[],
): { ideal: IdealBuild; full: Float64Array } {
  const evaluate = makeFullEvaluator(prep.config, teamTerms)
  const best = perfectBuild(prep, evaluate, allowed)
  const sets: SetCombo = {
    four: forced?.four || best.sets.four,
    two: forced?.two ? [forced.two] : best.sets.two.filter((t) => t !== (forced?.four || best.sets.four)),
  }
  const ideal = idealFor(prep, evaluate, sets, true, undefined, allowed?.mains, BENCHMARK_RULES)
  return { ideal, full: idealVector(prep, ideal) }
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
  /** 4p da referência, em ordem de preferência: o 1º substitui `four` na escolha da build de benchmark e da perfeita. */
  referenceFour?: string[]
  two: string[]
  mains?: Partial<Record<'4' | '5' | '6', DiscMainKey[]>>
}

const refFour = (allowed: AllowedSets | null | undefined, keys: string[]) => {
  // referenceFour vem em ordem de preferência: só o 1º vale como referência (os outros continuam válidos pela lista `four`)
  const list = allowed?.referenceFour?.length ? allowed.referenceFour.slice(0, 1) : allowed?.four
  return list?.length ? list.filter((k) => keys.includes(k)) : keys
}

/** Todo 4p + 2p dos conjuntos dados (vazio = todos os sets) no vetor `probe`, do melhor para o pior dano. */
function rankSetCombos(prep: ZzzPrepared, evaluate: EvalFn, probe: Float64Array, fours: string[], twos: string[]): { sets: SetCombo; v: number }[] {
  const keys = DISC_SETS.map((s) => s.key)
  const ranked: { sets: SetCombo; v: number }[] = []
  for (const f of fours.length ? fours : keys) {
    // se o único 2p listado é o próprio 4p, qualquer outro set pode ser o 2p
    let ts = (twos.length ? twos : keys).filter((t) => t !== f)
    if (!ts.length) ts = keys.filter((t) => t !== f)
    for (const t of ts) {
      const full = Float64Array.from(probe)
      const sets = { four: f, two: [t] }
      addSets(full, prep, sets)
      ranked.push({ sets, v: evaluate(full) })
    }
  }
  return ranked.sort((a, b) => b.v - a.v)
}

/** Melhor build teórica: testa todo 4p + 2p, refina as mais promissoras com todas as combinações de main. */
export function perfectBuild(prep: ZzzPrepared, evaluate: EvalFn, allowed?: AllowedSets | null): IdealBuild {
  const keys = DISC_SETS.map((s) => s.key)
  const fours = refFour(allowed, keys)
  const twos = allowed?.two.length ? allowed.two.filter((k) => keys.includes(k)) : keys
  const mains = allowed?.mains
  const rough = idealFor(prep, evaluate, { four: null, two: [] }, false, undefined, mains)
  const mainsHint = [rough.mains['4'], rough.mains['5'], rough.mains['6']]
  const probe = Float64Array.from(prep.config.constants)
  for (const m of [...Object.values(FIXED_MAINS), ...mainsHint]) probe[mainIdx(m)] += mainS15(m)
  for (const [k, n] of Object.entries(rough.rolls)) probe[IDX[DISC_STAT_TO_KEY[k]]] += n! * SUB_ROLL[k as DiscSubKey].S
  const ranked = rankSetCombos(prep, evaluate, probe, fours, twos)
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

export function maxUseful(weights: Record<DiscSubKey, number>, main: DiscMainKey): number {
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

/** Disco de benchmark do slot: melhor main (entre as permitidas, se houver lista) com 4 substats e upgrades em valor esperado. */
function bestBenchDisc(evaluate: EvalFn, without: Float64Array, slot: DiscSlot, allowedMains?: DiscMainKey[]): { value: number; main: DiscMainKey } {
  const pool = allowedMains?.length ? SLOT_MAIN_KEYS[slot].filter((m) => allowedMains.includes(m)) : SLOT_MAIN_KEYS[slot]
  let best = { value: -Infinity, main: (pool[0] ?? SLOT_MAIN_KEYS[slot][0]) as DiscMainKey }
  for (const m of pool.length ? pool : SLOT_MAIN_KEYS[slot]) {
    const full = Float64Array.from(without)
    full[mainIdx(m)] += mainS15(m)
    const r = expectedSubs(evaluate, full, [m])
    if (r.value > best.value) best = { value: r.value, main: m }
  }
  return best
}

/** Perda de dano tolerada ao tirar rolls para dizer que eles "não fazem nada" (0,05%). */
const WASTE_TOLERANCE = 5e-4

/**
 * Rolls sobrando: para cada substat da build, quantos rolls (em rolls de disco S) dá para tirar sem perder dano.
 * Se dá para tirar todos, o stat não faz nada para o agente; se só uma parte, ele passou de um teto (Taxa Crít. acima
 * de 100%, por exemplo). Para os dois casos, estima o ganho de mover esses rolls para o stat de maior peso.
 */
function findWaste(
  evaluate: EvalFn,
  cur: Float64Array,
  value: number,
  discs: Disc[],
  weights: Record<DiscSubKey, number>,
  critOver: boolean,
): WasteItem[] {
  const totals = new Map<DiscSubKey, number>()
  for (const d of discs) for (const x of d.substats) totals.set(x.key, (totals.get(x.key) ?? 0) + (x.upgrades * SUB_ROLL[x.key][d.rarity]) / SUB_ROLL[x.key].S)
  const out: WasteItem[] = []
  const work = Float64Array.from(cur)
  const ranked = [...SUBS].sort((a, b) => weights[b] - weights[a])
  // ganho de 1 roll no melhor stat: régua para saber se um stat "valia" antes de passar do teto
  const best = SUBS.indexOf(ranked[0])
  work[SUB_IDX[best]] += SUB_STEP[best]
  const bestGain = evaluate(work) - value
  work[SUB_IDX[best]] = cur[SUB_IDX[best]]
  for (const [key, total] of totals) {
    const k = SUBS.indexOf(key)
    const i = SUB_IDX[k]
    let rolls = 0
    while (rolls + 1 <= total + 1e-9) {
      work[i] = cur[i] - (rolls + 1) * SUB_STEP[k]
      if (evaluate(work) < value * (1 - WASTE_TOLERANCE)) break
      rolls++
    }
    // quanto o próximo roll (depois dos que sobram) vale: se vale bem, o stat é útil e só passou do teto
    // (mesmo que todos os rolls sobrem: um roll a menos que isso, vindo de main ou buff, ainda valeria?)
    work[i] = cur[i] - rolls * SUB_STEP[k]
    const a = evaluate(work)
    work[i] = cur[i] - (rolls + 1) * SUB_STEP[k]
    const nextGain = a - evaluate(work)
    work[i] = cur[i]
    if (rolls < 1) continue
    // Só a Taxa Crít. tem teto de verdade (o crítico para em 100%, mesmo quando o excesso vem de buffs e cobre todos os
    // rolls). Os outros stats essenciais do agente nunca "passam do teto": mesmo com o efeito de kit no máximo, mais
    // ATK, DEF, HP ou Proficiência continuam aumentando o dano direto.
    const overCap = key === 'crit_' && (critOver || (bestGain > 0 && nextGain >= 0.3 * bestGain))
    const useless = !overCap && rolls >= Math.floor(total + 1e-9) && weights[key] <= 0.02
    if (!useless && !overCap) continue
    const moveTo = ranked.find((x) => x !== key && weights[x] > 0.02) ?? null
    let gain = 0
    if (moveTo) {
      const j = SUBS.indexOf(moveTo)
      work[i] = cur[i] - rolls * SUB_STEP[k]
      work[SUB_IDX[j]] += rolls * SUB_STEP[j]
      gain = Math.max(0, evaluate(work) / value - 1)
      work[i] = cur[i]
      work[SUB_IDX[j]] = cur[SUB_IDX[j]]
    }
    out.push({ kind: useless ? 'useless' : 'cap', key, rolls, total, moveTo, gain })
  }
  return out.sort((a, b) => (a.kind === b.kind ? b.gain - a.gain : a.kind === 'cap' ? -1 : 1))
}

/** Ganho estimado de mover todos os rolls sem efeito para o melhor stat. */
function uselessMoveGain(evaluate: EvalFn, cur: Float64Array, value: number, waste: WasteItem[]): number {
  const useless = waste.filter((w) => w.kind === 'useless' && w.moveTo)
  if (!useless.length) return 0
  const work = Float64Array.from(cur)
  for (const w of useless) {
    const k = SUBS.indexOf(w.key)
    const j = SUBS.indexOf(w.moveTo!)
    work[SUB_IDX[k]] -= w.rolls * SUB_STEP[k]
    work[SUB_IDX[j]] += w.rolls * SUB_STEP[j]
  }
  return Math.max(0, evaluate(work) / value - 1)
}

/** Discos importados do jogo pelo UID (id enka_* sem origem de arquivo editável): contam como verificados, como no Fribbels. */
export const isVerified = (discs: Disc[]) => discs.length === 6 && discs.every((d) => d.id.startsWith('enka_') && !d.fromFile)

/** Referências calculadas uma vez e reaproveitadas entre builds do mesmo agente e configuração. */
export interface ScoreCache {
  best?: IdealBuild
  bySets: Map<string, { perfect: IdealBuild; benchmark: IdealBuild }>
  /** Dano de benchmark de cada combinação de mains (por sets de referência). */
  arch: Map<string, Map<string, number>>
  /** Referências com as mains de uma combinação fixa (a do jogador). */
  forced: Map<string, { perfect: IdealBuild; benchmark: IdealBuild }>
}
export const newScoreCache = (): ScoreCache => ({ bySets: new Map(), arch: new Map(), forced: new Map() })

/** A combinação do jogador vira a referência da nota quando rende pelo menos isso da melhor. */
export const ARCHETYPE_VIABLE = 0.97
/** Diferença (na build inteira) abaixo da qual duas mains do mesmo slot contam como equivalentes. */
export const MAIN_EQUIVALENT = 0.03

/** Mains cujo valor principal não entra no dano por golpe: stat do kit que as converte em dano é a exceção (ver unmeasuredMain). */
const NON_DAMAGE_MAIN: Partial<Record<DiscMainKey, string>> = { anomMas_: 'anomMas', enerRegen_: 'enerRegen', impact_: 'impact' }

/** Os sets do jogador estão entre os recomendados (equivalentes ao melhor, como no Fribbels)? */
function setsAreRecommended(sets: SetCombo, allowed?: AllowedSets | null): boolean {
  if (!allowed?.four.length || !sets.four || !allowed.four.includes(sets.four)) return false
  return sets.two.length > 0 && sets.two.every((t) => allowed.two.includes(t))
}

/**
 * Nota da build pelo método do Benchmark Scoring do Fribbels, adaptado ao ZZZ:
 * - 0% (base): sets e mains de referência, nenhum substat;
 * - 100% (benchmark): build forte e realista: os 4 substats iniciais de cada disco são os melhores e os 5 upgrades,
 *   aleatórios, caem em média igual nos 4 (valor esperado: 1 + 5/4 rolls em cada);
 * - 200% (perfeição): 54 rolls distribuídos no melhor lugar.
 * Sets de referência: os do jogador se estiverem entre os recomendados; senão, os melhores recomendados.
 */
export function scoreBuild(
  prep: ZzzPrepared,
  discs: Disc[],
  cache: ScoreCache = newScoreCache(),
  allowed?: AllowedSets | null,
  opts: { verified?: boolean; teamTerms?: { f: number; w: number }[] } = {},
): BuildScore {
  const evaluate = makeFullEvaluator(prep.config, opts.teamTerms)
  const cur = fullVector(prep, discs)
  const value = evaluate(cur)
  const sets = setsOf(discs)
  const ownRecommended = setsAreRecommended(sets, allowed)
  if (!ownRecommended && !cache.best) cache.best = perfectBuild(prep, evaluate, allowed)
  const refSets = ownRecommended ? sets : cache.best!.sets
  const refKey = JSON.stringify(refSets)
  let refs = cache.bySets.get(refKey)
  if (!refs) {
    const perfect = ownRecommended ? idealFor(prep, evaluate, refSets, true, undefined, allowed?.mains) : cache.best!
    const benchmark = idealFor(prep, evaluate, refSets, true, undefined, allowed?.mains, BENCHMARK_RULES)
    refs = { perfect, benchmark }
    cache.bySets.set(refKey, refs)
  }
  // --- mains pela build inteira: cada combinação de mains 4/5/6 tem a sua build de benchmark (substats reotimizados)
  const SLOTS3 = ['4', '5', '6'] as const
  type Mains3 = Record<'4' | '5' | '6', DiscMainKey>
  const playerMains = Object.fromEntries(SLOTS3.map((sl) => [sl, discs.find((d) => d.slotKey === sl)?.mainStatKey ?? refs!.perfect.mains[sl]])) as Mains3
  const slotCands = SLOTS3.map((sl) => {
    const list = allowed?.mains?.[sl]?.length ? allowed.mains[sl]! : [refs!.perfect.mains[sl]]
    // as mains do jogador entram nas comparações (a melhor combinação nunca rende menos que a dele)
    return [...new Set<DiscMainKey>([...list, playerMains[sl]])]
  })
  let memo = cache.arch.get(refKey)
  if (!memo) cache.arch.set(refKey, (memo = new Map()))
  const refValue = (m: Mains3): number => {
    const k = `${m['4']}|${m['5']}|${m['6']}`
    let v = memo!.get(k)
    if (v === undefined) {
      const full = Float64Array.from(prep.config.constants)
      addSets(full, prep, refSets)
      const mains6 = [FIXED_MAINS['1'], FIXED_MAINS['2'], FIXED_MAINS['3'], m['4'], m['5'], m['6']]
      for (const x of mains6) full[mainIdx(x)] += mainS15(x)
      v = expectedSubs(evaluate, full, mains6, BENCHMARK_RULES).value
      memo!.set(k, v)
    }
    return v
  }
  const vPlayer = refValue(playerMains)
  let bestMains = playerMains
  let vBest = vPlayer
  for (const a of slotCands[0])
    for (const b of slotCands[1])
      for (const c of slotCands[2]) {
        const m = { '4': a, '5': b, '6': c } as Mains3
        const v = refValue(m)
        if (v > vBest * (1 + 1e-12)) {
          vBest = v
          bestMains = m
        }
      }
  const archRatio = vBest > 0 ? vPlayer / vBest : 1
  // só vira referência uma combinação de mains que está nas listas recomendadas (uma main fora delas não vira o padrão)
  // com a frequência de gatilhos no dano, a Maestria passa a render dano nas linhas de anomalia padrão
  const freqModel = !!prep.config.enemy.anomalyRotation && prep.config.rows.some((r) => r.trig)
  const unmeasuredMain = (m: DiscMainKey) => {
    const stat = NON_DAMAGE_MAIN[m]
    if (m === 'anomMas_' && freqModel) return false
    return !!stat && !(prep.config.conversions ?? []).some((c) => c.source.endsWith(stat))
  }
  const unmeasured = SLOTS3.some((sl) => unmeasuredMain(playerMains[sl]) && !!allowed?.mains?.[sl]?.includes(playerMains[sl]))
  const inLists = SLOTS3.every((sl) => !allowed?.mains?.[sl]?.length || allowed.mains[sl]!.includes(playerMains[sl]))
  const viable = inLists && (archRatio >= ARCHETYPE_VIABLE || unmeasured)
  const ownMains = SLOTS3.every((sl) => playerMains[sl] === refs!.perfect.mains[sl])
  // Se a sua combinação de mains é uma alternativa viável (ex.: ATK% ou Maestria no disco 6 da Jane), ela vira a referência
  // da nota: a build de benchmark e a perfeita usam as suas mains, em vez de comparar com a melhor combinação.
  let perf = refs.perfect
  let bench = refs.benchmark
  let refMains: AllowedSets['mains'] = allowed?.mains
  if (viable && !ownMains) {
    const fk = `${refKey}|${playerMains['4']}|${playerMains['5']}|${playerMains['6']}`
    let f = cache.forced.get(fk)
    refMains = { '4': [playerMains['4']], '5': [playerMains['5']], '6': [playerMains['6']] }
    if (!f) {
      f = { perfect: idealFor(prep, evaluate, refSets, true, undefined, refMains), benchmark: idealFor(prep, evaluate, refSets, true, undefined, refMains, BENCHMARK_RULES) }
      cache.forced.set(fk, f)
    }
    perf = f.perfect
    bench = f.benchmark
  }
  const sameSets = sets.four || sets.two.length ? idealFor(prep, evaluate, sets, true, undefined, refMains) : perf

  const baseFull = Float64Array.from(prep.config.constants)
  addSets(baseFull, prep, perf.sets)
  for (const m of [...Object.values(FIXED_MAINS), ...Object.values(perf.mains)]) baseFull[mainIdx(m)] += mainS15(m)
  const baseline = evaluate(baseFull)

  // degraus dos sets travados na build atual: o peso é o ganho contínuo de 1 roll, sem o salto de cruzar o degrau
  // nota (fração) para um dano qualquer, com a mesma fórmula da nota da build
  const normOf = (v: number) =>
    v < bench.value ? (bench.value > baseline ? Math.max(0, (v - baseline) / (bench.value - baseline)) : 0) : 1 + (perf.value > bench.value ? (v - bench.value) / (perf.value - bench.value) : 0)
  const weights = withFrozenSteps(cur, prep.config, () => subWeights(evaluate, Float64Array.from(cur)))
  const discScores = discs.map((d): DiscScore => {
    const usefulRolls = d.substats.reduce((a, s) => a + weights[s.key] * s.upgrades * (SUB_ROLL[s.key][d.rarity] / SUB_ROLL[s.key].S), 0)
    const initialUseful = d.substats.reduce((a, s) => a + weights[s.key] * (SUB_ROLL[s.key][d.rarity] / SUB_ROLL[s.key].S), 0)
    const maxUsefulRolls = maxUseful(weights, d.mainStatKey)
    const without = Float64Array.from(cur)
    for (const [i, v] of discVector(d)) without[i] -= v
    // nota da peça pelo dano que os substats dela dão na build: 0% = a mesma peça sem substats, 100% = peça perfeita com a mesma
    // main (9 rolls no melhor lugar). Mede o que a peça rende de verdade (pesos, teto de Taxa Crít., degraus), não só quantos rolls "úteis" tem.
    const withMain = Float64Array.from(without)
    withMain[mainIdx(d.mainStatKey)] += mainStatValue(d.rarity, d.mainStatKey, d.level)
    const noSubs = evaluate(withMain)
    const perfectSame = greedySubs(evaluate, withMain, [d.mainStatKey]).value
    const ratio = perfectSame > noSubs ? Math.max(0, (value - noSubs) / (perfectSame - noSubs)) : 0
    const benchSame = expectedSubs(evaluate, withMain, [d.mainStatKey]).value
    const discNorm =
      value < benchSame
        ? benchSame > noSubs
          ? Math.max(0, (value - noSubs) / (benchSame - noSubs))
          : 0
        : 1 + (perfectSame > benchSame ? (value - benchSame) / (perfectSame - benchSame) : 0)
    let mainRatio = 1
    let bestMain = d.mainStatKey
    let mainAltGain = 0
    let mainVerdict: DiscScore['mainVerdict'] = 'best'
    let mainRecommended = false
    if (d.slotKey === '4' || d.slotKey === '5' || d.slotKey === '6') {
      const sl = d.slotKey
      mainRecommended = !!allowed?.mains?.[sl]?.includes(d.mainStatKey)
      // a main é medida pela build inteira: cada alternativa troca só este slot e a build de benchmark inteira é reotimizada
      // (substats de todos os discos), em vez de trocar a main com os rolls atuais fixos
      for (const alt of slotCands[SLOTS3.indexOf(sl)]) {
        if (alt === playerMains[sl]) continue
        const g = refValue({ ...playerMains, [sl]: alt }) / vPlayer - 1
        if (g > mainAltGain) {
          mainAltGain = g
          bestMain = alt
        }
      }
      mainRatio = 1 / (1 + mainAltGain)
      mainVerdict = mainAltGain <= 0.005 ? 'best' : mainAltGain <= MAIN_EQUIVALENT ? 'equivalent' : 'better'
    }
    const ideal = bestDiscValue(evaluate, without, d.slotKey)
    // a troca realista mantém a sua main, a menos que outra main seja claramente melhor na build inteira
    const slotAllowed = d.slotKey === '4' || d.slotKey === '5' || d.slotKey === '6' ? [mainVerdict === 'better' ? bestMain : d.mainStatKey] : undefined
    const benchDisc = bestBenchDisc(evaluate, without, d.slotKey, slotAllowed)
    const gainBench = value > 0 ? Math.max(0, benchDisc.value / value - 1) : 0
    return {
      disc: d,
      usefulRolls,
      initialUseful,
      maxUsefulRolls,
      ratio,
      normalized: discNorm,
      grade: discGradeOf(discNorm * DISC_META_GRADE),
      mainRatio,
      bestMain,
      mainAltGain,
      mainVerdict,
      mainUnmeasured: unmeasuredMain(d.mainStatKey),
      mainRecommended,
      upside: value > 0 ? Math.max(0, ideal.value / value - 1) : 0,
      upsideBench: gainBench,
      benchMain: benchDisc.main,
      normalizedAfter: normOf(Math.max(value, benchDisc.value)),
    }
  })

  const fin = new Float64Array(FINAL_COUNT)
  computeFinals(cur, prep.config.base, prep.config.rupture, fin, compileConversions(prep.config.conversions))
  const critRows = prep.config.rows.some((r) => r.kind === 'standard' || r.kind === 'sheer')
  // o crítico para em 100% (Armorer: 200%, com a segunda checagem de Laceração)
  const critCap = prep.config.rows.some((r) => r.sharp) ? 2 : 1
  const waste = findWaste(evaluate, cur, value, discs, weights, critRows && fin[F.crit_] > critCap)
  const uselessGain = uselessMoveGain(evaluate, cur, value, waste)

  let critValue = 0
  for (const d of discs) {
    for (const s of d.substats) {
      if (s.key === 'crit_') critValue += 2 * SUB_ROLL.crit_[d.rarity] * s.upgrades
      if (s.key === 'crit_dmg_') critValue += SUB_ROLL.crit_dmg_[d.rarity] * s.upgrades
    }
  }

  // Fórmula do Fribbels: abaixo do benchmark, (valor - base) / (benchmark - base); acima, 1 + (valor - benchmark) /
  // (perfeição - benchmark).
  let normalized: number
  if (value < bench.value) normalized = bench.value > baseline ? Math.max(0, (value - baseline) / (bench.value - baseline)) : 0
  else normalized = 1 + (perf.value > bench.value ? (value - bench.value) / (perf.value - bench.value) : 0)
  const present = new Set(discs.map((d) => d.slotKey))
  const rollGains = withFrozenSteps(cur, prep.config, () =>
    SUBS.map((key, k) => {
      const full = Float64Array.from(cur)
      full[SUB_IDX[k]] += SUB_STEP[k]
      const v = evaluate(full)
      return { key, gain: value > 0 ? v / value - 1 : 0, noteDelta: normOf(v) - normOf(value) }
    })
      .filter((r) => r.gain > 0.0005)
      .sort((a, b) => b.gain - a.gain),
  )
  return {
    archetype: { playerMains, bestMains, ratio: archRatio, bestGain: vPlayer > 0 ? Math.max(0, vBest / vPlayer - 1) : 0, viable, unmeasured },
    value,
    normalized,
    grade: gradeOf(normalized, BUILD_GRADES, opts.verified ?? false),
    ofPerfect: perf.value > 0 ? value / perf.value : 0,
    ofBenchmark: bench.value > 0 ? value / bench.value : 0,
    benchmark: bench,
    verified: opts.verified ?? false,
    ofSameSets: sameSets.value > 0 ? value / sameSets.value : 0,
    perfect: perf,
    waste,
    uselessGain,
    conversions: conversionStates(prep.config, cur),
    sameSets,
    baseline,
    weights,
    rollGains,
    usefulRolls: discScores.reduce((a, d) => a + d.usefulRolls, 0),
    critValue,
    discs: discScores,
    missingSlots: DISC_SLOTS.filter((s) => !present.has(s)),
  }
}


// ------------------------------------------------------------------------------------------------ estudo de discos

export interface DiscStudy {
  /** Melhor build medida pelas regras do benchmark (sets, mains e rolls esperados). */
  best: IdealBuild
  /** Melhores 4p pela build inteira (cada um com o melhor 2p e mais alguns), `rel` = dano ÷ dano da melhor combinação. */
  sets: { four: string | null; rel: number; twos: { two: string | null; rel: number }[] }[]
  /** Por slot, cada main útil com o dano relativo à melhor (o resto da build reotimizado). */
  mains: Record<'4' | '5' | '6', { main: DiscMainKey; rel: number }[]>
  /** Peso de 1 roll de cada substat na build (1 = o melhor). */
  subs: { key: DiscSubKey; weight: number; rolls: number }[]
}

/**
 * Estudo dos melhores discos de um agente sem olhar guias: todos os sets e mains possíveis, medidos pelo dano da build
 * inteira (substats reotimizados em valor esperado, como a build de benchmark). Só mede dano por golpe e anomalia:
 * efeitos de acúmulo, atordoamento, energia e buffs de time que o motor não calcula ficam de fora.
 */
export function studyDiscs(prep: ZzzPrepared, allowed?: AllowedSets | null, topFours = 6, twosPerFour = 4): DiscStudy {
  const evaluate = makeFullEvaluator(prep.config)
  const keys = DISC_SETS.map((s) => s.key)
  const fours = refFour(allowed, keys)
  const twos = allowed?.two.length ? allowed.two.filter((k) => keys.includes(k)) : keys
  const rough = idealFor(prep, evaluate, { four: null, two: [] }, false, undefined, allowed?.mains)
  const probe = Float64Array.from(prep.config.constants)
  for (const m of [...Object.values(FIXED_MAINS), rough.mains['4'], rough.mains['5'], rough.mains['6']]) probe[mainIdx(m)] += mainS15(m)
  for (const [k, n] of Object.entries(rough.rolls)) probe[IDX[DISC_STAT_TO_KEY[k]]] += n! * SUB_ROLL[k as DiscSubKey].S
  const ranked = rankSetCombos(prep, evaluate, probe, fours, twos)
  // os melhores 4p (pela melhor combinação de cada um) e, para cada um, os melhores 2p
  const byFour = new Map<string | null, SetCombo[]>()
  for (const r of ranked) {
    const list = byFour.get(r.sets.four) ?? []
    if (list.length < twosPerFour) list.push(r.sets)
    byFour.set(r.sets.four, list)
  }
  const groups = [...byFour.values()].slice(0, topFours).map((list) => list.map((c) => idealFor(prep, evaluate, c, true, undefined, allowed?.mains, BENCHMARK_RULES)).sort((x, y) => y.value - x.value))
  groups.sort((x, y) => y[0].value - x[0].value)
  const best = groups[0][0]
  const sets = groups.map((g) => ({ four: g[0].sets.four, rel: g[0].value / best.value, twos: g.map((b) => ({ two: b.sets.two[0] ?? null, rel: b.value / best.value })) }))
  // mains: cada alternativa útil do slot, forçada, com o resto da build reotimizado
  const base = Float64Array.from(prep.config.constants)
  addSets(base, prep, best.sets)
  for (const m of Object.values(FIXED_MAINS)) base[mainIdx(m)] += mainS15(m)
  const mains = { '4': [], '5': [], '6': [] } as unknown as DiscStudy['mains']
  for (const slot of ['4', '5', '6'] as const) {
    const options = mainOptions(evaluate, base, slot, allowed?.mains?.[slot])
    mains[slot] = options
      .map((main) => ({ main, rel: idealFor(prep, evaluate, best.sets, true, undefined, { ...allowed?.mains, [slot]: [main] }, BENCHMARK_RULES).value / best.value }))
      .sort((a, b) => b.rel - a.rel)
  }
  const w = subWeights(evaluate, idealVector(prep, best))
  const subs = SUBS.map((key) => ({ key, weight: w[key], rolls: best.rolls[key] ?? 0 })).sort((a, b) => b.weight - a.weight)
  return { best, sets, mains, subs }
}
