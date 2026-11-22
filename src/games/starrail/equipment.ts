import type { HsrPath } from './meta'

/**
 * Relíquias de Caverna (4 peças), Ornamentos Planares (2 peças) e Cones de Luz de Honkai: Star Rail, em português.
 */

export interface HsrRelicInfo {
  icon: string
  kind: 'cavern' | 'planar'
  twoPiece: string
  fourPiece?: string
}

export interface HsrLightConeInfo {
  icon: string
  path: HsrPath
  rarity: 4 | 5
  source: string
  passive: string
}

export const RELICS = {
  // Relíquias de Caverna (4 peças)
  'Mergulhadora Pioneira de Águas Mortas': {
    icon: 'mergulhadora-pioneira',
    kind: 'cavern',
    twoPiece: 'Dano causado a inimigos com penalidades +12%.',
    fourPiece: 'Taxa Crítica +4%. Contra alvos com 2/3+ penalidades, ganha +8%/+12% Dano Crítico. Após o portador aplicar uma penalidade, esses bônus dobram por 1 turno (+8% Taxa e +24% Dano Crítico!).',
  },
  'Cavalaria de Ferro Contra a Praga': {
    icon: 'cavalaria-de-ferro',
    kind: 'cavern',
    twoPiece: 'Efeito de Quebra +16%.',
    fourPiece: 'Com >= 150% de Efeito de Quebra, o Dano de Quebra ignora 10% da DEF; com >= 250% de Efeito de Quebra, o Dano de Super Quebra ignora mais 15% da DEF (total 25% DEF ignorada!).',
  },
  'O Valente de Voo Rasante': {
    icon: 'valente-de-voo-rasante',
    kind: 'cavern',
    twoPiece: 'ATQ +12%.',
    fourPiece: 'Taxa Crítica +6%. Quando o portador usa Ataque Extra, o Dano da Perícia Suprema aumenta em +36% por 1 turno.',
  },
  'Poetisa do Colapso do Luto': {
    icon: 'poetisa-do-colapso',
    kind: 'cavern',
    twoPiece: 'Dano Quântico +10%.',
    fourPiece: 'Reduz a Velocidade do portador em 8%. Se a Velocidade antes da batalha for menor que 110 / 95, aumenta a Taxa Crítica do portador e de seu Memosprite em +20% / +32%!',
  },
  'Erudita Perdida na Erudição': {
    icon: 'erudita-perdida',
    kind: 'cavern',
    twoPiece: 'Taxa Crítica +8%.',
    fourPiece: 'Aumenta o Dano da Perícia e da Perícia Suprema em +20%. Após usar a Perícia Suprema, o próximo uso da Perícia causa mais +25% de Dano (total +45% na Perícia aprimorada!).',
  },
  'Revivendo o Sofrimento de Sacerdos': {
    icon: 'sofrimento-de-sacerdos',
    kind: 'cavern',
    twoPiece: 'Velocidade +6%.',
    fourPiece: 'Ao usar a Perícia ou Perícia Suprema em um único aliado, aumenta o Dano Crítico do alvo em +18% por 2 turnos (acumula até 2 vezes = +36% de Dano Crítico!).',
  },
  'Prisioneiro em Confinamento Profundo': {
    icon: 'prisioneiro-profundo',
    kind: 'cavern',
    twoPiece: 'ATQ +12%.',
    fourPiece: 'Para cada Dano Contínuo (DoT) diferente no alvo (até 3), o portador ignora 6% da DEF ao causar dano (total 18% de DEF ignorada!).',
  },
  'Grão-Duque das Chamas Incinerantes': {
    icon: 'grao-duque-chamas',
    kind: 'cavern',
    twoPiece: 'Dano de Ataque Extra +20%.',
    fourPiece: 'Quando o portador causa dano de Ataque Extra, aumenta o ATQ em +6% por acerto (máx. 8 acúmulos = +48% ATQ) por 3 turnos.',
  },
  'Cavaleiro do Palácio da Pureza': {
    icon: 'cavaleiro-da-pureza',
    kind: 'cavern',
    twoPiece: 'DEF +15%.',
    fourPiece: 'Aumenta o valor máximo dos Escudos criados pelo portador em +20%.',
  },
  'Mosqueteira do Trigo Selvagem': {
    icon: 'mosqueteira-trigo',
    kind: 'cavern',
    twoPiece: 'ATQ +12%.',
    fourPiece: 'Velocidade +6% e Dano de Ataque Básico +10% (excelente 2p+2p para Robin e suportes de ATQ).',
  },
  'Mensageira Atravessando o Hackerspace': {
    icon: 'mensageira-hackerspace',
    kind: 'cavern',
    twoPiece: 'Velocidade +6%.',
    fourPiece: 'Ao usar a Perícia Suprema em aliados, aumenta a Velocidade de todos os membros da equipe em +12% por 1 turno (não acumula).',
  },
  'Águia da Linha do Crepúsculo': {
    icon: 'aguia-do-crepusculo',
    kind: 'cavern',
    twoPiece: 'Dano de Vento +10%.',
    fourPiece: 'Após o portador usar a Perícia Suprema, sua própria ação é adiantada em +25% (o lendário "Set do Vento" para suportes ultrarrápidos como Pela e bateria de 0-ciclos!).',
  },

  // Ornamentos Planares (2 peças)
  'Izumo Gensei e Reino Divino de Takama': {
    icon: 'izumo-gensei',
    kind: 'planar',
    twoPiece: 'ATQ +12%. Se houver pelo menos outro aliado do mesmo Caminho na equipe, a Taxa Crítica do portador aumenta em +12% (ideal para Acheron e A Herta!).',
  },
  'Forja da Lanterna Kalpagni': {
    icon: 'forja-kalpagni',
    kind: 'planar',
    twoPiece: 'Velocidade +6%. Quando o portador atinge um inimigo com Fraqueza a Fogo, o Efeito de Quebra aumenta em +40% por 1 turno.',
  },
  'Duran, Dinastia dos Lobos Errantes': {
    icon: 'duran-lobos',
    kind: 'planar',
    twoPiece: 'Quando qualquer aliado usa Ataque Extra, o portador ganha 1 acúmulo de Mérito (máx. 5): cada acúmulo dá +5% Dano de Ataque Extra (+25%) e com 5 acúmulos ganha +25% Dano Crítico!',
  },
  'Coleção Serena do Domínio dos Ossos': {
    icon: 'dominio-dos-ossos',
    kind: 'planar',
    twoPiece: 'Vida Máxima +12%. Quando a Vida Máxima do portador é >= 5.000, aumenta o Dano Crítico do portador e de seu Memosprite em +28%!',
  },
  'Lushaka, os Mares Submersos': {
    icon: 'lushaka-mares',
    kind: 'planar',
    twoPiece: 'Taxa de Regeneração de Energia +5%. Se o portador não for o 1º personagem da equipe, aumenta o ATQ do 1º personagem (slot 1) em +12%!',
  },
  'Quilha Quebrada': {
    icon: 'quilha-quebrada',
    kind: 'planar',
    twoPiece: 'Resistência a Efeitos +10%. Com >= 30% de Resistência a Efeitos, todos os aliados ganham +10% de Dano Crítico (acumula entre vários suportes!).',
  },
  'Vonwacq Vivaz': {
    icon: 'vonwacq-vivaz',
    kind: 'planar',
    twoPiece: 'Taxa de Regeneração de Energia +5%. Com >= 120 de Velocidade, adianta a ação do portador em +40% imediatamente ao entrar em batalha.',
  },
  'Linha de Frente: Glamoth': {
    icon: 'glamoth',
    kind: 'planar',
    twoPiece: 'ATQ +12%. Com >= 135 / 160 de Velocidade, o portador causa +12% / +18% de Dano adicional.',
  },
  'Salsotto Inerte': {
    icon: 'salsotto-inerte',
    kind: 'planar',
    twoPiece: 'Taxa Crítica +8%. Com >= 50% de Taxa Crítica, o Dano da Perícia Suprema e dos Ataques Extras aumenta em +15%.',
  },
} satisfies Record<string, HsrRelicInfo>

