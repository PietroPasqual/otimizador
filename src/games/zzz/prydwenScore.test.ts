import { describe, expect, it } from 'vitest'
import { evaluateAgent, stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { recommendedFor } from './kit'
import { prepareZzz } from './problem'
import { useStore } from '../../state/store'
import type { InitialStats } from './calc'
import { AGENTS, WENGINES } from './data'
import { SLOT_MAIN_KEYS } from './discs'
import { AXIS_WEIGHTS, compositeScore, prydwenEntry, scoreRecommended, scoreTargets } from './prydwenScore'
import { sampleDiscs } from './sample'
import { sampleInventory } from './sampleBuilds'
import { BUILD_GRADES, gradeOf, makeFullEvaluator, perfectBuild } from './score'
import { SET_BY_KEY } from './sets'
import type { Disc, DiscMainKey, DiscSlot } from './types'

const stats = (over: Partial<InitialStats> = {}): InitialStats => ({
  atk: 0,
  hp: 0,
  def: 0,
  crit_: 0,
  crit_dmg_: 0,
  pen_: 0,
  pen: 0,
  anomProf: 0,
  anomMas: 0,
  impact: 0,
  enerRegen: 0,
  ...over,
})

const disc = (slot: DiscSlot, setKey: string, main: DiscMainKey): Disc => ({ id: `t${slot}`, setKey, slotKey: slot, level: 15, rarity: 'S', mainStatKey: main, substats: [], location: 'X' })
const wengine = (name: string) => WENGINES.find((w) => w.name === name)!.key

describe('dados do Prydwen (aba Build, 12/11/2026)', () => {
  it('os 64 agentes têm W-Engines, sets e metas, e todos os mains são válidos no slot', () => {
    expect(AGENTS).toHaveLength(64)
    for (const a of AGENTS) {
      const e = prydwenEntry(a.key)
      expect(e, a.key).toBeTruthy()
      expect(e!.targets.length, `${a.key} metas`).toBeGreaterThan(0)
      expect(e!.builds.length, `${a.key} builds`).toBeGreaterThan(0)
      for (const b of e!.builds) {
        for (const slot of ['4', '5', '6'] as const) {
          expect((b.mains[slot] ?? []).length, `${a.key} disco ${slot}`).toBeGreaterThan(0)
          for (const tier of b.mains[slot]!) for (const m of tier) expect(SLOT_MAIN_KEYS[slot], `${a.key} ${slot} ${m}`).toContain(m)
        }
      }
      for (const s of [...e!.sets, ...e!.twoPc]) expect(s.key ? SET_BY_KEY[s.key] : null, `${a.key} ${s.name}`).toBeTruthy()
      for (const w of e!.engines) expect(WENGINES.some((x) => x.key === w.key), `${a.key} ${w.name}`).toBe(true)
    }
  })

  it('metas lidas: Phoenix 330-420 de Proficiência e 255 de Maestria; Claret 128,9% de Taxa Crít.; Caesar com alternativas', () => {
    const ph = prydwenEntry('Phoenix')!.targets
    expect(ph.find((t) => t.stat === 'anomProf')).toMatchObject({ min: 330, max: 420 })
    expect(ph.find((t) => t.stat === 'anomMas')).toMatchObject({ min: 255, max: null })
    expect(prydwenEntry('Claret')!.targets.find((t) => t.stat === 'crit_')!.min).toBeCloseTo(1.289, 6)
    expect(prydwenEntry('Caesar')!.alternatives).toEqual([['anomProf', 'anomMas'], ['crit_', 'crit_dmg_']])
    const sig = prydwenEntry('Sigrid')!.targets.find((t) => t.stat === 'crit_')!
    expect(sig.min).toBeCloseTo(0.338, 9)
    expect(sig.cap).toBe(true)
  })
})

describe('eixo de metas de stat', () => {
  it('todas as metas atingidas dá 100%; nenhuma dá 0%; metade da meta dá a metade', () => {
    const full = stats({ atk: 2500, hp: 9500, def: 750, anomProf: 330, anomMas: 255 })
    expect(scoreTargets('Phoenix', full)!.value).toBeCloseTo(1, 9)
    expect(scoreTargets('Phoenix', stats())!.value).toBe(0)
    const half = scoreTargets('Phoenix', stats({ atk: 1200, hp: 4750, def: 375, anomProf: 165, anomMas: 127.5 }))!
    expect(half.value).toBeCloseTo(0.5, 2)
    expect(half.items.every((i) => !i.met)).toBe(true)
  })

  it('passar da meta não pune, exceto onde passar estoura um teto (Sigrid: Taxa Crít. 33,8%)', () => {
    const ok = scoreTargets('Phoenix', stats({ atk: 5000, hp: 20000, def: 2000, anomProf: 600, anomMas: 400 }))!
    expect(ok.value).toBeCloseTo(1, 9)
    const sig = (cr: number) => scoreTargets('Sigrid', stats({ atk: 3000, hp: 9500, def: 750, crit_: cr, crit_dmg_: 1.5 }))!.items.find((i) => i.target.stat === 'crit_')!.progress
    expect(sig(0.338)).toBeCloseTo(1, 9)
    expect(sig(0.5)).toBeLessThan(1)
    expect(sig(0.676)).toBeCloseTo(0.325, 9) // o dobro da meta: 1 - (100% - 10%) × 0,75
    // até 10% de sobra é tolerado (bônus de combate, arredondamento) e a meta conta como atingida
    expect(sig(0.37)).toBeCloseTo(1, 9)
    const at = (cr: number) => scoreTargets('Sigrid', stats({ atk: 3000, hp: 9500, def: 750, crit_: cr, crit_dmg_: 1.5 }))!.items.find((i) => i.target.stat === 'crit_')!
    expect(at(0.37)).toMatchObject({ met: true, over: false })
    expect(at(0.5)).toMatchObject({ met: false, over: true })
  })

  it('alternativas ("escolha 1"): só vale a melhor (Caesar: Proficiência/Maestria ou Taxa/Dano Crít.)', () => {
    const base = { atk: 1400, hp: 12000, def: 1000, impact: 145 }
    const crit = scoreTargets('Caesar', stats({ ...base, crit_: 0.5, crit_dmg_: 1 }))!.value
    const ap = scoreTargets('Caesar', stats({ ...base, anomProf: 250, anomMas: 87 }))!.value
    const none = scoreTargets('Caesar', stats(base))!.value
    expect(crit).toBeCloseTo(1, 9)
    expect(ap).toBeCloseTo(1, 9)
    expect(none).toBeLessThan(1)
  })
})

describe('eixo da build recomendada', () => {
  const phoenixDiscs = (over: Partial<Record<DiscSlot, [string, DiscMainKey]>> = {}) => {
    const base: Record<DiscSlot, [string, DiscMainKey]> = {
      '1': ['FreedomBlues', 'hp'],
      '2': ['FreedomBlues', 'atk'],
      '3': ['FreedomBlues', 'def'],
      '4': ['FreedomBlues', 'anomProf'],
      '5': ['PhaethonsMelody', 'fire_dmg_'],
      '6': ['PhaethonsMelody', 'anomMas_'],
    }
    return (['1', '2', '3', '4', '5', '6'] as DiscSlot[]).map((s) => disc(s, ...(over[s] ?? base[s])))
  }

  it('Phoenix com Freedom Blues 4p + Phaethon 2p, mains do Prydwen e o W-Engine melhor da lista: 100%', () => {
    const r = scoreRecommended('Phoenix', phoenixDiscs(), wengine('Plume of Rebirth'))!
    expect(r.value).toBeCloseTo(1, 9)
    expect(r.mains.map((m) => m.tier)).toEqual([0, 0, 0])
    expect(r.engine).toMatchObject({ listed: true, score: 1 })
  })

  it('main fora da lista cai, na ordem do Prydwen perde um pouco (Fire DMG > PEN > ATK) e W-Engine fora da lista vale 0,5', () => {
    const pen = scoreRecommended('Phoenix', phoenixDiscs({ '5': ['PhaethonsMelody', 'pen_'] }), wengine('Plume of Rebirth'))!
    const bad = scoreRecommended('Phoenix', phoenixDiscs({ '5': ['PhaethonsMelody', 'hp_'] }), wengine('Plume of Rebirth'))!
    expect(pen.mains[1]).toMatchObject({ tier: 1, score: 0.85 })
    expect(bad.mains[1]).toMatchObject({ tier: null, score: 0.25 })
    expect(pen.value).toBeLessThan(1)
    expect(bad.value).toBeLessThan(pen.value)
    const off = scoreRecommended('Phoenix', phoenixDiscs(), wengine('Big Cylinder'))!
    expect(off.engine).toMatchObject({ listed: false, score: 0.5 })
  })

  it('W-Engine fora da lista com o mesmo stat secundário do melhor da lista (Maestria) vale 0,7, não 0,5', () => {
    const same = scoreRecommended('Phoenix', phoenixDiscs(), wengine('Frostfall Sickle'))!
    expect(same.engine).toMatchObject({ listed: false, score: 0.7 })
  })

  it('main fora da lista que o dano da build inteira confirma vale como 3ª posição; sem confirmação, continua caindo', () => {
    const discs = phoenixDiscs({ '5': ['PhaethonsMelody', 'hp_'] })
    const sem = scoreRecommended('Phoenix', discs, wengine('Plume of Rebirth'))!
    const com = scoreRecommended('Phoenix', discs, wengine('Plume of Rebirth'), { '5': 'best' })!
    const veto = scoreRecommended('Phoenix', discs, wengine('Plume of Rebirth'), { '5': 'better' })!
    expect(sem.mains[1].score).toBe(0.25)
    expect(com.mains[1].score).toBeCloseTo(0.7, 9)
    expect(veto.mains[1].score).toBe(0.25)
  })

  it('um set 4p que o Prydwen lista pesa pela performance relativa; fora da lista pesa menos', () => {
    const feathered = phoenixDiscs({ '1': ['FeatheredFate', 'hp'], '2': ['FeatheredFate', 'atk'], '3': ['FeatheredFate', 'def'], '4': ['FeatheredFate', 'anomProf'] })
    const f = scoreRecommended('Phoenix', feathered, wengine('Plume of Rebirth'))!
    const blues = scoreRecommended('Phoenix', phoenixDiscs(), wengine('Plume of Rebirth'))!
    // 4p com 98,76% do Freedom Blues (peso 0,8) + 2p listado (0,2)
    expect(f.sets.score).toBeCloseTo(0.8 * 0.9876 + 0.2, 6)
    expect(f.sets.score).toBeLessThan(blues.sets.score)
    const other = phoenixDiscs({ '1': ['WoodpeckerElectro', 'hp'], '2': ['WoodpeckerElectro', 'atk'], '3': ['WoodpeckerElectro', 'def'], '4': ['WoodpeckerElectro', 'anomProf'] })
    expect(scoreRecommended('Phoenix', other, wengine('Plume of Rebirth'))!.sets.listed).toBe(false)
  })
})

describe('nota composta', () => {
  it('a média ponderada dos eixos vira a nota, e o eixo sem dados sai e os outros se renormalizam', () => {
    const inv = sampleInventory(5)
    const state = { ...useStore.getState(), discs: inv.discs }
    const ev = evaluateAgent(state, 'Ellen')
    expect(ev.composite).toBeTruthy()
    const c = ev.composite!
    expect(c.axes.map((a) => a.key)).toEqual(['damage', 'discs', 'targets', 'recommended'])
    const w = c.axes.reduce((s, a) => s + a.weight, 0)
    expect(w).toBeCloseTo(AXIS_WEIGHTS.damage + AXIS_WEIGHTS.discs + AXIS_WEIGHTS.targets + AXIS_WEIGHTS.recommended, 9)
    expect(c.overall).toBeCloseTo(c.axes.reduce((s, a) => s + a.weight * a.value, 0) / w, 9)
    expect(c.grade).toBe(gradeOf(c.overall, BUILD_GRADES, ev.score!.verified))
    expect(c.axes[0].value).toBeCloseTo(ev.score!.normalized, 9)
    const noPrydwen = compositeScore(ev.score, null, null)!
    expect(noPrydwen.axes.map((a) => a.key)).toEqual(['damage', 'discs'])
    expect(noPrydwen.overall).toBeCloseTo((AXIS_WEIGHTS.damage * ev.score!.normalized + AXIS_WEIGHTS.discs * noPrydwen.axes[1].value) / (AXIS_WEIGHTS.damage + AXIS_WEIGHTS.discs), 9)
  })

  it('nota por função: suporte, atordoador e defesa trocam o dano próprio pelo valor no time', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Lycaon' }))
    const ev = evaluateAgent({ ...useStore.getState(), discs }, 'Lycaon')
    expect(ev.teamValue).toBeTruthy()
    const c = ev.composite!
    expect(c.axes[0].key).toBe('team')
    expect(c.axes.some((a) => a.key === 'damage')).toBe(false)
    expect(c.axes[0].weight).toBe(AXIS_WEIGHTS.team)
    expect(c.axes[0].value).toBeCloseTo(Math.max(0, Math.min(1.5, ev.teamValue!.ofBench)), 9)
    // atacantes continuam com o eixo de dano
    const atk = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Ellen' }))
    expect(evaluateAgent({ ...useStore.getState(), discs: atk }, 'Ellen').composite!.axes[0].key).toBe('damage')
  })

  it('metas funcionais de Regen. de Energia (Roxy, Velina) somam às do Prydwen', () => {
    const stats = { atk: 2600, hp: 9500, def: 800, crit_: 0.5, crit_dmg_: 1, pen_: 0, pen: 0, anomProf: 400, anomMas: 90, impact: 90, enerRegen: 1.44 }
    const roxy = scoreTargets('Roxy', stats)!.items.find((i) => i.target.stat === 'enerRegen')!
    expect(roxy.target.min).toBe(2.88)
    expect(roxy.progress).toBeCloseTo(0.5, 9)
    expect(scoreTargets('Velina', { ...stats, enerRegen: 2.88 })!.items.find((i) => i.target.stat === 'enerRegen')!.met).toBe(true)
    // as metas do Prydwen continuam lá
    expect(scoreTargets('Velina', stats)!.items.some((i) => i.target.stat === 'anomProf')).toBe(true)
  })

  it('sem discos equipados não há nota', () => {
    expect(evaluateAgent({ ...useStore.getState(), discs: [] }, 'Ellen').composite).toBeNull()
  })
})

