import type { Evaluator } from '../../core/types'
import { ANOMALY_LEVEL_MULT, DEF_LEVEL_FACTOR } from './data'
import { disorderEvents, THRESHOLD_GROWTH, type TriggerModel, triggerFactor } from './anomalyMath'
import { stunUptime } from './stun'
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
  /** Bônus só deste golpe (buffs do kit que valem para certas habilidades ou tipos de dano). */
  bonus?: number
  crit?: number
  critDmg?: number
  defIgn?: number
  resIgn?: number
  /** Aumento do multiplicador da habilidade (ex.: +30% = 0,3). */
  mult?: number
  /** Bônus de Dano Sheer específico deste golpe (ex.: Qingming Birdcage em Ultimate/EX). */
  sheerDmg?: number
  /** Multiplicador que cresce com um stat da build (só anomalia/Abloom): multiplicador × scalePer × stat. */
  scaleStat?: 'anomProf' | 'anomMas'
  scalePer?: number
  /** Aumento do multiplicador com o alvo atordoado (ex.: +50% = 0,5). */
  stunScale?: number
  /** Anomalia padrão (ver ComboRow.trigger). */
  trigger?: boolean
  /** Dados do cálculo de gatilhos desta linha: o dano é multiplicado pelos gatilhos da rotação (quando o inimigo tem anomalyRotation). */
  trig?: TriggerModel
  /** Gatilhos fixos da linha quando a frequência não entra no dano. */
  fixedTriggers?: number
  /** Disorder: gatilhos por rotação dos colegas de outro atributo (ver ComboRow.disorderTeam). */
  disorderTeam?: number
  /** Limite de energia do EX Special (ver ComboRow.energy). */
  energy?: { need: number; extra: number; seconds: number }
  /** Aftershock (ver ComboRow.aftershock). */
  aftershock?: boolean
  /** Dano Afiado (Armorer): o crítico usa o Dano de Laceração no lugar do Dano Crítico, com uma segunda checagem acima de 100% de Taxa Crít. */
  sharp?: boolean
  /** Atordoamento pelo Daze (ver ComboRow.stun). */
  stun?: { seconds: number; bar: number; window: number; team: number; perImpact: number; perImpactBasic?: number }
}

/**
 * Efeito que depende de um stat do próprio agente: valor = clamp(a + b · fonte, lo, hi), somado ao alvo.
 * Ex.: Jane ganha +2 de ATK por ponto de Proficiência acima de 120 (até 600): a = -240, b = 2, lo = 0, hi = 600.
 */
export const CONV_SOURCES = [
  'final.anomProf',
  'initial.anomMas',
  'initial.enerRegen',
  'initial.atk',
  'final.atk',
  'initial.hp',
  'final.hp',
  'final.def',
  'initial.def',
  'final.crit_',
  'final.crit_dmg_',
  'initial.crit_dmg_',
  'initial.crit_',
  'final.impact',
  'initial.impact',
  'final.anomMas',
  'final.enerRegen',
  'final.sheerForce',
  'final.pen_',
  'initial.anomProf',
] as const
export type ConvSource = (typeof CONV_SOURCES)[number]
export const CONV_TARGETS = [
  'c_atk',
  'c_anomMas',
  'crit_',
  'dmg_',
  'anom_crit_',
  'anom_crit_dmg_',
  'c_hp',
  'crit_dmg_',
  'c_anomProf',
  'c_sheerForce',
  'c_pen_',
  'c_impact',
  'c_def',
  'anomBuildup_',
  'buff_anomaly_',
  'buff_disorder_',
  'aftershock_crit_dmg_',
  'chain_ult_mult_',
  'dazeInc_',
] as const
export type ConvTarget = (typeof CONV_TARGETS)[number]

export interface Conversion {
  source: ConvSource
  a: number
  b: number
  lo: number
  hi: number
  target: ConvTarget
  /** Limiar mínimo da fonte para ativar o efeito (abaixo dele vale 0). */
  minSrc?: number
}

