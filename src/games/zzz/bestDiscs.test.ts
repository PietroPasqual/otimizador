import { describe, expect, it } from 'vitest'
import { AGENTS } from './data'
import study from './data/bestDiscs.json'
import discSetNames from './data/discSetNames.json'
import { SLOT_MAIN_KEYS } from './discs'

type Entry = { free: { sets: { four: string; rel: number; twos: { two: string; rel: number }[] }[]; mains: Record<'4' | '5' | '6', { main: string; rel: number }[]> }; guideVsFree: number }
const entries = Object.entries(study as unknown as Record<string, Entry>).filter(([k]) => k !== '_meta')

describe('estudo dos melhores discos (npm run study:discs)', () => {
  it('cobre os 62 agentes, com sets e mains válidos e ordenados do melhor para o pior', () => {
    expect(entries.map(([k]) => k).sort()).toEqual(AGENTS.map((a) => a.key).sort())
    for (const [k, v] of entries) {
      expect(v.free.sets[0].rel, k).toBe(1)
      expect(v.guideVsFree, k).toBeGreaterThan(0.3)
      expect(v.guideVsFree, k).toBeLessThanOrEqual(1)
      for (const s of v.free.sets) {
        expect(s.four in discSetNames, `${k} ${s.four}`).toBe(true)
        expect(s.rel).toBeLessThanOrEqual(1)
      }
      for (const slot of ['4', '5', '6'] as const) {
        const list = v.free.mains[slot]
        expect(list[0].rel, `${k} slot ${slot}`).toBe(1)
        for (const m of list) expect(SLOT_MAIN_KEYS[slot as unknown as keyof typeof SLOT_MAIN_KEYS] as string[], `${k} ${m.main}`).toContain(m.main)
        for (let i = 1; i < list.length; i++) expect(list[i].rel).toBeLessThanOrEqual(list[i - 1].rel)
      }
    }
  })
})
