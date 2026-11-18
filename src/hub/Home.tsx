import { useEffect } from 'react'
import { GAMES, type GameEntry } from './games'

/**
 * Página inicial: o nome do site, uma frase e um pôster por jogo. A página é neutra de propósito; a cor e a tipografia
 * de cada pôster são as do próprio jogo, que é o que a pessoa vem procurar.
 */
export function Home({ missing }: { missing?: string }) {
  // o fundo da página inicial é liso, sem as listras e a textura do tema do ZZZ
  useEffect(() => {
    document.body.dataset.page = 'home'
    return () => {
      delete document.body.dataset.page
    }
  }, [])

  return (
    <div className="home">
      <header className="home-top">
        <a className="home-brand" href="#/">
          <HubMark />
          <span>Otimizador</span>
        </a>
      </header>

      <main className="home-main">
        {missing && (
          <p className="home-missing" role="alert">
            Não existe nenhum jogo em <code>#/{missing}</code>. Escolha um dos jogos abaixo.
          </p>
        )}
        <h1 className="home-title">Builds e guias de jogos gacha, em português.</h1>
        <ul className="home-games" aria-label="Jogos">
          {GAMES.map((g) => (
            <li key={g.id}>
              <GamePoster game={g} />
            </li>
          ))}
        </ul>
      </main>

      <footer className="home-foot">
        Projeto de fã, sem afiliação com os estúdios. Zenless Zone Zero é da HoYoverse e Silver Palace é da Elementa. Os guias de Silver Palace resumem os dados do{' '}
        <a href="https://www.silverpalacemeta.com/guides" target="_blank" rel="noreferrer">
          Silver Palace Meta
        </a>
        , e a arte vem do site oficial de cada jogo.
      </footer>
    </div>
  )
}

function GamePoster({ game }: { game: GameEntry }) {
  return (
    <a className={`home-poster home-poster-${game.id}`} href={game.href}>
      <span className="home-poster-art" aria-hidden>
        {game.art.map((src) => (
          <img key={src} src={src} alt="" loading="lazy" decoding="async" />
        ))}
      </span>
      <span className="home-poster-text">
        <span className="home-poster-name">{game.name}</span>
        <span className="home-poster-line">{game.line}</span>
      </span>
    </a>
  )
}

/** Marca do site: um disco com o centro em destaque. */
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
