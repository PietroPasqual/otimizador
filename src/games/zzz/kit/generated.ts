import { CONV_SOURCES, CONV_TARGETS, type Conversion, type ConvSource, type ConvTarget } from '../calc'
import kitsJson from '../data/kits.json'
import type { StatKey } from '../layout'
import type { AgentData, DamageType, HitKind } from '../types'
import { evalExpr, type Expr, type ExprEnv, ExprUnsupported, isLin, type Lin } from './expr'

/**
 * Kits extraídos das fichas do Zenless Optimizer (scripts/extract-zzz-kits.py) e o mapeamento de cada buff para o
 * modelo de dano do otimizador.
 */

export interface RawBuff {
  scope: 'ownBuff' | 'teamBuff' | 'notOwnBuff' | 'enemyDebuff'
  path: string[]
  value: Expr
  name?: string
  perHit?: boolean
  dmgType?: string | null
  skillType?: string | null
  withTag?: Record<string, string>
}

export interface RawCond {
  type: 'bool' | 'num' | 'list' | 'enemy'
  min?: Expr
  max?: Expr
  options?: string[]
}

export interface RawComboRow {
  skill: string
  group: string
  zoType: string
  damageType: DamageType
  multiplier: number
  label: string
  count: number
  /** Acúmulo de anomalia do golpe (AttributeInfliction, soma das partes). */
  buildup?: number
}

export interface RawSheet {
  conds: Record<string, RawCond>
  buffs: RawBuff[]
  placeholder?: boolean
  combo?: RawComboRow[]
  hitBuffs?: Record<string, RawBuff[]>
}

const KITS = kitsJson as unknown as { agents: Record<string, RawSheet>; wengines: Record<string, RawSheet>; meta: { commit: string } }

export const GENERATED_AGENTS = KITS.agents
export const GENERATED_WENGINES = KITS.wengines
export const KITS_META = KITS.meta

export const hasGeneratedKit = (agentKey: string) => !!KITS.agents[agentKey] && !KITS.agents[agentKey].placeholder

// ------------------------------------------------------------------------------------------------ mapeamento de buffs

export type RowField = 'bonus' | 'crit' | 'critDmg' | 'defIgn' | 'resIgn' | 'mult' | 'sheerDmg'
export interface RowMatch {
  damageType?: DamageType
  hitKind?: HitKind
  /** Só as linhas marcadas como Abloom. */
  abloom?: boolean
  /** Golpes de Aftershock (mantêm sua categoria primária em damageType). */
  aftershock?: boolean
  /** Ataques em Cadeia e Ultimate (skillType 'chainSkill' do ZO). */
  chainAndUlt?: boolean
}

export type Mapped =
  | { kind: 'stat'; key: StatKey }
  | { kind: 'row'; field: RowField; match: RowMatch }
  | { kind: 'ignore'; reason: string }

export const ATTRS = new Set(['physical', 'fire', 'ice', 'electric', 'ether', 'wind', 'lumiflux'])

/** Tipo de dano do ZO -> chave de bônus de dano por tipo do otimizador. */
const TYPE_DMG_KEY: Record<string, StatKey> = {
  basic: 'dmg_basic',
  dash: 'dmg_dash',
  dodgeCounter: 'dmg_dodgeCounter',
  special: 'dmg_special',
  exSpecial: 'dmg_exSpecial',
  chain: 'dmg_chain',
  ult: 'dmg_ult',
  quickAssist: 'dmg_assist',
  assistFollowUp: 'dmg_assist',
  defensiveAssist: 'dmg_assist',
  evasiveAssist: 'dmg_assist',
  counterAssist: 'dmg_assist',
  assistSkill: 'dmg_assist',
  aftershock: 'dmg_aftershock',
  anomaly: 'dmg_anomaly',
  disorder: 'dmg_disorder',
}

