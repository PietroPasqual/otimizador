import setNames from './data/discSetNames.json'
import type { StatKey } from './layout'
import type { Attribute, Specialty } from './types'

export interface SetEffect {
  stat?: StatKey
  value?: number
  special?: 'bbs' | 'thorned' | 'kots' | 'bloodwing'
  scope: 'self' | 'team'
  control: string | null
  gateSpecialty?: Specialty
  gateAttribute?: Attribute
  sameAttribute?: boolean
  enemyStunned?: boolean
  atMaxStacks?: boolean
}

export interface SetControl {
  id: string
  label: string
  kind: 'toggle' | 'stacks'
  max: number
  default: number
}

export interface DiscSetDef {
  key: string
  name: string
  two: Partial<Record<StatKey, number>>
  four: SetEffect[]
  controls: SetControl[]
  fourSummary: string
}

const toggle = (id: string, label: string, def = 1): SetControl => ({ id, label, kind: 'toggle', max: 1, default: def })
const stacks = (id: string, label: string, max: number, def = max): SetControl => ({ id, label, kind: 'stacks', max, default: def })

type Raw = Omit<DiscSetDef, 'name'>

const RAW: Raw[] = [
  {
    key: 'AstralVoice',
    two: { atk_: 0.1 },
    four: [{ stat: 'dmg_', value: 0.08, scope: 'team', control: 'AstralVoice.astral' }],
    controls: [stacks('AstralVoice.astral', 'Stacks de Astral (Dano +8% cada, time)', 3)],
    fourSummary: 'Time: Dano +8% por stack de Astral (máx. 3).',
  },
  {
    key: 'BloodwingNocturne',
    two: { enerRegen_: 0.2 },
    four: [
      { stat: 'c_crit_dmg_', value: 0.3, scope: 'self', control: null },
      { stat: 'dazeInc_', value: 0.05, scope: 'self', control: null },
      { special: 'bloodwing', scope: 'team', control: 'BloodwingNocturne.exChain', gateSpecialty: 'stun' },
    ],
    controls: [toggle('BloodwingNocturne.exChain', 'Após EX/Cadeia (time: Dano Afiado +8% se usuário Atordoamento com Taxa Crít. ≥ 50%)')],
    fourSummary: 'Dano Crít. +30% e Daze +5%; time: Dano Afiado +8% após EX/Cadeia se usuário Atordoamento com Taxa Crít. ≥ 50%.',
  },
  {
    key: 'BranchBladeSong',
    two: { crit_dmg_: 0.16 },
    four: [
      { special: 'bbs', scope: 'self', control: null },
      { stat: 'c_crit_', value: 0.12, scope: 'self', control: 'BranchBladeSong.apply' },
    ],
    controls: [toggle('BranchBladeSong.apply', 'Aplicou Congelamento / disparou Estilhaço (Taxa Crít. +12%)')],
    fourSummary: 'Dano Crít. +30% com Maestria de Anomalia ≥ 115; Taxa Crít. +12% ao congelar/estilhaçar.',
  },
  {
    key: 'BunnyInWonderland',
    two: { hp_: 0.1 },
    four: [{ stat: 'dmg_', value: 0.06, scope: 'team', control: 'BunnyInWonderland.stacks', gateSpecialty: 'defense' }],
    controls: [stacks('BunnyInWonderland.stacks', 'Stacks (Dano +6% cada, time; usuário Defesa)', 3)],
    fourSummary: 'Time: Dano +6% por stack (máx. 3) se o usuário for Defesa.',
  },
  {
    key: 'ChaosJazz',
    two: { anomProf: 30 },
    four: [
      { stat: 'dmg_fire', value: 0.15, scope: 'self', control: null },
      { stat: 'dmg_electric', value: 0.15, scope: 'self', control: null },
      { stat: 'dmg_special', value: 0.2, scope: 'self', control: 'ChaosJazz.offField' },
      { stat: 'dmg_assist', value: 0.2, scope: 'self', control: 'ChaosJazz.offField' },
    ],
    controls: [toggle('ChaosJazz.offField', 'Fora de campo (Especial e Assistência +20%)', 0)],
    fourSummary: 'Dano de Fogo e Elétrico +15%; Especial e Assistência +20% fora de campo.',
  },
  {
    key: 'ChaoticMetal',
    two: { dmg_ether: 0.1 },
    four: [
      { stat: 'c_crit_dmg_', value: 0.2, scope: 'self', control: null },
      { stat: 'c_crit_dmg_', value: 0.055, scope: 'self', control: 'ChaoticMetal.corruption' },
    ],
    controls: [stacks('ChaoticMetal.corruption', 'Corrupções disparadas (Dano Crít. +5,5% cada)', 6)],
    fourSummary: 'Dano Crít. +20%; +5,5% por Corrupção disparada (máx. 6).',
  },
  {
    key: 'DawnsBloom',
    two: { dmg_basic: 0.15 },
    four: [
      { stat: 'dmg_basic', value: 0.2, scope: 'self', control: null },
      { stat: 'dmg_basic', value: 0.2, scope: 'self', control: 'DawnsBloom.exUlt', gateSpecialty: 'attack' },
    ],
    controls: [toggle('DawnsBloom.exUlt', 'Após EX/Ultimate (Básico +20% extra, usuário Ataque)')],
    fourSummary: 'Básico +20%; +20% extra após EX/Ultimate se o usuário for Ataque.',
  },
  {
    key: 'FangedMetal',
    two: { dmg_physical: 0.1 },
    four: [{ stat: 'dmg_', value: 0.35, scope: 'self', control: 'FangedMetal.assault' }],
    controls: [toggle('FangedMetal.assault', 'Aplicou Assalto (Dano +35%)')],
    fourSummary: 'Dano +35% ao aplicar Assalto.',
  },
  {
    key: 'FeatheredFate',
    two: { anomProf: 30 },
    four: [
      { stat: 'c_anomProf', value: 50, scope: 'self', control: 'FeatheredFate.active' },
      { stat: 'buff_anomaly_', value: 0.15, scope: 'self', control: 'FeatheredFate.active', gateAttribute: 'lumiflux' },
    ],
    controls: [toggle('FeatheredFate.active', 'Efeito ativo (Prof. Anomalia +50)')],
    fourSummary: 'Prof. Anomalia +50; Anomalia +15% para usuários Lumiflux.',
  },
  {
    key: 'FreedomBlues',
    two: { anomProf: 30 },
    four: [{ stat: 'anomBuildupResRed_', value: 0.2, scope: 'team', control: 'FreedomBlues.ex', sameAttribute: true }],
    controls: [toggle('FreedomBlues.ex', 'Acertou EX Special (time: −20% RES a acúmulo do atributo do usuário)')],
    fourSummary: 'Ao acertar um EX Special, reduz em 20% a resistência a acúmulo de anomalia do inimigo ao atributo do usuário por 8 s (efeitos de mesmo nome não acumulam).',
  },
  {
    key: 'HormonePunk',
    two: { atk_: 0.1 },
    four: [{ stat: 'c_atk_', value: 0.25, scope: 'self', control: 'HormonePunk.enter' }],
    controls: [toggle('HormonePunk.enter', 'Ao entrar em campo/combate (ATK +25%)')],
    fourSummary: 'ATK +25% ao entrar em campo.',
  },
  {
    key: 'InfernoMetal',
    two: { dmg_fire: 0.1 },
    four: [{ stat: 'c_crit_', value: 0.28, scope: 'self', control: 'InfernoMetal.burning' }],
    controls: [toggle('InfernoMetal.burning', 'Inimigo em Queimadura (Taxa Crít. +28%)')],
    fourSummary: 'Taxa Crít. +28% contra inimigos em Queimadura.',
  },
  {
    key: 'KingOfTheSummit',
    two: { dazeInc_: 0.06 },
    four: [{ special: 'kots', scope: 'team', control: 'KingOfTheSummit.exChain', gateSpecialty: 'stun' }],
    controls: [toggle('KingOfTheSummit.exChain', 'Após EX/Cadeia (time: Dano Crít. +15%, +15% se Taxa Crít. ≥ 50%)')],
    fourSummary: 'Time: Dano Crít. +15% (+15% se a Taxa Crít. do usuário ≥ 50%) — usuário Atordoamento.',
  },
  {
    key: 'MonumentOfTheStar',
    two: { def_: 0.16 },
    four: [
      { stat: 'c_crit_', value: 0.12, scope: 'self', control: null },
      { stat: 'defIgn_', value: 0.2, scope: 'self', control: null, gateAttribute: 'fire', gateSpecialty: 'armorer' },
    ],
    controls: [],
    fourSummary: 'Taxa Crít. +12%; Dano Afiado de Fogo ignora 20% da DEF inimiga.',
  },
  {
    key: 'MoonlightLullaby',
    two: { enerRegen_: 0.2 },
    four: [{ stat: 'dmg_', value: 0.18, scope: 'team', control: 'MoonlightLullaby.exUlt', gateSpecialty: 'support' }],
    controls: [toggle('MoonlightLullaby.exUlt', 'Após EX/Ultimate (time: Dano +18%, usuário Suporte)')],
    fourSummary: 'Time: Dano +18% após EX/Ultimate se o usuário for Suporte.',
  },
  {
    key: 'NotesFromTheChained',
    two: { dmg_ice: 0.1 },
    four: [
      { stat: 'c_anomProf', value: 48, scope: 'self', control: 'NotesFromTheChained.abloom' },
      { stat: 'buff_anomaly_', value: 0.16, scope: 'self', control: 'NotesFromTheChained.freeze' },
      { stat: 'buff_disorder_', value: 0.16, scope: 'self', control: 'NotesFromTheChained.freeze' },
    ],
    controls: [
      toggle('NotesFromTheChained.abloom', 'Disparou Abloom (Prof. Anomalia +48)', 0),
      toggle('NotesFromTheChained.freeze', 'Disparou Congelamento (Anomalia/Desordem +16%)'),
    ],
    fourSummary: 'Prof. Anomalia +48 com Abloom; Anomalia e Desordem +16% com Congelamento.',
  },
  {
    key: 'PhaethonsMelody',
    two: { anomMas_: 0.08 },
    four: [
      { stat: 'c_anomProf', value: 45, scope: 'self', control: 'PhaethonsMelody.squadEx' },
      { stat: 'dmg_ether', value: 0.25, scope: 'self', control: 'PhaethonsMelody.otherEx' },
    ],
    controls: [
      toggle('PhaethonsMelody.squadEx', 'Membro do time usou EX (Prof. Anomalia +45)'),
      toggle('PhaethonsMelody.otherEx', 'Outro membro usou EX (Dano Etéreo +25%)'),
    ],
    fourSummary: 'Prof. Anomalia +45 quando o time usa EX; Dano Etéreo +25% se foi outro membro.',
  },
  {
    key: 'PolarMetal',
    two: { dmg_ice: 0.1 },
    four: [
      { stat: 'dmg_basic', value: 0.2, scope: 'self', control: null },
      { stat: 'dmg_dash', value: 0.2, scope: 'self', control: null },
      { stat: 'dmg_basic', value: 0.2, scope: 'self', control: 'PolarMetal.freeze' },
      { stat: 'dmg_dash', value: 0.2, scope: 'self', control: 'PolarMetal.freeze' },
    ],
    controls: [toggle('PolarMetal.freeze', 'Congelamento/Estilhaço (dobra o bônus)')],
    fourSummary: 'Básico e Investida +20% (dobra com Congelamento/Estilhaço).',
  },
  {
    key: 'ProtoPunk',
    two: {},
    four: [{ stat: 'dmg_', value: 0.15, scope: 'team', control: 'ProtoPunk.assist' }],
    controls: [toggle('ProtoPunk.assist', 'Assistência defensiva/evasiva (Dano +15%, time)')],
    fourSummary: 'Time: Dano +15% por 10 s depois que qualquer membro aciona uma Assistência defensiva ou evasiva (efeitos de mesmo nome não acumulam).',
  },
  {
    key: 'PufferElectro',
    two: { pen_: 0.08 },
    four: [
      { stat: 'dmg_ult', value: 0.2, scope: 'self', control: null },
      { stat: 'c_atk_', value: 0.15, scope: 'self', control: 'PufferElectro.ult' },
    ],
    controls: [toggle('PufferElectro.ult', 'Ao lançar Ultimate (ATK +15%)')],
    fourSummary: 'Ultimate +20%; ATK +15% ao lançar a Ultimate.',
  },
  {
    key: 'ShadowHarmony',
    two: { dmg_dash: 0.15, dmg_aftershock: 0.15 },
    four: [
      { stat: 'c_atk_', value: 0.04, scope: 'self', control: 'ShadowHarmony.stacks' },
      { stat: 'c_crit_', value: 0.04, scope: 'self', control: 'ShadowHarmony.stacks' },
    ],
    controls: [stacks('ShadowHarmony.stacks', 'Stacks (ATK +4% e Taxa Crít. +4% cada)', 3)],
    fourSummary: 'ATK +4% e Taxa Crít. +4% por stack (máx. 3).',
  },
  {
    key: 'ShiningAria',
    two: { dmg_ether: 0.1 },
    four: [
      { stat: 'c_anomProf', value: 36, scope: 'self', control: 'ShiningAria.hit' },
      { stat: 'dmg_', value: 0.25, scope: 'self', control: null, enemyStunned: true },
    ],
    controls: [toggle('ShiningAria.hit', 'Acertou inimigo (Prof. Anomalia +36)')],
    fourSummary: 'Prof. Anomalia +36; Dano +25% contra inimigo atordoado.',
  },
  {
    key: 'ShockstarDisco',
    two: { impact_: 0.06 },
    four: [{ stat: 'dazeBasic_', value: 0.2, scope: 'self', control: null }],
    controls: [],
    fourSummary: 'Ataques Básicos, Investidas e Contra-esquivas causam +20% de Daze.',
  },
  {
    key: 'SoulRock',
    two: { def_: 0.16 },
    four: [],
    controls: [],
    fourSummary: 'Reduz o dano recebido (não afeta o dano calculado).',
  },
  {
    key: 'SwingJazz',
    two: { enerRegen_: 0.2 },
    four: [{ stat: 'dmg_', value: 0.15, scope: 'team', control: 'SwingJazz.chainUlt' }],
    controls: [toggle('SwingJazz.chainUlt', 'Após Cadeia/Ultimate (time: Dano +15%)')],
    fourSummary: 'Time: Dano +15% após Cadeia ou Ultimate.',
  },
  {
    key: 'TheSkyAblaze',
    two: { dmg_ether: 0.1 },
    four: [
      { stat: 'c_crit_dmg_', value: 0.3, scope: 'self', control: null, gateAttribute: 'ether' },
      { stat: 'c_atk_', value: 0.1, scope: 'self', control: 'TheSkyAblaze.exUlt' },
    ],
    controls: [toggle('TheSkyAblaze.exUlt', 'Após EX/Ultimate (ATK +10%)')],
    fourSummary: 'Dano Crít. +30% para usuários Etéreos; ATK +10% após EX/Ultimate.',
  },
  {
    key: 'ThornedRose',
    two: { def_: 0.16 },
    four: [
      { stat: 'dmg_', value: 0.15, scope: 'self', control: null },
      { special: 'thorned', scope: 'self', control: null },
    ],
    controls: [],
    fourSummary: 'Dano +15%; Taxa Crít. +8%/+16% com DEF inicial ≥ 1000/1800.',
  },
  {
    key: 'ThunderMetal',
    two: { dmg_electric: 0.1 },
    four: [{ stat: 'c_atk_', value: 0.28, scope: 'self', control: 'ThunderMetal.shocked' }],
    controls: [toggle('ThunderMetal.shocked', 'Inimigo em Choque (ATK +28%)')],
    fourSummary: 'ATK +28% contra inimigos em Choque.',
  },
  {
    key: 'WhiteWaterBallad',
    two: { dmg_physical: 0.1 },
    four: [
      { stat: 'c_crit_', value: 0.1, scope: 'self', control: 'WhiteWaterBallad.veil' },
      { stat: 'c_crit_', value: 0.1, scope: 'self', control: 'WhiteWaterBallad.extend', gateSpecialty: 'attack' },
      { stat: 'c_atk_', value: 0.1, scope: 'self', control: 'WhiteWaterBallad.extend', gateSpecialty: 'attack' },
    ],
    controls: [
      toggle('WhiteWaterBallad.veil', 'Dentro do Ether Veil (Taxa Crít. +10%)'),
      toggle('WhiteWaterBallad.extend', 'Ativou/estendeu o Veil (Taxa Crít. e ATK +10%, usuário Ataque)'),
    ],
    fourSummary: 'Taxa Crít. +10% no Ether Veil; +10% Taxa Crít. e ATK ao ativar/estender (usuário Ataque).',
  },
  {
    key: 'WoodpeckerElectro',
    two: { crit_: 0.08 },
    four: [{ stat: 'c_atk_', value: 0.09, scope: 'self', control: 'WoodpeckerElectro.stacks' }],
    controls: [stacks('WoodpeckerElectro.stacks', 'Stacks (ATK +9% cada)', 3)],
    fourSummary: 'ATK +9% por stack ao critar com Básico, Contra-esquiva ou EX (máx. 3).',
  },
  {
    key: 'WutheringSalon',
    two: { dmg_wind: 0.1 },
    four: [
      { stat: 'c_anomProf', value: 25, scope: 'self', control: 'WutheringSalon.ex' },
      { stat: 'dmg_', value: 0.18, scope: 'self', control: 'WutheringSalon.windswept', gateAttribute: 'wind' },
    ],
    controls: [
      stacks('WutheringSalon.ex', 'EX usados (Prof. Anomalia +25 cada)', 2),
      toggle('WutheringSalon.windswept', 'Windswept disparado (Dano +18%, usuário Vento)'),
    ],
    fourSummary: 'Prof. Anomalia +25 por EX (máx. 2); Dano +18% com Windswept (usuário Vento).',
  },
  {
    key: 'YunkuiTales',
    two: { hp_: 0.1 },
    four: [
      { stat: 'c_crit_', value: 0.04, scope: 'self', control: 'YunkuiTales.stacks' },
      { stat: 'sheer_dmg_', value: 0.1, scope: 'team', control: 'YunkuiTales.stacks', atMaxStacks: true },
    ],
    controls: [stacks('YunkuiTales.stacks', 'Stacks (Taxa Crít. +4% cada; time: Sheer +10% com 3)', 3)],
    fourSummary: 'Taxa Crít. +4% por stack (máx. 3); com 3 stacks, time: Dano Sheer +10%.',
  },
]

