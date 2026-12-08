import type { InitialStats } from './calc'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from './data'
import { recommendedFor, secondarySets } from './kit'
import raw from './data/prydwenBuilds.json'
import { BENCH_USEFUL_ROLLS, BUILD_GRADES, type BuildScore, type Grade, gradeOf, setsOf } from './score'
import type { Disc, DiscMainKey, Specialty } from './types'

/**
 * Nota composta da build. A HoYoverse não tem nota oficial; os sites usam Crit Value, contagem de rolls úteis e, só no
 * Fribbels (HSR), o dano contra um benchmark. Aqui os eixos são:
 *  - Dano: dano do combo no cenário de referência contra o benchmark e a build perfeita (score.ts).
 *  - Discos: nota média das peças, cada uma pelo dano dos substats contra uma peça de benchmark realista (100%).
 *  - Metas de stat: "Best Endgame Stats (Level 60)" da aba Build do Prydwen.
 *  - Recomendada: sets, mains dos discos 4/5/6 e W-Engine da aba Build do Prydwen.
 * Dados de https://www.prydwen.gg/zenless/characters/<agente>, lidos em 12/11/2026 (scripts/extract-prydwen-builds.py).
 */

export type TargetStat = 'atk' | 'hp' | 'def' | 'impact' | 'enerRegen' | 'anomProf' | 'anomMas' | 'crit_' | 'crit_dmg_' | 'pen_'

export interface PrydwenTarget {
  stat: TargetStat
  min: number
  max: number | null
  optional: boolean
  /** Passar da meta atrapalha (ex.: Taxa Crít. que estouraria o teto). */
  cap: boolean
  text: string
}

interface PrydwenBuild {
  label: string | null
  mains: Partial<Record<'4' | '5' | '6', DiscMainKey[][]>>
  subs: string[][]
}

interface PrydwenEntry {
  slug: string
  engines: { name: string; key: string | null; refine: number; perf: number }[]
  sets: { name: string; key: string | null; pcs: number; perf: number }[]
  twoPc: { name: string; key: string }[]
  builds: PrydwenBuild[]
  targets: PrydwenTarget[]
  alternatives?: TargetStat[][]
}

const DATA = (raw as unknown as { agents: Record<string, PrydwenEntry> }).agents
export const prydwenEntry = (agentKey: string): PrydwenEntry | null => DATA[agentKey] ?? null

// ------------------------------------------------------------------------------------------------ metas de stat

export interface TargetItem {
  target: PrydwenTarget
  current: number
  /** 0 a 1: quanto da meta (mínimo) a build alcança. */
  progress: number
  met: boolean
  /** Meta com teto ("não passe de") que a build passou além da tolerância. */
  over: boolean
  weight: number
  /** Meta de uma alternativa ("escolha 1"): só a melhor alternativa conta. */
  alt: number | null
}

export interface TargetsReport {
  /** 0 a 1. */
  value: number
  items: TargetItem[]
}

/** Armorer escala com DEF; Ruptura e suportes de HP (meta ≥ 18.000, como Robin/Zhao/Lucia) escalam com HP — esses stats recebem peso 1. */
const itemWeight = (t: PrydwenTarget, specialty?: Specialty) => {
  if (t.optional) return 0.5
  if (t.stat === 'def') return specialty === 'armorer' ? 1 : 0.5
  if (t.stat === 'hp') return specialty === 'rupture' || t.min >= 18000 ? 1 : 0.5
  return 1
}

/** Sobra tolerada acima de um teto (fração da meta): bônus do combate e arredondamento não são erro de build. */
export const CAP_TOLERANCE = 0.1
/** Acima da tolerância, cada 1% de sobra (da meta) tira só 0,75% da nota: passar do teto desperdiça roll, mas não zera a meta. */
const CAP_SLOPE = 0.75

function progressOf(t: PrydwenTarget, v: number): number {
  if (t.min <= 0) return 1
  if (t.cap && v > t.min * (1 + CAP_TOLERANCE)) return Math.max(0, 1 - ((v - t.min) / t.min - CAP_TOLERANCE) * CAP_SLOPE)
  return Math.max(0, Math.min(1, v / t.min))
}

