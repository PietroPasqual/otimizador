import { describe, expect, it } from 'vitest'
import { CHARACTERS } from './characters'
import {
  analyzeSilverPalaceTeam,
  REACTOR_POWER_CAP,
  reactorPowerCost,
  suggestReactorSplit,
} from './teamAnalyzer'

describe('analisador de time e Reator de Silver Palace', () => {
  it('calcula corretamente o custo progressivo de Poder do Reator (0, 1, 3, 7)', () => {
    expect(reactorPowerCost(0)).toBe(0)
    expect(reactorPowerCost(1)).toBe(1)
    expect(reactorPowerCost(2)).toBe(3)
    expect(reactorPowerCost(3)).toBe(7)
    expect(REACTOR_POWER_CAP).toBe(14)
  })

  it('detecta foco mono-atributo, buffers de kit base e orçamento de 14 pontos', () => {
    const res = analyzeSilverPalaceTeam(['bentham', 'argos', 'gratia', 'firtho'], [3, 3, 0, 0])
    expect(res.alignmentKind).toBe('mono')
    expect(res.dominantAttribute).toBe('Glacies')
    expect(res.baseBuffers.map((b) => b.char.slug)).toEqual(expect.arrayContaining(['argos', 'gratia', 'firtho']))
    expect(res.reactorTotal).toBe(14)
    expect(res.reactorRemaining).toBe(0)
    expect(res.reactorOver).toBe(false)
    expect(res.synergies.length).toBeGreaterThan(0)
  })

  it('sinaliza estouro do limite de 14 pontos de Reator', () => {
    const res = analyzeSilverPalaceTeam(['bentham', 'gratia', 'lorin', 'firtho'], [3, 3, 1, 0])
    expect(res.reactorTotal).toBe(15)
    expect(res.reactorRemaining).toBe(-1)
    expect(res.reactorOver).toBe(true)
  })

  it('suggestReactorSplit distribui dentro do teto de 14 pontos priorizando DPS e buffers', () => {
    const slots = ['bentham', 'gratia', 'lorin', 'firtho']
    const split = suggestReactorSplit(slots)
    const analysis = analyzeSilverPalaceTeam(slots, split)
    expect(analysis.reactorTotal).toBeLessThanOrEqual(REACTOR_POWER_CAP)
    expect(analysis.reactorOver).toBe(false)
    expect(split[0]).toBe(3) // DPS principal recebe 3 Catalisadores (7 pts)
  })

  it('detecta conflitos cadastrados em avoid entre membros do quarteto', () => {
    const charWithAvoid = CHARACTERS.find((c) => c.avoid && c.avoid.length > 0)
    expect(charWithAvoid).toBeDefined()
    const avoidTarget = charWithAvoid!.avoid![0].slug
    const res = analyzeSilverPalaceTeam([charWithAvoid!.slug, avoidTarget, null, null], [0, 0, 0, 0])
    expect(res.conflicts.some((c) => c.from.slug === charWithAvoid!.slug && c.to.slug === avoidTarget)).toBe(true)
  })
})
