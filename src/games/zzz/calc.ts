import type { Evaluator } from '../../core/types'
import { ANOMALY_LEVEL_MULT, DEF_LEVEL_FACTOR } from './data'
import { attrDmgKey, FULL_DIMS, IDX, typeDmgKey } from './layout'
import type { Attribute, CritMode, DamageType, EnemyConfig, FinalStat, HitKind, MinConstraint, Scaling } from './types'

export interface BaseStats {
  hp: number
  atk: number
  def: number
  impact: number
  anomMas: number
  anomProf: number
  enerRegen: number
}

export interface ResolvedRow {
  id: string
  label: string
  kind: HitKind
  damageType: DamageType
  attribute: Attribute
  scaling: Scaling
  multiplier: number
  count: number
  /** Bônus de dano só deste golpe (ex.: adicional da Miyabi no Shimotsuki), somado ao bônus de dano. */
  bonus?: number
}

/**
 * Efeito que depende de um stat do próprio agente: valor = min(cap, max(0, (fonte - limiar) * razão)).
 * Ex.: Jane ganha +2 de ATK por ponto de Proficiência acima de 120 (até 600).
 */
export const CONV_SOURCES = ['anomProf', 'anomMasInitial', 'enerRegenInitial', 'atkInitial'] as const
export type ConvSource = (typeof CONV_SOURCES)[number]
export const CONV_TARGETS = ['c_atk', 'c_anomMas', 'crit_', 'dmg_', 'anom_crit_', 'anom_crit_dmg_'] as const
export type ConvTarget = (typeof CONV_TARGETS)[number]

export interface Conversion {
  source: ConvSource
  threshold: number
  ratio: number
  cap: number
  target: ConvTarget
}

export interface ZzzEvalConfig {
  active: number[]
  constants: number[]
  base: BaseStats
  rupture: boolean
  rows: ResolvedRow[]
  critMode: CritMode
  enemy: EnemyConfig
  constraints: MinConstraint[]
  conversions?: Conversion[]
}

export const F = {
  atkInitial: 0,
  atk: 1,
  hpInitial: 2,
  hp: 3,
  defInitial: 4,
  def: 5,
  crit_: 6,
  crit_dmg_: 7,
  pen_: 8,
  pen: 9,
  anomProf: 10,
  anomMas: 11,
  impact: 12,
  enerRegen: 13,
  sheerForce: 14,
  /** Bônus de dano vindo de conversões (somado ao bônus de dano de todo golpe). */
  dmgExtra: 15,
  /** Taxa e dano crítico de Anomalia vindos de conversões (só para Anomalia, não Desordem). */
  anomCrit: 16,
  anomCritDmg: 17,
} as const
export const FINAL_COUNT = 18

export const FINAL_INDEX: Record<FinalStat, number> = {
  atk: F.atk,
  hp: F.hp,
  def: F.def,
  crit_: F.crit_,
  crit_dmg_: F.crit_dmg_,
  pen_: F.pen_,
  pen: F.pen,
  anomProf: F.anomProf,
  anomMas: F.anomMas,
  impact: F.impact,
  enerRegen: F.enerRegen,
  sheerForce: F.sheerForce,
}

const I = IDX

/** Conversões compiladas: [fonte, limiar, razão, teto, alvo] em sequência. */
export type CompiledConv = Float64Array

export function compileConversions(list: Conversion[] | undefined): CompiledConv | undefined {
  if (!list || !list.length) return undefined
  const out = new Float64Array(list.length * 5)
  list.forEach((c, i) => {
    out[i * 5] = CONV_SOURCES.indexOf(c.source)
    out[i * 5 + 1] = c.threshold
    out[i * 5 + 2] = c.ratio
    out[i * 5 + 3] = c.cap
    out[i * 5 + 4] = CONV_TARGETS.indexOf(c.target)
  })
  return out
}

