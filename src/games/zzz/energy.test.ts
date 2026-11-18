import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { evaluateAgent } from '../../app/evaluate'
import { sampleDiscs } from './sample'
import { stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { useStore } from '../../state/store'
import { compileZzz } from './calc'
import { AGENTS } from './data'
import { defaultRows } from './defaults'
import { energyFactor, energyModel, energyProfile, energyReport } from './energy'
import { IDX } from './layout'
import { prepareZzz } from './problem'
import { benchmarkReference, makeFullEvaluator } from './score'
import { recommendedFor } from './kit'

const ellenRows = () => defaultRows(AGENTS.find((a) => a.key === 'Ellen')!)
const model = (over = {}) => energyModel({ agentKey: 'Ellen', rows: ellenRows(), seconds: 30, team: [], wengineKey: null, refine: 1, ...over })!

describe('energia: modelo', () => {
  it('Ellen (DPS em campo, ciclo de 30 s): 1,5 EX de 40 = 60 a gastar; os golpes devolvem 3,5 sequências + esquiva + assistência', () => {
    const m = model({ seconds: 30 })
    expect(m.exCost).toBe(40)
    expect(m.exCasts).toBe(1.5)
    expect(m.need).toBe(60)
    const p = energyProfile('Ellen')!
    expect(m.extra).toBeCloseTo(3.5 * p.basic + p.dodge + p.assist, 9)
    // numa rotação mais curta tudo escala
    expect(model({ seconds: 15 }).need).toBeCloseTo(30, 9)
  })

  it('fração de EX sustentada: sobe com o Regen. de Energia, nunca passa de 1 nem fica negativa', () => {
    const m = model()
    let prev = -1
    for (const er of [0, 0.2, 0.6, 1.2, 1.8, 2.4, 3, 6, 100]) {
      const f = energyFactor(m, er)
      expect(f).toBeGreaterThanOrEqual(prev)
      expect(f).toBeLessThanOrEqual(1)
      prev = f
    }
    expect(energyFactor(m, 100)).toBe(1)
    // com o Regen. de referência (erForFull) a energia fecha exatamente
    const r = energyReport(m, 0.2)
    expect(energyFactor(m, r.erForFull)).toBeCloseTo(1, 9)
    expect(r.factor).toBeLessThan(1)
    expect(r.per01).toBeGreaterThan(0)
    expect(energyReport(m, 100).per01).toBe(0)
  })

  it('colegas e W-Engines que dão energia: Yuzuha dá 25 ao time; Elegant Vanity soma por refino; Astra Yao não dá energia ao time', () => {
    const base = model().extra
    expect(model({ team: ['Yuzuha'] }).extra).toBe(base + 25)
    expect(model({ team: ['AstraYao'] }).extra).toBe(base)
    expect(model({ wengineKey: 'ElegantVanity', refine: 1 }).extra).toBe(base + 5 * 6)
    expect(model({ wengineKey: 'ElegantVanity', refine: 5 }).extra).toBe(base + 7 * 6)
    // a própria Yuzuha não recebe a energia da Ultimate dela
    const yz = energyModel({ agentKey: 'Yuzuha', rows: defaultRows(AGENTS.find((a) => a.key === 'Yuzuha')!), seconds: 30, team: ['Yuzuha'], wengineKey: null, refine: 1 })!
    expect(yz.parts.some((p) => p.label.includes('Yuzuha'))).toBe(false)
  })

  it('sem dados de energia (ou EX sem custo), ou com rotação 0: sem limite', () => {
    expect(energyModel({ agentKey: 'Yixuan', rows: ellenRows(), seconds: 30, team: [], wengineKey: null, refine: 1 })).toBeNull()
    expect(energyProfile('Anton')?.exCost).toBe(40) // o ZSim não tem custo; vale o confirmado (40)
    expect(energyProfile('Piper')?.exCost).toBe(20)
    expect(energyProfile('OrphieMagus')?.exCost).toBe(30)
    expect(energyProfile('Anby')?.dodge).toBe(7.2)
    expect(energyProfile('Soldier11')?.exCost).toBe(80)
    expect(energyProfile('Seed')?.exCost).toBe(10)
    // agentes que o ZSim não cobre, com os dados do dono do projeto
    expect(energyProfile('Zhao')?.exCost).toBe(80)
    expect(energyProfile('Pulchra')?.exCost).toBe(60)
    expect(energyProfile('Sigrid')?.exCost).toBe(60)
    expect(energyProfile('Dialyn')?.basic).toBe(4.801)
    expect(energyProfile('Remielle')?.basic).toBe(7.622)
    // o EX pago com Adrenalina (Ruptura) ou Sharpness (Armorer) não usa energia: sem limite
    for (const k of ['Yidhari', 'Manato', 'Banyue', 'StarlightBilly', 'Claret']) expect(energyProfile(k), k).toBeNull()
    // sem a energia dos golpes (indisponível): a média da especialidade, nunca zero
    expect(energyProfile('Zhao')!.basic).toBeGreaterThan(0)
    expect(model({ seconds: 0 })).toBeNull()
  })
})

describe('energia: no dano', () => {
  const prepOf = (key: string, limit: boolean) => {
    const sc = benchmarkScenario({ ...stateFor(useStore.getState(), key), energyLimit: limit }, key)
    return prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
  }

  it('com o limite, o EX sai com a fração sustentada: mais Regen. de Energia dá mais dano, até o dano sem limite', () => {
    const off = prepOf('Anby', false)
    const lim = prepOf('Anby', true)
    const evOff = makeFullEvaluator(off.config)
    const evOn = makeFullEvaluator(lim.config)
    const { full } = benchmarkReference(off, recommendedFor('Anby'))
    const low = Float64Array.from(full)
    const high = Float64Array.from(full)
    low[IDX.enerRegen_] = 0
    high[IDX.enerRegen_] = 5
    expect(evOn(low)).toBeLessThan(evOn(high))
    expect(evOn(high)).toBeCloseTo(evOff(high), 6)
    expect(evOn(low)).toBeLessThan(evOff(low))
  })

  it('o limite superior da busca continua válido com o limite de energia, em todos os agentes', () => {
    for (const a of AGENTS) {
      const prep = prepOf(a.key, true)
      const ev = compileZzz(prep.config)
      if (!ev.linearBound) continue
      const dims = prep.config.active.length
      const lo = new Float64Array(dims)
      const hi = Float64Array.from({ length: dims }, (_, i) => 4 * (i % 3 === 0 ? 0.3 : 20))
      const A = new Float64Array(prep.config.rows.length * dims)
      const B = new Float64Array(prep.config.rows.length)
      const n = ev.linearBound(lo, hi, A, B)
      if (!n) continue
      for (let trial = 0; trial < 6; trial++) {
        const s = Float64Array.from(hi, (h, i) => lo[i] + ((((trial + 1) * 37 + i * 11) % 17) / 17) * (h - lo[i]))
        let bound = 0
        for (let t = 0; t < n; t++) {
          let acc = B[t]
          for (let k = 0; k < dims; k++) acc += A[t * dims + k] * s[k]
          bound += Math.exp(acc)
        }
        expect(ev.evaluate(s), `${a.key} tentativa ${trial}`).toBeLessThanOrEqual(bound * (1 + 1e-9))
      }
    }
  }, 120000)

  it('ligar o limite não aumenta o dano de nenhum agente e o deixa finito e positivo', () => {
    for (const a of AGENTS) {
      const off = prepOf(a.key, false)
      const lim = prepOf(a.key, true)
      const { full } = benchmarkReference(off, recommendedFor(a.key))
      const dOff = makeFullEvaluator(off.config)(full)
      const dOn = makeFullEvaluator(lim.config)(full)
      expect(Number.isFinite(dOn) && dOn > 0, a.key).toBe(true)
      expect(dOn, a.key).toBeLessThanOrEqual(dOff * (1 + 1e-9))
    }
  }, 120000)
})

describe('energia: na avaliação', () => {
  it('a avaliação traz o orçamento de energia, com perda e ganho por +0,1 de Regen. coerentes', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Ellen' }))
    const ev = evaluateAgent({ ...useStore.getState(), discs, energyLimit: false }, 'Ellen')
    expect(ev.energy).not.toBeNull()
    const e = ev.energy!
    expect(e.limited).toBe(false)
    expect(e.loss).toBeGreaterThanOrEqual(0)
    expect(e.loss).toBeLessThan(1)
    expect(e.gainPer01).toBeGreaterThanOrEqual(0)
    const on = evaluateAgent({ ...useStore.getState(), discs, energyLimit: true }, 'Ellen').energy!
    expect(on.limited).toBe(true)
    // a perda calculada é a mesma com o limite ligado ou desligado (só muda se já está no dano)
    expect(on.loss).toBeCloseTo(e.loss, 6)
    expect(evaluateAgent({ ...useStore.getState(), discs }, 'Velina').energy).toBeNull()
  })

  it('passivas de Regen. de Energia de W-Engines (HellfireGears e DemaraBatteryMarkII) sobem F.enerRegen e sustentam mais EX', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Koleda' }))
    const st = { ...useStore.getState(), discs, energyLimit: true }
    const noWe = evaluateAgent({ ...st, wengineByAgent: { Koleda: 'SixShooter' } }, 'Koleda')
    const hellfire = evaluateAgent({ ...st, wengineByAgent: { Koleda: 'HellfireGears' } }, 'Koleda')
    expect(hellfire.energy!.report.er).toBeGreaterThan(noWe.energy!.report.er + 0.5)
    expect(hellfire.energy!.report.factor).toBeGreaterThanOrEqual(noWe.energy!.report.factor)

    const anbyDiscs = discs.map((d) => ({ ...d, location: 'Anby' }))
    const anbyBase = evaluateAgent({ ...st, discs: anbyDiscs, wengineByAgent: { Anby: 'SixShooter' } }, 'Anby')
    const anbyDemara = evaluateAgent({ ...st, discs: anbyDiscs, wengineByAgent: { Anby: 'DemaraBatteryMarkII' } }, 'Anby')
    expect(anbyDemara.energy!.report.er).toBeGreaterThan(anbyBase.energy!.report.er)
  })
})
