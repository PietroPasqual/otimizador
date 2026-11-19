import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { signatureWengine, wengineImage } from '../games/zzz/assets'
import { SPECIALTY_LABELS, WENGINE_BY_KEY, WENGINES } from '../games/zzz/data'
import { prydwenEntry } from '../games/zzz/prydwenScore'
import { type AgentData, SPECIALTIES, type Specialty } from '../games/zzz/types'
import { RankIcon, SpecialtyIcon } from './Art'

const RARITIES = ['S', 'A', 'B'] as const
type Rarity = (typeof RARITIES)[number]
const SPECS_WITH_ENGINES = SPECIALTIES.filter((s) => WENGINES.some((w) => w.type === s))

/** Seletor de W-Engine em grade, como o de cones de luz do Fribbels: busca, filtro de especialidade e raridade. */
export function WenginePicker({
  agent,
  value,
  onChange,
  label,
}: {
  agent: AgentData | undefined
  value: string | null
  onChange: (key: string | null) => void
  label: string
}) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [spec, setSpec] = useState<Specialty | null>(agent?.specialty ?? null)
  const [rarity, setRarity] = useState<Rarity | null>(null)
  const [onlyRec, setOnlyRec] = useState(false)
  // recomendados do Prydwen para o agente, mesmo de outra especialidade (vale o stat secundário; a passiva só ativa na especialidade)
  const recommended = useMemo(() => new Set((agent ? (prydwenEntry(agent.key)?.engines ?? []) : []).map((e) => e.key)), [agent])
  const current = value ? WENGINE_BY_KEY[value] : null
  const signature = agent ? signatureWengine(agent.key) : null
  const offSpec = !!(current && agent && current.type !== agent.specialty)

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      // No celular, focar a busca abre o teclado e cobre a grade; só foca com mouse.
      if (window.matchMedia?.('(pointer: fine)').matches) setTimeout(() => searchRef.current?.focus(), 0)
    } else if (!open && d.open) d.close()
  }, [open])

  const openPicker = () => {
    setSpec(recommended.size ? null : (agent?.specialty ?? null))
    setOnlyRec(recommended.size > 0)
    setRarity(null)
    setQuery('')
    setOpen(true)
  }

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return WENGINES.filter((w) => (!onlyRec || recommended.has(w.key)) && (!spec || w.type === spec) && (!rarity || w.rarity === rarity) && (!q || w.name.toLowerCase().includes(q))).sort(
      (a, b) =>
        (a.key === signature ? -1 : b.key === signature ? 1 : 0) ||
        RARITIES.indexOf(a.rarity as Rarity) - RARITIES.indexOf(b.rarity as Rarity) ||
        a.name.localeCompare(b.name),
    )
  }, [query, spec, rarity, signature, onlyRec, recommended])

  const choose = (key: string | null) => {
    onChange(key)
    setOpen(false)
  }

  const img = current ? wengineImage(current.key) : null
  return (
    <div className="field">
      <span>{label}</span>
      <button type="button" className={`we-trigger${offSpec ? ' off' : ''}`} onClick={openPicker} aria-haspopup="dialog">
        {img ? <img src={img} alt="" width={30} height={30} /> : <span className="we-trigger-empty" aria-hidden />}
        <span className="we-trigger-name">{current ? current.name : 'Sem W-Engine'}</span>
        {current && (
          <span className="trigger-icons">
            <SpecialtyIcon spec={current.type} size={18} title />
            <span className={`we-r r-${current.rarity}`}>{current.rarity}</span>
          </span>
        )}
        <span className="we-caret" aria-hidden>
          ▾
        </span>
      </button>
      {offSpec && <small className="we-warn">De outra especialidade: só ATK base e stat secundário (a passiva não ativa).</small>}

      <dialog ref={dialogRef} className="we-dialog" aria-labelledby={titleId} onClose={(e) => e.target === e.currentTarget && setOpen(false)} onClick={(e) => e.target === dialogRef.current && setOpen(false)}>
        {open && (
          <div className="we-panel">
            <div className="we-head">
              <h2 id={titleId}>Selecione um W-Engine</h2>
              <button type="button" className="btn ghost small" onClick={() => setOpen(false)} aria-label="Fechar">
                ✕
              </button>
            </div>
            <div className="we-filters">
              <input ref={searchRef} type="text" placeholder="Buscar W-Engine" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar W-Engine" />
              <div className="we-chips" role="group" aria-label="Especialidade">
                {recommended.size > 0 && (
                  <button type="button" aria-pressed={onlyRec} onClick={() => setOnlyRec(!onlyRec)} title="Recomendados do Prydwen, inclusive de outras especialidades">
                    Recomendados
                  </button>
                )}
                {SPECS_WITH_ENGINES.map((s) => (
                  <button key={s} type="button" aria-pressed={spec === s} onClick={() => setSpec(spec === s ? null : s)}>
                    <SpecialtyIcon spec={s} size={16} />
                    {SPECIALTY_LABELS[s]}
                  </button>
                ))}
              </div>
              <div className="we-chips" role="group" aria-label="Raridade">
                {RARITIES.map((r) => (
                  <button key={r} type="button" className={`r-${r}`} aria-pressed={rarity === r} onClick={() => setRarity(rarity === r ? null : r)}>
                    <RankIcon rank={r} size={18} />
                    {r}-rank
                  </button>
                ))}
              </div>
            </div>
            <ul className="we-grid">
              <li>
                <button type="button" className="we-card none" aria-pressed={!value} onClick={() => choose(null)}>
                  <span className="we-art" aria-hidden>
                    —
                  </span>
                  <span className="we-name">Sem W-Engine</span>
                </button>
              </li>
              {list.map((w) => {
                const src = wengineImage(w.key)
                return (
                  <li key={w.key}>
                    <button type="button" className={`we-card r-${w.rarity}`} aria-pressed={w.key === value} onClick={() => choose(w.key)} title={w.name}>
                      <span className="we-art">
                        {src && <img src={src} alt="" loading="lazy" decoding="async" />}
                        {w.key === signature && <span className="we-sig">Assinatura</span>}
                        <span className="ag-badges" aria-hidden>
                          <SpecialtyIcon spec={w.type} size={18} />
                        </span>
                      </span>
                      <span className="we-name">{w.name}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {!list.length && <p className="hint">Nenhum W-Engine com esses filtros.</p>}
          </div>
        )}
      </dialog>
    </div>
  )
}
