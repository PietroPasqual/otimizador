import { describe, expect, it } from 'vitest'
import { buildInput, teamContext } from '../../app/optimize'
import { stateFor } from '../../app/evaluate'
import { useStore } from '../../state/store'
import { conversionStates } from './calc'
import { recommendedFor } from './kit'
import { prepareZzz } from './problem'
import { greedySubs, makeFullEvaluator, PERFECT_RULES, perfectBuild } from './score'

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

  for (const key of ['Koleda', 'Pulchra']) {
    it(`${key}: olhar à frente acha uma build perfeita bem melhor que a escolha 1 a 1`, () => {
      const prep = prepFor(key)
      const ev = makeFullEvaluator(prep.config)
      const rec = recommendedFor(key)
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
