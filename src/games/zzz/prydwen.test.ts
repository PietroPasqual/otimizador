import { describe, expect, it } from 'vitest'
import { compileConversions, compileRow, computeFinals, emptyFull, F, FINAL_COUNT, type ResolvedRow, rowDamage } from './calc'
import { AGENT_BY_KEY, ANOMALY_LEVEL_MULT } from './data'
import { applyRowLines, DEFAULT_KIT_OPTIONS, GENERATED_WENGINES, presetRows, resolveKit, resolveTeammateKit } from './kit'
import { IDX } from './layout'
import { MAX_PROGRESS } from './level'
import { agentBase } from './problem'
import type { ComboRow } from './types'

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

describe('Sunna: Cat Gaze como golpe extra no combo (Prydwen, 12/11/2026)', () => {
  const rowFor = (recipient: string, mindscape: number) => {
    const kit = resolveTeammateKit(AGENT_BY_KEY.Sunna, null, { ...MAX_PROGRESS, mindscape }, AGENT_BY_KEY[recipient], () => 2500, { ...DEFAULT_KIT_OPTIONS, team: null })
    return kit.lines.find((l) => l.extraRow)?.extraRow
  }

  it('colega de Ataque: 150% do ATK (350% no M2); de Anomalia: 240% (540% no M2); os demais não disparam', () => {
    expect(rowFor('Ellen', 0)).toMatchObject({ multiplier: 150, crit: 1, critDmg: 0.8, damageType: 'other' })
    expect(rowFor('Ellen', 2)!.multiplier).toBe(350)
    expect(rowFor('Jane', 0)!.multiplier).toBe(240)
    expect(rowFor('Jane', 2)!.multiplier).toBe(540)
    expect(rowFor('Lycaon', 6)).toBeUndefined()
  })

  it('M6: o Cat Gaze ganha +50% de Dano, e a própria Sunna passa a disparar o dela', () => {
    expect(rowFor('Ellen', 5)!.bonus).toBeUndefined()
    expect(rowFor('Ellen', 6)!.bonus).toBeCloseTo(0.5, 9)
    const own = (m: number) => resolveKit('Sunna', null, { ...MAX_PROGRESS, mindscape: m }, DEFAULT_KIT_OPTIONS).lines.filter((l) => l.extraRow)
    expect(own(5)).toHaveLength(0)
    expect(own(6).map((l) => l.extraRow!.multiplier)).toEqual([350])
  })
})

describe('Sunna M6: Dano Crít. por ATK inicial (ZO mindscapeParams 0,0003 e 1,05; Prydwen)', () => {
  const finals = (mindscape: number, atkExtra = 0) => {
    const kit = resolveKit('Sunna', null, { ...MAX_PROGRESS, mindscape }, DEFAULT_KIT_OPTIONS)
    const { base, constants } = agentBase(AGENT_BY_KEY.Sunna, null)
    const v = Float64Array.from(constants)
    v[IDX.c_atk] += atkExtra
    for (const [k, x] of Object.entries(kit.buffs)) v[IDX[k as keyof typeof IDX]] += x ?? 0
    const f = new Float64Array(FINAL_COUNT)
    computeFinals(v, base, false, f, compileConversions(kit.conversions))
    return f
  }

  it('antes do M6 não há bônus; no M6 o crítico é garantido e o Dano Crít. sobe 0,03% por ponto de ATK inicial', () => {
    const m5 = finals(5)
    const m6 = finals(6)
    expect(m6[F.crit_]).toBeGreaterThanOrEqual(1)
    expect(m6[F.crit_dmg_] - m5[F.crit_dmg_]).toBeCloseTo(Math.min(1.05, 0.0003 * m6[F.atkInitial]), 6)
    expect(m6[F.crit_dmg_] - m5[F.crit_dmg_]).toBeGreaterThan(0)
  })

  it('o bônus tem teto de 105% (com 3500 ou mais de ATK inicial)', () => {
    // ATK inicial = base + ATK% dos discos; basta subir muito o ATK% para passar de 3500
    const kit = resolveKit('Sunna', null, { ...MAX_PROGRESS, mindscape: 6 }, DEFAULT_KIT_OPTIONS)
    const { base, constants } = agentBase(AGENT_BY_KEY.Sunna, null)
    const v = Float64Array.from(constants)
    v[IDX.atk_] += 10
    const f = new Float64Array(FINAL_COUNT)
    computeFinals(v, base, false, f, compileConversions(kit.conversions))
    const v0 = Float64Array.from(constants)
    v0[IDX.atk_] += 10
    const kit5 = resolveKit('Sunna', null, { ...MAX_PROGRESS, mindscape: 5 }, DEFAULT_KIT_OPTIONS)
    const f5 = new Float64Array(FINAL_COUNT)
    computeFinals(v0, base, false, f5, compileConversions(kit5.conversions))
    expect(f[F.atkInitial]).toBeGreaterThan(3500)
    expect(f[F.crit_dmg_] - f5[F.crit_dmg_]).toBeCloseTo(1.05, 6)
  })
})

