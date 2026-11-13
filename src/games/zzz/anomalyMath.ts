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
