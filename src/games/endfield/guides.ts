/**
 * Guias de Arknights: Endfield, escritos por nós em português a partir do site oficial e dos guias do Endfield Hub,
 * Prydwen e Icy Veins (as regras de infusão e reação batem nas três fontes).
 */

import { STARTER_TEAMS, TEAM_PER_ELEMENT } from './teams'

export interface GuideSection {
  title: string
  body: string[]
  list?: string[]
  /** times (pelo nome) mostrados no fim da seção */
  teams?: string[]
}

export interface Guide {
  slug: string
  title: string
  lead: string
  sections: GuideSection[]
}

export const GUIDES: Guide[] = [
  {
    slug: 'primeiros-passos',
    title: 'Primeiros passos',
    lead: 'Como funcionam o time, as quatro habilidades de cada operador e o SP que o time divide.',
    sections: [
      {
        title: 'O jogo',
        body: [
          'Arknights: Endfield é um RPG de ação em 3D da GRYPHLINE e da Hypergryph, no mesmo universo de Arknights. Saiu no mundo todo em 22/01/2026, para PC, PS5, iOS e Android, e está na versão 1.6.',
          'Você controla um operador de cada vez num time de quatro, e troca entre eles durante a luta. Além do combate, o jogo tem uma parte de construção de fábricas (o AIC), que não entra nestes guias.',
        ],
      },
      {
        title: 'As quatro habilidades',
        body: ['Todo operador tem o mesmo esqueleto, e quase toda build gira em volta de fazer as quatro peças conversarem:'],
        list: [
          'Ataque básico: a sequência de golpes termina num Final Strike, que em muitos kits é o que ativa o combo de alguém.',
          'Habilidade de batalha: gasta SP, o recurso que o time inteiro divide. É aqui que a maioria dos operadores aplica infusões e debuffs.',
          'Habilidade combo: não se usa a qualquer hora. Ela fica disponível quando a condição do operador acontece (um Final Strike, uma infusão no inimigo, um Solidificado) e depois entra em recarga.',
          'Ultimate: usa a energia que o operador acumula lutando. Algumas ultimates são baratas e saem toda hora, outras são o momento de explosão da rotação.',
        ],
      },
      {
        title: 'SP: a moeda do time',
        body: [
          'Como o SP é dividido, quem gasta muito precisa de alguém que devolva. Por isso as Vanguardas (Akekuri, Alesh, Arclight, Pogranichnik, Camille) aparecem em tantos times: elas recuperam SP com combos e ultimates, e o set Frontiers transforma essa recuperação em dano para o time todo.',
          'Na ficha de cada operador há a ordem sugerida para subir as habilidades. Ela vem das simulações do Endfield Hub e serve como ponto de partida.',
        ],
      },
      {
        title: 'Raridade e classes',
        body: [
          'Os operadores são 4★, 5★ ou 6★. Os 4★ e 5★ não são só para o começo: Antal, Akekuri, Chen Qianyu e Perlica aparecem em times de ponta. O Endministrator, o protagonista, é um 6★ gratuito.',
          'As seis classes são Vanguarda, Guarda, Atacante, Conjurador, Defensor e Suporte. A classe diz o papel geral, mas o que decide o time é o elemento e o que o kit aplica no inimigo.',
        ],
      },
    ],
  },
  {
    slug: 'elementos-e-reacoes',
    title: 'Elementos, infusões e reações',
    lead: 'O que acontece quando um golpe elemental acerta: infusões, Arts Burst, as quatro reações e o lado Físico.',
    sections: [
      {
        title: 'Infusões',
        body: [
          'Golpes de Calor, Crio, Elétrico e Natureza (os elementos Arts) deixam uma infusão no inimigo, do mesmo elemento. Infusões do mesmo elemento se acumulam até 4, e cada acúmulo novo do mesmo elemento causa um Arts Burst, uma explosão pequena.',
          'Muitos operadores consomem esses acúmulos: Laevatain absorve infusão de Calor, Last Rite precisa de 3 acúmulos Crio, Typhoeus consome infusão de Natureza no ar. Por isso o time costuma ter alguém que aplica e alguém que consome.',
        ],
      },
      {
        title: 'Reações',
        body: [
          'Quando um elemento Arts acerta um inimigo que já tem infusão de outro elemento, acontece uma reação. A reação é a do elemento que chegou por último:',
        ],
        list: [
          'Calor sobre outra infusão: Combustão, dano de Calor ao longo do tempo.',
          'Crio sobre outra infusão: Solidificação, o alvo congela e para de agir.',
          'Elétrico sobre outra infusão: Eletrificação, o alvo toma mais dano Arts.',
          'Natureza sobre outra infusão: Corrosão, a resistência do alvo cai com o tempo.',
        ],
      },
      {
        title: 'O lado Físico',
        body: [
          'Dano Físico não deixa infusão. Ele acumula Vulnerável no inimigo (até 4 acúmulos), e esses acúmulos são gastos pelos efeitos Físicos: Lift (joga o inimigo para cima), Knock Down (derruba), Crush (um golpe forte que consome os acúmulos) e Breach (debuff de Pogranichnik, um multiplicador separado da Suscetibilidade).',
          'Os dois lados se encontram no Shatter: um golpe Físico num inimigo Solidificado quebra o gelo e causa dano extra. É a base do time Ice Crusher, em que Alesh Solidifica e o Endministrator quebra.',
        ],
      },
      {
        title: 'Suscetibilidade, Amp e Weaken',
        body: [
          'Além das reações, os suportes mexem em multiplicadores diferentes, e misturar tipos rende mais do que repetir o mesmo:',
        ],
        list: [
          'Suscetibilidade: o inimigo toma mais dano de um tipo (Físico, Arts ou um elemento).',
          'Amp: o time causa mais dano de um elemento.',
          'Weaken: o inimigo causa menos dano.',
          'Link: o próximo golpe forte (habilidade de batalha ou ultimate) causa mais dano.',
        ],
      },
    ],
  },
  {
    slug: 'times',
    title: 'Times para começar',
    lead: 'Times de quatro sugeridos pelo Endfield Hub: os que usam operadores fáceis de conseguir e uma sugestão por elemento.',
    sections: [
      {
        title: 'Para quem não gasta',
        body: [
          'Estes times usam quase só operadores 4★ e 5★, além do Endministrator, que é gratuito. São um bom ponto de partida e continuam úteis quando os 6★ chegam, trocando uma peça de cada vez.',
        ],
        teams: STARTER_TEAMS,
      },
      {
        title: 'Um time por elemento',
        body: ['Se você já tem um 6★ e quer montar em volta do elemento dele, estes são os times que o Endfield Hub sugere para cada um:'],
        teams: Object.values(TEAM_PER_ELEMENT),
      },
    ],
  },
]

export const GUIDE_BY_SLUG: Record<string, Guide> = Object.fromEntries(GUIDES.map((g) => [g.slug, g]))
