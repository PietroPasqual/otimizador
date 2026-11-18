/**
 * Jogos cadastrados no Helper. A página inicial mostra um banner por jogo, e o banner leva só à página do jogo, que tem
 * o resto (guias, personagens e, quando existe, o otimizador). Para cadastrar outro jogo:
 * 1. acrescente um item aqui e o elenco dele em `src/hub/roster.ts` (o teste `roster.test.ts` confere);
 * 2. crie a seção do jogo em `src/Root.tsx`;
 * 3. dê ao banner e às cartas o visual do jogo (`.home-poster-<id>` e `.g-<id>`) em `src/hub/hub.css`.
 */
export interface GameEntry {
  id: string
  name: string
  /** sigla curta, no canto das cartas da tiragem */
  short: string
  /** o que a página do jogo tem, numa frase */
  line: string
  /** arte do banner (caminhos dentro de `public/`) */
  art: string[]
  /** página do jogo */
  href: string
  /** como o jogo chama o elenco e as duas raridades */
  noun: string
  five: string
  four: string
}

const BASE = import.meta.env?.BASE_URL ?? '/'

export const GAMES: GameEntry[] = [
  {
    id: 'zzz',
    name: 'Zenless Zone Zero',
    short: 'ZZZ',
    line: 'Build recomendada de cada agente e o otimizador de discos.',
    art: ['Miyabi', 'Ellen', 'Jane'].map((k) => `${BASE}zzz/agents/${k}.webp`),
    href: '#/zzz',
    noun: 'agentes',
    five: 'de rank S',
    four: 'de rank A',
  },
  {
    id: 'silver-palace',
    name: 'Silver Palace',
    short: 'SP',
    line: 'Fichas dos personagens do beta e guias do jogo, que lança em 14 de dezembro.',
    art: ['munin', 'cinderella', 'red-rose'].map((k) => `${BASE}silverpalace/art/${k}.webp`),
    href: '#/silver-palace',
    noun: 'personagens',
    five: 'de 5★',
    four: 'de 4★',
  },
]

export const GAME_BY_ID: Record<string, GameEntry> = Object.fromEntries(GAMES.map((g) => [g.id, g]))
