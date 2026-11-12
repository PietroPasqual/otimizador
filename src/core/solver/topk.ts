import type { BuildResult } from '../types'

export class TopK {
  readonly capacity: number
  readonly width: number
  size = 0
  private values: Float64Array
  private picks: Int32Array

  constructor(capacity: number, width: number) {
    this.capacity = Math.max(1, capacity)
    this.width = width
    this.values = new Float64Array(this.capacity)
    this.picks = new Int32Array(this.capacity * width)
  }

  get full(): boolean {
    return this.size >= this.capacity
  }

  get threshold(): number {
    return this.full ? this.values[0] : -Infinity
  }

  get best(): number {
    let best = -Infinity
    for (let i = 0; i < this.size; i++) if (this.values[i] > best) best = this.values[i]
    return best
  }

  offer(value: number, picks: ArrayLike<number>): boolean {
    if (this.full) {
      if (value <= this.values[0]) return false
      this.write(0, value, picks)
      this.siftDown(0)
      return true
    }
    const i = this.size++
    this.write(i, value, picks)
    this.siftUp(i)
    return true
  }

  toArray(): BuildResult[] {
    const out: BuildResult[] = []
    for (let i = 0; i < this.size; i++) {
      out.push({ value: this.values[i], picks: Array.from(this.picks.subarray(i * this.width, (i + 1) * this.width)) })
    }
    return out.sort((a, b) => b.value - a.value)
  }

  private write(i: number, value: number, picks: ArrayLike<number>) {
    this.values[i] = value
    const o = i * this.width
    for (let k = 0; k < this.width; k++) this.picks[o + k] = picks[k]
  }

  private swap(a: number, b: number) {
    const v = this.values[a]
    this.values[a] = this.values[b]
    this.values[b] = v
    const oa = a * this.width
    const ob = b * this.width
    for (let k = 0; k < this.width; k++) {
      const t = this.picks[oa + k]
      this.picks[oa + k] = this.picks[ob + k]
      this.picks[ob + k] = t
    }
  }

  private siftUp(i: number) {
    while (i > 0) {
      const p = (i - 1) >> 1
      if (this.values[p] <= this.values[i]) break
      this.swap(p, i)
      i = p
    }
  }

  private siftDown(i: number) {
    for (;;) {
      const l = 2 * i + 1
      const r = l + 1
      let m = i
      if (l < this.size && this.values[l] < this.values[m]) m = l
      if (r < this.size && this.values[r] < this.values[m]) m = r
      if (m === i) break
      this.swap(i, m)
      i = m
    }
  }
}

export function mergeResults(lists: BuildResult[][], capacity: number): BuildResult[] {
  const all = lists.flat().sort((a, b) => b.value - a.value)
  const seen = new Set<string>()
  const out: BuildResult[] = []
  for (const r of all) {
    const key = r.picks.join(',')
    if (seen.has(key)) continue
    seen.add(key)
    out.push(r)
    if (out.length >= capacity) break
  }
  return out
}