describe('Mindscapes das fichas provisórias (Prydwen, 12/11/2026)', () => {
  const total = (agent: string, mindscape: number, stat: string) =>
    resolveKit(agent, null, { ...MAX_PROGRESS, mindscape }, DEFAULT_KIT_OPTIONS).lines
      .filter((l) => l.on && l.stat === stat)
      .reduce((s, l) => s + (l.value ?? 0), 0)
  /** Quanto o stat sobe ao passar do mindscape anterior para `m`. */
  const step = (agent: string, m: number, stat: string) => total(agent, m, stat) - total(agent, m - 1, stat)

  // [agente, mindscape, stat, valor]
  const CASES: [string, number, string, number][] = [
    ['Aria', 1, 'anom_crit_', 0.25],
    ['Aria', 1, 'anom_crit_dmg_', 0.25],
    ['Aria', 2, 'defIgn_', 0.16],
    ['Aria', 6, 'defIgn_', 0.08],
    ['Aria', 6, 'dmg_ult', 0.4],
    ['Cissia', 1, 'defIgn_', 0.024],
    ['Cissia', 1, 'resIgn_', 0.05],
    ['Cissia', 2, 'dmg_basic', 0.35],
    ['NangongYu', 1, 'resRed_', 0.18],
    ['NangongYu', 4, 'anomProf', 40],
    ['Norma', 1, 'resRed_', 0.15],
    ['Promeia', 2, 'anomProf', 40],
    ['Promeia', 6, 'resIgn_', 0.15],
    ['Pyrois', 1, 'crit_', 0.08],
    ['Remielle', 1, 'resIgn_', 0.5],
    ['Sigrid', 1, 'c_atk_', 0.25],
    ['Sigrid', 2, 'c_pen_', 0.24],
    ['Sigrid', 4, 'dmg_', 0.18],
    ['StarlightBilly', 1, 'resIgn_', 0.18],
    ['StarlightBilly', 2, 'dmg_ult', 0.5],
    ['StarlightBilly', 2, 'dmg_exSpecial', 0.5],
    ['StarlightBilly', 4, 'c_crit_dmg_', 0.16],
    ['StarlightBilly', 6, 'sheer_dmg_', 0.18],
    ['Velina', 1, 'resIgn_', 0.2],
    ['Velina', 4, 'c_atk_', 0.15],
  ]
  it.each(CASES)('%s M%i: %s +%d', (agent, m, stat, value) => {
    expect(step(agent, m, stat)).toBeCloseTo(value, 9)
    // o mindscape anterior ainda não tem o efeito
    expect(total(agent, m - 1, stat)).toBeLessThan(total(agent, m, stat))
  })

  it('Norma M2: Tech Divide passa de 30% para 60% de multiplicador de atordoamento como buff de time', () => {
    const stun = (m: number) =>
      resolveTeammateKit(AGENT_BY_KEY.Norma, null, { ...MAX_PROGRESS, mindscape: m }, AGENT_BY_KEY.Ellen, () => 2500, { ...DEFAULT_KIT_OPTIONS, team: null }).lines.find((l) => l.stat === 'stunBonus_')!.value
    expect(stun(1)).toBeCloseTo(0.3, 9)
    expect(stun(2)).toBeCloseTo(0.6, 9)
  })
})

