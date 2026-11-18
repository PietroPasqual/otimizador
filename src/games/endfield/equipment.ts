import type { WeaponId } from './meta'

/**
 * Catálogo de armas (72), tipos de arma (5 ícones) e sets T4 de equipamento (16 sets, 3 peças canônicas cada)
 * de Arknights: Endfield. Dados base e ícones conferidos na Endfield Talos Wiki (endfield.wiki.gg) na versão 1.6.
 */

export type GearSlot = 'body' | 'gloves' | 'kit'

export interface GearPieceInfo {
  slot: GearSlot
  name: string
}

export interface GearSetInfo {
  name: string
  slug: string
  level: 60 | 70
  manufacturer: string
  /** Efeito ativado com 3 peças do mesmo set no operador (o 4º espaço fica livre para atributo). */
  effect: string
  pieces: [GearPieceInfo, GearPieceInfo, GearPieceInfo]
}

export interface WeaponInfo {
  name: string
  slug: string
  rarity: 4 | 5 | 6
  type: Exclude<WeaponId, 'funnel'>
  baseAtk: number
  sub: string
  sec: string
  passiveName: string
  /** Resumo fiel da passiva no refino base (R1). */
  passiveR1: string
}

const BASE = import.meta.env?.BASE_URL ?? '/'

