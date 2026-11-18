/**
 * Jogos cadastrados no site. A página inicial mostra um pôster por jogo, e o pôster leva só à página do jogo, que tem
 * o resto (guias, personagens e, quando existe, o otimizador). Para cadastrar outro jogo, acrescente um item aqui, a
 * seção dele em `src/Root.tsx` e o visual do pôster (`.home-poster-<id>`) em `src/hub/hub.css`.
 */
export interface GameEntry {
  id: string
  name: string
  /** o que a página do jogo tem, numa frase */
  line: string
  /** arte do pôster (caminhos dentro de `public/`) */
  art: string[]
  /** página do jogo */
  href: string
}

const BASE = import.meta.env?.BASE_URL ?? '/'

export const GAMES: GameEntry[] = [
  {
    id: 'zzz',
    name: 'Zenless Zone Zero',
    line: 'Build recomendada de cada agente e o otimizador de discos.',
    art: ['Miyabi', 'Ellen', 'Jane'].map((k) => `${BASE}zzz/agents/${k}.webp`),
    href: '#/zzz',
  },
  {
    id: 'silver-palace',
    name: 'Silver Palace',
    line: 'Fichas dos 15 personagens do beta e guias do jogo, que lança em 14 de dezembro.',
    art: ['munin', 'cinderella', 'red-rose'].map((k) => `${BASE}silverpalace/art/${k}.webp`),
    href: '#/silver-palace',
  },
]

export const GAME_BY_ID: Record<string, GameEntry> = Object.fromEntries(GAMES.map((g) => [g.id, g]))
