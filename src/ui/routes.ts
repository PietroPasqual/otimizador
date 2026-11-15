import type { View } from '../state/store'

/** Endereço de cada página (no hash, para funcionar em qualquer hospedagem estática, sem configurar o servidor). */
const PATHS: Record<View, string> = { builds: '#/avaliar', optimizer: '#/otimizar', discs: '#/discos' }

export const pathOf = (v: View) => PATHS[v]

export function viewFromHash(hash: string): View | null {
  const h = hash.toLowerCase()
  const hit = (Object.entries(PATHS) as [View, string][]).find(([, p]) => h === p || h.startsWith(`${p}/`))
  return hit ? hit[0] : null
}