/**
 * Metas funcionais de Regen. de Energia (o Prydwen não as pontua), do guia 3.3: Roxy precisa de 2,88 (3,12 para o Impacto máximo dela) e
 * Velina de 2,88. Somam às metas do Prydwen. A do Impacto da Lighter fica de fora: o guia 3.3 diz 270 e o Prydwen 170 a 195, e o Prydwen
 * já está nas metas (divergência a confirmar).
 */
const FUNCTIONAL_TARGETS: Record<string, PrydwenTarget[]> = {
  Roxy: [{ stat: 'enerRegen', min: 2.88, max: 3.12, optional: false, cap: false, text: 'Regen. de Energia: 2,88 (3,12 no máximo; guia 3.3)' }],
  Velina: [{ stat: 'enerRegen', min: 2.88, max: null, optional: false, cap: false, text: 'Regen. de Energia: 2,88 (guia 3.3)' }],
}

export function scoreTargets(agentKey: string, stats: InitialStats): TargetsReport | null {
  const e = prydwenEntry(agentKey)
  const targets = [...(e?.targets ?? []), ...(FUNCTIONAL_TARGETS[agentKey] ?? [])]
  if (targets.length === 0) return null
  const specialty = AGENT_BY_KEY[agentKey]?.specialty
  const alts = e?.alternatives ?? []
  const altOf = (s: TargetStat) => alts.findIndex((g) => g.includes(s))
  const items: TargetItem[] = targets.map((t) => {
    // Armorer (Sunbringer, Claret): o núcleo converte 35% do Dano Crít. inicial em Taxa Crít. inicial (a meta 128%+ já conta essa conversão)
    const current = specialty === 'armorer' && t.stat === 'crit_' ? stats.crit_ + 0.35 * stats.crit_dmg_ : stats[t.stat]
    const progress = progressOf(t, current)
    return { target: t, current, progress, met: progress >= 0.999, over: t.cap && current > t.min * (1 + CAP_TOLERANCE), weight: itemWeight(t, specialty), alt: altOf(t.stat) >= 0 ? altOf(t.stat) : null }
  })
  const mean = (xs: TargetItem[]) => {
    const w = xs.reduce((a, x) => a + x.weight, 0)
    return w > 0 ? { value: xs.reduce((a, x) => a + x.weight * x.progress, 0) / w, weight: w } : null
  }
  const base = mean(items.filter((x) => x.alt === null))
  const groups = alts.map((_, i) => mean(items.filter((x) => x.alt === i))).filter((g): g is { value: number; weight: number } => !!g)
  const best = groups.length ? groups.reduce((a, b) => (b.value > a.value ? b : a)) : null
  const parts = [base, best].filter((p): p is { value: number; weight: number } => !!p)
  const w = parts.reduce((a, p) => a + p.weight, 0)
  return { value: w > 0 ? parts.reduce((a, p) => a + p.weight * p.value, 0) / w : 0, items }
}

// ------------------------------------------------------------------------------------------------ build recomendada

const TIER_SCORE = [1, 0.85, 0.7, 0.55]
const NOT_LISTED_MAIN = 0.25

export interface MainCheck {
  slot: '4' | '5' | '6'
  main: DiscMainKey | null
  /** Posição na ordem do Prydwen (0 = a melhor); null = não listada ou sem disco. */
  tier: number | null
  score: number
}

export interface RecommendedReport {
  value: number
  sets: { score: number; four: string | null; listed: boolean }
  mains: MainCheck[]
  engine: { score: number; listed: boolean; perf: number | null; best: string | null } | null
}

function mainTier(build: PrydwenBuild, slot: '4' | '5' | '6', main: DiscMainKey | null): number | null {
  if (!main) return null
  const idx = (build.mains[slot] ?? []).findIndex((tier) => tier.includes(main))
  return idx >= 0 ? idx : null
}

const mainScore = (tier: number | null, hasList: boolean) => (!hasList ? 1 : tier === null ? NOT_LISTED_MAIN : TIER_SCORE[Math.min(tier, TIER_SCORE.length - 1)])

/** Main fora da lista do Prydwen que o dano da build inteira confirma como a melhor (ou equivalente): vale como 3ª posição, não como erro. */
const MEASURED_MAIN = TIER_SCORE[2]
/** W-Engine fora da lista com o mesmo stat secundário do melhor da lista (a passiva pode variar): vale mais que um motor qualquer. */
const SAME_SECOND_STAT_ENGINE = 0.7

