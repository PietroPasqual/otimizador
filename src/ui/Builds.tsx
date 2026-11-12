import { useMemo } from 'react'
import { equippedAgents, type Evaluation, evaluateAgent } from '../app/evaluate'
import { agentAccent, agentPortrait } from '../games/zzz/assets'
import { F } from '../games/zzz/calc'
import { AGENT_BY_KEY, ATTRIBUTE_LABELS, SPECIALTY_LABELS, WENGINE_BY_KEY } from '../games/zzz/data'
import { DISC_MAX_LEVEL, MAIN_LABELS, mainStatValue, SUB_LABELS, subStatValue, SUB_ROLL } from '../games/zzz/discs'
import { attrDmgKey, IDX } from '../games/zzz/layout'
import { BUILD_GRADES, type DiscScore, ROLLS_PER_DISC, type SetCombo } from '../games/zzz/score'

import { SET_BY_KEY } from '../games/zzz/sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type DiscSubKey } from '../games/zzz/types'
import { useStore } from '../state/store'
import { AgentSelect, WengineSelect } from './AgentPanel'
import { AgentIcon, GradeBadge, SetIcon, WengineIcon } from './Art'
import { fmtInt, fmtOne, fmtPct } from './format'
import { progressText } from './progress'
import { Inventory } from './Inventory'
import { KitPanel } from './KitPanel'

/** A barra vai até 120% para mostrar as faixas acima da referência (WTF). */
const METER_MAX = 1.2

const isPct = (k: string) => k.endsWith('_')
const fmtVal = (k: string, v: number) => (isPct(k) ? fmtPct(v) : fmtInt(v))

function SetsLine({ sets }: { sets: SetCombo }) {
  const parts: [string, string][] = []
  if (sets.four) parts.push(['4p', sets.four])
  for (const t of sets.two) parts.push(['2p', t])
  if (!parts.length) return <span className="muted">sem bônus de set</span>
  return (
    <span className="sets-line">
      {parts.map(([n, k]) => (
        <span key={n + k} className="set-chip">
          <SetIcon setKey={k} size={24} decorative />
          <span>
            <b>{n}</b> {SET_BY_KEY[k]?.name ?? k}
          </span>
        </span>
      ))}
    </span>
  )
}

