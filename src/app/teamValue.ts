import { aftershockRowsOf } from '../games/zzz/aftershock'
import { comboBuildup, disorderRow } from '../games/zzz/anomaly'
import { isDotAnomaly, thresholdFor } from '../games/zzz/anomalyMath'
import { compileConversions, computeFinals, F, FINAL_COUNT } from '../games/zzz/calc'
import { AGENT_BY_KEY, defaultWengineFor, WENGINE_BY_KEY } from '../games/zzz/data'
import { defaultRows } from '../games/zzz/defaults'
import { ENERGY_ROTATION_DEFAULT, energyModel } from '../games/zzz/energy'
import { applyRowLines, recommendedFor, resolveKit } from '../games/zzz/kit'
import { IDX, STAT_KEYS, type StatKey } from '../games/zzz/layout'
import { accountProgress } from '../games/zzz/level'
import { agentBase, describeDiscs, fullVector, prepareZzz, resolveRows } from '../games/zzz/problem'
import { benchmarkReference, makeFullEvaluator } from '../games/zzz/score'
import { SET_BY_KEY } from '../games/zzz/sets'
import { dazeBasicPerImpact, dazePerImpact } from '../games/zzz/stun'
import { type BuffLine, computeTeammate, emptyManualStats, sumBuffs, teamBuffs, type TeammateConfig, type TeammateInfo } from '../games/zzz/team'
import { benchTeammate, ruleTeammates } from '../games/zzz/teamRules'
import type { TeammateStats } from '../games/zzz/kits'
import type { ComboRow, Disc, FinalStat } from '../games/zzz/types'
import type { AppState } from '../state/store'
import { benchEnemy, benchmarkScenario, benchSetupFor, benchStatsFor, preparePlayerStats, resolveBenchTeammate, teammateProgress } from './benchmark'
import { evaluationKey, stateFor } from './evaluate'
import { buildInput, kitFor, teamContext } from './optimize'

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
  /**
   * Dano de Aftershock do próprio agente fora de campo (Trigger, Pulchra, Ju Fufu), já somado em `player` e `bench`: não é buff, é dano
   * dele. Com os stats dele (solo, sem buffs de time), nas linhas do aftershock.json, nas duas pontas da comparação. null sem Aftershock.
   */
  offField: { player: number; bench: number } | null
}

const NO_DISCS: Disc[] = []
const cache = new Map<string, TeamValue | null>()
const carryBaseCache = new Map<string, { vNone: number; delta: Float64Array }>()

interface CarryScenarioTemplate {
  vNone: number
  evalCarry: (stats: TeammateStats, teamSet: string | null, wKey: string | null, mindscape: number, refine: number) => { v: number; lines: BuffLine[] }
}
const carryTemplateCache = new Map<string, CarryScenarioTemplate>()

const discSignature = (discs: Disc[]) => discs.map((d) => `${d.id}:${d.setKey}:${d.level}:${d.mainStatKey}:${d.substats.map((s) => `${s.key}${s.upgrades}`).join('')}`).join('|')

export const isCarry = (k: string) => ['attack', 'anomaly', 'rupture', 'armorer'].includes(AGENT_BY_KEY[k]?.specialty ?? '')

/** O atacante (carry) e o outro colega do valor no time: os forçados ou os do time que está na tela (o editado ou o da regra do agente). */
function carryAndOther(state: AppState, agentKey: string, forced?: { carry: string; other: string | null }): { carryKey: string; otherKey: string | null } | null {
  const selected = benchSetupFor(state, agentKey).team.map((t) => t.agentKey).filter((k): k is string => !!k && k !== agentKey && !!AGENT_BY_KEY[k])
  const carryKey = forced?.carry ?? selected.find(isCarry) ?? ruleTeammates(agentKey).find(isCarry)
  if (!carryKey || !AGENT_BY_KEY[carryKey]) return null
  const otherKey = forced ? forced.other : (selected.find((k) => k !== carryKey) ?? ruleTeammates(carryKey).find((k) => k !== agentKey && k !== carryKey) ?? null)
  return { carryKey, otherKey }
}

