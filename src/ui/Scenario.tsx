import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { BENCH_ENEMY, benchmarkScenario, benchSetupFor, benchStatsFor, teammateProgress } from '../app/benchmark'
import { teamContext } from '../app/optimize'
import { AGENT_BY_KEY, defaultWengineFor, WENGINE_BY_KEY } from '../games/zzz/data'
import { guideTeams } from '../games/zzz/kit'
import { STAT_LABELS } from '../games/zzz/layout'
import type { BuffLine, TeammateConfig } from '../games/zzz/team'
import { teamRuleText } from '../games/zzz/teamRules'
import { useStore } from '../state/store'
import { AgentPicker } from './AgentPicker'
import { AgentIcon, WengineIcon } from './Art'
import { fmtInt, fmtPct, fmtStat } from './format'
import { TeammateKit } from './KitPanel'
import { WenginePicker } from './WenginePicker'

const ENEMY_TEXT = `Inimigo com vida infinita, DEF ${fmtInt(BENCH_ENEMY.def)}, sem resistência, atordoado (base ${BENCH_ENEMY.stunMultiplier}% mais o bônus do time)`

/** Janela modal no centro da tela (como a de edição de colega do Fribbels). */
function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])
  return (
    <dialog ref={ref} className="we-dialog team-dialog" aria-label={title} onClose={(e) => e.target === e.currentTarget && onClose()} onClick={(e) => e.target === ref.current && onClose()}>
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
      <button type="button" className="btn primary" onClick={onSave}>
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

/** Colega como entra no cenário: sempre com a build de benchmark (100%), sets automáticos do guia. */
const asBenchmark = (t: TeammateConfig): TeammateConfig => ({ ...t, source: 'benchmark', fourSet: null, twoSet: null })

function buffValue(l: BuffLine): string {
  if (l.extraRow) return `golpe extra de ${l.extraRow.multiplier}%`
  if (l.row) return `+${fmtPct(l.row.value)} em golpes específicos`
  if (l.stat) return `+${fmtStat(l.stat, l.value)} ${STAT_LABELS[l.stat]}`
  return ''
}

/**
 * Edição de um colega do time de referência. Só o que muda o buff no agente avaliado: o agente com o mindscape e o
 * W-Engine com o refino. A build do colega é sempre a de benchmark (100%), igual para qualquer conta.
 */
function TeammateDialog({ index, onClose }: { index: number; onClose: () => void }) {
  const state = useStore()
  const update = useStore((s) => s.updateBenchTeammate)
  const mainKey = state.agentKey
  const main = AGENT_BY_KEY[mainKey]
  const setup = benchSetupFor(state, mainKey)
  const [d, setD] = useState<TeammateConfig>(() => asBenchmark(setup.team[index]))
  const agent = d.agentKey ? AGENT_BY_KEY[d.agentKey] : undefined
  const we = d.wengineKey ? WENGINE_BY_KEY[d.wengineKey] : undefined

  // prévia com o rascunho: o que este colega daria ao agente avaliado no cenário de referência
  const preview = useMemo(() => {
    if (!agent) return null
    const draft = { ...state, benchByAgent: { ...state.benchByAgent, [mainKey]: { ...setup, team: setup.team.map((t, j) => (j === index ? d : t)) } } }
    const ctx = teamContext(benchmarkScenario(draft, mainKey))
    return {
      lines: ctx.lines.filter((l) => l.source === agent.name),
      view: ctx.views.find((v) => v.agentKey === agent.key),
      bench: benchStatsFor(state, agent.key, d.wengineKey, teammateProgress(d)),
    }
  }, [state, setup, mainKey, index, d, agent])

  const pickAgent = (key: string | null) => {
    const a = key ? AGENT_BY_KEY[key] : null
    setD(asBenchmark({ ...d, agentKey: key, wengineKey: a ? defaultWengineFor(a) : null, mindscape: 0, refine: 1 }))
  }
  const save = () => {
    update(mainKey, index, d)
    onClose()
  }

  return (
    <Modal title="Editar colega do time" onClose={onClose}>
      <div className="tmd-grid">
        <section className="tmd-card">
          <span className="tmd-kicker">Agente</span>
          <AgentPicker label="Agente" value={d.agentKey} exclude={mainKey} onChange={pickAgent} />
          <span className="tmd-label">Mindscape</span>
          <Steps label="Mindscape" items={MINDSCAPES} value={d.mindscape ?? 0} onChange={(v) => setD({ ...d, mindscape: v })} />
        </section>
        <section className="tmd-card">
          <span className="tmd-kicker">W-Engine</span>
          {agent ? (
            <>
              <WenginePicker label="W-Engine" agent={agent} value={d.wengineKey} onChange={(k) => setD({ ...d, wengineKey: k })} />
              <span className="tmd-label">Refino</span>
              <Steps label="Refino do W-Engine" items={REFINES} value={d.refine ?? 1} onChange={(v) => setD({ ...d, refine: v })} />
            </>
          ) : (
            <p className="hint">Escolha um agente primeiro.</p>
          )}
        </section>
      </div>
      {agent && preview && (
        <section className="tmd-buffs">
          <div className="tmd-buffs-head">
            <h3>
              Buffs em {main?.name ?? mainKey}
            </h3>
            <span className="tmd-pill">Build 100%</span>
          </div>
          {preview.lines.length ? (
            <ul className="tmd-list">
              {preview.lines.map((l, i) => (
                <li key={l.key ?? `${l.label}${i}`}>
                  <span>{l.label}</span>
                  <b>{buffValue(l)}</b>
                </li>
              ))}
            </ul>
          ) : (
            <p className="hint">Nenhum buff de time que mude o dano por golpe de {main?.name ?? mainKey} com esta combinação.</p>
          )}
          <p className="hint">
            {agent.name} M{d.mindscape ?? 0}
            {we ? ` com ${we.name} R${d.refine ?? 1}` : ''}, nível 60 e build de benchmark (100%, sets e mains do guia): ATK {fmtInt(preview.bench.stats.atkInitial)}, HP{' '}
            {fmtInt(preview.bench.stats.hpInitial)}, Taxa Crít. {fmtPct(preview.bench.stats.crit_)}, Dano Crít. {fmtPct(preview.bench.stats.crit_dmg_)}, Impacto{' '}
            {fmtInt(preview.bench.stats.impact)}. Só o W-Engine, o refino e o mindscape mudam o que ele dá ao time.
          </p>
          {preview.view && (preview.view.conds.length > 0 || preview.view.lines.length > 0) && (
            <details className="disclosure">
              <summary>Efeitos e condições do kit</summary>
              <TeammateKit view={preview.view} />
            </details>
          )}
        </section>
      )}
      <Footer onCancel={onClose} onSave={save} />
    </Modal>
  )
}

/** Linha do time de referência no cartão da nota, como no benchmark do Fribbels: clicar em um colega abre a janela dele. */
export function TeamRow() {
  const state = useStore()
  const reset = useStore((s) => s.resetBenchTeam)
  const clearPresets = useStore((s) => s.clearTeammatePresets)
  const updateBench = useStore((s) => s.updateBenchTeammate)
  const hasPresets = useStore((s) => Object.keys(s.teammatePresets).length > 0)
  const [editing, setEditing] = useState<number | null>(null)
  const setup = benchSetupFor(state, state.agentKey)
  const members = setup.team.map((t, i) => ({ t, i })).filter(({ t }) => t.agentKey && t.agentKey !== state.agentKey)
  const zlTeams = guideTeams(state.agentKey)
  // coloca os colegas do time do Zenlesslab nas vagas de colega do time de referência (a edição fica salva por agente, como as outras)
  const applyZl = (mates: string[]) => members.forEach(({ i }, n) => mates[n] && updateBench(state.agentKey, i, { agentKey: mates[n] }))
  return (
    <div className="team-row">
      <p className="team-row-title">Time de referência</p>
      <div className="team-members">
        {members.map(({ t, i }) => {
          const we = t.wengineKey ? WENGINE_BY_KEY[t.wengineKey] : null
          return (
            <button className="tm" key={i} onClick={() => setEditing(i)} aria-label={`Editar ${AGENT_BY_KEY[t.agentKey!]?.name ?? t.agentKey}`} title="Clique para editar">
              <span className="tm-art">
                <AgentIcon agentKey={t.agentKey!} size={46} />
                <span className="tm-tag tm-m">M{t.mindscape ?? 0}</span>
              </span>
              <span className="tm-art tm-we">
                {we ? <WengineIcon wengineKey={we.key} size={34} /> : <span className="art art-wengine art-fallback" style={{ width: 34, height: 34 }} aria-hidden />}
                <span className="tm-tag tm-r">R{t.refine ?? 1}</span>
              </span>
              <span className="tm-name">{AGENT_BY_KEY[t.agentKey!]?.name ?? t.agentKey}</span>
            </button>
          )
        })}
      </div>
      {zlTeams.length > 0 && (
        <div className="guia-teams">
          <span className="guia-label">Times do guia 3.3</span>
          {zlTeams.map((z) => (
            <button type="button" className="team-chip" key={`${z.label}-${z.mates.join('+')}`} onClick={() => applyZl(z.mates)} title={`Usar ${z.mates.map((k) => AGENT_BY_KEY[k]?.name ?? k).join(' + ')} no time de referência`}>
              <span className="team-chip-icons" aria-hidden>
                {z.mates.map((k) => (
                  <AgentIcon key={k} agentKey={k} size={20} decorative />
                ))}
              </span>
              {z.mates.map((k) => AGENT_BY_KEY[k]?.name ?? k).join(' + ')}
            </button>
          ))}
        </div>
      )}
      <p className="hint">
        Regra: {teamRuleText(state.agentKey)}. Clique num colega para trocar agente, M, W-Engine e R (build sempre 100%).{' '}
        <span title={ENEMY_TEXT}>Inimigo: DEF {fmtInt(BENCH_ENEMY.def)}, atordoado.</span>{' '}
        <button className="linkish" onClick={() => reset(state.agentKey)}>
          Restaurar a regra
        </button>
        {hasPresets && (
          <>
            {' '}
            Os ajustes de cada colega (W-Engine, M, R e sets) ficam salvos neste navegador e valem em todos os times.{' '}
            <button className="linkish" onClick={clearPresets}>
              Esquecer ajustes dos colegas
            </button>
          </>
        )}
      </p>
      {editing !== null && <TeammateDialog key={editing} index={editing} onClose={() => setEditing(null)} />}
    </div>
  )
}
