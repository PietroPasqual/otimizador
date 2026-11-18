import { useEffect, useState } from 'react'

/**
 * Rotas do site inteiro, no hash (funciona em qualquer hospedagem estática):
 * - `#/` (ou sem hash): página inicial com os jogos cadastrados
 * - `#/avaliar`, `#/otimizar`, `#/discos`: o otimizador de Zenless Zone Zero (endereços antigos, mantidos)
 * - `#/<jogo>/...`: as páginas de um jogo do hub (ex.: `#/silver-palace/personagens/rex`)
 */
export type Section = { kind: 'home' } | { kind: 'zzz' } | { kind: 'game'; game: string; path: string[] }

const ZZZ_PATHS = ['#/avaliar', '#/otimizar', '#/discos']

const safeDecode = (s: string) => {
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

export function sectionFromHash(hash: string): Section {
  const h = hash.toLowerCase().replace(/\/+$/, '')
  if (!h || h === '#' || h === '#/inicio') return { kind: 'home' }
  if (ZZZ_PATHS.some((p) => h === p || h.startsWith(`${p}/`))) return { kind: 'zzz' }
  const parts = h.replace(/^#\/?/, '').split('/').filter(Boolean).map(safeDecode)
  if (!parts.length) return { kind: 'home' }
  return { kind: 'game', game: parts[0], path: parts.slice(1) }
}

/**
 * O hash atual, atualizado no Voltar/Avançar e nos links. O otimizador do ZZZ troca de página com `pushState`, que não
 * dispara `hashchange`; por isso escutamos `popstate` também (mas trocas dentro do ZZZ não mudam a seção).
 */
export function useHash(): string {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const sync = () => setHash(window.location.hash)
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])
  return hash
}

/** Link interno: sempre `#/...`, para o roteador do hash. */
export const href = (...parts: string[]) => `#/${parts.filter(Boolean).map(encodeURIComponent).join('/')}`
