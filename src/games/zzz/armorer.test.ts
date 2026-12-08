import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { stateFor } from '../../app/evaluate'
import { teamValueByCarry } from '../../app/teamValue'
import { buildInput, teamContext } from '../../app/optimize'
import { useStore } from '../../state/store'
import { compileRow, F, FINAL_COUNT, LACERATION_BASE, rowDamage, sharpCrit } from './calc'
import { IDX } from './layout'
import { guiaFor, recommendedFor } from './kit'
import { prepareZzz } from './problem'
import { sampleDiscs } from './sample'
import { benchmarkReference, makeFullEvaluator } from './score'
import type { EnemyConfig } from './types'

const blank = () => ({ v: new Float64Array(Object.keys(IDX).length), f: new Float64Array(FINAL_COUNT) })
const enemy: EnemyConfig = { def: 953, res: 0, stunned: false, stunMultiplier: 150 }
const sharpRow = (over = {}) => compileRow({ id: 'x', label: 'x', kind: 'standard', damageType: 'basic', attribute: 'electric', scaling: 'def', multiplier: 100, count: 1, sharp: true, ...over })

describe('Armorer: Dano Afiado e Laceração', () => {
  it('crítico: 1ª checagem até 100% de Taxa, 2ª de 100% a 200% (multiplicando), teto em 200%', () => {
    const L = LACERATION_BASE
    expect(L).toBe(1.5)
    expect(sharpCrit(0, L, true)).toBe(1)
    expect(sharpCrit(0.5, L, true)).toBeCloseTo(1 + 0.5 * L, 12)
    expect(sharpCrit(1, L, true)).toBeCloseTo(1 + L, 12)
    expect(sharpCrit(1.5, L, true)).toBeCloseTo((1 + L) * (1 + 0.5 * L), 12)
    expect(sharpCrit(2, L, true)).toBeCloseTo((1 + L) ** 2, 12)
    expect(sharpCrit(3, L, true)).toBeCloseTo((1 + L) ** 2, 12) // 200% é o teto
    // golpe crítico: uma vez até 100%, duas acima
    expect(sharpCrit(0.4, L, false)).toBeCloseTo(1 + L, 12)
    expect(sharpCrit(1.2, L, false)).toBeCloseTo((1 + L) ** 2, 12)
  })

  it('o dano do golpe afiado não usa Dano Crítico, escala com DEF e cresce com Taxa Crít. e Laceração', () => {
    const { v, f } = blank()
    f[F.def] = 3000
    f[F.crit_] = 1.2
    const row = sharpRow()
    const d0 = rowDamage(v, f, row, enemy, 'avg')
    f[F.crit_dmg_] = 2.5 // não muda nada
    expect(rowDamage(v, f, row, enemy, 'avg')).toBeCloseTo(d0, 9)
    f[F.crit_] = 1.8
    expect(rowDamage(v, f, row, enemy, 'avg')).toBeGreaterThan(d0)
    f[F.crit_] = 1.2
    v[IDX.laceration_dmg_] = 0.25
    expect(rowDamage(v, f, row, enemy, 'avg')).toBeGreaterThan(d0)
    // ATK é inútil: a escala é DEF
    f[F.atk] = 1e6
    const dAtk = rowDamage(v, f, row, enemy, 'avg')
    f[F.atk] = 0
    expect(rowDamage(v, f, row, enemy, 'avg')).toBeCloseTo(dAtk, 9)
    // um golpe comum (não afiado) com a mesma Taxa Crít. acima de 100% fica limitado em 100%
    const plain = compileRow({ id: 'y', label: 'y', kind: 'standard', damageType: 'basic', attribute: 'electric', scaling: 'def', multiplier: 100, count: 1 })
    const w = blank()
    w.f[F.def] = 3000
    w.f[F.crit_] = 1.2
    w.f[F.crit_dmg_] = 1
    const a = rowDamage(w.v, w.f, plain, enemy, 'avg')
    w.f[F.crit_] = 1.8
    expect(rowDamage(w.v, w.f, plain, enemy, 'avg')).toBeCloseTo(a, 9)
  })

  const prepOf = (key: string) => {
    const sc = benchmarkScenario(stateFor(useStore.getState(), key), key)
    return prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
  }

  it('Claret: todos os golpes são afiados; o benchmark bate com o guia (Thorned Rose, Taxa Crít., PEN Ratio, DEF%) e a Laceração do time entra', () => {
    const prep = prepOf('Claret')
    expect(prep.config.rows.every((r) => r.sharp)).toBe(true)
    const { ideal, full } = benchmarkReference(prep, recommendedFor('Claret'))
    expect(ideal.sets.four).toBe('ThornedRose')
    expect(ideal.mains).toEqual({ '4': 'crit_', '5': 'pen_', '6': 'def_' })
    // adicional da própria Claret (+25%) e core da Roxy (até +20%) somam: acima de 25%
    expect(full[IDX.laceration_dmg_]).toBeGreaterThan(0.25)
    // quem não é Armorer nunca usa o Dano Afiado
    expect(prepOf('Ellen').config.rows.some((r) => r.sharp)).toBe(false)
  })

  it('Claret: a Taxa Crít. passa de 100% (até 200%) e o excesso vira dano; Dano Crít. só vale pela conversão do núcleo em Taxa', () => {
    const prep = prepOf('Claret')
    const ev = makeFullEvaluator(prep.config)
    const { full } = benchmarkReference(prep, recommendedFor('Claret'))
    const v0 = ev(full)
    const more = Float64Array.from(full)
    more[IDX.crit_] += 0.1
    expect(ev(more)).toBeGreaterThan(v0)
  })

  it('o valor no time conta a Claret como atacante (Roxy com o time do guia)', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Roxy' }))
    const list = teamValueByCarry({ ...useStore.getState(), discs }, 'Roxy', discs, guiaFor('Roxy')!.teams)
    const claret = list.find((v) => v.carryKey === 'Claret')
    expect(claret).toBeTruthy()
    // a Laceração do core da Roxy (até +20% por Taxa Crít.) e o DEF Shred do time somam ao dano da Claret
    expect(claret!.gainBench).toBeGreaterThan(0)
  })

  it('sharp_dmg_ multiplica o Dano Afiado e não afeta golpes comuns', () => {
    const { v, f } = blank()
    f[F.def] = 3000
    f[F.crit_] = 1.0
    const row = sharpRow()
    const d0 = rowDamage(v, f, row, enemy, 'avg')
    v[IDX.sharp_dmg_] = 0.25
    expect(rowDamage(v, f, row, enemy, 'avg')).toBeCloseTo(d0 * 1.25, 9)
    const plain = compileRow({ id: 'y', label: 'y', kind: 'standard', damageType: 'basic', attribute: 'fire', scaling: 'def', multiplier: 100, count: 1 })
    const w = blank()
    w.f[F.def] = 3000
    const p0 = rowDamage(w.v, w.f, plain, enemy, 'avg')
    w.v[IDX.sharp_dmg_] = 0.5
    expect(rowDamage(w.v, w.f, plain, enemy, 'avg')).toBeCloseTo(p0, 9)
  })

  it('3.4 Sunbringer + Monument of the Star + Robin: todos os golpes são afiados, benchmark usa MonumentOfTheStar e Robin gera valor no time', () => {
    const prep = prepOf('Sunbringer')
    expect(prep.config.rows.every((r) => r.sharp)).toBe(true)
    const { ideal, full } = benchmarkReference(prep, recommendedFor('Sunbringer'))
    expect(ideal.sets.four).toBe('MonumentOfTheStar')
    expect(ideal.mains['4']).toBe('crit_')
    expect(ideal.mains['6']).toBe('def_')
    // Monument of the Star 4p (+20% Ignorar DEF) + Eternal Day (+20% Ignorar DEF) = 40%+ defIgn_
    expect(full[IDX.defIgn_]).toBeGreaterThanOrEqual(0.4)
    // Dragonfire Mirage aplica sharp_dmg_ (+10% R1)
    expect(full[IDX.sharp_dmg_]).toBeGreaterThanOrEqual(0.1)

    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Robin' }))
    const list = teamValueByCarry({ ...useStore.getState(), discs }, 'Robin', discs, guiaFor('Robin')!.teams)
    const sb = list.find((v) => v.carryKey === 'Sunbringer')
    expect(sb).toBeTruthy()
    expect(sb!.gainBench).toBeGreaterThan(0)
  })

  it('avaliação melhorada de Sunbringer e Robin: metas com peso 1 para DEF/HP, conversão de Dano Crít. na meta da Sunbringer e HP% com peso 1 na Robin', async () => {
    const { evaluateAgent } = await import('../../app/evaluate')
    const { scoreTargets } = await import('./prydwenScore')
    const { demoBuild } = await import('./sampleBuilds')

    // Sunbringer: DEF tem peso 1 e Taxa Crít. conta +0,35 × Dano Crít. inicial na meta de 128%
    const sbTargets = scoreTargets('Sunbringer', { atk: 1200, hp: 9000, def: 2600, crit_: 0.9, crit_dmg_: 1.1, pen_: 0, pen: 0, anomProf: 80, anomMas: 80, impact: 93, enerRegen: 0 })!
    const defItem = sbTargets.items.find((i) => i.target.stat === 'def')!
    const critItem = sbTargets.items.find((i) => i.target.stat === 'crit_')!
    expect(defItem.weight).toBe(1)
    expect(critItem.current).toBeCloseTo(0.9 + 0.35 * 1.1, 6)
    expect(critItem.met).toBe(true)

    // Robin: HP (26.000) tem peso 1, não penaliza acima de 28.600 e HP% tem peso 1 na avaliação de peças
    const robTargets = scoreTargets('Robin', { atk: 1900, hp: 30000, def: 1200, crit_: 0.3, crit_dmg_: 0.5, pen_: 0, pen: 0, anomProf: 96, anomMas: 93, impact: 93, enerRegen: 1.2 })!
    const hpItem = robTargets.items.find((i) => i.target.stat === 'hp')!
    expect(hpItem.weight).toBe(1)
    expect(hpItem.over).toBe(false)
    expect(hpItem.progress).toBe(1)

    const base = useStore.getState()
    const robDiscs = demoBuild('Robin', 0.7, 11).map((d) => ({ ...d, location: 'Robin' }))
    const evRob = evaluateAgent({ ...base, discs: robDiscs }, 'Robin')
    expect(evRob.error).toBeNull()
    expect(evRob.score!.weights.hp_).toBe(1)
    expect(evRob.composite!.overall).toBeGreaterThan(0.8)

    const sbDiscs = demoBuild('Sunbringer', 0.7, 11).map((d) => ({ ...d, location: 'Sunbringer' }))
    const evSb = evaluateAgent({ ...base, discs: sbDiscs }, 'Sunbringer')
    expect(evSb.error).toBeNull()
    expect(evSb.composite!.overall).toBeGreaterThan(0.9)
  })
})
