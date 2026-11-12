import type { Conversion } from '../calc'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from '../data'
import type { StatKey } from '../layout'
import type { AgentProgress } from '../level'
import type { ComboRow } from '../types'
import { AGENT_PRESETS } from './agents'
import type { AgentPreset, KitCtx } from './types'
import { WENGINE_PASSIVES } from './wengines'

export { AGENT_PRESETS } from './agents'
export type { AgentPreset, Confidence, Recommended } from './types'

export interface KitLine {
  /** Chave única para ligar/desligar (agente + origem + id). */
  key: string
  source: 'Kit' | 'W-Engine'
  label: string
  stat?: StatKey
  value?: number
  conversion?: Conversion
  on: boolean
}

export interface ResolvedKit {
  preset: AgentPreset | null
  ctx: KitCtx
  lines: KitLine[]
  buffs: Partial<Record<StatKey, number>>
  conversions: Conversion[]
  /** W-Engine equipado tem passiva modelada, mas é de outra especialidade (não ativa). */
  wengineOffSpec: boolean
  /** W-Engine equipado sem passiva modelada ainda. */
  wengineUnmodeled: boolean
}

export function kitCtx(progress?: AgentProgress | null): KitCtx {
  return { core: progress?.core ?? 6, mindscape: progress?.mindscape ?? 0, phase: progress?.wenginePhase ?? 1 }
}

export function presetRows(agentKey: string, progress?: AgentProgress | null): Omit<ComboRow, 'id'>[] | null {
  const preset = AGENT_PRESETS[agentKey]
  return preset ? preset.rows(kitCtx(progress)) : null
}

export function resolveKit(
  agentKey: string,
  wengineKey: string | null,
  progress: AgentProgress | null | undefined,
  disabled: Record<string, boolean>,
): ResolvedKit {
  const agent = AGENT_BY_KEY[agentKey]
  const preset = AGENT_PRESETS[agentKey] ?? null
  const ctx = kitCtx(progress)
  const lines: KitLine[] = []

  const push = (source: KitLine['source'], prefix: string, effects: ReturnType<AgentPreset['effects']>) => {
    for (const b of effects.buffs) {
      const key = `${prefix}:${b.id}`
      lines.push({ key, source, label: b.label, stat: b.stat, value: b.value, on: !disabled[key] })
    }
    for (const c of effects.conversions) {
      const key = `${prefix}:${c.id}`
      const { id: _id, label, ...conversion } = c
      lines.push({ key, source, label, conversion, on: !disabled[key] })
    }
  }

  if (preset) push('Kit', agentKey, preset.effects(ctx))

  const wengine = wengineKey ? WENGINE_BY_KEY[wengineKey] : null
  const passive = wengineKey ? WENGINE_PASSIVES[wengineKey] : undefined
  const sameSpec = !!(wengine && agent && wengine.type === agent.specialty)
  if (passive && sameSpec) push('W-Engine', `${agentKey}:${wengineKey}`, passive.effects(ctx))

  const buffs: Partial<Record<StatKey, number>> = {}
  const conversions: Conversion[] = []
  for (const l of lines) {
    if (!l.on) continue
    if (l.stat && l.value) buffs[l.stat] = (buffs[l.stat] ?? 0) + l.value
    if (l.conversion) conversions.push(l.conversion)
  }
  return {
    preset,
    ctx,
    lines,
    buffs,
    conversions,
    wengineOffSpec: !!(passive && wengine && !sameSpec),
    wengineUnmodeled: !!(wengine && !passive),
  }
}
