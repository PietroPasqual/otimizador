import type { Evaluator, SearchStats, SetFilter, SolverProblem } from '../types'
import { TopK } from './topk'

export interface Prepared {
  problem: SolverProblem
  filter: SetFilter
  dims: number
  slotCount: number
  order: number[]
  n: number[]
  vecs: Float64Array[]
  sets: Uint8Array[]
  index: Int32Array[]
  suffixMax: Float64Array[]
  suffixMin: Float64Array[]
  bonusDims: Int32Array
  fixedUb: Float64Array | null
  limitedMask: Uint8Array | null
  newTwo: Float64Array
  newFour: Float64Array
}

export function defaultOrder(problem: SolverProblem): number[] {
  return problem.slots.map((_, i) => i).sort((a, b) => problem.slots[a].sets.length - problem.slots[b].sets.length)
}

export function prepare(problem: SolverProblem, order?: number[], filter?: SetFilter): Prepared {
  const { dims, slots, setCount, twoBonus, fourBonus } = problem
  const setFilter = filter ?? problem.setFilter
  const slotCount = slots.length
  const dfsOrder = order ?? defaultOrder(problem)
  const allowedMask = setFilter.allowed ? new Uint8Array(setCount) : null
  if (allowedMask) for (const s of setFilter.allowed!) allowedMask[s] = 1
  const index: Int32Array[] = []
  const vecs: Float64Array[] = []
  const sets: Uint8Array[] = []
  for (const s of dfsOrder) {
    const slot = slots[s]
    const total = slot.sets.length
    if (!allowedMask) {
      index.push(Int32Array.from({ length: total }, (_, i) => i))
      vecs.push(slot.stats)
      sets.push(slot.sets)
      continue
    }
    const keep: number[] = []
    for (let i = 0; i < total; i++) if (allowedMask[slot.sets[i]]) keep.push(i)
    const v = new Float64Array(keep.length * dims)
    keep.forEach((src, dst) => v.set(slot.stats.subarray(src * dims, (src + 1) * dims), dst * dims))
    index.push(Int32Array.from(keep))
    vecs.push(v)
    sets.push(Uint8Array.from(keep.map((i) => slot.sets[i])))
  }
  const n = index.map((x) => x.length)

  const suffixMax: Float64Array[] = []
  const suffixMin: Float64Array[] = []
  for (let d = 0; d <= slotCount; d++) {
    suffixMax.push(new Float64Array(dims))
    suffixMin.push(new Float64Array(dims))
  }
  for (let d = slotCount - 1; d >= 0; d--) {
    const max = new Float64Array(dims).fill(n[d] ? -Infinity : 0)
    const min = new Float64Array(dims).fill(n[d] ? Infinity : 0)
    const v = vecs[d]
    for (let i = 0; i < n[d]; i++) {
      for (let k = 0; k < dims; k++) {
        const x = v[i * dims + k]
        if (x > max[k]) max[k] = x
        if (x < min[k]) min[k] = x
      }
    }
    for (let k = 0; k < dims; k++) {
      suffixMax[d][k] = suffixMax[d + 1][k] + max[k]
      suffixMin[d][k] = suffixMin[d + 1][k] + min[k]
    }
  }

  const bonusDimList: number[] = []
  for (let k = 0; k < dims; k++) {
    for (let s = 0; s < setCount; s++) {
      if (twoBonus[s * dims + k] !== 0 || fourBonus[s * dims + k] !== 0) {
        bonusDimList.push(k)
        break
      }
    }
  }

  const newTwo = new Float64Array(dims * 4)
  const newFour = new Float64Array(dims)
  for (const k of bonusDimList) {
    const twos: number[] = []
    let best24 = 0
    for (let s = 0; s < setCount; s++) {
      const t = Math.max(0, twoBonus[s * dims + k])
      twos.push(t)
      best24 = Math.max(best24, t + Math.max(0, fourBonus[s * dims + k]))
    }
    twos.sort((a, b) => b - a)
    newTwo[k * 4] = twos[0] ?? 0
    newTwo[k * 4 + 1] = (twos[0] ?? 0) + (twos[1] ?? 0)
    newTwo[k * 4 + 2] = (twos[0] ?? 0) + (twos[1] ?? 0) + (twos[2] ?? 0)
    newFour[k] = best24
  }

  let limitedMask: Uint8Array | null = null
  if (setFilter.limited?.length) {
    limitedMask = new Uint8Array(setCount)
    for (const s of setFilter.limited) limitedMask[s] = 1
  }

  let fixedUb: Float64Array | null = null
  if (setFilter.four === null && setFilter.need2) {
    // sem 4 peças e com os sets de 2 peças já escolhidos: o bônus é exato
    fixedUb = new Float64Array(dims)
    for (const s of setFilter.need2) for (let k = 0; k < dims; k++) fixedUb[k] += twoBonus[s * dims + k]
  } else if (setFilter.four !== null) {
    const f = setFilter.four
    fixedUb = new Float64Array(dims)
    const allowed =
      (setFilter.maxOther !== undefined && setFilter.maxOther < 2) || setFilter.limited !== undefined
        ? []
        : setFilter.two.length
          ? setFilter.two.filter((s) => s !== f)
          : [...Array(setCount).keys()].filter((s) => s !== f)
    for (let k = 0; k < dims; k++) {
      let extra = 0
      for (const s of allowed) extra = Math.max(extra, twoBonus[s * dims + k])
      fixedUb[k] = twoBonus[f * dims + k] + fourBonus[f * dims + k] + extra
    }
  }

  return {
    problem,
    filter: setFilter,
    dims,
    slotCount,
    order: dfsOrder,
    n,
    vecs,
    sets,
    index,
    suffixMax,
    suffixMin,
    bonusDims: Int32Array.from(bonusDimList),
    fixedUb,
    limitedMask,
    newTwo,
    newFour,
  }
}

