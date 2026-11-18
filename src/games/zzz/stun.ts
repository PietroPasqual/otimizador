import { aftershockRowsOf } from './aftershock'
import { AGENT_BY_KEY, AGENTS } from './data'
import energyJson from './data/energy.json'
import { EXTRA } from './energy'
import { ROTATION_SECONDS, rotationFor } from './rotation'
import type { ComboRow, Specialty } from './types'

/**
 * Atordoamento: cada golpe soma Daze à barra do inimigo (Daze = multiplicador de Daze do golpe × Impacto do agente).
 * Com a barra cheia o inimigo fica atordoado por um tempo (recebe o multiplicador de atordoamento) e depois a barra
 * recomeça. No regime estável, a fração do tempo atordoado = janela ÷ (tempo para encher + janela). Os multiplicadores
 * de Daze por golpe vêm do ZSim (data/energy.json, 38 dos 62 agentes); agente sem dados usa a média da especialidade.
 * A barra e a janela são do cenário (padrão: chefe de 5.543 de barra e 12 s de atordoamento, valores comuns dos chefes
 * nos dados do ZSim). Só os golpes de ataque, esquiva, EX e assistência somam Daze aqui; a Cadeia e a Ultimate acontecem
 * dentro da janela.
 */

/** Chefe de Shiyu Defense / Deadly Assault, definido pelo dono do projeto para a referência do endgame da 3.3. */
export const STUN_BAR_DEFAULT = 11031
export const STUN_WINDOW_DEFAULT = 12

/** Chefes de referência (barra de Daze e duração do atordoamento) dos dados do ZSim; o padrão é o chefe mais comum. */
export const STUN_PRESETS: { label: string; bar: number; window: number }[] = [
  { label: 'Chefe de Shiyu/Deadly Assault (11.031 · 12 s)', bar: 11031, window: 12 },
  { label: 'Chefe comum (5.543 · 12 s)', bar: 5543, window: 12 },
  { label: 'Elite (3.502 · 10 s)', bar: 3502, window: 10 },
  { label: 'Chefe de janela curta (5.253 · 7 s)', bar: 5253, window: 7 },
  { label: 'Chefe alto (7.189 · 12 s)', bar: 7189, window: 12 },
]

interface DazeProfile {
  dazeBasic: number
  dazeEx: number
  dazeDodge: number
  dazeAssist: number
}
const PROFILES = (energyJson as unknown as { agents: Record<string, Partial<DazeProfile>> }).agents

/** Média da especialidade, para os agentes que o ZSim não cobre. */
function specialtyAverage(spec: Specialty | undefined): DazeProfile | null {
  const keys = AGENTS.filter((a) => a.specialty === spec).map((a) => a.key)
  const known = keys.map((k) => PROFILES[k]).filter((p): p is DazeProfile => !!p && 'dazeBasic' in p)
  if (!known.length) return null
  const avg = (f: keyof DazeProfile) => known.reduce((a, p) => a + (p[f] ?? 0), 0) / known.length
  return { dazeBasic: avg('dazeBasic'), dazeEx: avg('dazeEx'), dazeDodge: avg('dazeDodge'), dazeAssist: avg('dazeAssist') }
}

/** Daze do agente: do ZSim, dos dados do dono do projeto (campo a campo) ou, no que faltar, a média da especialidade. */
export function dazeProfile(agentKey: string): DazeProfile | null {
  const own = PROFILES[agentKey]
  const avg = specialtyAverage(AGENT_BY_KEY[agentKey]?.specialty)
  if (own && 'dazeBasic' in own) {
    // zero nos dados do ZSim = valor ausente (Anton, Ju Fufu, Nicole, Astra Yao): média da especialidade, campo a campo
    const g = (k: keyof DazeProfile) => (own[k] && (own[k] as number) > 0 ? (own[k] as number) : (avg?.[k] ?? 0))
    return { dazeBasic: g('dazeBasic'), dazeEx: g('dazeEx'), dazeDodge: g('dazeDodge'), dazeAssist: g('dazeAssist') }
  }
  const x = EXTRA[agentKey]
  if (!x) return avg
  const f = (k: keyof DazeProfile) => x[k] ?? avg?.[k] ?? 0
  return { dazeBasic: f('dazeBasic'), dazeEx: f('dazeEx'), dazeDodge: f('dazeDodge'), dazeAssist: f('dazeAssist') }
}

/** Golpes da categoria que somam o Daze do perfil do agente (os extras, com Daze próprio, entram à parte). */
const countOf = (rows: ComboRow[], type: ComboRow['damageType']) => rows.filter((r) => r.damageType === type && (r.kind === 'standard' || r.kind === 'sheer') && r.daze === undefined).reduce((a, r) => a + r.count, 0)

