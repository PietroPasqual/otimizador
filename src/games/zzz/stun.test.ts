import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { evaluateAgent, stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { useStore } from '../../state/store'
import { compileZzz, F } from './calc'
import { AGENTS } from './data'
import { IDX } from './layout'
import { describeDiscs, prepareZzz } from './problem'
import { recommendedFor } from './kit'
import { sampleDiscs } from './sample'
import { benchmarkReference, makeFullEvaluator } from './score'
import { defaultRows } from './defaults'
import { dazePerImpact, dazeProfile, stunReport, stunUptime, STUN_BAR_DEFAULT, STUN_WINDOW_DEFAULT } from './stun'
import type { Disc } from './types'

const model = (over = {}) => ({ seconds: 30, bar: STUN_BAR_DEFAULT, window: STUN_WINDOW_DEFAULT, team: 0, perImpact: 30, ...over })

describe('atordoamento: modelo', () => {
  it('Daze por Impacto: Ellen (dados do ZSim) soma a rotação de DPS em campo de 30 s', () => {
    // DPS em campo: 3,5 básicos, 1,5 EX, 1 esquiva e 1 assistência (Defensive Assist leve + Follow-Up)
    const rows = (k: string) => defaultRows(AGENTS.find((a) => a.key === k)!)
    expect(dazePerImpact('Ellen', rows('Ellen'))).toBeCloseTo(3.5 * 5.781 + 1.5 * 6.086 + 3.418 + 9.85, 3)
    // agentes que o ZSim não cobre: dados do dono do projeto (Zhao: básico 958,7%, EX 1215,9%) e, no que falta, a média da especialidade
    expect(dazeProfile('Zhao')).toMatchObject({ dazeBasic: 9.587, dazeEx: 12.159, dazeDodge: 4.29, dazeAssist: 9.92 })
    expect(dazeProfile('Velina')!.dazeDodge).toBeGreaterThan(0) // sem dado de esquiva: média
    expect(dazeProfile('Velina')!.dazeEx).toBeCloseTo(7.737, 9)
    expect(dazeProfile('Pulchra')).toMatchObject({ dazeBasic: 3.578, dazeEx: 3.184, dazeDodge: 2.685, dazeAssist: 3.984 })
    // numa rotação mais curta o Daze escala
    expect(dazePerImpact('Ellen', rows('Ellen'), 15)).toBeCloseTo(dazePerImpact('Ellen', rows('Ellen')) / 2, 9)
  })

  it('tempo atordoado: sobe com o Impacto e com o Daze dos colegas, nunca passa de 1, e fecha as contas', () => {
    let prev = -1
    for (const impact of [0, 50, 100, 150, 300, 1e6]) {
      const u = stunUptime(model(), impact)
      expect(u).toBeGreaterThanOrEqual(prev)
      expect(u).toBeLessThanOrEqual(1)
      prev = u
    }
    expect(stunUptime(model({ perImpact: 0 }), 100)).toBe(0)
    expect(stunUptime(model({ team: 5000 }), 100)).toBeGreaterThan(stunUptime(model(), 100))
    const r = stunReport(model(), 100)
    // janela ÷ (encher + janela)
    expect(r.uptime).toBeCloseTo(12 / (r.fill + 12), 12)
    expect(r.fill).toBeCloseTo(STUN_BAR_DEFAULT / ((30 * 100) / 30), 9)
  })
})

describe('atordoamento: no dano', () => {
  const prepOf = (key: string, stun: boolean) => {
    const sc = benchmarkScenario({ ...stateFor(useStore.getState(), key), stunModel: stun }, key)
    return prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
  }

  it('com o modelo, mais Impacto dá mais dano, até o de "sempre atordoado"', () => {
    const off = prepOf('Anby', false)
    const on = prepOf('Anby', true)
    const { full } = benchmarkReference(off, recommendedFor('Anby'))
    const evOff = makeFullEvaluator(off.config)
    const evOn = makeFullEvaluator(on.config)
    const low = Float64Array.from(full)
    const high = Float64Array.from(full)
    low[IDX.impact_] = 0
    high[IDX.impact_] = 1e4
    expect(evOn(low)).toBeLessThan(evOn(high))
    expect(Math.abs(evOn(high) / evOff(high) - 1)).toBeLessThan(1e-3)
    expect(evOn(low)).toBeLessThan(evOff(low))
  })

  it('o limite superior da busca continua válido com o atordoamento, em todos os agentes', () => {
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

  it('ligar o modelo não aumenta o dano de nenhum agente e o deixa finito e positivo', () => {
    for (const a of AGENTS) {
      const off = prepOf(a.key, false)
      const on = prepOf(a.key, true)
      const { full } = benchmarkReference(off, recommendedFor(a.key))
      const dOff = makeFullEvaluator(off.config)(full)
      const dOn = makeFullEvaluator(on.config)(full)
      expect(Number.isFinite(dOn) && dOn > 0, a.key).toBe(true)
      expect(dOn, a.key).toBeLessThanOrEqual(dOff * (1 + 1e-9))
    }
  }, 120000)

  it('a avaliação traz o atordoamento, com perda e ganho de Impacto coerentes (mesma perda com o modelo ligado ou não)', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Anby' }))
    const off = evaluateAgent({ ...useStore.getState(), discs, stunModel: false }, 'Anby').stun!
    const on = evaluateAgent({ ...useStore.getState(), discs, stunModel: true }, 'Anby').stun!
    expect(off.limited).toBe(false)
    expect(on.limited).toBe(true)
    expect(off.loss).toBeGreaterThanOrEqual(0)
    expect(off.loss).toBeLessThan(1)
    expect(off.gainPer10).toBeGreaterThanOrEqual(0)
    expect(on.loss).toBeCloseTo(off.loss, 9)
  })

  it('valor no time: com o modelo, o atacante sem o atordoador apanha de tempo sem atordoamento, e o ganho continua positivo', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Lycaon' }))
    const off = evaluateAgent({ ...useStore.getState(), discs, stunModel: false }, 'Lycaon').teamValue!
    const on = evaluateAgent({ ...useStore.getState(), discs, stunModel: true }, 'Lycaon').teamValue!
    // sem o modelo o inimigo fica sempre atordoado; com ele, o dano de todos os cenários cai
    expect(on.none).toBeLessThan(off.none)
    expect(on.bench).toBeLessThan(off.bench)
    expect(on.gainBench).toBeGreaterThan(0)
  })

  it('Shockstar Disco 4p aumenta o Daze de Básico/Esquiva, o tempo atordoado, o dano próprio e o Valor no time', () => {
    const pool = sampleDiscs(120, 7)
    const baseDiscs = (['1', '2', '3', '4', '5', '6'] as const).map((s) => pool.find((d) => d.slotKey === s)!)
    // 4p Shockstar + 2p Woodpecker vs 2p Shockstar + 2p Woodpecker + 2p SoulRock (mesmo Impacto, só o 4p muda)
    const shock4 = baseDiscs.map((d, i) => ({ ...d, location: 'Anby', setKey: i < 4 ? 'ShockstarDisco' : 'WoodpeckerElectro' }))
    const shock2 = baseDiscs.map((d, i) => ({ ...d, location: 'Anby', setKey: i < 2 ? 'ShockstarDisco' : i < 4 ? 'WoodpeckerElectro' : 'SoulRock' }))
    const st = { ...useStore.getState(), stunModel: true }
    const ev4 = evaluateAgent({ ...st, discs: shock4 }, 'Anby')
    const ev2 = evaluateAgent({ ...st, discs: shock2 }, 'Anby')
    expect(ev4.stun!.report.own).toBeGreaterThan(ev2.stun!.report.own)
    expect(ev4.stun!.report.uptime).toBeGreaterThan(ev2.stun!.report.uptime)
    expect(ev4.detail!.total).toBeGreaterThan(ev2.detail!.total)

    // como atordoador no time (Lycaon), 4p Shockstar aumenta o tempo atordoado do atacante e portanto o Valor no time
    const lyc4 = shock4.map((d) => ({ ...d, location: 'Lycaon' }))
    const lyc2 = shock2.map((d) => ({ ...d, location: 'Lycaon' }))
    const tv4 = evaluateAgent({ ...st, discs: lyc4 }, 'Lycaon').teamValue!
    const tv2 = evaluateAgent({ ...st, discs: lyc2 }, 'Lycaon').teamValue!
    expect(tv4.player).toBeGreaterThan(tv2.player)
  })

  it('King of the Summit 2p (+6% Daze) e passivas dazeInc_ (PreciousFossilizedCore, Trigger Taxa Crít. → +75% Daze) sobem o atordoamento e o Valor no time', () => {
    const pool = sampleDiscs(120, 7)
    const baseDiscs = (['1', '2', '3', '4', '5', '6'] as const).map((s) => pool.find((d) => d.slotKey === s)!)
    const st = { ...useStore.getState(), stunModel: true }

    // 2p King of the Summit (+6% Daze) vs 2p SoulRock (neutro)
    const kots2 = baseDiscs.map((d, i) => ({ ...d, location: 'Lycaon', setKey: i < 2 ? 'KingOfTheSummit' : i < 4 ? 'WoodpeckerElectro' : 'SoulRock' }))
    const neutral = baseDiscs.map((d, i) => ({ ...d, location: 'Lycaon', setKey: i < 2 ? 'AstralVoice' : i < 4 ? 'WoodpeckerElectro' : 'SoulRock' }))
    const evKots = evaluateAgent({ ...st, discs: kots2 }, 'Lycaon')
    const evNeutral = evaluateAgent({ ...st, discs: neutral }, 'Lycaon')
    expect(evKots.stun!.report.own).toBeGreaterThan(evNeutral.stun!.report.own)
    expect(evKots.teamValue!.player).toBeGreaterThan(evNeutral.teamValue!.player)

    // W-Engine PreciousFossilizedCore soma dazeInc_ e aumenta o Daze sobre W-Engine sem passiva de Daze
    const koledaDiscs = baseDiscs.map((d, i) => ({ ...d, location: 'Koleda', slotKey: (['1', '2', '3', '4', '5', '6'] as const)[i], mainStatKey: i === 5 ? ('atk_' as const) : d.mainStatKey }))
    const evNoWe = evaluateAgent({ ...st, discs: koledaDiscs, wengineByAgent: { Koleda: 'SixShooter' }, kitDisabled: { 'SixShooter|SixShooter|daze_': true } }, 'Koleda')
    const evFossil = evaluateAgent({ ...st, discs: koledaDiscs, wengineByAgent: { Koleda: 'PreciousFossilizedCore' } }, 'Koleda')
    expect(evFossil.stun!.report.own).toBeGreaterThan(evNoWe.stun!.report.own)

    // Trigger: Taxa Crít. acima de 40% converte em até +75% Daze em Aftershock aos 90% CR
    const lowCrit: Disc[] = baseDiscs.map((d) => ({
      ...d,
      location: 'Trigger',
      mainStatKey: d.slotKey === '4' ? 'atk_' : d.mainStatKey,
      substats: [{ key: 'def', upgrades: 1 }],
    }))
    const highCrit: Disc[] = baseDiscs.map((d) => ({
      ...d,
      location: 'Trigger',
      mainStatKey: d.slotKey === '4' ? 'crit_' : d.mainStatKey,
      substats: [{ key: 'crit_', upgrades: 4 }],
    }))
    const trigLow = evaluateAgent({ ...st, discs: lowCrit }, 'Trigger')
    const trigHigh = evaluateAgent({ ...st, discs: highCrit }, 'Trigger')
    expect(trigHigh.detail!.finals[F.dazeInc]).toBeGreaterThan(trigLow.detail!.finals[F.dazeInc] + 0.3)
    expect(trigHigh.stun!.report.own).toBeGreaterThan(trigLow.stun!.report.own * 1.25)
    expect(trigHigh.teamValue!.player).toBeGreaterThan(trigLow.teamValue!.player)
  })

  it('optimizeTeam com King of the Summit 4p alcança >= 50% de Taxa Crít. em atordoador (Lycaon) para ativar +30% Dano Crít. ao time', async () => {
    const { searchAll } = await import('../../core/solver/bnb')
    const { pruneDominated, sortCandidates } = await import('../../core/solver/reduce')
    const { teamStage1Inputs } = await import('../../app/optimize')
    const { teamValueEvaluator, teamValueWeights } = await import('../../app/teamValue')
    const { surrogatePoint } = await import('./calc')
    const slots = ['1', '2', '3', '4', '5', '6'] as const
    const discs: Disc[] = []
    for (const s of slots) {
      // Discos sem Taxa Crít. (mas com ATK%/Impacto altos) vs discos com Taxa Crít. suficiente para bater >= 50%
      discs.push({
        id: `no-crit-${s}`,
        setKey: 'KingOfTheSummit',
        slotKey: s,
        level: 15,
        rarity: 'S',
        mainStatKey: s === '1' ? 'hp' : s === '2' ? 'atk' : s === '3' ? 'def' : s === '4' ? 'atk_' : s === '5' ? 'ice_dmg_' : 'impact_',
        location: '',
        lock: false,
        substats: [
          { key: 'atk_', upgrades: 3 },
          { key: 'atk', upgrades: 2 },
        ],
      })
      discs.push({
        id: `crit-${s}`,
        setKey: 'KingOfTheSummit',
        slotKey: s,
        level: 15,
        rarity: 'S',
        mainStatKey: s === '1' ? 'hp' : s === '2' ? 'atk' : s === '3' ? 'def' : s === '4' ? 'crit_' : s === '5' ? 'ice_dmg_' : 'impact_',
        location: '',
        lock: false,
        substats: [
          { key: 'crit_', upgrades: 3 },
          { key: 'def', upgrades: 1 },
        ],
      })
    }
    const base = useStore.getState()
    const lycaon = AGENTS.find((a) => a.key === 'Lycaon')!
    const st = {
      ...base,
      agentKey: 'Lycaon',
      rowsByAgent: { ...base.rowsByAgent, Lycaon: defaultRows(lycaon) },
      discs,
      stunModel: true,
      filters: { ...base.filters, setFour: 'KingOfTheSummit', topK: 5 },
    }
    const tw = teamValueWeights(st, 'Lycaon')!
    const runs = teamStage1Inputs(st, tw)
    expect(runs.some((r) => r.input.filters.constraints.some((c) => c.stat === 'crit_' && c.min >= 0.5))).toBe(true)
    const finalists: Disc[][] = []
    for (const r of runs) {
      const prep = prepareZzz(r.input)
      prep.config = { ...prep.config, surrogate: { terms: prep.config.surrogate!.terms, at: surrogatePoint(prep.config, prep.problem.slots, prep.problem.dims) } }
      const ev = compileZzz(prep.config)
      const problem = pruneDominated(sortCandidates(prep.problem, ev)).problem
      for (const res of searchAll(problem, ev).results) {
        finalists.push(res.picks.map((i, s) => prep.discById.get(problem.slots[s].ids[i])!))
      }
    }
    const evalTv = teamValueEvaluator(st, 'Lycaon')!
    const best = finalists.map((ds) => ({ ds, v: evalTv(ds)!.player })).sort((a, b) => b.v - a.v)[0]
    const fullPrep = prepareZzz(buildInput(st, teamContext(st)))
    const fin = describeDiscs(fullPrep, best.ds).finals
    expect(fin[F.crit_]).toBeGreaterThanOrEqual(0.5)
  })
})
