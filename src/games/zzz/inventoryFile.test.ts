import { describe, expect, it } from 'vitest'
import { dedupeSlots, exportInventory, mergeDiscs, parseInventory, preserveVerified } from './inventoryFile'
import { accountProgress } from './level'
import { isVerified } from './score'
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
  it('exporta e lê de volta o mesmo inventário, inclusive discos +5 (6 rolls)', () => {
    const god = disc('god', {
      substats: [
        { key: 'crit_dmg_', upgrades: 6 },
        { key: 'atk_', upgrades: 1 },
        { key: 'pen', upgrades: 1 },
        { key: 'atk', upgrades: 1 },
      ],
    })
    const discs = [disc('a'), disc('b', { slotKey: '1', mainStatKey: 'hp', location: 'Ellen' }), god]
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
      { ...disc('7'), substats: [{ key: 'atk', upgrades: 0 }] }, // 0 rolls não existe
      { ...disc('8'), substats: [{ key: 'crit_', upgrades: 1 }] }, // substat igual à main
      {
        ...disc('9'),
        substats: [
          { key: 'atk_', upgrades: 3 },
          { key: 'crit_dmg_', upgrades: 3 },
          { key: 'pen', upgrades: 2 },
          { key: 'atk', upgrades: 2 },
        ],
      }, // 10 rolls num disco +15 (máximo é 9)
      disc('ok'),
      disc('ok'), // id repetido
    ]
    const r = parseInventory(JSON.stringify({ discs: bad }))
    expect(r.discs.map((d) => d.id)).toEqual(['ok'])
    expect(r.skipped).toBe(10)
    expect(r.errors.length).toBe(8)
  })
  it('JSON com id enka_* não forja verificação UID, mas mesclar/substituir backup intacto preserva verificação', () => {
    const real = (['1', '2', '3', '4', '5', '6'] as const).map((slotKey) =>
      disc(`enka_${slotKey}`, { slotKey, mainStatKey: slotKey === '1' ? 'hp' : slotKey === '2' ? 'atk' : slotKey === '3' ? 'def' : 'atk_', substats: [{ key: 'pen', upgrades: 2 }] }),
    )
    expect(isVerified(real)).toBe(true)
    const fromJson = parseInventory(exportInventory(real)).discs
    expect(isVerified(fromJson)).toBe(false)
    // mesclar ou substituir backup sem alterar os stats mantém a verificação que já veio do UID
    expect(isVerified(mergeDiscs(real, fromJson))).toBe(true)
    expect(isVerified(preserveVerified(real, fromJson))).toBe(true)
    // editar os rolls de um disco enka_* no JSON invalida a verificação
    const edited = parseInventory(exportInventory(real.map((d, i) => (i === 0 ? { ...d, substats: [{ key: 'crit_dmg_', upgrades: 6 }] } : d)))).discs
    expect(isVerified(mergeDiscs(real, edited))).toBe(false)
    expect(isVerified(preserveVerified(real, edited))).toBe(false)
  })
  it('lê arquivo no formato ZOOD/Zenless Optimizer (substats de padding vazios, location por nome, characters e wengines)', () => {
    const zood = {
      format: 'ZOOD',
      version: 1,
      discs: [
        {
          id: 'zood_0',
          setKey: 'PolarMetal',
          slotKey: '4',
          level: 0,
          rarity: 'S',
          mainStatKey: 'crit_',
          location: 'Ellen',
          lock: true,
          substats: [
            { key: 'crit_dmg_', upgrades: 1 },
            { key: 'atk_', upgrades: 1 },
            { key: 'pen', upgrades: 1 },
            { key: '', upgrades: 0 },
          ],
        },
      ],
      characters: [
        { key: 'Ellen', level: 60, mindscape: 2 },
        { key: 'Soldier 0 - Anby', level: 60, mindscape: 1 },
      ],
      wengines: [{ key: 'DeepSeaVisitor', level: 60, phase: 3, location: 'Ellen' }],
    }
    const r = parseInventory(JSON.stringify(zood))
    expect(r.errors).toEqual([])
    expect(r.discs).toHaveLength(1)
    expect(r.discs[0].substats).toHaveLength(3)
    expect(r.discs[0].location).toBe('Ellen')
    expect(r.discs[0].lock).toBe(true)
    expect(r.wengineByAgent).toEqual({ Ellen: 'DeepSeaVisitor' })
    expect(r.progressByAgent?.Ellen).toEqual(accountProgress(2, 3))
    expect(r.progressByAgent?.Soldier0Anby).toEqual(accountProgress(1, 1))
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
