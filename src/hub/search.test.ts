import { describe, expect, it } from 'vitest'
import { normalizeQuery, SEARCH_INDEX, searchCatalog } from './search'

describe('busca global do hub', () => {
  it('normalizeQuery remove acentos, maiúsculas e espaços extras', () => {
    expect(normalizeQuery('  Anomalia e Dano Crítico!  ')).toBe('anomalia e dano critico!')
    expect(normalizeQuery('ÁGUA · FÍSICO · ETÉREO')).toBe('agua · fisico · etereo')
  })

  it('indexa ferramentas, guias e personagens dos 3 jogos', () => {
    expect(SEARCH_INDEX.some((i) => i.game === 'zzz' && i.kind === 'tool')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'zzz' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'silver-palace' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'endfield' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'endfield' && i.href === '#/endfield/times')).toBe(true)
  })

  it('encontra personagens, guias e ferramentas ignorando acentos', () => {
    const miyabi = searchCatalog('miyabi')
    expect(miyabi[0]?.href).toBe('#/zzz/agentes/miyabi')

    const crit = searchCatalog('critico')
    expect(crit.some((r) => r.href === '#/zzz/guias/anomalia-e-dano')).toBe(true)

    const spEquip = searchCatalog('implementos', 'silver-palace')
    expect(spEquip.some((r) => r.href === '#/silver-palace/guias/equipamentos')).toBe(true)

    const efTimes = searchCatalog('times', 'endfield')
    expect(efTimes.some((r) => r.href === '#/endfield/times')).toBe(true)
  })

  it('respeita filtro de jogo e limite de resultados', () => {
    const onlyEf = searchCatalog('', 'endfield', 5)
    expect(onlyEf.length).toBeLessThanOrEqual(5)
    expect(onlyEf.every((r) => r.game === 'endfield')).toBe(true)

    const onlySp = searchCatalog('guia', 'silver-palace', 10)
    expect(onlySp.length).toBeGreaterThan(0)
    expect(onlySp.every((r) => r.game === 'silver-palace')).toBe(true)
  })
})
