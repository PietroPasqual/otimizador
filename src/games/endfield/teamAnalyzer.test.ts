import { describe, expect, it } from 'vitest'
import { analyzeEndfieldTeam } from './teamAnalyzer'

describe('analisador de time de Arknights: Endfield', () => {
  it('lida com time vazio sem erros', () => {
    const res = analyzeEndfieldTeam([null, null, null, null])
    expect(res.members).toHaveLength(0)
    expect(res.reactions).toHaveLength(0)
    expect(res.checks).toHaveLength(0)
    expect(res.matches).toHaveLength(0)
  })

  it('detecta Shatter (Crio + Físico), dedupe de slots e times sugeridos', () => {
    const res = analyzeEndfieldTeam(['endministrator', 'chen-qianyu', 'estella', 'alesh'])
    expect(res.members).toHaveLength(4)
    expect(res.lead?.slug).toBe('endministrator')
    expect(res.reactions.some((r) => r.name.includes('Shatter'))).toBe(true)
    expect(res.matches[0]?.team.name).toBe('Ice Crusher')
    expect(res.matches[0]?.overlap).toBe(4)
  })

  it('detecta reações Arts quando há 2 ou mais elementos Arts', () => {
    const res = analyzeEndfieldTeam(['laevatain', 'wulfgard', 'akekuri', 'ardelia'])
    expect(res.reactions.some((r) => r.name === 'Combustão')).toBe(true)
    expect(res.reactions.some((r) => r.name === 'Corrosão')).toBe(true)
    expect(res.checks.some((c) => c.kind === 'ok' && c.title.includes('SP'))).toBe(true)
    expect(res.checks.some((c) => c.kind === 'ok' && c.title.includes('Sobrevivência'))).toBe(true)
    expect(res.matches[0]?.team.name).toBe('Melt Queen')
  })

  it('sinaliza dica de Posição 01 quando suporte/defensor lidera com Atacante no time', () => {
    const res = analyzeEndfieldTeam(['ardelia', 'laevatain', 'wulfgard', null])
    expect(res.checks.some((c) => c.kind === 'info' && c.title.startsWith('Posição 01'))).toBe(true)
  })

  it('avisa quando falta gerador de SP ou sustain', () => {
    const res = analyzeEndfieldTeam(['laevatain', 'wulfgard', null, null])
    expect(res.checks.some((c) => c.kind === 'warn' && c.title.includes('SP'))).toBe(true)
    expect(res.checks.some((c) => c.kind === 'warn' && c.title.includes('cura ou escudo'))).toBe(true)
  })
})
