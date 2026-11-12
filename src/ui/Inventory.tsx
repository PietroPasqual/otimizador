import { useRef, useState } from 'react'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { sampleInventory } from '../games/zzz/sampleBuilds'
import { SET_BY_KEY } from '../games/zzz/sets'
import { parseZood, toZood } from '../games/zzz/zood'
import { useStore } from '../state/store'
import { fmtInt } from './format'

export function Inventory() {
  const discs = useStore((s) => s.discs)
  const setDiscs = useStore((s) => s.setDiscs)
  const fileRef = useRef<HTMLInputElement>(null)
  const [paste, setPaste] = useState('')
  const [showPaste, setShowPaste] = useState(false)
  const [message, setMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)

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
      <div className="row">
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
            setDiscs(sample.discs, sample.wengineByAgent)
            setMessage({ kind: 'ok', text: `${fmtInt(sample.discs.length)} discos de exemplo, com builds equipadas em ${Object.keys(sample.wengineByAgent).length} agentes.` })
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
              className="btn ghost danger"
              onClick={() => {
                setDiscs([], {})
                setMessage(null)
              }}
            >
              Limpar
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
      {message && <p className={message.kind === 'error' ? 'error' : 'hint'} role="status">{message.text}</p>}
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
          Exporte seus discos do <a href="https://frzyc.github.io/zenless-optimizer/" target="_blank" rel="noreferrer">Zenless Optimizer</a> (que tem
          scanner por screenshot) no formato ZOOD e importe aqui, ou use o exemplo para testar.
        </p>
      )}
    </section>
  )
}
