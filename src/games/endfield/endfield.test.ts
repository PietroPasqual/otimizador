import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { GUIDES } from './guides'
import { CLASS_IDS, ELEMENT_IDS } from './meta'
import { OPERATOR_BY_SLUG, OPERATORS } from './operators'
import { STARTER_TEAMS, TEAM_BY_NAME, TEAM_PER_ELEMENT, TEAMS } from './teams'

const PUBLIC = resolve(__dirname, '../../../public/endfield')

describe('dados de Endfield', () => {
  it('cada operador tem slug único, retrato e textos completos', () => {
    expect(new Set(OPERATORS.map((o) => o.slug)).size).toBe(OPERATORS.length)
    for (const o of OPERATORS) {
      expect(existsSync(resolve(PUBLIC, 'operators', `${o.slug}.webp`)), o.slug).toBe(true)
      expect(o.summary.length).toBeGreaterThan(40)
      expect(o.gear.why.length).toBeGreaterThan(40)
      expect(o.gear.sets.length).toBeGreaterThan(0)
      expect(o.plus.length).toBeGreaterThan(0)
      expect(o.minus.length).toBeGreaterThan(0)
      expect([...o.skills].sort()).toEqual(['basic', 'combo', 'skill', 'ultimate'])
      // cada build fecha os 4 espaços de equipamento
      for (const sets of [o.gear.sets, ...o.alts.map((a) => a.sets)]) {
        expect(sets.reduce((n, [, p]) => n + p, 0), o.slug).toBeLessThanOrEqual(4)
        for (const [name] of sets) expect(name).toBe(name.trim())
      }
    }
  })

  it('tem os ícones de todos os elementos e classes', () => {
    for (const id of [...ELEMENT_IDS, ...CLASS_IDS]) expect(existsSync(resolve(PUBLIC, 'icons', `${id}.webp`)), id).toBe(true)
  })

  it('os times usam operadores que existem, e os guias citam times que existem', () => {
    for (const t of TEAMS) {
      expect(t.members).toHaveLength(4)
      for (const [slug] of t.members) expect(OPERATOR_BY_SLUG[slug], `${t.name}: ${slug}`).toBeDefined()
    }
    for (const name of [...STARTER_TEAMS, ...Object.values(TEAM_PER_ELEMENT)]) expect(TEAM_BY_NAME[name], name).toBeDefined()
    for (const g of GUIDES) for (const s of g.sections) for (const name of s.teams ?? []) expect(TEAM_BY_NAME[name], name).toBeDefined()
  })
})
