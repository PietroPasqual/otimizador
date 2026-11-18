import { describe, expect, it } from 'vitest'
import { countBuilds } from '../core/solver/reduce'
import { prepareZzz } from '../games/zzz/problem'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import { type AppState, useStore } from '../state/store'
import { buildInput, searchSize, teamContext } from './optimize'

const inv = sampleInventory(3)
const base = (patch: Partial<AppState['filters']> = {}): AppState => ({
  ...useStore.getState(),
  discs: inv.discs,
  agentKey: 'Ellen',
  wengineKey: 'DeepSeaVisitor',
  filters: { ...useStore.getState().filters, ...patch },
})
const prepared = (s: AppState) => countBuilds(prepareZzz(buildInput(s, teamContext(s))).problem)

describe('tamanho da busca antes de rodar', () => {
  it('bate com as combinações do problema preparado, com e sem filtros', () => {
    for (const s of [
      base(),
      base({ mains: { '4': ['crit_'], '5': ['ice_dmg_', 'pen_'], '6': ['atk_'] } }),
      base({ minLevel: 15, allowEquippedByOthers: false }),
      base({ setFour: 'WoodpeckerElectro', setTwo: ['PufferElectro'] }),
    ]) {
      const size = searchSize(s)
      expect(size.total).toBe(prepared(s))
      expect(Object.values(size.perSlot).reduce((a, n) => a * n, 1)).toBe(size.total)
    }
  })

  it('slot sem disco nos filtros zera a busca', () => {
    const s = { ...base(), discs: inv.discs.filter((d) => d.slotKey !== '1') }
    const size = searchSize(s)
    expect(size.perSlot['1']).toBe(0)
    expect(size.total).toBe(0)
  })

  it('lockedAgents protege discos de agentes escolhidos mantendo o resto do elenco liberado', () => {
    const others = [...new Set(inv.discs.map((d) => d.location).filter((k) => k && k !== 'Ellen'))]
    expect(others.length).toBeGreaterThanOrEqual(2)
    const freeAll = searchSize(base({ allowEquippedByOthers: true, lockedAgents: [] }))
    const oneLocked = base({ allowEquippedByOthers: true, lockedAgents: [others[0]] })
    const sizeLocked = searchSize(oneLocked)
    const onlyOwn = searchSize(base({ allowEquippedByOthers: false }))
    expect(sizeLocked.total).toBe(prepared(oneLocked))
    expect(sizeLocked.total).toBeLessThan(freeAll.total)
    expect(sizeLocked.total).toBeGreaterThan(onlyOwn.total)
  })
})
