import type { ElementId } from './meta'
import { TEAM_DATA } from './teams.data'

/** Time de 4 sugerido pelo Endfield Hub: o nome que o site dá, os operadores (slug e função) e por que funciona. */
export interface EfTeam {
  name: string
  /** elemento do dano principal do time */
  element: ElementId
  members: [slug: string, role: string][]
  why: string
}

export const TEAMS: EfTeam[] = TEAM_DATA
export const TEAM_BY_NAME: Record<string, EfTeam> = Object.fromEntries(TEAMS.map((t) => [t.name, t]))

/** Times que o Endfield Hub marca como bons para quem não gasta: quase só operadores 4★ e 5★ e o Endministrator, que é gratuito. */
export const STARTER_TEAMS = [
  'Physical Steamroller',
  'Budget Crush',
  'Standard Electric',
  'Budget Electric',
  'Cryo Core Starter',
  'Ice Crusher',
  'Melt Queen',
]

/** Um time sugerido por elemento, para quem quer montar em volta de um elemento. */
export const TEAM_PER_ELEMENT: Record<ElementId, string> = {
  physical: 'Sundered Crush',
  heat: 'Ink Melt',
  cryo: 'Ink Lung Cryo',
  electric: 'Dawnstar Authority',
  nature: 'Winter Hunt',
}

/** Times em que o operador aparece. */
export const teamsOf = (slug: string) => TEAMS.filter((t) => t.members.some(([m]) => m === slug))
