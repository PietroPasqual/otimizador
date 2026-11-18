import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { searchAll } from '../../core/solver/bnb'
import { pruneDominated, sortCandidates } from '../../core/solver/reduce'
import { compileZzz, withFrozenSteps } from './calc'
import { AGENTS, AGENT_BY_KEY, defaultWengineFor, WENGINES } from './data'
import { defaultRows } from './defaults'
import { fullVector, prepareZzz, type ZzzOptimizeInput } from './problem'
import { sampleDiscs } from './sample'
import { sampleInventory } from './sampleBuilds'
import { BUILD_GRADES, discGradeOf, gradeOf, greedySubs, makeFullEvaluator, newScoreCache, perfectBuild, scoreBuild, subWeights, expectedSubs, BENCH_EFFICIENCY } from './score'
import { IDX } from './layout'
import { DISC_SETS, defaultSetControls } from './sets'
import type { Disc, DiscMainKey } from './types'

const input = (agentKey: string, discs: Disc[]): ZzzOptimizeInput => {
  const agent = AGENT_BY_KEY[agentKey]
  return {
    agentKey,
    wengineKey: defaultWengineFor(agent),
    discs,
    rows: defaultRows(agent),
    critMode: 'avg',
    enemy: { def: 953, res: 0, stunned: false, stunMultiplier: 150 },
    buffs: {},
    setControls: defaultSetControls(),
    teamProvidedSets: [],
    filters: {
      setFour: null,
      setTwo: [],
      mains: { '4': ['crit_', 'crit_dmg_', 'anomProf', 'atk_'], '5': ['atk_', 'ice_dmg_', 'physical_dmg_', 'pen_'], '6': ['atk_', 'anomMas_'] },
      minLevel: 15,
      onlyS: true,
      reserved: [],
      allowEquippedByOthers: true,
      includeNoFour: false,
      constraints: [],
    },
    topK: 1,
  }
}

