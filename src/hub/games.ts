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
  /** cor de identidade do jogo (seletor de jogos, atalhos e guias da página inicial) */
  accent: string
  /** selo curto no banner, no estilo do jogo */
  tag: string
  /** texto do botão de entrada do banner */
  cta: string
  /** atalho extra no banner, ao lado do botão de entrada (o ZZZ leva direto ao otimizador) */
  extra?: { label: string; href: string }
  /** o que a página do jogo tem, numa frase */
  line: string
  /** arte principal do banner: um personagem recortado da arte original (scripts/build-home-banners.py) */
  art: string
  /** ícone oficial do jogo (96x96 WebP em public/home/icons/) usado no seletor de jogos, busca e abertura */
  icon: string
  /** página do jogo */
  href: string
  /** como o jogo chama o elenco e as duas faixas de raridade da tiragem (dourada e roxa) */
  noun: string
  five: string
  four: string
  /**
   * faixas de raridade do jeito do jogo, quando ele tem mais de duas (o Endfield tem 6★, 5★ e 4★, em vermelho,
   * amarelo e roxo): o banner mostra uma barra por faixa, na cor do jogo, em vez do dourado e roxo da tiragem
   */
  tiers?: { mark: string; color: string }[]
  /** data de lançamento (AAAA-MM-DD), para jogos que ainda vão sair: o banner mostra a data e a contagem */
  launch?: string
}

/** Lançamento global de Silver Palace (PC, PS5, iOS e Android), anunciado pela Elementa em 31/10/2026. */
export const SILVER_PALACE_LAUNCH = '2026-12-14'

const BASE = import.meta.env?.BASE_URL ?? '/'

export const GAMES: GameEntry[] = [
  {
    id: 'zzz',
    name: 'Zenless Zone Zero',
    short: 'ZZZ',
    accent: '#d4ff2a',
    tag: 'Guia + otimizador',
    cta: 'Entrar no ZZZ',
    extra: { label: 'Otimizador', href: '#/otimizar' },
    line: 'Build recomendada de cada agente e o otimizador de discos.',
    art: `${BASE}home/banner-zzz.webp`,
    icon: `${BASE}home/icons/zzz.webp`,
    href: '#/zzz',
    noun: 'agentes',
    five: 'de rank S',
    four: 'de rank A',
  },
  {
    id: 'silver-palace',
    name: 'Silver Palace',
    short: 'SP',
    accent: '#dcbb6c',
    tag: 'Edição do beta',
    cta: 'Entrar no palácio',
    line: 'Fichas dos personagens do beta e guias do jogo.',
    art: `${BASE}home/banner-silver-palace.webp`,
    icon: `${BASE}home/icons/silver-palace.webp`,
    href: '#/silver-palace',
    noun: 'personagens',
    five: 'de 5★',
    four: 'de 4★',
    launch: SILVER_PALACE_LAUNCH,
  },
  {
    id: 'endfield',
    name: 'Arknights: Endfield',
    short: 'EF',
    accent: '#fff200',
    tag: '// Talos-II',
    cta: 'Acessar terminal',
    line: 'Build, times e atributos de cada operador, e guias do combate.',
    art: `${BASE}home/banner-endfield.webp`,
    icon: `${BASE}home/icons/endfield.webp`,
    href: '#/endfield',
    noun: 'operadores',
    five: 'de 6★',
    four: 'de 5★ e 4★',
    tiers: [
      { mark: '6★', color: '#e5312b' },
      { mark: '5★', color: '#f2b600' },
      { mark: '4★', color: '#9a6bff' },
    ],
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    short: 'GI',
    accent: '#ebd08d',
    tag: 'Códice de Teyvat',
    cta: 'Entrar em Teyvat',
    line: 'Fichas, reações elementais, simulador de times e guias do Abismo.',
    art: `${BASE}home/banner-genshin.webp`,
    icon: `${BASE}home/icons/genshin.webp`,
    href: '#/genshin',
    noun: 'personagens',
    five: 'de 5★',
    four: 'de 4★',
  },
  {
    id: 'star-rail',
    name: 'Honkai: Star Rail',
    short: 'HSR',
    accent: '#38dcff',
    tag: 'Expresso Astral',
    cta: 'Embarcar no Expresso',
    line: 'Elenco, relíquias, cones de luz, calculadora de VEL e guias do endgame.',
    art: `${BASE}home/banner-star-rail.webp`,
    icon: `${BASE}home/icons/star-rail.webp`,
    href: '#/star-rail',
    noun: 'personagens',
    five: 'de 5★',
    four: 'de 4★',
  },
]

export const GAME_BY_ID: Record<string, GameEntry> = Object.fromEntries(GAMES.map((g) => [g.id, g]))
