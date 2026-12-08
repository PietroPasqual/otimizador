import type { Conversion } from '../calc'
import { AGENT_BY_KEY, ANOMALY_MULTIPLIER, ANOMALY_NAMES, WENGINE_BY_KEY } from '../data'
import { STAT_LABELS, type StatKey } from '../layout'
import type { AgentProgress } from '../level'
import { scaleHitsToRotation } from '../rotation'
import { dazeShare } from '../stun'
import type { AgentData, ComboRow } from '../types'
import { ABLOOM_ROWS, AGENT_PRESETS } from './agents'
import type { Expr } from './expr'
import {
  convTargetFor,
  evalExpr,
  type ExprEnv,
  ExprUnsupported,
  ATTRS,
  GENERATED_AGENTS,
  GENERATED_WENGINES,
  isLin,
  linToConversion,
  mapBuff,
  nominal,
  type RawBuff,
  type RawSheet,
  rowConvTargetFor,
  type RowField,
  type RowMatch,
  rowMatchFor,
} from './generated'
import recommendedJson from '../data/recommended.json'
import type { AgentPreset, KitCtx, Recommended } from './types'

export { ABLOOM_ROWS, AGENT_PRESETS } from './agents'
export { GENERATED_AGENTS, GENERATED_WENGINES, hasGeneratedKit, KITS_META } from './generated'
export type { AgentPreset, Confidence, Recommended } from './types'

export interface KitLine {
  /** `${dono}|${ficha}|${buff}`: liga/desliga e identifica a linha. */
  key: string
  source: 'Kit' | 'W-Engine'
  label: string
  stat?: StatKey
  value?: number
  conversion?: Conversion
  row?: { field: RowField; match: RowMatch & { skill?: string; skillLabel?: string }; value: number }
  /** Buff que não muda o dano por golpe (atordoamento, acúmulo de anomalia, energia...). */
  ignored?: string
  /** Efeito sobre o acúmulo de anomalia (Taxa de Acúmulo do agente ou Resistência do inimigo ao acúmulo); fora do dano por golpe, usado no painel de anomalia. */
  buildup?: { kind: 'rate' | 'res'; value: number; attr: string | null }
  /** Golpe extra que entra no combo de quem é avaliado (preset). */
  extraRow?: Omit<ComboRow, 'id'>
  on: boolean
}

export interface KitCond {
  key: string
  source: 'Kit' | 'W-Engine'
  name: string
  label: string
  type: 'bool' | 'num' | 'list'
  min: number
  max: number
  options: string[]
  value: number | string
}

export interface KitOptions {
  disabled: Record<string, boolean>
  condValues: Record<string, number | string>
  enemyStunned: boolean
  /** Time inteiro (com o próprio agente); null = solo, e as condições de time das passivas contam como cumpridas. */
  team: AgentData[] | null
}

export interface ResolvedKit {
  preset: AgentPreset | null
  ctx: KitCtx
  /** O kit vem das fichas do Zenless Optimizer (true) ou de um preset escrito à mão (false). */
  generated: boolean
  lines: KitLine[]
  conds: KitCond[]
  buffs: Partial<Record<StatKey, number>>
  conversions: Conversion[]
  rowLines: KitLine[]
  wengineOffSpec: boolean
  wengineUnmodeled: boolean
}

export interface RecommendedBuild extends Recommended {
  /** 4p da referência quando difere da lista (ver REFERENCE_FOUR). */
  referenceFour?: string[]
  sources: { label: string; url: string }[]
}

import prydwenJson from '../data/prydwenBuilds.json'
import guiaJson from '../data/guiaV33.json'

const RECOMMENDED = recommendedJson as unknown as Record<string, RecommendedBuild>

interface PrydwenRecEntry {
  sets: { key: string | null; pcs: number }[]
  twoPc: { key: string }[]
  builds: { mains: Partial<Record<'4' | '5' | '6', string[][]>>; subs: string[][] }[]
}
const PRYDWEN = (prydwenJson as unknown as { agents: Record<string, PrydwenRecEntry> }).agents

const uniq = <T,>(xs: T[]) => [...new Set(xs)]

/** Guia da versão 3.3 (data/guiaV33.json, scripts/build-guia-v33.py): 1º e 2º sets, mains dos espaços 4/5/6 e times de todos os agentes. */
interface GuiaEntry {
  four: string[]
  two: string[]
  mains: Record<'4' | '5' | '6', string[]>
  teams: string[][]
}
const GUIA = (guiaJson as unknown as { agents: Record<string, GuiaEntry> }).agents
export const guiaFor = (agentKey: string): GuiaEntry | null => GUIA[agentKey] ?? null

/** Sets que o guia 3.3 lista, para a nota de sets. */
export function secondarySets(agentKey: string): { four: Set<string>; two: Set<string> } {
  const g = GUIA[agentKey]
  return { four: new Set(g?.four ?? []), two: new Set(g?.two ?? []) }
}

