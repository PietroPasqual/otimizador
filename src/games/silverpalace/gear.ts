/**
 * Implementos (sets de 4 peças com stats fixos) e Epifanias (1 por personagem) recomendados nas fichas.
 * O efeito está traduzido e resumido; os nomes ficam em inglês, como no jogo.
 */

export interface GearInfo {
  /** stat principal do set (Implementos) ou da Epifania */
  main: string
  effect: string
  /** nível da Epifania (Implementos não têm nível a subir: já vêm no máximo) */
  level?: number
}

export const IMPLEMENTS = {
  Elitism: {
    main: 'Bônus de Dano +8%',
    effect: '+8% de dano. Com Bônus de Dano acima de 30%, cada Habilidade dá 1 acúmulo de Lightning: +12,5% de Bônus de Atordoamento por 14 s (até 2).',
  },
  'Hey, Jack': {
    main: 'Bônus de Atordoamento +25%',
    effect: '+25% de Bônus de Atordoamento. Acima de 100%, ataque básico acertado dá 1 acúmulo de All In e esquiva perfeita dá 3: +3% de dano carregado cada, por 8 s (até 3).',
  },
  'Cogs of the City': {
    main: 'Exploração de Quebra +60',
    effect: '+60 de Exploração de Quebra. Acima de 200, cada ataque carregado dá +25% de Bônus de Atordoamento por 14 s.',
  },
  "Retainer's Code": {
    main: 'HP +12%',
    effect: '+12% de HP. Com Eficiência de Ultimate acima de 150%, os outros membros do time ganham +6% de dano.',
  },
  "Queen's Divine Right": {
    main: 'Eficiência de Ultimate +15%',
    effect: '+15% de Eficiência de Ultimate. Com Multiplicador de Amplitude acima de 150%, os outros membros ganham +18% de Multiplicador de Amplitude.',
  },
  'To Serve and Protect': {
    main: 'Multiplicador de Amplitude +42%',
    effect: '+42% de Multiplicador de Amplitude. Com Coeficiente de Amplitude acima de 50%, ganha Thunderous Fury: mais +42% de Multiplicador de Amplitude.',
  },
  'Illusion of Life': {
    main: 'Coeficiente de Amplitude +15%',
    effect: '+15% de Coeficiente de Amplitude. Acima de 50%, cada Habilidade dá +8% de ATK por 8 s (até 2).',
  },
  'City Grime Alliance': {
    main: 'Dano do time do mesmo atributo',
    effect: 'Todos do time com o mesmo Atributo de Reator do portador causam +8% de dano.',
  },
  'Embers and Flame': {
    main: 'Taxa Crít. +15%',
    effect: '+15% de Taxa Crít. Acima de 70%, cada Ultimate dá +15% de dano de ataque básico por 16 s.',
  },
  'The Hunter and the Hunted': {
    main: 'ATK +12%',
    effect: '+12% de ATK. Com Eficiência de Ultimate acima de 150%, mais +12% de ATK.',
  },
  'Hippocratic Oath': {
    main: 'Bônus de Cura +12%',
    effect: '+12% de Bônus de Cura. Com Eficiência de Ultimate acima de 150%, os outros membros ganham +8% de ATK.',
  },
  'The Pre-Argent Light': {
    main: 'Eficiência de Ultimate +15%',
    effect: '+15% de Eficiência de Ultimate. Com Dano Crít. acima de 150%, os outros membros ganham +18% de Dano Crít.',
  },
} satisfies Record<string, GearInfo>

