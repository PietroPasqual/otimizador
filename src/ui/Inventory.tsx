import { type FormEvent, useRef, useState } from 'react'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import { SET_BY_KEY } from '../games/zzz/sets'
import { EnkaError, fetchEnka, isValidUid } from '../games/zzz/enka'
import { parseZood, toZood } from '../games/zzz/zood'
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
  const [loadingUid, setLoadingUid] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const [paste, setPaste] = useState('')
  const [showPaste, setShowPaste] = useState(false)
  const [confirmClear, setConfirmClear] = useState(false)
  const [message, setMessageState] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  // a mensagem fica no painel e também vira um aviso na tela (o painel pode estar recolhido ou fora de vista)
  const setMessage = (m: { kind: 'ok' | 'error'; text: string } | null) => {
    setMessageState(m)
    if (m) toast(m.kind, m.text)
  }

  const load = (text: string) => {
    try {
      const res = parseZood(text)
      setDiscs(res.discs, res.wengineByAgent)
      const extra = [res.skipped ? `${res.skipped} ignorados` : '', ...res.warnings].filter(Boolean).join('. ')
      setMessage({ kind: 'ok', text: `${fmtInt(res.discs.length)} discos importados.${extra ? ` ${extra}.` : ''}` })
      setShowPaste(false)
      setPaste('')
    } catch (e) {
      setMessage({ kind: 'error', text: e instanceof Error ? e.message : String(e) })
    }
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
      setMessage({
        kind: 'ok',
        text: `${newAccount && before.discs.length ? 'Conta nova: os dados anteriores foram substituídos. ' : ''}${who}${res.agents.length} ${res.agents.length === 1 ? 'agente' : 'agentes'} da vitrine (${names}), ${res.discs.length} discos.${
          noDiscs.length ? ` Sem discos na vitrine: ${noDiscs.map((k) => AGENT_BY_KEY[k]?.name ?? k).join(', ')}.` : ''
        }${kept.length ? ` Mantive as suas edições (mindscape, refino ou W-Engine) de: ${kept.map((k) => AGENT_BY_KEY[k]?.name ?? k).join(', ')}.` : ''}${
          res.warnings.length ? ` Avisos: ${res.warnings.join('; ')}.` : ''
        }`,
      })
    } catch (err) {
      setMessage({ kind: 'error', text: err instanceof EnkaError ? err.message : 'Não deu para buscar esse UID agora. Tente de novo em alguns minutos.' })
    } finally {
      setLoadingUid(false)
    }
  }

  const onFile = async (file: File | undefined) => {
    if (file) load(await file.text())
  }

  const exportFile = () => {
    const blob = new Blob([toZood(discs)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'discos-zood.json'
    a.click()
    URL.revokeObjectURL(url)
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
      <p className="hint" style={{ margin: '12px 0 6px' }}>
        Ou o inventário completo:
      </p>
      <div className="inv-actions">
        <button className="btn" onClick={() => fileRef.current?.click()}>
          Importar arquivo
        </button>
        <button className="btn" onClick={() => setShowPaste((v) => !v)} aria-expanded={showPaste}>
          Colar JSON
        </button>
        <button
          className="btn ghost"
          onClick={() => {
            const sample = sampleInventory(Date.now() % 100000)
            setDiscs(sample.discs, sample.wengineByAgent, {})
            setMessage({
              kind: 'ok',
              text: `${fmtInt(sample.discs.length)} discos de exemplo, com builds equipadas em ${Object.keys(sample.wengineByAgent).length} agentes.`,
            })
          }}
        >
          Usar exemplo
        </button>
        {discs.length > 0 && (
          <>
            <button className="btn ghost" onClick={exportFile}>
              Exportar
            </button>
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
          </>
        )}
        <input ref={fileRef} type="file" accept=".json,application/json" hidden onChange={(e) => onFile(e.target.files?.[0])} />
      </div>
      {showPaste && (
        <div style={{ marginTop: 10 }}>
          <label className="field">
            <span>Cole o JSON no formato ZOOD</span>
            <textarea value={paste} onChange={(e) => setPaste(e.target.value)} placeholder='{"format":"ZOOD","discs":[...]}' />
          </label>
          <div className="row" style={{ marginTop: 8 }}>
            <button className="btn primary" disabled={!paste.trim()} onClick={() => load(paste)}>
              Importar texto
            </button>
          </div>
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
          Exporte seus discos do{' '}
          <a href="https://frzyc.github.io/zenless-optimizer/" target="_blank" rel="noreferrer">
            Zenless Optimizer
          </a>{' '}
          (que tem scanner por screenshot) no formato ZOOD e importe aqui, ou use o exemplo para testar.
        </p>
      )}
    </section>
  )
}
