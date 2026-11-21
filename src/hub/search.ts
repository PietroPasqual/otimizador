import { ROSTER, type RosterGame } from './roster'
import { normSearch } from './text'

export type SearchKind = 'tool' | 'character' | 'guide' | 'item'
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
  /** Termo opcional pré-preenchido na busca da página de destino ao abrir o item. */
  prefill?: string
  keywords: string
}

const GAME_LABELS: Record<RosterGame, string> = {
  zzz: 'Zenless Zone Zero',
  'silver-palace': 'Silver Palace',
  endfield: 'Arknights: Endfield',
}

/** Ferramentas e catálogos (também na página inicial). */
export const TOOLS: Omit<SearchItem, 'keywords'>[] = [
  {
    id: 'tool:zzz-eval',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Avaliar builds (ZZZ)',
    subtitle: 'Importe seu UID e veja a nota de 0 a 200%, W-Engines, Mindscapes e card PNG',
    href: '#/avaliar',
    badge: 'Ferramenta',
  },
  {
    id: 'tool:zzz-opt',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Otimizador de discos (ZZZ)',
    subtitle: 'Solver exato para achar a melhor combinação de 6 Drive Discs e comparar builds',
    href: '#/otimizar',
    badge: 'Ferramenta',
  },
  {
    id: 'tool:zzz-discs',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'Inventário de Discos (ZZZ)',
    subtitle: 'Potencial por agente, filtro para reciclar, ações em lote e importação JSON',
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
    id: 'tool:zzz-wengines',
    kind: 'tool',
    game: 'zzz',
    gameLabel: GAME_LABELS.zzz,
    title: 'W-Engines de Zenless Zone Zero',
    subtitle: 'Catálogo interativo de W-Engines com assinatura, stats e agentes que recomendam',
    href: '#/zzz/w-engines',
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
    id: 'tool:sp-times',
    kind: 'tool',
    game: 'silver-palace',
    gameLabel: GAME_LABELS['silver-palace'],
    title: 'Planejador de Times (Silver Palace)',
    subtitle: 'Simulador de quarteto com orçamento de 14 pontos de Reator, buffs e sinergias',
    href: '#/silver-palace/times',
    badge: 'Ferramenta',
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
    subtitle: 'Simulador interativo de 4 operadores com reações Arts + catálogo de 32 times',
    href: '#/endfield/times',
    badge: 'Ferramenta',
  },
]