/** O cenário do valor no time: dano do combo do atacante (com a build de benchmark dele fixa) para cada versão do agente no time. */
function scenarioFor(state: AppState, agentKey: string, carryKey: string, otherKey: string | null) {
  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(AGENT_BY_KEY[agentKey])
  const mindscape = prog?.mindscape ?? 0
  const refine = prog?.wenginePhase ?? 1
  const other = otherKey ? [{ ...benchTeammate(otherKey) }] : []

  const baseKey = `${evaluationKey({ ...stateFor(state, carryKey), discs: NO_DISCS }, carryKey)}|${otherKey ?? ''}`
  const tplKey = `${baseKey}|${agentKey}`
  let tpl = carryTemplateCache.get(tplKey)
  if (!tpl) {
    let base = carryBaseCache.get(baseKey)
    if (!base) {
      const stNone = stateFor({ ...state, benchByAgent: { ...state.benchByAgent, [carryKey]: { team: other, bangboo: { name: '', buffs: [] } } } }, carryKey)
      const scNone = benchmarkScenario(stNone, carryKey)
      const nonePrep = prepareZzz({ ...buildInput(scNone, teamContext(scNone)), discs: [] })
      // build de benchmark do atacante, fixa: o que varia entre os times são só os buffs do agente
      const { full } = benchmarkReference(nonePrep, recommendedFor(carryKey))
      const delta = Float64Array.from(full, (v, i) => v - nonePrep.config.constants[i])
      const vNone = makeFullEvaluator(nonePrep.config)(Float64Array.from(nonePrep.config.constants, (c, i) => c + delta[i]))
      if (carryBaseCache.size > 120) carryBaseCache.clear()
      base = { vNone, delta }
      carryBaseCache.set(baseKey, base)
    }

    const carryAgent = AGENT_BY_KEY[carryKey]
    const agent = AGENT_BY_KEY[agentKey]
    const dummyMate: TeammateConfig = { ...benchTeammate(agentKey), source: 'manual', manual: emptyManualStats(), manualFourSet: null }
    const otherResolved = other.map((t) => resolveBenchTeammate(state, t))
    const stCarry = stateFor({ ...state, benchByAgent: { ...state.benchByAgent, [carryKey]: { team: [dummyMate, ...other], bangboo: { name: '', buffs: [] } } } }, carryKey)
    const carryProgMap = { ...stCarry.progressByAgent, ...Object.fromEntries(other.filter((t) => t.agentKey).map((t) => [t.agentKey!, teammateProgress(t)])) }
    const enemy = benchEnemy(stCarry)
    const carrySc: AppState = { ...stCarry, mode: 'team', teammates: [dummyMate, ...otherResolved], progressByAgent: carryProgMap, manualBuffs: [], enemy }
    const teamAgents = [carryAgent, agent, ...otherResolved.map((t) => (t.agentKey ? AGENT_BY_KEY[t.agentKey] : undefined)).filter((a): a is NonNullable<typeof a> => !!a)]
    const carryKit = kitFor(carrySc)
    const carryWe = carrySc.wengineKey ? WENGINE_BY_KEY[carrySc.wengineKey] ?? null : null
    const carryBase = agentBase(carryAgent, carryWe, carryProgMap[carryKey])
    const baseVec = Float64Array.from(carryBase.constants, (c, i) => c + (carryKit.buffs[STAT_KEYS[i]] ?? 0) + base!.delta[i])
    const carryConversions = carryKit.conversions.length ? carryKit.conversions : undefined

    const otherInfos = otherResolved
      .map((t) =>
        computeTeammate(t, NO_DISCS, t.agentKey ? carryProgMap[t.agentKey] : undefined, {
          setControls: carrySc.setControls,
          disabled: carrySc.kitDisabled,
          condValues: carrySc.condValues,
          enemyStunned: enemy.stunned,
          team: teamAgents,
        }),
      )
      .filter((x): x is TeammateInfo => !!x)
    const otherWengineMap = Object.fromEntries(otherResolved.filter((t) => t.agentKey).map((t) => [t.agentKey!, t.wengineKey]))

    const rawRows = carrySc.rowsByAgent[carryKey] ?? []
    const kitExtraRows = carryKit.lines.filter((l) => l.on && l.extraRow).map((l) => l.extraRow!)
    const energy = carrySc.energyLimit
      ? energyModel({
          agentKey: carryKey,
          rows: rawRows,
          seconds: ENERGY_ROTATION_DEFAULT,
          team: [agentKey, ...otherInfos.map((i) => i.agent.key)],
          wengineKey: carrySc.wengineKey,
          refine: carryProgMap[carryKey]?.wenginePhase ?? 1,
        })
      : null
    const anomBase = enemy.anomalyRotation ? comboBuildup(carryKey).reduce((a, r) => a + r.count * r.each, 0) : 0
    const anomThreshold = thresholdFor(carryAgent.attribute)
    const anomDot = isDotAnomaly(carryAgent.attribute)
    const agentDefaultRows = defaultRows(agent)
    const stunMeta = carrySc.stunModel
      ? {
          seconds: ENERGY_ROTATION_DEFAULT,
          bar: carrySc.stunBar,
          window: carrySc.stunWindow,
          perImpact: dazePerImpact(carryKey, rawRows),
          perImpactBasic: dazeBasicPerImpact(carryKey, rawRows),
          agentPerImpact: dazePerImpact(agentKey, agentDefaultRows),
          agentBasicPerImpact: dazeBasicPerImpact(agentKey, agentDefaultRows),
          otherEntries: otherInfos.map((i) => {
            const tr = defaultRows(i.agent)
            return {
              impact: i.stats.impact,
              dazeInc: i.stats.dazeInc_ ?? 0,
              perImpact: dazePerImpact(i.agent.key, tr),
              basicBonus: (i.fourSets.includes('ShockstarDisco') ? 0.2 : 0) * dazeBasicPerImpact(i.agent.key, tr),
            }
          }),
        }
      : null

    const evalCarry: CarryScenarioTemplate['evalCarry'] = (stats, teamSet, wKey, m, r) => {
      const agentInfo: TeammateInfo = { agent, stats, fourSets: teamSet ? [teamSet] : [], discs: [], missingSlots: [] }
      const infos = [agentInfo, ...otherInfos]
      const tb = teamBuffs(carryAgent, infos, carrySc.setControls, carrySc.kitControls, enemy.stunned, {
        disabled: carrySc.kitDisabled,
        condValues: carrySc.condValues,
        progressByAgent: { ...carryProgMap, [agentKey]: accountProgress(m, r) },
        wengineByAgent: { ...otherWengineMap, [agentKey]: wKey },
      })
      const full = Float64Array.from(baseVec)
      for (const [k, v] of Object.entries(sumBuffs(tb.lines))) if (v) full[IDX[k as StatKey]] += v

      const comboRows = applyRowLines(rawRows, [...carryKit.rowLines, ...tb.lines.filter((l) => l.row).map((l) => ({ row: l.row, on: true }))])
      const dis =
        enemy.anomalyRotation && comboRows.some((row) => row.trigger)
          ? disorderRow(carryAgent, infos.map((i) => ({ agent: i.agent, anomMas: i.stats.anomMas })))
          : null
      const limitedRows = energy
        ? comboRows.map((row) =>
            row.damageType === 'exSpecial' && !row.noEnergy && (row.kind === 'standard' || row.kind === 'sheer')
              ? { ...row, energy: { need: energy.need, extra: energy.extra, seconds: energy.seconds } }
              : row,
          )
        : comboRows
      let finalRows = limitedRows
      if (stunMeta) {
        const squadDazeInc = tb.lines.filter((l) => l.stat === 'dazeInc_').reduce((a, l) => a + l.value, 0)
        const agentBonus = teamSet === 'ShockstarDisco' ? 0.2 : 0
        const agentDaze = (stunMeta.agentPerImpact * Math.max(0, 1 + (stats.dazeInc_ ?? 0) + squadDazeInc) + agentBonus * stunMeta.agentBasicPerImpact) * stats.impact
        const othersDaze = stunMeta.otherEntries.reduce((a, o) => a + (o.perImpact * Math.max(0, 1 + o.dazeInc + squadDazeInc) + o.basicBonus) * o.impact, 0)
        const stun = {
          seconds: stunMeta.seconds,
          bar: stunMeta.bar,
          window: stunMeta.window,
          team: agentDaze + othersDaze,
          perImpact: stunMeta.perImpact,
          perImpactBasic: stunMeta.perImpactBasic,
        }
        finalRows = limitedRows.map((row) => ({ ...row, stun }))
      }
      const allRows: ComboRow[] = [
        ...finalRows,
        ...(dis ? [{ ...dis, id: 'disorder' }] : []),
        ...[...kitExtraRows, ...tb.lines.filter((l) => l.extraRow).map((l) => l.extraRow!)].map((er, i) => ({ ...er, id: `extra-${i}` })),
      ]
      const resolved = allRows
        .filter((row) => row.count > 0 && row.multiplier > 0)
        .map((row) => ({
          ...row,
          attribute: row.attribute === 'agent' ? carryAgent.attribute : row.attribute,
          ...(carryAgent.specialty === 'armorer' && row.kind === 'standard' ? { sharp: true } : {}),
          ...(enemy.anomalyRotation && (row.trigger || row.disorderTeam !== undefined) && anomBase > 0
            ? { trig: { base: anomBase, threshold: anomThreshold, dot: anomDot } }
            : {}),
        }))
      const v = makeFullEvaluator({
        active: [],
        constants: [],
        base: carryBase.base,
        rupture: carryAgent.specialty === 'rupture',
        rows: resolved,
        critMode: carrySc.critMode,
        enemy,
        constraints: [],
        conversions: carryConversions,
      })(full)
      return { v, lines: tb.lines }
    }

    if (carryTemplateCache.size > 120) carryTemplateCache.clear()
    tpl = { vNone: base.vNone, evalCarry }
    carryTemplateCache.set(tplKey, tpl)
  }

  return {
    wengineKey,
    prog,
    vNone: tpl.vNone,
    /** Dano do atacante com o agente de stats `stats` (e o 4p de time `teamSet`) no time. */
    withStats: (stats: TeammateStats, teamSet: string | null, wKey: string | null = wengineKey, wRefine: number = refine) => {
      const res = tpl!.evalCarry(stats, teamSet, wKey, mindscape, wRefine)
      return { v: res.v, ctx: { lines: res.lines } }
    },
    withBench: () => {
      const b = benchStatsFor(state, agentKey, wengineKey, accountProgress(mindscape, refine))
      return tpl!.evalCarry(b.stats, b.fourSet, wengineKey, mindscape, refine).v
    },
  }
}


