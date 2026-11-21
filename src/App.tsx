import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { equippedAgents, refId } from './app/evaluate'
import { syncTeamFromBench } from './app/benchmark'
import { optimize, type OptimizeOutcome, searchSize } from './app/optimize'
import type { SearchProgress } from './core/types'
import { profilePicture } from './games/zzz/assets'
import { AGENT_BY_KEY, DATA_META } from './games/zzz/data'
import { SET_BY_KEY } from './games/zzz/sets'
import { openGlobalSearch } from './hub/GlobalSearch'
import { useReveal } from './hub/motion'
import { focusMainContent } from './hub/text'
import './hub/motion.css'
import './ui/opt-motion.css'
import { type AppState, useRows, useStore, type View } from './state/store'
import { AgentIcon, AgentTags } from './ui/Art'
import { AgentPanel } from './ui/AgentPanel'
import { BuildsPage } from './ui/Builds'
import { DiscsPage } from './ui/DiscsPage'
import { type Channel, ChannelNav, goToChannel } from './ui/ChannelNav'
import { ComboPanel, EnemyPanel } from './ui/ComboPanel'
import { FiltersPanel } from './ui/FiltersPanel'
import { fmtCompact, fmtDuration, fmtInt } from './ui/format'
import { Inventory } from './ui/Inventory'
import { Results } from './ui/Results'
import { TeamPanel } from './ui/TeamPanel'
import { Ticker } from './ui/Ticker'
import { Shortcuts, useShortcutsKey } from './ui/Shortcuts'
import { pathOf, viewFromHash } from './ui/routes'
import { Toaster } from './ui/Toaster'
import { TvScreen } from './ui/TvScreen'

function discsSigFor(s: AppState): string {
  const locked = s.filters.lockedAgents.length ? new Set(s.filters.lockedAgents) : null
  const locMatters = !s.filters.allowEquippedByOthers
  return s.discs
    .map((d) => {
      const loc = locMatters ? d.location : locked?.has(d.location) ? d.location : ''
      const subs = d.substats.map((x) => `${x.key}${x.upgrades}`).join(',')
      return `${d.id}:${d.setKey}:${d.slotKey}:${d.rarity}:${d.level}:${d.mainStatKey}:${subs}:${loc}`
    })
    .join(';')
}

function optimizerConfigSig(s: AppState): string {
  const prog = s.progressByAgent[s.agentKey]
  return [
    s.agentKey,
    s.wengineKey ?? '',
    prog ? `${prog.mindscape ?? 0}:${prog.wenginePhase ?? 1}` : '',
    refId(s.progressByAgent),
    refId(s.benchByAgent),
    refId(s.teammatePresets),
    discsSigFor(s),
    refId(s.filters),
    refId(s.rowsByAgent[s.agentKey]),
    s.mode,
    refId(s.teammates),
    refId(s.enemy),
    s.critMode,
    refId(s.manualBuffs),
    refId(s.setControls),
    refId(s.kitControls),
    refId(s.kitDisabled),
    refId(s.condValues),
    s.energyLimit ? 1 : 0,
    s.stunModel ? 1 : 0,
    s.stunBar,
    s.stunWindow,
    s.anomalyRotation,
  ].join('|')
}

const SEARCH_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden>
    <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2" />
    <path d="M16.5 16.5 21 21" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
)

const CHANNELS: Channel[] = [
  { id: 'inventory', label: 'Inventário' },
  { id: 'agent', label: 'Agente' },
  { id: 'team', label: 'Time' },
  { id: 'combo', label: 'Combo' },
  { id: 'enemy', label: 'Inimigo' },
  { id: 'filters', label: 'Filtros' },
  { id: 'results', label: 'Resultado', narrowOnly: true },
]