function slotsWith(problem: SolverProblem, set: number): number {
  let count = 0
  for (const slot of problem.slots) if (slot.sets.includes(set)) count++
  return count
}

function liveTwo(problem: SolverProblem): number[] {
  const { dims, setCount, twoBonus } = problem
  const live: number[] = []
  for (let s = 0; s < setCount; s++) {
    for (let k = 0; k < dims; k++) {
      if (twoBonus[s * dims + k] !== 0) {
        live.push(s)
        break
      }
    }
  }
  return live
}

function fourVariants(problem: SolverProblem, four: number, twos: number[], allowBroken: boolean, live: number[]): SetFilter[] {
  const out: SetFilter[] = []
  for (const y of twos) {
    if (y === four || slotsWith(problem, y) < 2) continue
    out.push({ four, two: [y], allowed: [four, y] })
  }
  // 4 peças + 2 sem bônus de 2 peças: sets sem efeito para o agente entram livremente nas outras 2 peças
  if (allowBroken) out.push({ four, two: [], limited: live.filter((s) => s !== four) })
  return out
}

/** Builds sem 4 peças: cada uma ativa 0, 1, 2 ou 3 bônus de 2 peças de sets diferentes. */
function noFourVariants(problem: SolverProblem, live: number[]): SetFilter[] {
  const usable = live.filter((s) => slotsWith(problem, s) >= 2)
  const out: SetFilter[] = []
  const add = (need2: number[]) =>
    out.push({ four: null, two: [], maxPerSet: 3, need2, limited: live.filter((s) => !need2.includes(s)) })
  add([])
  for (let a = 0; a < usable.length; a++) {
    add([usable[a]])
    for (let b = a + 1; b < usable.length; b++) {
      add([usable[a], usable[b]])
      for (let c = b + 1; c < usable.length; c++) add([usable[a], usable[b], usable[c]])
    }
  }
  return out
}

export function setVariants(problem: SolverProblem): SetFilter[] {
  const f = problem.setFilter
  const everySet = [...Array(problem.setCount).keys()]
  const live = liveTwo(problem)
  if (f.four !== null) {
    if (slotsWith(problem, f.four) < 4) return []
    return fourVariants(problem, f.four, f.two.length ? f.two : live, !f.two.length, live)
  }
  if (f.two.length) return [f]
  const variants: SetFilter[] = []
  for (const s of everySet) if (slotsWith(problem, s) >= 4) variants.push(...fourVariants(problem, s, live, true, live))
  if (problem.includeNoFour) variants.push(...noFourVariants(problem, live))
  return variants
}

