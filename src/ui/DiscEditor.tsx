import { useEffect, useId, useRef, useState } from 'react'
import { AGENTS } from '../games/zzz/data'
import { DISC_MAX_LEVEL, MAIN_LABELS, mainStatValue, SLOT_MAIN_KEYS, SUB_LABELS, subStatValue } from '../games/zzz/discs'
import { DISC_SETS } from '../games/zzz/sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type Disc, type DiscMainKey, type DiscRarity, type DiscSlot, type DiscSubKey } from '../games/zzz/types'
import { useStore } from '../state/store'
import { SetIcon } from './Art'
import { fmtInt, fmtPct } from './format'
import { toast } from './Toaster'

interface SubDraft {
  key: DiscSubKey
  upgrades: number
}

const RARITIES: DiscRarity[] = ['S', 'A', 'B']
const SORTED_AGENTS = [...AGENTS].sort((a, b) => a.name.localeCompare(b.name))
const fmtVal = (k: string, v: number) => (k.endsWith('_') ? fmtPct(v) : fmtInt(v))

export function validateDiscDraft(draft: {
  rarity: DiscRarity
  level: number
  mainStatKey: DiscMainKey
  substats: SubDraft[]
}): string | null {
  const maxLvl = DISC_MAX_LEVEL[draft.rarity]
  if (draft.level < 0 || draft.level > maxLvl) return `O nível deve ficar entre 0 e ${maxLvl} para rank ${draft.rarity}.`
  if (draft.substats.length > 4) return 'Um disco pode ter no máximo 4 substats.'
  const maxSubRolls = Math.min(6, 1 + Math.floor(draft.level / 3))
  const seen = new Set<DiscSubKey>()
  let totalRolls = 0
  for (const s of draft.substats) {
    if ((s.key as string) === (draft.mainStatKey as string)) return `O substat ${SUB_LABELS[s.key]} não pode repetir a main stat.`
    if (seen.has(s.key)) return `O substat ${SUB_LABELS[s.key]} está duplicado.`
    seen.add(s.key)
    if (s.upgrades < 1) {
      return `Cada substat precisa de pelo menos 1 roll.`
    }
    if (s.upgrades > maxSubRolls) {
      return `Substat ${SUB_LABELS[s.key]} (${s.upgrades}) acima do limite de ${maxSubRolls} ${maxSubRolls === 1 ? 'roll' : 'rolls'} para nível +${draft.level}.`
    }
    totalRolls += s.upgrades
  }
  const maxRolls = 4 + Math.floor(draft.level / 3)
  if (totalRolls > maxRolls) {
    return `Total de rolls (${totalRolls}) acima do limite de ${maxRolls} para nível +${draft.level}.`
  }
  return null
}

function initialSubstats(mainStatKey: DiscMainKey): SubDraft[] {
  const preferred: DiscSubKey[] = ['crit_', 'crit_dmg_', 'atk_', 'anomProf', 'pen']
  const out: SubDraft[] = []
  for (const k of preferred) {
    if ((k as string) === (mainStatKey as string)) continue
    out.push({ key: k, upgrades: 1 })
    if (out.length === 4) break
  }
  return out
}

