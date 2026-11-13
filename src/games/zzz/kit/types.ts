import type { Conversion } from '../calc'
import type { StatKey } from '../layout'
import type { RowField, RowMatch } from './generated'
import type { ComboRow, DiscMainKey, DiscSubKey } from '../types'

/** Estado do agente que muda o kit: núcleo (0 a 6, F = 6), mindscape (0 a 6) e refino do W-Engine (1 a 5). */
export interface KitCtx {
  core: number
  mindscape: number
  phase: number
  /** Quantos agentes do time (o próprio incluso) têm a especialidade, facção ou atributo; ausente quando o time não é conhecido. */
  teamCount?: (kind: 'specialty' | 'faction' | 'attribute', value: string) => number
}

/** Buff fixo do kit ou do W-Engine (somado ao vetor de stats do agente). */
export interface KitBuff {
  id: string
  label: string
  stat: StatKey
  value: number
}

/** Efeito que depende de um stat do próprio agente (ver Conversion em calc.ts). */
export interface KitConversion extends Conversion {
  id: string
  label: string
}

export interface KitEffects {
  buffs: KitBuff[]
  conversions: KitConversion[]
}

/** Golpe extra que o kit acrescenta ao combo de quem é avaliado (ex.: o Cat Gaze da Sunna). */
export interface KitExtraRow {
  id: string
  label: string
  row: Omit<ComboRow, 'id'>
}

export interface Recommended {
  four: string[]
  two: string[]
  mains: Record<'4' | '5' | '6', DiscMainKey[]>
  subs: DiscSubKey[]
  note?: string
}

export type Confidence = 'alta' | 'média' | 'aproximada'

export interface AgentPreset {
  agentKey: string
  confidence: Confidence
  /** O que o preset representa e o que ficou de fora, em uma ou duas frases. */
  summary: string
  /** Combo próprio; sem isso, usa o combo com multiplicadores reais gerado das fichas. */
  rows?: (ctx: KitCtx) => Omit<ComboRow, 'id'>[]
  effects: (ctx: KitCtx) => KitEffects
  /** Buffs que o agente dá aos teammates (valores calculados com os stats dele). */
  team?: (ctx: KitCtx, stat: (name: string) => number) => KitBuff[]
  /** Golpes extras no combo: do próprio agente ('self') ou de um colega, conforme a especialidade dele. */
  extraRows?: (ctx: KitCtx, who: 'self' | { specialty: string }) => KitExtraRow[]
  /** Efeitos por golpe que o agente dá aos colegas (ex.: ignorar DEF só nos golpes de Abloom). */
  teamRows?: (ctx: KitCtx) => { id: string; label: string; row: { field: RowField; match: RowMatch; value: number } }[]
  recommended?: Recommended
  sources: { label: string; url: string }[]
}

export interface WenginePassive {
  wengineKey: string
  effects: (ctx: KitCtx) => KitEffects
  note?: string
}

/** Valor por nível de núcleo (índice 0 = sem núcleo, 6 = F). */
export const byCore = (values: number[], core: number) => values[Math.max(0, Math.min(values.length - 1, core))]
/** Valor por refino (R1 a R5). */
export const byPhase = (values: number[], phase: number) => values[Math.max(0, Math.min(values.length - 1, phase - 1))]
