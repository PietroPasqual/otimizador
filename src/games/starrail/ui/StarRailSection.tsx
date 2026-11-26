import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { GameSwitcher } from '../../../hub/GameSwitcher'
import { openGlobalSearch } from '../../../hub/GlobalSearch'
import { useBoot, usePointerTilt, useReveal, useTuckHeader } from '../../../hub/motion'
import { href } from '../../../hub/route'
import {
  BackToTop,
  jumpToSection,
  useActiveStrip,
  useArrowNav,
  useHeadOffset,
  useResultsReturn,
  useScrollSpy,
  useSlashFocus,
} from '../../../hub/usability'
import { focusMainContent, normSearch, parseRichTokens, scrollToTop, takePrefillSearch } from '../../../hub/text'
import { CHARACTER_BY_SLUG, CHARACTERS, type HsrCharacter, type HsrGearPick } from '../characters'
import { type HsrLightConeInfo, type HsrRelicInfo, LIGHT_CONES, RELICS } from '../equipment'
import { GUIDE_BY_SLUG, GUIDES, type HsrGuide, type HsrGuideCallout } from '../guides'
import { ROSTER_LINKS } from '../links'
import {
  ELEMENTS,
  type HsrArchetype,
  type HsrElement,
  type HsrPath,
  PATHS,
  SKILL_KINDS,
  SOURCE,
  SPEED_BREAKPOINTS,
} from '../meta'
import { analyzeStarRailTeam, calcSpeedMetrics, simulateCycle0Timeline } from '../teamAnalyzer'
import '../../../hub/motion.css'
import './starrail.css'
import './starrail-motion.css'
import './starrail-skin.css'
import './starrail-ux.css'

/*
 * Honkai: Star Rail — "Expresso Astral · Terminal de Embarque".
 * Arquitetura própria, inspirada em hsr.hoyoverse.com: palco espacial em largura total com nome cinético gigante ao
 * fundo, trilho dourado diagonal, bilhete de embarque do Expresso à esquerda, seletor inclinado (paralelogramos) com
 * clarão de Salto Hiperespacial na troca, cartões horizontais chanfrados de passagem, terminal de Caminhos e Fraquezas,
 * telemetria de Velocidade/AV e matriz hexagonal interativa de Eidolons.
 */

const GAME = 'star-rail'
const BASE = import.meta.env?.BASE_URL ?? '/'

const avatarOf = (slug: string) => `${BASE}starrail/avatars/${slug}.webp`
const cardOf = (slug: string) => `${BASE}starrail/cards/${slug}.webp`
const artOf = (slug: string) => `${BASE}starrail/art/${slug}.webp`
const elIconOf = (el: HsrElement) => `${BASE}starrail/elements/${ELEMENTS[el].icon}.webp`
const pathIconOf = (p: HsrPath) => `${BASE}starrail/paths/${PATHS[p].icon}.webp`
const relicIconOf = (slug: string) => `${BASE}starrail/relics/${slug}.webp`
const coneIconOf = (slug: string) => `${BASE}starrail/cones/${slug}.webp`
const uiAssetOf = (name: string) => `${BASE}starrail/ui/${name}.webp`

/** Ponto focal fino para os retratos limpos (character_preview) nos bilhetes de embarque. */
const HSR_CARD_POS: Record<string, string> = {
  acheron: '48% 10%',
  anaxa: '50% 10%',
  'black-swan': '46% 10%',
  castorice: '52% 10%',
  cyrene: '50% 10%',
  fugue: '50% 10%',
  gallagher: '46% 10%',
  hyacine: '50% 12%',
  jiaoqiu: '50% 10%',
  kafka: '46% 10%',
  phainon: '50% 10%',
  robin: '50% 8%',
  'the-herta': '52% 12%',
  tingyun: '50% 10%',
  tribbie: '50% 14%',
  'yao-guang': '50% 10%',
}

const HSR_SPOTLIGHT_SLUGS = ['castorice', 'phainon', 'the-herta', 'acheron', 'firefly', 'feixiao', 'cyrene', 'yao-guang'] as const

