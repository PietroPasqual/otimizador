import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { searchAll } from '../../core/solver/bnb'
import { pruneDominated, sortCandidates } from '../../core/solver/reduce'
import { compileZzz } from './calc'
import { AGENTS, AGENT_BY_KEY, defaultWengineFor, WENGINES } from './data'
import { defaultRows } from './defaults'
import { prepareZzz, type ZzzOptimizeInput } from './problem'
import { sampleDiscs } from './sample'
import { sampleInventory } from './sampleBuilds'
import { discGradeOf, gradeOf, greedySubs, makeFullEvaluator, perfectBuild, scoreBuild } from './score'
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
    it(`${key}: a melhor build real do inventário não passa da perfeita e fica entre 0 e 1`, () => {
      const discs = sampleDiscs(300, 11)
      const prep = prepareZzz(input(key, discs))
      const ev = compileZzz(prep.config)
      const problem = pruneDominated(sortCandidates(prep.problem, ev)).problem
      const best = searchAll(problem, ev).results[0]
      const build = best.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
      const perfect = perfectBuild(prep, makeFullEvaluator(prep.config))
      const score = scoreBuild(prep, build, perfect)
      expect(score.value).toBeCloseTo(best.value, 6)
      expect(score.value).toBeLessThanOrEqual(perfect.value)
      expect(score.normalized).toBeGreaterThan(0)
      expect(score.normalized).toBeLessThan(1)
      expect(score.ofPerfect).toBeLessThanOrEqual(1)
      for (const d of score.discs) {
        expect(d.ratio).toBeGreaterThanOrEqual(0)
        expect(d.ratio).toBeLessThanOrEqual(1)
        expect(d.mainRatio).toBeLessThanOrEqual(1)
      }
    })
  }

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
  it('tem notas com + e faixas acima da referência', () => {
    expect(gradeOf(0.1)).toBe('D')
    expect(gradeOf(0.2)).toBe('D+')
    expect(gradeOf(0.57)).toBe('S')
    expect(gradeOf(0.62)).toBe('S+')
    expect(gradeOf(0.8)).toBe('SSS')
    expect(gradeOf(0.9)).toBe('SSS+')
    expect(gradeOf(1.02)).toBe('WTF')
    expect(gradeOf(1.3)).toBe('WTF+')
    expect(discGradeOf(0.97)).toBe('SSS+')
    expect(discGradeOf(0.5)).toBe('B+')
  })

  it('build que rende mais que a referência passa de 100% e ganha WTF', () => {
    const discs = sampleDiscs(300, 11)
    const prep = prepareZzz(input('Ellen', discs))
    const ev = compileZzz(prep.config)
    const problem = pruneDominated(sortCandidates(prep.problem, ev)).problem
    const best = searchAll(problem, ev).results[0]
    const build = best.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!)
    // Referência propositalmente ruim para a Ellen: sets de Defesa e mains de HP.
    const weak = { four: ['ProtoPunk'], two: ['SoulRock'], mains: { '4': ['hp_'], '5': ['hp_'], '6': ['hp_'] } } as const
    const score = scoreBuild(prep, build, undefined, { four: [...weak.four], two: [...weak.two], mains: { '4': ['hp_'], '5': ['hp_'], '6': ['hp_'] } })
    expect(score.normalized).toBeGreaterThan(1)
    expect(score.ofPerfect).toBeGreaterThan(1)
    expect(['WTF', 'WTF+']).toContain(score.grade)
  })
})