/** Forma comum: (fonte - limiar) · razão, entre 0 e o teto. */
export function linearConv(source: ConvSource, threshold: number, ratio: number, cap: number, target: ConvTarget): Conversion {
  return { source, a: -threshold * ratio, b: ratio, lo: 0, hi: cap, target }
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
  /**
   * Objetivo substituto (soma ponderada dos stats finais, índices de `F`) no lugar do dano do combo: usado na etapa 1 da busca por
   * Valor no time, que depois reordena os finalistas pelo valor exato. Pesos não negativos, então o objetivo cresce com os stats.
   */
  surrogate?: { terms: { f: number; w: number }[]; /** Soma dos stats dos discos de uma build típica: o ponto onde o objetivo é linearizado (permite o limite linear da busca). */ at?: number[] }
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
  /** Bônus dinâmicos vindos de conversões de kit/W-Engine. */
  anomBuildup: 18,
  buffAnomaly: 19,
  buffDisorder: 20,
  aftershockCritDmg: 21,
  chainUltMult: 22,
  enerRegenInitial: 23,
  dazeInc: 24,
} as const
export const FINAL_COUNT = 25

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

/** Conversões compiladas: [fonte, a, b, lo, hi, alvo, minSrc] em sequência. */
export type CompiledConv = Float64Array
const CONV_STRIDE = 7

export function compileConversions(list: Conversion[] | undefined): CompiledConv | undefined {
  if (!list || !list.length) return undefined
  const out = new Float64Array(list.length * CONV_STRIDE)
  list.forEach((c, i) => {
    const o = i * CONV_STRIDE
    out[o] = CONV_SOURCES.indexOf(c.source)
    out[o + 1] = c.a
    out[o + 2] = c.b
    out[o + 3] = c.lo
    out[o + 4] = c.hi
    out[o + 5] = CONV_TARGETS.indexOf(c.target)
    out[o + 6] = c.minSrc ?? -Infinity
  })
  return out
}

const src = new Float64Array(CONV_SOURCES.length)
const add = new Float64Array(CONV_TARGETS.length)

/** Bônus em degrau aplicados no último computeFinals: Thorned Rose (Taxa Crít.), BBS e KotS (Dano Crít.). */
export const lastSteps = new Float64Array(3)
let frozenSteps: Float64Array | null = null
let lastConvSteps: Float64Array | null = null
let frozenConvSteps: Float64Array | null = null

/** Roda fn com os bônus em degrau travados nos valores de `v` (a build atual); eles voltam ao normal depois. */
export function withFrozenSteps<T>(v: Float64Array, config: ZzzEvalConfig, fn: () => T): T {
  const conv = compileConversions(config.conversions)
  lastConvSteps = conv ? new Float64Array(conv.length / CONV_STRIDE) : null
  computeFinals(v, config.base, config.rupture, new Float64Array(FINAL_COUNT), conv)
  frozenSteps = Float64Array.from(lastSteps)
  frozenConvSteps = lastConvSteps ? Float64Array.from(lastConvSteps) : null
  lastConvSteps = null
  try {
    return fn()
  } finally {
    frozenSteps = null
    frozenConvSteps = null
  }
}

