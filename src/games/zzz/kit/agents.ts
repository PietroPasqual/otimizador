import { ANOMALY_MULTIPLIER } from '../data'
import type { ComboRow } from '../types'
import { type AgentPreset, byCore, type KitBuff, type KitConversion } from './types'

/**
 * Presets de kit por agente.
 *
 * Multiplicadores: habilidades no nível 12, de allStat_gen.json do Zenless Optimizer (frzyc/genshin-optimizer,
 * libs/zzz/stats). Passivas de núcleo, adicional e mindscapes: coreParams/abilityParams/mindscapeParams do mesmo
 * arquivo, conferidos com as fórmulas do ZO (libs/zzz/formula/src/data/char/sheets) e com o texto do jogo.
 * Quantidade de cada golpe: aproximação de uma rotação de dano, com base nos guias citados em `sources`.
 */

type Row = Omit<ComboRow, 'id'>
const hit = (label: string, damageType: Row['damageType'], multiplier: number, count = 1, bonus?: number): Row => ({
  label,
  kind: 'standard',
  damageType,
  attribute: 'agent',
  scaling: 'atk',
  multiplier,
  count,
  ...(bonus ? { bonus } : {}),
})
const anomaly = (label: string, multiplier: number, count = 1, bonus?: number): Row => ({
  label,
  kind: 'anomaly',
  damageType: 'other',
  attribute: 'agent',
  scaling: 'atk',
  multiplier,
  count,
  ...(bonus ? { bonus } : {}),
})
const buff = (id: string, label: string, stat: KitBuff['stat'], value: number): KitBuff => ({ id, label, stat, value })
const conv = (c: KitConversion): KitConversion => c
const ifM = (m: number, need: number, items: KitBuff[]) => (m >= need ? items : [])

const WIND = ANOMALY_MULTIPLIER.wind ?? 1250