export const LIGHT_CONES = {
  'Ao Longo da Margem Transitória': {
    icon: 'margem-transitoria',
    path: 'Inexistência',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Acheron)',
    passive: '+36% Dano Crítico. Ao acertar um inimigo, aplica a penalidade Miragem (gerando +1 acúmulo extra de Sonho Retalhado para Acheron!), aumentando o Dano causado em +24% e o Dano da Perícia Suprema em mais +24%.',
  },
  'Onde os Sonhos Devem Repousar': {
    icon: 'sonhos-devem-repousar',
    path: 'Destruição',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Vaga-lume)',
    passive: '+60% Efeito de Quebra. Ao causar Dano de Quebra, aplica Destroçado no alvo por 2 turnos: o inimigo sofre +24% de Dano de Quebra adicional e perde 20% de Velocidade.',
  },
  'Eu Me Aventuro para Caçar': {
    icon: 'aventuro-para-cacar',
    path: 'Caça',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Feixiao)',
    passive: '+15% Taxa Crítica. Ao lançar um Ataque Extra, ganha até 2 acúmulos que fazem a Perícia Suprema ignorar +27% de DEF por acúmulo (total 54% de DEF ignorada!).',
  },
  'Tornar as Despedidas Mais Belas': {
    icon: 'despedidas-mais-belas',
    path: 'Recordação',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Castorice)',
    passive: '+30% Vida Máxima. Quando o portador ou seu Memosprite perde Vida, ganha Flor da Morte (ignora 30% da DEF por 2 turnos); quando o Memosprite desaparece, adianta a ação do portador em +12%.',
  },
  'Em Direção ao Inalcançável': {
    icon: 'direcao-ao-inalcancavel',
    path: 'Erudição',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de A Herta)',
    passive: '+12% Taxa Crítica. Após usar a Perícia Suprema, aumenta o Dano da Perícia e da Suprema em +60% por 3 turnos; se a Suprema custou >= 140 de Energia, regenera imediatamente +1 Ponto de Perícia!',
  },
  'Uma Ascensão Aterrada': {
    icon: 'ascensao-aterrada',
    path: 'Harmonia',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Sunday)',
    passive: 'Ao usar Perícia ou Suprema em 1 aliado, o portador regenera 6 de Energia e o aliado ganha até 3 acúmulos de +15% de Dano (+45% total). A cada 2 usos em aliados, regenera imediatamente +1 Ponto de Perícia!',
  },
  'Noite Iluminada': {
    icon: 'noite-iluminada',
    path: 'Harmonia',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Robin)',
    passive: 'Cada ataque de aliado gera +3% de Regeneração de Energia (até +15%). Ao usar a Perícia Suprema, o portador ganha +48% de ATQ e todos os aliados causam +24% de Dano por 1 turno.',
  },
  'Meu Passado no Espelho': {
    icon: 'passado-no-espelho',
    path: 'Harmonia',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Ruan Mei)',
    passive: '+60% Efeito de Quebra. Ao usar a Perícia Suprema, todos os aliados causam +24% de Dano por 3 turnos e regenera +1 Ponto de Perícia (se >= 150% Efeito de Quebra), além de dar +10 de Energia a todos no início de cada onda.',
  },
  'Destino Inerentemente Injusto': {
    icon: 'destino-injusto',
    path: 'Preservação',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Aventurine)',
    passive: '+40% DEF. Ao conceder escudo, ganha +40% Dano Crítico; quando o Ataque Extra do portador acerta, tem 100% de chance base de aumentar o Dano recebido pelo inimigo em +10% (e conta como debuff para Acheron!).',
  },
  'Perfume Que Permanece Verdadeiro': {
    icon: 'perfume-verdadeiro',
    path: 'Abundância',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Lingsha)',
    passive: '+60% Efeito de Quebra. Após usar a Perícia Suprema, aplica Desgraça nos inimigos por 2 turnos, aumentando o Dano recebido por eles em +10% (sobe para +18% se o portador tiver >= 150% Efeito de Quebra!).',
  },
  'Você Só Precisa de Paciência': {
    icon: 'so-precisa-de-paciencia',
    path: 'Inexistência',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Kafka)',
    passive: '+24% Dano e até +14,4% Velocidade após ataques. Aplica a penalidade Erosão (um DoT de Raio extra que ajuda a fechar 3 DoTs no conjunto Prisioneiro!).',
  },
  'Recordação Reforjada': {
    icon: 'recordacao-reforjada',
    path: 'Inexistência',
    rarity: 5,
    source: 'Salto Limitado (Assinatura de Cisne Negro)',
    passive: '+40% Taxa de Acerto de Efeito. Ao causar dano a inimigos com Queimadura, Choque, Sangramento ou Cisalhamento de Vento, acumula +5% ATQ e +7,2% DEF ignorada por DoT diferente (até +20% ATQ e 28,8% DEF ignorada!).',
  },
  'Na Queda de um Aeon': {
    icon: 'queda-de-um-aeon',
    path: 'Destruição',
    rarity: 5,
    source: 'Loja da Herta (100% Gratuito S5)',
    passive: 'Cada ataque acumula +16% de ATQ (até +64% ATQ no S5) e, ao quebrar a fraqueza de um inimigo, aumenta o Dano causado em +24% por 2 turnos.',
  },
  'Percorrendo o Mar Estelar': {
    icon: 'mar-estelar',
    path: 'Caça',
    rarity: 5,
    source: 'Loja da Herta (100% Gratuito S5)',
    passive: '+16% Taxa Crítica (mais +16% extra contra inimigos com <= 50% de Vida!) e +40% ATQ por 2 turnos após abater um inimigo.',
  },
  'Cálculo Incessante': {
    icon: 'calculo-incessante',
    path: 'Erudição',
    rarity: 5,
    source: 'Loja da Herta (100% Gratuito S5)',
    passive: '+12% ATQ, +8% ATQ extra por inimigo atingido (até 5 alvos = +40% ATQ) e +16% Velocidade quando atinge 3+ alvos.',
  },
  'Boa Noite e Durma Bem': {
    icon: 'boa-noite-durma-bem',
    path: 'Inexistência',
    rarity: 4,
    source: 'Salto (4★ S5)',
    passive: 'Para cada penalidade no inimigo (até 3), o portador causa +24% de Dano adicional (+72% de Dano total no S5 — excelente para Acheron e Kafka!).',
  },
  'Determinação Brilha Como Gotas de Suor': {
    icon: 'gotas-de-suor',
    path: 'Inexistência',
    rarity: 4,
    source: 'Salto (4★ S5)',
    passive: 'Ao atingir inimigos sem a marca, reduz a DEF do alvo em -16% por 1 turno — permite que até o Ataque Básico de Pela gere debuffs para Acheron!',
  },
  'Olhos da Presa': {
    icon: 'olhos-da-presa',
    path: 'Inexistência',
    rarity: 4,
    source: 'Salto (4★ S5)',
    passive: '+40% Taxa de Acerto de Efeito e +48% de Dano Contínuo (DoT) no S5 — melhor 4★ para Cisne Negro.',
  },
  'Dança! Dança! Dança!': {
    icon: 'danca-danca-danca',
    path: 'Harmonia',
    rarity: 4,
    source: 'Salto (4★ S5)',
    passive: 'O lendário cone 4★ de speedrun: sempre que o portador usa a Perícia Suprema, adianta a ação de TODOS os aliados em +24% (S5)!',
  },
  'Memórias do Passado': {
    icon: 'memorias-do-passado',
    path: 'Harmonia',
    rarity: 4,
    source: 'Salto (4★ S5)',
    passive: '+56% Efeito de Quebra e regenera +8 de Energia extra ao atacar (essencial para fechar a Suprema de 3 turnos de Ruan Mei!).',
  },
  'Para a Jornada do Amanhã': {
    icon: 'jornada-do-amanha',
    path: 'Harmonia',
    rarity: 4,
    source: 'Loja da Herta / Evento (Gratuito S5)',
    passive: '+32% ATQ para o portador e +30% de Dano causado após usar a Perícia Suprema — melhor opção gratuita para Robin.',
  },
  'Troca Equivalente': {
    icon: 'troca-equivalente',
    path: 'Abundância',
    rarity: 4,
    source: 'Salão Esquecido (100% Gratuito S5)',
    passive: 'No início do turno do portador, regenera +16 de Energia para um aliado aleatório cuja Energia esteja abaixo de 50% (motor secreto de Gallagher para abastecer Robin!).',
  },
  'O Que É Real?': {
    icon: 'o-que-e-real',
    path: 'Abundância',
    rarity: 4,
    source: 'Salão Esquecido (100% Gratuito S5)',
    passive: '+48% Efeito de Quebra e cura o portador ao usar Ataque Básico — excelente cone gratuito para Gallagher e Lingsha.',
  },
  'Tendência do Mercado Universal': {
    icon: 'mercado-universal',
    path: 'Preservação',
    rarity: 4,
    source: 'Salto (4★ S5)',
    passive: '+32% DEF; quando o portador é atingido, tem 120% de chance base de aplicar Queimadura no atacante — gera cargas extras de Perícia Suprema para Acheron no turno dos inimigos!',
  },
  'Vitória em um Piscar de Olhos': {
    icon: 'piscar-de-olhos',
    path: 'Recordação',
    rarity: 4,
    source: 'Salão Esquecido (100% Gratuito S5)',
    passive: '+24% Dano Crítico para o portador; quando o Memosprite usa uma habilidade em aliados, todos os aliados causam +16% de Dano por 3 turnos.',
  },
} satisfies Record<string, HsrLightConeInfo>

export type HsrRelicName = keyof typeof RELICS
export type HsrLightConeName = keyof typeof LIGHT_CONES