describe('build recomendada única: Prydwen primeiro, lista antiga só para lacunas', () => {
  it('Ye Shunguang: slot 5 tem PEN Ratio e ATK% do Prydwen na frente e o Dano Físico da lista antiga depois; o 4p vem da lista antiga porque o Prydwen não traz 4p', () => {
    const r = recommendedFor('YeShunguang')!
    expect(r.mains['5'].slice(0, 2).sort()).toEqual(['atk_', 'pen_'])
    expect(r.mains['5']).toContain('physical_dmg_')
    expect(r.four).toContain('WhiteWaterBallad')
    expect(r.two).toContain('BranchBladeSong')
  })

  it('Jane: disco 6 aceita Maestria (Prydwen) e ATK% (lista antiga), e as duas contam como recomendadas na nota', () => {
    const r = recommendedFor('Jane')!
    expect(r.mains['6']).toEqual(expect.arrayContaining(['anomMas_', 'atk_']))
    expect(r.mains['6'][0]).toBe('anomMas_')
    const base = (['1', '2', '3', '4', '5', '6'] as const).map((slot, i) => disc(slot, 'PufferElectro', (['hp', 'atk', 'def', 'anomProf', 'pen_', 'anomMas_'] as const)[i]))
    const withAtk = base.map((d) => (d.slotKey === '6' ? { ...d, mainStatKey: 'atk_' as const } : d))
    const a = scoreRecommended('Jane', base, null)!.mains.find((m) => m.slot === '6')!
    const b = scoreRecommended('Jane', withAtk, null)!.mains.find((m) => m.slot === '6')!
    expect(a.score).toBe(1)
    expect(b.score).toBeGreaterThan(0.8)
  })

  it('Ellen: o Prydwen aceita PEN Ratio e Dano de Gelo no slot 5', () => {
    const r = recommendedFor('Ellen')!
    expect(r.mains['5']).toEqual(expect.arrayContaining(['pen_', 'ice_dmg_']))
    expect(r.four).toEqual(expect.arrayContaining(['PufferElectro', 'WoodpeckerElectro']))
  })

  it('agente sem 4p na página do Prydwen não perde nota de set quando usa o 4p da lista antiga', () => {
    const four = recommendedFor('Lycaon')!.four[0]
    const discs = (['1', '2', '3', '4', '5', '6'] as const).map((slot) => disc(slot, four, slot === '4' ? 'crit_' : slot === '5' ? 'ice_dmg_' : slot === '6' ? 'atk_' : slot === '1' ? 'hp' : slot === '2' ? 'atk' : 'def'))
    const r = scoreRecommended('Lycaon', discs, null)!
    expect(r.sets.listed).toBe(true)
    expect(r.sets.score).toBeGreaterThan(0.9)
  })

  it('a build perfeita não quebra quando o único 2p listado é o mesmo set do 4p', () => {
    const s = stateFor(useStore.getState(), 'Ellen')
    const prep = prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] })
    const b = perfectBuild(prep, makeFullEvaluator(prep.config), { four: ['PolarMetal'], two: ['PolarMetal'] })
    expect(b.sets.four).toBe('PolarMetal')
    expect(b.sets.two[0]).not.toBe('PolarMetal')
  })
})

