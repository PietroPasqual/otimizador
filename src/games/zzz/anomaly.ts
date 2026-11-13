import { GENERATED_AGENTS } from './kit/generated'
import type { KitLine } from './kit'
import { DOT_SECONDS, isDotAnomaly, thresholdFor, triggerCount } from './anomalyMath'
import type { AgentData } from './types'

/**
 * Acúmulo de anomalia (a barra de atributo do inimigo que, ao encher, vira a anomalia).
 *
 * Fórmula do Zenless Optimizer (libs/zzz/formula/src/data/common/anomalyBuildup.ts):
 *   acúmulo do golpe = base do golpe × (Maestria / 100) × (1 + bônus de acúmulo) × (1 − resistência do inimigo ao acúmulo)
 * A base do golpe é o AttributeInfliction dos dados do jogo (kits.json, `buildup` de cada linha do combo padrão).
 *
 * O limiar da barra NÃO está nos dados do Zenless Optimizer. Os valores abaixo vêm do ZSim (simulador da comunidade,
 * zsim/sim_progress/Enemy/__init__.py): 150 × (1 + ajuste do inimigo) × 4, 15 ou 20 conforme o nível do inimigo, padrão
 * 3.000 e 3.600 para Físico. São uma suposição: o painel mostra o limiar usado. O Prydwen (guia Anomalies and Disorders)
 * confirma que repetir a mesma anomalia desacelera o acúmulo; o ZSim modela isso como +2% no limiar do atributo a cada gatilho.
 */
export { ANOMALY_THRESHOLD, ANOMALY_THRESHOLD_PHYSICAL, THRESHOLD_GROWTH } from './anomalyMath'

export interface BuildupRow {
  label: string
  count: number
  /** Acúmulo base de um golpe. */
  each: number
}

export interface BuildupBuff {
  source: string
  label: string
  value: number
  kind: 'rate' | 'res'
}

export interface AnomalyInfo {
  rows: BuildupRow[]
  /** Acúmulo base da rotação padrão (soma de contagem × base). */
  base: number
  /** Maestria de Anomalia em combate. */
  am: number
  /** Maestria / 100. */
  amMult: number
  /** 1 + soma dos bônus de acúmulo. */
  rateMult: number
  /** 1 − resistência do inimigo ao acúmulo (0 de base, menos as reduções do time). */
  resMult: number
  /** Acúmulo efetivo da rotação padrão. */
  effective: number
  threshold: number
  /** Gatilhos que o acúmulo efetivo enche (com o limiar crescendo 2% por gatilho). */
  triggers: number
  /** Duração da rotação usada no dano (s); 0 = o dano não usa a frequência. */
  rotation: number
  /** Anomalia contínua (10 s): disparar de novo só renova. */
  dot: boolean
  /** Gatilhos que valem dano: os contínuos ficam limitados a duração da rotação ÷ 10. */
  triggersUsed: number
  /** Quanto o acúmulo efetivo sobe com +10 de Maestria. */
  perTenMastery: number
  buffs: BuildupBuff[]
}

/** Linhas do combo padrão com o acúmulo de cada golpe. */
export function comboBuildup(agentKey: string): BuildupRow[] {
  return (GENERATED_AGENTS[agentKey]?.combo ?? []).filter((r) => (r.buildup ?? 0) > 0).map((r) => ({ label: r.label, count: r.count, each: r.buildup! }))
}

/** `lines`: linhas do kit do agente e dos colegas (KitLine.buildup); `disabled`: efeitos desligados pelo usuário. */
export function anomalyInfo(agent: AgentData, am: number, lines: KitLine[], disabled: Record<string, boolean> = {}, rotation = 0): AnomalyInfo | null {
  const rows = comboBuildup(agent.key)
  if (!rows.length || !(am > 0)) return null
  const buffs: BuildupBuff[] = lines
    .filter((l) => l.buildup && !disabled[l.key])
    .map((l) => ({ source: l.source, label: l.label, value: l.buildup!.value, kind: l.buildup!.kind }))
  const base = rows.reduce((a, r) => a + r.count * r.each, 0)
  const amMult = am / 100
  const rateMult = 1 + buffs.filter((b) => b.kind === 'rate').reduce((a, b) => a + b.value, 0)
  const resMult = 1 - buffs.filter((b) => b.kind === 'res').reduce((a, b) => a + b.value, 0)
  const effective = base * amMult * rateMult * resMult
  const threshold = thresholdFor(agent.attribute)
  const triggers = triggerCount(effective, threshold)
  const dot = isDotAnomaly(agent.attribute)
  const triggersUsed = rotation > 0 && dot ? Math.min(triggers, rotation / DOT_SECONDS) : triggers
  return { rows, base, am, amMult, rateMult, resMult, effective, threshold, triggers, rotation, dot, triggersUsed, perTenMastery: 10 / am, buffs }
}
