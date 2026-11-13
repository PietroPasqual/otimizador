import { useMemo } from 'react'
import { BENCH_ENEMY, benchmarkScenario, benchTeamFor } from '../app/benchmark'
import { WENGINE_BY_KEY } from '../games/zzz/data'
import { teamContext } from '../app/optimize'
import { useStore } from '../state/store'
import { AgentIcon, WengineIcon } from './Art'
import { fmtInt } from './format'
import { Teammate } from './TeamPanel'

const ENEMY_TEXT = `inimigo com vida infinita, DEF ${fmtInt(BENCH_ENEMY.def)}, sem resistência, atordoado (base ${BENCH_ENEMY.stunMultiplier}% mais o bônus do time)`

/** Linha do time de referência no cartão da nota, como no benchmark do Fribbels: colegas com M/R, Padrão ou Customizado. */
export function TeamRow({ open, onGear }: { open: boolean; onGear: () => void }) {
  const state = useStore()
  const setBenchMode = useStore((s) => s.setBenchMode)
  const members = benchTeamFor(state).filter((t) => t.agentKey && t.agentKey !== state.agentKey)
  return (
    <div className="team-row">
      <p className="team-row-title">Time de referência</p>
      <div className="team-members">
        {members.map((t) => {
          const we = t.wengineKey ? WENGINE_BY_KEY[t.wengineKey] : null
          return (
            <div className="tm" key={t.agentKey}>
              <AgentIcon agentKey={t.agentKey!} size={46} />
              <span className="tm-tag">M{t.mindscape ?? 0}</span>
              {we ? <WengineIcon wengineKey={we.key} size={34} /> : <span className="art art-wengine art-fallback" style={{ width: 34, height: 34 }} aria-hidden />}
              <span className="tm-tag">R{t.refine ?? 1}</span>
            </div>
          )
        })}
      </div>
      <div className="team-mode" role="group" aria-label="Time de referência">
        <button aria-pressed={state.benchMode === 'default'} onClick={() => setBenchMode('default')}>
          Padrão
        </button>
        <button className="gear" aria-label="Editar o time de referência" aria-pressed={open} onClick={onGear} title="Editar o time">
          ⚙
        </button>
        <button aria-pressed={state.benchMode === 'custom'} onClick={() => setBenchMode('custom')}>
          Customizado
        </button>
      </div>
      <p className="hint">Stats fixos dos colegas (não vêm da sua conta) e {ENEMY_TEXT}.</p>
    </div>
  )
}

/** Editor do time de referência (abre pela engrenagem). */
export function ReferenceScenario({ onClose }: { onClose: () => void }) {
  const state = useStore()
  const { agentKey } = state
  const team = benchTeamFor(state)
  const ctx = useMemo(() => teamContext(benchmarkScenario(state, agentKey)), [state, agentKey])
  return (
    <section className="section ref-scenario" aria-label="Editar o time de referência">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <h3 style={{ margin: 0 }}>Time de referência da nota</h3>
        <button className="btn small ghost" onClick={onClose}>
          Fechar
        </button>
      </div>
      <p className="hint">
        A nota é medida contra o {ENEMY_TEXT}. Os colegas têm stats fixos, iguais para qualquer conta: por padrão a build de benchmark (100%) de cada um, ou
        stats digitados. Editar qualquer colega passa o time para Customizado; “Padrão” volta ao time pronto.
      </p>
      {team.map((t, i) => (
        <Teammate key={i} index={i} config={t} bench view={ctx.views.find((v) => v.agentKey === t.agentKey)} />
      ))}
    </section>
  )
}
