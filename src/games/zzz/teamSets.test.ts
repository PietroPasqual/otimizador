import { describe, expect, it } from 'vitest'
import { useStore } from '../../state/store'
import { AGENT_BY_KEY } from './data'
import type { TeammateStats } from './kits'
import { duplicateTeamSets, teamBuffs, teamFourSetsOf, type TeammateInfo } from './team'

const stats = (patch: Partial<TeammateStats> = {}): TeammateStats => ({ atkInitial: 2500, atk: 2500, hpInitial: 9000, hp: 9000, def: 800, crit_: 0.2, crit_dmg_: 0.5, pen_: 0, anomProf: 90, anomMas: 100, impact: 150, ...patch })
const info = (key: string, fourSets: string[], patch: Partial<TeammateStats> = {}): TeammateInfo => ({ agent: AGENT_BY_KEY[key], stats: stats(patch), fourSets, discs: [], missingSlots: [] })
const member = (key: string, fourSets: string[]) => ({ name: AGENT_BY_KEY[key].name, agent: AGENT_BY_KEY[key], fourSets })
const lines = (infos: TeammateInfo[]) => {
  const st = useStore.getState()
  return teamBuffs(AGENT_BY_KEY.Ellen, infos, st.setControls, st.kitControls, false).lines.filter((l) => l.label.endsWith('4p'))
}

describe('set 4p de equipe repetido no time', () => {
  it('só conta o set de equipe que vale para a função do agente (Rei do Cume é de atordoador)', () => {
    expect(teamFourSetsOf(AGENT_BY_KEY.AstraYao, ['AstralVoice'])).toEqual(['AstralVoice'])
    expect(teamFourSetsOf(AGENT_BY_KEY.Trigger, ['KingOfTheSummit'])).toEqual(['KingOfTheSummit'])
    expect(teamFourSetsOf(AGENT_BY_KEY.AstraYao, ['KingOfTheSummit'])).toEqual([])
    expect(teamFourSetsOf(AGENT_BY_KEY.Ellen, ['FangedMetal'])).toEqual([])
  })

  it('detecta dois ou mais membros com o mesmo 4p de equipe, com os nomes', () => {
    const d = duplicateTeamSets([member('Ellen', ['FangedMetal']), member('AstraYao', ['AstralVoice']), member('Caesar', ['AstralVoice'])])
    expect(d).toHaveLength(1)
    expect(d[0]).toMatchObject({ setKey: 'AstralVoice', members: ['Astra Yao', 'Caesar'] })
    expect(duplicateTeamSets([member('AstraYao', ['AstralVoice']), member('Caesar', ['ProtoPunk'])])).toEqual([])
    // set de equipe de outra função não conta, mesmo repetido
    expect(duplicateTeamSets([member('AstraYao', ['KingOfTheSummit']), member('Caesar', ['KingOfTheSummit'])])).toEqual([])
  })

  it('o agente em edição conta como membro (4p que ele já usa ou o fixado nos filtros)', () => {
    expect(duplicateTeamSets([member('AstraYao', ['AstralVoice']), member('Soukaku', ['AstralVoice'])])[0].members).toHaveLength(2)
  })

  it('o buff do mesmo 4p de equipe de dois colegas vale uma vez só', () => {
    const one = lines([info('AstraYao', ['AstralVoice'])])
    const two = lines([info('AstraYao', ['AstralVoice']), info('Caesar', ['AstralVoice'])])
    expect(one.length).toBeGreaterThan(0)
    expect(two).toHaveLength(one.length)
    expect(two[0].value).toBeCloseTo(one[0].value, 9)
    // sets diferentes continuam somando
    expect(lines([info('AstraYao', ['AstralVoice']), info('Caesar', ['ProtoPunk'])]).length).toBeGreaterThan(one.length)
  })

  it('Rei do Cume repetido: vale o maior bônus (Taxa Crít. do colega acima de 50%), uma vez', () => {
    const low = lines([info('Trigger', ['KingOfTheSummit'], { crit_: 0.2 })])
    const both = lines([info('Trigger', ['KingOfTheSummit'], { crit_: 0.2 }), info('NangongYu', ['KingOfTheSummit'], { crit_: 0.6 })])
    expect(low[0].value).toBeCloseTo(0.15, 9)
    expect(both).toHaveLength(1)
    expect(both[0].value).toBeCloseTo(0.3, 9)
  })
})
