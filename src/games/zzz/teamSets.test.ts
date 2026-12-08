import { describe, expect, it } from 'vitest'
import { playerStatsFor } from '../../app/benchmark'
import { useStore } from '../../state/store'
import { AGENT_BY_KEY } from './data'
import type { TeammateStats } from './kits'
import { computeTeammate, duplicateTeamSets, emptyManualStats, teamBuffs, teamFourSetsOf, type TeammateInfo } from './team'
import type { Disc, DiscMainKey, DiscSlot } from './types'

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

  it('computeTeammate aplica conversões do kit e sets de 4p próprios igual a playerStatsFor', () => {
    const st = useStore.getState()
    const mkDisc = (slotKey: DiscSlot, setKey: string, mainStatKey: DiscMainKey, location: string): Disc => ({
      id: `${location}_${slotKey}`,
      setKey,
      slotKey,
      rarity: 'S',
      level: 15,
      mainStatKey,
      substats: [{ key: 'crit_', upgrades: 2 }, { key: 'atk_', upgrades: 2 }],
      location,
      lock: true,
    })
    // Trigger com 4p Shadow Harmony (+12% ATK em combate e +12% Taxa Crít.)
    const triggerDiscs: Disc[] = [
      mkDisc('1', 'ShadowHarmony', 'hp', 'Trigger'),
      mkDisc('2', 'ShadowHarmony', 'atk', 'Trigger'),
      mkDisc('3', 'ShadowHarmony', 'def', 'Trigger'),
      mkDisc('4', 'ShadowHarmony', 'crit_dmg_', 'Trigger'),
      mkDisc('5', 'WoodpeckerElectro', 'electric_dmg_', 'Trigger'),
      mkDisc('6', 'WoodpeckerElectro', 'impact_', 'Trigger'),
    ]
    const trigInfo = computeTeammate({ agentKey: 'Trigger', wengineKey: null, source: 'equipped', manual: emptyManualStats(), manualFourSet: null }, triggerDiscs, undefined, { setControls: st.setControls, enemyStunned: true })!
    const trigPlayer = playerStatsFor(st, 'Trigger', null, triggerDiscs)
    expect(trigInfo.stats.crit_).toBeCloseTo(trigPlayer.crit_, 6)
    expect(trigInfo.stats.atk).toBeCloseTo(trigPlayer.atk, 6)

    // Nangong Yu com disco 6 de Maestria (conversão Maestria -> Impacto do núcleo)
    const ngyDiscs: Disc[] = [
      mkDisc('1', 'PhaethonsMelody', 'hp', 'NangongYu'),
      mkDisc('2', 'PhaethonsMelody', 'atk', 'NangongYu'),
      mkDisc('3', 'ShockstarDisco', 'def', 'NangongYu'),
      mkDisc('4', 'ShockstarDisco', 'crit_', 'NangongYu'),
      mkDisc('5', 'KingOfTheSummit', 'physical_dmg_', 'NangongYu'),
      mkDisc('6', 'KingOfTheSummit', 'anomMas_', 'NangongYu'),
    ]
    const ngyInfo = computeTeammate({ agentKey: 'NangongYu', wengineKey: null, source: 'equipped', manual: emptyManualStats(), manualFourSet: null }, ngyDiscs, undefined, { setControls: st.setControls, enemyStunned: true })!
    const ngyPlayer = playerStatsFor(st, 'NangongYu', null, ngyDiscs)
    expect(ngyInfo.stats.impact).toBeCloseTo(ngyPlayer.impact, 6)
    expect(ngyInfo.stats.impact).toBeGreaterThan(150)
  })

  it('Freedom Blues 4p vale só quando o colega tem o mesmo atributo do agente e avisa duplicata por atributo', () => {
    const st = useStore.getState()
    // Jane (Físico) recebe Freedom Blues 4p da Piper (Físico), mas não da Soukaku (Gelo)
    const sameAttr = teamBuffs(AGENT_BY_KEY.Jane, [info('Piper', ['FreedomBlues'])], st.setControls, st.kitControls, false)
    expect(sameAttr.lines.find((l) => l.stat === 'anomBuildupResRed_')?.value).toBeCloseTo(0.2, 9)
    expect(sameAttr.providedSets).toContain('FreedomBlues')

    const diffAttr = teamBuffs(AGENT_BY_KEY.Jane, [info('Soukaku', ['FreedomBlues'])], st.setControls, st.kitControls, false)
    expect(diffAttr.lines.find((l) => l.stat === 'anomBuildupResRed_')).toBeUndefined()
    expect(diffAttr.providedSets).not.toContain('FreedomBlues')

    // dois colegas Físicos com Freedom Blues 4p não acumulam
    const twoSame = teamBuffs(AGENT_BY_KEY.Jane, [info('Piper', ['FreedomBlues']), info('Alice', ['FreedomBlues'])], st.setControls, st.kitControls, false)
    const fbLines = twoSame.lines.filter((l) => l.stat === 'anomBuildupResRed_')
    expect(fbLines).toHaveLength(1)
    expect(fbLines[0].value).toBeCloseTo(0.2, 9)

    // aviso de set duplicado: mesmo atributo avisa, atributos diferentes não
    expect(duplicateTeamSets([member('Jane', ['FreedomBlues']), member('Soukaku', ['FreedomBlues'])])).toEqual([])
    const dup = duplicateTeamSets([member('Jane', ['FreedomBlues']), member('Piper', ['FreedomBlues'])])
    expect(dup).toHaveLength(1)
    expect(dup[0]).toMatchObject({ setKey: 'FreedomBlues', members: ['Jane', 'Piper'] })
  })

  it('Bloodwing Nocturne 4p: entrega +8% Dano Afiado ao time só quando o Atordoador tem Taxa Crít. >= 50%', () => {
    const st = useStore.getState()
    const low = teamBuffs(AGENT_BY_KEY.Sunbringer, [info('Roxy', ['BloodwingNocturne'], { crit_: 0.45 })], st.setControls, st.kitControls, false)
    expect(low.lines.find((l) => l.stat === 'sharp_dmg_')).toBeUndefined()

    const high = teamBuffs(AGENT_BY_KEY.Sunbringer, [info('Roxy', ['BloodwingNocturne'], { crit_: 0.55 })], st.setControls, st.kitControls, false)
    expect(high.lines.find((l) => l.stat === 'sharp_dmg_')?.value).toBeCloseTo(0.08, 9)

    // não-atordoador não dispara o buff de time
    const nonStun = teamBuffs(AGENT_BY_KEY.Sunbringer, [info('Robin', ['BloodwingNocturne'], { crit_: 0.8 })], st.setControls, st.kitControls, false)
    expect(nonStun.lines.find((l) => l.stat === 'sharp_dmg_')).toBeUndefined()
  })
})
