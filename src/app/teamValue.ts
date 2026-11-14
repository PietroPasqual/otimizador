import { AGENT_BY_KEY, defaultWengineFor } from '../games/zzz/data'
import { recommendedFor } from '../games/zzz/kit'
import type { StatKey } from '../games/zzz/layout'
import { prepareZzz } from '../games/zzz/problem'
import { benchmarkReference, makeFullEvaluator } from '../games/zzz/score'
import { SET_BY_KEY } from '../games/zzz/sets'
import { computeTeammate, emptyManualStats, type TeammateConfig } from '../games/zzz/team'
import { benchTeammate, ruleTeammates } from '../games/zzz/teamRules'
import type { TeammateStats } from '../games/zzz/kits'
import type { Disc } from '../games/zzz/types'
import type { AppState } from '../state/store'
import { benchmarkScenario, benchSetupFor, playerStatsFor } from './benchmark'
import { stateFor } from './evaluate'
import { buildInput, teamContext } from './optimize'

/**
 * Valor de um agente de suporte, atordoamento ou defesa no time: o dano dele próprio não é a função dele, os buffs são.
 * Mede o dano do combo de um atacante de referência (a build de benchmark dele, no cenário de referência) em três times:
 * sem o agente, com o agente na build do jogador e com o agente na build de benchmark. Os buffs do agente (ATK do time,
 * Dano Crít., ignorar DEF...) dependem dos stats dele, então a build do jogador muda o que o atacante recebe.
 */
export const TEAM_VALUE_SPECIALTIES = ['support', 'stun', 'defense']

export interface TeamValueBuff {
  label: string
  stat?: StatKey
  value: number
  /** Efeito só de certos golpes (dano do atacante nesses golpes). */
  row?: boolean
}

export interface TeamValue {
  carryKey: string
  carryName: string
  /** Dano do combo do atacante sem o agente, com a sua build e com a build de benchmark do agente. */
  none: number
  player: number
  bench: number
  /** Ganho de dano do atacante: com a sua build / com a de benchmark. */
  gainPlayer: number
  gainBench: number
  /** Contribuição da sua build / contribuição da build de benchmark (1 = igual ao benchmark). */
  ofBench: number
  buffs: TeamValueBuff[]
  playerStats: TeammateStats
}

const cache = new Map<string, TeamValue | null>()

const discSignature = (discs: Disc[]) => discs.map((d) => `${d.id}:${d.setKey}:${d.level}:${d.mainStatKey}:${d.substats.map((s) => `${s.key}${s.upgrades}`).join('')}`).join('|')

