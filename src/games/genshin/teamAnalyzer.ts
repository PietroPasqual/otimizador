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

export interface GiRotationStep {
  who: GiCharacter
  action: string
  why: string
}

export interface GiTeamAnalysis {
  members: GiCharacter[]
  elementCounts: { element: GiElement; count: number }[]
  resonances: GiResonanceActive[]
  activeReactions: GiReactionInfo[]
  synergies: GiPairNote[]
  conflicts: GiPairNote[]
  checks: GiTeamCheck[]
  suggestedRotation: GiRotationStep[]
}

const RES_SHREDDERS: Record<string, string> = {
  escoffier: '-55% RES Hydro e Cryo (em time puro Hydro+Cryo)',
  xilonen: '-36% RES (Amostradores Ativos)',
  kazuha: '-40% RES (Sombra Verde 4p)',
  citlali: '-20% RES Pyro e Hydro (Fusão/Congelamento)',
  zhongli: '-20% Todas as RES (Escudo de Jade)',
  nahida: '-30% RES Dendro (Memórias da Floresta 4p)',
  chevreuse: '-40% RES Pyro e Electro (Sobrecarga pura)',
}

const LUNAR_UNITS = new Set(['columbina', 'flins', 'ineffa'])

const ROTATION_PRIORITY: Record<string, { order: number; action: string; why: string }> = {
  arlecchino: { order: 1, action: 'E (abrir Dívida de Sangue) → voltar no fim com Carregado + N3D', why: 'Planta a marca no segundo 0 para amadurecer em 5 s enquanto os suportes giram.' },
  raiden: { order: 2, action: 'E (Olho da Punição Trovejante)', why: 'Garante 25 s de golpes coordenados e +Dano de Supremo para toda a equipe.' },
  nahida: { order: 3, action: 'E (segurar) + Q', why: 'Conecta até 8 inimigos por 25 s e compartilha até +250 PE.' },
  zhongli: { order: 4, action: 'Segurar E (Escudo de Jade)', why: 'Ergue o escudo por 20 s e corta -20% de todas as Resistências próximas.' },
  ineffa: { order: 5, action: 'E + Q (Escudo + Birgitta)', why: 'Ativa escudo Electro, presença 100% fora de campo e compartilha PE com o DPS.' },
  furina: { order: 6, action: 'E (Ousia) + Q (Folia Universal)', why: 'Inicia o dreno de Vida do Salão e os 18 s de acúmulo dinâmico de Fanfarra.' },
  columbina: { order: 7, action: 'E (Maré Eterna) + Q (Domínio Lunar)', why: 'Planta Hydro contínuo em área e eleva o Presságio Lunar antes do DPS.' },
  xingqiu: { order: 8, action: 'Q + E (+ E com Sacrifício)', why: 'Ativa 15–18 s de espadas de chuva Hydro e resistência a interrupção.' },
  yelan: { order: 9, action: 'E + Q (Dado Clarividente)', why: 'Inicia o buff crescente de até +50% de Dano para o personagem ativo.' },
  fischl: { order: 10, action: 'E ou Q (invocar Oz)', why: 'Mantém aplicação Electro contínua e disparos da Passiva A4 sem ICD.' },
  chevreuse: { order: 11, action: 'Q + Segurar E (Cartucho Sobrecarregado)', why: 'Dispara +40% de ATQ por 30 s e mantém -40% de RES Pyro/Electro.' },
  xilonen: { order: 12, action: 'E + 2 Ataques Normais (+ Q se precisar curar)', why: 'Ativa -36% de RES por 15 s e +40% de Dano Elemental pelo Pergaminho.' },
  kazuha: { order: 13, action: 'Toque E + Imersivo (+ Q)', why: 'Agrupa os inimigos, corta -40% de RES (Sombra Verde) e soma até +40% de Dano.' },
  escoffier: { order: 14, action: 'Toque E + Q (Meca + Cura de Equipe)', why: 'Cura o time todo para Furina e mantém -55% de RES Hydro e Cryo fora de campo.' },
  bennett: { order: 15, action: 'Q + E (Viagem Fantástica)', why: 'Abre a janela curta de 12 s com +1.200 ATQ Plano imediatamente antes do carregador.' },
  iansan: { order: 16, action: 'E + 1 Normal (Pisada Veloz) + Q', why: 'Passa até +810 ATQ Plano móvel e +40% de Dano do Pergaminho ao carregador.' },
  citlali: { order: 17, action: 'E + Q (Escudo + Tempestade Cryo)', why: 'Entra imediatamente antes do DPS Pyro para passar os +48% de ATQ de Histórias de Dragões!' },
  'kuki-shinobu': { order: 18, action: 'E (Anel Santificador)', why: 'Detona os Núcleos Dendro em Superflorescimento a cada 1,5 s mesmo fora de campo.' },
  xiangling: { order: 19, action: 'Q + E (Pyronado dentro do círculo de Bennett!)', why: 'Faz Snapshot de todo o ATQ e PE da equipe para 14 s de Vaporizar sem ICD.' },
  mavuika: { order: 30, action: 'Q (Corte do Sol Poente) + giros carregados na Flamocicleta', why: 'Descarrega o nuke de Fusão 2,0× sob todos os buffs sobrepostos.' },
  neuvillette: { order: 31, action: '3 a 4 Ataques Carregados absorvendo Gotas Primordiais', why: 'Varre a arena com +75% Fanfarra, cortes de RES e 1,6× da Passiva A1.' },
  skirk: { order: 32, action: 'Toque E → Supremo Extinção → sequência Cryo (absorvendo Fendas)', why: 'Corta a 1,70× sob os -55% RES de Escoffier e +75% Fanfarra de Furina.' },
  flins: { order: 33, action: 'E → E especial → Mini-Supremo Sinfonia do Trovão (2×)', why: 'Dispara explosões diretas de Carga Lunar crítica que ignoram DEF.' },
  varesa: { order: 34, action: '2× (E → Normal → Imersivo) → Mini-Supremo Vulcão Kablam!', why: 'Encadeia mergulhos de +100% Dano Imersivo mantendo a barra de Iansan cheia.' },
  clorinde: { order: 35, action: 'E (Patrulha) → 5–6× combo N3E → Q final', why: 'Metralha reações Electro com autocura constante por 7,5 s.' },
  navia: { order: 36, action: 'Q + 2× E com 6 cargas de Metralha Cristalina + Normais Geo', why: 'Converte os fragmentos de Cristalização em dois disparos nucleares.' },
}

