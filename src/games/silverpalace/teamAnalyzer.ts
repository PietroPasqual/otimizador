import { CHARACTER_BY_SLUG, type SpCharacter } from './characters'
import { type Attribute, ATTRIBUTES } from './meta'

export const REACTOR_POWER_CAP = 14
export type ReactorSlotCount = 0 | 1 | 2 | 3

/** Custo acumulado de Poder do Reator: 1º encaixe = 1, 2º = +2 (3), 3º = +4 (7). */
export function reactorPowerCost(catalysts: ReactorSlotCount): number {
  if (catalysts === 1) return 1
  if (catalysts === 2) return 3
  if (catalysts === 3) return 7
  return 0
}

/** Os 5 personagens que buffam o time já no kit base (sem depender de Psyches). */
export const BASE_KIT_BUFFERS: Record<string, string> = {
  gratia: 'Escudo de 40% HP (20 s) + 12% ATK (40 s) em ressonância Glacies',
  firtho: 'Até +12% ATK (8 acúmulos por 40 s) + cura contínua',
  argos: '+1000 a +1150 ATK (40 s) após a Ultimate',
  'red-rose': 'Até +15% dano Ignis (40 s) ao explodir Rose Blooms',
  gucia: '+10% Coeficiente de Amplitude (40 s) após a Ultimate',
}

export interface SpPairNote {
  from: SpCharacter
  to: SpCharacter
  why: string
}

export interface SpTeamCheck {
  kind: 'ok' | 'warn' | 'info'
  title: string
  detail: string
}

export interface SpTeamAnalysis {
  members: SpCharacter[]
  attributeCounts: { attribute: Attribute; count: number }[]
  dominantAttribute: Attribute | null
  alignmentKind: 'mono' | 'dual' | 'spread' | 'empty'
  synergies: SpPairNote[]
  conflicts: SpPairNote[]
  checks: SpTeamCheck[]
  baseBuffers: { char: SpCharacter; buff: string }[]
  reactorCosts: number[]
  reactorTotal: number
  reactorRemaining: number
  reactorOver: boolean
}

