import { beforeEach, describe, expect, it } from 'vitest'
import type { EnkaImport } from '../games/zzz/enka'
import { accountProgress } from '../games/zzz/level'
import { useStore } from './store'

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
