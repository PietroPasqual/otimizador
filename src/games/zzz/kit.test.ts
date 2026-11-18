import { describe, expect, it } from 'vitest'
import { compileConversions, computeFinals, F, FINAL_COUNT } from './calc'
import { AGENT_BY_KEY, AGENTS, defaultWengineFor, WENGINES } from './data'
import { SLOT_MAIN_KEYS } from './discs'
import { AGENT_PRESETS, applyRowLines, DEFAULT_KIT_OPTIONS, kitCtx, presetRows, recommendedFor, resolveKit, resolveTeammateKit } from './kit'
import { IDX } from './layout'
import { MAX_PROGRESS } from './level'
import { agentBase } from './problem'
import { SET_INDEX } from './sets'
import type { ComboRow } from './types'

const finalsWith = (agentKey: string, add: Record<string, number>) => {
  const agent = AGENT_BY_KEY[agentKey]
  const kit = resolveKit(agentKey, null, MAX_PROGRESS, {})
  const { base, constants } = agentBase(agent, null)
  const v = Float64Array.from(constants)
  for (const [k, x] of Object.entries(kit.buffs)) v[IDX[k as keyof typeof IDX]] += x ?? 0
  for (const [k, x] of Object.entries(add)) v[IDX[k as keyof typeof IDX]] += x
  const f = new Float64Array(FINAL_COUNT)
  computeFinals(v, base, agent.specialty === 'rupture', f, compileConversions(kit.conversions))
  return { f, v, base }
}

describe('presets de kit', () => {
  it('todo preset usa sets, mains e agente que existem', () => {
    for (const p of Object.values(AGENT_PRESETS)) {
      expect(AGENT_BY_KEY[p.agentKey], p.agentKey).toBeTruthy()
      const rec = p.recommended
      if (rec) {
        for (const k of [...rec.four, ...rec.two]) expect(SET_INDEX[k], `${p.agentKey} ${k}`).toBeDefined()
        for (const slot of ['4', '5', '6'] as const) for (const m of rec.mains[slot]) expect(SLOT_MAIN_KEYS[slot]).toContain(m)
      }
      expect((p.rows?.(kitCtx(MAX_PROGRESS)) ?? presetRows(p.agentKey) ?? []).length).toBeGreaterThan(0)
      expect(p.sources.length).toBeGreaterThan(0)
    }
  })

  it('Jane: Paixão dá +2 ATK por Proficiência acima de 120, até 600, e o Assalto crita mais com Proficiência', () => {
    const at200 = finalsWith('Jane', { anomProf: 200 - AGENT_BY_KEY.Jane.base.anomProf })
    const at600 = finalsWith('Jane', { anomProf: 600 })
    const noKit = finalsWith('Jane', {})
    expect(at200.f[F.anomProf]).toBeCloseTo(200, 6)
    const atkI = at200.f[F.atkInitial]
    expect(at200.f[F.atk]).toBeCloseTo(atkI + 160, 6)
    expect(at600.f[F.atk] - at600.f[F.atkInitial]).toBeCloseTo(600, 6)
    // Assalto: 40% de base + 0,16% por ponto de Proficiência (núcleo F)
    expect(at200.v[IDX.anom_crit_] + at200.f[F.anomCrit]).toBeCloseTo(0.4 + 200 * 0.0016, 6)
    expect(noKit.f[F.atk]).toBeGreaterThan(0)
  })

  it('Phoenix: crítico da Sear chega a 100% com 255 de Maestria inicial', () => {
    const { base } = agentBase(AGENT_BY_KEY.Phoenix, null)
    const r = finalsWith('Phoenix', { anomMas: 255 - base.anomMas })
    expect(r.v[IDX.anom_crit_] + r.f[F.anomCrit]).toBeCloseTo(1, 6)
    const r2 = finalsWith('Phoenix', { anomMas: 300 - base.anomMas })
    expect(r2.v[IDX.anom_crit_] + r2.f[F.anomCrit]).toBeCloseTo(1, 6)
  })

  it('Velina: Regen. de Energia inicial acima de 1,2 vira Dano, até 35%', () => {
    const r = finalsWith('Velina', { enerRegen_: 0.5 })
    expect(r.f[F.dmgExtra]).toBeCloseTo((1.2 * 1.5 - 1.2) * 0.21, 6)
    expect(finalsWith('Velina', { enerRegen_: 3 }).f[F.dmgExtra]).toBeCloseTo(0.35, 6)
    expect(finalsWith('Velina', {}).f[F.dmgExtra]).toBe(0)
  })

  it('passiva de W-Engine só vale na mesma especialidade e pode ser desligada', () => {
    const on = resolveKit('Miyabi', 'HailstormShrine', MAX_PROGRESS, {})
    expect(on.buffs.c_crit_dmg_).toBeCloseTo(0.5, 6)
    const offSpec = resolveKit('Ellen', 'HailstormShrine', MAX_PROGRESS, {})
    expect(offSpec.buffs.c_crit_dmg_).toBeUndefined()
    expect(offSpec.wengineOffSpec).toBe(true)
    const line = on.lines.find((l) => l.stat === 'c_crit_dmg_')!
    const off = resolveKit('Miyabi', 'HailstormShrine', MAX_PROGRESS, { [line.key]: true })
    expect(off.buffs.c_crit_dmg_).toBeUndefined()
  })
})

