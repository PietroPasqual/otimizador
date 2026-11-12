import { AGENT_PRESETS, type ResolvedKit } from '../games/zzz/kit'
import { AGENT_BY_KEY, WENGINE_BY_KEY } from '../games/zzz/data'
import { MAIN_LABELS, SUB_LABELS } from '../games/zzz/discs'
import { STAT_LABELS } from '../games/zzz/layout'
import { SET_BY_KEY } from '../games/zzz/sets'
import { useStore } from '../state/store'
import { SetIcon } from './Art'
import { fmtStat } from './format'

const CONFIDENCE_TEXT = {
  alta: 'Kit conferido',
  média: 'Kit parcial',
  aproximada: 'Kit aproximado',
} as const

const PRESET_NAMES = Object.keys(AGENT_PRESETS)
  .map((k) => AGENT_BY_KEY[k]?.name ?? k)
  .join(', ')

function SetList({ keys, pieces }: { keys: string[]; pieces: string }) {
  return (
    <span className="sets-line">
      {keys.map((k, i) => (
        <span key={k} className="set-chip">
          {i > 0 && <span className="muted">ou</span>}
          <SetIcon setKey={k} size={22} decorative />
          <span>
            <b>{pieces}</b> {SET_BY_KEY[k]?.name ?? k}
          </span>
        </span>
      ))}
    </span>
  )
}

export function KitPanel({ agentKey, wengineKey, kit, compact }: { agentKey: string; wengineKey: string | null; kit: ResolvedKit; compact?: boolean }) {
  const toggleKit = useStore((s) => s.toggleKit)
  const preset = kit.preset
  const agentName = AGENT_BY_KEY[agentKey]?.name ?? agentKey
  const wengineName = wengineKey ? (WENGINE_BY_KEY[wengineKey]?.name ?? wengineKey) : null
  const rec = preset?.recommended

  return (
    <div className="kit">
      <div className="kit-head">
        <h3>O que o cálculo sabe de {agentName}</h3>
        {preset && <span className={`kit-badge c-${preset.confidence === 'média' ? 'media' : preset.confidence}`}>{CONFIDENCE_TEXT[preset.confidence]}</span>}
      </div>
      {preset ? (
        <p className="kit-summary">{preset.summary}</p>
      ) : (
        <p className="kit-summary">
          Ainda sem preset para {agentName}: o combo é genérico e as passivas do kit não entram (dá para somar como buff manual no otimizador). Com preset hoje:{' '}
          {PRESET_NAMES}.
        </p>
      )}
      {kit.lines.length > 0 && (
        <ul className="kit-lines">
          {kit.lines.map((l) => (
            <li key={l.key}>
              <label className="check">
                <input type="checkbox" checked={l.on} onChange={() => toggleKit(l.key)} />
                <span>
                  <span className={`kit-src ${l.source === 'Kit' ? 'src-kit' : 'src-w'}`}>{l.source}</span> {l.label}
                  {l.stat && l.value !== undefined && (
                    <span className="muted">
                      {' '}
                      ({fmtStat(l.stat, l.value)} {STAT_LABELS[l.stat]})
                    </span>
                  )}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {wengineName && kit.wengineUnmodeled && (
        <p className="hint">A passiva do {wengineName} ainda não está no cálculo. Some como buff manual no otimizador, se quiser.</p>
      )}
      {wengineName && kit.wengineOffSpec && <p className="hint">{wengineName} é de outra especialidade: a passiva não ativa neste agente.</p>}
      {rec && !compact && (
        <div className="kit-rec">
          <h4>Build recomendada pelos guias</h4>
          <dl className="sc-facts compact">
            <div>
              <dt>4 peças</dt>
              <dd>
                <SetList keys={rec.four} pieces="4p" />
              </dd>
            </div>
            <div>
              <dt>2 peças</dt>
              <dd>
                <SetList keys={rec.two} pieces="2p" />
              </dd>
            </div>
            {(['4', '5', '6'] as const).map((slot) => (
              <div key={slot}>
                <dt>Disco {slot}</dt>
                <dd>{rec.mains[slot].map((m) => MAIN_LABELS[m]).join(' ou ')}</dd>
              </div>
            ))}
            <div>
              <dt>Substats</dt>
              <dd>{rec.subs.map((k) => SUB_LABELS[k]).join(' > ')}</dd>
            </div>
          </dl>
          {rec.note && <p className="hint">{rec.note}</p>}
          <p className="hint">
            A build perfeita da nota usa esses sets e mains. Fontes:{' '}
            {preset!.sources.map((src, i) => (
              <span key={src.url}>
                {i > 0 && ', '}
                <a href={src.url} target="_blank" rel="noreferrer">
                  {src.label}
                </a>
              </span>
            ))}
            .
          </p>
        </div>
      )}
    </div>
  )
}
