import { describe, expect, it } from 'vitest'
import { searchAll } from '../../core/solver/bnb'
import { pruneDominated, sortCandidates } from '../../core/solver/reduce'
import { compileZzz, describeFull, F, type ResolvedRow, type ZzzEvalConfig } from './calc'
import { AGENT_BY_KEY, defaultWengineFor, WENGINE_BY_KEY } from './data'
import { mainStatValue } from './discs'
import { IDX, type StatKey } from './layout'
import { agentBase, describeDiscs, prepareZzz, type ZzzOptimizeInput } from './problem'
import { defaultRows } from './defaults'
import { applyRowLines, presetRows, resolveKit } from './kit'
import { MAX_PROGRESS } from './level'
import { sampleDiscs } from './sample'
import { defaultSetControls } from './sets'
import type { Disc } from './types'

const anbyConfig = (critMode: 'avg' | 'crit', stunned: boolean) => {
  const agent = AGENT_BY_KEY.Anby
  const { base, constants } = agentBase(agent, WENGINE_BY_KEY.VortexRevolver)
  const add: Partial<Record<StatKey, number>> = {
    atk: 25,
    c_atk: 100,
    c_atk_: 0.08,
    crit_: 0.7,
    crit_dmg_: 1.04,
    dmg_electric: 0.4,
    pen_: 0.05,
    pen: 90,
    resIgn_: 0.02,
    anomProf: 338,
    resRed_: 0.15,
    dmgInc_: 0.1 - 0.15,
  }
  for (const [k, v] of Object.entries(add)) constants[IDX[k as StatKey]] += v
  const rows: ResolvedRow[] = [
    { id: 'a', label: 'padrão', kind: 'standard', damageType: 'other', attribute: 'electric', scaling: 'atk', multiplier: 150, count: 1 },
    { id: 'b', label: 'anomalia', kind: 'anomaly', damageType: 'other', attribute: 'electric', scaling: 'atk', multiplier: 125, count: 1 },
  ]
  const config: ZzzEvalConfig = {
    active: [],
    constants: Array.from(constants),
    base,
    rupture: false,
    rows,
    critMode,
    enemy: { def: 635, res: 0.1, stunned, stunMultiplier: 150 },
    constraints: [],
  }
  return { config, constants }
}

describe('fórmulas do ZZZ (paridade com os testes do Zenless Optimizer)', () => {
  it('stats base do agente e do W-Engine no nível 60', () => {
    expect(AGENT_BY_KEY.Anby.base.atk).toBeCloseTo(583.957, 3)
    expect(AGENT_BY_KEY.Anby.base.hp).toBeCloseTo(7500.7134, 3)
    expect(WENGINE_BY_KEY.SteamOven.baseValue).toBeCloseTo(594.8, 3)
    expect(WENGINE_BY_KEY.SteamOven.secondValue).toBeCloseTo(0.5, 6)
  })

  it.each([
    ['avg', false, 4464.062, 14880.20606],
    ['crit', false, 5261.586, 14880.20606],
    ['avg', true, 6696.093, 22320.30908],
    ['crit', true, 7892.378, 22320.30908],
  ] as const)('dano padrão e de anomalia (%s, atordoado: %s)', (critMode, stunned, standard, anomaly) => {
    const { config, constants } = anbyConfig(critMode, stunned)
    const detail = describeFull(config, Float64Array.from(constants))
    expect(detail.finals[F.atk]).toBeCloseTo(1597.696912, 4)
    expect(detail.rows[0].total).toBeCloseTo(standard, 2)
    expect(detail.rows[1].total).toBeCloseTo(anomaly, 2)
  })

  it('valor de main stat de disco por nível', () => {
    expect(mainStatValue('S', 'atk_', 15)).toBeCloseTo(0.3, 9)
    expect(mainStatValue('S', 'atk_', 0)).toBeCloseTo(0.075, 9)
    expect(mainStatValue('S', 'atk', 15)).toBeCloseTo(316, 9)
  })
})

function baseInput(discs: Disc[], overrides: Partial<ZzzOptimizeInput> = {}): ZzzOptimizeInput {
  return {
    agentKey: 'Ellen',
    wengineKey: 'DeepSeaVisitor',
    discs,
    rows: [{ id: 'r1', label: 'Golpe', kind: 'standard', damageType: 'basic', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 }],
    critMode: 'avg',
    enemy: { def: 953, res: 0, stunned: false, stunMultiplier: 150 },
    buffs: {},
    setControls: defaultSetControls(),
    teamProvidedSets: [],
    filters: { setFour: null, setTwo: [], mains: {}, minLevel: 0, onlyS: false, reserved: [], allowEquippedByOthers: true, includeNoFour: true, constraints: [] },
    topK: 5,
    ...overrides,
  }
}

