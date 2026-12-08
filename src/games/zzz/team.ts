import { compileConversions, computeFinals, F, FINAL_COUNT } from './calc'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from './data'
import { discStats } from './discs'
import { kitFor, type KitBuff, type TeammateStats } from './kits'
import { IDX, type StatKey } from './layout'
import type { AgentProgress } from './level'
import { applyRowLines, type KitCond, type KitLine, type KitOptions, resolveKit, resolveTeammateKit } from './kit'
import { agentBase } from './problem'
import { defaultSetControls, type EffectContext, effectMultiplier, SET_BY_KEY } from './sets'
import type { AgentData, Disc } from './types'

export interface TeammateConfig {
  agentKey: string | null
  wengineKey: string | null
  /** equipped: discos do inventário; manual: stats digitados; benchmark: build de benchmark (100%) do próprio agente, igual para toda conta. */
  source: 'equipped' | 'manual' | 'benchmark'
  manual: TeammateStats
  manualFourSet: string | null
  /** Só no time de referência: mindscape e refino do colega (padrão M0 e R1). */
  mindscape?: number
  refine?: number
  /** Só no time de referência: sets da build de benchmark do colega (sem valor: os melhores do guia). */
  fourSet?: string | null
  twoSet?: string | null
}

export interface BuffLine {
  source: string
  label: string
  stat?: StatKey
  value: number
  /** Efeito que vale só para certos golpes do combo. */
  row?: KitLine['row']
  /** Golpe extra para o combo de quem é avaliado (preset). */
  extraRow?: KitLine['extraRow']
  key?: string
  on?: boolean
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
  enerRegenInitial: 1.2,
  enerRegen: 1.2,
})

export function equippedDiscs(agentKey: string, discs: Disc[]): Disc[] {
  const bySlot = new Map<string, Disc>()
  for (const d of discs) if (d.location === agentKey && !bySlot.has(d.slotKey)) bySlot.set(d.slotKey, d)
  return [...bySlot.values()].sort((a, b) => a.slotKey.localeCompare(b.slotKey))
}

export interface ComputeTeammateOptions {
  setControls?: Record<string, number>
  disabled?: Record<string, boolean>
  condValues?: Record<string, number | string>
  enemyStunned?: boolean
  team?: AgentData[] | null
}

export function computeTeammate(tm: TeammateConfig, discs: Disc[], progress?: AgentProgress, opts?: ComputeTeammateOptions): TeammateInfo | null {
  const agent = tm.agentKey ? AGENT_BY_KEY[tm.agentKey] : undefined
  if (!agent) return null
  // 'benchmark' chega aqui já resolvido em stats manuais (app/benchmark.ts)
  if (tm.source === 'manual' || tm.source === 'benchmark') {
    return { agent, stats: tm.manual, fourSets: tm.manualFourSet ? [tm.manualFourSet] : [], discs: [], missingSlots: [] }
  }
  const wengine = tm.wengineKey ? WENGINE_BY_KEY[tm.wengineKey] ?? null : null
  const { base, constants } = agentBase(agent, wengine, progress)
  const kit = resolveKit(agent.key, tm.wengineKey, progress, {
    disabled: opts?.disabled ?? {},
    condValues: opts?.condValues ?? {},
    enemyStunned: opts?.enemyStunned ?? false,
    team: opts?.team ?? null,
  })
  for (const [k, v] of Object.entries(kit.buffs)) if (v) constants[IDX[k as StatKey]] += v
  const used = equippedDiscs(agent.key, discs)
  const counts = new Map<string, number>()
  for (const d of used) {
    for (const [k, v] of Object.entries(discStats(d))) constants[IDX[k as StatKey]] += v ?? 0
    counts.set(d.setKey, (counts.get(d.setKey) ?? 0) + 1)
  }
  const ctx: EffectContext = {
    specialty: agent.specialty,
    attribute: agent.attribute,
    enemyStunned: opts?.enemyStunned ?? false,
    controls: opts?.setControls ?? defaultSetControls(),
  }
  for (const [key, c] of counts) {
    const set = SET_BY_KEY[key]
    if (!set) continue
    if (c >= 2) for (const [k, v] of Object.entries(set.two)) constants[IDX[k as StatKey]] += v ?? 0
    if (c >= 4) {
      for (const e of set.four) {
        if (e.scope !== 'self') continue
        const m = effectMultiplier(e, set, ctx)
        if (!m) continue
        if (e.special === 'bbs') constants[IDX.ind_bbs] += 1
        else if (e.special === 'thorned') constants[IDX.ind_thorned] += 1
        else if (e.special === 'kots') {
          if (agent.specialty === 'stun') constants[IDX.ind_kots] += 1
        } else if (e.stat) constants[IDX[e.stat]] += (e.value ?? 0) * m
      }
    }
  }
  const fin = new Float64Array(FINAL_COUNT)
  computeFinals(constants, base, agent.specialty === 'rupture', fin, compileConversions(kit.conversions))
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
    enerRegenInitial: fin[F.enerRegenInitial],
    enerRegen: fin[F.enerRegen],
    dazeInc_: fin[F.dazeInc],
  }
  const fourSets = [...counts].filter(([, c]) => c >= 4).map(([k]) => k)
  const present = new Set(used.map((d) => d.slotKey))
  const missingSlots: string[] = ['1', '2', '3', '4', '5', '6'].filter((s) => !present.has(s as Disc['slotKey']))
  return { agent, stats, fourSets, discs: used, missingSlots }
}

