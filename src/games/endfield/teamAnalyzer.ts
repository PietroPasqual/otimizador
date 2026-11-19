import { CLASSES, ELEMENTS, type ElementId } from './meta'
import { type EfOperator, OPERATOR_BY_SLUG } from './operators'
import { type EfTeam, TEAMS } from './teams'

export interface EndfieldReactionNote {
  name: string
  element: ElementId
  detail: string
}

export interface EndfieldCheck {
  kind: 'ok' | 'warn' | 'info'
  title: string
  detail: string
}

export interface EndfieldTeamMatch {
  team: EfTeam
  overlap: number
  missing: string[]
}

export interface EndfieldTeamAnalysis {
  members: EfOperator[]
  lead: EfOperator | null
  elementCounts: { element: ElementId; count: number }[]
  reactions: EndfieldReactionNote[]
  checks: EndfieldCheck[]
  matches: EndfieldTeamMatch[]
}

const ARTS_ELEMENTS: ElementId[] = ['heat', 'cryo', 'electric', 'nature']

function hasSustainKit(op: EfOperator): boolean {
  if (op.cls === 'defender') return true
  const hay = `${op.role} ${op.summary} ${op.tags.join(' ')}`.toLowerCase()
  return /cura|escudo|prote[cç][aã]o|barreira|recupera hp/.test(hay)
}

function hasSpKit(op: EfOperator): boolean {
  if (op.cls === 'vanguard') return true
  const hay = `${op.role} ${op.summary} ${op.tags.join(' ')}`.toLowerCase()
  return /\bsp\b/.test(hay)
}

/** Analisa um quarteto montado pelo jogador em Arknights: Endfield (Posição 01 a 04). */
export function analyzeEndfieldTeam(slots: (string | null)[]): EndfieldTeamAnalysis {
  const members: EfOperator[] = []
  const seen = new Set<string>()
  for (const slug of slots) {
    if (!slug || seen.has(slug)) continue
    const op = OPERATOR_BY_SLUG[slug]
    if (op) {
      seen.add(slug)
      members.push(op)
    }
  }
  const lead = slots[0] ? (OPERATOR_BY_SLUG[slots[0]] ?? null) : null

  const counts = new Map<ElementId, number>()
  for (const m of members) counts.set(m.element, (counts.get(m.element) ?? 0) + 1)
  const elementCounts = [...counts.entries()]
    .map(([element, count]) => ({ element, count }))
    .sort((a, b) => b.count - a.count)

  const artsPresent = ARTS_ELEMENTS.filter((e) => (counts.get(e) ?? 0) > 0)
  const hasPhysical = (counts.get('physical') ?? 0) > 0
  const hasCryo = (counts.get('cryo') ?? 0) > 0

  const reactions: EndfieldReactionNote[] = []
  if (artsPresent.length >= 2) {
    for (const el of artsPresent) {
      const meta = ELEMENTS[el]
      if (meta.reaction && meta.reactionText) {
        reactions.push({ name: meta.reaction, element: el, detail: meta.reactionText })
      }
    }
  } else if (artsPresent.length === 1) {
    const el = artsPresent[0]
    const n = counts.get(el) ?? 0
    reactions.push({
      name: `Arts Burst (${ELEMENTS[el].label})`,
      element: el,
      detail:
        n >= 2
          ? `Com ${n} operadores de ${ELEMENTS[el].label}, o time empilha infusão pura para detonar Arts Burst em sequência.`
          : `Apenas 1 operador de ${ELEMENTS[el].label}: adicione outro elemento Arts para abrir reações (ou outro de ${ELEMENTS[el].label} para Arts Burst rápido).`,
    })
  }

  if (hasPhysical && hasCryo) {
    reactions.push({
      name: 'Shatter (Crio + Físico)',
      element: 'physical',
      detail: 'Golpes Físicos em alvos Solidificados quebram o gelo com explosão de dano extra.',
    })
  } else if ((counts.get('physical') ?? 0) >= 2) {
    reactions.push({
      name: 'Cadeia Física (Vulnerável / Crush)',
      element: 'physical',
      detail: 'Múltiplos operadores Físicos acumulam Vulnerável, Quebra e dano direto sem depender de infusões Arts.',
    })
  }

  const checks: EndfieldCheck[] = []
  if (members.length > 0) {
    const spOps = members.filter(hasSpKit)
    if (spOps.length > 0) {
      checks.push({
        kind: 'ok',
        title: 'Economia de SP coberta',
        detail: `${spOps.map((o) => o.name).join(', ')} ajuda${spOps.length > 1 ? 'm' : ''} a manter SP fluido para as habilidades de batalha.`,
      })
    } else {
      checks.push({
        kind: 'warn',
        title: 'Sem Vanguarda ou gerador de SP',
        detail: 'Sem recuperação de SP, a rotação pode travar esperando barra entre habilidades. Considere um Vanguarda.',
      })
    }

    const sustainOps = members.filter(hasSustainKit)
    if (sustainOps.length > 0) {
      checks.push({
        kind: 'ok',
        title: 'Sobrevivência garantida',
        detail: `${sustainOps.map((o) => o.name).join(', ')} segura o time com cura, escudo ou proteção.`,
      })
    } else {
      checks.push({
        kind: 'warn',
        title: 'Sem cura ou escudo dedicado',
        detail: 'Em chefes longos, o time vai depender só de esquiva. Adicionar um Defensor ou Suporte de cura dá folga.',
      })
    }

    const carries = members.filter((m) => m.cls === 'striker' || m.cls === 'guard' || m.cls === 'caster')
    if (!carries.length) {
      checks.push({
        kind: 'warn',
        title: 'Falta fonte principal de dano',
        detail: 'Inclua ao menos um Atacante, Guarda ou Conjurador para puxar o DPS nas janelas de Stagger.',
      })
    } else if (lead && (lead.cls === 'defender' || lead.cls === 'supporter') && members.some((m) => m.cls === 'striker')) {
      const striker = members.find((m) => m.cls === 'striker')!
      checks.push({
        kind: 'info',
        title: `Posição 01 com ${CLASSES[lead.cls].label}`,
        detail: `A Posição 01 é quem você controla diretamente em campo. Normalmente compensa colocar ${striker.name} (${CLASSES[striker.cls].label}) na Posição 01 para liderar básicos e Final Strike.`,
      })
    } else if (lead) {
      checks.push({
        kind: 'ok',
        title: `Posição 01: ${lead.name}`,
        detail: `${CLASSES[lead.cls].label} de ${ELEMENTS[lead.element].label} conduzindo o tempo de campo e disparando combos.`,
      })
    }
  }

  const matches: EndfieldTeamMatch[] =
    seen.size > 0
      ? TEAMS.map((team) => {
          const slugs = team.members.map(([s]) => s)
          const overlap = slugs.filter((s) => seen.has(s)).length
          const missing = slugs.filter((s) => !seen.has(s))
          return { team, overlap, missing }
        })
          .filter((m) => m.overlap >= (seen.size >= 2 ? 2 : 1))
          .sort((a, b) => b.overlap - a.overlap || a.team.name.localeCompare(b.team.name, 'pt-BR'))
          .slice(0, 4)
      : []

  return { members, lead, elementCounts, reactions, checks, matches }
}