export function computeFinals(v: Float64Array, b: BaseStats, rupture: boolean, out: Float64Array, conv?: CompiledConv) {
  const atkI = b.atk * (1 + v[I.atk_]) + v[I.atk]
  const hpI = b.hp * (1 + v[I.hp_]) + v[I.hp]
  const defI = b.def * (1 + v[I.def_]) + v[I.def]
  const apI = b.anomProf * (1 + v[I.anomProf_]) + v[I.anomProf]
  const amI = b.anomMas * (1 + v[I.anomMas_]) + v[I.anomMas]
  const impI = b.impact * (1 + v[I.impact_]) + v[I.impact]
  const erI = b.enerRegen * (1 + v[I.enerRegen_]) + v[I.enerRegen]
  let atk = atkI * (1 + v[I.c_atk_]) + v[I.c_atk]
  let hp = hpI * (1 + v[I.c_hp_]) + v[I.c_hp]
  let def = defI * (1 + v[I.c_def_]) + v[I.c_def]
  let ap = apI * (1 + v[I.c_anomProf_]) + v[I.c_anomProf]
  let am = amI * (1 + v[I.c_anomMas_]) + v[I.c_anomMas]
  let imp = impI * (1 + v[I.c_impact_]) + v[I.c_impact]
  const er = erI * (1 + v[I.c_enerRegen_]) + v[I.c_enerRegen]
  let cr = v[I.crit_] + v[I.c_crit_]
  let cd = v[I.crit_dmg_] + v[I.c_crit_dmg_]
  let pen_ = v[I.pen_] + v[I.c_pen_]
  let sfAdd = 0
  let dmgAdd = 0
  let acr = 0
  let acd = 0
  let anomBuildupAdd = 0
  let buffAnomAdd = 0
  let buffDisAdd = 0
  let afterCdAdd = 0
  let chainUltMultAdd = 0
  let dazeIncAdd = 0
  if (conv) {
    src[0] = ap
    src[1] = amI
    src[2] = erI
    src[3] = atkI
    src[4] = atk
    src[5] = hpI
    src[6] = hp
    src[7] = def
    src[8] = defI
    src[9] = cr
    src[10] = cd
    src[11] = v[I.crit_dmg_]
    src[12] = v[I.crit_]
    src[13] = imp
    src[14] = impI
    src[15] = am
    src[16] = er
    src[17] = (rupture ? 0.3 * atk + 0.1 * hp : 0) + v[I.c_sheerForce]
    src[18] = pen_
    src[19] = apI
    add.fill(0)
    for (let c = 0, idx = 0; c < conv.length; c += CONV_STRIDE, idx++) {
      const minS = conv[c + 6]
      if (minS > -Infinity && conv[c + 2] === 0 && frozenConvSteps && idx < frozenConvSteps.length) {
        add[conv[c + 5]] += frozenConvSteps[idx]
        continue
      }
      let val: number
      if (src[conv[c]] < minS) val = 0
      else {
        val = conv[c + 1] + conv[c + 2] * src[conv[c]]
        if (val < conv[c + 3]) val = conv[c + 3]
        else if (val > conv[c + 4]) val = conv[c + 4]
      }
      if (lastConvSteps && idx < lastConvSteps.length) lastConvSteps[idx] = val
      add[conv[c + 5]] += val
    }
    atk += add[0]
    am += add[1]
    cr += add[2]
    dmgAdd = add[3]
    acr = add[4]
    acd = add[5]
    hp += add[6]
    cd += add[7]
    ap += add[8]
    sfAdd = add[9]
    pen_ += add[10]
    imp += add[11]
    def += add[12]
    anomBuildupAdd = add[13]
    buffAnomAdd = add[14]
    buffDisAdd = add[15]
    afterCdAdd = add[16]
    chainUltMultAdd = add[17]
    dazeIncAdd = add[18]
  }
  // Bônus em degrau dos sets (Thorned Rose por DEF, BBS por Maestria, KotS por Taxa Crít.). Para medir o peso de um
  // substat só vale o ganho contínuo: freezeSteps trava os degraus no valor da build atual.
  const sT = frozenSteps ? frozenSteps[0] : v[I.ind_thorned] >= 1 ? (defI >= 1800 ? 0.16 : defI >= 1000 ? 0.08 : 0) : 0
  cr += sT
  const sB = frozenSteps ? frozenSteps[1] : v[I.ind_bbs] >= 1 && am >= 115 ? 0.3 : 0
  cd += sB
  const sK = frozenSteps ? frozenSteps[2] : v[I.ind_kots] >= 1 ? (cr >= 0.5 ? 0.3 : 0.15) : 0
  cd += sK
  lastSteps[0] = sT
  lastSteps[1] = sB
  lastSteps[2] = sK
  out[F.atkInitial] = atkI
  out[F.atk] = atk
  out[F.hpInitial] = hpI
  out[F.hp] = hp
  out[F.defInitial] = defI
  out[F.def] = def
  out[F.crit_] = cr
  out[F.crit_dmg_] = cd
  out[F.pen_] = pen_
  out[F.pen] = v[I.pen] + v[I.c_pen]
  out[F.anomProf] = ap
  out[F.anomMas] = am
  out[F.impact] = imp
  out[F.enerRegen] = er
  out[F.sheerForce] = (rupture ? 0.3 * atk + 0.1 * hp : 0) + v[I.c_sheerForce] + sfAdd
  out[F.dmgExtra] = dmgAdd
  out[F.anomCrit] = acr
  out[F.anomCritDmg] = acd
  out[F.anomBuildup] = anomBuildupAdd
  out[F.buffAnomaly] = buffAnomAdd
  out[F.buffDisorder] = buffDisAdd
  out[F.aftershockCritDmg] = afterCdAdd
  out[F.chainUltMult] = chainUltMultAdd
  out[F.enerRegenInitial] = erI
  out[F.dazeInc] = v[I.dazeInc_] + dazeIncAdd
}