/** Tipo de dano do ZO -> filtro de golpes do combo. */
export function rowMatchFor(zoType: string): RowMatch | null {
  switch (zoType) {
    case 'anomaly':
      return { hitKind: 'anomaly' }
    case 'disorder':
      return { hitKind: 'disorder' }
    case 'sheer':
      return { hitKind: 'sheer' }
    case 'quickAssist':
    case 'assistFollowUp':
    case 'defensiveAssist':
    case 'evasiveAssist':
    case 'counterAssist':
    case 'assistSkill':
      return { damageType: 'assist' }
    case 'chainSkill':
      return { chainAndUlt: true }
    case 'aftershock':
      return { aftershock: true }
    case 'entrySkill':
      return { damageType: 'other' }
    case 'basic':
    case 'dash':
    case 'dodgeCounter':
    case 'special':
    case 'exSpecial':
    case 'chain':
    case 'ult':
      return { damageType: zoType }
    default:
      return null
  }
}

const SPECIAL_INSTANCES: Record<string, string> = {
  abloom: 'Abloom',
  vortex: 'Vortex',
  maim: 'Maim',
  sharp: 'Sharp',
  elemental: 'dano elemental extra',
}

const IGNORED: Record<string, string> = {
  stun_: '',
  anomBuildup_: 'acelera o acúmulo de anomalia',
  anomBuildupRes_: 'acelera o acúmulo de anomalia',
  dmg_red_: 'reduz o dano recebido',
  flat_dmg: 'dano fixo extra (fora do modelo)',
  anom_flat_dmg: 'dano fixo extra (fora do modelo)',
  addl_disorder_: 'Desordem extra (fora do modelo)',
  veilVulnerabilityCap_: 'vulnerabilidade do Ether Veil (fora do modelo)',
  shield_: 'escudo',
  heal_: 'cura',
}

