/**
 * Jogos cadastrados no site. A página inicial mostra um cartão por jogo, e o cartão leva só à página do jogo, que
 * tem o resto (guias, personagens e, quando existe, o otimizador). Para cadastrar outro jogo, acrescente um item aqui
 * e a seção dele em `src/Root.tsx`.
 */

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
  /** página do jogo */
  href: string
  /** o que a página do jogo tem, no selo do cartão */
  offers: string
  facts: [string, string][]
}

const BASE = import.meta.env?.BASE_URL ?? '/'

export const GAMES: GameEntry[] = [
  {
    id: 'zzz',
    name: 'Zenless Zone Zero',
    short: 'ZZZ',
    tagline: 'Build recomendada de cada agente e o otimizador: puxe a conta pelo UID, veja a nota de cada build e encontre os discos que dão mais dano.',
    status: 'Otimizador completo',
    accent: '#d4ff2a',
    art: ['Miyabi', 'Ellen', 'Jane'].map((k) => `${BASE}zzz/agents/${k}.webp`),
    href: '#/zzz',
    offers: 'Guias e otimizador',
    facts: [
      ['Agentes', '62'],
      ['Ferramentas', 'Avaliador e otimizador de discos'],
    ],
  },
  {
    id: 'silver-palace',
    name: 'Silver Palace',
    short: 'SP',
    tagline: 'Fichas dos 15 personagens do beta e guias de sistemas: ressonância, times, equipamentos e gacha.',
    status: 'Lançamento em 14/12/2026',
    accent: '#c8d3e6',
    art: ['munin', 'cinderella', 'red-rose'].map((k) => `${BASE}silverpalace/art/${k}.webp`),
    href: '#/silver-palace',
    offers: 'Guias e personagens',
    facts: [
      ['Personagens', '15'],
      ['Plataformas', 'PC, PS5, iOS e Android'],
    ],
  },
]

export const GAME_BY_ID: Record<string, GameEntry> = Object.fromEntries(GAMES.map((g) => [g.id, g]))