/**
 * O cenário do Aftershock fora de campo do agente: as linhas do aftershock.json (nunca o combo on-field, que é dano do próprio agente) com os
 * stats dele em solo e sem buffs de time, iguais para a build avaliada e a de benchmark. A build de benchmark é a do combo completo (a mesma de
 * `benchStatsFor` e do resto do Valor no time), não uma otimizada só para o Aftershock. null se o agente não tem Aftershock.
 */
function offFieldPrep(state: AppState, agentKey: string, wengineKey: string, progress?: AppState['progressByAgent'][string]) {
  const rows = aftershockRowsOf(agentKey, () => `off-${rowId++}`)
  if (!rows.length) return null
  const solo: AppState = { ...state, mode: 'solo', manualBuffs: [], enemy: benchEnemy(state), progressByAgent: progress ? { ...state.progressByAgent, [agentKey]: progress } : state.progressByAgent }
  const base = { ...stateFor(solo, agentKey), wengineKey }
  const s = { ...base, rowsByAgent: { ...base.rowsByAgent, [agentKey]: rows } }
  return { prep: prepareZzz({ ...buildInput(s, teamContext(s)), discs: [] }), base }
}

function offFieldScenario(state: AppState, agentKey: string, wengineKey: string, progress?: AppState['progressByAgent'][string]) {
  const off = offFieldPrep(state, agentKey, wengineKey, progress)
  if (!off) return null
  const whole = prepareZzz({ ...buildInput(off.base, teamContext(off.base)), discs: [] })
  const { full } = benchmarkReference(whole, recommendedFor(agentKey))
  const evalOff = makeFullEvaluator(off.prep.config)
  /** Vetor de stats em `f` (0 a 1) do caminho entre os stats base e a build de benchmark. */
  const at = (f: number) => Float64Array.from(off.prep.config.constants, (c, i) => c + f * (full[i] - whole.config.constants[i]))
  return { prep: off.prep, evalOff, at }
}