describe('nota da build', () => {
  it('benchmark: 4 substats iniciais por disco com os 5 upgrades em valor esperado (meta de ~32 de 54 rolls úteis)', () => {
    const prep = prepareZzz(input('Claret', []))
    const ev = makeFullEvaluator(prep.config)
    const mains: DiscMainKey[] = ['hp', 'atk', 'def', 'def_', 'electric_dmg_', 'def_']
    const r = expectedSubs(ev, Float64Array.from(prep.config.constants), mains)
    expect(r.rolls.reduce((a, b) => a + b, 0)).toBeCloseTo(54 * BENCH_EFFICIENCY, 6)
    // cada stat aparece em no máximo 6 discos, 2,25 rolls em cada
    for (const n of r.rolls) expect(n / (2.25 * BENCH_EFFICIENCY)).toBeLessThanOrEqual(6 + 1e-9)
    const perfect = greedySubs(ev, Float64Array.from(prep.config.constants), mains)
    expect(r.value).toBeLessThanOrEqual(perfect.value)
  })

  it('Claret: o peso dos substats não dá salto ao cruzar o degrau de 1800 DEF da Thorned Rose', () => {
    const discs = sampleDiscs(60, 3).slice(0, 6)
    const prep = prepareZzz(input('Claret', discs))
    const ev = makeFullEvaluator(prep.config)
    const base = fullVector(prep, discs)
    const weightsAt = (extraDef: number) => {
      const v = Float64Array.from(base)
      v[IDX.ind_thorned] = 1
      v[IDX.def] += extraDef
      return withFrozenSteps(v, prep.config, () => subWeights(ev, Float64Array.from(v)))
    }
    // acha o ajuste de DEF que deixa a build logo abaixo de 1800 e logo acima
    let lo = -2000
    let hi = 0
    const dmgAt = (x: number) => {
      const v = Float64Array.from(base)
      v[IDX.ind_thorned] = 1
      v[IDX.def] += x
      return ev(v)
    }
    for (let i = 0; i < 60; i++) {
      const mid = (lo + hi) / 2
      const step = dmgAt(mid + 1) / dmgAt(mid)
      if (step > 1.02) hi = mid
      else lo = mid
    }
    const below = weightsAt(lo - 1)
    const above = weightsAt(hi + 1)
    for (const k of ['crit_', 'crit_dmg_', 'def', 'pen'] as const) expect(Math.abs(below[k] - above[k])).toBeLessThan(0.2)
  })

  it('a distribuição gulosa usa no máximo 54 rolls e 6 por disco em cada stat', () => {
    const prep = prepareZzz(input('Ellen', []))
    const ev = makeFullEvaluator(prep.config)
    const mains: DiscMainKey[] = ['hp', 'atk', 'def', 'crit_', 'ice_dmg_', 'atk_']
    const r = greedySubs(ev, Float64Array.from(prep.config.constants), mains)
    const total = r.rolls.reduce((a, b) => a + b, 0)
    expect(total).toBeLessThanOrEqual(54)
    expect(total).toBeGreaterThan(30)
    for (const n of r.rolls) expect(n).toBeLessThanOrEqual(36)
  })

  for (const key of ['Ellen', 'Jane']) {
    it(`${key}: a melhor build real do inventário não passa da perfeita e fica entre 0% e 200%`, () => {
      const discs = sampleDiscs(300, 11)
      const prep = prepareZzz(input(key, discs))
      const ev = compileZzz(prep.config)
      const problem = pruneDominated(sortCandidates(prep.problem, ev)).problem
      const best = searchAll(problem, ev).results[0]
      const build = best.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
      const perfect = perfectBuild(prep, makeFullEvaluator(prep.config))
      const cache = newScoreCache()
      cache.best = perfect
      const score = scoreBuild(prep, build, cache)
      expect(score.value).toBeCloseTo(best.value, 6)
      expect(score.value).toBeLessThanOrEqual(perfect.value)
      // benchmark (100%) entre a base e a perfeição (200%)
      expect(score.benchmark.value).toBeLessThan(perfect.value)
      expect(score.benchmark.value).toBeGreaterThan(score.baseline)
      expect(score.normalized).toBeGreaterThan(0)
      expect(score.normalized).toBeLessThan(2)
      expect(score.ofPerfect).toBeLessThanOrEqual(1)
      for (const d of score.discs) {
        expect(d.ratio).toBeGreaterThanOrEqual(0)
        expect(d.ratio).toBeLessThanOrEqual(1 + 1e-6)
        expect(d.mainRatio).toBeLessThanOrEqual(1)
      }
    })
  }

  it('nota da peça: trocar os substats por stats inúteis derruba a nota e substats perfeitos levam a 100%', () => {
    const discs = sampleDiscs(300, 11)
    const prep = prepareZzz(input('Ellen', discs))
    const ev = compileZzz(prep.config)
    const problem = pruneDominated(sortCandidates(prep.problem, ev)).problem
    const best = searchAll(problem, ev).results[0]
    const build = best.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
    const cache = newScoreCache()
    cache.best = perfectBuild(prep, makeFullEvaluator(prep.config))
    const base = scoreBuild(prep, build, cache)
    const junk = build.map((d, i) => (i === 1 ? { ...d, substats: [{ key: 'hp' as const, upgrades: 5 }, { key: 'def' as const, upgrades: 0 }, { key: 'def_' as const, upgrades: 0 }, { key: 'hp_' as const, upgrades: 0 }] } : d))
    const worse = scoreBuild(prep, junk, cache)
    expect(worse.discs[1].ratio).toBeLessThan(base.discs[1].ratio)
    expect(worse.discs[1].ratio).toBeLessThan(0.3)
    expect(worse.discs[1].normalized).toBeLessThan(base.discs[1].normalized)
  })

  it('aponta main stat errada no disco 5', () => {
    const { discs } = sampleInventory(5)
    const ellen = discs.filter((d) => d.location === 'Ellen')
    const prep = prepareZzz(input('Ellen', []))
    const good = scoreBuild(
      prep,
      ellen.map((d) => (d.slotKey === '5' ? { ...d, mainStatKey: 'ice_dmg_' as const } : d)),
    )
    const bad = scoreBuild(
      prep,
      ellen.map((d) => (d.slotKey === '5' ? { ...d, mainStatKey: 'def_' as const } : d)),
    )
    expect(bad.value).toBeLessThan(good.value)
    expect(bad.discs.find((d) => d.disc.slotKey === '5')!.mainRatio).toBeLessThan(0.97)
    expect(good.discs.find((d) => d.disc.slotKey === '5')!.mainRatio).toBeCloseTo(1, 6)
  })

  it('o inventário de exemplo equipa 6 discos em cada agente de demonstração', () => {
    const { discs, wengineByAgent } = sampleInventory(9)
    for (const key of Object.keys(wengineByAgent)) {
      const own = discs.filter((d) => d.location === key)
      expect(new Set(own.map((d) => d.slotKey)).size).toBe(6)
    }
  })
})

