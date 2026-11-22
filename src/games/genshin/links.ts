export interface GiExternalLink {
  site: string
  what: string
  url: string
}

export const ROSTER_LINKS: GiExternalLink[] = [
  {
    site: 'KeqingMains (KQM)',
    what: 'Guias técnicos detalhados, frames de rotação e tabelas de Recarga de Energia em inglês',
    url: 'https://keqingmains.com',
  },
  {
    site: 'Enka.Network',
    what: 'Cartões de showcase de personagens e consulta de builds pela UID do jogo',
    url: 'https://enka.network',
  },
  {
    site: 'Akasha System',
    what: 'Leaderboards de qualidade de artefatos e cálculo de DPS das suas builds via UID',
    url: 'https://akasha.cv',
  },
  {
    site: 'Genshin Optimizer',
    what: 'Calculadora avançada de combinações de artefatos para o inventário da sua conta',
    url: 'https://frzyc.github.io/genshin-optimizer/',
  },
]
