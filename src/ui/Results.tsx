import { useMemo, useState } from 'react'
import type { OptimizeOutcome, ResultRow } from '../app/optimize'
import { F } from '../games/zzz/calc'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { MAIN_LABELS, mainStatValue, SUB_LABELS, subStatValue } from '../games/zzz/discs'
import { SET_BY_KEY } from '../games/zzz/sets'
import type { Disc } from '../games/zzz/types'
import { AGENT_PRESETS } from '../games/zzz/kit'
import { makeFullEvaluator, perfectBuild, scoreBuild } from '../games/zzz/score'
import { GradeBadge, SetIcon } from './Art'
import { fmtCompact, fmtDuration, fmtInt, fmtOne, fmtPct, SET_ABBR } from './format'

function setSummary(discs: Disc[]): string {
  const counts = new Map<string, number>()
  for (const d of discs) counts.set(d.setKey, (counts.get(d.setKey) ?? 0) + 1)
  return [...counts]
    .filter(([, n]) => n >= 2)
    .sort((a, b) => b[1] - a[1])
    .map(([k, n]) => `${n >= 4 ? 4 : 2}p ${SET_BY_KEY[k]?.name ?? k}`)
    .join(' + ') || 'sem bônus de set'
}

function DiscStrip({ discs }: { discs: Disc[] }) {
  return (
    <div className="discs" aria-label={setSummary(discs)}>
      {discs.map((d) => (
        <div key={d.id} className="disc" title={`${d.slotKey}: ${SET_BY_KEY[d.setKey]?.name ?? d.setKey}`}>
          <SetIcon setKey={d.setKey} size={34} decorative />
          <span>{SET_ABBR[d.setKey]}</span>
        </div>
      ))}
    </div>
  )
}

const pctMain = (k: string) => k.endsWith('_')

