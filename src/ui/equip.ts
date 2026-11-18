import { AGENT_BY_KEY } from '../games/zzz/data'
import { useStore } from '../state/store'
import { toast } from './Toaster'

/** Equipa discos num agente (com a troca do jogo) e avisa com um botão de desfazer. */
export function equipWithUndo(agentKey: string, discIds: string[], what: 'build' | 'disco') {
  const st = useStore.getState()
  const prev = st.discs
  const moved = discIds.filter((id) => prev.find((d) => d.id === id)?.location !== agentKey).length
  if (!moved) return
  const countByOwner = (list: typeof prev) => {
    const m = new Map<string, number>()
    for (const d of list) if (d.location && d.location !== agentKey) m.set(d.location, (m.get(d.location) ?? 0) + 1)
    return m
  }
  const beforeCounts = countByOwner(prev)
  st.equipDiscs(agentKey, discIds)
  const afterCounts = countByOwner(useStore.getState().discs)
  const name = AGENT_BY_KEY[agentKey]?.name ?? agentKey
  const emptied = [...beforeCounts.entries()]
    .filter(([k, n]) => (afterCounts.get(k) ?? 0) < n)
    .map(([k]) => AGENT_BY_KEY[k]?.name ?? k)
  const warnEmpty = emptied.length
    ? ` Atenção: ${emptied.join(', ')} ${emptied.length === 1 ? 'ficou' : 'ficaram'} com slot vazio (${name} não tinha disco nesse slot para dar em troca).`
    : ''
  toast(
    'ok',
    what === 'build'
      ? `Build equipada em ${name} (${moved} ${moved === 1 ? 'troca' : 'trocas'}). A nota nova já aparece em Avaliar builds. No jogo, faça as mesmas trocas.${warnEmpty}`
      : emptied.length
        ? `Disco equipado em ${name}.${warnEmpty}`
        : `Disco equipado em ${name}. Quem estava com ele recebeu o disco antigo desse slot, como no jogo.`,
    { label: 'Desfazer', run: () => useStore.getState().setDiscs(prev) },
  )
}
