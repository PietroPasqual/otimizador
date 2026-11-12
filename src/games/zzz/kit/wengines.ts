import { byPhase, type KitBuff, type WenginePassive } from './types'

/**
 * Passivas de W-Engine. Valores por refino (R1 a R5) do Zenless Optimizer (frzyc/genshin-optimizer, libs/zzz),
 * conferidos com a descrição do jogo. Só valem quando a especialidade do W-Engine é a do agente.
 * Condições com stacks consideram o máximo, que é o normal no meio do combate.
 */
const buff = (id: string, label: string, stat: KitBuff['stat'], value: number): KitBuff => ({ id, label, stat, value })

const PASSIVES: WenginePassive[] = [
  {
    wengineKey: 'HailstormShrine',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.crit_dmg', 'Dano Crít.', 'crit_dmg_', byPhase([0.5, 0.57, 0.65, 0.72, 0.8], phase)),
        buff('w.ice', 'Dano de Gelo (2 stacks, EX ou Anomalia)', 'dmg_ice', 2 * byPhase([0.2, 0.23, 0.26, 0.29, 0.32], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'SharpenedStinger',
    effects: ({ phase }) => ({
      buffs: [buff('w.phys', 'Dano Físico (3 stacks de Instinto Predatório)', 'dmg_physical', 3 * byPhase([0.12, 0.15, 0.18, 0.21, 0.24], phase))],
      conversions: [],
    }),
  },
  {
    wengineKey: 'TheBrimstone',
    effects: ({ phase }) => ({
      buffs: [buff('w.atk', 'ATK% em combate (8 stacks)', 'c_atk_', 8 * byPhase([0.035, 0.044, 0.052, 0.06, 0.07], phase))],
      conversions: [],
    }),
  },
  {
    wengineKey: 'OdeOfResurrectedWings',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.ap', 'Proficiência de Anomalia', 'c_anomProf', byPhase([96, 105, 115, 125, 135], phase)),
        buff('w.anom', 'Multiplicador de Anomalia (após Refringe)', 'buff_anomaly_', byPhase([0.2, 0.23, 0.26, 0.29, 0.32], phase)),
        buff('w.dmg', 'Dano (time, após Refringe)', 'dmg_', byPhase([0.3, 0.345, 0.39, 0.435, 0.48], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'BoisterousEchoes',
    effects: ({ phase }) => ({
      buffs: [buff('w.dmg', 'Dano (inimigo com Anomalia)', 'dmg_', byPhase([0.115, 0.132, 0.15, 0.167, 0.184], phase))],
      conversions: [],
    }),
  },
  {
    wengineKey: 'ElectroLipGloss',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.atk', 'ATK% em combate (inimigo com Anomalia)', 'c_atk_', byPhase([0.1, 0.115, 0.13, 0.145, 0.16], phase)),
        buff('w.dmg', 'Dano (inimigo com Anomalia)', 'dmg_', byPhase([0.15, 0.175, 0.2, 0.225, 0.25], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'CloudcleaveRadiance',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.res', 'Ignora RES Física', 'resIgn_', byPhase([0.2, 0.22, 0.24, 0.26, 0.28], phase)),
        buff('w.dmg', 'Dano (com Ether Veil ativo)', 'dmg_', byPhase([0.25, 0.287, 0.325, 0.362, 0.4], phase)),
        buff('w.cd', 'Dano Crít. (com Ether Veil ativo)', 'crit_dmg_', byPhase([0.25, 0.287, 0.325, 0.362, 0.4], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'JoyauDore',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.ap', 'Proficiência de Anomalia', 'c_anomProf', byPhase([70, 80, 90, 100, 110], phase)),
        buff('w.anom', 'Windswept e Vortex (2 stacks de EX)', 'buff_anomaly_', 2 * byPhase([0.07, 0.08, 0.09, 0.1, 0.11], phase)),
        buff('w.team_ap', 'Proficiência de Anomalia (time, 2 stacks)', 'c_anomProf', byPhase([60, 69, 78, 87, 96], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'PlumeOfRebirth',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.ap', 'Proficiência de Anomalia', 'c_anomProf', byPhase([90, 99, 108, 117, 126], phase)),
        buff('w.fire', 'Dano de Fogo (após Anomalia crítica)', 'dmg_fire', byPhase([0.4, 0.44, 0.48, 0.52, 0.56], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'DeepSeaVisitor',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.ice', 'Dano de Gelo', 'dmg_ice', byPhase([0.25, 0.315, 0.38, 0.445, 0.5], phase)),
        buff('w.crit', 'Taxa Crít. (básico de Gelo acerta)', 'crit_', byPhase([0.1, 0.125, 0.15, 0.175, 0.2], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'FusionCompiler',
    effects: ({ phase }) => ({
      buffs: [
        buff('w.atk', 'ATK%', 'atk_', byPhase([0.12, 0.15, 0.18, 0.21, 0.24], phase)),
        buff('w.ap', 'Proficiência de Anomalia (3 stacks)', 'c_anomProf', 3 * byPhase([25, 31, 37, 43, 50], phase)),
      ],
      conversions: [],
    }),
  },
  {
    wengineKey: 'WeepingGemini',
    effects: ({ phase }) => ({
      buffs: [buff('w.ap', 'Proficiência de Anomalia (4 stacks)', 'c_anomProf', 4 * byPhase([30, 34, 38, 42, 48], phase))],
      conversions: [],
    }),
  },
]

export const WENGINE_PASSIVES: Record<string, WenginePassive> = Object.fromEntries(PASSIVES.map((p) => [p.wengineKey, p]))
