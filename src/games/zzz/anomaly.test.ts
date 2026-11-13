import { describe, expect, it } from 'vitest'
import { evaluateAgent } from '../../app/evaluate'
import { useStore } from '../../state/store'
import { ANOMALY_THRESHOLD_PHYSICAL, anomalyInfo, comboBuildup } from './anomaly'
import { AGENT_BY_KEY } from './data'
import { DEFAULT_KIT_OPTIONS, resolveKit } from './kit'
import { sampleInventory } from './sampleBuilds'
import { benchTeammate } from './teamRules'

describe('acúmulo de anomalia', () => {
  it('o combo padrão traz o acúmulo de cada golpe dos dados do jogo (Jane: ~4.620 por rotação)', () => {
    const rows = comboBuildup('Jane')
    expect(rows.length).toBeGreaterThanOrEqual(5)
    const base = rows.reduce((a, r) => a + r.count * r.each, 0)
    expect(base).toBeGreaterThan(4500)
    expect(base).toBeLessThan(4750)
  })

  it('fórmula do Zenless Optimizer: base × Maestria/100 × (1 + bônus) × (1 − resistência)', () => {
    const jane = AGENT_BY_KEY.Jane
    const none = anomalyInfo(jane, 100, [])!
    expect(none.amMult).toBe(1)
    expect(none.rateMult).toBe(1)
    expect(none.resMult).toBe(1)
    expect(none.effective).toBeCloseTo(none.base, 9)
    expect(none.threshold).toBe(ANOMALY_THRESHOLD_PHYSICAL)
    const am = anomalyInfo(jane, 150, [])!
    expect(am.effective).toBeCloseTo(none.base * 1.5, 6)
    expect(am.perTenMastery).toBeCloseTo(10 / 150, 9)
    const lines = [
      { key: 'a', source: 'Kit' as const, label: 'bônus', on: false, ignored: 'x', buildup: { kind: 'rate' as const, value: 0.25, attr: null } },
      { key: 'b', source: 'Kit' as const, label: 'res', on: false, ignored: 'x', buildup: { kind: 'res' as const, value: 0.1, attr: null } },
    ]
    const buff = anomalyInfo(jane, 100, lines)!
    expect(buff.effective).toBeCloseTo(none.base * 1.25 * 0.9, 6)
    // efeito desligado pelo usuário não conta
    expect(anomalyInfo(jane, 100, lines, { a: true })!.rateMult).toBe(1)
  })

  it('o kit da Jane guarda os bônus de acúmulo (antes descartados) só do atributo dela', () => {
    const kit = resolveKit('Jane', null, undefined, { ...DEFAULT_KIT_OPTIONS, team: [AGENT_BY_KEY.Jane, AGENT_BY_KEY.Miyabi] })
    const buildup = kit.lines.filter((l) => l.buildup)
    expect(buildup.length).toBeGreaterThan(0)
    for (const l of buildup) expect(l.buildup!.attr === null || l.buildup!.attr === 'physical').toBe(true)
  })

  it('colega que dá acúmulo ao time (Miyabi) aumenta o acúmulo efetivo da Jane no cenário de referência', () => {
    const jane = sampleInventory(5).discs.filter((d) => d.location === 'Jane')
    const st = useStore.getState()
    const mk = (team: string[]) => ({ ...st, discs: jane, benchByAgent: { Jane: { team: team.map((k) => benchTeammate(k)), bangboo: { name: '', buffs: [] } } } })
    const without = evaluateAgent(mk(['Lycaon', 'AstraYao']), 'Jane').anomaly!
    const withMiyabi = evaluateAgent(mk(['Miyabi', 'AstraYao']), 'Jane').anomaly!
    expect(withMiyabi.rateMult).toBeGreaterThan(without.rateMult)
    expect(withMiyabi.buffs.some((b) => /Miyabi|frost|Frost/i.test(b.label) || b.source === 'Kit')).toBe(true)
    expect(withMiyabi.effective).toBeGreaterThan(without.effective)
  })

  it('só agentes de Anomalia têm o painel', () => {
    const ellen = sampleInventory(5).discs.filter((d) => d.location === 'Ellen')
    expect(evaluateAgent({ ...useStore.getState(), discs: ellen }, 'Ellen').anomaly).toBeNull()
  })
})