/** Times do guia 3.3 para o agente (só agentes que existem no projeto). */
export const guideTeams = (agentKey: string) =>
  (GUIA[agentKey]?.teams ?? []).map((t) => ({ label: 'Guia 3.3', bangboo: [] as string[], mates: t.filter((k) => k !== agentKey && AGENT_BY_KEY[k]).slice(0, 2) })).filter((t) => t.mates.length > 0)

/**
 * Build recomendada: a união das listas do Prydwen (aba Build, data/prydwenBuilds.json; todas as posições da lista) e da
 * lista antiga, curada à mão no preset ou em data/recommended.json. Vários agentes têm mais de uma main válida no mesmo
 * slot conforme a build (Jane: ATK% ou Maestria no disco 6), então nenhuma das fontes sozinha é "a" resposta: a nota
 * mede cada alternativa pela build inteira (score.ts) e o Prydwen vem primeiro na ordem.
 */
/**
 * Mains que a referência fixa por escolha de jogo, não por dano: o motor só mede dano, e Impacto (atordoamento) não rende dano.
 * Anby é atordoadora: o disco 6 de referência é Impacto (e não Regen. de Energia ou ATK%).
 */
const PINNED_MAINS: Record<string, Partial<Record<'4' | '5' | '6', string>>> = { Anby: { '6': 'impact_' } }

/**
 * Set de 4 peças da referência (a build de benchmark e a build perfeita), confirmado pelo dono do projeto contra o guia 3.3 e o
 * Prydwen em 14/11/2026. O motor só mede dano e ignora buffs de time, então nos casos abaixo vale o guia, na ordem dada.
 * Ellen e Corin: Puffer Electro só passa na frente com a Dialyn no time (ela gera Ultimates extras); o time de referência da
 * Ellen não tem Dialyn, o da Corin tem.
 */
const REFERENCE_FOUR: Record<string, string[]> = {
  Anby: ['KingOfTheSummit', 'AstralVoice'],
  Lycaon: ['KingOfTheSummit', 'AstralVoice'],
  Qingyi: ['KingOfTheSummit', 'AstralVoice'],
  Roxy: ['KingOfTheSummit', 'AstralVoice'],
  Trigger: ['KingOfTheSummit', 'AstralVoice'],
  Lucy: ['MoonlightLullaby', 'AstralVoice'],
  Nicole: ['MoonlightLullaby', 'AstralVoice'],
  Ben: ['InfernoMetal', 'WoodpeckerElectro'],
  Burnice: ['FreedomBlues', 'ChaosJazz'],
  Caesar: ['AstralVoice', 'ProtoPunk'],
  Seth: ['AstralVoice', 'SwingJazz'],
  Corin: ['PufferElectro', 'HormonePunk'],
  Nekomata: ['WoodpeckerElectro', 'PufferElectro'],
  Ellen: ['WoodpeckerElectro', 'PufferElectro'],
  Evelyn: ['HormonePunk', 'PufferElectro'],
  Hugo: ['HormonePunk', 'PufferElectro'],
  Piper: ['FangedMetal'],
  Sigrid: ['HormonePunk', 'PufferElectro', 'DawnsBloom'],
  Sunbringer: ['MonumentOfTheStar', 'ThornedRose'],
  Robin: ['BunnyInWonderland'],
  Yanagi: ['ChaosJazz', 'FeatheredFate', 'FreedomBlues'],
}

export function recommendedFor(agentKey: string): RecommendedBuild | null {
  const merged = withGuide(agentKey, mergedRecommended(agentKey))
  const rec = merged && REFERENCE_FOUR[agentKey] ? { ...merged, referenceFour: REFERENCE_FOUR[agentKey] } : merged
  const pin = PINNED_MAINS[agentKey]
  if (!rec || !pin) return rec
  const mains = { ...rec.mains }
  for (const slot of ['4', '5', '6'] as const) {
    const m = pin[slot]
    if (m && (rec.mains[slot] as string[]).includes(m)) mains[slot] = [m] as RecommendedBuild['mains']['4']
  }
  return { ...rec, mains }
}

/** O guia 3.3 entra por último, só acrescentando alternativas. */
function withGuide(agentKey: string, base: RecommendedBuild | null): RecommendedBuild | null {
  const g = GUIA[agentKey]
  if (!g) return base
  const mains = { '4': [], '5': [], '6': [] } as unknown as RecommendedBuild['mains']
  for (const slot of ['4', '5', '6'] as const) mains[slot] = uniq([...(base?.mains[slot] ?? []), ...g.mains[slot]]) as RecommendedBuild['mains']['4']
  return {
    four: uniq([...(base?.four ?? []), ...g.four]),
    two: uniq([...(base?.two ?? []), ...g.two]),
    mains,
    subs: base?.subs ?? [],
    note: base?.note,
    sources: [...(base?.sources ?? []), { label: `Guia 3.3: ${agentKey}`, url: 'https://www.prydwen.gg/zenless/characters' }],
  }
}