export function asciiSlug(name: string): string {
  return name
    .replaceAll('Æ', 'Ae')
    .replaceAll('æ', 'ae')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** O tipo `funnel` (usado por Arcane) compartilha os ícones e as armas da categoria Arts Unit no jogo. */
export function weaponTypeImageOf(weapon: WeaponId): string {
  const key = weapon === 'funnel' ? 'arts-unit' : weapon
  return `${BASE}endfield/weapon-types/${key}.webp`
}

export function weaponImageOf(name: string): string {
  return `${BASE}endfield/weapons/${asciiSlug(name)}.webp`
}

export function gearImageOf(setSlug: string, slot: GearSlot): string {
  return `${BASE}endfield/gear/${setSlug}-${slot}.webp`
}

export const GEAR_SLOT_LABELS: Record<GearSlot, string> = {
  body: 'Corpo',
  gloves: 'Luvas',
  kit: 'Kit',
}

export const GEAR_SETS: GearSetInfo[] = [
  {
    name: 'AIC Fieldwork',
    slug: 'aic-fieldwork',
    level: 60,
    manufacturer: 'Endfield Industries',
    effect: 'Dano causado +20% (todos os tipos), redução de dano +10% e Eficiência de Ganho de Ultimate +10%.',
    pieces: [
      { slot: 'body', name: 'AIC Fieldwork Plate' },
      { slot: 'gloves', name: 'AIC Fieldwork Hands' },
      { slot: 'kit', name: 'AIC Fieldwork Ember' },
    ],
  },
  {
    name: 'Bonekrusha',
    slug: 'bonekrusha',
    level: 70,
    manufacturer: 'Endfield Industries',
    effect: 'ATK +15%. Ao usar habilidade combo, ganha 1 acúmulo de Bonekrushing Smash (até 2), dando +30% de dano à próxima habilidade de batalha.',
    pieces: [
      { slot: 'body', name: 'Bonekrusha Poncho' },
      { slot: 'gloves', name: 'Bonekrusha Wristband' },
      { slot: 'kit', name: 'Bonekrusha Figurine' },
    ],
  },
  {
    name: 'Deep Rampart',
    slug: 'deep-rampart',
    level: 70,
    manufacturer: 'Engineering Division',
    effect: 'Dano Arts +16%. Ao aplicar Nature Burst ou Cryo Burst, ganha +16 de Arts Intensity por 20 s (até 3 acúmulos independentes).',
    pieces: [
      { slot: 'body', name: 'Deep Rampart Armor' },
      { slot: 'gloves', name: 'Deep Rampart Gauntlets' },
      { slot: 'kit', name: 'Deep Rampart Comms' },
    ],
  },
  {
    name: 'Eternal Xiranite',
    slug: 'eternal-xiranite',
    level: 70,
    manufacturer: 'Hongshan Swordmancers',
    effect: 'HP +1.000. Ao aplicar Amp, Protection, Suscetibilidade ou Weaken, o resto do time ganha +16% de dano causado por 15 s.',
    pieces: [
      { slot: 'body', name: 'Eternal Xiranite Armor' },
      { slot: 'gloves', name: 'Eternal Xiranite Gloves' },
      { slot: 'kit', name: 'Eternal Xiranite Auxiliary Arm' },
    ],
  },
  {
    name: 'Frontiers',
    slug: 'frontiers',
    level: 70,
    manufacturer: 'Northmarch Support Hub',
    effect: 'Redução da recarga do combo +15%. Sempre que uma habilidade recupera SP, o time inteiro ganha +16% de dano por 15 s.',
    pieces: [
      { slot: 'body', name: 'Frontiers Armor' },
      { slot: 'gloves', name: 'Frontiers Blight RES Gloves' },
      { slot: 'kit', name: 'Frontiers Comm' },
    ],
  },
  {
    name: 'Grizzled Edge',
    slug: 'grizzled-edge',
    level: 70,
    manufacturer: 'Hongshan Swordmancers',
    effect:
      'ATK +8%. Ao aplicar Crush ou Breach, ganha +6% de Dano Físico × acúmulos de Vulnerável consumidos por 20 s (1,5× se o alvo tiver Suscetibilidade Física, Staggered ou Originium Crystals).',
    pieces: [
      { slot: 'body', name: 'Grizzled Edge Armor' },
      { slot: 'gloves', name: 'Grizzled Edge Gauntlets' },
      { slot: 'kit', name: 'Grizzled Edge Push Knife' },
    ],
  },
  {
    name: 'Hot Work',
    slug: 'hot-work',
    level: 70,
    manufacturer: 'Endfield Industries',
    effect: 'Arts Intensity +30. Aplicar Combustão dá +50% de Dano de Calor por 10 s; aplicar Corrosão dá +50% de Dano de Natureza por 10 s.',
    pieces: [
      { slot: 'body', name: 'Hot Work Exo-Rig' },
      { slot: 'gloves', name: 'Hot Work Gauntlets' },
      { slot: 'kit', name: 'Hot Work Pyrometer' },
    ],
  },
  {
    name: 'LYNX',
    slug: 'lynx',
    level: 70,
    manufacturer: 'Rhodes Island',
    effect: 'Eficiência de Cura +20%. Aliados curados ganham 15% de redução de dano por 10 s (sobe para 30% se a cura passar do HP máximo).',
    pieces: [
      { slot: 'body', name: 'LYNX Heavy Armor' },
      { slot: 'gloves', name: 'LYNX Gauntlets' },
      { slot: 'kit', name: 'LYNX Slab' },
    ],
  },
  {
    name: 'MI Security',
    slug: 'mi-security',
    level: 70,
    manufacturer: 'Mieszko Industries',
    effect: 'Taxa Crítica +5%. A cada acerto crítico, ganha +5% de ATK por 5 s (até 5 acúmulos); no máximo, ganha +5% de Taxa Crítica extra.',
    pieces: [
      { slot: 'body', name: 'MI Security Armor' },
      { slot: 'gloves', name: 'MI Security Gloves' },
      { slot: 'kit', name: 'MI Security Scope' },
    ],
  },
  {
    name: 'Pulser Labs',
    slug: 'pulser-labs',
    level: 70,
    manufacturer: 'Endfield Industries',
    effect: 'Arts Intensity +30. Aplicar Eletrificação dá +50% de Dano Elétrico por 10 s; aplicar Solidificação dá +50% de Dano Crio por 10 s.',
    pieces: [
      { slot: 'body', name: 'Pulser Labs Disruptor Suit' },
      { slot: 'gloves', name: 'Pulser Labs Gloves' },
      { slot: 'kit', name: 'Pulser Labs Armor Slab' },
    ],
  },
  {
    name: 'Qingbo',
    slug: 'qingbo',
    level: 70,
    manufacturer: 'Endfield Industries',
    effect: 'Redução da recarga do combo +15%. Ao usar habilidade combo, ganha +20% de dano de habilidade por 15 s (até 2 acúmulos independentes).',
    pieces: [
      { slot: 'body', name: 'Qingbo Heavy Armor' },
      { slot: 'gloves', name: 'Qingbo Gauntlets' },
      { slot: 'kit', name: 'Qingbo Positioning Kit' },
    ],
  },
  {
    name: 'Swordmancer',
    slug: 'swordmancer',
    level: 70,
    manufacturer: 'Hongshan Swordmancers',
    effect: 'Eficiência de Stagger +20%. Após aplicar Status Físico, desfere um golpe extra de 250% de ATK em Dano Físico e 10 de Stagger (recarga de 15 s).',
    pieces: [
      { slot: 'body', name: 'Swordmancer Heavy Armor' },
      { slot: 'gloves', name: 'Swordmancer TAC Gauntlets' },
      { slot: 'kit', name: 'Swordmancer Flint' },
    ],
  },
  {
    name: 'Tide Surge',
    slug: 'tide-surge',
    level: 70,
    manufacturer: 'Hongshan Swordmancers',
    effect: 'Dano de habilidade +20%. Depois de aplicar 2 ou mais acúmulos de Infusão Arts no inimigo, ganha +35% de Dano Arts por 15 s.',
    pieces: [
      { slot: 'body', name: 'Wave Swell Heavy Armor' },
      { slot: 'gloves', name: 'Tide Surge Gauntlets' },
      { slot: 'kit', name: 'Turbid Cutting Torch' },
    ],
  },
  {
    name: 'Type 50 Yinglung',
    slug: 'type-50-yinglung',
    level: 70,
    manufacturer: 'Hongshan Swordmancers',
    effect: 'ATK +15%. Quando qualquer colega usa habilidade de batalha, o portador acumula Yinglung’s Edge (+20% no próximo combo, até 3 acúmulos).',
    pieces: [
      { slot: 'body', name: 'Type 50 Yinglung Heavy Armor' },
      { slot: 'gloves', name: 'Type 50 Yinglung Gloves' },
      { slot: 'kit', name: 'Type 50 Yinglung Radar' },
    ],
  },
  {
    name: 'Xiranflow',
    slug: 'xiranflow',
    level: 70,
    manufacturer: 'Hongshan Swordmancers',
    effect: 'ATK +10%. Ao consumir Eletrificação ou Corrosão, ganha acúmulos iguais ao nível da reação (+15% de Dano Elétrico e de Natureza cada, até 3, por 25 s).',
    pieces: [
      { slot: 'body', name: 'Xiranflow Light Armor' },
      { slot: 'gloves', name: 'Xiranflow Gloves' },
      { slot: 'kit', name: 'Xiranflow Baton' },
    ],
  },
  {
    name: 'Æthertech',
    slug: 'aethertech',
    level: 70,
    manufacturer: 'Portable Æthertech Labs',
    effect: 'ATK +8%. Ao aplicar Vulnerável, ganha +8% de Dano Físico por 15 s (até 4 acúmulos); se o alvo já tiver 4 acúmulos, ganha +16% extra por 10 s.',
    pieces: [
      { slot: 'body', name: 'Æthertech Plating' },
      { slot: 'gloves', name: 'Æthertech Gloves' },
      { slot: 'kit', name: 'Æthertech Analysis Band' },
    ],
  },
]

export const GEAR_BY_NAME: Record<string, GearSetInfo> = Object.fromEntries(GEAR_SETS.map((g) => [g.name, g]))

const w = (
  rarity: 4 | 5 | 6,
  type: Exclude<WeaponId, 'funnel'>,
  name: string,
  baseAtk: number,
  sub: string,
  sec: string,
  passiveName: string,
  passiveR1: string,
): WeaponInfo => ({
  rarity,
  type,
  name,
  slug: asciiSlug(name),
  baseAtk,
  sub,
  sec,
  passiveName,
  passiveR1,
})

export const WEAPONS_CATALOG: WeaponInfo[] = [
  // ---- 6★ Arts Unit (12)
  w(
    6,
    'arts-unit',
    'Chivalric Virtues',
    485,
    'Vontade +156',
    'HP Máx. +78%',
    'Medicant: Blight Fervor',
    'Eficiência de Cura +10%. Quando uma habilidade do portador cura HP, todo o time ganha +9% de ATK por 15 s (não acumula).',
  ),
  w(
    6,
    'arts-unit',
    'Delivery Guaranteed',
    500,
    'Vontade +156',
    'Eficiência de Ultimate +46,43%',
    'Pursuit: Duty Fulfilled',
    'Dano de Natureza +16%. Quando o combo aplica Lift, o time ganha +12% de Dano Arts por 15 s (+3,5% por inimigo levantado, até +10,5% extra).',
  ),
  w(
    6,
    'arts-unit',
    'Detonation Unit',
    490,
    'Atributo principal +132',
    'Arts Intensity +78',
    'Detonate: Imposing Champion',
    'Atributo secundário +10%. Quando o portador dispara um Arts Burst, o alvo sofre +9% de Dano Arts recebido por 15 s.',
  ),
  w(
    6,
    'arts-unit',
    'Dreams of the Starry Beach',
    495,
    'Intelecto +156',
    'Eficiência de Cura +46,43%',
    'Infliction: Tidal Murmurs',
    'Atributo secundário +16%. Depois que o portador consome Corrosão, o alvo sofre +10% de Dano Arts recebido por 25 s.',
  ),
  w(
    6,
    'arts-unit',
    'Flickers in the Mist',
    490,
    'Vontade +156',
    'Dano Elétrico +43,33%',
    'Efficacy: Overlapping Flickers',
    'ATK +7%. Ao receber Electric Amp, ganha +5,5% de Dano Elétrico por 30 s (até 3 acúmulos independentes).',
  ),
  w(
    6,
    'arts-unit',
    'Junction Point',
    490,
    'Intelecto +156',
    'Eficiência de Ultimate +46,43%',
    'Efficacy: Feedback Loop',
    'Dano de Natureza +7%. Quando o combo aplica Suscetibilidade Arts ou Infusão Arts, ganha +6% de ATK e o resto do time +1,5% por 20 s (até 2 acúmulos).',
  ),
  w(
    6,
    'arts-unit',
    'Lone Barge',
    510,
    'Vontade +156',
    'ATK +39%',
    'Suppression: Streaming Blitz',
    'Dano Elétrico +16%. Quando a habilidade de batalha consome Reação Arts, ganha +20% de Dano Elétrico nela por 20 s (até 2×); usar a Ultimate dá +40% por 25 s.',
  ),
  w(
    6,
    'arts-unit',
    'Oblivion',
    495,
    'Intelecto +156',
    'Dano Arts +43,33%',
    'Twilight: Humiliation',
    'Taxa Crítica +5%. Usar a Ultimate dá +24% de Dano Arts por 15 s; usar a habilidade combo dá +12% por 15 s (efeitos independentes).',
  ),
  w(
    6,
    'arts-unit',
    'Opus: Etch Figure',
    485,
    'Vontade +156',
    'Dano de Natureza +43,33%',
    'Suppression: Tillite Etchings',
    'ATK +7%. Quando a habilidade de batalha aplica Infusão de Natureza, o resto do time ganha +5% de Dano Arts por 15 s (+2% por inimigo atingido, até +6%).',
  ),
  w(
    6,
    'arts-unit',
    "Suffering's End",
    490,
    'Agilidade +156',
    'Dano de Natureza +43,33%',
    'Detonate: Dawn of the Long Night',
    'Arts Intensity +15. Ao causar Arts Burst, ganha +2% de Dano de Natureza por 25 s (até 4×); com 4 acúmulos, ganha mais +6% de Dano de Natureza.',
  ),
  w(
    6,
    'arts-unit',
    'Type 42: Solemn Phalanx',
    505,
    'Intelecto +156',
    'Eficiência de Ultimate +46,43%',
    'Detonate: Debilitating Assault',
    'ATK +16%. Com Intelecto ≥ Vontade, ganha +20% de Dano Arts ao aplicar Infusão Arts e +20% de ATK ao aplicar Suscetibilidade Arts; com Vontade > Intelecto, o alvo sofre +6% de Dano Arts recebido em cada gatilho.',
  ),
  w(
    6,
    'arts-unit',
    'Umbra of Frigid Eventide',
    505,
    'Agilidade +156',
    'ATK +39%',
    'Detonate: Hunter Instinct',
    'Dano Arts +16%. Após usar habilidade de batalha, ganha Arts Intensity +35 e 4 acúmulos de Windform por 15 s; cada Arts Burst consome 1 acúmulo e dá +4% de Dano Arts por 30 s.',
  ),

  // ---- 6★ Great Sword (9)
  w(
    6,
    'great-sword',
    'Amaranthine Tassel',
    510,
    'Força +156',
    'ATK +39%',
    'Combative: Amaranthine Cleave',
    'Dano Físico +16%. Ao aplicar Suscetibilidade Física, ganha Arts Intensity +30 por 20 s; ao aplicar Crush, ganha +(9% + 3% × acúmulos de Vulnerável consumidos) de Dano Físico por 30 s.',
  ),
  w(
    6,
    'great-sword',
    'Exemplar',
    500,
    'Atributo principal +132',
    'ATK +39%',
    'Suppression: Stacked Hew',
    'Dano Físico +10%. Quando a habilidade de batalha ou a Ultimate acerta, ganha +10% de Dano Físico por 30 s (até 3 acúmulos independentes).',
  ),
  w(
    6,
    'great-sword',
    'Former Finery',
    495,
    'Vontade +156',
    'HP Máx. +78%',
    'Efficacy: Mincing Therapy',
    'Eficiência de Cura +10%. Quando um operador sob Protection sofre dano, restaura [84 + 0,7 × Vontade] de HP (recarga de 15 s).',
  ),
  w(
    6,
    'great-sword',
    'Jade Vessel',
    500,
    'Intelecto +156',
    'Dano Crio +43,33%',
    'Efficacy: Dabbles of Ink',
    'ATK +16%. Ao imobilizar um inimigo, ele sofre +7,5% de dano recebido por 30 s; imobilizar ou usar a Ultimate dá +25% de dano à próxima habilidade combo em 20 s.',
  ),
  w(
    6,
    'great-sword',
    'Khravengger',
    505,
    'Força +156',
    'ATK +39%',
    'Detonate: Bonechilling',
    'Dano de habilidade +20%. Aplicar Infusão Crio na habilidade de batalha dá +10% de Dano Crio por 15 s; causar dano de combo em alvo com Infusão Crio dá +20% de Dano Crio.',
  ),
  w(
    6,
    'great-sword',
    'Long Heritage',
    485,
    'Intelecto +156',
    'Dano Crio +43,33%',
    'Efficacy: Secret History',
    'Atributo principal +7%. Aplicar Infusão Crio ou de Calor na habilidade de batalha dá +6% de Dano Crio por 20 s; dar Arts Amp a outro aliado concede +4% de Dano Arts ao time.',
  ),
  w(
    6,
    'great-sword',
    'Phantom Pain',
    490,
    'Força +156',
    'Arts Intensity +78',
    'Suppression: Layered Suffering',
    'Dano Físico +7%. Ao usar habilidade de batalha ou combo, ganha +5,5% de Dano Físico por 20 s (até 3 acúmulos independentes).',
  ),
  w(
    6,
    'great-sword',
    'Sundered Prince',
    490,
    'Força +156',
    'Taxa Crítica +19,5%',
    'Crusher: Princely Deterrence',
    'Ao acertar Final Strike, ganha +10% de ATK por 8 s; se for o operador controlado, o bônus dobra e o Final Strike ganha +12% de Stagger.',
  ),
  w(
    6,
    'great-sword',
    'Thunderberge',
    495,
    'Força +156',
    'HP Máx. +78%',
    'Medicant: Eye of Talos',
    'Escudo aplicado +24%. Quando a habilidade combo cura HP, o operador controlado ganha um Shield de 7% do HP máximo do portador por 15 s.',
  ),

  // ---- 6★ Handcannon (6)
  w(
    6,
    'handcannon',
    'Artzy Tyrannical',
    505,
    'Intelecto +156',
    'Taxa Crítica +19,5%',
    'Fracture: Artzy Exaggeration',
    'Dano Crio +16%. Ao acertar crítico com habilidade de batalha ou combo, ganha +14% de Dano Crio por 30 s (até 3 acúmulos independentes).',
  ),
  w(
    6,
    'handcannon',
    "Brigand's Calling",
    505,
    'Agilidade +156',
    'ATK +39%',
    "Detonate: Brigand's Bane",
    'Dano Crio +16%. Aplicar Infusão Crio com habilidade de batalha ou Ultimate dá +20% de Dano Crio por 20 s; aplicar Suscetibilidade Arts aumenta em +6% o Dano Arts recebido pelo alvo.',
  ),
  w(
    6,
    'handcannon',
    'Clannibal',
    490,
    'Atributo principal +132',
    'Dano Arts +43,33%',
    'Infliction: Vicious Purge',
    'Dano Arts +12%. Após consumir uma Reação Arts, o alvo sofre +10% de Dano Arts recebido do elemento consumido por 15 s (recarga de 25 s).',
  ),
  w(
    6,
    'handcannon',
    'Home Longing',
    490,
    'Agilidade +156',
    'Dano Crio +43,33%',
    'Suppression: Olden Moon',
    'ATK +7%. Por 20 s após usar o combo, a próxima habilidade de batalha ganha +8% de Dano Crio e de Natureza (até 2 acúmulos independentes).',
  ),
  w(
    6,
    'handcannon',
    'Navigator',
    490,
    'Intelecto +156',
    'Dano Crio +43,33%',
    'Infliction: Lone and Distant Sail',
    'Taxa Crítica +3,5%. Quando Solidificação ou Corrosão ocorre, ganha +3,5% de Dano Crio e de Natureza e +2% de Taxa Crítica por 15 s (dobra se causada pelo portador).',
  ),
  w(
    6,
    'handcannon',
    'Wedge',
    500,
    'Atributo principal +132',
    'Taxa Crítica +19,5%',
    'Infliction: Wedge of Civilization',
    'Dano Arts +12%. Usar habilidade de batalha dá +8% de Dano Arts por 15 s; se ela aplicar uma Reação Arts, dá mais +16% de Dano Arts por 15 s.',
  ),

  // ---- 6★ Polearm (7)
  w(
    6,
    'polearm',
    'Beacon of Duty',
    485,
    'Agilidade +156',
    'Eficiência de Ultimate +46,43%',
    'Efficacy: Fuel for the Torch',
    'Dano de Calor +7%. Aplicar Infusão de Calor na habilidade dá +8% de Dano Físico e de Calor ao portador por 20 s; aplicar Suscetibilidade a Calor dá +4% ao time todo por 30 s.',
  ),
  w(
    6,
    'polearm',
    'Bedazzling Night Debut',
    500,
    'Vontade +156',
    'Eficiência de Cura +46,43%',
    'Medicant: Shimmering Curtain',
    'Atributo principal +16%. Quando uma habilidade cura outros colegas do time, cada aliado curado ganha +3,5% de ATK por 20 s (até 4 acúmulos).',
  ),
  w(
    6,
    'polearm',
    'Blessing of Lustrous Carmine',
    500,
    'Agilidade +156',
    'Dano de Calor +43,33%',
    'Flow: Absolver of Guilt',
    'Eficiência de Ultimate +18%. Recuperar SP com habilidades dá +6% de ATK ao time por 20 s; aplicar Infusão de Calor dá +6% de Dano de Calor ao time.',
  ),
  w(
    6,
    'polearm',
    'Golden Age',
    485,
    'Vontade +156',
    'Eficiência de Cura +46,43%',
    'Pursuit: Great Hero',
    'Dano Elétrico +6%. Quando o combo causa dano, ganha +4% de Eficiência de Cura por 15 s; se o combo curar outros aliados, o time ganha +5% de Dano Arts por 20 s.',
  ),
  w(
    6,
    'polearm',
    'JET',
    500,
    'Atributo principal +132',
    'ATK +39%',
    'Suppression: Astrophysics',
    'Dano Arts +12%. Usar a habilidade de batalha dá +12% de Dano Arts por 15 s; usar a habilidade combo dá mais +12% por 15 s (independentes).',
  ),
  w(
    6,
    'polearm',
    'Mountain Bearer',
    500,
    'Agilidade +156',
    'Dano Físico +43,33%',
    'Efficacy: Weight of Mountain',
    'Dano +20% contra alvos com Vulnerável. Aplicar Vulnerável ou Suscetibilidade Física com a habilidade de batalha dá +8% em Todos os Atributos por 15 s cada.',
  ),
  w(
    6,
    'polearm',
    'Valiant',
    495,
    'Agilidade +156',
    'Dano Físico +43,33%',
    'Combative: Virtuous Gain',
    'ATK +10%. Logo após o portador aplicar um Status Físico, desfere um golpe adicional de 120% de ATK em Dano Físico.',
  ),

  // ---- 6★ Sword (13)
  w(
    6,
    'sword',
    'Complexed Industry',
    490,
    'Vontade +156',
    'Dano Elétrico +43,33%',
    'Detonate: Complexed Advantage',
    'ATK +7%. Quando a habilidade combo aplica Infusão Elétrica, o portador ganha Arts Intensity +15 e +8% de Dano Elétrico por 15 s.',
  ),
  w(
    6,
    'sword',
    'Eminent Repute',
    490,
    'Atributo principal +132',
    'Dano Físico +43,33%',
    'Brutality: Disciplinarian',
    'ATK +10%. Ao consumir acúmulos de Vulnerável, ganha +(5% + 2,5% × acúmulos consumidos) de ATK por 20 s, e os colegas ganham metade desse bônus.',
  ),
  w(
    6,
    'sword',
    'Farsight',
    500,
    'Atributo principal +132',
    'Arts Intensity +78',
    'Assault: Vision for Tomorrow',
    'Ao entrar em luta, dá Dream Striving ao time por 20 s (Dano +5%, Arts Intensity +10, DEF +3%); ao terminar, restaura 122 de HP de todo o time.',
  ),
  w(
    6,
    'sword',
    'Forgeborn Scathe',
    510,
    'Intelecto +156',
    'ATK +39%',
    'Twilight: Blazing Wail',
    'Dano de Calor +16%. Ao usar a Ultimate, ganha +75% de dano nos Ataques Básicos por 20 s (não acumula).',
  ),
  w(
    6,
    'sword',
    'Glorious Memory',
    490,
    'Agilidade +156',
    'Taxa Crítica +19,5%',
    'Twilight: Lingering Glow',
    'ATK +7%. Quando uma habilidade aplica Vulnerável, a próxima Ultimate em 30 s ganha +12% de dano causado (até 3 acúmulos independentes).',
  ),
  w(
    6,
    'sword',
    'Grand Vision',
    500,
    'Agilidade +156',
    'ATK +39%',
    'Infliction: Long Time Wish',
    'Arts Intensity +30. Ao aplicar Originium Crystals ou Solidificação, a próxima habilidade de batalha ou Ultimate em 20 s ganha +36% de Dano Físico.',
  ),
  w(
    6,
    'sword',
    'Lunar Calling',
    505,
    'Vontade +156',
    'ATK +39%',
    'Infliction: Coursing Stars',
    'Arts Intensity +30. Aplicar Eletrificação com habilidade dá +7,5% de ATK ao time por 20 s; consumir Infusão Arts dá +12% de Dano Elétrico ao portador por 20 s.',
  ),
  w(
    6,
    'sword',
    'Lupine Scarlet',
    505,
    'Agilidade +156',
    'Taxa Crítica +19,5%',
    'Fracture: Gnashing Wolves',
    'ATK +16%. Acertar crítico com habilidade acumula Wolven Blood (+1% de Dano Físico e de Calor por carga); com 16 cargas, ganha +24% extra por 20 s.',
  ),
  w(
    6,
    'sword',
    'Never Rest',
    500,
    'Vontade +156',
    'ATK +39%',
    'Flow: Reincarnation',
    'Dano Físico +16%. Quando uma habilidade recupera SP, o portador ganha +5% de Dano Físico e os colegas +2,5% por 30 s (até 5 acúmulos independentes).',
  ),
  w(
    6,
    'sword',
    'Rapid Ascent',
    495,
    'Atributo principal +132',
    'Taxa Crítica +19,5%',
    'Twilight: Azure Clouds',
    'Dano Físico de habilidades de batalha e Ultimates +15%; contra inimigos Staggered, ganham também +35% de dano causado.',
  ),
  w(
    6,
    'sword',
    'Thermite Cutter',
    490,
    'Vontade +156',
    'ATK +39%',
    'Flow: Thermal Release',
    'ATK +10%. Quando uma habilidade do portador recupera SP ou concede Link, todo o time ganha +5% de ATK por 20 s (até 2 acúmulos independentes).',
  ),
  w(
    6,
    'sword',
    'Umbral Torch',
    490,
    'Intelecto +156',
    'Dano de Calor +43,33%',
    'Infliction: Covetous Buildup',
    'ATK +7%. Sempre que Combustão ou Corrosão é aplicada a um inimigo, ganha +8% de Dano de Calor e de Natureza por 20 s (até 2 acúmulos).',
  ),
  w(
    6,
    'sword',
    'White Night Nova',
    505,
    'Atributo principal +132',
    'Arts Intensity +78',
    'Infliction: White Night Nova',
    'Dano Arts +12%. Após aplicar Combustão ou Eletrificação, ganha +12% de Dano Arts e Arts Intensity +25 por 15 s.',
  ),

  // ---- 5★ Arts Unit (4)
  w(5, 'arts-unit', 'Monaihe', 411, 'Vontade +124', 'Eficiência de Ultimate +37,14%', 'Inspiring: Mortise-and-Tenon Analysis', 'Atributo principal +5%. Arts Intensity +25.'),
  w(
    5,
    'arts-unit',
    'OBJ Arts Identifier',
    411,
    'Intelecto +124',
    'Arts Intensity +62',
    'Pursuit: Transcendent Arts',
    'HP Máx. +10%. Quando o combo aplica Arts Burst ou Status Físico, o time inteiro ganha +8% de Dano de Calor e Elétrico por 15 s.',
  ),
  w(
    5,
    'arts-unit',
    'Stanza of Memorials',
    411,
    'Intelecto +124',
    'ATK +31,2%',
    'Twilight: Lustrous Pyre',
    'HP Máx. +10%. Ao usar a Ultimate, colegas de outros elementos ganham +8% de ATK por 20 s (não acumula).',
  ),
  w(
    5,
    'arts-unit',
    'Wild Wanderer',
    411,
    'Intelecto +124',
    'Dano Elétrico +34,67%',
    'Infliction: Wilderness Cluster',
    'Arts Intensity +10. Ao aplicar Eletrificação, o time ganha +8% de Dano Físico e Elétrico por 15 s.',
  ),

  // ---- 5★ Great Sword (4)
  w(
    5,
    'great-sword',
    'Ancient Canal',
    411,
    'Força +124',
    'Arts Intensity +62',
    'Brutality: Lands of Yore',
    'Arts Intensity +10. Após consumir acúmulos de Vulnerável, ganha +(5% × acúmulos consumidos) de Dano Físico por 20 s.',
  ),
  w(5, 'great-sword', 'Finishing Call', 411, 'Força +124', 'HP Máx. +62,4%', 'Medicant: Glory of Knighthood', 'Atributo secundário +5%. Cura da habilidade combo +20%.'),
  w(
    5,
    'great-sword',
    'OBJ Heavy Burden',
    411,
    'Força +124',
    'HP Máx. +62,4%',
    'Efficacy: Tenacious Will',
    'Atributo secundário +5%. Ao aplicar Knock Down ou Weaken, o portador ganha +18% de DEF por 15 s.',
  ),
  w(
    5,
    'great-sword',
    'Seeker of Dark Lung',
    411,
    'Força +124',
    'Eficiência de Ultimate +37,14%',
    'Detonate: Seeker of the Esoteric',
    'Atributo principal +5%. Ao causar Arts Burst, ganha +6% de ATK por 30 s (até 3 acúmulos independentes).',
  ),

  // ---- 5★ Handcannon (2)
  w(
    5,
    'handcannon',
    'OBJ Velocitous',
    411,
    'Agilidade +124',
    'Eficiência de Ultimate +37,14%',
    'Detonate: Rapid Strike',
    'ATK +5%. Após consumir Infusão Arts, ganha +(5% × acúmulos consumidos) de Dano de Natureza por 20 s.',
  ),
  w(
    5,
    'handcannon',
    'Opus: The Living',
    411,
    'Agilidade +124',
    'Dano Arts +34,67%',
    'Infliction: Road Home for All Life',
    'Taxa Crítica +3%. Ao aplicar Reação Arts, ganha +7,5% de ATK por 20 s (até 2 acúmulos independentes).',
  ),

  // ---- 5★ Polearm (3)
  w(
    5,
    'polearm',
    'Chimeric Justice',
    411,
    'Força +124',
    'Eficiência de Ultimate +37,14%',
    'Brutality: Cemented Fury',
    'Taxa Crítica +3%. Ao aplicar Vulnerável em um inimigo sem acúmulos, ganha +15% de ATK por 15 s.',
  ),
  w(
    5,
    'polearm',
    'Cohesive Traction',
    411,
    'Vontade +124',
    'Dano Elétrico +34,67%',
    'Suppression: Concentric Circles',
    'Dano de habilidade combo +10%. Ao usar combo, a próxima habilidade de batalha em 30 s ganha +10% de Dano Elétrico (até 3 acúmulos).',
  ),
  w(
    5,
    'polearm',
    'OBJ Razorhorn',
    411,
    'Vontade +124',
    'Dano Físico +34,67%',
    'Infliction: Conquest of Icy Peaks',
    'Dano +8% contra alvos com Infusão Crio ou Solidificação; consumir Solidificação dá +12% de ATK por 15 s.',
  ),

  // ---- 5★ Sword (7)
  w(
    5,
    'sword',
    'Aspirant',
    411,
    'Agilidade +124',
    'Dano Físico +34,67%',
    'Twilight: Imposing Peak',
    'Dano de Ultimate +16%. Após aplicar Lift, a próxima Ultimate em 30 s ganha +12% de Dano Físico (até 3 acúmulos independentes).',
  ),
  w(
    5,
    'sword',
    'Dessert Moment',
    411,
    'Força +124',
    'Eficiência de Cura +37,14%',
    'Medicant: Sweetness and Dreams',
    'HP Máx. +10%. Quando o combo cura, o operador curado ganha Arts Intensity +5 e +3,5% de Dano Arts por 20 s.',
  ),
  w(
    5,
    'sword',
    'Finchaser 3.0',
    411,
    'Força +124',
    'Dano Crio +34,67%',
    "Suppression: Fin Chaser's Intent",
    'ATK +5%. Quando a habilidade de batalha aplica Solidificação, o alvo sofre +7% de Dano Crio recebido por 15 s.',
  ),
  w(5, 'sword', 'Fortmaker', 411, 'Intelecto +124', 'Eficiência de Ultimate +37,14%', 'Inspiring: Back to the Broken City', 'ATK +5%. Arts Intensity +25.'),
  w(
    5,
    'sword',
    'OBJ Edge of Lightness',
    411,
    'Agilidade +124',
    'ATK +31,2%',
    'Flow: Unbridled Edge',
    'Atributo secundário +5%. Quando uma habilidade recupera SP, todo o time ganha +3% de Dano de Calor e Elétrico por 20 s (até 3 acúmulos).',
  ),
  w(
    5,
    'sword',
    'Sundering Steel',
    411,
    'Agilidade +124',
    'Dano Físico +34,67%',
    'Combative: Anthem of Cinder',
    'ATK +5%. Ao causar um Status Físico, ganha +7,5% de ATK por 20 s (até 2 acúmulos independentes).',
  ),
  w(
    5,
    'sword',
    'Twelve Questions',
    411,
    'Agilidade +124',
    'ATK +31,2%',
    'Infliction: Sincere Interrogation',
    'Atributo secundário +5%. Após consumir uma Reação Arts, ganha +7,5% de ATK por 20 s (até 2 acúmulos independentes).',
  ),

  // ---- 4★ (5)
  w(4, 'arts-unit', 'Fluorescent Roc', 341, 'Vontade +93', 'ATK +23,4%', 'Suppression: Emergency Boost', 'Quando a habilidade de batalha acerta o inimigo, ganha +12% de ATK por 20 s.'),
  w(4, 'great-sword', 'Industry 0.1', 341, 'Força +93', 'ATK +23,4%', 'Suppression: Emergency Boost', 'Quando a habilidade de batalha acerta o inimigo, ganha +12% de ATK por 20 s.'),
  w(4, 'great-sword', 'Quencher', 341, 'Vontade +93', 'HP Máx. +46,8%', 'Crusher: Honed into Legion', 'Ao acertar um Final Strike no inimigo, ganha +12% de ATK por 10 s.'),
  w(4, 'polearm', 'Aggeloslayer', 341, 'Vontade +93', 'Dano Arts +26%', 'Suppression: Emergency Boost', 'Quando a habilidade de batalha acerta o inimigo, ganha +12% de ATK por 20 s.'),
  w(4, 'sword', 'Wave Tide', 341, 'Intelecto +93', 'ATK +23,4%', 'Pursuit: Unending Cycle', 'Ao usar a habilidade combo, ganha +12% de ATK por 20 s.'),
]

export const WEAPON_BY_NAME: Record<string, WeaponInfo> = Object.fromEntries(WEAPONS_CATALOG.map((item) => [item.name, item]))
