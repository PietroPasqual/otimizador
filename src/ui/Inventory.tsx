import { type ChangeEvent, type FormEvent, useEffect, useRef, useState } from 'react'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { SET_BY_KEY } from '../games/zzz/sets'
import { EnkaError, fetchEnka, isValidUid } from '../games/zzz/enka'
import { dedupeSlots, exportInventory, mergeDiscs, parseInventory, preserveVerified } from '../games/zzz/inventoryFile'
import { isNewAccount, useStore } from '../state/store'
import { fmtInt } from './format'
import { toast } from './Toaster'

export function Inventory() {
  const discs = useStore((s) => s.discs)
  const setDiscs = useStore((s) => s.setDiscs)
  const importProfile = useStore((s) => s.importProfile)
  const profile = useStore((s) => s.profile)
  const userEdits = useStore((s) => s.userEdits)
  const clearUserEdits = useStore((s) => s.clearUserEdits)
  const hasEdits = Object.keys(userEdits.progress).length + Object.keys(userEdits.wengine).length > 0
  const [uid, setUid] = useState(profile?.uid ?? '')
  useEffect(() => {
    setUid(profile?.uid ?? '')
  }, [profile?.uid])
  const [loadingUid, setLoadingUid] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [message, setMessageState] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  // a mensagem fica no painel e também vira um aviso na tela (o painel pode estar recolhido ou fora de vista)
  const setMessage = (m: { kind: 'ok' | 'error'; text: string } | null) => {
    setMessageState(m)
    if (m) toast(m.kind, m.text)
  }

  const pullUid = async (e: FormEvent) => {
    e.preventDefault()
    const clean = uid.trim()
    if (!isValidUid(clean)) {
      setMessage({ kind: 'error', text: 'Digite o UID do seu perfil no jogo (9 ou 10 dígitos).' })
      return
    }
    setLoadingUid(true)
    setMessage(null)
    try {
      const res = await fetchEnka(clean)
      const withDiscs = new Set(res.discs.map((d) => d.location))
      if (!res.agents.length) {
        setMessage({
          kind: 'error',
          text: 'A vitrine desse perfil está vazia ou com os detalhes ocultos. No jogo, coloque agentes na vitrine do perfil e deixe os detalhes visíveis.',
        })
        return
      }
      const before = useStore.getState()
      const newAccount = isNewAccount(before, res.uid)
      // conta nova começa do zero; na mesma conta, as edições feitas na tela continuam valendo
      const kept = newAccount ? [] : res.agents.filter((k) => before.userEdits.progress[k] || before.userEdits.wengine[k])
      importProfile(res)
      const who = res.nickname ? `${res.nickname}: ` : ''
      const names = res.agents.map((k) => AGENT_BY_KEY[k]?.name ?? k).join(', ')
      const noDiscs = res.agents.filter((k) => !withDiscs.has(k))
      const text = `${newAccount && before.discs.length ? 'Conta nova: os dados anteriores foram substituídos. ' : ''}${who}${res.agents.length} ${res.agents.length === 1 ? 'agente' : 'agentes'} da vitrine (${names}), ${res.discs.length} discos.${
        noDiscs.length ? ` Sem discos na vitrine: ${noDiscs.map((k) => AGENT_BY_KEY[k]?.name ?? k).join(', ')}.` : ''
      }${kept.length ? ` Mantive as suas edições (mindscape, refino ou W-Engine) de: ${kept.map((k) => AGENT_BY_KEY[k]?.name ?? k).join(', ')}.` : ''}${
        res.warnings.length ? ` Avisos: ${res.warnings.join('; ')}.` : ''
      }`
      setMessageState({ kind: 'ok', text })
      toast(
        'ok',
        text,
        before.discs.length || before.profile
          ? {
              label: 'Desfazer',
              run: () =>
                useStore.setState({
                  discs: before.discs,
                  wengineByAgent: before.wengineByAgent,
                  progressByAgent: before.progressByAgent,
                  profile: before.profile,
                  userEdits: before.userEdits,
                  agentKey: before.agentKey,
                  wengineKey: before.wengineKey,
                  view: before.view,
                }),
            }
          : undefined,
      )
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof EnkaError ? err.message : 'Não deu para buscar esse UID agora. Tente de novo em alguns minutos.' })
    } finally {
      setLoadingUid(false)
    }
  }

  const fileRef = useRef<HTMLInputElement>(null)
  const [fileMode, setFileMode] = useState<'merge' | 'replace'>('merge')

  const exportFile = () => {
    const url = URL.createObjectURL(new Blob([exportInventory(useStore.getState().discs)], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `zzz-inventario-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 20 * 1024 * 1024) return setMessage({ kind: 'error', text: 'Arquivo grande demais (máximo 20 MB).' })
    const parsed = parseInventory(await file.text())
    if (!parsed.discs.length) return setMessage({ kind: 'error', text: `Nenhum disco válido no arquivo. ${parsed.errors.join(' ')}` })
    const beforeState = useStore.getState()
    const before = beforeState.discs
    const incoming = dedupeSlots(parsed.discs)
    const nextDiscs = fileMode === 'merge' ? mergeDiscs(before, incoming) : preserveVerified(before, incoming)
    const nextWengines =
      fileMode === 'merge'
        ? parsed.wengineByAgent
          ? {
              ...beforeState.wengineByAgent,
              ...Object.fromEntries(Object.entries(parsed.wengineByAgent).filter(([k]) => !beforeState.userEdits.wengine[k])),
            }
          : beforeState.wengineByAgent
        : (parsed.wengineByAgent ?? beforeState.wengineByAgent)
    const nextProgress =
      fileMode === 'merge'
        ? parsed.progressByAgent
          ? {
              ...beforeState.progressByAgent,
              ...Object.fromEntries(Object.entries(parsed.progressByAgent).filter(([k]) => !beforeState.userEdits.progress[k])),
            }
          : beforeState.progressByAgent
        : (parsed.progressByAgent ?? beforeState.progressByAgent)
    useStore.setState({
      discs: nextDiscs,
      wengineByAgent: nextWengines,
      progressByAgent: nextProgress,
      wengineKey: nextWengines[beforeState.agentKey] ?? beforeState.wengineKey,
    })
    const skipped = parsed.skipped ? ` ${parsed.skipped} ${parsed.skipped === 1 ? 'disco recusado' : 'discos recusados'}: ${parsed.errors.join('; ')}.` : ''
    toast(
      'ok',
      `${fileMode === 'merge' ? 'Mesclei' : 'Substituí o inventário por'} ${fmtInt(incoming.length)} ${incoming.length === 1 ? 'disco' : 'discos'} do arquivo.${skipped}`,
      {
        label: 'Desfazer',
        run: () =>
          useStore.setState({
            discs: beforeState.discs,
            wengineByAgent: beforeState.wengineByAgent,
            progressByAgent: beforeState.progressByAgent,
            profile: beforeState.profile,
            userEdits: beforeState.userEdits,
            wengineKey: beforeState.wengineKey,
          }),
      },
    )
    setMessageState({ kind: 'ok', text: `Arquivo: ${fmtInt(incoming.length)} ${incoming.length === 1 ? 'disco' : 'discos'} ${fileMode === 'merge' ? 'mesclados' : 'no lugar do inventário'}.${skipped}` })
  }

  const equippedBy = new Map<string, number>()
  for (const d of discs) if (d.location) equippedBy.set(d.location, (equippedBy.get(d.location) ?? 0) + 1)
  const setCounts = new Map<string, number>()
  for (const d of discs) setCounts.set(d.setKey, (setCounts.get(d.setKey) ?? 0) + 1)
  const topSets = [...setCounts].sort((a, b) => b[1] - a[1]).slice(0, 4)

  return (
    <section className="section" aria-labelledby="inv-title">
      <h2 id="inv-title">
        Inventário <small>{discs.length ? `${fmtInt(discs.length)} discos` : 'vazio'}</small>
      </h2>
      <form className="uid-form" onSubmit={pullUid}>
        <label className="field">
          <span>Puxar pelo UID do jogo</span>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            placeholder="Ex.: 1500000000"
            value={uid}
            onChange={(e) => setUid(e.target.value.replace(/\D/g, '').slice(0, 10))}
            aria-describedby="uid-hint"
          />
        </label>
        <button className="btn primary" type="submit" disabled={loadingUid}>
          {loadingUid ? 'Buscando…' : 'Buscar'}
        </button>
      </form>
      <p className="hint" id="uid-hint">
        Traz os agentes da vitrine do seu perfil com W-Engine, nível e discos, via Enka.Network.
        {profile &&
          ` Último: ${profile.nickname || profile.uid}, ${new Date(profile.fetchedAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}.`}
        {hasEdits && (
          <>
            {' '}
            Suas edições de mindscape, refino e W-Engine ficam salvas neste navegador e não são trocadas ao buscar o UID de novo.{' '}
            <button type="button" className="btn ghost small" onClick={clearUserEdits}>
              Usar só os dados do UID
            </button>
          </>
        )}
      </p>
      <div className="inv-actions">
        <button type="button" className="btn ghost small" onClick={() => fileRef.current?.click()} title="Importa um JSON de inventário (discos soltos da mochila também)">
          Importar JSON
        </button>
        <select aria-label="Ao importar o arquivo" value={fileMode} onChange={(e) => setFileMode(e.target.value as 'merge' | 'replace')}>
          <option value="merge">mesclar</option>
          <option value="replace">substituir</option>
        </select>
        <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={importFile} />
        {discs.length > 0 && (
          <button type="button" className="btn ghost small" onClick={exportFile} title="Baixa todos os discos em JSON (backup ou edição à mão)">
            Exportar JSON
          </button>
        )}
      </div>
      {discs.length > 0 && (
        <div className="inv-actions">
          <button
            className={`btn ghost danger${confirmClear ? ' confirm' : ''}`}
            onBlur={() => setConfirmClear(false)}
            onClick={() => {
              if (!confirmClear) return setConfirmClear(true)
              setConfirmClear(false)
              setDiscs([], {}, {})
              setMessage(null)
            }}
            title="Apaga todos os discos deste navegador"
          >
            {confirmClear ? 'Apagar tudo?' : 'Limpar'}
          </button>
        </div>
      )}
      {message && (
        <p className={message.kind === 'error' ? 'error' : 'hint'} role="status">
          {message.text}
        </p>
      )}
      {discs.length > 0 ? (
        <p className="hint">
          Mais comuns: {topSets.map(([k, n]) => `${SET_BY_KEY[k]?.name ?? k} (${n})`).join(', ')}.
          {equippedBy.size > 0 &&
            ` Equipados em ${equippedBy.size} ${equippedBy.size === 1 ? 'agente' : 'agentes'}: ${[...equippedBy.keys()]
              .slice(0, 4)
              .map((k) => AGENT_BY_KEY[k]?.name ?? k)
              .join(', ')}${equippedBy.size > 4 ? '…' : '.'}`}
        </p>
      ) : (
        <p className="hint">
          No jogo, coloque até 6 agentes na vitrine do perfil e deixe os detalhes visíveis; os discos deles chegam aqui pelo UID.
        </p>      )}
    </section>
  )
}