function mergedRecommended(agentKey: string): RecommendedBuild | null {
  return prydwenRecommended(agentKey)
}

function prydwenRecommended(agentKey: string): RecommendedBuild | null {
  const preset = AGENT_PRESETS[agentKey]
  const old: RecommendedBuild | null = preset?.recommended ? { ...preset.recommended, sources: preset.sources } : (RECOMMENDED[agentKey] ?? null)
  const p = PRYDWEN[agentKey]
  if (!p) return old
  const four = uniq([...p.sets.filter((x) => x.key && x.pcs === 4).map((x) => x.key!), ...(old?.four ?? [])])
  const two = uniq([...p.twoPc.map((x) => x.key), ...(old?.two ?? [])])
  const mains = { '4': [], '5': [], '6': [] } as unknown as RecommendedBuild['mains']
  for (const slot of ['4', '5', '6'] as const) {
    const fromP = p.builds.flatMap((b) => (b.mains[slot] ?? []).flat()) as RecommendedBuild['mains']['4']
    mains[slot] = uniq([...fromP, ...(old?.mains[slot] ?? [])]) as RecommendedBuild['mains']['4']
  }
  return {
    four,
    two,
    mains,
    subs: old?.subs ?? [],
    note: old?.note,
    sources: [{ label: `Prydwen: ${agentKey}`, url: 'https://www.prydwen.gg/zenless/characters' }, ...(old?.sources ?? [])],
  }
}

export const DEFAULT_KIT_OPTIONS: KitOptions = { disabled: {}, condValues: {}, enemyStunned: false, team: null }

export function kitCtx(progress?: AgentProgress | null, team?: AgentData[] | null): KitCtx {
  return {
    core: progress?.core ?? 6,
    mindscape: progress?.mindscape ?? 0,
    phase: progress?.wenginePhase ?? 1,
    ...(team ? { teamCount: (kind, value) => team.filter((a) => a[kind] === value).length } : {}),
  }
}

// ------------------------------------------------------------------------------------------------ textos

const humanize = (s: string) =>
  s
    .replace(/^@/, '')
    .replace(/_+$/, '')
    .replace(/_/g, ' ')
    .replace(/([a-z])([A-Z0-9])/g, '$1 $2')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^./, (c) => c.toUpperCase())

const SPECIAL_CONDS: Record<string, string> = {
  '@stunned': 'Inimigo atordoado',
  '@windswept': 'Inimigo com Windswept',
  '@frostbite': 'Inimigo com Frostbite',
  '@anomTime': 'Segundos desde a anomalia',
}
export const condLabel = (name: string) => SPECIAL_CONDS[name] ?? humanize(name)

function prefixOf(name: string): string {
  const m = /^(m[1-6]|core|ability|passive|potential|team|cond|ult|ex|exSpecial)_/.exec(name)
  if (!m) return ''
  const p = m[1]
  if (/^m[1-6]$/.test(p)) return p.toUpperCase()
  return { core: 'Núcleo', ability: 'Adicional', passive: 'Passiva', potential: 'Potencial', team: 'Time', cond: '', ult: 'Ultimate', ex: 'EX', exSpecial: 'EX' }[p] ?? ''
}

const FIELD_LABEL: Record<RowField, string> = {
  bonus: 'Dano',
  crit: 'Taxa Crít.',
  critDmg: 'Dano Crít.',
  defIgn: 'Ignora DEF',
  resIgn: 'Ignora RES',
  mult: 'Multiplicador',
  sheerDmg: 'Dano Sheer',
}
const MATCH_LABEL: Record<string, string> = {
  basic: 'Básico',
  dash: 'Investida',
  dodgeCounter: 'Contra-esquiva',
  special: 'Especial',
  exSpecial: 'Especial EX',
  chain: 'Cadeia',
  ult: 'Ultimate',
  chainAndUlt: 'Cadeia e Ultimate',
  assist: 'Assistência',
  aftershock: 'Aftershock',
  other: 'Entrada',
  anomaly: 'Anomalia',
  disorder: 'Desordem',
  sheer: 'Sheer',
}

function condsIn(e: Expr, out: Set<string>) {
  if (e === null || typeof e !== 'object') return
  if ('if' in e) out.add(e.if)
  if ('list' in e) out.add(e.list)
  if ('condref' in e) out.add(e.condref)
  if ('numc' in e) out.add(e.numc)
  for (const v of Object.values(e)) {
    if (Array.isArray(v)) v.forEach((x) => condsIn(x as Expr, out))
    else if (v && typeof v === 'object') condsIn(v as Expr, out)
  }
}