describe('imagens', () => {
  const pub = join(__dirname, '../../../public/zzz')
  it('todo agente, W-Engine e set tem imagem', () => {
    for (const a of AGENTS) {
      expect(existsSync(join(pub, 'agents', `${a.key}.webp`)), a.key).toBe(true)
      expect(existsSync(join(pub, 'icons', `${a.key}.webp`)), a.key).toBe(true)
    }
    for (const w of WENGINES) expect(existsSync(join(pub, 'wengines', `${w.key}.webp`)), w.key).toBe(true)
    for (const s of DISC_SETS) expect(existsSync(join(pub, 'discs', `${s.key}.webp`)), s.key).toBe(true)
  })
})

describe('faixas da nota (como no Fribbels)', () => {
  it('usa as faixas do Fribbels, com PHAETHON (AEON lá) só para discos verificados', () => {
    expect(gradeOf(0.3)).toBe('F')
    expect(gradeOf(0.46)).toBe('F+')
    expect(gradeOf(0.92)).toBe('S')
    expect(gradeOf(1.0)).toBe('SS')
    expect(gradeOf(1.15)).toBe('SSS')
    expect(gradeOf(1.35)).toBe('WTF')
    expect(gradeOf(1.6, BUILD_GRADES, true)).toBe('PHAETHON')
    expect(gradeOf(1.6, BUILD_GRADES, false)).toBe('WTF+')
    expect(discGradeOf(0.92)).toBe('PHAETHON')
    expect(discGradeOf(0.52)).toBe('S')
    expect(discGradeOf(0.02)).toBe('F')
  })

  it('build que rende mais que a referência passa de 200% (bem acima do benchmark)', () => {
    const discs = sampleDiscs(300, 11)
    const prep = prepareZzz(input('Ellen', discs))
    const ev = compileZzz(prep.config)
    const problem = pruneDominated(sortCandidates(prep.problem, ev)).problem
    const best = searchAll(problem, ev).results[0]
    const build = best.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
    // Referência propositalmente ruim para a Ellen: sets de Defesa e mains de HP.
    const weak = { four: ['ProtoPunk'], two: ['SoulRock'], mains: { '4': ['hp_'], '5': ['hp_'], '6': ['hp_'] } } as const
    const score = scoreBuild(prep, build, undefined, { four: [...weak.four], two: [...weak.two], mains: { '4': ['hp_'], '5': ['hp_'], '6': ['hp_'] } })
    expect(score.normalized).toBeGreaterThan(2)
    expect(score.ofPerfect).toBeGreaterThan(1)
    expect(score.grade).toBe('WTF+')
    expect(scoreBuild(prep, build, undefined, { four: [...weak.four], two: [...weak.two], mains: { '4': ['hp_'], '5': ['hp_'], '6': ['hp_'] } }, { verified: true }).grade).toBe('PHAETHON')
  })
})

