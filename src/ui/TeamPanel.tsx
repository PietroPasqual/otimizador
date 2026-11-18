import { useMemo } from 'react'
import { syncTeamFromBench } from '../app/benchmark'
import { teamContext } from '../app/optimize'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { kitFor, type TeammateStats } from '../games/zzz/kits'
import { BUFFABLE_KEYS, PERCENT_KEYS, STAT_LABELS, type StatKey } from '../games/zzz/layout'
import { accountProgress } from '../games/zzz/level'
import { DISC_SETS, SET_BY_KEY } from '../games/zzz/sets'
import { computeTeammate, duplicateTeamSets, equippedDiscs, kitControlValue, type TeammateConfig, type TeammateKitView } from '../games/zzz/team'
import { type ManualBuff, useStore } from '../state/store'
import { AgentPicker } from './AgentPicker'
import { equippedAgents } from '../app/evaluate'
import { WenginePicker } from './WenginePicker'
import { fmtInt, fmtPct, fmtStat } from './format'
import { TeammateKit } from './KitPanel'
import { NumberField } from './NumberField'

export const TEAM_SETS = DISC_SETS.filter((s) => s.four.some((e) => e.scope === 'team'))

export const MANUAL_FIELDS: { key: keyof TeammateStats; label: string; pct?: boolean }[] = [
  { key: 'atkInitial', label: 'ATK inicial' },
  { key: 'hpInitial', label: 'HP inicial' },
  { key: 'crit_', label: 'Taxa Crít.', pct: true },
  { key: 'pen_', label: 'PEN Ratio', pct: true },
  { key: 'anomMas', label: 'Maestria de Anomalia' },
  { key: 'impact', label: 'Impacto' },
  { key: 'enerRegenInitial', label: 'Recarga de Energia' },
]

