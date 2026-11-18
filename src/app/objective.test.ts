import { describe, expect, it } from 'vitest'
import { searchAll } from '../core/solver/bnb'
import { pruneDominated, sortCandidates } from '../core/solver/reduce'
import type { Evaluator } from '../core/types'
import { compileZzz, F, surrogatePoint } from '../games/zzz/calc'
import { prepareZzz } from '../games/zzz/problem'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import { emptyManualStats } from '../games/zzz/team'
import { type AppState, useStore } from '../state/store'
import { buildInput, optimizerForcedMates, teamContext, wantsTeamObjective } from './optimize'
import { teamValueWeights } from './teamValue'

// inventário pequeno (8 discos por slot): a busca sem o limite linear, usada de referência, é exaustiva
const bySlot = new Map<string, number>()
const inv = { discs: sampleInventory(3).discs.filter((d) => { const n = (bySlot.get(d.slotKey) ?? 0) + 1; bySlot.set(d.slotKey, n); return n <= 8 }) }
const stateFor = (agentKey: string, patch: Partial<AppState['filters']> = {}): AppState => {
  useStore.getState().setAgent(agentKey) // cria o combo padrão do agente
  return stateWith(agentKey, patch)
}
const stateWith = (agentKey: string, patch: Partial<AppState['filters']>): AppState => ({
  ...useStore.getState(),
  discs: inv.discs,
  agentKey,
  wengineKey: null,
  filters: { ...useStore.getState().filters, setFour: null, mains: {}, ...patch },
})

describe('objetivo por função (Valor no time)', () => {
  it('automático: Valor no time para suporte, atordoamento e defesa; dano próprio para os outros', () => {
    expect(wantsTeamObjective(stateFor('AstraYao'))).toBe(true)
    expect(wantsTeamObjective(stateFor('NangongYu'))).toBe(true)
    expect(wantsTeamObjective(stateFor('Ellen'))).toBe(false)
    expect(wantsTeamObjective(stateFor('AstraYao', { objective: 'self' }))).toBe(false)
  })

  it('pesos do objetivo substituto: só para as funções de time, positivos e só nos stats que rendem', () => {
    const w = teamValueWeights(stateFor('AstraYao'), 'AstraYao')!
    expect(w).toBeTruthy()
    expect(w.weights.length).toBeGreaterThan(0)
    expect(w.weights.every((x) => x.w > 0)).toBe(true)
    expect(teamValueWeights(stateFor('Ellen'), 'Ellen')).toBeNull()
  })

  it('passo percentual de diferença finita: Rina mede PEN% sem estourar o teto de 96% e Trigger valoriza Taxa Crít. acima de Dano Crít.', () => {
    const rina = teamValueWeights(stateFor('Rina'), 'Rina')!
    expect(rina).toBeTruthy()
    const penW = rina.weights.find((x) => x.f === F.pen_)?.w ?? 0
    expect(penW).toBeGreaterThan(0)

    const trig = teamValueWeights(stateFor('Trigger'), 'Trigger')!
    expect(trig).toBeTruthy()
    const cr = trig.weights.find((x) => x.f === F.crit_)?.w ?? 0
    const cd = trig.weights.find((x) => x.f === F.crit_dmg_)?.w ?? 0
    expect(cr).toBeGreaterThan(cd)
  })

  it('equipe do otimizador: quando mode === "team" tem um atacante, Valor no time otimiza para ele; em solo usa a regra', () => {
    const solo = stateFor('AstraYao')
    expect(optimizerForcedMates(solo)).toBeUndefined()

    const noCarry: AppState = {
      ...solo,
      mode: 'team',
      teammates: [
        { agentKey: 'Lycaon', wengineKey: null, source: 'manual', manual: emptyManualStats(), manualFourSet: null },
        { agentKey: 'Soukaku', wengineKey: null, source: 'manual', manual: emptyManualStats(), manualFourSet: null },
      ],
    }
    expect(optimizerForcedMates(noCarry)).toBeUndefined()

    const withMiyabi: AppState = {
      ...solo,
      mode: 'team',
      teammates: [
        { agentKey: 'Miyabi', wengineKey: null, source: 'manual', manual: emptyManualStats(), manualFourSet: null },
        { agentKey: 'Lycaon', wengineKey: null, source: 'manual', manual: emptyManualStats(), manualFourSet: null },
      ],
    }
    const forced = optimizerForcedMates(withMiyabi)
    expect(forced).toEqual({ carry: 'Miyabi', other: 'Lycaon' })
    const tw = teamValueWeights(withMiyabi, 'AstraYao', { forced })!
    expect(tw.carryKey).toBe('Miyabi')
  })

  it('buildInput no otimizador propaga anomalyRotation para frequência de gatilhos e Disorder, e zera quando 0', () => {
    const jane = stateFor('Jane')
    const team = teamContext({
      ...jane,
      mode: 'team',
      teammates: [
        { agentKey: 'Burnice', wengineKey: null, source: 'manual', manual: emptyManualStats(), manualFourSet: null },
        { agentKey: 'Yuzuha', wengineKey: null, source: 'manual', manual: emptyManualStats(), manualFourSet: null },
      ],
    })
    const active = buildInput({ ...jane, anomalyRotation: 30 }, team)
    expect(active.enemy.anomalyRotation).toBe(30)
    expect(active.rows.some((r) => r.id === 'disorder')).toBe(true)

    const fixed = buildInput({ ...jane, anomalyRotation: 0 }, team)
    expect(fixed.enemy.anomalyRotation).toBeUndefined()
    expect(fixed.rows.some((r) => r.id === 'disorder')).toBe(false)
  })

  it('o limite linear não poda builds melhores: o top-K bate com a mesma busca sem o limite', () => {
    for (const agent of ['AstraYao', 'NangongYu']) {
      const s = stateFor(agent)
      const tw = teamValueWeights(s, agent)!
      const prep = prepareZzz({ ...buildInput(s, teamContext(s)), surrogate: tw.weights, topK: 8 })
      const config = { ...prep.config, surrogate: { terms: prep.config.surrogate!.terms, at: surrogatePoint(prep.config, prep.problem.slots, prep.problem.dims) } }
      const withBound = compileZzz(config)
      expect(withBound.linearBound).toBeTypeOf('function')
      const noBound: Evaluator = { evaluate: withBound.evaluate }
      const problem = pruneDominated(sortCandidates(prep.problem, withBound)).problem
      const a = searchAll(problem, withBound).results.map((r) => r.value)
      const b = searchAll(problem, noBound).results.map((r) => r.value)
      expect(a.length).toBe(b.length)
      a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 6))
    }
  })

  it('o objetivo substituto só carrega os stats dele (menos dimensões que a busca de dano)', () => {
    const s = stateFor('AstraYao')
    const tw = teamValueWeights(s, 'AstraYao')!
    const lean = prepareZzz({ ...buildInput(s, teamContext(s)), surrogate: tw.weights })
    const full = prepareZzz(buildInput(s, teamContext(s)))
    expect(lean.activeKeys.length).toBeLessThan(full.activeKeys.length)
  })
})
