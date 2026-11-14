import { AGENT_BY_KEY } from './data'

/**
 * Rotação padrão de um ciclo de endgame (30 s: acúmulo de Daze fora do atordoamento, janela de atordoamento de ~12 s e a explosão),
 * por função do agente. Usada para a energia (o que o EX gasta e o que os golpes devolvem) e para o Daze (o que enche a barra);
 * o dano do combo continua vindo das linhas do combo. Parâmetros definidos pelo dono do projeto em 14/11/2026 para a versão 3.3.
 * Cadeia e Ultimate não gastam energia nem somam Daze aqui (acontecem dentro da janela).
 */
export const ROTATION_SECONDS = 30

export interface Rotation {
  /** Sequências completas de ataque básico. */
  basic: number
  /** EX Specials. */
  ex: number
  dodge: number
  assist: number
}

export type RotationRole = 'dps' | 'burst' | 'sub' | 'stunOn' | 'stunOff' | 'buffer'

export const ROLE_ROTATION: Record<RotationRole, Rotation> = {
  // DPS em campo (Ataque, Ruptura, Anomalia): 3 a 4 sequências, 1 a 2 EX, 1 a 2 esquivas/assistências
  dps: { basic: 3.5, ex: 1.5, dodge: 1, assist: 1 },
  // DPS de explosão: 1 a 2 básicos, 1 a 2 EX, dano concentrado nas Cadeias da janela
  burst: { basic: 1.5, ex: 1.5, dodge: 0, assist: 0 },
  // sub-DPS fora de campo: 1 EX, 0 a 1 básico, 1 assistência
  sub: { basic: 0.5, ex: 1, dodge: 0, assist: 1 },
  // atordoador em campo: 2 a 3 básicos, 1 a 2 EX, 1 a 2 assistências
  stunOn: { basic: 2.5, ex: 1.5, dodge: 0, assist: 1.5 },
  // atordoador fora de campo: 1 EX, 1 a 2 assistências
  stunOff: { basic: 0, ex: 1, dodge: 0, assist: 1.5 },
  // suporte e defesa: 1 EX, 1 a 2 assistências
  buffer: { basic: 0, ex: 1, dodge: 0, assist: 1.5 },
}

const BURST = new Set(['ZhuYuan', 'Corin', 'Harumasa', 'Hugo'])
const SUB = new Set(['Burnice', 'Vivian', 'OrphieMagus', 'Remielle'])
const STUN_OFF = new Set(['Trigger', 'JuFufu', 'Pulchra'])
const BUFFER = new Set(['AstraYao', 'Nicole', 'Lucy', 'Yuzuha', 'Lucia', 'Zhao', 'Caesar'])

/** Exceções por agente sobre o papel (custo de EX alto, Burst Mode, Engine Spin). */
const EXCEPTIONS: Record<string, Partial<Rotation>> = {
  Soldier11: { ex: 1 }, // EX custa 80
  Anton: { ex: 1 }, // 1 EX para entrar no Burst Mode, depois básicos
  Piper: { ex: 1.5 }, // 1 a 2 Engine Spins
  OrphieMagus: { ex: 2 }, // EX de 30 de energia
}

export function roleOf(agentKey: string): RotationRole {
  if (BURST.has(agentKey)) return 'burst'
  if (SUB.has(agentKey)) return 'sub'
  if (STUN_OFF.has(agentKey)) return 'stunOff'
  if (BUFFER.has(agentKey)) return 'buffer'
  const spec = AGENT_BY_KEY[agentKey]?.specialty
  if (spec === 'stun') return 'stunOn'
  if (spec === 'support' || spec === 'defense') return 'buffer'
  return 'dps' // Ataque, Ruptura, Anomalia e Armorer que não estão acima
}

export function rotationFor(agentKey: string): Rotation {
  return { ...ROLE_ROTATION[roleOf(agentKey)], ...EXCEPTIONS[agentKey] }
}
