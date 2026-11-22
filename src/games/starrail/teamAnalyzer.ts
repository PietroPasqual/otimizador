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
        : 'Economia apertada (-SP): faltam geradores de SP — inclua Gallagher, Aventurine, Pela, Ruan Mei ou 7 de Março Caça.'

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
    // Acheron E0 Nihility check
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
          detail: 'Ideal para Acheron E2+ (com Sunday/Robin). Em E0, considere um 2º personagem de Inexistência (ex.: Pela + Cisne Negro) para os 160%.',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'Acheron sem nenhum aliado de Inexistência!',
          detail: 'Adicione Pela e/ou Cisne Negro/Kafka para gerar cargas de Sonho Retalhado e ativar o Traço O Abismo.',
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
          detail: 'Inclua Herta 4★ (gratuita) para destravar +80% de Dano Crítico coletivo e carregar a Suprema de 220 de Energia rapidamente.',
        })
      }
    }

    // Castorice healer check
    if (seen.has('castorice')) {
      const healers = members.filter((m) => m.path === 'Abundância')
      if (healers.length >= 1) {
        checks.push({
          kind: 'ok',
          title: `Motor de Novo Broto ativo (${healers.map((m) => m.name).join(', ')})`,
          detail: 'A cura em área restaura a Vida drenada por Castorice e acelera a invocação do Dragão Infernal.',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'Castorice sem curandeiro de Abundância',
          detail: 'Escudos não carregam Novo Broto — use Gallagher ou Lingsha para recarregar o Dragão Infernal rápido.',
        })
      }
    }

    // Firefly + Ruan Mei check
    if (seen.has('firefly')) {
      if (seen.has('ruan-mei')) {
        checks.push({
          kind: 'ok',
          title: 'Núcleo Super Quebra completo (Vaga-lume + Ruan Mei)',
          detail: '+50% Eficiência de Quebra, +10% Velocidade e atraso duplo na barra de Tenacidade dos chefes.',
        })
      } else {
        checks.push({
          kind: 'info',
          title: 'Vaga-lume sem Ruan Mei',
          detail: 'Incluir Ruan Mei soma +50% de Eficiência de Quebra (aumentando diretamente o dano de Super Quebra em +50%!) e facilita o breakpoint de 154 VEL.',
        })
      }
    }

    // Sustain check
    const sustains = members.filter((m) => m.path === 'Preservação' || m.path === 'Abundância')
    if (sustains.length === 0 && members.length >= 3) {
      checks.push({
        kind: 'info',
        title: 'Time sem Sustentação (Modo 0-Ciclo)',
        detail: 'Sem Aventurine, Lingsha ou Gallagher — excelente para speedrun de 0-ciclos, mas arriscado em lutas longas.',
      })
    } else if (sustains.length >= 2) {
      checks.push({
        kind: 'warn',
        title: `${sustains.length} personagens de Sustentação na mesma equipe`,
        detail: 'Em Honkai: Star Rail, 1 único personagem de Preservação ou Abundância já protege o time todo; troque o 2º por um suporte da Harmonia ou Inexistência.',
      })
    } else if (sustains.length === 1) {
      checks.push({
        kind: 'ok',
        title: `Sustentação solo definida: ${sustains[0].name}`,
        detail: `${sustains[0].path} mantém o esquadrão vivo deixando 3 espaços livres para dano e buffs.`,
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