export function mapBuff(b: RawBuff, recipient: AgentData, role: 'self' | 'teammate' = 'self'): Mapped {
  const [root, q, third] = b.path
  const attr = third && ATTRS.has(third) ? third : null
  const dt = b.dmgType ?? b.skillType ?? null
  const otherAttr = attr && attr !== recipient.attribute
  if (b.withTag?.specialty && b.withTag.specialty !== recipient.specialty) return { kind: 'ignore', reason: `só para ${b.withTag.specialty}` }
  // calc.ts já soma 0,1 × HP na Sheer Force base de todo agente de Ruptura; ignorar core_hpSheerForce evita contar em dobro.
  if (q === 'sheerForce' && b.name === 'core_hpSheerForce') return { kind: 'ignore', reason: 'já incluso na Sheer Force base de Ruptura' }
  // Abloom, Vortex e afins são instâncias de dano próprias (no ZO, o "multiplicador" é o tamanho da instância);
  // nos presets elas entram como linhas do combo, então os buffs específicos delas não são somados às anomalias.
  if (dt && SPECIAL_INSTANCES[dt]) return { kind: 'ignore', reason: `só para ${SPECIAL_INSTANCES[dt]}` }

  if (root === 'common') {
    // enemyDebuff.common.*
    if (q === 'defRed_') return { kind: 'stat', key: 'defRed_' }
    if (q === 'resRed_') return otherAttr ? { kind: 'ignore', reason: 'outro atributo' } : { kind: 'stat', key: 'resRed_' }
    if (q === 'dmgInc_') return { kind: 'stat', key: 'dmgInc_' }
    if (q === 'stun_') return { kind: 'stat', key: 'stunBonus_' }
    return { kind: 'ignore', reason: IGNORED[q] || 'efeito no inimigo fora do modelo' }
  }
  if (root === 'dmg' && q === 'mv_mult_') {
    const m = dt ? rowMatchFor(dt) : null
    return m ? { kind: 'row', field: 'mult', match: m } : { kind: 'ignore', reason: 'multiplicador de habilidade específica' }
  }
  if (q in IGNORED) return { kind: 'ignore', reason: IGNORED[q] || 'fora do modelo' }

  const initial = root === 'initial'
  const typed = (statKey: StatKey | null, field: RowField): Mapped => {
    if (otherAttr) return { kind: 'ignore', reason: 'outro atributo' }
    if (!dt) return statKey ? { kind: 'stat', key: statKey } : { kind: 'ignore', reason: 'fora do modelo' }
    const m = rowMatchFor(dt)
    return m ? { kind: 'row', field, match: m } : { kind: 'ignore', reason: `só para dano ${dt}` }
  }

  switch (q) {
    case 'atk_':
      return { kind: 'stat', key: initial ? 'atk_' : 'c_atk_' }
    case 'atk':
      return { kind: 'stat', key: initial ? 'atk' : 'c_atk' }
    case 'hp_':
      return { kind: 'stat', key: initial ? 'hp_' : 'c_hp_' }
    case 'hp':
      return { kind: 'stat', key: initial ? 'hp' : 'c_hp' }
    case 'def_':
      return { kind: 'stat', key: initial ? 'def_' : 'c_def_' }
    case 'def':
      return { kind: 'stat', key: initial ? 'def' : 'c_def' }
    case 'pen_':
      return { kind: 'stat', key: 'c_pen_' }
    case 'pen':
      return { kind: 'stat', key: 'c_pen' }
    case 'anomProf':
      return { kind: 'stat', key: initial ? 'anomProf' : 'c_anomProf' }
    case 'anomMas':
      return { kind: 'stat', key: initial ? 'anomMas' : 'c_anomMas' }
    case 'anomMas_':
      return { kind: 'stat', key: initial ? 'anomMas_' : 'c_anomMas_' }
    case 'impact':
      return { kind: 'stat', key: 'c_impact' }
    case 'impact_':
      return { kind: 'stat', key: 'c_impact_' }
    case 'enerRegen':
      return { kind: 'stat', key: initial ? 'enerRegen' : 'c_enerRegen' }
    case 'enerRegen_':
      return { kind: 'stat', key: initial ? 'enerRegen_' : 'c_enerRegen_' }
    case 'dazeInc_':
      return !dt ? { kind: 'stat', key: 'dazeInc_' } : { kind: 'ignore', reason: `só para Daze de ${dt} (fora do acúmulo da barra)` }
    case 'sheerForce':
      return { kind: 'stat', key: 'c_sheerForce' }
    // bônus de combate (passivas, estados) vão em c_crit_*: a Taxa/Dano Crít. da ficha (e as metas do Prydwen, medidas fora de combate) não os contam
    case 'crit_':
      return typed(initial ? 'crit_' : 'c_crit_', 'crit')
    case 'crit_dmg_':
      return typed(initial ? 'crit_dmg_' : 'c_crit_dmg_', 'critDmg')
    case 'defIgn_':
      return typed('defIgn_', 'defIgn')
    case 'resIgn_':
      return typed('resIgn_', 'resIgn')
    case 'common_dmg_':
    case 'dmg_': {
      if (attr && !dt) {
        if (role === 'teammate' && otherAttr) return { kind: 'ignore', reason: 'outro atributo' }
        return { kind: 'stat', key: `dmg_${attr}` as StatKey }
      }
      if (otherAttr) return { kind: 'ignore', reason: 'outro atributo' }
      if (dt && TYPE_DMG_KEY[dt]) return { kind: 'stat', key: TYPE_DMG_KEY[dt] }
      if (dt) {
        const m = rowMatchFor(dt)
        return m ? { kind: 'row', field: 'bonus', match: m } : { kind: 'ignore', reason: `só para dano ${dt}` }
      }
      return { kind: 'stat', key: 'dmg_' }
    }
    case 'buff_':
      if (otherAttr) return { kind: 'ignore', reason: 'outro atributo' }
      if (dt === 'anomaly') return { kind: 'stat', key: 'buff_anomaly_' }
      if (dt === 'disorder') return { kind: 'stat', key: 'buff_disorder_' }
      return { kind: 'ignore', reason: `multiplicador de ${dt ?? 'anomalia'} fora do modelo` }
    case 'anom_crit_':
      return otherAttr ? { kind: 'ignore', reason: 'outro atributo' } : { kind: 'stat', key: 'anom_crit_' }
    case 'anom_crit_dmg_':
      return otherAttr ? { kind: 'ignore', reason: 'outro atributo' } : { kind: 'stat', key: 'anom_crit_dmg_' }
    case 'anom_base_':
    case 'anom_mv_mult_':
      return otherAttr ? { kind: 'ignore', reason: 'outro atributo' } : { kind: 'stat', key: 'anom_base_' }
    case 'sheer_dmg_':
      return typed('sheer_dmg_', 'sheerDmg')
    case 'direct_dmg_':
      return { kind: 'stat', key: 'direct_dmg_' }
    case 'laceration_dmg_':
      return { kind: 'stat', key: 'laceration_dmg_' }
    case 'sharp_dmg_':
      return otherAttr ? { kind: 'ignore', reason: 'outro atributo' } : { kind: 'stat', key: 'sharp_dmg_' }
    default:
      return { kind: 'ignore', reason: 'fora do modelo' }
  }
}

