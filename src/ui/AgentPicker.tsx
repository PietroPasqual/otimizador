import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { agentIcon } from '../games/zzz/assets'
import { AGENT_BY_KEY, AGENTS, ATTRIBUTE_LABELS, SPECIALTY_LABELS } from '../games/zzz/data'
import { ATTRIBUTES, type Attribute, SPECIALTIES, type Specialty } from '../games/zzz/types'
import { ElementIcon, RankIcon, SpecialtyIcon } from './Art'
import { ATTRIBUTE_COLOR } from './format'

const SPECS = SPECIALTIES.filter((s) => AGENTS.some((a) => a.specialty === s))
const ATTRS = ATTRIBUTES.filter((x) => AGENTS.some((a) => a.attribute === x))

/** Seletor de agente em grade (como o de personagens do Fribbels): busca, especialidade, atributo e raridade. */
export function AgentPicker({
  value,
  onChange,
  label,
  exclude,
  allowEmpty,
  highlight,
}: {
  value: string | null
  onChange: (key: string | null) => void
  label: string
  exclude?: string
  allowEmpty?: boolean
  /** Agentes para destacar (ex.: os que têm discos equipados). */
  highlight?: Set<string>
}) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [spec, setSpec] = useState<Specialty | null>(null)
  const [attr, setAttr] = useState<Attribute | null>(null)
  const [rarity, setRarity] = useState<'S' | 'A' | null>(null)
  const current = value ? AGENT_BY_KEY[value] : null

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      if (window.matchMedia?.('(pointer: fine)').matches) setTimeout(() => searchRef.current?.focus(), 0)
    } else if (!open && d.open) d.close()
  }, [open])

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return AGENTS.filter(
      (a) =>
        a.key !== exclude &&
        (!spec || a.specialty === spec) &&
        (!attr || a.attribute === attr) &&
        (!rarity || a.rarity === rarity) &&
        (!q || a.name.toLowerCase().includes(q)),
    ).sort((a, b) => Number(!!highlight?.has(b.key)) - Number(!!highlight?.has(a.key)) || a.rarity.localeCompare(b.rarity) * -1 || a.name.localeCompare(b.name))
  }, [query, spec, attr, rarity, exclude, highlight])

  const choose = (key: string | null) => {
    onChange(key)
    setOpen(false)
  }

  const icon = current ? agentIcon(current.key) : null
  return (
    <div className="field">
      <span>{label}</span>
      <button type="button" className="we-trigger" onClick={() => setOpen(true)} aria-haspopup="dialog">
        {icon ? <img src={icon} alt="" width={30} height={30} className="ag-trigger-img" /> : <span className="we-trigger-empty" aria-hidden />}
        <span className="we-trigger-name">{current ? current.name : 'Nenhum'}</span>
        {current && (
          <span className="trigger-icons">
            <ElementIcon attr={current.attribute} size={18} title />
            <SpecialtyIcon spec={current.specialty} size={18} title />
          </span>
        )}
        <span className="we-caret" aria-hidden>
          ▾
        </span>
      </button>

      <dialog ref={dialogRef} className="we-dialog" aria-labelledby={titleId} onClose={(e) => e.target === e.currentTarget && setOpen(false)} onClick={(e) => e.target === dialogRef.current && setOpen(false)}>
        {open && (
          <div className="we-panel">
            <div className="we-head">
              <h2 id={titleId}>Selecione um agente</h2>
              <button type="button" className="btn ghost small" onClick={() => setOpen(false)} aria-label="Fechar">
                ✕
              </button>
            </div>
            <div className="we-filters">
              <input ref={searchRef} type="text" placeholder="Buscar agente" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar agente" />
              <div className="we-chips" role="group" aria-label="Especialidade">
                {SPECS.map((s) => (
                  <button key={s} type="button" aria-pressed={spec === s} onClick={() => setSpec(spec === s ? null : s)}>
                    <SpecialtyIcon spec={s} size={16} />
                    {SPECIALTY_LABELS[s]}
                  </button>
                ))}
              </div>
              <div className="we-chips" role="group" aria-label="Atributo">
                {ATTRS.map((x) => (
                  <button key={x} type="button" aria-pressed={attr === x} onClick={() => setAttr(attr === x ? null : x)}>
                    <ElementIcon attr={x} size={16} />
                    {ATTRIBUTE_LABELS[x]}
                  </button>
                ))}
              </div>
              <div className="we-chips" role="group" aria-label="Raridade">
                {(['S', 'A'] as const).map((r) => (
                  <button key={r} type="button" className={`r-${r}`} aria-pressed={rarity === r} onClick={() => setRarity(rarity === r ? null : r)}>
                    <RankIcon rank={r} size={18} />
                    {r}-rank
                  </button>
                ))}
              </div>
            </div>
            <ul className="we-grid">
              {allowEmpty && (
                <li>
                  <button type="button" className="we-card none" aria-pressed={!value} onClick={() => choose(null)}>
                    <span className="we-art" aria-hidden>
                      —
                    </span>
                    <span className="we-name">Nenhum</span>
                  </button>
                </li>
              )}
              {list.map((a) => {
                const src = agentIcon(a.key)
                return (
                  <li key={a.key}>
                    <button
                      type="button"
                      className={`we-card ag-card r-${a.rarity}`}
                      aria-pressed={a.key === value}
                      onClick={() => choose(a.key)}
                      title={`${a.name} · ${ATTRIBUTE_LABELS[a.attribute]} · ${SPECIALTY_LABELS[a.specialty]}`}
                      style={{ ['--el' as string]: ATTRIBUTE_COLOR[a.attribute] }}
                    >
                      <span className="we-art">
                        {src && <img src={src} alt="" loading="lazy" decoding="async" />}
                        <span className="ag-badges" aria-hidden>
                          <ElementIcon attr={a.attribute} size={18} />
                          <SpecialtyIcon spec={a.specialty} size={18} />
                        </span>
                        {highlight?.has(a.key) && <span className="we-sig">Com discos</span>}
                      </span>
                      <span className="we-name">{a.name}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {!list.length && <p className="hint">Nenhum agente com esses filtros.</p>}
          </div>
        )}
      </dialog>
    </div>
  )
}
