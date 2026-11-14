import { AGENT_BY_KEY } from './data'
import { ROTATION_SECONDS } from './rotation'
import type { ComboRow } from './types'
import energyJson from './data/energy.json'
import energyExtraJson from './data/energyExtra.json'

/**
 * Energia: o EX Special gasta energia (barra de até 120) e a energia vem de três fontes: o Regen. de Energia (por segundo,
 * sempre que se está em combate), os golpes (cada ataque básico, contra-ataque e assistência devolve uma quantidade fixa,
 * que o Regen. de Energia não multiplica) e efeitos de colegas e de W-Engines. Se a rotação precisa de mais energia do que
 * entra, os EX que faltam não saem, e é aí que o Regen. de Energia vira dano.
 *
 * Custo do EX e energia dos golpes vêm do ZSim (data/energy.json, 38 dos 62 agentes) com as correções de OVERRIDES. Agente sem entrada,
 * ou com EX que não gasta energia nos dados, não tem limite de energia no cálculo.
 */

export const ENERGY_ROTATION_DEFAULT = ROTATION_SECONDS
export const ENERGY_LIMIT = 120

interface EnergyProfile {
  exCost: number
  basic: number
  dodge: number
  assist: number
}
const PROFILES = (energyJson as unknown as { agents: Record<string, EnergyProfile> }).agents

/** Agentes que o ZSim não cobre (data/energyExtra.json, fornecidos pelo dono do projeto): custo de EX e Daze; energia dos golpes quase sempre indisponível. */
export interface ExtraProfile {
  exCost: number
  /** Com o que o EX é pago: só 'energy' entra no limite de energia (Ruptura usa Adrenalina; Armorer, Sharpness). */
  resource: 'energy' | 'adrenaline' | 'sharpness'
  basic?: number
  dodge?: number
  assist?: number
  dazeBasic?: number
  dazeEx?: number
  dazeDodge?: number
  dazeAssist?: number
}
export const EXTRA = (energyExtraJson as unknown as { agents: Record<string, ExtraProfile> }).agents

/**
 * Correções dos dados do ZSim, confirmadas pelo dono do projeto em 14/11/2026 (guia 3.3, Prydwen e wiki): o ZSim não tem custo de EX
 * para Piper (20, o EX gasta energia continuamente e ativa Really Heavy com 20) e Anton (40 para entrar no Burst Mode, que depois
 * drena a cada acerto; o dreno não entra) e tem o Dodge Counter antigo da Anby (7,2 no kit atual).
 * Soldier 11 (80) e Seed (2 por segundo ao Vanguard) conferem com o ZSim.
 */
const OVERRIDES: Record<string, Partial<EnergyProfile>> = {
  Piper: { exCost: 20 },
  Anton: { exCost: 40 },
  Anby: { dodge: 7.2 },
}

/** Energia dos golpes de um agente sem esses dados: média dos agentes da mesma especialidade que o ZSim cobre (ou dos atacantes). */
function hitAverage(agentKey: string): Omit<EnergyProfile, 'exCost'> {
  const spec = AGENT_BY_KEY[agentKey]?.specialty
  const pick = (s: string | undefined) => Object.entries(PROFILES).filter(([k, p]) => p.exCost > 0 && AGENT_BY_KEY[k]?.specialty === s).map(([, p]) => p)
  const known = pick(spec).length ? pick(spec) : pick('attack')
  const avg = (f: keyof EnergyProfile) => known.reduce((a, p) => a + p[f], 0) / Math.max(1, known.length)
  return { basic: avg('basic'), dodge: avg('dodge'), assist: avg('assist') }
}

export const energyProfile = (agentKey: string): EnergyProfile | null => {
  const o = OVERRIDES[agentKey]
  const x = EXTRA[agentKey]
  // sem dados do ZSim: os do dono do projeto; o EX pago com Adrenalina ou Sharpness não usa energia
  const extra: EnergyProfile | null = x && x.resource === 'energy' ? { exCost: x.exCost, ...hitAverage(agentKey), ...(x.basic !== undefined ? { basic: x.basic } : {}) } : null
  const base = PROFILES[agentKey] ?? extra ?? (o ? { exCost: 0, ...hitAverage(agentKey) } : null)
  if (!base) return null
  const p = { ...base, ...o }
  if (!(p.exCost > 0)) return null
  // zero nos dados do ZSim = valor ausente (Anton, Ju Fufu, Nicole): usa a média da especialidade
  const avg = hitAverage(agentKey)
  return { exCost: p.exCost, basic: p.basic > 0 ? p.basic : avg.basic, dodge: p.dodge > 0 ? p.dodge : avg.dodge, assist: p.assist > 0 ? p.assist : avg.assist }
}