function buffLabel(b: RawBuff, mapped: ReturnType<typeof mapBuff>, rowSkillLabel?: string): string {
  const name = b.name ?? ''
  const prefix = prefixOf(name)
  let what: string
  if (mapped.kind === 'stat') what = STAT_LABELS[mapped.key]
  else if (mapped.kind === 'row') {
    const m = mapped.match
    const mKey = m.aftershock ? 'aftershock' : m.chainAndUlt ? 'chainAndUlt' : (m.damageType ?? m.hitKind ?? '')
    what = `${FIELD_LABEL[mapped.field]} ${rowSkillLabel ? `em ${rowSkillLabel}` : `de ${MATCH_LABEL[mKey] ?? '?'}`}`
  } else what = humanize(name.replace(/^(m[1-6]|core|ability|passive|potential|team|cond)_/, '')) || 'Efeito'
  const conds = new Set<string>()
  condsIn(b.value, conds)
  const when = [...conds].filter((c) => !c.startsWith('@')).map(condLabel)
  return `${prefix ? `${prefix}: ` : ''}${what}${when.length ? ` (${when.join(', ')})` : ''}`
}

// ------------------------------------------------------------------------------------------------ avaliação

interface SheetRun {
  kind: 'agent' | 'wengine'
  sheetKey: string
  sheet: RawSheet
  holder: AgentData
  recipient: AgentData
  role: 'self' | 'teammate'
  progress: AgentProgress | null | undefined
  opts: KitOptions
  giverStat?: (s: string) => number
}

function envFor(run: SheetRun): ExprEnv {
  const ctx = kitCtx(run.progress)
  const m = ctx.mindscape
  const team = run.opts.team
  const holder = run.holder
  const wengine = run.kind === 'wengine' ? WENGINE_BY_KEY[run.sheetKey] : null
  return {
    core: ctx.core,
    mindscape: m,
    skill: 12 + (m >= 3 ? 2 : 0) + (m >= 5 ? 2 : 0),
    phase: ctx.phase,
    potential: 0,
    cond: (name) => condValue(run, name),
    attribute: holder.attribute,
    specialty: holder.specialty,
    faction: holder.faction,
    key: holder.key,
    targetSpecialty: run.recipient.specialty,
    specMatch: !wengine || wengine.type === holder.specialty,
    teamCount: (kind, value) => {
      if (!team) return 3
      return team.filter((a) => (kind === 'specialty' ? a.specialty : kind === 'faction' ? a.faction : kind === 'assist' ? assistOf(a.key) : a.attribute) === value).length
    },
    stat: run.giverStat,
    ...(run.role === 'teammate' ? { tstat: (name) => (name === 'initial.atk' && run.recipient.specialty === 'attack' ? 1 : nominal(name)) } : {}),
  }
}

/**
 * Assistência que o agente tem ao ser trocado em campo: 56 agentes têm Defensive Assist e 6 têm Evasive Assist (wiki do ZZZ, conferido
 * pelo dono do projeto em 14/11/2026). Os 6: Astra Yao, Billy, Grace, Pulchra, Rina e Zhu Yuan (Billy e Pulchra continuam ativando o adicional da
 * Caesar pela facção Sons of Calydon).
 */
const EVASIVE_ASSIST = new Set(['AstraYao', 'Billy', 'Grace', 'Pulchra', 'Rina', 'ZhuYuan'])
export const assistOf = (key: string) => (EVASIVE_ASSIST.has(key) ? 'evasive' : 'defensive')

function condKey(run: SheetRun, name: string) {
  return `${run.holder.key}|${run.sheetKey}|${name}`
}

function condMax(run: SheetRun, name: string): number {
  const c = run.sheet.conds[name]
  if (!c || c.type !== 'num') return 1
  try {
    const v = evalExpr(c.max ?? 1, { ...envFor({ ...run, sheet: { ...run.sheet, conds: {} } }), cond: () => 0 })
    return isLin(v) ? 1 : v
  } catch {
    return 1
  }
}

function condValue(run: SheetRun, name: string): number | string {
  if (name === '@stunned') return run.opts.enemyStunned ? 1 : 0
  const stored = run.opts.condValues[condKey(run, name)]
  if (stored !== undefined) return stored
  const c = run.sheet.conds[name]
  if (name === '@anomTime') return 0
  if (!c) return 1
  if (c.type === 'list') return c.options?.[c.options.length - 1] ?? ''
  if (c.type === 'num') return condMax(run, name)
  return 1
}