const NAV: { id: View; label: string; short: string; icon: ReactNode }[] = [
  {
    id: 'builds',
    label: 'Avaliar builds',
    short: 'Avaliar',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M12 2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.1 6 20.4l1.3-6.7-5-4.7 6.8-.8z" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'optimizer',
    label: 'Otimizar',
    short: 'Otimizar',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="12" cy="12" r="4.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'discs',
    label: 'Discos',
    short: 'Discos',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M12 2.5 20.2 7.25v9.5L12 21.5 3.8 16.75v-9.5z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="3.2" fill="currentColor" />
      </svg>
    ),
  },
]

const HOME_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d="M3.5 11.2 12 4l8.5 7.2V20a1 1 0 0 1-1 1h-5v-6h-5v6h-5a1 1 0 0 1-1-1z" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
  </svg>
)

const PAGE_TITLES: Record<View, [string, string]> = {
  builds: ['Avaliar builds', 'Nota de cada agente com os discos equipados e onde está o maior ganho.'],
  optimizer: ['Otimizar', 'Testa todas as combinações do inventário e ranqueia as que dão mais dano no combo.'],
  discs: ['Discos', 'O inventário inteiro, com o potencial de cada disco para o agente que você escolher.'],
}

/** Vinil da marca: o disco gira como camada própria (a GPU gira a camada pronta); o brilho fica parado por cima. */
function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden>
      <svg className="vinyl-spin" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="23" fill="#0b0b0d" stroke="#000" strokeWidth="2" />
        <circle cx="24" cy="24" r="19.5" fill="none" stroke="#26262c" strokeWidth="1" />
        <circle cx="24" cy="24" r="16.5" fill="none" stroke="#26262c" strokeWidth="1" />
        <circle cx="24" cy="24" r="13.5" fill="none" stroke="#26262c" strokeWidth="1" />
        <circle cx="24" cy="24" r="9.5" fill="currentColor" />
        <path d="M24 14.5a9.5 9.5 0 0 1 9.5 9.5H24z" fill="#0b0b0d" opacity="0.85" />
        <circle cx="24" cy="24" r="1.8" fill="#0b0b0d" />
      </svg>
      <svg className="vinyl-glint" viewBox="0 0 48 48">
        <path d="M9 12a20 20 0 0 1 12-8" fill="none" stroke="rgb(255 255 255 / 0.4)" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M39 36a20 20 0 0 1-8 7" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  )
}

const smooth = (): ScrollBehavior => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth')

