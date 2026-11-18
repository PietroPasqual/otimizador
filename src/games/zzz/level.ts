import growthJson from './data/growth.json'
import type { AgentData, WengineData } from './types'

/** Progresso real de um agente na conta (vem do UID). Sem ele, a conta usa nível 60, núcleo F e W-Engine 60/60. */
export interface AgentProgress {
  level: number
  /** Ascensão do Enka: 1 a 6 (6 = nível 60). */
  promotion: number
  /** Núcleo: 0 = nenhum, 1 a 6 = A a F. */
  core: number
  mindscape: number
  wengineLevel: number
  /** Modificação do W-Engine: 0 a 5. */
  wengineBreak: number
  /** Refino (fase) do W-Engine: 1 a 5. */
  wenginePhase: number
}

interface StatGrowth {
  base: number
  growth: number
  promotion: number[]
}

interface AgentGrowth {
  hp: StatGrowth
  atk: StatGrowth
  def: StatGrowth
  core: Record<string, number>[]
}

const GROWTH = growthJson as unknown as Record<string, AgentGrowth>

export const CORE_LETTERS = ['—', 'A', 'B', 'C', 'D', 'E', 'F']

export const MAX_PROGRESS: AgentProgress = { level: 60, promotion: 6, core: 6, mindscape: 0, wengineLevel: 60, wengineBreak: 5, wenginePhase: 1 }

/** O que vem da conta: só mindscape e refino do W-Engine; o resto é tratado como no máximo (nível 60, núcleo F, 60/60). */
export function accountProgress(mindscape: number, wenginePhase: number): AgentProgress {
  return { ...MAX_PROGRESS, mindscape: Math.max(0, Math.min(6, mindscape)), wenginePhase: Math.max(1, Math.min(5, wenginePhase)) }
}

export const isMaxed = (p: AgentProgress) => (p.level ?? 60) >= 60 && (p.core ?? 6) >= 6 && (p.wengineLevel ?? 60) >= 60 && (p.wengineBreak ?? 5) >= 5

/** HP, ATK e DEF base e stats de núcleo no nível, ascensão e núcleo dados. Fórmula da documentação do Enka. */
export function agentStatsAt(agent: AgentData, p: AgentProgress): { hp: number; atk: number; def: number; core: Record<string, number> } | null {
  const g = GROWTH[agent.key]
  if (!g) return null
  const level = Math.max(1, Math.min(60, p.level ?? 60))
  const promotion = p.promotion ?? 6
  const core = p.core ?? 6
  const at = (s: StatGrowth) => s.base + s.growth * (level - 1) + (s.promotion[Math.max(0, Math.min(5, promotion - 1))] ?? 0)
  return { hp: at(g.hp), atk: at(g.atk), def: at(g.def), core: g.core[Math.max(0, Math.min(6, core))] ?? {} }
}

const W_LEVEL = 0.1568166666666667
const W_BREAK = 0.8922

/** Stats do W-Engine no nível e modificação dados (fórmula aproximada do Enka; exata em 60/60). */
export function wengineStatsAt(w: WengineData, p: AgentProgress): { base: number; second: number } {
  const rawBase = w.baseValue / (1 + W_LEVEL * 60 + W_BREAK * 5)
  const rawSecond = w.secondValue / (1 + 0.3 * 5)
  const wlevel = p.wengineLevel ?? 60
  const brk = Math.max(0, Math.min(5, p.wengineBreak ?? 5))
  return { base: rawBase * (1 + W_LEVEL * wlevel + W_BREAK * brk), second: rawSecond * (1 + 0.3 * brk) }
}
