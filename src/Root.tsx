import { lazy, Suspense, useEffect, useLayoutEffect } from 'react'
import { ErrorBoundary } from './hub/ErrorBoundary'
import { GAME_BY_ID } from './hub/games'
import { GlobalSearch } from './hub/GlobalSearch'
import { Home } from './hub/Home'
import { sectionFromHash, useHash } from './hub/route'

// cada jogo é uma parte separada do site: a página inicial não baixa o otimizador do ZZZ nem os guias
const ZzzSection = lazy(() => import('./ZzzSection'))
const SilverPalace = lazy(() => import('./games/silverpalace/ui/SilverPalaceSection'))
const ZzzGuide = lazy(() => import('./games/zzz/guide/ZzzGuideSection'))
const Endfield = lazy(() => import('./games/endfield/ui/EndfieldSection'))
const Genshin = lazy(() => import('./games/genshin/ui/GenshinSection'))
const StarRail = lazy(() => import('./games/starrail/ui/StarRailSection'))

export function Root() {
  const hash = useHash()
  const section = sectionFromHash(hash)
  const key = section.kind === 'game' ? `jogo:${section.game}` : section.kind

  // Tema da página inteira (body), aplicado antes de desenhar a tela: assim a troca entre o Endfield (claro) e as
  // páginas escuras não pisca, e a tela de "Carregando…" de uma seção ainda não baixada já sai com o fundo dela.
  // (endereço de jogo que não existe também mostra a página inicial, com o aviso, então leva o tema dela)
  const unknownGame = section.kind === 'game' && !Object.hasOwn(GAME_BY_ID, section.game)
  const theme =
    section.kind === 'home' || unknownGame ? { page: 'home' } : section.kind === 'game' && section.game !== 'zzz' ? { game: section.game } : {}
  useLayoutEffect(() => {
    const { body } = document
    if (theme.page) body.dataset.page = theme.page
    else delete body.dataset.page
    if (theme.game) body.dataset.game = theme.game
    else delete body.dataset.game
  }, [theme.page, theme.game])

  // trocar de seção começa a página do topo
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [key])

  useEffect(() => {
    if (section.kind === 'home' || (section.kind === 'game' && !Object.hasOwn(GAME_BY_ID, section.game))) {
      document.title = 'Helper — Guias e otimizador para gachas'
    } else if (section.kind === 'zzz') {
      document.title = 'ZZZ Optimizer'
    }
  }, [section])

  let page
  if (section.kind === 'home') page = <Home />
  else if (section.kind === 'zzz') page = <ZzzSection />
  else if (section.game === 'silver-palace') page = <SilverPalace path={section.path} />
  else if (section.game === 'zzz') page = <ZzzGuide path={section.path} />
  else if (section.game === 'endfield') page = <Endfield path={section.path} />
  else if (section.game === 'genshin') page = <Genshin path={section.path} />
  else if (section.game === 'star-rail') page = <StarRail path={section.path} />
  else page = <Home missing={Object.hasOwn(GAME_BY_ID, section.game) ? undefined : section.game} />

  return (
    <>
      {/* a chave reinicia a proteção ao trocar de seção, para um erro numa página não prender as outras */}
      <ErrorBoundary key={key}>
        <Suspense
          fallback={
            // barra fina no topo, na cor do jogo de destino (o tema do body já está aplicado); o texto é para leitores de tela
            <div className="hub-loading" role="status">
              <span className="sr-only">Carregando…</span>
            </div>
          }
        >
          {page}
        </Suspense>
      </ErrorBoundary>
      <GlobalSearch />
    </>
  )
}
