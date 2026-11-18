import { describe, expect, it } from 'vitest'
import { AGENTS } from '../data'
import kits from '../data/kits.json'
import { DISC_SETS, SET_BY_KEY } from '../sets'
import { AGENT_GUIDE_BY_KEY, AGENT_GUIDES } from './agentGuides'
import { ZZZ_GUIDES } from './guides'

const KITS = kits.agents as Record<string, { placeholder?: boolean }>

describe('guias e playbooks de Zenless Zone Zero', () => {
  it('cobre todos os 62 agentes com textos completos, sem marcações quebradas e selo provisório exato', () => {
    expect(AGENTS).toHaveLength(62)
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

      // todo delimitador ** precisa fechar no mesmo parágrafo
      for (const field of [guide.role, guide.abilityCondition, guide.coreMechanic, guide.howToPlay, guide.buildWhy]) {
        expect((field.match(/\*\*/g) ?? []).length % 2, `${agent.key} ** desbalanceado`).toBe(0)
      }

      const isPlaceholder = Boolean(KITS[agent.key]?.placeholder)
      expect(guide.provisional, `${agent.key} provisional`).toBe(isPlaceholder)
    }
  })

  it('tem os 4 guias do sistema válidos e cataloga todos os 30 sets de Drive Discs', () => {
    expect(ZZZ_GUIDES).toHaveLength(4)
    expect(new Set(ZZZ_GUIDES.map((g) => g.slug)).size).toBe(ZZZ_GUIDES.length)

    const listedSets = new Set<string>()
    for (const guide of ZZZ_GUIDES) {
      expect(guide.title.trim().length).toBeGreaterThan(5)
      expect(guide.lead.trim().length).toBeGreaterThan(15)
      expect(guide.sections.length).toBeGreaterThan(0)
      for (const sec of guide.sections) {
        expect(sec.body.length).toBeGreaterThan(0)
        for (const key of sec.sets ?? []) {
          expect(SET_BY_KEY[key], `${guide.slug} -> ${key}`).toBeDefined()
          listedSets.add(key)
        }
      }
    }

    // o guia de discos lista exatamente todos os 30 sets cadastrados no otimizador
    expect(listedSets.size).toBe(DISC_SETS.length)
  })
})