// ------------------------------------------------------------------------------------------------ conversões

const STAT_TO_CONV_TARGET: Partial<Record<StatKey, ConvTarget>> = {
  c_atk: 'c_atk',
  atk: 'c_atk',
  c_anomMas: 'c_anomMas',
  anomMas: 'c_anomMas',
  crit_: 'crit_',
  c_crit_: 'crit_',
  crit_dmg_: 'crit_dmg_',
  c_crit_dmg_: 'crit_dmg_',
  dmg_: 'dmg_',
  anom_crit_: 'anom_crit_',
  anom_crit_dmg_: 'anom_crit_dmg_',
  c_hp: 'c_hp',
  hp: 'c_hp',
  c_anomProf: 'c_anomProf',
  anomProf: 'c_anomProf',
  c_sheerForce: 'c_sheerForce',
  c_pen_: 'c_pen_',
  c_impact: 'c_impact',
  c_def: 'c_def',
  def: 'c_def',
  anomBuildup_: 'anomBuildup_',
  buff_anomaly_: 'buff_anomaly_',
  buff_disorder_: 'buff_disorder_',
  dazeInc_: 'dazeInc_',
}

export function convTargetFor(key: StatKey, recipient?: AgentData): ConvTarget | null {
  if (STAT_TO_CONV_TARGET[key]) return STAT_TO_CONV_TARGET[key]!
  if (recipient && key === `dmg_${recipient.attribute}`) return 'dmg_'
  return null
}

export function rowConvTargetFor(field: RowField, match: RowMatch): ConvTarget | null {
  if (field === 'critDmg' && match.aftershock) return 'aftershock_crit_dmg_'
  if (field === 'mult' && match.chainAndUlt) return 'chain_ult_mult_'
  return null
}

export function normalizeSource(src: string): ConvSource | null {
  const s = src.replace(/^combat\./, 'final.') as ConvSource
  return (CONV_SOURCES as readonly string[]).includes(s) ? s : null
}

export function linToConversion(l: Lin, target: ConvTarget): Conversion | null {
  if (l.b < 0 || l.hi <= 0) return null
  const source = normalizeSource(l.src)
  if (!source || !(CONV_TARGETS as readonly string[]).includes(target)) return null
  return { source, a: l.a, b: l.b, lo: Math.max(0, l.lo), hi: l.hi, target, ...(l.minSrc !== undefined ? { minSrc: l.minSrc } : {}) }
}

/** Valores típicos de um agente montado, usados só quando um buff depende de stat de um jeito que não é linear. */
export const NOMINAL_STATS: Record<string, number> = {
  'final.atk': 3000,
  'initial.atk': 2500,
  'combat.atk': 500,
  'final.hp': 12000,
  'initial.hp': 10000,
  'combat.hp': 2000,
  'final.def': 900,
  'initial.def': 800,
  'combat.def': 100,
  'final.crit_': 0.6,
  'initial.crit_': 0.5,
  'combat.crit_': 0.1,
  'final.crit_dmg_': 1.2,
  'initial.crit_dmg_': 1.0,
  'combat.crit_dmg_': 0.2,
  'final.anomProf': 300,
  'initial.anomProf': 250,
  'final.anomMas': 150,
  'initial.anomMas': 130,
  'final.impact': 120,
  'initial.impact': 110,
  'final.enerRegen': 1.5,
  'initial.enerRegen': 1.4,
  'final.sheerForce': 4000,
  'final.pen_': 0.2,
}
export const nominal = (s: string) => NOMINAL_STATS[s] ?? NOMINAL_STATS[s.replace(/^combat\./, 'final.')] ?? 0

export { evalExpr, ExprUnsupported, isLin }
export type { ExprEnv }