type Tab = 'inicio' | 'personagens' | 'equipamentos' | 'times' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Expresso', to: href(GAME) },
  { id: 'personagens', label: 'Elenco', to: href(GAME, 'personagens') },
  { id: 'equipamentos', label: 'Relíquias e Cones', to: href(GAME, 'equipamentos') },
  { id: 'times', label: 'Times e VEL', to: href(GAME, 'times') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const ELEMENT_ORDER: HsrElement[] = ['Físico', 'Fogo', 'Gelo', 'Raio', 'Vento', 'Quântico', 'Imaginário']
const PATH_ORDER: HsrPath[] = ['Destruição', 'Caça', 'Erudição', 'Harmonia', 'Inexistência', 'Preservação', 'Abundância', 'Recordação', 'Euforia']
const ARCHETYPES: HsrArchetype[] = [
  'Ataque Extra (FuA)',
  'Super Quebra',
  'Debuff / Acheron',
  'Hypercarry / Invocação',
  'Euforia / Território',
  'Dano Contínuo (DoT)',
  'Suporte / Sustentação',
]

const ENDGAME_MODES = [
  {
    tone: 'moc',
    code: 'SALÃO ESQUECIDO · 12',
    name: 'Memória do Caos',
    focus: 'Ciclo 0 (150 AV) · 2 equipes',
    desc: 'Vence quem fecha as duas salas em até 10 ciclos. Metas de 133,4, 160 e 180+ VEL decidem quantas ações cabem no primeiro ciclo.',
    to: href(GAME, 'guias', 'combate-e-velocidade'),
    cta: 'Abrir guia de VEL e AV',
  },
  {
    tone: 'pf',
    code: 'PURA FICÇÃO · 04',
    name: 'Pura Ficção',
    focus: 'Ondas contínuas · Erudição e Memoespíritos',
    desc: 'Recompensa dano em área constante (A Herta + Anaxa, Tribbie, Castorice) que limpa lacaios e drena o chefe central.',
    to: href(GAME, 'guias', 'arquetipos-de-equipe'),
    cta: 'Ver os 6 arquétipos',
  },
  {
    tone: 'as',
    code: 'SOMBRA APOCALÍPTICA · 04',
    name: 'Sombra Apocalíptica',
    focus: 'Tenacidade & Exo-Tenacidade',
    desc: 'Chefes reduzem dano até quebrarem — ao zerar a Tenacidade, toda a sua equipe recupera 100% de Energia e SP!',
    to: href(GAME, 'guias', 'quebra-e-super-quebra'),
    cta: 'Dominar Super Quebra',
  },
  {
    tone: 'aa',
    code: 'ARBITRAGEM · 3 ESQUADRÕES',
    name: 'Arbitragem de Anomalia',
    focus: '3 Cavaleiros + Rei em Xeque',
    desc: 'Desafio supremo sem FOMO de Jades: exige 3 esquadrões independentes para enfraquecer o Rei e ganhar Dados Variáveis.',
    to: href(GAME, 'guias', 'endgame-e-saltos'),
    cta: 'Planejar 3 esquadrões',
  },
] as const

const elStyle = (e: HsrElement) => ({ '--el': ELEMENTS[e].color, '--el-soft': ELEMENTS[e].soft }) as CSSProperties
const spToneClass = (role: string) => (role.includes('+SP') ? 'is-gen' : role.includes('-SP') ? 'is-use' : 'is-neu')
const byRarityName = (a: HsrCharacter, b: HsrCharacter) => b.rarity - a.rarity || a.name.localeCompare(b.name)
const ORDERED_CHARACTERS = [...CHARACTERS].sort(byRarityName)

export default function StarRailSection({ path }: { path: string[] }) {
  const [first, second] = path
  let tab: Tab = 'inicio'
  let page: ReactNode
  let title = 'Honkai: Star Rail · Helper'

  if (!first) {
    page = <Overview />
  } else if (first === 'personagens' && !second) {
    tab = 'personagens'
    title = 'Personagens · Honkai: Star Rail'
    page = <CharacterList />
  } else if (first === 'personagens' && Object.hasOwn(CHARACTER_BY_SLUG, second)) {
    tab = 'personagens'
    title = `${CHARACTER_BY_SLUG[second].name} · Honkai: Star Rail`
    page = <CharacterPage key={second} c={CHARACTER_BY_SLUG[second]} />
  } else if (first === 'equipamentos' && !second) {
    tab = 'equipamentos'
    title = 'Relíquias, Ornamentos e Cones de Luz · Honkai: Star Rail'
    page = <EquipmentCatalog />
  } else if (first === 'times' && !second) {
    tab = 'times'
    title = 'Simulador de Times, SP e Velocidade · Honkai: Star Rail'
    page = <TeamPlanner />
  } else if (first === 'guias' && !second) {
    tab = 'guias'
    title = 'Guias · Honkai: Star Rail'
    page = <GuideList />
  } else if (first === 'guias' && Object.hasOwn(GUIDE_BY_SLUG, second)) {
    tab = 'guias'
    title = `${GUIDE_BY_SLUG[second].title} · Honkai: Star Rail`
    page = <GuidePage key={second} g={GUIDE_BY_SLUG[second]} />
  } else {
    page = <NotFound />
  }

  useEffect(() => {
    document.title = title
  }, [title])

  const pathKey = path.join('/')
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector('.hsr-mnav a[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathKey])

  const rootRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLElement>(null)
  const topRef = useRef<HTMLElement>(null)
  useReveal(mainRef, pathKey, { skip: '.hsr-stage, .hsr-stage *, .hsr-pagehead, .hsr-pagehead *, .hsr-terminal, .hsr-terminal *' })
  useTuckHeader(topRef, '.hsr-mnav')
  useHeadOffset(rootRef, topRef)
  const [boot, skipBoot] = useBoot('hsr:boot', 2250)

  return (
    <div className="hsr" data-view={tab} ref={rootRef}>
      {boot && <WarpBoot onSkip={skipBoot} />}
      <span className="hub-progress" aria-hidden />
      <span key={pathKey} className="hub-wipe" aria-hidden />
      <a
        className="hub-skip-link"
        href="#hsr-main"
        onClick={(e) => {
          e.preventDefault()
          focusMainContent('hsr-main')
        }}
      >
        Pular para o conteúdo
      </a>

      <header className="hsr-top" ref={topRef}>
        <div className="hsr-top-in">
          <a className="hsr-brand" href={href(GAME)} aria-label="Honkai: Star Rail: Expresso Astral">
            <img className="hsr-brand-pass" src={uiAssetOf('pass')} alt="" width={34} height={34} decoding="async" />
            <img className="hsr-brand-logo" src={uiAssetOf('logo')} alt="" width={104} height={46} decoding="async" />
            <span className="hsr-brand-text">
              <b>Honkai: Star Rail</b>
              <small>Expresso Astral · Banco de Dados</small>
            </span>
          </a>

          <nav className="hsr-nav" aria-label="Honkai: Star Rail">
            {TABS.map((t) => (
              <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
                {t.label}
              </a>
            ))}
          </nav>

          <div className="hsr-top-actions">
            <button type="button" className="hsr-search-btn" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
              <span aria-hidden>⌕</span>
              <span>Buscar</span>
              <kbd>Ctrl K</kbd>
            </button>
            <GameSwitcher className="hsr-switch" current="star-rail" label="Jogos" />
          </div>
        </div>

        <nav className="hsr-mnav" aria-label="Honkai: Star Rail (celular)">
          {TABS.map((t) => (
            <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
              {t.label}
            </a>
          ))}
          <button type="button" className="hsr-search-btn" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
            ⌕ Buscar
          </button>
          <GameSwitcher className="hsr-switch" current="star-rail" label="Jogos" />
        </nav>
      </header>

      <main className="hsr-main" id="hsr-main" tabIndex={-1} ref={mainRef}>
        <div key={pathKey} className="hub-page">
          {page}
        </div>
      </main>

      <BackToTop className="hsr-totop" />

      <footer className="hsr-foot">
        <div className="hsr-foot-in">
          <img className="hsr-foot-pass" src={uiAssetOf('pass')} alt="" width={34} height={34} loading="lazy" decoding="async" />
          <img className="hsr-foot-logo" src={uiAssetOf('logo')} alt="" width={156} height={69} loading="lazy" decoding="async" />
          <p>
            Banco de Dados de Honkai: Star Rail em português, conferido em {SOURCE.checked} com referências de{' '}
            <a href={SOURCE.url} target="_blank" rel="noreferrer">
              {SOURCE.name}
            </a>
            . Arte e ícones oficiais da HoYoverse / Cognosphere; projeto de fã sem afiliação.
          </p>
        </div>
      </footer>
    </div>
  )
}

/* ------------------------------------------------------------------ peças visuais exclusivas do Expresso Astral */

const WARP_RAYS = Array.from({ length: 24 }, (_, i) => ({
  angle: i * 15 + ((i * 7) % 9),
  delay: (i % 8) * 0.08,
  gold: i % 3 === 0,
}))

function WarpBoot({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="hsr-boot" aria-hidden onClick={onSkip}>
      <span className="hsr-boot-tunnel">
        {WARP_RAYS.map((r, i) => (
          <i
            key={i}
            className={r.gold ? 'is-gold' : undefined}
            style={{ '--a': `${r.angle}deg`, '--d': `${r.delay}s` } as CSSProperties}
          />
        ))}
      </span>
      <div className="hsr-boot-in">
        <div className="hsr-boot-emblem-stack">
          <img className="hsr-boot-crest" src={uiAssetOf('express-crest')} alt="" width={280} height={138} />
          <img className="hsr-boot-logo" src={uiAssetOf('logo')} alt="" width={260} height={128} />
        </div>
        <img className="hsr-boot-pass" src={uiAssetOf('pass')} alt="" width={50} height={50} />
        <small>SALTO HIPERESPACIAL · EXPRESSO ASTRAL</small>
        <span className="hsr-boot-rail">
          <i />
        </span>
      </div>
    </div>
  )
}

function CosmicHudBg() {
  return (
    <span className="hsr-hud-bg" aria-hidden>
      <span className="hsr-starfield" />
      <span className="hsr-rail-track" />
      <span className="hsr-rail-track is-sub" />
      <span className="hsr-rail-streak" />
      <span className="hsr-rail-streak is-b" />
      <svg className="hsr-radar" viewBox="0 0 420 420">
        <circle cx="210" cy="210" r="196" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 9" opacity="0.4" />
        <circle cx="210" cy="210" r="154" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.28" />
        <ellipse cx="210" cy="210" rx="196" ry="74" transform="rotate(-18 210 210)" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.26" />
        <path d="M210 8 L213 18 L223 21 L213 24 L210 34 L207 24 L197 21 L207 18 Z" fill="currentColor" opacity="0.65" />
        <path d="M362 150 L364 156 L370 158 L364 160 L362 166 L360 160 L354 158 L360 156 Z" fill="currentColor" opacity="0.55" />
        <circle cx="66" cy="264" r="3" fill="currentColor" opacity="0.5" />
      </svg>
    </span>
  )
}

function Avatar({ c, size = 54 }: { c: HsrCharacter; size?: number }) {
  return (
    <span className={`hsr-avatar r${c.rarity}`} style={{ ...elStyle(c.element), width: size, height: size }} aria-hidden>
      <img src={avatarOf(c.slug)} alt="" width={size} height={size} loading="lazy" decoding="async" />
    </span>
  )
}

function ElementPill({ element }: { element: HsrElement }) {
  return (
    <span className="hsr-el-pill" style={elStyle(element)}>
      <img src={elIconOf(element)} alt="" width={15} height={15} loading="lazy" decoding="async" />
      {element}
    </span>
  )
}

function PathPill({ path }: { path: HsrPath }) {
  return (
    <span className="hsr-path-pill">
      <img src={pathIconOf(path)} alt="" width={14} height={14} loading="lazy" decoding="async" />
      {path}
    </span>
  )
}

function Stars({ n }: { n: 4 | 5 }) {
  return (
    <span className={`hsr-stars r${n}`} role="img" aria-label={`${n} estrelas`}>
      <span aria-hidden>{'★'.repeat(n)}</span>
    </span>
  )
}

function Section({ id, code, title, intro, children }: { id: string; code: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="hsr-section" aria-labelledby={id}>
      <h2 id={id} className="hsr-h2">
        <span className="hsr-h2-mark" aria-hidden>
          <img src={uiAssetOf('warp')} alt="" width={14} height={14} decoding="async" />
          <span className="hsr-h2-code">{code}</span>
        </span>
        <span>{title}</span>
      </h2>
      {intro && <p className="hsr-intro">{intro}</p>}
      {children}
    </section>
  )
}

/* ------------------------------------------------------------------ visão geral: palco do Expresso Astral */

function Overview() {
  const [spotSlug, setSpotSlug] = useState<string>('acheron')
  const [archFilter, setArchFilter] = useState<HsrArchetype | null>(null)
  const [bankTab, setBankTab] = useState<'paths' | 'elements'>('paths')
  const [selectedPath, setSelectedPath] = useState<HsrPath>('Recordação')
  const [selectedEl, setSelectedEl] = useState<HsrElement>('Raio')

  const spot = CHARACTER_BY_SLUG[spotSlug] ?? CHARACTER_BY_SLUG.acheron
  const spotIdx = HSR_SPOTLIGHT_SLUGS.indexOf(spot.slug as (typeof HSR_SPOTLIGHT_SLUGS)[number])
  const stepSpot = (d: number) => {
    const i = spotIdx >= 0 ? spotIdx : 0
    setSpotSlug(HSR_SPOTLIGHT_SLUGS[(i + d + HSR_SPOTLIGHT_SLUGS.length) % HSR_SPOTLIGHT_SLUGS.length])
  }

  const deckChars = useMemo(
    () => (archFilter ? ORDERED_CHARACTERS.filter((c) => c.archetype === archFilter) : ORDERED_CHARACTERS.slice(0, 8)),
    [archFilter],
  )
  const pathMembers = useMemo(() => ORDERED_CHARACTERS.filter((c) => c.path === selectedPath), [selectedPath])
  const elMembers = useMemo(() => ORDERED_CHARACTERS.filter((c) => c.element === selectedEl), [selectedEl])

  const stageRef = useRef<HTMLElement>(null)
  usePointerTilt(stageRef)

  return (
    <>
      <section className="hsr-stage hsr-bleed" ref={stageRef} style={elStyle(spot.element)} aria-labelledby="hsr-stage-title">
        <CosmicHudBg />
        <img className="hsr-stage-crest" src={uiAssetOf('express-crest')} alt="" width={420} height={210} aria-hidden />

        {/* o rótulo com o colchete, como o "· Characters" em cima do painel do site */}
        <p className="hsr-stage-label" aria-hidden>
          Passageiros em destaque
        </p>

        <div className="hsr-stage-in">
          <div className="hsr-ticket">
            <div className="hsr-ticket-head">
              <div className="hsr-ticket-brand">
                <h1 id="hsr-stage-title" className="hsr-ticket-title">
                  <img className="hsr-ticket-logo" src={uiAssetOf('logo')} alt="Honkai: Star Rail" width={200} height={88} />
                  <span className="hsr-ticket-stub-label" aria-hidden>
                    <img src={uiAssetOf('warp')} alt="" width={14} height={14} />
                    Bilhete Especial <em>· Expresso Astral</em>
                  </span>
                  <span className="sr-only">Honkai: Star Rail</span>
                </h1>
              </div>
              <div className="hsr-ticket-serial">
                <small>PASSAGEIRO</small>
                <b>EX-{String((spotIdx >= 0 ? spotIdx : 0) + 1).padStart(2, '0')}</b>
              </div>
            </div>

            <div key={`body-${spot.slug}`} className="hsr-ticket-body">
              <p className="hsr-ticket-kicker">
                <img src={uiAssetOf('pompom')} alt="" width={16} height={16} />
                {spot.faction}
              </p>
              <div className="hsr-ticket-char">
                <span className="hsr-ticket-pathbox" aria-hidden>
                  <img src={pathIconOf(spot.path)} alt="" width={44} height={44} decoding="async" />
                </span>
                <h2>{spot.name}</h2>
                <Stars n={spot.rarity} />
              </div>
              <p className="hsr-ticket-ep">{spot.epithet}</p>

              <div className="hsr-ticket-tags">
                <ElementPill element={spot.element} />
                <PathPill path={spot.path} />
                <span className={`hsr-sp-chip ${spToneClass(spot.spRole)}`}>{spot.spRole}</span>
              </div>

              <dl className="hsr-ticket-stats">
                <div>
                  <dt>VEL BASE</dt>
                  <dd>{spot.stats.spd}</dd>
                </div>
                <div>
                  <dt>ARQUÉTIPO</dt>
                  <dd>{spot.archetype.split(' (')[0]}</dd>
                </div>
                <div>
                  <dt>SUPREMA</dt>
                  <dd>{spot.energyCost === 0 ? 'Cargas' : `${spot.energyCost} EN`}</dd>
                </div>
              </dl>

              <p className="hsr-story-title" aria-hidden>
                Perfil
              </p>
              <p className="hsr-ticket-verdict">{formatHsrRich(spot.verdict)}</p>

              <div className="hsr-actions hsr-ticket-cta">
                <a className="hsr-btn primary" href={href(GAME, 'personagens', spot.slug)}>
                  Abrir ficha de {spot.name}
                </a>
                <a className="hsr-btn ghost" href={href(GAME, 'times')}>
                  Simulador & VEL
                </a>
              </div>
            </div>
          </div>

          <div className="hsr-stage-art">
            <span key={`ghost-${spot.slug}`} className="hsr-ghost-name" aria-hidden>
              {spot.name}
            </span>
            <img
              key={`wm-${spot.path}`}
              className="hsr-stage-watermark"
              src={pathIconOf(spot.path)}
              alt=""
              width={270}
              height={270}
              aria-hidden
            />
            <img
              key={spot.slug}
              className="hsr-stage-portrait"
              src={artOf(spot.slug)}
              alt=""
              decoding="async"
              fetchPriority="high"
              aria-hidden
            />
            <span key={`wipe-${spot.slug}`} className="hsr-warp-wipe" aria-hidden />
          </div>
        </div>

        <div className="hsr-warp-dock">
          <button type="button" className="hsr-dock-arrow" onClick={() => stepSpot(-1)} aria-label="Passageiro anterior">
            ‹
          </button>
          <div className="hsr-dock-rail" role="group" aria-label="Alternar passageiro em destaque">
            {HSR_SPOTLIGHT_SLUGS.map((slug, i) => {
              const ch = CHARACTER_BY_SLUG[slug]
              if (!ch) return null
              const active = spot.slug === slug
              return (
                <button
                  key={slug}
                  type="button"
                  className={`hsr-dock-slice${active ? ' is-on' : ''}`}
                  style={elStyle(ch.element)}
                  aria-pressed={active}
                  aria-label={`Destacar ${ch.name}`}
                  title={`${ch.name} (${ch.path} · ${ch.element})`}
                  onClick={() => setSpotSlug(slug)}
                >
                  <img
                    src={cardOf(slug)}
                    alt=""
                    width={96}
                    height={68}
                    decoding="async"
                    style={HSR_CARD_POS[slug] ? { objectPosition: HSR_CARD_POS[slug] } : undefined}
                  />
                  <span className="hsr-dock-label">
                    <em>0{i + 1}</em>
                    <b>{ch.name}</b>
                  </span>
                </button>
              )
            })}
          </div>
          <button type="button" className="hsr-dock-arrow" onClick={() => stepSpot(1)} aria-label="Próximo passageiro">
            ›
          </button>
        </div>

        <dl className="hsr-stage-telemetry" aria-label="Dados da seção">
          <div>
            <dt>PASSAGEIROS</dt>
            <dd>{CHARACTERS.length}</dd>
          </div>
          <div>
            <dt>RELÍQUIAS & CONES</dt>
            <dd>{Object.keys(RELICS).length + Object.keys(LIGHT_CONES).length}</dd>
          </div>
          <div>
            <dt>CAMINHOS</dt>
            <dd>{PATH_ORDER.length}</dd>
          </div>
          <div>
            <dt>GUIAS</dt>
            <dd>{GUIDES.length}</dd>
          </div>
        </dl>
      </section>

      <Section
        id="hsr-deck"
        code="I"
        title="Lista de Embarque · Arquétipos do Meta"
        intro="Filtre por estilo de combate para ver os passageiros que comandam cada composição — ou abra o elenco completo."
      >
        <div className="hsr-arch-bar" role="group" aria-label="Filtrar por arquétipo">
          <button type="button" aria-pressed={archFilter === null} onClick={() => setArchFilter(null)}>
            Destaques (8)
          </button>
          {ARCHETYPES.map((a) => (
            <button key={a} type="button" aria-pressed={archFilter === a} onClick={() => setArchFilter(archFilter === a ? null : a)}>
              {a}
            </button>
          ))}
          <a className="hsr-arch-all" href={href(GAME, 'personagens')}>
            Ver todos ({CHARACTERS.length}) →
          </a>
        </div>

        <ul className="hsr-pass-grid">
          {deckChars.map((c) => (
            <li key={c.slug}>
              <BoardingCard c={c} />
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="hsr-databank"
        code="II"
        title="Banco de Dados · Caminhos e Fraquezas"
        intro={`Alterne entre os ${PATH_ORDER.length} Caminhos dos Aeons (incluindo Recordação e Euforia) e os 7 Tipos de Combate para conferir funções e efeitos de Quebra.`}
      >
        <div className="hsr-bank-switch" role="group" aria-label="Modo do Banco de Dados">
          <button type="button" aria-pressed={bankTab === 'paths'} onClick={() => setBankTab('paths')}>
            {PATH_ORDER.length} Caminhos (Aeons)
          </button>
          <button type="button" aria-pressed={bankTab === 'elements'} onClick={() => setBankTab('elements')}>
            7 Tipos de Combate (Quebra)
          </button>
        </div>

        {bankTab === 'paths' ? (
          <div className="hsr-matrix">
            <div className="hsr-matrix-grid" role="tablist" aria-label="Escolher Caminho">
              {PATH_ORDER.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={selectedPath === p}
                  className="hsr-matrix-cell"
                  onClick={() => setSelectedPath(p)}
                >
                  <img src={pathIconOf(p)} alt="" width={26} height={26} className="hsr-path-ico" />
                  <span>
                    <b>{p}</b>
                    <small>{PATHS[p].aeon}</small>
                  </span>
                </button>
              ))}
            </div>
            <div className="hsr-bank-panel" role="tabpanel" key={selectedPath}>
              <img className="hsr-bank-bg-sigil" src={pathIconOf(selectedPath)} alt="" width={160} height={160} aria-hidden />
              <div className="hsr-bank-head">
                <span className="hsr-bank-emblem">
                  <img src={pathIconOf(selectedPath)} alt="" width={36} height={36} className="hsr-path-ico" />
                </span>
                <div>
                  <p className="hsr-bank-tag">AEON {PATHS[selectedPath].aeon.toUpperCase()} · {PATHS[selectedPath].role.toUpperCase()}</p>
                  <h3>A {selectedPath}</h3>
                  <p>{PATHS[selectedPath].desc}</p>
                </div>
              </div>
              <div className="hsr-bank-members">
                {pathMembers.map((m) => (
                  <a key={m.slug} className="hsr-chip-char" href={href(GAME, 'personagens', m.slug)} style={elStyle(m.element)}>
                    <Avatar c={m} size={38} />
                    <span>
                      <b>{m.name}</b>
                      <small>
                        {m.element} · {m.spRole}
                      </small>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="hsr-matrix">
            <div className="hsr-matrix-grid" role="tablist" aria-label="Escolher Tipo de Combate">
              {ELEMENT_ORDER.map((el) => (
                <button
                  key={el}
                  type="button"
                  role="tab"
                  aria-selected={selectedEl === el}
                  className="hsr-matrix-cell"
                  style={elStyle(el)}
                  onClick={() => setSelectedEl(el)}
                >
                  <img src={elIconOf(el)} alt="" width={26} height={26} />
                  <span>
                    <b>{el}</b>
                    <small>{ELEMENTS[el].breakEffect}</small>
                  </span>
                </button>
              ))}
            </div>
            <div className="hsr-bank-panel" style={elStyle(selectedEl)} role="tabpanel" key={selectedEl}>
              <img className="hsr-bank-bg-sigil" src={elIconOf(selectedEl)} alt="" width={160} height={160} aria-hidden />
              <div className="hsr-bank-head">
                <span className="hsr-bank-emblem">
                  <img src={elIconOf(selectedEl)} alt="" width={36} height={36} />
                </span>
                <div>
                  <p className="hsr-bank-tag">QUEBRA DE FRAQUEZA · {ELEMENTS[selectedEl].breakEffect.toUpperCase()}</p>
                  <h3>{selectedEl}</h3>
                  <p>{ELEMENTS[selectedEl].breakText}</p>
                </div>
              </div>
              <div className="hsr-bank-members">
                {elMembers.map((m) => (
                  <a key={m.slug} className="hsr-chip-char" href={href(GAME, 'personagens', m.slug)} style={elStyle(m.element)}>
                    <Avatar c={m} size={38} />
                    <span>
                      <b>{m.name}</b>
                      <small>
                        {m.path} · {m.archetype}
                      </small>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}
      </Section>

      <Section
        id="hsr-endgame-home"
        code="III"
        title="Salão Esquecido · Endgame e Guias"
        intro={`Os ${ENDGAME_MODES.length} modos permanentes do endgame (incluindo Arbitragem de Anomalia) e os ${GUIDES.length} manuais técnicos do Expresso Astral.`}
      >
        <div className="hsr-ops-grid">
          {ENDGAME_MODES.map((m) => (
            <a key={m.code} className={`hsr-ops-card is-${m.tone}`} href={m.to}>
              <span className="hsr-ops-code">{m.code}</span>
              <h3>{m.name}</h3>
              <small>{m.focus}</small>
              <p>{m.desc}</p>
              <b>{m.cta} →</b>
            </a>
          ))}
        </div>
        <GuideGrid />
      </Section>
    </>
  )
}

/** Cartão horizontal de Bilhete Especial do Expresso (visual totalmente distinto das cartas verticais de Genshin). */
function BoardingCard({ c }: { c: HsrCharacter }) {
  return (
    <a className={`hsr-pass-card r${c.rarity}`} href={href(GAME, 'personagens', c.slug)} style={elStyle(c.element)}>
      <span className="hsr-pass-art">
        <img
          src={cardOf(c.slug)}
          alt=""
          loading="lazy"
          decoding="async"
          style={HSR_CARD_POS[c.slug] ? { objectPosition: HSR_CARD_POS[c.slug] } : undefined}
        />
        <span className="hsr-pass-rarity">
          <Stars n={c.rarity} />
        </span>
      </span>
      <span className="hsr-pass-body">
        <span className="hsr-pass-top">
          <b>{c.name}</b>
          <span className="hsr-pass-vel">VEL {c.stats.spd}</span>
        </span>
        <i>{c.epithet}</i>
        <span className="hsr-pass-tags">
          <ElementPill element={c.element} />
          <PathPill path={c.path} />
        </span>
        <span className="hsr-pass-foot">
          <span className={`hsr-sp-chip ${spToneClass(c.spRole)}`}>{c.spRole}</span>
          <small>{c.archetype.split(' (')[0]}</small>
        </span>
      </span>
      <span className="hsr-holo-sweep" aria-hidden />
    </a>
  )
}

/* ------------------------------------------------------------------ lista de personagens */

type Filter = {
  el: HsrElement | null
  path: HsrPath | null
  archetype: HsrArchetype | null
  rarity: 4 | 5 | null
  q: string
}
const EMPTY_FILTER: Filter = { el: null, path: null, archetype: null, rarity: null, q: '' }
const FILTER_KEY = 'hsr:filters'

function loadFilter(): Filter {
  try {
    const raw = sessionStorage.getItem(FILTER_KEY)
    if (raw) return { ...EMPTY_FILTER, ...JSON.parse(raw) }
  } catch {
    /* sem armazenamento */
  }
  return EMPTY_FILTER
}

function CharacterList() {
  const [f, setF] = useState<Filter>(loadFilter)
  useEffect(() => {
    try {
      sessionStorage.setItem(FILTER_KEY, JSON.stringify(f))
    } catch {
      /* sem armazenamento */
    }
  }, [f])

  const list = useMemo(() => {
    const q = normSearch(f.q)
    return ORDERED_CHARACTERS.filter(
      (c) =>
        (!f.el || c.element === f.el) &&
        (!f.path || c.path === f.path) &&
        (!f.archetype || c.archetype === f.archetype) &&
        (!f.rarity || c.rarity === f.rarity) &&
        (!q || normSearch(`${c.name} ${c.epithet} ${c.element} ${c.path} ${c.archetype} ${c.faction} ${c.spRole}`).includes(q)),
    )
  }, [f])

  const hasFilter = Boolean(f.el || f.path || f.archetype || f.rarity || f.q.trim())
  const activeCount = [f.el, f.path, f.archetype, f.rarity].filter((v) => v !== null).length
  const [drawer, setDrawer] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLParagraphElement>(null)
  useSlashFocus(searchRef)
  useResultsReturn(gridRef, barRef, JSON.stringify(f))

  return (
    <>
      <header className="hsr-pagehead">
        <p className="hsr-kicker">
          <span className="hsr-dot" aria-hidden />
          BANCO DE DADOS · PASSAGEIROS REGISTRADOS
        </p>
        <h1>Personagens de Honkai: Star Rail</h1>
        <p className="hsr-lead">
          Bilhetes técnicos com Velocidade (VEL), Relíquias e Ornamentos, economia de Pontos de Perícia (SP), Cones de Luz e Matriz de Eidolons E1–E6.
        </p>
      </header>

      <div className="hsr-filters" role="group" aria-label="Filtrar personagens" ref={barRef} data-open={drawer ? 'on' : 'off'}>
        <div className="hsr-filter-row hsr-filters-head">
          <span className="hsr-filter-label">Busca</span>
          <div className="hsr-search-wrap">
            <input
              ref={searchRef}
              className="hsr-input"
              type="search"
              placeholder="Nome, caminho, tipo, arquétipo ou facção…"
              value={f.q}
              onChange={(e) => setF({ ...f, q: e.target.value })}
              onKeyDown={(e) => {
                if (e.key === 'Escape' && f.q) setF({ ...f, q: '' })
              }}
              aria-label="Buscar personagem de Honkai: Star Rail"
              enterKeyHint="search"
            />
            <kbd className="hsr-kbd" aria-hidden>
              /
            </kbd>
          </div>
          <button
            type="button"
            className="hsr-filters-toggle"
            aria-expanded={drawer}
            aria-controls="hsr-filters-body"
            onClick={() => setDrawer((v) => !v)}
          >
            <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden>
              <path d="M3 5h14M6 10h8M8.5 15h3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Filtros
            {activeCount > 0 && <b className="hsr-filters-badge">{activeCount}</b>}
          </button>
        </div>

        <div className="hsr-filters-body" id="hsr-filters-body">
          <div className="hsr-filters-inner">

        <div className="hsr-filter-row" role="group" aria-label="Tipo de Combate">
          <span className="hsr-filter-label">Tipo</span>
          <div className="hsr-pills">
            <button type="button" aria-pressed={f.el === null} onClick={() => setF({ ...f, el: null })}>
              Todos
            </button>
            {ELEMENT_ORDER.map((el) => (
              <button
                key={el}
                type="button"
                style={elStyle(el)}
                aria-pressed={f.el === el}
                onClick={() => setF({ ...f, el: f.el === el ? null : el })}
              >
                <img src={elIconOf(el)} alt="" width={16} height={16} />
                {el}
              </button>
            ))}
          </div>
        </div>

        <div className="hsr-filter-row" role="group" aria-label="Caminho">
          <span className="hsr-filter-label">Caminho</span>
          <div className="hsr-pills">
            <button type="button" aria-pressed={f.path === null} onClick={() => setF({ ...f, path: null })}>
              Todos
            </button>
            {PATH_ORDER.map((p) => (
              <button key={p} type="button" aria-pressed={f.path === p} onClick={() => setF({ ...f, path: f.path === p ? null : p })}>
                <img src={pathIconOf(p)} alt="" width={15} height={15} className="hsr-path-ico" />
                {p}
              </button>
            ))}
          </div>
        </div>

        <FilterPills
          label="Arquétipo"
          value={f.archetype}
          options={ARCHETYPES.map((a) => [a, a])}
          onChange={(archetype) => setF({ ...f, archetype })}
        />
        <FilterPills
          label="Raridade"
          value={f.rarity}
          options={[
            [5, '5 estrelas'],
            [4, '4 estrelas'],
          ]}
          onChange={(rarity) => setF({ ...f, rarity })}
        />
            <button type="button" className="hsr-filters-done" onClick={() => setDrawer(false)}>
              Ver {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
            </button>
          </div>
        </div>
      </div>

      <p className="hsr-count" aria-live="polite" ref={gridRef}>
        {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
        {hasFilter && (
          <button type="button" className="hsr-clear" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        )}
      </p>

      {list.length ? (
        <ul className="hsr-pass-grid">
          {list.map((c) => (
            <li key={c.slug}>
              <BoardingCard c={c} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="hsr-empty">
          Nenhum personagem corresponde a esses filtros.{' '}
          <button type="button" className="hsr-clear" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        </p>
      )}

      <Section id="hsr-ext" code="EXT" title="Ferramentas da Comunidade">
        <ul className="hsr-ext-links">
          {ROSTER_LINKS.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noreferrer">
                <div>
                  <b>{l.site}</b>
                  <span>{l.what}</span>
                </div>
                <span aria-hidden>↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </>
  )
}

function FilterPills<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T | null
  options: [T, string][]
  onChange: (v: T | null) => void
}) {
  const id = `hsr-f-${label.toLowerCase().replace(/[^a-z0-9]/g, '')}`
  return (
    <div className="hsr-filter-row" role="group" aria-labelledby={id}>
      <span id={id} className="hsr-filter-label">
        {label}
      </span>
      <div className="hsr-pills">
        <button type="button" aria-pressed={value === null} onClick={() => onChange(null)}>
          Todos
        </button>
        {options.map(([v, text]) => (
          <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => onChange(value === v ? null : v)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ ficha do personagem: Dossiê do Expresso */

const PROFILE_TABS = [
  ['hsr-sec-stats', 'I', 'Atributos & VEL'],
  ['hsr-sec-play', 'II', 'Rotação'],
  ['hsr-sec-skills', 'III', 'Habilidades'],
  ['hsr-sec-build', 'IV', 'Relíquias & Cones'],
  ['hsr-sec-team', 'V', 'Equipe'],
  ['hsr-sec-eidolons', 'VI', 'Eidolons'],
  ['hsr-sec-about', 'VII', 'Registro'],
] as const
const PROFILE_SECTION_IDS = PROFILE_TABS.map(([id]) => id)

function CharacterPage({ c }: { c: HsrCharacter }) {
  const idx = ORDERED_CHARACTERS.indexOf(c)
  const prev = ORDERED_CHARACTERS[(idx - 1 + ORDERED_CHARACTERS.length) % ORDERED_CHARACTERS.length]
  const next = ORDERED_CHARACTERS[(idx + 1) % ORDERED_CHARACTERS.length]
  const termRef = useRef<HTMLElement>(null)
  usePointerTilt(termRef)
  const marksRef = useRef<HTMLElement>(null)
  const activeSec = useScrollSpy(PROFILE_SECTION_IDS, marksRef)
  useActiveStrip(marksRef, activeSec)
  useArrowNav(href(GAME, 'personagens', prev.slug), href(GAME, 'personagens', next.slug))
  const baseAv = calcSpeedMetrics(c.stats.spd)
  const sigConePick = c.conePicks.find((p) => p.best) ?? c.conePicks[0]
  const sigConeInfo = sigConePick ? (LIGHT_CONES[sigConePick.name as keyof typeof LIGHT_CONES] as HsrLightConeInfo | undefined) : undefined

  return (
    <article className="hsr-char" style={elStyle(c.element)}>
      <header className="hsr-terminal hsr-bleed" ref={termRef}>
        <CosmicHudBg />
        <div className="hsr-terminal-in">
          <nav className="hsr-crumbs" aria-label="Caminho">
            <a href={href(GAME, 'personagens')}>Elenco</a>
            <span aria-hidden>✦</span>
            <span aria-current="page">{c.name}</span>
          </nav>

          <div className="hsr-terminal-copy">
            <p className="hsr-kicker">
              <span className="hsr-dot" aria-hidden />
              {c.faction} · {c.archetype}
            </p>
            <h1>{c.name}</h1>
            <p className="hsr-dossier-ep">{c.epithet}</p>
            <div className="hsr-dossier-tags">
              <Stars n={c.rarity} />
              <ElementPill element={c.element} />
              <PathPill path={c.path} />
              <span className={`hsr-sp-chip ${spToneClass(c.spRole)}`}>{c.spRole}</span>
            </div>
            <p className="hsr-story-title" aria-hidden>
              Perfil
            </p>
            <p className="hsr-verdict">{formatHsrRich(c.verdict)}</p>

            <dl className="hsr-stat-grid">
              <div>
                <dt>PV (Nv. 80)</dt>
                <dd>{c.stats.hp.toLocaleString('pt-BR')}</dd>
              </div>
              <div>
                <dt>ATQ Base</dt>
                <dd>{c.stats.atk.toLocaleString('pt-BR')}</dd>
              </div>
              <div>
                <dt>DEF Base</dt>
                <dd>{c.stats.def.toLocaleString('pt-BR')}</dd>
              </div>
              <div>
                <dt>VEL Base</dt>
                <dd>{c.stats.spd}</dd>
              </div>
              <div>
                <dt>Suprema</dt>
                <dd>{c.energyCost === 0 ? 'Cargas Especiais' : `${c.energyCost} Energia`}</dd>
              </div>
            </dl>
          </div>

          <div className="hsr-terminal-art" aria-hidden>
            <span className="hsr-ghost-name">{c.name}</span>
            <img className="hsr-dossier-watermark" src={pathIconOf(c.path)} alt="" width={250} height={250} />
            <img className="hsr-dossier-portrait" src={artOf(c.slug)} alt="" decoding="async" fetchPriority="high" />
          </div>
        </div>
      </header>

      <nav className="hsr-bookmarks" aria-label="Navegação rápida da ficha" ref={marksRef}>
        <span className="hsr-bookmarks-ind" aria-hidden />
        {PROFILE_TABS.map(([id, code, label]) => (
          <a
            key={id}
            href={href(GAME, 'personagens', c.slug)}
            data-target={id}
            aria-current={activeSec === id ? 'location' : undefined}
            onClick={(e) => jumpToSection(e, id, marksRef.current)}
          >
            <i>{code}</i>
            <span>{label}</span>
          </a>
        ))}
      </nav>

      <Section id="hsr-sec-stats" code="I" title="Atributos de Relíquias e Telemetria de Velocidade" intro={`Meta de Velocidade recomendada: ${c.spdTarget}.`}>
        <div className="hsr-av-strip">
          <div className="hsr-av-base">
            <small>VEL BASE · AV INICIAL</small>
            <b>
              {c.stats.spd} VEL <span>({baseAv.av.toFixed(1)} AV)</span>
            </b>
          </div>
          <ol className="hsr-av-track" aria-label="Marcos de Velocidade">
            {SPEED_BREAKPOINTS.map((b) => (
              <li key={b.spd}>
                <b>{b.spd}</b>
                <small>{b.av} AV</small>
              </li>
            ))}
          </ol>
          <a className="hsr-av-link" href={href(GAME, 'times')}>
            Abrir calculadora de VEL →
          </a>
        </div>

        <div className="hsr-mainstats">
          <div>
            <span>Corpo</span>
            <b>{c.mainStats.body}</b>
          </div>
          <div>
            <span>Pés</span>
            <b>{c.mainStats.feet}</b>
          </div>
          <div>
            <span>Esfera Planar</span>
            <b>{c.mainStats.sphere}</b>
          </div>
          <div>
            <span>Corda de Conexão</span>
            <b>{c.mainStats.rope}</b>
          </div>
          <div className="is-wide">
            <span>Prioridade de Substats</span>
            <b>{c.mainStats.substats}</b>
          </div>
        </div>
      </Section>

      <Section id="hsr-sec-play" code="II" title="Rotação e Tática de Turnos" intro={formatHsrRich(c.howTo)}>
        <ol className="hsr-steps">
          {c.rotation.map(([what, why], i) => (
            <li key={what}>
              <span className="hsr-step-n" aria-hidden>
                0{i + 1}
              </span>
              <div>
                <b>{what}</b>
                <p>{formatHsrRich(why)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="hsr-sec-skills" code="III" title="Habilidades, Talento e Técnica">
        <ul className="hsr-skills">
          {c.skills.map((s) => (
            <li key={s.name}>
              <span className="hsr-skill-kind">{SKILL_KINDS[s.kind]}</span>
              <h3>{s.name}</h3>
              <p>{formatHsrRich(s.text)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="hsr-sec-build"
        code="IV"
        title="Cones de Luz, Relíquias e Ornamentos Planares"
        intro={
          <>
            Consulte todos os efeitos e outros usuários no <a href={href(GAME, 'equipamentos')}>Catálogo de Relíquias e Cones →</a>
          </>
        }
      >
        {sigConePick && sigConeInfo && (
          <div className="hsr-cone-holo">
            <div className={`hsr-cone-card r${sigConeInfo.rarity}`}>
              <img src={coneIconOf(sigConeInfo.icon)} alt="" width={118} height={150} loading="lazy" decoding="async" />
              <span className="hsr-cone-glare" aria-hidden />
            </div>
            <div className="hsr-cone-holo-copy">
              <span className="hsr-cone-badge">MELHOR CONE DE LUZ · {sigConeInfo.rarity}★ · {c.path.toUpperCase()}</span>
              <h3>{sigConePick.name}</h3>
              <p className="hsr-cone-spec">
                {sigConeInfo.source} — {sigConeInfo.passive}
              </p>
              <p className="hsr-cone-why">{formatHsrRich(sigConePick.why)}</p>
            </div>
          </div>
        )}

        <div className="hsr-build-grid">
          <div className="hsr-gear-col">
            <h3>
              Cones de Luz <span>{c.path}</span>
            </h3>
            <ul>
              {c.conePicks.map((p: HsrGearPick) => {
                const info = LIGHT_CONES[p.name as keyof typeof LIGHT_CONES] as HsrLightConeInfo | undefined
                return (
                  <li key={p.name} className={p.best ? 'is-best' : undefined}>
                    <div className="hsr-gear-top">
                      {info && (
                        <span className={`hsr-cone-thumb r${info.rarity}`} aria-hidden>
                          <img src={coneIconOf(info.icon)} alt="" width={54} height={68} loading="lazy" decoding="async" />
                        </span>
                      )}
                      <div className="hsr-gear-meta">
                        <div className="hsr-gear-head">
                          <b>{p.name}</b>
                          {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                          {info && <small>{info.rarity}★</small>}
                        </div>
                        {info && (
                          <p className="hsr-gear-spec">
                            {info.source} — {info.passive}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="hsr-gear-why">{formatHsrRich(p.why)}</p>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="hsr-gear-col">
            <h3>
              Relíquias de Caverna <span>4 peças</span>
            </h3>
            <ul>
              {c.cavernPicks.map((p: HsrGearPick) => {
                const info = RELICS[p.name as keyof typeof RELICS] as HsrRelicInfo | undefined
                return (
                  <li key={p.name} className={p.best ? 'is-best' : undefined}>
                    <div className="hsr-gear-top">
                      {info && (
                        <span className="hsr-relic-thumb" aria-hidden>
                          <img src={relicIconOf(info.icon)} alt="" width={46} height={46} loading="lazy" decoding="async" />
                        </span>
                      )}
                      <div className="hsr-gear-meta">
                        <div className="hsr-gear-head">
                          <b>{p.name}</b>
                          {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                        </div>
                        {info && (
                          <p className="hsr-gear-spec">
                            <b>2p:</b> {info.twoPiece}{' '}
                            {info.fourPiece ? (
                              <>
                                <b>4p:</b> {info.fourPiece}
                              </>
                            ) : null}
                          </p>
                        )}
                      </div>
                    </div>
                    <p className="hsr-gear-why">{formatHsrRich(p.why)}</p>
                  </li>
                )
              })}
            </ul>

            <h3 style={{ marginTop: 18 }}>
              Ornamentos Planares <span>2 peças</span>
            </h3>
            <ul>
              {c.planarPicks.map((p: HsrGearPick) => {
                const info = RELICS[p.name as keyof typeof RELICS] as HsrRelicInfo | undefined
                return (
                  <li key={p.name} className={p.best ? 'is-best' : undefined}>
                    <div className="hsr-gear-top">
                      {info && (
                        <span className="hsr-relic-thumb is-planar" aria-hidden>
                          <img src={relicIconOf(info.icon)} alt="" width={46} height={46} loading="lazy" decoding="async" />
                        </span>
                      )}
                      <div className="hsr-gear-meta">
                        <div className="hsr-gear-head">
                          <b>{p.name}</b>
                          {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                        </div>
                        {info && <p className="hsr-gear-spec">{info.twoPiece}</p>}
                      </div>
                    </div>
                    <p className="hsr-gear-why">{formatHsrRich(p.why)}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="hsr-sec-team" code="V" title="Sinergias e Papel no Quarteto">
        <div className="hsr-pros">
          <div className="is-good">
            <h3>Pontos fortes</h3>
            <ul>
              {c.strengths.map((s) => (
                <li key={s}>{formatHsrRich(s)}</li>
              ))}
            </ul>
          </div>
          <div className="is-bad">
            <h3>Pontos de atenção</h3>
            <ul>
              {c.weaknesses.map((s) => (
                <li key={s}>{formatHsrRich(s)}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="hsr-h3">Melhores parceiros</h3>
        <PairList pairs={c.partners} />

        {c.avoid?.length ? (
          <>
            <h3 className="hsr-h3 is-warn">Combinações com atrito</h3>
            <PairList pairs={c.avoid} bad />
          </>
        ) : null}
      </Section>

      <Section id="hsr-sec-eidolons" code="VI" title="Matriz de Eidolons (E1 – E6)" intro="Selecione um hexágono para inspecionar o desbloqueio correspondente.">
        <EidolonMatrix c={c} />
      </Section>

      <Section id="hsr-sec-about" code="VII" title="Registro no Banco de Dados">
        <p className="hsr-about">{formatHsrRich(c.about)}</p>
      </Section>

      <nav className="hsr-pager" aria-label="Outros personagens">
        <a href={href(GAME, 'personagens', prev.slug)}>
          <Avatar c={prev} size={44} />
          <span>
            <small>
              Anterior <kbd className="hsr-kbd" aria-hidden>←</kbd>
            </small>
            <b>{prev.name}</b>
          </span>
        </a>
        <a href={href(GAME, 'personagens', next.slug)}>
          <span>
            <small>
              Próximo <kbd className="hsr-kbd" aria-hidden>→</kbd>
            </small>
            <b>{next.name}</b>
          </span>
          <Avatar c={next} size={44} />
        </a>
      </nav>
    </article>
  )
}

/** Matriz hexagonal interativa de Eidolons (E1–E6) — estética sci-fi exclusiva do Star Rail. */
function EidolonMatrix({ c }: { c: HsrCharacter }) {
  const [active, setActive] = useState(0)
  const [name, text] = c.eidolons[active] ?? ['', '']
  return (
    <div className="hsr-ematrix">
      <div className="hsr-hex-row" role="group" aria-label="Selecionar Eidolon">
        {c.eidolons.map(([eName], i) => (
          <button
            key={eName}
            type="button"
            className={`hsr-hex-node${i <= active ? ' is-lit' : ''}`}
            aria-pressed={i === active}
            aria-label={`E${i + 1}: ${eName}`}
            onClick={() => setActive(i)}
          >
            <span>E{i + 1}</span>
            <small>{eName.replace(/^E\d+\s*·\s*/i, '').split(' ').slice(0, 2).join(' ')}</small>
          </button>
        ))}
      </div>
      <div className="hsr-ematrix-detail" key={active} aria-live="polite">
        <span className="hsr-step-n">E{active + 1}</span>
        <div>
          <b>{name}</b>
          <p>{formatHsrRich(text)}</p>
        </div>
      </div>
      <details className="hsr-e-all">
        <summary>Ver todos os seis Eidolons em lista</summary>
        <ol className="hsr-eidolons">
          {c.eidolons.map(([n, t], i) => (
            <li key={n}>
              <span className="hsr-step-n" aria-hidden>
                E{i + 1}
              </span>
              <div>
                <b>{n}</b>
                <p>{formatHsrRich(t)}</p>
              </div>
            </li>
          ))}
        </ol>
      </details>
    </div>
  )
}

function PairList({ pairs, bad }: { pairs: { slug: string; why: string }[]; bad?: boolean }) {
  return (
    <ul className={`hsr-pairs${bad ? ' is-bad' : ''}`}>
      {pairs.map((p) => {
        const o = CHARACTER_BY_SLUG[p.slug]
        if (!o) return null
        return (
          <li key={p.slug}>
            <a href={href(GAME, 'personagens', o.slug)}>
              <Avatar c={o} size={46} />
              <span>
                <b>
                  {o.name} <small>({o.path})</small>
                </b>
                <span>{formatHsrRich(p.why)}</span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/* ------------------------------------------------------------------ catálogo de Relíquias e Cones de Luz */

const USERS_BY_RELIC = (() => {
  const m = new Map<string, HsrCharacter[]>()
  for (const ch of ORDERED_CHARACTERS) {
    const names = new Set([...ch.cavernPicks.map((p) => p.name), ...ch.planarPicks.map((p) => p.name)])
    for (const n of names) {
      const arr = m.get(n) ?? []
      arr.push(ch)
      m.set(n, arr)
    }
  }
  return m
})()

const USERS_BY_CONE = (() => {
  const m = new Map<string, HsrCharacter[]>()
  for (const ch of ORDERED_CHARACTERS) {
    for (const p of ch.conePicks) {
      const arr = m.get(p.name) ?? []
      arr.push(ch)
      m.set(p.name, arr)
    }
  }
  return m
})()

function EquipmentCatalog() {
  const [cat, setCat] = useState<'all' | 'cavern' | 'planar' | 'cones'>('all')
  const [pathFilter, setPathFilter] = useState<HsrPath | null>(null)
  const [coneRarity, setConeRarity] = useState<4 | 5 | null>(null)
  const [q, setQ] = useState(() => takePrefillSearch('#/star-rail/equipamentos') ?? '')
  const term = normSearch(q)

  const cavernRows = useMemo(() => {
    if (cat === 'planar' || cat === 'cones' || pathFilter || coneRarity === 4) return []
    return (Object.entries(RELICS) as [string, HsrRelicInfo][]).filter(([name, info]) => {
      if (info.kind !== 'cavern') return false
      if (!term) return true
      const users = USERS_BY_RELIC.get(name) ?? []
      return (
        normSearch(`${name} ${info.twoPiece} ${info.fourPiece ?? ''}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [cat, pathFilter, coneRarity, term])

  const planarRows = useMemo(() => {
    if (cat === 'cavern' || cat === 'cones' || pathFilter || coneRarity === 4) return []
    return (Object.entries(RELICS) as [string, HsrRelicInfo][]).filter(([name, info]) => {
      if (info.kind !== 'planar') return false
      if (!term) return true
      const users = USERS_BY_RELIC.get(name) ?? []
      return normSearch(`${name} ${info.twoPiece}`).includes(term) || users.some((u) => normSearch(u.name).includes(term))
    })
  }, [cat, pathFilter, coneRarity, term])

  const coneRows = useMemo(() => {
    if (cat === 'cavern' || cat === 'planar') return []
    return Object.entries(LIGHT_CONES).filter(([name, info]) => {
      if (pathFilter && info.path !== pathFilter) return false
      if (coneRarity && info.rarity !== coneRarity) return false
      if (!term) return true
      const users = USERS_BY_CONE.get(name) ?? []
      return (
        normSearch(`${name} ${info.path} ${info.source} ${info.passive}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [cat, pathFilter, coneRarity, term])

  const total = cavernRows.length + planarRows.length + coneRows.length

  return (
    <>
      <header className="hsr-pagehead">
        <p className="hsr-kicker">
          <span className="hsr-dot" aria-hidden />
          ARSENAL · BANCO DE DADOS
        </p>
        <h1>Relíquias, Ornamentos e Cones de Luz</h1>
        <p className="hsr-lead">
          Os {Object.values(RELICS).filter((r) => r.kind === 'cavern').length} conjuntos de Caverna,{' '}
          {Object.values(RELICS).filter((r) => r.kind === 'planar').length} Ornamentos Planares e {Object.keys(LIGHT_CONES).length} Cones de Luz recomendados nas fichas (incluindo Recordação e Euforia).
        </p>
      </header>

      <div className="hsr-filters" role="group" aria-label="Filtrar equipamentos">
        <div className="hsr-filter-row">
          <span className="hsr-filter-label">Busca</span>
          <input
            className="hsr-input"
            type="search"
            placeholder="Nome do set, cone de luz, passiva, caminho ou personagem…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Buscar relíquias e cones de luz"
          />
        </div>
        <div className="hsr-filter-row">
          <span className="hsr-filter-label">Categoria</span>
          <div className="hsr-pills">
            {(
              [
                ['all', `Todos (${Object.keys(RELICS).length + Object.keys(LIGHT_CONES).length})`],
                ['cavern', `Relíquias 4p (${Object.values(RELICS).filter((r) => r.kind === 'cavern').length})`],
                ['planar', `Ornamentos 2p (${Object.values(RELICS).filter((r) => r.kind === 'planar').length})`],
                ['cones', `Cones de Luz (${Object.keys(LIGHT_CONES).length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={cat === id}
                onClick={() => {
                  setCat(id)
                  if (id === 'cavern' || id === 'planar') {
                    setPathFilter(null)
                    setConeRarity(null)
                  }
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {(cat === 'all' || cat === 'cones') && (
          <>
            <div className="hsr-filter-row" role="group" aria-label="Caminho (Cones)">
              <span className="hsr-filter-label">Caminho (Cones)</span>
              <div className="hsr-pills">
                <button type="button" aria-pressed={pathFilter === null} onClick={() => setPathFilter(null)}>
                  Todos
                </button>
                {PATH_ORDER.map((p) => (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={pathFilter === p}
                    onClick={() => setPathFilter(pathFilter === p ? null : p)}
                  >
                    <img src={pathIconOf(p)} alt="" width={15} height={15} className="hsr-path-ico" />
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <FilterPills
              label="Raridade (Cones)"
              value={coneRarity}
              options={[
                [5, '5★ Limitados e Loja da Herta'],
                [4, '4★ e Salão Esquecido'],
              ]}
              onChange={setConeRarity}
            />
          </>
        )}
      </div>

      <p className="hsr-count" aria-live="polite">
        {total} {total === 1 ? 'item' : 'itens'}
        {(cat !== 'all' || pathFilter || coneRarity || q.trim()) && (
          <button
            type="button"
            className="hsr-clear"
            onClick={() => {
              setCat('all')
              setPathFilter(null)
              setConeRarity(null)
              setQ('')
            }}
          >
            Limpar filtros
          </button>
        )}
      </p>

      {cavernRows.length > 0 && (
        <Section id="hsr-cat-cav" code="4P" title={`Relíquias de Caverna (${cavernRows.length})`}>
          <ul className="hsr-eq-grid">
            {cavernRows.map(([name, info]) => {
              const users = USERS_BY_RELIC.get(name) ?? []
              return (
                <li key={name} className="hsr-eq-card">
                  <div className="hsr-eq-top">
                    <span className="hsr-relic-thumb" aria-hidden>
                      <img src={relicIconOf(info.icon)} alt="" width={50} height={50} loading="lazy" decoding="async" />
                    </span>
                    <div className="hsr-eq-head">
                      <b>{name}</b>
                      <span className="hsr-tag-pill">Caverna 4p</span>
                    </div>
                  </div>
                  <p className="hsr-eq-line">
                    <b>2p:</b> {info.twoPiece}
                  </p>
                  {info.fourPiece && (
                    <p className="hsr-eq-line">
                      <b>4p:</b> {info.fourPiece}
                    </p>
                  )}
                  {users.length > 0 && (
                    <div className="hsr-eq-who">
                      <span>Usado por:</span>
                      {users.map((u) => (
                        <a key={u.slug} className="hsr-eq-user" href={href(GAME, 'personagens', u.slug)}>
                          <img src={avatarOf(u.slug)} alt="" width={18} height={18} loading="lazy" decoding="async" />
                          {u.name}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      {planarRows.length > 0 && (
        <Section id="hsr-cat-pla" code="2P" title={`Ornamentos Planares (${planarRows.length})`}>
          <ul className="hsr-eq-grid">
            {planarRows.map(([name, info]) => {
              const users = USERS_BY_RELIC.get(name) ?? []
              return (
                <li key={name} className="hsr-eq-card is-planar">
                  <div className="hsr-eq-top">
                    <span className="hsr-relic-thumb is-planar" aria-hidden>
                      <img src={relicIconOf(info.icon)} alt="" width={50} height={50} loading="lazy" decoding="async" />
                    </span>
                    <div className="hsr-eq-head">
                      <b>{name}</b>
                      <span className="hsr-tag-pill">Planar 2p</span>
                    </div>
                  </div>
                  <p className="hsr-eq-line">{info.twoPiece}</p>
                  {users.length > 0 && (
                    <div className="hsr-eq-who">
                      <span>Usado por:</span>
                      {users.map((u) => (
                        <a key={u.slug} className="hsr-eq-user" href={href(GAME, 'personagens', u.slug)}>
                          <img src={avatarOf(u.slug)} alt="" width={18} height={18} loading="lazy" decoding="async" />
                          {u.name}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      {coneRows.length > 0 && (
        <Section id="hsr-cat-cones" code="CONES" title={`Cones de Luz (${coneRows.length})`}>
          <ul className="hsr-eq-grid">
            {coneRows.map(([name, info]) => {
              const users = USERS_BY_CONE.get(name) ?? []
              return (
                <li key={name} className={`hsr-eq-card r${info.rarity}`}>
                  <div className="hsr-eq-top">
                    <span className={`hsr-cone-thumb r${info.rarity}`} aria-hidden>
                      <img src={coneIconOf(info.icon)} alt="" width={58} height={74} loading="lazy" decoding="async" />
                    </span>
                    <div className="hsr-eq-head">
                      <b>{name}</b>
                      <PathPill path={info.path} />
                      <p className="hsr-eq-source">
                        {info.rarity}★ · {info.source}
                      </p>
                    </div>
                  </div>
                  <p className="hsr-eq-line">{info.passive}</p>
                  {users.length > 0 && (
                    <div className="hsr-eq-who">
                      <span>Recomendado para:</span>
                      {users.map((u) => (
                        <a key={u.slug} className="hsr-eq-user" href={href(GAME, 'personagens', u.slug)}>
                          <img src={avatarOf(u.slug)} alt="" width={18} height={18} loading="lazy" decoding="async" />
                          {u.name}
                        </a>
                      ))}
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </Section>
      )}

      {total === 0 && <p className="hsr-empty">Nenhuma relíquia ou cone de luz encontrado para esse filtro.</p>}
    </>
  )
}

/* ------------------------------------------------------------------ planejador de times + simuladores de VEL/AV */

const HSR_PRESETS: { label: string; slots: (string | null)[] }[] = [
  { label: 'Castorice + Hyacine (Recordação)', slots: ['castorice', 'hyacine', 'tribbie', 'cyrene'] },
  { label: 'Phainon Território (-1 VEL)', slots: ['phainon', 'sunday', 'tingyun', 'gallagher'] },
  { label: 'A Herta + Anaxa (Erudição)', slots: ['the-herta', 'anaxa', 'tribbie', 'lingsha'] },
  { label: 'Vaga-lume + Fugue (Exo-Tenacidade)', slots: ['firefly', 'fugue', 'ruan-mei', 'lingsha'] },
  { label: 'Feixiao FuA (Robin)', slots: ['feixiao', 'march-7th-hunt', 'robin', 'aventurine'] },
  { label: 'Acheron + Jiaoqiu', slots: ['acheron', 'jiaoqiu', 'pela', 'aventurine'] },
  { label: 'Yao Guang Euforia (Instante Aha)', slots: ['feixiao', 'yao-guang', 'robin', 'hyacine'] },
  { label: 'Kafka + Cisne Negro DoT', slots: ['kafka', 'black-swan', 'ruan-mei', 'aventurine'] },
]

const HSR_PLANNER_KEY = 'hsr:team-planner'

function saveAndOpenHsrTeam(teamSlots: string[]) {
  try {
    const padded = [teamSlots[0] ?? null, teamSlots[1] ?? null, teamSlots[2] ?? null, teamSlots[3] ?? null]
    sessionStorage.setItem(HSR_PLANNER_KEY, JSON.stringify(padded))
  } catch {
    /* sem armazenamento */
  }
  window.location.hash = href(GAME, 'times')
}

function loadHsrPlanner(): (string | null)[] {
  try {
    const raw = sessionStorage.getItem(HSR_PLANNER_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length === 4) {
        return parsed.map((s) => (typeof s === 'string' && CHARACTER_BY_SLUG[s] ? s : null))
      }
    }
  } catch {
    /* fallback */
  }
  return [...HSR_PRESETS[0].slots]
}

function HsrPickerModal({
  slotIdx,
  currentSlug,
  chosenSet,
  onPick,
  onClose,
}: {
  slotIdx: number
  currentSlug: string | null
  chosenSet: Set<string>
  onPick: (slug: string) => void
  onClose: () => void
}) {
  const [q, setQ] = useState('')
  const [el, setEl] = useState<HsrElement | null>(null)
  const [path, setPath] = useState<HsrPath | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const filtered = useMemo(() => {
    const term = normSearch(q)
    return ORDERED_CHARACTERS.filter(
      (c) =>
        (!el || c.element === el) &&
        (!path || c.path === path) &&
        (!term || normSearch(`${c.name} ${c.element} ${c.path} ${c.archetype} ${c.spRole}`).includes(term)),
    )
  }, [q, el, path])

  return (
    <div className="hsr-modal-backdrop" role="dialog" aria-modal="true" aria-label={`Selecionar passageiro para Posição 0${slotIdx + 1}`} onClick={onClose}>
      <div className="hsr-modal" onClick={(e) => e.stopPropagation()}>
        <div className="hsr-modal-head">
          <div>
            <small>MANIFESTO DO EXPRESSO · POSIÇÃO 0{slotIdx + 1}</small>
            <h3>Selecionar Passageiro ({filtered.length})</h3>
          </div>
          <button type="button" className="hsr-tp-rm" onClick={onClose} aria-label="Fechar seletor">
            ✕
          </button>
        </div>

        <div className="hsr-modal-filters">
          <input
            className="hsr-input"
            type="search"
            placeholder="Buscar por nome, caminho, elemento, arquétipo ou +SP/-SP…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoFocus
          />
          <div className="hsr-pills">
            <button type="button" aria-pressed={path === null} onClick={() => setPath(null)}>
              Todos os Caminhos
            </button>
            {PATH_ORDER.map((p) => (
              <button key={p} type="button" aria-pressed={path === p} onClick={() => setPath(path === p ? null : p)}>
                <img src={pathIconOf(p)} alt="" width={14} height={14} className="hsr-path-ico" />
                {p}
              </button>
            ))}
          </div>
          <div className="hsr-pills">
            <button type="button" aria-pressed={el === null} onClick={() => setEl(null)}>
              Todos os Tipos
            </button>
            {ELEMENT_ORDER.map((e) => (
              <button key={e} type="button" aria-pressed={el === e} onClick={() => setEl(el === e ? null : e)}>
                <img src={elIconOf(e)} alt="" width={14} height={14} />
                {e}
              </button>
            ))}
          </div>
        </div>

        <ul className="hsr-picker-grid">
          {filtered.map((c) => {
            const isCurrent = c.slug === currentSlug
            const inTeam = chosenSet.has(c.slug) && !isCurrent
            return (
              <li key={c.slug}>
                <button
                  type="button"
                  className={`hsr-picker-card${isCurrent ? ' is-current' : ''}${inTeam ? ' is-swap' : ''}`}
                  style={elStyle(c.element)}
                  onClick={() => {
                    onPick(c.slug)
                    onClose()
                  }}
                >
                  <Avatar c={c} size={46} />
                  <span className="hsr-picker-meta">
                    <b>{c.name}</b>
                    <small>
                      {c.element} · {c.path} · VEL {c.stats.spd}
                    </small>
                    <span className="hsr-picker-badges">
                      <span className={`hsr-sp-chip ${spToneClass(c.spRole)}`}>{c.spRole}</span>
                      {isCurrent && <em className="hsr-picker-tag">Embarcado</em>}
                      {inTeam && <em className="hsr-picker-tag is-swap">Trocar vaga</em>}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

/** Simulador interativo da Fila do Ciclo 0 (150 AV) e Sincronia "-1 VEL" (DPS + Sunday/Bronya). */
function HsrCycle0Widget() {
  const [dpsSpd, setDpsSpd] = useState(135)
  const [supSpd, setSupSpd] = useState(134)
  const [advance100, setAdvance100] = useState(true)

  const events = useMemo(() => simulateCycle0Timeline(dpsSpd, supSpd, advance100), [dpsSpd, supSpd, advance100])
  const dpsTurns = events.filter((e) => e.actor === 'dps').length

  return (
    <div className="hsr-c0-widget" aria-label="Simulador da Fila do Ciclo 0 e Sincronia -1 VEL">
      <div className="hsr-c0-head">
        <div>
          <span className="hsr-c0-kicker">TELEMETRIA TÁTICA · CICLO 0 (0 → 150 AV)</span>
          <h3>Simulador de Sincronia &quot;-1 VEL&quot; vs Suporte Hipersônico</h3>
        </div>
        <div className="hsr-c0-presets">
          <button
            type="button"
            onClick={() => {
              setDpsSpd(135)
              setSupSpd(134)
              setAdvance100(true)
            }}
          >
            -1 VEL (135 / 134)
          </button>
          <button
            type="button"
            onClick={() => {
              setDpsSpd(95)
              setSupSpd(161)
              setAdvance100(true)
            }}
          >
            Castorice + Hipersônico (95 / 161)
          </button>
          <button
            type="button"
            onClick={() => {
              setDpsSpd(200)
              setSupSpd(180)
              setAdvance100(false)
            }}
          >
            200 VEL Sem Puxão
          </button>
        </div>
      </div>

      <div className="hsr-c0-controls">
        <label>
          <span>
            Velocidade do DPS: <b>{dpsSpd} VEL</b> ({(10000 / dpsSpd).toFixed(1)} AV)
          </span>
          <input type="range" min={85} max={215} step={1} value={dpsSpd} onChange={(e) => setDpsSpd(Number(e.target.value))} />
        </label>
        <label>
          <span>
            Velocidade do Suporte (ex.: Sunday): <b>{supSpd} VEL</b> ({(10000 / supSpd).toFixed(1)} AV)
          </span>
          <input type="range" min={110} max={205} step={1} value={supSpd} onChange={(e) => setSupSpd(Number(e.target.value))} />
        </label>
        <label className="hsr-c0-check">
          <input type="checkbox" checked={advance100} onChange={(e) => setAdvance100(e.target.checked)} />
          <span>Suporte puxa o DPS em 100% a cada turno (Sunday / Bronya)</span>
        </label>
      </div>

      <div className="hsr-c0-summary">
        <span>
          Ações totais do DPS dentro do Ciclo 0 (150 AV): <strong>{dpsTurns} {dpsTurns === 1 ? 'turno' : 'turnos'}</strong>
        </span>
        {advance100 && dpsSpd > supSpd && supSpd >= 134 && (
          <em className="is-gold">✦ Sincronia &quot;-1 VEL&quot; perfeita! Dobro de turnos no Ciclo 0!</em>
        )}
        {advance100 && dpsSpd < supSpd && dpsSpd > 110 && (
          <em className="is-warn">Atenção: DPS mais lento que o suporte desperdiça o AV natural do DPS! Use {supSpd + 1} VEL ou Bota de ATQ%/Vida%.</em>
        )}
      </div>

      <ol className="hsr-c0-track" aria-label="Ordem de ações até 150 AV">
        {events.map((ev, idx) => (
          <li key={`${ev.actor}-${ev.av}-${idx}`} className={`is-${ev.actor}`}>
            <span className="hsr-c0-av">{ev.av.toFixed(1)} AV</span>
            <b>{ev.actor === 'dps' ? 'DPS Principal' : 'Suporte (100%)'}</b>
            <small>{ev.label}</small>
          </li>
        ))}
      </ol>
    </div>
  )
}

function TeamPlanner() {
  const [slots, setSlots] = useState<(string | null)[]>(loadHsrPlanner)
  const [pickerSlot, setPickerSlot] = useState<number | null>(null)
  const [spd, setSpd] = useState<number>(134)

  useEffect(() => {
    try {
      sessionStorage.setItem(HSR_PLANNER_KEY, JSON.stringify(slots))
    } catch {
      /* sem armazenamento */
    }
  }, [slots])

  const analysis = useMemo(() => analyzeStarRailTeam(slots), [slots])
  const chosenSet = useMemo(() => new Set(slots.filter((s): s is string => Boolean(s))), [slots])
  const spdMetrics = useMemo(() => calcSpeedMetrics(spd), [spd])

  const setSlot = (idx: number, slug: string) => {
    const next = [...slots]
    if (!slug) {
      next[idx] = null
      setSlots(next)
      return
    }
    const dup = next.findIndex((s, i) => i !== idx && s === slug)
    if (dup >= 0) {
      next[dup] = next[idx]
      next[idx] = slug
    } else {
      next[idx] = slug
    }
    setSlots(next)
  }

  return (
    <>
      <header className="hsr-pagehead">
        <p className="hsr-kicker">
          <span className="hsr-dot" aria-hidden />
          FORMAÇÃO DO EXPRESSO · COMBATE E VELOCIDADE
        </p>
        <h1>Times, Balanço de SP e Telemetria de Velocidade (AV)</h1>
        <p className="hsr-lead">
          Monte seu esquadrão para Memória do Caos, Sombra Apocalíptica e Arbitragem de Anomalia: cheque economia de SP, conflitos de Território, requisitos especiais (Castorice, Phainon, A Herta, Acheron, Vaga-lume) e simule a fila do Ciclo 0.
        </p>
      </header>

      <div className="hsr-presets" role="group" aria-label="Equipes de referência">
        <span className="hsr-presets-label">Arquétipos prontos:</span>
        {HSR_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="hsr-preset-btn"
            aria-pressed={p.slots.every((slug, i) => slug === slots[i])}
            onClick={() => setSlots([...p.slots])}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          className="hsr-clear"
          disabled={slots.every((slug) => !slug)}
          onClick={() => setSlots([null, null, null, null])}
        >
          Limpar
        </button>
      </div>

      <div className="hsr-tp-slots">
        {[0, 1, 2, 3].map((idx) => {
          const slug = slots[idx]
          const ch = slug ? CHARACTER_BY_SLUG[slug] : null
          return (
            <div key={idx} className="hsr-tp-slot" style={ch ? elStyle(ch.element) : undefined}>
              <div className="hsr-tp-slot-head">
                <span className="hsr-tp-idx">
                  POSIÇÃO 0{idx + 1} {idx === 0 ? '· LUSHAKA' : idx === 2 ? '· CENTRO' : ''}
                </span>
                {ch && (
                  <button type="button" className="hsr-tp-rm" onClick={() => setSlot(idx, '')} aria-label={`Remover ${ch.name}`}>
                    ✕
                  </button>
                )}
              </div>

              {ch ? (
                <a className="hsr-tp-char" href={href(GAME, 'personagens', ch.slug)}>
                  <Avatar c={ch} size={52} />
                  <span>
                    <b>{ch.name}</b>
                    <small>
                      {ch.element} · {ch.path} · {ch.spRole}
                    </small>
                  </span>
                </a>
              ) : (
                <button type="button" className="hsr-tp-empty-btn" onClick={() => setPickerSlot(idx)}>
                  + Embarcar passageiro
                </button>
              )}

              <div className="hsr-tp-controls">
                <button type="button" className="hsr-picker-open" onClick={() => setPickerSlot(idx)}>
                  {ch ? 'Trocar no catálogo visual' : 'Abrir manifesto visual'}
                </button>
                <select
                  className="hsr-select"
                  aria-label={`Personagem no slot ${idx + 1}`}
                  value={slug ?? ''}
                  onChange={(e) => setSlot(idx, e.target.value)}
                >
                  <option value="">Troca rápida por lista…</option>
                  {ORDERED_CHARACTERS.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name} · {c.rarity}★ {c.element}
                      {chosenSet.has(c.slug) && c.slug !== slug ? ' (trocar)' : ''}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )
        })}
      </div>

      {pickerSlot !== null && (
        <HsrPickerModal
          slotIdx={pickerSlot}
          currentSlug={slots[pickerSlot]}
          chosenSet={chosenSet}
          onPick={(slug) => setSlot(pickerSlot, slug)}
          onClose={() => setPickerSlot(null)}
        />
      )}

      {analysis.members.length > 0 && (
        <div className="hsr-tp-report">
          <section className="hsr-tp-panel" aria-labelledby="hsr-tp-diag">
            <h2 id="hsr-tp-diag" className="hsr-h2">
              <span className="hsr-h2-mark" aria-hidden>
                <img src={uiAssetOf('warp')} alt="" width={14} height={14} decoding="async" />
                <span className="hsr-h2-code">SP</span>
              </span>
              <span>Economia de Perícia e Diagnóstico</span>
            </h2>
            <div className={`hsr-sp-meter ${analysis.spBalance >= 1 ? 'is-ok' : analysis.spBalance === 0 ? 'is-mid' : 'is-low'}`}>
              <div className="hsr-sp-head">
                <b>
                  Saldo de SP: {analysis.spBalance > 0 ? `+${analysis.spBalance}` : analysis.spBalance}
                </b>
                <span className="hsr-sp-pips" aria-hidden>
                  {[1, 2, 3, 4, 5].map((n) => {
                    const lit = Math.min(5, Math.max(1, 3 + analysis.spBalance))
                    return <i key={n} className={n <= lit ? 'is-lit' : undefined} />
                  })}
                </span>
              </div>
              <p>{analysis.spVerdict}</p>
            </div>
            <ul className="hsr-checks">
              {analysis.checks.map((ck) => (
                <li key={ck.title} className={`is-${ck.kind}`}>
                  <b>{ck.title}</b>
                  <span>{ck.detail}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="hsr-tp-panel" aria-labelledby="hsr-tp-syn">
            <h2 id="hsr-tp-syn" className="hsr-h2">
              <span className="hsr-h2-mark" aria-hidden>
                <img src={uiAssetOf('warp')} alt="" width={14} height={14} decoding="async" />
                <span className="hsr-h2-code">SYN</span>
              </span>
              <span>Sinergias e Cobertura</span>
            </h2>
            <div className="hsr-cov-row">
              {analysis.elements.map((el) => (
                <ElementPill key={el} element={el} />
              ))}
            </div>
            {analysis.synergies.length > 0 ? (
              <ul className="hsr-tp-pairs">
                {analysis.synergies.map((s) => (
                  <li key={`${s.from.slug}-${s.to.slug}`}>
                    <b>
                      {s.from.name} ◈ {s.to.name}
                    </b>
                    <span>{s.why}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="hsr-tp-muted">Selecione personagens complementares para ver suas sinergias diretas.</p>
            )}
            {analysis.conflicts.length > 0 && (
              <>
                <h3 className="hsr-h3 is-warn">Conflitos de kit</h3>
                <ul className="hsr-tp-pairs is-bad">
                  {analysis.conflicts.map((s) => (
                    <li key={`${s.from.slug}-${s.to.slug}`}>
                      <b>
                        {s.from.name} × {s.to.name}
                      </b>
                      <span>{s.why}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
      )}

      <Section
        id="hsr-spd-calc"
        code="AV"
        title="Calculadora de Velocidade, Breakpoints e Fila do Ciclo 0"
        intro="Arraste o controle para calcular seu AV (10.000 / VEL) e use o simulador logo abaixo para visualizar a sincronia entre DPS e suporte dentro dos 150 AV do Ciclo 0."
      >
        <div className="hsr-spd-box">
          <div className="hsr-spd-ctrl">
            <label htmlFor="hsr-spd-range">
              Velocidade em combate: <strong>{spd} VEL</strong>
            </label>
            <input
              id="hsr-spd-range"
              type="range"
              min={90}
              max={220}
              step={1}
              value={spd}
              onChange={(e) => setSpd(Number(e.target.value))}
            />
            <div className="hsr-spd-quick">
              {[95, 120, 134, 143, 160, 180, 200].map((v) => (
                <button key={v} type="button" aria-pressed={spd === v} onClick={() => setSpd(v)}>
                  {v} VEL
                </button>
              ))}
            </div>
          </div>

          <div className="hsr-spd-out">
            <div>
              <span>Action Value (AV)</span>
              <b>{spdMetrics.av.toFixed(1)} AV</b>
            </div>
            <div>
              <span>Ciclo 0 (150 AV)</span>
              <b>{spdMetrics.actionsCycle0} {spdMetrics.actionsCycle0 === 1 ? 'ação' : 'ações'}</b>
            </div>
            <div>
              <span>2 Ciclos (250 AV)</span>
              <b>{spdMetrics.actions2Cycles} ações</b>
            </div>
            <div>
              <span>4 Ciclos (450 AV)</span>
              <b>{spdMetrics.actions4Cycles} ações</b>
            </div>
            <p className="hsr-spd-tier">{spdMetrics.tier}</p>
          </div>
        </div>

        <ul className="hsr-bp-list">
          {SPEED_BREAKPOINTS.map((b) => (
            <li key={b.spd}>
              <b>{b.spd.toFixed(1).replace('.', ',')} VEL</b>
              <code>{b.av.toFixed(1).replace('.', ',')} AV</code>
              <span>{b.cycles}</span>
            </li>
          ))}
        </ul>

        <HsrCycle0Widget />
      </Section>
    </>
  )
}

/* ------------------------------------------------------------------ guias */

function GuideGrid() {
  return (
    <ol className="hsr-guide-grid">
      {GUIDES.map((g, i) => (
        <li key={g.slug}>
          <a href={href(GAME, 'guias', g.slug)}>
            <span className="hsr-guide-top">
              <span className="hsr-guide-idx">REGISTRO 0{i + 1}</span>
              <span className="hsr-tag-pill">{g.tag}</span>
              <small>~{g.minutes} min</small>
            </span>
            <b>{g.title}</b>
            <p>{g.summary}</p>
            <span className="hsr-guide-go">Acessar registro →</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

function GuideList() {
  return (
    <>
      <header className="hsr-pagehead">
        <p className="hsr-kicker">
          <span className="hsr-dot" aria-hidden />
          ARQUIVO DO EXPRESSO · GUIAS
        </p>
        <h1>Guias de Honkai: Star Rail</h1>
        <p className="hsr-lead">
          Os {GUIDES.length} registros técnicos do Expresso Astral em português: Primeiros Passos e Universo Divergente, Velocidade e Simulador do Ciclo 0, Super Quebra/Exo-Tenacidade e Dano Verdadeiro, Relíquias de Amphoreus, Os 9 Caminhos (Recordação & Euforia), Os 6 Arquétipos e Arbitragem de Anomalia.
        </p>
      </header>
      <GuideGrid />
    </>
  )
}

function renderHsrRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) => {
    if (tok.kind === 'link' && tok.href) {
      const charMatch = tok.href.match(/^#\/star-rail\/personagens\/([a-z0-9-]+)$/)
      const ch = charMatch ? CHARACTER_BY_SLUG[charMatch[1]] : undefined
      if (ch) {
        return (
          <a key={i} className="hsr-ref is-char" href={tok.href} style={elStyle(ch.element)}>
            <img src={avatarOf(ch.slug)} alt="" width={18} height={18} loading="lazy" decoding="async" />
            <span>{tok.value}</span>
          </a>
        )
      }
      return (
        <a key={i} className="hsr-ref" href={tok.href}>
          {tok.value}
        </a>
      )
    }
    return tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderHsrRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderHsrRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="hsr-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    )
  })
}

function formatHsrRich(text: string): ReactNode {
  const tokens = parseRichTokens(text)
  if (tokens.length === 1 && tokens[0].kind === 'text') return text
  return renderHsrRichNodes(tokens)
}

const CALLOUT_LABELS: Record<HsrGuideCallout['kind'], string> = {
  tip: 'Nota do Expresso',
  warn: 'Alerta de Combate',
  example: 'Cálculo na Prática',
}

function jumpToHsr(e: MouseEvent, id: string) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

function GuidePage({ g }: { g: HsrGuide }) {
  const idx = GUIDES.indexOf(g)
  const prev = GUIDES[idx - 1]
  const next = GUIDES[idx + 1]
  const tocItems = g.blocks
    .map((b, i) => (b.h ? { id: `hsr-sec-${i}`, label: b.h } : null))
    .filter((x): x is { id: string; label: string } => Boolean(x))

  return (
    <article className="hsr-guide">
      <nav className="hsr-crumbs" aria-label="Caminho">
        <a href={href(GAME, 'guias')}>Guias</a>
        <span aria-hidden>✦</span>
        <span aria-current="page">{g.title}</span>
      </nav>

      <header className="hsr-pagehead">
        <p className="hsr-kicker">
          <span className="hsr-dot" aria-hidden />
          {g.tag.toUpperCase()} · ~{g.minutes} MIN DE LEITURA
        </p>
        <h1>{g.title}</h1>
        <p className="hsr-lead">{g.summary}</p>
      </header>

      {g.highlights.length > 0 && (
        <ul className="hsr-highlights" aria-label="Pontos-chave">
          {g.highlights.map((h) => (
            <li key={h.label}>
              <b>{h.value}</b>
              <span>{h.label}</span>
              {h.note && <small>{h.note}</small>}
            </li>
          ))}
        </ul>
      )}

      {tocItems.length > 1 && (
        <nav className="hsr-toc" aria-label="Neste guia">
          <p>Neste arquivo</p>
          <ol>
            {tocItems.map((it) => (
              <li key={it.id}>
                <a href={`#/star-rail/guias/${g.slug}`} onClick={(e) => jumpToHsr(e, it.id)}>
                  {it.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {g.blocks.map((b, i) => (
        <section key={b.h ?? i} id={`hsr-sec-${i}`} className="hsr-block">
          {b.h && (
            <h2 className="hsr-h2">
              <span className="hsr-h2-mark" aria-hidden>
                <img src={uiAssetOf('warp')} alt="" width={14} height={14} decoding="async" />
                <span className="hsr-h2-code">0{i + 1}</span>
              </span>
              <span>{b.h}</span>
            </h2>
          )}
          {b.p?.map((t) => (
            <p key={t.slice(0, 48)}>{formatHsrRich(t)}</p>
          ))}
          {b.steps && b.steps.length > 0 && (
            <ol className="hsr-steps">
              {b.steps.map((st, si) => (
                <li key={st.title}>
                  <span className="hsr-step-n" aria-hidden>
                    0{si + 1}
                  </span>
                  <div>
                    <b>{st.title}</b>
                    <p>{formatHsrRich(st.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          {b.table && (
            <div className="hsr-table-wrap">
              <table className="hsr-table">
                <thead>
                  <tr>
                    {b.table.head.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {b.table.rows.map((r) => (
                    <tr key={r.join('|')}>
                      {r.map((cell, j) =>
                        j === 0 ? (
                          <th key={j} scope="row">
                            {formatHsrRich(cell)}
                          </th>
                        ) : (
                          <td key={j}>{formatHsrRich(cell)}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {b.table.caption && <p className="hsr-table-cap">{formatHsrRich(b.table.caption)}</p>}
            </div>
          )}
          {b.widget === 'av-timeline' && <HsrCycle0Widget />}
          {b.relics && b.relics.length > 0 && (
            <ul className="hsr-guide-eq-grid" aria-label="Relíquias e Ornamentos em destaque">
              {b.relics.map((rName) => {
                const info = RELICS[rName] as HsrRelicInfo | undefined
                if (!info) return null
                return (
                  <li key={rName} className={`hsr-eq-card${info.kind === 'planar' ? ' is-planar' : ''}`}>
                    <div className="hsr-eq-top">
                      <span className={`hsr-relic-thumb${info.kind === 'planar' ? ' is-planar' : ''}`} aria-hidden>
                        <img src={relicIconOf(info.icon)} alt="" width={46} height={46} loading="lazy" decoding="async" />
                      </span>
                      <div className="hsr-eq-head">
                        <b>{rName}</b>
                        <span className="hsr-tag-pill">{info.kind === 'planar' ? 'Planar 2p' : 'Caverna 4p'}</span>
                      </div>
                    </div>
                    <p className="hsr-eq-line">
                      <b>2p:</b> {info.twoPiece}
                    </p>
                    {info.fourPiece && (
                      <p className="hsr-eq-line">
                        <b>4p:</b> {info.fourPiece}
                      </p>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
          {b.cones && b.cones.length > 0 && (
            <ul className="hsr-guide-eq-grid" aria-label="Cones de Luz em destaque">
              {b.cones.map((cName) => {
                const info = LIGHT_CONES[cName] as HsrLightConeInfo | undefined
                if (!info) return null
                return (
                  <li key={cName} className={`hsr-eq-card r${info.rarity}`}>
                    <div className="hsr-eq-top">
                      <span className={`hsr-cone-thumb r${info.rarity}`} aria-hidden>
                        <img src={coneIconOf(info.icon)} alt="" width={50} height={64} loading="lazy" decoding="async" />
                      </span>
                      <div className="hsr-eq-head">
                        <b>{cName}</b>
                        <PathPill path={info.path} />
                        <p className="hsr-eq-source">{info.rarity}★ · {info.source}</p>
                      </div>
                    </div>
                    <p className="hsr-eq-line">{info.passive}</p>
                  </li>
                )
              })}
            </ul>
          )}
          {b.teams && b.teams.length > 0 && (
            <ul className="hsr-guide-teams" aria-label="Esquadrões prontos para abrir no Simulador">
              {b.teams.map((tm) => (
                <li key={tm.name} className="hsr-guide-team">
                  <div className="hsr-guide-team-head">
                    <b>{tm.name}</b>
                    <span className="hsr-tag-pill">{tm.badge}</span>
                  </div>
                  <div className="hsr-guide-team-roster">
                    {tm.slots.map((slug) => {
                      const ch = CHARACTER_BY_SLUG[slug]
                      if (!ch) return null
                      return (
                        <a key={slug} className="hsr-guide-member" href={href(GAME, 'personagens', slug)} style={elStyle(ch.element)}>
                          <Avatar c={ch} size={42} />
                          <span>{ch.name.split(' ·')[0]}</span>
                        </a>
                      )
                    })}
                  </div>
                  <p>{tm.note}</p>
                  <button type="button" className="hsr-team-load-btn" onClick={() => saveAndOpenHsrTeam(tm.slots)}>
                    Carregar esquadrão no Simulador →
                  </button>
                </li>
              ))}
            </ul>
          )}
          {b.compare && (
            <div className="hsr-compare" aria-label={b.compare.title ?? 'Comparação'}>
              {b.compare.title && <h3>{b.compare.title}</h3>}
              <div className="hsr-compare-grid">
                {[b.compare.left, b.compare.right].map((side, ci) => (
                  <div key={side.label} className={`hsr-compare-col${ci === 1 ? ' is-alt' : ''}`}>
                    <div className="hsr-compare-head">
                      <b>{side.label}</b>
                      {side.badge && <span className="hsr-tag-pill">{side.badge}</span>}
                    </div>
                    <ul>
                      {side.points.map((pt) => (
                        <li key={pt.slice(0, 48)}>{formatHsrRich(pt)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {b.compare.verdict && (
                <p className="hsr-compare-verdict">
                  <span>Veredito</span> {formatHsrRich(b.compare.verdict)}
                </p>
              )}
            </div>
          )}
          {b.list && (
            <ul className="hsr-list">
              {b.list.map((t) => (
                <li key={t.slice(0, 48)}>{formatHsrRich(t)}</li>
              ))}
            </ul>
          )}
          {b.callouts &&
            b.callouts.map((c) => (
              <aside key={c.title} className={`hsr-callout is-${c.kind}`} aria-label={c.title}>
                <p className="hsr-callout-tag">{CALLOUT_LABELS[c.kind]}</p>
                <h3>{c.title}</h3>
                {c.p.map((cp) => (
                  <p key={cp.slice(0, 48)}>{formatHsrRich(cp)}</p>
                ))}
                {c.list && (
                  <ul className="hsr-list">
                    {c.list.map((item) => (
                      <li key={item.slice(0, 48)}>{formatHsrRich(item)}</li>
                    ))}
                  </ul>
                )}
              </aside>
            ))}
          {b.qa && b.qa.length > 0 && (
            <div className="hsr-qa" aria-label="Dúvidas frequentes">
              <p className="hsr-qa-head">Dúvidas frequentes</p>
              {b.qa.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{formatHsrRich(item.a)}</p>
                </details>
              ))}
            </div>
          )}
          {b.links && b.links.length > 0 && (
            <ul className="hsr-guide-links" aria-label="Links relacionados">
              {b.links.map((lk) => (
                <li key={lk.to}>
                  <a href={lk.to}>
                    <span>
                      <b>{lk.label}</b>
                      {lk.note && <small>{lk.note}</small>}
                    </span>
                    <span aria-hidden>→</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <div style={{ margin: '24px 0 8px' }}>
        <button type="button" className="hsr-clear" onClick={scrollToTop}>
          ↑ Voltar ao topo
        </button>
      </div>

      <nav className="hsr-pager" aria-label="Outros guias">
        {prev ? (
          <a href={href(GAME, 'guias', prev.slug)}>
            <span>
              <small>Arquivo anterior</small>
              <b>{prev.title}</b>
            </span>
          </a>
        ) : (
          <a href={href(GAME, 'guias')}>
            <span>
              <small>Voltar</small>
              <b>Todos os guias</b>
            </span>
          </a>
        )}
        {next ? (
          <a href={href(GAME, 'guias', next.slug)}>
            <span>
              <small>Próximo arquivo</small>
              <b>{next.title}</b>
            </span>
          </a>
        ) : (
          <a href={href(GAME, 'personagens')}>
            <span>
              <small>Explorar</small>
              <b>Personagens</b>
            </span>
          </a>
        )}
      </nav>
    </article>
  )
}

function NotFound() {
  return (
    <header className="hsr-pagehead">
      <h1>Coordenada não encontrada</h1>
      <p className="hsr-lead">
        Essa rota não existe no Banco de Dados do Expresso Astral. Volte para a <a href={href(GAME)}>visão geral</a> ou abra os{' '}
        <a href={href(GAME, 'personagens')}>personagens</a>.
      </p>
    </header>
  )
}
