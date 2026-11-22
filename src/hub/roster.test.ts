import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { OPERATORS } from '../games/endfield/operators'
import { CHARACTERS as GI_CHARACTERS } from '../games/genshin/characters'
import { CHARACTERS } from '../games/silverpalace/characters'
import { CHARACTERS as HSR_CHARACTERS } from '../games/starrail/characters'
import { AGENTS } from '../games/zzz/data'
import { GAMES } from './games'
import { SYLLABLES, softHyphens } from './Home'
import { drawPull } from './pull'
import { ROSTER } from './roster'

const PUBLIC = resolve(__dirname, '../../public')

describe('elenco da página inicial', () => {
  it('tem os ícones oficiais e banners de todos os 5 jogos em disco', () => {
    expect(GAMES).toHaveLength(5)
    for (const g of GAMES) {
      expect(existsSync(resolve(PUBLIC, g.icon.replace(/^\//, ''))), `ícone ${g.id}`).toBe(true)
      expect(existsSync(resolve(PUBLIC, g.art.replace(/^\//, ''))), `banner ${g.id}`).toBe(true)
    }
  })

  it('tem todos os agentes do ZZZ, com o mesmo nome e rank', () => {
    const zzz = ROSTER.filter((r) => r.game === 'zzz')
    expect(zzz.map((r) => r.id).sort()).toEqual(AGENTS.map((a) => a.key).sort())
    for (const a of AGENTS) {
      const r = zzz.find((x) => x.id === a.key)!
      expect(r.name).toBe(a.name)
      expect(r.mark).toBe(a.rarity)
      expect(r.rarity).toBe(a.rarity === 'S' ? 5 : 4)
    }
  })

  it('tem todos os personagens do Silver Palace, com o mesmo nome e raridade', () => {
    const sp = ROSTER.filter((r) => r.game === 'silver-palace')
    expect(sp.map((r) => r.id).sort()).toEqual(CHARACTERS.map((c) => c.slug).sort())
    for (const c of CHARACTERS) {
      const r = sp.find((x) => x.id === c.slug)!
      expect(r.name).toBe(c.name)
      expect(r.rarity).toBe(c.rarity)
    }
  })

  it('tem todos os operadores do Endfield, com o mesmo nome, e o 6★ na faixa dourada', () => {
    const ef = ROSTER.filter((r) => r.game === 'endfield')
    expect(ef.map((r) => r.id).sort()).toEqual(OPERATORS.map((o) => o.slug).sort())
    for (const o of OPERATORS) {
      const r = ef.find((x) => x.id === o.slug)!
      expect(r.name).toBe(o.name)
      expect(r.mark).toBe(`${o.rarity}★`)
      expect(r.rarity).toBe(o.rarity === 6 ? 5 : 4)
    }
  })

  it('tem todos os personagens de Genshin Impact e Honkai: Star Rail, com o mesmo nome e raridade', () => {
    const gi = ROSTER.filter((r) => r.game === 'genshin')
    expect(gi.map((r) => r.id).sort()).toEqual(GI_CHARACTERS.map((c) => c.slug).sort())
    for (const c of GI_CHARACTERS) {
      const r = gi.find((x) => x.id === c.slug)!
      expect(r.name).toBe(c.name)
      expect(r.rarity).toBe(c.rarity)
      expect(r.mark).toBe(`${c.rarity}★`)
    }

    const hsr = ROSTER.filter((r) => r.game === 'star-rail')
    expect(hsr.map((r) => r.id).sort()).toEqual(HSR_CHARACTERS.map((c) => c.slug).sort())
    for (const c of HSR_CHARACTERS) {
      const r = hsr.find((x) => x.id === c.slug)!
      expect(r.name).toBe(c.name)
      expect(r.rarity).toBe(c.rarity)
      expect(r.mark).toBe(`${c.rarity}★`)
    }
  })

  it('aponta para imagens que existem e para fichas no formato certo', () => {
    for (const r of ROSTER) {
      expect(existsSync(resolve(PUBLIC, r.img.replace(/^\//, '')))).toBe(true)
      const page = {
        zzz: /^#\/zzz\/agentes\/[a-z0-9]+$/,
        'silver-palace': /^#\/silver-palace\/personagens\/[a-z0-9-]+$/,
        endfield: /^#\/endfield\/operadores\/[a-z0-9-]+$/,
        genshin: /^#\/genshin\/personagens\/[a-z0-9-]+$/,
        'star-rail': /^#\/star-rail\/personagens\/[a-z0-9-]+$/,
      }
      expect(r.href).toMatch(page[r.game])
    }
  })
})

describe('nomes nas cartas da tiragem', () => {
  it('toda palavra longa do elenco tem as sílabas cadastradas, e as sílabas formam a palavra', () => {
    const long = new Set(ROSTER.flatMap((r) => r.name.replace(/"/g, '').split(/[\s-]+/)).filter((w) => w.length >= 8))
    for (const w of long) expect(SYLLABLES[w], `faltam as sílabas de ${w}`).toBeDefined()
    for (const [w, s] of Object.entries(SYLLABLES)) expect(s.replace(/-/g, ''), w).toBe(w)
    expect(softHyphens('"Cinderella"')).toBe('"Cinde\u00ADrella"')
    expect(softHyphens('Ye Shunguang')).toBe('Ye Shun\u00ADguang')
    expect(softHyphens('Neuvillette')).toBe('Neu\u00ADvil\u00ADlette')
  })
})

describe('tiragem da página inicial', () => {
  const games = ['zzz', 'silver-palace', 'endfield', 'genshin', 'star-rail']
  // gerador previsível, para o teste não depender da sorte
  const seeded = (seed: number) => () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  it('tem 10 personagens diferentes, 2 de cada um dos 5 jogos, um ou dois dourados e os dourados primeiro', () => {
    for (let s = 1; s <= 300; s++) {
      const pull = drawPull(ROSTER, games, seeded(s))
      expect(pull).toHaveLength(10)
      expect(new Set(pull.map((r) => `${r.game}-${r.id}`)).size).toBe(10)
      const per = games.map((g) => pull.filter((r) => r.game === g).length).sort()
      expect(per).toEqual([2, 2, 2, 2, 2])
      const gold = pull.filter((r) => r.rarity === 5).length
      expect(gold).toBeGreaterThanOrEqual(1)
      expect(gold).toBeLessThanOrEqual(2)
      expect(pull.map((r) => r.rarity)).toEqual([...pull.map((r) => r.rarity)].sort((a, b) => b - a))
    }
  })
})
