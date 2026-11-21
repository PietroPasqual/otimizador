import type { RefObject } from 'react'
import { useBoot as useHubBoot, useReveal as useHubReveal, useTuckHeader as useHubTuck } from '../../../hub/motion'

/*
 * Movimento das páginas de Endfield: o módulo comum do Helper (src/hub/motion.ts) com o que é do Endfield — quais
 * blocos sobem, a classe `ef-rv` (o CSS está em endfield-skin.css) e a abertura do terminal.
 */

export { prefersReducedMotion, usePointerTilt } from '../../../hub/motion'

/** O que sobe ao entrar na tela: cabeçalhos de seção e cada item das grades e listas. */
const REVEAL = [
  '.ef-hud',
  '.ef-h2',
  '.ef-lead',
  '.ef-scene',
  '.ef-filters',
  '.ef-grid > li',
  '.ef-elements > li',
  '.ef-guides > li',
  '.ef-teams > *',
  '.ef-panel',
  '.ef-builder',
  '.ef-guide-sec > *',
  '.ef-toc',
  '.ef-pager',
  '.ef-weapons-catalog > *',
  '.ef-showcase-sets > *',
  '.ef-showcase-wtypes > *',
  '.ef-fac-onboard',
  '.ef-fac-modes > *',
  '.ef-fac-pane > *',
  '.ef-mapdiff-card',
  '.ef-schemval-card',
].join(',')

/** Itens que nunca sobem: a abertura e o topo da ficha têm a entrada própria, e o miolo dos painéis sobe junto com eles. */
const SKIP = '.ef-hero *, .ef-op-head *, .ef-panel *, .ef-builder *'

/** Faz os blocos do Endfield subirem quando entram na tela. */
export function useReveal(root: RefObject<HTMLElement | null>, key: string) {
  useHubReveal(root, key, { selector: REVEAL, skip: SKIP, cls: 'ef-rv' })
}

/** Tela de abertura do terminal: só na primeira visita da sessão. */
export const useBoot = () => useHubBoot('ef:boot')

/** Celular: a faixa do logo recolhe ao rolar para baixo; as abas ficam. */
export const useTuckHeader = (ref: RefObject<HTMLElement | null>) => useHubTuck(ref, '.ef-nav')
