import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { evaluateAgent, stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { useStore } from '../../state/store'
import { anomalyInfo, comboBuildup } from './anomaly'
import { ANOMALY_THRESHOLD_PHYSICAL } from './anomalyMath'
import { AGENT_BY_KEY } from './data'
import { compileZzz, describeFull } from './calc'
import { DEFAULT_KIT_OPTIONS, resolveKit } from './kit'
import { IDX } from './layout'
import { prepareZzz } from './problem'
import { makeFullEvaluator } from './score'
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

  describe('frequência de gatilhos no dano', () => {
    const prepFor = (agent: string, anomalyRotation: number) => {
      const st = stateFor({ ...useStore.getState(), anomalyRotation }, agent)
      const sc = benchmarkScenario(st, agent)
      return prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
    }
    const dmgWith = (agent: string, rotation: number, extraAm: number) => {
      const prep = prepFor(agent, rotation)
      const ev = makeFullEvaluator(prep.config)
      const v = Float64Array.from(prep.config.constants)
      v[IDX.anomMas] += extraAm
      return ev(v)
    }

    it('anomalia instantânea (Jane): mais Maestria rende mais dano, sem teto', () => {
      const a = dmgWith('Jane', 20, 0)
      const b = dmgWith('Jane', 20, 60)
      const c = dmgWith('Jane', 20, 200)
      expect(b).toBeGreaterThan(a * 1.01)
      expect(c).toBeGreaterThan(b)
    })

    it('anomalia contínua (Phoenix, fogo): os gatilhos que valem dano ficam limitados pela duração da rotação (20 s = 2 gatilhos)', () => {
      // Maestria rende até o teto de gatilhos e depois para
      expect(dmgWith('Phoenix', 20, 50)).toBeGreaterThan(dmgWith('Phoenix', 20, 0) * 1.05)
      expect(dmgWith('Phoenix', 20, 200)).toBeCloseTo(dmgWith('Phoenix', 20, 100), 6)
      // em uma rotação mais longa o teto sobe (4 gatilhos em 40 s) e a Maestria rende mais antes de parar
      expect(dmgWith('Phoenix', 40, 100)).toBeGreaterThan(dmgWith('Phoenix', 20, 100))
      expect(dmgWith('Phoenix', 40, 50)).toBeGreaterThan(dmgWith('Phoenix', 40, 0) * 1.05)
      expect(dmgWith('Phoenix', 40, 200)).toBeCloseTo(dmgWith('Phoenix', 40, 100), 6)
    })

    it('com a duração 0 o dano volta à contagem fixa do combo e a Maestria não rende dano direto', () => {
      expect(dmgWith('Jane', 0, 200)).toBeCloseTo(dmgWith('Jane', 0, 0), 6)
      const prep = prepFor('Jane', 0)
      const row = prep.config.rows.find((r) => r.trigger)!
      expect(row.fixedTriggers).toBe(3)
      expect(row.count).toBe(1)
      const total = describeFull(prep.config, Float64Array.from(prep.config.constants)).rows.find((r) => r.label === row.label)!
      expect(total.total).toBeCloseTo(total.perHit * 3, 6)
    })

    it('o bônus de acúmulo e a resistência do inimigo entram na conta (dano sobe com os dois)', () => {
      const prep = prepFor('Jane', 20)
      const ev = makeFullEvaluator(prep.config)
      const v = Float64Array.from(prep.config.constants)
      const base = ev(v)
      v[IDX.anomBuildup_] += 0.5
      const withRate = ev(v)
      v[IDX.anomBuildupRes_] -= 0.2
      const withRes = ev(v)
      expect(withRate).toBeGreaterThan(base)
      expect(withRes).toBeGreaterThan(withRate)
    })

    it('limite superior da busca (linearBound) continua válido com a frequência no dano', () => {
      const prep = prepFor('Jane', 20)
      const ev = compileZzz(prep.config)
      const dims = prep.config.active.length
      const lo = new Float64Array(dims)
      const hi = new Float64Array(dims).map((_, i) => 4 * (i % 3 === 0 ? 0.3 : 20))
      const A = new Float64Array(prep.config.rows.length * dims)
      const B = new Float64Array(prep.config.rows.length)
      const n = ev.linearBound!(lo, hi, A, B)
      // pontos dentro da caixa nunca passam do limite
      for (let trial = 0; trial < 20; trial++) {
        const s = Float64Array.from(hi, (h, i) => lo[i] + ((trial * 37 + i * 11) % 17) / 17 * (h - lo[i]))
        let bound = 0
        for (let t = 0; t < n; t++) {
          let acc = B[t]
          for (let k = 0; k < dims; k++) acc += A[t * dims + k] * s[k]
          bound += Math.exp(acc)
        }
        expect(ev.evaluate(s)).toBeLessThanOrEqual(bound * (1 + 1e-9))
      }
    })
  })
})