export function kitControlValue(buff: KitBuff, controls: Record<string, number>): number {
  return controls[buff.id] ?? buff.default
}

export function teammateStatGetter(st: TeammateStats): (s: string) => number {
  return (name) => {
    switch (name) {
      case 'combat.atk':
        return st.atk - st.atkInitial
      case 'combat.hp':
        return st.hp - st.hpInitial
      case 'combat.def':
      case 'combat.crit_':
      case 'combat.crit_dmg_':
        // TeammateStats já guarda o valor final em def/crit_/crit_dmg_, então initial.X + combat.X = st.X + 0 = st.X.
        return 0
      case 'final.atk':
        return st.atk
      case 'initial.atk':
        return st.atkInitial
      case 'final.hp':
        return st.hp
      case 'initial.hp':
        return st.hpInitial
      case 'final.def':
      case 'initial.def':
        return st.def
      case 'final.crit_':
      case 'initial.crit_':
        return st.crit_
      case 'final.crit_dmg_':
      case 'initial.crit_dmg_':
        return st.crit_dmg_
      case 'final.pen_':
        return st.pen_
      case 'final.anomProf':
      case 'initial.anomProf':
        return st.anomProf
      case 'final.anomMas':
      case 'initial.anomMas':
        return st.anomMas
      case 'final.impact':
      case 'initial.impact':
        return st.impact
      case 'initial.enerRegen':
        return st.enerRegenInitial ?? st.enerRegen ?? 1.2
      case 'final.enerRegen':
      case 'combat.enerRegen':
        return st.enerRegen ?? st.enerRegenInitial ?? 1.2
      default:
        return 0
    }
  }
}

export interface TeammateKitView {
  agentKey: string
  lines: KitLine[]
  conds: KitCond[]
  generated: boolean
}

