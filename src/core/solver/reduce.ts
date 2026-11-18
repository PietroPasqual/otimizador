import type { BuildResult, Evaluator, SlotCandidates, SolverProblem } from '../types'

function pick(slot: SlotCandidates, dims: number, keep: number[]): SlotCandidates {
  const stats = new Float64Array(keep.length * dims)
  keep.forEach((src, dst) => stats.set(slot.stats.subarray(src * dims, (src + 1) * dims), dst * dims))
  return {
    ids: keep.map((i) => slot.ids[i]),
    sets: Uint8Array.from(keep.map((i) => slot.sets[i])),
    stats,
  }
}

export function pruneDominated(problem: SolverProblem): { problem: SolverProblem; removed: number } {
  const { dims, topK } = problem
  let removed = 0
  const slots = problem.slots.map((slot) => {
    const n = slot.sets.length
    const groups = new Map<number, number[]>()
    for (let i = 0; i < n; i++) {
      const g = groups.get(slot.sets[i])
      if (g) g.push(i)
      else groups.set(slot.sets[i], [i])
    }
    const keep: number[] = []
    for (const group of groups.values()) {
      if (group.length <= topK) {
        keep.push(...group)
        continue
      }
      for (const i of group) {
        let dominators = 0
        const oi = i * dims
        for (const j of group) {
          if (j === i) continue
          const oj = j * dims
          let geq = true
          let strict = false
          for (let k = 0; k < dims; k++) {
            const a = slot.stats[oj + k]
            const b = slot.stats[oi + k]
            if (a < b) {
              geq = false
              break
            }
            if (a > b) strict = true
          }
          if (geq && (strict || j < i)) {
            dominators++
            if (dominators >= topK) break
          }
        }
        if (dominators < topK) keep.push(i)
      }
    }
    keep.sort((a, b) => a - b)
    removed += n - keep.length
    return keep.length === n ? slot : pick(slot, dims, keep)
  })
  return { problem: { ...problem, slots }, removed }
}

export function sortCandidates(problem: SolverProblem, evaluator: Evaluator): SolverProblem {
  const { dims, slots } = problem
  const means = slots.map((slot) => {
    const m = new Float64Array(dims)
    const n = slot.sets.length
    if (!n) return m
    for (let i = 0; i < n; i++) for (let k = 0; k < dims; k++) m[k] += slot.stats[i * dims + k]
    for (let k = 0; k < dims; k++) m[k] /= n
    return m
  })
  const ref = new Float64Array(dims)
  for (const m of means) for (let k = 0; k < dims; k++) ref[k] += m[k]
  const probe = new Float64Array(dims)
  const sorted = slots.map((slot, s) => {
    const n = slot.sets.length
    const scores = new Float64Array(n)
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < dims; k++) probe[k] = ref[k] - means[s][k] + slot.stats[i * dims + k]
      scores[i] = evaluator.evaluate(probe)
    }
    const order = [...Array(n).keys()].sort((a, b) => scores[b] - scores[a])
    return pick(slot, dims, order)
  })
  return { ...problem, slots: sorted }
}

export function filterSets(problem: SolverProblem): SolverProblem {
  const { setFilter, dims } = problem
  if (setFilter.four === null || !setFilter.two.length) return problem
  const allowed = new Set([setFilter.four, ...setFilter.two])
  const slots = problem.slots.map((slot) => {
    const keep: number[] = []
    for (let i = 0; i < slot.sets.length; i++) if (allowed.has(slot.sets[i])) keep.push(i)
    return keep.length === slot.sets.length ? slot : pick(slot, dims, keep)
  })
  return { ...problem, slots }
}

export function countBuilds(problem: SolverProblem): number {
  return problem.slots.reduce((acc, s) => acc * s.sets.length, 1)
}

/** Peças de cada set que a busca rápida guarda além do corte, para não eliminar um set (4p/2p) inteiro só porque suas peças pontuam menos isoladas. */
export const SET_QUOTA = 3

/** Assume cada slot já ordenado (`sortCandidates`): fica com os `perSlot` primeiros e completa até `SET_QUOTA` peças de cada set. */
export function topPerSlot(problem: SolverProblem, perSlot: number): SolverProblem {
  const { dims } = problem
  const slots = problem.slots.map((slot) => {
    const n = slot.sets.length
    if (n <= perSlot) return slot
    const keep = [...Array(perSlot).keys()]
    const count = new Map<number, number>()
    for (const i of keep) count.set(slot.sets[i], (count.get(slot.sets[i]) ?? 0) + 1)
    for (let i = perSlot; i < n; i++) {
      const c = count.get(slot.sets[i]) ?? 0
      if (c < SET_QUOTA) {
        keep.push(i)
        count.set(slot.sets[i], c + 1)
      }
    }
    return pick(slot, dims, keep)
  })
  return { ...problem, slots }
}

/** Converte `picks` de um subproblema reduzido (como `topPerSlot` com `SET_QUOTA`) para os índices correspondentes em `full`. */
export function remapResults(results: BuildResult[], sub: SolverProblem, full: SolverProblem): BuildResult[] {
  const indexBySlot = full.slots.map((slot) => new Map(slot.ids.map((id, idx) => [id, idx])))
  return results.map((r) => ({
    value: r.value,
    picks: r.picks.map((i, s) => indexBySlot[s].get(sub.slots[s].ids[i])!),
  }))
}