/** Stats da ficha do agente, sem os bônus de combate (buffs de kit e de time, conversões): o que o jogo mostra fora de combate. */
export interface InitialStats {
  atk: number
  hp: number
  def: number
  crit_: number
  crit_dmg_: number
  pen_: number
  pen: number
  anomProf: number
  anomMas: number
  impact: number
  enerRegen: number
}

export function initialStats(v: Float64Array, b: BaseStats): InitialStats {
  return {
    atk: b.atk * (1 + v[I.atk_]) + v[I.atk],
    hp: b.hp * (1 + v[I.hp_]) + v[I.hp],
    def: b.def * (1 + v[I.def_]) + v[I.def],
    crit_: v[I.crit_],
    crit_dmg_: v[I.crit_dmg_],
    pen_: v[I.pen_],
    pen: v[I.pen],
    anomProf: b.anomProf * (1 + v[I.anomProf_]) + v[I.anomProf],
    anomMas: b.anomMas * (1 + v[I.anomMas_]) + v[I.anomMas],
    impact: b.impact * (1 + v[I.impact_]) + v[I.impact],
    enerRegen: b.enerRegen * (1 + v[I.enerRegen_]) + v[I.enerRegen],
  }
}

export interface ConversionState {
  /** Valor da fonte (ex.: Maestria inicial) na build. */
  source: number
  value: number
  /** O efeito bateu no teto e a fonte passou do ponto em que ele satura. */
  capped: boolean
  /** Valor da fonte a partir do qual o efeito não cresce mais. */
  saturation: number
}

