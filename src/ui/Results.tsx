import { useEffect, useMemo, useReducer, useRef, useState } from 'react'
import type { OptimizeOutcome, ResultRow } from '../app/optimize'
import { type BaseStats, F, initialStats, type ResolvedRow } from '../games/zzz/calc'
import { AGENT_BY_KEY } from '../games/zzz/data'
import { MAIN_LABELS, mainStatValue, SUB_LABELS, subStatValue } from '../games/zzz/discs'
import { SET_BY_KEY } from '../games/zzz/sets'
import type { Disc, DiscSubKey } from '../games/zzz/types'
import { recommendedFor } from '../games/zzz/kit'
import { BUILD_GRADES, gradeOf, isVerified, newScoreCache, scoreBuild, setsOf } from '../games/zzz/score'
import { skillIcon } from '../games/zzz/assets'
import { ElementIcon, GradeBadge, SetIcon, StatIcon } from './Art'
import { rollPips, weightClass } from './Builds'
import { equipWithUndo } from './equip'
import { useStore } from '../state/store'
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

/** Discos que o agente ainda não tem equipados: é o que precisa trocar no jogo para montar a build. */
const swapsOf = (discs: Disc[], agentKey: string) => discs.filter((d) => d.location !== agentKey)

const listPt = (items: string[]) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} e ${items[items.length - 1]}`)

const signedPct = (x: number) => `${x > 0 ? '+' : ''}${fmtPct(x)}`

function DiscStrip({ discs, agentKey }: { discs: Disc[]; agentKey: string }) {
  return (
    <div className="discs" aria-label={setSummary(discs)}>
      {discs.map((d) => (
        <div
          key={d.id}
          className={`disc${d.location !== agentKey ? ' swap' : ''}`}
          title={`${d.slotKey}: ${SET_BY_KEY[d.setKey]?.name ?? d.setKey}${d.location !== agentKey ? ' (trocar)' : ''}`}
        >
          <SetIcon setKey={d.setKey} size={34} decorative />
          <span>{SET_ABBR[d.setKey]}</span>
        </div>
      ))}
    </div>
  )
}

const pctMain = (k: string) => k.endsWith('_')
const fmtVal = (k: string, v: number) => (pctMain(k) ? fmtPct(v) : fmtInt(v))

/** Um disco da build escolhida, no mesmo cartão da página de builds, com a etiqueta de onde ele está hoje. */
export function ResultDisc({ d, agentKey, weights }: { d: Disc; agentKey: string; weights?: Record<DiscSubKey, number> }) {
  const setName = SET_BY_KEY[d.setKey]?.name ?? d.setKey
  const owner = d.location && AGENT_BY_KEY[d.location] ? AGENT_BY_KEY[d.location].name : null
  const equipped = d.location === agentKey
  return (
    <article className={`dcard rdisc${equipped ? '' : ' swap'}`} aria-label={`Disco ${d.slotKey}, ${setName}${equipped ? ', já equipado' : ', trocar'}`}>
      {!equipped && <span className="dribbon">Trocar</span>}
      <header>
        <span className="dslot" aria-hidden>
          <SetIcon setKey={d.setKey} size={32} decorative />
          <i>{d.slotKey}</i>
        </span>
        <div className="dcard-title">
          <b title={setName}>{setName}</b>
          <small>
            {equipped ? 'já equipado' : owner ? `está em ${owner}` : 'livre no inventário'}
            {d.lock ? ' · travado' : ''}
          </small>
        </div>
      </header>
      <div className="dmain">
        <span>
          <StatIcon stat={d.mainStatKey} size={15} />
          {MAIN_LABELS[d.mainStatKey]}
        </span>
        <b>
          {fmtVal(d.mainStatKey, mainStatValue(d.rarity, d.mainStatKey, d.level))}
          {d.level < 15 ? ` (+${d.level})` : ''}
        </b>
      </div>
      <ul className="dsubs">
        {d.substats.map((s) => (
          <li key={s.key} className={weights ? weightClass(weights[s.key]) : undefined}>
            <span className="dsub-name">
              <StatIcon stat={s.key} size={13} />
              {SUB_LABELS[s.key]}
            </span>
            {rollPips(s.upgrades)}
            <b>{fmtVal(s.key, subStatValue(d.rarity, s.key, s.upgrades))}</b>
          </li>
        ))}
      </ul>
    </article>
  )
}

/** Equipa a build no site. Se ela dá menos dano que a atual (busca interrompida, por exemplo), pede confirmação. */
function EquipButton({ row, current, agentKey }: { row: ResultRow; current: ResultRow | null; agentKey: string }) {
  const [confirm, setConfirm] = useState(false)
  const loss = current && current.value > 0 && row.value < current.value ? row.value / current.value - 1 : null
  const equip = () =>
    equipWithUndo(
      agentKey,
      row.discs.map((d) => d.id),
      'build',
    )
  return (
    <button
      type="button"
      className={`btn small${loss === null ? ' primary' : confirm ? ' confirm' : ''}`}
      title="Coloca estes discos no agente aqui no site (como no jogo, quem cedeu um disco recebe o antigo do slot)"
      onBlur={() => setConfirm(false)}
      onClick={(e) => {
        e.stopPropagation()
        if (loss !== null && !confirm) return setConfirm(true)
        setConfirm(false)
        equip()
      }}
    >
      {loss === null ? 'Equipar esta build' : confirm ? `Equipar mesmo assim? (${signedPct(loss)} de dano)` : `Equipar (${signedPct(loss)} vs. atual)`}
    </button>
  )
}

function sheetValues(full: Float64Array, b: BaseStats, rupture: boolean): Record<number, number> {
  const s = initialStats(full, b)
  return {
    [F.atk]: s.atk,
    [F.hp]: s.hp,
    [F.def]: s.def,
    [F.crit_]: s.crit_,
    [F.crit_dmg_]: s.crit_dmg_,
    [F.pen_]: s.pen_,
    [F.pen]: s.pen,
    [F.impact]: s.impact,
    [F.anomProf]: s.anomProf,
    [F.anomMas]: s.anomMas,
    [F.enerRegen]: s.enerRegen,
    [F.sheerForce]: rupture ? 0.3 * s.atk + 0.1 * s.hp : 0,
  }
}

function Detail({
  id,
  row,
  best,
  current,
  currentLabel,
  baseStats,
  agentKey,
  rupture,
  anomaly,
  team,
  config,
  weights,
}: {
  id: string
  row: ResultRow
  best: number
  current: ResultRow | null
  currentLabel: 'Atual' | 'Anterior'
  baseStats: BaseStats
  agentKey: string
  rupture: boolean
  anomaly: boolean
  team: Extract<OptimizeOutcome['objective'], { kind: 'team' }> | null
  config: ResolvedRow[]
  weights?: Record<DiscSubKey, number>
}) {
  const [statView, setStatView] = useState<'combat' | 'sheet'>('combat')
  const f = row.detail.finals
  // [rótulo, índice do stat, ícone, é percentual]
  const stats: [string, number, string, 'int' | 'pct' | 'one'][] = [
    ['ATK', F.atk, 'atk', 'int'],
    ['HP', F.hp, 'hp', 'int'],
    ['DEF', F.def, 'def', 'int'],
    ['Taxa Crít.', F.crit_, 'crit_', 'pct'],
    ['Dano Crít.', F.crit_dmg_, 'crit_dmg_', 'pct'],
    ['PEN Ratio', F.pen_, 'pen_', 'pct'],
    ['PEN', F.pen, 'pen', 'int'],
    ['Impacto', F.impact, 'impact', 'int'],
    ['Prof. Anomalia', F.anomProf, 'anomProf', 'int'],
    ['Maestria', F.anomMas, 'anomMas', 'int'],
    ['Regen. Energia', F.enerRegen, 'enerRegen', 'one'],
  ]
  if (rupture) stats.push(['Sheer Force', F.sheerForce, 'sheerForce', 'int'])
  const fmt = (kind: 'int' | 'pct' | 'one', v: number) => (kind === 'pct' ? fmtPct(v) : kind === 'one' ? fmtOne(v) : fmtInt(v))
  // diferença para a build equipada hoje, só quando muda o número que aparece na tela
  const hasBase = Boolean(current && current !== row && current.discs !== row.discs)
  const sheetCur = statView === 'sheet' ? sheetValues(row.detail.full, baseStats, rupture) : null
  const sheetBase = statView === 'sheet' && hasBase ? sheetValues(current!.detail.full, baseStats, rupture) : null
  const valAt = (idx: number) => (sheetCur ? sheetCur[idx] : f[idx])
  const baseAt = (idx: number) => (sheetBase ? sheetBase[idx] : current!.detail.finals[idx])
  const delta = (kind: 'int' | 'pct' | 'one', idx: number) => {
    if (!hasBase) return null
    const d = valAt(idx) - baseAt(idx)
    const eps = kind === 'pct' ? 0.0005 : kind === 'one' ? 0.05 : 0.5
    if (Math.abs(d) < eps) return null
    return (
      <small className={d > 0 ? 'up' : 'down'}>
        {d > 0 ? '+' : '−'}
        {fmt(kind, Math.abs(d))}
      </small>
    )
  }
  const byId = new Map(config.map((r) => [r.id, r]))
  const total = row.detail.total || 1
  const swaps = swapsOf(row.discs, agentKey)

  return (
    <div className="detail rdetail" id={id}>
      <div>
        <div className="rdetail-head">
          <h3>Discos</h3>
          <p>
            {swaps.length === 0
              ? 'Todos já estão equipados neste agente.'
              : `${swaps.length} ${swaps.length === 1 ? 'troca' : 'trocas'} para montar: ${swaps.length === 1 ? 'disco' : 'discos'} ${listPt(swaps.map((d) => d.slotKey))}.`}
          </p>
          {swaps.length > 0 && <EquipButton row={row} current={current} agentKey={agentKey} />}
        </div>
        <div className="rdiscs">
          {row.discs.map((d) => (
            <ResultDisc key={d.id} d={d} agentKey={agentKey} weights={weights} />
          ))}
        </div>
      </div>
      <div className="rdetail-cols">
        <div>
          <div className="rdetail-head">
            <h3>{statView === 'combat' ? 'Stats em combate' : 'Stats na ficha'}</h3>
            <div className="segmented rstat-mode" role="group" aria-label="Modo dos stats">
              <button type="button" aria-pressed={statView === 'combat'} onClick={() => setStatView('combat')}>
                Em combate
              </button>
              <button type="button" aria-pressed={statView === 'sheet'} onClick={() => setStatView('sheet')}>
                Na ficha
              </button>
            </div>
            {hasBase && <p className="rdetail-sub">diferença para a build {currentLabel.toLowerCase()}</p>}
          </div>
          <dl className="statline" style={{ marginTop: 0 }}>
            {stats.map(([k, idx, icon, kind]) => (
              <div key={k}>
                <dt>
                  <StatIcon stat={icon} size={13} />
                  {k}
                </dt>
                <dd>
                  {fmt(kind, valAt(idx))}
                  {delta(kind, idx)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          {team && (
            <div style={{ marginBottom: 14 }}>
              <h3>Valor no time</h3>
              <ul className="buff-list hit-list">
                <li className="hit-total">
                  <span>
                    Dano de {team.carryName}
                    {best > 0 && row.value < best ? `, ${fmtPct(row.value / best - 1)} vs. o 1º` : ''}
                  </span>
                  <span className="val">{fmtInt(row.value)}</span>
                </li>
                {row.ofBench !== undefined && (
                  <li>
                    <span>Nota no time (100% = benchmark)</span>
                    <span className="val">{fmtPct(row.ofBench)}</span>
                  </li>
                )}
              </ul>
            </div>
          )}
          <h3>{team ? 'Dano próprio por golpe' : 'Dano por golpe'}</h3>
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
              <span>Total{!team && best > 0 && row.value < best ? `, ${fmtPct(row.value / best - 1)} vs. o 1º` : ''}</span>
              <span className="val">{fmtInt(row.detail.total)}</span>
            </li>
          </ul>
          {anomaly && <p className="hint">Anomalia não crita (salvo buffs específicos) e escala com Prof. de Anomalia e nível 60.</p>}
        </div>
      </div>
    </div>
  )
}

type Score = ReturnType<typeof scoreBuild>
const rowScore = (r: ResultRow, sc: Score | undefined) => r.ofBench ?? sc?.normalized ?? null
const rowGrade = (r: ResultRow, sc: Score | undefined) => (r.ofBench !== undefined ? gradeOf(r.ofBench, BUILD_GRADES, isVerified(r.discs)) : sc?.grade ?? null)

/**
 * Notas das builds do ranking. Cada nota custa dezenas de milissegundos (a build é comparada com a de benchmark e a
 * perfeita), então o ranking aparece na hora e as notas chegam uma a uma, cada uma numa tarefa separada; a build aberta
 * vem primeiro, depois as outras na ordem.
 */
function useProgressiveScores(outcome: OptimizeOutcome, rows: ResultRow[], priority: number): (Score | undefined)[] {
  const ref = useRef<{ outcome: OptimizeOutcome; cache: ReturnType<typeof newScoreCache>; scores: (Score | undefined)[] } | null>(null)
  if (!ref.current || ref.current.outcome !== outcome || ref.current.scores.length !== rows.length) {
    ref.current = { outcome, cache: newScoreCache(), scores: rows.map(() => undefined) }
  }
  const [tickCount, bump] = useReducer((x: number) => x + 1, 0)
  const st = ref.current
  const pickNext = () => (st.scores[priority] === undefined && priority >= 0 && priority < rows.length ? priority : st.scores.findIndex((x) => x === undefined))
  const next = pickNext()
  useEffect(() => {
    if (next < 0) return
    const id = setTimeout(() => {
      const deadline = performance.now() + 10
      const rec = recommendedFor(outcome.agentKey)
      const teamTerms = outcome.objective.kind === 'team' ? outcome.objective.teamTerms : undefined
      let idx = pickNext()
      while (idx >= 0) {
        const r = rows[idx]
        st.scores[idx] = scoreBuild(outcome.prep, r.discs, st.cache, rec, { verified: isVerified(r.discs), teamTerms })
        if (performance.now() >= deadline) break
        idx = pickNext()
      }
      bump()
    }, 0)
    return () => clearTimeout(id)
  }, [outcome, next, tickCount])
  return st.scores
}

type Col = {
  id: string
  label: string
  title: string
  icon?: React.ReactNode
  /** número da coluna (para ordenar e pintar o mapa de calor); null = sem valor */
  value: (r: ResultRow, i: number) => number | null
  fmt: (v: number) => string
  heat?: boolean
}

/**
 * Ranking em tabela, como a grade de resultados do Fribbels: uma coluna por stat e por golpe, ordenável, com o mapa
 * de calor de cada coluna (mais verde-limão = melhor valor entre as builds da lista).
 */
function ResultsTable({
  rows,
  scores,
  current,
  agentKey,
  anomaly,
  team,
  config,
  selected,
  onSelect,
}: {
  rows: (ResultRow & { label: string })[]
  scores: (Score | undefined)[]
  current: ResultRow | null
  agentKey: string
  anomaly: boolean
  team: Extract<OptimizeOutcome['objective'], { kind: 'team' }> | null
  config: ResolvedRow[]
  selected: number
  onSelect: (i: number) => void
}) {
  const [sort, setSort] = useState<{ id: string; desc: boolean }>({ id: 'total', desc: true })
  const scoredCount = scores.reduce((a, s) => a + (s ? 1 : 0), 0)
  const cols: Col[] = useMemo(() => {
    const byId = new Map(config.map((r) => [r.id, r]))
    const fin = (k: number) => (r: ResultRow) => r.detail.finals[k]
    const stat = (id: string, label: string, title: string, k: number, icon: string, kind: 'int' | 'pct' | 'one'): Col => ({
      id,
      label,
      title,
      icon: <StatIcon stat={icon} size={12} />,
      value: fin(k),
      fmt: kind === 'pct' ? fmtPct : kind === 'one' ? fmtOne : fmtInt,
      heat: true,
    })
    const hitIds = rows[0]?.detail.rows.map((h) => h.id) ?? []
    return [
      { id: 'score', label: 'Nota', title: team ? 'Nota no time (100% = ganho do benchmark)' : 'Nota da build (100% = benchmark)', value: (r, i) => rowScore(r, scores[i]), fmt: fmtPct, heat: true },
      stat('atk', 'ATK', 'ATK em combate', F.atk, 'atk', 'int'),
      stat('hp', 'HP', 'HP em combate', F.hp, 'hp', 'int'),
      stat('def', 'DEF', 'DEF em combate', F.def, 'def', 'int'),
      stat('cr', 'Tx. Crít.', 'Taxa Crít. em combate', F.crit_, 'crit_', 'pct'),
      stat('cd', 'D. Crít.', 'Dano Crít. em combate', F.crit_dmg_, 'crit_dmg_', 'pct'),
      stat('penr', 'PEN%', 'PEN Ratio', F.pen_, 'pen_', 'pct'),
      stat('pen', 'PEN', 'PEN', F.pen, 'pen', 'int'),
      ...(team ? [stat('imp', 'Impacto', 'Impacto em combate', F.impact, 'impact', 'int'), stat('er', 'Regen.', 'Regeneração de Energia em combate', F.enerRegen, 'enerRegen', 'one')] : []),
      ...(anomaly ? [stat('ap', 'Prof. An.', 'Proficiência de Anomalia', F.anomProf, 'anomProf', 'int'), stat('am', 'Maestria', 'Maestria de Anomalia', F.anomMas, 'anomMas', 'int')] : []),
      ...hitIds.map((id, j): Col => {
        const cfg = byId.get(id)
        const elemental = cfg && (cfg.kind === 'anomaly' || cfg.kind === 'disorder')
        return {
          id: `hit-${id}`,
          label: rows[0].detail.rows[j].label,
          title: `Dano de ${rows[0].detail.rows[j].label}`,
          icon: cfg ? elemental ? <ElementIcon attr={cfg.attribute} size={14} /> : <img src={skillIcon(cfg.damageType)} alt="" width={15} height={15} className="ico" /> : undefined,
          value: (r) => r.detail.rows.find((h) => h.id === id)?.total ?? null,
          fmt: fmtInt,
          heat: true,
        }
      }),
      { id: 'total', label: team ? 'Atacante' : 'Total', title: team ? `Dano do combo de ${team.carryName} com os buffs deste agente (Valor no time)` : 'Dano total do combo', value: (r) => r.value, fmt: fmtInt, heat: true },
      {
        id: 'vs',
        label: 'vs. atual',
        title: 'Dano em relação à build equipada hoje',
        value: (r) => (current && current.value > 0 ? r.value / current.value - 1 : null),
        fmt: signedPct,
      },
      { id: 'swaps', label: 'Trocas', title: 'Discos que o agente ainda não tem equipados', value: (r) => swapsOf(r.discs, agentKey).length, fmt: (v) => String(v) },
    ]
  }, [rows, config, team, anomaly, current, agentKey, scores, scoredCount])
  // faixa de cada coluna para o mapa de calor
  const range = useMemo(() => {
    const m = new Map<string, [number, number]>()
    for (const c of cols) {
      if (!c.heat) continue
      const vs = rows.map((r, i) => c.value(r, i)).filter((v): v is number => v !== null && Number.isFinite(v))
      if (vs.length) m.set(c.id, [Math.min(...vs), Math.max(...vs)])
    }
    return m
  }, [cols, rows])
  const sortCol = cols.find((c) => c.id === sort.id) ?? cols[cols.length - 3]
  const order = useMemo(
    () =>
      rows
        .map((r, i) => ({ r, i, v: sortCol.value(r, i) }))
        .sort((a, b) => {
          const av = a.v ?? -Infinity
          const bv = b.v ?? -Infinity
          return (sort.desc ? bv - av : av - bv) || a.i - b.i
        }),
    [rows, sortCol, sort.desc],
  )

  return (
    <div className="rtable-wrap">
      <table className="rtable">
        <thead>
          <tr>
            <th scope="col" className="c-rank">
              #
            </th>
            <th scope="col" className="c-sets">
              Sets
            </th>
            {cols.map((c) => (
              <th key={c.id} scope="col" aria-sort={sort.id === c.id ? (sort.desc ? 'descending' : 'ascending') : undefined}>
                <button type="button" title={c.title} onClick={() => setSort(sort.id === c.id ? { id: c.id, desc: !sort.desc } : { id: c.id, desc: c.id !== 'swaps' })}>
                  {c.icon}
                  <span>{c.label}</span>
                  <i aria-hidden>{sort.id === c.id ? (sort.desc ? '▼' : '▲') : ''}</i>
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {order.map(({ r, i }) => {
            const sets = setsOf(r.discs)
            const isCurrent = r.label === 'Atual' || r.label === 'Anterior'
            return (
              <tr
                key={r.label}
                className={`${i === selected ? 'sel' : ''}${isCurrent ? ' current' : ''}`}
                tabIndex={0}
                onClick={() => onSelect(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelect(i)
                  }
                }}
              >
                <td className="c-rank">{r.label}</td>
                <td className="c-sets" title={setSummary(r.discs)}>
                  <span className="rsets">
                    {sets.four && (
                      <span className="rset">
                        <SetIcon setKey={sets.four} size={22} decorative />
                        <small>4</small>
                      </span>
                    )}
                    {sets.two.map((k) => (
                      <span key={k} className="rset">
                        <SetIcon setKey={k} size={22} decorative />
                        <small>2</small>
                      </span>
                    ))}
                  </span>
                </td>
                {cols.map((c) => {
                  const v = c.value(r, i)
                  const rg = range.get(c.id)
                  const t = v !== null && rg && rg[1] > rg[0] ? (v - rg[0]) / (rg[1] - rg[0]) : null
                  return (
                    <td
                      key={c.id}
                      className={`${c.id === 'total' ? 'c-total' : ''}${c.id === 'vs' && v !== null ? (v > 0.0005 ? ' up' : v < -0.0005 ? ' down' : '') : ''}`}
                      style={t !== null ? { ['--t' as string]: t } : undefined}
                      data-heat={t !== null ? '' : undefined}
                    >
                      {v === null ? (c.id === 'score' ? <span className="grade grade-s grade-pending" aria-hidden /> : '—') : c.fmt(v)}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function SideBySideCompare({
  rows,
  aIdx,
  bIdx,
  onChangeA,
  onChangeB,
  onSwap,
  onClose,
  agentKey,
  rupture,
  anomaly,
  team,
}: {
  rows: (ResultRow & { label: string })[]
  aIdx: number
  bIdx: number
  onChangeA: (i: number) => void
  onChangeB: (i: number) => void
  onSwap: () => void
  onClose: () => void
  agentKey: string
  rupture: boolean
  anomaly: boolean
  team: { carryName: string } | null
}) {
  const a = rows[aIdx]
  const b = rows[bIdx]
  if (!a || !b) return null
  const diff = a.value > 0 ? b.value / a.value - 1 : 0
  const swapsA = swapsOf(a.discs, agentKey).length
  const swapsB = swapsOf(b.discs, agentKey).length
  const fa = a.detail.finals
  const fb = b.detail.finals

  const statRows: { label: string; stat: string; aVal: number; bVal: number; fmt: (n: number) => string; pct?: boolean }[] = [
    { label: 'ATK', stat: 'atk', aVal: fa[F.atk], bVal: fb[F.atk], fmt: fmtInt },
    ...(rupture ? [{ label: 'Sheer Force', stat: 'sheerForce', aVal: fa[F.sheerForce], bVal: fb[F.sheerForce], fmt: fmtInt }] : []),
    { label: 'HP', stat: 'hp', aVal: fa[F.hp], bVal: fb[F.hp], fmt: fmtInt },
    { label: 'DEF', stat: 'def', aVal: fa[F.def], bVal: fb[F.def], fmt: fmtInt },
    { label: 'Taxa Crít.', stat: 'crit_', aVal: fa[F.crit_], bVal: fb[F.crit_], fmt: fmtPct, pct: true },
    { label: 'Dano Crít.', stat: 'crit_dmg_', aVal: fa[F.crit_dmg_], bVal: fb[F.crit_dmg_], fmt: fmtPct, pct: true },
    { label: 'PEN Ratio', stat: 'pen_', aVal: fa[F.pen_], bVal: fb[F.pen_], fmt: fmtPct, pct: true },
    { label: 'PEN', stat: 'pen', aVal: fa[F.pen], bVal: fb[F.pen], fmt: fmtInt },
    ...(anomaly ? [{ label: 'Prof. Anomalia', stat: 'anomProf', aVal: fa[F.anomProf], bVal: fb[F.anomProf], fmt: fmtInt }] : []),
    { label: 'Impacto', stat: 'impact', aVal: fa[F.impact], bVal: fb[F.impact], fmt: fmtInt },
    { label: 'Regen. Energia', stat: 'enerRegen', aVal: fa[F.enerRegen], bVal: fb[F.enerRegen], fmt: fmtOne },
  ]

  const aBySlot = new Map(a.discs.map((d) => [d.slotKey, d]))
  const bBySlot = new Map(b.discs.map((d) => [d.slotKey, d]))
  const changedSlots = (['1', '2', '3', '4', '5', '6'] as const).filter((s) => aBySlot.get(s)?.id !== bBySlot.get(s)?.id)

  return (
    <section className="sbs-compare" aria-label="Comparação lado a lado de builds">
      <div className="sbs-head">
        <h3>Comparação lado a lado</h3>
        <div className="sbs-pickers">
          <label className="sbs-pick">
            <span>Build A</span>
            <select value={aIdx} onChange={(e) => onChangeA(Number(e.target.value))}>
              {rows.map((r, i) => (
                <option key={r.label} value={i}>
                  {r.label === 'Atual' || r.label === 'Anterior' ? r.label : `#${r.label}`} · {fmtInt(r.value)}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="btn small" onClick={onSwap} title="Inverter Build A e Build B" aria-label="Inverter Build A e Build B">
            ⇄
          </button>
          <label className="sbs-pick">
            <span>Build B</span>
            <select value={bIdx} onChange={(e) => onChangeB(Number(e.target.value))}>
              {rows.map((r, i) => (
                <option key={r.label} value={i}>
                  {r.label === 'Atual' || r.label === 'Anterior' ? r.label : `#${r.label}`} · {fmtInt(r.value)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <button type="button" className="btn ghost small" onClick={onClose} aria-label="Fechar comparação">
          ✕
        </button>
      </div>

      <div className="sbs-summary">
        <div className="sbs-card">
          <span className="sbs-tag">A · {a.label === 'Atual' || a.label === 'Anterior' ? a.label : `#${a.label}`}</span>
          <strong>{fmtInt(a.value)}</strong>
          <small>{setSummary(a.discs)}</small>
          <small className="muted">
            {team ? `Valor no time (${team.carryName})` : 'Dano do combo'} · {swapsA === 0 ? 'já equipada' : `${swapsA} ${swapsA === 1 ? 'troca' : 'trocas'}`}
          </small>
        </div>
        <div className={`sbs-delta${diff > 0.0005 ? ' pos' : diff < -0.0005 ? ' neg' : ''}`}>
          <b>{Math.abs(diff) < 0.0005 ? '0,0%' : signedPct(diff)}</b>
          <small>B vs. A</small>
          <small className="muted">
            {changedSlots.length} {changedSlots.length === 1 ? 'disco diferente' : 'discos diferentes'}
          </small>
        </div>
        <div className="sbs-card">
          <span className="sbs-tag">B · {b.label === 'Atual' || b.label === 'Anterior' ? b.label : `#${b.label}`}</span>
          <strong>{fmtInt(b.value)}</strong>
          <small>{setSummary(b.discs)}</small>
          <small className="muted">
            {team ? `Valor no time (${team.carryName})` : 'Dano do combo'} · {swapsB === 0 ? 'já equipada' : `${swapsB} ${swapsB === 1 ? 'troca' : 'trocas'}`}
          </small>
        </div>
      </div>

      <div className="sbs-grid">
        <table className="sbs-table">
          <thead>
            <tr>
              <th scope="col">Stat (combate)</th>
              <th scope="col" className="num">
                A
              </th>
              <th scope="col" className="num">
                B
              </th>
              <th scope="col" className="num">
                Δ (B − A)
              </th>
            </tr>
          </thead>
          <tbody>
            {statRows.map((row) => {
              const d = row.bVal - row.aVal
              const eps = row.pct ? 5e-4 : 0.5
              const cls = d > eps ? 'pos' : d < -eps ? 'neg' : 'muted'
              const deltaText = Math.abs(d) <= eps ? '—' : `${d > 0 ? '+' : '−'}${row.fmt(Math.abs(d))}`
              return (
                <tr key={row.label}>
                  <td>
                    <StatIcon stat={row.stat} size={13} /> {row.label}
                  </td>
                  <td className="num">{row.fmt(row.aVal)}</td>
                  <td className="num">{row.fmt(row.bVal)}</td>
                  <td className={`num ${cls}`}>{deltaText}</td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <div className="sbs-slots">
          <h4>Diferença por slot</h4>
          <ul>
            {(['1', '2', '3', '4', '5', '6'] as const).map((slot) => {
              const da = aBySlot.get(slot)
              const db = bBySlot.get(slot)
              const same = da?.id === db?.id
              return (
                <li key={slot} className={same ? 'same' : 'diff'}>
                  <span className="sbs-slot-num">{slot}</span>
                  {same && da ? (
                    <span className="sbs-same-txt">
                      Mesmo disco: <b>{SET_BY_KEY[da.setKey]?.name ?? da.setKey}</b> ({MAIN_LABELS[da.mainStatKey]})
                    </span>
                  ) : (
                    <span className="sbs-diff-txt">
                      <span>
                        <small>A:</small> {da ? `${SET_ABBR[da.setKey] ?? da.setKey} · ${MAIN_LABELS[da.mainStatKey]}` : '—'}
                      </span>
                      <span aria-hidden>→</span>
                      <span>
                        <small>B:</small> <b>{db ? `${SET_ABBR[db.setKey] ?? db.setKey} · ${MAIN_LABELS[db.mainStatKey]}` : '—'}</b>
                      </span>
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function Results({ outcome }: { outcome: OptimizeOutcome }) {
  // a build aberta mostra os discos, os stats e o dano por golpe logo abaixo da linha; -1 fecha todas
  const [selected, setSelected] = useState(0)
  const [compareOpen, setCompareOpen] = useState(false)
  const [compareA, setCompareA] = useState(0)
  const [compareB, setCompareB] = useState(1)
  const { results, current, agentKey } = outcome
  const best = results[0]?.value ?? 0
  const rupture = outcome.prep.config.rupture
  const anomaly = outcome.prep.config.rows.some((r) => r.kind === 'anomaly' || r.kind === 'disorder')
  const team = outcome.objective.kind === 'team' ? outcome.objective : null
  // onde cada disco está agora: a build pode ter sido equipada no site depois da busca (as trocas e etiquetas acompanham)
  const live = useStore((s) => s.discs)
  const liveLoc = useMemo(() => new Map(live.map((d) => [d.id, d.location])), [live])
  const currentStillEquipped = current ? current.discs.every((d) => (liveLoc.get(d.id) ?? d.location) === agentKey) : true
  const currentLabel: 'Atual' | 'Anterior' = currentStillEquipped ? 'Atual' : 'Anterior'
  const all = useMemo(() => {
    const relocate = (r: ResultRow): ResultRow => {
      if (r.discs.every((d) => (liveLoc.get(d.id) ?? d.location) === d.location)) return r
      return { ...r, discs: r.discs.map((d) => (liveLoc.has(d.id) && liveLoc.get(d.id) !== d.location ? { ...d, location: liveLoc.get(d.id)! } : d)) }
    }
    const rows: (ResultRow & { label: string })[] = results.map((r, i) => ({ ...relocate(r), label: String(i + 1) }))
    return current ? [...rows, { ...relocate(current), label: currentLabel }] : rows
  }, [results, current, liveLoc, currentLabel])
  const scores = useProgressiveScores(outcome, all, selected)
  const [mode, setModeState] = useState<'list' | 'table'>(() => {
    try {
      // como no Fribbels, a tabela é o padrão; a lista fica para quem escolheu ela
      return localStorage.getItem('results:mode') === 'list' ? 'list' : 'table'
    } catch {
      return 'table'
    }
  })
  const setMode = (m: 'list' | 'table') => {
    setModeState(m)
    try {
      localStorage.setItem('results:mode', m)
    } catch {
      /* sem armazenamento: só não lembra */
    }
  }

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

  const gain = current && current.value > 0 ? best / current.value - 1 : null
  const bestSwaps = swapsOf(all[0].discs, agentKey).length
  const focusRow = (li: Element | null) => (li?.querySelector('.track') as HTMLElement | null)?.focus()
  const safeA = Math.min(compareA, Math.max(0, all.length - 1))
  const safeB = Math.min(compareB, Math.max(0, all.length - 1))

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
      {gain !== null && (
        <div className={`gain${gain > 0.0005 ? '' : ' flat'}`}>
          {gain > 0.0005 ? (
            <>
              <b>{signedPct(gain)}</b>
              <span>
                <strong>de dano sobre a build atual</strong>
                <small>
                  A melhor combinação pede {bestSwaps} {bestSwaps === 1 ? 'troca' : 'trocas'} de disco. As peças a trocar têm um ponto verde-limão no ranking.
                </small>
              </span>
            </>
          ) : outcome.cancelled ? (
            <>
              <b>…</b>
              <span>
                <strong>A busca parou antes de passar a build atual</strong>
                <small>Até onde ela chegou, nada superou a build equipada. Deixe a busca terminar para ter certeza.</small>
              </span>
            </>
          ) : (
            <>
              <b>✓</b>
              <span>
                <strong>A build atual já é a melhor</strong>
                <small>Nenhuma combinação do inventário passa a que está equipada, com este combo e estes filtros.</small>
              </span>
            </>
          )}
        </div>
      )}
      {team && (
        <p className="hint" role="note">
          Objetivo: Valor no time. O ranking mede o dano de <b>{team.carryName}</b> com os buffs deste agente, nos {team.finalists} melhores candidatos da busca (o mesmo
          número do Valor no time da avaliação).
        </p>
      )}
      <div className="results-mode">
        <div className="segmented" role="group" aria-label="Ver resultados como">
          <button type="button" aria-pressed={mode === 'list'} onClick={() => setMode('list')}>
            Lista
          </button>
          <button type="button" aria-pressed={mode === 'table'} onClick={() => setMode('table')}>
            Tabela
          </button>
        </div>
        {all.length >= 2 && (
          <button
            type="button"
            className={`btn small${compareOpen ? ' primary' : ''}`}
            aria-pressed={compareOpen}
            onClick={() => {
              if (!compareOpen) {
                setCompareA(selected >= 0 && selected < all.length ? selected : 0)
                const other = current ? all.length - 1 : selected === 0 ? 1 : 0
                setCompareB(other === (selected >= 0 ? selected : 0) ? (other === 0 ? 1 : 0) : other)
              }
              setCompareOpen((v) => !v)
            }}
          >
            {compareOpen ? 'Ocultar comparação' : 'Comparar builds'}
          </button>
        )}
        <span className="muted">{mode === 'table' ? 'Clique num título para ordenar e numa linha para abrir a build. Nota: 100% = build de benchmark.' : 'Clique numa build para ver discos, trocas e stats.'}</span>
      </div>
      {compareOpen && all.length >= 2 && (
        <SideBySideCompare
          rows={all}
          aIdx={safeA}
          bIdx={safeB}
          onChangeA={setCompareA}
          onChangeB={setCompareB}
          onSwap={() => {
            setCompareA(safeB)
            setCompareB(safeA)
          }}
          onClose={() => setCompareOpen(false)}
          agentKey={agentKey}
          rupture={rupture}
          anomaly={anomaly}
          team={team}
        />
      )}
      {mode === 'table' ? (
        <>
          <ResultsTable
            rows={all}
            scores={scores}
            current={current}
            agentKey={agentKey}
            anomaly={anomaly}
            team={team}
            config={outcome.prep.config.rows}
            selected={selected}
            onSelect={(i) => setSelected(i === selected ? -1 : i)}
          />
          {all[selected] && (
            <Detail
              id={`build-${all[selected].label}`}
              row={all[selected]}
              best={best}
              current={current}
              currentLabel={currentLabel}
              baseStats={outcome.prep.config.base}
              agentKey={agentKey}
              rupture={rupture}
              anomaly={anomaly}
              team={team}
              config={outcome.prep.config.rows}
              weights={scores[selected]?.weights}
            />
          )}
        </>
      ) : (
      <ol className="tracks" aria-label="Builds encontradas">
        {all.map((r, i) => {
          const open = i === selected
          const isCurrent = r.label === 'Atual' || r.label === 'Anterior'
          const swaps = swapsOf(r.discs, agentKey).length
          const vsCurrent = current && !isCurrent && current.value > 0 ? r.value / current.value - 1 : null
          const scVal = rowScore(r, scores[i])
          const grVal = rowGrade(r, scores[i])
          return (
            <li key={r.label} className={`track-item${open ? ' open' : ''}`}>
              <div
                className="track"
                role="button"
                tabIndex={0}
                aria-expanded={open}
                aria-controls={open ? `build-${r.label}` : undefined}
                onClick={() => setSelected(open ? -1 : i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelected(open ? -1 : i)
                  }
                  const li = e.currentTarget.parentElement
                  if (e.key === 'ArrowDown' && li?.nextElementSibling) {
                    e.preventDefault()
                    focusRow(li.nextElementSibling)
                  } else if (e.key === 'ArrowUp' && li?.previousElementSibling) {
                    e.preventDefault()
                    focusRow(li.previousElementSibling)
                  }
                }}
              >
                <div className={`rank${isCurrent ? ' current' : ''}`}>{r.label}</div>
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
                    {team && (
                      <li title="Impacto">
                        <StatIcon stat="impact" size={13} />
                        <span className="sr-only">Impacto </span>
                        {fmtInt(r.detail.finals[F.impact])}
                      </li>
                    )}
                    {team && (
                      <li title="Regen. Energia">
                        <StatIcon stat="enerRegen" size={13} />
                        <span className="sr-only">Regen. Energia </span>
                        {fmtOne(r.detail.finals[F.enerRegen])}
                      </li>
                    )}
                    {anomaly && (
                      <li title="Prof. de Anomalia">
                        <StatIcon stat="anomProf" size={13} />
                        <span className="sr-only">Prof. de Anomalia </span>
                        {fmtInt(r.detail.finals[F.anomProf])}
                      </li>
                    )}
                    {scVal !== null && <li className="tchip-score">Nota {fmtPct(scVal)}</li>}
                    {vsCurrent !== null && Math.abs(vsCurrent) > 0.0005 && (
                      <li className={vsCurrent > 0 ? 'tchip-up' : 'tchip-down'} title={`Dano em relação à build ${currentLabel.toLowerCase()}`}>
                        {signedPct(vsCurrent)} vs. {currentLabel.toLowerCase()}
                      </li>
                    )}
                    {!isCurrent && (
                      <li className="tchip-swaps" title="Discos que este agente ainda não tem equipados">
                        {swaps === 0 ? 'já equipada' : `${swaps} ${swaps === 1 ? 'troca' : 'trocas'}`}
                      </li>
                    )}
                  </ul>
                </div>
                <div className="track-end">
                  {grVal ? <GradeBadge grade={grVal} size="s" /> : <span className="grade grade-s grade-pending" aria-hidden />}
                  <DiscStrip discs={r.discs} agentKey={agentKey} />
                  <span className="track-caret" aria-hidden>
                    ▾
                  </span>
                </div>
              </div>
              {open && (
                <Detail
                  id={`build-${r.label}`}
                  row={r}
                  best={best}
                  current={current}
                  currentLabel={currentLabel}
                  baseStats={outcome.prep.config.base}
                  agentKey={agentKey}
                  rupture={rupture}
                  anomaly={anomaly}
                  team={team}
                  config={outcome.prep.config.rows}
                  weights={scores[i]?.weights}
                />
              )}
            </li>
          )
        })}
      </ol>
      )}
    </>
  )
}
