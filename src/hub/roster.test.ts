import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CHARACTERS } from '../games/silverpalace/characters'
import { AGENTS } from '../games/zzz/data'
import { drawPull } from './pull'
import { ROSTER } from './roster'

const PUBLIC = resolve(__dirname, '../../public')

describe('elenco da página inicial', () => {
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

  it('aponta para imagens que existem e para fichas no formato certo', () => {
    for (const r of ROSTER) {
      expect(existsSync(resolve(PUBLIC, r.img.replace(/^\//, '')))).toBe(true)
      expect(r.href).toMatch(r.game === 'zzz' ? /^#\/zzz\/agentes\/[a-z0-9]+$/ : /^#\/silver-palace\/personagens\/[a-z0-9-]+$/)
    }
  })
})

describe('tiragem da página inicial', () => {
  const games = ['zzz', 'silver-palace']
  // gerador previsível, para o teste não depender da sorte
  const seeded = (seed: number) => () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296
    return seed / 4294967296
  }

  it('tem 10 personagens diferentes, metade de cada jogo, um ou dois 5★ e os 5★ primeiro', () => {
    for (let s = 1; s <= 300; s++) {
      const pull = drawPull(ROSTER, games, seeded(s))
      expect(pull).toHaveLength(10)
      expect(new Set(pull.map((r) => `${r.game}-${r.id}`)).size).toBe(10)
      expect(pull.filter((r) => r.game === 'zzz')).toHaveLength(5)
      expect(pull.filter((r) => r.game === 'silver-palace')).toHaveLength(5)
      const gold = pull.filter((r) => r.rarity === 5).length
      expect(gold).toBeGreaterThanOrEqual(1)
      expect(gold).toBeLessThanOrEqual(2)
      expect(pull.map((r) => r.rarity)).toEqual([...pull.map((r) => r.rarity)].sort((a, b) => b - a))
    }
  })
})