/** Stat final do agente, o stat em combate (fixo) que o move sem passar por conversões e o tamanho do passo da diferença finita. */
const OFF_STEPS: { f: number; stat: FinalStat; raw: StatKey; step: number }[] = [
  { f: F.atk, stat: 'atk', raw: 'c_atk', step: 100 },
  { f: F.hp, stat: 'hp', raw: 'c_hp', step: 500 },
  { f: F.def, stat: 'def', raw: 'c_def', step: 50 },
  { f: F.crit_, stat: 'crit_', raw: 'c_crit_', step: 0.02 },
  { f: F.crit_dmg_, stat: 'crit_dmg_', raw: 'c_crit_dmg_', step: 0.04 },
  { f: F.pen_, stat: 'pen_', raw: 'c_pen_', step: 0.02 },
  { f: F.anomProf, stat: 'anomProf', raw: 'c_anomProf', step: 20 },
  { f: F.anomMas, stat: 'anomMas', raw: 'c_anomMas', step: 20 },
  { f: F.impact, stat: 'impact', raw: 'c_impact', step: 10 },
]

/** Passo de diferença finita nos stats percentuais de TeammateStats (evita saltar +100 p.p. acima dos tetos de Taxa Crít./PEN%). */
const TEAM_STAT_STEP: Partial<Record<keyof TeammateStats, number>> = {
  crit_: 0.02,
  crit_dmg_: 0.04,
  pen_: 0.02,
  enerRegenInitial: 0.1,
  enerRegen: 0.1,
  dazeInc_: 0.05,
}

