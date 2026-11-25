import { CHARACTER_BY_SLUG, type HsrCharacter } from './characters'
import type { HsrElement, HsrPath } from './meta'

export interface HsrPairNote {
  from: HsrCharacter
  to: HsrCharacter
  why: string
}

export interface HsrTeamCheck {
  kind: 'ok' | 'warn' | 'info'
  title: string
  detail: string
}

export interface HsrTeamAnalysis {
  members: HsrCharacter[]
  spBalance: number
  spVerdict: string
  elements: HsrElement[]
  paths: { path: HsrPath; count: number }[]
  synergies: HsrPairNote[]
  conflicts: HsrPairNote[]
  checks: HsrTeamCheck[]
}

/** Calcula Action Value (AV = 10000 / VEL) e número de ações nos primeiros ciclos da Memória do Caos. */
export function calcSpeedMetrics(spd: number): {
  av: number
  actionsCycle0: number
  actions2Cycles: number
  actions4Cycles: number
  tier: string
} {
  const safeSpd = Math.max(80, Math.min(260, spd))
  const av = 10000 / safeSpd
  // Memória do Caos: Ciclo 0 = 150 AV; cada ciclo seguinte = 100 AV
  const actionsCycle0 = Math.floor(150 / av)
  const actions2Cycles = Math.floor(250 / av)
  const actions4Cycles = Math.floor(450 / av)

  let tier = 'Base (abaixo de 120 VEL)'
  if (safeSpd >= 200) tier = 'Combustão / Hipervelocidade (3 ações no Ciclo 0!)'
  else if (safeSpd >= 160) tier = 'Hipersônico (160+ · 4 ações em 2 ciclos)'
  else if (safeSpd >= 142.9) tier = 'Rápido (142,9+ · 5 ações em 3 ciclos)'
  else if (safeSpd >= 133.4) tier = 'Padrão Ouro MoC (133,4+ · 2 ações no Ciclo 0)'
  else if (safeSpd >= 120) tier = 'Ornamentos Planares (120+ · ativa Vonwacq/Lushaka)'

  return {
    av: Math.round(av * 10) / 10,
    actionsCycle0,
    actions2Cycles,
    actions4Cycles,
    tier,
  }
}

export interface HsrTurnEvent {
  av: number
  actor: 'dps' | 'support'
  label: string
  pulled?: boolean
}

/**
 * Simula a fila de ações do Ciclo 0 (0 a 150 AV) entre um DPS e um suporte de Avanço de Ação 100% (ex.: Sunday).
 * Quando o suporte age, puxa imediatamente o DPS para o mesmo AV!
 */
export function simulateCycle0Timeline(dpsSpd: number, supportSpd: number, advance100: boolean): HsrTurnEvent[] {
  const dSpd = Math.max(80, Math.min(260, dpsSpd))
  const sSpd = Math.max(80, Math.min(260, supportSpd))
  const dBase = 10000 / dSpd
  const sBase = 10000 / sSpd

  let dNext = dBase
  let sNext = sBase
  const events: HsrTurnEvent[] = []
  let guard = 0

  while (Math.min(dNext, sNext) <= 150.0001 && guard < 24) {
    guard++
    // Se empatar no mesmo AV, DPS age primeiro (Slot 1 antes do suporte)
    if (dNext <= sNext + 0.001) {
      const t = Math.round(dNext * 10) / 10
      events.push({ av: t, actor: 'dps', label: 'Turno do DPS' })
      dNext += dBase
    } else {
      const t = Math.round(sNext * 10) / 10
      events.push({ av: t, actor: 'support', label: advance100 ? 'Suporte (Puxa 100%!)' : 'Turno do Suporte' })
      sNext += sBase
      if (advance100) {
        events.push({ av: t, actor: 'dps', label: 'DPS (Ação Puxada!)', pulled: true })
        dNext = t + dBase
      }
    }
  }
  return events
}

