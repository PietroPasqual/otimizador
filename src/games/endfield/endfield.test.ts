import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseRichTokens, walkRichTokens } from '../../hub/text'
import { GEAR_SETS, WEAPON_BY_NAME, WEAPONS_CATALOG } from './equipment'
import { GUIDES } from './guides'
import { CLASS_IDS, ELEMENT_IDS, WEAPONS, type WeaponId } from './meta'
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
      expect(o.howTo.trim().length, `${o.slug} howTo`).toBeGreaterThan(40)
      expect(o.rotation.length, `${o.slug} rotation`).toBeGreaterThanOrEqual(3)
      for (const step of o.rotation) expect(step.trim().length, `${o.slug} rotation step`).toBeGreaterThan(10)
      expect(o.plus.length).toBeGreaterThan(0)
      expect(o.minus.length).toBeGreaterThan(0)
      expect([...o.skills].sort()).toEqual(['basic', 'combo', 'skill', 'ultimate'])
      // cada arma citada precisa ter ficha e imagem no catálogo
      expect(WEAPON_BY_NAME[o.bestWeapon.name], `${o.slug} bestWeapon: ${o.bestWeapon.name}`).toBeDefined()
      for (const altW of o.otherWeapons) expect(WEAPON_BY_NAME[altW], `${o.slug} otherWeapon: ${altW}`).toBeDefined()
      // cada alternativa de equipamento tem justificativa própria e fecha os 4 espaços
      for (const alt of o.alts) expect(alt.why.trim().length, `${o.slug} alt why: ${alt.label}`).toBeGreaterThan(20)
      for (const sets of [o.gear.sets, ...o.alts.map((a) => a.sets)]) {
        expect(sets.reduce((n, [, p]) => n + p, 0), o.slug).toBeLessThanOrEqual(4)
        for (const [name] of sets) expect(name).toBe(name.trim())
      }
    }
  })

  it('tem os ícones de todos os elementos, classes e tipos de arma', () => {
    for (const id of [...ELEMENT_IDS, ...CLASS_IDS]) expect(existsSync(resolve(PUBLIC, 'icons', `${id}.webp`)), id).toBe(true)
    for (const wId of Object.keys(WEAPONS) as WeaponId[]) {
      const file = wId === 'funnel' ? 'arts-unit' : wId
      expect(existsSync(resolve(PUBLIC, 'weapon-types', `${file}.webp`)), wId).toBe(true)
    }
  })

  it('catálogo de sets T4 (16 sets, 48 peças) e armas (72) tem slugs únicos e todas as imagens WebP', () => {
    expect(GEAR_SETS).toHaveLength(16)
    expect(new Set(GEAR_SETS.map((g) => g.slug)).size).toBe(GEAR_SETS.length)
    for (const g of GEAR_SETS) {
      expect(g.pieces).toHaveLength(3)
      for (const p of g.pieces) {
        expect(existsSync(resolve(PUBLIC, 'gear', `${g.slug}-${p.slot}.webp`)), `${g.slug}-${p.slot}`).toBe(true)
      }
    }

    expect(WEAPONS_CATALOG).toHaveLength(72)
    expect(new Set(WEAPONS_CATALOG.map((w) => w.slug)).size).toBe(WEAPONS_CATALOG.length)
    for (const w of WEAPONS_CATALOG) {
      expect(existsSync(resolve(PUBLIC, 'weapons', `${w.slug}.webp`)), w.name).toBe(true)
      expect(w.passiveR1.trim().length, w.name).toBeGreaterThan(10)
    }
  })

  it('os times usam operadores que existem, e os guias têm highlights, comparativos, Q&A, tabelas, links inline e vitrines válidos', () => {
    expect(GUIDES).toHaveLength(6)
    const slugSet = new Set(GUIDES.map((g) => g.slug))
    expect(slugSet.size).toBe(GUIDES.length)
    const staticRoutes = new Set(['#/endfield', '#/endfield/operadores', '#/endfield/times', '#/endfield/fabricas', '#/endfield/guias'])
    const checkHref = (href: string, label: string) => {
      expect(href.startsWith('#/'), `${label} -> ${href}`).toBe(true)
      if (staticRoutes.has(href)) return
      const gm = href.match(/^#\/endfield\/guias\/([^/]+)$/)
      if (gm) {
        expect(slugSet.has(gm[1]), `${label} -> ${href}`).toBe(true)
        return
      }
      const om = href.match(/^#\/endfield\/operadores\/([^/]+)$/)
      if (om) {
        expect(OPERATOR_BY_SLUG[om[1]], `${label} -> ${href}`).toBeDefined()
        return
      }
      throw new Error(`Rota inline Endfield não reconhecida em ${label}: ${href}`)
    }
    for (const t of TEAMS) {
      expect(t.members).toHaveLength(4)
      for (const [slug] of t.members) expect(OPERATOR_BY_SLUG[slug], `${t.name}: ${slug}`).toBeDefined()
    }
    for (const name of [...STARTER_TEAMS, ...Object.values(TEAM_PER_ELEMENT)]) expect(TEAM_BY_NAME[name], name).toBeDefined()
    const checkInline = (text: string, label: string) => {
      expect((text.match(/\*\*/g) ?? []).length % 2, `${label} ** desbalanceado`).toBe(0)
      expect((text.match(/`/g) ?? []).length % 2, `${label} \` desbalanceado`).toBe(0)
      const stripped = text.replace(/\[\[[^\]|]+\|#\/[^\]\s]+\]\]/g, '')
      expect(stripped.includes('[[') || stripped.includes(']]'), `${label} [[...]] malformado: ${text}`).toBe(false)
      walkRichTokens(parseRichTokens(text), (tok) => {
        if (tok.kind === 'link') {
          expect(tok.href, `${label} link sem href`).toBeTruthy()
          expect(tok.value.startsWith('#/'), `${label} rótulo cru de rota em link: ${tok.value}`).toBe(false)
          expect(/[*`[\]]/.test(tok.value), `${label} marcação vazada em link: ${tok.value}`).toBe(false)
          checkHref(tok.href!, label)
        } else if (tok.kind === 'code') {
          expect(
            tok.value.includes('*') || tok.value.includes('[[') || tok.value.includes(']]'),
            `${label} marcação vazada em código: ${tok.value}`,
          ).toBe(false)
        } else if (!tok.children) {
          expect(
            tok.value.includes('**') || tok.value.includes('`') || tok.value.includes('[[') || tok.value.includes(']]') || tok.value.includes('*'),
            `${label} marcação não interpretada em ${tok.kind}: ${tok.value}`,
          ).toBe(false)
        }
      })
    }
    for (const g of GUIDES) {
      expect(g.tag.trim().length, `${g.slug} tag`).toBeGreaterThan(2)
      expect(g.minutes, `${g.slug} minutes`).toBeGreaterThanOrEqual(5)
      expect(g.highlights.length, `${g.slug} highlights`).toBeGreaterThanOrEqual(3)
      for (const h of g.highlights) {
        expect(h.value.trim().length).toBeGreaterThan(0)
        expect(h.label.trim().length).toBeGreaterThan(2)
      }
      expect(g.sections.length, `${g.slug} sections`).toBeGreaterThanOrEqual(4)
      let compareCount = 0
      let qaCount = 0
      for (const s of g.sections) {
        expect(s.body.length, `${g.slug}/${s.title}`).toBeGreaterThan(0)
        for (const p of s.body) checkInline(p, `${g.slug}/${s.title}`)
        for (const li of s.list ?? []) checkInline(li, `${g.slug}/${s.title}`)
        for (const st of s.steps ?? []) checkInline(st.text, `${g.slug}/${s.title}`)
        if (s.table) {
          expect(s.table.head.length).toBeGreaterThanOrEqual(2)
          for (const row of s.table.rows) {
            expect(row.length, `${g.slug}/${s.title} table row`).toBe(s.table.head.length)
            for (const cell of row) checkInline(cell, `${g.slug}/${s.title} table`)
          }
          if (s.table.caption) checkInline(s.table.caption, `${g.slug}/${s.title} caption`)
        }
        if (s.compare) {
          compareCount++
          for (const side of [s.compare.left, s.compare.right]) {
            expect(side.label.trim().length).toBeGreaterThan(2)
            expect(side.points.length).toBeGreaterThanOrEqual(2)
            for (const pt of side.points) checkInline(pt, `${g.slug}/${s.title} compare`)
          }
          if (s.compare.verdict) checkInline(s.compare.verdict, `${g.slug}/${s.title} verdict`)
        }
        for (const c of s.callouts ?? []) {
          for (const bp of c.body) checkInline(bp, `${g.slug}/${c.title}`)
          for (const item of c.list ?? []) checkInline(item, `${g.slug}/${c.title}`)
        }
        for (const q of s.qa ?? []) {
          qaCount++
          expect(q.q.trim().length).toBeGreaterThan(8)
          expect(q.a.trim().length).toBeGreaterThan(20)
          checkInline(q.a, `${g.slug}/${s.title} qa`)
        }
        for (const lk of s.links ?? []) checkHref(lk.to, `${g.slug}/${s.title} link`)
        for (const name of s.teams ?? []) expect(TEAM_BY_NAME[name], name).toBeDefined()
        if (s.showcase) expect(['gear-sets', 'weapon-types']).toContain(s.showcase)
      }
      expect(compareCount, `${g.slug} precisa de pelo menos 1 comparativo`).toBeGreaterThanOrEqual(1)
      expect(qaCount, `${g.slug} precisa de pelo menos 1 Q&A`).toBeGreaterThanOrEqual(1)
    }
  })
})

