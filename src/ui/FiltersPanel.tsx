import { useMemo } from 'react'
import { equippedAgents } from '../app/evaluate'
import { MAIN_LABELS, SLOT_MAIN_KEYS } from '../games/zzz/discs'
import { AGENT_BY_KEY, ATTRIBUTE_LABELS } from '../games/zzz/data'
import { recommendedFor } from '../games/zzz/kit'
import { DISC_SETS, SET_BY_KEY, type SetControl } from '../games/zzz/sets'
import { FINAL_STATS, type DiscMainKey, type FinalStat } from '../games/zzz/types'
import { useStore } from '../state/store'
import { TEAM_VALUE_SPECIALTIES } from '../app/teamValue'
import { NumberField } from './NumberField'
import { toast } from './Toaster'

export const FINAL_LABELS: Record<FinalStat, string> = {
  atk: 'ATK',
  hp: 'HP',
  def: 'DEF',
  crit_: 'Taxa Crít.',
  crit_dmg_: 'Dano Crít.',
  pen_: 'PEN Ratio',
  pen: 'PEN',
  anomProf: 'Prof. Anomalia',
  anomMas: 'Maestria de Anomalia',
  impact: 'Impacto',
  enerRegen: 'Regen. Energia',
  sheerForce: 'Sheer Force',
}

const PCT_FINALS = new Set<FinalStat>(['crit_', 'crit_dmg_', 'pen_'])

function SetControls({ controls }: { controls: SetControl[] }) {
  const values = useStore((s) => s.setControls)
  const setValue = useStore((s) => s.setSetControl)
  return (
    <>
      {controls.map((c) => {
        const v = values[c.id] ?? c.default
        return (
          <div className="control-row" key={c.id}>
            {c.kind === 'toggle' ? (
              <label className="check">
                <input type="checkbox" checked={!!v} onChange={(e) => setValue(c.id, e.target.checked ? 1 : 0)} />
                <span>{c.label}</span>
              </label>
            ) : (
              <>
                <span>{c.label}</span>
                <input type="number" min={0} max={c.max} value={v} aria-label={c.label} onChange={(e) => setValue(c.id, Math.max(0, Math.min(c.max, Number(e.target.value) || 0)))} />
              </>
            )}
          </div>
        )
      })}
    </>
  )
}

