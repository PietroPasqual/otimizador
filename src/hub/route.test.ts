import { describe, expect, it } from 'vitest'
import { href, sectionFromHash } from './route'

describe('roteamento por hash', () => {
  it('resolve rotas da página inicial', () => {
    expect(sectionFromHash('')).toEqual({ kind: 'home' })
    expect(sectionFromHash('#')).toEqual({ kind: 'home' })
    expect(sectionFromHash('#/')).toEqual({ kind: 'home' })
    expect(sectionFromHash('#/inicio')).toEqual({ kind: 'home' })
  })

  it('preserva rotas antigas do otimizador de ZZZ', () => {
    expect(sectionFromHash('#/avaliar')).toEqual({ kind: 'zzz' })
    expect(sectionFromHash('#/otimizar')).toEqual({ kind: 'zzz' })
    expect(sectionFromHash('#/discos')).toEqual({ kind: 'zzz' })
    expect(sectionFromHash('#/otimizar/ellen')).toEqual({ kind: 'zzz' })
  })

  it('resolve rotas de jogos e ignora barras finais', () => {
    expect(sectionFromHash('#/silver-palace/personagens/rex')).toEqual({
      kind: 'game',
      game: 'silver-palace',
      path: ['personagens', 'rex'],
    })
    expect(sectionFromHash('#/zzz/agentes/ellen/')).toEqual({
      kind: 'game',
      game: 'zzz',
      path: ['agentes', 'ellen'],
    })
  })

  it('não lança URIError com percent-encoding malformado', () => {
    expect(() => sectionFromHash('#/silver-palace/personagens/%E0%A4%A')).not.toThrow()
    expect(sectionFromHash('#/silver-palace/personagens/%E0%A4%A')).toEqual({
      kind: 'game',
      game: 'silver-palace',
      path: ['personagens', '%e0%a4%a'],
    })
  })

  it('monta links internos codificados com href', () => {
    expect(href('silver-palace', 'personagens', 'rex')).toBe('#/silver-palace/personagens/rex')
    expect(href('zzz', 'agentes', '')).toBe('#/zzz/agentes')
  })
})
