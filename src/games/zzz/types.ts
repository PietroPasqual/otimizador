export const ATTRIBUTES = ['physical', 'fire', 'ice', 'electric', 'ether', 'wind', 'lumiflux'] as const
export type Attribute = (typeof ATTRIBUTES)[number]

export const SPECIALTIES = ['attack', 'anomaly', 'stun', 'support', 'defense', 'rupture', 'armorer'] as const
export type Specialty = (typeof SPECIALTIES)[number]

export const DAMAGE_TYPES = ['basic', 'dash', 'dodgeCounter', 'special', 'exSpecial', 'chain', 'ult', 'assist', 'aftershock', 'other'] as const
export type DamageType = (typeof DAMAGE_TYPES)[number]

export const HIT_KINDS = ['standard', 'sheer', 'anomaly', 'disorder'] as const
export type HitKind = (typeof HIT_KINDS)[number]

export const SCALINGS = ['atk', 'hp', 'def'] as const
export type Scaling = (typeof SCALINGS)[number]

export const DISC_SLOTS = ['1', '2', '3', '4', '5', '6'] as const
export type DiscSlot = (typeof DISC_SLOTS)[number]

export const DISC_SUB_KEYS = ['hp', 'atk', 'def', 'hp_', 'atk_', 'def_', 'pen', 'crit_', 'crit_dmg_', 'anomProf'] as const
export type DiscSubKey = (typeof DISC_SUB_KEYS)[number]

export const DISC_MAIN_KEYS = [
  'hp',
  'atk',
  'def',
  'hp_',
  'atk_',
  'def_',
  'crit_',
  'crit_dmg_',
  'anomProf',
  'physical_dmg_',
  'fire_dmg_',
  'ice_dmg_',
  'electric_dmg_',
  'ether_dmg_',
  'wind_dmg_',
  'pen_',
  'anomMas_',
  'impact_',
  'enerRegen_',
] as const
export type DiscMainKey = (typeof DISC_MAIN_KEYS)[number]

export type DiscRarity = 'S' | 'A' | 'B'

export interface Disc {
  id: string
  setKey: string
  slotKey: DiscSlot
  level: number
  rarity: DiscRarity
  mainStatKey: DiscMainKey
  substats: { key: DiscSubKey; upgrades: number }[]
  location: string
  lock?: boolean
  /** Importado de arquivo JSON com id `enka_*`: não conta como verificado pelo UID, salvo se idêntico ao que já veio do Enka. */
  fromFile?: boolean
}

export interface AgentData {
  key: string
  id: string
  name: string
  rarity: 'S' | 'A'
  attribute: Attribute
  specialty: Specialty
  faction: string
  base: { hp: number; atk: number; def: number; impact: number; anomMas: number; anomProf: number; enerRegen: number }
  core: Record<string, number>
}

export interface WengineData {
  key: string
  name: string
  rarity: 'S' | 'A' | 'B'
  type: Specialty
  baseStat: 'atk' | 'def'
  baseValue: number
  secondStat: string
  secondValue: number
}

export interface ComboRow {
  id: string
  label: string
  kind: HitKind
  damageType: DamageType
  attribute: Attribute | 'agent'
  scaling: Scaling
  multiplier: number
  count: number
  /** Habilidade do jogo (nome interno), para aplicar buffs que valem só para ela. */
  skill?: string
  /** Bônus só deste golpe, vindos do kit e do time (somados ao calcular). */
  bonus?: number
  crit?: number
  critDmg?: number
  defIgn?: number
  resIgn?: number
  mult?: number
  sheerDmg?: number
  /** Golpe de Abloom: recebe os efeitos "do Abloom" (ex.: o ignorar DEF da Promeia). */
  abloom?: boolean
  /** Multiplicador que cresce com um stat da build (só anomalia/Abloom): multiplicador × scalePer × stat. */
  scaleStat?: 'anomProf' | 'anomMas'
  /** Anomalia padrão do atributo: `count` é por gatilho e o dano é multiplicado pelos gatilhos da rotação (acúmulo, Maestria, bônus). */
  trigger?: boolean
  /** Gatilhos que a linha `trigger` vale quando a frequência não entra no dano (otimizador); padrão 1. */
  fixedTriggers?: number
  /** Disorder das anomalias do agente: `count` é por explosão e as explosões da rotação saem dos gatilhos de outro atributo do time (valor = gatilhos por rotação dos colegas de outro atributo). */
  disorderTeam?: number
  scalePer?: number
  /** Aumento do multiplicador com o alvo atordoado (ex.: +50% = 0,5). */
  stunScale?: number
  /** Dano Afiado (Armorer): ver ResolvedRow.sharp. */
  sharp?: boolean
  /** Aftershock: além da categoria primária (damageType), o golpe recebe o bônus de dano de Aftershock. */
  aftershock?: boolean
  /** Daze por hit (fração do Impacto do dono) de um golpe extra, com contagem própria: soma à barra do inimigo no lugar do Daze por categoria. */
  daze?: number
  /** O golpe não gasta energia (e não entra no limite de energia do EX). */
  noEnergy?: boolean
  /** Quantos dos casts do golpe por ciclo saem sem custo de energia (ex.: o EX grátis da Nangong Yu depois do Stun de um aliado). */
  freeCount?: number
  /** Limite de energia do EX Special (ver energy.ts): o dano da linha é multiplicado pela fração de EX que a energia da rotação sustenta. */
  energy?: { need: number; extra: number; seconds: number }
  /** Atordoamento pelo Daze (ver stun.ts): o multiplicador de atordoamento vale só na fração do tempo em que o inimigo está atordoado. */
  stun?: { seconds: number; bar: number; window: number; team: number; perImpact: number; perImpactBasic?: number }
}

export type CritMode = 'avg' | 'crit'

export interface EnemyConfig {
  def: number
  res: number
  stunned: boolean
  stunMultiplier: number
  /** Duração da rotação (s) para a frequência de gatilhos de anomalia entrar no dano; sem valor, as linhas de anomalia usam a contagem fixa do combo. */
  anomalyRotation?: number
}

export const FINAL_STATS = ['atk', 'hp', 'def', 'crit_', 'crit_dmg_', 'pen_', 'pen', 'anomProf', 'anomMas', 'impact', 'enerRegen', 'sheerForce'] as const
export type FinalStat = (typeof FINAL_STATS)[number]

export interface MinConstraint {
  stat: FinalStat
  min: number
}
