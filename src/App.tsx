import { type ReactNode, useRef, useState } from 'react'
import { optimize, type OptimizeOutcome } from './app/optimize'
import type { SearchProgress } from './core/types'
import { AGENT_BY_KEY, DATA_META } from './games/zzz/data'
import { useRows, useStore } from './state/store'
import { AgentIcon, AgentTags } from './ui/Art'
import { AgentPanel } from './ui/AgentPanel'
import { BuildsPage } from './ui/Builds'
import { ComboPanel, EnemyPanel } from './ui/ComboPanel'
import { FiltersPanel } from './ui/FiltersPanel'
import { fmtCompact, fmtDuration, fmtInt } from './ui/format'
import { Inventory } from './ui/Inventory'
import { Results } from './ui/Results'
import { TeamPanel } from './ui/TeamPanel'
import { Ticker } from './ui/Ticker'

export function App() {
  const discCount = useStore((s) => s.discs.length)
  const view = useStore((s) => s.view)
  const setView = useStore((s) => s.setView)
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState<SearchProgress | null>(null)
  const [outcome, setOutcome] = useState<OptimizeOutcome | null>(null)
  const [error, setError] = useState<string | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  const run = async () => {
    const controller = new AbortController()
    abortRef.current = controller
    setRunning(true)
    setError(null)
    setProgress(null)
    try {
      const result = await optimize(useStore.getState(), setProgress, controller.signal)
      setOutcome(result)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setRunning(false)
      abortRef.current = null
    }
  }

  const pct = progress && progress.tasksTotal ? Math.round((progress.tasksDone / progress.tasksTotal) * 100) : 0

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <svg className="brand-mark" viewBox="0 0 48 48" aria-hidden>
            <g className="vinyl-spin">
              <circle cx="24" cy="24" r="23" fill="#0b0b0d" stroke="#000" strokeWidth="2" />
              <circle cx="24" cy="24" r="19.5" fill="none" stroke="#26262c" strokeWidth="1" />
              <circle cx="24" cy="24" r="16.5" fill="none" stroke="#26262c" strokeWidth="1" />
              <circle cx="24" cy="24" r="13.5" fill="none" stroke="#26262c" strokeWidth="1" />
              <circle cx="24" cy="24" r="9.5" fill="currentColor" />
              <path d="M24 14.5a9.5 9.5 0 0 1 9.5 9.5H24z" fill="#0b0b0d" opacity="0.85" />
              <circle cx="24" cy="24" r="1.8" fill="#0b0b0d" />
            </g>
            <path d="M9 12a20 20 0 0 1 12-8" fill="none" stroke="rgb(255 255 255 / 0.4)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M39 36a20 20 0 0 1-8 7" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <div>
            <p className="kicker">New Eridu · ferramenta de Proxy</p>
            <h1 className="wordmark" aria-label="ZZZ Optimizer">
              <span className="wm-zzz" aria-hidden>
                ZZZ
              </span>
              <span className="wm-opt" aria-hidden>
                Optimizer
              </span>
            </h1>
          </div>
        </div>
        <nav className="tabs" aria-label="Seções">
          <button aria-pressed={view === 'builds'} onClick={() => setView('builds')}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 2l2.9 6.2 6.8.8-5 4.7 1.3 6.7L12 17.1 6 20.4l1.3-6.7-5-4.7 6.8-.8z" fill="currentColor" />
            </svg>
            Avaliar builds
          </button>
          <button aria-pressed={view === 'optimizer'} onClick={() => setView('optimizer')}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="12" cy="12" r="4.5" fill="currentColor" />
            </svg>
            Otimizar
          </button>
        </nav>
        <div className="meta">
          Dados via Zenless Optimizer
          <br />
          commit {DATA_META.commit.slice(0, 7)}
        </div>
      </header>
      <Ticker />
      {!discCount && <p className="lede">Avalie as builds dos seus agentes e encontre a combinação de Drive Discs que dá mais dano, sozinho ou com os buffs do time.</p>}

      {view === 'builds' ? (
        <BuildsPage onOptimize={() => setView('optimizer')} />
      ) : (
        <div className="workspace">
          <div className="config">
            <Fold id="inventory">
              <Inventory />
            </Fold>
            <Fold id="agent">
              <AgentPanel />
            </Fold>
            <Fold id="team">
              <TeamPanel />
            </Fold>
            <Fold id="combo">
              <ComboPanel />
            </Fold>
            <Fold id="enemy" defaultOpen={false}>
              <EnemyPanel />
            </Fold>
            <Fold id="filters">
              <FiltersPanel />
            </Fold>
            <div className="runbar">
              {running ? (
                <button className="btn primary" onClick={() => abortRef.current?.abort()}>
                  Parar busca
                </button>
              ) : (
                <button className="btn primary" onClick={run} disabled={!discCount}>
                  {discCount ? 'Otimizar build' : 'Importe discos para otimizar'}
                </button>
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

          <main className="chart" aria-live="polite">
            {outcome ? (
              <Results key={outcome.elapsedMs} outcome={outcome} />
            ) : (
              <EmptyState
                discCount={discCount}
                running={running}
                onRun={run}
                pct={pct}
                progressText={progress ? `${fmtCompact(progress.leaves)} builds avaliadas em ${fmtDuration(progress.elapsedMs)}` : 'Preparando a busca…'}
              />
            )}
          </main>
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
  )
}

/** Antes da primeira busca: o que já está pronto (inventário, agente, combo) e o botão de otimizar. */
function EmptyState({ discCount, running, onRun, pct, progressText }: { discCount: number; running: boolean; onRun: () => void; pct: number; progressText: string }) {
  const agentKey = useStore((s) => s.agentKey)
  const teamMode = useStore((s) => s.mode)
  const rows = useRows()
  const agent = AGENT_BY_KEY[agentKey]
  const steps: { done: boolean; title: string; detail: ReactNode }[] = [
    {
      done: discCount > 0,
      title: 'Inventário',
      detail: discCount ? `${fmtInt(discCount)} discos` : 'Puxe pelo UID, importe o export ZOOD do Zenless Optimizer ou use o exemplo. Os discos ficam salvos só neste navegador.',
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
  return (
    <div className="empty">
      <h2>{running ? 'Buscando a melhor build…' : discCount ? 'Pronto para otimizar' : 'Comece pelo inventário'}</h2>
      {running && (
        <div className="es-running">
          <span className="es-pct">{pct}%</span>
          <div className="progress" aria-hidden>
            <div style={{ width: `${pct}%` }} />
          </div>
          <span className="muted">{progressText}</span>
        </div>
      )}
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
      <p>
        A busca é exata: testa todas as combinações que passam nos filtros, descartando por limite superior as que não podem entrar no ranking. Ajuste o combo e os
        filtros à esquerda e clique em Otimizar build.
      </p>
      {discCount > 0 && !running && (
        <button className="btn primary" onClick={onRun}>
          Otimizar build
        </button>
      )}
    </div>
  )
}

/** Painel do otimizador que recolhe ao clicar no título; o estado fica salvo no navegador. */
function Fold({ id, defaultOpen = true, children }: { id: string; defaultOpen?: boolean; children: ReactNode }) {
  const key = `fold:${id}`
  const [open, setOpen] = useState(() => {
    try {
      const v = localStorage.getItem(key)
      return v === null ? defaultOpen : v === '1'
    } catch {
      return defaultOpen
    }
  })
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
      className={`fold${open ? '' : ' closed'}`}
      onClick={(e) => {
        const t = e.target as HTMLElement
        const h = t.closest('h2')
        if (h && h.parentElement?.parentElement === e.currentTarget && !t.closest('button, a, input, select')) toggle()
      }}
    >
      <button type="button" className="fold-btn" aria-expanded={open} aria-label={open ? 'Recolher painel' : 'Expandir painel'} onClick={toggle}>
        ▾
      </button>
      {children}
    </div>
  )
}
