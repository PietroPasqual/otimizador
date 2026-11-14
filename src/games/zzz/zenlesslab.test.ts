import { describe, expect, it } from 'vitest'
import { AGENT_BY_KEY } from './data'
import zenlesslab from './data/zenlesslabBuilds.json'
import discSetNames from './data/discSetNames.json'
import { recommendedFor, zenlesslabFor, zenlesslabTeams } from './kit'
import { SLOT_MAIN_KEYS } from './discs'
import { scoreRecommended } from './prydwenScore'
import type { Disc } from './types'

type Entry = ReturnType<typeof zenlesslabFor> & object
const ENTRIES = Object.entries(zenlesslab as unknown as Record<string, Entry>)

describe('Zenlesslab: dados extraídos', () => {
  it('só agentes, sets e mains que existem no projeto, cada main válida para o slot', () => {
    expect(ENTRIES.length).toBeGreaterThanOrEqual(17)
    for (const [key, e] of ENTRIES) {
      expect(AGENT_BY_KEY[key], key).toBeTruthy()
      for (const o of e.discs) {
        for (const s of [...o.four, ...o.two]) expect(s in discSetNames, `${key}: ${s}`).toBe(true)
        for (const slot of ['4', '5', '6'] as const) {
          expect((o.mains[slot] ?? []).length, `${key} ${o.label} slot ${slot}`).toBeGreaterThan(0)
          for (const m of o.mains[slot] ?? []) expect(SLOT_MAIN_KEYS[slot as unknown as keyof typeof SLOT_MAIN_KEYS] as string[], `${key} ${slot} ${m}`).toContain(m)
        }
      }
      for (const t of e.teams) for (const m of t.members) expect(AGENT_BY_KEY[m.agent], `${key} time: ${m.agent}`).toBeTruthy()
    }
  })

  it('Lucy fica de fora (a página é cópia da do Koleda) e Koleda usa a explicação, não a tabela com erro', () => {
    expect(zenlesslabFor('Lucy')).toBeNull()
    expect(zenlesslabFor('Koleda')!.discs[0].mains['5']).toEqual(['fire_dmg_'])
  })

  it('recommendedFor soma as opções do Zenlesslab às das outras fontes, sem tirar nenhuma', () => {
    const rec = recommendedFor('Ellen')!
    expect(rec.two).toContain('PufferElectro') // só o Zenlesslab lista Puffer Electro 2p para a Ellen
    expect(rec.four).toContain('PolarMetal')
    expect(rec.sources.some((s) => s.label.startsWith('Zenlesslab'))).toBe(true)
    // Anby: a opção de Anomalia do Zenlesslab traz Proficiência no disco 4
    expect(recommendedFor('Anby')!.mains['4']).toContain('anomProf')
    // Anby é atordoadora: o disco 6 de referência é Impacto
    expect(recommendedFor('Anby')!.mains['6']).toEqual(['impact_'])
  })

  it('times: no máximo 2 colegas, sem o próprio agente', () => {
    const t = zenlesslabTeams('Ellen')
    expect(t[0].mates).toEqual(['Soukaku', 'Lycaon'])
    expect(zenlesslabTeams('Piper').length).toBe(2)
    expect(zenlesslabTeams('Lucy')).toEqual([])
  })

  it('set só do Zenlesslab vale 0,9 como 4p, não 0,4', () => {
    const mk = (set: string): Disc[] =>
      (['1', '2', '3', '4', '5', '6'] as const).map((slotKey, i) => ({ id: String(i), slotKey, setKey: i < 4 ? set : 'SwingJazz', mainStatKey: slotKey === '4' ? 'crit_' : slotKey === '5' ? 'ice_dmg_' : slotKey === '6' ? 'atk_' : 'hp', level: 15, rarity: 'S', substats: [] }) as unknown as Disc)
    const withZl = scoreRecommended('Anby', mk('ShockstarDisco'), null)!
    expect(withZl.sets.score).toBeGreaterThan(0.5)
  })
})