export function App() {
  const discs = useStore((s) => s.discs)
  const profile = useStore((s) => s.profile)
  const pfp = profilePicture(profile?.profileId)
  const view = useStore((s) => s.view)
  const agentKey = useStore((s) => s.agentKey)
  const mode = useStore((s) => s.mode)
  const teammates = useStore((s) => s.teammates)
  const filters = useStore((s) => s.filters)
  const emptySearch = useMemo(
    () => view === 'optimizer' && discs.length > 0 && searchSize(useStore.getState()).total === 0,
    [view, discs, filters, agentKey, mode, teammates],
  )
  const discCount = discs.length
  const agentCount = useMemo(() => equippedAgents(discs).length, [discs])
  const setView = useStore((s) => s.setView)
  const [showKeys, setShowKeys] = useState(false)
  const openKeys = useCallback(() => setShowKeys(true), [])
  useShortcutsKey(openKeys)

  // A página fica no endereço (#/avaliar, #/otimizar, #/discos): o Voltar do navegador funciona e o link abre na página certa.
  useEffect(() => {
    // a página inicial já veio do endereço (main.tsx); sem endereço, ele passa a mostrar a página salva
    if (!viewFromHash(window.location.hash)) history.replaceState(null, '', pathOf(useStore.getState().view))
    const onPop = () => {
      const v = viewFromHash(window.location.hash)
      if (v) setView(v)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [setView])
  useEffect(() => {
    if (viewFromHash(window.location.hash) !== view) history.pushState(null, '', pathOf(view))
  }, [view])

  // Alt+1/2/3 trocam de página
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!e.altKey || e.ctrlKey || e.metaKey) return
      const v = ({ '1': 'builds', '2': 'optimizer', '3': 'discs' } as const)[e.key as '1' | '2' | '3']
      if (!v) return
      e.preventDefault()
      setView(v)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [setView])
  const configSig = useStore(optimizerConfigSig)
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState<SearchProgress | null>(null)
  const [outcome, setOutcome] = useState<OptimizeOutcome | null>(null)
  const [outcomeSig, setOutcomeSig] = useState<string | null>(null)
  const [runId, setRunId] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  const topbarRef = useRef<HTMLElement>(null)
  const mainRef = useRef<HTMLDivElement>(null)
  // ao trocar de página, os painéis entram em cascata (só os painéis: tabelas e resultados nunca piscam)
  useReveal(mainRef, view, { selector: '.view .section, .view .empty, .view .sc-top > *, .view .es-steps > li, .view .disc-table-wrap' })

  // menu lateral aberto ou só com ícones, como no Fribbels; a escolha fica salva no navegador
  const [navCollapsed, setNavCollapsed] = useState(() => {
    try {
      return localStorage.getItem('nav:collapsed') === '1'
    } catch {
      return false
    }
  })
  const toggleNav = () =>
    setNavCollapsed((c) => {
      try {
        localStorage.setItem('nav:collapsed', c ? '0' : '1')
      } catch {
        /* sem armazenamento: só não lembra */
      }
      return !c
    })
  const toggleNavRef = useRef(toggleNav)
  toggleNavRef.current = toggleNav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        toggleNavRef.current()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // a altura da barra de topo vira variável de CSS: o que fica preso logo abaixo dela (canais, resultados) usa esse valor
  useEffect(() => {
    const el = topbarRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const apply = () => document.documentElement.style.setProperty('--topbar-h', `${Math.round(el.getBoundingClientRect().height)}px`)
    const ro = new ResizeObserver(apply)
    ro.observe(el)
    apply()
    return () => ro.disconnect()
  }, [])

  // trocar de aba começa a outra página do topo (na primeira carga não mexe na rolagem)
  const firstView = useRef(true)
  useEffect(() => {
    if (firstView.current) firstView.current = false
    else window.scrollTo(0, 0)
  }, [view])

  const goToInventory = () => {
    const v = useStore.getState().view
    if (v === 'optimizer') goToChannel('inventory')
    else if (v === 'discs' && discCount) window.scrollTo({ top: 0, behavior: smooth() })
    else document.querySelector('.builds-inv, .discs-empty .section')?.scrollIntoView({ behavior: smooth(), block: 'center' })
    // deixa o campo do UID pronto para digitar quando ainda não há discos
    if (!discCount) document.querySelector<HTMLInputElement>('.uid-form input')?.focus({ preventScroll: true })
  }

  const run = async () => {
    const controller = new AbortController()
    abortRef.current = controller
    setRunning(true)
    setError(null)
    setProgress(null)
    try {
      // o progresso chega dos workers muitas vezes por segundo; a tela só precisa de uns 8 quadros por segundo
      let last = 0
      let pending: SearchProgress | null = null
      let timer: ReturnType<typeof setTimeout> | null = null
      const flush = () => {
        timer = null
        last = performance.now()
        if (pending) setProgress(pending)
        pending = null
      }
      const onProgress = (p: SearchProgress) => {
        pending = p
        if (timer) return
        timer = setTimeout(flush, Math.max(0, 120 - (performance.now() - last)))
      }
      // deixa a tela mostrar que a busca começou (botão de parar, TV gravando) antes da preparação, que é pesada
      await new Promise((r) => requestAnimationFrame(() => setTimeout(r, 0)))
      if (controller.signal.aborted) return
      const snap = useStore.getState()
      const sig = optimizerConfigSig(snap)
      const result = await optimize(snap, onProgress, controller.signal)
      if (timer) clearTimeout(timer)
      flush()
      setOutcome(result)
      setOutcomeSig(sig)
      setRunId((n) => n + 1)
      // resultado novo: volta o painel ao topo e, quando ele fica abaixo da configuração (uma coluna), rola até ele
      requestAnimationFrame(() => {
        const el = document.getElementById('ch-results')
        if (!el) return
        el.scrollTop = 0
        if (window.matchMedia('(max-width: 980px)').matches) el.scrollIntoView({ behavior: smooth(), block: 'start' })
      })
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setRunning(false)
      abortRef.current = null
    }
  }

  // Ctrl+Enter (ou ⌘+Enter) dispara a busca de qualquer campo do otimizador
  const runRef = useRef(run)
  runRef.current = run
  const emptySearchRef = useRef(emptySearch)
  emptySearchRef.current = emptySearch
  useEffect(() => {
    if (view !== 'optimizer') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || !(e.ctrlKey || e.metaKey) || e.repeat) return
      if (abortRef.current || !useStore.getState().discs.length || emptySearchRef.current) return
      e.preventDefault()
      void runRef.current()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [view])

  // os painéis não dependem do progresso da busca: o mesmo elemento a cada render faz o React pular todos eles
  // (cada painel continua atualizando sozinho quando o estado dele muda)
  const panels = useMemo(
    () => (
      <>
        <Fold id="inventory">
          <Inventory />
        </Fold>
        <Fold id="agent">
          <AgentPanel />
        </Fold>
        <Fold id="team" summary={<PanelSummary id="team" />}>
          <TeamPanel />
        </Fold>
        <Fold id="combo" summary={<PanelSummary id="combo" />}>
          <ComboPanel />
        </Fold>
        <Fold id="enemy" summary={<PanelSummary id="enemy" />} defaultOpen={false}>
          <EnemyPanel />
        </Fold>
        <Fold id="filters" summary={<PanelSummary id="filters" />}>
          <FiltersPanel />
        </Fold>
      </>
    ),
    [],
  )

  const pct = progress && progress.tasksTotal ? Math.round((progress.tasksDone / progress.tasksTotal) * 100) : 0
  const staleOutcome = !!outcome && !running && !!outcomeSig && outcomeSig !== configSig

  return (
    <div className={`shell${navCollapsed ? ' nav-collapsed' : ''}`}>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault()
          focusMainContent('main-content')
        }}
      >
        Pular para o conteúdo
      </a>
      <aside className="sidenav" aria-label="Navegação">
        <button
          type="button"
          className="snav-toggle"
          onClick={toggleNav}
          aria-expanded={!navCollapsed}
          aria-label={navCollapsed ? 'Abrir o menu' : 'Fechar o menu'}
          title={`${navCollapsed ? 'Abrir' : 'Fechar'} o menu (Ctrl+B)`}
        >
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <div className="brand">
          <BrandMark />
          <p className="wordmark" aria-label="ZZZ Optimizer">
            <span className="wm-zzz" aria-hidden>
              ZZZ
            </span>
            <span className="wm-opt" aria-hidden>
              Optimizer
            </span>
          </p>
        </div>
        <nav className="snav" aria-label="Seções">
          <a className="snav-item snav-home" href="#/zzz" title={navCollapsed ? 'Página do jogo: guias dos agentes' : undefined}>
            {HOME_ICON}
            <span>Página do jogo</span>
          </a>
          <button type="button" className="snav-item snav-search" onClick={openGlobalSearch} title="Busca global em todos os jogos (Ctrl+K)">
            {SEARCH_ICON}
            <span>
              Buscar <kbd>Ctrl+K</kbd>
            </span>
          </button>
          {NAV.map((n) => (
            <div key={n.id} className="snav-group">
              <button type="button" className="snav-item" aria-current={view === n.id ? 'page' : undefined} onClick={() => setView(n.id)} title={navCollapsed ? n.label : undefined}>
                {n.icon}
                <span>{n.label}</span>
              </button>
              {n.id === 'optimizer' && view === 'optimizer' && !navCollapsed && <ChannelNav variant="side" channels={CHANNELS} />}
            </div>
          ))}
        </nav>
        <button
          type="button"
          className={`account${discCount ? '' : ' is-empty'}${pfp ? ' has-pfp' : ''}`}
          onClick={goToInventory}
          title={navCollapsed ? `${profile?.nickname ?? 'Conta'} · ${fmtInt(discCount)} discos` : 'Ir para o inventário'}
        >
          <span className="account-avatar" aria-hidden>
            {pfp ? <img src={pfp} alt="" width={40} height={40} decoding="async" /> : (profile?.nickname || 'P').slice(0, 1).toUpperCase()}
          </span>
          <span className="account-text">
            <span className="account-label">
              Conta{profile?.level ? <i> · Inter-Knot {profile.level}</i> : null}
            </span>
            {profile ? (
              <>
                <b>{profile.nickname || 'Perfil'}</b>
                <small className="account-uid">UID {profile.uid}</small>
              </>
            ) : (
              <b>{discCount ? 'Inventário salvo' : 'Nenhuma conta'}</b>
            )}
            <span className="account-stats">
              {discCount ? (
                <>
                  {fmtInt(discCount)} discos · {agentCount} {agentCount === 1 ? 'agente' : 'agentes'}
                </>
              ) : (
                'Puxe pelo UID para começar'
              )}
            </span>
          </span>
        </button>
        <p className="sidenav-foot">
          <button type="button" className="linkish" onClick={openKeys} title="Atalhos de teclado (?)">
            Atalhos <kbd>?</kbd>
          </button>
          <span>
            Dados do commit <code>{DATA_META.commit.slice(0, 7)}</code>
          </span>
        </p>
      </aside>

      <header className="mobilebar" ref={topbarRef}>
        <div className="brand">
          <BrandMark />
          <p className="wordmark" aria-label="ZZZ Optimizer">
            <span className="wm-zzz" aria-hidden>
              ZZZ
            </span>
            <span className="wm-opt" aria-hidden>
              Optimizer
            </span>
          </p>
        </div>
        <div className="mobilebar-right">
          <button type="button" className="opt-search-btn" onClick={openGlobalSearch} aria-label="Busca global (Ctrl+K)" title="Busca global (Ctrl+K)">
            {SEARCH_ICON}
          </button>
          <button type="button" className={`status-chip${discCount ? '' : ' is-empty'}`} onClick={goToInventory} title="Ir para o inventário">
            {pfp ? <img className="status-pfp" src={pfp} alt="" width={22} height={22} decoding="async" /> : <span className="status-led" aria-hidden />}
            {discCount ? <span>{fmtInt(discCount)} discos</span> : <span>Puxar UID</span>}
          </button>
        </div>
      </header>

      <span className="hub-progress opt-progress" aria-hidden />
      <div className="main" id="main-content" tabIndex={-1} ref={mainRef}>
        <Ticker />
        <div className="pagehead">
          <h1>{PAGE_TITLES[view][0]}</h1>
          <p>{PAGE_TITLES[view][1]}</p>
        </div>
      {view === 'builds' ? (
        <div className="view" key="builds">
          <BuildsPage
            onOptimize={() => {
              syncTeamFromBench()
              setView('optimizer')
            }}
          />
        </div>
      ) : view === 'discs' ? (
        <div className="view" key="discs">
          <DiscsPage />
        </div>
      ) : (
        <div className="view" key="optimizer">
          <ChannelNav variant="bar" channels={CHANNELS} status={running ? `${pct}%` : outcome ? String(outcome.results.length) : undefined} />
          <div className="workspace">
            <div className="config">
              {panels}
              <div className="runbar">
                {running ? (
                  <button type="button" className="btn primary" onClick={() => abortRef.current?.abort()}>
                    Parar busca
                  </button>
                ) : (
                  <>
                    {discCount > 0 && <SearchSize />}
                    <button type="button" className="btn primary" onClick={run} disabled={!discCount || emptySearch} title="Ctrl+Enter">
                      {!discCount ? 'Importe discos para otimizar' : emptySearch ? 'Nenhuma combinação nos filtros' : 'Otimizar build'}
                    </button>
                  </>
                )}
                {running && (
                  <>
                    <div className="progress" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progresso da busca">
                      <div style={{ width: `${pct}%` }} />
                    </div>
                    <p className="hint" style={{ margin: 0 }} aria-live="polite">
                      {progress
                        ? `${pct}% em ${fmtDuration(progress.elapsedMs)}, ${fmtCompact(progress.leaves)} builds avaliadas${progress.best ? `, melhor até agora ${fmtInt(progress.best)}` : ''}`
                        : 'Preparando a busca…'}
                    </p>
                  </>
                )}
                {error && (
                  <p className="error" role="alert">
                    {error}
                  </p>
                )}
              </div>
            </div>

            <main className={`chart${running && outcome ? ' searching' : ''}`} id="ch-results">
              {running && outcome && (
                <div className="chart-busy" aria-hidden>
                  <b>{pct}%</b>
                  <div className="progress" aria-hidden>
                    <div style={{ width: `${pct}%` }} />
                  </div>
                  <span>Buscando de novo… o ranking abaixo é da busca anterior.</span>
                </div>
              )}
              {staleOutcome && (
                <div className="stale-banner" role="status">
                  <span>As configurações mudaram desde a última busca. O ranking abaixo pode estar desatualizado.</span>
                  <button type="button" className="btn primary small" onClick={run} disabled={!discCount || emptySearch}>
                    {emptySearch ? 'Sem combinações' : 'Rodar de novo'}
                  </button>
                </div>
              )}
              {outcome ? (
                <Results key={runId} outcome={outcome} />
              ) : (
                <EmptyState
                  discCount={discCount}
                  emptySearch={emptySearch}
                  running={running}
                  onRun={run}
                  pct={pct}
                  progressText={progress ? `${fmtCompact(progress.leaves)} builds avaliadas em ${fmtDuration(progress.elapsedMs)}` : 'Preparando a busca…'}
                />
              )}
            </main>
          </div>
        </div>
      )}

      <footer className="footnote">
        Projeto de fã, sem relação com a HoYoverse. Imagens via Enka.Network; ícones de atributo, especialidade e stat via Zenless Optimizer. Números de agentes, W-Engines e discos extraídos do{' '}
        <a href="https://github.com/frzyc/genshin-optimizer" target="_blank" rel="noreferrer">
          Zenless Optimizer
        </a>{' '}
        (licença MIT). Arquitetura inspirada no{' '}
        <a href="https://github.com/fribbels/hsr-optimizer" target="_blank" rel="noreferrer">
          Fribbels HSR Optimizer
        </a>
        .
      </footer>
      </div>

      <nav className="bottomnav" aria-label="Seções">
        <a href="#/zzz" className="bottomnav-home">
          {HOME_ICON}
          <span>Jogo</span>
        </a>
        {NAV.map((n) => (
          <button key={n.id} type="button" aria-current={view === n.id ? 'page' : undefined} onClick={() => setView(n.id)}>
            {n.icon}
            <span>{n.short}</span>
          </button>
        ))}
      </nav>
      <Toaster />
      <Shortcuts open={showKeys} onClose={() => setShowKeys(false)} />
    </div>
  )
}

