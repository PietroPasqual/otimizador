import { describe, expect, it } from 'vitest'
import { AGENTS } from './data'
import { chainUltData } from './exVariants'
import { defaultRows } from './defaults'
import { energyModel } from './energy'
import { dazePerImpact } from './stun'

const rowsOf = (k: string) => defaultRows(AGENTS.find((a) => a.key === k)!)
const energy = (k: string) => energyModel({ agentKey: k, rows: rowsOf(k), seconds: 30, team: [], wengineKey: null, refine: 1 })!

describe('EX pagos e EX de custo 0 sob condição', () => {
  it('Dialyn: o Paper! paga 25 e o Get Lost! (1.099,7% / Daze 504,8%) custa 0 com 1,5 por ciclo (1 + 1 por Ultimate)', () => {
    const rows = rowsOf('Dialyn')
    const free = rows.find((r) => r.label.includes('Get Lost'))!
    expect(free).toMatchObject({ damageType: 'exSpecial', multiplier: 1099.7, daze: 5.048, count: 1.5, noEnergy: true })
    const m = energy('Dialyn')
    expect(m.exCost).toBe(25)
    expect(m.exCasts).toBeCloseTo(1.5, 9) // só os pagos
  })

  it('Nangong Yu: 1 dos casts do EX por ciclo sai grátis depois do Stun de um aliado', () => {
    const ex = rowsOf('NangongYu').find((r) => r.damageType === 'exSpecial')!
    expect(ex.freeCount).toBe(1)
    const m = energy('NangongYu')
    expect(m.exCasts).toBeCloseTo(ex.count - 1, 9)
    expect(m.need).toBeCloseTo((ex.count - 1) * 40, 9)
  })

  it('Promeia: o Merciless Judgment do combo é o EX de custo 0 (3,5 por ciclo, Daze 183,2%); o pago é o Glacial Death (40, 159,6%)', () => {
    const rows = rowsOf('Promeia')
    const free = rows.find((r) => r.label.includes('Merciless'))!
    expect(free).toMatchObject({ noEnergy: true, count: 3.5, daze: 1.832 })
    expect(rows.find((r) => r.label.includes('Glacial Death'))).toMatchObject({ multiplier: 159.6, count: 1.5 })
    expect(energy('Promeia').need).toBeCloseTo(1.5 * 40, 9)
  })

  it('Velina: Eye of the Storm (433,4%, Daze 275,8%, custo 0) entra ao lado do EX pago (45)', () => {
    const rows = rowsOf('Velina')
    expect(rows.find((r) => r.label.includes('Eye of the Storm'))).toMatchObject({ multiplier: 433.4, daze: 2.758, noEnergy: true })
    expect(energy('Velina').exCost).toBe(45)
  })

  it('Phoenix: a linha somada vira Dazzling Flare + Falling Sun (40 cada) + Blazing Slash (custo 0); o Sear não é cast da rotação', () => {
    const rows = rowsOf('Phoenix')
    expect(rows.some((r) => r.label.includes('Dazzling Flare + Falling Sun'))).toBe(false)
    const flare = rows.find((r) => r.label.includes('Dazzling Flare'))!
    const sun = rows.find((r) => r.label.includes('Falling Sun'))!
    const slash = rows.find((r) => r.label.includes('Blazing Slash'))!
    expect([flare.multiplier, sun.multiplier, slash.multiplier]).toEqual([915.2, 1246.7, 761.1])
    expect(slash.noEnergy).toBe(true)
    expect(flare.noEnergy).toBeUndefined()
    // as três somam o EX combinado do ZO (2.923%)
    expect(flare.multiplier + sun.multiplier + slash.multiplier).toBeCloseTo(2923, 0)
    expect(energy('Phoenix').need).toBeCloseTo(2 * 40, 9)
    // o Sear (50% do ATK, conta como EX) não é escalado pela rotação
    const sear = rows.find((r) => r.label.startsWith('Sear'))!
    expect(sear.count).toBe(3)
  })

  it('o Daze próprio dos EX variantes entra com o Impacto do dono, sem duplicar o do perfil', () => {
    const rows = rowsOf('Velina')
    const own = 1.5 * 2.758
    expect(dazePerImpact('Velina', rows)).toBeCloseTo(dazePerImpact('Velina', rows.filter((r) => !r.label.includes('Eye of the Storm'))) + own, 9)
  })

  it('Cadeia e Ultimate: dano e Daze guardados e iguais aos multiplicadores do combo (o Daze não soma na barra)', () => {
    for (const [k, chain, ult] of [['Dialyn', 1241, 3245], ['NangongYu', 1597, 4204], ['Promeia', 1662, 3077], ['Velina', 1601, 4377], ['Phoenix', 1766, 3628], ['Banyue', 1122, 3198]] as const) {
      const c = chainUltData(k)!
      expect(Math.round(c.chain[0]), k).toBe(chain)
      expect(Math.round(c.ult[0]), k).toBe(ult)
      const rows = rowsOf(k)
      expect(Math.round(rows.find((r) => r.damageType === 'chain')!.multiplier), k).toBe(chain)
      expect(Math.round(rows.find((r) => r.damageType === 'ult')!.multiplier), k).toBe(ult)
    }
  })
})
