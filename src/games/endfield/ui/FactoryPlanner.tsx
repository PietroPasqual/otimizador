import { type ReactNode, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { href } from '../../../hub/route'
import { parseRichTokens, scrollToTop } from '../../../hub/text'
import {
  compareFactoryVersions,
  ENDGAME_MASTER,
  FACTORY_STAGE_ORDER,
  FACTORY_VERSION_BY_ID,
  FACTORY_VERSION_IDS,
  FACTORY_VERSIONS,
  type FactoryBaseSlot,
  type FactoryStageId,
  type FactoryVersionId,
} from '../factories'
import {
  type AreaVisualBlueprint,
  type BlueprintPreviewImage,
  COMMUNITY_SCHEMATIC_COMPARISONS,
  getVisualBlueprintsForVersion,
} from '../factoryBlueprints'
import {
  AIC_FACILITIES,
  AIC_ITEMS,
  FACTORY_WORLD_AREAS,
  type FactoryProductionChain,
  type FactorySiteGuide,
  type FactoryWorldArea,
  type WorldAreaId,
} from '../factoryAreas'
import { diffMapAreas, MAP_REGIONS, type MapAreaDiff, type MapRegionId } from '../factoryMapDiff'

const pad = (n: number) => String(n).padStart(2, '0')
const STORAGE_STATE = 'ef:factory-state-v2'
const STORAGE_CHECKS = 'ef:factory-checks'

type FactoryView = 'areas' | 'versao' | 'migracao' | 'endgame'

interface SavedFactoryState {
  view: FactoryView
  area: WorldAreaId
  siteId: string
  version: FactoryVersionId
  stage: FactoryStageId
  from: FactoryVersionId
  to: FactoryVersionId
}

const DEFAULT_STATE: SavedFactoryState = {
  view: 'areas',
  area: 'valley-iv',
  siteId: 'v4-hub',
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
      const validView: FactoryView =
        p.view === 'areas' || p.view === 'versao' || p.view === 'migracao' || p.view === 'endgame' ? p.view : DEFAULT_STATE.view
      const validArea: WorldAreaId = p.area === 'valley-iv' || p.area === 'wuling' ? p.area : DEFAULT_STATE.area
      const areaObj = FACTORY_WORLD_AREAS.find((a) => a.id === validArea) ?? FACTORY_WORLD_AREAS[0]
      const validSite = areaObj.sites.some((s) => s.id === p.siteId) ? (p.siteId as string) : areaObj.sites[0].id
      const validV = (id: unknown, fb: FactoryVersionId): FactoryVersionId =>
        typeof id === 'string' && Object.hasOwn(FACTORY_VERSION_BY_ID, id) ? (id as FactoryVersionId) : fb
      const validStage: FactoryStageId = p.stage === 'inicio' || p.stage === 'transicao' || p.stage === 'pico' ? p.stage : DEFAULT_STATE.stage
      return {
        view: validView,
        area: validArea,
        siteId: validSite,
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

function renderRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) =>
    tok.kind === 'link' && tok.href ? (
      <a key={i} className="ef-ref" href={tok.href}>
        {tok.value}
      </a>
    ) : tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="ef-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    ),
  )
}

function renderRich(text: string): ReactNode {
  const tokens = parseRichTokens(text)
  if (tokens.length === 1 && tokens[0].kind === 'text') return text
  return renderRichNodes(tokens)
}

const BASE = import.meta.env?.BASE_URL ?? '/'

const MIGRATION_PRESETS: { label: string; from: FactoryVersionId; to: FactoryVersionId; hint: string }[] = [
  { label: 'Voltei da v1.0 → v1.6', from: '1.0', to: '1.6', hint: 'Atalho pulando layouts intermediários' },
  { label: 'Parei na v1.2 → v1.6', from: '1.2', to: '1.6', hint: 'Do Hetonite direto para Gás + Pousada' },
  { label: 'Atualizar Gás v1.4 → v1.6', from: '1.4', to: '1.6', hint: 'Cloudseeder Nv. 4 + Yuanyuan Manor' },
  { label: 'Simplificar v1.6 → v1.2', from: '1.6', to: '1.2', hint: 'Recuo pré-Gás / rede sem Cuprium' },
]

function useIsMobile(maxWidth = 760): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia(`(max-width: ${maxWidth}px)`).matches : false,
  )
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia(`(max-width: ${maxWidth}px)`)
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [maxWidth])
  return isMobile
}

