import { type AgentProgress, CORE_LETTERS } from '../games/zzz/level'

export function progressText(p: AgentProgress | null): { agent: string; wengine: string } {
  if (!p) return { agent: 'Nv. 60 · Núcleo F · M0', wengine: 'nível 60, mod. 5, R1' }
  return {
    agent: `Nv. ${p.level} · Núcleo ${CORE_LETTERS[p.core] ?? p.core} · M${p.mindscape}`,
    wengine: `nível ${p.wengineLevel}, mod. ${p.wengineBreak}, R${p.wenginePhase}`,
  }
}