export type MainVerdicts = Partial<Record<'4' | '5' | '6', 'best' | 'equivalent' | 'better'>>

export function scoreRecommended(agentKey: string, discs: Disc[], wengineKey: string | null, verdicts: MainVerdicts = {}): RecommendedReport | null {
  const e = prydwenEntry(agentKey)
  if (!e) return null
  // sets: o 4p listado vale a performance relativa dele; 4p só na lista de 2p vale 0,9; fora da lista, 0,4
  const own = setsOf(discs)
  // páginas do Prydwen sem lista de 4p (39 agentes) ou de 2p usam a lista curada antiga como "listada", sem nota de performance
  const old = recommendedFor(agentKey)
  const listedFour = new Map(e.sets.filter((s) => s.key).map((s) => [s.key!, s.perf]))
  if (listedFour.size === 0) for (const k of old?.four ?? []) listedFour.set(k, 100)
  const twoKeys = new Set(e.twoPc.length ? e.twoPc.map((t) => t.key) : (old?.two ?? []))
  // sets que só o Zenlesslab lista (nem na lista de 4p nem na de 2p do Prydwen): segunda fonte, valem como o 4p da lista de 2p
  const { four: zlFour, two: zlTwo } = secondarySets(agentKey)
  const inAny = (k: string) => listedFour.has(k) || twoKeys.has(k) || zlFour.has(k) || zlTwo.has(k)
  let setScore: number
  let listed: boolean
  if (own.four) {
    const four = listedFour.has(own.four) ? Math.min(1, (listedFour.get(own.four) ?? 100) / 100) : twoKeys.has(own.four) || zlFour.has(own.four) || zlTwo.has(own.four) ? 0.9 : 0.4
    const rest = own.two.length ? own.two.filter(inAny).length / own.two.length : 1
    setScore = own.two.length ? 0.8 * four + 0.2 * (0.6 + 0.4 * rest) : four
    listed = inAny(own.four)
  } else if (own.two.length) {
    const ok = own.two.filter(inAny).length / own.two.length
    setScore = 0.4 + 0.4 * ok
    listed = ok > 0
  } else {
    setScore = 0
    listed = false
  }
  // mains: a melhor das builds do Prydwen para o conjunto de discos
  const slotMain = (slot: '4' | '5' | '6') => discs.find((d) => d.slotKey === slot)?.mainStatKey ?? null
  const evalBuild = (b: PrydwenBuild): MainCheck[] =>
    (['4', '5', '6'] as const).map((slot) => {
      const main = slotMain(slot)
      let tier = mainTier(b, slot, main)
      // fora da lista do Prydwen mas na lista antiga curada (ex.: ATK% no disco 6 da Jane): vale como 2ª posição
      if (tier === null && main && (old?.mains[slot] ?? []).includes(main)) tier = 1
      let score = main ? mainScore(tier, (b.mains[slot] ?? []).length > 0) : 0
      // a main que o dano da build inteira confirma não é erro só por faltar na lista (o Prydwen dá uma ordem, não a única opção)
      if (main && tier === null && (verdicts[slot] === 'best' || verdicts[slot] === 'equivalent')) score = Math.max(score, MEASURED_MAIN)
      return { slot, main, tier, score }
    })
  const options = e.builds.length ? e.builds.map(evalBuild) : [evalBuild({ label: null, mains: {}, subs: [] })]
  const mains = options.reduce((a, b) => (b.reduce((s, x) => s + x.score, 0) > a.reduce((s, x) => s + x.score, 0) ? b : a))
  const mainsValue = mains.reduce((s, x) => s + x.score, 0) / 3
  // W-Engine: performance relativa da lista (a melhor entrada daquele W-Engine) sobre a melhor da lista
  let engine: RecommendedReport['engine'] = null
  if (e.engines.length) {
    const top = Math.max(...e.engines.map((x) => x.perf))
    const mine = wengineKey ? e.engines.filter((x) => x.key === wengineKey) : []
    const perf = mine.length ? Math.max(...mine.map((x) => x.perf)) : null
    const bestEntry = e.engines.reduce((a, b) => (b.perf > a.perf ? b : a))
    const bestKey = bestEntry.key ?? ''
    const sameSecond = !!wengineKey && !!WENGINE_BY_KEY[wengineKey] && !!WENGINE_BY_KEY[bestKey] && WENGINE_BY_KEY[wengineKey].secondStat === WENGINE_BY_KEY[bestKey].secondStat
    engine = {
      score: perf !== null ? Math.min(1, perf / top) : wengineKey ? (sameSecond ? SAME_SECOND_STAT_ENGINE : 0.5) : 0,
      listed: perf !== null,
      perf,
      best: WENGINE_BY_KEY[bestEntry.key ?? '']?.name ?? bestEntry.name,
    }
  }
  const parts: [number, number][] = [
    [setScore, 0.4],
    [mainsValue, 0.4],
    ...(engine ? ([[engine.score, 0.2]] as [number, number][]) : []),
  ]
  const w = parts.reduce((a, p) => a + p[1], 0)
  return { value: parts.reduce((a, p) => a + p[0] * p[1], 0) / w, sets: { score: setScore, four: own.four, listed }, mains, engine }
}

