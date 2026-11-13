import { beforeEach, describe, expect, it } from 'vitest'
import type { EnkaImport } from '../games/zzz/enka'
import { accountProgress } from '../games/zzz/level'
import { benchFor, useStore } from './store'

const imp = (over: Partial<EnkaImport> = {}): EnkaImport => ({
  uid: '1',
  nickname: 'x',
  ttl: 60,
  discs: [],
  wengineByAgent: { Ellen: 'DeepSeaVisitor', Jane: 'Weeping Gemini' },
  progressByAgent: { Ellen: accountProgress(1, 1), Jane: accountProgress(0, 1) },
  agents: ['Ellen', 'Jane'],
  warnings: [],
  ...over,
})

describe('edições do usuário e reimportação do UID', () => {
  beforeEach(() => useStore.getState().clearUserEdits())

  it('mindscape e W-Engine alterados na tela não são sobrescritos ao buscar o UID de novo', () => {
    const st = useStore.getState()
    st.importProfile(imp())
    useStore.getState().setProgress('Ellen', accountProgress(6, 5))
    useStore.getState().setAgent('Ellen')
    useStore.getState().setWengine('SteelCushion')
    useStore.getState().importProfile(imp())
    const s = useStore.getState()
    expect(s.progressByAgent.Ellen).toEqual(accountProgress(6, 5))
    expect(s.wengineByAgent.Ellen).toBe('SteelCushion')
    // agente sem edição continua vindo do UID
    expect(s.progressByAgent.Jane).toEqual(accountProgress(0, 1))
    expect(s.userEdits.progress.Ellen).toBe(true)
  })

  it('"usar só os dados do UID" esquece as edições e a próxima importação volta a valer', () => {
    useStore.getState().setProgress('Ellen', accountProgress(6, 5))
    useStore.getState().clearUserEdits()
    useStore.getState().importProfile(imp())
    expect(useStore.getState().progressByAgent.Ellen).toEqual(accountProgress(1, 1))
  })
})

describe('ajustes salvos por colega do time de referência', () => {
  beforeEach(() => {
    useStore.setState({ benchByAgent: {} })
    useStore.getState().clearTeammatePresets()
  })

  it('o que se ajusta num colega vale em outros times, e vem junto ao trocar o colega', () => {
    // Ellen (Game8): Lighter + Astra Yao. Ajusta Lighter para M2 R3.
    const lighterIdx = benchFor({}, 'Ellen').team.findIndex((t) => t.agentKey === 'Lighter')
    useStore.getState().updateBenchTeammate('Ellen', lighterIdx, { mindscape: 2, refine: 3 })
    // Hugo também usa Lighter: já aparece com M2 R3, sem editar o time dele
    const st = useStore.getState()
    const hugo = benchFor(st.benchByAgent, 'Hugo', st.teammatePresets).team.find((t) => t.agentKey === 'Lighter')!
    expect(hugo).toMatchObject({ mindscape: 2, refine: 3 })
    // ajuste de M/R não congela o time da Ellen: ele continua seguindo a regra
    expect(st.benchByAgent.Ellen).toBeUndefined()
    expect(benchFor(st.benchByAgent, 'Ellen', st.teammatePresets).team.find((t) => t.agentKey === 'Lighter')).toMatchObject({ mindscape: 2, refine: 3 })
    // trocar o 2º colega de Hugo por Lighter... e o ajuste vem junto
    useStore.getState().updateBenchTeammate('Velina', 0, { agentKey: 'Lighter' })
    const v = useStore.getState().benchByAgent.Velina.team[0]
    expect(v).toMatchObject({ agentKey: 'Lighter', mindscape: 2, refine: 3 })
  })

  it('"esquecer ajustes dos colegas" volta ao padrão', () => {
    const lighterIdx = benchFor({}, 'Ellen').team.findIndex((t) => t.agentKey === 'Lighter')
    useStore.getState().updateBenchTeammate('Ellen', lighterIdx, { mindscape: 2 })
    useStore.getState().clearTeammatePresets()
    const st = useStore.getState()
    expect(benchFor({}, 'Hugo', st.teammatePresets).team.find((t) => t.agentKey === 'Lighter')?.mindscape ?? 0).toBe(0)
  })
})