export function computeFinals(v: Float64Array, b: BaseStats, rupture: boolean, out: Float64Array, conv?: CompiledConv) {
  const atkI = b.atk * (1 + v[I.atk_]) + v[I.atk]
  const hpI = b.hp * (1 + v[I.hp_]) + v[I.hp]
  const hp = hpI * (1 + v[I.c_hp_]) + v[I.c_hp]
  const defI = b.def * (1 + v[I.def_]) + v[I.def]
  const def = defI * (1 + v[I.c_def_]) + v[I.c_def]
  const apI = b.anomProf * (1 + v[I.anomProf_]) + v[I.anomProf]
  const ap = apI * (1 + v[I.c_anomProf_]) + v[I.c_anomProf]
  const amI = b.anomMas * (1 + v[I.anomMas_]) + v[I.anomMas]
  const impI = b.impact * (1 + v[I.impact_]) + v[I.impact]
  const imp = impI * (1 + v[I.c_impact_]) + v[I.c_impact]
  const erI = b.enerRegen * (1 + v[I.enerRegen_]) + v[I.enerRegen]
  const er = erI * (1 + v[I.c_enerRegen_])
  let atkAdd = 0
  let amAdd = 0
  let crAdd = 0
  let dmgAdd = 0
  let acr = 0
  let acd = 0
  if (conv) {
    for (let c = 0; c < conv.length; c += 5) {
      const src = conv[c]
      const x = src === 0 ? ap : src === 1 ? amI : src === 2 ? erI : atkI
      let val = (x - conv[c + 1]) * conv[c + 2]
      if (val < 0) val = 0
      else if (val > conv[c + 3]) val = conv[c + 3]
      const t = conv[c + 4]
      if (t === 0) atkAdd += val
      else if (t === 1) amAdd += val
      else if (t === 2) crAdd += val
      else if (t === 3) dmgAdd += val
      else if (t === 4) acr += val
      else acd += val
    }
  }
  const atk = atkI * (1 + v[I.c_atk_]) + v[I.c_atk] + atkAdd
  const am = amI * (1 + v[I.c_anomMas_]) + v[I.c_anomMas] + amAdd
  let cr = v[I.crit_] + v[I.c_crit_] + crAdd
  let cd = v[I.crit_dmg_] + v[I.c_crit_dmg_]
  if (v[I.ind_thorned] >= 1) cr += defI >= 1800 ? 0.16 : defI >= 1000 ? 0.08 : 0
  if (v[I.ind_bbs] >= 1 && am >= 115) cd += 0.3
  if (v[I.ind_kots] >= 1) cd += cr >= 0.5 ? 0.3 : 0.15
  out[F.atkInitial] = atkI
  out[F.atk] = atk
  out[F.hpInitial] = hpI
  out[F.hp] = hp
  out[F.defInitial] = defI
  out[F.def] = def
  out[F.crit_] = cr
  out[F.crit_dmg_] = cd
  out[F.pen_] = v[I.pen_] + v[I.c_pen_]
  out[F.pen] = v[I.pen] + v[I.c_pen]
  out[F.anomProf] = ap
  out[F.anomMas] = am
  out[F.impact] = imp
  out[F.enerRegen] = er
  out[F.sheerForce] = (rupture ? 0.3 * atk + 0.1 * hp : 0) + v[I.c_sheerForce]
  out[F.dmgExtra] = dmgAdd
  out[F.anomCrit] = acr
  out[F.anomCritDmg] = acd
}

export interface RowBreakdown {
  id: string
  label: string
  perHit: number
  total: number
  base: number
  crit: number
  dmgBonus: number
  defMult: number
  resMult: number
  other: number
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x)

export interface CompiledRow {
  row: ResolvedRow
  kind: 0 | 1 | 2 | 3
  attrIdx: number
  typeIdx: number
  kindDmgIdx: number
  scaling: number
  mult: number
  count: number
  bonus: number
}

const KIND_CODE: Record<HitKind, 0 | 1 | 2 | 3> = { standard: 0, sheer: 1, anomaly: 2, disorder: 3 }