describe('Golpes extras dos mindscapes das fichas provisórias (Prydwen, 12/11/2026)', () => {
  const extra = (agent: string, mindscape: number) =>
    resolveKit(agent, null, { ...MAX_PROGRESS, mindscape }, DEFAULT_KIT_OPTIONS).lines.filter((l) => l.on && l.extraRow).map((l) => l.extraRow!)

  it('Cissia: Corrode Bone especial (254,4% = 126,8% + 11,6% × 11) a partir do M4 e de novo no M6', () => {
    expect(extra('Cissia', 3)).toHaveLength(0)
    const m4 = extra('Cissia', 4)
    expect(m4).toHaveLength(1)
    expect(m4[0]).toMatchObject({ multiplier: 254.4, count: 3, damageType: 'basic' })
    expect(extra('Cissia', 6)).toHaveLength(2)
  })

  it('Norma M6: 8 mísseis de 200% do ATK como Ultimate', () => {
    expect(extra('Norma', 5)).toHaveLength(0)
    expect(extra('Norma', 6)[0]).toMatchObject({ multiplier: 1600, damageType: 'ult', count: 1 })
  })

  it('Nangong Yu M6: Abloom extra de Corrupção = 62,5 × (800% + 4 × 25%)', () => {
    expect(extra('NangongYu', 5)).toHaveLength(0)
    expect(extra('NangongYu', 6)[0]).toMatchObject({ kind: 'anomaly', multiplier: 562.5 })
  })

  it('Sigrid: 100% do ATK no M1; 80% + 90% + 100% por sequência no M6', () => {
    expect(extra('Sigrid', 0)).toHaveLength(0)
    expect(extra('Sigrid', 1).map((r) => r.multiplier)).toEqual([100])
    expect(extra('Sigrid', 6).map((r) => r.multiplier)).toEqual([100, 270])
  })

  it('Starlight Billy M6: 100% de Sheer Force por stack de Brilliant Starlight', () => {
    expect(extra('StarlightBilly', 5)).toHaveLength(0)
    expect(extra('StarlightBilly', 6)[0]).toMatchObject({ kind: 'sheer', multiplier: 100, count: 4 })
  })

  it('Promeia: Abloom por Trial by Cold de 635% (núcleo F), +120% no M2, ignorando 40% de DEF (+20% no M1); M6 acrescenta o Abloom de 200%', () => {
    const rows = (m: number) => extra('Promeia', m)
    expect(rows(0)).toHaveLength(1)
    expect(rows(0)[0]).toMatchObject({ kind: 'anomaly', multiplier: 635, count: 2 })
    expect(rows(0)[0].defIgn).toBeCloseTo(0.4, 9)
    expect(rows(1)[0].defIgn).toBeCloseTo(0.6, 9)
    expect(rows(2)[0].multiplier).toBe(755)
    expect(rows(5)).toHaveLength(1)
    expect(rows(6)).toHaveLength(2)
    expect(rows(6)[1]).toMatchObject({ kind: 'anomaly', multiplier: 200 })
  })

  it('Remielle: M4 +12% da soma dos Luminize (6512), M6 Luminize duplo (+1585) e +12% sobre os 8097', () => {
    expect(extra('Remielle', 3)).toHaveLength(0)
    expect(extra('Remielle', 4).map((r) => r.multiplier)).toEqual([781.4])
    expect(extra('Remielle', 6).map((r) => r.multiplier)).toEqual([1585, 971.6])
  })

  it('os golpes extras são do próprio agente: como colega, nenhum deles entra', () => {
    for (const k of ['Cissia', 'Norma', 'NangongYu', 'Sigrid', 'StarlightBilly', 'Promeia', 'Remielle']) {
      const kit = resolveTeammateKit(AGENT_BY_KEY[k], null, { ...MAX_PROGRESS, mindscape: 6 }, AGENT_BY_KEY.Ellen, () => 2500, { ...DEFAULT_KIT_OPTIONS, team: null })
      expect(kit.lines.filter((l) => l.extraRow), k).toHaveLength(0)
    }
  })
})

