import { compileEvaluator } from '../../games/registry'
import type { Evaluator, SearchStats, SetFilter, SolverProblem } from '../types'
import { prepare, type Prepared, Searcher } from './bnb'
import type { FromWorker, ToWorker } from './protocol'
import { TopK } from './topk'

interface State {
  problem: SolverProblem
  order: number[]
  variants: SetFilter[]
  evaluator: Evaluator
  heap: TopK
  prepared: Map<number, Prepared>
}

let state: State | null = null

const post = (msg: FromWorker) => (self as unknown as Worker).postMessage(msg)

function searcherFor(s: State, variant: number): Searcher {
  let p = s.prepared.get(variant)
  if (!p) {
    p = prepare(s.problem, s.order, s.variants[variant])
    s.prepared.set(variant, p)
  }
  return new Searcher(p, s.evaluator, s.heap)
}

self.onmessage = (event: MessageEvent<ToWorker>) => {
  const msg = event.data
  try {
    if (msg.type === 'init') {
      state = {
        problem: msg.problem,
        order: msg.order,
        variants: msg.variants,
        evaluator: compileEvaluator(msg.gameId, msg.config),
        heap: new TopK(msg.problem.topK, msg.problem.slots.length),
        prepared: new Map(),
      }
      post({ type: 'ready' })
      return
    }
    if (msg.type === 'task' && state) {
      const searcher = searcherFor(state, msg.variant)
      const before: SearchStats = { nodes: 0, leaves: 0, pruned: 0 }
      searcher.external = msg.threshold
      const taskId = msg.taskId
      let last = Date.now()
      searcher.onTick = (stats) => {
        const now = Date.now()
        if (now - last < 150) return
        last = now
        post({ type: 'progress', taskId, stats: diff(stats, before) })
      }
      searcher.run(msg.roots)
      post({ type: 'result', taskId, results: state.heap.toArray(), stats: diff(searcher.stats, before) })
    }
  } catch (err) {
    post({ type: 'error', message: err instanceof Error ? err.message : String(err) })
  }
}

function diff(a: SearchStats, b: SearchStats): SearchStats {
  return { nodes: a.nodes - b.nodes, leaves: a.leaves - b.leaves, pruned: a.pruned - b.pruned }
}
