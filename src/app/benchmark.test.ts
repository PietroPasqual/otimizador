import { describe, expect, it } from 'vitest'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import { useStore } from '../state/store'
import { BENCH_ENEMY, benchmarkScenario, benchStatsFor } from './benchmark'
import { evaluateAgent } from './evaluate'

const base = () => useStore.getState()

describe('cenário de referência da avaliação de builds', () => {
  it('o inimigo é fixo (DEF 953, sem resistência, atordoado), não o do otimizador', () => {
    const s = { ...base(), enemy: { def: 0, res: 0.5, stunned: false, stunMultiplier: 100 } }
    const sc = benchmarkScenario(s, 'Ellen')
    expect(sc.enemy).toEqual(BENCH_ENEMY)
    expect(sc.enemy).toMatchObject({ def: 953, res: 0, stunned: true, stunMultiplier: 150 })
    expect(sc.mode).toBe('team')
  })

  it('os colegas têm stats fixos da build de benchmark, que não dependem dos discos da conta', () => {
    const inv = sampleInventory(3)
    const a = { ...base(), discs: [] as typeof inv.discs }
    const b = { ...base(), discs: inv.discs }
    const ta = benchmarkScenario(a, 'Ellen').teammates
    const tb = benchmarkScenario(b, 'Ellen').teammates
    expect(ta.length).toBe(2)
    expect(tb.map((t) => t.manual)).toEqual(ta.map((t) => t.manual))
    for (const t of ta) {
      expect(t.source).toBe('manual')
      expect(t.manual.atk).toBeGreaterThan(1000)
      expect(t.manual.crit_).toBeGreaterThan(0.2)
    }
  })

  it('o agente avaliado sai do time quando é um dos colegas de referência', () => {
    const sc = benchmarkScenario(base(), 'Lycaon')
    expect(sc.teammates.map((t) => t.agentKey)).toEqual(['AstraYao'])
  })

  it('a nota de um agente não muda com os discos que os colegas têm na conta', () => {
    const inv = sampleInventory(5)
    const ellen = inv.discs.filter((d) => d.location === 'Ellen')
    expect(ellen.length).toBeGreaterThan(0)
    const withOthers = evaluateAgent({ ...base(), discs: inv.discs }, 'Ellen')
    const onlyEllen = evaluateAgent({ ...base(), discs: ellen }, 'Ellen')
    expect(withOthers.score!.normalized).toBeCloseTo(onlyEllen.score!.normalized, 9)
  })

  it('stats de benchmark de um agente de suporte: ATK e Taxa Crít. razoáveis e set de time só se tiver', () => {
    const b = benchStatsFor(base(), 'AstraYao', null)
    expect(b.stats.atkInitial).toBeGreaterThan(1500)
    expect(b.stats.crit_).toBeLessThanOrEqual(1.5)
  })

  it('os bônus do Bangboo entram no cenário como buffs e aumentam o dano', () => {
    const inv = sampleInventory(5)
    const discs = inv.discs.filter((d) => d.location === 'Ellen')
    const none = evaluateAgent({ ...base(), discs }, 'Ellen')
    const withBb = { ...base(), discs, benchBangboo: { name: 'Teste', buffs: [{ id: 'x', label: 'ATK', stat: 'c_atk_' as const, value: 0.3 }] } }
    const sc = benchmarkScenario(withBb, 'Ellen')
    expect(sc.manualBuffs.map((b) => b.label)).toEqual(['Bangboo Teste: ATK'])
    expect(evaluateAgent(withBb, 'Ellen').detail!.total).toBeGreaterThan(none.detail!.total * 1.05)
  })
})
