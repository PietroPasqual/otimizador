import { useState } from 'react'

/** Faixa de notícias rolando sob o cabeçalho, como os letreiros de New Eridu, com dicas de uso. */
const TIPS = [
  'Puxe o seu perfil pelo UID: os 6 agentes da vitrine chegam com discos, W-Engine e mindscape',
  'Nota 100% é uma build forte e realista; 200% é a perfeita, com todos os rolls no melhor stat',
  'Clique num colega do time de referência para trocar agente, mindscape, W-Engine e refino',
  'No otimizador, ajuste o combo: o ranking muda com a proporção entre os golpes',
  'Filtre as mains dos discos 4, 5 e 6 para a busca terminar mais rápido',
  'Na aba Discos, escolha um agente e ordene o inventário pelo potencial de cada disco para ele',
  'Achou uma build melhor? Use Equipar esta build e veja a nota nova em Avaliar builds',
  'Ctrl+B fecha e abre o menu lateral; Ctrl+Enter roda a busca no otimizador; Ctrl+K abre a busca global',
  'Clique num disco na aba Discos para ver quais agentes aproveitam melhor os substats dele',
  'Discos ficam salvos só neste navegador; busque o UID de novo para atualizar com o que está no jogo',
]

export function Ticker() {
  const [paused, setPaused] = useState(false)
  const items = [...TIPS, ...TIPS]
  return (
    <div className={`ticker${paused ? ' is-paused' : ''}`} role="note" aria-label="Dicas">
      <span className="ticker-tag" aria-hidden>
        <i />
        Dicas ao vivo
      </span>
      <div className="ticker-track">
        <ul className="ticker-list">
          {items.map((t, i) => (
            <li key={i} aria-hidden={i >= TIPS.length || undefined}>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        className="ticker-toggle"
        aria-pressed={paused}
        aria-label={paused ? 'Retomar letreiro de dicas' : 'Pausar letreiro de dicas'}
        title={paused ? 'Retomar dicas' : 'Pausar dicas'}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? '▶' : '❚❚'}
      </button>
    </div>
  )
}