describe('build recomendada', () => {
  it('todo agente tem build recomendada com sets, mains por slot e fonte válidos', () => {
    for (const a of AGENTS) {
      const rec = recommendedFor(a.key)
      expect(rec, a.key).toBeTruthy()
      expect(rec!.four.length, a.key).toBeGreaterThan(0)
      expect(rec!.two.length, a.key).toBeGreaterThan(0)
      for (const k of [...rec!.four, ...rec!.two]) expect(SET_INDEX[k], `${a.key} ${k}`).toBeDefined()
      for (const slot of ['4', '5', '6'] as const) {
        expect(rec!.mains[slot].length, `${a.key} disco ${slot}`).toBeGreaterThan(0)
        for (const m of rec!.mains[slot]) expect(SLOT_MAIN_KEYS[slot], `${a.key} disco ${slot}`).toContain(m)
      }
      expect(rec!.sources.length, a.key).toBeGreaterThan(0)
    }
  })
})

describe('kits extraídos de todas as fichas', () => {
  it('todo agente e todo W-Engine resolvem sem erro, sozinhos e como teammate', () => {
    const ellen = AGENT_BY_KEY.Ellen
    for (const a of AGENTS) {
      const self = resolveKit(a.key, defaultWengineFor(a), MAX_PROGRESS, DEFAULT_KIT_OPTIONS)
      for (const l of self.lines) if (l.value !== undefined) expect(Number.isFinite(l.value), `${a.key} ${l.label}`).toBe(true)
      const tm = resolveTeammateKit(a, defaultWengineFor(a), MAX_PROGRESS, ellen, () => 2500, { ...DEFAULT_KIT_OPTIONS, team: [ellen, a] })
      for (const l of tm.lines) if (l.value !== undefined) expect(Number.isFinite(l.value), `${a.key} -> Ellen ${l.label}`).toBe(true)
      expect(presetRows(a.key)?.length ?? 0, a.key).toBeGreaterThan(0)
    }
    for (const w of WENGINES) {
      const holder = AGENTS.find((x) => x.specialty === w.type) ?? ellen
      expect(() => resolveKit(holder.key, w.key, MAX_PROGRESS, DEFAULT_KIT_OPTIONS)).not.toThrow()
    }
  })

  it('Astra Yao dá ao time ATK = 35% do ATK inicial dela (até 1.200), Dano +20% e Dano Crít. +25% no nível 12', () => {
    const astra = AGENT_BY_KEY.AstraYao
    const ellen = AGENT_BY_KEY.Ellen
    const tm = resolveTeammateKit(astra, null, MAX_PROGRESS, ellen, (s) => (s === 'initial.atk' ? 3000 : 0), { ...DEFAULT_KIT_OPTIONS, team: [ellen, astra] })
    const on = tm.lines.filter((l) => !l.ignored && l.on)
    expect(on.find((l) => l.stat === 'c_atk')?.value).toBeCloseTo(1050, 6)
    expect(on.find((l) => l.stat === 'dmg_')?.value).toBeCloseTo(0.2, 6)
    expect(on.find((l) => l.stat === 'c_crit_dmg_')?.value).toBeCloseTo(0.25, 6)
    const capped = resolveTeammateKit(astra, null, MAX_PROGRESS, ellen, () => 9000, { ...DEFAULT_KIT_OPTIONS, team: [ellen, astra] })
    expect(capped.lines.find((l) => l.stat === 'c_atk')?.value).toBeCloseTo(1200, 6)
  })

  it('condicional desligado tira o buff; stacks escalam o valor', () => {
    const astra = AGENT_BY_KEY.AstraYao
    const ellen = AGENT_BY_KEY.Ellen
    const opts = { ...DEFAULT_KIT_OPTIONS, team: [ellen, astra], condValues: { 'AstraYao|AstraYao|idyllic_cadenza': 0 } }
    const off = resolveTeammateKit(astra, null, MAX_PROGRESS, ellen, () => 3000, opts)
    expect(off.lines.filter((l) => !l.ignored && l.stat === 'c_atk')).toHaveLength(0)
    const hail = (n: number) =>
      resolveKit('Miyabi', 'HailstormShrine', MAX_PROGRESS, { ...DEFAULT_KIT_OPTIONS, condValues: { 'Miyabi|HailstormShrine|exSpecialOrAnomaly': n } }).buffs.dmg_ice ?? 0
    expect(hail(2) - hail(0)).toBeCloseTo(0.4, 6)
    expect(hail(1) - hail(0)).toBeCloseTo(0.2, 6)
  })

  it('Miyabi: +60% do adicional vale só no Shimotsuki; Abloom da Phoenix não vira bônus de anomalia', () => {
    const k = resolveKit('Miyabi', null, MAX_PROGRESS, DEFAULT_KIT_OPTIONS)
    const shimo = k.rowLines.find((l) => l.row?.match.skill === 'BasicAttackShimotsuki' && l.row.field === 'bonus')
    expect(shimo?.row?.value).toBeCloseTo(0.6, 6)
    const rows = applyRowLines<ComboRow>(
      [
        { id: 'a', label: 'Shimotsuki', kind: 'standard', damageType: 'basic', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1, skill: 'BasicAttackShimotsuki' },
        { id: 'b', label: 'Ult', kind: 'standard', damageType: 'ult', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1, skill: 'UltimateLingeringSnow' },
      ],
      k.rowLines,
    )
    expect(rows[0].bonus).toBeCloseTo(0.6, 6)
    expect(rows[1].bonus ?? 0).toBe(0)
    const ph = resolveKit('Phoenix', null, MAX_PROGRESS, DEFAULT_KIT_OPTIONS)
    expect(ph.buffs.anom_base_ ?? 0).toBe(0)
  })

  it('Roxy: o Núcleo dá +5 de ATK a cada 0,01 de Regen acima de 1,2 (até o teto), e não 10 mil vezes menos', () => {
    const kit = resolveKit('Roxy', null, MAX_PROGRESS, DEFAULT_KIT_OPTIONS)
    const conv = kit.conversions.find((c) => c.source === 'initial.enerRegen' && c.target === 'c_atk')
    expect(conv).toBeDefined()
    expect(conv!.b).toBeCloseTo(500, 6) // 5 ATK por 0,01 = 500 por 1 de Regen
    expect(conv!.hi).toBe(960)
  })

  it('Ruptura (Yixuan, StarlightBilly): HP soma 0,1 × HP em Sheer Force uma única vez (sem dobrar core_hpSheerForce)', () => {
    for (const key of ['Yixuan', 'StarlightBilly'] as const) {
      const base = finalsWith(key, {})
      const plusHp = finalsWith(key, { hp: 1000 })
      expect(plusHp.f[F.hp] - base.f[F.hp]).toBeCloseTo(1000, 6)
      expect(plusHp.f[F.sheerForce] - base.f[F.sheerForce]).toBeCloseTo(100, 6)
    }
  })

  it('applyRowLines aplica buffs em golpes sheer (Manato, QingmingBirdcage por tipo) e aftershock (OrphieMagus, Soldier0Anby)', () => {
    const manato = resolveKit('Manato', null, MAX_PROGRESS, DEFAULT_KIT_OPTIONS)
    const manatoRows = applyRowLines<ComboRow>(
      [
        { id: 'a', label: 'Assistência', kind: 'sheer', damageType: 'assist', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 },
        { id: 'u', label: 'Ult', kind: 'sheer', damageType: 'ult', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 },
      ],
      manato.rowLines,
    )
    expect(manatoRows[0].critDmg).toBeCloseTo(0.5, 6)
    expect(manatoRows[1].critDmg ?? 0).toBe(0)

    const yx = resolveKit('Yixuan', 'QingmingBirdcage', MAX_PROGRESS, DEFAULT_KIT_OPTIONS)
    const yxRows = applyRowLines<ComboRow>(
      [
        { id: 'b', label: 'Básico', kind: 'sheer', damageType: 'basic', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 },
        { id: 'ex', label: 'EX', kind: 'sheer', damageType: 'exSpecial', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 },
        { id: 'u', label: 'Ult', kind: 'sheer', damageType: 'ult', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 },
      ],
      yx.rowLines,
    )
    expect(yxRows[0].sheerDmg ?? 0).toBe(0)
    expect(yxRows[1].sheerDmg).toBeCloseTo(0.2, 6)
    expect(yxRows[2].sheerDmg).toBeCloseTo(0.2, 6)

    const orphie = resolveKit('OrphieMagus', 'BellicoseBlaze', MAX_PROGRESS, {
      ...DEFAULT_KIT_OPTIONS,
      team: [AGENT_BY_KEY.OrphieMagus, AGENT_BY_KEY.Lighter],
    })
    expect(orphie.buffs.dmg_aftershock).toBeCloseTo(0.85, 6)
    const asRows = applyRowLines<ComboRow>(
      [
        { id: 'as', label: 'Aftershock EX', kind: 'standard', damageType: 'exSpecial', aftershock: true, attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 },
        { id: 'norm', label: 'EX normal', kind: 'standard', damageType: 'exSpecial', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 1 },
      ],
      orphie.rowLines,
    )
    expect(asRows[0].defIgn).toBeGreaterThan(0.25)
    expect(asRows[1].defIgn ?? 0).toBe(0)
  })

  it('Lighter: Elation não soma Gelo + Fogo em dobro (máx. +75% para Ellen/Evelyn e 0 para Jane)', () => {
    const lighter = AGENT_BY_KEY.Lighter
    const ellen = AGENT_BY_KEY.Ellen
    const jane = AGENT_BY_KEY.Jane
    const tmIce = resolveTeammateKit(lighter, null, MAX_PROGRESS, ellen, (s) => (s === 'final.impact' ? 370 : 0), { ...DEFAULT_KIT_OPTIONS, team: [ellen, lighter] })
    const iceBuffs = tmIce.lines.filter((l) => l.on && !l.ignored && (l.stat === 'dmg_ice' || l.stat === 'dmg_'))
    expect(iceBuffs.reduce((a, l) => a + (l.value ?? 0), 0)).toBeCloseTo(0.75, 6)

    const tmPhys = resolveTeammateKit(lighter, null, MAX_PROGRESS, jane, (s) => (s === 'final.impact' ? 370 : 0), { ...DEFAULT_KIT_OPTIONS, team: [jane, lighter] })
    expect(tmPhys.lines.filter((l) => l.on && !l.ignored && l.stat?.startsWith('dmg_'))).toHaveLength(0)

    const selfConvs = resolveKit('Lighter', null, MAX_PROGRESS, { ...DEFAULT_KIT_OPTIONS, team: [ellen, lighter] }).conversions.filter((c) => c.target === 'dmg_')
    expect(selfConvs).toHaveLength(1)
  })

  it('Orphie & Magus, Seed, Soldier 0 - Anby e Vivian funcionam corretamente como colegas de time', () => {
    const ellen = AGENT_BY_KEY.Ellen
    const orphie = AGENT_BY_KEY.OrphieMagus
    const tmLow = resolveTeammateKit(orphie, null, MAX_PROGRESS, ellen, (s) => (s === 'initial.enerRegen' ? 1.6 : 0), { ...DEFAULT_KIT_OPTIONS, team: [ellen, orphie] })
    const tmHigh = resolveTeammateKit(orphie, null, MAX_PROGRESS, ellen, (s) => (s === 'initial.enerRegen' ? 3.7 : 0), { ...DEFAULT_KIT_OPTIONS, team: [ellen, orphie] })
    expect(tmLow.lines.find((l) => l.on && l.stat === 'c_atk')?.value).toBeCloseTo(280, 6)
    expect(tmHigh.lines.find((l) => l.on && l.stat === 'c_atk')?.value).toBeCloseTo(700, 6)

    const seed = AGENT_BY_KEY.Seed
    const tmSeed = resolveTeammateKit(seed, null, MAX_PROGRESS, ellen, () => 2500, { ...DEFAULT_KIT_OPTIONS, team: [ellen, seed] })
    expect(tmSeed.lines.find((l) => l.on && l.stat === 'c_atk')?.value).toBeCloseTo(1000, 6)
    expect(tmSeed.lines.find((l) => l.on && l.stat === 'c_crit_dmg_')?.value).toBeCloseTo(0.3, 6)

    const s0 = AGENT_BY_KEY.Soldier0Anby
    const tmS0 = resolveTeammateKit(s0, null, MAX_PROGRESS, orphie, (s) => (s === 'initial.crit_dmg_' ? 2.0 : 0), { ...DEFAULT_KIT_OPTIONS, team: [orphie, s0, AGENT_BY_KEY.AstraYao] })
    const asCd = tmS0.lines.find((l) => l.on && l.row?.field === 'critDmg' && l.row.match.aftershock)
    expect(asCd?.row?.value).toBeCloseTo(0.7, 6) // 35% de 200%, sem dobrar para 140%

    const vivian = AGENT_BY_KEY.Vivian
    const jane = AGENT_BY_KEY.Jane
    const tmVivJane = resolveTeammateKit(vivian, null, MAX_PROGRESS, jane, (s) => (s === 'final.anomProf' ? 400 : 0), { ...DEFAULT_KIT_OPTIONS, team: [jane, vivian] })
    const abloom = tmVivJane.lines.find((l) => l.on && l.extraRow)
    expect(abloom?.extraRow?.abloom).toBe(true)
    expect(abloom?.extraRow?.multiplier).toBeCloseTo(713 * (0.0075 / 10) * 400, 4)
    const tmVivEllen = resolveTeammateKit(vivian, null, MAX_PROGRESS, ellen, () => 400, { ...DEFAULT_KIT_OPTIONS, team: [ellen, vivian] })
    expect(tmVivEllen.lines.find((l) => l.on && l.extraRow)).toBeUndefined()
  })

  it('Evelyn, Timeweaver, Miyabi e Soldier 0 - Anby convertem limiares e stats dinâmicos em vez de travar em nominal', () => {
    const evLow = finalsWith('Evelyn', { crit_: 0.2 }) // base 5% + núcleo 14.4% + 25% Binding Seal + 20% = 64.4% < 80%
    const evHigh = finalsWith('Evelyn', { crit_: 0.5 }) // >= 80%
    const evKit = resolveKit('Evelyn', null, MAX_PROGRESS, { ...DEFAULT_KIT_OPTIONS, team: [AGENT_BY_KEY.Evelyn, AGENT_BY_KEY.Lighter] })
    expect(evKit.rowLines.find((l) => l.row?.match.chainAndUlt && l.row.field === 'bonus')?.row?.value).toBeCloseTo(0.3, 6)
    const evConv = compileConversions(evKit.conversions)
    const fLow = new Float64Array(FINAL_COUNT)
    const fHigh = new Float64Array(FINAL_COUNT)
    computeFinals(evLow.v, evLow.base, false, fLow, evConv)
    computeFinals(evHigh.v, evHigh.base, false, fHigh, evConv)
    expect(fLow[F.chainUltMult]).toBe(0)
    expect(fHigh[F.chainUltMult]).toBeCloseTo(0.25, 6)

    const twKit = resolveKit('Yanagi', 'Timeweaver', MAX_PROGRESS, DEFAULT_KIT_OPTIONS)
    const twConv = compileConversions(twKit.conversions)
    const { base: yBase, constants: yConst } = agentBase(AGENT_BY_KEY.Yanagi, WENGINES.find((w) => w.key === 'Timeweaver') ?? null)
    const yLow = Float64Array.from(yConst)
    const yHigh = Float64Array.from(yConst)
    yHigh[IDX.anomProf] += 300
    const fyLow = new Float64Array(FINAL_COUNT)
    const fyHigh = new Float64Array(FINAL_COUNT)
    computeFinals(yLow, yBase, false, fyLow, twConv)
    computeFinals(yHigh, yBase, false, fyHigh, twConv)
    expect(fyLow[F.buffDisorder]).toBe(0)
    expect(fyHigh[F.buffDisorder]).toBeCloseTo(0.25, 6)

    const mLow = finalsWith('Miyabi', { crit_: 0.1 }) // base + núcleo + 10% < 80%
    const mMid = finalsWith('Miyabi', { crit_: 0.3 }) // +20% Taxa Crít. -> +20% acúmulo
    const mCap = finalsWith('Miyabi', { crit_: 0.85 }) // >= 80% -> +80% buildup cap
    expect(mMid.f[F.anomBuildup] - mLow.f[F.anomBuildup]).toBeCloseTo(0.2, 6)
    expect(mCap.f[F.anomBuildup]).toBeCloseTo(0.8, 6)

    const s0Low = finalsWith('Soldier0Anby', {})
    const s0High = finalsWith('Soldier0Anby', { crit_dmg_: 1.0 })
    expect(s0High.f[F.aftershockCritDmg] - s0Low.f[F.aftershockCritDmg]).toBeCloseTo(0.35, 6)
  })
})
