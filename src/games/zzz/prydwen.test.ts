import { describe, expect, it } from 'vitest'
import { compileConversions, computeFinals, F, FINAL_COUNT } from './calc'
import { AGENT_BY_KEY } from './data'
import { DEFAULT_KIT_OPTIONS, GENERATED_WENGINES, resolveKit } from './kit'
import { IDX } from './layout'
import { MAX_PROGRESS } from './level'
import { agentBase } from './problem'

/**
 * Valores de W-Engine conferidos no Prydwen (https://www.prydwen.gg/zenless/w-engines, 12/11/2026) e corrigidos
 * em scripts/apply-kit-fixes.py: o Zenless Optimizer / extrator divergia deles.
 */
const refine = (phase: number) => ({ ...MAX_PROGRESS, wenginePhase: phase })
/** Linhas do W-Engine; as condições se chamam `${agente}|${engine}|${nome}`. */
const lines = (agent: string, engine: string, phase: number, conds: Record<string, number> = {}) =>
  resolveKit(agent, engine, refine(phase), {
    ...DEFAULT_KIT_OPTIONS,
    condValues: Object.fromEntries(Object.entries(conds).map(([k, v]) => [`${agent}|${engine}|${k}`, v])),
  }).lines.filter((l) => l.source === 'W-Engine')
const sum = (ls: { value?: number }[]) => ls.reduce((s, x) => s + (x.value ?? 0), 0)

describe('W-Engines conferidos no Prydwen', () => {
  it('as duas fichas existem e o agente de teste tem a mesma especialidade do W-Engine', () => {
    expect(GENERATED_WENGINES.SteelCushion).toBeTruthy()
    expect(GENERATED_WENGINES.RoaringFurnace).toBeTruthy()
    expect(AGENT_BY_KEY.Ellen.specialty).toBe('attack')
    expect(AGENT_BY_KEY.Lycaon.specialty).toBe('stun')
  })

  it('Steel Cushion: Dano Físico +20/25/30/35/40% por refino (o de costas segue 25/31,5/38/44/50%)', () => {
    const phys = [20, 25, 30, 35, 40]
    phys.forEach((v, i) => {
      const back = [25, 31.5, 38, 44, 50][i]
      expect(sum(lines('Ellen', 'SteelCushion', i + 1, { hit_behind: 0 })), `R${i + 1} sem atacar por trás`).toBeCloseTo(v / 100, 3)
      expect(sum(lines('Ellen', 'SteelCushion', i + 1, { hit_behind: 1 })), `R${i + 1} atacando por trás`).toBeCloseTo((v + back) / 100, 3)
    })
  })

  it('Roaring Fur-nace: +10/11,5/13/14,5/16% de Dano de Fogo ao time por stack (até 2), em vez de texto sem efeito', () => {
    for (const [i, v] of [10, 11.5, 13, 14.5, 16].entries()) {
      const fire = (stacks: number) => lines('Lycaon', 'RoaringFurnace', i + 1, { chainOrUlt: stacks }).filter((l) => l.stat === 'dmg_fire')
      expect(sum(fire(0)), `R${i + 1} sem stack`).toBe(0)
      expect(sum(fire(1)), `R${i + 1} 1 stack`).toBeCloseTo(v / 100, 3)
      expect(sum(fire(2)), `R${i + 1} 2 stacks`).toBeCloseTo((2 * v) / 100, 3)
    }
  })
})

describe('Sunna (ficha provisória) conferida no Prydwen', () => {
  const kitLines = (mindscape: number) => resolveKit('Sunna', null, { ...MAX_PROGRESS, mindscape }, DEFAULT_KIT_OPTIONS).lines
  const stat = (mindscape: number, key: string) => kitLines(mindscape).filter((l) => l.stat === key).reduce((s, l) => s + (l.value ?? 0), 0)

  it('M1 tira 21% de DEF (3 stacks de 7%), M2 dá ATK +10% e M4 Dano +18%, só a partir do mindscape certo', () => {
    expect(stat(0, 'defRed_') + stat(0, 'c_atk_') + stat(0, 'dmg_')).toBe(0)
    expect(stat(1, 'defRed_')).toBeCloseTo(0.21, 9)
    expect(stat(1, 'c_atk_')).toBe(0)
    expect(stat(2, 'c_atk_')).toBeCloseTo(0.1, 9)
    expect(stat(3, 'dmg_')).toBe(0)
    expect(stat(4, 'dmg_')).toBeCloseTo(0.18, 9)
  })
})

describe('Norma e as condições de facção (Prydwen, 12/11/2026)', () => {
  const atkWith = (add: Record<string, number>) => {
    const kit = resolveKit('Norma', null, MAX_PROGRESS, {})
    const { base, constants } = agentBase(AGENT_BY_KEY.Norma, null)
    const v = Float64Array.from(constants)
    for (const [k, x] of Object.entries(add)) v[IDX[k as keyof typeof IDX]] += x
    const f = new Float64Array(FINAL_COUNT)
    computeFinals(v, base, false, f, compileConversions(kit.conversions))
    return f[F.atk]
  }

  it('Norma: ATK +1,25 por ponto de Sheer Force, até 1.200', () => {
    const base = atkWith({})
    expect(atkWith({ c_sheerForce: 400 }) - base).toBeCloseTo(500, 6)
    expect(atkWith({ c_sheerForce: 5000 }) - base).toBeCloseTo(1200, 6)
  })

  it('Severian: o ATK por Taxa Crít. também vale com um colega da mesma facção (sem Suporte nem Atordoador)', () => {
    const on = (mates: string[]) => {
      const team = ['Severian', ...mates].map((k) => AGENT_BY_KEY[k])
      return resolveKit('Severian', null, MAX_PROGRESS, { ...DEFAULT_KIT_OPTIONS, team }).lines.filter((l) => l.on && l.conversion).length
    }
    // Ellen (Ataque, outra facção) não cumpre; Seth (Defesa, mesma facção) e Rina (Suporte) cumprem
    expect(on(['Ellen', 'Yixuan'])).toBeLessThan(on(['Seth', 'Ellen']))
    expect(on(['Rina', 'Ellen'])).toBe(on(['Seth', 'Ellen']))
  })
})