export function rootBound(prepared: Prepared, evaluator: Evaluator): number {
  if (prepared.n.some((x) => x === 0)) return -Infinity
  if (!prepared.fixedUb) return Infinity
  const v = new Float64Array(prepared.dims)
  for (let k = 0; k < prepared.dims; k++) v[k] = prepared.suffixMax[0][k] + prepared.fixedUb[k]
  return evaluator.evaluate(v)
}

export class Searcher {
  readonly p: Prepared
  readonly ev: Evaluator
  readonly heap: TopK
  external = -Infinity
  linearFrom = 2
  stats: SearchStats = { nodes: 0, leaves: 0, pruned: 0 }
  onTick?: (stats: SearchStats) => void
  private sums: Float64Array[]
  private tmp: Float64Array
  private counts: Uint8Array
  private pathSets: Int32Array
  private picks: Int32Array
  private memo: Float64Array[]
  private memoStamp: Int32Array[]
  private stamp = 0
  private tick = 0
  private linA: Float64Array
  private linB: Float64Array
  private linLo: Float64Array
  private linMax: Float64Array
  private linNz: Int32Array
  private linNzCount: Int32Array

  constructor(prepared: Prepared, evaluator: Evaluator, heap: TopK) {
    this.p = prepared
    this.ev = evaluator
    const { dims, slotCount, problem } = prepared
    this.heap = heap
    this.sums = Array.from({ length: slotCount + 1 }, () => new Float64Array(dims))
    this.tmp = new Float64Array(dims)
    this.counts = new Uint8Array(problem.setCount)
    this.pathSets = new Int32Array(slotCount)
    this.picks = new Int32Array(slotCount)
    this.memo = Array.from({ length: slotCount }, () => new Float64Array(problem.setCount * dims))
    this.memoStamp = Array.from({ length: slotCount }, () => new Int32Array(problem.setCount).fill(-1))
    const terms = Math.max(1, evaluator.maxTerms ?? 1)
    this.linA = new Float64Array(terms * dims)
    this.linB = new Float64Array(terms)
    this.linLo = new Float64Array(dims)
    this.linMax = new Float64Array(terms)
    this.linNz = new Int32Array(terms * dims)
    this.linNzCount = new Int32Array(terms)
  }

  private linearPrune(d: number, next: Float64Array, hi: Float64Array): boolean {
    const p = this.p
    const dims = p.dims
    const lo = this.linLo
    const smin = p.suffixMin[d + 1]
    const smax = p.suffixMax[d + 1]
    for (let k = 0; k < dims; k++) lo[k] = next[k] + smin[k]
    const terms = this.ev.linearBound!(lo, hi, this.linA, this.linB)
    if (!terms) return false
    const A = this.linA
    const mx = this.linMax
    for (let t = 0; t < terms; t++) {
      let acc = this.linB[t]
      const o = t * dims
      for (let k = 0; k < dims; k++) acc += A[o + k] * (hi[k] - smax[k])
      mx[t] = acc
    }
    // só as dimensões com coeficiente diferente de zero entram no produto escalar (A costuma ser esparsa)
    const nz = this.linNz
    const nzCount = this.linNzCount
    for (let t = 0; t < terms; t++) {
      let c = 0
      const o = t * dims
      for (let k = 0; k < dims; k++) if (A[o + k] !== 0) nz[o + c++] = k
      nzCount[t] = c
    }
    for (let e = d + 1; e < p.slotCount; e++) {
      const v = p.vecs[e]
      const n = p.n[e]
      for (let t = 0; t < terms; t++) {
        const o = t * dims
        const c = nzCount[t]
        let best = -Infinity
        if (c === 0) best = 0
        else
          for (let i = 0; i < n; i++) {
            const oi = i * dims
            let dot = 0
            for (let q = 0; q < c; q++) {
              const k = nz[o + q]
              dot += A[o + k] * v[oi + k]
            }
            if (dot > best) best = dot
          }
        mx[t] += best
      }
    }
    let ub = 0
    for (let t = 0; t < terms; t++) ub += Math.exp(mx[t])
    return ub <= this.threshold
  }