/** Daze por ponto de Impacto numa rotação de `seconds`, a partir das linhas do combo (que cobrem 30 s; Cadeia e Ultimate não somam). */
export function dazePerImpact(agentKey: string, rows: ComboRow[], seconds = ROTATION_SECONDS): number {
  const p = dazeProfile(agentKey)
  if (!p) return 0
  const own = rows.filter((r) => r.daze !== undefined && (r.kind === 'standard' || r.kind === 'sheer')).reduce((a, r) => a + r.count * (r.daze ?? 0), 0)
  return ((countOf(rows, 'basic') * p.dazeBasic + countOf(rows, 'exSpecial') * p.dazeEx + countOf(rows, 'dodgeCounter') * p.dazeDodge + countOf(rows, 'assist') * p.dazeAssist + own) * seconds) / ROTATION_SECONDS
}

/** Parcela de `dazePerImpact` vinda de Ataques Básicos, Investidas e Contra-esquivas (os golpes bonificados por Shockstar Disco 4p). */
export function dazeBasicPerImpact(agentKey: string, rows: ComboRow[], seconds = ROTATION_SECONDS): number {
  const p = dazeProfile(agentKey)
  if (!p) return 0
  const ownBasic = rows
    .filter((r) => r.daze !== undefined && (r.kind === 'standard' || r.kind === 'sheer') && (r.damageType === 'basic' || r.damageType === 'dash' || r.damageType === 'dodgeCounter'))
    .reduce((a, r) => a + r.count * (r.daze ?? 0), 0)
  return ((countOf(rows, 'basic') * p.dazeBasic + countOf(rows, 'dodgeCounter') * p.dazeDodge + ownBasic) * seconds) / ROTATION_SECONDS
}

export interface StunModel {
  seconds: number
  bar: number
  window: number
  /** Daze por rotação dos colegas do time (já com o Impacto deles). */
  team: number
  /** Daze por ponto de Impacto do agente na rotação. */
  perImpact: number
  /** Parcela de `perImpact` bonificada por Shockstar Disco 4p (Básico e Contra-esquiva). */
  perImpactBasic?: number
}

/** Fração do tempo em que o inimigo fica atordoado com esse Impacto (0 a 1). */
export function stunUptime(
  m: Pick<StunModel, 'seconds' | 'bar' | 'window' | 'team' | 'perImpact' | 'perImpactBasic'>,
  impact: number,
  dazeBasicBonus = 0,
  dazeIncBonus = 0,
): number {
  const ownPerImpact = m.perImpact * Math.max(0, 1 + dazeIncBonus) + (m.perImpactBasic ?? 0) * dazeBasicBonus
  const rate = (m.team + ownPerImpact * Math.max(0, impact)) / m.seconds
  if (!(rate > 0) || !(m.bar > 0)) return 0
  const fill = m.bar / rate
  return m.window / (fill + m.window)
}

export interface StunReport {
  impact: number
  own: number
  team: number
  /** Segundos para encher a barra. */
  fill: number
  uptime: number
  /** Atordoamentos por rotação. */
  windows: number
}

export function stunReport(m: StunModel, impact: number, dazeBasicBonus = 0, dazeIncBonus = 0): StunReport {
  const own = (m.perImpact * Math.max(0, 1 + dazeIncBonus) + (m.perImpactBasic ?? 0) * dazeBasicBonus) * impact
  const rate = (m.team + own) / m.seconds
  const fill = rate > 0 ? m.bar / rate : Infinity
  return { impact, own, team: m.team, fill, uptime: stunUptime(m, impact, dazeBasicBonus, dazeIncBonus), windows: Number.isFinite(fill) ? m.seconds / (fill + m.window) : 0 }
}

/** Fatia do Daze por Impacto da rotação padrão de 30 s do agente que vem de uma categoria de golpe (0 a 1). */
export function dazeShare(agentKey: string, zoType: string): number {
  const p = dazeProfile(agentKey)
  if (!p) return 0
  const rot = rotationFor(agentKey)
  const asRows = aftershockRowsOf(agentKey, () => '')
  const dBasic = rot.basic * p.dazeBasic
  const dEx = rot.ex * p.dazeEx
  const dDodge = rot.dodge * p.dazeDodge
  const dAssist = rot.assist * p.dazeAssist
  const dAs = asRows.reduce((a, r) => a + r.count * (r.daze ?? 0), 0)
  const total = dBasic + dEx + dDodge + dAssist + dAs
  if (!(total > 0)) return 0
  const asOf = (...types: ComboRow['damageType'][]) => asRows.filter((r) => types.includes(r.damageType)).reduce((a, r) => a + r.count * (r.daze ?? 0), 0)
  switch (zoType) {
    case 'aftershock':
      return dAs / total
    case 'basic':
    case 'dash':
      return (dBasic + asOf('basic', 'dash')) / total
    case 'dodgeCounter':
      return (dDodge + asOf('dodgeCounter')) / total
    case 'exSpecial':
    case 'special':
      return (dEx + asOf('exSpecial', 'special')) / total
    case 'quickAssist':
    case 'defensiveAssist':
    case 'evasiveAssist':
    case 'assistFollowUp':
    case 'assistSkill':
      return (dAssist + asOf('assist')) / total
    case 'chain':
    case 'ult':
      return asOf(zoType) / total
    default:
      return 0
  }
}
