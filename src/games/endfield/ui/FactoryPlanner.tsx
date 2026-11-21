import { type ReactNode, useEffect, useMemo, useState } from 'react'
import { href } from '../../../hub/route'
import { parseRichTokens, scrollToTop } from '../../../hub/text'
import {
  compareFactoryVersions,
  ENDGAME_MASTER,
  FACTORY_STAGE_ORDER,
  FACTORY_VERSION_BY_ID,
  FACTORY_VERSION_IDS,
  FACTORY_VERSIONS,
  type FactoryStageId,
  type FactoryVersionId,
} from '../factories'
import { diffMapAreas, MAP_REGIONS, type MapAreaDiff, type MapRegionId } from '../factoryMapDiff'

const pad = (n: number) => String(n).padStart(2, '0')
const STORAGE_STATE = 'ef:factory-state'
const STORAGE_CHECKS = 'ef:factory-checks'

type FactoryView = 'versao' | 'migracao' | 'endgame'

interface SavedFactoryState {
  view: FactoryView
  version: FactoryVersionId
  stage: FactoryStageId
  from: FactoryVersionId
  to: FactoryVersionId
}

const DEFAULT_STATE: SavedFactoryState = {
  view: 'versao',
  version: '1.6',
  stage: 'pico',
  from: '1.0',
  to: '1.6',
}

function loadFactoryState(): SavedFactoryState {
  try {
    const raw = sessionStorage.getItem(STORAGE_STATE)
    if (raw) {
      const p = JSON.parse(raw) as Partial<SavedFactoryState>
      const validView = p.view === 'versao' || p.view === 'migracao' || p.view === 'endgame' ? p.view : DEFAULT_STATE.view
      const validV = (id: unknown, fb: FactoryVersionId): FactoryVersionId =>
        typeof id === 'string' && Object.hasOwn(FACTORY_VERSION_BY_ID, id) ? (id as FactoryVersionId) : fb
      const validStage: FactoryStageId = p.stage === 'inicio' || p.stage === 'transicao' || p.stage === 'pico' ? p.stage : DEFAULT_STATE.stage
      return {
        view: validView,
        version: validV(p.version, DEFAULT_STATE.version),
        stage: validStage,
        from: validV(p.from, DEFAULT_STATE.from),
        to: validV(p.to, DEFAULT_STATE.to),
      }
    }
  } catch {
    /* sem sessionStorage */
  }
  return DEFAULT_STATE
}

function loadChecks(): Record<string, boolean> {
  try {
    const raw = sessionStorage.getItem(STORAGE_CHECKS)
    if (raw) return JSON.parse(raw) as Record<string, boolean>
  } catch {
    /* sem sessionStorage */
  }
  return {}
}