/** Analisa um quarteto de Silver Palace: alinhamento de atributo, papéis, sinergias/conflitos e orçamento de 14 pontos de Reator. */
export function analyzeSilverPalaceTeam(
  slots: (string | null)[],
  reactorSlots: ReactorSlotCount[],
): SpTeamAnalysis {
  const members: SpCharacter[] = []
  const seen = new Set<string>()
  for (const slug of slots) {
    if (!slug || seen.has(slug)) continue
    const ch = CHARACTER_BY_SLUG[slug]
    if (ch) {
      seen.add(slug)
      members.push(ch)
    }
  }

  const counts = new Map<Attribute, number>()
  for (const m of members) counts.set(m.attribute, (counts.get(m.attribute) ?? 0) + 1)
  const attributeCounts = [...counts.entries()]
    .map(([attribute, count]) => ({ attribute, count }))
    .sort((a, b) => b.count - a.count)

  const dominantAttribute = attributeCounts[0]?.attribute ?? null
  const topCount = attributeCounts[0]?.count ?? 0
  let alignmentKind: SpTeamAnalysis['alignmentKind'] = 'empty'
  if (members.length > 0) {
    if (topCount >= 3 || (members.length <= 2 && attributeCounts.length === 1)) alignmentKind = 'mono'
    else if (attributeCounts.length <= 2) alignmentKind = 'dual'
    else alignmentKind = 'spread'
  }

  const synergies: SpPairNote[] = []
  const synSeen = new Set<string>()
  const conflicts: SpPairNote[] = []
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

  const baseBuffers = members
    .filter((m) => Object.hasOwn(BASE_KIT_BUFFERS, m.slug))
    .map((m) => ({ char: m, buff: BASE_KIT_BUFFERS[m.slug] }))

  const checks: SpTeamCheck[] = []
  if (members.length > 0) {
    if (alignmentKind === 'mono' && dominantAttribute) {
      checks.push({
        kind: 'ok',
        title: `Foco ${dominantAttribute} (${topCount}/${members.length})`,
        detail: `O medidor de ${ATTRIBUTES[dominantAttribute].effect} enche rápido e ativa os 6 bônus de equipamento por mesmo Atributo de Reator.`,
      })
    } else if (alignmentKind === 'dual') {
      checks.push({
        kind: 'info',
        title: 'Time de 2 atributos',
        detail: 'Equilíbrio sólido: concentre o DPS principal e o suporte-chave no mesmo atributo para aproveitar City Grime Alliance e Epifanias de atributo.',
      })
    } else if (alignmentKind === 'spread') {
      checks.push({
        kind: 'warn',
        title: `Atributos espalhados (${attributeCounts.length} diferentes)`,
        detail: 'Silver Palace não tem reações elementais: dividir o dano entre muitos atributos atrasa todos os medidores de Ressonância.',
      })
    }

    const dps = members.filter((m) => m.style === 'Striker DPS' || m.style === 'Resonance DPS')
    if (dps.length === 0) {
      checks.push({
        kind: 'warn',
        title: 'Sem DPS principal',
        detail: 'Escolha um DPS de habilidade ou de ressonância para consumir a janela de 40 segundos dos buffs.',
      })
    } else if (dps.length >= 3) {
      checks.push({
        kind: 'warn',
        title: `${dps.length} DPS disputando tempo de campo`,
        detail: 'Como só 1 personagem fica em campo por vez, excesso de carregadores reduz o valor das janelas de Ultimate.',
      })
    } else {
      checks.push({
        kind: 'ok',
        title: `Carregador definido: ${dps.map((d) => d.name).join(', ')}`,
        detail: dps.some((d) => d.style === 'Resonance DPS')
          ? 'Time com DPS de Ressonância: Coeficiente e Multiplicador de Amplitude rendem alto.'
          : 'Time com DPS de habilidade: priorize Crítico, ATK e janelas rápidas de Ultimate.',
      })
    }

    if (baseBuffers.length > 0) {
      checks.push({
        kind: 'ok',
        title: `${baseBuffers.length} ${baseBuffers.length === 1 ? 'buff de kit base' : 'buffs de kit base'}`,
        detail: `Funciona sem Psyches: ${baseBuffers.map((b) => b.char.name).join(', ')}.`,
      })
    } else {
      checks.push({
        kind: 'warn',
        title: 'Sem buffer de kit base',
        detail: 'Inclua ao menos um entre Gratia, Firtho, Argos, Red Rose ou Gucia para empilhar a janela de 40 s sem depender de cópias.',
      })
    }

    const hasBreaker = members.some((m) => m.style === 'Break Suppressor')
    const hasSustain = members.some((m) => m.style === 'Survival & Healing')
    if (!hasBreaker && members.length >= 3) {
      checks.push({
        kind: 'info',
        title: 'Sem Quebrador dedicado',
        detail: 'Um Break Suppressor acelera a barra de atordoamento para abrir Execuções e encher Ressonância mais rápido.',
      })
    }
    if (!hasSustain && members.length >= 3) {
      checks.push({
        kind: 'info',
        title: 'Sem cura ou escudo dedicado',
        detail: 'Gratia (escudo) ou Firtho (cura contínua) trazem sobrevivência junto com buff de ATK de 40 s.',
      })
    }
  }

  const reactorCosts = [0, 1, 2, 3].map((i) => (slots[i] ? reactorPowerCost(reactorSlots[i] ?? 0) : 0))
  const reactorTotal = reactorCosts.reduce((sum, v) => sum + v, 0)
  const reactorRemaining = REACTOR_POWER_CAP - reactorTotal

  return {
    members,
    attributeCounts,
    dominantAttribute,
    alignmentKind,
    synergies,
    conflicts,
    checks,
    baseBuffers,
    reactorCosts,
    reactorTotal,
    reactorRemaining,
    reactorOver: reactorTotal > REACTOR_POWER_CAP,
  }
}

/** Sugere distribuição automática dentro dos 14 pontos: 7 (3 Catalisadores) no DPS e 7 no principal buffer/suporte. */
export function suggestReactorSplit(slots: (string | null)[]): ReactorSlotCount[] {
  const res: ReactorSlotCount[] = [0, 0, 0, 0]
  const filled = slots
    .map((slug, idx) => ({ idx, ch: slug ? CHARACTER_BY_SLUG[slug] : null }))
    .filter((x): x is { idx: number; ch: SpCharacter } => Boolean(x.ch))
  if (!filled.length) return res

  const priority = (c: SpCharacter): number => {
    if (c.style === 'Striker DPS' || c.style === 'Resonance DPS') return 4
    if (Object.hasOwn(BASE_KIT_BUFFERS, c.slug)) return 3
    if (c.style === 'Combat Support' || c.style === 'Break Suppressor') return 2
    return 1
  }
  const ranked = [...filled].sort((a, b) => priority(b.ch) - priority(a.ch))
  let budget = REACTOR_POWER_CAP
  for (const item of ranked) {
    if (budget >= 7) {
      res[item.idx] = 3
      budget -= 7
    } else if (budget >= 3) {
      res[item.idx] = 2
      budget -= 3
    } else if (budget >= 1) {
      res[item.idx] = 1
      budget -= 1
    }
  }
  return res
}