export function suggestGenshinRotation(members: GiCharacter[]): GiRotationStep[] {
  return [...members]
    .sort((a, b) => (ROTATION_PRIORITY[a.slug]?.order ?? 25) - (ROTATION_PRIORITY[b.slug]?.order ?? 25))
    .map((m) => {
      const info = ROTATION_PRIORITY[m.slug]
      return {
        who: m,
        action: info?.action ?? 'E + Q na sua janela de função',
        why: info?.why ?? m.howTo,
      }
    })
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
  const lunarMembers = members.filter((m) => LUNAR_UNITS.has(m.slug))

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
    if (r.id === 'carga-lunar') {
      return lunarMembers.length > 0 && elSet.has('Hydro') && elSet.has('Electro')
    }
    if (r.id === 'eletricamente-carregado' && lunarMembers.length > 0) {
      return false
    }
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
    // Escoffier & Skirk pure Hydro+Cryo check
    if (seen.has('escoffier') || seen.has('skirk')) {
      const outsiders = members.filter((m) => m.element !== 'Hydro' && m.element !== 'Cryo')
      if (outsiders.length > 0) {
        checks.push({
          kind: 'warn',
          title: `Restrição Hydro + Cryo quebrada (${outsiders.map((m) => m.name).join(', ')})`,
          detail:
            'Qualquer personagem fora de Hydro e Cryo derruba a redução de RES de Escoffier de -55% para apenas -15% e desliga o multiplicador máximo de 170% (+1 nível de E) de Skirk!',
        })
      } else if (elSet.has('Hydro') && elSet.has('Cryo') && members.length === 4) {
        checks.push({
          kind: 'ok',
          title: 'Sinergia Pura Hydro + Cryo no máximo (-55% RES)',
          detail:
            'Quarteto 100% Hydro e Cryo: ativa os -55% de RES Hydro/Cryo de Escoffier e os 170% + +1 nível de Habilidade de Skirk!',
        })
      } else if (!elSet.has('Hydro')) {
        checks.push({
          kind: 'warn',
          title: 'Falta um aliado Hydro (Furina, Yelan, Xingqiu ou Columbina)',
          detail: 'Adicione pelo menos 1 personagem Hydro para gerar Fendas do Vazio e ativar as passivas de Congelamento.',
        })
      }
    }

    // Lunar Reactions (Nod-Krai) check
    if (lunarMembers.length > 0) {
      if (lunarMembers.length >= 2) {
        checks.push({
          kind: 'ok',
          title: `Presságio Lunar: Reluzir Cheio (${lunarMembers.map((m) => m.name).join(' + ')})`,
          detail:
            '2+ aliados de Nod-Krai destravam Reluzir Cheio (+30% Taxa Crít. na Revelação do Céu, +120 PE na Serenata e dano máximo de Carga Lunar!).',
        })
      } else {
        checks.push({
          kind: 'info',
          title: `Presságio Lunar: Reluzir Inicial (${lunarMembers[0].name})`,
          detail: 'Combine 2 personagens entre Columbina, Flins e Ineffa para elevar o Presságio Lunar ao nível Reluzir Cheio!',
        })
      }
    }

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
          title: 'Falta um aliado Electro ou Pyro para Chevreuse',
          detail: 'Inclua ao menos 1 Pyro e 1 Electro (Varesa, Clorinde, Fischl, Iansan ou Raiden) para acionar Sobrecarga.',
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
          detail: 'Sem Xilonen, Citlali, Iansan ou Varesa consumindo Espírito da Noite, Mavuika demora para encher os 200 pontos de Espírito de Luta.',
        })
      }
    }

    // Furina check
    if (seen.has('furina')) {
      const healers = members.filter(
        (m) =>
          m.slug === 'escoffier' ||
          m.slug === 'xilonen' ||
          m.slug === 'bennett' ||
          m.slug === 'kuki-shinobu' ||
          m.slug === 'chevreuse' ||
          m.slug === 'neuvillette',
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
        detail: 'Incluir Escoffier (-55%), Kazuha (-40%), Chevreuse (-40%), Xilonen (-36%), Nahida (-30%), Citlali (-20%) ou Zhongli (-20%) multiplica o dano final em 25–45%.',
      })
    }

    // On-field carrier check
    const carriers = members.filter((m) => m.role === 'DPS em Campo' || m.role === 'Híbrido / Habilitador')
    if (carriers.length === 0) {
      checks.push({
        kind: 'warn',
        title: 'Sem carregador ou motorista (driver) em campo',
        detail: 'Adicione um DPS em campo (Mavuika, Skirk, Neuvillette, Flins, Varesa, Arlecchino, Clorinde, Navia) ou habilitador (Nahida, Shogun Raiden).',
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
    suggestedRotation: suggestGenshinRotation(members),
  }
}