export function compileRow(row: ResolvedRow): CompiledRow {
  const t = typeDmgKey(row.damageType)
  const kind = KIND_CODE[row.kind]
  return {
    row,
    kind,
    attrIdx: I[attrDmgKey(row.attribute)],
    typeIdx: t ? I[t] : -1,
    kindDmgIdx: kind === 2 ? I.dmg_anomaly : kind === 3 ? I.dmg_disorder : -1,
    scaling: row.scaling === 'hp' ? F.hp : row.scaling === 'def' ? F.def : F.atk,
    mult: row.multiplier / 100,
    count: row.count,
    bonus: row.bonus ?? 0,
  }
}

export function rowDamage(
  v: Float64Array,
  f: Float64Array,
  r: CompiledRow,
  enemy: EnemyConfig,
  critMode: CritMode,
  detail?: RowBreakdown,
): number {
  const kind = r.kind
  let dmgBonus = 1 + v[I.dmg_] + v[r.attrIdx] + f[F.dmgExtra] + r.bonus
  if (r.typeIdx >= 0) dmgBonus += v[r.typeIdx]
  if (r.kindDmgIdx >= 0) dmgBonus += v[r.kindDmgIdx]
  const resMult = 1 - enemy.res + v[I.resRed_] + v[I.resIgn_]
  let other = (1 + v[I.dmgInc_]) * (enemy.stunned ? enemy.stunMultiplier / 100 + v[I.stunBonus_] : 1)
  let base: number
  let crit: number
  let defMult = 1
  if (kind !== 1) {
    const defFactor = Math.max(0, 1 - v[I.defRed_] - v[I.defIgn_])
    const effDef = Math.max(0, enemy.def * defFactor * (1 - f[F.pen_]) - f[F.pen])
    defMult = DEF_LEVEL_FACTOR / (DEF_LEVEL_FACTOR + effDef)
  }
  if (kind <= 1) {
    const cr = clamp01(f[F.crit_])
    crit = critMode === 'avg' ? 1 + cr * f[F.crit_dmg_] : 1 + f[F.crit_dmg_]
    other *= 1 + v[I.direct_dmg_]
    if (kind === 1) {
      base = r.mult * f[F.sheerForce]
      other *= 1 + v[I.sheer_dmg_]
    } else {
      base = r.mult * f[r.scaling]
    }
  } else {
    base = r.mult * f[F.atk] * (1 + v[I.anom_base_])
    if (kind === 2) {
      const acd = v[I.anom_crit_dmg_] + f[F.anomCritDmg]
      crit = critMode === 'avg' ? 1 + clamp01(v[I.anom_crit_] + f[F.anomCrit]) * acd : 1 + acd
    } else crit = 1
    other *= (1 + (kind === 2 ? v[I.buff_anomaly_] : v[I.buff_disorder_])) * (f[F.anomProf] / 100) * ANOMALY_LEVEL_MULT
  }
  const perHit = base * crit * dmgBonus * defMult * resMult * other
  if (detail) {
    detail.id = r.row.id
    detail.label = r.row.label
    detail.perHit = perHit
    detail.total = perHit * r.count
    detail.base = base
    detail.crit = crit
    detail.dmgBonus = dmgBonus
    detail.defMult = defMult
    detail.resMult = resMult
    detail.other = other
  }
  return perHit * r.count
}

export function compileZzz(config: ZzzEvalConfig): Evaluator {
  const full = Float64Array.from(config.constants)
  const act = Int32Array.from(config.active)
  const kAct = Float64Array.from(config.active.map((i) => config.constants[i]))
  const fin = new Float64Array(FINAL_COUNT)
  const rows = config.rows.map(compileRow)
  const cons = config.constraints.map((c) => [FINAL_INDEX[c.stat], c.min] as const)
  const { base, rupture, enemy, critMode } = config
  const conv = compileConversions(config.conversions)
  return {
    evaluate(s: Float64Array): number {
      for (let j = 0; j < act.length; j++) full[act[j]] = kAct[j] + s[j]
      computeFinals(full, base, rupture, fin, conv)
      for (let c = 0; c < cons.length; c++) if (fin[cons[c][0]] < cons[c][1]) return -Infinity
      let total = 0
      for (let r = 0; r < rows.length; r++) total += rowDamage(full, fin, rows[r], enemy, critMode)
      return total
    },
    linearBound: makeLinearBound(config, act, kAct, rows),
    maxTerms: rows.length,
  }
}

