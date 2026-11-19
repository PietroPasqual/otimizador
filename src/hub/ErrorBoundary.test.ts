import { describe, expect, it } from 'vitest'
import { isChunkLoadError, reloadAllowed } from './ErrorBoundary'

function memoryStorage() {
  const m = new Map<string, string>()
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }
}

describe('proteção contra falha ao baixar partes do site', () => {
  it('reconhece os erros de download de módulo dos navegadores', () => {
    expect(isChunkLoadError(new TypeError('Failed to fetch dynamically imported module: /assets/x.js'))).toBe(true)
    expect(isChunkLoadError(new TypeError('Importing a module script failed.'))).toBe(true)
    expect(isChunkLoadError(new Error('error loading dynamically imported module'))).toBe(true)
    expect(isChunkLoadError(new Error('Cannot read properties of undefined'))).toBe(false)
  })

  it('recarrega sozinho no máximo uma vez a cada 30 s, para não entrar em laço', () => {
    const s = memoryStorage()
    expect(reloadAllowed(1_000_000, s)).toBe(true)
    expect(reloadAllowed(1_010_000, s)).toBe(false)
    expect(reloadAllowed(1_031_000, s)).toBe(true)
    expect(reloadAllowed(0, null)).toBe(false)
  })
})