/** Antes da primeira busca: o que já está pronto (inventário, agente, combo) e o botão de otimizar. */
function EmptyState({
  discCount,
  emptySearch,
  running,
  onRun,
  pct,
  progressText,
}: {
  discCount: number
  emptySearch: boolean
  running: boolean
  onRun: () => void
  pct: number
  progressText: string
}) {
  const agentKey = useStore((s) => s.agentKey)
  const teamMode = useStore((s) => s.mode)
  const rows = useRows()
  const agent = AGENT_BY_KEY[agentKey]
  const steps: { done: boolean; title: string; detail: ReactNode }[] = [
    {
      done: discCount > 0,
      title: 'Inventário',
      detail: discCount ? `${fmtInt(discCount)} discos` : 'Puxe a sua conta pelo UID: vêm os agentes da vitrine do perfil com os discos. Ficam salvos só neste navegador.',
    },
    {
      done: !!agent,
      title: 'Agente',
      detail: agent ? (
        <span className="es-agent">
          <AgentIcon agentKey={agent.key} size={28} decorative />
          <b>{agent.name}</b>
          <AgentTags agent={agent} size={16} />
        </span>
      ) : (
        'Escolha quem otimizar'
      ),
    },
    { done: true, title: 'Time', detail: teamMode === 'team' ? 'Com os buffs do time' : 'Solo (só o agente e os buffs extras)' },
    { done: rows.length > 0, title: 'Combo', detail: `${rows.length} ${rows.length === 1 ? 'golpe' : 'golpes'} na soma do dano` },
  ]
  const title = running ? 'Buscando a melhor build…' : discCount ? 'Pronto para otimizar' : 'Comece pelo inventário'
  return (
    <div className="empty">
      <div className="es-top">
        <TvScreen
          state={running ? 'searching' : discCount ? 'ready' : 'nosignal'}
          pct={pct}
          caption={running ? 'Buscando' : discCount ? `${fmtInt(discCount)} discos na fita` : 'Puxe o seu UID'}
        />
        <div className="es-intro">
          <h2>{title}</h2>
          {running ? (
            <p className="es-progress">{progressText}</p>
          ) : (
            <p>
              A busca é exata: testa todas as combinações que passam nos filtros e descarta cedo as que não podem entrar no ranking. Ajuste o combo e os filtros e clique em
              Otimizar build.
            </p>
          )}
          {!running &&
            (discCount > 0 ? (
              <button type="button" className="btn primary" onClick={onRun} disabled={emptySearch}>
                {emptySearch ? 'Nenhuma combinação nos filtros' : 'Otimizar build'}
              </button>
            ) : (
              <button type="button" className="btn primary" onClick={() => goToChannel('inventory')}>
                Ir para o inventário
              </button>
            ))}
        </div>
      </div>
      <ol className="es-steps">
        {steps.map((st, i) => (
          <li key={st.title} className={st.done ? 'done' : undefined}>
            <span className="es-num" aria-hidden>
              {st.done ? '✓' : i + 1}
            </span>
            <span>
              <b className="es-title">{st.title}</b>
              <span className="es-detail">{st.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

/** Discos por slot que passam nos filtros e o total de combinações, antes de rodar (o painel de permutações do Fribbels). */
function SearchSize() {
  const discs = useStore((s) => s.discs)
  const filters = useStore((s) => s.filters)
  const agentKey = useStore((s) => s.agentKey)
  const mode = useStore((s) => s.mode)
  const teammates = useStore((s) => s.teammates)
  const fast = useStore((s) => s.filters.fast)
  const setFilters = useStore((s) => s.setFilters)
  const size = useMemo(() => searchSize(useStore.getState()), [discs, filters, agentKey, mode, teammates])
  const empty = Object.entries(size.perSlot).filter(([, n]) => n === 0).map(([k]) => k)
  return (
    <div className={`ssize${empty.length ? ' ssize-empty' : ''}`}>
      <ul aria-label="Discos por slot que passam nos filtros">
        {Object.entries(size.perSlot).map(([slot, n]) => (
          <li key={slot} className={n === 0 ? 'zero' : undefined} title={`Slot ${slot}: ${fmtInt(n)} discos`}>
            <i>{slot}</i>
            {fmtInt(n)}
          </li>
        ))}
      </ul>
      <p>
        {empty.length ? (
          <>Nenhum disco do slot {empty.join(', ')} passa nos filtros: afrouxe as mains ou os sets.</>
        ) : (
          <>
            <b>{fmtCompact(size.total)}</b> combinações
            {size.total > 1e13 ? ' · busca grande: filtrar as mains 4/5/6 deixa bem mais rápido' : ''}
          </>
        )}
        {!empty.length && size.total > 1e13 && (
          <button type="button" className="linkish" aria-pressed={fast} onClick={() => setFilters({ fast: !fast })} title="Considera só os 60 melhores discos de cada slot (aproximada)">
            {fast ? 'Busca rápida ligada (desligar)' : 'Ligar a busca rápida'}
          </button>
        )}
      </p>
    </div>
  )
}

/** O que está configurado num painel, em uma linha: aparece no título quando o painel está recolhido. */
function PanelSummary({ id }: { id: 'team' | 'combo' | 'enemy' | 'filters' }) {
  const rows = useRows()
  const text = useStore((s) => {
    if (id === 'team') {
      if (s.mode !== 'team') return 'Solo'
      const names = s.teammates.map((t) => (t.agentKey ? AGENT_BY_KEY[t.agentKey]?.name : null)).filter(Boolean)
      return names.length ? names.join(' + ') : 'Com time'
    }
    if (id === 'enemy') {
      const res = s.enemy.res === -0.2 ? 'fraco' : s.enemy.res === 0 ? 'neutro' : s.enemy.res === 0.2 ? 'resistente' : 'RES personalizada'
      return `DEF ${fmtInt(s.enemy.def)} · ${res}${s.enemy.stunned ? ' · atordoado' : ''}`
    }
    if (id === 'filters') {
      const f = s.filters
      const mains = Object.values(f.mains).filter((m) => m && m.length).length
      const locked = f.allowEquippedByOthers ? (f.lockedAgents?.length ?? 0) : 0
      return [
        f.setFour ? `4p ${SET_BY_KEY[f.setFour]?.name ?? f.setFour}` : 'todos os 4p',
        mains ? `${mains} ${mains === 1 ? 'main filtrada' : 'mains filtradas'}` : null,
        f.constraints.length ? `${f.constraints.length} ${f.constraints.length === 1 ? 'mínimo' : 'mínimos'}` : null,
        locked ? `${locked} ${locked === 1 ? 'protegido' : 'protegidos'}` : null,
      ]
        .filter(Boolean)
        .join(' · ')
    }
    return ''
  })
  return <>{id === 'combo' ? `${rows.length} ${rows.length === 1 ? 'golpe' : 'golpes'}` : text}</>
}

/** Painel do otimizador que recolhe ao clicar no título; o estado fica salvo no navegador. */
function Fold({ id, defaultOpen = true, summary, children }: { id: string; defaultOpen?: boolean; summary?: ReactNode; children: ReactNode }) {
  const key = `fold:${id}`
  const [open, setOpen] = useState(() => {
    try {
      const v = localStorage.getItem(key)
      return v === null ? defaultOpen : v === '1'
    } catch {
      return defaultOpen
    }
  })
  // o seletor de canais pede para abrir o painel antes de rolar até ele
  useEffect(() => {
    const onOpen = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== id) return
      setOpen(true)
      try {
        localStorage.setItem(key, '1')
      } catch {
        /* sem armazenamento: só não lembra */
      }
    }
    window.addEventListener('fold-open', onOpen)
    return () => window.removeEventListener('fold-open', onOpen)
  }, [id, key])
  const toggle = () => {
    setOpen((o) => {
      try {
        localStorage.setItem(key, o ? '0' : '1')
      } catch {
        /* sem armazenamento: só não lembra */
      }
      return !o
    })
  }
  return (
    <div
      id={`ch-${id}`}
      className={`fold${open ? '' : ' closed'}${summary ? ' has-sum' : ''}`}
      onClick={(e) => {
        const t = e.target as HTMLElement
        const h = t.closest('h2')
        if (h && h.parentElement?.parentElement === e.currentTarget && !t.closest('button, a, input, select')) toggle()
      }}
    >
      <button type="button" className="fold-btn" aria-expanded={open} aria-label={open ? 'Recolher painel' : 'Expandir painel'} onClick={toggle}>
        ▾
      </button>
      {!open && summary && <span className="fold-sum">{summary}</span>}
      {children}
    </div>
  )
}
