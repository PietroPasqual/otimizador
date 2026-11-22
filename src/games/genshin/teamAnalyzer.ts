import { CHARACTER_BY_SLUG, type GiCharacter } from './characters'
import { ELEMENTS, type GiElement, type GiReactionInfo, REACTIONS } from './meta'

export interface GiPairNote {
  from: GiCharacter
  to: GiCharacter
  why: string
}

export interface GiTeamCheck {
  kind: 'ok' | 'warn' | 'info'
  title: string
  detail: string
}

export interface GiResonanceActive {
  element: GiElement | 'ProtectiveCanopy'
  name: string
  effect: string
  color: string
}

export interface GiTeamAnalysis {
  members: GiCharacter[]
  elementCounts: { element: GiElement; count: number }[]
  resonances: GiResonanceActive[]
  activeReactions: GiReactionInfo[]
  synergies: GiPairNote[]
  conflicts: GiPairNote[]
  checks: GiTeamCheck[]
}

const RES_SHREDDERS: Record<string, string> = {
  xilonen: '-36% RES (Amostradores Ativos)',
  kazuha: '-40% RES (Sombra Verde 4p)',
  citlali: '-20% RES Pyro e Hydro (Fusão/Congelamento)',
  zhongli: '-20% Todas as RES (Escudo de Jade)',
  nahida: '-30% RES Dendro (Memórias da Floresta 4p)',
  chevreuse: '-40% RES Pyro e Electro (Sobrecarga pura)',
}

