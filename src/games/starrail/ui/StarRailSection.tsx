import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { GameSwitcher } from '../../../hub/GameSwitcher'
import { openGlobalSearch } from '../../../hub/GlobalSearch'
import { useBoot, useReveal, useTuckHeader } from '../../../hub/motion'
import { href } from '../../../hub/route'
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
import { analyzeStarRailTeam, calcSpeedMetrics } from '../teamAnalyzer'
import '../../../hub/motion.css'
import './starrail.css'
import './starrail-motion.css'

const GAME = 'star-rail'
const BASE = import.meta.env?.BASE_URL ?? '/'

const avatarOf = (slug: string) => `${BASE}starrail/avatars/${slug}.webp`
const artOf = (slug: string) => `${BASE}starrail/art/${slug}.webp`
const elIconOf = (el: HsrElement) => `${BASE}starrail/elements/${ELEMENTS[el].icon}.webp`
const pathIconOf = (p: HsrPath) => `${BASE}starrail/paths/${PATHS[p].icon}.webp`

type Tab = 'inicio' | 'personagens' | 'equipamentos' | 'times' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'personagens', label: 'Personagens', to: href(GAME, 'personagens') },
  { id: 'equipamentos', label: 'Relíquias e Cones', to: href(GAME, 'equipamentos') },
  { id: 'times', label: 'Times e VEL', to: href(GAME, 'times') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const ELEMENT_ORDER: HsrElement[] = ['Físico', 'Fogo', 'Gelo', 'Raio', 'Vento', 'Quântico', 'Imaginário']
const PATH_ORDER: HsrPath[] = ['Destruição', 'Caça', 'Erudição', 'Harmonia', 'Inexistência', 'Preservação', 'Abundância', 'Recordação']
const ARCHETYPES: HsrArchetype[] = [
  'Ataque Extra (FuA)',
  'Super Quebra',
  'Debuff / Acheron',
  'Hypercarry / Invocação',
  'Dano Contínuo (DoT)',
  'Suporte / Sustentação',
]

const elStyle = (e: HsrElement) => ({ '--el': ELEMENTS[e].color, '--el-soft': ELEMENTS[e].soft }) as CSSProperties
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

  const mainRef = useRef<HTMLElement>(null)
  const topRef = useRef<HTMLElement>(null)
  useReveal(mainRef, pathKey, { skip: '.hsr-hero, .hsr-hero *, .hsr-pagehead, .hsr-pagehead *, .hsr-dossier, .hsr-dossier *' })
  useTuckHeader(topRef, '.hsr-mnav')
  const [boot, skipBoot] = useBoot('hsr:boot', 2150)

  return (
    <div className="hsr">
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
          <a className="hsr-brand" href={href(GAME)} aria-label="Honkai: Star Rail: visão geral">
            <TicketMark />
            <span className="hsr-brand-text">
              <b>Honkai: Star Rail</b>
              <small>Banco de Dados · Expresso Astral</small>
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

      <footer className="hsr-foot">
        <div className="hsr-foot-in">
          <TicketMark />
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

function TicketMark({ className = 'hsr-ticket-mark' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 24" aria-hidden>
      <path
        d="M3 4h30v5.2a2.8 2.8 0 0 0 0 5.6V20H3v-5.2a2.8 2.8 0 0 0 0-5.6V4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path d="M18 6.4 19.6 10.4 23.6 12l-4 1.6L18 17.6l-1.6-4L12.4 12l4-1.6L18 6.4Z" fill="currentColor" />
      <line x1="9" y1="6.5" x2="9" y2="17.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.65" />
      <line x1="27" y1="6.5" x2="27" y2="17.5" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.65" />
    </svg>
  )
}

/**
 * Abertura inspirada no Salto Hiperespacial (Warp Jump) do Expresso Astral:
 * raios estelares disparando do centro em hipervelocidade + passe dourado de viagem + abertura em cortina.
 */
const WARP_RAYS = Array.from({ length: 18 }, (_, i) => ({
  angle: i * 20 + ((i * 7) % 9),
  delay: (i % 6) * 0.09,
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
        <TicketMark className="hsr-boot-ticket" />
        <b>Honkai: Star Rail</b>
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
      <span className="hsr-hud-grid" />
      <span className="hsr-hud-beam" />
      <svg className="hsr-radar" viewBox="0 0 360 360">
        <circle cx="180" cy="180" r="168" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8 10" opacity="0.32" />
        <circle cx="180" cy="180" r="126" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.24" />
        <line x1="180" y1="8" x2="180" y2="352" stroke="currentColor" strokeWidth="0.8" opacity="0.18" />
        <line x1="8" y1="180" x2="352" y2="180" stroke="currentColor" strokeWidth="0.8" opacity="0.18" />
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
        <span className="hsr-h2-code" aria-hidden>
          {code}
        </span>
        <span>{title}</span>
      </h2>
      {intro && <p className="hsr-intro">{intro}</p>}
      {children}
    </section>
  )
}

/* ------------------------------------------------------------------ visão geral */

function Overview() {
  const [bankTab, setBankTab] = useState<'paths' | 'elements'>('paths')
  const [selectedPath, setSelectedPath] = useState<HsrPath>('Recordação')
  const [selectedEl, setSelectedEl] = useState<HsrElement>('Raio')

  const pathMembers = useMemo(() => ORDERED_CHARACTERS.filter((c) => c.path === selectedPath), [selectedPath])
  const elMembers = useMemo(() => ORDERED_CHARACTERS.filter((c) => c.element === selectedEl), [selectedEl])

  return (
    <>
      <section className="hsr-hero" aria-labelledby="hsr-hero-title">
        <CosmicHudBg />
        <div className="hsr-hero-copy">
          <p className="hsr-kicker">
            <span className="hsr-dot" aria-hidden />
            BANCO DE DADOS · GUIA INTERASTRAL DA PAZ
          </p>
          <h1 id="hsr-hero-title" className="hsr-hero-title">
            Honkai: <span>Star Rail</span>
          </h1>
          <p className="hsr-hero-lead">
            Fichas completas dos 18 personagens centrais do meta (incluindo o Caminho da Recordação), catálogo de Relíquias, Ornamentos Planares e Cones de Luz, simulador de Times com calculadora de Action Value (VEL) e 6 guias do endgame.
          </p>
          <div className="hsr-hero-telemetry" aria-label="Dados da seção">
            <div>
              <small>ELENCO</small>
              <b>{CHARACTERS.length}</b>
            </div>
            <div>
              <small>RELÍQUIAS & CONES</small>
              <b>{Object.keys(RELICS).length + Object.keys(LIGHT_CONES).length}</b>
            </div>
            <div>
              <small>CAMINHOS</small>
              <b>{PATH_ORDER.length}</b>
            </div>
            <div>
              <small>GUIAS</small>
              <b>{GUIDES.length}</b>
            </div>
          </div>
          <div className="hsr-actions">
            <a className="hsr-btn primary" href={href(GAME, 'personagens')}>
              Abrir elenco
            </a>
            <a className="hsr-btn" href={href(GAME, 'times')}>
              Times e calculadora de VEL
            </a>
            <a className="hsr-btn" href={href(GAME, 'guias', 'combate-e-velocidade')}>
              Guia de Action Value
            </a>
          </div>
        </div>

        <div className="hsr-hero-art" aria-hidden>
          <img src={artOf('acheron')} alt="" decoding="async" fetchPriority="high" />
          <span className="hsr-hero-badge">
            <img src={elIconOf('Raio')} alt="" width={16} height={16} />
            Acheron · Inexistência
          </span>
        </div>
      </section>

      <Section
        id="hsr-roster"
        code="01 //"
        title="Passageiros e Destaques do Meta"
        intro="12 cinco estrelas e 6 quatro estrelas fundamentais para Memória do Caos, Pura Ficção e Sombra Apocalíptica."
      >
        <ul className="hsr-roster-strip">
          {ORDERED_CHARACTERS.map((c) => (
            <li key={c.slug}>
              <a className={`hsr-mini-card r${c.rarity}`} href={href(GAME, 'personagens', c.slug)} style={elStyle(c.element)}>
                <span className="hsr-mini-art">
                  <img src={artOf(c.slug)} alt="" loading="lazy" decoding="async" />
                  <span className="hsr-mini-icons" aria-hidden>
                    <img src={elIconOf(c.element)} alt="" width={18} height={18} />
                    <img src={pathIconOf(c.path)} alt="" width={16} height={16} className="hsr-path-ico" />
                  </span>
                </span>
                <span className="hsr-mini-meta">
                  <b>{c.name}</b>
                  <small>
                    {c.rarity}★ · {c.path}
                  </small>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="hsr-databank"
        code="02 //"
        title="Caminhos dos Aeons e Tipos de Combate"
        intro="Alterne entre os 8 Caminhos (incluindo Recordação) e os 7 Tipos de Combate para conferir funções, efeitos de Quebra de Fraqueza e representantes."
      >
        <div className="hsr-bank-switch" role="group" aria-label="Modo do Banco de Dados">
          <button type="button" aria-pressed={bankTab === 'paths'} onClick={() => setBankTab('paths')}>
            8 Caminhos (Aeons)
          </button>
          <button type="button" aria-pressed={bankTab === 'elements'} onClick={() => setBankTab('elements')}>
            7 Tipos de Combate (Quebra)
          </button>
        </div>

        {bankTab === 'paths' ? (
          <>
            <div className="hsr-sel-tabs" role="tablist" aria-label="Escolher Caminho">
              {PATH_ORDER.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="tab"
                  aria-selected={selectedPath === p}
                  className="hsr-sel-tab"
                  onClick={() => setSelectedPath(p)}
                >
                  <img src={pathIconOf(p)} alt="" width={18} height={18} className="hsr-path-ico" />
                  <span>{p}</span>
                </button>
              ))}
            </div>
            <div className="hsr-bank-panel" role="tabpanel">
              <div className="hsr-bank-head">
                <span className="hsr-bank-emblem">
                  <img src={pathIconOf(selectedPath)} alt="" width={34} height={34} className="hsr-path-ico" />
                </span>
                <div>
                  <h3>
                    A {selectedPath} <small>· Aeon {PATHS[selectedPath].aeon} · {PATHS[selectedPath].role}</small>
                  </h3>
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
          </>
        ) : (
          <>
            <div className="hsr-sel-tabs" role="tablist" aria-label="Escolher Tipo de Combate">
              {ELEMENT_ORDER.map((el) => (
                <button
                  key={el}
                  type="button"
                  role="tab"
                  aria-selected={selectedEl === el}
                  className="hsr-sel-tab"
                  style={elStyle(el)}
                  onClick={() => setSelectedEl(el)}
                >
                  <img src={elIconOf(el)} alt="" width={18} height={18} />
                  <span>{el}</span>
                </button>
              ))}
            </div>
            <div className="hsr-bank-panel" style={elStyle(selectedEl)} role="tabpanel">
              <div className="hsr-bank-head">
                <span className="hsr-bank-emblem">
                  <img src={elIconOf(selectedEl)} alt="" width={34} height={34} />
                </span>
                <div>
                  <h3>
                    {selectedEl} <small>· Quebra: {ELEMENTS[selectedEl].breakEffect}</small>
                  </h3>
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
          </>
        )}
      </Section>

      <Section id="hsr-guides-home" code="03 //" title="Arquivos de Combate e Endgame" intro="Os seis manuais técnicos do Expresso Astral em português.">
        <GuideGrid />
      </Section>
    </>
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

  return (
    <>
      <header className="hsr-pagehead">
        <p className="hsr-kicker">
          <span className="hsr-dot" aria-hidden />
          BANCO DE DADOS · ELENCO
        </p>
        <h1>Personagens de Honkai: Star Rail</h1>
        <p className="hsr-lead">
          Fichas técnicas com metas de Velocidade (VEL), atributos de Relíquias e Ornamentos, economia de SP, Cones de Luz (incluindo opções gratuitas S5) e Eidolons E1–E6.
        </p>
      </header>

      <div className="hsr-filters" role="group" aria-label="Filtrar personagens">
        <div className="hsr-filter-row">
          <span className="hsr-filter-label">Busca</span>
          <input
            className="hsr-input"
            type="search"
            placeholder="Nome, caminho, tipo, arquétipo ou facção…"
            value={f.q}
            onChange={(e) => setF({ ...f, q: e.target.value })}
            aria-label="Buscar personagem de Honkai: Star Rail"
          />
        </div>
        <FilterPills label="Tipo" value={f.el} options={ELEMENT_ORDER.map((e) => [e, e])} onChange={(el) => setF({ ...f, el })} />
        <FilterPills label="Caminho" value={f.path} options={PATH_ORDER.map((p) => [p, p])} onChange={(path) => setF({ ...f, path })} />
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
      </div>

      <p className="hsr-count" aria-live="polite">
        {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
        {hasFilter && (
          <button type="button" className="hsr-clear" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        )}
      </p>

      {list.length ? (
        <ul className="hsr-cards">
          {list.map((c) => (
            <li key={c.slug}>
              <a className={`hsr-card r${c.rarity}`} href={href(GAME, 'personagens', c.slug)} style={elStyle(c.element)}>
                <span className="hsr-card-art">
                  <img src={artOf(c.slug)} alt="" loading="lazy" decoding="async" />
                  <span className="hsr-card-rarity">
                    <Stars n={c.rarity} />
                  </span>
                  <span className="hsr-card-badges" aria-hidden>
                    <img src={elIconOf(c.element)} alt="" width={20} height={20} />
                    <img src={pathIconOf(c.path)} alt="" width={18} height={18} className="hsr-path-ico" />
                  </span>
                </span>
                <span className="hsr-card-body">
                  <b>{c.name}</b>
                  <i>{c.epithet}</i>
                  <span className="hsr-card-tags">
                    <ElementPill element={c.element} />
                    <PathPill path={c.path} />
                    <span className="hsr-sp-chip">{c.spRole}</span>
                  </span>
                </span>
              </a>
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

      <Section id="hsr-ext" code="EXT //" title="Ferramentas da Comunidade">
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

/* ------------------------------------------------------------------ ficha do personagem */

function CharacterPage({ c }: { c: HsrCharacter }) {
  const idx = ORDERED_CHARACTERS.indexOf(c)
  const prev = ORDERED_CHARACTERS[(idx - 1 + ORDERED_CHARACTERS.length) % ORDERED_CHARACTERS.length]
  const next = ORDERED_CHARACTERS[(idx + 1) % ORDERED_CHARACTERS.length]

  return (
    <article className="hsr-char" style={elStyle(c.element)}>
      <nav className="hsr-crumbs" aria-label="Caminho">
        <a href={href(GAME, 'personagens')}>Personagens</a>
        <span aria-hidden>/</span>
        <span aria-current="page">{c.name}</span>
      </nav>

      <header className="hsr-dossier">
        <CosmicHudBg />
        <div className="hsr-dossier-copy">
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
            <span className="hsr-sp-chip">{c.spRole}</span>
          </div>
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

        <div className="hsr-dossier-art" aria-hidden>
          <img src={artOf(c.slug)} alt="" decoding="async" fetchPriority="high" />
        </div>
      </header>

      <Section id="hsr-sec-stats" code="01 //" title="Atributos de Relíquias e Meta de Velocidade" intro={`Meta de Velocidade recomendada: ${c.spdTarget}.`}>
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

      <Section id="hsr-sec-play" code="02 //" title="Rotação e Tática de Turnos" intro={formatHsrRich(c.howTo)}>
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

      <Section id="hsr-sec-skills" code="03 //" title="Habilidades, Talento e Técnica">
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
        code="04 //"
        title="Cones de Luz, Relíquias e Ornamentos Planares"
        intro={
          <>
            Consulte todos os efeitos e outros usuários no <a href={href(GAME, 'equipamentos')}>Catálogo de Relíquias e Cones →</a>
          </>
        }
      >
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
                    <div className="hsr-gear-head">
                      <b>{p.name}</b>
                      {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                    </div>
                    {info && (
                      <p className="hsr-gear-spec">
                        <b>2p:</b> {info.twoPiece} {info.fourPiece ? <><b>4p:</b> {info.fourPiece}</> : null}
                      </p>
                    )}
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
                    <div className="hsr-gear-head">
                      <b>{p.name}</b>
                      {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                    </div>
                    {info && <p className="hsr-gear-spec">{info.twoPiece}</p>}
                    <p className="hsr-gear-why">{formatHsrRich(p.why)}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="hsr-sec-team" code="05 //" title="Sinergias e Papel no Quarteto">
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

      <Section id="hsr-sec-eidolons" code="06 //" title="Eidolons (E1 – E6)" intro="Os seis desbloqueios obtidos por cópias repetidas do personagem.">
        <ol className="hsr-eidolons">
          {c.eidolons.map(([name, text], i) => (
            <li key={name}>
              <span className="hsr-step-n" aria-hidden>
                E{i + 1}
              </span>
              <div>
                <b>{name}</b>
                <p>{formatHsrRich(text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="hsr-sec-about" code="07 //" title="Registro no Banco de Dados">
        <p className="hsr-about">{formatHsrRich(c.about)}</p>
      </Section>

      <nav className="hsr-pager" aria-label="Outros personagens">
        <a href={href(GAME, 'personagens', prev.slug)}>
          <Avatar c={prev} size={44} />
          <span>
            <small>Anterior</small>
            <b>{prev.name}</b>
          </span>
        </a>
        <a href={href(GAME, 'personagens', next.slug)}>
          <span>
            <small>Próximo</small>
            <b>{next.name}</b>
          </span>
          <Avatar c={next} size={44} />
        </a>
      </nav>
    </article>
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
  const [q, setQ] = useState(() => takePrefillSearch('#/star-rail/equipamentos') ?? '')
  const term = normSearch(q)

  const cavernRows = useMemo(() => {
    if (cat === 'planar' || cat === 'cones' || pathFilter) return []
    return (Object.entries(RELICS) as [string, HsrRelicInfo][]).filter(([name, info]) => {
      if (info.kind !== 'cavern') return false
      if (!term) return true
      const users = USERS_BY_RELIC.get(name) ?? []
      return (
        normSearch(`${name} ${info.twoPiece} ${info.fourPiece ?? ''}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [cat, pathFilter, term])

  const planarRows = useMemo(() => {
    if (cat === 'cavern' || cat === 'cones' || pathFilter) return []
    return (Object.entries(RELICS) as [string, HsrRelicInfo][]).filter(([name, info]) => {
      if (info.kind !== 'planar') return false
      if (!term) return true
      const users = USERS_BY_RELIC.get(name) ?? []
      return normSearch(`${name} ${info.twoPiece}`).includes(term) || users.some((u) => normSearch(u.name).includes(term))
    })
  }, [cat, pathFilter, term])

  const coneRows = useMemo(() => {
    if (cat === 'cavern' || cat === 'planar') return []
    return Object.entries(LIGHT_CONES).filter(([name, info]) => {
      if (pathFilter && info.path !== pathFilter) return false
      if (!term) return true
      const users = USERS_BY_CONE.get(name) ?? []
      return (
        normSearch(`${name} ${info.path} ${info.source} ${info.passive}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [cat, pathFilter, term])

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
          {Object.values(RELICS).filter((r) => r.kind === 'planar').length} Ornamentos Planares e {Object.keys(LIGHT_CONES).length} Cones de Luz recomendados nas fichas.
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
                ['cavern', 'Relíquias 4p'],
                ['planar', 'Ornamentos 2p'],
                ['cones', `Cones de Luz (${Object.keys(LIGHT_CONES).length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={cat === id}
                onClick={() => {
                  setCat(id)
                  if (id === 'cavern' || id === 'planar') setPathFilter(null)
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {(cat === 'all' || cat === 'cones') && (
          <FilterPills label="Caminho (Cones)" value={pathFilter} options={PATH_ORDER.map((p) => [p, p])} onChange={setPathFilter} />
        )}
      </div>

      <p className="hsr-count" aria-live="polite">
        {total} {total === 1 ? 'item' : 'itens'}
        {(cat !== 'all' || pathFilter || q.trim()) && (
          <button
            type="button"
            className="hsr-clear"
            onClick={() => {
              setCat('all')
              setPathFilter(null)
              setQ('')
            }}
          >
            Limpar filtros
          </button>
        )}
      </p>

      {cavernRows.length > 0 && (
        <Section id="hsr-cat-cav" code="4P //" title={`Relíquias de Caverna (${cavernRows.length})`}>
          <ul className="hsr-eq-grid">
            {cavernRows.map(([name, info]) => {
              const users = USERS_BY_RELIC.get(name) ?? []
              return (
                <li key={name} className="hsr-eq-card">
                  <div className="hsr-eq-head">
                    <b>{name}</b>
                    <span className="hsr-tag-pill">Caverna 4p</span>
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
                        <a key={u.slug} href={href(GAME, 'personagens', u.slug)}>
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
        <Section id="hsr-cat-pla" code="2P //" title={`Ornamentos Planares (${planarRows.length})`}>
          <ul className="hsr-eq-grid">
            {planarRows.map(([name, info]) => {
              const users = USERS_BY_RELIC.get(name) ?? []
              return (
                <li key={name} className="hsr-eq-card is-planar">
                  <div className="hsr-eq-head">
                    <b>{name}</b>
                    <span className="hsr-tag-pill">Planar 2p</span>
                  </div>
                  <p className="hsr-eq-line">{info.twoPiece}</p>
                  {users.length > 0 && (
                    <div className="hsr-eq-who">
                      <span>Usado por:</span>
                      {users.map((u) => (
                        <a key={u.slug} href={href(GAME, 'personagens', u.slug)}>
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
        <Section id="hsr-cat-cones" code="LC //" title={`Cones de Luz (${coneRows.length})`}>
          <ul className="hsr-eq-grid">
            {coneRows.map(([name, info]) => {
              const users = USERS_BY_CONE.get(name) ?? []
              return (
                <li key={name} className={`hsr-eq-card r${info.rarity}`}>
                  <div className="hsr-eq-head">
                    <b>{name}</b>
                    <PathPill path={info.path} />
                  </div>
                  <p className="hsr-eq-source">
                    {info.rarity}★ · {info.source}
                  </p>
                  <p className="hsr-eq-line">{info.passive}</p>
                  {users.length > 0 && (
                    <div className="hsr-eq-who">
                      <span>Recomendado para:</span>
                      {users.map((u) => (
                        <a key={u.slug} href={href(GAME, 'personagens', u.slug)}>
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

/* ------------------------------------------------------------------ planejador de times + calculadora de VEL/AV */

const HSR_PRESETS: { label: string; slots: (string | null)[] }[] = [
  { label: 'Feixiao FuA (Robin)', slots: ['feixiao', 'march-7th-hunt', 'robin', 'aventurine'] },
  { label: 'Castorice Recordação', slots: ['castorice', 'sunday', 'ruan-mei', 'gallagher'] },
  { label: 'A Herta Dupla Erudição', slots: ['the-herta', 'herta', 'robin', 'lingsha'] },
  { label: 'Acheron Inexistência', slots: ['acheron', 'pela', 'black-swan', 'aventurine'] },
  { label: 'Vaga-lume Super Quebra', slots: ['firefly', 'ruan-mei', 'lingsha', 'gallagher'] },
  { label: 'Kafka + Cisne Negro DoT', slots: ['kafka', 'black-swan', 'ruan-mei', 'aventurine'] },
]

const HSR_PLANNER_KEY = 'hsr:team-planner'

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

function TeamPlanner() {
  const [slots, setSlots] = useState<(string | null)[]>(loadHsrPlanner)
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
          SIMULADOR TÁTICO · EXPRESSO ASTRAL
        </p>
        <h1>Times, Balanço de SP e Velocidade (AV)</h1>
        <p className="hsr-lead">
          Monte seu quarteto da Memória do Caos, confira a economia de Pontos de Perícia, os requisitos especiais (Acheron, A Herta, Castorice, Vaga-lume) e calcule seu Action Value em tempo real.
        </p>
      </header>

      <div className="hsr-presets" role="group" aria-label="Equipes de referência">
        <span className="hsr-presets-label">Arquétipos prontos:</span>
        {HSR_PRESETS.map((p) => (
          <button key={p.label} type="button" className="hsr-preset-btn" onClick={() => setSlots([...p.slots])}>
            {p.label}
          </button>
        ))}
        <button type="button" className="hsr-clear" onClick={() => setSlots([null, null, null, null])}>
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
                  SLOT 0{idx + 1} {idx === 0 ? '· LUSHAKA' : idx === 2 ? '· CENTRO' : ''}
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
                <div className="hsr-tp-empty">Espaço vazio</div>
              )}

              <select
                className="hsr-select"
                aria-label={`Personagem no slot ${idx + 1}`}
                value={slug ?? ''}
                onChange={(e) => setSlot(idx, e.target.value)}
              >
                <option value="">Selecionar personagem…</option>
                {ORDERED_CHARACTERS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.rarity}★ · {c.element} · {c.path}){chosenSet.has(c.slug) && c.slug !== slug ? ' · trocar' : ''}
                  </option>
                ))}
              </select>
            </div>
          )
        })}
      </div>

      {analysis.members.length > 0 && (
        <div className="hsr-tp-report">
          <section className="hsr-tp-panel" aria-labelledby="hsr-tp-diag">
            <h2 id="hsr-tp-diag" className="hsr-h2">
              <span className="hsr-h2-code" aria-hidden>
                SP //
              </span>
              <span>Economia de Perícia e Diagnóstico</span>
            </h2>
            <div className={`hsr-sp-meter ${analysis.spBalance >= 1 ? 'is-ok' : analysis.spBalance === 0 ? 'is-mid' : 'is-low'}`}>
              <b>
                Saldo de SP: {analysis.spBalance > 0 ? `+${analysis.spBalance}` : analysis.spBalance}
              </b>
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
              <span className="hsr-h2-code" aria-hidden>
                SYN //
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
        code="AV //"
        title="Calculadora de Velocidade e Action Value (Memória do Caos)"
        intro="Arraste o controle ou clique em um breakpoint para ver exatamente seu AV (10.000 / VEL) e quantas ações o personagem ganha nos primeiros ciclos."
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
              {[95, 120, 134, 143, 160, 210].map((v) => (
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
              <span className="hsr-guide-idx">LOG 0{i + 1}</span>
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
          ARQUIVO CENTRAL · GUIAS
        </p>
        <h1>Guias de Honkai: Star Rail</h1>
        <p className="hsr-lead">
          Velocidade e Action Value, Super Quebra, Relíquias e Resinas, Caminhos e Recordação, os 5 Arquétipos do meta e estratégias para Memória do Caos, Pura Ficção e Sombra Apocalíptica.
        </p>
      </header>
      <GuideGrid />
    </>
  )
}

function renderHsrRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) =>
    tok.kind === 'link' && tok.href ? (
      <a key={i} className="hsr-ref" href={tok.href}>
        {tok.value}
      </a>
    ) : tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderHsrRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderHsrRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="hsr-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    ),
  )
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
        <span aria-hidden>/</span>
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
              <span className="hsr-h2-code" aria-hidden>
                0{i + 1} //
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
