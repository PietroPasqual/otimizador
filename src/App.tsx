import { useRef, useState } from 'react'
import { optimize, type OptimizeOutcome } from './app/optimize'
import type { SearchProgress } from './core/types'
import { DATA_META } from './games/zzz/data'
import { useStore } from './state/store'
import { AgentPanel } from './ui/AgentPanel'
import { BuildsPage } from './ui/Builds'
import { ComboPanel, EnemyPanel } from './ui/ComboPanel'
import { FiltersPanel } from './ui/FiltersPanel'
import { fmtCompact, fmtDuration, fmtInt } from './ui/format'
import { Inventory } from './ui/Inventory'
import { Results } from './ui/Results'
import { TeamPanel } from './ui/TeamPanel'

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
      <header className="masthead">
        <div>
          <p className="kicker">New Eridu · ferramenta de Proxy</p>
          <h1>
            Otimizador <span className="zz">ZZZ</span>
          </h1>
          <p>Avalie as builds dos seus agentes e encontre a combinação de Drive Discs que dá mais dano, sozinho ou com os buffs do time.</p>
        </div>
        <div className="meta">
          Dados do jogo via Zenless Optimizer
          <br />
          commit {DATA_META.commit.slice(0, 7)}
        </div>
        <nav className="tabs" aria-label="Seções">
          <button aria-pressed={view === 'builds'} onClick={() => setView('builds')}>
            Avaliar builds
          </button>
          <button aria-pressed={view === 'optimizer'} onClick={() => setView('optimizer')}>
            Otimizar
          </button>
        </nav>
      </header>

      {view === 'builds' ? (
        <BuildsPage onOptimize={() => setView('optimizer')} />
      ) : (
        <div className="workspace">
          <div className="config">
            <Inventory />
            <AgentPanel />
            <TeamPanel />
            <ComboPanel />
            <EnemyPanel />
            <FiltersPanel />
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
              <div className="empty">
                <h2>{discCount ? 'Pronto para otimizar' : 'Comece pelo inventário'}</h2>
                <p>
                  {discCount
                    ? 'Escolha o agente, monte o combo que ele usa e clique em Otimizar build. A busca é exata: testa todas as combinações que passam nos filtros, descartando por limite superior as que não podem entrar no ranking.'
                    : 'Importe o export ZOOD do Zenless Optimizer ou gere um inventário de exemplo. Os discos ficam salvos só neste navegador.'}
                </p>
              </div>
            )}
          </main>
        </div>
      )}

      <footer className="footnote">
        Projeto de fã, sem relação com a HoYoverse. Imagens via Enka.Network. Números de agentes, W-Engines e discos extraídos do{' '}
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