function evalValue(run: SheetRun, e: Expr, mapped: ReturnType<typeof mapBuff>, buffName?: string): { value?: number; conversion?: Conversion } {
  const env = envFor(run)
  const isEvelynMult = buffName === 'ability_chainSkill_mv_mult'
  try {
    const v = evalExpr(e, env)
    if (!isLin(v)) return { value: isEvelynMult && v > 1 ? v - 1 : v }
    if (run.role === 'self') {
      const target = mapped.kind === 'stat' ? convTargetFor(mapped.key, run.recipient) : mapped.kind === 'row' ? rowConvTargetFor(mapped.field, mapped.match) : null
      const adj = isEvelynMult && v.b === 0 && v.a > 1 ? { ...v, a: v.a - 1, hi: v.hi - 1 } : v
      const conv = target ? linToConversion(adj, target) : null
      if (conv) return { conversion: conv }
    }
    const nv = evalExpr(e, { ...env, stat: nominal })
    const num = isLin(nv) ? 0 : nv
    return { value: isEvelynMult && num > 1 ? num - 1 : num }
  } catch (err) {
    if (!(err instanceof ExprUnsupported)) throw err
    try {
      const nv = evalExpr(e, { ...env, stat: env.stat ?? nominal, tstat: env.tstat ?? nominal })
      const num = isLin(nv) ? 0 : nv
      return { value: isEvelynMult && num > 1 ? num - 1 : num }
    } catch {
      return { value: 0 }
    }
  }
}

const ZO_TO_OUR_DAMAGE_TYPE: Record<string, string> = {
  basic: 'basic',
  dash: 'dash',
  dodgeCounter: 'dodgeCounter',
  special: 'special',
  exSpecial: 'exSpecial',
  chain: 'chain',
  ult: 'ult',
  quickAssist: 'assist',
  defensiveAssist: 'assist',
  evasiveAssist: 'assist',
  assistFollowUp: 'assist',
  assistSkill: 'assist',
  entrySkill: 'other',
}

/** Fatia do acúmulo da rotação padrão do agente que vem de um tipo de golpe (0 a 1). */
function buildupShare(agentKey: string, zoType: string): number {
  const rows = scaleHitsToRotation(agentKey, GENERATED_AGENTS[agentKey]?.combo ?? [])
  const total = rows.reduce((a, r) => a + (r.buildup ?? 0) * r.count, 0)
  if (!(total > 0)) return 0
  const ours = ZO_TO_OUR_DAMAGE_TYPE[zoType] ?? zoType
  return rows.filter((r) => r.damageType === ours).reduce((a, r) => a + (r.buildup ?? 0) * r.count, 0) / total
}

function scaleConversion(c: Conversion, k: number): Conversion {
  return { ...c, a: c.a * k, b: c.b * k, lo: c.lo * k, hi: c.hi * k }
}

