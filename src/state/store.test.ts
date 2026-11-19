import { beforeEach, describe, expect, it } from 'vitest'
import type { EnkaImport } from '../games/zzz/enka'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import type { Disc } from '../games/zzz/types'
import { accountProgress } from '../games/zzz/level'
import { benchFor, useStore } from './store'

const imp = (over: Partial<EnkaImport> = {}): EnkaImport => ({
  uid: '1',
  nickname: 'x',
  profileId: null,
  level: null,
  ttl: 60,
  discs: [],
  wengineByAgent: { Ellen: 'DeepSeaVisitor', Jane: 'Weeping Gemini' },
  progressByAgent: { Ellen: accountProgress(1, 1), Jane: accountProgress(0, 1) },
  realByAgent: { Ellen: { level: 55, core: 4, wengineLevel: 50 } },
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

const disc = (id: string, location: string, slotKey: Disc['slotKey'] = '1'): Disc => ({
  id,
  setKey: 'WoodpeckerElectro',
  slotKey,
  level: 15,
  rarity: 'S',
  mainStatKey: 'hp',
  substats: [{ key: 'crit_', upgrades: 2 }],
  location,
})
const equipped = () => [...new Set(useStore.getState().discs.map((d) => d.location).filter(Boolean))].sort()

describe('progresso real da conta (só aviso)', () => {
  it('nível, núcleo e nível do W-Engine reais ficam no perfil e não mudam o progresso usado na nota', () => {
    useStore.getState().importProfile(imp())
    const s = useStore.getState()
    expect(s.profile?.real?.Ellen).toEqual({ level: 55, core: 4, wengineLevel: 50 })
    // a nota continua usando nível 60, núcleo F e W-Engine 60 (accountProgress)
    expect(s.progressByAgent.Ellen.level).toBe(60)
    expect(s.progressByAgent.Ellen.core).toBe(6)
  })
})

describe('trocar de conta (outro UID)', () => {
  beforeEach(() => useStore.setState({ discs: [], profile: null, wengineByAgent: {}, progressByAgent: {}, userEdits: { progress: {}, wengine: {} } }))

  it('outro UID substitui a conta anterior: nada do UID antigo fica equipado nem valendo', () => {
    useStore.getState().importProfile(
      imp({ uid: '1500000001', discs: [disc('enka_a1', 'Ellen'), disc('enka_a2', 'Miyabi')], agents: ['Ellen', 'Miyabi'], wengineByAgent: { Ellen: 'DeepSeaVisitor', Miyabi: 'HailstormShrine' }, progressByAgent: { Ellen: accountProgress(2, 1), Miyabi: accountProgress(1, 1) } }),
    )
    useStore.getState().setProgress('Ellen', accountProgress(6, 5))
    useStore.getState().importProfile(
      imp({ uid: '1500000002', discs: [disc('enka_b1', 'Jane'), disc('enka_b2', 'Ellen')], agents: ['Jane', 'Ellen'], wengineByAgent: { Jane: 'FusionCompiler', Ellen: 'SteelCushion' }, progressByAgent: { Jane: accountProgress(0, 1), Ellen: accountProgress(0, 1) } }),
    )
    const s = useStore.getState()
    expect(equipped()).toEqual(['Ellen', 'Jane'])
    expect(s.discs.map((d) => d.id).sort()).toEqual(['enka_b1', 'enka_b2'])
    expect(s.wengineByAgent).toEqual({ Jane: 'FusionCompiler', Ellen: 'SteelCushion' })
    // a edição de mindscape era da conta antiga: a Ellen da conta nova vem do UID novo
    expect(s.progressByAgent.Ellen).toEqual(accountProgress(0, 1))
    expect(s.progressByAgent.Miyabi).toBeUndefined()
    expect(s.userEdits).toEqual({ progress: {}, wengine: {} })
    expect(s.profile?.uid).toBe('1500000002')
  })

  it('UID depois do exemplo: os agentes do exemplo somem', () => {
    const sample = sampleInventory(7)
    useStore.getState().setDiscs(sample.discs, sample.wengineByAgent, {})
    useStore.getState().importProfile(imp({ uid: '1500000003', discs: [disc('enka_c1', 'Jane')], agents: ['Jane'] }))
    expect(equipped()).toEqual(['Jane'])
    expect(useStore.getState().discs.some((d) => d.id.startsWith('exemplo_'))).toBe(false)
  })

  it('inventário importado por arquivo + UID da conta: junta os dois (como antes)', () => {
    useStore.getState().setDiscs([disc('zood_1', 'Lycaon'), disc('zood_2', 'Ellen'), disc('zood_3', '')])
    useStore.getState().importProfile(imp({ uid: '1500000004', discs: [disc('enka_d1', 'Ellen')], agents: ['Ellen'] }))
    const s = useStore.getState()
    expect(s.discs.map((d) => d.id).sort()).toEqual(['enka_d1', 'zood_1', 'zood_2', 'zood_3'])
    // o disco que o arquivo dizia estar na Ellen sai dela: quem manda nos equipados da vitrine é o UID
    expect(s.discs.find((d) => d.id === 'zood_2')?.location).toBe('')
    expect(equipped()).toEqual(['Ellen', 'Lycaon'])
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

describe('equipar discos no site', () => {
  it('troca como no jogo: quem cedeu o disco recebe o antigo do slot; disco livre deixa o antigo livre', async () => {
    const { equipDiscs } = await import('./store')
    const discs = [disc('a1', 'Ellen', '1'), disc('a4', 'Ellen', '4'), disc('b1', 'Jane', '1'), disc('f4', '', '4'), disc('a2', 'Ellen', '2')]
    const out = equipDiscs(discs, 'Ellen', ['b1', 'f4', 'a2'])
    const at = (id: string) => out.find((d) => d.id === id)!.location
    expect(at('b1')).toBe('Ellen')
    expect(at('a1')).toBe('Jane')
    expect(at('f4')).toBe('Ellen')
    expect(at('a4')).toBe('')
    expect(at('a2')).toBe('Ellen')
    // disco que já estava no agente não muda nada: mesma referência
    expect(out.find((d) => d.id === 'a2')).toBe(discs[4])
  })
})

describe('reimportação na mesma conta e sincronização Avaliar ↔ Otimizar', () => {
  beforeEach(() => {
    useStore.setState({
      discs: [],
      profile: null,
      wengineByAgent: {},
      progressByAgent: {},
      userEdits: { progress: {}, wengine: {} },
      benchByAgent: {},
      teammatePresets: {},
      mode: 'solo',
      view: 'builds',
    })
  })

  it('limpa discos antigos de agente da vitrine que voltou sem discos e preserva a aba atual na mesma conta', () => {
    useStore.getState().importProfile(
      imp({
        uid: '1500000010',
        discs: [disc('enka_1', 'Ellen', '1'), disc('enka_2', 'Soukaku', '1')],
        agents: ['Ellen', 'Soukaku'],
      }),
    )
    useStore.getState().setView('optimizer')
    // Soukaku continua na vitrine, mas agora sem nenhum disco equipado no jogo
    useStore.getState().importProfile(
      imp({
        uid: '1500000010',
        discs: [disc('enka_1', 'Ellen', '1')],
        agents: ['Ellen', 'Soukaku'],
      }),
    )
    const s = useStore.getState()
    expect(s.discs.find((d) => d.id === 'enka_2')?.location).toBe('')
    expect(s.view).toBe('optimizer')
  })

  it('syncTeamFromBench copia o time da Avaliação para o Otimizador com colegas equipados e presets', async () => {
    const { syncTeamFromBench } = await import('../app/benchmark')
    const lighterDiscs = (['1', '2', '3', '4', '5', '6'] as const).map((s) => disc(`l_${s}`, 'Lighter', s))
    useStore.setState({ discs: lighterDiscs })
    useStore.getState().updateBenchTeammate('Ellen', 1, { agentKey: 'AstraYao', mindscape: 2, refine: 3 })
    syncTeamFromBench('Ellen')
    const s = useStore.getState()
    expect(s.mode).toBe('team')
    expect(s.teammates[0].agentKey).toBe('Lighter')
    expect(s.teammates[0].source).toBe('equipped')
    expect(s.teammates[1]).toMatchObject({ agentKey: 'AstraYao', source: 'manual', mindscape: 2, refine: 3 })
  })
})

describe('CRUD manual de discos e filtros por agente', () => {
  beforeEach(() => {
    useStore.setState({
      agentKey: 'Ellen',
      discs: [],
      filtersByAgent: {},
      filters: {
        setFour: null,
        setTwo: [],
        mains: {},
        minLevel: 0,
        onlyS: false,
        allowEquippedByOthers: false,
        lockedAgents: [],
        includeNoFour: true,
        constraints: [],
        topK: 10,
        fast: true,
        objective: 'auto',
      },
    })
  })

  it('addDisc equipa o novo disco e desequipa qualquer disco anterior no mesmo agente e slot', () => {
    const d1 = disc('d1', 'Ellen', '4')
    useStore.setState({ discs: [d1] })
    const d2 = disc('d2', 'Ellen', '4')
    useStore.getState().addDisc(d2)
    const discs = useStore.getState().discs
    expect(discs).toHaveLength(2)
    expect(discs.find((d) => d.id === 'd2')?.location).toBe('Ellen')
    expect(discs.find((d) => d.id === 'd1')?.location).toBe('')
  })

  it('updateDisc, toggleLockDisc, unequipDisc e deleteDisc atualizam o inventário corretamente', () => {
    const d1 = disc('d1', 'Ellen', '1')
    const d2 = disc('d2', 'Soukaku', '1')
    useStore.setState({ discs: [d1, d2] })

    useStore.getState().toggleLockDisc('d1')
    expect(useStore.getState().discs.find((d) => d.id === 'd1')?.lock).toBe(true)

    useStore.getState().updateDisc('d2', { location: 'Ellen', level: 12 })
    expect(useStore.getState().discs.find((d) => d.id === 'd2')?.location).toBe('Ellen')
    expect(useStore.getState().discs.find((d) => d.id === 'd2')?.level).toBe(12)
    expect(useStore.getState().discs.find((d) => d.id === 'd1')?.location).toBe('')

    useStore.getState().unequipDisc('d2')
    expect(useStore.getState().discs.find((d) => d.id === 'd2')?.location).toBe('')

    useStore.getState().deleteDisc('d1')
    expect(useStore.getState().discs.map((d) => d.id)).toEqual(['d2'])
  })

  it('setAgent salva e restaura filtros por agente e resetFilters limpa os filtros do agente atual', () => {
    useStore.getState().setFilters({ setFour: 'PolarMetal', minLevel: 12, onlyS: false })
    expect(useStore.getState().filtersByAgent.Ellen?.setFour).toBe('PolarMetal')
    expect(useStore.getState().filtersByAgent.Ellen?.minLevel).toBe(12)

    useStore.getState().setAgent('Miyabi')
    expect(useStore.getState().filters.setFour).toBeNull()
    expect(useStore.getState().filters.minLevel).toBe(15)
    expect(useStore.getState().filters.onlyS).toBe(true)

    useStore.getState().setFilters({ setFour: 'BranchBladeSong', objective: 'self' })
    useStore.getState().setAgent('Ellen')
    expect(useStore.getState().filters.setFour).toBe('PolarMetal')
    expect(useStore.getState().filters.minLevel).toBe(12)
    expect(useStore.getState().filters.onlyS).toBe(false)

    useStore.getState().resetFilters()
    expect(useStore.getState().filters.setFour).toBeNull()
    expect(useStore.getState().filters.minLevel).toBe(15)
    expect(useStore.getState().filtersByAgent.Ellen?.setFour).toBeNull()

    useStore.getState().setAgent('Miyabi')
    expect(useStore.getState().filters.setFour).toBe('BranchBladeSong')
    expect(useStore.getState().filters.objective).toBe('self')
  })
})

