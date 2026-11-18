import { useState } from 'react'
import { AGENT_BY_KEY, ANOMALY_MULTIPLIER, ANOMALY_NAMES, ATTRIBUTE_LABELS } from '../games/zzz/data'
import { defaultRows, rowId } from '../games/zzz/defaults'
import { ATTRIBUTES, type ComboRow, DAMAGE_TYPES, type DamageType, type HitKind } from '../games/zzz/types'
import { useRows, useStore } from '../state/store'
import { skillIcon } from '../games/zzz/assets'
import { ElementIcon } from './Art'
import { NumberField } from './NumberField'

const KIND_LABELS: Record<HitKind, string> = {
  standard: 'Dano direto',
  sheer: 'Dano Sheer',
  anomaly: 'Anomalia',
  disorder: 'Desordem',
}

export const DAMAGE_TYPE_LABELS: Record<DamageType, string> = {
  basic: 'Ataque básico',
  dash: 'Investida',
  dodgeCounter: 'Contra-esquiva',
  special: 'Especial',
  exSpecial: 'Especial EX',
  chain: 'Ataque em cadeia',
  ult: 'Ultimate',
  assist: 'Assistência',
  aftershock: 'Aftershock',
  other: 'Outro',
}

export function ComboPanel() {
  const rows = useRows()
  const setRows = useStore((s) => s.setRows)
  const agent = AGENT_BY_KEY[useStore((s) => s.agentKey)]
  const update = (id: string, patch: Partial<ComboRow>) => setRows(rows.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  // atributo, categoria e escala quase nunca mudam: ficam recolhidos, com um resumo, até a pessoa pedir
  const [open, setOpen] = useState<Set<string>>(() => new Set())
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (!next.delete(id)) next.add(id)
      return next
    })

  const addRow = (kind: HitKind) => {
    const anomaly = kind === 'anomaly' && agent ? ANOMALY_MULTIPLIER[agent.attribute] ?? 500 : null
    setRows([
      ...rows,
      {
        id: rowId(),
        label: kind === 'anomaly' && agent ? ANOMALY_NAMES[agent.attribute] ?? 'Anomalia' : KIND_LABELS[kind],
        kind,
        damageType: kind === 'standard' || kind === 'sheer' ? 'basic' : 'other',
        attribute: 'agent',
        scaling: 'atk',
        multiplier: anomaly ?? (kind === 'disorder' ? 450 : 100),
        count: 1,
      },
    ])
  }

  return (
    <section className="section" aria-labelledby="combo-title">
      <h2 id="combo-title">
        Alvo da otimização <small>soma do combo</small>
      </h2>
      <p className="hint" style={{ marginTop: 0 }}>
        Cada linha é um golpe: multiplicador da habilidade × quantas vezes acontece. O ranking só muda com a proporção entre os golpes e com o tipo de cada um.
      </p>
      {rows.map((r, i) => {
        const attr = r.attribute === 'agent' ? agent?.attribute : r.attribute
        const elemental = r.kind === 'anomaly' || r.kind === 'disorder'
        const direct = r.kind === 'standard' || r.kind === 'sheer'
        const isOpen = open.has(r.id)
        const summary = [
          direct ? DAMAGE_TYPE_LABELS[r.damageType] : null,
          r.attribute === 'agent' ? 'atributo do agente' : ATTRIBUTE_LABELS[r.attribute],
          r.kind === 'standard' ? `escala com ${r.scaling.toUpperCase()}` : null,
        ]
          .filter(Boolean)
          .join(' · ')
        return (
          <div className="combo-row" key={r.id}>
            <div className="combo-head">
              <span className="combo-ico" title={elemental ? KIND_LABELS[r.kind] : DAMAGE_TYPE_LABELS[r.damageType]}>
                {elemental && attr ? <ElementIcon attr={attr} size={26} /> : <img src={skillIcon(r.damageType)} alt="" width={30} height={30} />}
              </span>
              <input type="text" className="combo-name" value={r.label} onChange={(e) => update(r.id, { label: e.target.value })} aria-label={`Nome do golpe ${i + 1}`} />
              <button
                className="icon-btn danger"
                onClick={() => setRows(rows.filter((x) => x.id !== r.id))}
                disabled={rows.length === 1}
                aria-label={`Remover ${r.label || `golpe ${i + 1}`}`}
                title="Remover golpe"
              >
                ✕
              </button>
            </div>
            <div className="combo-fields">
              <NumberField label="Multiplicador" value={r.multiplier} onChange={(v) => update(r.id, { multiplier: v })} />
              <NumberField label="Vezes" value={r.count} onChange={(v) => update(r.id, { count: v })} />
              <label className="field">
                <span>Tipo</span>
                <select value={r.kind} onChange={(e) => update(r.id, { kind: e.target.value as HitKind })}>
                  {Object.entries(KIND_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button type="button" className="combo-more" aria-expanded={isOpen} aria-controls={`combo-adv-${r.id}`} onClick={() => toggle(r.id)}>
              <span>{summary}</span>
              <b>{isOpen ? 'Fechar' : 'Ajustar'}</b>
            </button>
            {isOpen && (
              <div className="combo-fields combo-adv" id={`combo-adv-${r.id}`}>
                <label className="field">
                  <span>Atributo</span>
                  <select value={r.attribute} onChange={(e) => update(r.id, { attribute: e.target.value as ComboRow['attribute'] })}>
                    <option value="agent">Do agente</option>
                    {ATTRIBUTES.map((a) => (
                      <option key={a} value={a}>
                        {ATTRIBUTE_LABELS[a]}
                      </option>
                    ))}
                  </select>
                </label>
                {direct && (
                  <label className="field">
                    <span>Categoria</span>
                    <select value={r.damageType} onChange={(e) => update(r.id, { damageType: e.target.value as DamageType })}>
                      {DAMAGE_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {DAMAGE_TYPE_LABELS[t]}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {r.kind === 'standard' && (
                  <label className="field">
                    <span>Escala com</span>
                    <select value={r.scaling} onChange={(e) => update(r.id, { scaling: e.target.value as ComboRow['scaling'] })}>
                      <option value="atk">ATK</option>
                      <option value="hp">HP</option>
                      <option value="def">DEF</option>
                    </select>
                  </label>
                )}
              </div>
            )}
          </div>
        )
      })}
      <div className="row" style={{ marginTop: 10 }}>
        <span className="muted add-label">Adicionar:</span>
        <button className="btn small" onClick={() => addRow('standard')}>
          + Dano direto
        </button>
        <button className="btn small" onClick={() => addRow('anomaly')}>
          + Anomalia
        </button>
        <button className="btn small" onClick={() => addRow('disorder')}>
          + Desordem
        </button>
        {agent?.specialty === 'rupture' && (
          <button className="btn small" onClick={() => addRow('sheer')}>
            + Sheer
          </button>
        )}
        {agent && (
          <button className="btn small ghost" onClick={() => setRows(defaultRows(agent))}>
            Restaurar padrão
          </button>
        )}
      </div>
    </section>
  )
}

export function EnemyPanel() {
  const enemy = useStore((s) => s.enemy)
  const setEnemy = useStore((s) => s.setEnemy)
  const critMode = useStore((s) => s.critMode)
  const setCritMode = useStore((s) => s.setCritMode)
  const stunModel = useStore((s) => s.stunModel)
  const setStunModel = useStore((s) => s.setStunModel)
  const energyLimit = useStore((s) => s.energyLimit)
  const setEnergyLimit = useStore((s) => s.setEnergyLimit)
  const anomalyRotation = useStore((s) => s.anomalyRotation)
  const setAnomalyRotation = useStore((s) => s.setAnomalyRotation)
  const resChoice = enemy.res === -0.2 ? 'weak' : enemy.res === 0 ? 'neutral' : enemy.res === 0.2 ? 'resist' : 'custom'

  return (
    <section className="section" aria-labelledby="enemy-title">
      <h2 id="enemy-title">Inimigo e rotação</h2>
      <div className="grid-2">
        <NumberField label="DEF" value={enemy.def} onChange={(v) => setEnemy({ def: Math.max(0, v) })} />
        <label className="field">
          <span>Resistência ao atributo</span>
          <select
            value={resChoice}
            onChange={(e) => {
              const v = e.target.value
              if (v === 'weak') setEnemy({ res: -0.2 })
              else if (v === 'neutral') setEnemy({ res: 0 })
              else if (v === 'resist') setEnemy({ res: 0.2 })
            }}
          >
            <option value="weak">Fraco (−20%)</option>
            <option value="neutral">Neutro</option>
            <option value="resist">Resistente (+20%)</option>
            {resChoice === 'custom' && <option value="custom">Personalizado</option>}
          </select>
        </label>
      </div>
      <div className="grid-2" style={{ marginTop: 8 }}>
        <label className="check" style={{ alignSelf: 'end', paddingBottom: 8 }}>
          <input type="checkbox" checked={enemy.stunned} onChange={(e) => setEnemy({ stunned: e.target.checked })} />
          <span>Atordoado</span>
        </label>
        {enemy.stunned && <NumberField label="Multiplicador de atordoamento" percent value={enemy.stunMultiplier / 100} onChange={(v) => setEnemy({ stunMultiplier: v * 100 })} />}
      </div>
      {enemy.stunned && (
        <label className="check" style={{ display: 'flex', marginTop: 8 }}>
          <input type="checkbox" checked={stunModel} onChange={(e) => setStunModel(e.target.checked)} />
          <span>Atordoar pelo Daze (Impacto define a fração do tempo atordoado)</span>
        </label>
      )}
      <label className="check" style={{ display: 'flex', marginTop: 8 }}>
        <input type="checkbox" checked={energyLimit} onChange={(e) => setEnergyLimit(e.target.checked)} />
        <span>Limitar EX Specials pela energia da rotação</span>
      </label>
      <div className="grid-2" style={{ marginTop: 8 }}>
        <label className="field">
          <span>Crítico</span>
          <select value={critMode} onChange={(e) => setCritMode(e.target.value as 'avg' | 'crit')}>
            <option value="avg">Média (taxa × dano crítico)</option>
            <option value="crit">Sempre crítico</option>
          </select>
        </label>
        <NumberField label="Rotação de anomalia (s, 0 = fixa)" value={anomalyRotation} onChange={setAnomalyRotation} />
      </div>
      <p className="hint">DEF 953 e rotação de 30 s seguem o cenário de referência da avaliação. Desmarque os modelos de Daze/energia ou zere a rotação para comparar golpes fixos.</p>
    </section>
  )
}