const names = setNames as Record<string, string>

export const DISC_SETS: DiscSetDef[] = RAW.map((r) => ({ ...r, name: names[r.key] ?? r.key })).sort((a, b) =>
  a.name.localeCompare(b.name),
)

export const SET_INDEX: Record<string, number> = Object.fromEntries(DISC_SETS.map((s, i) => [s.key, i]))
export const SET_BY_KEY: Record<string, DiscSetDef> = Object.fromEntries(DISC_SETS.map((s) => [s.key, s]))

export const ALL_SET_CONTROLS: SetControl[] = DISC_SETS.flatMap((s) => s.controls)

export function defaultSetControls(): Record<string, number> {
  return Object.fromEntries(ALL_SET_CONTROLS.map((c) => [c.id, c.default]))
}

export interface EffectContext {
  specialty: Specialty
  attribute: Attribute
  enemyStunned: boolean
  controls: Record<string, number>
}

export function effectMultiplier(e: SetEffect, set: DiscSetDef, ctx: EffectContext): number {
  if (e.gateSpecialty && e.gateSpecialty !== ctx.specialty) return 0
  if (e.gateAttribute && e.gateAttribute !== ctx.attribute) return 0
  if (e.enemyStunned && !ctx.enemyStunned) return 0
  if (!e.control) return 1
  const control = set.controls.find((c) => c.id === e.control)
  const v = ctx.controls[e.control] ?? control?.default ?? 0
  if (e.atMaxStacks) return control && v >= control.max ? 1 : 0
  return control?.kind === 'stacks' ? v : v ? 1 : 0
}
