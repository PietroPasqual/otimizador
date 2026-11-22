import { describe, expect, it } from 'vitest'
import { loadExtendedCatalog, normalizeQuery, quickWithRecent, readRecent, recordRecent, SEARCH_INDEX, searchCatalog } from './search'

describe('busca global do hub', () => {
  it('normalizeQuery remove acentos, ligaduras, maiúsculas e espaços extras', () => {
    expect(normalizeQuery('  Anomalia e Dano Crítico!  ')).toBe('anomalia e dano critico!')
    expect(normalizeQuery('ÁGUA · FÍSICO · ETÉREO')).toBe('agua · fisico · etereo')
    expect(normalizeQuery('Æthertech')).toBe('aethertech')
    expect(normalizeQuery('Œuvre · ß')).toBe('oeuvre · ss')
  })

  it('indexa ferramentas, guias e personagens dos 5 jogos', () => {
    expect(SEARCH_INDEX.some((i) => i.game === 'zzz' && i.kind === 'tool')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'zzz' && i.href === '#/zzz/w-engines')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'zzz' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'silver-palace' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'silver-palace' && i.href === '#/silver-palace/times')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'endfield' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'endfield' && i.href === '#/endfield/times')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'genshin' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'genshin' && i.href === '#/genshin/times')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'star-rail' && i.kind === 'character')).toBe(true)
    expect(SEARCH_INDEX.some((i) => i.game === 'star-rail' && i.href === '#/star-rail/times')).toBe(true)
  })

  it('encontra personagens, guias e ferramentas ignorando acentos', () => {
    const miyabi = searchCatalog('miyabi')
    expect(miyabi[0]?.href).toBe('#/zzz/agentes/miyabi')

    const crit = searchCatalog('critico')
    expect(crit.some((r) => r.href === '#/zzz/guias/anomalia-e-dano')).toBe(true)

    const bangboo = searchCatalog('bangboos', 'zzz')
    expect(bangboo.some((r) => r.href === '#/zzz/guias/times-e-bangboos')).toBe(true)

    const mindscape = searchCatalog('mindscapes', 'zzz')
    expect(mindscape.some((r) => r.href === '#/zzz/guias/w-engines-e-progressao')).toBe(true)

    const spEquip = searchCatalog('implementos', 'silver-palace')
    expect(spEquip.some((r) => r.href === '#/silver-palace/guias/equipamentos')).toBe(true)

    const spTimes = searchCatalog('reator', 'silver-palace')
    expect(spTimes.some((r) => r.href === '#/silver-palace/times')).toBe(true)

    const efTimes = searchCatalog('times', 'endfield')
    expect(efTimes.some((r) => r.href === '#/endfield/times')).toBe(true)

    const efFab = searchCatalog('fabricas', 'endfield')
    expect(efFab.some((r) => r.href === '#/endfield/fabricas')).toBe(true)

    const furina = searchCatalog('furina', 'genshin')
    expect(furina[0]?.href).toBe('#/genshin/personagens/furina')

    const acheron = searchCatalog('acheron', 'star-rail')
    expect(acheron[0]?.href).toBe('#/star-rail/personagens/acheron')
  })

  it('respeita filtro de jogo e limite de resultados', () => {
    const onlyEf = searchCatalog('', 'endfield', 5)
    expect(onlyEf.length).toBeLessThanOrEqual(5)
    expect(onlyEf.every((r) => r.game === 'endfield')).toBe(true)

    const onlySp = searchCatalog('guia', 'silver-palace', 10)
    expect(onlySp.length).toBeGreaterThan(0)
    expect(onlySp.every((r) => r.game === 'silver-palace')).toBe(true)

    const onlyGi = searchCatalog('reacoes', 'genshin', 10)
    expect(onlyGi.length).toBeGreaterThan(0)
    expect(onlyGi.every((r) => r.game === 'genshin')).toBe(true)

    const onlyHsr = searchCatalog('super quebra', 'star-rail', 10)
    expect(onlyHsr.length).toBeGreaterThan(0)
    expect(onlyHsr.every((r) => r.game === 'star-rail')).toBe(true)
  })

  it('loadExtendedCatalog indexa equipamentos dos 5 jogos', async () => {
    const extra = await loadExtendedCatalog()
    expect(extra.length).toBeGreaterThan(280)

    const aether = searchCatalog('aethertech', 'all', 10, extra)
    expect(aether.some((r) => r.href === '#/endfield/guias/equipamentos-e-artificing' && r.prefill === 'Æthertech')).toBe(true)

    const dsv = searchCatalog('deep sea visitor', 'zzz', 10, extra)
    expect(dsv[0]?.href).toBe('#/zzz/w-engines')
    expect(dsv[0]?.prefill).toBe('Deep Sea Visitor')

    const woodpecker = searchCatalog('woodpecker electro', 'zzz', 10, extra)
    expect(woodpecker.some((r) => r.href === '#/zzz/guias/discos-e-sets' && r.prefill === 'Woodpecker Electro')).toBe(true)

    const meltQueen = searchCatalog('melt queen', 'endfield', 10, extra)
    expect(meltQueen.some((r) => r.href === '#/endfield/times' && r.prefill === 'Melt Queen')).toBe(true)

    const crown = searchCatalog('villainous crown', 'silver-palace', 10, extra)
    expect(crown.some((r) => r.href === '#/silver-palace/guias/equipamentos' && r.prefill === 'Villainous Crown')).toBe(true)

    const fisgada = searchCatalog('fisgada', 'genshin', 10, extra)
    expect(fisgada.some((r) => r.href === '#/genshin/equipamentos' && r.prefill === 'A Fisgada')).toBe(true)

    const aeon = searchCatalog('queda de um aeon', 'star-rail', 10, extra)
    expect(aeon.some((r) => r.href === '#/star-rail/equipamentos' && r.prefill === 'Na Queda de um Aeon')).toBe(true)
  })
})

describe('buscas recentes', () => {
  const mem = () => {
    const m = new Map<string, string>()
    return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
  }

  it('guarda os últimos 5, o mais novo primeiro, sem repetir', () => {
    const s = mem()
    for (const id of ['a', 'b', 'c', 'a', 'd', 'e', 'f']) recordRecent(id, s)
    expect(readRecent(s)).toEqual(['f', 'e', 'd', 'a', 'c'])
    expect(readRecent(null)).toEqual([])
  })

  it('com o campo vazio, mostra os recentes primeiro e depois os atalhos, respeitando o filtro de jogo', () => {
    const [first, second] = SEARCH_INDEX.filter((i) => i.kind === 'character')
    const res = quickWithRecent([second.id, 'nao-existe', first.id], 'all', 18)
    expect(res.slice(0, 2).map((i) => i.id)).toEqual([second.id, first.id])
    expect(new Set(res.map((i) => i.id)).size).toBe(res.length)
    const other = SEARCH_INDEX.find((i) => i.game !== first.game && i.kind === 'character')!
    const filtered = quickWithRecent([other.id, first.id], first.game, 18)
    expect(filtered[0].id).toBe(first.id)
    expect(filtered.every((i) => i.game === first.game)).toBe(true)
  })
})