/**
 * Quanto cada stat final do agente rende de dano de Aftershock fora de campo (diferenças finitas a 60%, 85% e 100% da build de benchmark, como
 * os pesos do dano ao atacante, para não parar num teto como o de 100% de Taxa Crít.). Mesma unidade (dano na rotação) que os pesos do atacante,
 * então os dois somam, como `player` soma os dois danos.
 */
function offFieldWeights(state: AppState, agentKey: string, wengineKey: string, progress?: AppState['progressByAgent'][string]): Map<number, { stat: FinalStat; w: number }> {
  const out = new Map<number, { stat: FinalStat; w: number }>()
  const sc = offFieldScenario(state, agentKey, wengineKey, progress)
  if (!sc) return out
  for (const f of [0.6, 0.85, 1]) {
    const v0 = sc.evalOff(sc.at(f))
    for (const o of OFF_STEPS) {
      const v = sc.at(f)
      v[IDX[o.raw]] += o.step
      const g = Math.max(0, (sc.evalOff(v) - v0) / o.step) / 3
      if (g > 0) out.set(o.f, { stat: o.stat, w: (out.get(o.f)?.w ?? 0) + g })
    }
  }
  return out
}

let rowId = 0

function teamFourSetFromDiscs(discs: Disc[]): string | null {
  const counts = new Map<string, number>()
  for (const d of discs) {
    const n = (counts.get(d.setKey) ?? 0) + 1
    if (n >= 4 && (d.setKey === 'ShockstarDisco' || SET_BY_KEY[d.setKey]?.four.some((e) => e.scope === 'team'))) return d.setKey
    counts.set(d.setKey, n)
  }
  return null
}

