export interface HsrExternalLink {
  site: string
  what: string
  url: string
}

export const ROSTER_LINKS: HsrExternalLink[] = [
  {
    site: 'Prydwen Institute (HSR)',
    what: 'Tier lists separadas para Memória do Caos, Pura Ficção e Sombra Apocalíptica + cálculos de DPS',
    url: 'https://www.prydwen.gg/star-rail/',
  },
  {
    site: 'Fribbels Star Rail Optimizer',
    what: 'Otimizador de relíquias, pontuação de builds e simulador de combate por UID',
    url: 'https://fribbels.github.io/hsr-optimizer',
  },
  {
    site: 'Enka.Network (HSR)',
    what: 'Geração de cartões de showcase dos personagens exibidos no seu perfil do jogo',
    url: 'https://enka.network/?hsr',
  },
  {
    site: 'StarRailRes',
    what: 'Repositório comunitário de dados estruturados e ícones oficiais de Honkai: Star Rail',
    url: 'https://github.com/Mar-7th/StarRailRes',
  },
]