function Roster({ evals, selected, onSelect }: { evals: Evaluation[]; selected: string; onSelect: (k: string) => void }) {
  return (
    <section className="section roster-section" aria-labelledby="roster-title">
      <h2 id="roster-title">
        Agentes <small>{evals.length ? `${evals.length} com discos` : 'nenhum com discos'}</small>
      </h2>
      {evals.length > 0 && (
        <ul className="roster">
          {evals.map((e) => {
            const agent = AGENT_BY_KEY[e.agentKey]
            return (
              <li key={e.agentKey}>
                <button
                  className="roster-item"
                  aria-pressed={e.agentKey === selected}
                  onClick={() => onSelect(e.agentKey)}
                  style={{ ['--accent' as string]: agentAccent(e.agentKey) }}
                >
                  <AgentIcon agentKey={e.agentKey} size={44} decorative />
                  <span className="roster-name">
                    {agent?.name ?? e.agentKey}
                    <small>{e.score ? `${fmtPct(e.score.ofPerfect)} da referência` : '—'}</small>
                  </span>
                  {e.score && <GradeBadge grade={e.score.grade} size="s" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
      <div style={{ marginTop: evals.length ? 12 : 0 }}>
        <AgentSelect label="Ver outro agente" value={selected} onChange={(k) => k && onSelect(k)} />
      </div>
    </section>
  )
}

function Portrait({ ev }: { ev: Evaluation }) {
  const agent = AGENT_BY_KEY[ev.agentKey]
  const setWengine = useStore((s) => s.setWengine)
  const wengine = ev.wengineKey ? WENGINE_BY_KEY[ev.wengineKey] : null
  const src = agentPortrait(ev.agentKey)
  const prog = progressText(ev.progress)
  return (
    <div className="sc-portrait">
      {src && <img src={src} alt="" className="sc-portrait-img" decoding="async" />}
      <div className="sc-portrait-info">
        <p className="sc-tags">
          {agent.rarity}-rank · {ATTRIBUTE_LABELS[agent.attribute]} · {SPECIALTY_LABELS[agent.specialty]}
        </p>
        <h2 className="sc-name">{agent.name}</h2>
        <p className="sc-level">{prog.agent}</p>
        <div className="sc-wengine">
          {wengine ? (
            <WengineIcon wengineKey={wengine.key} size={52} />
          ) : (
            <span className="art art-wengine art-fallback" style={{ width: 52, height: 52 }} aria-hidden />
          )}
          <div className="sc-wengine-pick">
            <WengineSelect label={`W-Engine (${prog.wengine})`} agent={agent} value={ev.wengineKey} onChange={setWengine} />
          </div>
        </div>
      </div>
    </div>
  )
}

function StatsPanel({ ev }: { ev: Evaluation }) {
  const agent = AGENT_BY_KEY[ev.agentKey]
  if (!ev.detail) return null
  const f = ev.detail.finals
  const full = ev.detail.full
  const dmg = full[IDX.dmg_] + full[IDX[attrDmgKey(agent.attribute)]]
  const anomaly = agent.specialty === 'anomaly'
  const stats: [string, string, boolean][] = [
    ['ATK', fmtInt(f[F.atk]), true],
    ['HP', fmtInt(f[F.hp]), agent.specialty === 'rupture' || agent.specialty === 'defense'],
    ['DEF', fmtInt(f[F.def]), agent.specialty === 'defense'],
    ['Taxa Crít.', fmtPct(f[F.crit_]), !anomaly],
    ['Dano Crít.', fmtPct(f[F.crit_dmg_]), !anomaly],
    [`Dano ${ATTRIBUTE_LABELS[agent.attribute]}`, fmtPct(dmg), true],
    ['PEN Ratio', fmtPct(f[F.pen_]), agent.specialty !== 'rupture'],
    ['PEN', fmtInt(f[F.pen]), false],
    ['Impacto', fmtInt(f[F.impact]), agent.specialty === 'stun'],
    ['Prof. Anomalia', fmtInt(f[F.anomProf]), anomaly],
    ['Maestria Anom.', fmtInt(f[F.anomMas]), anomaly],
    ['Regen. Energia', fmtOne(f[F.enerRegen]), false],
  ]
  if (agent.specialty === 'rupture') stats.push(['Sheer Force', fmtInt(f[F.sheerForce]), true])
  const anomCrit = full[IDX.anom_crit_] + f[F.anomCrit]
  const anomCritDmg = full[IDX.anom_crit_dmg_] + f[F.anomCritDmg]
  if (anomCrit > 0) stats.push(['Crít. de Anomalia', `${fmtPct(Math.min(1, anomCrit))} / ${fmtPct(anomCritDmg)}`, true])
  if (f[F.dmgExtra] > 0) stats.push(['Dano do kit (por stat)', fmtPct(f[F.dmgExtra]), true])
  return (
    <div className="sc-stats">
      <h3>Stats em combate</h3>
      <dl>
        {stats.map(([k, v, key]) => (
          <div key={k} className={key ? 'key' : undefined}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <p className="hint">
        {ev.progress ? 'No nível e núcleo do perfil importado' : 'No nível 60 com núcleo F'}, com discos, W-Engine e os buffs configurados no otimizador.
        Passivas do kit e do W-Engine: veja “O que o cálculo sabe” mais abaixo.
      </p>
    </div>
  )
}

function ScorePanel({ ev, onEdit }: { ev: Evaluation; onEdit: () => void }) {
  const s = ev.score
  if (!s) return null
  return (
    <div className="sc-score">
      <div className="sc-grade">
        <GradeBadge grade={s.grade} size="l" />
        <div>
          <p className="sc-grade-title">Nota da build</p>
          <p className="sc-grade-pct">{fmtPct(s.ofPerfect)}</p>
          <p className="hint" style={{ margin: 0 }}>
            do dano da build de referência
          </p>
        </div>
      </div>
      <div
        className={`meter${s.normalized >= 1 ? ' over' : ''}`}
        role="img"
        aria-label={`Nota ${s.grade}: ${fmtPct(s.normalized)} do caminho entre a build sem substats úteis e a de referência`}
      >
        <div style={{ width: `${Math.min(100, (s.normalized / METER_MAX) * 100)}%` }} />
        {BUILD_GRADES.filter(([t]) => t <= METER_MAX).map(([t, g]) => (
          <i key={g} className={t === 1 ? 'ref' : undefined} style={{ left: `${(t / METER_MAX) * 100}%` }} />
        ))}
      </div>
      <dl className="sc-facts">
        <div>
          <dt>Progresso da nota (0% = sem substats úteis)</dt>
          <dd>{fmtPct(s.normalized)}</dd>
        </div>
        <div>
          <dt>Dano vs. perfeita com os seus sets</dt>
          <dd>{fmtPct(s.ofSameSets)}</dd>
        </div>
        <div>
          <dt>Rolls úteis</dt>
          <dd>
            {fmtOne(s.usefulRolls)} <span className="muted">de {6 * ROLLS_PER_DISC}</span>
          </dd>
        </div>
        <div>
          <dt>Valor crítico (2×TC + DC dos substats)</dt>
          <dd>{fmtOne(s.critValue * 100)}</dd>
        </div>
      </dl>
      <div className="sc-sets">
        <span className="muted">Sets</span>
        <SetsLine sets={{ four: s.sameSets.sets.four, two: s.sameSets.sets.two }} />
      </div>
      {s.missingSlots.length > 0 && <p className="warn">Faltam discos nos slots {s.missingSlots.join(', ')}: a nota conta esses slots como vazios.</p>}
      <p className="hint">
        Avaliado com o combo de {ev.rowCount} {ev.rowCount === 1 ? 'golpe' : 'golpes'} do otimizador{ev.teamMode ? ', com os buffs do time' : ', solo'}.{' '}
        <button className="linkish" onClick={onEdit}>
          Ajustar combo e time
        </button>
      </p>
    </div>
  )
}

function rollPips(n: number) {
  return (
    <span className="pips" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  )
}

const weightClass = (w: number) => (w >= 0.7 ? 'w-hi' : w >= 0.3 ? 'w-mid' : w > 0.02 ? 'w-lo' : 'w-none')

function DiscCard({ ds, weights }: { ds: DiscScore; weights: Record<DiscSubKey, number> }) {
  const d = ds.disc
  const main = mainStatValue(d.rarity, d.mainStatKey, d.level)
  const weakMain = ds.mainRatio < 0.97 && !ds.mainRecommended
  return (
    <article className="dcard" aria-label={`Disco ${d.slotKey}, ${SET_BY_KEY[d.setKey]?.name ?? d.setKey}, nota ${ds.grade}`}>
      <header>
        <SetIcon setKey={d.setKey} size={44} decorative />
        <div className="dcard-title">
          <b>{SET_BY_KEY[d.setKey]?.name ?? d.setKey}</b>
          <small>
            Slot {d.slotKey} · {d.rarity}{' '}
            <span className={d.level < DISC_MAX_LEVEL[d.rarity] ? 'underlevel' : undefined}>+{d.level}</span>
          </small>
        </div>
        <GradeBadge grade={ds.grade} size="s" />
      </header>
      <div className={`dmain${weakMain ? ' weak' : ''}`}>
        <span>{MAIN_LABELS[d.mainStatKey]}</span>
        <b>{fmtVal(d.mainStatKey, main)}</b>
      </div>
      {weakMain && (
        <p className="dnote">
          Main melhor aqui: {MAIN_LABELS[ds.bestMain]} (+{fmtPct(1 / ds.mainRatio - 1)} de dano)
        </p>
      )}
      <ul className="dsubs">
        {d.substats.map((s) => (
          <li key={s.key} className={weightClass(weights[s.key])}>
            <span className="dsub-name">{SUB_LABELS[s.key]}</span>
            {rollPips(s.upgrades)}
            <b>{fmtVal(s.key, subStatValue(d.rarity, s.key, s.upgrades))}</b>
          </li>
        ))}
        {Array.from({ length: Math.max(0, 4 - d.substats.length) }, (_, i) => (
          <li key={`e${i}`} className="w-none">
            <span className="dsub-name">—</span>
          </li>
        ))}
      </ul>
      <footer>
        <span>
          <b>{fmtOne(ds.usefulRolls)}</b> de {fmtOne(ds.maxUsefulRolls)} rolls úteis
        </span>
        {ds.upside > 0.005 && <span className="muted">perfeito: +{fmtPct(ds.upside)}</span>}
      </footer>
    </article>
  )
}

function EmptySlot({ slot }: { slot: string }) {
  return (
    <article className="dcard empty-slot" aria-label={`Slot ${slot} vazio`}>
      <p>Slot {slot}</p>
      <p className="muted">sem disco equipado</p>
    </article>
  )
}

function RollsCompare({ ev }: { ev: Evaluation }) {
  const s = ev.score!
  const yours: Partial<Record<DiscSubKey, number>> = {}
  for (const d of ev.discs) for (const x of d.substats) yours[x.key] = (yours[x.key] ?? 0) + (x.upgrades * SUB_ROLL[x.key][d.rarity]) / SUB_ROLL[x.key].S
  const keys = DISC_SUB_KEYS.filter((k) => s.weights[k] > 0.02 || (s.perfect.rolls[k] ?? 0) > 0).sort((a, b) => s.weights[b] - s.weights[a])
  const max = Math.max(1, ...keys.map((k) => Math.max(yours[k] ?? 0, s.perfect.rolls[k] ?? 0)))
  return (
    <div>
      <h3>Rolls por substat</h3>
      <p className="hint" style={{ marginTop: 0 }}>
        Barra cheia: os seus. Contorno: a build perfeita. O peso é quanto dano 1 roll daquele stat dá agora, comparado ao melhor.
      </p>
      <ul className="rolls">
        {keys.map((k) => (
          <li key={k}>
            <span className="rolls-name">
              {SUB_LABELS[k]} <small>peso {Math.round(s.weights[k] * 100)}</small>
            </span>
            <span className="rolls-bars">
              <span className="bar-ideal" style={{ width: `${((s.perfect.rolls[k] ?? 0) / max) * 100}%` }} />
              <span className="bar-yours" style={{ width: `${((yours[k] ?? 0) / max) * 100}%` }} />
            </span>
            <span className="rolls-num">
              {fmtOne(yours[k] ?? 0)} <span className="muted">/ {s.perfect.rolls[k] ?? 0}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Upgrades({ ev }: { ev: Evaluation }) {
  const s = ev.score!
  const sameSets = s.perfect.sets.four === s.sameSets.sets.four && s.perfect.sets.two.join() === s.sameSets.sets.two.join()
  const tips = [...s.discs]
    .filter((d) => d.upside > 0.01)
    .sort((a, b) => b.upside - a.upside)
    .slice(0, 3)
  return (
    <div>
      <h3>Build de referência (guias)</h3>
      <dl className="sc-facts compact">
        <div>
          <dt>Sets</dt>
          <dd>
            <SetsLine sets={s.perfect.sets} />
          </dd>
        </div>
        <div>
          <dt>Mains 4 / 5 / 6</dt>
          <dd>
            {MAIN_LABELS[s.perfect.mains['4']]} / {MAIN_LABELS[s.perfect.mains['5']]} / {MAIN_LABELS[s.perfect.mains['6']]}
          </dd>
        </div>
      </dl>
      {!sameSets && s.sameSets.value < s.perfect.value && (
        <p className="hint">Mesmo com discos perfeitos, os seus sets rendem {fmtPct(1 - s.sameSets.value / s.perfect.value)} menos dano que os de cima.</p>
      )}
      {!sameSets && s.sameSets.value > s.perfect.value && (
        <p className="hint">
          Neste cálculo, os seus sets rendem {fmtPct(s.sameSets.value / s.perfect.value - 1)} mais que os dos guias, então a nota pode passar de 100%. Os guias
          também pesam coisas que o cálculo por golpe não mede (acúmulo de anomalia, energia, rotação).
        </p>
      )}
      <h3 style={{ marginTop: 18 }}>Onde está o maior ganho</h3>
      {tips.length ? (
        <ol className="tips">
          {tips.map((d) => (
            <li key={d.disc.id}>
              <SetIcon setKey={d.disc.setKey} size={28} decorative />
              <span>
                <b>Disco {d.disc.slotKey}</b>
                {d.mainRatio < 0.97 && !d.mainRecommended ? `: trocar a main para ${MAIN_LABELS[d.bestMain]}` : `: ${fmtOne(d.usefulRolls)} rolls úteis`}. Um disco perfeito do mesmo
                set aqui daria <b>+{fmtPct(d.upside)}</b> de dano.
              </span>
            </li>
          ))}
        </ol>
      ) : (
        <p className="hint">Todos os discos já estão perto do perfeito.</p>
      )}
    </div>
  )
}

function Explainer() {
  return (
    <details className="explain">
      <summary>Como a nota é calculada</summary>
      <p>
        O número grande é o dano do combo dividido pelo da <b>build de referência</b>: os sets e as mains recomendados pelos guias para o agente, com os
        54 rolls de seis discos S +15 distribuídos onde dão mais dano (4 substats distintos por disco, nenhum igual à main), no mesmo W-Engine, combo e
        buffs. A nota (a letra) mede o caminho entre a <b>build sem substats úteis</b> (sets e mains de referência, nenhum roll que ajude) = 0% e a de
        referência = 100%.
      </p>
      <p>
        Como no Fribbels, a referência não é teto: se a sua build render mais (sets que o cálculo prefere aos dos guias, por exemplo), a nota passa de
        100%. Faixas: WTF+ a partir de 110%, WTF 100%, SSS+ 85%, SSS 75%, SS+ 70%, SS 65%, S+ 60%, S 55%, A+ 50%, A 45%, B+ 40%, B 35%, C+ 30%, C
        25%, D+ 15%. A melhor build de um inventário aleatório de 900 discos costuma ficar perto de 55%.
      </p>
      <p>
        A nota de cada disco é a soma dos rolls ponderada pelo peso de cada substat, dividida pelo máximo possível para aquela main (6 rolls no melhor stat e os
        outros 3 substats nos seguintes). Faixas por disco: SSS+ 96%, SSS 90%, SS+ 84%, SS 78%, S+ 72%, S 66%, A+ 60%, A 54%, B+ 48%, B 42%, C+ 36%, C
        30%, D+ 20%.
      </p>
    </details>
  )
}

export function BuildsPage({ onOptimize }: { onOptimize: () => void }) {
  const state = useStore()
  const { discs, agentKey, setAgent } = state
  const roster = useMemo(() => equippedAgents(discs), [discs])
  const evals = useMemo(() => roster.map((k) => evaluateAgent(state, k)), [state, roster])
  const ev = evals.find((e) => e.agentKey === agentKey) ?? evaluateAgent(state, agentKey)
  const accent = agentAccent(agentKey)

  return (
    <div className={`builds${discs.length ? '' : ' no-discs'}`}>
      <aside className="builds-side">
        <Roster evals={evals} selected={agentKey} onSelect={setAgent} />
        <div className="builds-inv">
          <Inventory />
        </div>
      </aside>
      <main className="showcase" style={{ ['--accent' as string]: accent }} aria-live="polite">
        <div className="sc-top">
          <Portrait ev={ev} />
          {ev.detail ? (
            <>
              <StatsPanel ev={ev} />
              <ScorePanel ev={ev} onEdit={onOptimize} />
            </>
          ) : (
            <div className="sc-nodiscs">
              <h3>{ev.error ? 'Não deu para avaliar' : 'Nenhum disco equipado'}</h3>
              <p>
                {ev.error ??
                  `O inventário não tem discos equipados em ${AGENT_BY_KEY[agentKey]?.name ?? agentKey}. Puxe o seu perfil pelo UID (traz os agentes da vitrine do jogo), importe um export ZOOD ou use o exemplo, que já vem com builds em alguns agentes.`}
              </p>
              <button className="btn" onClick={onOptimize}>
                Otimizar uma build para {AGENT_BY_KEY[agentKey]?.name ?? agentKey}
              </button>
            </div>
          )}
        </div>
        {ev.score && (
          <>
            <div className="sc-discs">
              {DISC_SLOTS.map((slot) => {
                const ds = ev.score!.discs.find((d) => d.disc.slotKey === slot)
                return ds ? <DiscCard key={slot} ds={ds} weights={ev.score!.weights} /> : <EmptySlot key={slot} slot={slot} />
              })}
            </div>
            <div className="sc-bottom">
              <RollsCompare ev={ev} />
              <Upgrades ev={ev} />
            </div>
            <KitPanel agentKey={ev.agentKey} wengineKey={ev.wengineKey} kit={ev.kit} />
            <Explainer />
          </>
        )}
      </main>
    </div>
  )
}