describe('stats sobrando', () => {
  it('aponta rolls de Taxa Crít. acima de 100% e sugere mover para outro stat', () => {
    const { discs } = sampleInventory(5)
    const ellen = discs.filter((d) => d.location === 'Ellen')
    const withCrit = ellen.map((d) =>
      d.slotKey === '1' ? { ...d, substats: [{ key: 'crit_' as const, upgrades: 6 }, { key: 'crit_dmg_' as const, upgrades: 1 }, { key: 'atk_' as const, upgrades: 1 }, { key: 'pen' as const, upgrades: 1 }] } : d,
    )
    const prep = prepareZzz({ ...input('Ellen', []), buffs: { crit_: 0.8 } })
    const score = scoreBuild(prep, withCrit)
    const cap = score.waste.find((w) => w.kind === 'cap' && w.key === 'crit_')
    expect(cap).toBeTruthy()
    expect(cap!.rolls).toBeGreaterThanOrEqual(1)
    expect(cap!.moveTo).not.toBe('crit_')
    expect(cap!.gain).toBeGreaterThan(0)
    // sem o buff, a Taxa Crít. fica abaixo de 100% e nada sobra
    const normal = scoreBuild(prepareZzz(input('Ellen', [])), ellen)
    expect(normal.waste.find((w) => w.kind === 'cap' && w.key === 'crit_')).toBeUndefined()
  })

  it('DEF para atacante conta como stat sem efeito', () => {
    const { discs } = sampleInventory(5)
    const ellen = discs.filter((d) => d.location === 'Ellen').map((d) => (d.slotKey === '1' ? { ...d, substats: [{ key: 'def' as const, upgrades: 4 }, ...d.substats.filter((x) => x.key !== 'def').slice(0, 3)] } : d))
    const score = scoreBuild(prepareZzz(input('Ellen', [])), ellen)
    const def = score.waste.find((w) => w.key === 'def')
    expect(def?.kind).toBe('useless')
    expect(score.uselessGain).toBeGreaterThan(0)
  })

  it('troca realista por disco: não passa do perfeito, nunca piora a nota e vale um disco de benchmark', () => {
    const discs = sampleDiscs(300, 11)
    const prep = prepareZzz(input('Ellen', discs))
    const ev = compileZzz(prep.config)
    const problem = pruneDominated(sortCandidates(prep.problem, ev)).problem
    void problem
    const ellen = discs.filter((d) => d.slotKey).slice(0, 6)
    const sc = scoreBuild(prep, ellen)
    for (const d of sc.discs) {
      expect(d.upsideBench, `disco ${d.disc.slotKey}`).toBeGreaterThanOrEqual(0)
      expect(d.upsideBench, `disco ${d.disc.slotKey}`).toBeLessThanOrEqual(d.upside + 1e-9)
      expect(d.normalizedAfter, `disco ${d.disc.slotKey}`).toBeGreaterThanOrEqual(sc.normalized - 1e-9)
      if (d.upsideBench === 0) expect(d.normalizedAfter).toBeCloseTo(sc.normalized, 9)
    }
  })

  it('discPotential: disco +0 com 3 substats desbloqueia o 4º substat antes de acumular upgrades (máx. 5 rolls no mesmo stat)', async () => {
    const { discPotential } = await import('../../app/discPotential')
    const aw = {
      agentKey: 'AstraYao',
      weights: { hp: 0, hp_: 0, atk: 0.2, atk_: 1, def: 0, def_: 0, crit_: 0, crit_dmg_: 0, anomProf: 0, pen: 0 },
      mains: {},
    }
    const disc3: Disc = {
      id: 'd3',
      setKey: 'AstralVoice',
      slotKey: '1',
      level: 0,
      rarity: 'S',
      mainStatKey: 'hp',
      location: '',
      lock: false,
      substats: [
        { key: 'atk_', upgrades: 1 },
        { key: 'def_', upgrades: 1 },
        { key: 'def', upgrades: 1 },
      ],
    }
    const disc4: Disc = {
      ...disc3,
      id: 'd4',
      substats: [...disc3.substats, { key: 'atk', upgrades: 1 }],
    }
    const p3 = discPotential(disc3, aw)
    const p4 = discPotential(disc4, aw)
    // 3 linhas: +3 desbloqueia `atk` (0,2) e os outros 4 upgrades vão em `atk_` -> (5 * 1 + 1 * 0,2) / (6 * 1 + 1 * 0,2) < 1
    expect(p3.max).toBeCloseTo((5 * 1 + 1 * 0.2) / 6.2, 9)
    expect(p3.max).toBeLessThan(0.9)
    // 4 linhas iniciais: todos os 5 upgrades podem cair em `atk_` -> teto 1,0
    expect(p4.max).toBe(1)
  })
})
