import { useEffect, useMemo, useReducer, useState } from 'react'
import { agentWeights, type AgentWeights, discPotential, type DiscPotential, peekWeights } from '../app/discPotential'
import { equippedAgents } from '../app/evaluate'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { DISC_MAX_LEVEL, MAIN_LABELS, mainStatValue, SLOT_MAIN_KEYS, SUB_LABELS, subStatValue } from '../games/zzz/discs'
import { DISC_SETS, SET_BY_KEY } from '../games/zzz/sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscSlot, type DiscSubKey } from '../games/zzz/types'
import { useStore } from '../state/store'
import { AgentIcon, SetIcon, StatIcon } from './Art'
import { AgentPicker } from './AgentPicker'
import { DiscEditor } from './DiscEditor'
import { fmtInt, fmtPct } from './format'
import { Inventory } from './Inventory'
import { ResultDisc } from './Results'
import { equipWithUndo } from './equip'
import { toast } from './Toaster'

type SortKey = 'now' | 'max' | 'level' | 'set' | 'slot' | 'main' | 'owner' | DiscSubKey
type Owner = 'all' | 'free' | 'equipped'
type LockFilter = 'all' | 'locked' | 'unlocked'

const PAGE = 50
const SHORT: Record<DiscSubKey, string> = {
  hp: 'HP',
  atk: 'ATK',
  def: 'DEF',
  hp_: 'HP%',
  atk_: 'ATK%',
  def_: 'DEF%',
  pen: 'PEN',
  crit_: 'Tx. Crít.',
  crit_dmg_: 'D. Crít.',
  anomProf: 'Prof. An.',
}

const fmtVal = (k: string, v: number) => (k.endsWith('_') ? fmtPct(v) : fmtInt(v))
const subOf = (d: Disc, k: DiscSubKey) => d.substats.find((s) => s.key === k)

interface Prefs {
  agent: string | null
  set: string
  slot: string
  main: string
  owner: Owner
  locked: LockFilter
  maxed: boolean
  /** Discos 4, 5 e 6 só com as mains recomendadas para o agente. */
  guide: boolean
  /** Candidatos a reciclar: livres, destravados e com potencial máximo baixo (< 50%) ou main fora do guia. */
  recycle: boolean
  sort: SortKey
  desc: boolean
}

const PREFS_KEY = 'discs:prefs'
const loadPrefs = (): Partial<Prefs> => {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY) ?? '{}')
  } catch {
    return {}
  }
}

/**
 * Abre a aba Discos procurando um substituto: o agente e o slot já filtrados, ordenados pelo potencial para ele.
 * Os outros filtros voltam ao padrão para nada ficar escondido sem a pessoa saber.
 */
export function openDiscsFor(agentKey: string, slot: string) {
  const next: Partial<Prefs> = { ...loadPrefs(), agent: agentKey, slot, main: '', set: '', owner: 'all', locked: 'all', maxed: false, guide: false, recycle: false, sort: 'now', desc: true }
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(next))
  } catch {
    /* sem armazenamento: abre com os filtros que estiverem */
  }
  useStore.getState().setView('discs')
  window.scrollTo(0, 0)
}

/** Pesos do agente: do cache na hora; se ainda não existem, calculados logo depois de pintar. */
function useWeights(agentKey: string | null): AgentWeights | undefined {
  const state = useStore()
  const [, bump] = useReducer((x: number) => x + 1, 0)
  const w = agentKey ? peekWeights(state, agentKey) : undefined
  useEffect(() => {
    if (!agentKey || w) return
    const id = setTimeout(() => {
      agentWeights(useStore.getState(), agentKey)
      bump()
    }, 0)
    return () => clearTimeout(id)
  })
  return w
}

function PotBar({ p, max }: { p: number; max?: number }) {
  const tone = p >= 0.8 ? 'hi' : p >= 0.55 ? 'mid' : p >= 0.3 ? 'lo' : 'none'
  return (
    <span className={`pot pot-${tone}`}>
      <span className="pot-bar" aria-hidden>
        {max !== undefined && max > p && <i className="pot-max" style={{ width: `${max * 100}%` }} />}
        <i style={{ width: `${p * 100}%` }} />
      </span>
      <b>{Math.round(p * 100)}%</b>
    </span>
  )
}

