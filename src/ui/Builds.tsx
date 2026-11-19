import { type CSSProperties, type KeyboardEvent, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { compareMindscapes, type MindscapeRow } from '../app/mindscapeCompare'
import { prepareWengineEvaluator, wengineOptions, wengineRow, type WengineRow } from '../app/wengineCompare'
import { equippedAgents, type Evaluation, evaluateAgentCached, evaluationKey, peekEvaluation, stateFor } from '../app/evaluate'
import { kitFor } from '../app/optimize'
import { agentAccent, agentPortrait } from '../games/zzz/assets'
import { F } from '../games/zzz/calc'
import { AGENT_BY_KEY, ATTRIBUTE_LABELS, WENGINE_BY_KEY } from '../games/zzz/data'
import { DISC_MAX_LEVEL, MAIN_LABELS, mainStatValue, SUB_LABELS, subStatValue, SUB_ROLL } from '../games/zzz/discs'
import { attrDmgKey, IDX } from '../games/zzz/layout'
import { accountProgress } from '../games/zzz/level'
import { type CompositeAxis, prydwenEntry, type TargetItem } from '../games/zzz/prydwenScore'
import { BUILD_GRADES, type DiscScore, gradeOf, MAIN_EQUIVALENT, BENCH_EFFICIENCY, BENCH_USEFUL_ROLLS, ROLLS_PER_DISC, type SetCombo } from '../games/zzz/score'

import { SET_BY_KEY } from '../games/zzz/sets'
import { DISC_SLOTS, DISC_SUB_KEYS, type DiscMainKey, type DiscSubKey } from '../games/zzz/types'
import { type AppState, useStore } from '../state/store'
import { ProgressPicker } from './AgentPanel'
import { AgentPicker } from './AgentPicker'
import { NumberField } from './NumberField'
import { TeamRow } from './Scenario'
import { WenginePicker } from './WenginePicker'
import { AgentIcon, AgentTags, ElementIcon, GradeBadge, RankIcon, SetIcon, SpecialtyIcon, StatIcon, WengineIcon } from './Art'
import { ATTRIBUTE_COLOR, fmtDmg, fmtInt, fmtOne, fmtPct, fmtStat } from './format'
import { progressText } from './progress'
import { STUN_PRESETS } from '../games/zzz/stun'
import { Inventory } from './Inventory'
import { openDiscsFor } from './DiscsPage'
import { KitPanel } from './KitPanel'
import { toast } from './Toaster'
import { downloadBuildCardPng } from './BuildCardExport'
import { normSearch } from '../hub/text'

/** A barra vai até 200% (perfeição), com marca no benchmark (100%). */
const METER_MAX = 2

const isPct = (k: string) => k.endsWith('_')
const fmtVal = (k: string, v: number) => (isPct(k) ? fmtPct(v) : fmtInt(v))

function formatBuildSummary(ev: Evaluation): string {
  const agent = AGENT_BY_KEY[ev.agentKey]
  const wengine = ev.wengineKey ? WENGINE_BY_KEY[ev.wengineKey] : null
  const m = ev.progress?.mindscape ?? 0
  const r = ev.progress?.wenginePhase ?? 1
  const lines: string[] = []
  const weaponText = wengine ? `${wengine.name} (R${r})` : 'Sem W-Engine'
  lines.push(`${agent?.name ?? ev.agentKey} · M${m} · ${weaponText}`)
  if (ev.score) {
    const overall = ev.composite?.overall ?? ev.score.normalized
    const grade = ev.composite?.grade ?? ev.score.grade
    const metric = ev.teamValue
      ? `Valor no time (${ev.teamValue.carryName}): ${fmtDmg(ev.teamValue.player)} (+${fmtPct(ev.teamValue.gainPlayer)})`
      : `Dano do combo: ${fmtDmg(ev.score.value)}`
    lines.push(`Nota: ${grade} (${fmtPct(overall)}) · ${metric}`)
    const setParts: string[] = []
    if (ev.score.sameSets.sets.four) setParts.push(`4p ${SET_BY_KEY[ev.score.sameSets.sets.four]?.name ?? ev.score.sameSets.sets.four}`)
    for (const t of ev.score.sameSets.sets.two) setParts.push(`2p ${SET_BY_KEY[t]?.name ?? t}`)
    lines.push(`Sets: ${setParts.length ? setParts.join(' + ') : 'Sem bônus de set'}`)
  }
  if (ev.detail) {
    const f = ev.detail.finals
    const stats: string[] = [`ATK ${fmtInt(f[F.atk])}`]
    if (agent?.specialty === 'rupture' || agent?.specialty === 'defense') stats.push(`HP ${fmtInt(f[F.hp])}`)
    if (agent?.specialty === 'defense' || agent?.specialty === 'armorer') stats.push(`DEF ${fmtInt(f[F.def])}`)
    if (agent?.specialty === 'anomaly') {
      stats.push(`Prof. Anomalia ${fmtInt(f[F.anomProf])}`, `Maestria ${fmtInt(f[F.anomMas])}`)
    } else {
      stats.push(`Taxa Crít. ${fmtPct(f[F.crit_])}`, `Dano Crít. ${fmtPct(f[F.crit_dmg_])}`)
    }
    if (agent?.specialty === 'stun') stats.push(`Impacto ${fmtInt(f[F.impact])}`)
    lines.push(`Stats (combate): ${stats.join(' · ')}`)
  }
  if (ev.discs.length) {
    lines.push('Drive Discs:')
    for (const slot of DISC_SLOTS) {
      const d = ev.discs.find((x) => x.slotKey === slot)
      if (!d) {
        lines.push(`  [${slot}] Vazio`)
        continue
      }
      const setName = SET_BY_KEY[d.setKey]?.name ?? d.setKey
      const subs = d.substats.map((s) => `${SUB_LABELS[s.key]} ${fmtVal(s.key, subStatValue(d.rarity, s.key, s.upgrades))}`).join(', ')
      lines.push(`  [${slot}] ${setName} (${d.rarity} +${d.level}) · ${MAIN_LABELS[d.mainStatKey]} | ${subs || 'sem substats'}`)
    }
  }
  return lines.join('\n')
}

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

/** Agente ainda sem nota calculada: o retrato e o W-Engine já aparecem; o resto espera a conta. */
function pendingEvaluation(state: AppState, agentKey: string): Evaluation {
  const s = stateFor(state, agentKey)
  return {
    agentKey,
    wengineKey: s.wengineKey,
    discs: [],
    detail: null,
    initial: null,
    anomaly: null,
    energy: null,
    stun: null,
    teamValues: [],
    teamValue: null,
    score: null,
    composite: null,
    error: null,
    teamMode: true,
    rowCount: (s.rowsByAgent[agentKey] ?? []).length,
    progress: state.progressByAgent[agentKey] ?? null,
    kit: kitFor(s),
  }
}

/**
 * Avaliações da lista de agentes: as que já estão no cache aparecem na hora; as que faltam são calculadas uma por vez,
 * cada uma numa tarefa separada, para a página continuar respondendo (na primeira carga são vários agentes).
 */
function useRosterEvals(state: AppState, roster: string[]): RosterEntry[] {
  const [tickCount, bump] = useReducer((x: number) => x + 1, 0)
  const keysSig = roster.map((k) => `${k}:${evaluationKey(state, k)}`).join('||')
  const entries = useMemo(() => roster.map((k) => ({ agentKey: k, ev: peekEvaluation(state, k) ?? null })), [keysSig, tickCount])
  const missing = entries.filter((e) => !e.ev).map((e) => e.agentKey)
  useEffect(() => {
    if (!missing.length) return
    const id = setTimeout(() => {
      const deadline = performance.now() + 10
      const cur = useStore.getState()
      for (const k of missing) {
        evaluateAgentCached(cur, k)
        if (performance.now() >= deadline) break
      }
      bump()
    }, 0)
    return () => clearTimeout(id)
  }, [keysSig, missing.length])
  return entries
}

interface RosterEntry {
  agentKey: string
  ev: Evaluation | null
}

type RosterSort = 'default' | 'score-desc' | 'score-asc' | 'name'

function Roster({ evals, selected, onSelect }: { evals: RosterEntry[]; selected: string; onSelect: (k: string) => void }) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<RosterSort>('default')

  const visible = useMemo(() => {
    const q = normSearch(query)
    let list = q
      ? evals.filter(({ agentKey }) => {
          const a = AGENT_BY_KEY[agentKey]
          const hay = normSearch(`${a?.name ?? agentKey} ${a ? ATTRIBUTE_LABELS[a.attribute] : ''}`)
          return hay.includes(q)
        })
      : [...evals]
    if (sort === 'score-desc') {
      list.sort((a, b) => (b.ev?.composite?.overall ?? b.ev?.score?.normalized ?? -1) - (a.ev?.composite?.overall ?? a.ev?.score?.normalized ?? -1))
    } else if (sort === 'score-asc') {
      list.sort((a, b) => (a.ev?.composite?.overall ?? a.ev?.score?.normalized ?? 99) - (b.ev?.composite?.overall ?? b.ev?.score?.normalized ?? 99))
    } else if (sort === 'name') {
      list.sort((a, b) => (AGENT_BY_KEY[a.agentKey]?.name ?? a.agentKey).localeCompare(AGENT_BY_KEY[b.agentKey]?.name ?? b.agentKey))
    }
    return list
  }, [evals, query, sort])

  return (
    <section className="section roster-section" aria-labelledby="roster-title">
      <h2 id="roster-title">
        Agentes <small>{evals.length ? `${evals.length} com discos` : 'nenhum com discos'}</small>
      </h2>
      {evals.length >= 2 && (
        <div className="roster-tools">
          <input
            type="search"
            className="roster-search"
            placeholder="Filtrar agente…"
            aria-label="Filtrar agentes com discos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select
            className="roster-sort"
            aria-label="Ordenar agentes"
            value={sort}
            onChange={(e) => setSort(e.target.value as RosterSort)}
          >
            <option value="default">Ordem padrão</option>
            <option value="score-desc">Maior nota</option>
            <option value="score-asc">Menor nota</option>
            <option value="name">Nome (A–Z)</option>
          </select>
        </div>
      )}
      {evals.length > 0 && (
        visible.length > 0 ? (
          <ul className="roster">
            {visible.map(({ agentKey: key, ev: e }) => {
              const agent = AGENT_BY_KEY[key]
              return (
                <li key={key}>
                  <button
                    type="button"
                    className="roster-item"
                    aria-pressed={key === selected}
                    onClick={() => onSelect(key)}
                    style={{ ['--accent' as string]: agentAccent(key) }}
                  >
                    <span className="roster-avatar" style={{ ['--el' as string]: ATTRIBUTE_COLOR[agent?.attribute ?? ''] }}>
                      <AgentIcon agentKey={key} size={44} decorative />
                      {agent && (
                        <span className="roster-el">
                          <ElementIcon attr={agent.attribute} size={16} />
                        </span>
                      )}
                    </span>
                    <span className="roster-name">
                      <span className="roster-title">
                        {agent?.name ?? key}
                        {agent && <SpecialtyIcon spec={agent.specialty} size={14} title />}
                      </span>
                      <small title={e?.score && !e.score.verified ? 'Discos não verificados (fora do UID)' : undefined}>
                        {!e ? 'calculando…' : e.score ? `${fmtPct(e.composite?.overall ?? e.score.normalized)}${e.score.verified ? '' : ' · não verificado'}` : '—'}
                      </small>
                    </span>
                    {!e ? <span className="grade grade-s grade-pending" aria-hidden /> : e.score && <GradeBadge grade={e.composite?.grade ?? e.score.grade} size="s" />}
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="hint" style={{ margin: '8px 0 0' }}>
            Nenhum agente encontrado para “{query}”.
          </p>
        )
      )}
      <div style={{ marginTop: evals.length ? 12 : 0 }}>
        <AgentPicker label="Ver outro agente" value={selected} onChange={(k) => k && onSelect(k)} highlight={new Set(evals.map((e) => e.agentKey))} />
      </div>
    </section>
  )
}

function Portrait({ ev, onPrev, onNext, roster }: { ev: Evaluation; onPrev?: () => void; onNext?: () => void; roster?: string[] }) {
  const agent = AGENT_BY_KEY[ev.agentKey]
  const setWengine = useStore((s) => s.setWengine)
  const [exporting, setExporting] = useState(false)
  const wengine = ev.wengineKey ? WENGINE_BY_KEY[ev.wengineKey] : null
  const src = agentPortrait(ev.agentKey)
  const prog = progressText(ev.progress)
  const real = useStore((s) => s.profile?.real?.[ev.agentKey])
  const notMax = real && (real.level < 60 || real.core < 6 || (real.wengineLevel !== null && real.wengineLevel < 60))
  const swipe = useRef<{ x: number; y: number } | null>(null)
  return (
    <div
      className="sc-portrait"
      style={{ ['--el' as string]: ATTRIBUTE_COLOR[agent.attribute] }}
      onTouchStart={(e) => {
        const t = e.touches[0]
        swipe.current = (e.target as HTMLElement).closest('button, select, input, .sc-wengine') ? null : { x: t.clientX, y: t.clientY }
      }}
      onTouchEnd={(e) => {
        const from = swipe.current
        swipe.current = null
        if (!from || !onPrev || !onNext) return
        const t = e.changedTouches[0]
        const dx = t.clientX - from.x
        const dy = t.clientY - from.y
        // arrastar o retrato de lado troca de agente; arrasto mais vertical é rolagem da página
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.8) (dx < 0 ? onNext : onPrev)()
      }}
    >
      {src && <img src={src} alt="" className="sc-portrait-img" decoding="async" />}
      {onPrev && onNext && (
        <div className="sc-nav">
          <button type="button" onClick={onPrev} aria-label="Agente anterior" title="Agente anterior (←)">
            ❮
          </button>
          <button type="button" onClick={onNext} aria-label="Próximo agente" title="Próximo agente (→)">
            ❯
          </button>
        </div>
      )}
      <div className="sc-portrait-info">
        <p className="sc-tags">
          <AgentTags agent={agent} />
        </p>
        <h2 className="sc-name">{agent.name}</h2>
        <p className="sc-level">{prog.agent}</p>
        <div className="sc-portrait-actions">
          <a className="btn small guide-link-btn" href={`#/zzz/agentes/${ev.agentKey.toLowerCase()}`}>
            Ver guia →
          </a>
          {ev.score && ev.detail && (
            <>
              <button
                type="button"
                className="btn small"
                onClick={async () => {
                  const text = formatBuildSummary(ev)
                  try {
                    await navigator.clipboard.writeText(text)
                    toast('ok', `Resumo da build de ${agent.name} copiado.`)
                  } catch {
                    toast('error', 'Não foi possível copiar para a área de transferência.')
                  }
                }}
                title="Copia um resumo em texto com nota, stats, sets e discos para compartilhar"
              >
                Copiar resumo
              </button>
              <button
                type="button"
                className="btn small"
                disabled={exporting}
                onClick={async () => {
                  setExporting(true)
                  try {
                    await downloadBuildCardPng(ev)
                    toast('ok', `Cartão PNG da build de ${agent.name} baixado.`)
                  } catch {
                    toast('error', 'Não foi possível gerar o cartão PNG.')
                  } finally {
                    setExporting(false)
                  }
                }}
                title="Gera e baixa um cartão visual PNG (1440×820) com retrato, nota, stats e os 6 discos"
              >
                {exporting ? 'Gerando…' : 'Salvar PNG'}
              </button>
            </>
          )}
        </div>
        {roster && roster.length > 1 && (
          <p className="sc-pos" aria-hidden data-pos={`${Math.max(0, roster.indexOf(ev.agentKey)) + 1} de ${roster.length} · deslize o retrato`}>
            {Math.max(0, roster.indexOf(ev.agentKey)) + 1}/{roster.length} · ← → troca de agente
          </p>
        )}
        <div className="sc-wengine">
          {wengine ? (
            <WengineIcon wengineKey={wengine.key} size={52} />
          ) : (
            <span className="art art-wengine art-fallback" style={{ width: 52, height: 52 }} aria-hidden />
          )}
          <div className="sc-wengine-pick">
            <WenginePicker label="W-Engine (nível 60, mod. 5)" agent={agent} value={ev.wengineKey} onChange={setWengine} />
            <ProgressPicker agentKey={ev.agentKey} compact />
            {notMax && (
              <p className="hint" style={{ margin: '4px 0 0' }} title="A nota avalia a qualidade dos discos: agente nível 60, núcleo F, habilidades no 12 e W-Engine 60/60 para todos.">
                Na conta: nível {real.level}, núcleo {real.core >= 1 ? 'ABCDEF'[Math.min(5, real.core - 1)] : '—'}{real.wengineLevel !== null ? `, W-Engine nível ${real.wengineLevel}` : ''}. A nota usa o máximo.
              </p>
            )}
          </div>
        </div>
      </div>
      <HeroGrade ev={ev} />
    </div>
  )
}

/** Nota da build no cabeçalho do agente: selo, porcentagem e a régua até 200% (o detalhe fica no painel da nota). */
function HeroGrade({ ev }: { ev: Evaluation }) {
  const s = ev.score
  if (!s) return null
  const overall = ev.composite?.overall ?? s.normalized
  const grade = ev.composite?.grade ?? s.grade
  return (
    <div className="sc-hero-grade">
      <GradeBadge grade={grade} size="l" />
      <div className="sc-hero-pct">
        <p className="sc-grade-title">Nota da build</p>
        <p className="sc-grade-pct">{fmtPct(overall)}</p>
        <div
          className={`meter${overall >= 1 ? ' over' : ''}`}
          role="img"
          aria-label={`Nota ${grade}: ${fmtPct(overall)}, onde 100% é a build forte de referência e 200% a perfeita`}
        >
          <div style={{ width: `${Math.min(100, (overall / METER_MAX) * 100)}%` }} />
          {BUILD_GRADES.filter(([t]) => t <= METER_MAX).map(([t, g]) => (
            <i key={g} className={t === 1 ? 'ref' : undefined} style={{ left: `${(t / METER_MAX) * 100}%` }} />
          ))}
        </div>
        <div className="meter-scale" aria-hidden>
          <span>0%</span>
          <span>100% forte</span>
          <span>200% perfeita</span>
        </div>
        {!s.verified && (
          <p className="sc-unverified" title="Discos fora do UID: a faixa máxima, PHAETHON, só vale para discos trazidos do jogo pelo UID.">
            discos não verificados
          </p>
        )}
      </div>
    </div>
  )
}

function StatsPanel({ ev }: { ev: Evaluation }) {
  const agent = AGENT_BY_KEY[ev.agentKey]
  if (!ev.detail || !ev.initial) return null
  const f = ev.detail.finals
  const i = ev.initial
  const full = ev.detail.full
  const attrKey = attrDmgKey(agent.attribute)
  const dmg = full[IDX.dmg_] + full[IDX[attrKey]]
  const setCounts = new Map<string, number>()
  let sheetDmg = 0
  for (const d of ev.discs) {
    if (d.mainStatKey === attrKey) sheetDmg += mainStatValue(d.rarity, d.mainStatKey, d.level)
    setCounts.set(d.setKey, (setCounts.get(d.setKey) ?? 0) + 1)
  }
  for (const [k, n] of setCounts) {
    if (n >= 2) {
      const two = SET_BY_KEY[k]?.two
      if (two && two[attrKey]) sheetDmg += two[attrKey]!
    }
  }
  const anomaly = agent.specialty === 'anomaly'
  const armorer = agent.specialty === 'armorer'
  // [rótulo, formatação, stat em combate, stat da ficha (sem bônus de combate), importante para o agente]
  const defs: [string, (x: number) => string, number, number, boolean, string][] = [
    ['ATK', fmtInt, f[F.atk], i.atk, !armorer, 'atk'],
    ['HP', fmtInt, f[F.hp], i.hp, agent.specialty === 'rupture' || agent.specialty === 'defense', 'hp'],
    ['DEF', fmtInt, f[F.def], i.def, agent.specialty === 'defense' || armorer, 'def'],
    ['Taxa Crít.', fmtPct, f[F.crit_], i.crit_, !anomaly, 'crit_'],
    ['Dano Crít.', fmtPct, f[F.crit_dmg_], i.crit_dmg_, !anomaly && !armorer, 'crit_dmg_'],
    [`Dano ${ATTRIBUTE_LABELS[agent.attribute]}`, fmtPct, dmg, sheetDmg, true, `${agent.attribute}_dmg_`],
    ['PEN Ratio', fmtPct, f[F.pen_], i.pen_, agent.specialty !== 'rupture', 'pen_'],
    ['PEN', fmtInt, f[F.pen], i.pen, false, 'pen'],
    ['Impacto', fmtInt, f[F.impact], i.impact, agent.specialty === 'stun', 'impact'],
    ['Prof. Anomalia', fmtInt, f[F.anomProf], i.anomProf, anomaly, 'anomProf'],
    ['Maestria Anom.', fmtInt, f[F.anomMas], i.anomMas, anomaly, 'anomMas'],
    ['Regen. Energia', fmtOne, f[F.enerRegen], i.enerRegen, false, 'enerRegen'],
  ]
  const extra: [string, string, boolean][] = []
  if (agent.specialty === 'rupture') extra.push(['Sheer Force', fmtInt(f[F.sheerForce]), true])
  if (armorer) extra.push(['Dano de Laceração', fmtPct(1.5 + full[IDX.laceration_dmg_]), true])
  const extraIcon: Record<string, string> = { 'Sheer Force': 'sheerForce', 'Dano de Laceração': 'crit_dmg_', 'Crít. de Anomalia': 'crit_' }
  const anomCrit = full[IDX.anom_crit_] + f[F.anomCrit]
  const anomCritDmg = full[IDX.anom_crit_dmg_] + f[F.anomCritDmg]
  if (anomCrit > 0) extra.push(['Crít. de Anomalia', `${fmtPct(Math.min(1, anomCrit))} / ${fmtPct(anomCritDmg)}`, true])
  if (f[F.dmgExtra] > 0) extra.push(['Dano do kit (por stat)', fmtPct(f[F.dmgExtra]), true])
  const up = (comb: number, init: number) => comb > init + 1e-6 * Math.max(1, Math.abs(init))
  return (
    <div className="sc-stats">
      <h3>
        Stats{' '}
        <span className="info" title="Ficha: nível 60, núcleo F, discos e W-Engine. Combate (↑): com passivas, mindscape, refino, sets e o time de referência.">
          ?
        </span>
      </h3>
      <table className="stat-table">
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Stat</span>
            </th>
            <th scope="col" title="Agente nível 60, núcleo F, discos e W-Engine, sem os bônus de combate">
              Ficha
            </th>
            <th scope="col" title="Com passivas do agente e do W-Engine, mindscape, refino, sets e o time de referência">
              Combate
            </th>
          </tr>
        </thead>
        <tbody>
          {defs.map(([k, fmt, comb, init, key, icon]) => (
            <tr key={k} className={key ? 'key' : undefined}>
              <th scope="row">
                <StatIcon stat={icon} />
                {k}
              </th>
              <td>{fmt(init)}</td>
              <td className={up(comb, init) ? 'buffed' : undefined}>
                {up(comb, init) && <span aria-label="aumentado por bônus de combate">↑ </span>}
                {fmt(comb)}
              </td>
            </tr>
          ))}
          {extra.map(([k, v]) => (
            <tr key={k} className={`key${k === 'Dano do combo' ? ' total' : ''}`}>
              <th scope="row">
                <StatIcon stat={extraIcon[k] ?? ''} />
                {k}
              </th>
              <td colSpan={2} className={k === 'Dano do combo' ? undefined : 'buffed'}>
                {v}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {ev.score && (
        <div className="sc-sets">
          <span className="muted">Sets</span>
          <SetsLine sets={{ four: ev.score.sameSets.sets.four, two: ev.score.sameSets.sets.two }} />
        </div>
      )}
      <TeamRow />
    </div>
  )
}

const STAT_LABEL: Record<string, string> = {
  atk: 'ATK',
  hp: 'HP',
  def: 'DEF',
  impact: 'Impacto',
  enerRegen: 'Regen. Energia',
  anomProf: 'Proficiência',
  anomMas: 'Maestria',
  crit_: 'Taxa Crít.',
  crit_dmg_: 'Dano Crít.',
  pen_: 'PEN',
}
const isPctStat = (k: string) => k === 'crit_' || k === 'crit_dmg_' || k === 'pen_'
const fmtTarget = (k: string, v: number) =>
  isPctStat(k) ? fmtPct(v) : k === 'enerRegen' ? v.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) : fmtInt(v)

function AxisRow({ a }: { a: CompositeAxis }) {
  return (
    <li className="axis-row">
      <span className="axis-name">
        {a.label} <small className="muted">peso {Math.round(a.weight * 100)}%</small>
      </span>
      <span className="axis-bar" role="img" aria-label={`${a.label}: ${fmtPct(a.value)}`}>
        <i style={{ width: `${Math.min(100, (a.value / METER_MAX) * 100)}%` }} />
      </span>
      <span className="axis-val">{fmtPct(a.value)}</span>
      <GradeBadge grade={a.grade} size="s" />
      <small className="muted axis-detail">{a.detail}</small>
    </li>
  )
}

function TargetRow({ t }: { t: TargetItem }) {
  const range = t.target.max !== null ? `${fmtTarget(t.target.stat, t.target.min)} a ${fmtTarget(t.target.stat, t.target.max)}+` : `${fmtTarget(t.target.stat, t.target.min)}+`
  return (
    <tr className={t.met ? 'ok' : 'miss'} title={t.over ? 'Acima do teto da meta: o Prydwen avisa que passar disso desperdiça rolls (ex.: Taxa Crítica com bônus do núcleo).' : undefined}>
      <th scope="row">
        {STAT_LABEL[t.target.stat] ?? t.target.stat}
        {t.target.optional && <small className="muted"> (opcional)</small>}
      </th>
      <td>{fmtTarget(t.target.stat, t.current)}</td>
      <td>{range}</td>
      <td>{t.over ? `acima do teto (${fmtPct(t.progress)})` : t.met ? 'ok' : fmtPct(t.progress)}</td>
    </tr>
  )
}

/** Eixos da nota composta: dano, discos, metas de stat e build recomendada (Prydwen). */
function AxesPanel({ ev }: { ev: Evaluation }) {
  const c = ev.composite
  if (!c) return null
  const entry = prydwenEntry(ev.agentKey)
  const r = c.recommended
  return (
    <div className="sc-axes">
      <ul className="axis-list" aria-label="Eixos da nota">
        {c.axes.map((a) => (
          <AxisRow key={a.key} a={a} />
        ))}
      </ul>
      {c.targets && (
        <details>
          <summary>Metas de stat do Prydwen (nível 60, sem bônus de combate)</summary>
          <table className="targets">
            <thead>
              <tr>
                <th scope="col">Stat</th>
                <th scope="col">Atual</th>
                <th scope="col">Meta</th>
                <th scope="col">Cumprida</th>
              </tr>
            </thead>
            <tbody>
              {c.targets.items.map((t) => (
                <TargetRow key={t.target.stat} t={t} />
              ))}
            </tbody>
          </table>
          <p className="hint">Metas funcionais de Regen. de Energia entram para Roxy e Velina (guia 3.3); metas de Sheer Force ainda não entram. Em &quot;escolha 1&quot; (Caesar, Pulchra, Astra Yao) vale a melhor alternativa.</p>
        </details>
      )}
      {r && (
        <details>
          <summary>Build recomendada pelo Prydwen</summary>
          <ul className="rec-list">
            <li>
              Sets: {r.sets.listed ? 'recomendados' : 'fora da lista do Prydwen'} · {fmtPct(r.sets.score)}
            </li>
            {r.mains.map((m) => (
              <li key={m.slot}>
                Disco {m.slot}: {m.main ? MAIN_LABELS[m.main] : 'vazio'} ·{' '}
                {m.tier === null ? 'fora da lista' : m.tier === 0 ? 'a melhor main' : `${m.tier + 1}ª opção`} · {fmtPct(m.score)}
              </li>
            ))}
            {r.engine && (
              <li>
                W-Engine: {r.engine.listed ? `${fmtPct(r.engine.score)} do melhor da lista` : 'fora da lista do Prydwen'} · o melhor listado é {r.engine.best}
              </li>
            )}
          </ul>
          {entry && entry.sets.length > 0 && (
            <p className="hint">
              Sets 4p do Prydwen: {entry.sets.map((s) => `${s.name} (${s.perf.toFixed(0)}%)`).join(', ')}.
            </p>
          )}
        </details>
      )}
    </div>
  )
}

function ScorePanel({ ev, onEdit }: { ev: Evaluation; onEdit: () => void }) {
  const s = ev.score
  if (!s) return null
  const c = ev.composite
  const tv = ev.teamValue
  return (
    <div className="sc-score">
      <h3>Como a nota se forma</h3>
      {c && <AxesPanel ev={ev} />}
      {tv && (
        <p className="hint">
          Para suporte, atordoamento e defesa a nota troca o dano próprio pelo Valor no time: com a sua build, o dano de {tv.carryName} sobe{' '}
          <b>+{fmtPct(tv.gainPlayer)}</b> ({fmtPct(tv.ofBench)} da contribuição do benchmark).
        </p>
      )}
      <dl className="sc-kpis">
        {tv ? (
          <>
            <div className="kpi-main" title={ev.detail ? `Dano próprio do combo: ${fmtDmg(ev.detail.total)}` : undefined}>
              <dt>Dano de {tv.carryName}</dt>
              <dd>{fmtDmg(tv.player)}</dd>
            </div>
            <div title={`Benchmark (100%): ${fmtDmg(tv.bench)} · sem o agente: ${fmtDmg(tv.none)}`}>
              <dt>vs. benchmark</dt>
              <dd>{fmtPct(tv.ofBench)}</dd>
            </div>
          </>
        ) : (
          <>
            <div className="kpi-main">
              <dt>Dano do combo</dt>
              <dd>{fmtDmg(s.value)}</dd>
            </div>
            <div title={`Benchmark (100%): ${fmtDmg(s.benchmark.value)}`}>
              <dt>vs. benchmark</dt>
              <dd>{fmtPct(s.ofBenchmark)}</dd>
            </div>
            <div title={`Perfeita (200%): ${fmtDmg(s.perfect.value)}`}>
              <dt>vs. perfeita</dt>
              <dd>{fmtPct(s.ofPerfect)}</dd>
            </div>
            <div title="Dano contra a build perfeita com os mesmos sets que você usa">
              <dt>perfeita c/ seus sets</dt>
              <dd>{fmtPct(s.ofSameSets)}</dd>
            </div>
          </>
        )}
        <div>
          <dt>Rolls úteis</dt>
          <dd>
            {fmtOne(s.usefulRolls)}
            <small title={`Teto teórico: ${6 * ROLLS_PER_DISC}`}>/{BENCH_USEFUL_ROLLS} (meta)</small>
          </dd>
        </div>
        <div title="2 × Taxa Crít. + Dano Crít. dos substats">
          <dt>Valor crítico</dt>
          <dd>{fmtOne(s.critValue * 100)}</dd>
        </div>
      </dl>
      {s.missingSlots.length > 0 && <p className="warn">Faltam discos nos slots {s.missingSlots.join(', ')}: a nota conta esses slots como vazios.</p>}
      <p className="hint">
        Combo de {ev.rowCount} {ev.rowCount === 1 ? 'golpe' : 'golpes'}
        {ev.teamMode ? ' no cenário de referência' : ', solo'}.{' '}
        <button className="linkish" onClick={onEdit}>
          Ajustar o combo
        </button>
      </p>
    </div>
  )
}

/** O primeiro ponto é o valor inicial do substat (fixo, vem com o disco); os demais são upgrades (aleatórios). */
export function rollPips(n: number) {
  return (
    <span className="pips" role="img" aria-label={`1 valor inicial e ${Math.max(0, n - 1)} upgrades`} title={`1 valor inicial + ${Math.max(0, n - 1)} upgrades`}>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} className={i === 0 ? 'base' : undefined} />
      ))}
    </span>
  )
}

export const weightClass = (w: number) => (w >= 0.7 ? 'w-hi' : w >= 0.3 ? 'w-mid' : w > 0.02 ? 'w-lo' : 'w-none')

function DiscCard({ ds, weights, capped, top }: { ds: DiscScore; weights: Record<DiscSubKey, number>; capped: Set<DiscSubKey>; top?: boolean }) {
  const d = ds.disc
  const main = mainStatValue(d.rarity, d.mainStatKey, d.level)
  const weakMain = ds.mainVerdict === 'better' && !ds.mainUnmeasured
  return (
    <article className={`dcard${top ? ' top-gain' : ''}`} aria-label={`Disco ${d.slotKey}, ${SET_BY_KEY[d.setKey]?.name ?? d.setKey}, nota ${ds.grade}`}>
      {top && <span className="dribbon">Maior ganho</span>}
      <header>
        <span className="dslot" aria-hidden>
          <SetIcon setKey={d.setKey} size={36} decorative />
          <i>{d.slotKey}</i>
        </span>
        <div className="dcard-title">
          <b title={SET_BY_KEY[d.setKey]?.name ?? d.setKey}>{SET_BY_KEY[d.setKey]?.name ?? d.setKey}</b>
          <small>
            Slot {d.slotKey} · {d.rarity}{' '}
            <span className={d.level < DISC_MAX_LEVEL[d.rarity] ? 'underlevel' : undefined}>+{d.level}</span>
          </small>
        </div>
        <GradeBadge grade={ds.grade} size="s" />
      </header>
      <div className={`dmain${weakMain ? ' weak' : ''}`}>
        <span>
          <StatIcon stat={d.mainStatKey} size={16} />
          {MAIN_LABELS[d.mainStatKey]}
        </span>
        <b>{fmtVal(d.mainStatKey, main)}</b>
      </div>
      {weakMain && (
        <p
          className="dnote"
          title={`Na build inteira, ${MAIN_LABELS[ds.bestMain]} rende +${fmtPct(ds.mainAltGain)} de dano de referência${ds.mainRecommended ? ' (a sua também é recomendada)' : ''}.`}
        >
          Melhor main: {MAIN_LABELS[ds.bestMain]} (+{fmtPct(ds.mainAltGain)}){ds.mainRecommended ? ' · a sua também é do guia' : ''}
        </p>
      )}
      {ds.mainUnmeasured && ds.mainVerdict !== 'best' && (
        <p
          className="dnote soft"
          title={`${MAIN_LABELS[d.mainStatKey]} vale por efeitos que o dano por golpe não mede (acúmulo de anomalia, energia, atordoamento). Só pelo dano, ${MAIN_LABELS[ds.bestMain]} rende +${fmtPct(ds.mainAltGain)} na build inteira; a nota não pune essa escolha.`}
        >
          Main útil fora do dano por golpe; não perde nota
        </p>
      )}
      {!ds.mainUnmeasured && ds.mainVerdict === 'equivalent' && (
        <p
          className="dnote soft"
          title={`${MAIN_LABELS[ds.bestMain]} também serve aqui: só +${fmtPct(ds.mainAltGain)} na build inteira, dentro da margem de ${fmtPct(MAIN_EQUIVALENT)}. As duas mains são válidas.`}
        >
          {MAIN_LABELS[ds.bestMain]} também serve (+{fmtPct(ds.mainAltGain)})
        </p>
      )}
      <ul className="dsubs">
        {d.substats.map((s) => (
          <li
            key={s.key}
            className={capped.has(s.key) ? 'w-over' : weightClass(weights[s.key])}
            title={capped.has(s.key) ? 'Acima do teto: parte desses rolls não aumenta o dano' : undefined}
          >
            <span className="dsub-name">
              <StatIcon stat={s.key} size={13} />
              {SUB_LABELS[s.key]}
            </span>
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
      <div className={`dmeter${ds.normalized >= 1 ? ' over' : ''}`} role="img" aria-label={`${fmtPct(ds.normalized)} da meta`}>
        <div style={{ width: `${Math.min(100, (ds.normalized / METER_MAX) * 100)}%` }} />
        <i />
      </div>
      <footer>
        <span
          title={`Nota da peça: 100% (nota S+) = uma peça de benchmark com a mesma main (4 substats úteis, upgrades em valor esperado, cerca de 60% dos rolls úteis, o que uma boa peça realmente tem). A sua rende ${fmtPct(ds.normalized)} dessa meta e ${fmtPct(ds.ratio)} de uma peça perfeita (9 rolls no melhor lugar). Rolls úteis: inicial ${fmtOne(ds.initialUseful)} + upgrades ${fmtOne(ds.usefulRolls - ds.initialUseful)}.`}
        >
          <b>{fmtPct(ds.normalized)}</b> da meta · {fmtOne(ds.usefulRolls)} rolls úteis (meta ≈ {fmtOne(ds.maxUsefulRolls * BENCH_EFFICIENCY)})
        </span>
        {ds.upsideBench > 0.005 ? (
          <span
            className="dgain"
            title={`Trocar por um disco de benchmark do mesmo set (main ${MAIN_LABELS[ds.benchMain]}, 4 melhores substats, upgrades em valor esperado) daria +${fmtPct(ds.upsideBench)} de dano e levaria a nota para ${fmtPct(ds.normalizedAfter)}. Perfeito (sorte máxima): +${fmtPct(ds.upside)}`}
          >
            troca: +{fmtPct(ds.upsideBench)}
          </span>
        ) : (
          ds.upside > 0.005 && <span className="muted">perfeito: +{fmtPct(ds.upside)}</span>
        )}
        {d.location && (
          <button
            type="button"
            className="linkish dfind"
            onClick={() => openDiscsFor(d.location, d.slotKey)}
            title={`Abre a aba Discos com os discos do slot ${d.slotKey}, ordenados pelo potencial para ${AGENT_BY_KEY[d.location]?.name ?? d.location}`}
          >
            Achar substituto ›
          </button>
        )}
      </footer>
    </article>
  )
}

function EmptySlot({ slot, agentKey }: { slot: string; agentKey: string }) {
  return (
    <article className="dcard empty-slot" aria-label={`Slot ${slot} vazio`}>
      <p>Slot {slot}</p>
      <p className="muted">sem disco equipado</p>
      <button
        type="button"
        className="btn small"
        onClick={() => openDiscsFor(agentKey, slot)}
        title={`Abre a aba Discos filtrada no slot ${slot} para ${AGENT_BY_KEY[agentKey]?.name ?? agentKey}`}
      >
        Escolher disco →
      </button>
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
        Barra cheia: os seus (valor inicial + upgrades). Contorno: a build perfeita. O peso é quanto dano 1 roll daquele stat dá agora, comparado ao melhor.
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

/** Combinação de mains 4/5/6 do jogador medida pela build inteira de referência. */
function MainsLine({ ev }: { ev: Evaluation }) {
  const a = ev.score!.archetype
  const label = (m: Record<'4' | '5' | '6', DiscMainKey>) => `${MAIN_LABELS[m['4']]} / ${MAIN_LABELS[m['5']]} / ${MAIN_LABELS[m['6']]}`
  if (a.bestGain < 0.005) return null
  return (
    <p className="hint">
      Mains 4 / 5 / 6 na build inteira: a sua combinação ({label(a.playerMains)}) rende {fmtPct(a.ratio)} da melhor ({label(a.bestMains)}).{' '}
      {a.viable
        ? a.unmeasured && a.ratio < 0.97
          ? 'Uma das suas mains vale por efeitos que o dano por golpe não mede, então a nota usa as suas mains como referência e não pune a escolha.'
          : 'É uma alternativa válida, então a nota usa as suas mains como referência e não pune a escolha.'
        : 'A diferença é grande, então a nota compara com a melhor combinação.'}
    </p>
  )
}

function Upgrades({ ev }: { ev: Evaluation }) {
  const s = ev.score!
  const sameSets = s.perfect.sets.four === s.sameSets.sets.four && s.perfect.sets.two.join() === s.sameSets.sets.two.join()
  const tips = [...s.discs]
    .filter((d) => d.upsideBench > 0.01)
    .sort((a, b) => b.upsideBench - a.upsideBench)
    .slice(0, 3)
  return (
    <div className="upgrades">
      <div>
        <h3>Onde está o maior ganho</h3>
        {tips.length ? (
          <>
            <p className="hint" style={{ marginTop: 0 }}>
              Trocando por um disco de benchmark do mesmo set (main de referência, 4 melhores substats, upgrades na média):
            </p>
            <ol className="tips">
              {tips.map((d) => (
                <li key={d.disc.id}>
                  <SetIcon setKey={d.disc.setKey} size={28} decorative />
                  <span>
                    <b>Disco {d.disc.slotKey}</b>
                    {d.benchMain !== d.disc.mainStatKey ? ` (main → ${MAIN_LABELS[d.benchMain]})` : ` (${fmtOne(d.usefulRolls)} rolls úteis)`}: <b>+{fmtPct(d.upsideBench)}</b> de dano, nota{' '}
                    {fmtPct(s.normalized)} → <b>{fmtPct(d.normalizedAfter)}</b> ({gradeOf(d.normalizedAfter, BUILD_GRADES, s.verified)}).{' '}
                    <span className="muted">Perfeito: +{fmtPct(d.upside)}.</span>
                  </span>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <p className="hint">Nenhum disco de benchmark rende mais que os seus.</p>
        )}
      </div>
      {s.rollGains.length > 0 && (
        <div>
          <h3>+1 roll de cada substat</h3>
          <p className="hint" style={{ marginTop: 0 }}>
            O ganho de dano e de nota de mais um roll (disco S) em cada substat útil, na sua build atual.
          </p>
          <ol className="tips">
            {s.rollGains.slice(0, 6).map((r) => (
              <li key={r.key}>
                <span>
                  <b>{SUB_LABELS[r.key]}</b>: <b>+{fmtPct(r.gain)}</b> de dano, nota {fmtPct(s.normalized)} → <b>{fmtPct(s.normalized + r.noteDelta)}</b>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}
      <div>
        <h3>Build perfeita (200%)</h3>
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
            Neste cálculo, os seus sets rendem {fmtPct(s.sameSets.value / s.perfect.value - 1)} mais que os dos guias, o que puxa a nota para cima. Os guias
            também pesam coisas que o cálculo por golpe não mede (acúmulo de anomalia, energia, rotação).
          </p>
        )}
        <MainsLine ev={ev} />
      </div>
    </div>
  )
}

const SOURCE_LABEL: Record<string, string> = {
  'final.anomProf': 'Proficiência de Anomalia',
  'initial.anomProf': 'Proficiência de Anomalia inicial',
  'initial.anomMas': 'Maestria de Anomalia inicial',
  'final.anomMas': 'Maestria de Anomalia',
  'initial.enerRegen': 'Regen. de Energia inicial',
  'final.enerRegen': 'Regen. de Energia',
  'initial.atk': 'ATK inicial',
  'final.atk': 'ATK',
  'initial.hp': 'HP inicial',
  'final.hp': 'HP',
  'initial.def': 'DEF inicial',
  'final.def': 'DEF',
  'initial.crit_': 'Taxa Crít. inicial',
  'final.crit_': 'Taxa Crít.',
  'initial.crit_dmg_': 'Dano Crít. inicial',
  'final.crit_dmg_': 'Dano Crít.',
  'final.impact': 'Impacto',
  'initial.impact': 'Impacto inicial',
  'final.sheerForce': 'Sheer Force',
  'final.pen_': 'PEN Ratio',
}
/** Substats que aumentam cada stat de origem das conversões do kit. */
const SOURCE_SUB: Record<string, DiscSubKey[]> = {
  'final.atk': ['atk_', 'atk'],
  'initial.atk': ['atk_', 'atk'],
  'final.hp': ['hp_', 'hp'],
  'initial.hp': ['hp_', 'hp'],
  'final.def': ['def_', 'def'],
  'initial.def': ['def_', 'def'],
  'final.anomProf': ['anomProf'],
  'initial.anomProf': ['anomProf'],
  'final.crit_dmg_': ['crit_dmg_'],
  'initial.crit_dmg_': ['crit_dmg_'],
  'final.crit_': ['crit_'],
  'initial.crit_': ['crit_'],
  'final.pen_': ['pen'],
}
const fmtSource = (src: string, x: number) => (src.endsWith('crit_') || src.endsWith('crit_dmg_') || src.endsWith('pen_') ? fmtPct(x) : src.endsWith('enerRegen') ? fmtOne(x) : fmtInt(x))

/** Rolls e stats que não aumentam o dano: acima de um teto ou sem efeito para o agente. */
function WastePanel({ ev }: { ev: Evaluation }) {
  const s = ev.score!
  const caps = s.waste.filter((w) => w.kind === 'cap')
  const useless = s.waste.filter((w) => w.kind === 'useless')
  const convLines = ev.kit.lines.filter((l) => l.conversion && l.on && !l.ignored)
  const convCaps = s.conversions
    .map((c, i) => ({ c, line: convLines[i] }))
    .filter(({ c, line }) => c.capped && line && Number.isFinite(c.saturation) && c.source > c.saturation * 1.005)
  const uselessRolls = useless.reduce((a, w) => a + w.rolls, 0)
  const best = useless.find((w) => w.moveTo)?.moveTo ?? caps.find((w) => w.moveTo)?.moveTo ?? null
  const cr = ev.detail?.finals[F.crit_] ?? 0
  const critCap = AGENT_BY_KEY[ev.agentKey]?.specialty === 'armorer' ? '200%' : '100%'
  const nothing = !caps.length && !useless.length
  return (
    <div className="sc-waste">
      <h3>Stats sobrando</h3>
      <p className="hint" style={{ marginTop: 0 }}>
        Só a Taxa Crít. tem teto de verdade ({critCap}). Os outros stats essenciais do agente continuam valendo mesmo depois de o efeito do kit chegar no máximo.
      </p>
      {nothing && <p className="hint">Nenhum roll sobrando: a Taxa Crít. não passou de {critCap} e nenhum roll está em stat sem efeito para este agente.</p>}
      <ul className="waste-list">
        {caps.map((w) => (
          <li key={w.key} className="waste-cap">
            <b>{SUB_LABELS[w.key]}</b>: {fmtOne(w.rolls)} de {fmtOne(w.total)} rolls passam do teto
            {w.key === 'crit_' ? ` (Taxa Crít. em ${fmtPct(cr)}; o crítico para em ${critCap})` : ''}.
            {w.moveTo && (
              <>
                {' '}
                Se fossem {SUB_LABELS[w.moveTo]}: <b>+{fmtPct(w.gain)}</b> de {ev.teamValue ? 'valor' : 'dano'}.
              </>
            )}
          </li>
        ))}
        {convCaps.map(({ c, line }) => {
          const src = line!.conversion!.source
          const sub = SOURCE_SUB[src]
          const direct = sub ? sub.filter((k) => s.weights[k] > 0.02) : []
          return (
            <li key={line!.key} className="waste-info">
              <b>{line!.label}</b>: efeito do kit no máximo. {SOURCE_LABEL[src] ?? src} em {fmtSource(src, c.source)}; o efeito para de crescer em{' '}
              {fmtSource(src, c.saturation)}.{' '}
              {direct.length > 0
                ? `Não é sobra: ${direct.map((k) => SUB_LABELS[k]).join(' e ')} continua aumentando o dano direto do agente.`
                : 'O que passar disso só conta se o stat servir para outra coisa no kit.'}
            </li>
          )
        })}
        {useless.length > 0 && (
          <li className="waste-useless">
            <b>{fmtOne(uselessRolls)} rolls</b> em stats sem efeito para {AGENT_BY_KEY[ev.agentKey]?.name}:{' '}
            {useless.map((w) => `${SUB_LABELS[w.key]} ×${fmtOne(w.rolls)}`).join(', ')}.
            {best && s.uselessGain > 0 && (
              <>
                {' '}
                Se fossem {SUB_LABELS[best]}: <b>+{fmtPct(s.uselessGain)}</b> de dano.
              </>
            )}
          </li>
        )}
      </ul>
    </div>
  )
}

const KIND_LABEL: Record<WengineRow['kind'], string> = { equipped: 'equipado', signature: 'assinatura', s: 'S-Rank', a: 'A-Rank', b: 'B-Rank' }
const signedPct = (x: number) => `${x > 0.00005 ? '+' : ''}${fmtPct(x)}`

/**
 * Compara o W-Engine equipado (base, 0%) com a assinatura no refino S escolhido (R1 ou R5), os outros S-Rank da especialidade no mesmo refino
 * e os A/B-Rank no R5, com os mesmos discos, time e cenário. As linhas chegam uma a uma e ficam ordenadas pelo dano.
 */
function WengineComparePanel({ ev }: { ev: Evaluation }) {
  const evalKey = useStore((s) => evaluationKey(s, ev.agentKey))
  const setWengine = useStore((s) => s.setWengine)
  const setProgress = useStore((s) => s.setProgress)
  const agent = AGENT_BY_KEY[ev.agentKey]
  const refine = ev.progress?.wenginePhase ?? 1
  const mindscape = ev.progress?.mindscape ?? 0
  const [sRefine, setSRefine] = useState<1 | 5>(1)
  const options = useMemo(() => wengineOptions(ev.agentKey, ev.wengineKey, refine, sRefine), [ev.agentKey, ev.wengineKey, refine, sRefine])
  const [rows, setRows] = useState<WengineRow[]>([])
  const [state, setState] = useState<'loading' | 'done' | 'none'>('loading')
  useEffect(() => {
    let cancelled = false
    setRows([])
    setState('loading')
    const app = useStore.getState()
    const run = async () => {
      const evalFn = options.length ? prepareWengineEvaluator(app, ev.agentKey) : null
      const base = evalFn ? evalFn(options[0]) : null
      if (!evalFn || !base || !(base.value > 0)) return setState('none')
      const acc: WengineRow[] = [wengineRow(options[0], base, base)]
      let deadline = performance.now() + 10
      for (let i = 1; i < options.length; i++) {
        if (performance.now() >= deadline) {
          setRows(acc.slice())
          await new Promise((r) => setTimeout(r, 0))
          if (cancelled) return
          deadline = performance.now() + 10
        }
        const r = evalFn(options[i])
        if (r) acc.push(wengineRow(options[i], r, base))
      }
      setRows(acc.slice())
      setState('done')
    }
    void run()
    return () => {
      cancelled = true
    }
  }, [ev.agentKey, options, evalKey])
  const team = !!ev.teamValue
  const sorted = [...rows].sort((a, b) => b.value - a.value)
  const maxDiff = Math.max(0, ...rows.map((r) => Math.abs(r.diff)))
  if (state === 'none') return <p className="hint">Equipe os discos do agente para comparar W-Engines.</p>

  const applyWengine = (row: WengineRow) => {
    const prevKey = ev.wengineKey
    const prevProg = useStore.getState().progressByAgent[ev.agentKey] ?? null
    const nextKey = row.key || null
    setWengine(nextKey)
    setProgress(ev.agentKey, mindscape === 0 && row.refine === 1 ? null : accountProgress(mindscape, row.refine))
    const label = nextKey ? `${WENGINE_BY_KEY[nextKey]?.name ?? nextKey} (R${row.refine})` : 'Sem W-Engine'
    toast('ok', `${label} aplicado em ${agent?.name ?? ev.agentKey}.`, {
      label: 'Desfazer',
      run: () => {
        useStore.getState().setWengine(prevKey)
        useStore.getState().setProgress(ev.agentKey, prevProg)
      },
    })
  }

  return (
    <section className="sc-wengines" aria-label="Comparar W-Engines">
      <div className="we-refine-bar">
        <p className="hint" style={{ margin: 0 }}>
          Os mesmos discos, time e cenário, trocando só o W-Engine de {agent?.name}. A base é o {ev.wengineKey ? `equipado (R${refine})` : 'estado atual (sem W-Engine)'}; os S-Rank comparam em R{sRefine} e A/B-Rank em R5.{' '}
          {team ? <>A coluna de dano é o <b>Valor no time</b>: o dano de {ev.teamValue!.carryName} com os buffs dele.</> : 'A coluna de dano é o dano do combo do agente.'}
        </p>
        <div className="we-refine-toggle">
          <span>Refino S-Rank</span>
          <div className="segmented" role="group" aria-label="Refino dos W-Engines S-Rank na comparação">
            <button type="button" aria-pressed={sRefine === 1} onClick={() => setSRefine(1)}>
              R1
            </button>
            <button type="button" aria-pressed={sRefine === 5} onClick={() => setSRefine(5)}>
              R5
            </button>
          </div>
        </div>
      </div>
      <p className="hint">
        Não há coluna de nota de propósito: ela é relativa ao benchmark de cada W-Engine e pode subir mesmo quando o dano cai. Para escolher a arma vale o {team ? 'Valor no time' : 'dano'} e a diferença para o equipado.
      </p>
      <div className="rtable-wrap">
        <table className="rtable wcmp">
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: 'left' }}>W-Engine</th>
              <th scope="col">Refino</th>
              <th scope="col">{team ? 'Valor no time' : 'Dano'}</th>
              <th scope="col">vs. equipado</th>
              <th scope="col"><span className="sr-only">Ação</span></th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((r) => {
              const w = r.key ? WENGINE_BY_KEY[r.key] : null
              const isEmpty = !r.key
              return (
                <tr key={`${r.key || 'none'}:${r.refine}`} className={r.kind === 'equipped' ? 'current' : undefined}>
                  <td style={{ textAlign: 'left' }}>
                    <span className="wcmp-name">
                      {isEmpty ? (
                        <span className="art art-wengine art-fallback" style={{ width: 30, height: 30 }} aria-hidden />
                      ) : (
                        <WengineIcon wengineKey={r.key} size={30} />
                      )}
                      <b>{isEmpty ? 'Sem W-Engine' : (w?.name ?? r.key)}</b>
                      {w && <RankIcon rank={w.rarity} size={16} />}
                      <small>{KIND_LABEL[r.kind]}</small>
                    </span>
                  </td>
                  <td>{isEmpty ? '—' : `R${r.refine}`}</td>
                  <td>{fmtDmg(r.value)}</td>
                  <td className={r.diff > 0.0005 ? 'up' : r.diff < -0.0005 ? 'down' : undefined}>
                    {r.kind === 'equipped' ? 'base' : signedPct(r.diff)}
                    {r.kind !== 'equipped' && <DiffBar diff={r.diff} max={maxDiff} />}
                  </td>
                  <td>
                    {r.kind !== 'equipped' && (
                      <button type="button" className="btn small" onClick={() => applyWengine(r)}>
                        Usar
                      </button>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      {state === 'loading' && <p className="hint">Calculando as outras opções… ({rows.length} de {options.length})</p>}
    </section>
  )
}

/**
 * Barra da diferença para a referência (o equipado ou o Mindscape atual): parte do centro, para a direita em verde
 * quando ganha e para a esquerda em vermelho quando perde, no tamanho relativo à maior diferença da tabela. Só
 * desenho: o número ao lado é o que leitores de tela leem.
 */
function DiffBar({ diff, max }: { diff: number; max: number }) {
  const w = max > 0 ? Math.min(1, Math.abs(diff) / max) : 0
  const dir = diff > 0.0005 ? 'up' : diff < -0.0005 ? 'down' : 'flat'
  return (
    <span className={`dbar ${dir}`} aria-hidden>
      <i style={{ '--w': w } as CSSProperties} />
    </span>
  )
}

/** Compara os Mindscapes M0 a M6 do agente com os mesmos discos, W-Engine, time e cenário. */
function MindscapeComparePanel({ ev }: { ev: Evaluation }) {
  const evalKey = useStore((s) => evaluationKey(s, ev.agentKey))
  const setProgress = useStore((s) => s.setProgress)
  const agent = AGENT_BY_KEY[ev.agentKey]
  const refine = ev.progress?.wenginePhase ?? 1
  const [rows, setRows] = useState<MindscapeRow[] | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    const id = setTimeout(() => {
      const res = compareMindscapes(useStore.getState(), ev.agentKey)
      if (cancelled) return
      setRows(res)
      setLoading(false)
    }, 0)
    return () => {
      cancelled = true
      clearTimeout(id)
    }
  }, [ev.agentKey, evalKey])

  if (loading && !rows) return <p className="hint">Calculando Mindscapes M0 a M6…</p>
  if (!rows) return <p className="hint">Equipe os discos do agente para comparar os Mindscapes.</p>
  const maxMsDiff = Math.max(0, ...rows.filter((r) => !r.isCurrent).map((r) => Math.abs(r.diffFromCurrent)))

  const team = !!ev.teamValue
  const maxVal = Math.max(...rows.map((r) => r.value))

  const applyMindscape = (m: number) => {
    const prevProg = useStore.getState().progressByAgent[ev.agentKey] ?? null
    setProgress(ev.agentKey, m === 0 && refine === 1 ? null : accountProgress(m, refine))
    toast('ok', `Mindscape M${m} aplicado em ${agent?.name ?? ev.agentKey}.`, {
      label: 'Desfazer',
      run: () => useStore.getState().setProgress(ev.agentKey, prevProg),
    })
  }

  return (
    <section className="sc-mindscapes" aria-label="Comparar Mindscapes M0 a M6">
      <p className="hint" style={{ marginTop: 0 }}>
        Os mesmos discos, W-Engine (R{refine}), time e cenário de {agent?.name}, variando só o Mindscape de M0 a M6.{' '}
        {team ? <>Medido pelo <b>Valor no time</b> ({ev.teamValue!.carryName}).</> : 'Medido pelo dano total do combo do agente.'}{' '}
        Níveis sem aumento no dano costumam melhorar conforto de rotação, duração ou mecânicas fora da fórmula.
      </p>
      <div className="rtable-wrap">
        <table className="rtable wcmp ms-table">
          <thead>
            <tr>
              <th scope="col" style={{ textAlign: 'left' }}>Mindscape</th>
              <th scope="col">{team ? 'Valor no time' : 'Dano'}</th>
              <th scope="col">vs. M0</th>
              <th scope="col">vs. atual</th>
              <th scope="col"><span className="sr-only">Ação</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.mindscape} className={r.isCurrent ? 'current' : undefined}>
                <td style={{ textAlign: 'left' }}>
                  <span className="ms-cell">
                    <b>M{r.mindscape}</b>
                    {r.isCurrent && <small className="ms-badge">atual</small>}
                    <span className="ms-bar" aria-hidden>
                      <i style={{ width: `${maxVal > 0 ? (r.value / maxVal) * 100 : 0}%` }} />
                    </span>
                  </span>
                </td>
                <td>{fmtDmg(r.value)}</td>
                <td className={r.diffFromM0 > 0.0005 ? 'up' : undefined}>{r.mindscape === 0 ? 'base' : signedPct(r.diffFromM0)}</td>
                <td className={r.diffFromCurrent > 0.0005 ? 'up' : r.diffFromCurrent < -0.0005 ? 'down' : undefined}>
                  {r.isCurrent ? 'atual' : signedPct(r.diffFromCurrent)}
                  {!r.isCurrent && <DiffBar diff={r.diffFromCurrent} max={maxMsDiff} />}
                </td>
                <td>
                  {!r.isCurrent && (
                    <button type="button" className="btn small" onClick={() => applyMindscape(r.mindscape)}>
                      Testar M{r.mindscape}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/** Valor no time de agentes de suporte, atordoamento e defesa: o dano de um atacante de referência com e sem o agente. */
function TeamValuePanel({ ev }: { ev: Evaluation }) {
  const t = ev.teamValue!
  const agent = AGENT_BY_KEY[ev.agentKey]
  const matters = Math.abs(t.player - t.bench) / t.bench > 0.005
  return (
    <section className="sc-teamvalue" aria-label="Valor no time">
      <h3>Valor no time</h3>
      <p className="hint" style={{ marginTop: 0 }}>
        O dano do próprio agente ({agent.name}) não é a função dele: o valor está nos buffs que ele dá. Aqui, o dano do combo de <b>{t.carryName}</b> (a build de benchmark dele, no cenário de
        referência) sem {agent.name}, com {agent.name} na sua build e na build de benchmark. Os buffs dependem dos stats de {agent.name}.
      </p>
      <dl className="sc-facts compact">
        <div>
          <dt>Dano de {t.carryName} sem {agent.name}</dt>
          <dd>{fmtDmg(t.none)}</dd>
        </div>
        <div>
          <dt>Com {agent.name} na sua build</dt>
          <dd>
            {fmtDmg(t.player)} <span className="muted">· +{fmtPct(t.gainPlayer)}</span>
          </dd>
        </div>
        <div>
          <dt>Com {agent.name} na build de benchmark</dt>
          <dd>
            {fmtDmg(t.bench)} <span className="muted">· +{fmtPct(t.gainBench)}</span>
          </dd>
        </div>
        <div>
          <dt>Sua contribuição vs. benchmark</dt>
          <dd>
            <b>{fmtPct(t.ofBench)}</b>
          </dd>
        </div>
      </dl>
      {t.offField && (
        <p className="hint">
          Os números acima incluem o Aftershock do próprio {agent.name}, fora de campo (stats dele, sem buffs de time): {fmtDmg(t.offField.player)} na sua build e {fmtDmg(t.offField.bench)} na de
          benchmark. Por isso ATK e Crítico dele também contam aqui.
        </p>
      )}
      {ev.teamValues.length > 0 && (
        <details className="disclosure" open>
          <summary>Valor para cada atacante dos times do guia 3.3 ({ev.teamValues.length})</summary>
          <ul className="waste-list" aria-label="Valor por atacante">
            {ev.teamValues.map((v) => (
              <li key={v.carryKey} className="waste-info">
                <b>{v.carryName}</b>: com {agent.name} na build de benchmark <b>+{fmtPct(v.gainBench)}</b> de dano; na sua build +{fmtPct(v.gainPlayer)} ({fmtPct(v.ofBench)} do benchmark).
              </li>
            ))}
          </ul>
          <p className="hint">Cada atacante usa a sua build de benchmark e o outro colega do time do guia. O ganho varia porque cada atacante aproveita os buffs de um jeito (ATK, DEF Shred, Crit, atordoamento).</p>
        </details>
      )}
      {!matters && <p className="hint">Os buffs de {agent.name} não dependem da build (valores fixos): qualquer build dá o mesmo ganho ao time.</p>}
      {t.buffs.length > 0 && (
        <ul className="waste-list" aria-label="Buffs dados ao time">
          {t.buffs.map((b, i) => (
            <li key={i} className="waste-info">
              <b>{b.stat ? `+${fmtStat(b.stat, b.value)}` : `+${fmtPct(b.value)}`}</b> {b.label}
            </li>
          ))}
        </ul>
      )}
      <p className="hint">
        A build de benchmark de {agent.name} é montada para o dano próprio dele, que pode não ser o melhor para os buffs (por exemplo, buffs de HP). Não há uma build “perfeita” para
        buffs: a contribuição acima pode passar de 100%.
      </p>
    </section>
  )
}

/** Disorder: explosão da anomalia do agente quando um colega de outro atributo dispara a dele dentro da janela de 10 s. */
function DisorderBlock({ ev }: { ev: Evaluation }) {
  const d = ev.anomaly!.disorder!
  const row = ev.detail?.rows.find((r) => r.id === 'disorder')
  const share = row && ev.detail && ev.detail.total > 0 ? row.total / ev.detail.total : null
  return (
    <div className="sc-disorder">
      <h4 style={{ margin: '10px 0 4px' }}>Disorder</h4>
      <p className="hint" style={{ marginTop: 0 }}>
        Quando um colega de <b>outro atributo</b> dispara a anomalia dele enquanto a do agente está ativa (janela de 10 s), a do agente explode e é substituída. Cada explosão vale
        450% do ATK mais um termo por tick restante (média de {d.remaining} s restantes: {fmtOne(d.mv)}% do ATK), com Proficiência, bônus de Disorder, DEF e RES; não crita.
        As fórmulas são de um guia de terceiros, conferido com o ZSim: não são dado do jogo.
      </p>
      <dl className="sc-facts compact">
        {d.mates.map((m) => (
          <div key={m.name}>
            <dt>
              {m.name} ({ATTRIBUTE_LABELS[m.attribute as keyof typeof ATTRIBUTE_LABELS] ?? m.attribute})
            </dt>
            <dd>{m.triggers.toFixed(1)} gatilhos</dd>
          </div>
        ))}
        <div>
          <dt>Gatilhos de outro atributo do time</dt>
          <dd>{d.teamTriggers.toFixed(1)}</dd>
        </div>
        <div>
          <dt>Explosões das anomalias do agente</dt>
          <dd>
            <b>{d.events.toFixed(1)}</b>
          </dd>
        </div>
        {share !== null && (
          <div>
            <dt>Parte do dano do combo</dt>
            <dd>{fmtPct(share)}</dd>
          </div>
        )}
      </dl>
    </div>
  )
}

/** Atordoamento: o Daze (Impacto) enche a barra do inimigo; atordoado, o time causa mais dano. */
function StunPanel({ ev }: { ev: Evaluation }) {
  const s = ev.stun!
  const on = useStore((st) => st.stunModel)
  const setOn = useStore((st) => st.setStunModel)
  const bar = useStore((st) => st.stunBar)
  const setBar = useStore((st) => st.setStunBar)
  const win = useStore((st) => st.stunWindow)
  const setWin = useStore((st) => st.setStunWindow)
  const r = s.report
  return (
    <section className="sc-anomaly" aria-label="Atordoamento">
      <h3>Atordoamento (Daze)</h3>
      <p className="hint" style={{ marginTop: 0 }}>
        Cada golpe soma Daze à barra do inimigo: multiplicador de Daze do golpe × <b>Impacto</b> do agente. Com a barra cheia o inimigo fica atordoado por um tempo e recebe o multiplicador de
        atordoamento. Quanto mais Impacto no time, mais cedo a barra enche e mais tempo o time passa com o bônus. Os multiplicadores de Daze vêm do ZSim (agentes sem dados usam a média da
        especialidade); o Daze da Cadeia e da Ultimate não conta, porque elas acontecem dentro da janela. A barra e a janela abaixo são suposições do cenário.
      </p>
      <label className="check" style={{ display: 'block', marginBottom: 8 }}>
        <input type="checkbox" checked={on} onChange={(e) => setOn(e.target.checked)} /> Atordoar pelo Daze no dano (experimental; desligado, o inimigo fica sempre atordoado e o Impacto não rende dano)
      </label>
      <label className="field" style={{ display: 'block', maxWidth: 360, marginBottom: 8 }}>
        <span className="hint">Chefe de referência</span>
        <select
          value={STUN_PRESETS.findIndex((p) => p.bar === bar && p.window === win)}
          onChange={(e) => {
            const p = STUN_PRESETS[Number(e.target.value)]
            if (p) {
              setBar(p.bar)
              setWin(p.window)
            }
          }}
        >
          {STUN_PRESETS.findIndex((p) => p.bar === bar && p.window === win) < 0 && <option value={-1}>Personalizado</option>}
          {STUN_PRESETS.map((p, i) => (
            <option key={p.label} value={i}>
              {p.label}
            </option>
          ))}
        </select>
      </label>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', maxWidth: 480, marginBottom: 8 }}>
        <NumberField label="Barra de Daze do inimigo" value={bar} onChange={setBar} />
        <NumberField label="Duração do atordoamento (s)" value={win} onChange={setWin} />
      </div>
      <dl className="sc-facts compact">
        <div>
          <dt>Impacto da build ({fmtOne(r.impact)})</dt>
          <dd>{fmtInt(r.own)} de Daze por rotação</dd>
        </div>
        <div>
          <dt>Daze dos colegas do time de referência</dt>
          <dd>{fmtInt(r.team)} por rotação</dd>
        </div>
        <div>
          <dt>Tempo para encher a barra de {fmtInt(s.model.bar)}</dt>
          <dd>{Number.isFinite(r.fill) ? `${r.fill.toFixed(1)} s` : '—'}</dd>
        </div>
        <div>
          <dt>Tempo atordoado</dt>
          <dd>
            <b>{fmtPct(r.uptime)}</b> ({r.windows.toFixed(1)} atordoamentos de {s.model.window} s por rotação de {s.model.seconds} s)
          </dd>
        </div>
        <div>
          <dt>Multiplicador de atordoamento médio</dt>
          <dd>
            × {s.avgMult.toFixed(2)} de × {s.fullMult.toFixed(2)}
          </dd>
        </div>
        <div>
          <dt>Dano que o tempo sem atordoamento tira (frente a sempre atordoado)</dt>
          <dd>{fmtPct(s.loss)}</dd>
        </div>
        <div>
          <dt>+10 de Impacto</dt>
          <dd>+{fmtPct(s.gainPer10)} de dano do time</dd>
        </div>
      </dl>
    </section>
  )
}

/** Energia do EX Special: de onde vem, quanto falta e o que o Regen. de Energia e os colegas (Yuzuha, W-Engines) mudam. */
function EnergyPanel({ ev }: { ev: Evaluation }) {
  const e = ev.energy!
  const limit = useStore((s) => s.energyLimit)
  const setLimit = useStore((s) => s.setEnergyLimit)
  const m = e.model
  const r = e.report
  const agent = AGENT_BY_KEY[ev.agentKey]
  return (
    <section className="sc-anomaly" aria-label="Energia">
      <h3>Energia dos EX Specials</h3>
      <p className="hint" style={{ marginTop: 0 }}>
        O EX Special gasta energia. A energia vem do <b>Regen. de Energia</b> (por segundo, em combate), dos golpes (cada ataque básico, contra-ataque e assistência devolve uma quantidade fixa,
        que o Regen. não multiplica) e de efeitos de colegas e de W-Engines. Se a rotação gasta mais do que entra, os EX que faltam não saem. Os números de custo e de energia dos golpes vêm do ZSim; o combo
        padrão é curto, então a falta aqui é uma estimativa, não a rotação real.
      </p>
      <label className="check" style={{ display: 'block', marginBottom: 8 }}>
        <input type="checkbox" checked={limit} onChange={(ev2) => setLimit(ev2.target.checked)} /> Limitar os EX pela energia no dano (experimental; desligado, o Regen. de Energia não entra na nota)
      </label>
      <dl className="sc-facts compact">
        <div>
          <dt>EX do combo × custo</dt>
          <dd>
            {m.exCasts} × {fmtInt(m.exCost)} = {fmtInt(m.need)} de energia
          </dd>
        </div>
        <div>
          <dt>Regen. de Energia da build ({r.er.toFixed(2)}/s × {m.seconds} s)</dt>
          <dd>{fmtOne(r.passive)}</dd>
        </div>
        {m.parts.map((p) => (
          <div key={p.label}>
            <dt>{p.label}</dt>
            <dd>{fmtOne(p.value)}</dd>
          </div>
        ))}
        <div>
          <dt>Energia que entra na rotação</dt>
          <dd>
            <b>{fmtOne(r.income)}</b> de {fmtInt(m.need)}
          </dd>
        </div>
        <div>
          <dt>EX que a energia sustenta</dt>
          <dd>
            <b>{r.casts.toFixed(1)}</b> de {m.exCasts}
          </dd>
        </div>
        <div>
          <dt>Só pelo Regen. passivo, um EX leva</dt>
          <dd>{Number.isFinite(r.secondsPerEx) ? `${r.secondsPerEx.toFixed(1)} s` : '—'}</dd>
        </div>
        <div>
          <dt>Regen. de Energia que fecha a rotação</dt>
          <dd>{r.erForFull > 0 ? `${r.erForFull.toFixed(2)}/s` : 'os golpes já bastam'}</dd>
        </div>
        <div>
          <dt>Dano que a falta de energia tira do combo</dt>
          <dd>{fmtPct(e.loss)}</dd>
        </div>
        <div>
          <dt>+0,1 de Regen. de Energia</dt>
          <dd>+{fmtPct(e.gainPer01)} de dano</dd>
        </div>
      </dl>
      <ul className="waste-list" aria-label="Como a energia entra no time">
        <li className="waste-info">
          Colegas que dão energia (nos dados): a <b>Yuzuha</b> devolve 25 a cada colega na Ultimate. A <b>Astra Yao</b> não dá energia ao time: o Elegant Vanity (5 a 7 de energia ao entrar um colega,
          1 vez a cada 5 s) é dela mesma, e ela gasta 25 por Tremolo, então para ela o Regen. de Energia é gasto, não presente.
        </li>
        <li className="waste-info">
          {agent.name}: {m.exCost > 0 ? `o EX gasta ${fmtInt(m.exCost)}.` : ''} O Regen. de Energia vem da W-Engine, do disco 6 (principal) e de sets de 2 peças (Swing Jazz, Moonlight Lullaby).
        </li>
      </ul>
    </section>
  )
}

/** Acúmulo de anomalia da rotação padrão: quantos gatilhos a barra do inimigo encheria e o que o time acrescenta. */
function AnomalyPanel({ ev }: { ev: Evaluation }) {
  const a = ev.anomaly!
  const rotation = useStore((s) => s.anomalyRotation)
  const setRotation = useStore((s) => s.setAnomalyRotation)
  const agent = AGENT_BY_KEY[ev.agentKey]
  const instant = agent.attribute === 'physical' || agent.attribute === 'ice' || agent.attribute === 'wind'
  return (
    <section className="sc-anomaly" aria-label="Acúmulo de anomalia">
      <h3>Acúmulo de anomalia</h3>
      <p className="hint" style={{ marginTop: 0 }}>
        A anomalia dispara quando a barra do atributo no inimigo enche. Acúmulo de cada golpe = base do golpe × Maestria ÷ 100 × (1 + bônus de acúmulo) × (1 − resistência
        do inimigo ao acúmulo).{' '}
        {a.rotation > 0 && !a.modeled ? (
          <>O combo deste agente foi calibrado à mão (efeitos próprios como Abloom, Frostburn ou Luminize): a anomalia usa a contagem fixa do combo e a frequência de gatilhos e o Disorder não entram no dano dele.</>
        ) : a.rotation > 0 ? (
          <>
            A <b>frequência de gatilhos entra no dano</b> da anomalia padrão do agente (Assalto, Queimadura etc.): o dano de cada anomalia é multiplicado pelos gatilhos abaixo, então
            Maestria, bônus de acúmulo e resistência do inimigo passam a render dano. Efeitos especiais (Abloom, Luminize, Frostburn) seguem a contagem fixa do combo.
          </>
        ) : (
          <>A frequência de gatilhos está desligada (duração 0): a anomalia usa a contagem fixa do combo.</>
        )}
      </p>
      <div style={{ maxWidth: 280, marginBottom: 8 }}>
        <NumberField label="Duração da rotação (s), 0 desliga" value={rotation} onChange={setRotation} />
      </div>
      <dl className="sc-facts compact">
        <div>
          <dt>Acúmulo base da rotação padrão</dt>
          <dd>{fmtInt(a.base)}</dd>
        </div>
        <div>
          <dt>Maestria em combate ({fmtInt(a.am)})</dt>
          <dd>× {a.amMult.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Bônus de acúmulo (kit e time)</dt>
          <dd>× {a.rateMult.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Resistência do inimigo ao acúmulo</dt>
          <dd>× {a.resMult.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Acúmulo efetivo</dt>
          <dd>{fmtInt(a.effective)}</dd>
        </div>
        <div>
          <dt>Limiar da barra (suposição, ZSim)</dt>
          <dd>{fmtInt(a.threshold)}</dd>
        </div>
        <div>
          <dt>Gatilhos que o acúmulo enche</dt>
          <dd>{a.triggers.toFixed(1)}</dd>
        </div>
        {a.rotation > 0 && (
          <div>
            <dt>
              Gatilhos que valem dano{a.dot && a.triggers > a.triggersUsed + 0.05 ? ` (contínua: no máximo ${(a.rotation / 10).toFixed(1)} em ${a.rotation} s)` : ''}
            </dt>
            <dd>
              <b>{a.triggersUsed.toFixed(1)}</b>
            </dd>
          </div>
        )}
        <div>
          <dt>+10 de Maestria</dt>
          <dd>+{fmtPct(a.perTenMastery)} de acúmulo</dd>
        </div>
      </dl>
      {a.buffs.length > 0 ? (
        <ul className="waste-list" aria-label="Buffs de acúmulo">
          {a.buffs.map((b, i) => (
            <li key={i} className="waste-info">
              <b>{b.kind === 'rate' ? `+${fmtPct(b.value)}` : `${b.value < 0 ? '−' : '+'}${fmtPct(Math.abs(b.value))} de resistência`}</b> de acúmulo: {b.label}
            </li>
          ))}
        </ul>
      ) : (
        <p className="hint">Nenhum bônus de acúmulo do kit nem do time de referência.</p>
      )}
      {a.disorder && <DisorderBlock ev={ev} />}
      <details className="disclosure">
        <summary>Golpes da rotação padrão ({a.rows.length})</summary>
        <ul className="waste-list">
          {a.rows.map((r) => (
            <li key={r.label} className="waste-info">
              {r.label}: {fmtOne(r.each)} × {r.count}
            </li>
          ))}
        </ul>
      </details>
      <p className="hint">
        {instant
          ? 'Neste atributo a anomalia é instantânea (Assalto, Estilhaço ou vento): cada gatilho a mais soma dano.'
          : 'Neste atributo a anomalia é contínua (10 s): disparar de novo dentro da janela só renova, então os gatilhos que valem dano ficam limitados pela duração da rotação.'}{' '}
        O Disorder conta só as explosões das anomalias do próprio agente (a de um colega que o agente sobrescreve não entra aqui). Repetir a mesma anomalia desacelera o acúmulo (o ZSim modela +2% no limiar por gatilho). O limiar de 3.000 (3.600 no Físico) é do ZSim, não do jogo.
      </p>
    </section>
  )
}

function Explainer() {
  return (
    <div className="explain-body">
      <p>
        A <b>nota da build é composta</b> (a HoYoverse não tem nota oficial; os sites usam Crit Value, rolls úteis e, só o Fribbels, o dano contra um
        benchmark). Média ponderada de quatro eixos: <b>Dano</b> (45%, descrito abaixo — ou <b>Valor no time</b> com o mesmo peso para agentes de Suporte, Atordoamento e Defesa), <b>Discos</b> (10%, nota média das peças pelo ganho dos substats, com a peça de benchmark realista valendo 100%),{' '}
        <b>Metas de stat</b> (25%, o &quot;Best Endgame Stats&quot; do Prydwen) e <b>Build recomendada</b> (20%: sets pela performance relativa do Prydwen, mains dos discos 4/5/6 pela
        ordem dele e W-Engine pela performance na lista). Dados da aba Build de cada agente no Prydwen, lidos em 12/11/2026. Se um eixo não tem dados, os outros se renormalizam.
      </p>
      <p>
        O eixo de Dano segue o Benchmark Scoring do Fribbels (HSR Optimizer), adaptado ao ZZZ. O dano do combo, no cenário de referência (inimigo e time fixos, veja o painel acima), com o mesmo W-Engine, nível e kit, é comparado com três builds geradas na hora, todas com os sets e as mains de referência (os seus sets, se estiverem entre os recomendados
        pelos guias; senão, os melhores recomendados):
      </p>
      <ul>
        <li>
          <b>0% (base):</b> nenhum substat.
        </li>
        <li>
          <b>100% (benchmark):</b> uma build forte mas realista. Cada disco começa com 4 substats fixos (1 roll cada, escolhidos os melhores) e ganha 5
          upgrades aleatórios entre eles; como o sorteio é aleatório, cada um dos 4 recebe em média 5/4 de roll a mais (valor esperado), em vez de
          todos os upgrades irem para o melhor stat.
        </li>
        <li>
          <b>200% (perfeita):</b> 54 rolls (9 por disco) distribuídos no melhor lugar, com sorte máxima: todos os upgrades no melhor stat do disco.
        </li>
      </ul>
      <p>
        Abaixo do benchmark, nota = (dano − base) / (benchmark − base). Acima, nota = 100% + (dano − benchmark) / (perfeita − benchmark). Sempre
        respeitando 4 substats distintos por disco, nenhum igual à main.
      </p>
      <p>
        Faixas: F+ 45%, D 50%, D+ 55%, C 60%, C+ 65%, B 70%, B+ 75%, A 80%, A+ 85%, S 90%, S+ 95%, <b>SS 100%</b>, SS+ 106%, SSS 113%, SSS+ 121%, WTF
        130%, WTF+ 140% e <b>PHAETHON 150%</b>, o equivalente ao AEON do Fribbels, com o nome do Proxy lendário de New Eridu. Como lá, PHAETHON só vale
        para discos verificados (importados do jogo pelo UID).
      </p>
      <p>
        A nota de cada disco é a soma dos rolls ponderada pelo peso de cada substat, dividida pelo máximo possível para aquela main (6 rolls no melhor stat e
        os outros 3 substats nos seguintes), em passos de 5% como o Stat Score do Fribbels: F+ 5%, D 10%, C 20%, B 30%, A 40%, S 50%, SS 60%, SSS 70%, WTF
        80%, WTF+ 85% e PHAETHON 90%.
      </p>
    </div>
  )
}

type TabId = 'ganho' | 'rolls' | 'sobra' | 'anomalia' | 'energia' | 'atordoamento' | 'time' | 'wengine' | 'mindscape' | 'kit' | 'nota'

/** Análises abaixo dos discos, em abas, para a página não virar um rolo comprido. */
function AnalysisTabs({ ev, tab, onTab }: { ev: Evaluation; tab: TabId; onTab: (t: TabId) => void }) {
  const s = ev.score!
  const wasted = s.waste.reduce((a, w) => a + w.rolls, 0)
  const tabs: { id: TabId; label: string; badge?: string }[] = [
    { id: 'ganho', label: 'Onde melhorar' },
    { id: 'rolls', label: 'Rolls' },
    { id: 'sobra', label: 'Sobras', badge: wasted >= 0.05 ? fmtOne(wasted) : undefined },
    ...(ev.anomaly ? [{ id: 'anomalia' as const, label: 'Anomalia' }] : []),
    ...(ev.energy ? [{ id: 'energia' as const, label: 'Energia' }] : []),
    ...(ev.stun ? [{ id: 'atordoamento' as const, label: 'Atordoamento' }] : []),
    ...(ev.teamValue ? [{ id: 'time' as const, label: 'Valor no time' }] : []),
    { id: 'wengine', label: 'W-Engines' },
    { id: 'mindscape', label: 'Mindscapes' },
    { id: 'kit', label: 'Kit' },
    { id: 'nota', label: 'Como funciona' },
  ]
  const current = tabs.some((t) => t.id === tab) ? tab : 'ganho'
  const move = (e: KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const next = tabs[(i + d + tabs.length) % tabs.length]
    onTab(next.id)
    document.getElementById(`tab-${next.id}`)?.focus()
  }
  return (
    <section className="sc-analysis">
      <div className="sc-tabs" role="tablist" aria-label="Análise da build">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={current === t.id}
            aria-controls="sc-tabpanel"
            tabIndex={current === t.id ? 0 : -1}
            onClick={() => onTab(t.id)}
            onKeyDown={(e) => move(e, i)}
          >
            {t.label}
            {t.badge && <span className="tab-badge">{t.badge}</span>}
          </button>
        ))}
      </div>
      <div className={`sc-tabpanel tp-${current}`} id="sc-tabpanel" role="tabpanel" aria-labelledby={`tab-${current}`}>
        {current === 'ganho' && <Upgrades ev={ev} />}
        {current === 'rolls' && <RollsCompare ev={ev} />}
        {current === 'sobra' && <WastePanel ev={ev} />}
        {current === 'anomalia' && ev.anomaly && <AnomalyPanel ev={ev} />}
        {current === 'energia' && ev.energy && <EnergyPanel ev={ev} />}
        {current === 'atordoamento' && ev.stun && <StunPanel ev={ev} />}
        {current === 'time' && ev.teamValue && <TeamValuePanel ev={ev} />}
        {current === 'wengine' && <WengineComparePanel ev={ev} />}
        {current === 'mindscape' && <MindscapeComparePanel ev={ev} />}
        {current === 'kit' && <KitPanel agentKey={ev.agentKey} wengineKey={ev.wengineKey} kit={ev.kit} />}
        {current === 'nota' && <Explainer />}
      </div>
    </section>
  )
}

export function BuildsPage({ onOptimize }: { onOptimize: () => void }) {
  const state = useStore()
  const { discs, agentKey, setAgent } = state
  const roster = useMemo(() => equippedAgents(discs), [discs])
  // A nota do agente na tela sai do cache. Quando ainda não existe (discos novos, mindscape ou combo mudados), a página
  // pinta primeiro e calcula logo depois: enquanto isso fica a nota anterior do mesmo agente, esmaecida, ou um aviso
  // de "calculando" na primeira vez. Sem discos não há conta pesada, então sai na hora.
  const [, recalc] = useReducer((x: number) => x + 1, 0)
  const lastShown = useRef(new Map<string, Evaluation>())
  // inventário novo (outro UID ou Limpar): a nota anterior é de outros discos e não serve nem de prévia
  const shownFor = useRef(discs)
  if (shownFor.current !== discs) {
    shownFor.current = discs
    lastShown.current = new Map()
  }
  const fresh = peekEvaluation(state, agentKey) ?? (roster.includes(agentKey) ? undefined : evaluateAgentCached(state, agentKey))
  if (fresh) lastShown.current.set(agentKey, fresh)
  const ev = fresh ?? lastShown.current.get(agentKey) ?? pendingEvaluation(state, agentKey)
  const pending = !fresh
  useEffect(() => {
    if (fresh) return
    const id = setTimeout(() => {
      evaluateAgentCached(useStore.getState(), agentKey)
      recalc()
    }, 0)
    return () => clearTimeout(id)
  })
  const evals = useRosterEvals(state, roster)
  const accent = agentAccent(agentKey)
  const [tab, setTab] = useState<TabId>('ganho')
  const capKeys = new Set(ev.score?.waste.filter((w) => w.kind === 'cap').map((w) => w.key) ?? [])
  const topGain = ev.score ? [...ev.score.discs].filter((d) => d.upsideBench > 0.01).sort((a, b) => b.upsideBench - a.upsideBench)[0] : undefined
  const idx = roster.indexOf(agentKey)
  const step = (d: number) => roster.length > 1 && setAgent(roster[(Math.max(0, idx) + d + roster.length) % roster.length])

  // setas do teclado trocam de agente, como na tela de agentes do jogo (fora de campos, abas e janelas)
  useEffect(() => {
    if (roster.length < 2) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
      if (!d) return
      const t = e.target as HTMLElement | null
      if (t?.closest('input, select, textarea, [contenteditable], [role="tablist"], [role="listbox"], [role="dialog"], dialog')) return
      if (document.querySelector('dialog[open], [role="dialog"]')) return
      e.preventDefault()
      setAgent(roster[(Math.max(0, roster.indexOf(agentKey)) + d + roster.length) % roster.length])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [roster, agentKey, setAgent])

  const focusUid = () => {
    const input = document.querySelector<HTMLInputElement>('.uid-form input')
    input?.scrollIntoView({ block: 'center' })
    input?.focus({ preventScroll: true })
  }

  return (
    <div className={`builds${discs.length ? '' : ' no-discs'}`}>
      <aside className="builds-side">
        <Roster evals={evals} selected={agentKey} onSelect={setAgent} />
        <div className="builds-inv">
          <Inventory />
        </div>
      </aside>
      <main className={`showcase${pending ? ' stale' : ''}`} style={{ ['--accent' as string]: accent }} aria-busy={pending}>
        <div className="sc-top">
          <Portrait ev={ev} roster={roster} onPrev={roster.length > 1 ? () => step(-1) : undefined} onNext={roster.length > 1 ? () => step(1) : undefined} />
          {ev.detail ? (
            <>
              <StatsPanel ev={ev} />
              <ScorePanel ev={ev} onEdit={onOptimize} />
            </>
          ) : pending ? (
            <div className="sc-nodiscs sc-pending">
              <h3>Calculando a nota…</h3>
              <p>Comparando a build de {AGENT_BY_KEY[agentKey]?.name ?? agentKey} com a de benchmark e a perfeita.</p>
              <span className="progress" aria-hidden>
                <span />
              </span>
            </div>
          ) : (
            <div className={`sc-nodiscs${discs.length ? '' : ' welcome'}`}>
              {discs.length || ev.error ? (
                <>
                  <h3>{ev.error ? 'Não deu para avaliar' : 'Nenhum disco equipado'}</h3>
                  <p>
                    {ev.error ??
                      `O inventário não tem discos equipados em ${AGENT_BY_KEY[agentKey]?.name ?? agentKey}. Puxe o seu perfil pelo UID (traz os agentes da vitrine do jogo) ou monte uma build para ele no otimizador.`}
                  </p>
                </>
              ) : (
                <>
                  <h3>Bem-vindo, Proxy</h3>
                  <p>Veja a nota das builds dos seus agentes e descubra quais discos trocar. Comece trazendo os seus discos:</p>
                  <ol className="es-steps">
                    <li>
                      <span className="es-num" aria-hidden>
                        1
                      </span>
                      <span>
                        <b className="es-title">Puxe a sua conta pelo UID</b>
                        <span className="es-detail">
                          Digite o UID do jogo no painel Inventário. Vêm os agentes da vitrine do perfil (até 6), com W-Engine, mindscape e discos.
                        </span>
                        <span className="es-actions">
                          <button type="button" className="btn primary small" onClick={focusUid}>
                            Digitar meu UID
                          </button>
                        </span>
                      </span>
                    </li>
                    <li>
                      <span className="es-num" aria-hidden>
                        2
                      </span>
                      <span>
                        <b className="es-title">Veja a nota de cada agente</b>
                        <span className="es-detail">De D a SSS+, com a nota de cada disco, os rolls úteis e onde está o maior ganho.</span>
                      </span>
                    </li>
                    <li>
                      <span className="es-num" aria-hidden>
                        3
                      </span>
                      <span>
                        <b className="es-title">Otimize</b>
                        <span className="es-detail">Na aba Otimizar, a busca testa todas as combinações do inventário e mostra as que dão mais dano.</span>
                      </span>
                    </li>
                  </ol>
                </>
              )}
              <button type="button" className="btn" onClick={onOptimize}>
                Otimizar uma build para {AGENT_BY_KEY[agentKey]?.name ?? agentKey}
              </button>
            </div>
          )}
        </div>
        {ev.score && (
          <>
            <div className="sc-discs-head">
              <h3>Drive Discs</h3>
              <ul className="dlegend" aria-label="Legenda dos substats">
                <li>
                  <span className="pips">
                    <i className="base" />
                    <i />
                    <i />
                  </span>
                  1 valor inicial + upgrades
                </li>
                <li className="lg-hi">stat forte</li>
                <li className="lg-mid">stat médio</li>
                <li className="lg-none">sem efeito</li>
                <li className="lg-over">▲ acima do teto</li>
              </ul>
            </div>
            <div className="sc-discs">
              {DISC_SLOTS.map((slot) => {
                const ds = ev.score!.discs.find((d) => d.disc.slotKey === slot)
                return ds ? <DiscCard key={slot} ds={ds} weights={ev.score!.weights} capped={capKeys} top={ds === topGain} /> : <EmptySlot key={slot} slot={slot} agentKey={ev.agentKey} />
              })}
            </div>
            <AnalysisTabs ev={ev} tab={tab} onTab={setTab} />
          </>
        )}
      </main>
    </div>
  )
}