const PRESETS: AgentPreset[] = [
  {
    agentKey: 'Miyabi',
    confidence: 'alta',
    summary:
      'Dano direto de Gelo que crita (Shimotsuki carregado, Ultimate, Frostburn - Break), não o dano de anomalia comum. Por isso ela quer Taxa e Dano Crítico.',
    rows: ({ core }) => [
      hit('Shimotsuki nível 3 (+60% do adicional)', 'basic', 4283, 2, 0.6),
      hit('Ultimate: Lingering Snow', 'ult', 4776),
      hit('EX: Hisetsu', 'exSpecial', 1755),
      hit('Ataque em cadeia: Spring’s Call', 'chain', 1259, 2),
      hit('Frostburn - Break (passiva central)', 'other', byCore([750, 875, 1000, 1125, 1250, 1375, 1500], core)),
      anomaly('Estilhaço (Frost)', 500),
    ],
    effects: ({ mindscape }) => ({
      buffs: [
        buff('k.ult_ice', 'Dano de Gelo +30% depois da Ultimate', 'dmg_ice', 0.3),
        ...ifM(mindscape, 1, [buff('k.m1', 'M1: ignora 6% de DEF por Fallen Frost (3 em média)', 'defIgn_', 0.18)]),
        ...ifM(mindscape, 2, [buff('k.m2', 'M2: Taxa Crít. +15%', 'crit_', 0.15)]),
      ],
      conversions: [],
    }),
    recommended: {
      four: ['BranchBladeSong'],
      two: ['WoodpeckerElectro', 'BranchBladeSong'],
      mains: { '4': ['crit_', 'crit_dmg_'], '5': ['ice_dmg_'], '6': ['atk_'] },
      subs: ['crit_', 'crit_dmg_', 'atk_', 'pen'],
      note: 'Maestria de Anomalia base 116 já liga o Dano Crít. +30% do Branch & Blade Song 4p.',
    },
    sources: [
      {
        label: 'Zenless Optimizer: fórmula da Miyabi',
        url: 'https://github.com/frzyc/genshin-optimizer/blob/master/libs/zzz/formula/src/data/char/sheets/Miyabi.ts',
      },
      { label: 'Prydwen: Miyabi', url: 'https://www.prydwen.gg/zenless/characters/hoshimi-miyabi' },
    ],
  },
  {
    agentKey: 'Jane',
    confidence: 'alta',
    summary:
      'A maior parte do dano é Assalto, que crita contra inimigos Roídos (40% de base +0,16% por ponto de Proficiência). Em Paixão, cada ponto de Proficiência acima de 120 vira +2 de ATK (até +600).',
    rows: () => [
      anomaly('Assalto (crítico pela passiva)', ANOMALY_MULTIPLIER.physical ?? 713, 3),
      hit('Salchow Jump (Paixão)', 'basic', 1288),
      hit('Ataque básico: Dancing Blades', 'basic', 1472),
      hit('EX: Aerial Sweep - Clearout', 'exSpecial', 1150, 2),
      hit('Ataque em cadeia: Flowers of Sin', 'chain', 1266),
      hit('Ultimate: Final Curtain', 'ult', 2941),
    ],
    effects: ({ core, mindscape }) => ({
      buffs: [
        buff('k.assault_cr', 'Assalto: Taxa Crít. base (núcleo)', 'anom_crit_', byCore([0.2, 0.25, 0.28, 0.31, 0.34, 0.37, 0.4], core)),
        buff('k.assault_cd', 'Assalto: Dano Crít. (núcleo)', 'anom_crit_dmg_', 0.5),
        ...ifM(mindscape, 2, [
          buff('k.m2_def', 'M2: ignora 15% de DEF', 'defIgn_', 0.15),
          buff('k.m2_cd', 'M2: Dano Crít. do Assalto +50%', 'anom_crit_dmg_', 0.5),
        ]),
        ...ifM(mindscape, 4, [buff('k.m4', 'M4: Anomalia +18%', 'buff_anomaly_', 0.18)]),
        ...ifM(mindscape, 6, [buff('k.m6_cr', 'M6: Taxa Crít. +20%', 'crit_', 0.2), buff('k.m6_cd', 'M6: Dano Crít. +40%', 'crit_dmg_', 0.4)]),
      ],
      conversions: [
        conv({
          id: 'k.passion',
          label: 'Paixão: +2 ATK por Proficiência acima de 120 (até 600)',
          source: 'anomProf',
          threshold: 120,
          ratio: 2,
          cap: 600,
          target: 'c_atk',
        }),
        conv({
          id: 'k.assault_ap',
          label: 'Assalto: Taxa Crít. +0,16% por ponto de Proficiência',
          source: 'anomProf',
          threshold: 0,
          ratio: byCore([0.001, 0.0011, 0.0012, 0.0013, 0.0014, 0.0015, 0.0016], core),
          cap: 1,
          target: 'anom_crit_',
        }),
        ...(mindscape >= 1
          ? [
              conv({
                id: 'k.m1',
                label: 'M1: Dano +0,1% por ponto de Proficiência (até 30%)',
                source: 'anomProf',
                threshold: 0,
                ratio: 0.001,
                cap: 0.3,
                target: 'dmg_',
              }),
            ]
          : []),
      ],
    }),
    recommended: {
      four: ['FangedMetal'],
      two: ['FreedomBlues', 'ChaosJazz'],
      mains: { '4': ['anomProf'], '5': ['physical_dmg_', 'atk_'], '6': ['atk_'] },
      subs: ['anomProf', 'atk_', 'pen', 'atk'],
      note: 'Com cerca de 375 de Proficiência o Assalto já crita sempre; acima disso a Proficiência ainda aumenta o dano de anomalia e o ATK da Paixão.',
    },
    sources: [
      {
        label: 'Zenless Optimizer: fórmula da Jane',
        url: 'https://github.com/frzyc/genshin-optimizer/blob/master/libs/zzz/formula/src/data/char/sheets/Jane.ts',
      },
      { label: 'Prydwen: Jane Doe', url: 'https://www.prydwen.gg/zenless/characters/jane-doe' },
    ],
  },
  {
    agentKey: 'YeShunguang',
    confidence: 'alta',
    summary: 'Atacante de crítico. A passiva central dá Taxa Crít. +30% e Dano +25% ao entrar em campo; o dano vem das habilidades no estado Enlightened Mind.',
    rows: () => [
      hit('Ultimate: Cleaving Heavens', 'ult', 6169),
      hit('Ultimate: Chasing Storms', 'ult', 3850),
      hit('EX: Return to Dust', 'exSpecial', 2323),
      hit('EX: Soaring Light', 'exSpecial', 2116),
      hit('Básico: Sunderlight - Annihilation', 'basic', 2103, 2),
      hit('Básico: Sunderlight - Maximum', 'basic', 1210),
      hit('Básico: Splitting Currents', 'basic', 971, 2),
      hit('Ataque em cadeia: Lure Thunder', 'chain', 1817, 2),
    ],
    effects: ({ core, mindscape }) => ({
      buffs: [
        buff('k.unity_cr', 'Unity: Taxa Crít. (núcleo)', 'crit_', byCore([0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3], core)),
        buff('k.unity_dmg', 'Unity: Dano (núcleo)', 'dmg_', byCore([0.1, 0.125, 0.15, 0.175, 0.2, 0.225, 0.25], core)),
        ...ifM(mindscape, 1, [buff('k.m1_dmg', 'M1: Dano +10%', 'dmg_', 0.1), buff('k.m1_def', 'M1: ignora 20% de DEF', 'defIgn_', 0.2)]),
      ],
      conversions: [],
    }),
    recommended: {
      four: ['WhiteWaterBallad'],
      two: ['BranchBladeSong', 'WoodpeckerElectro'],
      mains: { '4': ['crit_', 'crit_dmg_'], '5': ['physical_dmg_', 'atk_'], '6': ['atk_'] },
      subs: ['crit_', 'crit_dmg_', 'atk_', 'pen'],
      note: 'Com a Taxa Crít. da passiva e do White Water Ballad, o Dano Crít. costuma valer mais nos substats.',
    },
    sources: [
      {
        label: 'Zenless Optimizer: fórmula da Ye Shunguang',
        url: 'https://github.com/frzyc/genshin-optimizer/blob/master/libs/zzz/formula/src/data/char/sheets/YeShunguang.ts',
      },
      { label: 'Prydwen: Ye Shunguang', url: 'https://prydwen.gg/zenless/characters/ye-shunguang' },
    ],
  },
  {
    agentKey: 'Velina',
    confidence: 'média',
    summary:
      'Anomalia de Vento: o grosso do dano é Windswept e as explosões Abloom dos ciclones e da Ultimate (1,45×, 2,55× e 6,8× uma Windswept). Regen. de Energia inicial acima de 1,2 vira Dano (+0,21% a cada 0,01, até 35%).',
    rows: () => [
      anomaly('Windswept (+10% do adicional)', WIND, 1, 0.1),
      anomaly('Abloom: Condensed Cyclone (1,45×)', WIND * 1.45),
      anomaly('Abloom: Sweeping Cyclone (2,55×)', WIND * 2.55),
      anomaly('Abloom: Ultimate (6,8×)', WIND * 6.8),
      hit('EX: Wind Shear - Triple Deathblow', 'exSpecial', 1451, 2),
      hit('Ultimate: Heed the Tempest', 'ult', 4377),
      hit('Ataque em cadeia: Thousandfold Spiral', 'chain', 1601),
    ],
    effects: () => ({
      buffs: [],
      conversions: [
        conv({
          id: 'k.er_dmg',
          label: 'Breeze in Bloom: Dano +0,21% a cada 0,01 de Regen. inicial acima de 1,2 (até 35%)',
          source: 'enerRegenInitial',
          threshold: 1.2,
          ratio: 0.21,
          cap: 0.35,
          target: 'dmg_',
        }),
        conv({
          id: 'k.er_am',
          label: 'Breeze in Bloom: Maestria +0,5 a cada 0,01 de Regen. inicial acima de 1,2 (até 84)',
          source: 'enerRegenInitial',
          threshold: 1.2,
          ratio: 50,
          cap: 84,
          target: 'c_anomMas',
        }),
      ],
    }),
    recommended: {
      four: ['WutheringSalon'],
      two: ['SwingJazz', 'FreedomBlues'],
      mains: { '4': ['anomProf'], '5': ['wind_dmg_', 'atk_'], '6': ['enerRegen_', 'atk_'] },
      subs: ['anomProf', 'atk_', 'pen', 'atk'],
      note: 'Regen. de Energia também acelera a rotação dela, o que este cálculo por golpe não mede; a main de Regen. no disco 6 é a escolha comum dos guias.',
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Icy Veins: Velina', url: 'https://www.icy-veins.com/zenless-zone-zero/velina-guide-best-builds' },
      { label: 'GenshinBuilds: Velina', url: 'https://genshin-builds.com/en/zenless/blog/velinas-ultimate-build-guide-zenless-zone-zero-optimization' },
    ],
  },
  {
    agentKey: 'Phoenix',
    confidence: 'média',
    summary:
      'Anomalia de Fogo que crita contra inimigos em Sear: 30% de base, +0,7% por ponto de Maestria inicial acima de 155 (100% em 255), Dano Crít. 25% (+15% do adicional). Queimadura e Abloom são o grosso do dano.',
    rows: () => [
      anomaly('Queimadura (por tick)', ANOMALY_MULTIPLIER.fire ?? 50, 20),
      anomaly('Abloom: Purifying Flame', 445, 2),
      anomaly('Abloom: Soul-Searching Blaze', 597),
      hit('Sear (50% do ATK, conta como EX)', 'exSpecial', 50, 3),
      hit('EX: Dazzling Flare + Falling Sun + Blazing Slash', 'exSpecial', 2923),
      hit('Básico: Purifying Flame', 'basic', 1095, 2),
      hit('Ataque em cadeia: Last-Minute Salvation', 'chain', 1766, 2),
      hit('Ultimate: Perpetual Resurrection', 'ult', 3628),
    ],
    effects: ({ core }) => ({
      buffs: [
        buff('k.ap', 'Nirvana: Proficiência de Anomalia (núcleo)', 'anomProf', byCore([43, 50, 57, 64, 71, 78, 85], core)),
        buff('k.sear_cr', 'Sear: Taxa Crít. de Anomalia base', 'anom_crit_', 0.3),
        buff('k.sear_cd', 'Sear: Dano Crít. de Anomalia (núcleo)', 'anom_crit_dmg_', byCore([0.125, 0.146, 0.167, 0.188, 0.208, 0.229, 0.25], core)),
        buff('k.ability_cd', 'Adicional: Dano Crít. de Anomalia +15%', 'anom_crit_dmg_', 0.15),
      ],
      conversions: [
        conv({
          id: 'k.sear_am',
          label: 'Sear: Taxa Crít. +0,7% por ponto de Maestria inicial acima de 155 (até 255)',
          source: 'anomMasInitial',
          threshold: 155,
          ratio: 0.007,
          cap: 0.7,
          target: 'anom_crit_',
        }),
      ],
    }),
    recommended: {
      four: ['FreedomBlues'],
      two: ['PhaethonsMelody'],
      mains: { '4': ['anomProf'], '5': ['fire_dmg_', 'pen_'], '6': ['anomMas_'] },
      subs: ['anomProf', 'atk_', 'pen', 'atk'],
      note: 'Meta dos guias: 255 de Maestria inicial (crítico garantido na Sear) e 330+ de Proficiência. O Freedom Blues 4p acelera o acúmulo de anomalia, o que este cálculo por golpe não mede; Chaos Jazz 4p é a alternativa.',
    },
    sources: [
      {
        label: 'Zenless Optimizer: fórmula da Phoenix',
        url: 'https://github.com/frzyc/genshin-optimizer/blob/master/libs/zzz/formula/src/data/char/sheets/Phoenix.ts',
      },
      { label: 'games.gg: Phoenix', url: 'https://games.gg/zenless-zone-zero/guides/phoenix-build-guide/' },
      { label: 'Icy Veins: Phoenix', url: 'https://www.icy-veins.com/zenless-zone-zero/phoenix-guide-best-builds' },
    ],
  },
  {
    agentKey: 'Remielle',
    confidence: 'aproximada',
    summary:
      'Anomalia Lumiflux: o Luminize causa dano de anomalia com o multiplicador das habilidades e escala com Proficiência. O adicional dá ao time ATK igual a 12% do ATK inicial dela (com 2 agentes de Anomalia; 40% com 3). O Refringe sobre anomalias de teammates fica de fora.',
    rows: () => [
      anomaly('Luminize: Fleeting Grace', 1194),
      anomaly('Luminize: Ultimate', 4019),
      anomaly('Luminize: Flower & Feather Dance', 908),
      anomaly('Luminize: Rainbow’s End', 391),
      hit('EX: Ode to Dawn', 'exSpecial', 1443),
      hit('Ataque em cadeia: Interwoven Dance Steps', 'chain', 1571),
    ],
    effects: () => ({
      buffs: [],
      conversions: [
        conv({
          id: 'k.team_atk',
          label: 'Adicional: ATK +12% do ATK inicial dela (2 de Anomalia no time, até 1.600)',
          source: 'atkInitial',
          threshold: 0,
          ratio: 0.12,
          cap: 1600,
          target: 'c_atk',
        }),
      ],
    }),
    recommended: {
      four: ['FeatheredFate'],
      two: ['FreedomBlues', 'ChaosJazz', 'HormonePunk'],
      mains: { '4': ['anomProf'], '5': ['atk_'], '6': ['atk_'] },
      subs: ['anomProf', 'atk_', 'pen', 'atk'],
      note: 'Kit novo e pouco documentado: os números de dano da Remielle são aproximados.',
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Pocket Tactics: Remielle', url: 'https://www.pockettactics.com/zenless-zone-zero/remielle' },
      { label: 'Icy Veins: Remielle', url: 'https://www.icy-veins.com/zenless-zone-zero/remielle-dan-guide-best-builds' },
    ],
  },
]

export const AGENT_PRESETS: Record<string, AgentPreset> = Object.fromEntries(PRESETS.map((p) => [p.agentKey, p]))
