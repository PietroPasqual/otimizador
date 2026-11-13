import { AGENT_BY_KEY, WENGINE_BY_KEY } from '../games/zzz/data'
import { MAIN_LABELS, SUB_LABELS } from '../games/zzz/discs'
import { AGENT_PRESETS, type KitCond, type KitLine, recommendedFor, type ResolvedKit } from '../games/zzz/kit'
import { STAT_LABELS } from '../games/zzz/layout'
import { SET_BY_KEY } from '../games/zzz/sets'
import type { TeammateKitView } from '../games/zzz/team'
import { useStore } from '../state/store'
import { SetIcon } from './Art'
import { fmtPct, fmtStat } from './format'

const CONFIDENCE_TEXT = {
  alta: 'Kit conferido',
  média: 'Kit parcial',
  aproximada: 'Kit aproximado',
} as const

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

/** Condicionais do kit (como no Fribbels): liga/desliga, stacks ou opção. */
export function KitConds({ conds }: { conds: KitCond[] }) {
  const setCond = useStore((s) => s.setCond)
  if (!conds.length) return null
  return (
    <div className="kit-conds" role="group" aria-label="Condições do kit">
      {conds.map((c) => (
        <div key={c.key} className="kit-cond">
          {c.type === 'bool' ? (
            <label className="check">
              <input type="checkbox" checked={!!c.value && c.value !== '0'} onChange={(e) => setCond(c.key, e.target.checked ? 1 : 0)} />
              <span>
                <span className={`kit-src ${c.source === 'Kit' ? 'src-kit' : 'src-w'}`}>{c.source}</span> {c.label}
              </span>
            </label>
          ) : c.type === 'num' ? (
            <label className="kit-num">
              <span>
                <span className={`kit-src ${c.source === 'Kit' ? 'src-kit' : 'src-w'}`}>{c.source}</span> {c.label}
              </span>
              <input
                type="number"
                min={c.min}
                max={c.max}
                step={1}
                value={Number(c.value)}
                onChange={(e) => setCond(c.key, Math.max(c.min, Math.min(c.max, Number(e.target.value) || 0)))}
              />
              <span className="muted">/ {c.max}</span>
            </label>
          ) : (
            <label className="kit-num">
              <span>
                <span className={`kit-src ${c.source === 'Kit' ? 'src-kit' : 'src-w'}`}>{c.source}</span> {c.label}
              </span>
              <select value={String(c.value)} onChange={(e) => setCond(c.key, e.target.value)}>
                {c.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      ))}
    </div>
  )
}

function lineValue(l: KitLine): string {
  if (l.conversion) return 'depende da build'
  if (l.extraRow) return `${l.extraRow.multiplier}% do ATK`
  if (l.stat && l.value !== undefined) return `${fmtStat(l.stat, l.value)} ${STAT_LABELS[l.stat]}`
  if (l.row) return l.row.field === 'mult' || l.row.field === 'bonus' || l.row.field === 'critDmg' || l.row.field === 'crit' || l.row.field === 'defIgn' || l.row.field === 'resIgn' ? `+${fmtPct(l.row.value)}` : String(l.row.value)
  return ''
}

/** Efeitos do kit com liga/desliga; os que não mudam o dano por golpe ficam recolhidos. */
export function KitLines({ lines }: { lines: KitLine[] }) {
  const toggleKit = useStore((s) => s.toggleKit)
  const active = lines.filter((l) => !l.ignored)
  const ignored = lines.filter((l) => l.ignored)
  return (
    <>
      {active.length > 0 && (
        <ul className="kit-lines">
          {active.map((l) => (
            <li key={l.key}>
              <label className="check">
                <input type="checkbox" checked={l.on} onChange={() => toggleKit(l.key)} />
                <span>
                  <span className={`kit-src ${l.source === 'Kit' ? 'src-kit' : 'src-w'}`}>{l.source}</span> {l.label} <span className="muted">({lineValue(l)})</span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
      {ignored.length > 0 && (
        <details className="kit-ignored">
          <summary>
            {ignored.length} {ignored.length === 1 ? 'efeito não muda' : 'efeitos não mudam'} o dano por golpe
          </summary>
          <ul>
            {ignored.map((l) => (
              <li key={l.key}>
                {l.source}: {l.label} <span className="muted">({l.ignored})</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </>
  )
}

export function KitPanel({ agentKey, wengineKey, kit, compact }: { agentKey: string; wengineKey: string | null; kit: ResolvedKit; compact?: boolean }) {
  const preset = kit.preset
  const agentName = AGENT_BY_KEY[agentKey]?.name ?? agentKey
  const wengineName = wengineKey ? (WENGINE_BY_KEY[wengineKey]?.name ?? wengineKey) : null
  const rec = recommendedFor(agentKey)

  return (
    <div className="kit">
      <div className="kit-head">
        <h3>O que o cálculo sabe de {agentName}</h3>
        {kit.generated ? (
          <span className="kit-badge c-alta">Kit completo</span>
        ) : (
          preset && <span className={`kit-badge c-${preset.confidence === 'média' ? 'media' : preset.confidence}`}>{CONFIDENCE_TEXT[preset.confidence]}</span>
        )}
      </div>
      <p className="kit-summary">
        {preset?.summary ? `${preset.summary} ` : ''}
        {kit.generated
          ? 'Passivas, núcleo, adicional, mindscapes e W-Engine vêm das fórmulas do Zenless Optimizer, no nível, núcleo e mindscape do agente. As condições começam todas ligadas e no máximo.'
          : !preset
            ? 'Ainda sem kit para este agente: as passivas não entram (dá para somar como buff manual no otimizador).'
            : 'A ficha deste agente no Zenless Optimizer ainda é provisória; os efeitos acima foram escritos a partir do texto do jogo.'}
      </p>
      <KitConds conds={kit.conds} />
      <KitLines lines={kit.lines} />
      {wengineName && kit.wengineUnmodeled && <p className="hint">O {wengineName} não tem passiva que mude o dano.</p>}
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
            As referências da nota (100% e 200%) usam esses sets e mains, ou os seus sets, se estiverem entre os recomendados. Fontes:{' '}
            {rec.sources.map((src, i) => (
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

/** O que um teammate dá ao agente avaliado, com as condições dele. */
export function TeammateKit({ view }: { view: TeammateKitView | undefined }) {
  if (!view) return null
  const name = AGENT_BY_KEY[view.agentKey]?.name ?? view.agentKey
  const givesSomething = view.lines.some((l) => !l.ignored)
  if (!view.generated && !AGENT_PRESETS[view.agentKey]?.team) return null
  return (
    <div className="kit teammate-kit">
      <h4 className="kit-sub">O que {name} dá ao time</h4>
      <KitConds conds={view.conds} />
      {givesSomething ? <KitLines lines={view.lines} /> : <p className="hint">Nenhum buff de time que mude o dano por golpe.</p>}
    </div>
  )
}