/**
 * Prepara o avaliador de Valor no time para avaliar várias combinações de discos do mesmo agente sem reconstruir o cenário do atacante,
 * a build de benchmark dele nem o cenário de Aftershock a cada candidato (usado na Etapa 2 de `optimizeTeam`).
 */
export function teamValueEvaluator(state: AppState, agentKey: string, forced?: { carry: string; other: string | null }): ((discs: Disc[]) => TeamValue | null) | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty)) return null
  const mates = carryAndOther(state, agentKey, forced)
  if (!mates) return null
  const { carryKey, otherKey } = mates
  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const sc = scenarioFor(state, agentKey, carryKey, otherKey)
  const vNone = sc.vNone
  if (!(vNone > 0)) return null
  const offSc = offFieldScenario(state, agentKey, wengineKey, prog)
  const offBench = offSc ? offSc.evalOff(offSc.at(1)) : 0
  const vBench = sc.withBench() + offBench
  if (!(vBench > vNone * 1.001)) return null
  const statsOf = preparePlayerStats(state, agentKey, wengineKey, prog)

  return (discs: Disc[]): TeamValue | null => {
    if (!discs.length) return null
    const playerStats = statsOf(discs)
    const teamSet = teamFourSetFromDiscs(discs)
    const playerSide = sc.withStats(playerStats, teamSet)
    const offPlayer = offSc ? describeDiscs(offSc.prep, discs).total : 0
    const off = offSc && (offPlayer > 0 || offBench > 0) ? { player: offPlayer, bench: offBench } : null
    const vPlayer = playerSide.v + (off?.player ?? 0)
    const buffs: TeamValueBuff[] = playerSide.ctx.lines
      .filter((l) => l.source === agent.name && l.value)
      .map((l) => ({ label: l.label, stat: l.stat, value: l.value, row: !!l.row }))
    return {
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
      offField: off,
    }
  }
}

/** Valor do agente no time com os discos equipados dele; null se o agente não é de suporte, atordoamento ou defesa ou não dá buff relevante. */
export function teamValue(state: AppState, agentKey: string, discs: Disc[], forced?: { carry: string; other: string | null }): TeamValue | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty) || !discs.length) return null
  const mates = carryAndOther(state, agentKey, forced)
  if (!mates) return null
  const { carryKey, otherKey } = mates

  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const key = JSON.stringify([agentKey, carryKey, otherKey, discSignature(discs), prog?.mindscape ?? 0, prog?.wenginePhase ?? 1, wengineKey, state.anomalyRotation, state.energyLimit, state.stunModel, state.stunBar, state.stunWindow, forced ? 'f' : ''])
  if (cache.has(key)) return cache.get(key)!

  const evalFn = teamValueEvaluator(state, agentKey, forced)
  const out = evalFn ? evalFn(discs) : null
  if (cache.size > 600) cache.clear()
  cache.set(key, out)
  return out
}

/**
 * Pesos do objetivo substituto da busca por Valor no time: quanto cada stat final do agente rende de dano ao atacante, medido por
 * diferenças finitas em torno da build de benchmark (a 60%, 85% e 100% dos stats dela, para não parar num teto do kit, como o ATK
 * que a Astra Yao dá até 1.200). Pesos negativos viram 0. Não vê o 4p de time (Astral Voice etc.): quem trata disso é a busca.
 */
