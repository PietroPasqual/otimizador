/**
 * TV de tubo do otimizador: chuvisco enquanto não há sinal, e o progresso da busca em números de placar.
 * É decorativa: o texto de progresso para leitores de tela fica na barra de busca.
 */
export function TvScreen({ state, pct, caption }: { state: 'nosignal' | 'ready' | 'searching'; pct?: number; caption?: string }) {
  const big = state === 'searching' ? `${pct ?? 0}%` : state === 'ready' ? 'Pronto' : 'Sem sinal'
  return (
    <div className={`tv tv-${state}`} aria-hidden>
      <div className="tv-screen">
        <span className="tv-noise" />
        <span className="tv-ch">{state === 'searching' ? '● REC' : state === 'ready' ? 'CH 00' : 'CH --'}</span>
        <span className="tv-big">{big}</span>
        {/* buscando: o Bangboo "NOW LOADING" do site oficial do jogo corre na tela, no lugar da legenda */}
        {state === 'searching' ? <span className="tv-bangboo" /> : caption && <span className="tv-cap">{caption}</span>}
        {state === 'searching' && (
          <span className="tv-bar">
            <i style={{ width: `${pct ?? 0}%` }} />
          </span>
        )}
      </div>
      <div className="tv-side">
        <i className="tv-knob" />
        <i className="tv-knob" />
        <i className="tv-grille" />
      </div>
    </div>
  )
}
