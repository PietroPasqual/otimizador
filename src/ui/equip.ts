import { AGENT_BY_KEY } from '../games/zzz/data'
import { useStore } from '../state/store'
import { toast } from './Toaster'

/** Equipa discos num agente (com a troca do jogo) e avisa com um botão de desfazer. */
export function equipWithUndo(agentKey: string, discIds: string[], what: 'build' | 'disco') {
  const st = useStore.getState()
  const prev = st.discs
  const moved = discIds.filter((id) => prev.find((d) => d.id === id)?.location !== agentKey).length
  if (!moved) return
  st.equipDiscs(agentKey, discIds)
  const name = AGENT_BY_KEY[agentKey]?.name ?? agentKey
  toast(
    'ok',
    what === 'build'
      ? `Build equipada em ${name} (${moved} ${moved === 1 ? 'troca' : 'trocas'}). A nota nova já aparece em Avaliar builds. No jogo, faça as mesmas trocas.`
      : `Disco equipado em ${name}. Quem estava com ele recebeu o disco antigo desse slot, como no jogo.`,
    { label: 'Desfazer', run: () => useStore.getState().setDiscs(prev) },
  )
}