export function teamValueWeights(
  state: AppState,
  agentKey: string,
  opts: { offField?: boolean; forced?: { carry: string; other: string | null } } = {},
): { carryKey: string; weights: { f: number; stat: FinalStat; w: number }[] } | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty)) return null
  const mates = carryAndOther(state, agentKey, opts.forced)
  if (!mates) return null
  const prog = state.progressByAgent[agentKey]
  const wengineKey = state.wengineByAgent[agentKey] ?? defaultWengineFor(agent)
  const key = JSON.stringify(['w', opts.offField !== false, agentKey, mates, prog?.mindscape ?? 0, prog?.wenginePhase ?? 1, wengineKey, state.anomalyRotation, state.energyLimit, state.stunModel, state.stunBar, state.stunWindow])
  if (weightsCache.has(key)) return weightsCache.get(key)!
  const sc = scenarioFor(state, agentKey, mates.carryKey, mates.otherKey)
  const bench = benchStatsFor(state, agentKey, wengineKey, prog)
  const keys = Object.keys(bench.stats) as (keyof TeammateStats)[]
  const acc: Record<string, number> = {}
  for (const scale of [0.6, 0.85, 1]) {
    const at = Object.fromEntries(keys.map((k) => [k, (bench.stats[k] ?? 0) * scale])) as unknown as TeammateStats
    const v0 = sc.withStats(at, bench.fourSet).v
    for (const k of keys) {
      const cur = at[k] ?? 0
      const step = TEAM_STAT_STEP[k] ?? Math.max(Math.abs(cur) * 0.1, 10)
      const v1 = sc.withStats({ ...at, [k]: cur + step }, bench.fourSet).v
      acc[k] = (acc[k] ?? 0) + Math.max(0, (v1 - v0) / step) / 3
    }
  }
  const map: Partial<Record<keyof TeammateStats, { f: number; stat: FinalStat }>> = {
    atkInitial: { f: F.atkInitial, stat: 'atk' },
    atk: { f: F.atk, stat: 'atk' },
    hpInitial: { f: F.hpInitial, stat: 'hp' },
    hp: { f: F.hp, stat: 'hp' },
    def: { f: F.def, stat: 'def' },
    crit_: { f: F.crit_, stat: 'crit_' },
    crit_dmg_: { f: F.crit_dmg_, stat: 'crit_dmg_' },
    pen_: { f: F.pen_, stat: 'pen_' },
    anomProf: { f: F.anomProf, stat: 'anomProf' },
    anomMas: { f: F.anomMas, stat: 'anomMas' },
    impact: { f: F.impact, stat: 'impact' },
    enerRegenInitial: { f: F.enerRegenInitial, stat: 'enerRegen' },
    enerRegen: { f: F.enerRegen, stat: 'enerRegen' },
    dazeInc_: { f: F.dazeInc, stat: 'impact' },
  }
  // + o Aftershock do próprio agente (Trigger, Pulchra, Ju Fufu): a etapa 2 já o soma em `player`, e sem ele aqui a etapa 1 nem acharia builds ofensivas
  const merged = new Map<number, { stat: FinalStat; w: number }>()
  for (const k of keys) if (map[k] && acc[k] > 0) merged.set(map[k]!.f, { stat: map[k]!.stat, w: (merged.get(map[k]!.f)?.w ?? 0) + acc[k] })
  for (const [f, x] of opts.offField === false ? [] : offFieldWeights(state, agentKey, wengineKey, prog)) merged.set(f, { stat: x.stat, w: (merged.get(f)?.w ?? 0) + x.w })
  const weights = [...merged].map(([f, x]) => ({ f, stat: x.stat, w: x.w }))
  const out = weights.length ? { carryKey: mates.carryKey, weights } : null
  weightsCache.set(key, out)
  return out
}

const weightsCache = new Map<string, ReturnType<typeof teamValueWeights>>()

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

/**
 * Avaliador rápido do `player` de Valor no time para o comparador de W-Engines: instancia o cenário do atacante uma única vez
 * e troca apenas o W-Engine/refino do agente nos mesmos discos equipados (sem rodar `benchmarkReference` para cada arma).
 */
