/**
 * Arknights: Endfield (GRYPHLINE / Hypergryph): termos do jogo e os rótulos em português usados nas páginas.
 * Os nomes próprios do jogo (habilidades, sets, armas) ficam em inglês, como aparecem na versão global; o texto
 * explicativo é nosso, em português.
 */

export type ElementId = 'physical' | 'heat' | 'cryo' | 'electric' | 'nature'
export type ClassId = 'vanguard' | 'guard' | 'striker' | 'caster' | 'defender' | 'supporter'
export type WeaponId = 'sword' | 'great-sword' | 'polearm' | 'handcannon' | 'arts-unit' | 'funnel'
export type SkillId = 'basic' | 'skill' | 'combo' | 'ultimate'

/** Lançamento global (PC, PS5, iOS e Android). */
export const ENDFIELD_LAUNCH = '2026-01-22'
/** versão atual do jogo quando estas páginas foram escritas */
export const CURRENT_VERSION = '1.6'

/** Cores dos ícones oficiais de elemento. `reaction` é o que acontece quando este elemento cai sobre uma infusão de outro. */
export const ELEMENTS: Record<ElementId, { label: string; color: string; reaction?: string; reactionText?: string }> = {
  physical: { label: 'Físico', color: '#4a4a4a' },
  heat: {
    label: 'Calor',
    color: '#ff5a36',
    reaction: 'Combustão',
    reactionText: 'O alvo queima e toma dano de Calor ao longo do tempo.',
  },
  cryo: {
    label: 'Crio',
    color: '#1fc6d3',
    reaction: 'Solidificação',
    reactionText: 'O alvo fica congelado e não age. Um golpe Físico num alvo Solidificado causa Shatter.',
  },
  electric: {
    label: 'Elétrico',
    color: '#ffc21a',
    reaction: 'Eletrificação',
    reactionText: 'O alvo fica Eletrificado e toma mais dano Arts. Vários operadores consomem a Eletrificação para efeitos maiores.',
  },
  nature: {
    label: 'Natureza',
    color: '#9fcc2e',
    reaction: 'Corrosão',
    reactionText: 'A resistência do alvo cai ao longo do tempo, o que ajuda o time inteiro.',
  },
}
export const ELEMENT_IDS = Object.keys(ELEMENTS) as ElementId[]

export const CLASSES: Record<ClassId, { label: string; text: string }> = {
  vanguard: { label: 'Vanguarda', text: 'Recupera SP para o time e abre a luta.' },
  guard: { label: 'Guarda', text: 'Combate de perto, entre dano e utilidade.' },
  striker: { label: 'Atacante', text: 'Dano principal do time.' },
  caster: { label: 'Conjurador', text: 'Dano Arts e aplicação de infusões.' },
  defender: { label: 'Defensor', text: 'Segura o dano, com escudo, proteção ou cura.' },
  supporter: { label: 'Suporte', text: 'Buffs, debuffs e cura para o time.' },
}
export const CLASS_IDS = Object.keys(CLASSES) as ClassId[]

export const WEAPONS: Record<WeaponId, string> = {
  sword: 'Espada',
  'great-sword': 'Espadão',
  polearm: 'Lança',
  handcannon: 'Canhão de mão',
  'arts-unit': 'Unidade Arts',
  funnel: 'Funil',
}

export const SKILLS: Record<SkillId, string> = {
  basic: 'Ataque básico',
  skill: 'Habilidade de batalha',
  combo: 'Habilidade combo',
  ultimate: 'Ultimate',
}

export const ATTRS = [
  ['str', 'FOR', 'Força'],
  ['agi', 'AGI', 'Agilidade'],
  ['int', 'INT', 'Intelecto'],
  ['wil', 'VON', 'Vontade'],
] as const

export const SOURCE = {
  builds: 'https://endfieldhub.org/tools/operator-builds',
  database: 'https://endfieldhub.org/database/operators',
  hubCharacter: (slug: string) => `https://endfieldhub.org/characters/${slug}`,
  official: 'https://endfield.gryphline.com/en-us/operator',
}