function bruteBest(input: ZzzOptimizeInput): number[] {
  const prep = prepareZzz(input)
  const bySlot = ['1', '2', '3', '4', '5', '6'].map((s) => input.discs.filter((d) => d.slotKey === s))
  const values: number[] = []
  const rec = (i: number, chosen: Disc[]) => {
    if (i === 6) {
      const det = describeDiscs(prep, chosen)
      const counts = new Map<string, number>()
      chosen.forEach((d) => counts.set(d.setKey, (counts.get(d.setKey) ?? 0) + 1))
      const f = input.filters
      if (f.setFour && (counts.get(f.setFour) ?? 0) < 4) return
      if (f.setTwo.length && !f.setTwo.some((k) => k !== f.setFour && (counts.get(k) ?? 0) >= 2)) return
      if (det.feasible) values.push(det.total)
      return
    }
    for (const d of bySlot[i]) rec(i + 1, [...chosen, d])
  }
  rec(0, [])
  return values.sort((a, b) => b - a).slice(0, input.topK)
}

describe('otimização ponta a ponta', () => {
  const discs = sampleDiscs(42, 3)

  it('o solver acha o mesmo top-5 que a força bruta', () => {
    const input = baseInput(discs)
    const prep = prepareZzz(input)
    const ev = compileZzz(prep.config)
    const { results } = searchAll(pruneDominated(sortCandidates(prep.problem, ev)).problem, ev)
    const brute = bruteBest(input)
    expect(results.map((r) => r.value)).toEqual(brute.map((v) => expect.closeTo(v, 6)))
  })

  it('respeita filtro 4p + 2p e restrição mínima', () => {
    const input = baseInput(discs, {
      filters: {
        setFour: 'WoodpeckerElectro',
        setTwo: ['HormonePunk', 'BranchBladeSong'],
        mains: {},
        minLevel: 0,
        onlyS: false,
        reserved: [],
        allowEquippedByOthers: true,
        includeNoFour: true,
        constraints: [{ stat: 'crit_', min: 0.5 }],
      },
    })
    const prep = prepareZzz(input)
    const ev = compileZzz(prep.config)
    const { results } = searchAll(prep.problem, ev)
    expect(results.map((r) => r.value)).toEqual(bruteBest(input).map((v) => expect.closeTo(v, 6)))
  })

  it('anomalia e Sheer são consistentes com a descrição detalhada', () => {
    for (const [agentKey, kind] of [['Miyabi', 'anomaly'], ['Yixuan', 'sheer']] as const) {
      const input = baseInput(discs, {
        agentKey,
        wengineKey: null,
        rows: [{ id: 'x', label: 'x', kind, damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 2 }],
      })
      const prep = prepareZzz(input)
      const ev = compileZzz(prep.config)
      const { results } = searchAll(prep.problem, ev)
      const best = results[0]
      const chosen = best.picks.map((i, s) => prep.discById.get(prep.problem.slots[s].ids[i])!)
      expect(describeDiscs(prep, chosen).total).toBeCloseTo(best.value, 6)
      expect(results.map((r) => r.value)).toEqual(bruteBest(input).map((v) => expect.closeTo(v, 6)))
    }
  })
})

describe('busca com preset de kit', () => {
  it('Jane e Phoenix (conversões de Proficiência e Maestria): busca exata = força bruta', () => {
    const discs = sampleDiscs(60, 21)
    for (const agentKey of ['Jane', 'Phoenix', 'Velina'] as const) {
      const kit = resolveKit(agentKey, null, MAX_PROGRESS, {})
      const input = baseInput(discs, { agentKey, wengineKey: null, rows: defaultRows(AGENT_BY_KEY[agentKey]), buffs: kit.buffs, conversions: kit.conversions })
      const prep = prepareZzz(input)
      const ev = compileZzz(prep.config)
      const { results } = searchAll(pruneDominated(sortCandidates(prep.problem, ev)).problem, ev)
      expect(results.map((r) => r.value)).toEqual(bruteBest(input).map((v) => expect.closeTo(v, 6)))
    }
  })
})

