import { describe, expect, it } from 'vitest'
import type { Evaluator, SetFilter, SolverProblem } from '../types'
import { searchAll } from './bnb'
import { pruneDominated, remapResults, SET_QUOTA, sortCandidates, topPerSlot } from './reduce'
import { mergeResults } from './topk'

function rng(seed: number) {
  let s = seed >>> 0 || 1
  return () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return (s >>> 0) / 4294967296
  }
}

function makeProblem(seed: number, perSlot: number[], dims: number, setCount: number, setFilter: SetFilter, topK: number): SolverProblem {
  const r = rng(seed)
  const slots = perSlot.map((n, s) => {
    const stats = new Float64Array(n * dims)
    for (let i = 0; i < n * dims; i++) stats[i] = r() < 0.4 ? 0 : Math.round(r() * 10) / 10
    return { ids: [...Array(n).keys()].map((i) => `s${s}_${i}`), sets: Uint8Array.from({ length: n }, () => Math.floor(r() * setCount)), stats }
  })
  const twoBonus = new Float64Array(setCount * dims)
  const fourBonus = new Float64Array(setCount * dims)
  for (let i = 0; i < setCount * dims; i++) {
    twoBonus[i] = r() < 0.3 ? r() : 0
    fourBonus[i] = r() < 0.3 ? 2 * r() : 0
  }
  return { dims, setCount, slots, twoBonus, fourBonus, setFilter, topK, includeNoFour: true }
}

function monotoneEvaluator(dims: number, minFirst = 0): Evaluator {
  return {
    evaluate(s) {
      if (s[0] < minFirst) return -Infinity
      let v = 1
      for (let k = 0; k < dims; k++) v *= 1 + Math.min(3, s[k]) * (k + 1) * 0.1
      return v + 0.3 * s[0] * s[1 % dims]
    },
  }
}

function brute(problem: SolverProblem, ev: Evaluator): number[] {
  const { slots, dims, setCount, twoBonus, fourBonus, setFilter } = problem
  const values: number[] = []
  const idx = slots.map(() => 0)
  const total = slots.reduce((a, s) => a * s.sets.length, 1)
  const vec = new Float64Array(dims)
  for (let n = 0; n < total; n++) {
    let rem = n
    for (let s = slots.length - 1; s >= 0; s--) {
      idx[s] = rem % slots[s].sets.length
      rem = Math.floor(rem / slots[s].sets.length)
    }
    vec.fill(0)
    const counts = new Array(setCount).fill(0)
    slots.forEach((slot, s) => {
      for (let k = 0; k < dims; k++) vec[k] += slot.stats[idx[s] * dims + k]
      counts[slot.sets[idx[s]]]++
    })
    if (setFilter.four !== null && counts[setFilter.four] < 4) continue
    if (setFilter.two.length && !setFilter.two.some((t) => t !== setFilter.four && counts[t] >= 2)) continue
    counts.forEach((c, si) => {
      if (c >= 2) for (let k = 0; k < dims; k++) vec[k] += twoBonus[si * dims + k]
      if (c >= 4) for (let k = 0; k < dims; k++) vec[k] += fourBonus[si * dims + k]
    })
    const v = ev.evaluate(vec)
    if (v > -Infinity) values.push(v)
  }
  return values.sort((a, b) => b - a).slice(0, problem.topK)
}

const close = (a: number[], b: number[]) => {
  expect(a.length).toBe(b.length)
  a.forEach((x, i) => expect(x).toBeCloseTo(b[i], 9))
}

