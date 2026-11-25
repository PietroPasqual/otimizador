import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { parseRichTokens, walkRichTokens } from '../../hub/text'
import { CHARACTER_BY_SLUG, CHARACTERS } from './characters'
import { LIGHT_CONES, RELICS } from './equipment'
import { GUIDES } from './guides'
import { ELEMENTS, PATHS } from './meta'
import { analyzeStarRailTeam, calcSpeedMetrics, simulateCycle0Timeline } from './teamAnalyzer'

const PUBLIC = resolve(__dirname, '../../../public')

describe('dados de Honkai: Star Rail', () => {
  it('tem 93 personagens, 9 Caminhos e 7 guias com slugs únicos', () => {
    expect(CHARACTERS).toHaveLength(93)
    expect(new Set(CHARACTERS.map((c) => c.slug)).size).toBe(CHARACTERS.length)
    expect(Object.keys(PATHS)).toHaveLength(9)
    expect(GUIDES).toHaveLength(7)
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length)
  })

  it('referencia apenas Cones de Luz (do Caminho correto), Relíquias 4p e Planares 2p cadastrados, sem itens sem uso', () => {
    const usedCones = new Set<string>()
    const usedRelics = new Set<string>()

    for (const c of CHARACTERS) {
      expect(c.conePicks.filter((p) => p.best)).toHaveLength(1)
      expect(c.cavernPicks.filter((p) => p.best)).toHaveLength(1)
      expect(c.planarPicks.filter((p) => p.best)).toHaveLength(1)

      for (const p of c.conePicks) {
        expect(LIGHT_CONES).toHaveProperty([p.name])
        expect(LIGHT_CONES[p.name].path, `${c.slug} -> ${p.name}`).toBe(c.path)
        usedCones.add(p.name)
      }
      for (const p of c.cavernPicks) {
        expect(RELICS).toHaveProperty([p.name])
        expect(RELICS[p.name].kind, `${c.slug} cavern -> ${p.name}`).toBe('cavern')
        usedRelics.add(p.name)
      }
      for (const p of c.planarPicks) {
        expect(RELICS).toHaveProperty([p.name])
        expect(RELICS[p.name].kind, `${c.slug} planar -> ${p.name}`).toBe('planar')
        usedRelics.add(p.name)
      }
    }

    for (const name of Object.keys(LIGHT_CONES)) expect(usedCones.has(name), `cone sem uso: ${name}`).toBe(true)
    for (const name of Object.keys(RELICS)) expect(usedRelics.has(name), `relíquia sem uso: ${name}`).toBe(true)
  })

  it('tem 5 habilidades, 6 Eidolons, parceiros válidos e todos os .webp oficiais em disco', () => {
    expect(existsSync(resolve(PUBLIC, 'home/banner-star-rail.webp'))).toBe(true)
    for (const ui of ['logo', 'express-crest', 'pass', 'jade', 'pompom', 'warp', 'starfield', 'nebula']) {
      expect(existsSync(resolve(PUBLIC, `starrail/ui/${ui}.webp`)), `ui ${ui}`).toBe(true)
    }
    for (const el of Object.values(ELEMENTS)) {
      expect(existsSync(resolve(PUBLIC, `starrail/elements/${el.icon}.webp`))).toBe(true)
    }
    for (const pt of Object.values(PATHS)) {
      expect(existsSync(resolve(PUBLIC, `starrail/paths/${pt.icon}.webp`))).toBe(true)
    }
    for (const [name, info] of Object.entries(RELICS)) {
      expect(existsSync(resolve(PUBLIC, `starrail/relics/${info.icon}.webp`)), `relíquia ${name}`).toBe(true)
    }
    for (const [name, info] of Object.entries(LIGHT_CONES)) {
      expect(existsSync(resolve(PUBLIC, `starrail/cones/${info.icon}.webp`)), `cone ${name}`).toBe(true)
    }
    for (const c of CHARACTERS) {
      expect(c.skills).toHaveLength(5)
      expect(c.eidolons).toHaveLength(6)
      expect(existsSync(resolve(PUBLIC, `starrail/art/${c.slug}.webp`))).toBe(true)
      expect(existsSync(resolve(PUBLIC, `starrail/cards/${c.slug}.webp`))).toBe(true)
      expect(existsSync(resolve(PUBLIC, `starrail/avatars/${c.slug}.webp`))).toBe(true)
      for (const p of c.partners) {
        expect(p.slug).not.toBe(c.slug)
        expect(CHARACTER_BY_SLUG).toHaveProperty([p.slug])
      }
      for (const av of c.avoid ?? []) {
        expect(av.slug).not.toBe(c.slug)
        expect(CHARACTER_BY_SLUG).toHaveProperty([av.slug])
      }
    }
  })

  it('valida todos os 7 guias, vitrines visuais e links inline com zero marcação vazada', () => {
    const slugSet = new Set(GUIDES.map((g) => g.slug))
    const staticRoutes = new Set(['#/star-rail', '#/star-rail/personagens', '#/star-rail/equipamentos', '#/star-rail/times', '#/star-rail/guias'])
    const checkHref = (href: string, label: string) => {
      expect(href.startsWith('#/'), `${label} -> ${href}`).toBe(true)
      if (staticRoutes.has(href)) return
      const gm = href.match(/^#\/star-rail\/guias\/([^/]+)$/)
      if (gm) {
        expect(slugSet.has(gm[1]), `${label} -> ${href}`).toBe(true)
        return
      }
      const cm = href.match(/^#\/star-rail\/personagens\/([^/]+)$/)
      if (cm) {
        expect(CHARACTER_BY_SLUG[cm[1]], `${label} -> ${href}`).toBeDefined()
        return
      }
      throw new Error(`Rota inline Star Rail não reconhecida em ${label}: ${href}`)
    }
    const checkInline = (text: string, label: string) => {
      expect((text.match(/\*\*/g) ?? []).length % 2, `${label} ** desbalanceado`).toBe(0)
      expect((text.match(/`/g) ?? []).length % 2, `${label} \` desbalanceado`).toBe(0)
      const stripped = text.replace(/\[\[[^\]|]+\|#\/[^\]\s]+\]\]/g, '')
      expect(stripped.includes('[[') || stripped.includes(']]'), `${label} [[...]] malformado: ${text}`).toBe(false)
      walkRichTokens(parseRichTokens(text), (tok) => {
        if (tok.kind === 'link') {
          expect(tok.href, `${label} link sem href`).toBeTruthy()
          expect(tok.value.startsWith('#/'), `${label} rótulo cru de rota: ${tok.value}`).toBe(false)
          expect(/[*`[\]]/.test(tok.value), `${label} marcação vazada em link: ${tok.value}`).toBe(false)
          checkHref(tok.href!, label)
        } else if (!tok.children && tok.kind !== 'code') {
          expect(
            tok.value.includes('**') || tok.value.includes('`') || tok.value.includes('[[') || tok.value.includes(']]'),
            `${label} marcação vazada: ${tok.value}`,
          ).toBe(false)
        }
      })
    }

    for (const g of GUIDES) {
      expect(g.highlights.length).toBeGreaterThanOrEqual(4)
      let compares = 0
      let qas = 0
      for (const b of g.blocks) {
        for (const p of b.p ?? []) checkInline(p, g.slug)
        for (const li of b.list ?? []) checkInline(li, g.slug)
        for (const st of b.steps ?? []) checkInline(st.text, g.slug)
        if (b.table) {
          for (const r of b.table.rows) {
            expect(r).toHaveLength(b.table.head.length)
            for (const c of r) checkInline(c, g.slug)
          }
          if (b.table.caption) checkInline(b.table.caption, g.slug)
        }
        if (b.compare) {
          compares++
          for (const side of [b.compare.left, b.compare.right]) {
            for (const pt of side.points) checkInline(pt, g.slug)
          }
          if (b.compare.verdict) checkInline(b.compare.verdict, g.slug)
        }
        for (const c of b.callouts ?? []) {
          for (const cp of c.p) checkInline(cp, g.slug)
          for (const cl of c.list ?? []) checkInline(cl, g.slug)
        }
        for (const q of b.qa ?? []) {
          qas++
          checkInline(q.a, g.slug)
        }
        for (const lk of b.links ?? []) checkHref(lk.to, g.slug)
        for (const rName of b.relics ?? []) expect(RELICS).toHaveProperty([rName])
        for (const cName of b.cones ?? []) expect(LIGHT_CONES).toHaveProperty([cName])
        for (const tm of b.teams ?? []) {
          expect(tm.slots).toHaveLength(4)
          for (const slug of tm.slots) expect(CHARACTER_BY_SLUG[slug], `${g.slug} team ${tm.name} -> ${slug}`).toBeDefined()
        }
      }
      expect(compares, `compare em ${g.slug}`).toBeGreaterThanOrEqual(1)
      expect(qas, `qa em ${g.slug}`).toBeGreaterThanOrEqual(2)
    }

    for (const c of CHARACTERS) {
      checkInline(c.verdict, `${c.slug}.verdict`)
      checkInline(c.howTo, `${c.slug}.howTo`)
      for (const [, why] of c.rotation) checkInline(why, `${c.slug}.rotation`)
      for (const s of c.skills) checkInline(s.text, `${c.slug}.skills.${s.name}`)
      for (const p of c.conePicks) checkInline(p.why, `${c.slug}.cone.${p.name}`)
      for (const p of c.cavernPicks) checkInline(p.why, `${c.slug}.cavern.${p.name}`)
      for (const p of c.planarPicks) checkInline(p.why, `${c.slug}.planar.${p.name}`)
      for (const s of c.strengths) checkInline(s, `${c.slug}.strengths`)
      for (const s of c.weaknesses) checkInline(s, `${c.slug}.weaknesses`)
      for (const p of c.partners) checkInline(p.why, `${c.slug}.partners.${p.slug}`)
      for (const p of c.avoid ?? []) checkInline(p.why, `${c.slug}.avoid.${p.slug}`)
      for (const [name, text] of c.eidolons) checkInline(text, `${c.slug}.${name}`)
      checkInline(c.about, `${c.slug}.about`)
    }
  })

  it('calcula Action Value, linha do tempo do Ciclo 0 e analisa times modernos corretamente', () => {
    const m134 = calcSpeedMetrics(134)
    expect(m134.actionsCycle0).toBe(2)
    expect(m134.actions4Cycles).toBe(6)

    const m160 = calcSpeedMetrics(160)
    expect(m160.av).toBe(62.5)
    expect(m160.actions2Cycles).toBe(4)

    const c0 = simulateCycle0Timeline(135, 134, true)
    expect(c0.filter((e) => e.actor === 'dps')).toHaveLength(4)

    const acheronJiaoqiu = analyzeStarRailTeam(['acheron', 'jiaoqiu', 'pela', 'aventurine'])
    expect(acheronJiaoqiu.checks.some((c) => c.kind === 'ok' && c.title.includes('O Abismo'))).toBe(true)

    const castoriceHyacine = analyzeStarRailTeam(['castorice', 'hyacine', 'tribbie', 'cyrene'])
    expect(castoriceHyacine.checks.some((c) => c.kind === 'ok' && c.title.includes('Novo Broto'))).toBe(true)
    expect(castoriceHyacine.checks.some((c) => c.kind === 'ok' && c.title.includes('Sustentação'))).toBe(true)

    const territoryConflict = analyzeStarRailTeam(['castorice', 'phainon', 'sunday', 'hyacine'])
    expect(territoryConflict.checks.some((c) => c.kind === 'warn' && c.title.includes('Território'))).toBe(true)

    const exoBreak = analyzeStarRailTeam(['firefly', 'fugue', 'ruan-mei', 'lingsha'])
    expect(exoBreak.checks.some((c) => c.kind === 'ok' && c.title.includes('Exo-Tenacidade'))).toBe(true)

    const castoriceBad = analyzeStarRailTeam(['castorice', 'sunday', 'ruan-mei', 'aventurine'])
    expect(castoriceBad.conflicts.length).toBeGreaterThan(0)
    expect(castoriceBad.checks.some((c) => c.kind === 'warn' && c.title.includes('Castorice'))).toBe(true)
  })
})
