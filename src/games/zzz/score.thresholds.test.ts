import { describe, expect, it } from 'vitest'
import { buildInput, teamContext } from '../../app/optimize'
import { stateFor } from '../../app/evaluate'
import { useStore } from '../../state/store'
import { conversionStates } from './calc'
import recommendedOld from './data/recommended.json'
import { prepareZzz } from './problem'
import { type AllowedSets, greedySubs, makeFullEvaluator, PERFECT_RULES, perfectBuild } from './score'

const prepFor = (key: string) => {
  const s = stateFor(useStore.getState(), key)
  return prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
}

describe('efeitos de kit que dependem de um valor mínimo', () => {
  it('JuFufu: +5% de Dano Crít. a cada 100 de ATK acima de 2800, cheio em 3400 (não em 2806)', () => {
    const prep = prepFor('JuFufu')
    const [c] = prep.config.conversions!
    expect(c.source).toBe('final.atk')
    const st = conversionStates(prep.config, Float64Array.from(prep.config.constants))[0]
    expect(st.saturation).toBeCloseTo(3400, 0)
    expect(c.a + c.b * 3000).toBeCloseTo(0.2 + 0.1, 6) // 200 acima de 2800 = +10% além do base de 20%
    expect(c.a + c.b * 2800).toBeCloseTo(0.2, 6)
  })

  it('Zhao: 1,4% de Taxa Crít. a cada 1000 de HP inicial e +1% de dano do time a cada 400 de HP acima de 15000', () => {
    const cs = prepFor('Zhao').config.conversions!
    const crit = cs.find((c) => c.source === 'initial.hp' && c.target === 'crit_')!
    expect(crit.b).toBeCloseTo(0.014 / 1000, 9)
    const dmg = cs.find((c) => c.source === 'initial.hp' && c.target === 'dmg_')!
    expect(dmg.b).toBeCloseTo(0.01 / 400, 9)
    expect(dmg.hi).toBeCloseTo(0.4, 6)
  })

  it('condições numéricas têm o limite real (Piper 30 de Power, Billy 32, Manato 50, Seed 60), não 1', async () => {
    const kits = (await import('./data/kits.json')).default as { agents: Record<string, { conds: Record<string, { max?: number }> }> }
    expect(kits.agents.Piper.conds.power.max).toBe(30)
    expect(kits.agents.Billy.conds.distance.max).toBe(32)
    expect(kits.agents.Manato.conds.hpTallied.max).toBe(50)
    expect(kits.agents.Seed.conds.energy_consumed.max).toBe(60)
  })

  for (const key of ['Koleda', 'Pulchra']) {
    it(`${key}: olhar à frente acha uma build perfeita bem melhor que a escolha 1 a 1`, () => {
      const prep = prepFor(key)
      const ev = makeFullEvaluator(prep.config)
      // lista antiga de sets e mains: o caso em que a escolha 1 a 1 jogava quase tudo em ATK%
      const rec = (recommendedOld as unknown as Record<string, AllowedSets>)[key]
      const ahead = perfectBuild(prep, ev, rec)
      PERFECT_RULES.lookahead = false
      try {
        const plain = perfectBuild(prep, ev, rec)
        expect(ahead.value).toBeGreaterThan(plain.value * 1.03)
      } finally {
        PERFECT_RULES.lookahead = true
      }
    })
  }

  it('o olhar à frente nunca é pior que a escolha 1 a 1', () => {
    for (const key of ['Ellen', 'Jane', 'Claret', 'JuFufu']) {
      const prep = prepFor(key)
      const ev = makeFullEvaluator(prep.config)
      const mains = ['hp', 'atk', 'def', 'atk_', 'atk_', 'atk_'] as const
      const start = Float64Array.from(prep.config.constants)
      const plain = greedySubs(ev, start, [...mains], { ...PERFECT_RULES, lookahead: false })
      const ahead = greedySubs(ev, start, [...mains], PERFECT_RULES)
      expect(ahead.value).toBeGreaterThanOrEqual(plain.value)
    }
  })
})