export function FactoryPlanner() {
  const isMobile = useIsMobile(760)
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

  const jumpToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const selectWorldArea = (areaId: WorldAreaId) => {
    const areaObj = FACTORY_WORLD_AREAS.find((a) => a.id === areaId) ?? FACTORY_WORLD_AREAS[0]
    setState((s) => ({ ...s, view: 'areas', area: areaId, siteId: areaObj.sites[0].id }))
  }

  const selectSite = (siteId: string) => {
    setState((s) => ({ ...s, siteId }))
  }

  const sceneInfo =
    state.view === 'areas'
      ? state.area === 'valley-iv'
        ? { file: 'scene-1.webp', label: 'Talos-II · Área do Vale (Valley IV) · The Hub + 3 Sub-PACs' }
        : { file: 'scene-5.webp', label: "Talos-II · Área de Wuling · Core AIC + 5 Sub-Bases & Si's Painting" }
      : state.view === 'migracao'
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
        <span>// Guia &amp; Planejador de Fábricas AIC · Valley IV &amp; Wuling (v1.0 ↔ v1.6)</span>
        <span className="ef-hud-count">
          02 <i>ÁREAS</i> · 10 <i>FÁBRICAS</i>
        </span>
      </p>
      <h1 id="ef-fac-title" className="ef-title small">
        Fábricas AIC por área, versão e endgame
      </h1>
      <p className="ef-lead">
        Escolha entre a <strong>Área do Vale (Valley IV)</strong> ou <strong>Wuling (+ Pousada v1.6)</strong> e veja o melhor setup para cada fábrica (<strong>Principal</strong> e{' '}
        <strong>Menores</strong>), <strong>cadeia de produção validada no jogo</strong> (o que entra, qual máquina processa, para onde vai e onde o produto final é usado),{' '}
        <strong>ícones oficiais</strong>, <strong>preview estilo in-game das blueprints</strong> e <strong>códigos pré-prontos (<code className="ef-code">EFO01...</code>)</strong>.
      </p>

      {/* Navegação principal dos 4 modos */}
      <div className="ef-fac-modes is-4" role="tablist" aria-label="Modos do planejador de fábricas">
        {(
          [
            ['areas', '01', 'Por Área: Vale IV & Wuling', 'Principal + Menores · Recursos c/ Imagens · Blueprints'],
            ['versao', '02', 'Por Versão (v1.0 ↔ v1.6)', 'Evolução patch a patch, momentos e checklists'],
            ['migracao', '03', 'Migração (De ⇄ Para)', 'Atalhos vai-e-volta e Antes × Depois por área'],
            ['endgame', '04', 'Schematics & Anti-Apagão', 'Comparativo da comunidade, Auto-Farmer e Dijiang'],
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

      {/* ============================================================ MODO 01: POR ÁREA (VALE IV & WULING) */}
      {state.view === 'areas' && (
        <section id="ef-fac-panel-areas" role="tabpanel" aria-labelledby="ef-fac-tab-areas" className="ef-fac-pane">
          <AreaFactoryExplorer
            areaId={state.area}
            siteId={state.siteId}
            onSelectArea={selectWorldArea}
            onSelectSite={selectSite}
            onOpenMigration={() => openMigration('1.0', '1.6', true)}
          />
        </section>
      )}

      {/* ============================================================ MODO 02: POR VERSÃO */}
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

          {/* Índice rápido dos 4 passos do tutorial desta versão */}
          <nav className="ef-fac-jumpbar" aria-label={`Etapas do tutorial da versão ${current.id}`}>
            <span className="ef-fac-jumpbar-label">// ROTEIRO DA v{current.id}:</span>
            <button type="button" onClick={() => jumpToSection('ef-step1-stage')}>
              <i>01</i> Passo a Passo ({FACTORY_STAGE_ORDER.find((s) => s.id === state.stage)?.short.replace(/^\d+\s*·\s*/, '')})
            </button>
            <button type="button" onClick={() => jumpToSection('ef-step2-blueprints')}>
              <i>02</i> Planta da Base & Códigos
            </button>
            <button type="button" onClick={() => jumpToSection('ef-step3-keep')}>
              <i>03</i> O que Manter vs Mudar
            </button>
            <button type="button" onClick={() => jumpToSection('ef-mapdiff-board')}>
              <i>04</i> Antes × Depois no Mapa (12 áreas)
            </button>
          </nav>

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

          {/* PASSO 01: Seletor de momento do jogo dentro da versão */}
          <div id="ef-step1-stage" className="ef-fac-step-banner">
            <span className="ef-fac-step-pill">PASSO 01 / 04</span>
            <b>Escolha seu momento na v{current.id} e siga a ordem de execução</b>
          </div>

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

            {/* Mapa de bases para este momento — dividido por Parte / Região da Fábrica */}
            <h4 className="ef-fac-subh">// 1.1 · Divisão por Parte da Fábrica (Onde construir e o que cada setor produz)</h4>
            <StageBasesByPart
              bases={stagePlan.bases}
              version={current.id}
              onJumpToBlueprint={(areaId) => {
                window.dispatchEvent(new CustomEvent('ef:select-bp', { detail: areaId }))
                jumpToSection('ef-step2-blueprints')
              }}
            />

            {/* Passos práticos */}
            <h4 className="ef-fac-subh">// 1.2 · Ordem de Construção Passo a Passo (siga de 01 em diante)</h4>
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

            {/* Checklist interativa + O que evitar (recolhível no celular para reduzir poluição visual) */}
            <details
              key={`chk-${isMobile}`}
              className="ef-fac-mobfold"
              open={!isMobile}
            >
              <summary className="ef-fac-mobfold-sum">
                <span>
                  // 1.3 &amp; 1.4 · Checklist da fase ({doneChecks}/{stagePlan.checklist.length}) + Erros comuns a evitar
                </span>
                <i>Expandir ▾</i>
              </summary>
              <div className="ef-fac-split">
                <div className="ef-fac-box">
                  <div className="ef-fac-box-head">
                    <b>
                      // 1.3 · Checklist da fase ({doneChecks}/{stagePlan.checklist.length})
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
                    <b>// 1.4 · Erros comuns para evitar</b>
                  </div>
                  <ul className="ef-fac-avoid">
                    {stagePlan.avoid.map((av, i) => (
                      <li key={`${i}-${av}`}>{renderRich(av)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          </section>

          {/* PASSO 02: Planta Visual da Base (Vista Superior CAD) + Schematics / Códigos ASIA e NA/EU */}
          <div id="ef-step2-blueprints" className="ef-fac-anchor">
            <VisualBlueprintGallery
              stepBadge="PASSO 02 / 04"
              version={current.id}
              title={`Como fica a base na v${current.id} (Planta em Vista Superior + Códigos de Blueprint)`}
            />
          </div>

          {/* PASSO 03: O que mudou vs versão anterior (Vai e Volta) */}
          <div id="ef-step3-keep" className="ef-fac-anchor">
            <div className="ef-fac-step-banner">
              <span className="ef-fac-step-pill">PASSO 03 / 04</span>
              <b>{prevVersion ? `Transição da v${prevVersion.id} para a v${current.id}: o que manter vs o que reformar` : `Resumo da fundação da v${current.id}`}</b>
            </div>
            <details
              key={`keep-${isMobile}`}
              className="ef-fac-mobfold"
              open={!isMobile}
            >
              <summary className="ef-fac-mobfold-sum">
                <span>
                  // Ver lista do que MANTER ({current.keepFromPrevious.length}) vs o que REFORMAR ({current.rebuildOrAdjust.length})
                </span>
                <i>Expandir ▾</i>
              </summary>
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
            </details>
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

          {/* PASSO 04: Antes e Depois por cada área de cada parte do mapa */}
          <MapBeforeAfterBoard
            stepBadge="PASSO 04 / 04"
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

          {/* Índice rápido dos 4 passos da migração */}
          <nav className="ef-fac-jumpbar" aria-label="Etapas do tutorial de migração">
            <span className="ef-fac-jumpbar-label">// ROTEIRO DA MIGRAÇÃO:</span>
            <button type="button" onClick={() => jumpToSection('ef-mig-verdict')}>
              <i>01</i> Veredito & Trajeto
            </button>
            <button type="button" onClick={() => jumpToSection('ef-mig-steps')}>
              <i>02</i> Passo a Passo
            </button>
            <button type="button" onClick={() => jumpToSection('ef-mig-safety')}>
              <i>03</i> O que Manter & Pré-Estoque
            </button>
            <button type="button" onClick={() => jumpToSection('ef-mapdiff-board')}>
              <i>04</i> Antes × Depois no Mapa (12 áreas)
            </button>
          </nav>

          {/* Veredito da migração */}
          <aside id="ef-mig-verdict" className={`ef-fac-verdict is-${comparison.verdictTag} ef-fac-anchor`}>
            <span className="ef-fac-verdict-pill">
              {comparison.direction === 'downgrade'
                ? 'PASSO 01 · RECUO / SIMPLIFICAÇÃO'
                : comparison.verdictTag === 'atalho'
                  ? 'PASSO 01 · ATALHO INTELIGENTE'
                  : comparison.verdictTag === 'manter'
                    ? 'PASSO 01 · ZERO REBUILD'
                    : 'PASSO 01 · PLANO DE TRANSIÇÃO'}
            </span>
            <h2>{comparison.verdictTitle}</h2>
            <p>{renderRich(comparison.verdictText)}</p>
          </aside>

          {/* Trilha de versões atravessadas */}
          {comparison.crossedVersions.length > 0 && (
            <div className="ef-fac-crossed">
              <div className="ef-fac-sechead">
                <h3 className="ef-fac-subh">// Versões no trajeto · {comparison.direction === 'downgrade' ? 'recuando' : 'avançando'}</h3>
                <p>Toque numa versão para abrir o tutorial completo dela.</p>
              </div>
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
                          v{v.id} <em>{v.shortBadge}</em>
                        </b>
                        <small>{v.patchName}</small>
                        <span className="ef-fac-crossed-go" aria-hidden>
                          Abrir →
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ol>
            </div>
          )}

          {/* Tabela de Deltas */}
          <div className="ef-fac-deltas">
            <div className="ef-fac-sechead">
              <h3 className="ef-fac-subh">
                // Metas da fábrica · v{comparison.from.id} × v{comparison.to.id}
              </h3>
              <p>O que cada indicador precisa alcançar no destino.</p>
            </div>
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
                      <td>
                        <span className={`ef-fac-chip${d.changed ? ' is-up' : ''}`}>{d.changed ? '↑ Atualizar' : '= Igual'}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Passo a passo da transição */}
          <div id="ef-mig-steps" className="ef-fac-anchor">
            <div className="ef-fac-step-banner">
              <span className="ef-fac-step-pill">PASSO 02 / 04</span>
              <b>Ordem recomendada de execução (v{comparison.from.id} → v{comparison.to.id})</b>
            </div>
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
          </div>

          {/* O que manter vs Pré-estoque */}
          <div id="ef-mig-safety" className="ef-fac-anchor">
            <div className="ef-fac-step-banner">
              <span className="ef-fac-step-pill">PASSO 03 / 04</span>
              <b>O que manter intacto e o que estocar antes de usar Stash Mode</b>
            </div>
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
          </div>

          {/* Antes e Depois em cada área de cada parte do mapa para a migração selecionada */}
          <MapBeforeAfterBoard
            stepBadge="PASSO 04 / 04"
            fromVersion={comparison.from.id}
            toVersion={comparison.to.id}
            title={`Antes e Depois em cada área do mapa (v${comparison.from.id} → v${comparison.to.id})`}
          />
        </section>
      )}

      {/* ============================================================ MODO 03: GERAL NO ENDGAME */}
      {state.view === 'endgame' && (
        <section id="ef-fac-panel-endgame" role="tabpanel" aria-labelledby="ef-fac-tab-endgame" className="ef-fac-pane">
          {/* Índice rápido dos 5 passos do tutorial de Endgame */}
          <nav className="ef-fac-jumpbar" aria-label="Etapas do Plano Mestre de Endgame">
            <span className="ef-fac-jumpbar-label">// ROTEIRO DO ENDGAME v1.6:</span>
            <button type="button" onClick={() => jumpToSection('ef-end-fronts')}>
              <i>01</i> As 3 Frentes 24/7
            </button>
            <button type="button" onClick={() => jumpToSection('ef-end-blueprints')}>
              <i>02</i> Plantas CAD & Códigos
            </button>
            <button type="button" onClick={() => jumpToSection('ef-end-schematics')}>
              <i>03</i> Qual Schematic Usar?
            </button>
            <button type="button" onClick={() => jumpToSection('ef-autofarmer-tbl')}>
              <i>04</i> Auto-Farmer & Dijiang
            </button>
            <button type="button" onClick={() => jumpToSection('ef-trouble-h')}>
              <i>05</i> Anti-Apagão
            </button>
          </nav>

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

          {/* As 3 frentes do Endgame — divididas por Parte da Fábrica */}
          <div id="ef-end-fronts" className="ef-fac-anchor">
            {ENDGAME_MASTER.fronts.map((front, fIdx) => (
              <section key={front.id} className="ef-fac-front" aria-labelledby={`ef-front-${front.id}`}>
                <p className="ef-fac-kicker">
                  // PASSO 01.{fIdx + 1} · {front.tag}
                </p>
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
                <StageBasesByPart
                  bases={front.bases}
                  version="1.6"
                  onJumpToBlueprint={(areaId) => {
                    window.dispatchEvent(new CustomEvent('ef:select-bp', { detail: areaId }))
                    jumpToSection('ef-end-blueprints')
                  }}
                />
              </section>
            ))}
          </div>

          {/* Plantas Visuais das Bases do Endgame v1.6 + Códigos ASIA e NA/EU */}
          <div id="ef-end-blueprints" className="ef-fac-anchor">
            <VisualBlueprintGallery
              stepBadge="PASSO 02 / 05"
              version="1.6"
              title="Plantas Visuais das 4 Bases do Endgame v1.6 (Vista Superior + Códigos ASIA & NA/EU)"
            />
          </div>

          {/* Validação Comparativa de Schematics da Comunidade */}
          <div id="ef-end-schematics" className="ef-fac-anchor">
            <CommunitySchematicsValidation stepBadge="PASSO 03 / 05" />
          </div>

          {/* Evolução do Auto-Farmer (v1.6) */}
          <section className="ef-fac-front ef-fac-anchor" aria-labelledby="ef-autofarmer-tbl">
            <p className="ef-fac-kicker">// PASSO 04.1 · POUSADA YUANYUAN (v1.6)</p>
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
            <p className="ef-fac-kicker">// PASSO 04.2 · NÃO CONFUNDA AS DUAS BASES</p>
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
          <section className="ef-fac-front ef-fac-anchor" aria-labelledby="ef-trouble-h">
            <p className="ef-fac-kicker">// PASSO 05 / 05 · DIAGNÓSTICO & ANTI-APAGÃO</p>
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

/* ------------------------------------------------------------------ Cadeia Real de Produção (Entrada → Máquina → Produto Final → Uso) */

function ProductionChainViewer({
  chains,
  siteName,
}: {
  chains: FactoryProductionChain[]
  siteName: string
}) {
  const [selectedId, setSelectedId] = useState<string>(chains[0]?.id ?? '')

  useEffect(() => {
    if (!chains.some((c) => c.id === selectedId)) {
      setSelectedId(chains[0]?.id ?? '')
    }
  }, [chains, selectedId])

  const activeChain = chains.find((c) => c.id === selectedId) ?? chains[0]
  if (!activeChain) return null

  const finalMeta = AIC_ITEMS[activeChain.finalItem]

  return (
    <section className="ef-site-block is-chain" aria-label={`Cadeia de produção validada em ${siteName}`}>
      <div className="ef-site-block-head is-chain">
        <div>
          <span className="ef-fac-step-pill">03 · FLUXO REAL ({chains.length} {chains.length === 1 ? 'LINHA' : 'LINHAS'})</span>
          <h4>Cadeia de Produção Validada no Jogo (Da Entrada ao Produto Final)</h4>
        </div>
        <span className="ef-chain-valid-badge">✓ Receitas &amp; Máquinas In-Game</span>
      </div>

      {chains.length > 1 && (
        <div className="ef-chain-tabs" role="tablist" aria-label={`Escolher cadeia de produção de ${siteName}`}>
          {chains.map((ch, i) => {
            const meta = AIC_ITEMS[ch.finalItem]
            const active = ch.id === activeChain.id
            return (
              <button
                key={ch.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`ef-chain-tab${active ? ' is-active' : ''}`}
                onClick={() => setSelectedId(ch.id)}
              >
                <img src={`${BASE}${meta.image}`} alt="" width={24} height={24} loading="lazy" decoding="async" />
                <span>
                  <small>LINHA {pad(i + 1)}</small>
                  <b>{ch.label}</b>
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* Barra resumo do Produto Final e onde ele é usado */}
      <div className="ef-chain-goal">
        <div className="ef-chain-goal-ico">
          <img
            src={`${BASE}${finalMeta.image}`}
            alt={finalMeta.name}
            width={48}
            height={48}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="ef-chain-goal-body">
          <div className="ef-chain-goal-top">
            <span className="ef-chain-goal-tag">PRODUTO FINAL</span>
            <strong>{finalMeta.name}</strong>
            <span className="ef-chain-goal-rate">{activeChain.finalRate}</span>
          </div>
          <p className="ef-chain-goal-use">
            <b>Onde é usado no jogo:</b> {renderRich(activeChain.finalUse)}
          </p>
        </div>
      </div>

      {/* Fluxo visual passo a passo (01 → 02 → 03 → 04) */}
      <ol key={activeChain.id} className="ef-chain-steps" aria-label={`Etapas da linha ${activeChain.label}`}>
        {activeChain.steps.map((step, idx) => {
          const facMeta = AIC_FACILITIES[step.facility]
          const itemMeta = AIC_ITEMS[step.item]
          const isLast = idx === activeChain.steps.length - 1
          return (
            <li key={`${activeChain.id}-${idx}`} className={`ef-chain-step is-${step.tone}`}>
              <div className="ef-chain-step-head">
                <span className={`ef-chain-badge is-${step.tone}`}>
                  <i>{idx + 1}</i> {step.stage}
                </span>
                <span className="ef-chain-next-hint">
                  {isLast ? '★ USO FINAL' : `→ Etapa ${idx + 2}`}
                </span>
              </div>

              <div className="ef-chain-visual">
                <div className="ef-chain-fac" title={`${facMeta.name} — ${facMeta.role}`}>
                  <img
                    src={`${BASE}${facMeta.image}`}
                    alt={facMeta.name}
                    width={52}
                    height={52}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="ef-chain-visual-arrow" aria-hidden="true">→</span>
                <div className="ef-chain-item" title={itemMeta.name}>
                  <img
                    src={`${BASE}${itemMeta.image}`}
                    alt={itemMeta.name}
                    width={42}
                    height={42}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="ef-chain-titles">
                  <small>MÁQUINA NO JOGO</small>
                  <strong>{facMeta.name}</strong>
                  <span>{itemMeta.name}</span>
                </div>
              </div>

              <div className="ef-chain-recipe">
                <span>RECEITA:</span> {step.recipe}
              </div>

              <dl className="ef-chain-dl">
                <div>
                  <dt>O que faz</dt>
                  <dd>{renderRich(step.whatItDoes)}</dd>
                </div>
                <div>
                  <dt>Para onde vai</dt>
                  <dd>{renderRich(step.goesTo)}</dd>
                </div>
              </dl>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

/* ------------------------------------------------------------------ Guia por Área (Valley IV & Wuling · Principal + Menores) */

function AreaFactoryExplorer({
  areaId,
  siteId,
  onSelectArea,
  onSelectSite,
  onOpenMigration,
}: {
  areaId: WorldAreaId
  siteId: string
  onSelectArea: (id: WorldAreaId) => void
  onSelectSite: (id: string) => void
  onOpenMigration: () => void
}) {
  const isMobile = useIsMobile(760)
  const [serverFilter, setServerFilter] = useState<ServerRegionFilter>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 760 ? 'naEu' : 'both',
  )
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  useEffect(() => {
    setServerFilter(isMobile ? 'naEu' : 'both')
  }, [isMobile])

  const activeArea: FactoryWorldArea =
    FACTORY_WORLD_AREAS.find((a) => a.id === areaId) ?? FACTORY_WORLD_AREAS[0]
  const principalSites = activeArea.sites.filter((s) => s.tier === 'principal')
  const minorSites = activeArea.sites.filter((s) => s.tier === 'menor')

  const activeSite: FactorySiteGuide =
    activeArea.sites.find((s) => s.id === siteId) ?? activeArea.sites[0]
  const siteIndex = activeArea.sites.findIndex((s) => s.id === activeSite.id)
  const prevSite = siteIndex > 0 ? activeArea.sites[siteIndex - 1] : null
  const nextSite = siteIndex < activeArea.sites.length - 1 ? activeArea.sites[siteIndex + 1] : null

  const v16Blueprints = useMemo(() => getVisualBlueprintsForVersion('1.6'), [])
  const linkedCadBp = useMemo(
    () => v16Blueprints.find((b) => b.areaId === activeSite.cadBlueprintId) ?? null,
    [v16Blueprints, activeSite.cadBlueprintId],
  )
  const linkedCadIdx = linkedCadBp ? v16Blueprints.findIndex((b) => b.areaId === linkedCadBp.areaId) : 0

  const showAsia = serverFilter === 'both' || serverFilter === 'asia'
  const showNaEu = serverFilter === 'both' || serverFilter === 'naEu'

  const copyBlueprint = (code: string) => {
    const markCopied = () => {
      setCopiedCode(code)
      window.setTimeout(() => setCopiedCode((prev) => (prev === code ? null : prev)), 1800)
    }
    try {
      const p = navigator.clipboard?.writeText(code)
      if (p) p.then(markCopied, markCopied)
      else markCopied()
    } catch {
      markCopied()
    }
  }

  return (
    <div className="ef-area-exp">
      {/* 1. SELETOR DAS 2 GRANDES ÁREAS (VALE IV vs WULING) */}
      <div className="ef-area-tabs" role="tablist" aria-label="Escolher área do mapa">
        {FACTORY_WORLD_AREAS.map((area) => {
          const active = area.id === activeArea.id
          const minorCount = area.sites.filter((s) => s.tier === 'menor').length
          return (
            <button
              key={area.id}
              id={`ef-area-btn-${area.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              className={`ef-area-tab${active ? ' is-active' : ''}`}
              onClick={() => onSelectArea(area.id)}
            >
              <span className="ef-area-tab-code">{area.code}</span>
              <strong>{area.name}</strong>
              <small>1 Fábrica Principal + {minorCount} Menores</small>
            </button>
          )
        })}
      </div>

      {/* Resumo compacto da Área selecionada */}
      <div className="ef-area-summary">
        <div className="ef-area-summary-head">
          <div>
            <p className="ef-fac-kicker">// {activeArea.code} · {activeArea.subtitle}</p>
            <h2>{activeArea.name}</h2>
          </div>
          <button type="button" className="ef-btn ghost" onClick={onOpenMigration}>
            Antes × Depois no mapa
          </button>
        </div>
        <p className="ef-area-summary-prose">{renderRich(activeArea.summary)}</p>
        <ul className="ef-highlights" aria-label={`Resumo de ${activeArea.name}`}>
          {activeArea.metrics.map((m) => (
            <li key={m.label}>
              <b>{m.value}</b>
              <span>{m.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. SELETOR DE FÁBRICA DENTRO DA ÁREA (PRINCIPAL vs MENORES) */}
      <div className="ef-site-picker" aria-label={`Escolher fábrica dentro de ${activeArea.name}`}>
        <div className="ef-site-group">
          <div className="ef-site-group-lbl">
            <span className="ef-site-dot is-main">★</span>
            <b>FÁBRICA PRINCIPAL (CORE AIC)</b>
          </div>
          <div className="ef-site-pills is-main">
            {principalSites.map((site) => (
              <button
                key={site.id}
                id={`ef-site-btn-${site.id}`}
                type="button"
                aria-pressed={site.id === activeSite.id}
                className={`ef-site-pill is-principal${site.id === activeSite.id ? ' is-active' : ''}`}
                onClick={() => onSelectSite(site.id)}
              >
                <span className="ef-site-pill-tag">PRINCIPAL</span>
                <strong>{site.name}</strong>
                <small>{site.location} · {site.versionSpan}</small>
              </button>
            ))}
          </div>
        </div>

        <div className="ef-site-group">
          <div className="ef-site-group-lbl">
            <span className="ef-site-dot">●</span>
            <b>FÁBRICAS MENORES / SUB-BASES ({minorSites.length})</b>
          </div>
          <div className="ef-site-pills is-minor">
            {minorSites.map((site, idx) => (
              <button
                key={site.id}
                id={`ef-site-btn-${site.id}`}
                type="button"
                aria-pressed={site.id === activeSite.id}
                className={`ef-site-pill${site.id === activeSite.id ? ' is-active' : ''}`}
                onClick={() => onSelectSite(site.id)}
              >
                <span className="ef-site-pill-tag">MENOR {pad(idx + 1)}</span>
                <strong>{site.name}</strong>
                <small>{site.location}</small>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 3. PAINEL FOCADO DA FÁBRICA SELECIONADA */}
      <article key={activeSite.id} className="ef-site-panel" aria-labelledby="ef-active-site-title">
        <header className="ef-site-head">
          <div>
            <div className="ef-site-badges">
              <span className={`ef-site-tier is-${activeSite.tier}`}>
                {activeSite.tier === 'principal' ? '★ ' : '● '}
                {activeSite.tierLabel}
              </span>
              <span className="ef-site-ver">{activeSite.versionSpan}</span>
              <span className="ef-site-loc">{activeSite.location}</span>
            </div>
            <h3 id="ef-active-site-title">{activeSite.name}</h3>
            <p className="ef-site-hl">{activeSite.headline}</p>
          </div>
          <div className="ef-site-nav">
            <button
              type="button"
              disabled={!prevSite}
              onClick={() => prevSite && onSelectSite(prevSite.id)}
              aria-label={prevSite ? `Ir para ${prevSite.name}` : 'Primeira fábrica da área'}
            >
              ← Anterior
            </button>
            <span className="ef-site-counter">
              {pad(siteIndex + 1)}/{pad(activeArea.sites.length)}
            </span>
            <button
              type="button"
              disabled={!nextSite}
              onClick={() => nextSite && onSelectSite(nextSite.id)}
              aria-label={nextSite ? `Ir para ${nextSite.name}` : 'Última fábrica da área'}
            >
              Próxima →
            </button>
          </div>
        </header>

        {/* BLOCO 01: O QUE É MELHOR FAZER NESTA FÁBRICA */}
        <section className="ef-site-block is-best" aria-label="O que é melhor fazer nesta fábrica">
          <div className="ef-site-block-head">
            <span className="ef-fac-step-pill">01 · MELHOR SETUP</span>
            <h4>O que é melhor fazer em {activeSite.name}</h4>
          </div>
          <p className="ef-site-best-prose">{renderRich(activeSite.bestSetup)}</p>
          <ul className="ef-site-tips">
            {activeSite.quickTips.map((tip, i) => (
              <li key={i}>{renderRich(tip)}</li>
            ))}
          </ul>
        </section>

        {/* BLOCO 02: RECURSOS ESSENCIAIS (O QUE ENTRA) — COM IMAGENS ORIGINAIS */}
        <section className="ef-site-block" aria-label="Recursos essenciais desta fábrica">
          <div className="ef-site-block-head">
            <span className="ef-fac-step-pill">02 · ENTRA ({activeSite.essentialResources.length})</span>
            <h4>Recursos Essenciais (com ícones originais do jogo)</h4>
          </div>
          <ul className="ef-item-grid">
            {activeSite.essentialResources.map((res, idx) => {
              const meta = AIC_ITEMS[res.item]
              return (
                <li key={`${res.item}-${idx}`} className="ef-item-card is-input">
                  <div className="ef-item-thumb">
                    <img
                      src={`${BASE}${meta.image}`}
                      alt={meta.name}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ef-item-body">
                    <div className="ef-item-top">
                      <span className="ef-item-cat">{meta.categoryLabel}</span>
                      <span className="ef-item-qty">{res.amount}</span>
                    </div>
                    <strong className="ef-item-name">{meta.name}</strong>
                    <small className="ef-item-hint">{meta.ptHint}</small>
                    <p className="ef-item-desc">{renderRich(res.source)}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        {/* BLOCO 03: CADEIA DE PRODUÇÃO VALIDADA NO JOGO (ENTRADA → MÁQUINA → PRODUTO FINAL → USO) */}
        <ProductionChainViewer
          key={`chains-${activeSite.id}`}
          chains={activeSite.productionChains}
          siteName={activeSite.name}
        />

        {/* BLOCO 04: O QUE É PRODUZIDO & PARA QUE SERVE (O QUE SAI) — COM IMAGENS ORIGINAIS */}
        <section className="ef-site-block" aria-label="O que esta fábrica produz e para que serve">
          <div className="ef-site-block-head">
            <span className="ef-fac-step-pill">04 · PRODUZ ({activeSite.producedOutputs.length})</span>
            <h4>O que é Produzido &amp; Para que Serve</h4>
          </div>
          <ul className="ef-item-grid is-output">
            {activeSite.producedOutputs.map((out, idx) => {
              const meta = AIC_ITEMS[out.item]
              return (
                <li key={`${out.item}-${idx}`} className="ef-item-card is-output">
                  <div className="ef-item-thumb is-out">
                    <img
                      src={`${BASE}${meta.image}`}
                      alt={meta.name}
                      width={64}
                      height={64}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div className="ef-item-body">
                    <div className="ef-item-top">
                      <span className="ef-item-rate">{out.rate}</span>
                      <span className="ef-item-use">{out.useTag}</span>
                    </div>
                    <strong className="ef-item-name">{meta.name}</strong>
                    <p className="ef-item-purpose">
                      <b>Para que serve:</b> {renderRich(out.purpose)}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>

        {/* BLOCO 05: BLUEPRINTS PRÉ-PRONTOS DESTA FÁBRICA + IMAGEM PREVIEW + PLANTA VISUAL CAD */}
        <section className="ef-site-block is-bp" aria-label="Blueprints pré-prontos desta fábrica">
          <div className="ef-site-block-head is-bp">
            <div>
              <span className="ef-fac-step-pill">05 · BLUEPRINTS ({activeSite.blueprints.length})</span>
              <h4>Como Fica Montada &amp; Códigos Pré-Prontos (F1 → Import)</h4>
            </div>
            <div className="ef-bpserver-switch" role="group" aria-label="Filtrar códigos por servidor">
              {(
                [
                  ['naEu', 'NA / EU (Global)'],
                  ['asia', 'ASIA'],
                  ['both', 'Ambos'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={serverFilter === id ? 'is-active' : undefined}
                  aria-pressed={serverFilter === id}
                  onClick={() => setServerFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <p className="ef-site-bpnote">{activeSite.blueprintNote}</p>

          <BlueprintPreviewFigure
            key={`preview-${activeSite.id}`}
            images={[
              {
                src: activeSite.previewImage,
                label: activeSite.name,
                caption: activeSite.previewCaption,
              },
            ]}
          />

          <div className="ef-table-wrap">
            <table className="ef-table ef-bpcodes-tbl">
              <thead>
                <tr>
                  <th scope="col">Módulo</th>
                  <th scope="col">Blueprint / O que faz</th>
                  {showAsia && <th scope="col">Código ASIA</th>}
                  {showNaEu && <th scope="col">Código NA / EU (Global)</th>}
                </tr>
              </thead>
              <tbody>
                {activeSite.blueprints.map((c, idx) => (
                  <tr key={`${c.slot}-${c.asia}`}>
                    <th scope="row">
                      <span className="ef-bpslot-pill">
                        #{pad(idx + 1)} · {c.slot}
                      </span>
                    </th>
                    <td>
                      <strong>{c.module}</strong>
                      <small className="ef-bpcodes-sub">{c.purpose}</small>
                    </td>
                    {showAsia && (
                      <td>
                        <button
                          type="button"
                          className={`ef-bpcode-btn${copiedCode === c.asia ? ' is-copied' : ''}`}
                          onClick={() => copyBlueprint(c.asia)}
                          title="Copiar código ASIA"
                        >
                          <code>{c.asia}</code>
                          <span>{copiedCode === c.asia ? '✓ Copiado' : 'Copiar ASIA'}</span>
                        </button>
                      </td>
                    )}
                    {showNaEu && (
                      <td>
                        <button
                          type="button"
                          className={`ef-bpcode-btn${copiedCode === c.naEu ? ' is-copied' : ''}`}
                          onClick={() => copyBlueprint(c.naEu)}
                          title="Copiar código NA/EU"
                        >
                          <code>{c.naEu}</code>
                          <span>{copiedCode === c.naEu ? '✓ Copiado' : 'Copiar NA/EU'}</span>
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {linkedCadBp && (
            <details
              key={`cad-${activeSite.id}-${isMobile}`}
              className="ef-site-cadfold"
              open={!isMobile}
            >
              <summary className="ef-site-cadfold-sum">
                <span>// Ver Grade Interativa de Setores (CAD 12×8) · {linkedCadBp.regionLabel}</span>
                <i>Ver grade ▾</i>
              </summary>
              <VisualBlueprintBoard
                bp={linkedCadBp}
                partIndex={linkedCadIdx + 1}
                totalParts={v16Blueprints.length}
                serverFilter={serverFilter}
                onServerFilter={setServerFilter}
                copiedCode={copiedCode}
                onCopy={copyBlueprint}
                hideCodes
                hidePreview
              />
            </details>
          )}
        </section>
      </article>
    </div>
  )
}

/* ------------------------------------------------------------------ Divisão das Bases por Parte / Setor da Fábrica */

const PART_REGION_META: Record<
  FactoryBaseSlot['region'],
  { badge: string; title: string; subtitle: string }
> = {
  'Valley IV': {
    badge: 'PARTE A · VALLEY IV',
    title: 'Valley IV — Hub Principal & 3 Outposts',
    subtitle: 'Energia HC Battery (18/min) + Buck Capsule [A] (18/min) + Metastorage Transfer para Wuling',
  },
  Wuling: {
    badge: 'PARTE B · WULING',
    title: 'Wuling — Core AIC, Sub-Bases Industriais & Tratamento de Água/Gás',
    subtitle: 'SC Wuling Battery + 12 Forges of the Sky (Xiranite) + Gás (Inergen/Xiragen) + Pyrrolite Parts',
  },
  "Si's Painting": {
    badge: "PARTE C · SI'S PAINTING (v1.6)",
    title: "Si's Painting — Pousada Yuanyuan & Auto-Farmer Nv. 4 (24 Slots)",
    subtitle: 'Faixa de Xiragen (cultivos refináveis alternados) + 18 canteiros de Sprinkler (ciclo de 8 h)',
  },
}

function resolveBlueprintAreaIdForBase(baseName: string, region: FactoryBaseSlot['region'], version: FactoryVersionId): string {
  const b = baseName.toLowerCase()
  if (region === 'Valley IV') return 'v4-hub'
  if (region === "Si's Painting" || b.includes('painting') || b.includes('jingyu') || b.includes('agricultural')) {
    return version === '1.6' ? 'sp-yuanyuan-farm' : 'wl-city-core'
  }
  if (b.includes('marker') || b.includes('yinglung') || b.includes('test area') || b.includes('treatment')) {
    if (version === '1.0' || version === '1.1') return 'wl-city-core'
    if (version === '1.2' || version === '1.3') return 'wl-marker-stone'
    return 'wl-marker-yinglung'
  }
  return 'wl-city-core'
}

function StageBasesByPart({
  bases,
  version,
  onJumpToBlueprint,
}: {
  bases: FactoryBaseSlot[]
  version: FactoryVersionId
  onJumpToBlueprint?: (areaId: string) => void
}) {
  const availableBlueprints = useMemo(() => getVisualBlueprintsForVersion(version), [version])
  const groups = useMemo(() => {
    const order: FactoryBaseSlot['region'][] = ['Valley IV', 'Wuling', "Si's Painting"]
    return order
      .map((reg) => ({
        region: reg,
        meta: PART_REGION_META[reg],
        items: bases.filter((b) => b.region === reg),
      }))
      .filter((g) => g.items.length > 0)
  }, [bases])

  return (
    <div className="ef-part-groups">
      {groups.map((grp) => (
        <div key={grp.region} className="ef-part-group">
          <div className="ef-part-group-head">
            <div>
              <span className="ef-part-group-badge">{grp.meta.badge}</span>
              <b>{grp.meta.title}</b>
              <small>{grp.meta.subtitle}</small>
            </div>
            <span className="ef-part-group-count">
              {grp.items.length} {grp.items.length === 1 ? 'setor' : 'setores'}
            </span>
          </div>
          <ul className="ef-fac-bases">
            {grp.items.map((b, i) => {
              const targetBpId = resolveBlueprintAreaIdForBase(b.base, b.region, version)
              const hasBp = availableBlueprints.some((bp) => bp.areaId === targetBpId)
              return (
                <li key={`${i}-${b.base}-${b.role}`} className="ef-part-card">
                  <div className="ef-fac-base-top">
                    <span className="ef-part-card-num">SETOR {pad(i + 1)}</span>
                    <b>{b.base}</b>
                    <span className="ef-fac-region">{b.region}</span>
                  </div>
                  <div className="ef-part-card-grid">
                    <div className="ef-part-card-cell">
                      <span className="ef-part-cell-lbl">// FUNÇÃO DESTA PARTE</span>
                      <p className="ef-fac-base-role">{b.role}</p>
                    </div>
                    <div className="ef-part-card-cell">
                      <span className="ef-part-cell-lbl">// O QUE PRODUZ</span>
                      <p className="ef-fac-base-prod">{renderRich(b.produces)}</p>
                    </div>
                  </div>
                  {(b.note || (hasBp && onJumpToBlueprint)) && (
                    <div className="ef-part-card-foot">
                      {b.note ? <p className="ef-fac-base-note">{renderRich(b.note)}</p> : <span />}
                      {hasBp && onJumpToBlueprint && (
                        <button
                          type="button"
                          className="ef-part-bpbtn"
                          onClick={() => onJumpToBlueprint(targetBpId)}
                        >
                          Ver Planta CAD &amp; Códigos →
                        </button>
                      )}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ Planta Visual da Base (Vista Superior CAD) + Códigos */

type ServerRegionFilter = 'both' | 'naEu' | 'asia'

function VisualBlueprintGallery({
  version,
  title,
  stepBadge,
}: {
  version: FactoryVersionId
  title: string
  stepBadge?: string
}) {
  const isMobile = useIsMobile(760)
  const blueprints = useMemo(() => getVisualBlueprintsForVersion(version), [version])
  const [selectedId, setSelectedId] = useState<string>(() => blueprints[1]?.areaId ?? blueprints[0]?.areaId ?? 'v4-hub')
  const [serverFilter, setServerFilter] = useState<ServerRegionFilter>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 760 ? 'naEu' : 'both',
  )
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  useEffect(() => {
    setServerFilter(isMobile ? 'naEu' : 'both')
  }, [isMobile])

  useEffect(() => {
    if (!blueprints.some((b) => b.areaId === selectedId)) {
      setSelectedId(blueprints[1]?.areaId ?? blueprints[0]?.areaId ?? 'v4-hub')
    }
  }, [blueprints, selectedId])

  useEffect(() => {
    const handler = (ev: Event) => {
      const targetId = (ev as CustomEvent<string>).detail
      if (targetId && blueprints.some((b) => b.areaId === targetId)) {
        setSelectedId(targetId)
      }
    }
    window.addEventListener('ef:select-bp', handler)
    return () => window.removeEventListener('ef:select-bp', handler)
  }, [blueprints])

  const activeBp = blueprints.find((b) => b.areaId === selectedId) ?? blueprints[0]
  const activeIdx = blueprints.findIndex((b) => b.areaId === activeBp?.areaId)
  if (!activeBp) return null

  const copyBlueprint = (code: string) => {
    const markCopied = () => {
      setCopiedCode(code)
      window.setTimeout(() => setCopiedCode((prev) => (prev === code ? null : prev)), 1800)
    }
    try {
      const p = navigator.clipboard?.writeText(code)
      if (p) p.then(markCopied, markCopied)
      else markCopied()
    } catch {
      markCopied()
    }
  }

  return (
    <section className="ef-bpgal" aria-label={title}>
      <div className="ef-bpgal-head">
        <div>
          <p className="ef-fac-kicker">
            // {stepBadge ? `${stepBadge} · ` : ''}DIVISÃO POR PARTE DA FÁBRICA · PLANTA CAD 12×8 &amp; CÓDIGOS
          </p>
          <h3>{title}</h3>
        </div>
        <span className="ef-bpgal-tag">F1 → Shared Blueprints → Import</span>
      </div>

      {/* Mini-tutorial em 3 passos de como importar e colar blueprints sem errar (recolhível no celular) */}
      <details
        key={`howto-${isMobile}`}
        className="ef-bp-howto-wrap"
        open={!isMobile}
      >
        <summary className="ef-bp-howto-sum">
          <span>// Como importar códigos de Blueprint em 3 passos (Câmera → F1 → Conectar)</span>
          <i>Ver passos ▾</i>
        </summary>
        <ol className="ef-bp-howto" aria-label="Como importar e colar uma blueprint no jogo">
          <li>
            <b>01 · CÂMERA</b>
            <span>
              Entre na base em <strong>Vista Superior (Top-Down)</strong> e gire a câmera exatamente para a referência abaixo (ex.: <em>Rio à direita</em> ou{' '}
              <em>Água embaixo</em>).
            </span>
          </li>
          <li>
            <b>02 · IMPORTAR</b>
            <span>
              Aperte <code className="ef-code">F1</code> → <strong>Shared Blueprints</strong> → <strong>Import</strong> e cole o código do seu servidor (
              <strong>NA/EU Global</strong> ou <strong>ASIA</strong>).
            </span>
          </li>
          <li>
            <b>03 · CONECTAR</b>
            <span>
              Alinhe o módulo ao <strong>Depot Bus / PAC</strong> como mostrado na grade 12×8, ligue as bombas de água/dutos externos e ative{' '}
              <strong>Multi-Clog Auto-Fix</strong>.
            </span>
          </li>
        </ol>
      </details>

      {/* Seletor de Parte da Fábrica para visualizar a planta */}
      <div className="ef-bpgal-partlabel">
        <span>// ESCOLHA QUAL PARTE DA FÁBRICA DESEJA MONTAR AGORA ({activeIdx + 1} de {blueprints.length}):</span>
      </div>
      <div className="ef-bpgal-tabs" role="tablist" aria-label="Escolher parte da fábrica para ver a planta em vista superior">
        {blueprints.map((bp, i) => (
          <button
            key={bp.areaId}
            type="button"
            role="tab"
            aria-selected={bp.areaId === activeBp.areaId}
            className={bp.areaId === activeBp.areaId ? 'is-active' : undefined}
            onClick={() => setSelectedId(bp.areaId)}
          >
            <span className="ef-bpgal-tab-n">PARTE {pad(i + 1)}</span>
            <span>
              <b>{bp.regionLabel}</b>
              <small>{bp.areaName.replace(/^[^—]+—\s*/, '')}</small>
            </span>
          </button>
        ))}
      </div>

      <VisualBlueprintBoard
        bp={activeBp}
        partIndex={activeIdx + 1}
        totalParts={blueprints.length}
        serverFilter={serverFilter}
        onServerFilter={setServerFilter}
        copiedCode={copiedCode}
        onCopy={copyBlueprint}
      />
    </section>
  )
}

function BlueprintPreviewFigure({ images }: { images: BlueprintPreviewImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  const current = images[activeIndex] ?? images[0]

  useEffect(() => {
    if (activeIndex >= images.length) setActiveIndex(0)
  }, [images.length, activeIndex])

  useEffect(() => {
    if (!lightboxOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') {
        setLightboxOpen(false)
        setZoomed(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [lightboxOpen])

  if (!current) return null
  const imgUrl = `${BASE}${current.src}`

  const closeLightbox = () => {
    setLightboxOpen(false)
    setZoomed(false)
  }

  return (
    <figure className="ef-bp-preview">
      <div className="ef-bp-preview-bar">
        <span className="ef-bp-preview-kicker">
          // PREVIEW VISUAL DA BLUEPRINT · VISTA SUPERIOR (TOP-DOWN)
        </span>
        {images.length > 1 && (
          <div className="ef-bp-preview-tabs" role="tablist" aria-label="Alternar planta visual">
            {images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                role="tab"
                aria-selected={i === activeIndex}
                className={i === activeIndex ? 'is-active' : undefined}
                onClick={() => setActiveIndex(i)}
              >
                {img.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <button
        type="button"
        className="ef-bp-preview-btn"
        onClick={() => setLightboxOpen(true)}
        aria-label={`Ampliar planta visual da blueprint: ${current.label}`}
      >
        <img
          src={imgUrl}
          alt={`Preview da blueprint montada — ${current.label}`}
          width={1440}
          height={860}
          loading="lazy"
          decoding="async"
        />
        <span className="ef-bp-preview-zoom" aria-hidden>
          ⤢ Ampliar planta
        </span>
      </button>

      <figcaption className="ef-bp-preview-cap">
        <strong>{current.label}:</strong> {current.caption}
      </figcaption>

      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="ef-bp-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Planta ampliada: ${current.label}`}
            onClick={(ev) => {
              if (ev.target === ev.currentTarget) closeLightbox()
            }}
          >
            <div className="ef-bp-lightbox-dialog">
              <div className="ef-bp-lightbox-head">
                <div className="ef-bp-lightbox-title">
                  <span>// BLUEPRINT PREVIEW</span>
                  <strong>{current.label}</strong>
                </div>
                <div className="ef-bp-lightbox-actions">
                  {images.length > 1 && (
                    <div className="ef-bp-preview-tabs is-dark" role="tablist" aria-label="Alternar planta ampliada">
                      {images.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          role="tab"
                          aria-selected={i === activeIndex}
                          className={i === activeIndex ? 'is-active' : undefined}
                          onClick={() => {
                            setActiveIndex(i)
                            setZoomed(false)
                          }}
                        >
                          {img.label}
                        </button>
                      ))}
                    </div>
                  )}
                  <button
                    type="button"
                    className="ef-bp-lightbox-btn"
                    onClick={() => setZoomed((z) => !z)}
                  >
                    {zoomed ? '⊟ Ajustar' : '⊞ Zoom 100%'}
                  </button>
                  <button
                    type="button"
                    className="ef-bp-lightbox-btn is-close"
                    onClick={closeLightbox}
                  >
                    ✕ Fechar
                  </button>
                </div>
              </div>
              <div className={`ef-bp-lightbox-stage${zoomed ? ' is-zoomed' : ''}`}>
                <img
                  src={imgUrl}
                  alt={`Preview ampliada da blueprint — ${current.label}`}
                  width={1440}
                  height={860}
                  onClick={() => setZoomed((z) => !z)}
                />
              </div>
              <p className="ef-bp-lightbox-cap">
                {current.caption} <span>(Clique na imagem para alternar zoom · ESC para fechar)</span>
              </p>
            </div>
          </div>,
          document.body,
        )}
    </figure>
  )
}

function VisualBlueprintBoard({
  bp,
  partIndex,
  totalParts,
  serverFilter,
  onServerFilter,
  copiedCode,
  onCopy,
  hideCodes = false,
  hidePreview = false,
}: {
  bp: AreaVisualBlueprint
  partIndex: number
  totalParts: number
  serverFilter: ServerRegionFilter
  onServerFilter: (s: ServerRegionFilter) => void
  copiedCode: string | null
  onCopy: (code: string) => void
  hideCodes?: boolean
  hidePreview?: boolean
}) {
  const edgeOf = (side: 'north' | 'south' | 'east' | 'west') => bp.edges.find((e) => e.side === side)
  const north = edgeOf('north')
  const south = edgeOf('south')
  const west = edgeOf('west')
  const east = edgeOf('east')

  const showAsia = serverFilter === 'both' || serverFilter === 'asia'
  const showNaEu = serverFilter === 'both' || serverFilter === 'naEu'

  return (
    <div className="ef-bpboard">
      {/* Cabeçalho da Parte Selecionada */}
      <div className="ef-bpboard-parthead">
        <div>
          <span className="ef-bpboard-partpill">
            PARTE {pad(partIndex)} / {pad(totalParts)} · {bp.regionLabel.toUpperCase()}
          </span>
          <h4>{bp.areaName}</h4>
        </div>
        <div className="ef-bpboard-partstats">
          <span>{bp.blocks.length} setores na grade</span>
          {bp.codes && bp.codes.length > 0 && <span>{bp.codes.length} códigos EFO01</span>}
        </div>
      </div>

      {/* Preview visual da blueprint montada (quando disponível e não oculto pelo bloco pai) */}
      {!hidePreview && bp.previewImages && bp.previewImages.length > 0 && (
        <div className="ef-bpboard-preview">
          <BlueprintPreviewFigure key={`bp-preview-${bp.areaId}`} images={bp.previewImages} />
        </div>
      )}

      {/* SUB-SEÇÃO A: Orientação de Câmera & Regra de Ouro */}
      <div className="ef-bpboard-meta">
        <div className="ef-bpboard-subtag">// A · ORIENTAÇÃO DE CÂMERA &amp; REGRA DE ENCAIXE DESTA PARTE</div>
        <div>
          <span className="ef-bpboard-cam">1º GIRE A CÂMERA ASSIM:</span>
          <strong>{bp.cameraRule}</strong>
        </div>
        <p className="ef-bpboard-notice">
          <strong>REGRA DE OURO:</strong> {bp.gridNotice}
        </p>
      </div>

      {/* SUB-SEÇÃO B: Quadro esquemático em Vista Superior (Norte / Oeste / Grade 12x8 / Leste / Sul) */}
      <div className="ef-bpframe" role="img" aria-label={`Planta em vista superior de ${bp.areaName}`}>
        <div className="ef-bpframe-subtag">
          <span>// B · MAPA DE SETORES NA GRADE 12×8 ({bp.blocks.length} BLOCOS INTERNOS + 4 BORDAS)</span>
        </div>
        {north && (
          <div className={`ef-bpedge is-north is-${north.tone}`}>
            <span>▲ BORDA NORTE (TOPO) ·</span> {north.label}
          </div>
        )}

        <div className="ef-bpmid">
          {west && (
            <div className={`ef-bpedge is-side is-west is-${west.tone}`}>
              <span>◀ BORDA OESTE (ESQUERDA) ·</span> {west.label}
            </div>
          )}

          <div className="ef-bpgrid">
            {bp.blocks.map((blk, idx) => (
              <div
                key={blk.code}
                className={`ef-bpblock is-${blk.tone}`}
                style={{
                  gridColumn: `${blk.col[0]} / ${blk.col[1] + 1}`,
                  gridRow: `${blk.row[0]} / ${blk.row[1] + 1}`,
                }}
              >
                <div className="ef-bpblock-top">
                  <span className="ef-bpblock-code">
                    #{pad(idx + 1)} · {blk.code}
                  </span>
                  {blk.out && <span className="ef-bpblock-out">{blk.out}</span>}
                </div>
                <b className="ef-bpblock-name">{blk.name}</b>
                <p className="ef-bpblock-desc">{blk.summary}</p>
              </div>
            ))}
          </div>

          {east && (
            <div className={`ef-bpedge is-side is-east is-${east.tone}`}>
              <span>▶ BORDA LESTE (DIREITA) ·</span> {east.label}
            </div>
          )}
        </div>

        {south && (
          <div className={`ef-bpedge is-south is-${south.tone}`}>
            <span>▼ BORDA SUL (BASE) ·</span> {south.label}
          </div>
        )}
      </div>

      {/* SUB-SEÇÃO C: Tabela de códigos de Blueprint prontos para copiar (ASIA e NA/EU) */}
      {!hideCodes && bp.codes && bp.codes.length > 0 && (
        <div className="ef-bpcodes">
          <div className="ef-bpcodes-head">
            <div>
              <b>// C · CÓDIGOS DE BLUEPRINT DESTA PARTE ({bp.codes.length} MÓDULOS)</b>
              <span>Toque no código correspondente a cada bloco da planta acima para copiar:</span>
            </div>
            <div className="ef-bpserver-switch" role="group" aria-label="Filtrar códigos por servidor">
              {(
                [
                  ['naEu', 'NA / EU (Global)'],
                  ['asia', 'ASIA'],
                  ['both', 'Ambos'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  className={serverFilter === id ? 'is-active' : undefined}
                  aria-pressed={serverFilter === id}
                  onClick={() => onServerFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="ef-table-wrap">
            <table className="ef-table ef-bpcodes-tbl">
              <thead>
                <tr>
                  <th scope="col">Setor na Planta</th>
                  <th scope="col">Módulo / Função na Parte</th>
                  {showAsia && <th scope="col">Código Servidor ASIA</th>}
                  {showNaEu && <th scope="col">Código Servidor NA / EU (Global)</th>}
                </tr>
              </thead>
              <tbody>
                {bp.codes.map((c, idx) => (
                  <tr key={`${c.slot}-${c.asia}`}>
                    <th scope="row">
                      <span className="ef-bpslot-pill">
                        #{pad(idx + 1)} · {c.slot}
                      </span>
                    </th>
                    <td>
                      <strong>{c.module}</strong>
                      <small className="ef-bpcodes-sub">{c.purpose}</small>
                    </td>
                    {showAsia && (
                      <td>
                        <button
                          type="button"
                          className={`ef-bpcode-btn${copiedCode === c.asia ? ' is-copied' : ''}`}
                          onClick={() => onCopy(c.asia)}
                          title="Copiar código ASIA"
                        >
                          <code>{c.asia}</code>
                          <span>{copiedCode === c.asia ? '✓ Copiado' : 'Copiar ASIA'}</span>
                        </button>
                      </td>
                    )}
                    {showNaEu && (
                      <td>
                        <button
                          type="button"
                          className={`ef-bpcode-btn${copiedCode === c.naEu ? ' is-copied' : ''}`}
                          onClick={() => onCopy(c.naEu)}
                          title="Copiar código NA/EU"
                        >
                          <code>{c.naEu}</code>
                          <span>{copiedCode === c.naEu ? '✓ Copiado' : 'Copiar NA/EU'}</span>
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ Validação Comparativa de Schematics da Comunidade */

function CommunitySchematicsValidation({ stepBadge }: { stepBadge?: string }) {
  const isMobile = useIsMobile(760)
  return (
    <section className="ef-fac-front ef-schemval" aria-labelledby="ef-schemval-title">
      <p className="ef-fac-kicker">
        // {stepBadge ? `${stepBadge} · ` : ''}VALIDAÇÃO DE SCHEMATICS DA COMUNIDADE · O QUE É MELHOR?
      </p>
      <h3 id="ef-schemval-title">Comparativo Técnico: Quais Blueprints da Comunidade Usar (e Quais Evitar)</h3>
      <p className="ef-fac-prose">
        Testamos e cruzamos as principais coleções de blueprints da comunidade (<strong>Endfield Hub 17-Part Collection</strong>, <strong>KyoStinV Max Profit</strong>,{' '}
        <strong>LDShop</strong> e <strong>Mobalytics / Mattjestic</strong>). Abaixo está o veredito do que funciona melhor na <strong>v1.6</strong> sem entupir o Depot ou apagar
        seus Thermal Banks:
      </p>

      <div className="ef-schemval-list">
        {COMMUNITY_SCHEMATIC_COMPARISONS.map((item) => (
          <article key={item.id} className="ef-schemval-card">
            <div className="ef-schemval-top">
              <div>
                <span className="ef-schemval-ver">{item.versionBadge}</span>
                <h4>{item.category}</h4>
              </div>
              <span className="ef-schemval-winbadge">{item.verdictBadge}</span>
            </div>

            <div className="ef-schemval-winner">
              <small>// VENCEDORA VALIDADA ({item.winnerAuthor}):</small>
              <b>{item.winnerTitle}</b>
              <p>{renderRich(item.whyWinnerIsBetter)}</p>
            </div>

            <details
              key={`alt-${item.id}-${isMobile}`}
              className="ef-schemval-details"
              open={!isMobile}
            >
              <summary className="ef-schemval-sum">
                <span>Comparar {item.alternatives.length} alternativas testadas (Recomendado vs Alternativa vs Evitar)</span>
                <i>Expandir ▾</i>
              </summary>
              <ul className="ef-schemval-alts">
                {item.alternatives.map((alt) => (
                  <li key={alt.name} className={`is-${alt.verdict}`}>
                    <div className="ef-schemval-alt-head">
                      <b>{alt.name}</b>
                      <span className={`ef-schemval-pill is-${alt.verdict}`}>
                        {alt.verdict === 'recomendado' ? '★ Recomendado' : alt.verdict === 'alternativa' ? 'Alternativa Viável' : '✕ Evitar no Endgame'}
                      </span>
                    </div>
                    <p>
                      <strong>Vantagem:</strong> {alt.pros}
                    </p>
                    <p>
                      <strong>Ponto de atenção:</strong> {alt.cons}
                    </p>
                  </li>
                ))}
              </ul>
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ Antes e Depois por parte e área do mapa */

function MapBeforeAfterBoard({
  fromVersion,
  toVersion,
  title,
  stepBadge,
}: {
  fromVersion: FactoryVersionId | null
  toVersion: FactoryVersionId
  title: string
  stepBadge?: string
}) {
  const isMobile = useIsMobile(760)
  const [regionFilter, setRegionFilter] = useState<'all' | MapRegionId>('all')
  const [onlyChanged, setOnlyChanged] = useState<boolean>(() =>
    typeof window !== 'undefined' && window.innerWidth <= 760,
  )

  useEffect(() => {
    setOnlyChanged(isMobile)
  }, [isMobile])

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
          <p className="ef-fac-kicker">
            // {stepBadge ? `${stepBadge} · ` : ''}MAPA COMPLETO · ANTES E DEPOIS POR ÁREA
          </p>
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
