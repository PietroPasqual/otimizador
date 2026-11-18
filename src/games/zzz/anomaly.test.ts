import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { evaluateAgent, stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { useStore } from '../../state/store'
import { anomalyInfo, comboBuildup, disorderMates, disorderRow } from './anomaly'
import { ANOMALY_THRESHOLD_PHYSICAL, disorderEvents, disorderMv } from './anomalyMath'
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
      // com Velina e Remielle no time (Game8) a Taxa Crít. de anomalia da Phoenix ainda cresce um pouco com a Maestria: sobra < 0,2%, sem o teto de gatilhos
      expect(Math.abs(dmgWith('Phoenix', 40, 250) / dmgWith('Phoenix', 40, 150) - 1)).toBeLessThan(0.002)
    })

    it('escala os golpes de comboBuildup para a rotação de 30 s do papel do agente (Burnice sub-DPS fora de campo)', () => {
      const burnice = comboBuildup('Burnice')
      const ult = burnice.find((r) => /Ultimate/i.test(r.label))!
      const basic = burnice.filter((r) => /Basic Attack/i.test(r.label)).reduce((a, r) => a + r.count, 0)
      expect(ult.count).toBeCloseTo(0.5, 6)
      expect(basic).toBeCloseTo(0.5, 6)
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

    it('limite superior da busca (linearBound) continua válido com a frequência no dano (inclusive com E < limiar e Freedom Blues 4p)', () => {
      const prep = prepFor('Jane', 20)
      const ev = compileZzz(prep.config)
      const dims = prep.config.active.length
      const lo = new Float64Array(dims)
      const hi = new Float64Array(dims).map((_, i) => (prep.activeKeys[i] === 'anomBuildupResRed_' ? 0.2 : 4 * (i % 3 === 0 ? 0.3 : 20)))
      const A = new Float64Array(prep.config.rows.length * dims)
      const B = new Float64Array(prep.config.rows.length)
      const n = ev.linearBound!(lo, hi, A, B)
      // pontos dentro da caixa nunca passam do limite (inclusive lo, onde Maestria é baixa e E < T)
      for (let trial = 0; trial <= 20; trial++) {
        const s = trial === 0 ? Float64Array.from(lo) : Float64Array.from(hi, (h, i) => lo[i] + ((trial * 37 + i * 11) % 17) / 17 * (h - lo[i]))
        let bound = 0
        for (let t = 0; t < n; t++) {
          let acc = B[t]
          for (let k = 0; k < dims; k++) acc += A[t * dims + k] * s[k]
          bound += Math.exp(acc)
        }
        expect(ev.evaluate(s)).toBeLessThanOrEqual(bound * (1 + 1e-9))
      }
    })

    it('Freedom Blues 4p reduz em 20% a resistência ao acúmulo no dano e no painel de Anomalia, sem acumular com colega de mesmo atributo', () => {
      const baseDiscs = sampleInventory(5).discs.filter((d) => d.location === 'Jane')
      // 4p Freedom Blues + 2p Chaos Jazz (ambos têm 2p Proficiência +30, isolando o efeito de 4p quando comparado a 2+2+2 com mesmos stats)
      const fbDiscs = baseDiscs.map((d, i) => ({ ...d, setKey: i < 4 ? 'FreedomBlues' : 'ChaosJazz' }))
      const noFourDiscs = baseDiscs.map((d, i) => ({ ...d, setKey: i < 2 ? 'FreedomBlues' : i < 4 ? 'ChaosJazz' : 'SoulRock' }))
      const st = { ...useStore.getState(), anomalyRotation: 20 }
      const evFb = evaluateAgent({ ...st, discs: fbDiscs }, 'Jane')
      const evNo = evaluateAgent({ ...st, discs: noFourDiscs }, 'Jane')
      expect(evFb.anomaly!.resMult).toBeCloseTo(evNo.anomaly!.resMult + 0.2, 6)
      expect(evFb.detail!.total).toBeGreaterThan(evNo.detail!.total * 1.1)

      // com Piper (Físico) já fornecendo Freedom Blues 4p no time de referência, equipar Freedom Blues 4p na Jane não acumula o −20%
      const withPiper = {
        ...st,
        discs: fbDiscs,
        benchByAgent: { Jane: { team: [{ ...benchTeammate('Piper'), fourSet: 'FreedomBlues' }, benchTeammate('AstraYao')], bangboo: { name: '', buffs: [] } } },
      }
      const evBoth = evaluateAgent(withPiper, 'Jane')
      const evPiperOnly = evaluateAgent({ ...withPiper, discs: noFourDiscs }, 'Jane')
      expect(evBoth.anomaly!.resMult).toBeCloseTo(evPiperOnly.anomaly!.resMult, 6)
    })
  })

  describe('Disorder', () => {
    const matesOf = (keys: string[]) => keys.map((k) => ({ agent: AGENT_BY_KEY[k], anomMas: 100 }))

    it('multiplicador da explosão: 450% + ticks restantes × MV do tick (guia de terceiros)', () => {
      expect(disorderMv('fire')).toBe(450 + 10 * 50) // 5 s restantes, tick de 0,5 s
      expect(disorderMv('ether')).toBe(450 + 10 * 62.5)
      expect(disorderMv('electric')).toBe(450 + 5 * 125)
      expect(disorderMv('physical')).toBe(450 + 5 * 7.5)
      expect(disorderMv('ice', 10)).toBe(450 + 10 * 7.5)
      expect(disorderMv('fire', 10)).toBe(450 + 20 * 50)
      expect(disorderMv('wind')).toBeNull()
      expect(disorderMv('lumiflux')).toBeNull()
    })

    it('explosões = o menor entre gatilhos de outro atributo do time, gatilhos do agente e janelas de 10 s da rotação', () => {
      expect(disorderEvents(3.9, 2.6, 20)).toBeCloseTo(2, 9) // janelas: 20 / 10 = 2
      expect(disorderEvents(3.9, 1.2, 20)).toBeCloseTo(1.2, 9)
      expect(disorderEvents(0.7, 3, 20)).toBeCloseTo(0.7, 9)
      expect(disorderEvents(3.9, 5, 40)).toBeCloseTo(3.9, 9)
      expect(disorderEvents(3, 3, 20) >= 0).toBe(true)
    })

    it('só colegas de outro atributo contam (e nunca o próprio agente)', () => {
      const jane = AGENT_BY_KEY.Jane // Físico
      expect(disorderMates(jane, matesOf(['Piper', 'Alice', 'Jane']))).toHaveLength(0)
      const m = disorderMates(jane, matesOf(['Piper', 'Lycaon', 'Burnice']))
      expect(m.map((x) => x.name).sort()).toEqual(['Burnice', 'Lycaon'])
      for (const x of m) expect(x.triggers).toBeGreaterThan(0)
      expect(disorderRow(jane, matesOf(['Piper', 'Alice']))).toBeNull()
      const row = disorderRow(jane, matesOf(['Lycaon']))!
      expect(row.kind).toBe('disorder')
      expect(row.multiplier).toBe(disorderMv('physical'))
      expect(row.disorderTeam).toBeGreaterThan(0)
      expect(disorderRow(AGENT_BY_KEY.Velina, matesOf(['Lycaon']))).toBeNull() // Vento: sem fórmula
    })

    const prepWithTeam = (agent: string, team: string[], rotation = 20) => {
      const st = { ...useStore.getState(), anomalyRotation: rotation, benchByAgent: { [agent]: { team: team.map((k) => benchTeammate(k)), bangboo: { name: '', buffs: [] } } } }
      const sc = benchmarkScenario(stateFor(st, agent), agent)
      return prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
    }

    it('a linha de Disorder entra no cenário só com colega de outro atributo e com a frequência ligada', () => {
      const withIce = prepWithTeam('Jane', ['Lycaon', 'AstraYao'])
      expect(withIce.config.rows.some((r) => r.disorderTeam !== undefined)).toBe(true)
      const samePhysical = prepWithTeam('Jane', ['Piper', 'Alice'])
      expect(samePhysical.config.rows.some((r) => r.disorderTeam !== undefined)).toBe(false)
      expect(prepWithTeam('Jane', ['Lycaon', 'AstraYao'], 0).config.rows.some((r) => r.disorderTeam !== undefined)).toBe(false)
    })

    it('o Disorder soma dano e cresce com a Maestria do agente até o teto de explosões', () => {
      const withDis = prepWithTeam('Aria', ['Yuzuha', 'Lycaon'])
      const without = prepWithTeam('Aria', ['Aria'])
      const dmg = (prep: ReturnType<typeof prepWithTeam>, extraAm: number) => {
        const v = Float64Array.from(prep.config.constants)
        v[IDX.anomMas] += extraAm
        return makeFullEvaluator(prep.config)(v)
      }
      expect(dmg(withDis, 0)).toBeGreaterThan(dmg(without, 0))
      const rows = describeFull(withDis.config, Float64Array.from(withDis.config.constants)).rows
      const dis = rows.find((r) => r.id === 'disorder')!
      expect(dis.total).toBeGreaterThan(0)
      // só a linha de Disorder: com pouca Maestria os gatilhos do próprio agente limitam as explosões; com bastante, o teto é o das janelas de 10 s
      const disAt = (extraAm: number) => {
        const v = Float64Array.from(withDis.config.constants)
        v[IDX.anomMas] += extraAm
        return describeFull(withDis.config, v).rows.find((r) => r.id === 'disorder')!.total
      }
      expect(disAt(0)).toBeGreaterThan(disAt(-250))
      expect(disAt(600)).toBeCloseTo(disAt(400), 6)
    })

    it('limite superior da busca continua válido com a linha de Disorder', () => {
      const prep = prepWithTeam('Aria', ['Yuzuha', 'Lycaon'])
      const ev = compileZzz(prep.config)
      const dims = prep.config.active.length
      const lo = new Float64Array(dims)
      const hi = new Float64Array(dims).map((_, i) => 4 * (i % 3 === 0 ? 0.3 : 20))
      const A = new Float64Array(prep.config.rows.length * dims)
      const B = new Float64Array(prep.config.rows.length)
      const n = ev.linearBound!(lo, hi, A, B)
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

    it('agente com combo calibrado à mão (Miyabi) não usa frequência nem Disorder', () => {
      const miyabi = sampleInventory(5).discs.filter((d) => d.location === 'Miyabi')
      const a = evaluateAgent({ ...useStore.getState(), discs: miyabi }, 'Miyabi').anomaly!
      expect(a.modeled).toBe(false)
      expect(a.disorder).toBeNull()
    })
  })
})
