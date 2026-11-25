import { CHARACTERS } from './characters'

/**
 * Quem tem o recorte oficial da página de Personagens (public/genshin/cutouts).
 * Todo o elenco (122 personagens) possui recorte em disco.
 */
export const CUTOUT_SLUGS: ReadonlySet<string> = new Set(CHARACTERS.map((c) => c.slug))
