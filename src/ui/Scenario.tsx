import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { BENCH_ENEMY, benchmarkScenario, benchSetupFor, benchStatsFor, teammateProgress } from '../app/benchmark'
import { teamContext } from '../app/optimize'
import { AGENT_BY_KEY, defaultWengineFor, WENGINE_BY_KEY } from '../games/zzz/data'
import { BUFFABLE_KEYS, PERCENT_KEYS, STAT_LABELS, type StatKey } from '../games/zzz/layout'
import { DISC_SETS } from '../games/zzz/sets'
import type { TeammateConfig } from '../games/zzz/team'
import { teamRuleText } from '../games/zzz/teamRules'
import { type ManualBuff, useStore } from '../state/store'
import { AgentPicker } from './AgentPicker'
import { AgentIcon, WengineIcon } from './Art'
import { fmtInt, fmtPct } from './format'
import { TeammateKit } from './KitPanel'
import { NumberField } from './NumberField'
import { MANUAL_FIELDS, TEAM_SETS } from './TeamPanel'
import { WenginePicker } from './WenginePicker'

const ENEMY_TEXT = `inimigo com vida infinita, DEF ${fmtInt(BENCH_ENEMY.def)}, sem resistência, atordoado (base ${BENCH_ENEMY.stunMultiplier}% mais o bônus do time)`

/** Janela modal no centro da tela (como a de edição de colega do Fribbels). */
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog ref={ref} className="we-dialog team-dialog" aria-label={title} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className="we-panel">
        <div className="we-head">
          <h2>{title}</h2>
          <button type="button" className="btn ghost small" onClick={onClose} aria-label="Fechar">
            ✕
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}

function Footer({ onCancel, onSave }: { onCancel: () => void; onSave: () => void }) {
  return (
    <div className="team-dialog-foot">
      <button type="button" className="btn ghost" onClick={onCancel}>
        Cancelar
      </button>
      <button type="button" className="btn" onClick={onSave}>
        Salvar
      </button>
    </div>
  )
}

function Steps({ label, items, value, onChange }: { label: string; items: { v: number; text: string }[]; value: number; onChange: (v: number) => void }) {
  return (
    <div className="segmented" role="group" aria-label={label}>
      {items.map((i) => (
        <button type="button" key={i.v} aria-pressed={value === i.v} onClick={() => onChange(i.v)}>
          {i.text}
        </button>
      ))}
    </div>
  )
}

const MINDSCAPES = [0, 1, 2, 3, 4, 5, 6].map((v) => ({ v, text: `M${v}` }))
const REFINES = [1, 2, 3, 4, 5].map((v) => ({ v, text: `R${v}` }))