describe('branch-and-bound', () => {
  const filters: [string, SetFilter][] = [
    ['sem filtro', { four: null, two: [] }],
    ['4p', { four: 1, two: [] }],
    ['4p + 2p', { four: 0, two: [2, 3] }],
    ['só 2p', { four: null, two: [1] }],
  ]
  for (const [name, filter] of filters) {
    for (const seed of [1, 7, 99]) {
      it(`encontra o mesmo top-K da força bruta (${name}, seed ${seed})`, () => {
        const problem = makeProblem(seed, [4, 5, 3, 4, 5, 4], 4, 5, filter, 12)
        const ev = monotoneEvaluator(4)
        const { results } = searchAll(problem, ev)
        close(results.map((r) => r.value), brute(problem, ev))
      })
    }
  }

  for (const seed of [2, 13, 77, 123]) {
    it(`sets sem efeito para o agente não mudam o top-K (seed ${seed})`, () => {
      const base = makeProblem(seed, [5, 5, 4, 5, 4, 5], 3, 7, { four: null, two: [] }, 15)
      const { dims } = base
      // sets 3..6 não dão bônus nenhum (como sets sem efeito no dano do agente); 0..2 só dão bônus de 2 peças ou de 4
      for (const s of [3, 4, 5, 6]) for (let k = 0; k < dims; k++) (base.twoBonus[s * dims + k] = 0), (base.fourBonus[s * dims + k] = 0)
      for (let k = 0; k < dims; k++) base.fourBonus[2 * dims + k] = 0
      const ev = monotoneEvaluator(dims)
      close(searchAll(base, ev).results.map((r) => r.value), brute(base, ev))
    })
  }

  it('respeita restrições mínimas', () => {
    const problem = makeProblem(5, [4, 4, 4, 4, 4, 4], 3, 4, { four: null, two: [] }, 10)
    const ev = monotoneEvaluator(3, 2.5)
    close(searchAll(problem, ev).results.map((r) => r.value), brute(problem, ev))
  })

  it('poda por dominância e ordenação não mudam o resultado', () => {
    const base = makeProblem(11, [9, 8, 7, 6, 8, 9], 3, 3, { four: null, two: [] }, 3)
    const ev = monotoneEvaluator(3)
    const reference = brute(base, ev)
    const { problem, removed } = pruneDominated(sortCandidates(base, ev))
    expect(removed).toBeGreaterThan(0)
    close(searchAll(problem, ev).results.map((r) => r.value), reference)
  })

  it('sem builds sem 4p, só aparecem builds com 4 peças do mesmo set', () => {
    const problem = { ...makeProblem(21, [4, 5, 4, 4, 5, 4], 3, 4, { four: null, two: [] }, 15), includeNoFour: false }
    const ev = monotoneEvaluator(3)
    const { results } = searchAll(problem, ev)
    for (const r of results) {
      const counts = new Map<number, number>()
      r.picks.forEach((i, s) => counts.set(problem.slots[s].sets[i], (counts.get(problem.slots[s].sets[i]) ?? 0) + 1))
      expect(Math.max(...counts.values())).toBeGreaterThanOrEqual(4)
    }
  })

  it('poda a maior parte da árvore', () => {
    const problem = makeProblem(3, [12, 12, 12, 12, 12, 12], 4, 6, { four: null, two: [] }, 5)
    const ev = monotoneEvaluator(4)
    const { stats } = searchAll(sortCandidates(problem, ev), ev)
    expect(stats.leaves).toBeLessThan(12 ** 6 / 10)
  })
})

describe('topPerSlot (busca rápida)', () => {
  it('guarda peças de cada set além do corte e não mexe em slots pequenos', () => {
    // slot de 20 discos ordenados: os 5 primeiros são do set 0; os demais, 5 de cada um dos sets 1, 2 e 3
    const sets = Uint8Array.from({ length: 20 }, (_, i) => (i < 5 ? 0 : 1 + Math.floor((i - 5) / 5)))
    const slot = { ids: [...Array(20).keys()].map((i) => `d${i}`), sets, stats: new Float64Array(20) }
    const small = { ids: ['a', 'b'], sets: Uint8Array.from([0, 1]), stats: new Float64Array(2) }
    const base = makeProblem(1, [1], 1, 4, { four: null, two: [] }, 5)
    const out = topPerSlot({ ...base, slots: [slot, small] }, 5)
    expect(out.slots[1].ids).toEqual(['a', 'b'])
    const kept = [...out.slots[0].sets]
    expect(kept.filter((x) => x === 0).length).toBe(5)
    for (const set of [1, 2, 3]) expect(kept.filter((x) => x === set).length).toBe(SET_QUOTA)
    expect(out.slots[0].ids.length).toBe(5 + 3 * SET_QUOTA)
  })

  it('remapResults preserva os discos certos quando SET_QUOTA resgata peças fora de ordem para a semente', () => {
    const base = makeProblem(1, [8, 8, 8, 8, 8, 8], 1, 3, { four: null, two: [] }, 3)
    // Em cada slot: 0..2 set 0 (stat 1.0), 3..6 set 1 (stat 0.9, 4 peças -> pula o índice 6), 7 set 2 (stat 0.8, mas 4p vale +50)
    const slots = base.slots.map((_, s) => ({
      ids: [...Array(8).keys()].map((i) => `s${s}-d${i}`),
      sets: Uint8Array.from([0, 0, 0, 1, 1, 1, 1, 2]),
      stats: Float64Array.from([1.0, 1.0, 1.0, 0.9, 0.9, 0.9, 0.9, 0.8]),
    }))
    const full = { ...base, slots, twoBonus: new Float64Array(3), fourBonus: Float64Array.from([0, 0, 50]) }
    const sub = topPerSlot(full, 3)
    // No subproblema, a peça do set 2 cai no índice 6 (enquanto em `full` ela está no índice 7)
    expect(sub.slots[0].ids[6]).toBe('s0-d7')
    const ev = monotoneEvaluator(1)
    const quick = searchAll(sub, ev)
    const mapped = remapResults(quick.results, sub, full)
    const exact = searchAll(full, ev)
    const merged = mergeResults([mapped, exact.results], full.topK)
    expect(merged[0].value).toBeCloseTo(exact.results[0].value, 9)
    for (let s = 0; s < 6; s++) {
      expect(full.slots[s].ids[mapped[0].picks[s]]).toBe(sub.slots[s].ids[quick.results[0].picks[s]])
    }
    // Os 4 discos do set 2 no melhor resultado apontam para o índice 7 de `full` (e não para o índice 6, que seria set 1)
    expect(mapped[0].picks.filter((idx) => idx === 7).length).toBe(4)
  })
})

