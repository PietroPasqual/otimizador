import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { CHARACTER_BY_SLUG, CHARACTERS } from './characters'
import { EPIPHANIES, IMPLEMENTS } from './gear'
import { GUIDES } from './guides'
import { CHARACTER_LINKS } from './links'

const PUBLIC = resolve(__dirname, '../../../public')

describe('dados de Silver Palace', () => {
  it('tem slugs únicos para personagens e guias', () => {
    const charSlugs = CHARACTERS.map((c) => c.slug)
    expect(new Set(charSlugs).size).toBe(charSlugs.length)

    const guideSlugs = GUIDES.map((g) => g.slug)
    expect(new Set(guideSlugs).size).toBe(guideSlugs.length)
  })

  it('referencia apenas Implementos e Epifanias cadastrados, sem sobras sem uso', () => {
    const usedImplements = new Set<string>()
    const usedEpiphanies = new Set<string>()

    for (const c of CHARACTERS) {
      for (const pick of c.implementsPicks) {
        expect(IMPLEMENTS).toHaveProperty([pick.name])
        usedImplements.add(pick.name)
      }
      for (const pick of c.epiphanyPicks) {
        expect(EPIPHANIES).toHaveProperty([pick.name])
        usedEpiphanies.add(pick.name)
      }
    }

    for (const name of Object.keys(IMPLEMENTS)) {
      expect(usedImplements.has(name)).toBe(true)
    }
    for (const name of Object.keys(EPIPHANIES)) {
      expect(usedEpiphanies.has(name)).toBe(true)
    }
  })

  it('tem parceiros, alertas e kits espelhados válidos e sem autorreferência', () => {
    for (const c of CHARACTERS) {
      for (const p of c.partners) {
        expect(p.slug).not.toBe(c.slug)
        expect(CHARACTER_BY_SLUG).toHaveProperty([p.slug])
      }
      for (const a of c.avoid ?? []) {
        expect(a.slug).not.toBe(c.slug)
        expect(CHARACTER_BY_SLUG).toHaveProperty([a.slug])
      }
      if (c.sameKitAs) {
        expect(c.sameKitAs).not.toBe(c.slug)
        expect(CHARACTER_BY_SLUG).toHaveProperty([c.sameKitAs])
      }
    }
  })

  it('tem links externos, 5 habilidades, 6 Psyches e exatamente 1 melhor escolha por categoria', () => {
    for (const c of CHARACTERS) {
      expect(CHARACTER_LINKS[c.slug]?.length).toBeGreaterThan(0)
      expect(c.skills).toHaveLength(5)
      expect(c.psyches).toHaveLength(6)
      expect(c.implementsPicks.filter((p) => p.best)).toHaveLength(1)
      expect(c.epiphanyPicks.filter((p) => p.best)).toHaveLength(1)
    }
  })

  it('tem arte e avatar .webp para todos os personagens', () => {
    for (const c of CHARACTERS) {
      expect(existsSync(resolve(PUBLIC, `silverpalace/art/${c.slug}.webp`))).toBe(true)
      expect(existsSync(resolve(PUBLIC, `silverpalace/avatars/${c.slug}.webp`))).toBe(true)
    }
  })
})