function DiscTable({ discs }: { discs: Disc[] }) {
  return (
    <table className="disc-table">
      <thead>
        <tr>
          <th scope="col">Slot</th>
          <th scope="col">Set e main</th>
          <th scope="col">Substats</th>
        </tr>
      </thead>
      <tbody>
        {discs.map((d) => (
          <tr key={d.id}>
            <td>{d.slotKey}</td>
            <td>
              <div className="set">
                <SetIcon setKey={d.setKey} size={20} decorative />
                {SET_BY_KEY[d.setKey]?.name ?? d.setKey}
              </div>
              <div className="subs">
                {MAIN_LABELS[d.mainStatKey]} {pctMain(d.mainStatKey) ? fmtPct(mainStatValue(d.rarity, d.mainStatKey, d.level)) : fmtInt(mainStatValue(d.rarity, d.mainStatKey, d.level))}
                {d.level < 15 ? ` (+${d.level})` : ''}
                {d.location && AGENT_BY_KEY[d.location] ? `, em ${AGENT_BY_KEY[d.location].name}` : ''}
              </div>
            </td>
            <td className="subs">
              {d.substats.map((s, i) => (
                <span key={s.key}>
                  {i > 0 && ', '}
                  {SUB_LABELS[s.key]} <b>{pctMain(s.key) ? fmtPct(subStatValue(d.rarity, s.key, s.upgrades)) : fmtInt(subStatValue(d.rarity, s.key, s.upgrades))}</b>
                  {s.upgrades > 1 ? ` ×${s.upgrades}` : ''}
                </span>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Detail({ row, best, rupture, anomaly }: { row: ResultRow; best: number; rupture: boolean; anomaly: boolean }) {
  const f = row.detail.finals
  const stats: [string, string][] = [
    ['ATK', fmtInt(f[F.atk])],
    ['HP', fmtInt(f[F.hp])],
    ['DEF', fmtInt(f[F.def])],
    ['Taxa Crít.', fmtPct(f[F.crit_])],
    ['Dano Crít.', fmtPct(f[F.crit_dmg_])],
    ['PEN Ratio', fmtPct(f[F.pen_])],
    ['PEN', fmtInt(f[F.pen])],
    ['Impacto', fmtInt(f[F.impact])],
    ['Prof. Anomalia', fmtInt(f[F.anomProf])],
    ['Maestria', fmtInt(f[F.anomMas])],
    ['Regen. Energia', fmtOne(f[F.enerRegen])],
  ]
  if (rupture) stats.push(['Sheer Force', fmtInt(f[F.sheerForce])])
  return (
    <div className="detail">
      <div>
        <h3>Discos</h3>
        <DiscTable discs={row.discs} />
      </div>
      <div>
        <h3>Stats em combate</h3>
        <dl className="statline" style={{ marginTop: 0 }}>
          {stats.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <h3 style={{ marginTop: 16 }}>Dano por golpe</h3>
        <ul className="buff-list">
          {row.detail.rows.map((r) => (
            <li key={r.id}>
              <span>{r.label}</span>
              <span className="val">{fmtInt(r.total)}</span>
            </li>
          ))}
          <li>
            <span>Total{best > 0 && row.value < best ? `, ${fmtPct(row.value / best - 1)} vs. o 1º` : ''}</span>
            <span className="val">{fmtInt(row.detail.total)}</span>
          </li>
        </ul>
        {anomaly && <p className="hint">Anomalia não crita (salvo buffs específicos) e escala com Prof. de Anomalia e nível 60.</p>}
      </div>
    </div>
  )
}

export function Results({ outcome }: { outcome: OptimizeOutcome }) {
  const [selected, setSelected] = useState(0)
  const { results, current } = outcome
  const best = results[0]?.value ?? 0
  const rupture = outcome.prep.config.rupture
  const anomaly = outcome.prep.config.rows.some((r) => r.kind === 'anomaly' || r.kind === 'disorder')
  const rows: (ResultRow & { label: string })[] = results.map((r, i) => ({ ...r, label: String(i + 1) }))
  const all = current ? [...rows, { ...current, label: 'Atual' }] : rows
  const active = all[selected] ?? all[0]
  const scores = useMemo(() => {
    const perfect = perfectBuild(outcome.prep, makeFullEvaluator(outcome.prep.config), AGENT_PRESETS[outcome.agentKey]?.recommended)
    return all.map((r) => scoreBuild(outcome.prep, r.discs, perfect))
  }, [outcome])

  if (!results.length) {
    return (
      <div className="empty">
        <h2>Nenhuma build passou nos filtros</h2>
        <p>Afrouxe os mínimos de stat, aceite mais main stats ou outro set de 2 peças. Discos abaixo do nível mínimo e de rank diferente de S também ficam de fora.</p>
      </div>
    )
  }

  return (
    <>
      <div className="chart-head">
        <h2>Parada de builds</h2>
        <p>
          {fmtCompact(outcome.combinations)} combinações possíveis, {fmtCompact(outcome.stats.leaves)} avaliadas em {fmtDuration(outcome.elapsedMs)}
          {outcome.fast ? ' (busca rápida)' : ''}
          {outcome.cancelled ? '. Busca interrompida: resultados parciais' : ''}.
        </p>
      </div>
      <ol className="tracks" role="listbox" aria-label="Builds encontradas">
        {all.map((r, i) => (
          <li key={r.label} className="track" role="option" aria-selected={i === selected} tabIndex={0} onClick={() => setSelected(i)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setSelected(i)}>
            <div className={`rank${r.label === 'Atual' ? ' current' : ''}`}>{r.label}</div>
            <div>
              <div className="dmg">
                {fmtInt(r.value)}
                {i > 0 && best > 0 && <small>{fmtPct(r.value / best - 1)}</small>}
              </div>
              <div className="sub">
                {setSummary(r.discs)}. Crít. {fmtPct(r.detail.finals[F.crit_])}/{fmtPct(r.detail.finals[F.crit_dmg_])}, ATK {fmtInt(r.detail.finals[F.atk])}
                {anomaly ? `, Prof. ${fmtInt(r.detail.finals[F.anomProf])}` : ''}
                {scores[i] ? `. Nota ${scores[i].grade} (${fmtPct(scores[i].normalized)})` : ''}
              </div>
            </div>
            <div className="track-end">
              {scores[i] && <GradeBadge grade={scores[i].grade} size="s" />}
              <DiscStrip discs={r.discs} />
            </div>
          </li>
        ))}
      </ol>
      {active && <Detail row={active} best={best} rupture={rupture} anomaly={anomaly} />}
    </>
  )
}
