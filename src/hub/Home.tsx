import type { CSSProperties } from 'react'
import { GAMES, type GameEntry } from './games'

/** Página inicial: um cartão por jogo cadastrado, levando ao otimizador ou aos guias e personagens. */
export function Home({ missing }: { missing?: string }) {
  return (
    <div className="hub">
      <header className="hub-top">
        <a className="hub-brand" href="#/" aria-label="Otimizador: início">
          <HubMark />
          <span className="hub-wordmark">
            <b>Otimizador</b>
            <small>builds e guias de jogos gacha</small>
          </span>
        </a>
      </header>

      <main className="hub-main">
        {missing && (
          <p className="hub-missing" role="alert">
            Não há nenhum jogo em <code>#/{missing}</code>. Escolha um dos jogos abaixo.
          </p>
        )}
        <section className="hub-hero" aria-labelledby="hub-title">
          <p className="hub-kicker">Início</p>
          <h1 id="hub-title">Escolha o jogo</h1>
          <p>
            Cada jogo tem o que faz sentido para ele: o <b>otimizador</b> calcula a melhor build com o seu inventário, e os <b>guias</b> explicam personagens, times e
            sistemas.
          </p>
        </section>

        <ul className="hub-games" aria-label="Jogos cadastrados">
          {GAMES.map((g) => (
            <li key={g.id}>
              <GameCard game={g} />
            </li>
          ))}
          <li className="hub-soon" aria-hidden>
            <span>+</span>
            <p>Mais jogos em breve</p>
          </li>
        </ul>
      </main>

      <footer className="hub-foot">
        Projeto de fã, sem afiliação com os estúdios. Zenless Zone Zero é da HoYoverse; Silver Palace é da Elementa. Os guias de Silver Palace resumem e traduzem os dados
        reunidos pelo{' '}
        <a href="https://www.silverpalacemeta.com/guides" target="_blank" rel="noreferrer">
          Silver Palace Meta
        </a>
        .
      </footer>
    </div>
  )
}

function GameCard({ game }: { game: GameEntry }) {
  const hasOptimizer = game.links.some((l) => l.kind === 'optimizer')
  return (
    <article className="hub-card" style={{ '--accent': game.accent } as CSSProperties} aria-labelledby={`game-${game.id}`}>
      <a className="hub-cover" href={game.href} tabIndex={-1} aria-hidden>
        {game.art.length ? (
          <span className="hub-art">
            {game.art.map((src) => (
              <img key={src} src={src} alt="" loading="lazy" decoding="async" />
            ))}
          </span>
        ) : (
          <span className={`hub-typo hub-typo-${game.id}`}>
            <b>{game.short}</b>
          </span>
        )}
        <span className="hub-badge">{game.short}</span>
      </a>
      <div className="hub-body">
        <p className="hub-status">
          <span className={`hub-chip ${hasOptimizer ? 'is-opt' : 'is-guide'}`}>{hasOptimizer ? 'Otimizador' : 'Guias e personagens'}</span>
          <span>{game.status}</span>
        </p>
        <h2 id={`game-${game.id}`}>
          <a href={game.href}>{game.name}</a>
        </h2>
        <p className="hub-tagline">{game.tagline}</p>
        <dl className="hub-facts">
          {game.facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <ul className="hub-links">
          {game.links.map((l, i) => (
            <li key={l.href}>
              <a className={i === 0 ? 'is-main' : undefined} href={l.href}>
                <b>{l.label}</b>
                <small>{l.hint}</small>
                <span aria-hidden>→</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

/** Marca do site: três discos sobrepostos, um por jogo/ferramenta. */
export function HubMark() {
  return (
    <svg className="hub-mark" viewBox="0 0 40 40" aria-hidden>
      <circle cx="20" cy="20" r="18.5" fill="#0b0b0d" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.45" />
      <circle cx="20" cy="20" r="6.5" fill="currentColor" />
      <circle cx="20" cy="20" r="2" fill="#0b0b0d" />
    </svg>
  )
}
