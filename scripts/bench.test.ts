import { it } from 'vitest'
import { defaultOrder, searchAll } from '../src/core/solver/bnb'
import { countBuilds, pruneDominated, sortCandidates, topPerSlot } from '../src/core/solver/reduce'
import { compileZzz } from '../src/games/zzz/calc'
import { prepareZzz, type ZzzOptimizeInput } from '../src/games/zzz/problem'
import { sampleDiscs } from '../src/games/zzz/sample'
import { defaultSetControls } from '../src/games/zzz/sets'

const discs = sampleDiscs(Number(process.env.DISCS ?? 1200), 7)

function input(over: Partial<ZzzOptimizeInput>): ZzzOptimizeInput {
  return {
    agentKey: 'Ellen',
    wengineKey: 'DeepSeaVisitor',
    discs,
    rows: [{ id: 'r', label: 'Golpe', kind: 'standard', damageType: 'basic', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 }],
    critMode: 'avg',
    enemy: { def: 953, res: 0, stunned: false, stunMultiplier: 150 },
    buffs: {},
    setControls: defaultSetControls(),
    teamProvidedSets: [],
    filters: {
      setFour: null,
      setTwo: [],
      mains: { '4': ['crit_', 'crit_dmg_'], '5': ['ice_dmg_', 'atk_', 'pen_'], '6': ['atk_'] },
      minLevel: 15,
      onlyS: true,
      reserved: [],
      allowEquippedByOthers: true,
      includeNoFour: false,
      constraints: [],
    },
    topK: 20,
    ...over,
  }
}

const scenarios: [string, ZzzOptimizeInput][] = [
  ['Ellen, qualquer set', input({})],
  ['Ellen, 4p Woodpecker', input({ filters: { ...input({}).filters, setFour: 'WoodpeckerElectro' } })],
  [
    'Miyabi anomalia, qualquer set',
    input({
      agentKey: 'Miyabi',
      wengineKey: null,
      rows: [{ id: 'a', label: 'Estilhaço', kind: 'anomaly', damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: 500, count: 1 }],
      filters: { ...input({}).filters, mains: { '4': ['anomProf', 'atk_'], '5': ['ice_dmg_', 'atk_', 'pen_'], '6': ['anomMas_', 'atk_'] } },
    }),
  ],
]

it('benchmark', () => {
  const only = process.env.SCEN ? process.env.SCEN.split(',').map(Number) : null
  for (const [idx, [name, inp]] of scenarios.entries()) {
    if (only && !only.includes(idx)) continue
    const t0 = performance.now()
    const prep = prepareZzz(inp)
    const ev = compileZzz(prep.config)
    const sorted = sortCandidates(prep.problem, ev)
    const { problem, removed } = pruneDominated(sorted)
    const t1 = performance.now()
    const asc = defaultOrder(problem)
    const order = process.env.ORDER === 'desc' ? [...asc].reverse() : asc
    const full = { ...problem, includeNoFour: process.env.NOFOUR === '1' }
    let seed = -Infinity
    let tSeed = 0
    if (process.env.SEED) {
      const ts = performance.now()
      const quick = searchAll(topPerSlot(full, Number(process.env.SEED)), ev, order)
      seed = quick.results.length >= full.topK ? quick.results[quick.results.length - 1].value : -Infinity
      tSeed = performance.now() - ts
    }
    const { results, stats } = searchAll(full, ev, order, seed, Number(process.env.LINFROM ?? 2))
    const t2 = performance.now()
    if (process.env.SEED) console.log(`  semente: ${tSeed.toFixed(0)} ms, limiar ${seed.toFixed(0)}`)
    console.log(
      `${name}: por slot ${prep.counts.perSlot.join('/')}, dims ${prep.problem.dims}, combinações ${countBuilds(prep.problem).toExponential(2)}, ` +
        `dominados ${removed}, folhas ${stats.leaves.toExponential(2)}, nós ${stats.nodes.toExponential(2)}, ` +
        `preparo ${(t1 - t0).toFixed(0)} ms, busca ${(t2 - t1).toFixed(0)} ms, melhor ${results[0]?.value.toFixed(0)}`,
    )
  }
}, 600000)