describe('Promeia e Velina: o que tinha ficado de fora (Prydwen e parâmetros do ZO, 12/11/2026)', () => {
  it('Promeia: Dano de Abloom do time +0,35% por ponto de Maestria inicial acima de 150, sem teto', () => {
    const buff = (am: number) =>
      resolveTeammateKit(AGENT_BY_KEY.Promeia, null, MAX_PROGRESS, AGENT_BY_KEY.Vivian, (n) => (n === 'initial.anomMas' ? am : 0), { ...DEFAULT_KIT_OPTIONS, team: null }).lines.find((l) => l.stat === 'buff_anomaly_')?.value ?? 0
    expect(buff(150)).toBe(0)
    expect(buff(100)).toBe(0)
    expect(buff(250)).toBeCloseTo(0.35, 9)
    expect(buff(400)).toBeCloseTo(0.875, 9)
  })

  it('Velina: a Windswept ganha +15% no M2 (soma ao +10% do adicional) e ~+20% no M6', () => {
    const windswept = (m: number) => {
      const rows = presetRows('Velina', { ...MAX_PROGRESS, mindscape: m })!
      return rows.find((r) => r.label.startsWith('Windswept'))!.bonus
    }
    expect(windswept(0)).toBeCloseTo(0.1, 9)
    expect(windswept(1)).toBeCloseTo(0.1, 9)
    expect(windswept(2)).toBeCloseTo(0.25, 9)
    expect(windswept(5)).toBeCloseTo(0.25, 9)
    expect(windswept(6)).toBeCloseTo(0.45, 9)
  })

  it('Promeia: o Abloom dos colegas ignora 40% de DEF (60% no M1), só nos golpes marcados como Abloom', () => {
    const lines = (m: number) =>
      resolveTeammateKit(AGENT_BY_KEY.Promeia, null, { ...MAX_PROGRESS, mindscape: m }, AGENT_BY_KEY.Velina, () => 2500, { ...DEFAULT_KIT_OPTIONS, team: null }).lines.filter((l) => l.row)
    expect(lines(0)).toHaveLength(1)
    expect(lines(0)[0].row).toMatchObject({ field: 'defIgn', match: { abloom: true } })
    expect(lines(0)[0].row!.value).toBeCloseTo(0.4, 9)
    expect(lines(1)[0].row!.value).toBeCloseTo(0.6, 9)

    const rows = presetRows('Velina', MAX_PROGRESS)!.map((r, i) => ({ ...r, id: String(i) }))
    const out = applyRowLines(rows, lines(0).map((l) => ({ row: l.row, on: true })))
    const abl = out.filter((r) => r.abloom)
    expect(abl.map((r) => r.label)).toEqual(['Abloom: Condensed Cyclone (1,45×)', 'Abloom: Sweeping Cyclone (2,55×)', 'Abloom: Ultimate (6,8×)'])
    for (const r of abl) expect(r.defIgn).toBeCloseTo(0.4, 9)
    for (const r of out.filter((r) => !r.abloom)) expect(r.defIgn ?? 0).toBe(0)
  })
})