describe('limite superior log-linear', () => {
  const discs = sampleDiscs(120, 9)
  const cases: [string, Partial<ZzzOptimizeInput>][] = [
    ['direto ATK', {}],
    [
      'direto com stun e buffs',
      { enemy: { def: 953, res: -0.2, stunned: true, stunMultiplier: 150 }, buffs: { c_atk: 1200, dmg_: 0.4, c_crit_dmg_: 0.25, defRed_: 0.4, c_pen_: 0.2, stunBonus_: 0.35 } },
    ],
    ['sempre crítico', { critMode: 'crit' }],
    ['anomalia', { agentKey: 'Miyabi', wengineKey: null, rows: [{ id: 'a', label: 'a', kind: 'anomaly', damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: 500, count: 1 }] }],
    ['sheer', { agentKey: 'Yixuan', wengineKey: null, rows: [{ id: 's', label: 's', kind: 'sheer', damageType: 'exSpecial', attribute: 'agent', scaling: 'atk', multiplier: 400, count: 1 }] }],
    [
      'combo misto',
      {
        rows: [
          { id: 'x', label: 'x', kind: 'standard', damageType: 'basic', attribute: 'agent', scaling: 'atk', multiplier: 300, count: 2 },
          { id: 'y', label: 'y', kind: 'anomaly', damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: 500, count: 1 },
          { id: 'z', label: 'z', kind: 'standard', damageType: 'ult', attribute: 'agent', scaling: 'hp', multiplier: 100, count: 1 },
        ],
      },
    ],
    [
      'Abloom que escala com Proficiência e com Maestria (atordoado)',
      {
        rows: [
          { id: 'a', label: 'a', kind: 'anomaly', damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: 62.5, count: 4, scaleStat: 'anomProf', scalePer: 0.00615, critDmg: 0.4 },
          { id: 'b', label: 'b', kind: 'anomaly', damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: 62.5, count: 2, scaleStat: 'anomMas', scalePer: 0.0275, stunScale: 0.5 },
          { id: 'c', label: 'c', kind: 'standard', damageType: 'basic', attribute: 'agent', scaling: 'atk', multiplier: 300, count: 2 },
        ],
        enemy: { def: 953, res: 0, stunned: true, stunMultiplier: 150 },
      },
    ],
    // Presets de kit: conversões dependentes de stat (Jane, Phoenix, Velina, Remielle) e crítico de anomalia.
    ...(['Jane', 'Phoenix', 'Velina', 'Remielle', 'Miyabi', 'YeShunguang', 'Ellen', 'ZhuYuan', 'Yixuan', 'StarlightBilly', 'Norma', 'Harumasa', 'Vivian', 'Aria', 'Grace', 'Burnice'] as const).map(
      (agentKey): [string, Partial<ZzzOptimizeInput>] => {
        const kit = resolveKit(agentKey, defaultWengineFor(AGENT_BY_KEY[agentKey]), { ...MAX_PROGRESS, mindscape: 1 }, {})
        return [
          `kit ${agentKey}`,
          {
            agentKey,
            wengineKey: null,
            // combo do M6 (inclui os Abloom e os golpes extras)
            rows: applyRowLines(
              presetRows(agentKey, { ...MAX_PROGRESS, mindscape: 6 })?.map((r, i) => ({ ...r, id: `p${i}` })) ?? defaultRows(AGENT_BY_KEY[agentKey]),
              kit.rowLines,
            ),
            buffs: kit.buffs,
            conversions: kit.conversions,
          },
        ]
      },
    ),
  ]
  for (const [name, over] of cases) {
    it(`nunca fica abaixo do dano real (${name})`, () => {
      const prep = prepareZzz(baseInput(discs, over))
      const ev = compileZzz(prep.config)
      const dims = prep.problem.dims
      let s = 12345
      const rand = () => {
        s = (s * 1103515245 + 12345) % 2147483648
        return s / 2147483648
      }
      const all = prep.problem.slots.flatMap((sl) => [...Array(sl.ids.length).keys()].map((i) => sl.stats.subarray(i * dims, (i + 1) * dims)))
      const A = new Float64Array(16 * dims)
      const B = new Float64Array(16)
      let checked = 0
      for (let trial = 0; trial < 400; trial++) {
        const lo = new Float64Array(dims)
        const hi = new Float64Array(dims)
        for (let k = 0; k < 6; k++) {
          const v = all[Math.floor(rand() * all.length)]
          const w = all[Math.floor(rand() * all.length)]
          for (let j = 0; j < dims; j++) {
            lo[j] += Math.min(v[j], w[j])
            hi[j] += Math.max(v[j], w[j]) + rand() * 0.05 * Math.abs(v[j] + w[j])
          }
        }
        const terms = ev.linearBound!(lo, hi, A, B)
        if (!terms) continue
        for (let p = 0; p < 20; p++) {
          const x = new Float64Array(dims)
          for (let j = 0; j < dims; j++) x[j] = lo[j] + rand() * (hi[j] - lo[j])
          if (p === 0) x.set(hi)
          if (p === 1) x.set(lo)
          const real = ev.evaluate(x)
          if (real === -Infinity) continue
          let ub = 0
          for (let t = 0; t < terms; t++) {
            let acc = B[t]
            for (let j = 0; j < dims; j++) acc += A[t * dims + j] * x[j]
            ub += Math.exp(acc)
          }
          expect(ub).toBeGreaterThanOrEqual(real * (1 - 1e-9))
          checked++
        }
      }
      expect(checked).toBeGreaterThan(1000)
    })
  }
})