  get threshold(): number {
    const local = this.heap.threshold
    return local > this.external ? local : this.external
  }

  run(rootIndices?: ArrayLike<number>) {
    if (this.p.n.some((x) => x === 0)) return
    const roots = rootIndices ?? Array.from({ length: this.p.n[0] }, (_, i) => i)
    this.sums[0].fill(0)
    this.counts.fill(0)
    this.descend(0, roots)
  }

  private setFeasible(remaining: number, last: number): boolean {
    const f = this.p.filter
    const counts = this.counts
    if (f.maxPerSet !== undefined && counts[last] > f.maxPerSet) return false
    if (f.maxOther !== undefined && last !== f.four && counts[last] > f.maxOther) return false
    if (this.p.limitedMask && this.p.limitedMask[last] && counts[last] > 1) return false
    if (f.need2) {
      let missing = 0
      for (let i = 0; i < f.need2.length; i++) {
        const c = counts[f.need2[i]]
        if (c < 2) missing += 2 - c
      }
      if (missing > remaining) return false
    }
    let need4 = 0
    if (f.four !== null) {
      need4 = counts[f.four] >= 4 ? 0 : 4 - counts[f.four]
      if (need4 > remaining) return false
    }
    if (f.two.length) {
      const spare = remaining - need4
      let ok = false
      for (let i = 0; i < f.two.length; i++) {
        const s = f.two[i]
        if (s === f.four) continue
        if (counts[s] + spare >= 2) {
          ok = true
          break
        }
      }
      if (!ok) return false
    }
    return true
  }

  private bonusInto(out: Float64Array, depthPlaced: number, remaining: number) {
    const { dims, problem, bonusDims } = this.p
    const { twoBonus, fourBonus } = problem
    const counts = this.counts
    const ps = this.pathSets
    if (remaining === 0) {
      for (let i = 0; i <= depthPlaced; i++) {
        const s = ps[i]
        let first = true
        for (let j = 0; j < i; j++) if (ps[j] === s) first = false
        if (!first) continue
        const c = counts[s]
        if (c >= 2) {
          const o = s * dims
          for (let q = 0; q < bonusDims.length; q++) out[bonusDims[q]] += twoBonus[o + bonusDims[q]]
          if (c >= 4) for (let q = 0; q < bonusDims.length; q++) out[bonusDims[q]] += fourBonus[o + bonusDims[q]]
        }
      }
      return
    }
    if (this.p.fixedUb) {
      const fu = this.p.fixedUb
      for (let q = 0; q < bonusDims.length; q++) out[bonusDims[q]] += fu[bonusDims[q]]
      return
    }
    const newTwo = this.p.newTwo
    const newFour = this.p.newFour
    const allowFour = this.p.filter.maxPerSet === undefined || this.p.filter.maxPerSet >= 4
    const uniq: number[] = []
    for (let i = 0; i <= depthPlaced; i++) if (!uniq.includes(ps[i])) uniq.push(ps[i])
    const best = new Float64Array(remaining + 1)
    for (let q = 0; q < bonusDims.length; q++) {
      const k = bonusDims[q]
      let exact = 0
      best.fill(0)
      for (const s of uniq) {
        const c = counts[s]
        const t = twoBonus[s * dims + k]
        const f4 = fourBonus[s * dims + k]
        if (c >= 2) exact += t
        if (c >= 4) exact += f4
        let c1 = -1
        let g1 = 0
        let c2 = -1
        let g2 = 0
        if (c < 2) {
          c1 = 2 - c
          g1 = Math.max(0, t)
          if (allowFour) {
            c2 = 4 - c
            g2 = g1 + Math.max(0, f4)
          }
        } else if (c < 4 && allowFour) {
          c2 = 4 - c
          g2 = Math.max(0, f4)
        }
        for (let cap = remaining; cap >= 0; cap--) {
          let v = best[cap]
          if (c1 >= 0 && c1 <= cap && best[cap - c1] + g1 > v) v = best[cap - c1] + g1
          if (c2 >= 0 && c2 <= cap && best[cap - c2] + g2 > v) v = best[cap - c2] + g2
          best[cap] = v
        }
      }
      let extra = 0
      for (let used = 0; used <= remaining; used++) {
        const b = remaining - used
        const fresh = allowFour
          ? b >= 6
            ? Math.max(newTwo[k * 4 + 2], newFour[k] + newTwo[k * 4])
            : b >= 4
              ? Math.max(newTwo[k * 4 + 1], newFour[k])
              : b >= 2
                ? newTwo[k * 4]
                : 0
          : b >= 6
            ? newTwo[k * 4 + 2]
            : b >= 4
              ? newTwo[k * 4 + 1]
              : b >= 2
                ? newTwo[k * 4]
                : 0
        const v = best[used] + fresh
        if (v > extra) extra = v
      }
      out[k] += exact + extra
    }
  }

