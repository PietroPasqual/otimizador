import { ROSTER, type RosterGame } from './roster'

export type SearchKind = 'tool' | 'character' | 'guide'
export type SearchGameFilter = 'all' | RosterGame

export interface SearchItem {
  id: string
  kind: SearchKind
  game: RosterGame
  gameLabel: string
  title: string
  subtitle: string
  href: string
  badge?: string
  img?: string
  keywords: string
}

const GAME_LABELS: Record<RosterGame, string> = {
  zzz: 'Zenless Zone Zero',
  'silver-palace': 'Silver Palace',
  endfield: 'Arknights: Endfield',
}

const TOOLS: Omit<SearchItem, 'keywords'>[] = [
  {
    id: 'tool:zzz-eval',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Avaliar builds (ZZZ)',
    subtitle: 'Importe seu UID e veja a nota de 0 a 200%, W-Engines e Mindscapes',
    href: '#/avaliar',
    badge: 'Ferramenta',
  },
  {
    id: 'tool:zzz-opt',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Otimizador de discos (ZZZ)',
    subtitle: 'Solver exato para achar a melhor combinação de 6 Drive Discs',
    href: '#/otimizar',
    badge: 'Ferramenta',
  },
  {
    id: 'tool:zzz-discs',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Inventário de Discos (ZZZ)',
    subtitle: 'Potencial por agente, criação/edição manual e importação JSON',
    href: '#/discos',
    badge: 'Ferramenta',
  },
  {
    id: 'tool:zzz-agents',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Agentes de Zenless Zone Zero',
    subtitle: 'Fichas, builds, rotação, W-Engines e metas dos 62 agentes',
    href: '#/zzz/agentes',
    badge: 'Catálogo',
  },
  {
    id: 'tool:sp-chars',
    kind: 'tool',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Personagens de Silver Palace',
    subtitle: 'Fichas, Motives, Implementos, Epifanias e times do elenco',
    href: '#/silver-palace/personagens',
    badge: 'Catálogo',
  },
  {
    id: 'tool:ef-ops',
    kind: 'tool',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Operadores de Arknights: Endfield',
    subtitle: 'Builds, armas, sets T4, skills e rotações dos 34 operadores',
    href: '#/endfield/operadores',
    badge: 'Catálogo',
  },
  {
    id: 'tool:ef-teams',
    kind: 'tool',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Times de Arknights: Endfield',
    subtitle: 'Catálogo completo de 32 times por elemento e opções econômicas',
    href: '#/endfield/times',
    badge: 'Catálogo',
  },
]

const GUIDES: Omit<SearchItem, 'keywords'>[] = [
  // ZZZ
  {
    id: 'guide:zzz:primeiros-passos',
    kind: 'guide',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Primeiros passos em Zenless Zone Zero',
    subtitle: 'Especialidades, energia, Chain Attack, Habilidade Adicional e ordem de upgrade',
    href: '#/zzz/guias/primeiros-passos',
    badge: 'Guia',
  },
  {
    id: 'guide:zzz:discos-e-sets',
    kind: 'guide',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Drive Discs e catálogo dos 30 sets',
    subtitle: 'Slots 1–6, regra 4p + 2p, catálogo de conjuntos e quem recomenda cada set',
    href: '#/zzz/guias/discos-e-sets',
    badge: 'Guia',
  },
  {
    id: 'guide:zzz:anomalia-e-dano',
    kind: 'guide',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Dano, Crítico, PEN, Anomalia e Disorder',
    subtitle: 'Ruptura (Sheer), PEN Ratio vs DEF, Maestria, Proficiência e Abloom',
    href: '#/zzz/guias/anomalia-e-dano',
    badge: 'Guia',
  },
  {
    id: 'guide:zzz:como-usar-o-otimizador',
    kind: 'guide',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Como usar o otimizador e ler sua nota',
    subtitle: 'UID, benchmark 100%, solver exato em Web Workers e potencial de discos',
    href: '#/zzz/guias/como-usar-o-otimizador',
    badge: 'Guia',
  },
  // Silver Palace
  {
    id: 'guide:sp:visao-geral',
    kind: 'guide',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Silver Palace: o que é e como funciona',
    subtitle: 'Visão geral do combate, reatores, trocas e progressão',
    href: '#/silver-palace/guias/visao-geral',
    badge: 'Guia',
  },
  {
    id: 'guide:sp:estilos-e-identidades',
    kind: 'guide',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Estilos de Combate, Identidades e Atributos',
    subtitle: 'As três classificações dos personagens e como combinar no time',
    href: '#/silver-palace/guias/estilos-e-identidades',
    badge: 'Guia',
  },
  {
    id: 'guide:sp:ressonancia',
    kind: 'guide',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Ressonância: os sete efeitos',
    subtitle: 'Ignis, Glacies, Fulmen, Gravitas, Radiatio, Alba e Ferrugo',
    href: '#/silver-palace/guias/ressonancia',
    badge: 'Guia',
  },
  {
    id: 'guide:sp:montagem-de-time',
    kind: 'guide',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Montagem de time (Silver Palace)',
    subtitle: 'Como equilibrar DPS, quebra, suporte e ressonância no quarteto',
    href: '#/silver-palace/guias/montagem-de-time',
    badge: 'Guia',
  },
  {
    id: 'guide:sp:equipamentos',
    kind: 'guide',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Equipamentos: Implementos, Epifania e Catalisadores',
    subtitle: 'Sistema de equipamento + catálogo completo de Implementos e Epifanias',
    href: '#/silver-palace/guias/equipamentos',
    badge: 'Guia',
  },
  {
    id: 'guide:sp:gacha',
    kind: 'guide',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Gacha: Revelações, taxas e garantia',
    subtitle: 'Taxas, pity, garantia e planejamento de recursos no beta',
    href: '#/silver-palace/guias/gacha',
    badge: 'Guia',
  },
  // Endfield
  {
    id: 'guide:ef:primeiros-passos',
    kind: 'guide',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Primeiros passos (Endfield)',
    subtitle: 'As quatro habilidades, SP do time, raridade, atributos e classes',
    href: '#/endfield/guias/primeiros-passos',
    badge: 'Guia',
  },
  {
    id: 'guide:ef:elementos-e-reacoes',
    kind: 'guide',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Elementos, infusões e reações',
    subtitle: 'Arts Burst, Shatter, Melt, Combustion, Electrification e Corrosion',
    href: '#/endfield/guias/elementos-e-reacoes',
    badge: 'Guia',
  },
  {
    id: 'guide:ef:combate-e-rotacao',
    kind: 'guide',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Combate, combos e rotação',
    subtitle: 'Cadeia de combos, gestão de SP, Stagger e janelas de Ultimate',
    href: '#/endfield/guias/combate-e-rotacao',
    badge: 'Guia',
  },
  {
    id: 'guide:ef:equipamentos-e-artificing',
    kind: 'guide',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Equipamentos, sets T4 e Artificing',
    subtitle: 'Catálogo completo dos 16 sets T4, peças e quais operadores usam cada set',
    href: '#/endfield/guias/equipamentos-e-artificing',
    badge: 'Guia',
  },
  {
    id: 'guide:ef:armas-e-essencias',
    kind: 'guide',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Armas, atributos e Essências',
    subtitle: 'Catálogo das 72 armas (6★, 5★ e 4★), tipos de arma e Essências',
    href: '#/endfield/guias/armas-e-essencias',
    badge: 'Guia',
  },
  {
    id: 'guide:ef:times',
    kind: 'guide',
    game: 'endfield',
    gameLabel: GAME_LABELS.endfield,
    title: 'Times e sinergias (Endfield)',
    subtitle: 'Times gratuitos para começar e composições de ponta por elemento',
    href: '#/endfield/guias/times',
    badge: 'Guia',
  },
]

