import { compileEvaluator } from '../../games/registry'
import type { BuildResult, SearchProgress, SearchStats, SolverProblem } from '../types'
import { defaultOrder, prepare, setVariants } from './bnb'
import type { FromWorker, ToWorker } from './protocol'
import { mergeResults } from './topk'

export interface RunOptions {
  gameId: string
  config: unknown
  problem: SolverProblem
  workers?: number
  onProgress?: (p: SearchProgress) => void
  signal?: AbortSignal
  /** Builds já conhecidas (mesmos índices de `problem`): servem de piso para a poda e entram no resultado. */
  seed?: BuildResult[]
}

export interface RunOutput {
  results: BuildResult[]
  stats: SearchStats
  elapsedMs: number
  cancelled: boolean
}

interface Task {
  variant: number
  roots: number[]
  bound: number
}

export interface SolverWorker {
  postMessage(message: unknown): void
  terminate(): void
  onmessage: ((event: MessageEvent<FromWorker>) => void) | null
  onerror: ((event: ErrorEvent) => void) | null
}

const createBrowserWorker = (): SolverWorker => new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' })

let workerFactory: () => SolverWorker = createBrowserWorker
const idleWorkers: SolverWorker[] = []

/** Encerra os workers ociosos guardados no pool. */
export function disposeSolverPool() {
  while (idleWorkers.length) idleWorkers.pop()!.terminate()
}

/** Troca a fábrica de workers (para testes) e limpa o pool ocioso. */
export function setSolverWorkerFactory(factory?: () => SolverWorker) {
  disposeSolverPool()
  workerFactory = factory ?? createBrowserWorker
}

export function idleSolverWorkerCount(): number {
  return idleWorkers.length
}

export function defaultWorkerCount(): number {
  const hc = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 4 : 4
  return Math.max(1, Math.min(16, hc - 1))
}

function planTasks(problem: SolverProblem, gameId: string, config: unknown) {
  const order = defaultOrder(problem)
  const evaluator = compileEvaluator(gameId, config)
  const variants = setVariants(problem)
  const tasks: Task[] = []
  variants.forEach((filter, variant) => {
    const p = prepare(problem, order, filter)
    if (p.n.some((x) => x === 0)) return
    const v = new Float64Array(p.dims)
    for (let i = 0; i < p.n[0]; i++) {
      let bound = Infinity
      if (p.fixedUb) {
        for (let k = 0; k < p.dims; k++) v[k] = p.vecs[0][i * p.dims + k] + p.suffixMax[1][k] + p.fixedUb[k]
        bound = evaluator.evaluate(v)
        if (bound === -Infinity) continue
      }
      tasks.push({ variant, roots: [i], bound })
    }
  })
  tasks.sort((a, b) => b.bound - a.bound)
  return { order, variants, tasks }
}

export function runSolver(opts: RunOptions): Promise<RunOutput> {
  const { problem, gameId, config, onProgress, signal } = opts
  const start = performance.now()
  const empty: SearchStats = { nodes: 0, leaves: 0, pruned: 0 }
  if (signal?.aborted) return Promise.resolve({ results: [], stats: empty, elapsedMs: 0, cancelled: true })
  const { order, variants, tasks } = planTasks(problem, gameId, config)
  const seeded = opts.seed?.length ? mergeResults([opts.seed], problem.topK) : []
  if (!tasks.length) return Promise.resolve({ results: seeded, stats: empty, elapsedMs: 0, cancelled: false })
  const workerCount = Math.max(1, Math.min(opts.workers ?? defaultWorkerCount(), tasks.length))

  return new Promise((resolve, reject) => {
    const workers: SolverWorker[] = []
    const snapshots = new Map<SolverWorker, BuildResult[]>()
    const doneStats = { ...empty }
    const liveStats = new Map<SolverWorker, SearchStats>()
    const busy = new Set<SolverWorker>()
    let next = 0
    let done = 0
    let finished = false
    let merged: BuildResult[] = seeded

    const threshold = () => (merged.length >= problem.topK ? merged[merged.length - 1].value : -Infinity)

    const total = (): SearchStats => {
      const t = { ...doneStats }
      for (const s of liveStats.values()) {
        t.nodes += s.nodes
        t.leaves += s.leaves
        t.pruned += s.pruned
      }
      return t
    }

    const report = () =>
      onProgress?.({
        ...total(),
        tasksDone: done,
        tasksTotal: tasks.length,
        elapsedMs: performance.now() - start,
        best: merged[0]?.value ?? 0,
        threshold: threshold(),
      })

    const terminateAll = () => {
      for (const w of workers) {
        w.onmessage = null
        w.onerror = null
        w.terminate()
      }
    }

    const releaseAll = () => {
      const cap = Math.min(16, Math.max(defaultWorkerCount(), workerCount))
      for (const w of workers) {
        w.onmessage = null
        w.onerror = null
        if (idleWorkers.length < cap) idleWorkers.push(w)
        else w.terminate()
      }
    }

    const finish = (cancelled: boolean) => {
      if (finished) return
      finished = true
      signal?.removeEventListener('abort', onAbort)
      if (cancelled) terminateAll()
      else releaseAll()
      report()
      resolve({ results: merged, stats: total(), elapsedMs: performance.now() - start, cancelled })
    }

    const dispatch = (w: SolverWorker) => {
      while (next < tasks.length) {
        const taskId = next++
        const task = tasks[taskId]
        const thr = threshold()
        if (task.bound <= thr) {
          done++
          continue
        }
        busy.add(w)
        const msg: ToWorker = { type: 'task', taskId, variant: task.variant, roots: task.roots, threshold: thr }
        w.postMessage(msg)
        return
      }
      busy.delete(w)
      if (!busy.size) finish(false)
    }

    const onAbort = () => finish(true)
    signal?.addEventListener('abort', onAbort, { once: true })

    for (let i = 0; i < workerCount; i++) {
      const w = idleWorkers.pop() ?? workerFactory()
      workers.push(w)
      w.onmessage = (event: MessageEvent<FromWorker>) => {
        if (finished) return
        const msg = event.data
        if (msg.type === 'ready') {
          dispatch(w)
        } else if (msg.type === 'progress') {
          liveStats.set(w, msg.stats)
          report()
        } else if (msg.type === 'result') {
          liveStats.delete(w)
          doneStats.nodes += msg.stats.nodes
          doneStats.leaves += msg.stats.leaves
          doneStats.pruned += msg.stats.pruned
          snapshots.set(w, msg.results)
          merged = mergeResults(seeded.length ? [seeded, ...snapshots.values()] : [...snapshots.values()], problem.topK)
          done++
          report()
          dispatch(w)
        } else if (msg.type === 'error') {
          finished = true
          signal?.removeEventListener('abort', onAbort)
          terminateAll()
          reject(new Error(msg.message))
        }
      }
      w.onerror = (e) => {
        if (finished) return
        finished = true
        signal?.removeEventListener('abort', onAbort)
        terminateAll()
        reject(new Error(e.message || 'Falha no worker'))
      }
      const init: ToWorker = { type: 'init', gameId, config, problem, order, variants }
      w.postMessage(init)
    }
  })
}
