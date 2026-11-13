import { useMemo } from 'react'
import { benchStatsFor, teammateProgress } from '../app/benchmark'
import { teamContext } from '../app/optimize'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { kitFor, type TeammateStats } from '../games/zzz/kits'
import { BUFFABLE_KEYS, PERCENT_KEYS, STAT_LABELS, type StatKey } from '../games/zzz/layout'
import { DISC_SETS, SET_BY_KEY } from '../games/zzz/sets'
import { computeTeammate, kitControlValue, type TeammateConfig, type TeammateKitView } from '../games/zzz/team'
import { type ManualBuff, useStore } from '../state/store'
import { AgentPicker } from './AgentPicker'
import { equippedAgents } from '../app/evaluate'
import { WenginePicker } from './WenginePicker'
import { fmtInt, fmtPct, fmtStat } from './format'
import { TeammateKit } from './KitPanel'
import { NumberField } from './NumberField'

const TEAM_SETS = DISC_SETS.filter((s) => s.four.some((e) => e.scope === 'team'))

const MANUAL_FIELDS: { key: keyof TeammateStats; label: string; pct?: boolean }[] = [
  { key: 'atkInitial', label: 'ATK inicial' },
  { key: 'hpInitial', label: 'HP inicial' },
  { key: 'crit_', label: 'Taxa Crít.', pct: true },
  { key: 'pen_', label: 'PEN Ratio', pct: true },
  { key: 'anomMas', label: 'Maestria de Anomalia' },
  { key: 'impact', label: 'Impacto' },
]

/** `bench`: colega do cenário de referência da avaliação de builds (stats fixos, nunca os discos da conta). */
export function Teammate({ index, config, view, bench }: { index: number; config: TeammateConfig; view?: TeammateKitView; bench?: boolean }) {
  const updateBench = useStore((s) => s.updateBenchTeammate)
  const updateOpt = useStore((s) => s.updateTeammate)
  const mainAgent = useStore((s) => s.agentKey)
  const update = (i: number, patch: Partial<TeammateConfig>) => (bench ? updateBench(mainAgent, i, patch) : updateOpt(i, patch))
  const state = useStore()
  const mainKey = useStore((s) => s.agentKey)
  const discs = useStore((s) => s.discs)
  const withDiscs = useMemo(() => new Set(equippedAgents(discs)), [discs])
  const progressByAgent = useStore((s) => s.progressByAgent)
  const kitControls = useStore((s) => s.kitControls)
  const setKitControl = useStore((s) => s.setKitControl)
  const agent = config.agentKey ? AGENT_BY_KEY[config.agentKey] : undefined
  const info = useMemo(() => computeTeammate(config, discs, config.agentKey ? progressByAgent[config.agentKey] : undefined), [config, discs, progressByAgent])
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
          {bench && (
            <div className="grid-2" style={{ marginTop: 10 }}>
              <label className="field">
                <span>Mindscape</span>
                <select value={config.mindscape ?? 0} onChange={(e) => update(index, { mindscape: Number(e.target.value) })}>
                  {[0, 1, 2, 3, 4, 5, 6].map((m) => (
                    <option key={m} value={m}>
                      M{m}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                <span>Refino do W-Engine</span>
                <select value={config.refine ?? 1} onChange={(e) => update(index, { refine: Number(e.target.value) })}>
                  {[1, 2, 3, 4, 5].map((r) => (
                    <option key={r} value={r}>
                      R{r}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
          <div className="row" style={{ marginTop: 10 }}>
            <div className="segmented" role="group" aria-label="Origem da build do teammate">
              {bench ? (
                <button aria-pressed={config.source === 'benchmark'} onClick={() => update(index, { source: 'benchmark' })}>
                  Build de benchmark
                </button>
              ) : (
                <button aria-pressed={config.source === 'equipped'} onClick={() => update(index, { source: 'equipped' })}>
                  Discos equipados
                </button>
              )}
              <button
                aria-pressed={config.source === 'manual'}
                onClick={() =>
                  update(index, bench && config.agentKey ? { source: 'manual', manual: benchStatsFor(state, config.agentKey, config.wengineKey, teammateProgress(config)).stats } : { source: 'manual' })
                }
              >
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
                    value={config.manual[f.key]}
                    percent={f.pct}
                    onChange={(v) => {
                      const manual = { ...config.manual, [f.key]: v }
                      if (f.key === 'atkInitial') manual.atk = v
                      if (f.key === 'hpInitial') manual.hp = v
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
          ) : config.source === 'benchmark' ? (
            (() => {
              const b = benchStatsFor(state, agent.key, config.wengineKey, teammateProgress(config))
              return (
                <p className="hint">
                  Build de benchmark (100%) de {agent.name}, igual para qualquer conta: ATK inicial {fmtInt(b.stats.atkInitial)}, HP {fmtInt(b.stats.hpInitial)}, Taxa
                  Crít. {fmtPct(b.stats.crit_)}, Dano Crít. {fmtPct(b.stats.crit_dmg_)}, Impacto {fmtInt(b.stats.impact)}.
                  {b.fourSet && ` Set 4p de time: ${SET_BY_KEY[b.fourSet]?.name ?? b.fourSet}.`} 
                </p>
              )
            })()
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

export function TeamPanel() {
  const mode = useStore((s) => s.mode)
  const setMode = useStore((s) => s.setMode)
  const teammates = useStore((s) => s.teammates)
  const state = useStore()
  const ctx = useMemo(() => teamContext(state), [state])
  const lines = ctx.lines.filter((l) => l.source !== 'Manual')

  return (
    <section className="section" aria-labelledby="team-title">
      <h2 id="team-title">Time</h2>
      <div className="segmented" role="group" aria-label="Modo">
        <button aria-pressed={mode === 'solo'} onClick={() => setMode('solo')}>
          Solo
        </button>
        <button aria-pressed={mode === 'team'} onClick={() => setMode('team')}>
          Com time
        </button>
      </div>
      {mode === 'solo' ? (
        <p className="hint">
          Só o agente e os buffs extras que você adicionar. Use “Com time” para incluir os buffs dos teammates com a build que eles já têm.
        </p>
      ) : (
        <>
          {teammates.map((t, i) => (
            <Teammate key={i} index={i} config={t} view={ctx.views.find((v) => v.agentKey === t.agentKey)} />
          ))}
          {lines.length > 0 && (
            <>
              <h3 className="sr-only">Buffs recebidos do time</h3>
              <ul className="buff-list" aria-label="Buffs recebidos do time">
                {lines.map((l, i) => (
                  <li key={i}>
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
