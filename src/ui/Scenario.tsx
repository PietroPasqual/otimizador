import { useEffect, useMemo, useRef } from 'react'
import { BUFFABLE_KEYS, PERCENT_KEYS, STAT_LABELS, type StatKey } from '../games/zzz/layout'
import type { ManualBuff } from '../state/store'
import { NumberField } from './NumberField'
import { BENCH_ENEMY, benchmarkScenario, benchSetupFor } from '../app/benchmark'
import { teamRuleText } from '../games/zzz/teamRules'
import { WENGINE_BY_KEY } from '../games/zzz/data'
import { teamContext } from '../app/optimize'
import { useStore } from '../state/store'
import { AgentIcon, WengineIcon } from './Art'
import { fmtInt } from './format'
import { Teammate } from './TeamPanel'

const ENEMY_TEXT = `inimigo com vida infinita, DEF ${fmtInt(BENCH_ENEMY.def)}, sem resistência, atordoado (base ${BENCH_ENEMY.stunMultiplier}% mais o bônus do time)`

/** Linha do time de referência no cartão da nota, como no benchmark do Fribbels: colegas com M/R, sempre editáveis. */
export function TeamRow({ open, onGear }: { open: boolean; onGear: () => void }) {
  const state = useStore()
  const setup = benchSetupFor(state, state.agentKey)
  const bangboo = setup.bangboo
  const members = setup.team.filter((t) => t.agentKey && t.agentKey !== state.agentKey)
  return (
    <div className="team-row">
      <p className="team-row-title">Time de referência</p>
      <div className="team-members">
        {members.map((t) => {
          const we = t.wengineKey ? WENGINE_BY_KEY[t.wengineKey] : null
          return (
            <button className="tm" key={t.agentKey} onClick={onGear} aria-expanded={open} aria-label={`Editar ${t.agentKey}`} title="Clique para editar">
              <AgentIcon agentKey={t.agentKey!} size={46} />
              <span className="tm-tag">M{t.mindscape ?? 0}</span>
              {we ? <WengineIcon wengineKey={we.key} size={34} /> : <span className="art art-wengine art-fallback" style={{ width: 34, height: 34 }} aria-hidden />}
              <span className="tm-tag">R{t.refine ?? 1}</span>
            </button>
          )
        })}
        <button className="tm bangboo" onClick={onGear} aria-expanded={open} aria-label="Editar o Bangboo" title="Clique para editar">
          <span className="bb-icon" aria-hidden>
            🐾
          </span>
          <span className="tm-tag">{bangboo.name || 'Bangboo'}</span>
          <span className="tm-tag">{bangboo.buffs.filter((b) => b.value).length} bônus</span>
        </button>
      </div>
      <p className="hint">Regra do time: {teamRuleText(state.agentKey)}. Clique em um boneco ou no Bangboo para editar. Colegas com stats fixos (não vêm da sua conta) e {ENEMY_TEXT}.</p>
    </div>
  )
}

/** Editor do time de referência (abre ao clicar nos bonecos ou no Bangboo). */
export function ReferenceScenario({ onClose }: { onClose: () => void }) {
  const state = useStore()
  const { agentKey } = state
  const team = benchSetupFor(state, agentKey).team
  const reset = useStore((s) => s.resetBenchTeam)
  const ctx = useMemo(() => teamContext(benchmarkScenario(state, agentKey)), [state, agentKey])
  return (
    <section className="ref-scenario" aria-label="Editar o time de referência">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>Time de referência da nota</h3>
        <span className="row" style={{ gap: 6 }}>
          <button className="btn small ghost" onClick={() => reset(agentKey)}>
            Restaurar a regra do agente
          </button>
          <button className="btn small ghost" onClick={onClose}>
            Fechar
          </button>
        </span>
      </div>
      <p className="hint">
        A nota é medida contra o {ENEMY_TEXT}. Os colegas têm stats fixos, iguais para qualquer conta: por padrão a build de benchmark (100%) de cada um, ou
        stats digitados. O time segue a regra do agente ({teamRuleText(agentKey)}), é sempre editável e fica salvo no navegador por agente.
      </p>
      {team.map((t, i) => (
        <Teammate key={i} index={i} config={t} bench view={ctx.views.find((v) => v.agentKey === t.agentKey)} />
      ))}
      <BangbooEditor />
    </section>
  )
}

let bbCounter = 0

/** Bangboo do time: o Zenless Optimizer não tem dados deles, então os bônus são digitados e entram no cálculo como buffs do time. */
function BangbooEditor() {
  const agentKey = useStore((s) => s.agentKey)
  const bb = useStore((s) => benchSetupFor(s, s.agentKey).bangboo)
  const setAgent = useStore((s) => s.setBenchBangboo)
  const set = (patch: Partial<typeof bb>) => setAgent(agentKey, patch)
  const update = (id: string, patch: Partial<ManualBuff>) => set({ buffs: bb.buffs.map((b) => (b.id === id ? { ...b, ...patch } : b)) })
  return (
    <div className="teammate">
      <h4 style={{ margin: '0 0 6px' }}>Bangboo</h4>
      <p className="hint" style={{ marginTop: 0 }}>
        Sem dados de Bangboo na fonte do projeto: digite o nome e os bônus do efeito dele (ex.: ATK, Dano Crít., Dano %). Eles entram como buffs do time na nota.
      </p>
      <label className="field">
        <span>Nome</span>
        <input type="text" value={bb.name} placeholder="ex.: Butler" onChange={(e) => set({ name: e.target.value })} />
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
            <button className="btn ghost danger" onClick={() => set({ buffs: bb.buffs.filter((x) => x.id !== b.id) })}>
              Remover
            </button>
          </div>
        </div>
      ))}
      <button className="btn small" onClick={() => set({ buffs: [...bb.buffs, { id: `bb${Date.now()}${bbCounter++}`, label: '', stat: 'c_atk_', value: 0.1 }] })}>
        Adicionar bônus
      </button>
    </div>
  )
}

/** Janela do time de referência: abre no centro da tela ao clicar em um boneco ou no Bangboo (como o seletor do Fribbels). */
export function TeamDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    else if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} className="we-dialog" aria-label="Time de referência" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {open && (
        <div className="we-panel">
          <ReferenceScenario onClose={onClose} />
        </div>
      )}
    </dialog>
  )
}
