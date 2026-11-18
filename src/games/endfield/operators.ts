import type { ClassId, ElementId, SkillId, WeaponId } from './meta'
import { OPERATOR_DATA } from './operators.data'

/** Um set de equipamento e quantas peças dele (3 ou 4 peças ativam o bônus principal; 1 peça completa o quarto espaço). */
export type GearSet = [name: string, pieces: number]

/** Ficha de um operador: dados do jogo (raridade, elemento, classe, atributos) e a build do Endfield Hub, resumida. */
export interface EfOperator {
  slug: string
  name: string
  rarity: 4 | 5 | 6
  element: ElementId
  cls: ClassId
  weapon: WeaponId
  /** versão do jogo em que o operador chegou */
  version: string
  /** a função da build principal */
  role: string
  summary: string
  /** o que o kit faz, nas palavras da tabela do jogo, traduzidas */
  tags: string[]
  /** atributos no nível máximo */
  attrs: { str: number; agi: number; int: number; wil: number }
  /** HP e ATK no nível máximo (null quando ainda não foram publicados) */
  stats: { hp: number; atk: number } | null
  gear: { sets: GearSet[]; why: string }
  alts: { label: string; sets: GearSet[]; why: string }[]
  /** resumo prático de como operar o kit na luta e fazer as sinergias funcionarem */
  howTo: string
  /** passos objetivos da rotação em campo */
  rotation: string[]
  bestWeapon: { name: string; signature: boolean }
  otherWeapons: string[]
  /** ordem de prioridade para subir as habilidades */
  skills: SkillId[]
  plus: string[]
  minus: string[]
  /** endereço da ficha no Endfield Hub (endfieldhub.org/characters/<hub>) */
  hub: string
}

/** 6★ primeiro, depois em ordem alfabética (a ordem do arquivo gerado). */
export const OPERATORS: EfOperator[] = OPERATOR_DATA

export const OPERATOR_BY_SLUG: Record<string, EfOperator> = Object.fromEntries(OPERATORS.map((o) => [o.slug, o]))