export function FiltersPanel() {
  const f = useStore((s) => s.filters)
  const setFilters = useStore((s) => s.setFilters)
  const resetFilters = useStore((s) => s.resetFilters)
  const agentKey = useStore((s) => s.agentKey)
  const discs = useStore((s) => s.discs)
  const agent = AGENT_BY_KEY[agentKey]
  const rec = useMemo(() => recommendedFor(agentKey), [agentKey])
  const four = f.setFour ? SET_BY_KEY[f.setFour] : null
  const otherOwners = useMemo(() => equippedAgents(discs).filter((k) => k !== agentKey), [discs, agentKey])
  const lockedAgents = f.lockedAgents ?? []
  const activeLocked = otherOwners.filter((k) => lockedAgents.includes(k))

  const toggleMain = (slot: '4' | '5' | '6', key: DiscMainKey) => {
    const cur = f.mains[slot] ?? []
    const next = cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]
    setFilters({ mains: { ...f.mains, [slot]: next } })
  }

  const toggleTwo = (key: string) => setFilters({ setTwo: f.setTwo.includes(key) ? f.setTwo.filter((k) => k !== key) : [...f.setTwo, key] })

  const applyGuidePreset = () => {
    if (!rec) return
    const firstFour = rec.four[0] && SET_BY_KEY[rec.four[0]] ? rec.four[0] : null
    const mains: Partial<Record<'4' | '5' | '6', DiscMainKey[]>> = {
      '4': [...(rec.mains['4'] ?? [])],
      '5': [...(rec.mains['5'] ?? [])],
      '6': [...(rec.mains['6'] ?? [])],
    }
    setFilters({ setFour: firstFour, setTwo: [], mains })
    toast('ok', `Filtros recomendados aplicados para ${agent?.name ?? agentKey}.`)
  }

  const handleReset = () => {
    resetFilters()
    toast('ok', `Filtros restaurados para ${agent?.name ?? agentKey}.`)
  }

  return (
    <section className="section" aria-labelledby="filters-title">
      <h2 id="filters-title">Sets e filtros</h2>
      <div className="filters-presets">
        {rec && (
          <button
            type="button"
            className="btn small"
            onClick={applyGuidePreset}
            title="Preenche o set de 4 peças e as mains 4/5/6 recomendadas para este agente"
          >
            Aplicar recomendado do guia
          </button>
        )}
        <button type="button" className="btn ghost small" onClick={handleReset}>
          Restaurar filtros
        </button>
      </div>
      <label className="field">
        <span>Objetivo da busca</span>
        <select value={f.objective ?? 'auto'} onChange={(e) => setFilters({ objective: e.target.value as 'auto' | 'self' | 'team' })}>
          <option value="auto">Automático (pela função do agente)</option>
          <option value="self">Dano do próprio agente</option>
          <option value="team">Valor no time (dano do atacante com os buffs dele)</option>
        </select>
      </label>
      <p className="hint">
        {(f.objective ?? 'auto') === 'self'
          ? 'Maximiza o dano do combo do agente.'
          : TEAM_VALUE_SPECIALTIES.includes(agent?.specialty ?? '')
            ? 'Maximiza o dano do atacante do time com os buffs que este agente dá (o mesmo número do Valor no time da avaliação). A busca fica um pouco mais longa: depois de achar os candidatos, calcula o valor exato de cada um.'
            : 'O Valor no time só existe para suporte, atordoamento e defesa: para este agente a busca maximiza o dano do próprio combo.'}
      </p>
      <label className="field">
        <span>Set de 4 peças</span>
        <select value={f.setFour ?? ''} onChange={(e) => setFilters({ setFour: e.target.value || null, setTwo: [] })}>
          <option value="">Testar todos os 4p (mais lento)</option>
          {DISC_SETS.map((s) => (
            <option key={s.key} value={s.key}>
              {s.name}
            </option>
          ))}
        </select>
      </label>
      {four ? (
        <>
          <p className="hint">{four.fourSummary}</p>
          <SetControls controls={four.controls} />
          <div className="field" style={{ marginTop: 10 }}>
            <span>Set de 2 peças {f.setTwo.length ? '' : '(qualquer)'}</span>
            <div className="chips">
              {DISC_SETS.filter((s) => s.key !== four.key).map((s) => (
                <button key={s.key} type="button" className="chip" aria-pressed={f.setTwo.includes(s.key)} onClick={() => toggleTwo(s.key)}>
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
          <p className="hint">Testa todo set com 4 peças combinado com cada 2p possível (ou sem 2p). Builds 2+2+2 só entram se você marcar a opção abaixo.</p>
          <label className="check" style={{ marginTop: 8 }}>
            <input type="checkbox" checked={f.includeNoFour} onChange={(e) => setFilters({ includeNoFour: e.target.checked })} />
            <span>Permitir 2+2+2 (sem set de 4 peças): três pares de sets diferentes (a busca fica bem mais lenta: 30x num inventário de 290 discos)</span>
          </label>
          <details className="disclosure" style={{ marginTop: 8 }}>
            <summary>Condições dos efeitos de 4 peças</summary>
            {DISC_SETS.filter((s) => s.controls.length).map((s) => (
              <div key={s.key} style={{ marginTop: 8 }}>
                <strong style={{ fontSize: 13.5 }}>{s.name}</strong>
                <SetControls controls={s.controls} />
              </div>
            ))}
          </details>
        </>
      )}

      {(['4', '5', '6'] as const).map((slot) => (
        <div className="field" key={slot} style={{ marginTop: 12 }}>
          <span>
            Main stat do disco {slot} {(f.mains[slot] ?? []).length ? '' : '(qualquer)'}
          </span>
          <div className="chips">
            {SLOT_MAIN_KEYS[slot].map((k) => {
              const attr = k.endsWith('_dmg_') && k !== 'crit_dmg_' ? (k.replace('_dmg_', '') as keyof typeof ATTRIBUTE_LABELS) : null
              return (
                <button key={k} type="button" className="chip" aria-pressed={(f.mains[slot] ?? []).includes(k)} onClick={() => toggleMain(slot, k)}>
                  {attr ? `Dano ${ATTRIBUTE_LABELS[attr]}` : MAIN_LABELS[k]}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      <div className="field" style={{ marginTop: 12 }}>
        <span>Mínimos de stat final</span>
        {f.constraints.map((c, i) => (
          <div className="grid-2" key={`${c.stat}-${i}`} style={{ alignItems: 'end' }}>
            <label className="field">
              <span className="sr-only">Stat</span>
              <select value={c.stat} onChange={(e) => setFilters({ constraints: f.constraints.map((x, j) => (j === i ? { ...x, stat: e.target.value as FinalStat } : x)) })}>
                {FINAL_STATS.map((s) => (
                  <option key={s} value={s}>
                    {FINAL_LABELS[s]}
                  </option>
                ))}
              </select>
            </label>
            <div className="row" style={{ flexWrap: 'nowrap' }}>
              <NumberField
                label="Mínimo"
                percent={PCT_FINALS.has(c.stat)}
                value={c.min}
                onChange={(v) => setFilters({ constraints: f.constraints.map((x, j) => (j === i ? { ...x, min: v } : x)) })}
              />
              <button type="button" className="btn ghost danger small" style={{ alignSelf: 'end' }} onClick={() => setFilters({ constraints: f.constraints.filter((_, j) => j !== i) })}>
                Remover
              </button>
            </div>
          </div>
        ))}
        <div>
          <button type="button" className="btn small" onClick={() => setFilters({ constraints: [...f.constraints, { stat: agent?.specialty === 'stun' ? 'impact' : 'crit_', min: agent?.specialty === 'stun' ? 200 : 0.5 }] })}>
            Adicionar mínimo
          </button>
        </div>
      </div>

      <details className="disclosure" style={{ marginTop: 12 }}>
        <summary>Mais opções</summary>
        <div className="grid-2" style={{ marginTop: 8 }}>
          <label className="field">
            <span>Nível mínimo do disco</span>
            <select value={f.minLevel} onChange={(e) => setFilters({ minLevel: Number(e.target.value) })}>
              <option value={0}>Qualquer</option>
              <option value={9}>+9</option>
              <option value={12}>+12</option>
              <option value={15}>+15</option>
            </select>
          </label>
          <NumberField label="Quantos resultados" value={f.topK} min={1} max={200} onChange={(v) => setFilters({ topK: Math.max(1, Math.min(200, Math.round(v))) })} />
        </div>
        <label className="check" style={{ marginTop: 8 }}>
          <input type="checkbox" checked={f.onlyS} onChange={(e) => setFilters({ onlyS: e.target.checked })} />
          <span>Só discos rank S</span>
        </label>
        <label className="check" style={{ marginTop: 8 }}>
          <input type="checkbox" checked={f.allowEquippedByOthers} onChange={(e) => setFilters({ allowEquippedByOthers: e.target.checked })} />
          <span>Permitir discos equipados em outros agentes</span>
        </label>
        {f.allowEquippedByOthers && otherOwners.length > 0 && (
          <div className="field" style={{ marginTop: 8 }}>
            <span>
              Proteger builds de{' '}
              {activeLocked.length ? `(${activeLocked.length} ${activeLocked.length === 1 ? 'protegido' : 'protegidos'})` : '(nenhum: todos liberados)'}
            </span>
            <div className="chips">
              {otherOwners.map((k) => {
                const locked = lockedAgents.includes(k)
                const name = AGENT_BY_KEY[k]?.name ?? k
                return (
                  <button
                    key={k}
                    type="button"
                    className="chip"
                    aria-pressed={locked}
                    title={locked ? `Discos de ${name} ficam fora da busca` : `Clique para não mexer nos discos de ${name}`}
                    onClick={() => setFilters({ lockedAgents: locked ? lockedAgents.filter((x) => x !== k) : [...lockedAgents, k] })}
                  >
                    {name}
                  </button>
                )
              })}
            </div>
          </div>
        )}
        <label className="check" style={{ marginTop: 8 }}>
          <input type="checkbox" checked={f.fast} onChange={(e) => setFilters({ fast: e.target.checked })} />
          <span>Busca rápida: considera só os 60 melhores discos de cada slot (aproximada, para inventários grandes)</span>
        </label>
      </details>
    </section>
  )
}
