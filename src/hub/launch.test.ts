import { describe, expect, it } from 'vitest'
import { SILVER_PALACE_LAUNCH } from './games'
import { countdown, daysUntil, longDate, shortDate } from './launch'

describe('lançamento do Silver Palace', () => {
  it('é em 14/12/2026', () => {
    expect(SILVER_PALACE_LAUNCH).toBe('2026-12-14')
    expect(longDate(SILVER_PALACE_LAUNCH)).toBe('14 de dezembro de 2026')
    expect(shortDate(SILVER_PALACE_LAUNCH)).toBe('14/12')
  })

  it('conta os dias de calendário, sem depender da hora', () => {
    expect(daysUntil('2026-12-14', new Date(2026, 10, 18, 9, 30))).toBe(26)
    expect(daysUntil('2026-12-14', new Date(2026, 11, 13, 0, 1))).toBe(1)
    expect(daysUntil('2026-12-14', new Date(2026, 11, 13, 23, 59))).toBe(1)
    expect(daysUntil('2026-12-14', new Date(2026, 11, 14, 0, 0))).toBe(0)
    expect(daysUntil('2026-12-14', new Date(2026, 11, 14, 23, 59))).toBe(0)
    expect(daysUntil('2026-12-14', new Date(2026, 11, 15, 8, 0))).toBe(-1)
  })

  it('escreve a contagem no singular, no plural, no dia e depois', () => {
    expect(countdown(26)).toBe('faltam 26 dias')
    expect(countdown(1)).toBe('falta 1 dia')
    expect(countdown(0)).toBe('é hoje')
    expect(countdown(-3)).toBe('já lançado')
  })
})
