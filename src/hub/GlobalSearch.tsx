import { useEffect, useMemo, useRef, useState } from 'react'
import { GAME_BY_ID } from './games'
import { loadExtendedCatalog, quickWithRecent, readRecent, recordRecent, searchCatalog, type SearchGameFilter, type SearchItem } from './search'
import { setPrefillSearch } from './text'

const EVENT_NAME = 'helper:open-search'

/** Abre a paleta de busca global a partir de qualquer botão da interface. */
export function openGlobalSearch() {
  window.dispatchEvent(new CustomEvent(EVENT_NAME))
}

const GAME_FILTERS: { id: SearchGameFilter; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'zzz', label: 'ZZZ' },
  { id: 'silver-palace', label: 'Silver Palace' },
  { id: 'endfield', label: 'Endfield' },
  { id: 'genshin', label: 'Genshin' },
  { id: 'star-rail', label: 'Star Rail' },
]

const KIND_LABEL = {
  tool: 'Ferramenta',
  character: 'Personagem',
  guide: 'Guia',
  item: 'Item',
} as const

export function GlobalSearch() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [game, setGame] = useState<SearchGameFilter>('all')
  const [active, setActive] = useState(0)
  const [extra, setExtra] = useState<SearchItem[]>([])
  // itens abertos por último, mostrados primeiro com o campo vazio (guardados só neste navegador)
  const [recent, setRecent] = useState<string[]>(() => readRecent())
  const dialogRef = useRef<HTMLDialogElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open || extra.length > 0) return
    let alive = true
    loadExtendedCatalog()
      .then((items) => {
        if (alive) setExtra(items)
      })
      .catch(() => {
        /* mantém índice base caso algum chunk falhe */
      })
    return () => {
      alive = false
    }
  }, [open, extra.length])

  useEffect(() => {
    const onOpen = () => {
      setOpen(true)
      setActive(0)
    }
    const onHash = () => setOpen(false)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
        return
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (e.target as HTMLElement | null)?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target as HTMLElement | null)?.isContentEditable) return
        if (document.querySelector('dialog[open]')) return
        e.preventDefault()
        setOpen(true)
      }
    }
    window.addEventListener(EVENT_NAME, onOpen)
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener(EVENT_NAME, onOpen)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useEffect(() => {
    const dlg = dialogRef.current
    if (!dlg) return
    if (open) {
      if (!dlg.open) dlg.showModal()
      requestAnimationFrame(() => inputRef.current?.focus())
    } else if (dlg.open) {
      dlg.close()
    }
  }, [open])

  const listId = 'global-search-listbox'
  const listRef = useRef<HTMLUListElement>(null)
  const results = useMemo(() => (query.trim() ? searchCatalog(query, game, 24, extra) : quickWithRecent(recent, game, 18, extra)), [query, game, extra, recent])
  const recentSet = useMemo(() => new Set(recent), [recent])
  const safeActive = results.length ? Math.min(active, results.length - 1) : 0
  const activeOptionId = results[safeActive] ? `gsearch-opt-${safeActive}` : undefined

  useEffect(() => {
    if (!open || !listRef.current) return
    const el = listRef.current.querySelector<HTMLElement>(`#gsearch-opt-${safeActive}`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [open, safeActive, results.length])

  const go = (item: SearchItem) => {
    if (item.prefill) setPrefillSearch(item.href, item.prefill)
    setRecent(recordRecent(item.id))
    setOpen(false)
    setQuery('')
    window.location.hash = item.href.replace(/^#/, '')
  }

  return (
    <dialog
      ref={dialogRef}
      className="gsearch-dialog"
      aria-labelledby="global-search-title"
      onClose={() => setOpen(false)}
      onClick={(e) => {
        if (e.target === dialogRef.current) setOpen(false)
      }}
    >
      {open && (
        <div className="gsearch-panel">
          <div className="gsearch-head">
            <span className="gsearch-ico" aria-hidden>
              ⌕
            </span>
            <h2 id="global-search-title" className="sr-only">
              Busca global do Helper
            </h2>
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-expanded={results.length > 0}
              aria-controls={listId}
              aria-activedescendant={activeOptionId}
              aria-autocomplete="list"
              className="gsearch-input"
              placeholder="Buscar personagem, agente, operador, set, arma, W-Engine, guia ou ferramenta…"
              aria-label="Buscar no Helper"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  if (results.length) setActive((i) => (i + 1) % results.length)
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  if (results.length) setActive((i) => (i - 1 + results.length) % results.length)
                } else if (e.key === 'Enter' && results[safeActive]) {
                  e.preventDefault()
                  go(results[safeActive])
                }
              }}
            />
            <button type="button" className="gsearch-close" onClick={() => setOpen(false)} aria-label="Fechar busca">
              Esc
            </button>
          </div>

          <div className="gsearch-filters" role="group" aria-label="Filtrar por jogo">
            {GAME_FILTERS.map((f) => {
              const gameMeta = f.id === 'all' ? undefined : GAME_BY_ID[f.id]
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`gsearch-chip${game === f.id ? ' on' : ''}`}
                  aria-pressed={game === f.id}
                  onClick={() => {
                    setGame(f.id)
                    setActive(0)
                  }}
                >
                  {gameMeta && <img className="gsearch-chip-ico" src={gameMeta.icon} alt="" width={15} height={15} decoding="async" />}
                  <span>{f.label}</span>
                </button>
              )
            })}
            <span className="gsearch-count" aria-live="polite">
              {query.trim() ? `${results.length} resultado${results.length === 1 ? '' : 's'}` : recent.length ? 'Recentes e atalhos' : 'Atalhos rápidos'}
            </span>
          </div>

          {results.length > 0 ? (
            <ul ref={listRef} id={listId} className="gsearch-list" role="listbox" aria-label="Resultados da busca">
              {results.map((item, idx) => (
                <li key={item.id} role="presentation">
                  <a
                    id={`gsearch-opt-${idx}`}
                    role="option"
                    aria-selected={idx === safeActive}
                    href={item.href}
                    className={`gsearch-row gsearch-${item.game}${idx === safeActive ? ' active' : ''}`}
                    onMouseEnter={() => setActive(idx)}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item)
                    }}
                  >
                    {item.img ? (
                      <img
                        className={`gsearch-thumb${item.kind === 'item' ? ' is-item' : ''}`}
                        src={item.img}
                        alt=""
                        width={34}
                        height={34}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className={`gsearch-dot gsearch-dot-${item.kind}`} aria-hidden>
                        {item.kind === 'tool' ? '⚡' : item.kind === 'item' ? '◈' : '§'}
                      </span>
                    )}
                    <span className="gsearch-copy">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                    <span className="gsearch-meta">
                      {!query.trim() && recentSet.has(item.id) && <span className="gsearch-recent">Recente</span>}
                      <span className="gsearch-tag">{item.badge ?? KIND_LABEL[item.kind]}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="gsearch-empty" role="status">
              Nenhum resultado para “{query}”. Tente o nome de um agente, operador, personagem, set, arma ou guia.
            </p>
          )}

          <div className="gsearch-foot">
            <span>↑↓ navegar</span>
            <span>Enter abrir</span>
            <span>Esc fechar</span>
            <span>Ctrl+K ou / em qualquer página</span>
          </div>
        </div>
      )}
    </dialog>
  )
}
