import { describe, expect, it } from 'vitest'
import { dedupeSlots, exportInventory, mergeDiscs, parseInventory } from './inventoryFile'
import { SET_BY_KEY } from './sets'
import type { Disc } from './types'

const set = Object.keys(SET_BY_KEY)[0]
const disc = (id: string, over: Partial<Disc> = {}): Disc => ({
  id,
  setKey: set,
  slotKey: '4',
  level: 15,
  rarity: 'S',
  mainStatKey: 'crit_',
  substats: [{ key: 'atk_', upgrades: 2 }],
  location: '',
  ...over,
})

describe('arquivo de inventário', () => {
  it('exporta e lê de volta o mesmo inventário', () => {
    const discs = [disc('a'), disc('b', { slotKey: '1', mainStatKey: 'hp', location: 'Ellen' })]
    const back = parseInventory(exportInventory(discs))
    expect(back.errors).toEqual([])
    expect(back.discs).toEqual(discs)
  })
  it('aceita uma lista pura e gera id quando falta', () => {
    const { id: _id, ...noId } = disc('x')
    const r = parseInventory(JSON.stringify([noId]))
    expect(r.discs[0].id).toBe('arq_1')
  })
  it('recusa disco inválido com o motivo e mantém os válidos', () => {
    const bad = [
      { ...disc('1'), setKey: 'NaoExiste' },
      { ...disc('2'), slotKey: '9' },
      { ...disc('3'), level: 16 },
      { ...disc('4'), mainStatKey: 'hp' }, // hp não existe no slot 4
      { ...disc('5'), substats: [{ key: 'atk', upgrades: 1 }, { key: 'atk', upgrades: 1 }] },
      { ...disc('6'), substats: [{ key: 'atk', upgrades: 9 }] },
      disc('ok'),
      disc('ok'), // id repetido
    ]
    const r = parseInventory(JSON.stringify({ discs: bad }))
    expect(r.discs.map((d) => d.id)).toEqual(['ok'])
    expect(r.skipped).toBe(7)
    expect(r.errors.length).toBe(7)
  })
  it('JSON quebrado ou sem lista dá erro, sem lançar', () => {
    expect(parseInventory('{').discs).toEqual([])
    expect(parseInventory('{"a":1}').errors.length).toBe(1)
  })
  it('agente desconhecido vira disco solto', () => {
    expect(parseInventory(JSON.stringify([disc('a', { location: 'Fulano' })])).discs[0].location).toBe('')
  })
  it('mesclar atualiza pelo id, mantém os outros e solta quem perdeu o slot', () => {
    const cur = [disc('a', { location: 'Ellen' }), disc('b')]
    const inc = [disc('c', { location: 'Ellen' }), disc('b', { level: 12 })]
    const out = mergeDiscs(cur, inc)
    expect(out.find((d) => d.id === 'a')!.location).toBe('')
    expect(out.find((d) => d.id === 'b')!.level).toBe(12)
    expect(out.length).toBe(3)
  })
  it('dois discos no mesmo slot do mesmo agente: o segundo é solto', () => {
    const out = dedupeSlots([disc('a', { location: 'Ellen' }), disc('b', { location: 'Ellen' })])
    expect(out.map((d) => d.location)).toEqual(['Ellen', ''])
  })
})
