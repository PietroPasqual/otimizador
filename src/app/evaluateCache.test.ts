import { describe, expect, it } from 'vitest'
import { AGENTS } from '../games/zzz/data'
import { accountProgress } from '../games/zzz/level'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import { type AppState, useStore } from '../state/store'
import { evaluateAgent, evaluateAgentCached, evaluationKey, peekEvaluation } from './evaluate'

const inv = sampleInventory(4242)
const agents = [...new Set(inv.discs.map((d) => d.location).filter((x): x is string => !!x))].slice(0, 3)
// nenhum dos agentes testados fica selecionado (o selecionado usa o W-Engine do campo wengineKey, não o do mapa)
const outsider = AGENTS.find((a) => !agents.includes(a.key))!.key
const base = (): AppState => ({ ...useStore.getState(), discs: inv.discs, wengineByAgent: inv.wengineByAgent, progressByAgent: {}, agentKey: outsider, wengineKey: null })
const total = (s: AppState, k: string) => evaluateAgentCached(s, k).detail?.total

describe('cache da avaliação de agentes', () => {
  it('dá o mesmo resultado que a avaliação sem cache, com o agente selecionado ou não', () => {
    for (const k of agents) {
      const s = { ...base(), agentKey: agents[0] }
      expect(total(s, k)).toBeCloseTo(evaluateAgent(s, k).detail!.total, 6)
      expect(evaluateAgentCached(s, k).score?.normalized).toBeCloseTo(evaluateAgent(s, k).score!.normalized, 9)
    }
  })

  it('trocar o agente selecionado não muda a chave dos outros (a troca de agente é só leitura do cache)', () => {
    const [a, b, c] = agents
    const s = base()
    const sel = (k: string) => ({ ...s, agentKey: k, wengineKey: s.wengineByAgent[k] ?? null })
    expect(evaluationKey(sel(a), c)).toBe(evaluationKey(sel(b), c))
    evaluateAgentCached(sel(a), c)
    expect(peekEvaluation(sel(b), c)).toBeDefined()
  })

  it('mindscape, W-Engine, discos e combo do agente invalidam a nota dele (e só a dele, no caso de mindscape)', () => {
    const [a, b] = agents
    const s = base()
    const keyA = evaluationKey(s, a)
    const keyB = evaluationKey(s, b)
    const m2 = { ...s, progressByAgent: { [a]: accountProgress(2, 1) } }
    expect(evaluationKey(m2, a)).not.toBe(keyA)
    expect(evaluationKey(m2, b)).toBe(keyB)
    expect(total(m2, a)).toBeCloseTo(evaluateAgent(m2, a).detail!.total, 6)

    const otherWe = { ...s, wengineByAgent: { ...s.wengineByAgent, [a]: 'SteelCushion' } }
    expect(evaluationKey(otherWe, a)).not.toBe(keyA)
    expect(total(otherWe, a)).toBeCloseTo(evaluateAgent(otherWe, a).detail!.total, 6)

    const fewerDiscs = { ...s, discs: s.discs.filter((d) => !(d.location === a && d.slotKey === '1')) }
    expect(evaluationKey(fewerDiscs, a)).not.toBe(keyA)
    expect(evaluationKey(fewerDiscs, b)).toBe(keyB)
    expect(total(fewerDiscs, a)).toBeCloseTo(evaluateAgent(fewerDiscs, a).detail!.total, 6)

    const rows = s.rowsByAgent[a]
    const changedRows = { ...s, rowsByAgent: { ...s.rowsByAgent, [a]: [...(rows ?? []), { id: 'x', label: 'Extra', kind: 'standard' as const, damageType: 'basic' as const, attribute: 'agent' as const, scaling: 'atk' as const, multiplier: 900, count: 3 }] } }
    expect(evaluationKey(changedRows, a)).not.toBe(keyA)

    // opções do cenário que mudam a nota de todos
    for (const patch of [{ energyLimit: !s.energyLimit }, { stunModel: !s.stunModel }, { stunBar: s.stunBar + 1 }, { stunWindow: s.stunWindow + 1 }]) {
      expect(evaluationKey({ ...s, ...patch }, a)).not.toBe(keyA)
    }
  })

  it('mudar filtros do otimizador não invalida evaluationKey', () => {
    const [a] = agents
    const s = base()
    const keyBefore = evaluationKey(s, a)
    const changedFilters = { ...s, filters: { ...s.filters, onlyS: !s.filters.onlyS, minLevel: 15, setFour: 'WoodpeckerElectro' } }
    expect(evaluationKey(changedFilters, a)).toBe(keyBefore)
  })

  it('benchStatsFor não devolve referência obsoleta quando critMode ou condValues mudam', async () => {
    const { benchStatsFor } = await import('./benchmark')
    const s = base()
    const b1 = benchStatsFor(s, 'Ellen', 'DeepSeaVisitor')
    const b2 = benchStatsFor({ ...s, critMode: 'crit' }, 'Ellen', 'DeepSeaVisitor')
    const b3 = benchStatsFor({ ...s, condValues: { ...s.condValues, customFlag: 1 } }, 'Ellen', 'DeepSeaVisitor')
    expect(b2).not.toBe(b1)
    expect(b3).not.toBe(b1)
    // mesma entrada volta o mesmo objeto em cache
    expect(benchStatsFor(s, 'Ellen', 'DeepSeaVisitor')).toBe(b1)
  })
})

