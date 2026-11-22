import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseRichTokens, walkRichTokens } from '../../hub/text'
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

  it('tem os 6 guias completos com highlights, comparativos, Q&A, tabelas, callouts, links inline e marcações válidas', () => {
    expect(GUIDES).toHaveLength(6)
    const slugSet = new Set(GUIDES.map((g) => g.slug))
    const staticRoutes = new Set(['#/silver-palace', '#/silver-palace/personagens', '#/silver-palace/times', '#/silver-palace/guias'])
    const checkHref = (href: string, label: string) => {
      expect(href.startsWith('#/'), `${label} -> ${href}`).toBe(true)
      if (staticRoutes.has(href)) return
      const gm = href.match(/^#\/silver-palace\/guias\/([^/]+)$/)
      if (gm) {
        expect(slugSet.has(gm[1]), `${label} -> ${href}`).toBe(true)
        return
      }
      const cm = href.match(/^#\/silver-palace\/personagens\/([^/]+)$/)
      if (cm) {
        expect(CHARACTER_BY_SLUG[cm[1]], `${label} -> ${href}`).toBeDefined()
        return
      }
      throw new Error(`Rota inline Silver Palace não reconhecida em ${label}: ${href}`)
    }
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
      expect(g.blocks.length, `${g.slug} blocks`).toBeGreaterThanOrEqual(4)
      let compareCount = 0
      let qaCount = 0
      for (const b of g.blocks) {
        for (const p of b.p ?? []) checkInline(p, `${g.slug}/${b.h ?? 'intro'}`)
        for (const li of b.list ?? []) checkInline(li, `${g.slug}/${b.h ?? 'intro'}`)
        for (const st of b.steps ?? []) checkInline(st.text, `${g.slug}/${b.h ?? 'intro'}`)
        if (b.table) {
          expect(b.table.head.length).toBeGreaterThanOrEqual(2)
          for (const row of b.table.rows) {
            expect(row.length, `${g.slug}/${b.h ?? 'table'} row`).toBe(b.table.head.length)
            for (const cell of row) checkInline(cell, `${g.slug}/${b.h ?? 'table'}`)
          }
          if (b.table.caption) checkInline(b.table.caption, `${g.slug}/${b.h ?? 'table'} caption`)
        }
        if (b.compare) {
          compareCount++
          for (const side of [b.compare.left, b.compare.right]) {
            expect(side.label.trim().length).toBeGreaterThan(2)
            expect(side.points.length).toBeGreaterThanOrEqual(2)
            for (const pt of side.points) checkInline(pt, `${g.slug}/${b.h ?? 'compare'}`)
          }
          if (b.compare.verdict) checkInline(b.compare.verdict, `${g.slug}/${b.h ?? 'verdict'}`)
        }
        for (const c of b.callouts ?? []) {
          for (const cp of c.p) checkInline(cp, `${g.slug}/${c.title}`)
          for (const item of c.list ?? []) checkInline(item, `${g.slug}/${c.title}`)
        }
        for (const q of b.qa ?? []) {
          qaCount++
          expect(q.q.trim().length).toBeGreaterThan(8)
          expect(q.a.trim().length).toBeGreaterThan(20)
          checkInline(q.a, `${g.slug}/${b.h ?? 'qa'}`)
        }
        for (const lk of b.links ?? []) checkHref(lk.to, `${g.slug}/${b.h ?? 'link'}`)
      }
      expect(compareCount, `${g.slug} precisa de pelo menos 1 comparativo`).toBeGreaterThanOrEqual(1)
      expect(qaCount, `${g.slug} precisa de pelo menos 1 Q&A`).toBeGreaterThanOrEqual(1)
    }
  })
})