export const EPIPHANIES = {
  'Farewell, Chivalrous Age': {
    level: 60,
    main: 'ATK +24%',
    effect: '+100 de Exploração de Quebra. Ataques básicos dão acúmulos de Chivalrous Dream; com 5, ativa Fearless Blade: +50% de Bônus de Atordoamento por 8 s. Esquivar ou aparar dá os 5 de uma vez.',
  },
  'Villainous Crown': {
    level: 70,
    main: 'Exploração de Quebra +130',
    effect: '+25% de Bônus de Atordoamento. Cada 1% acima de 100% vira 0,64% de ATK (máx. 36%).',
  },
  'The Count of the Cavern': {
    level: 20,
    main: 'Exploração de Quebra +100',
    effect: '+60 de Exploração de Quebra. Cada ponto acima de 180 vira 0,3% de Bônus de Atordoamento (máx. 60%).',
  },
  'The Cursed Hound': {
    level: 40,
    main: 'Exploração de Quebra +100',
    effect: '+60 de Exploração de Quebra. Cada ponto acima de 180 vira 0,2% de ATK (máx. 40%).',
  },
  'White Beast of the Deep': {
    level: 60,
    main: 'Exploração de Quebra +120',
    effect: '+60 de Exploração de Quebra. Cada ponto acima de 180 vira 0,15% de Bônus de Dano (máx. 30%).',
  },
  'The Red Shoes': {
    level: 60,
    main: 'Eficiência de Ultimate +30%',
    effect: '+20% de Eficiência de Ultimate. Cada dano de Ultimate dá ao time 1 acúmulo de Sanguine Step: +14% de Dano Crít. por 40 s (até 3, ou seja, +42%).',
  },
  'Resurrected Monstrosity': {
    level: 60,
    main: 'Eficiência de Ultimate +30%',
    effect: '+20% de Eficiência de Ultimate. Assalto Tático, Habilidade e Ultimate guardam acúmulos de Testing Records (até 3); o próximo aliado a usar Assalto Tático gasta um e ganha +41,5% de Multiplicador de Amplitude por 16 s.',
  },
  'Killing That Which You Love': {
    level: 60,
    main: 'ATK +24%',
    effect: '+10% de dano Glacies. Ataques básicos e Habilidades dão até 10 acúmulos de +1,5% de dano Glacies; com 10, a próxima Ultimate Glacies aplica 100 de ressonância Glacies no alvo.',
  },
  'Bloodline Feud': {
    level: 70,
    main: 'Bônus de Dano +19,5%',
    effect: '+15% de Coeficiente de Amplitude. Cada 1% acima de 50% vira 2,5% de Multiplicador de Amplitude (máx. 125%).',
  },
  'The Fall of the House of Rot': {
    level: 40,
    main: 'Bônus de Dano +15%',
    effect: '+15% de Coeficiente de Amplitude. Cada 1% acima de 50% vira 0,8% de ATK (máx. 40%).',
  },
  'Vengeance From the Void': {
    level: 60,
    main: 'Bônus de Dano +18%',
    effect: '+24% de ATK e Thunderclap: até +22% de dano conforme o HP perdido; com Thunderous Fury ativo, conta pelo HP máximo (sempre os 22%).',
  },
  'Death of a Clerk': {
    level: 60,
    main: 'ATK +24%',
    effect: '+10% de dano Radiatio. Cada dano causado dá 1 acúmulo de Fatal Shadow: +25% de Dano Crít. por 10 s (até 5).',
  },
  Cinderella: {
    level: 60,
    main: 'ATK +24%',
    effect: '+80% de dano de ataque básico. Cada 1% de Taxa Crít. acima de 100% vira 0,8% de ATK. Básicos marcam o alvo com Miracle Fade, e acertar alvo marcado dá +40% de dano carregado por 4 s.',
  },
  'Until Death Do Us Part': {
    level: 60,
    main: 'ATK +24%',
    effect: '+10% de dano Ignis. Cada tipo de ataque que causa dano ativa Lovelark: o próximo golpe de outro tipo causa +30%.',
  },
  'The Sword in Silvernia': {
    level: 60,
    main: 'Bônus de Dano +18%',
    effect: '+15% de Taxa Crít. Cada 1% acima de 50% vira 2,5% de Dano Crít. (máx. 125%).',
  },
  'The Destined Death': {
    level: 20,
    main: 'Bônus de Dano +15%',
    effect: '+15% de Taxa Crít. Cada 1% acima de 50% vira 0,8% de ATK (máx. 40%).',
  },
  'The Morgue Street Murder': {
    level: 60,
    main: 'ATK +24%',
    effect: '+15% de dano Gravitas. Assalto Tático dá Black Cat (+13% de dano Gravitas por 16 s); a cada 3 Habilidades, 1 acúmulo de Crimson Mask (até 2). Na Ultimate, cada um soma +8% àquele golpe (máx. 24%).',
  },
  'The Barber of Meadow': {
    level: 60,
    main: 'HP +24%',
    effect: '+20% de Eficiência de Ultimate. Causar dano fora de campo dá ao time acúmulos de Aria: +2% de dano por 40 s (até 5).',
  },
  'The Priest and the Bread Thief': {
    level: 60,
    main: 'HP +24%',
    effect: '+16% de Bônus de Cura. Depois de curar, os outros membros ganham Dano Crít. (6% do Dano Crít. do portador + 16%, máx. 42%) por 30 s.',
  },
  "The Castaway's Tale": {
    level: 70,
    main: 'HP +26%',
    effect: '+16% de Bônus de Cura. Depois de curar, os outros membros ganham Multiplicador de Amplitude (6% do Multiplicador do portador + 16%, máx. 42%) por 30 s.',
  },
  'Diamond Necklace': {
    level: 20,
    main: 'HP +20%',
    effect: '+20% de HP. Com Eficiência de Ultimate acima de 140%, curar dá ao time +25% de Dano Crít. por 30 s.',
  },
  'The Last Leaf': {
    level: 40,
    main: 'HP +20%',
    effect: '+20% de HP. Com Eficiência de Ultimate acima de 140%, curar dá ao time +25% de Multiplicador de Amplitude por 30 s.',
  },
  'Return From the Underworld': {
    level: 60,
    main: 'Eficiência de Ultimate +30%',
    effect: '+20% de Eficiência de Ultimate. Assalto Tático dá +10% de Bônus de Cura por 6 s; cada cura dá ao alvo acúmulos de +2% de ATK por 36 s (até 6).',
  },
  'Song of the Paladin': {
    level: 60,
    main: 'HP +24%',
    effect: '+20% de HP. Dar escudo ativa Kite Shield: a próxima Ultimate causa +20% de dano (dura 4 s).',
  },
  'The Metamorphosis': {
    level: 40,
    main: 'Eficiência de Ultimate +25%',
    effect: '+25% de Eficiência de Ultimate. Todos do time com o mesmo atributo do portador ganham +50% de Multiplicador de Amplitude.',
  },
  'The Tragedy of Man': {
    level: 60,
    main: 'Eficiência de Ultimate +30%',
    effect: '+20% de Eficiência de Ultimate. Depois da Ultimate, o time ganha +10% de dano Fulmen por 40 s.',
  },
  'The Price of Safe Passage': {
    level: 70,
    main: 'Eficiência de Ultimate +32,5%',
    effect: '+25% de Eficiência de Ultimate. A cada 100 de ATK do portador, o time do mesmo atributo ganha +1% de ATK (máx. 30%).',
  },
  'Flattery and Honesty': {
    level: 60,
    main: 'Eficiência de Ultimate +30%',
    effect: '+20% de Eficiência de Ultimate. Ao disparar um Efeito de Ressonância, cada 1% de Coeficiente de Amplitude do portador vira 0,1% de dano para o time por 40 s (máx. 10%).',
  },
  'Frustrations of Youth': {
    level: 20,
    main: 'Eficiência de Ultimate +25%',
    effect: '+25% de Eficiência de Ultimate. Todos do time com o mesmo atributo do portador ganham +50% de Dano Crít.',
  },
  "The Hero's Shoulder": {
    level: 60,
    main: 'Eficiência de Ultimate +30%',
    effect: '+25% de Eficiência de Ultimate. O time do mesmo atributo ganha dano desse atributo (25% do bônus do portador + 5%, máx. 10%).',
  },
} satisfies Record<string, GearInfo>

export type ImplementName = keyof typeof IMPLEMENTS
export type EpiphanyName = keyof typeof EPIPHANIES