export function teamBuffs(
  main: AgentData,
  infos: TeammateInfo[],
  setControls: Record<string, number>,
  kitControls: Record<string, number>,
  enemyStunned: boolean,
  kitOpts?: Omit<KitOptions, 'team' | 'enemyStunned'> & { progressByAgent?: Record<string, AgentProgress>; wengineByAgent?: Record<string, string | null> },
): { lines: BuffLine[]; providedSets: string[]; views: TeammateKitView[] } {
  const lines: BuffLine[] = []
  const views: TeammateKitView[] = []
  const providedSets = new Set<string>()
  const setLine = new Map<string, number>()
  const team = [main, ...infos.map((i) => i.agent)]
  for (const info of infos) {
    const src = info.agent.name
    for (const setKey of info.fourSets) {
      const set = SET_BY_KEY[setKey]
      if (!set) continue
      const ctx = { specialty: info.agent.specialty, attribute: info.agent.attribute, enemyStunned, controls: setControls }
      for (const e of set.four) {
        if (e.scope !== 'team') continue
        if (e.sameAttribute && info.agent.attribute !== main.attribute) continue
        const m = effectMultiplier(e, set, ctx)
        if (!m) continue
        providedSets.add(setKey)
        const line: BuffLine | null = e.special === 'kots'
          ? { source: src, label: `${set.name} 4p`, stat: 'c_crit_dmg_', value: info.stats.crit_ >= 0.5 ? 0.3 : 0.15 }
          : e.special === 'bloodwing'
            ? info.stats.crit_ >= 0.5
              ? { source: src, label: `${set.name} 4p`, stat: 'sharp_dmg_', value: 0.08 }
              : null
            : e.stat
              ? { source: src, label: `${set.name} 4p`, stat: e.stat, value: (e.value ?? 0) * m }
              : null
        if (!line) continue
        // efeitos de mesmo nome não acumulam: dois colegas com o mesmo 4p de equipe dão o bônus uma vez só (o maior, como no Rei do Cume)
        const key = `${setKey}|${e.special ?? e.stat}`
        const seen = setLine.get(key)
        if (seen === undefined) {
          setLine.set(key, lines.length)
          lines.push(line)
        } else if (line.value > lines[seen].value) lines[seen] = line
      }
    }
    const opts: KitOptions = {
      disabled: kitOpts?.disabled ?? {},
      condValues: kitOpts?.condValues ?? {},
      enemyStunned,
      team,
    }
    const kit = resolveTeammateKit(
      info.agent,
      kitOpts?.wengineByAgent?.[info.agent.key] ?? null,
      kitOpts?.progressByAgent?.[info.agent.key],
      main,
      teammateStatGetter(info.stats),
      opts,
    )
    views.push({ agentKey: info.agent.key, lines: kit.lines, conds: kit.conds, generated: kit.generated })
    if (kit.generated) {
      for (const l of kit.lines) {
        if (!l.on || l.ignored) continue
        if (l.stat && l.value) lines.push({ source: src, label: l.label, stat: l.stat, value: l.value, key: l.key, on: true })
        else if (l.row) lines.push({ source: src, label: l.label, value: l.row.value, row: l.row, key: l.key, on: true })
        else if (l.extraRow) lines.push({ source: src, label: l.label, value: l.extraRow.multiplier / 100, extraRow: l.extraRow, key: l.key, on: true })
      }
      continue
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
  return { lines, providedSets: [...providedSets], views }
}

/** Sets de 4 peças cujo efeito de equipe vale para este agente (`scope: 'team'` e, quando o set tem, a função certa). */
export function teamFourSetsOf(agent: AgentData, fourSets: string[]): string[] {
  return fourSets.filter((k) => SET_BY_KEY[k]?.four.some((e) => e.scope === 'team' && (!e.gateSpecialty || e.gateSpecialty === agent.specialty)))
}

export interface DuplicateTeamSet {
  setKey: string
  setName: string
  members: string[]
}

/** Sets de 4 peças de equipe em uso por 2 ou mais membros do time: o efeito não acumula, então o bônus de 4 peças de um deles se perde. */
export function duplicateTeamSets(members: { name: string; agent: AgentData; fourSets: string[] }[]): DuplicateTeamSet[] {
  const by = new Map<string, { setKey: string; names: string[] }>()
  for (const m of members) {
    for (const k of teamFourSetsOf(m.agent, m.fourSets)) {
      const sameAttr = SET_BY_KEY[k]?.four.every((e) => e.scope !== 'team' || e.sameAttribute)
      const bucket = sameAttr ? `${k}:${m.agent.attribute}` : k
      const cur = by.get(bucket)
      if (cur) cur.names.push(m.name)
      else by.set(bucket, { setKey: k, names: [m.name] })
    }
  }
  return [...by.values()]
    .filter((x) => x.names.length >= 2)
    .map(({ setKey, names }) => ({ setKey, setName: SET_BY_KEY[setKey]?.name ?? setKey, members: names }))
}

export { applyRowLines }

export function sumBuffs(lines: BuffLine[]): Partial<Record<StatKey, number>> {
  const out: Partial<Record<StatKey, number>> = {}
  for (const l of lines) if (l.stat && !l.row) out[l.stat] = (out[l.stat] ?? 0) + l.value
  return out
}
