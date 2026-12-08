import { describe, expect, it } from 'vitest'
import { parseRichTokens, walkRichTokens } from '../../../hub/text'
import { AGENTS } from '../data'
import kits from '../data/kits.json'
import { DISC_SETS, SET_BY_KEY } from '../sets'
import { AGENT_GUIDE_BY_KEY, AGENT_GUIDES } from './agentGuides'
import { ZZZ_GUIDE_BY_SLUG, ZZZ_GUIDES } from './guides'

const KITS = kits.agents as Record<string, { placeholder?: boolean }>

const VALID_ZZZ_AGENT_SLUGS = new Set(AGENTS.map((a) => a.key.toLowerCase()))
const VALID_ZZZ_STATIC_ROUTES = new Set(['#/avaliar', '#/otimizar', '#/discos', '#/zzz/agentes', '#/zzz/w-engines', '#/zzz/guias'])

function assertValidZzzHref(href: string, label: string) {
  expect(href.startsWith('#/'), `${label} -> ${href}`).toBe(true)
  if (VALID_ZZZ_STATIC_ROUTES.has(href)) return
  const guideMatch = href.match(/^#\/zzz\/guias\/([^/]+)$/)
  if (guideMatch) {
    expect(ZZZ_GUIDE_BY_SLUG[guideMatch[1]], `${label} -> ${href}`).toBeDefined()
    return
  }
  const agentMatch = href.match(/^#\/zzz\/agentes\/([^/]+)$/)
  if (agentMatch) {
    expect(VALID_ZZZ_AGENT_SLUGS.has(agentMatch[1]), `${label} -> ${href}`).toBe(true)
    return
  }
  throw new Error(`Rota inline ZZZ não reconhecida em ${label}: ${href}`)
}

function assertBalancedInline(text: string, label: string, validateLinks = false) {
  expect((text.match(/\*\*/g) ?? []).length % 2, `${label} ** desbalanceado`).toBe(0)
  expect((text.match(/`/g) ?? []).length % 2, `${label} \` desbalanceado`).toBe(0)
  const strippedLinks = text.replace(/\[\[[^\]|]+\|#\/[^\]\s]+\]\]/g, '')
  expect(strippedLinks.includes('[[') || strippedLinks.includes(']]'), `${label} [[...]] malformado: ${text}`).toBe(false)
  walkRichTokens(parseRichTokens(text), (tok) => {
    if (tok.kind === 'link') {
      expect(tok.href, `${label} link sem href`).toBeTruthy()
      expect(tok.value.startsWith('#/'), `${label} rótulo cru de rota em link: ${tok.value}`).toBe(false)
      expect(/[*`[\]]/.test(tok.value), `${label} marcação vazada em link: ${tok.value}`).toBe(false)
      if (validateLinks) assertValidZzzHref(tok.href!, label)
    } else if (tok.kind === 'code') {
      expect(
        tok.value.includes('*') || tok.value.includes('[[') || tok.value.includes(']]'),
        `${label} marcação vazada em código: ${tok.value}`,
      ).toBe(false)
    } else if (!tok.children) {
      expect(
        tok.value.includes('**') || tok.value.includes('`') || tok.value.includes('[[') || tok.value.includes(']]'),
        `${label} marcação não interpretada em ${tok.kind}: ${tok.value}`,
      ).toBe(false)
    }
  })
}

describe('guias e playbooks de Zenless Zone Zero', () => {
  it('cobre todos os 64 agentes com textos completos, sem marcações quebradas e selo provisório exato', () => {
    expect(AGENTS).toHaveLength(64)
    expect(AGENT_GUIDES).toHaveLength(AGENTS.length)
    expect(new Set(AGENT_GUIDES.map((g) => g.key)).size).toBe(AGENTS.length)

    for (const agent of AGENTS) {
      const guide = AGENT_GUIDE_BY_KEY[agent.key]
      expect(guide, agent.key).toBeDefined()
      expect(guide.role.trim().length, `${agent.key} role`).toBeGreaterThan(10)
      expect(guide.abilityCondition.trim().length, `${agent.key} abilityCondition`).toBeGreaterThan(10)
      expect(guide.coreMechanic.trim().length, `${agent.key} coreMechanic`).toBeGreaterThan(30)
      expect(guide.howToPlay.trim().length, `${agent.key} howToPlay`).toBeGreaterThan(30)
      expect(guide.buildWhy.trim().length, `${agent.key} buildWhy`).toBeGreaterThan(30)

      for (const field of [guide.role, guide.abilityCondition, guide.coreMechanic, guide.howToPlay, guide.buildWhy]) {
        assertBalancedInline(field, agent.key)
      }

      const isPlaceholder = Boolean(KITS[agent.key]?.placeholder)
      expect(guide.provisional, `${agent.key} provisional`).toBe(isPlaceholder)
    }
  })

  it('tem os 6 guias do sistema completos com highlights, comparativos, Q&A, tabelas, links inline válidos e todos os 30 sets', () => {
    expect(ZZZ_GUIDES).toHaveLength(6)
    expect(new Set(ZZZ_GUIDES.map((g) => g.slug)).size).toBe(ZZZ_GUIDES.length)

    const listedSets = new Set<string>()
    for (const guide of ZZZ_GUIDES) {
      expect(guide.title.trim().length).toBeGreaterThan(5)
      expect(guide.lead.trim().length).toBeGreaterThan(30)
      expect(guide.tag.trim().length).toBeGreaterThan(2)
      expect(guide.minutes).toBeGreaterThanOrEqual(5)
      expect(guide.highlights.length, `${guide.slug} highlights`).toBeGreaterThanOrEqual(3)
      for (const h of guide.highlights) {
        expect(h.value.trim().length).toBeGreaterThan(0)
        expect(h.label.trim().length).toBeGreaterThan(2)
      }
      expect(guide.sections.length).toBeGreaterThanOrEqual(4)
      let compareCount = 0
      let qaCount = 0
      for (const sec of guide.sections) {
        expect(sec.body.length).toBeGreaterThan(0)
        for (const p of sec.body) assertBalancedInline(p, `${guide.slug}/${sec.title}`, true)
        for (const li of sec.list ?? []) assertBalancedInline(li, `${guide.slug}/${sec.title} list`, true)
        for (const st of sec.steps ?? []) {
          expect(st.title.trim().length).toBeGreaterThan(3)
          assertBalancedInline(st.text, `${guide.slug}/${sec.title} step`, true)
        }
        if (sec.table) {
          expect(sec.table.head.length).toBeGreaterThanOrEqual(2)
          expect(sec.table.rows.length).toBeGreaterThan(0)
          for (const row of sec.table.rows) {
            expect(row.length, `${guide.slug}/${sec.title} table row`).toBe(sec.table.head.length)
            for (const cell of row) assertBalancedInline(cell, `${guide.slug}/${sec.title} table`, true)
          }
          if (sec.table.caption) assertBalancedInline(sec.table.caption, `${guide.slug}/${sec.title} caption`, true)
        }
        if (sec.compare) {
          compareCount++
          for (const side of [sec.compare.left, sec.compare.right]) {
            expect(side.label.trim().length).toBeGreaterThan(2)
            expect(side.points.length).toBeGreaterThanOrEqual(2)
            for (const pt of side.points) assertBalancedInline(pt, `${guide.slug}/${sec.title} compare`, true)
          }
          if (sec.compare.verdict) assertBalancedInline(sec.compare.verdict, `${guide.slug}/${sec.title} verdict`, true)
        }
        for (const c of sec.callouts ?? []) {
          expect(c.body.length).toBeGreaterThan(0)
          for (const bp of c.body) assertBalancedInline(bp, `${guide.slug}/${c.title}`, true)
          for (const item of c.list ?? []) assertBalancedInline(item, `${guide.slug}/${c.title}`, true)
        }
        for (const q of sec.qa ?? []) {
          qaCount++
          expect(q.q.trim().length).toBeGreaterThan(8)
          expect(q.a.trim().length).toBeGreaterThan(20)
          assertBalancedInline(q.a, `${guide.slug}/${sec.title} qa`, true)
        }
        for (const lk of sec.links ?? []) assertValidZzzHref(lk.to, `${guide.slug}/${sec.title} link`)
        for (const key of sec.sets ?? []) {
          expect(SET_BY_KEY[key], `${guide.slug} -> ${key}`).toBeDefined()
          listedSets.add(key)
        }
      }
      expect(compareCount, `${guide.slug} precisa de pelo menos 1 comparativo`).toBeGreaterThanOrEqual(1)
      expect(qaCount, `${guide.slug} precisa de pelo menos 1 Q&A`).toBeGreaterThanOrEqual(1)
    }

    // o guia de discos lista exatamente todos os 30 sets cadastrados no otimizador
    expect(listedSets.size).toBe(DISC_SETS.length)
  })

  it('parseRichTokens separa negrito, itálico, código e links internos (incluindo aninhamentos) sem corromper texto comum', () => {
    expect(parseRichTokens('Texto puro com 4★ e 2 × 3')).toEqual([{ kind: 'text', value: 'Texto puro com 4★ e 2 × 3' }])
    expect(parseRichTokens('Use [[Miyabi|#/zzz/agentes/miyabi]] com **ATK%**, *Quenched* e `794 / DEF`.')).toEqual([
      { kind: 'text', value: 'Use ' },
      { kind: 'link', value: 'Miyabi', href: '#/zzz/agentes/miyabi' },
      { kind: 'text', value: ' com ' },
      { kind: 'strong', value: 'ATK%' },
      { kind: 'text', value: ', ' },
      { kind: 'em', value: 'Quenched' },
      { kind: 'text', value: ' e ' },
      { kind: 'code', value: '794 / DEF' },
      { kind: 'text', value: '.' },
    ])
    expect(parseRichTokens('**Armeiro ([[Claret|#/zzz/agentes/claret]]):** e **`+50%`!**')).toEqual([
      {
        kind: 'strong',
        value: 'Armeiro ([[Claret|#/zzz/agentes/claret]]):',
        children: [
          { kind: 'text', value: 'Armeiro (' },
          { kind: 'link', value: 'Claret', href: '#/zzz/agentes/claret' },
          { kind: 'text', value: '):' },
        ],
      },
      { kind: 'text', value: ' e ' },
      {
        kind: 'strong',
        value: '`+50%`!',
        children: [
          { kind: 'code', value: '+50%' },
          { kind: 'text', value: '!' },
        ],
      },
    ])
    expect(parseRichTokens('Use ***The Red Shoes*** e **pausa o tempo do *Quenched***!')).toEqual([
      { kind: 'text', value: 'Use ' },
      { kind: 'strong', value: 'The Red Shoes', children: [{ kind: 'em', value: 'The Red Shoes' }] },
      { kind: 'text', value: ' e ' },
      {
        kind: 'strong',
        value: 'pausa o tempo do *Quenched*',
        children: [
          { kind: 'text', value: 'pausa o tempo do ' },
          { kind: 'em', value: 'Quenched' },
        ],
      },
      { kind: 'text', value: '!' },
    ])
  })
})
