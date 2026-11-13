/**
 * Conta de gatilhos de anomalia (sem dependências, usada pelo cálculo de dano e pelo painel).
 *
 * acúmulo efetivo da rotação = base × (Maestria / 100) × (1 + bônus de acúmulo) × (1 − resistência do inimigo ao acúmulo)
 * gatilhos = quantas barras o acúmulo enche. O limiar do atributo cresce 2% a cada gatilho (ZSim; o Prydwen confirma que
 * repetir a mesma anomalia desacelera o acúmulo), então com acúmulo E e limiar T: gatilhos = ln(1 + E·g / T) / ln(1 + g).
 * Anomalias contínuas (Fogo, Elétrico, Etéreo) duram 10 s e disparar de novo só renova a janela: contam no máximo
 * duração da rotação ÷ 10 gatilhos. As instantâneas (Físico, Gelo, Vento) somam dano a cada gatilho.
 */
export const THRESHOLD_GROWTH = 0.02
export const DOT_SECONDS = 10
/** Limiar da barra de anomalia do inimigo: suposição do ZSim (3.000; 3.600 no Físico), não dado do jogo. */
export const ANOMALY_THRESHOLD = 3000
export const ANOMALY_THRESHOLD_PHYSICAL = 3600

export const thresholdFor = (attribute: string) => (attribute === 'physical' ? ANOMALY_THRESHOLD_PHYSICAL : ANOMALY_THRESHOLD)
export const isDotAnomaly = (attribute: string) => attribute === 'fire' || attribute === 'electric' || attribute === 'ether'

export function triggerCount(effective: number, threshold: number): number {
  if (!(effective > 0) || !(threshold > 0)) return 0
  return Math.log(1 + (effective * THRESHOLD_GROWTH) / threshold) / Math.log(1 + THRESHOLD_GROWTH)
}

export interface TriggerModel {
  /** Acúmulo base da rotação padrão. */
  base: number
  threshold: number
  dot: boolean
}

/** Gatilhos que valem dano na rotação (as contínuas ficam limitadas pela duração da rotação). */
export function triggerFactor(m: TriggerModel, am: number, rate: number, res: number, rotation: number): number {
  const n = triggerCount(m.base * (am / 100) * (1 + rate) * (1 - res), m.threshold)
  return m.dot ? Math.min(n, rotation / DOT_SECONDS) : n
}

// ------------------------------------------------------------------------------------------------ Disorder
/**
 * Disorder: quando um gatilho de OUTRO atributo cai enquanto a anomalia do agente está ativa (janela de 10 s), a anomalia
 * dele "explode" e é substituída. Cada agente só conta aqui os Disorders das anomalias dele (a conta usa os stats dele).
 *
 * Multiplicador de uma explosão (guia de terceiros zerozoneshop.com, conferido com gameplay.tips e com o ZSim, que usa o tempo
 * RESTANTE da anomalia; não é dado do jogo): 450% + ⌊restante ÷ passo⌋ × MV do tick, em % do ATK, com
 *   Fogo (Queimadura): passo 0,5 s, 50%;  Etéreo (Corrupção): passo 0,5 s, 62,5%;  Elétrico (Choque): passo 1 s, 125%;
 *   Gelo e Físico: passo 1 s, 7,5%.
 * Vento e Lumiflux não têm fórmula conhecida e ficam de fora. A explosão herda os mesmos fatores do dano de anomalia
 * (Proficiência, nível, bônus de Disorder, DEF e RES) e não crita.
 */
export const DISORDER_BASE_MV = 450
export const DISORDER_REMAINING_DEFAULT = 5

const DISORDER_TICK: Record<string, { step: number; mv: number }> = {
  fire: { step: 0.5, mv: 50 },
  ether: { step: 0.5, mv: 62.5 },
  electric: { step: 1, mv: 125 },
  ice: { step: 1, mv: 7.5 },
  physical: { step: 1, mv: 7.5 },
}

/** MV (%) de uma explosão de Disorder com `remaining` segundos de anomalia restantes; null se o atributo não tem fórmula. */
export function disorderMv(attribute: string, remaining = DISORDER_REMAINING_DEFAULT): number | null {
  const t = DISORDER_TICK[attribute]
  return t ? DISORDER_BASE_MV + Math.floor(remaining / t.step) * t.mv : null
}

/**
 * Explosões de Disorder por rotação das anomalias do agente: cada gatilho de outro atributo do time pode explodir uma
 * anomalia ativa dele, e ele só tem tantas anomalias quantas janelas de 10 s cabem na rotação.
 */
export function disorderEvents(agentTriggers: number, teamTriggers: number, rotation: number): number {
  return Math.max(0, Math.min(teamTriggers, agentTriggers, rotation / DOT_SECONDS))
}