/** Estado de cada conversão do kit na build (na mesma ordem de config.conversions). */
export function conversionStates(config: ZzzEvalConfig, full: Float64Array): ConversionState[] {
  const conv = compileConversions(config.conversions)
  if (!conv || !config.conversions) return []
  const fin = new Float64Array(FINAL_COUNT)
  computeFinals(full, config.base, config.rupture, fin, conv)
  return config.conversions.map((c, i) => {
    const x = src[conv[i * CONV_STRIDE]]
    const raw = c.a + c.b * x
    const below = c.minSrc !== undefined && x < c.minSrc
    const value = below ? 0 : Math.min(c.hi, Math.max(c.lo, raw))
    const saturation = c.minSrc !== undefined && c.b === 0 ? c.minSrc : c.b > 0 && Number.isFinite(c.hi) ? (c.hi - c.a) / c.b : Infinity
    const capped = c.minSrc !== undefined && c.b === 0 ? !below : c.b > 0 && raw > c.hi + 1e-9
    return { source: x, value, capped, saturation }
  })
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

/** Dano de Laceração base do Armorer (fixo em 150%; os bônus de Laceração do kit e do time somam). */
export const LACERATION_BASE = 1.5

/**
 * Multiplicador crítico do Dano Afiado: não usa Dano Crítico. A 1ª checagem (Taxa de 0 a 100%) aplica o Dano de Laceração e a 2ª (de 100% a
 * 200%) aplica de novo, multiplicando. Em média: (1 + min(Taxa, 1) × L) × (1 + max(0, Taxa − 1) × L); 200% é o teto.
 */
export function sharpCrit(rate: number, lac: number, avg: boolean): number {
  const r = rate < 0 ? 0 : rate > 2 ? 2 : rate
  return avg ? (1 + Math.min(r, 1) * lac) * (1 + Math.max(0, r - 1) * lac) : (1 + lac) * (r > 1 ? 1 + lac : 1)
}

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
  crit: number
  critDmg: number
  defIgn: number
  resIgn: number
  multUp: number
  sheerDmg: number
  isChainUlt: boolean
  /** Índice (F) do stat que escala o multiplicador, ou -1. */
  scaleIdx: number
  scaleK: number
  stunScale: number
  trig: TriggerModel | null
  /** Gatilhos fixos quando o modelo de frequência está desligado. */
  fixedTrig: number
  /** Disorder: gatilhos de outro atributo dos colegas por rotação, ou -1 se a linha não é de Disorder. */
  disTeam: number
  /** Limite de energia do EX Special, ou null. */
  energy: { need: number; extra: number; seconds: number } | null
  sharp: boolean
  /** Índice do bônus de dano de Aftershock, ou -1. */
  afterIdx: number
  stun: { seconds: number; bar: number; window: number; team: number; perImpact: number; perImpactBasic?: number } | null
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
    crit: row.crit ?? 0,
    critDmg: row.critDmg ?? 0,
    defIgn: row.defIgn ?? 0,
    resIgn: row.resIgn ?? 0,
    multUp: row.mult ?? 0,
    sheerDmg: row.sheerDmg ?? 0,
    isChainUlt: row.damageType === 'chain' || row.damageType === 'ult',
    scaleIdx: kind >= 2 && row.scaleStat && (row.scalePer ?? 0) > 0 ? F[row.scaleStat] : -1,
    scaleK: row.scalePer ?? 0,
    stunScale: kind >= 2 ? (row.stunScale ?? 0) : 0,
    trig: kind === 2 || (kind === 3 && row.disorderTeam !== undefined) ? (row.trig ?? null) : null,
    fixedTrig: kind === 2 ? (row.fixedTriggers ?? 1) : 1,
    disTeam: kind === 3 && row.disorderTeam !== undefined ? row.disorderTeam : -1,
    energy: kind <= 1 && row.energy && row.energy.need > 0 ? row.energy : null,
    stun: row.stun ?? null,
    sharp: kind === 0 && !!row.sharp,
    afterIdx: row.aftershock ? I.dmg_aftershock : -1,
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
  if (r.afterIdx >= 0 && r.afterIdx !== r.typeIdx) dmgBonus += v[r.afterIdx]
  const resMult = 1 - enemy.res + v[I.resRed_] + v[I.resIgn_] + r.resIgn
  // atordoamento: com o modelo de Daze, o multiplicador vale só na fração do tempo atordoado (1 como teto = sempre atordoado)
  const stunM = enemy.stunned ? enemy.stunMultiplier / 100 + v[I.stunBonus_] : 1
  const stunF = r.stun && enemy.stunned ? 1 + stunUptime(r.stun, f[F.impact], v[I.dazeBasic_], f[F.dazeInc]) * (stunM - 1) : stunM
  let other = (1 + v[I.dmgInc_]) * stunF
  let base: number
  let crit: number
  let defMult = 1
  if (kind !== 1) {
    const defFactor = Math.max(0, 1 - v[I.defRed_] - v[I.defIgn_] - r.defIgn)
    const effDef = Math.max(0, enemy.def * defFactor * (1 - f[F.pen_]) - f[F.pen])
    defMult = DEF_LEVEL_FACTOR / (DEF_LEVEL_FACTOR + effDef)
  }
  if (kind <= 1) {
    if (r.sharp) {
      crit = sharpCrit(f[F.crit_] + r.crit, LACERATION_BASE + v[I.laceration_dmg_], critMode === 'avg')
      other *= 1 + v[I.sharp_dmg_]
    } else {
      const cr = clamp01(f[F.crit_] + r.crit)
      const cdr = f[F.crit_dmg_] + r.critDmg + (r.afterIdx >= 0 ? f[F.aftershockCritDmg] : 0)
      crit = critMode === 'avg' ? 1 + cr * cdr : 1 + cdr
    }
    other *= 1 + v[I.direct_dmg_]
    if (kind === 1) {
      base = r.mult * f[F.sheerForce]
      other *= 1 + v[I.sheer_dmg_] + r.sheerDmg
    } else {
      base = r.mult * f[r.scaling]
    }
  } else {
    base = r.mult * f[F.atk] * (1 + v[I.anom_base_])
    if (kind === 2) {
      const acd = v[I.anom_crit_dmg_] + f[F.anomCritDmg] + r.critDmg
      crit = critMode === 'avg' ? 1 + clamp01(v[I.anom_crit_] + f[F.anomCrit]) * acd : 1 + acd
    } else crit = 1
    const buffAnom = kind === 2 ? v[I.buff_anomaly_] + f[F.buffAnomaly] : v[I.buff_disorder_] + f[F.buffDisorder]
    other *= (1 + buffAnom) * (f[F.anomProf] / 100) * ANOMALY_LEVEL_MULT
    if (r.scaleIdx >= 0) base *= r.scaleK * f[r.scaleIdx]
    if (r.stunScale && enemy.stunned) base *= 1 + r.stunScale
  }
  const multUp = r.multUp + (r.isChainUlt ? f[F.chainUltMult] : 0)
  const perHit = base * (1 + multUp) * crit * dmgBonus * defMult * resMult * other
  // anomalia padrão: `count` é por gatilho; os gatilhos da rotação saem do acúmulo (Maestria, bônus de acúmulo, resistência)
  let triggers = r.fixedTrig
  if (r.trig && enemy.anomalyRotation) {
    triggers = triggerFactor(r.trig, f[F.anomMas], v[I.anomBuildup_] + f[F.anomBuildup], v[I.anomBuildupRes_] - v[I.anomBuildupResRed_], enemy.anomalyRotation)
    // Disorder: explosões das anomalias do agente (gatilhos dele, gatilhos de outro atributo do time e janelas de 10 s da rotação)
    if (r.disTeam >= 0) triggers = disorderEvents(triggers, r.disTeam, enemy.anomalyRotation)
  } else if (r.disTeam >= 0) triggers = 0
  // EX Special: só sai a fração que a energia da rotação sustenta (cresce com o Regen. de Energia; vale 1 como teto no limite da busca)
  if (r.energy) triggers *= Math.max(0, Math.min(1, (r.energy.extra + f[F.enerRegen] * r.energy.seconds) / r.energy.need))
  if (detail) {
    detail.id = r.row.id
    detail.label = r.row.label
    detail.perHit = perHit
    detail.total = perHit * r.count * triggers
    detail.base = base
    detail.crit = crit
    detail.dmgBonus = dmgBonus
    detail.defMult = defMult
    detail.resMult = resMult
    detail.other = other
  }
  return perHit * r.count * triggers
}