export function prepareWengineTeamValue(state: AppState, agentKey: string, discs: Disc[]): ((wengineKey: string | null, refine: number) => number | null) | null {
  const agent = AGENT_BY_KEY[agentKey]
  if (!agent || !TEAM_VALUE_SPECIALTIES.includes(agent.specialty) || !discs.length) return null
  const mates = carryAndOther(state, agentKey)
  if (!mates) return null
  const sc = scenarioFor(state, agentKey, mates.carryKey, mates.otherKey)
  if (!(sc.vNone > 0)) return null
  const mindscape = state.progressByAgent[agentKey]?.mindscape ?? 0
  const teamSet = teamFourSetFromDiscs(discs)
  const enemy = benchEnemy(state)
  const soloState: AppState = { ...stateFor({ ...state, mode: 'solo', manualBuffs: [], enemy }, agentKey), wengineKey: null }
  const soloPrep0 = prepareZzz({ ...buildInput(soloState, teamContext(soloState)), discs: [] })
  const full0 = fullVector(soloPrep0, discs)
  const discDelta = Float64Array.from(full0, (v, i) => v - soloPrep0.config.constants[i])
  const kitOpts = { disabled: state.kitDisabled, condValues: state.condValues, enemyStunned: enemy.stunned, team: null }
  const offRawRows = aftershockRowsOf(agentKey, () => `off-${rowId++}`)
  const offEnergy =
    offRawRows.length > 0 && state.energyLimit
      ? energyModel({ agentKey, rows: offRawRows, seconds: ENERGY_ROTATION_DEFAULT, team: [], wengineKey: null, refine: 1 })
      : null
  const offStunBase =
    offRawRows.length > 0 && state.stunModel
      ? {
          seconds: ENERGY_ROTATION_DEFAULT,
          bar: state.stunBar,
          window: state.stunWindow,
          team: 0,
          perImpact: dazePerImpact(agentKey, offRawRows),
          perImpactBasic: dazeBasicPerImpact(agentKey, offRawRows),
        }
      : null
  const fin = new Float64Array(FINAL_COUNT)
  const rupture = agent.specialty === 'rupture'

  return (wengineKey: string | null, refine: number) => {
    const prog = accountProgress(mindscape, refine)
    const we = wengineKey ? (WENGINE_BY_KEY[wengineKey] ?? null) : null
    const { base, constants } = agentBase(agent, we, prog)
    const kit = resolveKit(agentKey, wengineKey, prog, kitOpts)
    const full = Float64Array.from(constants, (c, i) => c + (kit.buffs[STAT_KEYS[i]] ?? 0) + discDelta[i])
    const conversions = kit.conversions.length ? kit.conversions : undefined
    computeFinals(full, base, rupture, fin, compileConversions(conversions))
    const playerStats: TeammateStats = {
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
    const playerSide = sc.withStats(playerStats, teamSet, wengineKey, refine)
    if (!offRawRows.length) return playerSide.v
    const comboRows = applyRowLines(offRawRows, kit.rowLines)
    const weEnergy = state.energyLimit ? energyModel({ agentKey, rows: comboRows, seconds: ENERGY_ROTATION_DEFAULT, team: [], wengineKey, refine }) : offEnergy
    const limitedRows = weEnergy
      ? comboRows.map((r) =>
          r.damageType === 'exSpecial' && !r.noEnergy && (r.kind === 'standard' || r.kind === 'sheer')
            ? { ...r, energy: { need: weEnergy.need, extra: weEnergy.extra, seconds: weEnergy.seconds } }
            : r,
        )
      : comboRows
    const finalOffRows = offStunBase ? limitedRows.map((r) => ({ ...r, stun: offStunBase })) : limitedRows
    const extraOff = kit.lines.filter((l) => l.on && l.extraRow).map((l, i) => ({ ...l.extraRow!, id: `extra-${i}` }))
    const resolvedOff = resolveRows([...finalOffRows, ...extraOff], agent, !!enemy.anomalyRotation)
    const offPlayer = makeFullEvaluator({ active: [], constants: [], base, rupture, rows: resolvedOff, critMode: state.critMode, enemy, constraints: [], conversions })(full)
    return playerSide.v + offPlayer
  }
}
