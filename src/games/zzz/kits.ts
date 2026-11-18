import type { StatKey } from './layout'
import type { AgentData } from './types'

export interface TeammateStats {
  atkInitial: number
  atk: number
  hpInitial: number
  hp: number
  def: number
  crit_: number
  crit_dmg_: number
  pen_: number
  anomProf: number
  anomMas: number
  impact: number
  enerRegenInitial?: number
  enerRegen?: number
  dazeInc_?: number
}

export interface KitCtx {
  tm: TeammateStats
  self: AgentData
  main: AgentData
  team: AgentData[]
}

export interface KitBuff {
  id: string
  label: string
  stat: StatKey
  kind: 'toggle' | 'stacks'
  max: number
  default: number
  value: (ctx: KitCtx) => number
  requires?: { label: string; test: (ctx: KitCtx) => boolean }
}

const others = (ctx: KitCtx) => ctx.team.filter((a) => a.key !== ctx.self.key)
const count = (ctx: KitCtx, pred: (a: AgentData) => boolean) => ctx.team.filter(pred).length

export const SUPPORT_KITS: Record<string, KitBuff[]> = {
  AstraYao: [
    {
      id: 'AstraYao.atk',
      label: 'Idyllic Cadenza: ATK +35% do ATK inicial dela (máx. 1200)',
      stat: 'c_atk',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ tm }) => Math.min(1200, tm.atkInitial * 0.35),
    },
    { id: 'AstraYao.dmg', label: 'Idyllic Cadenza: Dano +20%', stat: 'dmg_', kind: 'toggle', max: 1, default: 1, value: () => 0.2 },
    { id: 'AstraYao.cd', label: 'Idyllic Cadenza: Dano Crít. +25%', stat: 'c_crit_dmg_', kind: 'toggle', max: 1, default: 1, value: () => 0.25 },
  ],
  Nicole: [
    { id: 'Nicole.defRed', label: 'Núcleo: DEF do inimigo −40%', stat: 'defRed_', kind: 'toggle', max: 1, default: 1, value: () => 0.4 },
    {
      id: 'Nicole.ether',
      label: 'Habilidade adicional: Dano Etéreo +25%',
      stat: 'dmg_ether',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: () => 0.25,
      requires: {
        label: 'outro membro Etéreo ou Cunning Hares',
        test: (ctx) => others(ctx).some((a) => a.attribute === 'ether' || a.faction === 'CunningHares'),
      },
    },
  ],
  Lucia: [
    { id: 'Lucia.hp', label: 'Núcleo (Ether Veil): HP +5%', stat: 'c_hp_', kind: 'toggle', max: 1, default: 1, value: () => 0.05 },
    { id: 'Lucia.dmg', label: 'Núcleo: Dano +20%', stat: 'dmg_', kind: 'toggle', max: 1, default: 1, value: () => 0.2 },
    {
      id: 'Lucia.cd',
      label: 'Habilidade adicional: Dano Crít. +30%',
      stat: 'c_crit_dmg_',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: () => 0.3,
      requires: { label: 'um agente Ruptura ou Atordoamento no time', test: (ctx) => count(ctx, (a) => a.specialty === 'rupture' || a.specialty === 'stun') >= 1 },
    },
    {
      id: 'Lucia.sheer',
      label: 'EX: Sheer Force +3,7% do HP inicial dela + 12 (máx. 900)',
      stat: 'c_sheerForce',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ tm }) => Math.min(900, 12 + tm.hpInitial * 0.037),
    },
  ],
  Yuzuha: [
    {
      id: 'Yuzuha.atk',
      label: 'Núcleo: ATK +40% do ATK inicial dela (máx. 1200)',
      stat: 'c_atk',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ tm }) => Math.min(1200, tm.atkInitial * 0.4),
    },
    { id: 'Yuzuha.dmg', label: 'Núcleo: Dano +15%', stat: 'dmg_', kind: 'toggle', max: 1, default: 1, value: () => 0.15 },
    {
      id: 'Yuzuha.anomaly',
      label: 'Habilidade adicional: Anomalia e Desordem +0,2% por Maestria acima de 100 (máx. 20%)',
      stat: 'buff_anomaly_',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ tm }) => Math.min(0.2, Math.max(0, tm.anomMas - 100) * 0.002),
      requires: { label: 'outro agente Anomalia ou Spook Shack', test: (ctx) => count(ctx, (a) => a.specialty === 'anomaly' || a.faction === 'SpookShack') >= 2 },
    },
    {
      id: 'Yuzuha.disorder',
      label: 'Habilidade adicional (Desordem)',
      stat: 'buff_disorder_',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ tm }) => Math.min(0.2, Math.max(0, tm.anomMas - 100) * 0.002),
      requires: { label: 'outro agente Anomalia ou Spook Shack', test: (ctx) => count(ctx, (a) => a.specialty === 'anomaly' || a.faction === 'SpookShack') >= 2 },
    },
  ],
  Rina: [
    {
      id: 'Rina.pen',
      label: 'Núcleo: PEN Ratio +25% da PEN Ratio dela + 12% (máx. 30%)',
      stat: 'c_pen_',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ tm }) => Math.min(0.3, tm.pen_ * 0.25 + 0.12),
    },
    {
      id: 'Rina.electric',
      label: 'Habilidade adicional: Dano Elétrico +10% (inimigo em Choque)',
      stat: 'dmg_electric',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: () => 0.1,
      requires: { label: 'outro membro Elétrico ou Victoria Housekeeping', test: (ctx) => others(ctx).some((a) => a.attribute === 'electric' || a.faction === 'VictoriaHousekeepingCo') },
    },
  ],
  Soukaku: [
    {
      id: 'Soukaku.atk',
      label: 'Núcleo (Vortex consumido): ATK +40% do ATK inicial dela (máx. 1000)',
      stat: 'c_atk',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ tm }) => Math.min(1000, tm.atkInitial * 0.4),
    },
    {
      id: 'Soukaku.ice',
      label: 'Habilidade adicional: Dano de Gelo +20%',
      stat: 'dmg_ice',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: () => 0.2,
      requires: { label: 'outro membro de Gelo ou Section 6', test: (ctx) => others(ctx).some((a) => a.attribute === 'ice' || a.faction === 'HollowSpecialOoperationsSection6') },
    },
  ],
  Caesar: [
    { id: 'Caesar.atk', label: 'Núcleo (Radiant Aegis): ATK +1000', stat: 'c_atk', kind: 'toggle', max: 1, default: 1, value: () => 1000 },
    {
      id: 'Caesar.vuln',
      label: 'Habilidade adicional: inimigo recebe Dano +25%',
      stat: 'dmgInc_',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: () => 0.25,
      requires: { label: 'outro agente Defesa ou Sons of Calydon', test: (ctx) => others(ctx).some((a) => a.specialty === 'defense' || a.faction === 'SonsOfCalydon') },
    },
  ],
  Lycaon: [
    {
      id: 'Lycaon.iceRes',
      label: 'Núcleo: RES de Gelo do inimigo −25%',
      stat: 'resRed_',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: ({ main }) => (main.attribute === 'ice' ? 0.25 : 0),
    },
    {
      id: 'Lycaon.stun',
      label: 'Habilidade adicional: multiplicador de atordoamento +35%',
      stat: 'stunBonus_',
      kind: 'toggle',
      max: 1,
      default: 1,
      value: () => 0.35,
    },
  ],
  Qingyi: [
    {
      id: 'Qingyi.stun',
      label: 'Núcleo: multiplicador de atordoamento +4% por stack de Subjugação',
      stat: 'stunBonus_',
      kind: 'stacks',
      max: 20,
      default: 20,
      value: () => 0.04,
    },
  ],
  Trigger: [
    { id: 'Trigger.stun', label: 'Núcleo: multiplicador de atordoamento +35%', stat: 'stunBonus_', kind: 'toggle', max: 1, default: 1, value: () => 0.35 },
  ],
}

export function kitFor(agentKey: string | null): KitBuff[] {
  return agentKey ? SUPPORT_KITS[agentKey] ?? [] : []
}
