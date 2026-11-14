import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { useStore } from '../../state/store'
import { hasAftershock } from './aftershock'
import { compileRow, F, FINAL_COUNT, rowDamage } from './calc'
import { AGENTS } from './data'
import { defaultRows } from './defaults'
import { energyModel } from './energy'
import { IDX } from './layout'
import { prepareZzz } from './problem'
import { dazePerImpact } from './stun'
import type { EnemyConfig } from './types'

const agent = (k: string) => AGENTS.find((a) => a.key === k)!
const rowsOf = (k: string) => defaultRows(agent(k))
const enemy: EnemyConfig = { def: 953, res: 0, stunned: false, stunMultiplier: 150 }

describe('Aftershock: linhas extras no combo do dono', () => {
  it('Pulchra: golpe normal e finalizador, categoria Special + Aftershock, com dano, Daze e contagem de 30 s', () => {
    const rows = rowsOf('Pulchra').filter((r) => r.aftershock)
    expect(rows.map((r) => r.label)).toEqual(['Aftershock: Nightmare Shadow (golpe normal)', 'Aftershock: Nightmare Shadow (finalizador)'])
    expect(rows[0]).toMatchObject({ damageType: 'special', multiplier: 93.6, count: 12.5, daze: 0.444, noEnergy: true })
    expect(rows[1]).toMatchObject({ multiplier: 107.4, count: 2.5, daze: 0.524 })
  })

  it('todo agente com Aftershock (Pulchra, Trigger, Ju Fufu, Soldier 0 - Anby, Orphie & Magus) tem linhas marcadas; os outros não', () => {
    for (const k of ['Pulchra', 'Trigger', 'JuFufu', 'Soldier0Anby', 'OrphieMagus']) {
      expect(hasAftershock(k), k).toBe(true)
      expect(rowsOf(k).some((r) => r.aftershock), k).toBe(true)
    }
    expect(rowsOf('Ellen').some((r) => r.aftershock)).toBe(false)
    // os que o combo do ZO já tem e passam a contar como Aftershock: Cadeia e Ultimate da Soldier 0 - Anby
    const s0 = rowsOf('Soldier0Anby')
    for (const t of ['chain', 'ult'] as const) expect(s0.filter((r) => r.damageType === t).every((r) => r.aftershock)).toBe(true)
    // os do Aftershock com 0% de Daze: White Thunder e Thunder Smite
    expect(s0.filter((r) => /White Thunder|Thunder Smite/.test(r.label)).every((r) => r.daze === 0)).toBe(true)
  })

  it('o bônus de Aftershock vale só para os golpes marcados (além da categoria primária)', () => {
    const v = new Float64Array(Object.keys(IDX).length)
    const f = new Float64Array(FINAL_COUNT)
    f[F.atk] = 3000
    const mk = (aftershock: boolean) => compileRow({ id: 'x', label: 'x', kind: 'standard', damageType: 'special', attribute: 'physical', scaling: 'atk', multiplier: 100, count: 1, aftershock })
    const d0 = rowDamage(v, f, mk(true), enemy, 'avg')
    expect(rowDamage(v, f, mk(false), enemy, 'avg')).toBeCloseTo(d0, 9)
    v[IDX.dmg_aftershock] = 0.3
    expect(rowDamage(v, f, mk(true), enemy, 'avg')).toBeCloseTo(d0 * 1.3, 6)
    expect(rowDamage(v, f, mk(false), enemy, 'avg')).toBeCloseTo(d0, 9)
    // e a categoria primária continua valendo: Special soma os dois
    v[IDX.dmg_special] = 0.2
    expect(rowDamage(v, f, mk(true), enemy, 'avg')).toBeCloseTo(d0 * 1.5, 6)
  })

  it('o Daze dos Aftershocks entra com o Impacto do dono, sem duplicar o Daze por categoria', () => {
    const rows = rowsOf('Pulchra')
    const base = dazePerImpact('Pulchra', rows.filter((r) => !r.aftershock))
    const extra = 12.5 * 0.444 + 2.5 * 0.524
    expect(dazePerImpact('Pulchra', rows)).toBeCloseTo(base + extra, 9)
    // os de 0% de Daze não somam nada
    const s0 = rowsOf('Soldier0Anby')
    const withoutZero = s0.filter((r) => !(r.daze === 0))
    expect(dazePerImpact('Soldier0Anby', s0)).toBeCloseTo(dazePerImpact('Soldier0Anby', withoutZero), 9)
  })

  it('energia: os extras sem custo (Corrosive Flash, Heat Charge) não gastam nem devolvem; só o Crimson Vortex (EX de 30) conta', () => {
    const m = energyModel({ agentKey: 'OrphieMagus', rows: rowsOf('OrphieMagus'), seconds: 30, team: [], wengineKey: null, refine: 1 })!
    expect(m.exCost).toBe(30)
    expect(m.exCasts).toBeCloseTo(2, 9) // 2 EX por ciclo (o do combo é o Crimson Vortex)
    expect(m.need).toBeCloseTo(60, 9)
  })

  it('no problema, os golpes de Aftershock entram no dano e o bônus de Aftershock é um stat relevante', () => {
    const sc = benchmarkScenario(stateFor(useStore.getState(), 'Pulchra'), 'Pulchra')
    const prep = prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
    expect(prep.config.rows.filter((r) => r.aftershock).length).toBeGreaterThanOrEqual(2)
    expect(prep.config.active.includes(IDX.dmg_aftershock)).toBe(true)
  })
})
