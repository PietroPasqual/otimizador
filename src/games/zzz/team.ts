import { computeFinals, F, FINAL_COUNT } from './calc'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from './data'
import { discStats } from './discs'
import { kitFor, type KitBuff, type TeammateStats } from './kits'
import { IDX, type StatKey } from './layout'
import type { AgentProgress } from './level'
import { agentBase } from './problem'
import { effectMultiplier, SET_BY_KEY } from './sets'
import type { AgentData, Disc } from './types'

export interface TeammateConfig {
  agentKey: string | null
  wengineKey: string | null
  source: 'equipped' | 'manual'
  manual: TeammateStats
  manualFourSet: string | null
}

export interface BuffLine {
  source: string
  label: string
  stat: StatKey
  value: number
}

export interface TeammateInfo {
  agent: AgentData
  stats: TeammateStats
  fourSets: string[]
  discs: Disc[]
  missingSlots: string[]
}

export const emptyManualStats = (): TeammateStats => ({
  atkInitial: 2500,
  atk: 2500,
  hpInitial: 12000,
  hp: 12000,
  def: 900,
  crit_: 0.4,
  crit_dmg_: 0.8,
  pen_: 0,
  anomProf: 100,
  anomMas: 100,
  impact: 100,
})

export function equippedDiscs(agentKey: string, discs: Disc[]): Disc[] {
  const bySlot = new Map<string, Disc>()
  for (const d of discs) if (d.location === agentKey && !bySlot.has(d.slotKey)) bySlot.set(d.slotKey, d)
  return [...bySlot.values()].sort((a, b) => a.slotKey.localeCompare(b.slotKey))
}

export function computeTeammate(tm: TeammateConfig, discs: Disc[], progress?: AgentProgress): TeammateInfo | null {
  const agent = tm.agentKey ? AGENT_BY_KEY[tm.agentKey] : undefined
  if (!agent) return null
  if (tm.source === 'manual') {
    return { agent, stats: tm.manual, fourSets: tm.manualFourSet ? [tm.manualFourSet] : [], discs: [], missingSlots: [] }
  }
  const wengine = tm.wengineKey ? WENGINE_BY_KEY[tm.wengineKey] ?? null : null
  const { base, constants } = agentBase(agent, wengine, progress)
  const used = equippedDiscs(agent.key, discs)
  const counts = new Map<string, number>()
  for (const d of used) {
    for (const [k, v] of Object.entries(discStats(d))) constants[IDX[k as StatKey]] += v ?? 0
    counts.set(d.setKey, (counts.get(d.setKey) ?? 0) + 1)
  }
  for (const [key, c] of counts) {
    const set = SET_BY_KEY[key]
    if (set && c >= 2) for (const [k, v] of Object.entries(set.two)) constants[IDX[k as StatKey]] += v ?? 0
  }
  const fin = new Float64Array(FINAL_COUNT)
  computeFinals(constants, base, agent.specialty === 'rupture', fin)
  const stats: TeammateStats = {
    atkInitial: fin[F.atkInitial],
    atk: fin[F.atk],
    hpInitial: fin[F.hpInitial],
    hp: fin[F.hp],
    def: fin[F.def],
    crit_: fin[F.crit_],
    crit_dmg_: fin[F.crit_dmg_],
    pen_: fin[F.pen_],
    anomProf: fin[F.anomProf],
    anomMas: fin[F.anomMas],
    impact: fin[F.impact],
  }
  const fourSets = [...counts].filter(([, c]) => c >= 4).map(([k]) => k)
  const present = new Set(used.map((d) => d.slotKey))
  const missingSlots: string[] = ['1', '2', '3', '4', '5', '6'].filter((s) => !present.has(s as Disc['slotKey']))
  return { agent, stats, fourSets, discs: used, missingSlots }
}

export function kitControlValue(buff: KitBuff, controls: Record<string, number>): number {
  return controls[buff.id] ?? buff.default
}

export function teamBuffs(
  main: AgentData,
  infos: TeammateInfo[],
  setControls: Record<string, number>,
  kitControls: Record<string, number>,
  enemyStunned: boolean,
): { lines: BuffLine[]; providedSets: string[] } {
  const lines: BuffLine[] = []
  const providedSets = new Set<string>()
  const team = [main, ...infos.map((i) => i.agent)]
  for (const info of infos) {
    const src = info.agent.name
    for (const setKey of info.fourSets) {
      const set = SET_BY_KEY[setKey]
      if (!set) continue
      const ctx = { specialty: info.agent.specialty, attribute: info.agent.attribute, enemyStunned, controls: setControls }
      for (const e of set.four) {
        if (e.scope !== 'team') continue
        const m = effectMultiplier(e, set, ctx)
        if (!m) continue
        providedSets.add(setKey)
        if (e.special === 'kots') {
          lines.push({ source: src, label: `${set.name} 4p`, stat: 'c_crit_dmg_', value: info.stats.crit_ >= 0.5 ? 0.3 : 0.15 })
        } else if (e.stat) {
          lines.push({ source: src, label: `${set.name} 4p`, stat: e.stat, value: (e.value ?? 0) * m })
        }
      }
    }
    for (const buff of kitFor(info.agent.key)) {
      const on = kitControlValue(buff, kitControls)
      if (!on) continue
      const ctx = { tm: info.stats, self: info.agent, main, team }
      if (buff.requires && !buff.requires.test(ctx)) continue
      const value = buff.value(ctx) * (buff.kind === 'stacks' ? on : 1)
      if (value) lines.push({ source: src, label: buff.label, stat: buff.stat, value })
    }
  }
  return { lines, providedSets: [...providedSets] }
}

export function sumBuffs(lines: BuffLine[]): Partial<Record<StatKey, number>> {
  const out: Partial<Record<StatKey, number>> = {}
  for (const l of lines) out[l.stat] = (out[l.stat] ?? 0) + l.value
  return out
}
