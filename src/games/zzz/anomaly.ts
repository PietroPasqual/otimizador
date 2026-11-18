import { GENERATED_AGENTS } from './kit/generated'
import type { KitLine } from './kit'
import { DISORDER_REMAINING_DEFAULT, disorderEvents, disorderMv, DOT_SECONDS, isDotAnomaly, thresholdFor, triggerCount } from './anomalyMath'
import { scaleHitsToRotation } from './rotation'
import type { AgentData, ComboRow } from './types'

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

/** Colega do time de referência: o que importa para os gatilhos dele (atributo, acúmulo da rotação e Maestria). */
export interface AnomalyMate {
  agent: AgentData
  anomMas: number
}

export interface DisorderMate {
  name: string
  attribute: string
  /** Gatilhos de anomalia do colega por rotação. */
  triggers: number
}

export interface DisorderInfo {
  /** MV (%) de uma explosão com o tempo restante médio. */
  mv: number
  /** Segundos de anomalia restantes (médios) quando ela explode. */
  remaining: number
  /** Colegas de outro atributo e os gatilhos deles. */
  mates: DisorderMate[]
  /** Soma dos gatilhos de outro atributo dos colegas por rotação. */
  teamTriggers: number
  /** Explosões das anomalias do agente por rotação (limitadas pelos gatilhos dele e pelas janelas de 10 s). */
  events: number
}

/** Gatilhos de anomalia por rotação de cada colega de outro atributo (acúmulo da rotação padrão dele, sem bônus). */
export function disorderMates(agent: AgentData, mates: AnomalyMate[]): DisorderMate[] {
  return mates
    .filter((m) => m.agent.key !== agent.key && m.agent.attribute !== agent.attribute)
    .map((m) => ({
      name: m.agent.name,
      attribute: m.agent.attribute,
      triggers: triggerCount(comboBuildup(m.agent.key).reduce((a, r) => a + r.count * r.each, 0) * (m.anomMas / 100), thresholdFor(m.agent.attribute)),
    }))
    .filter((m) => m.triggers > 0)
}

/**
 * Linha de Disorder das anomalias do agente (ComboRow.disorderTeam): uma explosão por gatilho de outro atributo dos
 * colegas, no máximo as anomalias do agente (calc.ts). Sem colega de outro atributo ou sem fórmula do atributo: null.
 */
export function disorderRow(agent: AgentData, mates: AnomalyMate[]): Omit<ComboRow, 'id'> | null {
  const mv = disorderMv(agent.attribute)
  const team = disorderMates(agent, mates).reduce((a, m) => a + m.triggers, 0)
  if (mv === null || !(team > 0)) return null
  return {
    label: 'Disorder: explosão da anomalia (gatilho de outro atributo do time)',
    kind: 'disorder',
    damageType: 'other',
    attribute: 'agent',
    scaling: 'atk',
    multiplier: mv,
    count: 1,
    disorderTeam: team,
  }
}

export interface AnomalyInfo {
  /** O combo do agente tem anomalia padrão (`trigger`): a frequência de gatilhos e o Disorder entram no dano. Combos calibrados à mão ficam com a contagem fixa. */
  modeled: boolean
  /** Disorder das anomalias do agente com os colegas do time de referência; null sem fórmula ou sem colega de outro atributo. */
  disorder: DisorderInfo | null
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

/** Linhas do combo padrão com o acúmulo de cada golpe (escaladas para a rotação de 30 s do agente). */
export function comboBuildup(agentKey: string): BuildupRow[] {
  const scaled = scaleHitsToRotation(agentKey, GENERATED_AGENTS[agentKey]?.combo ?? [])
  return scaled.filter((r) => (r.buildup ?? 0) > 0).map((r) => ({ label: r.label, count: r.count, each: r.buildup! }))
}

/** `lines`: linhas do kit do agente e dos colegas (KitLine.buildup); `disabled`: efeitos desligados pelo usuário. */
export function anomalyInfo(agent: AgentData, am: number, lines: KitLine[], disabled: Record<string, boolean> = {}, rotation = 0, mates: AnomalyMate[] = [], modeled = true): AnomalyInfo | null {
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
  const mv = disorderMv(agent.attribute)
  const dm = disorderMates(agent, mates)
  const teamTriggers = dm.reduce((a, m) => a + m.triggers, 0)
  const disorder: DisorderInfo | null =
    modeled && rotation > 0 && mv !== null && teamTriggers > 0
      ? { mv, remaining: DISORDER_REMAINING_DEFAULT, mates: dm, teamTriggers, events: disorderEvents(triggersUsed, teamTriggers, rotation) }
      : null
  return { rows, base, am, amMult, rateMult, resMult, effective, threshold, triggers, rotation, dot, triggersUsed, perTenMastery: 10 / am, buffs, disorder, modeled }
}