/** Página de discos: o inventário inteiro em tabela, com o potencial de cada disco para um agente (como as relíquias do Fribbels). */
export function DiscsPage() {
  const discs = useStore((s) => s.discs)
  const storeAgent = useStore((s) => s.agentKey)
  const setAgent = useStore((s) => s.setAgent)
  const setView = useStore((s) => s.setView)
  const setDiscs = useStore((s) => s.setDiscs)
  const [prefs, setPrefs] = useState<Prefs>(() => ({ agent: null, set: '', slot: '', main: '', owner: 'all', locked: 'all', maxed: false, guide: true, recycle: false, sort: 'now', desc: true, ...loadPrefs() }))
  const [page, setPage] = useState(0)
  const [selected, setSelected] = useState<string | null>(null)
  const [checked, setChecked] = useState<Set<string>>(() => new Set())
  const [editor, setEditor] = useState<{ open: boolean; disc: Disc | null }>({ open: false, disc: null })
  // no celular os filtros além de agente e slot ficam recolhidos
  const [moreFilters, setMoreFilters] = useState(false)
  // Esc fecha o disco escolhido (no celular e no tablet ele cobre parte da tabela)
  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !document.querySelector('dialog[open]')) setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])
  // limpa IDs que não existem mais no inventário
  useEffect(() => {
    setChecked((prev) => {
      if (!prev.size) return prev
      const valid = new Set(discs.map((d) => d.id))
      let changed = false
      const next = new Set<string>()
      for (const id of prev) {
        if (valid.has(id)) next.add(id)
        else changed = true
      }
      return changed ? next : prev
    })
  }, [discs])

  const agentKey = prefs.agent && AGENT_BY_KEY[prefs.agent] ? prefs.agent : storeAgent
  const weights = useWeights(agentKey)
  const roster = useMemo(() => equippedAgents(discs), [discs])

  const update = (patch: Partial<Prefs>) => {
    setPrefs((p) => {
      const next = { ...p, ...patch }
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next))
      } catch {
        /* sem armazenamento: só não lembra */
      }
      return next
    })
    setPage(0)
  }

  const pots = useMemo(() => {
    const m = new Map<string, DiscPotential>()
    if (weights) for (const d of discs) m.set(d.id, discPotential(d, weights))
    return m
  }, [discs, weights])

  const isRecycleCandidate = (d: Disc): boolean => {
    if (d.location || d.lock) return false
    const p = pots.get(d.id)
    if (!p) return false
    return !p.mainOk || p.max < 0.5
  }

  const rows = useMemo(() => {
    const list = discs.filter(
      (d) =>
        (!prefs.set || d.setKey === prefs.set) &&
        (!prefs.slot || d.slotKey === prefs.slot) &&
        (!prefs.main || d.mainStatKey === prefs.main) &&
        (prefs.owner === 'all' || (prefs.owner === 'free' ? !d.location : !!d.location)) &&
        (prefs.locked === 'all' || (prefs.locked === 'locked' ? !!d.lock : !d.lock)) &&
        (!prefs.maxed || d.level >= DISC_MAX_LEVEL[d.rarity]) &&
        (prefs.recycle ? isRecycleCandidate(d) : !prefs.guide || pots.get(d.id)?.mainOk !== false),
    )
    const val = (d: Disc): number | string => {
      switch (prefs.sort) {
        case 'now':
          return pots.get(d.id)?.now ?? 0
        case 'max':
          return pots.get(d.id)?.max ?? 0
        case 'level':
          return d.level + (d.rarity === 'S' ? 100 : d.rarity === 'A' ? 50 : 0)
        case 'set':
          return SET_BY_KEY[d.setKey]?.name ?? d.setKey
        case 'slot':
          return Number(d.slotKey)
        case 'main':
          return MAIN_LABELS[d.mainStatKey]
        case 'owner':
          return d.location ? (AGENT_BY_KEY[d.location]?.name ?? d.location) : '~'
        default: {
          const s = subOf(d, prefs.sort)
          return s ? subStatValue(d.rarity, s.key, s.upgrades) : -1
        }
      }
    }
    const dir = prefs.desc ? -1 : 1
    return list
      .map((d) => ({ d, v: val(d) }))
      .sort((a, b) => (a.v < b.v ? -dir : a.v > b.v ? dir : a.d.id.localeCompare(b.d.id)))
      .map((x) => x.d)
  }, [discs, prefs, pots])

  const hiddenByGuide = useMemo(() => (!prefs.recycle && prefs.guide ? discs.filter((d) => pots.get(d.id)?.mainOk === false).length : 0), [discs, pots, prefs.guide, prefs.recycle])
  const recycleCount = useMemo(() => (weights ? discs.filter(isRecycleCandidate).length : 0), [discs, pots, weights])
  const activeFilters = [prefs.set, prefs.main, prefs.owner !== 'all', prefs.locked !== 'all', prefs.maxed, prefs.recycle].filter(Boolean).length
  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const cur = Math.min(page, pages - 1)
  const shown = rows.slice(cur * PAGE, cur * PAGE + PAGE)
  const sel = selected ? discs.find((d) => d.id === selected) : undefined
  const mainChoices = prefs.slot ? SLOT_MAIN_KEYS[prefs.slot as keyof typeof SLOT_MAIN_KEYS] : ([...new Set(Object.values(SLOT_MAIN_KEYS).flat())] as DiscMainKey[])
  const strong = weights ? discs.filter((d) => (pots.get(d.id)?.now ?? 0) >= 0.7).length : 0
  // com um slot escolhido, o disco que o agente usa nele vira a referência: cada disco mostra quanto ganha ou perde
  const baseline = prefs.slot ? discs.find((d) => d.location === agentKey && d.slotKey === prefs.slot) : undefined
  const basePot = baseline ? pots.get(baseline.id) : undefined
  const better = basePot ? rows.filter((d) => d.id !== baseline!.id && (pots.get(d.id)?.now ?? 0) > basePot.now + 0.005).length : 0
  const agentName = AGENT_BY_KEY[agentKey]?.name ?? agentKey

  const toggleCheck = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }
  const allShownChecked = shown.length > 0 && shown.every((d) => checked.has(d.id))
  const toggleAllShown = () => {
    setChecked((prev) => {
      const next = new Set(prev)
      if (allShownChecked) {
        for (const d of shown) next.delete(d.id)
      } else {
        for (const d of shown) next.add(d.id)
      }
      return next
    })
  }
  const bulkLock = (lockVal: boolean) => {
    const ids = new Set(checked)
    if (!ids.size) return
    const prevDiscs = discs
    setDiscs(discs.map((d) => (ids.has(d.id) ? { ...d, lock: lockVal } : d)))
    setChecked(new Set())
    toast('ok', `${ids.size} ${ids.size === 1 ? 'disco' : 'discos'} ${lockVal ? 'travados' : 'destravados'}.`, {
      label: 'Desfazer',
      run: () => setDiscs(prevDiscs),
    })
  }
  const bulkDelete = () => {
    const ids = new Set(checked)
    if (!ids.size) return
    const prevDiscs = discs
    setDiscs(discs.filter((d) => !ids.has(d.id)))
    if (selected && ids.has(selected)) setSelected(null)
    setChecked(new Set())
    toast('ok', `${ids.size} ${ids.size === 1 ? 'disco excluído' : 'discos excluídos'}.`, {
      label: 'Desfazer',
      run: () => setDiscs(prevDiscs),
    })
  }

  if (!discs.length) {
    return (
      <div className="discs-empty">
        <div className="empty">
          <h2>Nenhum disco ainda</h2>
          <p>Traga o seu inventário para ver todos os discos numa tabela, com o potencial de cada um para o agente que você escolher, ou cadastre discos manualmente.</p>
          <button type="button" className="btn primary small" onClick={() => setEditor({ open: true, disc: null })}>
            + Novo disco
          </button>
        </div>
        <Inventory />
        <DiscEditor
          open={editor.open}
          disc={editor.disc}
          defaultSlot={(prefs.slot || '4') as DiscSlot}
          defaultAgent={agentKey}
          onClose={() => setEditor({ open: false, disc: null })}
          onSaved={(saved) => setSelected(saved.id)}
        />
      </div>
    )
  }

  const th = (key: SortKey, label: React.ReactNode, cls = '', title?: string) => (
    <th scope="col" className={cls} aria-sort={prefs.sort === key ? (prefs.desc ? 'descending' : 'ascending') : undefined}>
      <button type="button" title={title} onClick={() => update(prefs.sort === key ? { desc: !prefs.desc } : { sort: key, desc: key !== 'set' && key !== 'main' && key !== 'owner' })}>
        {label}
        <i aria-hidden>{prefs.sort === key ? (prefs.desc ? '▼' : '▲') : '↕'}</i>
      </button>
    </th>
  )

  return (
    <div className="dpage">
      <section className={`dfilters${moreFilters ? ' more' : ''}`} aria-label="Filtros dos discos">
        <div className="dfilters-agent">
          <AgentIcon agentKey={agentKey} size={40} decorative />
          <AgentPicker label="Potencial para" value={agentKey} onChange={(k) => k && update({ agent: k })} highlight={new Set(roster)} />
        </div>
        <button type="button" className="btn primary small dnew-btn" onClick={() => setEditor({ open: true, disc: null })}>
          + Novo disco
        </button>
        <button type="button" className="btn small dmore" aria-expanded={moreFilters} onClick={() => setMoreFilters((v) => !v)}>
          {moreFilters ? 'Menos filtros' : `Mais filtros${activeFilters ? ` (${activeFilters})` : ''}`}
        </button>
        <label className="field dsec">
          <span>Set</span>
          <select value={prefs.set} onChange={(e) => update({ set: e.target.value })}>
            <option value="">Todos os sets</option>
            {DISC_SETS.filter((s) => discs.some((d) => d.setKey === s.key)).map((s) => (
              <option key={s.key} value={s.key}>
                {s.name}
              </option>
            ))}
          </select>
        </label>
        <div className="field">
          <span>Slot</span>
          <div className="segmented dslots" role="group" aria-label="Slot">
            <button type="button" aria-pressed={!prefs.slot} onClick={() => update({ slot: '', main: '' })}>
              Todos
            </button>
            {DISC_SLOTS.map((s) => (
              <button type="button" key={s} aria-pressed={prefs.slot === s} onClick={() => update({ slot: s, main: prefs.main && SLOT_MAIN_KEYS[s].includes(prefs.main as DiscMainKey) ? prefs.main : '' })}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <label className="field dsec">
          <span>Main</span>
          <select value={prefs.main} onChange={(e) => update({ main: e.target.value })}>
            <option value="">Qualquer main</option>
            {mainChoices.map((m) => (
              <option key={m} value={m}>
                {MAIN_LABELS[m]}
              </option>
            ))}
          </select>
        </label>
        <div className="field dsec">
          <span>Onde está</span>
          <div className="segmented" role="group" aria-label="Onde está">
            {(
              [
                ['all', 'Todos'],
                ['free', 'Livres'],
                ['equipped', 'Equipados'],
              ] as const
            ).map(([k, l]) => (
              <button type="button" key={k} aria-pressed={prefs.owner === k} onClick={() => update({ owner: k })}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="field dsec">
          <span>Cadeado</span>
          <div className="segmented" role="group" aria-label="Cadeado no jogo">
            {(
              [
                ['all', 'Todos'],
                ['locked', 'Travados'],
                ['unlocked', 'Soltos'],
              ] as const
            ).map(([k, l]) => (
              <button type="button" key={k} aria-pressed={prefs.locked === k} onClick={() => update({ locked: k })}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="dfilters-checks dsec">
          <label className="check" title="Esconde discos 4, 5 e 6 com main fora das recomendadas para o agente">
            <input type="checkbox" checked={prefs.guide} disabled={prefs.recycle} onChange={(e) => update({ guide: e.target.checked })} />
            <span>Só mains do guia</span>
          </label>
          <label className="check">
            <input type="checkbox" checked={prefs.maxed} onChange={(e) => update({ maxed: e.target.checked })} />
            <span>Só nível máximo</span>
          </label>
          <label className="check dcheck-recycle" title="Mostra só discos livres e destravados com main fora do guia ou potencial máximo abaixo de 50% para o agente">
            <input type="checkbox" checked={prefs.recycle} onChange={(e) => update({ recycle: e.target.checked })} />
            <span>Para reciclar{weights ? ` (${fmtInt(recycleCount)})` : ''}</span>
          </label>
        </div>
        <label className="field dsort-mobile dsec">
          <span>Ordenar por</span>
          <select
            value={`${prefs.sort}|${prefs.desc ? 'd' : 'a'}`}
            onChange={(e) => {
              const [k, dir] = e.target.value.split('|')
              update({ sort: k as SortKey, desc: dir === 'd' })
            }}
          >
            <option value="now|d">Potencial (maior primeiro)</option>
            <option value="max|d">Potencial máximo</option>
            <option value="level|d">Nível</option>
            <option value="set|a">Set (A–Z)</option>
            <option value="slot|a">Slot</option>
            <option value="owner|a">Quem está com ele</option>
            {DISC_SUB_KEYS.map((k) => (
              <option key={k} value={`${k}|d`}>
                {SUB_LABELS[k]}
              </option>
            ))}
          </select>
        </label>
      </section>

      {baseline && basePot && (
        <div className="dbaseline">
          <span className="dbaseline-tag">Atual de {agentName}</span>
          <SetIcon setKey={baseline.setKey} size={28} decorative />
          <span className="dbaseline-name">
            <b>{SET_BY_KEY[baseline.setKey]?.name ?? baseline.setKey}</b>
            <small>
              Slot {baseline.slotKey} · {MAIN_LABELS[baseline.mainStatKey]} · {baseline.rarity} +{baseline.level}
            </small>
          </span>
          <PotBar p={basePot.now} max={basePot.max} />
          <span className="dbaseline-sum">
            {better ? (
              <>
                <b>{fmtInt(better)}</b> {better === 1 ? 'disco tem' : 'discos têm'} potencial maior nos filtros
              </>
            ) : (
              'Nenhum disco nos filtros tem potencial maior'
            )}
          </span>
          <button type="button" className="btn small" onClick={() => setSelected(baseline.id)}>
            Ver quem aproveita
          </button>
        </div>
      )}
      <div className="dsummary" aria-live="polite">
        <span>
          <b>{fmtInt(rows.length)}</b> de {fmtInt(discs.length)} discos
          {prefs.recycle ? (
            <small className="muted"> (livres e destravados com main fora do guia ou teto &lt; 50%)</small>
          ) : (
            prefs.guide && hiddenByGuide > 0 && <small className="muted"> ({fmtInt(hiddenByGuide)} com main fora do guia escondidos)</small>
          )}
        </span>
        {weights ? (
          <span>
            <b>{fmtInt(strong)}</b> com potencial ≥ 70% para {agentName}
          </span>
        ) : (
          <span className="muted">Calculando o potencial para {agentName}…</span>
        )}
        {weights && (
          <span className="dweights" title={`Quanto cada substat vale para ${agentName} (1 roll, na build de benchmark)`}>
            {DISC_SUB_KEYS.filter((k) => weights.weights[k] > 0.02)
              .sort((a, b) => weights.weights[b] - weights.weights[a])
              .map((k) => (
                <span key={k} className="dweight" style={{ ['--w' as string]: weights.weights[k] }}>
                  <StatIcon stat={k} size={12} />
                  {SHORT[k]}
                </span>
              ))}
          </span>
        )}
      </div>

      {checked.size > 0 && (
        <div className="dbulk-bar" role="region" aria-label="Ações em lote nos discos selecionados">
          <span>
            <b>{fmtInt(checked.size)}</b> {checked.size === 1 ? 'disco selecionado' : 'discos selecionados'}
          </span>
          <div className="dbulk-actions">
            <button type="button" className="btn small" onClick={() => bulkLock(true)}>
              Travar
            </button>
            <button type="button" className="btn small" onClick={() => bulkLock(false)}>
              Destravar
            </button>
            <button type="button" className="btn small danger" onClick={bulkDelete}>
              Excluir ({fmtInt(checked.size)})
            </button>
            <button type="button" className="btn ghost small" onClick={() => setChecked(new Set())}>
              Limpar
            </button>
          </div>
        </div>
      )}

      <div className={`dlayout${sel ? ' has-sel' : ''}`}>
        <div className="dtable-wrap">
          <table className="dtable">
            <thead>
              <tr>
                <th scope="col" className="c-check">
                  <input
                    type="checkbox"
                    aria-label={allShownChecked ? 'Desmarcar discos desta página' : 'Selecionar discos desta página'}
                    checked={allShownChecked}
                    onChange={toggleAllShown}
                  />
                </th>
                {th('owner', 'Em', 'c-owner', 'Agente que está com o disco')}
                {th('set', 'Disco', 'c-disc')}
                {th('level', 'Nível', 'c-lvl')}
                {th('main', 'Main', 'c-main')}
                {th('now', 'Potencial', 'c-pot', 'Substats atuais em relação ao melhor disco possível com a mesma main')}
                {th('max', 'Máx.', 'c-pot', 'Com os upgrades que faltam caindo no substat mais útil')}
                <th scope="col" className="c-subs">
                  Substats
                </th>
                {DISC_SUB_KEYS.map((k) => (
                  <th
                    key={k}
                    scope="col"
                    className={`c-sub${weights && weights.weights[k] > 0.02 ? ' useful' : ''}`}
                    style={{ ['--w' as string]: weights?.weights[k] ?? 0 }}
                    aria-sort={prefs.sort === k ? (prefs.desc ? 'descending' : 'ascending') : undefined}
                  >
                    <button type="button" title={SUB_LABELS[k]} onClick={() => update(prefs.sort === k ? { desc: !prefs.desc } : { sort: k, desc: true })}>
                      <StatIcon stat={k} size={12} />
                      {SHORT[k]}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {shown.map((d) => {
                const p = pots.get(d.id)
                const owner = d.location && AGENT_BY_KEY[d.location] ? d.location : null
                const isChecked = checked.has(d.id)
                return (
                  <tr
                    key={d.id}
                    className={`${selected === d.id ? 'sel' : ''}${isChecked ? ' bulk-on' : ''}`.trim() || undefined}
                    tabIndex={0}
                    onClick={() => setSelected(selected === d.id ? null : d.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelected(selected === d.id ? null : d.id)
                      }
                    }}
                  >
                    <td className="c-check" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Selecionar ${SET_BY_KEY[d.setKey]?.name ?? d.setKey} slot ${d.slotKey}`}
                        checked={isChecked}
                        onChange={() => toggleCheck(d.id)}
                      />
                    </td>
                    <td className="c-owner">{owner ? <AgentIcon agentKey={owner} size={28} /> : <span className="muted">—</span>}</td>
                    <td className="c-disc">
                      <span className="dset">
                        <SetIcon setKey={d.setKey} size={26} decorative />
                        <span>
                          <b>{SET_BY_KEY[d.setKey]?.name ?? d.setKey}</b>
                          <small>
                            Slot {d.slotKey}
                            <span className="lvl-inline">
                              {' '}
                              · {d.rarity} +{d.level}
                            </span>
                          </small>
                        </span>
                      </span>
                    </td>
                    <td className="c-lvl">
                      <span className={`dlvl r-${d.rarity}${d.level < DISC_MAX_LEVEL[d.rarity] ? ' under' : ''}`}>
                        {d.rarity} +{d.level}
                      </span>
                      {d.lock && (
                        <span className="dlock" title="Travado no jogo" aria-label="Travado no jogo">
                          <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
                            <path d="M5 7V5a3 3 0 0 1 6 0v2h1a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1zm2 0h2V5a1 1 0 0 0-2 0v2z" fill="currentColor" />
                          </svg>
                        </span>
                      )}
                    </td>
                    <td className="c-main">
                      <span className="dmain-cell">
                        <StatIcon stat={d.mainStatKey} size={13} />
                        <span>
                          {MAIN_LABELS[d.mainStatKey]}
                          {p?.mainOk === true && (
                            <i className="mok" title="Main recomendada para o agente">
                              ✓
                            </i>
                          )}
                          {p?.mainOk === false && (
                            <i className="mbad" title="Main fora das recomendadas para o agente">
                              ✗
                            </i>
                          )}
                        </span>
                      </span>
                    </td>
                    <td className="c-pot">
                      {p ? (
                        <span className="pot-cell">
                          <PotBar p={p.now} max={p.max} />
                          {basePot && d.id !== baseline!.id && Math.abs(p.now - basePot.now) >= 0.005 && (
                            <small className={p.now > basePot.now ? 'pd-up' : 'pd-down'} title={`Em relação ao disco atual de ${agentName} no slot ${prefs.slot}`}>
                              {p.now > basePot.now ? '+' : '−'}
                              {Math.round(Math.abs(p.now - basePot.now) * 100)}
                            </small>
                          )}
                          {d.id === baseline?.id && <small className="pd-cur">atual</small>}
                        </span>
                      ) : (
                        <span className="muted">…</span>
                      )}
                    </td>
                    <td className="c-pot c-max">
                      {p ? (
                        <span className="dmax">
                          {Math.round(p.max * 100)}%{p.remaining > 0 && <small>+{p.remaining}</small>}
                        </span>
                      ) : null}
                    </td>
                    <td className="c-subs">
                      {d.substats.map((s) => (
                        <span key={s.key} className={weights && weights.weights[s.key] > 0.02 ? 'useful' : 'dead'}>
                          {SHORT[s.key]} {fmtVal(s.key, subStatValue(d.rarity, s.key, s.upgrades))}
                        </span>
                      ))}
                    </td>
                    {DISC_SUB_KEYS.map((k) => {
                      const s = subOf(d, k)
                      const w = weights?.weights[k] ?? 0
                      return (
                        <td key={k} className={`c-sub${s ? ' has' : ''}${s && w > 0.02 ? ' useful' : ''}`} style={s ? { ['--w' as string]: w } : undefined}>
                          {s ? (
                            <>
                              {fmtVal(k, subStatValue(d.rarity, k, s.upgrades))}
                              {s.upgrades > 1 && <sup>×{s.upgrades}</sup>}
                            </>
                          ) : null}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
            </tbody>
          </table>
          {pages > 1 && (
            <nav className="dpager" aria-label="Páginas">
              <button type="button" className="btn small" disabled={cur === 0} onClick={() => setPage(cur - 1)}>
                ‹ Anterior
              </button>
              <span>
                {fmtInt(cur * PAGE + 1)}–{fmtInt(Math.min(rows.length, (cur + 1) * PAGE))} de {fmtInt(rows.length)}
              </span>
              <button type="button" className="btn small" disabled={cur >= pages - 1} onClick={() => setPage(cur + 1)}>
                Próxima ›
              </button>
            </nav>
          )}
          {!rows.length && <p className="dnone">Nenhum disco com esses filtros.</p>}
        </div>
        {sel && (
          <DiscInsight
            disc={sel}
            agentKey={agentKey}
            candidates={[...new Set([agentKey, ...roster])]}
            onClose={() => setSelected(null)}
            onEdit={() => setEditor({ open: true, disc: sel })}
            onOpen={(k) => {
              setAgent(k)
              setView('builds')
            }}
          />
        )}
      </div>
      <DiscEditor
        open={editor.open}
        disc={editor.disc}
        defaultSlot={(prefs.slot || '4') as DiscSlot}
        defaultAgent={''}
        onClose={() => setEditor({ open: false, disc: null })}
        onSaved={(saved) => setSelected(saved.id)}
      />
    </div>
  )
}

/** Disco escolhido e quem aproveita ele: o potencial para cada agente com discos (e o agente do filtro). */
function DiscInsight({
  disc,
  agentKey,
  candidates,
  onClose,
  onEdit,
  onOpen,
}: {
  disc: Disc
  agentKey: string
  candidates: string[]
  onClose: () => void
  onEdit: () => void
  onOpen: (k: string) => void
}) {
  const state = useStore()
  const toggleLockDisc = useStore((s) => s.toggleLockDisc)
  const unequipDisc = useStore((s) => s.unequipDisc)
  const deleteDisc = useStore((s) => s.deleteDisc)
  const [, bump] = useReducer((x: number) => x + 1, 0)
  const ready = candidates.map((k) => ({ k, w: peekWeights(state, k) }))
  const missing = ready.find((r) => !r.w)?.k
  useEffect(() => {
    if (!missing) return
    const id = setTimeout(() => {
      agentWeights(useStore.getState(), missing)
      bump()
    }, 0)
    return () => clearTimeout(id)
  })
  const ranked = ready
    .filter((r): r is { k: string; w: AgentWeights } => !!r.w)
    .map((r) => ({ k: r.k, p: discPotential(disc, r.w) }))
    .sort((a, b) => b.p.now - a.p.now)
  const w = peekWeights(state, agentKey)

  const handleUnequip = () => {
    const prevOwner = disc.location
    unequipDisc(disc.id)
    toast('ok', `Disco ${disc.slotKey} desequipado.`, {
      label: 'Desfazer',
      run: () => useStore.getState().equipDiscs(prevOwner, [disc.id]),
    })
  }

  const handleDelete = () => {
    const snapshot = { ...disc, substats: disc.substats.map((s) => ({ ...s })) }
    deleteDisc(disc.id)
    onClose()
    toast('ok', `Disco ${snapshot.slotKey} excluído.`, {
      label: 'Desfazer',
      run: () => useStore.getState().addDisc(snapshot),
    })
  }

  return (
    <aside className="dinsight" aria-label="Disco escolhido">
      <div className="dinsight-head">
        <h3>Disco escolhido</h3>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar">
          ✕
        </button>
      </div>
      <ResultDisc d={disc} agentKey={agentKey} weights={w?.weights} />
      {disc.location !== agentKey && (
        <button type="button" className="btn primary small dequip" onClick={() => equipWithUndo(agentKey, [disc.id], 'disco')}>
          Equipar em {AGENT_BY_KEY[agentKey]?.name ?? agentKey}
        </button>
      )}
      <div className="dinsight-actions">
        <button type="button" className="btn small" onClick={onEdit}>
          Editar
        </button>
        <button
          type="button"
          className="btn small"
          aria-pressed={!!disc.lock}
          onClick={() => {
            toggleLockDisc(disc.id)
            toast('ok', disc.lock ? `Disco ${disc.slotKey} destravado.` : `Disco ${disc.slotKey} travado.`)
          }}
        >
          {disc.lock ? 'Destravar' : 'Travar'}
        </button>
        {disc.location && (
          <button type="button" className="btn small" onClick={handleUnequip}>
            Desequipar
          </button>
        )}
        <button type="button" className="btn ghost danger small" onClick={handleDelete}>
          Excluir
        </button>
      </div>
      <p className="hint">
        Main {MAIN_LABELS[disc.mainStatKey]} {fmtVal(disc.mainStatKey, mainStatValue(disc.rarity, disc.mainStatKey, disc.level))}. Substats em verde-limão contam para{' '}
        {AGENT_BY_KEY[agentKey]?.name ?? agentKey}.
      </p>
      <h3>Quem aproveita</h3>
      <ul className="dwho">
        {ranked.map(({ k, p }) => (
          <li key={k}>
            <button type="button" onClick={() => onOpen(k)} title={`Avaliar a build de ${AGENT_BY_KEY[k]?.name ?? k}`}>
              <AgentIcon agentKey={k} size={30} decorative />
              <span className="dwho-name">
                {AGENT_BY_KEY[k]?.name ?? k}
                {p.mainOk === false && <small>main fora do guia</small>}
                {disc.location === k && <small className="here">está com ele</small>}
              </span>
              <PotBar p={p.now} max={p.max} />
            </button>
          </li>
        ))}
        {missing && <li className="muted dwho-wait">Calculando para {AGENT_BY_KEY[missing]?.name ?? missing}…</li>}
      </ul>
      <p className="hint">Mostra os agentes com discos no inventário. Clique num deles para ver a build dele.</p>
    </aside>
  )
}