function renderRich(text: string): ReactNode {
  const tokens = parseRichTokens(text)
  if (tokens.length === 1 && tokens[0].kind === 'text') return text
  return tokens.map((tok, i) =>
    tok.kind === 'link' && tok.href ? (
      <a key={i} className="ef-ref" href={tok.href}>
        {tok.value}
      </a>
    ) : tok.kind === 'strong' ? (
      <strong key={i}>{tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="ef-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    ),
  )
}

const BASE = import.meta.env?.BASE_URL ?? '/'

const MIGRATION_PRESETS: { label: string; from: FactoryVersionId; to: FactoryVersionId; hint: string }[] = [
  { label: 'Voltei da v1.0 → v1.6', from: '1.0', to: '1.6', hint: 'Atalho pulando layouts intermediários' },
  { label: 'Parei na v1.2 → v1.6', from: '1.2', to: '1.6', hint: 'Do Hetonite direto para Gás + Pousada' },
  { label: 'Atualizar Gás v1.4 → v1.6', from: '1.4', to: '1.6', hint: 'Cloudseeder Nv. 4 + Yuanyuan Manor' },
  { label: 'Simplificar v1.6 → v1.2', from: '1.6', to: '1.2', hint: 'Recuo pré-Gás / rede sem Cuprium' },
]

export function FactoryPlanner() {
  const [state, setState] = useState<SavedFactoryState>(loadFactoryState)
  const [checks, setChecks] = useState<Record<string, boolean>>(loadChecks)

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_STATE, JSON.stringify(state))
    } catch {
      /* ignora */
    }
  }, [state])

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_CHECKS, JSON.stringify(checks))
    } catch {
      /* ignora */
    }
  }, [checks])

  useEffect(() => {
    if (state.view !== 'versao') return
    const rail = document.querySelector<HTMLElement>('.ef-fac-rail')
    const active = rail?.querySelector<HTMLElement>('.ef-fac-ver.is-active')
    if (rail && active && rail.scrollWidth > rail.clientWidth) {
      rail.scrollLeft = Math.max(0, active.offsetLeft - rail.clientWidth / 2 + active.clientWidth / 2)
    }
  }, [state.version, state.view])

  const currentIdx = FACTORY_VERSION_IDS.indexOf(state.version)
  const current = FACTORY_VERSIONS[currentIdx]
  const prevVersion = currentIdx > 0 ? FACTORY_VERSIONS[currentIdx - 1] : null
  const nextVersion = currentIdx < FACTORY_VERSIONS.length - 1 ? FACTORY_VERSIONS[currentIdx + 1] : null
  const stagePlan = current.stages[state.stage]

  const comparison = useMemo(() => compareFactoryVersions(state.from, state.to), [state.from, state.to])

  const stageCheckKeys = stagePlan.checklist.map((_, i) => `${state.version}:${state.stage}:${i}`)
  const doneChecks = stageCheckKeys.filter((k) => checks[k]).length

  const toggleCheck = (key: string) => setChecks((c) => ({ ...c, [key]: !c[key] }))
  const clearStageChecks = () =>
    setChecks((c) => {
      const next = { ...c }
      for (const k of stageCheckKeys) delete next[k]
      return next
    })

  const openMigration = (from: FactoryVersionId, to: FactoryVersionId, scrollToBoard = false) => {
    setState((s) => ({ ...s, view: 'migracao', from, to }))
    if (scrollToBoard) {
      requestAnimationFrame(() => {
        document.getElementById('ef-mapdiff-board')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else {
      scrollToTop()
    }
  }

  const jumpToVersion = (id: FactoryVersionId) => {
    setState((s) => ({ ...s, view: 'versao', version: id }))
    scrollToTop()
  }

  const sceneInfo =
    state.view === 'migracao'
      ? { file: 'scene-3.webp', label: `Talos-II · AIC Migração · v${state.from} ⇄ v${state.to}` }
      : state.view === 'endgame'
        ? { file: 'scene-5.webp', label: `Talos-II · AIC Endgame v${ENDGAME_MASTER.version} · Valley IV · Wuling · Si's Painting` }
        : current.id === '1.0'
          ? { file: 'scene-1.webp', label: `Talos-II · AIC Terminal · v1.0 · Valley IV & Wuling I` }
          : { file: 'scene-5.webp', label: `Talos-II · AIC Terminal · v${current.id} · ${current.regionFocus}` }

  return (
    <article className="ef-fac" aria-labelledby="ef-fac-title">
      <figure className="ef-scene wide ef-fac-scene" aria-hidden>
        <img src={`${BASE}endfield/ui/${sceneInfo.file}`} alt="" loading="eager" decoding="async" width={1280} height={720} />
        <figcaption>
          <span>// {sceneInfo.label}</span>
          <span className="ef-scene-rec">● REC</span>
        </figcaption>
      </figure>

      <p className="ef-hud">
        <span>// Fábricas AIC · v1.0 ↔ v1.6</span>
        <span className="ef-hud-count">
          {pad(currentIdx + 1)} <i>/</i> {pad(FACTORY_VERSIONS.length)}
        </span>
      </p>
      <h1 id="ef-fac-title" className="ef-title small">
        Fábricas AIC por versão e endgame
      </h1>
      <p className="ef-lead">
        Recomendações práticas para cada patch de Arknights: Endfield (da <strong>v1.0 à v1.6</strong>), para cada momento da conta (<strong>Início, Transição e Pico</strong>),
        simulador de migração <strong>vai e volta entre versões</strong>, comparativo <strong>Antes × Depois em cada área do mapa</strong> e o{' '}
        <strong>Plano Mestre Geral de Endgame</strong>.
      </p>

      {/* Navegação principal dos 3 modos */}
      <div className="ef-fac-modes" role="tablist" aria-label="Modos do planejador de fábricas">
        {(
          [
            ['versao', '01', 'Por versão (v1.0 ↔ v1.6)', 'Timeline vai-e-volta + 3 momentos + Antes × Depois'],
            ['migracao', '02', 'Migração (De ⇄ Para)', 'O que pular, manter ou reformar em cada área'],
            ['endgame', '03', 'Geral no Endgame (v1.6)', 'Valley IV + Wuling + Yuanyuan + Anti-Apagão'],
          ] as const
        ).map(([id, num, label, sub]) => (
          <button
            key={id}
            id={`ef-fac-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={state.view === id}
            aria-controls={`ef-fac-panel-${id}`}
            className={`ef-fac-mode${state.view === id ? ' is-active' : ''}`}
            onClick={() => setState((s) => ({ ...s, view: id }))}
          >
            <span className="ef-fac-mode-n">{num}</span>
            <b>{label}</b>
            <small>{sub}</small>
          </button>
        ))}
      </div>

      {/* ============================================================ MODO 01: POR VERSÃO */}
      {state.view === 'versao' && (
        <section id="ef-fac-panel-versao" role="tabpanel" aria-labelledby="ef-fac-tab-versao" className="ef-fac-pane">
          {/* Barra de linha do tempo com vai e volta */}
          <div className="ef-fac-timeline" aria-label="Selecionar versão do jogo">
            <button
              type="button"
              className="ef-fac-stepbtn is-prev"
              disabled={!prevVersion}
              onClick={() => prevVersion && setState((s) => ({ ...s, version: prevVersion.id }))}
              aria-label={prevVersion ? `Voltar para versão ${prevVersion.id}` : 'Já está na primeira versão'}
            >
              ← {prevVersion ? `v${prevVersion.id}` : 'Início'}
            </button>

            <ol className="ef-fac-rail">
              {FACTORY_VERSIONS.map((v) => (
                <li key={v.id}>
                  <button
                    type="button"
                    className={`ef-fac-ver${v.id === state.version ? ' is-active' : ''} is-${v.rebuildImpact}`}
                    aria-pressed={v.id === state.version}
                    onClick={() => setState((s) => ({ ...s, version: v.id }))}
                  >
                    <b>v{v.id}</b>
                    <span>{v.shortBadge}</span>
                  </button>
                </li>
              ))}
            </ol>

            <button
              type="button"
              className="ef-fac-stepbtn is-next"
              disabled={!nextVersion}
              onClick={() => nextVersion && setState((s) => ({ ...s, version: nextVersion.id }))}
              aria-label={nextVersion ? `Avançar para versão ${nextVersion.id}` : 'Já está na versão mais recente'}
            >
              {nextVersion ? `v${nextVersion.id}` : 'Atual'} →
            </button>
          </div>

          {/* Cabeçalho da versão selecionada */}
          <div className="ef-fac-hero">
            <div className="ef-fac-hero-top">
              <span className="ef-fac-ver-tag">VERSÃO {current.id}</span>
              <span className={`ef-fac-impact is-${current.rebuildImpact}`}>{current.rebuildLabel}</span>
              <span className="ef-fac-date">
                {current.releaseDate} · {current.regionFocus}
              </span>
            </div>
            <h2>
              {current.patchName} — {current.headline}
            </h2>
            <p>{renderRich(current.summary)}</p>

            <ul className="ef-highlights" aria-label={`Metas numéricas da versão ${current.id}`}>
              <li>
                <b>
                  {current.metrics.originium} / {current.metrics.ferrium} / {current.metrics.cuprium}
                </b>
                <span>Minérios / min (Ori · Fer · Cup)</span>
                <small>{current.metrics.xiragen > 0 ? `+ ${current.metrics.xiragen}/min Xiragen (Gás)` : 'Sem produção de Gás nesta versão'}</small>
              </li>
              <li>
                <b>{current.metrics.forges} forjas</b>
                <span>Forges of the Sky</span>
                <small>{current.metrics.forges * 30} Xiranite/min no teto · {current.aicTier}</small>
              </li>
              <li>
                <b>{current.metrics.regDev}</b>
                <span>Desenvolvimento Regional</span>
                <small>Metastorage: {current.metrics.metastorage}</small>
              </li>
              <li>
                <b>{current.metrics.billsPerHour}</b>
                <span>Referência de Stock Bills</span>
                <small>Energia: {current.metrics.keyPower}</small>
              </li>
            </ul>
          </div>

          {/* Seletor de momento do jogo dentro da versão */}
          <div className="ef-fac-stages" role="tablist" aria-label={`Momento do jogo na versão ${current.id}`}>
            {FACTORY_STAGE_ORDER.map((st) => (
              <button
                key={st.id}
                id={`ef-stage-tab-${st.id}`}
                type="button"
                role="tab"
                aria-selected={state.stage === st.id}
                aria-controls="ef-stage-panel"
                className={`ef-fac-stage${state.stage === st.id ? ' is-active' : ''}`}
                onClick={() => setState((s) => ({ ...s, stage: st.id }))}
              >
                <span>{st.short}</span>
                <b>{current.stages[st.id].label}</b>
              </button>
            ))}
          </div>

          {/* Plano do momento selecionado */}
          <section id="ef-stage-panel" role="tabpanel" aria-labelledby={`ef-stage-tab-${state.stage}`} className="ef-fac-stage-body">
            <div className="ef-fac-stage-head">
              <div>
                <p className="ef-fac-kicker">// QUANDO USAR: {stagePlan.when}</p>
                <h3>{stagePlan.label}</h3>
                <p className="ef-fac-goal">
                  <strong>Objetivo:</strong> {stagePlan.goal}
                </p>
              </div>
              <button type="button" className="ef-btn ghost" onClick={() => openMigration(current.id, '1.6')}>
                {current.id === '1.6' ? 'Simular migração' : `Migrar v${current.id} → v1.6`}
              </button>
            </div>

            <p className="ef-fac-prose">{renderRich(stagePlan.summary)}</p>

            {/* Mapa de bases para este momento */}
            <h4 className="ef-fac-subh">// Alocação recomendada por base / outpost</h4>
            <ul className="ef-fac-bases">
              {stagePlan.bases.map((b, i) => (
                <li key={`${i}-${b.base}-${b.role}`}>
                  <div className="ef-fac-base-top">
                    <b>{b.base}</b>
                    <span className="ef-fac-region">{b.region}</span>
                  </div>
                  <p className="ef-fac-base-role">{b.role}</p>
                  <p className="ef-fac-base-prod">
                    <strong>Produz:</strong> {renderRich(b.produces)}
                  </p>
                  {b.note && <p className="ef-fac-base-note">{renderRich(b.note)}</p>}
                </li>
              ))}
            </ul>

            {/* Passos práticos */}
            <h4 className="ef-fac-subh">// Ordem de execução neste momento</h4>
            <ol className="ef-steps">
              {stagePlan.steps.map((st, i) => (
                <li key={`${i}-${st.title}`}>
                  <span className="ef-step-n" aria-hidden>
                    {pad(i + 1)}
                  </span>
                  <div>
                    <b>{st.title}</b>
                    <p>{renderRich(st.text)}</p>
                  </div>
                </li>
              ))}
            </ol>

            {/* Checklist interativa + O que evitar */}
            <div className="ef-fac-split">
              <div className="ef-fac-box">
                <div className="ef-fac-box-head">
                  <b>
                    // Checklist da fase ({doneChecks}/{stagePlan.checklist.length})
                  </b>
                  {doneChecks > 0 && (
                    <button type="button" className="ef-fac-linkbtn" onClick={clearStageChecks}>
                      Limpar
                    </button>
                  )}
                </div>
                <ul className="ef-fac-checks">
                  {stagePlan.checklist.map((item, i) => {
                    const key = stageCheckKeys[i]
                    const checked = Boolean(checks[key])
                    return (
                      <li key={key} className={checked ? 'is-done' : undefined}>
                        <label>
                          <input type="checkbox" checked={checked} onChange={() => toggleCheck(key)} />
                          <span>{renderRich(item)}</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              </div>

              <div className="ef-fac-box is-warn">
                <div className="ef-fac-box-head">
                  <b>// Armadilhas para evitar</b>
                </div>
                <ul className="ef-fac-avoid">
                  {stagePlan.avoid.map((av, i) => (
                    <li key={`${i}-${av}`}>{renderRich(av)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* O que mudou vs versão anterior (Vai e Volta) */}
          <div className="ef-compare" aria-label={`O que manter e o que mudar na versão ${current.id}`}>
            <h3 className="ef-compare-title">
              // Vai e volta · {prevVersion ? `Da v${prevVersion.id} para a v${current.id}` : `Fundação da v${current.id}`}
            </h3>
            <div className="ef-compare-grid">
              <div className="ef-compare-col">
                <div className="ef-compare-head">
                  <b>O que MANTER intacto</b>
                  <span className="ef-compare-badge">Zero retrabalho</span>
                </div>
                <ul>
                  {current.keepFromPrevious.map((k, i) => (
                    <li key={`${i}-${k}`}>{renderRich(k)}</li>
                  ))}
                </ul>
              </div>
              <div className="ef-compare-col is-alt">
                <div className="ef-compare-head">
                  <b>O que ADICIONAR ou REFORMAR</b>
                  <span className="ef-compare-badge">{current.rebuildLabel}</span>
                </div>
                <ul>
                  {current.rebuildOrAdjust.map((r, i) => (
                    <li key={`${i}-${r}`}>{renderRich(r)}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="ef-compare-verdict">
              <span>// NOVIDADES DA v{current.id}:</span> {renderRich(current.newSystems.join(' · '))}
            </p>
          </div>

          {/* Nota de evento vai-e-volta (1.2 e 1.5) */}
          {current.eventNote && (
            <aside className="ef-callout is-example" aria-label={current.eventNote.title}>
              <span className="ef-callout-tag">// EVENTO AIC TEMPORÁRIO · IDA E VOLTA</span>
              <h3>{current.eventNote.title}</h3>
              <p>
                <strong>Itens:</strong> {renderRich(current.eventNote.goods)}
              </p>
              <p>
                <strong>Onde montar:</strong> {renderRich(current.eventNote.where)}
              </p>
              <p>
                <strong>Como voltar ao normal depois:</strong> {renderRich(current.eventNote.backAndForth)}
              </p>
            </aside>
          )}

          {/* Antes e Depois por cada área de cada parte do mapa */}
          <MapBeforeAfterBoard
            fromVersion={prevVersion ? prevVersion.id : null}
            toVersion={current.id}
            title={prevVersion ? `Antes e Depois em cada área do mapa (v${prevVersion.id} → v${current.id})` : 'Antes e Depois em cada área do mapa (Início da conta → v1.0)'}
          />

          {/* Barra inferior de navegação vai e volta */}
          <nav className="ef-pager" aria-label="Navegar entre versões da fábrica">
            {prevVersion ? (
              <button type="button" className="ef-fac-pager-btn" onClick={() => jumpToVersion(prevVersion.id)}>
                <small>← Voltar versão</small>
                <b>
                  v{prevVersion.id} · {prevVersion.patchName}
                </b>
              </button>
            ) : (
              <button type="button" className="ef-fac-pager-btn" onClick={() => setState((s) => ({ ...s, view: 'endgame' }))}>
                <small>Ver resumo final</small>
                <b>Plano Mestre Geral de Endgame (v1.6)</b>
              </button>
            )}
            {nextVersion ? (
              <button type="button" className="ef-fac-pager-btn is-right" onClick={() => jumpToVersion(nextVersion.id)}>
                <small>Avançar versão →</small>
                <b>
                  v{nextVersion.id} · {nextVersion.patchName}
                </b>
              </button>
            ) : (
              <button type="button" className="ef-fac-pager-btn is-right" onClick={() => setState((s) => ({ ...s, view: 'endgame' }))}>
                <small>Visão completa →</small>
                <b>Abrir Plano Mestre Geral de Endgame</b>
              </button>
            )}
          </nav>
        </section>
      )}

      {/* ============================================================ MODO 02: MIGRAÇÃO VAI E VOLTA */}
      {state.view === 'migracao' && (
        <section id="ef-fac-panel-migracao" role="tabpanel" aria-labelledby="ef-fac-tab-migracao" className="ef-fac-pane">
          <div className="ef-fac-mig-bar">
            <label className="ef-fac-select">
              <span>Sua fábrica está na versão</span>
              <select value={state.from} onChange={(e) => setState((s) => ({ ...s, from: e.target.value as FactoryVersionId }))}>
                {FACTORY_VERSIONS.map((v) => (
                  <option key={v.id} value={v.id}>
                    v{v.id} — {v.patchName} ({v.shortBadge})
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              className="ef-fac-swap"
              title="Inverter origem e destino (vai e volta)"
              onClick={() => setState((s) => ({ ...s, from: s.to, to: s.from }))}
            >
              ⇄ Inverter
            </button>

            <label className="ef-fac-select">
              <span>Quer ir (ou voltar) para</span>
              <select value={state.to} onChange={(e) => setState((s) => ({ ...s, to: e.target.value as FactoryVersionId }))}>
                {FACTORY_VERSIONS.map((v) => (
                  <option key={v.id} value={v.id}>
                    v{v.id} — {v.patchName} ({v.shortBadge})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Atalhos rápidos */}
          <div className="ef-fac-presets" aria-label="Atalhos comuns de migração">
            <span>// Atalhos:</span>
            {MIGRATION_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                className={state.from === p.from && state.to === p.to ? 'is-active' : undefined}
                title={p.hint}
                onClick={() => setState((s) => ({ ...s, from: p.from, to: p.to }))}
              >
                {p.label}
              </button>
            ))}
          </div>

          {/* Veredito da migração */}
          <aside className={`ef-fac-verdict is-${comparison.verdictTag}`}>
            <span className="ef-fac-verdict-pill">
              {comparison.direction === 'downgrade'
                ? '// RECUO / SIMPLIFICAÇÃO'
                : comparison.verdictTag === 'atalho'
                  ? '// ATALHO INTELIGENTE'
                  : comparison.verdictTag === 'manter'
                    ? '// ZERO REBUILD'
                    : '// PLANO DE TRANSIÇÃO'}
            </span>
            <h2>{comparison.verdictTitle}</h2>
            <p>{renderRich(comparison.verdictText)}</p>
          </aside>

          {/* Trilha de versões atravessadas */}
          {comparison.crossedVersions.length > 0 && (
            <div className="ef-fac-crossed">
              <h3 className="ef-fac-subh">
                // Versões no trajeto ({comparison.direction === 'downgrade' ? 'recuando' : 'avançando'} — clique em qualquer uma para abrir o guia completo)
              </h3>
              <ol className="ef-fac-crossed-list">
                {comparison.crossedVersions.map((v) => {
                  const isTarget = v.id === comparison.to.id
                  const isSkipped = comparison.direction === 'upgrade' && comparison.skippableStops.some((s) => s.id === v.id)
                  return (
                    <li key={v.id} className={isSkipped ? 'is-skip' : isTarget ? 'is-target' : 'is-stop'}>
                      <button type="button" onClick={() => jumpToVersion(v.id)}>
                        <span className="ef-fac-crossed-tag">
                          {comparison.direction === 'downgrade'
                            ? 'Desativar / Recuar'
                            : isTarget
                              ? 'Destino final'
                              : isSkipped
                                ? 'Pode pular rebuild'
                                : 'Marco obrigatório'}
                        </span>
                        <b>
                          v{v.id} · {v.shortBadge}
                        </b>
                        <small>{v.patchName}</small>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>
          )}

          {/* Tabela de Deltas */}
          <div className="ef-table-wrap">
            <table className="ef-table">
              <thead>
                <tr>
                  <th scope="col">Indicador</th>
                  <th scope="col">Na v{comparison.from.id}</th>
                  <th scope="col">Na v{comparison.to.id}</th>
                  <th scope="col">Situação</th>
                </tr>
              </thead>
              <tbody>
                {comparison.deltas.map((d) => (
                  <tr key={d.label}>
                    <th scope="row">{d.label}</th>
                    <td>{d.from}</td>
                    <td>
                      <strong>{d.to}</strong>
                    </td>
                    <td>{d.changed ? 'Atualizar meta' : 'Igual (sem mudança)'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Passo a passo da transição */}
          <h3 className="ef-fac-subh">// Passo a passo recomendado para esta transição</h3>
          <ol className="ef-steps">
            {comparison.actionSteps.map((st, i) => (
              <li key={`${i}-${st.title}`}>
                <span className="ef-step-n" aria-hidden>
                  {pad(i + 1)}
                </span>
                <div>
                  <b>{st.title}</b>
                  <p>{renderRich(st.text)}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* O que manter vs Pré-estoque */}
          <div className="ef-compare" aria-label="O que manter e pré-estoque de segurança">
            <h3 className="ef-compare-title">
              // Segurança na migração (v{comparison.from.id} → v{comparison.to.id})
            </h3>
            <div className="ef-compare-grid">
              <div className="ef-compare-col">
                <div className="ef-compare-head">
                  <b>O que você MANTÉM</b>
                  <span className="ef-compare-badge">Não mexa</span>
                </div>
                <ul>
                  {comparison.keepList.map((k, i) => (
                    <li key={`${i}-${k}`}>{renderRich(k)}</li>
                  ))}
                </ul>
              </div>
              <div className="ef-compare-col is-alt">
                <div className="ef-compare-head">
                  <b>Pré-estoque e proteção</b>
                  <span className="ef-compare-badge">Antes de mover</span>
                </div>
                <ul>
                  {comparison.preStock.map((p, i) => (
                    <li key={`${i}-${p}`}>{renderRich(p)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Antes e Depois em cada área de cada parte do mapa para a migração selecionada */}
          <MapBeforeAfterBoard
            fromVersion={comparison.from.id}
            toVersion={comparison.to.id}
            title={`Antes e Depois em cada área do mapa (v${comparison.from.id} → v${comparison.to.id})`}
          />
        </section>
      )}

      {/* ============================================================ MODO 03: GERAL NO ENDGAME */}
      {state.view === 'endgame' && (
        <section id="ef-fac-panel-endgame" role="tabpanel" aria-labelledby="ef-fac-tab-endgame" className="ef-fac-pane">
          <div className="ef-fac-hero">
            <div className="ef-fac-hero-head">
              <div>
                <div className="ef-fac-hero-top">
                  <span className="ef-fac-ver-tag">ENDGAME GERAL · v{ENDGAME_MASTER.version}</span>
                  <span className="ef-fac-impact is-addon">3 Frentes Simultâneas</span>
                </div>
                <h2>{ENDGAME_MASTER.title}</h2>
              </div>
              <button type="button" className="ef-btn ghost" onClick={() => openMigration('1.0', '1.6', true)}>
                Antes × Depois do mapa (v1.0 → v1.6)
              </button>
            </div>
            <p>{renderRich(ENDGAME_MASTER.lead)}</p>
            <ul className="ef-highlights" aria-label="Resumo numérico do Endgame v1.6">
              {ENDGAME_MASTER.highlights.map((h) => (
                <li key={h.label}>
                  <b>{h.value}</b>
                  <span>{h.label}</span>
                  <small>{h.note}</small>
                </li>
              ))}
            </ul>
          </div>

          {/* As 3 frentes do Endgame */}
          {ENDGAME_MASTER.fronts.map((front) => (
            <section key={front.id} className="ef-fac-front" aria-labelledby={`ef-front-${front.id}`}>
              <p className="ef-fac-kicker">// {front.tag}</p>
              <h3 id={`ef-front-${front.id}`}>{front.title}</h3>
              <p className="ef-fac-prose">{renderRich(front.summary)}</p>
              <ul className="ef-fac-mini-kpi">
                {front.metrics.map((m) => (
                  <li key={m.label}>
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                  </li>
                ))}
              </ul>
              <ul className="ef-fac-bases">
                {front.bases.map((b) => (
                  <li key={`${b.base}-${b.role}`}>
                    <div className="ef-fac-base-top">
                      <b>{b.base}</b>
                      <span className="ef-fac-region">{b.region}</span>
                    </div>
                    <p className="ef-fac-base-role">{b.role}</p>
                    <p className="ef-fac-base-prod">
                      <strong>Produz:</strong> {renderRich(b.produces)}
                    </p>
                    {b.note && <p className="ef-fac-base-note">{renderRich(b.note)}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {/* Evolução do Auto-Farmer (v1.6) */}
          <section className="ef-fac-front" aria-labelledby="ef-autofarmer-tbl">
            <p className="ef-fac-kicker">// POUSADA YUANYUAN (v1.6)</p>
            <h3 id="ef-autofarmer-tbl">Níveis do Auto-Farmer em Si&apos;s Painting (regra dos 24 slots)</h3>
            <div className="ef-table-wrap">
              <table className="ef-table">
                <thead>
                  <tr>
                    <th scope="col">Nível</th>
                    <th scope="col">Inn Rating</th>
                    <th scope="col">Depósito (50 / slot)</th>
                    <th scope="col">O que desbloqueia</th>
                  </tr>
                </thead>
                <tbody>
                  {ENDGAME_MASTER.autoFarmerLevels.map((row) => (
                    <tr key={row[0]}>
                      <th scope="row">{renderRich(row[0])}</th>
                      <td>{renderRich(row[1])}</td>
                      <td>{renderRich(row[2])}</td>
                      <td>{renderRich(row[3])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="ef-table-cap">
                Regra de ouro: quando os 24 slots lotam, o Auto-Harvest para e culturas refinadas passam a misturar com normais. Não encoste dois canteiros iguais de Cabbage,
                Relishroom ou Sourberry (evite Green Touch) e clique em <strong>Remote Crop Storage</strong> pelo mapa a cada ~8 h!
              </p>
            </div>
          </section>

          {/* AIC vs OMV Dijiang */}
          <section className="ef-fac-front" aria-labelledby="ef-dijiang-tbl">
            <p className="ef-fac-kicker">// NÃO CONFUNDA AS DUAS BASES</p>
            <h3 id="ef-dijiang-tbl">Fábrica AIC (no chão) vs OMV Dijiang (em órbita)</h3>
            <div className="ef-table-wrap">
              <table className="ef-table">
                <thead>
                  <tr>
                    <th scope="col">Critério</th>
                    <th scope="col">Fábrica AIC (Valley IV / Wuling)</th>
                    <th scope="col">OMV Dijiang (Base Orbital)</th>
                  </tr>
                </thead>
                <tbody>
                  {ENDGAME_MASTER.aicVsDijiang.map((row) => (
                    <tr key={row[0]}>
                      <th scope="row">{renderRich(row[0])}</th>
                      <td>{renderRich(row[1])}</td>
                      <td>{renderRich(row[2])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Troubleshooting Anti-Apagão */}
          <section className="ef-fac-front" aria-labelledby="ef-trouble-h">
            <p className="ef-fac-kicker">// DIAGNÓSTICO & ANTI-APAGÃO</p>
            <h3 id="ef-trouble-h">Por que sua fábrica de Wuling apaga sozinha (e como resolver para sempre)</h3>
            <div className="ef-qa">
              {ENDGAME_MASTER.troubleshooting.map((item, idx) => (
                <details key={item.symptom} open={idx === 0}>
                  <summary>{item.symptom}</summary>
                  <p>
                    <strong>Causa real:</strong> {renderRich(item.cause)}
                  </p>
                  <p className="ef-fac-fix">
                    <strong>Solução:</strong> {renderRich(item.fix)}
                  </p>
                </details>
              ))}
            </div>
          </section>
        </section>
      )}

      {/* Rodapé de links úteis */}
      <ul className="ef-guide-links" aria-label="Links relacionados em Endfield">
        <li>
          <a href={href('endfield', 'guias', 'equipamentos-e-artificing')}>
            <b>Guia de Equipamentos T4, 3+1 e Artificing</b>
            <small>Qual set forjar primeiro na AIC (Eternal Xiranite e Frontiers vestem 15 ops)</small>
            <span aria-hidden>→</span>
          </a>
        </li>
        <li>
          <a href={href('endfield', 'guias', 'armas-e-essencias')}>
            <b>Armas, escalonamento 4★–6★ e Essências</b>
            <small>Armas compartilháveis e os 3 traços de Essência</small>
            <span aria-hidden>→</span>
          </a>
        </li>
        <li>
          <a href={href('endfield', 'times')}>
            <b>Simulador de Times e Catálogo (32 times)</b>
            <small>Planeje seus esquadrões e descubra quais sets T4 priorizar</small>
            <span aria-hidden>→</span>
          </a>
        </li>
      </ul>
    </article>
  )
}

/* ------------------------------------------------------------------ Antes e Depois por parte e área do mapa */

function MapBeforeAfterBoard({
  fromVersion,
  toVersion,
  title,
}: {
  fromVersion: FactoryVersionId | null
  toVersion: FactoryVersionId
  title: string
}) {
  const [regionFilter, setRegionFilter] = useState<'all' | MapRegionId>('all')
  const [onlyChanged, setOnlyChanged] = useState(false)

  const diffs = useMemo(() => diffMapAreas(fromVersion, toVersion), [fromVersion, toVersion])

  const counts = useMemo(() => {
    const changed = diffs.filter((d) => d.changed).length
    const intact = diffs.filter((d) => d.status === 'intacta').length
    const locked = diffs.filter((d) => d.status === 'bloqueada').length
    return { changed, intact, locked }
  }, [diffs])

  const visibleRegions = useMemo(() => {
    const regions = regionFilter === 'all' ? MAP_REGIONS : MAP_REGIONS.filter((r) => r.id === regionFilter)
    return regions
      .map((reg) => {
        const allInReg = diffs.filter((d) => d.area.region === reg.id)
        const items = onlyChanged ? allInReg.filter((d) => d.changed) : allInReg
        const regChanged = allInReg.filter((d) => d.changed).length
        return { reg, items, total: allInReg.length, regChanged }
      })
      .filter((g) => g.items.length > 0)
  }, [diffs, regionFilter, onlyChanged])

  const beforeLabel = fromVersion ? `ANTES · v${fromVersion}` : 'ANTES · Início da conta'
  const afterLabel = `DEPOIS · v${toVersion}`

  return (
    <section id="ef-mapdiff-board" className="ef-mapdiff" aria-label={title}>
      <div className="ef-mapdiff-head">
        <div>
          <p className="ef-fac-kicker">// MAPA COMPLETO · ANTES E DEPOIS POR ÁREA</p>
          <h3>{title}</h3>
        </div>
        <div className="ef-mapdiff-counts" aria-label="Resumo de mudanças no mapa">
          <span className="is-changed">{counts.changed} mudam</span>
          <span>{counts.intact} intactas</span>
          {counts.locked > 0 && <span>{counts.locked} bloqueadas</span>}
        </div>
      </div>

      <div className="ef-mapdiff-bar" role="group" aria-label="Filtrar partes do mapa">
        <div className="ef-mapdiff-tabs">
          <button type="button" className={regionFilter === 'all' ? 'is-active' : undefined} aria-pressed={regionFilter === 'all'} onClick={() => setRegionFilter('all')}>
            Todo o mapa <i className="ef-mapdiff-tab-n">{diffs.length}</i>
          </button>
          {MAP_REGIONS.map((reg) => {
            const allInReg = diffs.filter((d) => d.area.region === reg.id)
            const changedInReg = allInReg.filter((d) => d.changed).length
            return (
              <button
                key={reg.id}
                type="button"
                className={regionFilter === reg.id ? 'is-active' : undefined}
                aria-pressed={regionFilter === reg.id}
                onClick={() => setRegionFilter(reg.id)}
              >
                {reg.label}{' '}
                <i className={`ef-mapdiff-tab-n${changedInReg > 0 ? ' has-delta' : ''}`}>
                  {changedInReg > 0 ? `${changedInReg}/${allInReg.length}` : `0/${allInReg.length}`}
                </i>
              </button>
            )
          })}
        </div>
        <button
          type="button"
          className={`ef-mapdiff-toggle${onlyChanged ? ' is-active' : ''}`}
          aria-pressed={onlyChanged}
          onClick={() => setOnlyChanged((v) => !v)}
        >
          {onlyChanged ? `✓ Só o que mudou (${counts.changed})` : `Só o que mudou (${counts.changed})`}
        </button>
      </div>

      {visibleRegions.length === 0 ? (
        <div className="ef-mapdiff-empty">
          <p>
            Nenhuma área mudou nesta parte do mapa entre {fromVersion ? `v${fromVersion}` : 'o início'} e v{toVersion}.
          </p>
          <button type="button" className="ef-fac-linkbtn" onClick={() => setOnlyChanged(false)}>
            Mostrar todas as áreas
          </button>
        </div>
      ) : (
        visibleRegions.map(({ reg, items, total, regChanged }) => (
          <div key={reg.id} className="ef-mapdiff-region">
            <div className="ef-mapdiff-region-head">
              <b>
                // {reg.label} ({items.length}/{total} {total === 1 ? 'área' : 'áreas'})
              </b>
              <span>
                {regChanged > 0 ? `${regChanged} com mudança · ` : '100% estável · '}
                {reg.subtitle}
              </span>
            </div>
            <ul className="ef-mapdiff-list">
              {items.map((diff) => (
                <MapDiffCard key={diff.area.id} diff={diff} beforeLabel={beforeLabel} afterLabel={afterLabel} />
              ))}
            </ul>
          </div>
        ))
      )}
    </section>
  )
}

function MapDiffCard({ diff, beforeLabel, afterLabel }: { diff: MapAreaDiff; beforeLabel: string; afterLabel: string }) {
  return (
    <li className={`ef-mapdiff-card is-${diff.status}${diff.changed ? ' is-changed' : ''}`}>
      <div className="ef-mapdiff-card-top">
        <div className="ef-mapdiff-name">
          <b>{diff.area.name}</b>
          <span className="ef-mapdiff-kind">{diff.area.kind}</span>
        </div>
        <span className={`ef-mapdiff-badge is-${diff.status}`}>{diff.statusLabel}</span>
      </div>
      <div className="ef-mapdiff-cols">
        <div className="ef-mapdiff-side is-before">
          <div className="ef-mapdiff-side-top">
            <span className="ef-mapdiff-side-label">{beforeLabel}</span>
            <span className="ef-mapdiff-out">{diff.before.output}</span>
          </div>
          <strong className="ef-mapdiff-hl">{diff.before.headline}</strong>
          <p>{renderRich(diff.before.setup)}</p>
        </div>
        <div className="ef-mapdiff-arrow" aria-hidden>
          <span>→</span>
        </div>
        <div className="ef-mapdiff-side is-after">
          <div className="ef-mapdiff-side-top">
            <span className="ef-mapdiff-side-label">{afterLabel}</span>
            <span className="ef-mapdiff-out">{diff.after.output}</span>
          </div>
          <strong className="ef-mapdiff-hl">{diff.after.headline}</strong>
          <p>{renderRich(diff.after.setup)}</p>
        </div>
      </div>
      <p className="ef-mapdiff-action">
        <span>// AÇÃO:</span> {renderRich(diff.action)}
      </p>
    </li>
  )
}
