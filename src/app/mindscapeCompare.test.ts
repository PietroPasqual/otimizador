import { describe, expect, it } from 'vitest'
import { accountProgress } from '../games/zzz/level'
import { sampleDiscs } from '../games/zzz/sample'
import { useStore } from '../state/store'
import { validateDiscDraft } from '../ui/DiscEditor'
import { compareMindscapes } from './mindscapeCompare'

const discsOf = (agent: string) =>
  sampleDiscs(60, 11)
    .slice(0, 6)
    .map((d) => ({ ...d, location: agent }))

const stateFor = (agent: string, mindscape = 0) => {
  useStore.getState().setAgent(agent)
  const st = useStore.getState()
  return {
    ...st,
    discs: discsOf(agent),
    progressByAgent: { ...st.progressByAgent, [agent]: accountProgress(mindscape, 1) },
  }
}

describe('comparador de Mindscapes (M0–M6)', () => {
  it('retorna 7 linhas (M0 a M6), marca o atual e calcula ganhos finitos', () => {
    const st = stateFor('Ellen', 2)
    const rows = compareMindscapes(st, 'Ellen')!
    expect(rows).not.toBeNull()
    expect(rows.map((r) => r.mindscape)).toEqual([0, 1, 2, 3, 4, 5, 6])
    expect(rows[0].diffFromM0).toBe(0)
    expect(rows[2].isCurrent).toBe(true)
    expect(rows[2].diffFromCurrent).toBe(0)
    expect(rows.filter((r) => r.isCurrent).length).toBe(1)
    for (const r of rows) {
      expect(Number.isFinite(r.value) && r.value > 0).toBe(true)
      expect(Number.isFinite(r.diffFromM0)).toBe(true)
      expect(Number.isFinite(r.diffFromCurrent)).toBe(true)
    }
    expect(rows[6].value).toBeGreaterThanOrEqual(rows[0].value)
  })

  it('funciona para suportes avaliados por Valor no time', () => {
    const st = stateFor('Soukaku', 0)
    const rows = compareMindscapes(st, 'Soukaku')!
    expect(rows).not.toBeNull()
    expect(rows.length).toBe(7)
    expect(rows[0].isCurrent).toBe(true)
    expect(rows[6].value).toBeGreaterThanOrEqual(rows[0].value)
  })

  it('retorna null sem discos equipados ou agente inválido', () => {
    const st = { ...useStore.getState(), discs: [] }
    expect(compareMindscapes(st, 'Ellen')).toBeNull()
    expect(compareMindscapes(stateFor('Ellen'), 'AgenteInexistente')).toBeNull()
  })
})

describe('validação do editor manual de discos', () => {
  it('aceita rascunho válido e rejeita substat igual à main, duplicado ou acima do orçamento de rolls', () => {
    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 15,
        mainStatKey: 'crit_',
        substats: [
          { key: 'crit_dmg_', upgrades: 3 },
          { key: 'atk_', upgrades: 2 },
          { key: 'atk', upgrades: 2 },
          { key: 'pen', upgrades: 2 },
        ],
      }),
    ).toBeNull()

    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 15,
        mainStatKey: 'crit_',
        substats: [{ key: 'crit_', upgrades: 1 }],
      }),
    ).toMatch(/não pode repetir/i)

    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 15,
        mainStatKey: 'atk_',
        substats: [
          { key: 'crit_', upgrades: 1 },
          { key: 'crit_', upgrades: 2 },
        ],
      }),
    ).toMatch(/duplicado/i)

    expect(
      validateDiscDraft({
        rarity: 'S',
        level: 0,
        mainStatKey: 'hp',
        substats: [
          { key: 'crit_', upgrades: 3 },
          { key: 'crit_dmg_', upgrades: 3 },
        ],
      }),
    ).toMatch(/acima do limite/i)
  })
})
