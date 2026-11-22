import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { GameSwitcher } from '../../../hub/GameSwitcher'
import { openGlobalSearch } from '../../../hub/GlobalSearch'
import { useBoot, useReveal, useTuckHeader } from '../../../hub/motion'
import { href } from '../../../hub/route'
import { focusMainContent, normSearch, parseRichTokens, scrollToTop, takePrefillSearch } from '../../../hub/text'
import { CHARACTER_BY_SLUG, CHARACTERS, type GiCharacter, type GiGearPick } from '../characters'
import { ARTIFACTS, type GiArtifactInfo, type GiWeaponInfo, WEAPONS } from '../equipment'
import { GUIDE_BY_SLUG, GUIDES, type GiGuide, type GiGuideCallout } from '../guides'
import { ROSTER_LINKS } from '../links'
import {
  ELEMENTS,
  type GiElement,
  type GiRegion,
  type GiRole,
  type GiWeaponType,
  REACTIONS,
  ROLES,
  SKILL_KINDS,
  SOURCE,
} from '../meta'
import { analyzeGenshinTeam } from '../teamAnalyzer'
import '../../../hub/motion.css'
import './genshin.css'
import './genshin-motion.css'

const GAME = 'genshin'
const BASE = import.meta.env?.BASE_URL ?? '/'

const avatarOf = (slug: string) => `${BASE}genshin/avatars/${slug}.webp`
const artOf = (slug: string) => `${BASE}genshin/art/${slug}.webp`

