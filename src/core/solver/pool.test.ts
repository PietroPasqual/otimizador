import { afterEach, describe, expect, it } from 'vitest'
import { compileEvaluator } from '../../games/registry'
import { AGENT_BY_KEY, defaultWengineFor } from '../../games/zzz/data'
import { defaultRows } from '../../games/zzz/defaults'
import { prepareZzz } from '../../games/zzz/problem'
import { sampleDiscs } from '../../games/zzz/sample'
import { defaultSetControls } from '../../games/zzz/sets'
import type { Evaluator, SearchStats, SetFilter, SolverProblem } from '../types'
import { prepare, type Prepared, searchAll, Searcher } from './bnb'
import { disposeSolverPool, idleSolverWorkerCount, runSolver, setSolverWorkerFactory, type SolverWorker } from './pool'
import type { FromWorker, ToWorker } from './protocol'
import { TopK } from './topk'

function makeTestPrep(seed = 11) {
  const agent = AGENT_BY_KEY.Ellen
  return prepareZzz({
    agentKey: agent.key,
    wengineKey: defaultWengineFor(agent),
    discs: sampleDiscs(90, seed),
    rows: defaultRows(agent),
    critMode: 'avg',
    enemy: { def: 953, res: 0, stunned: true, stunMultiplier: 150 },
    buffs: {},
    setControls: defaultSetControls(),
    teamProvidedSets: [],
    filters: {
      setFour: null,
      setTwo: [],
      mains: { '4': [], '5': [], '6': [] },
      minLevel: 0,
      onlyS: false,
      reserved: [],
      allowEquippedByOthers: true,
      includeNoFour: false,
      constraints: [],
    },
    topK: 5,
  })
}

function createFakeWorkerFactory(delayMs = 0) {
  let created = 0
  let terminated = 0
  const factory = (): SolverWorker => {
    created++
    let alive = true
    let state: {
      problem: SolverProblem
      order: number[]
      variants: SetFilter[]
      evaluator: Evaluator
      heap: TopK
      prepared: Map<number, Prepared>
    } | null = null

    const w: SolverWorker = {
      onmessage: null,
      onerror: null,
      terminate() {
        if (alive) {
          alive = false
          terminated++
        }
      },
      postMessage(raw: unknown) {
        const msg = raw as ToWorker
        const reply = (out: FromWorker) => {
          if (!alive) return
          w.onmessage?.({ data: out } as MessageEvent<FromWorker>)
        }
        const schedule = (fn: () => void) => {
          if (delayMs > 0) setTimeout(() => alive && fn(), delayMs)
          else queueMicrotask(() => alive && fn())
        }
        schedule(() => {
          if (msg.type === 'init') {
            state = {
              problem: msg.problem,
              order: msg.order,
              variants: msg.variants,
              evaluator: compileEvaluator(msg.gameId, msg.config),
              heap: new TopK(msg.problem.topK, msg.problem.slots.length),
              prepared: new Map(),
            }
            reply({ type: 'ready' })
          } else if (msg.type === 'task' && state) {
            let p = state.prepared.get(msg.variant)
            if (!p) {
              p = prepare(state.problem, state.order, state.variants[msg.variant])
              state.prepared.set(msg.variant, p)
            }
            const searcher = new Searcher(p, state.evaluator, state.heap)
            searcher.external = msg.threshold
            searcher.run(msg.roots)
            const stats: SearchStats = { ...searcher.stats }
            reply({ type: 'result', taskId: msg.taskId, results: state.heap.toArray(), stats })
          }
        })
      },
    }
    return w
  }
  return { factory, counts: () => ({ created, terminated }) }
}

afterEach(() => {
  setSolverWorkerFactory(undefined)
})

describe('pool persistente de workers do solver', () => {
  it('reutiliza os workers ociosos entre buscas seguidas e bate com searchAll', async () => {
    const { factory, counts } = createFakeWorkerFactory()
    setSolverWorkerFactory(factory)

    const prep1 = makeTestPrep(11)
    const ev1 = compileEvaluator('zzz', prep1.config)
    const exact1 = searchAll(prep1.problem, ev1).results

    const out1 = await runSolver({ gameId: 'zzz', config: prep1.config, problem: prep1.problem, workers: 2 })
    expect(out1.cancelled).toBe(false)
    expect(out1.results.map((r) => r.value)).toEqual(exact1.map((r) => r.value))
    expect(counts()).toEqual({ created: 2, terminated: 0 })
    expect(idleSolverWorkerCount()).toBe(2)

    const prep2 = makeTestPrep(29)
    const ev2 = compileEvaluator('zzz', prep2.config)
    const exact2 = searchAll(prep2.problem, ev2).results

    const out2 = await runSolver({ gameId: 'zzz', config: prep2.config, problem: prep2.problem, workers: 2 })
    expect(out2.cancelled).toBe(false)
    expect(out2.results.map((r) => r.value)).toEqual(exact2.map((r) => r.value))
    // nenhum worker novo criado na segunda busca
    expect(counts()).toEqual({ created: 2, terminated: 0 })
    expect(idleSolverWorkerCount()).toBe(2)

    disposeSolverPool()
    expect(idleSolverWorkerCount()).toBe(0)
    expect(counts()).toEqual({ created: 2, terminated: 2 })
  })

  it('encerra os workers em uso ao cancelar via AbortSignal e cria novos na próxima busca', async () => {
    const { factory, counts } = createFakeWorkerFactory(15)
    setSolverWorkerFactory(factory)

    const prep = makeTestPrep(11)
    const ctrl = new AbortController()
    const promise = runSolver({ gameId: 'zzz', config: prep.config, problem: prep.problem, workers: 2, signal: ctrl.signal })
    setTimeout(() => ctrl.abort(), 3)
    const out = await promise

    expect(out.cancelled).toBe(true)
    expect(idleSolverWorkerCount()).toBe(0)
    expect(counts()).toEqual({ created: 2, terminated: 2 })

    // próxima busca cria workers limpos
    const { factory: fastFactory, counts: fastCounts } = createFakeWorkerFactory(0)
    setSolverWorkerFactory(fastFactory)
    const next = await runSolver({ gameId: 'zzz', config: prep.config, problem: prep.problem, workers: 2 })
    expect(next.cancelled).toBe(false)
    expect(next.results.length).toBeGreaterThan(0)
    expect(fastCounts()).toEqual({ created: 2, terminated: 0 })
  })

  it('preserva builds de seed no resultado mesmo quando todas as tarefas são podadas pelo piso', async () => {
    const { factory } = createFakeWorkerFactory()
    setSolverWorkerFactory(factory)

    const prep = makeTestPrep(11)
    const ev = compileEvaluator('zzz', prep.config)
    const exact = searchAll(prep.problem, ev).results

    const out = await runSolver({ gameId: 'zzz', config: prep.config, problem: prep.problem, workers: 2, seed: exact })
    expect(out.results.length).toBe(exact.length)
    expect(out.results.map((r) => r.value)).toEqual(exact.map((r) => r.value))
  })
})