// ------------------------------------------------------------------------------------------------ nota composta

export type AxisKey = 'damage' | 'team' | 'discs' | 'targets' | 'recommended'

export interface CompositeAxis {
  key: AxisKey
  label: string
  /** Na escala da nota da build: 1 = build forte e realista (100%), até 2 só no eixo de dano. */
  value: number
  weight: number
  grade: Grade
  detail: string
}

export interface Composite {
  overall: number
  grade: Grade
  axes: CompositeAxis[]
  targets: TargetsReport | null
  recommended: RecommendedReport | null
}

/** Pesos dos eixos; um eixo sem dados (agente fora do Prydwen, sem discos) sai e os outros são renormalizados. */
export const AXIS_WEIGHTS: Record<AxisKey, number> = { damage: 0.45, team: 0.45, discs: 0.1, targets: 0.25, recommended: 0.2 }

/**
 * Nota por função: para suporte, atordoador e defesa o dano próprio não é a função, então o eixo de dano (45%) dá lugar ao "Valor no
 * time" (`team`): o quanto a sua build entrega do ganho que a build de benchmark dá ao atacante do time.
 */
export interface TeamAxis {
  value: number
  detail: string
}

export function compositeScore(score: BuildScore | null, targets: TargetsReport | null, recommended: RecommendedReport | null, team: TeamAxis | null = null): Composite | null {
  if (!score) return null
  const axes: CompositeAxis[] = []
  const add = (key: AxisKey, label: string, value: number, detail: string) => axes.push({ key, label, value, weight: AXIS_WEIGHTS[key], grade: gradeOf(value, BUILD_GRADES, score.verified), detail })
  if (team) add('team', 'Valor no time', team.value, team.detail)
  else add('damage', 'Dano', score.normalized, `${Math.round(score.ofBenchmark * 100)}% do benchmark, ${Math.round(score.ofPerfect * 100)}% da perfeita`)
  if (score.discs.length) {
    // média da nota das peças na escala da meta realista (100% = peça de benchmark), como a nota da build
    const v = Math.min(1.5, score.discs.reduce((a, d) => a + d.normalized, 0) / score.discs.length)
    add('discs', 'Discos', v, `${score.usefulRolls.toFixed(1)} rolls úteis (meta ≈ ${BENCH_USEFUL_ROLLS}), valor crítico ${(score.critValue * 100).toFixed(1)}`)
  }
  if (targets) {
    const met = targets.items.filter((t) => t.met).length
    const over = targets.items.filter((t) => t.over).length
    add('targets', 'Metas de stat (Prydwen)', targets.value, `${met} de ${targets.items.length} metas atingidas${over ? `, ${over} acima do teto (desperdício de rolls)` : ''}`)
  }
  if (recommended) add('recommended', 'Build recomendada (Prydwen)', recommended.value, 'sets, mains dos discos 4/5/6 e W-Engine')
  const w = axes.reduce((a, x) => a + x.weight, 0)
  const overall = axes.reduce((a, x) => a + x.weight * x.value, 0) / w
  return { overall, grade: gradeOf(overall, BUILD_GRADES, score.verified), axes, targets, recommended }
}