function runSheet(run: SheetRun, source: KitLine['source'], lines: KitLine[], conds: KitCond[]) {
  const scopes = run.role === 'self' ? ['ownBuff', 'teamBuff', 'enemyDebuff'] : ['teamBuff', 'notOwnBuff', 'enemyDebuff']
  const used = new Set<string>()
  for (const b of run.sheet.buffs) {
    if (b.perHit || !scopes.includes(b.scope)) continue
    const mapped = mapBuff(b, run.recipient, run.role)
    const key = `${run.holder.key}|${run.sheetKey}|${b.name}`
    const on = !run.opts.disabled[key]
    condsIn(b.value, used)
    if (mapped.kind === 'ignore') {
      const q = b.path[1]
      if (q === 'dazeInc_') {
        const dt = b.dmgType ?? b.skillType ?? null
        const share = dt ? dazeShare(run.recipient.key, dt) : 1
        if (share > 0) {
          const statMapped = { kind: 'stat' as const, key: 'dazeInc_' as const }
          const res = evalValue(run, b.value, statMapped, b.name)
          const dtLabel = dt ? MATCH_LABEL[ZO_TO_OUR_DAMAGE_TYPE[dt] ?? dt] ?? dt : ''
          const baseLabel = buffLabel(b, statMapped)
          const label = dtLabel ? `${baseLabel} (${dtLabel}, ${(share * 100).toFixed(0)}% da rotação)` : baseLabel
          if (res.conversion) {
            const conversion = share === 1 ? res.conversion : scaleConversion(res.conversion, share)
            lines.push({ key, source, label, stat: 'dazeInc_', conversion, on })
            continue
          }
          const value = (res.value ?? 0) * share
          if (value) {
            lines.push({ key, source, label, stat: 'dazeInc_', value, on })
            continue
          }
        }
      }
      if (q === 'anomBuildup_' || q === 'anomBuildupRes_') {
        // acúmulo de anomalia: vira stat (Taxa de acúmulo do agente / resistência do inimigo ao acúmulo) para o cálculo de gatilhos
        const attr = b.path[2] && ATTRS.has(b.path[2]) ? b.path[2] : null
        // efeito de outro atributo não ajuda o acúmulo deste agente
        if (attr && attr !== run.recipient.attribute) continue
        const statKey: StatKey = q === 'anomBuildup_' ? 'anomBuildup_' : 'anomBuildupRes_'
        const share = b.dmgType ? buildupShare(run.recipient.key, b.dmgType) : 1
        if (!(share > 0)) continue
        const res = evalValue(run, b.value, { kind: 'stat', key: statKey }, b.name)
        const kind = q === 'anomBuildup_' ? 'rate' : 'res'
        if (res.conversion) {
          const conversion = share === 1 ? res.conversion : scaleConversion(res.conversion, share)
          const nomRaw = evalExpr(b.value, { ...envFor(run), stat: nominal })
          const nomVal = (isLin(nomRaw) ? 0 : nomRaw) * share
          lines.push({ key, source, label: buffLabel(b, mapped), stat: statKey, conversion, on, buildup: { kind, value: nomVal, attr } })
          continue
        }
        const value = (res.value ?? 0) * share
        if (!value) continue
        lines.push({ key, source, label: buffLabel(b, mapped), stat: statKey, value, on, buildup: { kind, value, attr } })
        continue
      }
      lines.push({ key, source, label: buffLabel(b, mapped), ignored: mapped.reason, on: false })
      continue
    }
    const { value, conversion } = evalValue(run, b.value, mapped, b.name)
    if (!conversion && !value) continue
    const label = buffLabel(b, mapped)
    if (mapped.kind === 'stat') lines.push({ key, source, label, stat: mapped.key, value, conversion, on })
    else if (conversion) lines.push({ key, source, label, conversion, on })
    else if (value) lines.push({ key, source, label, row: { field: mapped.field, match: mapped.match, value }, on })
  }
  if (run.role === 'self' && run.kind === 'agent' && run.sheet.hitBuffs) {
    for (const [skill, buffs] of Object.entries(run.sheet.hitBuffs)) {
      const label = run.sheet.combo?.find((r) => r.skill === skill)?.label ?? humanize(skill)
      buffs.forEach((b, i) => {
        const mapped = mapBuff({ ...b, dmgType: null, skillType: null }, run.recipient)
        condsIn(b.value, used)
        if (mapped.kind !== 'stat') return
        const field = rowFieldForStat(mapped.key)
        if (!field) return
        const { value } = evalValue(run, b.value, { kind: 'row', field, match: {} }, b.name)
        if (!value) return
        const key = `${run.holder.key}|${run.sheetKey}|hit:${skill}:${i}`
        lines.push({
          key,
          source,
          label: `${FIELD_LABEL[field]} em ${label}`,
          row: { field, match: { skill, skillLabel: label }, value },
          on: !run.opts.disabled[key],
        })
      })
    }
  }
  for (const name of used) {
    if (name === '@stunned') continue
    const c = run.sheet.conds[name]
    const type = c?.type === 'num' || c?.type === 'list' ? c.type : 'bool'
    conds.push({
      key: condKey(run, name),
      source,
      name,
      label: condLabel(name),
      type,
      min: 0,
      max: type === 'num' ? condMax(run, name) : 1,
      options: c?.options ?? [],
      value: condValue(run, name),
    })
  }
}

function rowFieldForStat(key: StatKey): RowField | null {
  if (key === 'crit_' || key === 'c_crit_') return 'crit'
  if (key === 'crit_dmg_' || key === 'c_crit_dmg_') return 'critDmg'
  if (key === 'defIgn_') return 'defIgn'
  if (key === 'resIgn_') return 'resIgn'
  if (key === 'sheer_dmg_') return 'sheerDmg'
  if (key === 'dmg_' || key.startsWith('dmg_')) return 'bonus'
  return null
}

function presetLines(preset: AgentPreset, agentKey: string, ctx: KitCtx, disabled: Record<string, boolean>): KitLine[] {
  const fx = preset.effects(ctx)
  const lines: KitLine[] = []
  for (const b of fx.buffs) {
    const key = `${agentKey}|preset|${b.id}`
    lines.push({ key, source: 'Kit', label: b.label, stat: b.stat, value: b.value, on: !disabled[key] })
  }
  for (const c of fx.conversions) {
    const key = `${agentKey}|preset|${c.id}`
    const { id: _id, label, ...conversion } = c
    lines.push({ key, source: 'Kit', label, conversion, on: !disabled[key] })
  }
  for (const e of preset.extraRows?.(ctx, 'self') ?? []) {
    const key = `${agentKey}|preset|${e.id}`
    lines.push({ key, source: 'Kit', label: e.label, extraRow: e.row, on: !disabled[key] })
  }
  return lines
}

function collect(lines: KitLine[]) {
  const buffs: Partial<Record<StatKey, number>> = {}
  const conversions: Conversion[] = []
  const rowLines: KitLine[] = []
  for (const l of lines) {
    if (!l.on || l.ignored) continue
    if (l.conversion) conversions.push(l.conversion)
    else if (l.stat && l.value) buffs[l.stat] = (buffs[l.stat] ?? 0) + l.value
    if (l.row) rowLines.push(l)
  }
  return { buffs, conversions, rowLines }
}