function Teammate({ index, config, view }: { index: number; config: TeammateConfig; view?: TeammateKitView }) {
  const update = useStore((s) => s.updateTeammate)
  const mainKey = useStore((s) => s.agentKey)
  const discs = useStore((s) => s.discs)
  const withDiscs = useMemo(() => new Set(equippedAgents(discs)), [discs])
  const progressByAgent = useStore((s) => s.progressByAgent)
  const kitControls = useStore((s) => s.kitControls)
  const setKitControl = useStore((s) => s.setKitControl)
  const agent = config.agentKey ? AGENT_BY_KEY[config.agentKey] : undefined
  const prog = config.agentKey
    ? (progressByAgent[config.agentKey] ?? (config.mindscape !== undefined || config.refine !== undefined ? accountProgress(config.mindscape ?? 0, config.refine ?? 1) : undefined))
    : undefined
  const info = useMemo(() => computeTeammate(config, discs, prog), [config, discs, prog])
  const kit = kitFor(config.agentKey)

  return (
    <div className="teammate">
      <div className="grid-2">
        <AgentPicker
          label={`Teammate ${index + 1}`}
          value={config.agentKey}
          exclude={mainKey}
          allowEmpty
          onChange={(k) => update(index, { agentKey: k })}
          highlight={withDiscs}
        />
        <WenginePicker label="W-Engine" agent={agent} value={config.wengineKey} onChange={(k) => update(index, { wengineKey: k })} />
      </div>
      {agent && (
        <>
          <div className="row" style={{ marginTop: 10 }}>
            <div className="segmented" role="group" aria-label="Origem da build do teammate">
              <button aria-pressed={config.source === 'equipped'} onClick={() => update(index, { source: 'equipped' })}>
                Discos equipados
              </button>
              <button aria-pressed={config.source === 'manual'} onClick={() => update(index, { source: 'manual' })}>
                Stats digitados
              </button>
            </div>
          </div>
          {config.source === 'manual' ? (
            <>
              <div className="grid-3" style={{ marginTop: 10 }}>
                {MANUAL_FIELDS.map((f) => (
                  <NumberField
                    key={f.key}
                    label={f.label}
                    value={config.manual[f.key] ?? 0}
                    percent={f.pct}
                    onChange={(v) => {
                      const manual = { ...config.manual, [f.key]: v }
                      if (f.key === 'atkInitial') manual.atk = v
                      if (f.key === 'hpInitial') manual.hp = v
                      if (f.key === 'enerRegenInitial') manual.enerRegen = v
                      update(index, { manual })
                    }}
                  />
                ))}
              </div>
              <label className="field" style={{ marginTop: 8 }}>
                <span>Set 4p com buff de time</span>
                <select value={config.manualFourSet ?? ''} onChange={(e) => update(index, { manualFourSet: e.target.value || null })}>
                  <option value="">Nenhum</option>
                  {TEAM_SETS.map((s) => (
                    <option key={s.key} value={s.key}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </label>
            </>
          ) : (
            info && (
              <p className="hint">
                {info.discs.length ? `${info.discs.length} discos equipados no inventário` : 'Nenhum disco equipado nesse agente no inventário importado'}
                {info.missingSlots.length > 0 && info.discs.length > 0 ? ` (faltam slots ${info.missingSlots.join(', ')})` : ''}.
                {info.fourSets.length > 0 && ` 4p: ${info.fourSets.map((k) => SET_BY_KEY[k]?.name ?? k).join(', ')}.`} ATK inicial{' '}
                {fmtInt(info.stats.atkInitial)}, HP {fmtInt(info.stats.hpInitial)}, Taxa Crít. {fmtPct(info.stats.crit_)}. Esses discos ficam fora da busca.
              </p>
            )
          )}
          {view && (view.generated || view.lines.length > 0) ? (
            <TeammateKit view={view} />
          ) : kit.length > 0 ? (
            <div style={{ marginTop: 8 }}>
              {kit.map((b) => {
                const v = kitControlValue(b, kitControls)
                return (
                  <div className="control-row" key={b.id}>
                    {b.kind === 'toggle' ? (
                      <label className="check">
                        <input type="checkbox" checked={!!v} onChange={(e) => setKitControl(b.id, e.target.checked ? 1 : 0)} />
                        <span>{b.label}</span>
                      </label>
                    ) : (
                      <>
                        <span>{b.label}</span>
                        <input
                          type="number"
                          min={0}
                          max={b.max}
                          value={v}
                          aria-label={b.label}
                          onChange={(e) => setKitControl(b.id, Math.max(0, Math.min(b.max, Number(e.target.value) || 0)))}
                        />
                      </>
                    )}
                  </div>
                )
              })}
            </div>
          ) : (
            <p className="hint">Sem kit para esse agente ainda. Adicione os buffs dele em “Buffs extras”.</p>
          )}
        </>
      )}
    </div>
  )
}

/** Quem do time usa o mesmo 4p de equipe: o agente em edição (discos equipados no site) e os colegas (a build que o painel usa). */
function useDuplicateTeamSets() {
  const state = useStore()
  return useMemo(() => {
    if (state.mode !== 'team') return []
    const main = AGENT_BY_KEY[state.agentKey]
    const members: Parameters<typeof duplicateTeamSets>[0] = []
    const count = (agentKey: string) => {
      const c = new Map<string, number>()
      for (const d of equippedDiscs(agentKey, state.discs)) c.set(d.setKey, (c.get(d.setKey) ?? 0) + 1)
      return [...c].filter(([, n]) => n >= 4).map(([k]) => k)
    }
    // o agente em edição: o 4p fixado nos filtros da busca ou, sem filtro, o que ele já usa
    if (main) members.push({ name: main.name, agent: main, fourSets: state.filters.setFour ? [state.filters.setFour] : count(main.key) })
    for (const t of state.teammates) {
      if (!t.agentKey || t.agentKey === state.agentKey) continue
      const info = computeTeammate(t, state.discs, state.progressByAgent[t.agentKey])
      if (info) members.push({ name: info.agent.name, agent: info.agent, fourSets: info.fourSets })
    }
    return duplicateTeamSets(members)
  }, [state.mode, state.agentKey, state.filters.setFour, state.teammates, state.discs, state.progressByAgent])
}

export function TeamPanel() {
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const teammates = useStore((s) => s.teammates)
  const state = useStore()
  const ctx = useMemo(() => teamContext(state), [state])
  const lines = ctx.lines.filter((l) => l.source !== 'Manual')
  const dups = useDuplicateTeamSets()

  return (
    <section className="section" aria-labelledby="team-title">
      <h2 id="team-title">Time</h2>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="segmented" role="group" aria-label="Modo">
          <button aria-pressed={mode === 'solo'} onClick={() => setMode('solo')}>
            Solo
          </button>
          <button aria-pressed={mode === 'team'} onClick={() => setMode('team')}>
            Com time
          </button>
        </div>
        <button type="button" className="btn ghost small" onClick={() => syncTeamFromBench()} title="Carrega os colegas configurados para este agente em Avaliar builds">
          Usar time da Avaliação
        </button>
      </div>
      {mode === 'solo' ? (
        <p className="hint">
          Só o agente e os buffs extras que você adicionar. Use “Com time” ou “Usar time da Avaliação” para incluir os buffs dos colegas.
        </p>
      ) : (
        <>
          {teammates.map((t, i) => (
            <Teammate key={i} index={i} config={t} view={ctx.views.find((v) => v.agentKey === t.agentKey)} />
          ))}
          {dups.map((d) => (
            <p key={d.setKey} className="warn" role="alert">
              {d.members.slice(0, -1).join(', ')} e {d.members[d.members.length - 1]} usam o 4p {d.setName}, que dá bônus à equipe: o efeito não acumula, então o 4p de um deles não rende. Troque o set de um
              deles (ou use outro 4p).
            </p>
          ))}
          {lines.length > 0 && (
            <>
              <h3 className="sr-only">Buffs recebidos do time</h3>
              <ul className="buff-list" aria-label="Buffs recebidos do time">
                {lines.map((l, i) => (
                  <li key={l.key ?? `${l.source}:${l.label}:${i}`}>
                    <span>
                      {l.source}: {l.label}
                    </span>
                    <span className="val">{l.stat && !l.row ? `${STAT_LABELS[l.stat]} +${fmtStat(l.stat, l.value)}` : `+${fmtPct(l.value)}`}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
      <ManualBuffs />
    </section>
  )
}

let buffCounter = 0

function ManualBuffs() {
  const buffs = useStore((s) => s.manualBuffs)
  const setBuffs = useStore((s) => s.setManualBuffs)
  const update = (id: string, patch: Partial<ManualBuff>) => setBuffs(buffs.map((b) => (b.id === id ? { ...b, ...patch } : b)))

  return (
    <details className="disclosure" style={{ marginTop: 12 }} open={buffs.length > 0}>
      <summary>Buffs extras ({buffs.length})</summary>
      <p className="hint">Passivas do agente, do W-Engine, mindscapes ou teammates sem kit pronto.</p>
      {buffs.map((b) => (
        <div className="combo-row" key={b.id}>
          <label className="field wide">
            <span>Origem</span>
            <input type="text" value={b.label} placeholder="ex.: passiva do W-Engine" onChange={(e) => update(b.id, { label: e.target.value })} />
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
            <button className="btn ghost danger" onClick={() => setBuffs(buffs.filter((x) => x.id !== b.id))}>
              Remover
            </button>
          </div>
        </div>
      ))}
      <button className="btn small" onClick={() => setBuffs([...buffs, { id: `b${Date.now()}${buffCounter++}`, label: '', stat: 'c_atk_', value: 0.1 }])}>
        Adicionar buff
      </button>
    </details>
  )
}