function makeLinearBound(config: ZzzEvalConfig, act: Int32Array, kAct: Float64Array, rows: CompiledRow[]) {
  const constants = Float64Array.from(config.constants)
  const lo = Float64Array.from(constants)
  const hi = Float64Array.from(constants)
  const fLo = new Float64Array(FINAL_COUNT)
  const fHi = new Float64Array(FINAL_COUNT)
  const a = new Float64Array(FULL_DIMS)
  const dims = act.length
  const { base, rupture, enemy, critMode } = config
  const conv = compileConversions(config.conversions)
  let b = 0
  let ok = true
  // Conversões são crescentes nos stats de origem, então o valor no canto "hi" é um teto para toda a caixa
  // e entra como constante no limite (o que mantém o limite válido).
  let atkConvHi = 0

  const addLog = (c0: number, terms: number[]) => {
    let L = c0
    for (let i = 0; i < terms.length; i += 2) L += terms[i + 1] * hi[terms[i]]
    if (!(L > 0)) {
      ok = false
      return
    }
    for (let i = 0; i < terms.length; i += 2) a[terms[i]] += terms[i + 1] / L
    b += Math.log(L) - 1 + c0 / L
  }

  const statTerms = (kind: 'atk' | 'hp' | 'def', scale: number, out: number[]): number => {
    const bv = base[kind]
    const pct = I[`${kind}_` as const]
    const flat = I[kind]
    const cPct = I[`c_${kind}_` as const]
    const cFlat = I[`c_${kind}` as const]
    const r = 1 + hi[cPct]
    out.push(pct, scale * bv * r, flat, scale * r, cFlat, scale)
    return scale * bv * r + (kind === 'atk' ? scale * atkConvHi : 0)
  }

  return (sLo: Float64Array, sHi: Float64Array, A: Float64Array, B: Float64Array): number => {
    for (let j = 0; j < dims; j++) {
      lo[act[j]] = kAct[j] + sLo[j]
      hi[act[j]] = kAct[j] + sHi[j]
    }
    computeFinals(hi, base, rupture, fHi, conv)
    computeFinals(lo, base, rupture, fLo, conv)
    atkConvHi = fHi[F.atk] - (fHi[F.atkInitial] * (1 + hi[I.c_atk_]) + hi[I.c_atk])
    let t = 0
    for (const r of rows) {
      a.fill(0)
      b = Math.log(r.mult * r.count)
      ok = true
      const kind = r.kind
      const terms: number[] = []
      if (kind === 0) {
        const c0 = statTerms(r.scaling === F.hp ? 'hp' : r.scaling === F.def ? 'def' : 'atk', 1, terms)
        addLog(c0, terms)
      } else if (kind === 1) {
        let c0 = 0
        if (rupture) {
          c0 += statTerms('atk', 0.3, terms)
          c0 += statTerms('hp', 0.1, terms)
        }
        terms.push(I.c_sheerForce, 1)
        addLog(c0, terms)
      } else {
        const c0 = statTerms('atk', 1, terms)
        addLog(c0, terms)
        addLog(1, [I.anom_base_, 1])
        const rAp = 1 + hi[I.c_anomProf_]
        addLog(base.anomProf * rAp, [I.anomProf_, base.anomProf * rAp, I.anomProf, rAp, I.c_anomProf, 1])
        b += Math.log(ANOMALY_LEVEL_MULT / 100)
        addLog(1, [kind === 2 ? I.buff_anomaly_ : I.buff_disorder_, 1])
        if (kind === 2) {
          const ac = clamp01(hi[I.anom_crit_] + fHi[F.anomCrit])
          const acd = hi[I.anom_crit_dmg_] + fHi[F.anomCritDmg]
          b += Math.log(critMode === 'avg' ? 1 + ac * acd : 1 + acd)
        }
      }
      if (kind <= 1) {
        const thrCR = fHi[F.crit_] - (hi[I.crit_] + hi[I.c_crit_])
        const thrCD = fHi[F.crit_dmg_] - (hi[I.crit_dmg_] + hi[I.c_crit_dmg_])
        if (critMode === 'crit') {
          addLog(1 + thrCD, [I.crit_dmg_, 1, I.c_crit_dmg_, 1])
        } else {
          const xu = clamp01(fHi[F.crit_])
          const yl = Math.max(0, fLo[F.crit_dmg_])
          addLog(1 + xu * thrCD + yl * thrCR - xu * yl, [I.crit_dmg_, xu, I.c_crit_dmg_, xu, I.crit_, yl, I.c_crit_, yl])
        }
        addLog(1, [I.direct_dmg_, 1])
        if (kind === 1) addLog(1, [I.sheer_dmg_, 1])
      }
      const dmgTerms = [I.dmg_, 1, r.attrIdx, 1]
      if (r.typeIdx >= 0) dmgTerms.push(r.typeIdx, 1)
      if (r.kindDmgIdx >= 0) dmgTerms.push(r.kindDmgIdx, 1)
      addLog(1 + fHi[F.dmgExtra] + r.bonus, dmgTerms)
      addLog(1 - enemy.res, [I.resRed_, 1, I.resIgn_, 1])
      addLog(1, [I.dmgInc_, 1])
      if (enemy.stunned) addLog(enemy.stunMultiplier / 100, [I.stunBonus_, 1])
      if (kind !== 1) {
        const k = Math.max(0, 1 - hi[I.defRed_] - hi[I.defIgn_])
        const dk = enemy.def * k
        const z = (v: Float64Array) => dk * (1 - v[I.pen_] - v[I.c_pen_]) - v[I.pen] - v[I.c_pen]
        const zLo = z(hi)
        const zHi = z(lo)
        const logM = (x: number) => Math.log(DEF_LEVEL_FACTOR) - Math.log(DEF_LEVEL_FACTOR + Math.max(0, x))
        if (zLo >= 0) {
          const slope = zHi > zLo ? (logM(zHi) - logM(zLo)) / (zHi - zLo) : 0
          b += logM(zLo) + slope * (dk - zLo)
          a[I.pen_] += -slope * dk
          a[I.c_pen_] += -slope * dk
          a[I.pen] += -slope
          a[I.c_pen] += -slope
        }
      }
      if (!ok) return 0
      let bt = b
      for (let k = 0; k < FULL_DIMS; k++) if (a[k] !== 0) bt += a[k] * constants[k]
      const o = t * dims
      for (let j = 0; j < dims; j++) A[o + j] = a[act[j]]
      B[t] = bt
      t++
    }
    return t
  }
}

export interface BuildDetail {
  finals: Float64Array
  rows: RowBreakdown[]
  total: number
  feasible: boolean
  full: Float64Array
}

export function describe(config: ZzzEvalConfig, s: Float64Array): BuildDetail {
  const full = Float64Array.from(config.constants)
  config.active.forEach((idx, j) => (full[idx] = config.constants[idx] + s[j]))
  return describeFull(config, full)
}

export function describeFull(config: ZzzEvalConfig, full: Float64Array): BuildDetail {
  const fin = new Float64Array(FINAL_COUNT)
  computeFinals(full, config.base, config.rupture, fin, compileConversions(config.conversions))
  const rows: RowBreakdown[] = config.rows.map((row) => {
    const d = {} as RowBreakdown
    rowDamage(full, fin, compileRow(row), config.enemy, config.critMode, d)
    return d
  })
  const feasible = config.constraints.every((c) => fin[FINAL_INDEX[c.stat]] >= c.min)
  return { finals: fin, rows, total: rows.reduce((a, r) => a + r.total, 0), feasible, full }
}

export function emptyFull(): Float64Array {
  return new Float64Array(FULL_DIMS)
}