const VIVIAN_ABLOOM_RATIO: Partial<Record<string, number[]>> = {
  ether: [0.0307, 0.0359, 0.0411, 0.0463, 0.0515, 0.0565, 0.0615],
  electric: [0.016, 0.0186, 0.0212, 0.0238, 0.0264, 0.029, 0.032],
  fire: [0.04, 0.0466, 0.0532, 0.0598, 0.0664, 0.073, 0.08],
  physical: [0.0037, 0.0044, 0.0051, 0.0058, 0.0065, 0.007, 0.0075],
  ice: [0.0054, 0.0063, 0.0072, 0.0081, 0.009, 0.0099, 0.0108],
}

/** Kit do agente avaliado: buffs próprios e de time do kit e do W-Engine, mais efeitos por golpe. */
export function resolveKit(
  agentKey: string,
  wengineKey: string | null,
  progress: AgentProgress | null | undefined,
  opts: KitOptions | Record<string, boolean> = DEFAULT_KIT_OPTIONS,
): ResolvedKit {
  const o: KitOptions = 'disabled' in opts && 'condValues' in opts ? (opts as KitOptions) : { ...DEFAULT_KIT_OPTIONS, disabled: opts as Record<string, boolean> }
  const agent = AGENT_BY_KEY[agentKey]
  const preset = AGENT_PRESETS[agentKey] ?? null
  const ctx = kitCtx(progress, o.team)
  const lines: KitLine[] = []
  const conds: KitCond[] = []
  const gen = GENERATED_AGENTS[agentKey]
  const generated = !!gen && !gen.placeholder
  if (agent && generated) runSheet({ kind: 'agent', sheetKey: agentKey, sheet: gen, holder: agent, recipient: agent, role: 'self', progress, opts: o }, 'Kit', lines, conds)
  else if (preset) lines.push(...presetLines(preset, agentKey, ctx, o.disabled))

  const wengine = wengineKey ? WENGINE_BY_KEY[wengineKey] : null
  const wsheet = wengineKey ? GENERATED_WENGINES[wengineKey] : undefined
  const sameSpec = !!(wengine && agent && wengine.type === agent.specialty)
  if (agent && wsheet && sameSpec)
    runSheet({ kind: 'wengine', sheetKey: wengineKey!, sheet: wsheet, holder: agent, recipient: agent, role: 'self', progress, opts: o }, 'W-Engine', lines, conds)

  return {
    preset,
    ctx,
    generated,
    lines,
    conds,
    ...collect(lines),
    wengineOffSpec: !!(wsheet && wsheet.buffs.length && wengine && !sameSpec),
    wengineUnmodeled: !!(wengine && (!wsheet || !wsheet.buffs.length)),
  }
}

/** Buffs que um teammate dá ao agente avaliado (kit + W-Engine), calculados com os stats do teammate. */
export function resolveTeammateKit(
  holder: AgentData,
  wengineKey: string | null,
  progress: AgentProgress | null | undefined,
  recipient: AgentData,
  giverStat: (s: string) => number,
  opts: KitOptions,
): { lines: KitLine[]; conds: KitCond[]; generated: boolean } {
  const lines: KitLine[] = []
  const conds: KitCond[] = []
  const gen = GENERATED_AGENTS[holder.key]
  const generated = !!gen && !gen.placeholder
  if (generated) runSheet({ kind: 'agent', sheetKey: holder.key, sheet: gen, holder, recipient, role: 'teammate', progress, opts, giverStat }, 'Kit', lines, conds)
  if (holder.key === 'Vivian' && recipient.specialty === 'anomaly') {
    const arr = VIVIAN_ABLOOM_RATIO[recipient.attribute]
    const anomBase = ANOMALY_MULTIPLIER[recipient.attribute]
    const abloomCond = opts.condValues['Vivian|Vivian|abloom']
    if (arr && anomBase && abloomCond !== 0 && abloomCond !== '0') {
      const ctx = kitCtx(progress, opts.team)
      const ratio = (arr[Math.max(0, Math.min(arr.length - 1, ctx.core))] ?? arr[arr.length - 1]) / 10
      const mult = anomBase * ratio * (ctx.mindscape >= 2 ? 1.3 : 1) * Math.max(0, giverStat('final.anomProf'))
      if (mult > 0) {
        const key = 'Vivian|Vivian|extra_abloom'
        lines.push({
          key,
          source: 'Kit',
          label: `Núcleo: Abloom Featherbloom (${(ratio * 1000).toFixed(2)}% por 10 de Proficiência da Vivian, 4 por rotação)`,
          extraRow: {
            label: 'Abloom: Featherbloom (Vivian)',
            kind: 'anomaly',
            damageType: 'other',
            attribute: 'agent',
            scaling: 'atk',
            multiplier: mult,
            count: 4,
            abloom: true,
            ...(ctx.mindscape >= 2 ? { resIgn: 0.15 } : {}),
          },
          on: !opts.disabled[key],
        })
      }
    }
  }
  const preset = AGENT_PRESETS[holder.key]
  if (!generated && preset?.team) {
    for (const b of preset.team(kitCtx(progress, opts.team), giverStat)) {
      const key = `${holder.key}|preset|${b.id}`
      lines.push({ key, source: 'Kit', label: b.label, stat: b.stat, value: b.value, on: !opts.disabled[key] })
    }
  }
  if (!generated && preset?.teamRows) {
    for (const e of preset.teamRows(kitCtx(progress, opts.team))) {
      const key = `${holder.key}|preset|${e.id}`
      lines.push({ key, source: 'Kit', label: e.label, row: e.row, on: !opts.disabled[key] })
    }
  }
  if (!generated && preset?.extraRows) {
    for (const e of preset.extraRows(kitCtx(progress, opts.team), { specialty: recipient.specialty })) {
      const key = `${holder.key}|preset|${e.id}`
      lines.push({ key, source: 'Kit', label: e.label, extraRow: e.row, on: !opts.disabled[key] })
    }
  }
  const wengine = wengineKey ? WENGINE_BY_KEY[wengineKey] : null
  const wsheet = wengineKey ? GENERATED_WENGINES[wengineKey] : undefined
  if (wsheet && wengine && wengine.type === holder.specialty)
    runSheet({ kind: 'wengine', sheetKey: wengineKey!, sheet: wsheet, holder, recipient, role: 'teammate', progress, opts, giverStat }, 'W-Engine', lines, conds)
  return { lines, conds, generated: generated || !!preset?.team || !!preset?.teamRows }
}