export function analyzeGenshinTeam(slots: (string | null)[]): GiTeamAnalysis {
  const members: GiCharacter[] = []
  const seen = new Set<string>()
  for (const slug of slots) {
    if (!slug || seen.has(slug)) continue
    const ch = CHARACTER_BY_SLUG[slug]
    if (ch) {
      seen.add(slug)
      members.push(ch)
    }
  }

  const counts = new Map<GiElement, number>()
  for (const m of members) counts.set(m.element, (counts.get(m.element) ?? 0) + 1)
  const elementCounts = [...counts.entries()]
    .map(([element, count]) => ({ element, count }))
    .sort((a, b) => b.count - a.count)

  const elSet = new Set<GiElement>(elementCounts.map((e) => e.element))

  const resonances: GiResonanceActive[] = []
  for (const { element, count } of elementCounts) {
    if (count >= 2) {
      const info = ELEMENTS[element]
      resonances.push({
        element,
        name: info.resonanceName,
        effect: info.resonanceEffect,
        color: info.color,
      })
    }
  }
  if (members.length === 4 && elementCounts.length === 4) {
    resonances.push({
      element: 'ProtectiveCanopy',
      name: 'Dossel Protetor (4 elementos distintos)',
      effect: 'Todas as Resistências Elementais e a Resistência Física da equipe aumentam em +15%.',
      color: '#e8c987',
    })
  }

  const SwirlTargetElements: GiElement[] = ['Pyro', 'Hydro', 'Electro', 'Cryo']
  const activeReactions = REACTIONS.filter((r) => {
    if (r.id === 'redemoinho') {
      return elSet.has('Anemo') && SwirlTargetElements.some((e) => elSet.has(e))
    }
    if (r.id === 'cristalizacao') {
      return elSet.has('Geo') && SwirlTargetElements.some((e) => elSet.has(e))
    }
    return r.elements.every((e) => elSet.has(e))
  })

  const synergies: GiPairNote[] = []
  const synSeen = new Set<string>()
  const conflicts: GiPairNote[] = []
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

  const checks: GiTeamCheck[] = []
  if (members.length > 0) {
    // Chevreuse check
    if (seen.has('chevreuse')) {
      const nonPyroElectro = members.filter((m) => m.element !== 'Pyro' && m.element !== 'Electro')
      if (nonPyroElectro.length > 0) {
        checks.push({
          kind: 'warn',
          title: `Restrição de Chevreuse quebrada (${nonPyroElectro.map((m) => m.name).join(', ')})`,
          detail: 'A Passiva A1 de Chevreuse (-40% RES Pyro e Electro) desliga completamente se houver qualquer personagem fora de Pyro e Electro.',
        })
      } else if (elSet.has('Pyro') && elSet.has('Electro')) {
        checks.push({
          kind: 'ok',
          title: 'Tática Coordenada de Chevreuse ativa',
          detail: 'Equipe 100% Pyro + Electro: toda Sobrecarga reduz em -40% a RES Pyro e Electro do alvo automaticamente.',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'Falta um aliado Electro para Chevreuse',
          detail: 'Inclua Fischl, Shogun Raiden ou Kuki Shinobu para desencadear Sobrecarga e ativar os -40% de RES.',
        })
      }
    }

    // Mavuika check
    if (seen.has('mavuika')) {
      const natlanAllies = members.filter((m) => m.slug !== 'mavuika' && m.region === 'Natlan')
      if (natlanAllies.length > 0) {
        checks.push({
          kind: 'ok',
          title: `Espírito de Luta abastecido (${natlanAllies.map((m) => m.name).join(', ')})`,
          detail: 'O consumo de Espírito da Noite dos aliados de Natlan carrega rapidamente os 200 pontos do Supremo de Mavuika.',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'Mavuika sem aliado de Natlan',
          detail: 'Sem Xilonen ou Citlali consumindo Espírito da Noite, Mavuika demora muito para carregar os 200 pontos de Espírito de Luta.',
        })
      }
    }

    // Furina check
    if (seen.has('furina')) {
      const healers = members.filter(
        (m) => m.slug === 'xilonen' || m.slug === 'bennett' || m.slug === 'kuki-shinobu' || m.slug === 'chevreuse' || m.slug === 'neuvillette',
      )
      if (healers.length > 0) {
        checks.push({
          kind: 'ok',
          title: `Motor de Fanfarra ativo (${healers.map((m) => m.name).join(', ')})`,
          detail: 'A equipe consegue restaurar a Vida drenada pelos Membros do Salão e acumular os 300 pontos de Fanfarra (+75% Dano).',
        })
      } else {
        checks.push({
          kind: 'warn',
          title: 'Furina sem fonte de cura na equipe',
          detail: 'A partir da 2ª rotação a equipe ficará presa em 50% de Vida, perdendo Fanfarra e 40% do dano do Salão Solitário.',
        })
      }
    }

    // Navia check
    if (seen.has('navia')) {
      const pech = members.filter((m) => m.element === 'Pyro' || m.element === 'Electro' || m.element === 'Cryo' || m.element === 'Hydro')
      if (pech.length >= 2) {
        checks.push({
          kind: 'ok',
          title: 'Passiva A4 de Navia no máximo (+40% ATQ)',
          detail: `${pech.length} aliados elementais ativam os +40% de ATQ e geram fragmentos de Cristalização constantes para a Gunbrella.`,
        })
      } else {
        checks.push({
          kind: 'warn',
          title: `Navia com apenas ${pech.length}/2 aliados Pyro/Hydro/Electro/Cryo`,
          detail: 'Inclua 2 aliados desses elementos para receber +40% de ATQ e munição máxima de Metralha Cristalina.',
        })
      }
    }

    // Shredders check
    const shredders = members.filter((m) => Object.hasOwn(RES_SHREDDERS, m.slug))
    if (shredders.length > 0) {
      checks.push({
        kind: 'ok',
        title: `Redução de Resistência garantida`,
        detail: shredders.map((s) => `${s.name}: ${RES_SHREDDERS[s.slug]}`).join(' · '),
      })
    } else if (members.length >= 3) {
      checks.push({
        kind: 'info',
        title: 'Sem redutor de Resistência Elemental dedicado',
        detail: 'Incluir Xilonen (-36%), Kazuha (-40%), Citlali (-20%), Zhongli (-20%), Nahida (-30%) ou Chevreuse (-40%) multiplica o dano final em 25–35%.',
      })
    }

    // On-field carrier check
    const carriers = members.filter((m) => m.role === 'DPS em Campo' || m.role === 'Híbrido / Habilitador')
    if (carriers.length === 0) {
      checks.push({
        kind: 'warn',
        title: 'Sem carregador ou motorista (driver) em campo',
        detail: 'Adicione um DPS em campo (Neuvillette, Mavuika, Arlecchino, Navia) ou habilitador (Nahida, Shogun Raiden).',
      })
    }
  }

  return {
    members,
    elementCounts,
    resonances,
    activeReactions,
    synergies,
    conflicts,
    checks,
  }
}