describe('Abloom de Vivian, Aria, Grace, Burnice e Phoenix (Prydwen e ZO, 12/11/2026)', () => {
  const rows = (agent: string, mindscape = 0) => presetRows(agent, { ...MAX_PROGRESS, mindscape })!
  const abl = (agent: string, mindscape = 0) => rows(agent, mindscape).filter((r) => r.abloom)

  it('Grace: Pulse Grenade = 280% da Choque original (125) = 350% do ATK; Burnice: 600% da Queimadura (50) = 300%, 2 por rotação', () => {
    expect(abl('Grace')).toHaveLength(1)
    expect(abl('Grace')[0]).toMatchObject({ kind: 'anomaly', multiplier: 350, count: 1 })
    expect(abl('Burnice')).toHaveLength(1)
    expect(abl('Burnice')[0]).toMatchObject({ kind: 'anomaly', multiplier: 300, count: 2 })
  })

  it('Vivian: Abloom com 6,15% por 10 de Proficiência (núcleo F); M2 vai a 130% e ignora 15% da RES; M4 faz o Featherbloom sempre critar; M6 acrescenta o Abloom especial', () => {
    const a0 = abl('Vivian', 0)
    expect(a0).toHaveLength(1)
    expect(a0[0]).toMatchObject({ scaleStat: 'anomProf', multiplier: 62.5, count: 4 })
    expect(a0[0].scalePer).toBeCloseTo(0.00615, 9)
    expect(a0[0].resIgn).toBeUndefined()
    const a2 = abl('Vivian', 2)[0]
    expect(a2.scalePer).toBeCloseTo(0.00615 * 1.3, 9)
    expect(a2.resIgn).toBeCloseTo(0.15, 9)
    expect(rows('Vivian', 3).find((r) => r.label.startsWith('Basic Attack: Featherbloom'))!.crit).toBeUndefined()
    expect(rows('Vivian', 4).find((r) => r.label.startsWith('Basic Attack: Featherbloom'))!.crit).toBe(1)
    expect(rows('Vivian', 4).find((r) => r.label.startsWith('Basic Attack: Featherbloom'))!.multiplier).toBeCloseTo(440, 6)
    expect(abl('Vivian', 5)).toHaveLength(1)
    const a6 = abl('Vivian', 6)
    expect(a6).toHaveLength(2)
    expect(a6[1].scalePer).toBeCloseTo(0.00615 * 1.3 * 3, 9)
  })

  it('Aria: Abloom com 27,5% por 10 de Maestria inicial (núcleo F), +50% com o alvo atordoado', () => {
    const a = abl('Aria')
    expect(a).toHaveLength(1)
    expect(a[0]).toMatchObject({ scaleStat: 'anomMas', multiplier: 62.5, stunScale: 0.5, count: 2 })
    expect(a[0].scalePer).toBeCloseTo(0.0275, 9)
  })

  it('o dano do Abloom cresce com o stat: Proficiência x2 = x4 (também entra na anomalia), Maestria x2 = x2, e o alvo atordoado x1,5 na Aria', () => {
    const enemy = (stunned: boolean) => ({ def: 0, res: 0, stunned, stunMultiplier: 100 })
    const v = emptyFull()
    const dmg = (row: Omit<ComboRow, 'id'>, ap: number, am: number, stunned = false) => {
      const f = new Float64Array(FINAL_COUNT)
      f[F.atk] = 2000
      f[F.anomProf] = ap
      f[F.anomMas] = am
      return rowDamage(v, f, compileRow({ ...row, id: 'x', attribute: 'ether' } as ResolvedRow), enemy(stunned), 'avg')
    }
    const vivian = abl('Vivian')[0]
    expect(dmg(vivian, 600, 100) / dmg(vivian, 300, 100)).toBeCloseTo(4, 9)
    const aria = abl('Aria')[0]
    expect(dmg(aria, 300, 400) / dmg(aria, 300, 200)).toBeCloseTo(2, 9)
    expect(dmg(aria, 300, 200, true) / dmg(aria, 300, 200, false)).toBeCloseTo(1.5, 9)
    // valor absoluto da Vivian com 330 de Proficiência: 62,5% x 0,00615 x 330 do ATK, vezes a fórmula da anomalia
    const expected = (62.5 / 100) * 0.00615 * 330 * 2000 * (330 / 100) * ANOMALY_LEVEL_MULT * 4
    expect(dmg(vivian, 330, 0)).toBeCloseTo(expected, 4)
  })

  it('Phoenix: Abloom de 445% e 597% com +40% de Dano Crít.; M4 acrescenta 3 Abloom de 600%; M6 faz todos ignorarem 40% de DEF', () => {
    const a = (m: number) => abl('Phoenix', m)
    expect(a(0).map((r) => r.multiplier)).toEqual([445, 597])
    for (const r of a(0)) expect(r.critDmg).toBeCloseTo(0.4, 9)
    expect(a(3)).toHaveLength(2)
    expect(a(4).map((r) => [r.multiplier, r.count])).toEqual([[445, 2], [597, 1], [600, 3]])
    for (const r of a(5)) expect(r.defIgn).toBeUndefined()
    for (const r of a(6)) expect(r.defIgn).toBeCloseTo(0.4, 9)
  })
})