/** Edição de um colega do time de referência: Agente (M), W-Engine (R), Conjuntos, com Cancelar e Salvar. */
function TeammateDialog({ index, onClose }: { index: number; onClose: () => void }) {
  const state = useStore()
  const update = useStore((s) => s.updateBenchTeammate)
  const mainKey = state.agentKey
  const orig = benchSetupFor(state, mainKey).team[index]
  const [d, setD] = useState<TeammateConfig>(orig)
  const agent = d.agentKey ? AGENT_BY_KEY[d.agentKey] : undefined
  const view = useMemo(() => teamContext(benchmarkScenario(state, mainKey)).views.find((v) => v.agentKey === orig.agentKey), [state, mainKey, orig.agentKey])
  const withDiscs = useMemo(() => new Set(state.discs.map((x) => x.location)), [state.discs])
  const bench = d.source === 'benchmark' && agent ? benchStatsFor(state, agent.key, d.wengineKey, teammateProgress(d), { four: d.fourSet, two: d.twoSet }) : null

  const pickAgent = (key: string | null) => {
    const a = key ? AGENT_BY_KEY[key] : null
    setD({ ...d, agentKey: key, wengineKey: a ? defaultWengineFor(a) : null, fourSet: null, twoSet: null, mindscape: 0, refine: 1 })
  }
  const save = () => {
    update(mainKey, index, d)
    onClose()
  }

  return (
    <Modal title="Editar colega do time" onClose={onClose}>
      <section className="dlg-sec">
        <AgentPicker label="Agente" value={d.agentKey} exclude={mainKey} onChange={pickAgent} highlight={withDiscs as Set<string>} />
        <Steps label="Mindscape" items={MINDSCAPES} value={d.mindscape ?? 0} onChange={(v) => setD({ ...d, mindscape: v })} />
      </section>
      {agent && (
        <>
          <section className="dlg-sec">
            <WenginePicker label="W-Engine" agent={agent} value={d.wengineKey} onChange={(k) => setD({ ...d, wengineKey: k })} />
            <Steps label="Refino do W-Engine" items={REFINES} value={d.refine ?? 1} onChange={(v) => setD({ ...d, refine: v })} />
          </section>
          <section className="dlg-sec">
            <div className="segmented" role="group" aria-label="Origem da build do colega">
              <button
                type="button"
                aria-pressed={d.source === 'benchmark'}
                onClick={() => setD({ ...d, source: 'benchmark' })}
              >
                Build de benchmark
              </button>
              <button
                type="button"
                aria-pressed={d.source === 'manual'}
                onClick={() => {
                  const b = benchStatsFor(state, agent.key, d.wengineKey, teammateProgress(d), { four: d.fourSet, two: d.twoSet })
                  setD({ ...d, source: 'manual', manual: b.stats, manualFourSet: b.fourSet })
                }}
              >
                Stats digitados
              </button>
            </div>
            {d.source === 'benchmark' ? (
              <>
                <h3 className="dlg-h">Conjuntos</h3>
                <label className="field">
                  <span>4 peças</span>
                  <select value={d.fourSet ?? ''} onChange={(e) => setD({ ...d, fourSet: e.target.value || null })}>
                    <option value="">Automático (melhor do guia)</option>
                    {DISC_SETS.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>2 peças</span>
                  <select value={d.twoSet ?? ''} onChange={(e) => setD({ ...d, twoSet: e.target.value || null })}>
                    <option value="">Automático (melhor do guia)</option>
                    {DISC_SETS.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
                {bench && (
                  <p className="hint">
                    Build de benchmark (100%) de {agent.name}, igual para qualquer conta: ATK inicial {fmtInt(bench.stats.atkInitial)}, HP {fmtInt(bench.stats.hpInitial)}, Taxa Crít.{' '}
                    {fmtPct(bench.stats.crit_)}, Dano Crít. {fmtPct(bench.stats.crit_dmg_)}, Impacto {fmtInt(bench.stats.impact)}.
                  </p>
                )}
              </>
            ) : (
              <>
                <div className="grid-3">
                  {MANUAL_FIELDS.map((f) => (
                    <NumberField
                      key={f.key}
                      label={f.label}
                      value={d.manual[f.key]}
                      percent={f.pct}
                      onChange={(v) => {
                        const manual = { ...d.manual, [f.key]: v }
                        if (f.key === 'atkInitial') manual.atk = v
                        if (f.key === 'hpInitial') manual.hp = v
                        setD({ ...d, manual })
                      }}
                    />
                  ))}
                </div>
                <label className="field">
                  <span>Set 4p com buff de time</span>
                  <select value={d.manualFourSet ?? ''} onChange={(e) => setD({ ...d, manualFourSet: e.target.value || null })}>
                    <option value="">Nenhum</option>
                    {TEAM_SETS.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
          </section>
          {view && (view.generated || view.lines.length > 0) && d.agentKey === orig.agentKey && (
            <details className="disclosure">
              <summary>Efeitos do kit (condições)</summary>
              <TeammateKit view={view} />
            </details>
          )}
        </>
      )}
      <Footer onCancel={onClose} onSave={save} />
    </Modal>
  )
}

let bbCounter = 0

/** Bangboo do time: o Zenless Optimizer não tem dados deles, então os bônus são digitados e entram como buffs do time. */
function BangbooDialog({ onClose }: { onClose: () => void }) {
  const agentKey = useStore((s) => s.agentKey)
  const orig = useStore((s) => benchSetupFor(s, s.agentKey).bangboo)
  const setAgent = useStore((s) => s.setBenchBangboo)
  const [bb, setBb] = useState(orig)
  const update = (id: string, patch: Partial<ManualBuff>) => setBb({ ...bb, buffs: bb.buffs.map((b) => (b.id === id ? { ...b, ...patch } : b)) })
  return (
    <Modal title="Bangboo do time" onClose={onClose}>
      <p className="hint" style={{ marginTop: 0 }}>
        Sem dados de Bangboo na fonte do projeto: digite o nome e os bônus do efeito dele (ex.: ATK, Dano Crít., Dano %). Eles entram como buffs do time na nota.
      </p>
      <label className="field">
        <span>Nome</span>
        <input type="text" value={bb.name} placeholder="ex.: Butler" onChange={(e) => setBb({ ...bb, name: e.target.value })} />
      </label>
      {bb.buffs.map((b) => (
        <div className="combo-row" key={b.id}>
          <label className="field wide">
            <span>Efeito</span>
            <input type="text" value={b.label} placeholder="ex.: passiva" onChange={(e) => update(b.id, { label: e.target.value })} />
          </label>
          <NumberField label="Valor" value={b.value} percent={PERCENT_KEYS.has(b.stat)} onChange={(v) => update(b.id, { value: v })} />
          <label className="field wide">
            <span>Stat</span>
            <select value={b.stat} onChange={(e) => update(b.id, { stat: e.target.value as StatKey })}>
              {BUFFABLE_KEYS.map((k) => (
                <option key={k} value={k}>
                  {STAT_LABELS[k]}
                </option>
              ))}
            </select>
          </label>
          <div className="field" style={{ justifyContent: 'flex-end' }}>
            <button className="btn ghost danger" onClick={() => setBb({ ...bb, buffs: bb.buffs.filter((x) => x.id !== b.id) })}>
              Remover
            </button>
          </div>
        </div>
      ))}
      <button className="btn small" onClick={() => setBb({ ...bb, buffs: [...bb.buffs, { id: `bb${Date.now()}${bbCounter++}`, label: '', stat: 'c_atk_', value: 0.1 }] })}>
        Adicionar bônus
      </button>
      <Footer
        onCancel={onClose}
        onSave={() => {
          setAgent(agentKey, bb)
          onClose()
        }}
      />
    </Modal>
  )
}

/** Linha do time de referência no cartão da nota, como no benchmark do Fribbels: clicar em um colega abre a janela dele. */
export function TeamRow() {
  const state = useStore()
  const reset = useStore((s) => s.resetBenchTeam)
  const [editing, setEditing] = useState<number | 'bangboo' | null>(null)
  const setup = benchSetupFor(state, state.agentKey)
  const bangboo = setup.bangboo
  const members = setup.team.map((t, i) => ({ t, i })).filter(({ t }) => t.agentKey && t.agentKey !== state.agentKey)
  return (
    <div className="team-row">
      <p className="team-row-title">Time de referência</p>
      <div className="team-members">
        {members.map(({ t, i }) => {
          const we = t.wengineKey ? WENGINE_BY_KEY[t.wengineKey] : null
          return (
            <button className="tm" key={i} onClick={() => setEditing(i)} aria-label={`Editar ${AGENT_BY_KEY[t.agentKey!]?.name ?? t.agentKey}`} title="Clique para editar">
              <AgentIcon agentKey={t.agentKey!} size={46} />
              <span className="tm-tag">M{t.mindscape ?? 0}</span>
              {we ? <WengineIcon wengineKey={we.key} size={34} /> : <span className="art art-wengine art-fallback" style={{ width: 34, height: 34 }} aria-hidden />}
              <span className="tm-tag">R{t.refine ?? 1}</span>
            </button>
          )
        })}
        <button className="tm bangboo" onClick={() => setEditing('bangboo')} aria-label="Editar o Bangboo" title="Clique para editar">
          <span className="bb-icon" aria-hidden>
            🐾
          </span>
          <span className="tm-tag">{bangboo.name || 'Bangboo'}</span>
          <span className="tm-tag">{bangboo.buffs.filter((b) => b.value).length} bônus</span>
        </button>
      </div>
      <p className="hint">
        Regra do time: {teamRuleText(state.agentKey)}. Clique em um boneco ou no Bangboo para editar. Colegas com stats fixos (não vêm da sua conta) e {ENEMY_TEXT}.{' '}
        <button className="linkish" onClick={() => reset(state.agentKey)}>
          Restaurar a regra
        </button>
      </p>
      {typeof editing === 'number' && <TeammateDialog key={editing} index={editing} onClose={() => setEditing(null)} />}
      {editing === 'bangboo' && <BangbooDialog onClose={() => setEditing(null)} />}
    </div>
  )
}
