/**
 * Jogos cadastrados no site. A página inicial mostra um cartão por jogo, com atalhos para o que ele tem: o
 * otimizador de builds e/ou as páginas de guias e personagens. Para cadastrar outro jogo, acrescente um item aqui e
 * a seção dele em `src/Root.tsx`.
 */
export interface GameLink {
  label: string
  href: string
  /** o que a página faz, em uma linha */
  hint: string
  kind: 'optimizer' | 'guides'
}

export interface GameEntry {
  id: string
  name: string
  /** sigla curta para o selo do cartão */
  short: string
  tagline: string
  /** situação do jogo ou do conteúdo, em poucas palavras */
  status: string
  /** cor de destaque do cartão */
  accent: string
  /** arte do cartão (caminhos dentro de `public/`), ou nenhuma para usar a capa tipográfica */
  art: string[]
  /** página principal do jogo */
  href: string
  links: GameLink[]
  facts: [string, string][]
}

const BASE = import.meta.env?.BASE_URL ?? '/'

export const GAMES: GameEntry[] = [
  {
    id: 'zzz',
    name: 'Zenless Zone Zero',
    short: 'ZZZ',
    tagline: 'Puxe a conta pelo UID, veja a nota de cada agente e encontre a combinação de Drive Discs que dá mais dano.',
    status: 'Otimizador completo',
    accent: '#d4ff2a',
    art: ['Miyabi', 'Ellen', 'Jane'].map((k) => `${BASE}zzz/agents/${k}.webp`),
    href: '#/avaliar',
    links: [
      { label: 'Avaliar builds', href: '#/avaliar', hint: 'Nota de SSS a D e onde está o maior ganho', kind: 'optimizer' },
      { label: 'Otimizar', href: '#/otimizar', hint: 'Busca exata da melhor build de discos', kind: 'optimizer' },
      { label: 'Discos', href: '#/discos', hint: 'Inventário com o potencial de cada disco', kind: 'optimizer' },
    ],
    facts: [
      ['Agentes', '62'],
      ['Ferramentas', 'Avaliador e otimizador'],
    ],
  },
  {
    id: 'silver-palace',
    name: 'Silver Palace',
    short: 'SP',
    tagline: 'Fichas dos 15 personagens do beta, tier list e guias de sistemas: ressonância, times, equipamentos e gacha.',
    status: 'Lançamento em 14/12/2026',
    accent: '#c8d3e6',
    art: [],
    href: '#/silver-palace',
    links: [
      { label: 'Personagens', href: '#/silver-palace/personagens', hint: 'Kit, rotação, implementos e parceiros', kind: 'guides' },
      { label: 'Tier list', href: '#/silver-palace/tier-list', hint: 'Do S ao C, com o motivo de cada lugar', kind: 'guides' },
      { label: 'Guias', href: '#/silver-palace/guias', hint: 'Sistemas do jogo explicados em português', kind: 'guides' },
    ],
    facts: [
      ['Personagens', '15'],
      ['Plataformas', 'PC, PS5, iOS e Android'],
    ],
  },
]

export const GAME_BY_ID: Record<string, GameEntry> = Object.fromEntries(GAMES.map((g) => [g.id, g]))