/**
 * Ponto de linearização do objetivo substituto: a soma, slot a slot, da média dos 25% melhores discos (pelo próprio objetivo, medido
 * a partir da média de todos os discos). Perto de uma build boa, onde as conversões e tetos do kit estão no regime em que a build vai ficar.
 */
export function surrogatePoint(config: ZzzEvalConfig, slots: { stats: Float64Array }[], dims: number): number[] {
  const mean = new Float64Array(dims)
  const per = slots.map((sl) => {
    const m = new Float64Array(dims)
    const n = sl.stats.length / dims
    for (let i = 0; i < n; i++) for (let k = 0; k < dims; k++) m[k] += sl.stats[i * dims + k] / n
    for (let k = 0; k < dims; k++) mean[k] += m[k]
    return n
  })
  void per
  const ev = compileZzz({ ...config, surrogate: { terms: config.surrogate!.terms, at: Array.from(mean) } })
  const at = new Float64Array(dims)
  const probe = new Float64Array(dims)
  for (const sl of slots) {
    const n = sl.stats.length / dims
    if (!n) continue
    // nota de cada disco: o objetivo na média de todos, trocando só o slot dele (a média do slot sai, o disco entra)
    const slotMean = new Float64Array(dims)
    for (let i = 0; i < n; i++) for (let k = 0; k < dims; k++) slotMean[k] += sl.stats[i * dims + k] / n
    const scores: number[] = []
    for (let i = 0; i < n; i++) {
      for (let k = 0; k < dims; k++) probe[k] = mean[k] - slotMean[k] + sl.stats[i * dims + k]
      scores.push(ev.evaluate(probe))
    }
    const order = [...scores.keys()].sort((a, b) => scores[b] - scores[a]).slice(0, Math.max(1, Math.ceil(n / 4)))
    for (const i of order) for (let k = 0; k < dims; k++) at[k] += sl.stats[i * dims + k] / order.length
  }
  return Array.from(at)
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
  const sur = config.surrogate
  if (sur?.terms.length) {
    const value = (s: Float64Array): number => {
      for (let j = 0; j < act.length; j++) full[act[j]] = kAct[j] + s[j]
      computeFinals(full, base, rupture, fin, conv)
      let total = 0
      for (let i = 0; i < sur.terms.length; i++) total += sur.terms[i].w * fin[sur.terms[i].f]
      return total
    }
    const violated = (): boolean => {
      for (let c = 0; c < cons.length; c++) if (fin[cons[c][0]] < cons[c][1]) return true
      return false
    }
    if (!sur.at) {
      return { evaluate: (s) => { const v = value(s); return violated() ? -Infinity : v } }
    }
    // linearizado em `at`: F(s) = c + g·s, g ≥ 0 (os stats finais crescem com os stats dos discos). Linear, então o limite da busca é quase exato.
    const dims = act.length
    const at = Float64Array.from(sur.at)
    const f0 = value(at)
    const g = new Float64Array(dims)
    const probe = Float64Array.from(at)
    for (let j = 0; j < dims; j++) {
      const h = Math.max(Math.abs(at[j]) * 0.01, 1e-3)
      probe[j] = at[j] + h
      g[j] = Math.max(0, (value(probe) - f0) / h)
      probe[j] = at[j]
    }
    let c0 = f0
    for (let j = 0; j < dims; j++) c0 -= g[j] * at[j]
    return {
      evaluate(s: Float64Array): number {
        let v = c0
        for (let j = 0; j < dims; j++) v += g[j] * s[j]
        if (cons.length) {
          value(s) // atualiza `fin` para a checagem dos mínimos
          if (violated()) return -Infinity
        }
        return v
      },
      // F ≤ F0·exp(F/F0 − 1) para qualquer F0 > 0 (a tangente do log); com F0 = F(hi) o limite é quase exato
      linearBound(_lo: Float64Array, hi: Float64Array, a: Float64Array, b: Float64Array): number {
        let f = c0
        for (let j = 0; j < dims; j++) f += g[j] * hi[j]
        if (!(f > 0)) return 0
        for (let j = 0; j < dims; j++) a[j] = g[j] / f
        b[0] = Math.log(f) - 1 + c0 / f
        return 1
      },
      maxTerms: 1,
    }
  }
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
  const fHi0 = new Float64Array(FINAL_COUNT)
  let atkConvHi = 0
  let hpConvHi = 0
  let defConvHi = 0
  let apConvHi = 0
  let amConvHi = 0
  let sfConvHi = 0
  let penConvHi = 0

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
    return scale * bv * r + scale * (kind === 'atk' ? atkConvHi : kind === 'hp' ? hpConvHi : defConvHi)
  }

  return (sLo: Float64Array, sHi: Float64Array, A: Float64Array, B: Float64Array): number => {
    for (let j = 0; j < dims; j++) {
      lo[act[j]] = kAct[j] + sLo[j]
      hi[act[j]] = kAct[j] + sHi[j]
    }
    computeFinals(hi, base, rupture, fHi, conv)
    computeFinals(lo, base, rupture, fLo, conv)
    if (conv) {
      computeFinals(hi, base, rupture, fHi0)
      atkConvHi = Math.max(0, fHi[F.atk] - fHi0[F.atk])
      hpConvHi = Math.max(0, fHi[F.hp] - fHi0[F.hp])
      defConvHi = Math.max(0, fHi[F.def] - fHi0[F.def])
      apConvHi = Math.max(0, fHi[F.anomProf] - fHi0[F.anomProf])
      amConvHi = Math.max(0, fHi[F.anomMas] - fHi0[F.anomMas])
      penConvHi = Math.max(0, fHi[F.pen_] - fHi0[F.pen_])
      sfConvHi = Math.max(0, fHi[F.sheerForce] - fHi0[F.sheerForce] - 0.3 * atkConvHi - 0.1 * hpConvHi)
    }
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
        addLog(c0 + sfConvHi, terms)
      } else {
        const c0 = statTerms('atk', 1, terms)
        addLog(c0, terms)
        addLog(1, [I.anom_base_, 1])
        const rAp = 1 + hi[I.c_anomProf_]
        addLog(base.anomProf * rAp + apConvHi, [I.anomProf_, base.anomProf * rAp, I.anomProf, rAp, I.c_anomProf, 1])
        b += Math.log(ANOMALY_LEVEL_MULT / 100)
        if (r.scaleIdx === F.anomProf) {
          b += Math.log(r.scaleK)
          addLog(base.anomProf * rAp + apConvHi, [I.anomProf_, base.anomProf * rAp, I.anomProf, rAp, I.c_anomProf, 1])
        } else if (r.scaleIdx === F.anomMas) {
          const rAm = 1 + hi[I.c_anomMas_]
          b += Math.log(r.scaleK)
          addLog(base.anomMas * rAm + amConvHi, [I.anomMas_, base.anomMas * rAm, I.anomMas, rAm, I.c_anomMas, 1])
        }
        if (r.stunScale && enemy.stunned) b += Math.log(1 + r.stunScale)
        if (r.disTeam >= 0) {
          // explosões de Disorder <= gatilhos de outro atributo dos colegas (constante da linha)
          b += Math.log(enemy.anomalyRotation ? Math.max(1e-9, r.disTeam) : 1e-300)
        } else if (r.trig && enemy.anomalyRotation) {
          // ln(1 + E·g/T)/ln(1 + g) <= (E/T) · g/ln(1 + g) para todo E > 0; o teto das contínuas só diminui o valor
          const rAm = 1 + hi[I.c_anomMas_]
          b += Math.log(((r.trig.base / 100) / r.trig.threshold) * (THRESHOLD_GROWTH / Math.log(1 + THRESHOLD_GROWTH)))
          addLog(base.anomMas * rAm + amConvHi, [I.anomMas_, base.anomMas * rAm, I.anomMas, rAm, I.c_anomMas, 1])
          addLog(1 + fHi[F.anomBuildup], [I.anomBuildup_, 1])
          addLog(Math.max(1e-9, 1 - lo[I.anomBuildupRes_]), [I.anomBuildupResRed_, 1])
        } else if (r.fixedTrig !== 1) b += Math.log(r.fixedTrig)
        addLog(1 + (kind === 2 ? fHi[F.buffAnomaly] : fHi[F.buffDisorder]), [kind === 2 ? I.buff_anomaly_ : I.buff_disorder_, 1])
        if (kind === 2) {
          const ac = clamp01(hi[I.anom_crit_] + fHi[F.anomCrit])
          const acd = hi[I.anom_crit_dmg_] + fHi[F.anomCritDmg] + r.critDmg
          b += Math.log(critMode === 'avg' ? 1 + ac * acd : 1 + acd)
        }
      }
      if (kind <= 1 && r.sharp) {
        // Dano Afiado: o crítico só cresce com Taxa Crít. e Laceração, que no canto máximo dão um teto constante
        b += Math.log(sharpCrit(fHi[F.crit_] + r.crit, LACERATION_BASE + hi[I.laceration_dmg_], critMode === 'avg'))
        addLog(1, [I.direct_dmg_, 1])
        addLog(1, [I.sharp_dmg_, 1])
      } else if (kind <= 1) {
        const extraCdHi = r.afterIdx >= 0 ? fHi[F.aftershockCritDmg] : 0
        const extraCdLo = r.afterIdx >= 0 ? fLo[F.aftershockCritDmg] : 0
        const thrCR = fHi[F.crit_] + r.crit - (hi[I.crit_] + hi[I.c_crit_])
        const thrCD = fHi[F.crit_dmg_] + r.critDmg + extraCdHi - (hi[I.crit_dmg_] + hi[I.c_crit_dmg_])
        if (critMode === 'crit') {
          addLog(1 + thrCD, [I.crit_dmg_, 1, I.c_crit_dmg_, 1])
        } else {
          const xu = clamp01(fHi[F.crit_] + r.crit)
          const yl = Math.max(0, fLo[F.crit_dmg_] + r.critDmg + extraCdLo)
          addLog(1 + xu * thrCD + yl * thrCR - xu * yl, [I.crit_dmg_, xu, I.c_crit_dmg_, xu, I.crit_, yl, I.c_crit_, yl])
        }
        addLog(1, [I.direct_dmg_, 1])
        if (kind === 1) addLog(1 + r.sheerDmg, [I.sheer_dmg_, 1])
      }
      const dmgTerms = [I.dmg_, 1, r.attrIdx, 1]
      if (r.typeIdx >= 0) dmgTerms.push(r.typeIdx, 1)
      if (r.kindDmgIdx >= 0) dmgTerms.push(r.kindDmgIdx, 1)
      if (r.afterIdx >= 0 && r.afterIdx !== r.typeIdx) dmgTerms.push(r.afterIdx, 1)
      addLog(1 + fHi[F.dmgExtra] + r.bonus, dmgTerms)
      addLog(1 - enemy.res + r.resIgn, [I.resRed_, 1, I.resIgn_, 1])
      const multHi = r.multUp + (r.isChainUlt ? fHi[F.chainUltMult] : 0)
      if (multHi) b += Math.log(1 + multHi)
      addLog(1, [I.dmgInc_, 1])
      if (enemy.stunned) addLog(enemy.stunMultiplier / 100, [I.stunBonus_, 1])
      if (kind !== 1) {
        const k = Math.max(0, 1 - hi[I.defRed_] - hi[I.defIgn_] - r.defIgn)
        const dk = enemy.def * k
        const z = (v: Float64Array) => dk * (1 - v[I.pen_] - v[I.c_pen_]) - v[I.pen] - v[I.c_pen]
        const zLo = z(hi) - dk * penConvHi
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
