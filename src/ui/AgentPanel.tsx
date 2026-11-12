import { useMemo } from 'react'
import { AGENT_BY_KEY, AGENTS, ATTRIBUTE_LABELS, SPECIALTY_LABELS, WENGINE_BY_KEY, WENGINES } from '../games/zzz/data'
import { resolveKit } from '../games/zzz/kit'
import { agentBase } from '../games/zzz/problem'
import { IDX } from '../games/zzz/layout'
import { SPECIALTIES, type AgentData } from '../games/zzz/types'
import { useStore } from '../state/store'
import { AgentIcon, WengineIcon } from './Art'
import { KitPanel } from './KitPanel'
import { progressText } from './progress'
import { ATTRIBUTE_COLOR, fmtInt, fmtPct } from './format'

export function AgentSelect({
  value,
  onChange,
  exclude,
  label,
  allowEmpty,
}: {
  value: string | null
  onChange: (key: string | null) => void
  exclude?: string
  label: string
  allowEmpty?: boolean
}) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value || null)}>
        {allowEmpty && <option value="">Nenhum</option>}
        {SPECIALTIES.map((sp) => {
          const list = AGENTS.filter((a) => a.specialty === sp && a.key !== exclude)
          if (!list.length) return null
          return (
            <optgroup key={sp} label={SPECIALTY_LABELS[sp]}>
              {list.map((a) => (
                <option key={a.key} value={a.key}>
                  {a.name} ({ATTRIBUTE_LABELS[a.attribute]})
                </option>
              ))}
            </optgroup>
          )
        })}
      </select>
    </label>
  )
}

export function WengineSelect({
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
  const own = WENGINES.filter((w) => agent && w.type === agent.specialty)
  const others = WENGINES.filter((w) => !agent || w.type !== agent.specialty)
  const describe = (key: string) => {
    const w = WENGINE_BY_KEY[key]
    return `${w.name} (${w.rarity})`
  }
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value || null)}>
        <option value="">Sem W-Engine</option>
        {own.length > 0 && (
          <optgroup label={`${agent ? SPECIALTY_LABELS[agent.specialty] : ''}`}>
            {own.map((w) => (
              <option key={w.key} value={w.key}>
                {describe(w.key)}
              </option>
            ))}
          </optgroup>
        )}
        <optgroup label="Outras especialidades">
          {others.map((w) => (
            <option key={w.key} value={w.key}>
              {describe(w.key)}
            </option>
          ))}
        </optgroup>
      </select>
    </label>
  )
}

const SECOND_LABELS: Record<string, string> = {
  atk_: 'ATK%',
  hp_: 'HP%',
  def_: 'DEF%',
  crit_: 'Taxa Crít.',
  crit_dmg_: 'Dano Crít.',
  pen_: 'PEN Ratio',
  impact_: 'Impacto%',
  anomMas_: 'Maestria%',
  anomProf: 'Prof. Anomalia',
  enerRegen_: 'Regen. Energia%',
}

export function AgentPanel() {
  const agentKey = useStore((s) => s.agentKey)
  const wengineKey = useStore((s) => s.wengineKey)
  const setAgent = useStore((s) => s.setAgent)
  const setWengine = useStore((s) => s.setWengine)
  const progress = useStore((s) => s.progressByAgent[s.agentKey])
  const setProgress = useStore((s) => s.setProgress)
  const kitDisabled = useStore((s) => s.kitDisabled)
  const kit = useMemo(() => resolveKit(agentKey, wengineKey, progress, kitDisabled), [agentKey, wengineKey, progress, kitDisabled])
  const agent = AGENT_BY_KEY[agentKey]
  const wengine = wengineKey ? WENGINE_BY_KEY[wengineKey] : null

  const summary = useMemo(() => {
    if (!agent) return null
    const { base, constants } = agentBase(agent, wengine ?? null, progress)
    return { base, cr: constants[IDX.crit_], cd: constants[IDX.crit_dmg_] }
  }, [agent, wengine, progress])

  return (
    <section className="section" aria-labelledby="agent-title">
      <h2 id="agent-title">
        Agente
        {agent && (
          <small>
            <span className="attr-dot" style={{ background: ATTRIBUTE_COLOR[agent.attribute] }} />
            {ATTRIBUTE_LABELS[agent.attribute]}, {SPECIALTY_LABELS[agent.specialty]}
          </small>
        )}
      </h2>
      <div className="pick-row">
        <AgentIcon agentKey={agentKey} size={44} decorative />
        <AgentSelect label="Quem otimizar" value={agentKey} onChange={(k) => k && setAgent(k)} />
      </div>
      <div className="pick-row" style={{ marginTop: 8 }}>
        {wengineKey ? <WengineIcon wengineKey={wengineKey} size={44} /> : <span className="art art-fallback" style={{ width: 44, height: 44 }} aria-hidden />}
        <WengineSelect label="W-Engine" agent={agent} value={wengineKey} onChange={setWengine} />
      </div>
      {summary && (
        <dl className="statline" aria-label="Stats base no nível 60 com núcleo F">
          <div>
            <dt>ATK base</dt>
            <dd>{fmtInt(summary.base.atk)}</dd>
          </div>
          <div>
            <dt>HP base</dt>
            <dd>{fmtInt(summary.base.hp)}</dd>
          </div>
          <div>
            <dt>DEF base</dt>
            <dd>{fmtInt(summary.base.def)}</dd>
          </div>
          <div>
            <dt>Taxa Crít.</dt>
            <dd>{fmtPct(summary.cr)}</dd>
          </div>
          <div>
            <dt>Dano Crít.</dt>
            <dd>{fmtPct(summary.cd)}</dd>
          </div>
          <div>
            <dt>Prof. Anom.</dt>
            <dd>{fmtInt(summary.base.anomProf)}</dd>
          </div>
        </dl>
      )}
      <p className="hint">
        {progress
          ? `${progressText(progress).agent}, W-Engine ${progressText(progress).wengine}, do perfil importado pelo UID.`
          : 'Nível 60, núcleo F e W-Engine 60/60.'}
        {wengine ? ` Secundário do W-Engine: ${SECOND_LABELS[wengine.secondStat] ?? wengine.secondStat}.` : ''} O que falta do kit entra como buff manual.{' '}
        {progress && (
          <button className="linkish" onClick={() => setProgress(agentKey, null)}>
            Calcular no nível 60
          </button>
        )}
      </p>
      <KitPanel agentKey={agentKey} wengineKey={wengineKey} kit={kit} compact />
    </section>
  )
}