  private descend(d: number, roots?: ArrayLike<number>) {
    const p = this.p
    const dims = p.dims
    const last = p.slotCount - 1
    const vec = p.vecs[d]
    const sets = p.sets[d]
    const base = this.sums[d]
    const next = this.sums[d + 1]
    const tmp = this.tmp
    const remaining = last - d
    const sfx = p.suffixMax[d + 1]
    const count = roots ? roots.length : p.n[d]
    const memo = this.memo[d]
    const memoStamp = this.memoStamp[d]
    const stamp = ++this.stamp
    const slot = p.order[d]

    for (let it = 0; it < count; it++) {
      const i = roots ? roots[it] : it
      const s = sets[i]
      this.counts[s]++
      this.pathSets[d] = s
      if (!this.setFeasible(remaining, s)) {
        this.counts[s]--
        continue
      }
      const o = i * dims
      for (let k = 0; k < dims; k++) next[k] = base[k] + vec[o + k]
      this.picks[slot] = p.index[d][i]

      if (memoStamp[s] !== stamp) {
        const m = memo.subarray(s * dims, (s + 1) * dims)
        m.fill(0)
        this.bonusInto(m, d, remaining)
        memoStamp[s] = stamp
      }
      const mo = s * dims

      if (remaining === 0) {
        for (let k = 0; k < dims; k++) tmp[k] = next[k] + memo[mo + k]
        this.stats.leaves++
        const v = this.ev.evaluate(tmp)
        if (v > this.threshold) this.heap.offer(v, this.picks)
      } else {
        for (let k = 0; k < dims; k++) tmp[k] = next[k] + sfx[k] + memo[mo + k]
        this.stats.nodes++
        if (this.ev.evaluate(tmp) <= this.threshold) {
          this.stats.pruned++
        } else if (remaining >= this.linearFrom && this.ev.linearBound && this.threshold > -Infinity && this.linearPrune(d, next, tmp)) {
          this.stats.pruned++
        } else {
          this.descend(d + 1)
        }
      }
      this.counts[s]--
      if (++this.tick >= 65536) {
        this.tick = 0
        this.onTick?.(this.stats)
      }
    }
  }
}

export function searchAll(problem: SolverProblem, evaluator: Evaluator, order?: number[], initialThreshold = -Infinity, linearFrom = 2) {
  const dfsOrder = order ?? defaultOrder(problem)
  const heap = new TopK(problem.topK, problem.slots.length)
  const stats: SearchStats = { nodes: 0, leaves: 0, pruned: 0 }
  const variants = setVariants(problem)
    .map((filter) => prepare(problem, dfsOrder, filter))
    .map((p) => ({ p, bound: rootBound(p, evaluator) }))
    .sort((a, b) => b.bound - a.bound)
  for (const { p, bound } of variants) {
    if (bound <= Math.max(heap.threshold, initialThreshold)) continue
    const searcher = new Searcher(p, evaluator, heap)
    searcher.external = initialThreshold
    searcher.linearFrom = linearFrom
    searcher.run()
    stats.nodes += searcher.stats.nodes
    stats.leaves += searcher.stats.leaves
    stats.pruned += searcher.stats.pruned
  }
  return { results: heap.toArray(), stats }
}