/** Soma os efeitos por golpe (de kit e de time) nas linhas do combo que combinam com cada um. */
export function applyRowLines<T extends ComboRow>(rows: T[], lines: { row?: KitLine['row']; on: boolean }[], attribute?: string): T[] {
  return rows.map((r) => {
    const out: T = { ...r }
    const direct = r.kind === 'standard' || r.kind === 'sheer'
    for (const l of lines) {
      if (!l.on || !l.row) continue
      const m = l.row.match
      const hit =
        (m.abloom && r.abloom) ||
        (m.skill && r.skill === m.skill) ||
        (!m.skill &&
          ((m.aftershock && direct && (!!r.aftershock || r.damageType === 'aftershock')) ||
            (m.chainAndUlt && direct && (r.damageType === 'chain' || r.damageType === 'ult')) ||
            (m.damageType && direct && r.damageType === m.damageType) ||
            (m.hitKind && r.kind === m.hitKind)))
      if (!hit) continue
      const f = l.row.field
      ;(out as ComboRow)[f] = ((out as ComboRow)[f] ?? 0) + l.row.value
    }
    void attribute
    return out
  })
}

// ------------------------------------------------------------------------------------------------ combo padrão

export function presetRows(agentKey: string, progress?: AgentProgress | null): Omit<ComboRow, 'id'>[] | null {
  const preset = AGENT_PRESETS[agentKey]
  if (preset?.rows) return preset.rows(kitCtx(progress))
  const gen = GENERATED_AGENTS[agentKey]
  const agent = AGENT_BY_KEY[agentKey]
  if (!gen?.combo?.length || !agent) return null
  const rupture = agent.specialty === 'rupture'
  const rows: Omit<ComboRow, 'id'>[] = gen.combo.map((r) => ({
    label: r.label,
    kind: rupture ? 'sheer' : 'standard',
    damageType: r.damageType,
    attribute: 'agent',
    scaling: agent.specialty === 'armorer' ? 'def' : 'atk',
    multiplier: r.multiplier,
    count: r.count,
    skill: r.skill,
  }))
  // Agentes de Anomalia: somam a anomalia do próprio atributo (por tick para Queimadura, Choque e Corrupção).
  const anomMult = ANOMALY_MULTIPLIER[agent.attribute]
  if (agent.specialty === 'anomaly' && anomMult) {
    const ticks = agent.attribute === 'fire' || agent.attribute === 'ether' ? 20 : agent.attribute === 'electric' ? 10 : 1
    // `count` é por gatilho (os gatilhos da rotação saem do acúmulo, em calc.ts); sem a frequência no dano, valem 2 gatilhos
    rows.push({ label: ANOMALY_NAMES[agent.attribute] ?? 'Anomalia', kind: 'anomaly', damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: anomMult, count: ticks, trigger: true, fixedTriggers: 2 })
  }
  rows.push(...(ABLOOM_ROWS[agentKey]?.(kitCtx(progress)) ?? []))
  return rows
}

export { rowMatchFor }
