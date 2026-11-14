import { describe, expect, it } from 'vitest'
import { benchmarkScenario } from '../../app/benchmark'
import { stateFor } from '../../app/evaluate'
import { buildInput, teamContext } from '../../app/optimize'
import { teamValueByCarry } from '../../app/teamValue'
import { prepareZzz } from './problem'
import { benchmarkReference } from './score'
import { useStore } from '../../state/store'
import { sampleDiscs } from './sample'
import { AGENTS, AGENT_BY_KEY } from './data'
import discSetNames from './data/discSetNames.json'
import guia from './data/guiaV33.json'
import { SLOT_MAIN_KEYS } from './discs'
import { DEFAULT_KIT_OPTIONS, guideTeams, recommendedFor, resolveKit, secondarySets } from './kit'

type Entry = { four: string[]; two: string[]; mains: Record<'4' | '5' | '6', string[]>; teams: string[][] }
const entries = Object.entries((guia as unknown as { agents: Record<string, Entry> }).agents)

describe('guia da versão 3.3: dados', () => {
  it('cobre os 62 agentes, com sets, mains (válidos para o espaço) e colegas que existem', () => {
    expect(entries.map(([k]) => k).sort()).toEqual(AGENTS.map((a) => a.key).sort())
    for (const [k, e] of entries) {
      expect(e.four.length, k).toBeGreaterThan(0)
      for (const s of [...e.four, ...e.two]) expect(s in discSetNames, `${k}: ${s}`).toBe(true)
      for (const slot of ['4', '5', '6'] as const) {
        expect(e.mains[slot].length, `${k} ${slot}`).toBeGreaterThan(0)
        for (const m of e.mains[slot]) expect(SLOT_MAIN_KEYS[slot as unknown as keyof typeof SLOT_MAIN_KEYS] as string[], `${k} ${slot} ${m}`).toContain(m)
      }
      expect(e.teams.length, k).toBeGreaterThan(0)
      for (const t of e.teams) for (const m of t) expect(AGENT_BY_KEY[m], `${k} time ${m}`).toBeTruthy()
    }
  })

  it('entra na build recomendada sem tirar as outras fontes, e os times viram opções', () => {
    // 4p que só o guia lista para a Anby (atordoadora): Astral Voice
    expect(recommendedFor('Anby')!.four).toContain('KingOfTheSummit')
    expect(recommendedFor('Claret')!.mains['6']).toContain('def_')
    expect(secondarySets('Ellen').two.has('PolarMetal')).toBe(true)
    const t = guideTeams('Ellen')
    expect(t[0].mates).toEqual(['Dialyn', 'AstraYao'])
    expect(t.every((x) => x.mates.length > 0 && !x.mates.includes('Ellen'))).toBe(true)
  })

  it('valor no time por atacante dos times do guia: um por atacante, sem repetir, do maior ganho para o menor', () => {
    const discs = sampleDiscs(60, 7).slice(0, 6).map((d) => ({ ...d, location: 'Lycaon' }))
    const list = teamValueByCarry({ ...useStore.getState(), discs }, 'Lycaon', discs, (guia as unknown as { agents: Record<string, Entry> }).agents.Lycaon.teams)
    expect(list.length).toBeGreaterThanOrEqual(1)
    expect(new Set(list.map((v) => v.carryKey)).size).toBe(list.length)
    for (let i = 1; i < list.length; i++) expect(list[i].gainBench).toBeLessThanOrEqual(list[i - 1].gainBench)
    for (const v of list) expect(v.gainBench).toBeGreaterThan(0)
  })

  it('a referência usa o 4p confirmado do guia 3.3, não o de maior dano do motor', () => {
    const four = (k: string) => {
      const sc = benchmarkScenario(stateFor(useStore.getState(), k), k)
      const prep = prepareZzz({ ...buildInput(sc, teamContext(sc)), discs: [] })
      return benchmarkReference(prep, recommendedFor(k)).ideal.sets.four
    }
    expect(four('Lycaon')).toBe('KingOfTheSummit')
    expect(four('Trigger')).toBe('KingOfTheSummit')
    expect(four('Nicole')).toBe('MoonlightLullaby')
    expect(four('Burnice')).toBe('FreedomBlues')
    expect(four('Piper')).toBe('FangedMetal')
    // Ellen sem Dialyn no time: Woodpecker (e não o Puffer, que só passa na frente com a Dialyn)
    expect(four('Ellen')).toBe('WoodpeckerElectro')
  })

  it('Caesar: o adicional (+25% de vulnerabilidade) vale com qualquer colega que faça Defensive Assist, como Ye Shunguang + Zhao', () => {
    const lines = (team: (typeof AGENTS)[number][] | null) =>
      resolveKit('Caesar', null, undefined, { ...DEFAULT_KIT_OPTIONS, team }).lines.filter((l) => l.stat === 'dmgInc_' && l.on && (l.value ?? 0) > 0)
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.YeShunguang, AGENT_BY_KEY.Zhao]).length).toBeGreaterThan(0)
    expect(lines([AGENT_BY_KEY.Caesar])).toHaveLength(0)
    // 6 agentes têm Evasive Assist, não Defensive: só com eles no time o adicional não ativa (sem outro Sons of Calydon)
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.ZhuYuan, AGENT_BY_KEY.AstraYao])).toHaveLength(0)
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.Rina, AGENT_BY_KEY.AstraYao])).toHaveLength(0)
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.ZhuYuan, AGENT_BY_KEY.Zhao]).length).toBeGreaterThan(0)
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.Grace, AGENT_BY_KEY.Rina])).toHaveLength(0)
    // Billy é dos Cunning Hares (não Sons of Calydon) e tem Evasive Assist: não ativa; a Pulchra ativa pela facção
    expect(AGENT_BY_KEY.Billy.faction).toBe('CunningHares')
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.Billy, AGENT_BY_KEY.Rina])).toHaveLength(0)
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.Pulchra, AGENT_BY_KEY.Rina]).length).toBeGreaterThan(0)
    // ... ou com outro agente dos Sons of Calydon (Lucy), mesmo ao lado de quem só tem Evasive Assist
    expect(lines([AGENT_BY_KEY.Caesar, AGENT_BY_KEY.Lucy, AGENT_BY_KEY.AstraYao]).length).toBeGreaterThan(0)
  })
})