export function analyzeStarRailTeam(slots: (string | null)[]): HsrTeamAnalysis {
  const members: HsrCharacter[] = []
  const seen = new Set<string>()
  for (const slug of slots) {
    if (!slug || seen.has(slug)) continue
    const ch = CHARACTER_BY_SLUG[slug]
    if (ch) {
      seen.add(slug)
      members.push(ch)
    }
  }

  let spBalance = 0
  for (const m of members) {
    if (m.spRole === 'Gerador (+SP)') spBalance += 1
    else if (m.spRole === 'Consumidor (-SP)') spBalance -= 1
  }
  const spVerdict =
    spBalance >= 1
      ? 'Economia sobrando (+SP): o quarteto gera Pontos de Perícia com folga para o DPS usar Perícia em 100% dos turnos.'
      : spBalance === 0
        ? 'Economia equilibrada (0 SP): mantenha os geradores usando Ataque Básico para sustentar o DPS.'
        : 'Economia apertada (-SP): faltam geradores de SP — inclua Gallagher, Aventurine, Tribbie, Fugue, Jiaoqiu, Pela ou 7 de Março Caça.'

  const elements = [...new Set(members.map((m) => m.element))]
  const pathCounts = new Map<HsrPath, number>()
  for (const m of members) pathCounts.set(m.path, (pathCounts.get(m.path) ?? 0) + 1)
  const paths = [...pathCounts.entries()]
    .map(([path, count]) => ({ path, count }))
    .sort((a, b) => b.count - a.count)

  const synergies: HsrPairNote[] = []
  const synSeen = new Set<string>()
  const conflicts: HsrPairNote[] = []
  const confSeen = new Set<string>()

  for (const a of members) {
    for (const p of a.partners) {
      if (!seen.has(p.slug)) continue
      const b = CHARACTER_BY_SLUG[p.slug]
      if (!b) continue
      const key = `${a.slug}->${b.slug}`
      if (!synSeen.has(key)) {
        synSeen.add(key)
        synergies.push({ from: a, to: b, why: p.why })
      }
    }
    for (const av of a.avoid ?? []) {
      if (!seen.has(av.slug)) continue
      const b = CHARACTER_BY_SLUG[av.slug]
      if (!b) continue
      const key = `${a.slug}->${b.slug}`
      if (!confSeen.has(key)) {
        confSeen.add(key)
        conflicts.push({ from: a, to: b, why: av.why })
      }
    }
  }

  const checks: HsrTeamCheck[] = []
  if (members.length > 0) {
    // Acheron E0 Nihility + Jiaoqiu check
    if (seen.has('acheron')) {
      const otherNihility = members.filter((m) => m.slug !== 'acheron' && m.path === 'Inexistência')
      if (otherNihility.length >= 2) {
        checks.push({
          kind: 'ok',
          title: `Traço O Abismo de Acheron no máximo (2/2 Inexistência)`,
          detail: `${otherNihility.map((m) => m.name).join(' + ')} ativam o multiplicador independente de 160% da Suprema de Acheron!`,
        })
      } else if (otherNihility.length === 1) {
        checks.push({
          kind: 'info',
          title: `Acheron com 1 aliado de Inexistência (${otherNihility[0].name})`,
          detail: 'Perfeito para Acheron E2+ (com Sunday/Tribbie/Robin). Em E0, considere um 2º Inexistência (ex.: Jiaoqiu + Pela) para os 160%.',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'Acheron sem nenhum aliado de Inexistência!',
          detail: 'Adicione Jiaoqiu, Pela e/ou Cisne Negro para gerar cargas de Sonho Retalhado e ativar o Traço O Abismo.',
        })
      }
    }

    // The Herta Erudition check
    if (seen.has('the-herta')) {
      const otherErudition = members.filter((m) => m.slug !== 'the-herta' && m.path === 'Erudição')
      if (otherErudition.length >= 1) {
        checks.push({
          kind: 'ok',
          title: `Dupla da Erudição ativa (${otherErudition.map((m) => m.name).join(', ')})`,
          detail: 'Concede +80% de Dano Crítico para o time inteiro e dobra a geração de marcas de Interpretação e Energia de A Herta.',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'A Herta sem parceiro da Erudição',
          detail: 'Inclua Anaxa ou Herta 4★ para destravar +80% de Dano Crítico coletivo e carregar a Suprema de 220 de Energia rapidamente.',
        })
      }
    }

    // Castorice healer check (includes Hyacine on Remembrance!)
    if (seen.has('castorice')) {
      const healers = members.filter((m) => m.path === 'Abundância' || m.slug === 'hyacine')
      if (healers.length >= 1) {
        checks.push({
          kind: 'ok',
          title: `Motor de Novo Broto ativo (${healers.map((m) => m.name).join(', ')})`,
          detail: 'A cura em área restaura os PV drenados por Castorice e acelera a invocação do Dragão Infernal.',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'Castorice sem curandeiro (Hyacine, Lingsha ou Gallagher)',
          detail: 'Escudos não carregam Novo Broto — use Hyacine, Gallagher ou Lingsha para recarregar o Dragão Infernal rápido.',
        })
      }
    }

    // Phainon Coreflame check
    if (seen.has('phainon')) {
      const targetBuffers = members.filter((m) => m.slug === 'sunday' || m.slug === 'tingyun' || m.slug === 'robin' || m.slug === 'cyrene')
      if (seen.has('castorice')) {
        checks.push({
          kind: 'warn',
          title: 'Conflito de Território (Phainon + Castorice)',
          detail: 'Apenas 1 Território dimensional pode existir por vez — separe Phainon e Castorice em lados diferentes do endgame!',
        })
      } else if (targetBuffers.length >= 2) {
        checks.push({
          kind: 'ok',
          title: `Forja de Chamas Primordiais ativa (${targetBuffers.map((m) => m.name).join(' + ')})`,
          detail: 'Suportes direcionados acumulam rapidamente as 12 Chamas Primordiais e congelam todos os buffs dentro do Território de Khaslana!',
        })
      } else {
        checks.push({
          kind: 'info',
          title: 'Adicione suportes de alvo único para Phainon',
          detail: 'Sunday e Tingyun aplicam Perícia + Suprema diretamente em Phainon, gerando Chamas Primordiais e acúmulos de Capitão Navegante.',
        })
      }
    }

    // Firefly + Super Break core check
    if (seen.has('firefly')) {
      const sbPartners = members.filter((m) => m.slug === 'ruan-mei' || m.slug === 'fugue')
      if (sbPartners.length >= 2) {
        checks.push({
          kind: 'ok',
          title: 'Núcleo Supremo de Super Quebra + Exo-Tenacidade (Ruan Mei + Fugue)',
          detail: '+50% Eficiência de Quebra, dupla quebra por Exo-Tenacidade e Super Quebra acumulada em todos os golpes!',
        })
      } else if (sbPartners.length === 1) {
        checks.push({
          kind: 'ok',
          title: `Núcleo de Super Quebra ativo (${sbPartners[0].name})`,
          detail: 'Para elevar ainda mais o teto, combine Ruan Mei + Fugue juntas ao lado de Vaga-lume e Lingsha/Gallagher.',
        })
      } else {
        checks.push({
          kind: 'info',
          title: 'Vaga-lume sem Ruan Mei ou Fugue',
          detail: 'Incluir Ruan Mei (+50% Eficiência de Quebra) e/ou Fugue (Exo-Tenacidade + Super Quebra extra) multiplica drasticamente o dano.',
        })
      }
    }

    // Sustain check (includes Hyacine!)
    const sustains = members.filter((m) => m.path === 'Preservação' || m.path === 'Abundância' || m.slug === 'hyacine')
    if (sustains.length === 0 && members.length >= 3) {
      checks.push({
        kind: 'info',
        title: 'Time sem Sustentação (Modo 0-Ciclo)',
        detail: 'Sem Hyacine, Aventurine, Lingsha ou Gallagher — excelente para speedrun de 0-ciclos (especialmente com Phainon!), mas arriscado em lutas longas.',
      })
    } else if (sustains.length >= 2) {
      checks.push({
        kind: 'warn',
        title: `${sustains.length} personagens de Sustentação na mesma equipe`,
        detail: 'Em Honkai: Star Rail, 1 único sustentador (Hyacine, Aventurine, Lingsha ou Gallagher) já protege o time todo; troque o 2º por Harmonia/Recordação/Inexistência.',
      })
    } else if (sustains.length === 1) {
      checks.push({
        kind: 'ok',
        title: `Sustentação solo definida: ${sustains[0].name}`,
        detail: `${sustains[0].name} mantém o esquadrão vivo deixando 3 espaços livres para dano e amplificação.`,
      })
    }

    // SP Economy warning
    if (spBalance < 0 && members.length === 4) {
      checks.push({
        kind: 'warn',
        title: 'Déficit de Pontos de Perícia (-SP)',
        detail: spVerdict,
      })
    }
  }

  return {
    members,
    spBalance,
    spVerdict,
    elements,
    paths,
    synergies,
    conflicts,
    checks,
  }
}