export function normalizeQuery(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

const CHARACTER_ITEMS: SearchItem[] = ROSTER.map((r) => {
  const gameLabel = GAME_LABELS[r.game]
  const roleLabel = r.game === 'zzz' ? 'Agente' : r.game === 'endfield' ? 'Operador' : 'Personagem'
  return {
    id: `char:${r.game}:${r.id}`,
    kind: 'character',
    game: r.game,
    gameLabel,
    title: r.name,
    subtitle: `${roleLabel} · ${gameLabel}`,
    href: r.href,
    badge: r.mark,
    img: r.img,
    keywords: normalizeQuery(`${r.name} ${r.id} ${r.mark} ${roleLabel} ${gameLabel}`),
  }
})

export const SEARCH_INDEX: SearchItem[] = [
  ...TOOLS.map((t) => ({ ...t, keywords: normalizeQuery(`${t.title} ${t.subtitle} ${t.gameLabel} ${t.badge ?? ''}`) })),
  ...GUIDES.map((g) => ({ ...g, keywords: normalizeQuery(`${g.title} ${g.subtitle} ${g.gameLabel} ${g.badge ?? ''}`) })),
  ...CHARACTER_ITEMS,
]

const KIND_WEIGHT: Record<SearchKind, number> = {
  tool: 3,
  character: 2,
  guide: 1,
}

export function searchCatalog(query: string, gameFilter: SearchGameFilter = 'all', limit = 24): SearchItem[] {
  const pool = gameFilter === 'all' ? SEARCH_INDEX : SEARCH_INDEX.filter((i) => i.game === gameFilter)
  const norm = normalizeQuery(query)
  if (!norm) {
    // Atalhos rápidos iniciais: ferramentas + primeiros guias
    const quick = pool.filter((i) => i.kind !== 'character')
    return quick.slice(0, Math.min(limit, 14))
  }
  const tokens = norm.split(/\s+/).filter(Boolean)
  const scored: { item: SearchItem; score: number }[] = []
  for (const item of pool) {
    const titleNorm = normalizeQuery(item.title)
    if (!tokens.every((t) => item.keywords.includes(t))) continue
    let score = KIND_WEIGHT[item.kind]
    if (titleNorm === norm) score += 100
    else if (titleNorm.startsWith(norm)) score += 60
    else if (tokens.every((t) => titleNorm.includes(t))) score += 35
    else if (tokens.some((t) => titleNorm.startsWith(t))) score += 20
    scored.push({ item, score })
  }
  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title, 'pt-BR'))
  return scored.slice(0, limit).map((s) => s.item)
}