/** Energia que a Yuzuha dá a cada colega ao usar a Ultimate (uma vez por rotação). Dos dados do ZSim. */
const YUZUHA_GIFT = 25
/** Elegant Vanity (Astra Yao): energia por refino quando um colega entra por assistência ou cadeia, no máximo uma vez a cada 5 s. */
const ELEGANT_VANITY = [5, 5.5, 6, 6.5, 7]
const ELEGANT_VANITY_COOLDOWN = 5

/** Rótulos curtos das fontes de energia por rotação. */
export interface EnergyPart {
  label: string
  value: number
}

/** O que cabe na linha do combo: o que falta de energia limita os EX Specials (damageType 'exSpecial', golpes de dano direto). */
export interface EnergyModel {
  /** Duração da rotação (s). */
  seconds: number
  /** Energia que os EX do combo gastam na rotação. */
  need: number
  /** Energia da rotação que não depende do Regen. de Energia (golpes, colegas, W-Engine). */
  extra: number
  exCost: number
  exCasts: number
  parts: EnergyPart[]
}

export interface EnergyInputs {
  agentKey: string
  /** Linhas do combo em uso (já na rotação de 30 s do agente): de onde saem os EX que gastam energia e os golpes que a devolvem. */
  rows: ComboRow[]
  seconds: number
  /** Chaves dos colegas do time (sem o próprio agente). */
  team: string[]
  wengineKey: string | null
  refine: number
}

/** Casts da categoria que gastam ou devolvem energia: os sem custo (Aftershock, EX de custo 0) ficam de fora e os casts grátis (`freeCount`) não pagam energia. */
const countOf = (rows: ComboRow[], type: ComboRow['damageType']) =>
  rows.filter((r) => r.damageType === type && (r.kind === 'standard' || r.kind === 'sheer') && !r.noEnergy).reduce((a, r) => a + Math.max(0, r.count - (r.freeCount ?? 0)), 0)

export function energyModel(inp: EnergyInputs): EnergyModel | null {
  const p = energyProfile(inp.agentKey)
  if (!p || inp.seconds <= 0) return null
  // o combo cobre uma rotação de 30 s; em outra duração tudo escala proporcionalmente
  const k = inp.seconds / ROTATION_SECONDS
  const exCasts = countOf(inp.rows, 'exSpecial') * k
  if (exCasts <= 0) return null
  const parts: EnergyPart[] = []
  const add = (label: string, value: number) => value > 0 && parts.push({ label, value })
  add('Ataques básicos', countOf(inp.rows, 'basic') * k * p.basic)
  add('Contra-ataque de esquiva', countOf(inp.rows, 'dodgeCounter') * k * p.dodge)
  add('Assistência', countOf(inp.rows, 'assist') * k * p.assist)
  if (inp.team.includes('Yuzuha') && inp.agentKey !== 'Yuzuha') add('Ultimate da Yuzuha (time)', YUZUHA_GIFT)
  if (inp.wengineKey === 'ElegantVanity') {
    const v = ELEGANT_VANITY[Math.min(4, Math.max(0, Math.round(inp.refine) - 1))]
    const n = Math.floor(inp.seconds / ELEGANT_VANITY_COOLDOWN)
    add(`W-Engine Elegant Vanity (${n} gatilhos de ${v})`, v * n)
  }
  return { seconds: inp.seconds, need: exCasts * p.exCost, extra: parts.reduce((a, x) => a + x.value, 0), exCost: p.exCost, exCasts, parts }
}

/** Fração dos EX do combo que a energia da rotação sustenta com esse Regen. de Energia (0 a 1). */
export const energyFactor = (m: Pick<EnergyModel, 'need' | 'extra' | 'seconds'>, er: number) => Math.max(0, Math.min(1, (m.extra + er * m.seconds) / m.need))

export interface EnergyReport {
  er: number
  passive: number
  income: number
  factor: number
  /** EX que a energia sustenta na rotação. */
  casts: number
  /** Segundos para juntar a energia de um EX só com o Regen. de Energia passivo. */
  secondsPerEx: number
  /** Regen. de Energia que sustenta todos os EX do combo (0 se os golpes já bastam). */
  erForFull: number
  /** Quanto os EX rendem a mais com +0,1 de Regen. de Energia (fração do dano dos EX). */
  per01: number
}

export function energyReport(m: EnergyModel, er: number): EnergyReport {
  const passive = er * m.seconds
  const factor = energyFactor(m, er)
  const per01 = factor >= 1 ? 0 : Math.min(1 - factor, (0.1 * m.seconds) / m.need) / Math.max(factor, 1e-9)
  return {
    er,
    passive,
    income: m.extra + passive,
    factor,
    casts: factor * m.exCasts,
    secondsPerEx: er > 0 ? m.exCost / er : Infinity,
    erForFull: Math.max(0, (m.need - m.extra) / m.seconds),
    per01,
  }
}
