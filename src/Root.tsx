import { lazy, Suspense, useEffect } from 'react'
import { GAME_BY_ID } from './hub/games'
import { GlobalSearch } from './hub/GlobalSearch'
import { Home } from './hub/Home'
import { sectionFromHash, useHash } from './hub/route'

// cada jogo é uma parte separada do site: a página inicial não baixa o otimizador do ZZZ nem os guias
const ZzzSection = lazy(() => import('./ZzzSection'))
const SilverPalace = lazy(() => import('./games/silverpalace/ui/SilverPalaceSection'))
const ZzzGuide = lazy(() => import('./games/zzz/guide/ZzzGuideSection'))
const Endfield = lazy(() => import('./games/endfield/ui/EndfieldSection'))

export function Root() {
  const hash = useHash()
  const section = sectionFromHash(hash)
  const key = section.kind === 'game' ? `jogo:${section.game}` : section.kind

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
  else page = <Home missing={Object.hasOwn(GAME_BY_ID, section.game) ? undefined : section.game} />

  return (
    <>
      <Suspense fallback={<div className="hub-loading" role="status">Carregando…</div>}>{page}</Suspense>
      <GlobalSearch />
    </>
  )
}