type Tab = 'inicio' | 'personagens' | 'equipamentos' | 'times' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'personagens', label: 'Personagens', to: href(GAME, 'personagens') },
  { id: 'equipamentos', label: 'Equipamentos', to: href(GAME, 'equipamentos') },
  { id: 'times', label: 'Times', to: href(GAME, 'times') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const ELEMENT_ORDER: GiElement[] = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo']
const WEAPON_TYPES: GiWeaponType[] = ['Espada', 'Espadão', 'Lança', 'Arco', 'Catalisador']
const REGIONS: GiRegion[] = ['Mondstadt', 'Liyue', 'Inazuma', 'Sumeru', 'Fontaine', 'Natlan', 'Snezhnaya']

const elStyle = (e: GiElement) => ({ '--el': ELEMENTS[e].color, '--el-soft': ELEMENTS[e].soft }) as CSSProperties
const byRarityName = (a: GiCharacter, b: GiCharacter) => b.rarity - a.rarity || a.name.localeCompare(b.name)
const ORDERED_CHARACTERS = [...CHARACTERS].sort(byRarityName)

export default function GenshinSection({ path }: { path: string[] }) {
  const [first, second] = path
  let tab: Tab = 'inicio'
  let page: ReactNode
  let title = 'Genshin Impact · Helper'

  if (!first) {
    page = <Overview />
  } else if (first === 'personagens' && !second) {
    tab = 'personagens'
    title = 'Personagens · Genshin Impact'
    page = <CharacterList />
  } else if (first === 'personagens' && Object.hasOwn(CHARACTER_BY_SLUG, second)) {
    tab = 'personagens'
    title = `${CHARACTER_BY_SLUG[second].name} · Genshin Impact`
    page = <CharacterPage key={second} c={CHARACTER_BY_SLUG[second]} />
  } else if (first === 'equipamentos' && !second) {
    tab = 'equipamentos'
    title = 'Artefatos e Armas · Genshin Impact'
    page = <EquipmentCatalog />
  } else if (first === 'times' && !second) {
    tab = 'times'
    title = 'Simulador de Times e Reações · Genshin Impact'
    page = <TeamPlanner />
  } else if (first === 'guias' && !second) {
    tab = 'guias'
    title = 'Guias · Genshin Impact'
    page = <GuideList />
  } else if (first === 'guias' && Object.hasOwn(GUIDE_BY_SLUG, second)) {
    tab = 'guias'
    title = `${GUIDE_BY_SLUG[second].title} · Genshin Impact`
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
    document.querySelector('.gi-mnav a[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathKey])

  const mainRef = useRef<HTMLElement>(null)
  const topRef = useRef<HTMLElement>(null)
  useReveal(mainRef, pathKey, { skip: '.gi-hero, .gi-hero *, .gi-pagehead, .gi-pagehead *, .gi-dossier, .gi-dossier *' })
  useTuckHeader(topRef, '.gi-mnav')
  const [boot, skipBoot] = useBoot('gi:boot', 2150)

  return (
    <div className="gi">
      {boot && <GenshinBoot onSkip={skipBoot} />}
      <span className="hub-progress" aria-hidden />
      <span key={pathKey} className="hub-wipe" aria-hidden />
      <a
        className="hub-skip-link"
        href="#gi-main"
        onClick={(e) => {
          e.preventDefault()
          focusMainContent('gi-main')
        }}
      >
        Pular para o conteúdo
      </a>

      <header className="gi-top" ref={topRef}>
        <div className="gi-top-in">
          <a className="gi-brand" href={href(GAME)} aria-label="Genshin Impact: visão geral">
            <PrimogemMark />
            <span className="gi-brand-text">
              <b>Genshin Impact</b>
              <small>Códice de Teyvat</small>
            </span>
          </a>

          <nav className="gi-nav" aria-label="Genshin Impact">
            {TABS.map((t) => (
              <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
                {t.label}
              </a>
            ))}
          </nav>

          <div className="gi-top-actions">
            <button type="button" className="gi-search-btn" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
              <span aria-hidden>⌕</span>
              <span>Buscar</span>
              <kbd>Ctrl K</kbd>
            </button>
            <GameSwitcher className="gi-switch" current="genshin" label="Jogos" />
          </div>
        </div>

        <nav className="gi-mnav" aria-label="Genshin Impact (celular)">
          {TABS.map((t) => (
            <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
              {t.label}
            </a>
          ))}
          <button type="button" className="gi-search-btn" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
            ⌕ Buscar
          </button>
          <GameSwitcher className="gi-switch" current="genshin" label="Jogos" />
        </nav>
      </header>

      <main className="gi-main" id="gi-main" tabIndex={-1} ref={mainRef}>
        <div key={pathKey} className="hub-page">
          {page}
        </div>
      </main>

      <footer className="gi-foot">
        <div className="gi-foot-in">
          <PrimogemMark />
          <p>
            Guias, fichas e builds de Genshin Impact em português, conferidos em {SOURCE.checked} com referências de{' '}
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

/* ------------------------------------------------------------------ peças visuais exclusivas de Genshin */

function PrimogemMark({ className = 'gi-primogem' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden>
      <path
        d="M16 2.5C17.4 10.6 21.4 14.6 29.5 16c-8.1 1.4-12.1 5.4-13.5 13.5C14.6 21.4 10.6 17.4 2.5 16 10.6 14.6 14.6 10.6 16 2.5Z"
        fill="currentColor"
      />
      <path d="M16 7.5 19.2 12.8 24.5 16l-5.3 3.2L16 24.5l-3.2-5.3L7.5 16l5.3-3.2L16 7.5Z" fill="#fffdf7" opacity="0.55" />
    </svg>
  )
}

/** Símbolos vetoriais limpos dos 7 Elementos de Teyvat (usados no carregamento de Celestia e nas tags de Visão). */
function ElementSigil({ element, size = 15 }: { element: GiElement; size?: number }) {
  return (
    <svg className="gi-sigil" width={size} height={size} viewBox="0 0 24 24" aria-hidden style={{ color: ELEMENTS[element].color }}>
      {element === 'Pyro' && (
        <path
          d="M12.4 2.4c.5 3.6-2.4 5.5-3.4 8.2-.7 2 .3 4 1.9 4.7-1.1-1.9-.2-3.9 1.6-5.2.3 2.5 2.5 3.5 2.4 6-.1 2.2-1.8 4-4.1 4.4 4.1.6 7.8-2.3 8.1-6.5.3-3.9-2.2-6.8-3.8-8.9-.8-1-1.6-1.9-2.7-2.7ZM9.2 20.5c-2.6-.7-4.5-3-4.3-5.9.2-2.6 2-4.6 3.5-6.6-.4 2.2.7 3.6 1.5 4.8-1.5 1.3-2.2 3.3-1.4 5.2.3.9.9 1.8.7 2.5Z"
          fill="currentColor"
        />
      )}
      {element === 'Hydro' && (
        <path
          d="M12 2.5C9.2 7 5.5 10.7 5.5 14.8a6.5 6.5 0 0 0 13 0C18.5 10.7 14.8 7 12 2.5Zm0 15.8a3.6 3.6 0 0 1-3.6-3.6c0-1.6 1.1-3.4 2.5-5.3.2 2.4 1.3 4 3.5 5-.2 2.2-1.1 3.9-2.4 3.9Z"
          fill="currentColor"
        />
      )}
      {element === 'Anemo' && (
        <path
          d="M12 3.5c-4.3 0-7.7 3.2-8.2 7.4 1.5-2 3.7-3.1 6.1-3.1 2.6 0 4.4 1.6 4.4 3.7 0 2-1.5 3.4-3.6 3.4-1.7 0-2.8-1-2.8-2.3 0-.8.5-1.5 1.3-1.8-.9-.2-1.9.1-2.6.8-.9.9-1.2 2.4-.6 3.7 1.1 2.5 4.1 4.4 7.4 4.1 3.8-.3 6.9-3.5 7-7.4.1-4.7-3.7-8.5-8.4-8.5Z"
          fill="currentColor"
        />
      )}
      {element === 'Electro' && (
        <path
          d="M13.8 2.4 5.5 13.1h5.6l-1.7 8.5 9.1-11.2h-5.6l.9-8Z"
          fill="currentColor"
        />
      )}
      {element === 'Dendro' && (
        <path
          d="M12 3C7.2 5.4 4.5 9.6 4.8 14.2c.2 3.4 2.8 6.1 6.2 6.6v-6.1l-3.2-2.6 1-1.3 2.2 1.8V8.5h1.9v5.2l2.6-2.2 1 1.3-3.6 3v5c3.4-.5 6.1-3.2 6.3-6.6C19.5 9.6 16.8 5.4 12 3Z"
          fill="currentColor"
        />
      )}
      {element === 'Cryo' && (
        <path
          d="M12 2.5 14 7l4.8-1.4-2.5 4.3L21 12l-4.7 2.1 2.5 4.3L14 17l-2 4.5L10 17l-4.8 1.4 2.5-4.3L3 12l4.7-2.1-2.5-4.3L10 7l2-4.5Zm0 6.2L9.5 12l2.5 3.3 2.5-3.3L12 8.7Z"
          fill="currentColor"
        />
      )}
      {element === 'Geo' && (
        <path
          d="M12 2.5 20.5 12 12 21.5 3.5 12 12 2.5Zm0 3.7L6.9 12 12 17.8 17.1 12 12 6.2Zm0 2.8 2.8 3-2.8 3-2.8-3 2.8-3Z"
          fill="currentColor"
        />
      )}
    </svg>
  )
}

/**
 * Tela de abertura inspirada no carregamento icônico de Genshin Impact:
 * pergaminho alvo de Celestia com o astrolábio dourado girando e os 7 símbolos elementais acendendo em sequência.
 */
function GenshinBoot({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="gi-boot" aria-hidden onClick={onSkip}>
      <div className="gi-boot-ring" />
      <div className="gi-boot-in">
        <PrimogemMark className="gi-boot-star" />
        <div className="gi-boot-bar">
          {ELEMENT_ORDER.map((el, i) => (
            <span key={el} className="gi-boot-el" style={{ '--i': i, '--el': ELEMENTS[el].color } as CSSProperties}>
              <ElementSigil element={el} size={26} />
            </span>
          ))}
        </div>
        <b>Genshin Impact</b>
        <small>Sincronizando linhas ley de Teyvat</small>
      </div>
    </div>
  )
}

/** Estrelas de desejo / partículas celestiais sobre o firmamento do cabeçalho heroico. */
const STAR_MOTES = Array.from({ length: 16 }, (_, i) => ({
  x: (i * 47 + 9) % 100,
  y: (i * 31 + 17) % 100,
  s: 2 + ((i * 5) % 4),
  d: 6 + ((i * 3) % 7),
  delay: -((i * 1.1) % 8),
  star: i % 4 === 0,
}))

function CelestialSky() {
  return (
    <span className="gi-sky" aria-hidden>
      <svg className="gi-astrolabe" viewBox="0 0 400 400">
        <circle cx="200" cy="200" r="186" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" opacity="0.45" />
        <circle cx="200" cy="200" r="154" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.35" />
        <circle cx="200" cy="200" r="118" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" opacity="0.3" />
        <polygon points="200,24 236,164 376,200 236,236 200,376 164,236 24,200 164,164" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.28" />
        <polygon points="200,66 294,106 334,200 294,294 200,334 106,294 66,200 106,106" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.22" />
      </svg>
      {STAR_MOTES.map((m, i) => (
        <i
          key={i}
          className={m.star ? 'is-star' : undefined}
          style={{ left: `${m.x}%`, top: `${m.y}%`, '--s': `${m.s}px`, '--d': `${m.d}s`, animationDelay: `${m.delay}s` } as CSSProperties}
        />
      ))}
    </span>
  )
}

function Avatar({ c, size = 54 }: { c: GiCharacter; size?: number }) {
  return (
    <span className={`gi-avatar r${c.rarity}`} style={{ ...elStyle(c.element), width: size, height: size }} aria-hidden>
      <img src={avatarOf(c.slug)} alt="" width={size} height={size} loading="lazy" decoding="async" />
    </span>
  )
}

function ElementBadge({ element }: { element: GiElement }) {
  return (
    <span className="gi-el-tag" style={elStyle(element)}>
      <ElementSigil element={element} size={13} />
      {element}
    </span>
  )
}

function Stars({ n }: { n: 4 | 5 }) {
  return (
    <span className={`gi-stars r${n}`} role="img" aria-label={`${n} estrelas`}>
      <span aria-hidden>{'★'.repeat(n)}</span>
    </span>
  )
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="gi-section" aria-labelledby={id}>
      <h2 id={id} className="gi-h2">
        <PrimogemMark className="gi-h2-star" />
        <span>{title}</span>
      </h2>
      {intro && <p className="gi-intro">{intro}</p>}
      {children}
    </section>
  )
}

/* ------------------------------------------------------------------ visão geral */

function Overview() {
  const [selectedEl, setSelectedEl] = useState<GiElement>('Pyro')
  const info = ELEMENTS[selectedEl]
  const elMembers = useMemo(() => ORDERED_CHARACTERS.filter((c) => c.element === selectedEl), [selectedEl])
  const elReactions = useMemo(
    () => REACTIONS.filter((r) => r.elements.includes(selectedEl) || (selectedEl === 'Anemo' && r.id === 'redemoinho') || (selectedEl === 'Geo' && r.id === 'cristalizacao')),
    [selectedEl],
  )

  return (
    <>
      <section className="gi-hero" aria-labelledby="gi-hero-title">
        <CelestialSky />
        <div className="gi-hero-copy">
          <p className="gi-kicker">
            <PrimogemMark className="gi-kicker-star" />
            Manual do Aventureiro · Teyvat
          </p>
          <h1 id="gi-hero-title" className="gi-hero-title">
            Genshin Impact
          </h1>
          <p className="gi-hero-lead">
            Fichas em português dos 18 pilares do meta de Teyvat, catálogo de artefatos e armas, simulador de equipes com Ressonâncias e Reações Elementais e 6 guias técnicos do Abismo ao Teatro Imaginário.
          </p>
          <div className="gi-hero-stats" aria-label="Resumo da seção">
            <div>
              <b>{CHARACTERS.length}</b>
              <span>Personagens</span>
            </div>
            <div>
              <b>{Object.keys(ARTIFACTS).length + Object.keys(WEAPONS).length}</b>
              <span>Artefatos e Armas</span>
            </div>
            <div>
              <b>{GUIDES.length}</b>
              <span>Guias de Sistemas</span>
            </div>
          </div>
          <div className="gi-actions">
            <a className="gi-btn primary" href={href(GAME, 'personagens')}>
              Explorar personagens
            </a>
            <a className="gi-btn" href={href(GAME, 'times')}>
              Simular time e reações
            </a>
            <a className="gi-btn" href={href(GAME, 'guias', 'reacoes-elementais')}>
              Dominar reações
            </a>
          </div>
        </div>
        <div className="gi-hero-art" aria-hidden>
          <img src={artOf('furina')} alt="" decoding="async" fetchPriority="high" />
          <span className="gi-hero-caption">
            <ElementSigil element="Hydro" size={14} />
            Furina · Fontaine
          </span>
        </div>
      </section>

      <Section
        id="gi-roster"
        title="Elenco em destaque"
        intro="12 cinco estrelas e 6 quatro estrelas essenciais para fechar o Abismo Espiral e o Teatro Imaginário. Clique para abrir build, rotação e constelações."
      >
        <ul className="gi-roster-strip">
          {ORDERED_CHARACTERS.map((c) => (
            <li key={c.slug}>
              <a className={`gi-mini-card r${c.rarity}`} href={href(GAME, 'personagens', c.slug)} style={elStyle(c.element)}>
                <span className="gi-mini-art">
                  <img src={artOf(c.slug)} alt="" loading="lazy" decoding="async" />
                  <span className="gi-mini-el" aria-hidden>
                    <ElementSigil element={c.element} size={14} />
                  </span>
                </span>
                <span className="gi-mini-meta">
                  <b>{c.name}</b>
                  <small>
                    {c.rarity}★ · {c.element}
                  </small>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="gi-elements"
        title="Os Sete Elementos e Reações"
        intro={
          <>
            Selecione uma Visão abaixo para ver sua Ressonância Elemental, os personagens do elemento e as reações que ela desencadeia.{' '}
            <a href={href(GAME, 'guias', 'reacoes-elementais')}>Ler guia completo de Reações e ICD →</a>
          </>
        }
      >
        <div className="gi-el-tabs" role="tablist" aria-label="Escolher elemento">
          {ELEMENT_ORDER.map((el) => (
            <button
              key={el}
              type="button"
              role="tab"
              aria-selected={selectedEl === el}
              className="gi-el-tab"
              style={elStyle(el)}
              onClick={() => setSelectedEl(el)}
            >
              <ElementSigil element={el} size={18} />
              <span>{el}</span>
            </button>
          ))}
        </div>

        <div className="gi-el-panel" style={elStyle(selectedEl)} role="tabpanel">
          <div className="gi-el-panel-head">
            <span className="gi-el-emblem">
              <ElementSigil element={selectedEl} size={32} />
            </span>
            <div>
              <h3>
                {selectedEl} <small>· {info.label} · {info.archonTitle}</small>
              </h3>
              <p>{info.summary}</p>
            </div>
          </div>

          <div className="gi-el-resonance">
            <b>Ressonância · {info.resonanceName}</b>
            <p>{info.resonanceEffect}</p>
          </div>

          <div className="gi-el-grid">
            <div>
              <h4>Personagens {selectedEl} ({elMembers.length})</h4>
              <div className="gi-el-members">
                {elMembers.map((m) => (
                  <a key={m.slug} className="gi-chip-char" href={href(GAME, 'personagens', m.slug)}>
                    <Avatar c={m} size={34} />
                    <span>
                      <b>{m.name}</b>
                      <small>{ROLES[m.role].short}</small>
                    </span>
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4>Reações principais com {selectedEl}</h4>
              <ul className="gi-el-reacts">
                {elReactions.map((r) => (
                  <li key={r.id}>
                    <div className="gi-el-react-top">
                      <b>{r.name}</b>
                      <span className="gi-cat-pill">{r.category}</span>
                    </div>
                    <p>{r.effect}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section id="gi-guides-home" title="Guias do Manual do Aventureiro" intro="Os seis sistemas essenciais de Teyvat com tabelas, comparativos lado a lado e dúvidas frequentes.">
        <GuideGrid />
      </Section>
    </>
  )
}

/* ------------------------------------------------------------------ lista de personagens */

type Filter = {
  el: GiElement | null
  weapon: GiWeaponType | null
  role: GiRole | null
  region: GiRegion | null
  rarity: 4 | 5 | null
  q: string
}
const EMPTY_FILTER: Filter = { el: null, weapon: null, role: null, region: null, rarity: null, q: '' }
const FILTER_KEY = 'gi:filters'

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
        (!f.weapon || c.weapon === f.weapon) &&
        (!f.role || c.role === f.role) &&
        (!f.region || c.region === f.region) &&
        (!f.rarity || c.rarity === f.rarity) &&
        (!q || normSearch(`${c.name} ${c.epithet} ${c.element} ${c.weapon} ${c.region} ${c.role} ${c.constellationName}`).includes(q)),
    )
  }, [f])

  const hasFilter = Boolean(f.el || f.weapon || f.role || f.region || f.rarity || f.q.trim())

  return (
    <>
      <header className="gi-pagehead">
        <p className="gi-kicker">
          <PrimogemMark className="gi-kicker-star" />
          Arquivo de Visões
        </p>
        <h1>Personagens de Genshin Impact</h1>
        <p className="gi-lead">
          Os 18 personagens centrais do meta atual — abra qualquer ficha para consultar atributos de nível 90, metas de Recarga de Energia, artefatos, armas, rotação passo a passo e constelações.
        </p>
      </header>

      <div className="gi-filters" role="group" aria-label="Filtrar personagens">
        <div className="gi-filter-row">
          <span className="gi-filter-label">Busca</span>
          <input
            className="gi-input"
            type="search"
            placeholder="Nome, elemento, região, arma ou papel…"
            value={f.q}
            onChange={(e) => setF({ ...f, q: e.target.value })}
            aria-label="Buscar personagem de Genshin Impact"
          />
        </div>

        <FilterPills
          label="Elemento"
          value={f.el}
          options={ELEMENT_ORDER.map((e) => [e, e])}
          onChange={(el) => setF({ ...f, el })}
        />
        <FilterPills
          label="Arma"
          value={f.weapon}
          options={WEAPON_TYPES.map((w) => [w, w])}
          onChange={(weapon) => setF({ ...f, weapon })}
        />
        <FilterPills
          label="Papel"
          value={f.role}
          options={(Object.keys(ROLES) as GiRole[]).map((r) => [r, ROLES[r].short])}
          onChange={(role) => setF({ ...f, role })}
        />
        <FilterPills
          label="Região"
          value={f.region}
          options={REGIONS.filter((rg) => CHARACTERS.some((c) => c.region === rg)).map((rg) => [rg, rg])}
          onChange={(region) => setF({ ...f, region })}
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

      <p className="gi-count" aria-live="polite">
        {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
        {hasFilter && (
          <button type="button" className="gi-clear" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        )}
      </p>

      {list.length ? (
        <ul className="gi-cards">
          {list.map((c) => (
            <li key={c.slug}>
              <a className={`gi-card r${c.rarity}`} href={href(GAME, 'personagens', c.slug)} style={elStyle(c.element)}>
                <span className="gi-card-art">
                  <img src={artOf(c.slug)} alt="" loading="lazy" decoding="async" />
                  <span className="gi-card-rarity">
                    <Stars n={c.rarity} />
                  </span>
                  <span className="gi-card-vision" aria-hidden>
                    <ElementSigil element={c.element} size={18} />
                  </span>
                </span>
                <span className="gi-card-body">
                  <b>{c.name}</b>
                  <i>{c.epithet}</i>
                  <span className="gi-card-tags">
                    <ElementBadge element={c.element} />
                    <span>{c.weapon}</span>
                    <span>{ROLES[c.role].short}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="gi-empty">
          Nenhum personagem encontrado com esses filtros.{' '}
          <button type="button" className="gi-clear" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        </p>
      )}

      <Section id="gi-ext" title="Ferramentas e referências externas">
        <ul className="gi-ext-links">
          {ROSTER_LINKS.map((l) => (
            <li key={l.url}>
              <a href={l.url} target="_blank" rel="noreferrer">
                <b>{l.site}</b>
                <span>{l.what}</span>
                <span className="gi-ext-arrow" aria-hidden>
                  ↗
                </span>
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
  const id = `gi-f-${label.toLowerCase().replace(/[^a-z0-9]/g, '')}`
  return (
    <div className="gi-filter-row" role="group" aria-labelledby={id}>
      <span id={id} className="gi-filter-label">
        {label}
      </span>
      <div className="gi-pills">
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

function CharacterPage({ c }: { c: GiCharacter }) {
  const idx = ORDERED_CHARACTERS.indexOf(c)
  const prev = ORDERED_CHARACTERS[(idx - 1 + ORDERED_CHARACTERS.length) % ORDERED_CHARACTERS.length]
  const next = ORDERED_CHARACTERS[(idx + 1) % ORDERED_CHARACTERS.length]

  return (
    <article className="gi-char" style={elStyle(c.element)}>
      <nav className="gi-crumbs" aria-label="Caminho">
        <a href={href(GAME, 'personagens')}>Personagens</a>
        <span aria-hidden>/</span>
        <span aria-current="page">{c.name}</span>
      </nav>

      <header className="gi-dossier">
        <CelestialSky />
        <div className="gi-dossier-copy">
          <p className="gi-dossier-kicker">
            {c.region} · Constelação {c.constellationName}
          </p>
          <h1>{c.name}</h1>
          <p className="gi-dossier-ep">{c.epithet}</p>
          <div className="gi-dossier-tags">
            <Stars n={c.rarity} />
            <ElementBadge element={c.element} />
            <span className="gi-tag-pill">{c.weapon}</span>
            <span className="gi-tag-pill">{c.role}</span>
          </div>
          <p className="gi-verdict">{formatGiRich(c.verdict)}</p>

          <dl className="gi-stat-grid">
            <div>
              <dt>Vida (Nv. 90)</dt>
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
              <dt>Ascensão</dt>
              <dd>{c.stats.ascension}</dd>
            </div>
            <div>
              <dt>Custo do Supremo</dt>
              <dd>{c.energyCost === 0 ? 'Espírito de Luta' : `${c.energyCost} Energia`}</dd>
            </div>
          </dl>
        </div>

        <div className="gi-dossier-art" aria-hidden>
          <img src={artOf(c.slug)} alt="" decoding="async" fetchPriority="high" />
        </div>
      </header>

      <Section id="gi-sec-stats" title="Atributos de Artefato e Recarga" intro={`Meta recomendada de Recarga de Energia: ${c.erTarget}.`}>
        <div className="gi-mainstats">
          <div>
            <span>Areia (Relógio)</span>
            <b>{c.mainStats.sands}</b>
          </div>
          <div>
            <span>Cálice</span>
            <b>{c.mainStats.goblet}</b>
          </div>
          <div>
            <span>Tiara (Coroa)</span>
            <b>{c.mainStats.circlet}</b>
          </div>
          <div className="is-wide">
            <span>Prioridade de Substats</span>
            <b>{c.mainStats.substats}</b>
          </div>
        </div>
      </Section>

      <Section id="gi-sec-play" title="Como jogar e rotação" intro={formatGiRich(c.howTo)}>
        <ol className="gi-steps">
          {c.rotation.map(([what, why], i) => (
            <li key={what}>
              <span className="gi-step-n" aria-hidden>
                {i + 1}
              </span>
              <div>
                <b>{what}</b>
                <p>{formatGiRich(why)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="gi-sec-skills" title="Talentos e Passivas">
        <ul className="gi-skills">
          {c.skills.map((s) => (
            <li key={s.name}>
              <span className="gi-skill-kind">{SKILL_KINDS[s.kind]}</span>
              <h3>{s.name}</h3>
              <p>{formatGiRich(s.text)}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="gi-sec-build"
        title="Armas e Conjuntos de Artefatos"
        intro={
          <>
            Veja a lista completa de efeitos e outros portadores no <a href={href(GAME, 'equipamentos')}>Catálogo de Equipamentos →</a>
          </>
        }
      >
        <div className="gi-build-grid">
          <div className="gi-gear-col">
            <h3>
              Armas recomendadas <span>{c.weapon}</span>
            </h3>
            <ul>
              {c.weaponPicks.map((p: GiGearPick) => {
                const info = WEAPONS[p.name as keyof typeof WEAPONS] as GiWeaponInfo | undefined
                return (
                  <li key={p.name} className={p.best ? 'is-best' : undefined}>
                    <div className="gi-gear-head">
                      <b>{p.name}</b>
                      {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                      {info && <small>{info.rarity}★</small>}
                    </div>
                    {info && (
                      <p className="gi-gear-spec">
                        ATQ Base {info.baseAtk} · {info.substat} — {info.passive}
                      </p>
                    )}
                    <p className="gi-gear-why">{formatGiRich(p.why)}</p>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="gi-gear-col">
            <h3>
              Conjuntos de Artefatos <span>4 peças</span>
            </h3>
            <ul>
              {c.artifactPicks.map((p: GiGearPick) => {
                const info = ARTIFACTS[p.name as keyof typeof ARTIFACTS] as GiArtifactInfo | undefined
                return (
                  <li key={p.name} className={p.best ? 'is-best' : undefined}>
                    <div className="gi-gear-head">
                      <b>{p.name}</b>
                      {p.best ? <em className="is-best">Melhor escolha</em> : <em>Alternativa</em>}
                    </div>
                    {info && (
                      <p className="gi-gear-spec">
                        <b>2p:</b> {info.twoPiece}. <b>4p:</b> {info.fourPiece}
                      </p>
                    )}
                    <p className="gi-gear-why">{formatGiRich(p.why)}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </Section>

      <Section id="gi-sec-team" title="Sinergias e Equipe">
        <div className="gi-pros">
          <div className="is-good">
            <h3>Pontos fortes</h3>
            <ul>
              {c.strengths.map((s) => (
                <li key={s}>{formatGiRich(s)}</li>
              ))}
            </ul>
          </div>
          <div className="is-bad">
            <h3>Pontos de atenção</h3>
            <ul>
              {c.weaknesses.map((s) => (
                <li key={s}>{formatGiRich(s)}</li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="gi-h3">Melhores parceiros</h3>
        <PairList pairs={c.partners} />

        {c.avoid?.length ? (
          <>
            <h3 className="gi-h3">Evite combinar com</h3>
            <PairList pairs={c.avoid} bad />
          </>
        ) : null}
      </Section>

      <Section id="gi-sec-const" title={`Constelação · ${c.constellationName}`} intro="As seis estrelas de constelação desbloqueadas com cópias do personagem.">
        <ol className="gi-consts">
          {c.constellations.map(([name, text], i) => (
            <li key={name}>
              <span className="gi-const-n" aria-hidden>
                C{i + 1}
              </span>
              <div>
                <b>{name}</b>
                <p>{formatGiRich(text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="gi-sec-about" title="Sobre o personagem">
        <p className="gi-about">{formatGiRich(c.about)}</p>
      </Section>

      <nav className="gi-pager" aria-label="Outros personagens">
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
    <ul className={`gi-pairs${bad ? ' is-bad' : ''}`}>
      {pairs.map((p) => {
        const o = CHARACTER_BY_SLUG[p.slug]
        if (!o) return null
        return (
          <li key={p.slug}>
            <a href={href(GAME, 'personagens', o.slug)}>
              <Avatar c={o} size={46} />
              <span>
                <b>
                  {o.name} <small>({o.element})</small>
                </b>
                <span>{formatGiRich(p.why)}</span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/* ------------------------------------------------------------------ catálogo de artefatos e armas */

const USERS_BY_ARTIFACT = (() => {
  const m = new Map<string, GiCharacter[]>()
  for (const ch of ORDERED_CHARACTERS) {
    for (const pick of ch.artifactPicks) {
      const list = m.get(pick.name) ?? []
      list.push(ch)
      m.set(pick.name, list)
    }
  }
  return m
})()

const USERS_BY_WEAPON = (() => {
  const m = new Map<string, GiCharacter[]>()
  for (const ch of ORDERED_CHARACTERS) {
    for (const pick of ch.weaponPicks) {
      const list = m.get(pick.name) ?? []
      list.push(ch)
      m.set(pick.name, list)
    }
  }
  return m
})()

function EquipmentCatalog() {
  const [tab, setTab] = useState<'all' | 'artifacts' | 'weapons'>('all')
  const [wType, setWType] = useState<GiWeaponType | null>(null)
  const [q, setQ] = useState(() => takePrefillSearch('#/genshin/equipamentos') ?? '')

  const term = normSearch(q)

  const artifactRows = useMemo(() => {
    if (tab === 'weapons' || wType) return []
    return Object.entries(ARTIFACTS).filter(([name, info]) => {
      if (!term) return true
      const users = USERS_BY_ARTIFACT.get(name) ?? []
      return (
        normSearch(`${name} ${info.twoPiece} ${info.fourPiece} ${info.domain}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [tab, wType, term])

  const weaponRows = useMemo(() => {
    if (tab === 'artifacts') return []
    return Object.entries(WEAPONS).filter(([name, info]) => {
      if (wType && info.type !== wType) return false
      if (!term) return true
      const users = USERS_BY_WEAPON.get(name) ?? []
      return (
        normSearch(`${name} ${info.type} ${info.substat} ${info.passive}`).includes(term) ||
        users.some((u) => normSearch(u.name).includes(term))
      )
    })
  }, [tab, wType, term])

  const total = artifactRows.length + weaponRows.length

  return (
    <>
      <header className="gi-pagehead">
        <p className="gi-kicker">
          <PrimogemMark className="gi-kicker-star" />
          Arsenal de Teyvat
        </p>
        <h1>Artefatos e Armas</h1>
        <p className="gi-lead">
          Os {Object.keys(ARTIFACTS).length} conjuntos de artefatos e as {Object.keys(WEAPONS).length} armas recomendadas nas fichas, com domínios, passivas e quem equipa cada item.
        </p>
      </header>

      <div className="gi-filters" role="group" aria-label="Filtrar equipamentos">
        <div className="gi-filter-row">
          <span className="gi-filter-label">Busca</span>
          <input
            className="gi-input"
            type="search"
            placeholder="Nome do set, arma, passiva, domínio ou personagem…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Buscar artefatos e armas de Genshin Impact"
          />
        </div>
        <div className="gi-filter-row">
          <span className="gi-filter-label">Tipo</span>
          <div className="gi-pills">
            {(
              [
                ['all', `Todos (${Object.keys(ARTIFACTS).length + Object.keys(WEAPONS).length})`],
                ['artifacts', `Artefatos (${Object.keys(ARTIFACTS).length})`],
                ['weapons', `Armas (${Object.keys(WEAPONS).length})`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={tab === id}
                onClick={() => {
                  setTab(id)
                  if (id === 'artifacts') setWType(null)
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        {tab !== 'artifacts' && (
          <FilterPills label="Classe de arma" value={wType} options={WEAPON_TYPES.map((w) => [w, w])} onChange={setWType} />
        )}
      </div>

      <p className="gi-count" aria-live="polite">
        {total} {total === 1 ? 'item' : 'itens'}
        {(tab !== 'all' || wType || q.trim()) && (
          <button
            type="button"
            className="gi-clear"
            onClick={() => {
              setTab('all')
              setWType(null)
              setQ('')
            }}
          >
            Limpar filtros
          </button>
        )}
      </p>

      {artifactRows.length > 0 && (
        <Section id="gi-cat-art" title={`Conjuntos de Artefatos (${artifactRows.length})`}>
          <ul className="gi-eq-grid">
            {artifactRows.map(([name, info]) => {
              const users = USERS_BY_ARTIFACT.get(name) ?? []
              return (
                <li key={name} className="gi-eq-card">
                  <div className="gi-eq-head">
                    <b>{name}</b>
                    <span className="gi-cat-pill">Artefato 4p</span>
                  </div>
                  <p className="gi-eq-line">
                    <b>2 peças:</b> {info.twoPiece}
                  </p>
                  <p className="gi-eq-line">
                    <b>4 peças:</b> {info.fourPiece}
                  </p>
                  <p className="gi-eq-domain">Domínio: {info.domain}</p>
                  {users.length > 0 && (
                    <div className="gi-eq-who">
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

      {weaponRows.length > 0 && (
        <Section id="gi-cat-wep" title={`Armas (${weaponRows.length})`}>
          <ul className="gi-eq-grid">
            {weaponRows.map(([name, info]) => {
              const users = USERS_BY_WEAPON.get(name) ?? []
              return (
                <li key={name} className={`gi-eq-card r${info.rarity}`}>
                  <div className="gi-eq-head">
                    <b>{name}</b>
                    <span className="gi-cat-pill">
                      {info.rarity}★ · {info.type}
                    </span>
                  </div>
                  <p className="gi-eq-stat">
                    ATQ Base {info.baseAtk} · {info.substat}
                  </p>
                  <p className="gi-eq-line">{info.passive}</p>
                  {users.length > 0 && (
                    <div className="gi-eq-who">
                      <span>Recomendada para:</span>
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

      {total === 0 && <p className="gi-empty">Nenhum conjunto de artefatos ou arma encontrado para esse filtro.</p>}
    </>
  )
}

/* ------------------------------------------------------------------ planejador de times e reações */

const GI_PRESETS: { label: string; slots: (string | null)[] }[] = [
  { label: 'Mavuika Fusão (Natlan)', slots: ['mavuika', 'citlali', 'xilonen', 'bennett'] },
  { label: 'Neuvillette Soberano', slots: ['neuvillette', 'furina', 'kazuha', 'xilonen'] },
  { label: 'Superflorescimento (Nahida)', slots: ['nahida', 'xingqiu', 'yelan', 'kuki-shinobu'] },
  { label: 'Arlecchino Sobrecarga', slots: ['arlecchino', 'fischl', 'chevreuse', 'bennett'] },
  { label: 'Navia Artilharia Geo', slots: ['navia', 'xilonen', 'furina', 'bennett'] },
]

const GI_PLANNER_KEY = 'gi:team-planner'

function loadGiPlanner(): (string | null)[] {
  try {
    const raw = sessionStorage.getItem(GI_PLANNER_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length === 4) {
        return parsed.map((s) => (typeof s === 'string' && CHARACTER_BY_SLUG[s] ? s : null))
      }
    }
  } catch {
    /* fallback */
  }
  return [...GI_PRESETS[0].slots]
}

function TeamPlanner() {
  const [slots, setSlots] = useState<(string | null)[]>(loadGiPlanner)

  useEffect(() => {
    try {
      sessionStorage.setItem(GI_PLANNER_KEY, JSON.stringify(slots))
    } catch {
      /* sem armazenamento */
    }
  }, [slots])

  const analysis = useMemo(() => analyzeGenshinTeam(slots), [slots])
  const chosenSet = useMemo(() => new Set(slots.filter((s): s is string => Boolean(s))), [slots])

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
      <header className="gi-pagehead">
        <p className="gi-kicker">
          <PrimogemMark className="gi-kicker-star" />
          Mesa de Estratégia
        </p>
        <h1>Simulador de Times e Reações</h1>
        <p className="gi-lead">
          Monte seu quarteto para o Abismo Espiral: o analisador calcula Ressonâncias Elementais, Reações ativas, requisitos de kits especiais (Mavuika, Furina, Chevreuse, Navia) e sinergias diretas.
        </p>
      </header>

      <div className="gi-presets" role="group" aria-label="Equipes prontas">
        <span className="gi-presets-label">Equipes de referência:</span>
        {GI_PRESETS.map((p) => (
          <button key={p.label} type="button" className="gi-preset-btn" onClick={() => setSlots([...p.slots])}>
            {p.label}
          </button>
        ))}
        <button type="button" className="gi-clear" onClick={() => setSlots([null, null, null, null])}>
          Limpar
        </button>
      </div>

      <div className="gi-tp-slots">
        {[0, 1, 2, 3].map((idx) => {
          const slug = slots[idx]
          const ch = slug ? CHARACTER_BY_SLUG[slug] : null
          return (
            <div key={idx} className="gi-tp-slot" style={ch ? elStyle(ch.element) : undefined}>
              <div className="gi-tp-slot-head">
                <span className="gi-tp-idx">Espaço {idx + 1}</span>
                {ch && (
                  <button type="button" className="gi-tp-rm" onClick={() => setSlot(idx, '')} aria-label={`Remover ${ch.name}`}>
                    ✕
                  </button>
                )}
              </div>

              {ch ? (
                <a className="gi-tp-char" href={href(GAME, 'personagens', ch.slug)}>
                  <Avatar c={ch} size={54} />
                  <span>
                    <b>{ch.name}</b>
                    <small>
                      <ElementBadge element={ch.element} /> · {ROLES[ch.role].short}
                    </small>
                  </span>
                </a>
              ) : (
                <div className="gi-tp-empty">Selecione um personagem</div>
              )}

              <select
                className="gi-select"
                aria-label={`Personagem no espaço ${idx + 1}`}
                value={slug ?? ''}
                onChange={(e) => setSlot(idx, e.target.value)}
              >
                <option value="">Escolher personagem…</option>
                {ORDERED_CHARACTERS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.rarity}★ · {c.element} · {ROLES[c.role].short}){chosenSet.has(c.slug) && c.slug !== slug ? ' · trocar' : ''}
                  </option>
                ))}
              </select>
            </div>
          )
        })}
      </div>

      {analysis.members.length > 0 && (
        <div className="gi-tp-report">
          <section className="gi-tp-panel" aria-labelledby="gi-tp-res">
            <h2 id="gi-tp-res" className="gi-h2">
              <PrimogemMark className="gi-h2-star" />
              <span>Ressonâncias e Diagnóstico</span>
            </h2>

            {analysis.resonances.length > 0 ? (
              <ul className="gi-res-list">
                {analysis.resonances.map((r) => (
                  <li key={r.name} style={{ '--el': r.color } as CSSProperties}>
                    <b>{r.name}</b>
                    <span>{r.effect}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="gi-tp-muted">Adicione 2 personagens do mesmo elemento (ou 4 elementos distintos) para ativar uma Ressonância Elemental.</p>
            )}

            <ul className="gi-checks">
              {analysis.checks.map((ck) => (
                <li key={ck.title} className={`is-${ck.kind}`}>
                  <b>{ck.title}</b>
                  <span>{ck.detail}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="gi-tp-panel" aria-labelledby="gi-tp-react">
            <h2 id="gi-tp-react" className="gi-h2">
              <PrimogemMark className="gi-h2-star" />
              <span>Reações e Sinergias ({analysis.activeReactions.length})</span>
            </h2>

            {analysis.activeReactions.length > 0 ? (
              <ul className="gi-tp-reacts">
                {analysis.activeReactions.map((r) => (
                  <li key={r.id}>
                    <div>
                      <b>{r.name}</b>
                      <span className="gi-cat-pill">{r.category}</span>
                    </div>
                    <small>{r.formula}</small>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="gi-tp-muted">Combine ao menos 2 elementos reativos para ver as reações da equipe.</p>
            )}

            {analysis.synergies.length > 0 && (
              <>
                <h3 className="gi-h3">Sinergias diretas</h3>
                <ul className="gi-tp-pairs">
                  {analysis.synergies.map((s) => (
                    <li key={`${s.from.slug}-${s.to.slug}`}>
                      <b>
                        {s.from.name} ✦ {s.to.name}
                      </b>
                      <span>{s.why}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {analysis.conflicts.length > 0 && (
              <>
                <h3 className="gi-h3 is-warn">Atenção · Conflitos de kit</h3>
                <ul className="gi-tp-pairs is-bad">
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
    </>
  )
}

/* ------------------------------------------------------------------ guias */

function GuideGrid() {
  return (
    <ol className="gi-guide-grid">
      {GUIDES.map((g, i) => (
        <li key={g.slug}>
          <a href={href(GAME, 'guias', g.slug)}>
            <span className="gi-guide-top">
              <span className="gi-guide-idx">0{i + 1}</span>
              <span className="gi-cat-pill">{g.tag}</span>
              <small>~{g.minutes} min</small>
            </span>
            <b>{g.title}</b>
            <p>{g.summary}</p>
            <span className="gi-guide-go">Ler guia →</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

function GuideList() {
  return (
    <>
      <header className="gi-pagehead">
        <p className="gi-kicker">
          <PrimogemMark className="gi-kicker-star" />
          Enciclopédia de Teyvat
        </p>
        <h1>Guias de Genshin Impact</h1>
        <p className="gi-lead">
          Os seis pilares do jogo explicados em português: Reações Elementais e ICD, Artefatos e Valor Crítico, Recarga de Energia, Montagem de Equipes, Abismo/Teatro e Economia de Resina e Destinos.
        </p>
      </header>
      <GuideGrid />
    </>
  )
}

function renderGiRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) =>
    tok.kind === 'link' && tok.href ? (
      <a key={i} className="gi-ref" href={tok.href}>
        {tok.value}
      </a>
    ) : tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderGiRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderGiRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="gi-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    ),
  )
}

function formatGiRich(text: string): ReactNode {
  const tokens = parseRichTokens(text)
  if (tokens.length === 1 && tokens[0].kind === 'text') return text
  return renderGiRichNodes(tokens)
}

const CALLOUT_LABELS: Record<GiGuideCallout['kind'], string> = {
  tip: 'Dica da Guilda',
  warn: 'Atenção · Armadilha comum',
  example: 'Na prática',
}

function jumpToGi(e: MouseEvent, id: string) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

function GuidePage({ g }: { g: GiGuide }) {
  const idx = GUIDES.indexOf(g)
  const prev = GUIDES[idx - 1]
  const next = GUIDES[idx + 1]
  const tocItems = g.blocks
    .map((b, i) => (b.h ? { id: `gi-sec-${i}`, label: b.h } : null))
    .filter((x): x is { id: string; label: string } => Boolean(x))

  return (
    <article className="gi-guide">
      <nav className="gi-crumbs" aria-label="Caminho">
        <a href={href(GAME, 'guias')}>Guias</a>
        <span aria-hidden>/</span>
        <span aria-current="page">{g.title}</span>
      </nav>

      <header className="gi-pagehead">
        <p className="gi-kicker">
          <PrimogemMark className="gi-kicker-star" />
          {g.tag} · ~{g.minutes} min de leitura
        </p>
        <h1>{g.title}</h1>
        <p className="gi-lead">{g.summary}</p>
      </header>

      {g.highlights.length > 0 && (
        <ul className="gi-highlights" aria-label="Resumo rápido">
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
        <nav className="gi-toc" aria-label="Neste guia">
          <p>Neste guia</p>
          <ol>
            {tocItems.map((it) => (
              <li key={it.id}>
                <a href={`#/genshin/guias/${g.slug}`} onClick={(e) => jumpToGi(e, it.id)}>
                  {it.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      {g.blocks.map((b, i) => (
        <section key={b.h ?? i} id={`gi-sec-${i}`} className="gi-block">
          {b.h && (
            <h2 className="gi-h2">
              <PrimogemMark className="gi-h2-star" />
              <span>{b.h}</span>
            </h2>
          )}
          {b.p?.map((t) => (
            <p key={t.slice(0, 48)}>{formatGiRich(t)}</p>
          ))}
          {b.steps && b.steps.length > 0 && (
            <ol className="gi-steps">
              {b.steps.map((st, si) => (
                <li key={st.title}>
                  <span className="gi-step-n" aria-hidden>
                    {si + 1}
                  </span>
                  <div>
                    <b>{st.title}</b>
                    <p>{formatGiRich(st.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          {b.table && (
            <div className="gi-table-wrap">
              <table className="gi-table">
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
                            {formatGiRich(cell)}
                          </th>
                        ) : (
                          <td key={j}>{formatGiRich(cell)}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {b.table.caption && <p className="gi-table-cap">{formatGiRich(b.table.caption)}</p>}
            </div>
          )}
          {b.compare && (
            <div className="gi-compare" aria-label={b.compare.title ?? 'Comparação'}>
              {b.compare.title && <h3>{b.compare.title}</h3>}
              <div className="gi-compare-grid">
                {[b.compare.left, b.compare.right].map((side, ci) => (
                  <div key={side.label} className={`gi-compare-col${ci === 1 ? ' is-alt' : ''}`}>
                    <div className="gi-compare-head">
                      <b>{side.label}</b>
                      {side.badge && <span className="gi-cat-pill">{side.badge}</span>}
                    </div>
                    <ul>
                      {side.points.map((pt) => (
                        <li key={pt.slice(0, 48)}>{formatGiRich(pt)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {b.compare.verdict && (
                <p className="gi-compare-verdict">
                  <span>Veredito</span> {formatGiRich(b.compare.verdict)}
                </p>
              )}
            </div>
          )}
          {b.list && (
            <ul className="gi-list">
              {b.list.map((t) => (
                <li key={t.slice(0, 48)}>{formatGiRich(t)}</li>
              ))}
            </ul>
          )}
          {b.callouts &&
            b.callouts.map((c) => (
              <aside key={c.title} className={`gi-callout is-${c.kind}`} aria-label={c.title}>
                <p className="gi-callout-tag">{CALLOUT_LABELS[c.kind]}</p>
                <h3>{c.title}</h3>
                {c.p.map((cp) => (
                  <p key={cp.slice(0, 48)}>{formatGiRich(cp)}</p>
                ))}
                {c.list && (
                  <ul className="gi-list">
                    {c.list.map((item) => (
                      <li key={item.slice(0, 48)}>{formatGiRich(item)}</li>
                    ))}
                  </ul>
                )}
              </aside>
            ))}
          {b.qa && b.qa.length > 0 && (
            <div className="gi-qa" aria-label="Dúvidas frequentes">
              <p className="gi-qa-head">Dúvidas frequentes</p>
              {b.qa.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{formatGiRich(item.a)}</p>
                </details>
              ))}
            </div>
          )}
          {b.links && b.links.length > 0 && (
            <ul className="gi-guide-links" aria-label="Links relacionados">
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
        <button type="button" className="gi-clear" onClick={scrollToTop}>
          ↑ Voltar ao topo
        </button>
      </div>

      <nav className="gi-pager" aria-label="Outros guias">
        {prev ? (
          <a href={href(GAME, 'guias', prev.slug)}>
            <span>
              <small>Guia anterior</small>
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
              <small>Próximo guia</small>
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
    <header className="gi-pagehead">
      <h1>Página não encontrada</h1>
      <p className="gi-lead">
        Esse endereço não existe no Códice de Teyvat. Volte para a <a href={href(GAME)}>visão geral</a> ou abra os{' '}
        <a href={href(GAME, 'personagens')}>personagens</a>.
      </p>
    </header>
  )
}