/** Valor do agente no time com os discos equipados dele; null se o agente não é de suporte, atordoamento ou defesa ou não dá buff relevante. */
export function teamValue(state: AppState, agentKey: string, discs: Disc[], forced?: { carry: string; other: string | null }): TeamValue | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty) || !discs.length) return null
  // o time que está na tela (o editado ou o da regra do agente): o atacante dele é o carry do valor no time
  const isCarry = (k: string) => ['attack', 'anomaly', 'rupture', 'armorer'].includes(AGENT_BY_KEY[k]?.specialty ?? '')
  const selected = benchSetupFor(state, agentKey).team.map((t) => t.agentKey).filter((k): k is string => !!k && k !== agentKey && !!AGENT_BY_KEY[k])
  const carryKey = forced?.carry ?? selected.find(isCarry) ?? ruleTeammates(agentKey).find(isCarry)
  if (!carryKey || !AGENT_BY_KEY[carryKey]) return null
  const otherKey = forced ? forced.other : (selected.find((k) => k !== carryKey) ?? ruleTeammates(carryKey).find((k) => k !== agentKey && k !== carryKey) ?? null)

  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const key = JSON.stringify([agentKey, carryKey, otherKey, discSignature(discs), prog?.mindscape ?? 0, prog?.wenginePhase ?? 1, wengineKey, state.anomalyRotation, state.energyLimit, state.stunModel, state.stunBar, state.stunWindow, forced ? 'f' : ''])
  if (cache.has(key)) return cache.get(key)!

  const mindscape = prog?.mindscape ?? 0
  const refine = prog?.wenginePhase ?? 1
  const info = computeTeammate({ agentKey, wengineKey, source: 'equipped', manual: emptyManualStats(), manualFourSet: null }, discs, prog)
  const playerStats = info ? playerStatsFor(state, agentKey, wengineKey, discs, prog) : emptyManualStats()
  const teamSet = info?.fourSets.find((k) => SET_BY_KEY[k]?.four.some((e) => e.scope === 'team')) ?? null
  const asMate = (patch: Partial<TeammateConfig>): TeammateConfig => ({ ...benchTeammate(agentKey), wengineKey, mindscape, refine, ...patch })
  const other = otherKey ? [{ ...benchTeammate(otherKey) }] : []

  const prepFor = (team: TeammateConfig[]) => {
    const st = stateFor({ ...state, benchByAgent: { ...state.benchByAgent, [carryKey]: { team, bangboo: { name: '', buffs: [] } } } }, carryKey)
    const sc = benchmarkScenario(st, carryKey)
    const ctx = teamContext(sc)
    return { prep: prepareZzz({ ...buildInput(sc, ctx), discs: [] }), ctx }
  }
  const none = prepFor(other)
  const playerSide = prepFor([asMate({ source: 'manual', manual: playerStats, manualFourSet: teamSet }), ...other])
  const benchSide = prepFor([asMate({ source: 'benchmark' }), ...other])

  // build de benchmark do atacante, fixa: o que varia entre os três times são só os buffs do agente
  const { full } = benchmarkReference(none.prep, recommendedFor(carryKey))
  const delta = Float64Array.from(full, (v, i) => v - none.prep.config.constants[i])
  const dmg = (prep: ReturnType<typeof prepFor>['prep']) => makeFullEvaluator(prep.config)(Float64Array.from(prep.config.constants, (c, i) => c + delta[i]))
  const vNone = dmg(none.prep)
  const vPlayer = dmg(playerSide.prep)
  const vBench = dmg(benchSide.prep)

  const buffs: TeamValueBuff[] = playerSide.ctx.lines
    .filter((l) => l.source === agent.name && l.value)
    .map((l) => ({ label: l.label, stat: l.stat, value: l.value, row: !!l.row }))
  const out: TeamValue | null =
    vNone > 0 && vBench > vNone * 1.001
      ? {
          carryKey,
          carryName: AGENT_BY_KEY[carryKey].name,
          none: vNone,
          player: vPlayer,
          bench: vBench,
          gainPlayer: vPlayer / vNone - 1,
          gainBench: vBench / vNone - 1,
          ofBench: (vPlayer - vNone) / (vBench - vNone),
          buffs,
          playerStats,
        }
      : null
  if (cache.size > 60) cache.clear()
  cache.set(key, out)
  return out
}


/**
 * Valor do agente para cada atacante dos times do guia 3.3 (além do atacante da regra): o mesmo cálculo, trocando o atacante e o
 * outro colega pelos do time do guia. Ordenado do maior para o menor ganho com a build de benchmark.
 */
export function teamValueByCarry(state: AppState, agentKey: string, discs: Disc[], teams: string[][]): TeamValue[] {
  const seen = new Set<string>()
  const out: TeamValue[] = []
  for (const t of teams) {
    const mates = t.filter((k) => k !== agentKey && AGENT_BY_KEY[k])
    const carry = mates.find((k) => ['attack', 'anomaly', 'rupture', 'armorer'].includes(AGENT_BY_KEY[k].specialty))
    if (!carry || seen.has(carry)) continue
    seen.add(carry)
    const tv = teamValue(state, agentKey, discs, { carry, other: mates.find((k) => k !== carry) ?? null })
    if (tv) out.push(tv)
  }
  return out.sort((a, b) => b.gainBench - a.gainBench)
}
