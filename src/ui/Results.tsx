import { useMemo, useState } from 'react'
import type { OptimizeOutcome, ResultRow } from '../app/optimize'
import { F } from '../games/zzz/calc'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { MAIN_LABELS, mainStatValue, SUB_LABELS, subStatValue } from '../games/zzz/discs'
import { SET_BY_KEY } from '../games/zzz/sets'
import type { Disc } from '../games/zzz/types'
import { recommendedFor } from '../games/zzz/kit'
import { isVerified, newScoreCache, scoreBuild } from '../games/zzz/score'
import { skillIcon } from '../games/zzz/assets'
import type { ResolvedRow } from '../games/zzz/calc'
import { ElementIcon, GradeBadge, SetIcon, StatIcon } from './Art'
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

function Detail({ row, best, rupture, anomaly, config }: { row: ResultRow; best: number; rupture: boolean; anomaly: boolean; config: ResolvedRow[] }) {
  const f = row.detail.finals
  const stats: [string, string, string][] = [
    ['ATK', fmtInt(f[F.atk]), 'atk'],
    ['HP', fmtInt(f[F.hp]), 'hp'],
    ['DEF', fmtInt(f[F.def]), 'def'],
    ['Taxa Crít.', fmtPct(f[F.crit_]), 'crit_'],
    ['Dano Crít.', fmtPct(f[F.crit_dmg_]), 'crit_dmg_'],
    ['PEN Ratio', fmtPct(f[F.pen_]), 'pen_'],
    ['PEN', fmtInt(f[F.pen]), 'pen'],
    ['Impacto', fmtInt(f[F.impact]), 'impact'],
    ['Prof. Anomalia', fmtInt(f[F.anomProf]), 'anomProf'],
    ['Maestria', fmtInt(f[F.anomMas]), 'anomMas'],
    ['Regen. Energia', fmtOne(f[F.enerRegen]), 'enerRegen'],
  ]
  if (rupture) stats.push(['Sheer Force', fmtInt(f[F.sheerForce]), 'sheerForce'])
  const byId = new Map(config.map((r) => [r.id, r]))
  const total = row.detail.total || 1
  return (
    <div className="detail">
      <div>
        <h3>Discos</h3>
        <DiscTable discs={row.discs} />
      </div>
      <div>
        <h3>Stats em combate</h3>
        <dl className="statline" style={{ marginTop: 0 }}>
          {stats.map(([k, v, icon]) => (
            <div key={k}>
              <dt>
                <StatIcon stat={icon} size={13} />
                {k}
              </dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <h3 style={{ marginTop: 16 }}>Dano por golpe</h3>
        <ul className="buff-list hit-list">
          {row.detail.rows.map((r) => {
            const cfg = byId.get(r.id)
            const elemental = cfg && (cfg.kind === 'anomaly' || cfg.kind === 'disorder')
            return (
              <li key={r.id} style={{ ['--share' as string]: `${(r.total / total) * 100}%` }}>
                <span className="hit-name">
                  {cfg && (elemental ? <ElementIcon attr={cfg.attribute} size={18} /> : <img src={skillIcon(cfg.damageType)} alt="" width={20} height={20} className="ico" />)}
                  {r.label}
                </span>
                <span className="val">
                  {fmtInt(r.total)} <small className="muted">{fmtPct(r.total / total)}</small>
                </span>
              </li>
            )
          })}
          <li className="hit-total">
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
    const cache = newScoreCache()
    const rec = recommendedFor(outcome.agentKey)
    return all.map((r) => scoreBuild(outcome.prep, r.discs, cache, rec, { verified: isVerified(r.discs) }))
  }, [outcome])

  if (!results.length && outcome.cancelled) {
    return (
      <div className="empty">
        <h2>Busca interrompida</h2>
        <p>A busca parou antes de fechar a primeira build. Clique em Otimizar build de novo e deixe rodar um pouco mais para ver o ranking.</p>
      </div>
    )
  }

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
          <li key={r.label} className="track" role="option" aria-selected={i === selected} tabIndex={0} onClick={() => setSelected(i)} onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setSelected(i)
              const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0
              const next = i + step
              if (step && next >= 0 && next < all.length) {
                e.preventDefault()
                setSelected(next)
                ;((step > 0 ? e.currentTarget.nextElementSibling : e.currentTarget.previousElementSibling) as HTMLElement | null)?.focus()
              }
            }}>
            <div className={`rank${r.label === 'Atual' ? ' current' : ''}`}>{r.label}</div>
            <div className="track-main">
              <div className="dmg">
                {fmtInt(r.value)}
                {i > 0 && best > 0 && <small>{fmtPct(r.value / best - 1)}</small>}
              </div>
              <div className="sub">{setSummary(r.discs)}</div>
              <ul className="tchips">
                <li title="Taxa Crít.">
                  <StatIcon stat="crit_" size={13} />
                  <span className="sr-only">Taxa Crít. </span>
                  {fmtPct(r.detail.finals[F.crit_])}
                </li>
                <li title="Dano Crít.">
                  <StatIcon stat="crit_dmg_" size={13} />
                  <span className="sr-only">Dano Crít. </span>
                  {fmtPct(r.detail.finals[F.crit_dmg_])}
                </li>
                <li title="ATK">
                  <StatIcon stat="atk" size={13} />
                  <span className="sr-only">ATK </span>
                  {fmtInt(r.detail.finals[F.atk])}
                </li>
                {anomaly && (
                  <li title="Prof. de Anomalia">
                    <StatIcon stat="anomProf" size={13} />
                    <span className="sr-only">Prof. de Anomalia </span>
                    {fmtInt(r.detail.finals[F.anomProf])}
                  </li>
                )}
                {scores[i] && <li className="tchip-score">Nota {fmtPct(scores[i].normalized)}</li>}
              </ul>
            </div>
            <div className="track-end">
              {scores[i] && <GradeBadge grade={scores[i].grade} size="s" />}
              <DiscStrip discs={r.discs} />
            </div>
          </li>
        ))}
      </ol>
      {active && <Detail row={active} best={best} rupture={rupture} anomaly={anomaly} config={outcome.prep.config.rows} />}
    </>
  )
}
