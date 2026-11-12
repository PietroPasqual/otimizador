import { describe, expect, it } from 'vitest'
import { compileConversions, computeFinals, F, FINAL_COUNT } from './calc'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from './data'
import { SLOT_MAIN_KEYS } from './discs'
import { AGENT_PRESETS, kitCtx, resolveKit } from './kit'
import { WENGINE_PASSIVES } from './kit/wengines'
import { IDX } from './layout'
import { MAX_PROGRESS } from './level'
import { agentBase } from './problem'
import { SET_INDEX } from './sets'

const finalsWith = (agentKey: string, add: Record<string, number>) => {
  const kit = resolveKit(agentKey, null, MAX_PROGRESS, {})
  const { base, constants } = agentBase(AGENT_BY_KEY[agentKey], null)
  const v = Float64Array.from(constants)
  for (const [k, x] of Object.entries(kit.buffs)) v[IDX[k as keyof typeof IDX]] += x ?? 0
  for (const [k, x] of Object.entries(add)) v[IDX[k as keyof typeof IDX]] += x
  const f = new Float64Array(FINAL_COUNT)
  computeFinals(v, base, false, f, compileConversions(kit.conversions))
  return { f, v, base }
}

describe('presets de kit', () => {
  it('todo preset usa sets, mains e agente que existem', () => {
    for (const p of Object.values(AGENT_PRESETS)) {
      expect(AGENT_BY_KEY[p.agentKey], p.agentKey).toBeTruthy()
      for (const k of [...p.recommended.four, ...p.recommended.two]) expect(SET_INDEX[k], `${p.agentKey} ${k}`).toBeDefined()
      for (const slot of ['4', '5', '6'] as const) for (const m of p.recommended.mains[slot]) expect(SLOT_MAIN_KEYS[slot]).toContain(m)
      expect(p.rows(kitCtx(MAX_PROGRESS)).length).toBeGreaterThan(0)
      expect(p.sources.length).toBeGreaterThan(0)
    }
    for (const key of Object.keys(WENGINE_PASSIVES)) expect(WENGINE_BY_KEY[key], key).toBeTruthy()
  })

  it('Jane: Paixão dá +2 ATK por Proficiência acima de 120, até 600, e o Assalto crita mais com Proficiência', () => {
    const at200 = finalsWith('Jane', { anomProf: 200 - AGENT_BY_KEY.Jane.base.anomProf })
    const at600 = finalsWith('Jane', { anomProf: 600 })
    const noKit = finalsWith('Jane', {})
    expect(at200.f[F.anomProf]).toBeCloseTo(200, 6)
    const atkI = at200.f[F.atkInitial]
    expect(at200.f[F.atk]).toBeCloseTo(atkI + 160, 6)
    expect(at600.f[F.atk] - at600.f[F.atkInitial]).toBeCloseTo(600, 6)
    expect(at200.f[F.anomCrit]).toBeCloseTo(200 * 0.0016, 6)
    expect(noKit.v[IDX.anom_crit_]).toBeCloseTo(0.4, 6)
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
    expect(on.buffs.crit_dmg_).toBeCloseTo(0.5, 6)
    const offSpec = resolveKit('Ellen', 'HailstormShrine', MAX_PROGRESS, {})
    expect(offSpec.buffs.crit_dmg_).toBeUndefined()
    expect(offSpec.wengineOffSpec).toBe(true)
    const line = on.lines.find((l) => l.stat === 'crit_dmg_')!
    const off = resolveKit('Miyabi', 'HailstormShrine', MAX_PROGRESS, { [line.key]: true })
    expect(off.buffs.crit_dmg_).toBeUndefined()
  })
})
