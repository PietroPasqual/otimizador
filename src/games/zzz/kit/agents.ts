import { ANOMALY_MULTIPLIER } from '../data'
import type { ComboRow } from '../types'
import { linearConv } from '../calc'
import { type AgentPreset, byCore, type KitBuff, type KitConversion, type KitCtx } from './types'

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
/** Linha de Abloom: marcada para receber os efeitos "do Abloom" (ex.: o ignorar DEF da Promeia). */
const abloom = (label: string, multiplier: number, count = 1, bonus?: number): Row => ({ ...anomaly(label, multiplier, count, bonus), abloom: true })
const buff = (id: string, label: string, stat: KitBuff['stat'], value: number): KitBuff => ({ id, label, stat, value })
const conv = (c: KitConversion): KitConversion => c
const ifM = (m: number, need: number, items: KitBuff[]) => (m >= need ? items : [])

const WIND = ANOMALY_MULTIPLIER.wind ?? 1250

/** Remielle, adicional: ATK do time = 6% / 12% / 40% do ATK inicial dela com 1 / 2 / 3 agentes de Anomalia (ela inclusa). Sem time conhecido, 12%. */
const remielleAnomalies = (ctx: KitCtx) => ctx.teamCount?.('specialty', 'anomaly')
const remiellePct = (ctx: KitCtx) => {
  const n = remielleAnomalies(ctx)
  return n === undefined ? 0.12 : n >= 3 ? 0.4 : n === 2 ? 0.12 : n === 1 ? 0.06 : 0
}
const remielleTeamText = (ctx: KitCtx) => {
  const n = remielleAnomalies(ctx)
  return n === undefined ? '2 de Anomalia no time' : `${n} de Anomalia no time`
}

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
      { ...anomaly('Assalto (crítico pela passiva)', ANOMALY_MULTIPLIER.physical ?? 713, 1), trigger: true, fixedTriggers: 3 },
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
        conv({ id: 'k.passion', label: 'Paixão: +2 ATK por Proficiência acima de 120 (até 600)', ...linearConv('final.anomProf', 120, 2, 600, 'c_atk') }),
        conv({ id: 'k.assault_ap', label: 'Assalto: Taxa Crít. +0,16% por ponto de Proficiência', ...linearConv('final.anomProf', 0, byCore([0.001, 0.0011, 0.0012, 0.0013, 0.0014, 0.0015, 0.0016], core), 1, 'anom_crit_') }),
        ...(mindscape >= 1
          ? [
              conv({ id: 'k.m1', label: 'M1: Dano +0,1% por ponto de Proficiência (até 30%)', ...linearConv('final.anomProf', 0, 0.001, 0.3, 'dmg_') }),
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
        buff('k.unity_cr', 'Unity: Taxa Crít. (núcleo)', 'c_crit_', byCore([0.15, 0.175, 0.2, 0.225, 0.25, 0.275, 0.3], core)),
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
      'Anomalia de Vento: o grosso do dano é Windswept e as explosões Abloom dos ciclones e da Ultimate (1,45×, 2,55× e 6,8× uma Windswept). Regen. de Energia inicial acima de 1,2 vira Dano (+0,21% a cada 0,01, até 35%). Mindscapes do Prydwen: M1 o Vortex ignora 20% da RES (aplicado a todo o dano dela), M4 ATK +15%. No combo dela: a Windswept ganha +15% no M2 (soma ao +10% do adicional) e ~+20% no M6 (2,5% por segundo restante da Windswept anterior, até 40%; usei a metade, é uma estimativa). Fora: o +20% de Daze do Sweeping Cyclone (M1), o ignorar 20% da RES de Vento da Windswept dos colegas (M1), a Windbite e o +20% de acúmulo de Vento (M6), que não mudam o dano por golpe.',
    rows: ({ mindscape }) => [
      // Adicional +10%; M2 mais +15%; M6: a nova Windswept ganha 2,5% por segundo restante da anterior, até 40% (usei a metade, 20%).
      anomaly('Windswept (+10% do adicional' + (mindscape >= 2 ? ', +15% do M2' : '') + (mindscape >= 6 ? ', ~+20% do M6' : '') + ')', WIND, 1, 0.1 + (mindscape >= 2 ? 0.15 : 0) + (mindscape >= 6 ? 0.2 : 0)),
      abloom('Abloom: Condensed Cyclone (1,45×)', WIND * 1.45),
      abloom('Abloom: Sweeping Cyclone (2,55×)', WIND * 2.55),
      abloom('Abloom: Ultimate (6,8×)', WIND * 6.8),
      hit('EX: Wind Shear - Triple Deathblow', 'exSpecial', 1451, 2),
      hit('Ultimate: Heed the Tempest', 'ult', 4377),
      hit('Ataque em cadeia: Thousandfold Spiral', 'chain', 1601),
    ],
    effects: ({ mindscape }) => ({
      buffs: [
        ...ifM(mindscape, 1, [buff('k.m1', 'M1: Vortex ignora 20% da RES de todos os atributos', 'resIgn_', 0.2)]),
        ...ifM(mindscape, 4, [buff('k.m4', 'M4: ATK +15% (após o EX)', 'c_atk_', 0.15)]),
      ],
      conversions: [
        conv({ id: 'k.er_dmg', label: 'Breeze in Bloom: Dano +0,21% a cada 0,01 de Regen. inicial acima de 1,2 (até 35%)', ...linearConv('initial.enerRegen', 1.2, 0.21, 0.35, 'dmg_') }),
        conv({ id: 'k.er_am', label: 'Breeze in Bloom: Maestria +0,5 a cada 0,01 de Regen. inicial acima de 1,2 (até 84)', ...linearConv('initial.enerRegen', 1.2, 50, 84, 'c_anomMas') }),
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
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/velina' },
      { label: 'Icy Veins: Velina', url: 'https://www.icy-veins.com/zenless-zone-zero/velina-guide-best-builds' },
      { label: 'GenshinBuilds: Velina', url: 'https://genshin-builds.com/en/zenless/blog/velinas-ultimate-build-guide-zenless-zone-zero-optimization' },
    ],
  },
  {
    agentKey: 'Phoenix',
    confidence: 'média',
    summary:
      'Anomalia de Fogo que crita contra inimigos em Sear: 30% de base, +0,7% por ponto de Maestria inicial acima de 155 (100% em 255), Dano Crít. 25% (+15% do adicional). Queimadura e Abloom são o grosso do dano. O Abloom (445% e 597%) ganha +40% de Dano Crít., o M4 acrescenta um Abloom de 600% por golpe final e o M6 faz o Abloom ignorar 40% de DEF (Prydwen e parâmetros do ZO).',
    rows: ({ mindscape }) => [
      { ...anomaly('Queimadura (por tick)', ANOMALY_MULTIPLIER.fire ?? 50, 20), trigger: true },
      // Abloom: 225% + 20% por nível (445% no 12) e 300% + 27% por nível (597%); se crita, +40% de Dano Crít.; M6: ignora 40% de DEF.
      { ...abloom('Abloom: Purifying Flame', 445, 2), critDmg: 0.4, ...(mindscape >= 6 ? { defIgn: 0.4 } : {}) },
      { ...abloom('Abloom: Soul-Searching Blaze', 597), critDmg: 0.4, ...(mindscape >= 6 ? { defIgn: 0.4 } : {}) },
      // M4: o golpe final de ambos dá mais um Abloom de 600% fixo (2 Purifying Flame + 1 Soul-Searching Blaze por rotação).
      ...(mindscape >= 4 ? [{ ...abloom('Abloom extra do M4 (600%)', 600, 3), critDmg: 0.4, ...(mindscape >= 6 ? { defIgn: 0.4 } : {}) }] : []),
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
        conv({ id: 'k.sear_am', label: 'Sear: Taxa Crít. +0,7% por ponto de Maestria inicial acima de 155 (até 255)', ...linearConv('initial.anomMas', 155, 0.007, 0.7, 'anom_crit_') }),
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
      'Anomalia Lumiflux: o Luminize causa dano de anomalia com o multiplicador das habilidades e escala com Proficiência. O adicional dá ao time ATK igual a 12% do ATK inicial dela (com 2 agentes de Anomalia; 40% com 3). O Refringe sobre anomalias de teammates fica de fora. Mindscape do Prydwen: M1 Luminize ignora 50% da RES e o time ganha Dano de Anomalia +10%. Golpes extras no combo dela: o Luminize duplo do M6 (Fleeting Grace e Rainbow\'s End) e o +12% de multiplicador dos Luminize do M4 (como linha de anomalia com 12% da soma deles). Fora: o Refringe +20% e o ignorar 15% de DEF do M2.',
    rows: () => [
      anomaly('Luminize: Fleeting Grace', 1194),
      anomaly('Luminize: Ultimate', 4019),
      anomaly('Luminize: Flower & Feather Dance', 908),
      anomaly('Luminize: Rainbow’s End', 391),
      hit('EX: Ode to Dawn', 'exSpecial', 1443),
      hit('Ataque em cadeia: Interwoven Dance Steps', 'chain', 1571),
    ],
    effects: (ctx) => {
      const pct = remiellePct(ctx)
      return {
        buffs: [...ifM(ctx.mindscape, 1, [buff('k.m1', 'M1: Luminize ignora 50% da RES de todos os atributos', 'resIgn_', 0.5)])],
        conversions: [
          conv({ id: 'k.team_atk', label: `Adicional: ATK +${Math.round(pct * 100)}% do ATK inicial dela (${remielleTeamText(ctx)}, até 1.600)`, ...linearConv('initial.atk', 0, pct, 1600, 'c_atk') }),
        ],
      }
    },
    team: (ctx, stat) => [
      buff('t.atk', `Remielle: ATK +${Math.round(remiellePct(ctx) * 100)}% do ATK inicial dela (até 1.600)`, 'c_atk', Math.min(1600, remiellePct(ctx) * stat('initial.atk'))),
      ...ifM(ctx.mindscape, 1, [buff('t.m1', 'Remielle M1: Dano de Anomalia de Atributo +10% (Phase Flow)', 'buff_anomaly_', 0.1)]),
    ],
    recommended: {
      four: ['FeatheredFate'],
      two: ['FreedomBlues', 'ChaosJazz', 'HormonePunk'],
      mains: { '4': ['anomProf'], '5': ['atk_'], '6': ['atk_'] },
      subs: ['anomProf', 'atk_', 'pen', 'atk'],
      note: 'Kit novo e pouco documentado: os números de dano da Remielle são aproximados.',
    },
    extraRows: (ctx, who) => {
      // Soma dos Luminize do combo: 1194 + 4019 + 908 + 391 = 6512. M6: Fleeting Grace e Rainbow's End disparam o Luminize duas vezes (+1194 e +391). M4: +12% no multiplicador de todos os Luminize.
      if (who !== 'self') return []
      const out: { id: string; label: string; row: Omit<ComboRow, 'id'> }[] = []
      if (ctx.mindscape >= 6) out.push({ id: 'k.m6_lumi', label: 'M6: Luminize duplo em Fleeting Grace e Rainbow\'s End (+1194% e +391%)', row: anomaly('Luminize extra do M6 (Fleeting Grace + Rainbow\'s End)', 1194 + 391, 1) })
      if (ctx.mindscape >= 4) {
        const total = 1194 + 4019 + 908 + 391 + (ctx.mindscape >= 6 ? 1194 + 391 : 0)
        out.push({ id: 'k.m4_lumi', label: 'M4: +12% no multiplicador de todos os Luminize', row: anomaly('Luminize: +12% do M4', Math.round(total * 0.12 * 10) / 10, 1) })
      }
      return out
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/remielle' },
      { label: 'Pocket Tactics: Remielle', url: 'https://www.pockettactics.com/zenless-zone-zero/remielle' },
      { label: 'Icy Veins: Remielle', url: 'https://www.icy-veins.com/zenless-zone-zero/remielle-dan-guide-best-builds' },
    ],
  },
  // ------------------------------------------------------------------------------------------------
  // Agentes cuja ficha no Zenless Optimizer ainda é provisória: efeitos escritos a partir do texto do jogo
  // (localização do ZO) e dos parâmetros de allStat_gen.json. Combo: o gerado com multiplicadores reais.
  {
    agentKey: 'Aria',
    confidence: 'aproximada',
    summary:
      'Anomalia Etérea. A passiva central dá Proficiência; o Abloom do 3º golpe básico (que escala com Maestria inicial) fica de fora. Mindscapes do Prydwen: M1 o Abloom crita (Taxa 25% + 0,5% por ponto de Maestria inicial acima de 100, Dano Crít. 25%), M2 ignora 16% de DEF (+8% no M6, em que ela fica sempre em Moment of Delusion), M6 Ultimate +40% de Dano Etéreo. Fora: ignorar 10% da RES a acúmulo de anomalia (M1), Decibéis e o dano do Fandom Power.',
    effects: ({ core, mindscape }) => ({
      buffs: [
        buff('k.ap', 'Núcleo: Proficiência de Anomalia', 'anomProf', byCore([45, 52, 60, 67, 75, 82, 90], core)),
        ...ifM(mindscape, 1, [buff('k.m1_cr', 'M1: Taxa Crít. do Abloom 25%', 'anom_crit_', 0.25), buff('k.m1_cd', 'M1: Dano Crít. do Abloom 25%', 'anom_crit_dmg_', 0.25)]),
        ...ifM(mindscape, 2, [buff('k.m2', 'M2: ignora 16% de DEF', 'defIgn_', 0.16)]),
        ...ifM(mindscape, 6, [buff('k.m6_def', 'M6: ignora mais 8% de DEF (Moment of Delusion)', 'defIgn_', 0.08), buff('k.m6_ult', 'M6: Ultimate +40% de Dano Etéreo', 'dmg_ult', 0.4)]),
      ],
      conversions: mindscape >= 1 ? [conv({ id: 'k.m1_am', label: 'M1: Taxa Crít. do Abloom +0,5% por ponto de Maestria inicial acima de 100', ...linearConv('initial.anomMas', 100, 0.005, 1, 'anom_crit_') })] : [],
    }),
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/aria' },
    ],
  },
  {
    agentKey: 'Cissia',
    confidence: 'aproximada',
    summary:
      'Atacante Elétrica. Com Venom: o time ignora 6% de DEF (mais com Regen. de Energia) e ganha Dano Crít. +40% (+10% para ela). Mindscapes do Prydwen: M1 o ignorar DEF sobe a 140% (8,4%) e o time ignora 5% da RES Elétrica, M2 o básico Serpent Kiss causa +35%. Golpes extras como linhas do combo dela: M4 (3 Corrode Bone especiais) e M6 (~3 por rotação), 254,4% do ATK cada (a quantidade por rotação é uma estimativa). Fora: o ignorar 10% da RES do Corrode Bone.',
    effects: ({ mindscape }) => ({
      buffs: [
        buff('k.cd', 'Adicional: Dano Crít. +50% com Venom', 'c_crit_dmg_', 0.5),
        buff('k.def', 'Núcleo: ignora 6% de DEF com Venom', 'defIgn_', 0.06),
        ...ifM(mindscape, 1, [buff('k.m1_def', 'M1: ignora mais 2,4% de DEF (140% do núcleo)', 'defIgn_', 0.024), buff('k.m1_res', 'M1: ignora 5% da RES Elétrica', 'resIgn_', 0.05)]),
        ...ifM(mindscape, 2, [buff('k.m2', 'M2: básico Serpent Kiss +35%', 'dmg_basic', 0.35)]),
      ],
      conversions: [],
    }),
    team: (ctx) => [
      buff('t.cd', 'Cissia: Dano Crít. +40% com Venom', 'c_crit_dmg_', 0.4),
      buff('t.def', 'Cissia: Dano Elétrico ignora 6% de DEF', 'defIgn_', 0.06),
      ...ifM(ctx.mindscape, 1, [buff('t.m1_def', 'Cissia M1: ignora mais 2,4% de DEF', 'defIgn_', 0.024), buff('t.m1_res', 'Cissia M1: ignora 5% da RES Elétrica', 'resIgn_', 0.05)]),
    ],
    extraRows: (ctx, who) => {
      // M4 (Decidedness) e M6 (Bone-Deep Corrosion): Corrode Bone especial, sem consumir Venom. Corrode Bone: 126,8% + 11,6% por nível (nível 12 = 254,4%).
      if (who !== 'self') return []
      const out: { id: string; label: string; row: Omit<ComboRow, 'id'> }[] = []
      if (ctx.mindscape >= 4) out.push({ id: 'k.m4_cb', label: 'M4: 3 Corrode Bone especiais por rotação (254,4% do ATK cada)', row: hit('Corrode Bone especial (M4)', 'basic', 254.4, 3) })
      if (ctx.mindscape >= 6) out.push({ id: 'k.m6_cb', label: 'M6: ~3 Corrode Bone especiais por rotação (1 a cada 3 s, 254,4% do ATK)', row: hit('Corrode Bone especial (M6)', 'basic', 254.4, 3) })
      return out
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/cissia' },
    ],
  },
  {
    agentKey: 'NangongYu',
    confidence: 'aproximada',
    summary:
      'Atordoadora Etérea de time de Anomalia. A passiva central dá Proficiência; os Abloom do Vibrato dependem do time e ficam de fora. Núcleo: Impacto +1 por ponto de Maestria inicial acima de 110 (sem teto, confirmado em 14/11/2026). Mindscapes do Prydwen: M1 RES de todos os atributos do inimigo -18%, M4 Proficiência +40. Golpe extra no combo dela: o Abloom do M6 (800% da Corrupção + 25% por stack de Vibrato: Modified, com 4 stacks). Fora: o +30% de atordoamento do M2 (o valor base do adicional não está no preset), o Disorder Polarity do M2 e o Abloom do M6 quando é uma anomalia de outro atributo ou de um colega.',
    effects: ({ core, mindscape }) => ({
      buffs: [
        buff('k.ap', 'Núcleo: Proficiência de Anomalia', 'anomProf', byCore([60, 70, 80, 90, 100, 110, 120], core)),
        ...ifM(mindscape, 1, [buff('k.m1', 'M1: RES de todos os atributos do inimigo -18%', 'resRed_', 0.18)]),
        ...ifM(mindscape, 4, [buff('k.m4', 'M4: Proficiência de Anomalia +40', 'anomProf', 40)]),
      ],
      conversions: [conv({ id: 'k.am_impact', label: 'Núcleo (Prodigious Idol): Impacto +1 por ponto de Maestria inicial acima de 110', ...linearConv('initial.anomMas', 110, 1, 1e9, 'c_impact') })],
    }),
    team: (ctx) => [...ifM(ctx.mindscape, 1, [buff('t.m1', 'Nangong Yu M1: RES de todos os atributos do inimigo -18%', 'resRed_', 0.18)])],
    extraRows: (ctx, who) => {
      // M6: Abloom extra quando os stacks de Vibrato: Modified são limpos. Ether: 800% da anomalia original (62,5) + 25% por stack (4): 562,5.
      if (who !== 'self' || ctx.mindscape < 6) return []
      return [{ id: 'k.m6_abloom', label: 'M6: Abloom extra (800% + 25% por stack, 4 stacks) da Corrupção', row: abloom('Abloom extra do M6 (Vibrato: Modified)', (ANOMALY_MULTIPLIER.ether ?? 62.5) * (8 + 0.25 * 4), 1) }]
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/nangong-yu' },
    ],
  },
  {
    agentKey: 'Norma',
    confidence: 'aproximada',
    summary:
      'Atordoadora de Fogo. Taxa Crít. inicial acima de 50% vira Dano Crít. (+1,7% por ponto, até 85%). Tech Divide aumenta o multiplicador de atordoamento do inimigo em até 30% (60% no M2, com 6% por stack). O núcleo também converte Sheer Force em ATK (1,25 por ponto, até 1.200). Mindscapes do Prydwen: M1 RES de todos os atributos do inimigo -15%, M2 Tech Divide 6% por stack. Golpe extra no combo dela: os mísseis do M6 (8 × 200% do ATK, 1 vez por rotação). Fora: o +30% de Dano/Daze das ogivas.',
    effects: ({ core, mindscape }) => ({
      buffs: [...ifM(mindscape, 1, [buff('k.m1', 'M1: RES de todos os atributos do inimigo -15%', 'resRed_', 0.15)])],
      conversions: [
        conv({ id: 'k.sf_atk', label: 'Núcleo: ATK +1,25 por ponto de Sheer Force (até 1.200)', ...linearConv('final.sheerForce', 0, 1.25, 1200, 'c_atk') }),
        conv({
          id: 'k.cr_cd',
          label: 'Núcleo: Dano Crít. +1,7% por 1% de Taxa Crít. inicial acima de 50% (até 85%)',
          ...linearConv('initial.crit_', 0.5, byCore([0.86, 1, 1.14, 1.28, 1.42, 1.56, 1.7], core), byCore([0.43, 0.5, 0.57, 0.64, 0.71, 0.78, 0.85], core), 'crit_dmg_'),
        }),
      ],
    }),
    team: (ctx) => [
      buff('t.stun', `Norma: Tech Divide (+${ctx.mindscape >= 2 ? 60 : 30}% de multiplicador de atordoamento)`, 'stunBonus_', ctx.mindscape >= 2 ? 0.6 : 0.3),
      ...ifM(ctx.mindscape, 1, [buff('t.m1', 'Norma M1: RES de todos os atributos do inimigo -15%', 'resRed_', 0.15)]),
    ],
    extraRows: (ctx, who) => {
      // M6: depois que um colega atordoa, mísseis de 200% do ATK a cada 0,75 s por 6 s (8 mísseis), no máximo a cada 30 s; contam como Ultimate.
      if (who !== 'self' || ctx.mindscape < 6) return []
      return [{ id: 'k.m6_missiles', label: 'M6: 8 mísseis de 200% do ATK (Dano de Ultimate), 1 vez por rotação', row: hit('Mísseis do M6 (8 × 200%)', 'ult', 1600, 1) }]
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/norma' },
    ],
  },
  {
    agentKey: 'Promeia',
    confidence: 'aproximada',
    summary:
      'Anomalia de Gelo. Maestria inicial acima de 150 vira Proficiência (+1,5 por ponto). Mindscapes do Prydwen: M2 Proficiência +40, M6 Dano de Anomalia e Disorder ignora 15% da RES. No combo dela: o Abloom por Trial by Cold (330% a 635% conforme o núcleo, +120% no M2, 2 por rotação), que ignora 40% de DEF (+20% no M1), e o Abloom especial de 200% do M6. O núcleo dá Dano de Abloom +0,35% por ponto de Maestria inicial acima de 150, para ela e para o time. O ignorar DEF do Abloom (40% do adicional, 60% com o M1) também vale para os colegas, só nos golpes de Abloom (hoje: Velina, Phoenix e o Abloom do M6 da Nangong Yu).',
    effects: ({ mindscape }) => ({
      buffs: [
        ...ifM(mindscape, 2, [buff('k.m2', 'M2: Proficiência de Anomalia +40', 'anomProf', 40)]),
        ...ifM(mindscape, 6, [buff('k.m6', 'M6: Dano de Anomalia e Disorder ignora 15% da RES', 'resIgn_', 0.15)]),
      ],
      conversions: [
        conv({ id: 'k.am_ap', label: 'Núcleo: +1,5 de Proficiência por ponto de Maestria inicial acima de 150', ...linearConv('initial.anomMas', 150, 1.5, 1000, 'c_anomProf') }),
        conv({ id: 'k.am_abloom', label: 'Núcleo: Dano de Abloom +0,35% por ponto de Maestria inicial acima de 150 (aplicado a todo o dano dela, que é quase só Abloom)', ...linearConv('initial.anomMas', 150, 0.0035, 1e9, 'dmg_') }),
      ],
    }),
    team: (_ctx, stat) => [buff('t.abloom', 'Promeia: Dano de Anomalia do time +0,35% por ponto de Maestria inicial dela acima de 150 (Abloom)', 'buff_anomaly_', 0.0035 * Math.max(0, stat('initial.anomMas') - 150))],
    teamRows: (ctx) => [
      // Adicional (Presumption of Guilt): o Abloom de qualquer colega ignora 40% de DEF; M1 mais 20%. Só nos golpes marcados como Abloom.
      { id: 't.abloom_def', label: `Promeia: Abloom do time ignora ${ctx.mindscape >= 1 ? 60 : 40}% de DEF`, row: { field: 'defIgn', match: { abloom: true }, value: 0.4 + (ctx.mindscape >= 1 ? 0.2 : 0) } },
    ],
    extraRows: (ctx, who) => {
      if (who !== 'self') return []
      // Núcleo: o final do EX gasta 1 Trial by Cold (até 2, ela entra com 2) e dá um Abloom de 330% a 635% (core A a F); M2 +120%.
      // Adicional: Presumption of Guilt faz o Abloom ignorar 40% de DEF; M1 mais 20%.
      const mult = byCore([3.3, 3.85, 4.35, 4.85, 5.35, 5.85, 6.35], ctx.core) * 100 + (ctx.mindscape >= 2 ? 120 : 0)
      const defIgn = 0.4 + (ctx.mindscape >= 1 ? 0.2 : 0)
      const out: { id: string; label: string; row: Omit<ComboRow, 'id'> }[] = [
        {
          id: 'k.abloom_trial',
          label: `Abloom por Trial by Cold: ${Math.round(mult)}% (2 por rotação), ignora ${Math.round(defIgn * 100)}% de DEF`,
          row: { ...abloom('Abloom: Trial by Cold', mult, 2), defIgn },
        },
      ]
      // M6: Abloom especial de multiplicador fixo de 200% (Gelo), no máximo a cada 15 s.
      if (ctx.mindscape >= 6) out.push({ id: 'k.m6_abloom', label: 'M6: Abloom especial de 200% (Gelo), 1 vez por rotação', row: { ...abloom('Abloom especial do M6 (200%)', 200, 1), defIgn } })
      return out
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/promeia' },
    ],
  },
  {
    agentKey: 'Pyrois',
    confidence: 'aproximada',
    summary: 'Atacante Etéreo. Com atordoador ou suporte no time, Dano Crít. +40%; no estado Sunflare (Ultimate Triumphant Return), Dano +40%. Mindscape do Prydwen: M1 Taxa Crít. +8% (os M4 e M6 estão ocultos no Prydwen).',
    effects: ({ mindscape }) => ({
      buffs: [buff('k.cd', 'Adicional: Dano Crít. +40%', 'crit_dmg_', 0.4), buff('k.sunflare', 'Núcleo: Dano +40% em Sunflare', 'dmg_', 0.4), ...ifM(mindscape, 1, [buff('k.m1', 'M1: Taxa Crít. +8%', 'crit_', 0.08)])],
      conversions: [],
    }),
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/pyrois' },
    ],
  },
  {
    agentKey: 'Sigrid',
    confidence: 'aproximada',
    summary: 'Atacante de Gelo. Aerial Patrol Spear dá Taxa Crít. +66%; com suporte ou atordoador no time, ATK +840 (nível 60) e Dano +15% contra Contaminação. Mindscapes do Prydwen: M1 ATK +25%, M2 PEN +24% (aplicado a todos os golpes), M4 Dano +18%. Golpes extras no combo dela: 100% do ATK (M1, 1 vez por rotação) e 80%/90%/100% do ATK por estágio (M6, 2 sequências por rotação).',
    effects: ({ mindscape }) => ({
      buffs: [
        buff('k.cr', 'Núcleo: Taxa Crít. +66% (Aerial Patrol Spear)', 'c_crit_', 0.66),
        buff('k.atk', 'Adicional: ATK +840', 'c_atk', 840),
        buff('k.dmg', 'Adicional: Dano +15% contra Contaminação', 'dmg_', 0.15),
        ...ifM(mindscape, 1, [buff('k.m1', 'M1: ATK +25%', 'c_atk_', 0.25)]),
        ...ifM(mindscape, 2, [buff('k.m2', 'M2: PEN +24% (Unbridled Spear e Converging Spear)', 'c_pen_', 0.24)]),
        ...ifM(mindscape, 4, [buff('k.m4', 'M4: Dano +18% (Aerial Patrol Spear)', 'dmg_', 0.18)]),
      ],
      conversions: [],
    }),
    extraRows: (ctx, who) => {
      // M1: um golpe final extra de 100% do ATK (Gelo) por sequência; M6: 80% / 90% / 100% do ATK nos golpes finais dos 3 estágios (270% por sequência completa, 2 por rotação).
      if (who !== 'self') return []
      const out: { id: string; label: string; row: Omit<ComboRow, 'id'> }[] = []
      if (ctx.mindscape >= 1) out.push({ id: 'k.m1_ice', label: 'M1: golpe final extra de 100% do ATK (Gelo), 1 vez por rotação', row: hit('Converging Spear: golpe extra do M1', 'basic', 100, 1) })
      if (ctx.mindscape >= 6) out.push({ id: 'k.m6_ice', label: 'M6: 80% + 90% + 100% do ATK (Gelo) por sequência de Converging Spear', row: hit('Converging Spear: golpes extras do M6', 'basic', 270, 2) })
      return out
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/sigrid' },
    ],
  },
  {
    agentKey: 'StarlightBilly',
    confidence: 'aproximada',
    summary: 'Ruptura Física: +0,1 de Sheer Force por ponto de HP, Dano Crít. +90% depois do Drive Suppression e +40% de dano em Cadeia, Ultimate e EX com 2 stacks de Starlight. Mindscapes do Prydwen: M1 ignora 18% da RES Física, M2 Ultimate e EX +50%, M4 Dano Crít. +16%, M6 Dano de Sheer +18%. Golpe extra no combo dele: 100% de Sheer Force por stack de Brilliant Starlight (M6, 4 stacks por rotação, estimativa). Fora: o Basic Full-Throttle do M2 e o +50% de Dano Crít. do follow-up do M2.',
    effects: ({ mindscape }) => ({
      buffs: [
        buff('k.cd', 'Núcleo: Dano Crít. +90% (Drive Suppression)', 'c_crit_dmg_', 0.9),
        buff('k.chain', 'Adicional: Cadeia +40% (2 stacks)', 'dmg_chain', 0.4),
        buff('k.ult', 'Adicional: Ultimate +40% (2 stacks)', 'dmg_ult', 0.4),
        buff('k.ex', 'Adicional: EX +40% (2 stacks)', 'dmg_exSpecial', 0.4),
        ...ifM(mindscape, 1, [buff('k.m1', 'M1: ignora 18% da RES Física', 'resIgn_', 0.18)]),
        ...ifM(mindscape, 2, [buff('k.m2_ult', 'M2: Ultimate +50%', 'dmg_ult', 0.5), buff('k.m2_ex', 'M2: EX Cool Wheelie +50%', 'dmg_exSpecial', 0.5)]),
        ...ifM(mindscape, 4, [buff('k.m4', 'M4: Dano Crít. +16% (2 stacks de 8%)', 'c_crit_dmg_', 0.16)]),
        ...ifM(mindscape, 6, [buff('k.m6', 'M6: Dano de Sheer +18% (Ultimate e Full-Throttle)', 'sheer_dmg_', 0.18)]),
      ],
      conversions: [conv({ id: 'k.hp_sf', label: 'Núcleo: +0,1 de Sheer Force por ponto de HP', ...linearConv('final.hp', 0, 0.1, 1e9, 'c_sheerForce') })],
    }),
    extraRows: (ctx, who) => {
      // M6: cada stack de Brilliant Starlight consumido (até 2 por Ultimate ou Full-Throttle) dá 100% de Sheer Force como dano Físico extra. Estimativa: 4 stacks por rotação (EX e Cadeia ×2 geram 1 cada).
      if (who !== 'self' || ctx.mindscape < 6) return []
      return [
        {
          id: 'k.m6_brilliant',
          label: 'M6: Brilliant Starlight, 100% de Sheer Force por stack (4 por rotação)',
          row: { label: 'Brilliant Starlight (M6)', kind: 'sheer', damageType: 'ult', attribute: 'agent', scaling: 'atk', multiplier: 100, count: 4 },
        },
      ]
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/billy-starlight' },
    ],
  },
  {
    agentKey: 'Sunna',
    confidence: 'aproximada',
    summary:
      'Suporte Física: o time ganha ATK igual a 30% do ATK inicial dela (até 1.050) e o multiplicador de atordoamento do inimigo sobe 30% (adicional, com Atacante ou mesma facção no time). Mindscapes do Prydwen: M1 DEF do inimigo -7% por stack (até 3), M2 ATK +10% do time, M4 Dano +18% do time. O Cat Gaze entra no combo como um golpe extra por rotação (150% do ATK se quem dispara é Ataque, 240% se é Anomalia; +200% / +300% no M2; sempre crítico com +80% de Dano Crít.; +50% de Dano no M6). No M6 a própria Sunna também dispara o Cat Gaze (regras de Ataque). No M6 ela também ganha crítico garantido e Dano Crít. +0,03% por ponto de ATK inicial (até 105%), como no estado Focused Creation (8 s após o EX, tratado como ativo).',
    effects: ({ mindscape }) => ({
      buffs: [...ifM(mindscape, 1, [buff('k.m1', 'M1: DEF do inimigo -21% (3 stacks de Cat Gaze)', 'defRed_', 0.21)]), ...ifM(mindscape, 2, [buff('k.m2', 'M2: ATK +10% (no Ether Veil)', 'c_atk_', 0.1)]), ...ifM(mindscape, 4, [buff('k.m4', 'M4: Dano +18% (Ultimate)', 'dmg_', 0.18)]), ...ifM(mindscape, 6, [buff('k.m6_cr', 'M6: Taxa Crít. garantida (Focused Creation)', 'crit_', 1)])],
      conversions: [
        conv({ id: 'k.atk', label: 'Núcleo: ATK +30% do ATK inicial (até 1.050)', ...linearConv('initial.atk', 0, 0.3, 1050, 'c_atk') }),
        // M6, Focused Creation (8s após o EX): crítico garantido e +0,03% de Dano Crít. por ponto de ATK inicial, até 105% (ZO: 0,0003 e 1,05).
        ...(mindscape >= 6 ? [conv({ id: 'k.m6_cd', label: 'M6: Dano Crít. +0,03% por ponto de ATK inicial (até 105%)', ...linearConv('initial.atk', 0, 0.0003, 1.05, 'crit_dmg_') })] : []),
      ],
    }),
    team: (ctx, stat) => [
      buff('t.atk', 'Sunna: ATK +30% do ATK inicial dela (até 1.050)', 'c_atk', Math.min(1050, 0.3 * stat('initial.atk'))),
      buff('t.stun', 'Sunna: +30% de multiplicador de atordoamento', 'stunBonus_', 0.3),
      ...ifM(ctx.mindscape, 1, [buff('t.m1', 'Sunna M1: DEF do inimigo -21% (3 stacks de Cat Gaze)', 'defRed_', 0.21)]),
      ...ifM(ctx.mindscape, 2, [buff('t.m2', 'Sunna M2: ATK +10% (no Ether Veil)', 'c_atk_', 0.1)]),
      ...ifM(ctx.mindscape, 4, [buff('t.m4', 'Sunna M4: Dano +18% (Ultimate)', 'dmg_', 0.18)]),
    ],
    extraRows: (ctx, who) => {
      // Cat's Gaze: dispara quando Ataque ou Anomalia acertam o alvo marcado; o dano conta como do agente que dispara.
      const m2 = ctx.mindscape >= 2
      const mult = who === 'self' ? 150 + (m2 ? 200 : 0) : who.specialty === 'attack' ? 150 + (m2 ? 200 : 0) : who.specialty === 'anomaly' ? 240 + (m2 ? 300 : 0) : 0
      if (!mult || (who === 'self' && ctx.mindscape < 6)) return []
      return [
        {
          id: 'k.cat_gaze',
          label: `Cat Gaze: ${mult}% do ATK, crítico garantido (+80% Dano Crít.)${ctx.mindscape >= 6 ? ', M6 +50% de Dano' : ''}`,
          row: { label: 'Cat Gaze (Sunna)', kind: 'standard', damageType: 'other', attribute: 'agent', scaling: 'atk', multiplier: mult, count: 1, crit: 1, critDmg: 0.8, ...(ctx.mindscape >= 6 ? { bonus: 0.5 } : {}) },
        },
      ]
    },
    sources: [
      { label: 'Texto do jogo (Zenless Optimizer, localização)', url: 'https://github.com/frzyc/genshin-optimizer/tree/master/libs/zzz/dm-localization' },
      { label: 'Prydwen (núcleo, adicional e mindscapes, 12/11/2026)', url: 'https://www.prydwen.gg/zenless/characters/sunna' },
    ],
  }
]

/**
 * Abloom dos agentes cujo combo vem das fichas do ZO (sem `rows` no preset). O Abloom é um golpe extra de anomalia: o
 * multiplicador é o da anomalia original (ANOMALY_MULTIPLIER) vezes uma razão do kit.
 * - Grace (Pulse Grenade): 560/280/700/50/70/28% da anomalia original por atributo, que dá ~350% do ATK em qualquer um.
 * - Burnice (EX, golpe pesado): 480/240/600/40/60/24%, ~300% do ATK.
 * - Vivian (Featherbloom): 6,15% (núcleo F) da anomalia original por 10 de Proficiência (Etéreo); M2 o bônus vai a 130% e ignora 15% da RES.
 * - Aria (3º golpe do Perfect Pitch): 27,5% (núcleo F) da anomalia original por 10 de Maestria inicial; +50% com o alvo atordoado.
 * A quantidade por rotação é uma estimativa (indicada no rótulo).
 */
export const ABLOOM_ROWS: Record<string, (ctx: KitCtx) => Row[]> = {
  Grace: () => [abloom('Abloom: Pulse Grenade (280% da Choque original, 1 por rotação)', (ANOMALY_MULTIPLIER.electric ?? 125) * 2.8, 1)],
  Burnice: () => [abloom('Abloom: EX, golpe pesado (600% da Queimadura original, 2 por rotação)', (ANOMALY_MULTIPLIER.fire ?? 50) * 6, 2)],
  Vivian: ({ core, mindscape }) => {
    const ratio = byCore([0.0307, 0.0359, 0.0411, 0.0463, 0.0515, 0.0565, 0.0615], core) / 10
    const per = ratio * (mindscape >= 2 ? 1.3 : 1)
    const ether = ANOMALY_MULTIPLIER.ether ?? 62.5
    const res = mindscape >= 2 ? { resIgn: 0.15 } : {}
    return [
      // Featherbloom: 220% + 20% por nível (440% no 12); no M4 sempre crita. Estimativa: 4 por rotação (1 Guard Feather cada).
      { ...hit('Basic Attack: Featherbloom (4 por rotação)', 'basic', 440, 4), ...(mindscape >= 4 ? { crit: 1 } : {}) },
      { ...abloom('Abloom: Featherbloom (por 10 de Proficiência, 4 por rotação)', ether, 4), scaleStat: 'anomProf', scalePer: per, ...res },
      // M6: Suspension gasta os Guard Feathers e dá um Abloom especial de até 5x (usei 3x, estimativa).
      ...(mindscape >= 6 ? [{ ...abloom('Abloom especial do M6 (Suspension, ~3x)', ether, 1), scaleStat: 'anomProf' as const, scalePer: per * 3, ...res }] : []),
    ]
  },
  Aria: ({ core }) => [
    {
      ...abloom('Abloom: Perfect Pitch, 3º golpe (por 10 de Maestria, +50% atordoado, 2 por rotação)', ANOMALY_MULTIPLIER.ether ?? 62.5, 2),
      scaleStat: 'anomMas' as const,
      scalePer: byCore([0.138, 0.16, 0.183, 0.206, 0.229, 0.252, 0.275], core) / 10,
      stunScale: 0.5,
    },
  ],
}

export const AGENT_PRESETS: Record<string, AgentPreset> = Object.fromEntries(PRESETS.map((p) => [p.agentKey, p]))