/** Guias dos três jogos, só título, resumo e link (também na página inicial). */
export const GUIDES: Omit<SearchItem, 'keywords'>[] = [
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
  return normSearch(s)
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

let extendedPromise: Promise<SearchItem[]> | null = null

/**
 * Carrega sob demanda o índice estendido de equipamentos, W-Engines, sets, armas e times
 * para manter o bundle inicial da Home leve.
 */
export function loadExtendedCatalog(): Promise<SearchItem[]> {
  if (!extendedPromise) {
    extendedPromise = Promise.all([
      import('../games/zzz/sets'),
      import('../games/zzz/data'),
      import('../games/zzz/assets'),
      import('../games/endfield/equipment'),
      import('../games/endfield/teams'),
      import('../games/endfield/meta'),
      import('../games/silverpalace/gear'),
    ]).then(([zzzSets, zzzData, zzzAssets, efEquip, efTeams, efMeta, spGear]) => {
      const items: SearchItem[] = []

      // ZZZ Drive Disc Sets
      for (const s of zzzSets.DISC_SETS) {
        items.push({
          id: `item:zzz:set:${s.key}`,
          kind: 'item',
          game: 'zzz',
          gameLabel: GAME_LABELS.zzz,
          title: s.name,
          subtitle: `Drive Disc · ${s.fourSummary}`,
          href: '#/zzz/guias/discos-e-sets',
          badge: 'Set ZZZ',
          img: zzzAssets.discSetImage(s.key) ?? undefined,
          prefill: s.name,
          keywords: normalizeQuery(`${s.name} ${s.key} ${s.fourSummary} drive disc disco set zzz`),
        })
      }

      // ZZZ W-Engines
      for (const w of zzzData.WENGINES) {
        const spec = zzzData.SPECIALTY_LABELS[w.type] ?? w.type
        items.push({
          id: `item:zzz:wengine:${w.key}`,
          kind: 'item',
          game: 'zzz',
          gameLabel: GAME_LABELS.zzz,
          title: w.name,
          subtitle: `W-Engine ${w.rarity} · ${spec} · Base ${w.baseValue}`,
          href: '#/zzz/w-engines',
          badge: `W-Engine ${w.rarity}`,
          img: zzzAssets.wengineImage(w.key) ?? undefined,
          prefill: w.name,
          keywords: normalizeQuery(`${w.name} ${w.key} w-engine wengine motor ${w.rarity} ${spec} ${w.secondStat} zzz`),
        })
      }

      // Endfield Armas
      for (const w of efEquip.WEAPONS_CATALOG) {
        const typeLabel = efMeta.WEAPONS[w.type] ?? w.type
        items.push({
          id: `item:ef:weapon:${w.slug}`,
          kind: 'item',
          game: 'endfield',
          gameLabel: GAME_LABELS.endfield,
          title: w.name,
          subtitle: `Arma ${w.rarity}★ · ${typeLabel} · ${w.passiveName}`,
          href: '#/endfield/guias/armas-e-essencias',
          badge: `${w.rarity}★ Arma`,
          img: efEquip.weaponImageOf(w.name),
          prefill: w.name,
          keywords: normalizeQuery(`${w.name} ${w.slug} ${typeLabel} ${w.sub} ${w.sec} ${w.passiveName} ${w.passiveR1} arma weapon endfield`),
        })
      }

      // Endfield Sets T4
      for (const s of efEquip.GEAR_SETS) {
        const pieceNames = s.pieces.map((p) => p.name).join(' ')
        items.push({
          id: `item:ef:gear:${s.slug}`,
          kind: 'item',
          game: 'endfield',
          gameLabel: GAME_LABELS.endfield,
          title: s.name,
          subtitle: `Set T4 Lv.${s.level} · ${s.manufacturer} · ${s.effect}`,
          href: '#/endfield/guias/equipamentos-e-artificing',
          badge: 'Set T4',
          img: efEquip.gearImageOf(s.slug, s.pieces[0].slot),
          prefill: s.name,
          keywords: normalizeQuery(`${s.name} ${s.slug} ${s.manufacturer} ${s.effect} ${pieceNames} set equipamento gear t4 endfield`),
        })
      }

      // Endfield Times
      for (const t of efTeams.TEAMS) {
        const elLabel = efMeta.ELEMENTS[t.element]?.label ?? t.element
        const memberSlugs = t.members.map(([slug]) => slug).join(' ')
        items.push({
          id: `item:ef:team:${t.name}`,
          kind: 'item',
          game: 'endfield',
          gameLabel: GAME_LABELS.endfield,
          title: t.name,
          subtitle: `Time ${elLabel} · ${t.why}`,
          href: '#/endfield/times',
          badge: `Time ${elLabel}`,
          prefill: t.name,
          keywords: normalizeQuery(`${t.name} ${elLabel} ${memberSlugs} ${t.why} time squad composicao endfield`),
        })
      }

      // Silver Palace Implementos
      for (const [name, info] of Object.entries(spGear.IMPLEMENTS)) {
        items.push({
          id: `item:sp:impl:${name}`,
          kind: 'item',
          game: 'silver-palace',
          gameLabel: GAME_LABELS['silver-palace'],
          title: name,
          subtitle: `Implemento · ${info.main} · ${info.effect}`,
          href: '#/silver-palace/guias/equipamentos',
          badge: 'Implemento',
          prefill: name,
          keywords: normalizeQuery(`${name} ${info.main} ${info.effect} implemento set equipamento silver palace`),
        })
      }

      // Silver Palace Epifanias
      for (const [name, info] of Object.entries(spGear.EPIPHANIES)) {
        items.push({
          id: `item:sp:epiph:${name}`,
          kind: 'item',
          game: 'silver-palace',
          gameLabel: GAME_LABELS['silver-palace'],
          title: name,
          subtitle: `Epifania${info.level ? ` Lv.${info.level}` : ''} · ${info.main} · ${info.effect}`,
          href: '#/silver-palace/guias/equipamentos',
          badge: 'Epifania',
          prefill: name,
          keywords: normalizeQuery(`${name} ${info.main} ${info.effect} epifania epiphany equipamento silver palace`),
        })
      }

      return items
    })
  }
  return extendedPromise
}

const KIND_WEIGHT: Record<SearchKind, number> = {
  tool: 3,
  character: 2,
  item: 1.5,
  guide: 1,
}

export function searchCatalog(
  query: string,
  gameFilter: SearchGameFilter = 'all',
  limit = 24,
  extraItems: readonly SearchItem[] = [],
): SearchItem[] {
  const all = extraItems.length ? [...SEARCH_INDEX, ...extraItems] : SEARCH_INDEX
  const pool = gameFilter === 'all' ? all : all.filter((i) => i.game === gameFilter)
  const norm = normalizeQuery(query)
  if (!norm) {
    // Atalhos rápidos iniciais: ferramentas + primeiros guias
    const quick = pool.filter((i) => i.kind === 'tool' || i.kind === 'guide')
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

/* ---------- buscas recentes: os últimos itens abertos pela busca, guardados só neste navegador */

const RECENT_KEY = 'helper:recent-search'
export const RECENT_MAX = 5

type MiniStorage = Pick<Storage, 'getItem' | 'setItem'>

function safeLocal(): MiniStorage | null {
  try {
    return window.localStorage
  } catch {
    return null
  }
}

/** Ids dos itens abertos por último (o mais recente primeiro). Sem armazenamento disponível, devolve lista vazia. */
export function readRecent(storage: MiniStorage | null = safeLocal()): string[] {
  if (!storage) return []
  try {
    const v = JSON.parse(storage.getItem(RECENT_KEY) ?? '[]')
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').slice(0, RECENT_MAX) : []
  } catch {
    return []
  }
}

/** Registra um item aberto: vai para o topo, sem repetir, e a lista guarda no máximo 5. */
export function recordRecent(id: string, storage: MiniStorage | null = safeLocal()): string[] {
  const next = [id, ...readRecent(storage).filter((x) => x !== id)].slice(0, RECENT_MAX)
  try {
    storage?.setItem(RECENT_KEY, JSON.stringify(next))
  } catch {
    // armazenamento cheio ou bloqueado: a busca continua funcionando, só sem recentes
  }
  return next
}

/**
 * Resultados da busca com o campo vazio: primeiro os itens abertos por último (que ainda existem e são do jogo
 * filtrado), depois os atalhos rápidos de sempre, sem repetir.
 */
export function quickWithRecent(recentIds: readonly string[], gameFilter: SearchGameFilter, limit: number, extraItems: readonly SearchItem[] = []): SearchItem[] {
  const all = extraItems.length ? [...SEARCH_INDEX, ...extraItems] : SEARCH_INDEX
  const byId = new Map(all.map((i) => [i.id, i]))
  const recent = recentIds.map((id) => byId.get(id)).filter((i): i is SearchItem => !!i && (gameFilter === 'all' || i.game === gameFilter))
  const seen = new Set(recent.map((i) => i.id))
  const quick = searchCatalog('', gameFilter, limit, extraItems).filter((i) => !seen.has(i.id))
  return [...recent, ...quick].slice(0, limit)
}
