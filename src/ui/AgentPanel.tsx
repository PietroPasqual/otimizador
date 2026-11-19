import { useMemo } from 'react'
import { agentAccent, agentPortrait, signatureWengine } from '../games/zzz/assets'
import { AGENT_BY_KEY, AGENTS, ATTRIBUTE_LABELS, SPECIALTY_LABELS, WENGINE_BY_KEY, WENGINES } from '../games/zzz/data'
import { accountProgress } from '../games/zzz/level'
import { resolveKit } from '../games/zzz/kit'
import { agentBase } from '../games/zzz/problem'
import { IDX } from '../games/zzz/layout'
import { SPECIALTIES, type AgentData } from '../games/zzz/types'
import { useStore } from '../state/store'
import { AgentIcon, AgentTags, WengineIcon } from './Art'
import { KitPanel } from './KitPanel'
import { WenginePicker } from './WenginePicker'
import { AgentPicker } from './AgentPicker'
import { equippedAgents } from '../app/evaluate'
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

const RARITY_LABEL: Record<string, string> = { S: 'S-rank', A: 'A-rank', B: 'B-rank' }

/** W-Engines da especialidade do agente, por raridade, com o de assinatura no topo. */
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
  const signature = agent ? signatureWengine(agent.key) : null
  const own = WENGINES.filter((w) => !agent || w.type === agent.specialty)
  const current = value ? WENGINE_BY_KEY[value] : null
  const offSpec = current && agent && current.type !== agent.specialty ? current : null
  const groups = (['S', 'A', 'B'] as const)
    .map((r) => ({
      rarity: r,
      items: own
        .filter((w) => w.rarity === r)
        .sort((a, b) => (a.key === signature ? -1 : b.key === signature ? 1 : a.name.localeCompare(b.name))),
    }))
    .filter((g) => g.items.length)
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value ?? ''} onChange={(e) => onChange(e.target.value || null)}>
        <option value="">Sem W-Engine</option>
        {offSpec && (
          <optgroup label="Equipado (outra especialidade, passiva não ativa)">
            <option value={offSpec.key}>
              {offSpec.name} ({offSpec.rarity})
            </option>
          </optgroup>
        )}
        {groups.map((g) => (
          <optgroup key={g.rarity} label={`${RARITY_LABEL[g.rarity]}${agent ? ` · ${SPECIALTY_LABELS[agent.specialty]}` : ''}`}>
            {g.items.map((w) => (
              <option key={w.key} value={w.key}>
                {w.name}
                {w.key === signature ? ' (assinatura)' : ''}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
    </label>
  )
}

/** Mindscape do agente e refino do W-Engine: o que muda de conta para conta (o resto é tratado como no máximo). */
export function ProgressPicker({ agentKey, compact }: { agentKey: string; compact?: boolean }) {
  const progress = useStore((s) => s.progressByAgent[agentKey])
  const setProgress = useStore((s) => s.setProgress)
  const m = progress?.mindscape ?? 0
  const r = progress?.wenginePhase ?? 1
  const update = (mindscape: number, phase: number) => setProgress(agentKey, mindscape === 0 && phase === 1 ? null : accountProgress(mindscape, phase))
  return (
    <div className={`progress-pick${compact ? ' compact' : ''}`}>
      <label className="field">
        <span>Mindscape</span>
        <select value={m} onChange={(e) => update(Number(e.target.value), r)}>
          {[0, 1, 2, 3, 4, 5, 6].map((x) => (
            <option key={x} value={x}>
              M{x}
            </option>
          ))}
        </select>
      </label>
      <label className="field">
        <span>Refino</span>
        <select value={r} onChange={(e) => update(m, Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map((x) => (
            <option key={x} value={x}>
              R{x}
            </option>
          ))}
        </select>
      </label>
    </div>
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
  const kitDisabled = useStore((s) => s.kitDisabled)
  const kit = useMemo(() => resolveKit(agentKey, wengineKey, progress, kitDisabled), [agentKey, wengineKey, progress, kitDisabled])
  const agent = AGENT_BY_KEY[agentKey]
  const discs = useStore((s) => s.discs)
  const withDiscs = useMemo(() => new Set(equippedAgents(discs)), [discs])
  const wengine = wengineKey ? WENGINE_BY_KEY[wengineKey] : null
  const portrait = agentPortrait(agentKey)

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
            <AgentTags agent={agent} size={16} />
          </small>
        )}
      </h2>
      {agent && (
        <div className="agent-banner" style={{ ['--el' as string]: ATTRIBUTE_COLOR[agent.attribute], ['--accent' as string]: agentAccent(agent.key) }} aria-hidden>
          {portrait && <img src={portrait} alt="" decoding="async" />}
          <b>{agent.name}</b>
          <span>{[progress ? `M${progress.mindscape ?? 0}` : 'M0', wengine?.name].filter(Boolean).join(' · ')}</span>
        </div>
      )}
      <div className="pick-row">
        <AgentIcon agentKey={agentKey} size={44} decorative />
        <AgentPicker label="Quem otimizar" value={agentKey} onChange={(k) => k && setAgent(k)} highlight={withDiscs} />
      </div>
      <div className="pick-row" style={{ marginTop: 8 }}>
        {wengineKey ? <WengineIcon wengineKey={wengineKey} size={44} /> : <span className="art art-fallback" style={{ width: 44, height: 44 }} aria-hidden />}
        <WenginePicker label="W-Engine" agent={agent} value={wengineKey} onChange={setWengine} />
      </div>
      <ProgressPicker agentKey={agentKey} />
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
        Nível 60, núcleo F, habilidades no 12 e W-Engine 60/60; mindscape e refino como escolhidos acima (vêm do UID quando importado).
        {wengine ? ` Secundário do W-Engine: ${(SECOND_LABELS[wengine.secondStat] ?? wengine.secondStat).replace(/\.$/, '')}.` : ''} O que falta do kit entra como buff manual.{' '}
        <a className="guide-link-inline" href={`#/zzz/agentes/${agentKey.toLowerCase()}`}>
          Ver guia de {agent?.name ?? agentKey} →
        </a>
      </p>
      <KitPanel agentKey={agentKey} wengineKey={wengineKey} kit={kit} compact />
    </section>
  )
}