export function DiscEditor({
  open,
  disc,
  defaultSlot = '4',
  defaultAgent = '',
  onClose,
  onSaved,
}: {
  open: boolean
  disc?: Disc | null
  defaultSlot?: DiscSlot
  defaultAgent?: string
  onClose: () => void
  onSaved?: (saved: Disc) => void
}) {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const addDisc = useStore((s) => s.addDisc)
  const updateDisc = useStore((s) => s.updateDisc)

  const [setKey, setSetKey] = useState(DISC_SETS[0]?.key ?? 'WoodpeckerElectro')
  const [slotKey, setSlotKey] = useState<DiscSlot>(defaultSlot)
  const [rarity, setRarity] = useState<DiscRarity>('S')
  const [level, setLevel] = useState(15)
  const [mainStatKey, setMainStatKey] = useState<DiscMainKey>(SLOT_MAIN_KEYS[defaultSlot][0])
  const [substats, setSubstats] = useState<SubDraft[]>(() => initialSubstats(SLOT_MAIN_KEYS[defaultSlot][0]))
  const [location, setLocation] = useState(defaultAgent)
  const [lock, setLock] = useState(false)

  // Reinicia o formulário toda vez que o modal abre
  useEffect(() => {
    if (!open) return
    if (disc) {
      setSetKey(disc.setKey)
      setSlotKey(disc.slotKey)
      setRarity(disc.rarity)
      setLevel(disc.level)
      setMainStatKey(disc.mainStatKey)
      setSubstats(disc.substats.map((s) => ({ ...s })))
      setLocation(disc.location)
      setLock(!!disc.lock)
    } else {
      const slot = defaultSlot
      const mains = SLOT_MAIN_KEYS[slot]
      const main = slot === '4' ? 'crit_' : mains[0]
      setSetKey(DISC_SETS[0]?.key ?? 'WoodpeckerElectro')
      setSlotKey(slot)
      setRarity('S')
      setLevel(15)
      setMainStatKey(main)
      setSubstats(initialSubstats(main))
      setLocation(defaultAgent)
      setLock(false)
    }
  }, [open, disc, defaultSlot, defaultAgent])

  useEffect(() => {
    const dlg = dialogRef.current
    if (!dlg) return
    if (open && !dlg.open) dlg.showModal()
    else if (!open && dlg.open) dlg.close()
  }, [open])

  const maxLevel = DISC_MAX_LEVEL[rarity]
  const maxRolls = 4 + Math.floor(level / 3)
  const totalRolls = substats.reduce((a, s) => a + s.upgrades, 0)
  const mainChoices = SLOT_MAIN_KEYS[slotKey]
  const err = validateDiscDraft({ rarity, level, mainStatKey, substats })

  const handleSlot = (next: DiscSlot) => {
    setSlotKey(next)
    const allowed = SLOT_MAIN_KEYS[next]
    const nextMain = allowed.includes(mainStatKey) ? mainStatKey : allowed[0]
    setMainStatKey(nextMain)
    setSubstats((list) => list.filter((s) => (s.key as string) !== (nextMain as string)))
  }

  const handleRarity = (next: DiscRarity) => {
    setRarity(next)
    setLevel((l) => Math.min(l, DISC_MAX_LEVEL[next]))
  }

  const handleMain = (next: DiscMainKey) => {
    setMainStatKey(next)
    setSubstats((list) => list.filter((s) => (s.key as string) !== (next as string)))
  }

  const usedSubs = new Set(substats.map((s) => s.key))
  const availableSubs = DISC_SUB_KEYS.filter((k) => (k as string) !== (mainStatKey as string) && !usedSubs.has(k))

  const addSub = () => {
    if (substats.length >= 4 || !availableSubs.length) return
    setSubstats((list) => [...list, { key: availableSubs[0], upgrades: 1 }])
  }

  const changeSubKey = (index: number, key: DiscSubKey) => {
    setSubstats((list) => list.map((s, i) => (i === index ? { ...s, key } : s)))
  }

  const maxSubRolls = Math.min(6, 1 + Math.floor(level / 3))

  const changeSubRolls = (index: number, delta: number) => {
    setSubstats((list) =>
      list.map((s, i) => (i === index ? { ...s, upgrades: Math.max(1, Math.min(maxSubRolls, s.upgrades + delta)) } : s)),
    )
  }

  const removeSub = (index: number) => {
    setSubstats((list) => list.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (err) return
    const cleanSubs = substats.map((s) => ({ key: s.key, upgrades: s.upgrades }))
    if (disc) {
      const statsChanged =
        disc.setKey !== setKey ||
        disc.slotKey !== slotKey ||
        disc.rarity !== rarity ||
        disc.level !== level ||
        disc.mainStatKey !== mainStatKey ||
        disc.substats.length !== cleanSubs.length ||
        disc.substats.some((s, idx) => s.key !== cleanSubs[idx]?.key || s.upgrades !== cleanSubs[idx]?.upgrades)
      const patch: Omit<Disc, 'id'> = {
        setKey,
        slotKey,
        rarity,
        level,
        mainStatKey,
        substats: cleanSubs,
        location,
        lock,
        fromFile: statsChanged ? true : disc.fromFile,
      }
      updateDisc(disc.id, patch)
      const saved: Disc = { ...patch, id: disc.id }
      toast('ok', `Disco ${slotKey} atualizado.`)
      onSaved?.(saved)
      onClose()
    } else {
      const created: Disc = {
        id: `manual_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        setKey,
        slotKey,
        rarity,
        level,
        mainStatKey,
        substats: cleanSubs,
        location,
        lock,
      }
      addDisc(created)
      toast('ok', `Disco ${slotKey} adicionado ao inventário.`)
      onSaved?.(created)
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="we-dialog disc-editor-dialog"
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
    >
      {open && (
        <form className="we-panel disc-editor" onSubmit={handleSubmit}>
          <div className="we-head">
            <h2 id={titleId}>{disc ? 'Editar disco' : 'Novo disco'}</h2>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Fechar editor">
              ✕
            </button>
          </div>

          <div className="de-grid">
            <div className="de-set-row">
              <SetIcon setKey={setKey} size={40} decorative />
              <label className="field" style={{ flex: 1 }}>
                <span>Set</span>
                <select value={setKey} onChange={(e) => setSetKey(e.target.value)}>
                  {DISC_SETS.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="de-row-2">
              <div className="field">
                <span>Slot</span>
                <div className="segmented" role="group" aria-label="Slot do disco">
                  {DISC_SLOTS.map((s) => (
                    <button key={s} type="button" aria-pressed={slotKey === s} onClick={() => handleSlot(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="field">
                <span>Raridade</span>
                <div className="segmented" role="group" aria-label="Raridade do disco">
                  {RARITIES.map((r) => (
                    <button key={r} type="button" aria-pressed={rarity === r} onClick={() => handleRarity(r)}>
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="de-row-2">
              <label className="field">
                <span>
                  Nível (+{level} / +{maxLevel})
                </span>
                <div className="de-level-wrap">
                  <input
                    type="range"
                    min={0}
                    max={maxLevel}
                    value={level}
                    onChange={(e) => setLevel(Number(e.target.value))}
                    aria-label="Nível do disco"
                  />
                  <button type="button" className="btn small" onClick={() => setLevel(level === maxLevel ? 0 : maxLevel)}>
                    {level === maxLevel ? '+0' : `+${maxLevel}`}
                  </button>
                </div>
              </label>

              <label className="field">
                <span>
                  Main stat ({fmtVal(mainStatKey, mainStatValue(rarity, mainStatKey, level))})
                </span>
                <select
                  value={mainStatKey}
                  disabled={mainChoices.length === 1}
                  onChange={(e) => handleMain(e.target.value as DiscMainKey)}
                >
                  {mainChoices.map((m) => (
                    <option key={m} value={m}>
                      {MAIN_LABELS[m]}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="de-row-2">
              <label className="field">
                <span>Equipado em</span>
                <select value={location} onChange={(e) => setLocation(e.target.value)}>
                  <option value="">Livre no inventário</option>
                  {SORTED_AGENTS.map((a) => (
                    <option key={a.key} value={a.key}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="check de-lock-check">
                <input type="checkbox" checked={lock} onChange={(e) => setLock(e.target.checked)} />
                <span>Travado no jogo (cadeado)</span>
              </label>
            </div>
          </div>

          <div className="de-subs">
            <div className="de-subs-head">
              <h3>
                Substats <small>({totalRolls}/{maxRolls} rolls)</small>
              </h3>
              <button type="button" className="btn small" disabled={substats.length >= 4 || !availableSubs.length} onClick={addSub}>
                + Substat
              </button>
            </div>
            <p className="hint" style={{ margin: '0 0 8px' }}>
              Cada substat começa com 1 roll inicial e recebe até 5 upgrades (+1 a cada 3 níveis).
            </p>
            {substats.length === 0 && <p className="hint">Nenhum substat adicionado.</p>}
            <ul className="de-sub-list">
              {substats.map((sub, i) => {
                const choices = DISC_SUB_KEYS.filter(
                  (k) => (k as string) !== (mainStatKey as string) && (k === sub.key || !usedSubs.has(k)),
                )
                return (
                  <li key={`${sub.key}-${i}`} className="de-sub-row">
                    <select
                      aria-label={`Substat ${i + 1}`}
                      value={sub.key}
                      onChange={(e) => changeSubKey(i, e.target.value as DiscSubKey)}
                    >
                      {choices.map((k) => (
                        <option key={k} value={k}>
                          {SUB_LABELS[k]}
                        </option>
                      ))}
                    </select>
                    <div className="de-rolls" role="group" aria-label={`Rolls de ${SUB_LABELS[sub.key]}`}>
                      <button type="button" className="btn small" disabled={sub.upgrades <= 1} onClick={() => changeSubRolls(i, -1)} aria-label="Diminuir rolls">
                        −
                      </button>
                      <span className="de-rolls-num" title="1 inicial + upgrades">
                        ×{sub.upgrades}
                      </span>
                      <button type="button" className="btn small" disabled={sub.upgrades >= maxSubRolls} onClick={() => changeSubRolls(i, 1)} aria-label="Aumentar rolls">
                        +
                      </button>
                    </div>
                    <span className="de-sub-val">{fmtVal(sub.key, subStatValue(rarity, sub.key, sub.upgrades))}</span>
                    <button type="button" className="icon-btn" onClick={() => removeSub(i)} aria-label={`Remover ${SUB_LABELS[sub.key]}`}>
                      ✕
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          {err && (
            <p className="error" role="alert">
              {err}
            </p>
          )}

          <div className="de-actions">
            <button type="button" className="btn" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="btn primary" disabled={!!err}>
              {disc ? 'Salvar alterações' : 'Adicionar disco'}
            </button>
          </div>
        </form>
      )}
    </dialog>
  )
}
