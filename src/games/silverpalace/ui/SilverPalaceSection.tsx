import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { SILVER_PALACE_LAUNCH } from '../../../hub/games'
import { openGlobalSearch } from '../../../hub/GlobalSearch'
import { countdown, daysUntil, longDate } from '../../../hub/launch'
import { href } from '../../../hub/route'
import { useBoot, useReveal, useTuckHeader } from '../../../hub/motion'
import { GameSwitcher } from '../../../hub/GameSwitcher'
import { focusMainContent, normSearch, parseRichTokens, scrollToTop, takePrefillSearch } from '../../../hub/text'
import { CHARACTER_BY_SLUG, CHARACTERS, type GearPick, type SpCharacter } from '../characters'
import { EPIPHANIES, type GearInfo, IMPLEMENTS } from '../gear'
import { GUIDE_BY_SLUG, GUIDES, type Guide, type GuideCallout } from '../guides'
import { CHARACTER_LINKS, type ExternalLink, ROSTER_LINKS } from '../links'
import { type Attribute, ATTRIBUTES, type CombatStyle, IDENTITIES, SKILL_KINDS, SOURCE, STYLES } from '../meta'
import {
  analyzeSilverPalaceTeam,
  REACTOR_POWER_CAP,
  reactorPowerCost,
  type ReactorSlotCount,
  suggestReactorSplit,
} from '../teamAnalyzer'
import './silverpalace.css'
import '../../../hub/motion.css'
import './pal-motion.css'

/*
 * Páginas de Silver Palace, no visual do site oficial do jogo: azul-noite com névoa prateada, títulos em serifa
 * vitoriana prateada com o "eco" fantasma atrás, etiquetas creme em forma de cartela, losangos dourados como marcadores
 * e avatares redondos. As classes são `pal-*` (o resto do site usa outras) e o CSS vem junto com esta parte do site.
 */

const GAME = 'silver-palace'
const BASE = import.meta.env?.BASE_URL ?? '/'

/** arte oficial (scripts/fetch-silverpalace-images.py): avatar redondo e arte de corpo inteiro */
const avatarOf = (slug: string) => `${BASE}silverpalace/avatars/${slug}.webp`
const artOf = (slug: string) => `${BASE}silverpalace/art/${slug}.webp`

type Tab = 'inicio' | 'personagens' | 'times' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'personagens', label: 'Personagens', to: href(GAME, 'personagens') },
  { id: 'times', label: 'Times', to: href(GAME, 'times') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const attrStyle = (a: Attribute) => ({ '--attr': ATTRIBUTES[a].color }) as CSSProperties
const plainName = (c: SpCharacter) => c.name.replace(/"/g, '')
const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

/** 5★ primeiro, depois em ordem alfabética (sem as aspas de "Cinderella") */
const byRarityName = (a: SpCharacter, b: SpCharacter) => b.rarity - a.rarity || plainName(a).localeCompare(plainName(b))
const ORDERED_CHARACTERS = [...CHARACTERS].sort(byRarityName)

/** Silver Palace: visão geral, personagens, planejador de times e guias. `path` é o que vem depois de `#/silver-palace/`. */
export default function SilverPalaceSection({ path }: { path: string[] }) {
  const [first, second] = path
  let tab: Tab = 'inicio'
  let page: ReactNode
  let title = 'Silver Palace'
  if (!first) page = <Overview />
  else if (first === 'personagens' && !second) {
    tab = 'personagens'
    title = 'Personagens · Silver Palace'
    page = <CharacterList />
  } else if (first === 'personagens' && Object.hasOwn(CHARACTER_BY_SLUG, second)) {
    tab = 'personagens'
    title = `${plainName(CHARACTER_BY_SLUG[second])} · Silver Palace`
    page = <CharacterPage key={second} c={CHARACTER_BY_SLUG[second]} />
  } else if (first === 'times' && !second) {
    tab = 'times'
    title = 'Times e Reator · Silver Palace'
    page = <TeamPlanner />
  } else if (first === 'guias' && !second) {
    tab = 'guias'
    title = 'Guias · Silver Palace'
    page = <GuideList />
  } else if (first === 'guias' && Object.hasOwn(GUIDE_BY_SLUG, second)) {
    tab = 'guias'
    title = `${GUIDE_BY_SLUG[second].title} · Silver Palace`
    page = <GuidePage key={second} g={GUIDE_BY_SLUG[second]} />
  } else page = <NotFound />

  useEffect(() => {
    document.title = title
  }, [title])
  // cada página nova começa do topo (a troca de seção já faz isso em Root; aqui é a troca dentro do jogo)
  const pathKey = path.join('/')
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector('.pal-mnav a[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathKey])
  const mainRef = useRef<HTMLElement>(null)
  const topRef = useRef<HTMLElement>(null)
  useReveal(mainRef, pathKey, { skip: '.pal-hero, .pal-hero *, .pal-pagehead, .pal-pagehead *, .pal-dossier, .pal-dossier *' })
  useTuckHeader(topRef, '.pal-mnav')
  const [boot, skipBoot] = useBoot('pal:boot', 2300)

  return (
    <div className="pal">
      {boot && <PalaceBoot onSkip={skipBoot} />}
      <span className="hub-progress" aria-hidden />
      <span key={pathKey} className="hub-wipe" aria-hidden />
      <a
        className="hub-skip-link"
        href="#pal-main"
        onClick={(e) => {
          e.preventDefault()
          focusMainContent('pal-main')
        }}
      >
        Pular para o conteúdo
      </a>
      <LaunchStrip />
      {/* brasão: o nome no centro e o menu dividido dos dois lados, simétrico como a fachada de um palácio */}
      <header className="pal-top" ref={topRef}>
        <nav className="pal-crest" aria-label="Silver Palace">
          <ul className="pal-nav left">
            {TABS.slice(0, 2).map((t) => (
              <li key={t.id}>
                <a href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="pal-logo" href={href(GAME)} aria-label="Silver Palace: visão geral">
            <span className="pal-logo-mark" aria-hidden />
            <span className="pal-logo-word">Silver Palace</span>
            <small aria-hidden>Edição do beta</small>
          </a>
          <ul className="pal-nav right">
            {TABS.slice(2).map((t) => (
              <li key={t.id}>
                <a href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
                  {t.label}
                </a>
              </li>
            ))}
            <li>
              <button type="button" className="pal-search-btn" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
                ⌕ Buscar
              </button>
            </li>
            <li>
              <GameSwitcher className="pal-back" current="silver-palace" />
            </li>
          </ul>
        </nav>
        {/* celular: o menu inteiro numa linha que rola de lado, embaixo do nome (o brasão dividido não cabe) */}
        <nav className="pal-mnav" aria-label="Silver Palace (celular)">
          {TABS.map((t) => (
            <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
              {t.label}
            </a>
          ))}
          <button type="button" className="pal-search-btn" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
            ⌕ Buscar
          </button>
          <GameSwitcher className="pal-back" current="silver-palace" label="Jogos" />
        </nav>
      </header>
      <main className="pal-main" id="pal-main" tabIndex={-1} ref={mainRef}>
        <div key={pathKey} className="hub-page">
          {page}
        </div>
      </main>
      <footer className="pal-foot">
        <p>
          Dados do beta fechado "Dichotomy" (2026), resumidos e traduzidos do{' '}
          <a href={`${SOURCE.url}/guides`} target="_blank" rel="noreferrer">
            {SOURCE.name}
          </a>{' '}
          e conferidos em {SOURCE.checked}. Arte dos personagens do site oficial. Silver Palace é da Elementa; este é um projeto de fã, sem afiliação.
        </p>
      </footer>
    </div>
  )
}

/* ------------------------------------------------------------------ peças comuns */

/**
 * Abertura na primeira visita da sessão, como o "NOW LOADING" do site oficial: fundo negro, o brasão dos corvos
 * respirando, o texto que passa de prata a azul e "SILVER PALACE" espaçado embaixo. Depois a noite se abre. Clicar pula.
 */
function PalaceBoot({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="pal-boot" aria-hidden onClick={onSkip}>
      <div className="pal-boot-in">
        <span className="pal-boot-crest" />
        <b>Now Loading</b>
        <small>Silver Palace</small>
        <span className="pal-boot-line" />
      </div>
    </div>
  )
}

/** Partículas de prata que flutuam devagar, como as gotas e brilhos da arte do site oficial. Decorativas. */
const MOTES = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 53 + 11) % 100,
  y: (i * 37 + 23) % 100,
  s: 2 + ((i * 7) % 4),
  d: 7 + ((i * 5) % 9),
  delay: -((i * 1.3) % 9),
  glint: i % 6 === 0,
}))

function Motes() {
  return (
    <span className="pal-motes" aria-hidden>
      {MOTES.map((m, i) => (
        <i
          key={i}
          className={m.glint ? 'is-glint' : undefined}
          style={{ left: `${m.x}%`, top: `${m.y}%`, '--s': `${m.s}px`, '--d': `${m.d}s`, animationDelay: `${m.delay}s` } as CSSProperties}
        />
      ))}
    </span>
  )
}

/** Avatar redondo com o anel na cor do atributo; sem imagem, ficam as iniciais. */
function Avatar({ c, size = 56 }: { c: SpCharacter; size?: number }) {
  const [broken, setBroken] = useState(false)
  useEffect(() => {
    setBroken(false)
  }, [c.slug])
  const initials = plainName(c)
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
  return (
    <span className="pal-avatar" style={{ ...attrStyle(c.attribute), width: size, height: size }} aria-hidden>
      {broken ? <b>{initials}</b> : <img key={c.slug} src={avatarOf(c.slug)} alt="" width={size} height={size} loading="lazy" decoding="async" onError={() => setBroken(true)} />}
    </span>
  )
}

/** Losango, o ornamento do site oficial: marca atributo, item atual do menu e a melhor escolha. */
function Diamond({ color }: { color?: string }) {
  return <span className="pal-diamond" style={color ? ({ '--c': color } as CSSProperties) : undefined} aria-hidden />
}

/** Ajuste fino do enquadramento no arco quando arma, adereço ou mascote deslocam o rosto do personagem. */
const ARCH_FRAME: Record<string, { top?: string; tx?: string; w?: string }> = {
  'captain-kaboom': { top: '-54%', tx: '-66%', w: '240%' },
  alf: { top: '-12%', tx: '-63%', w: '232%' },
  bentham: { top: '-10%', tx: '-57%' },
  lorin: { top: '-4%', tx: '-58%' },
  'red-rose': { top: '-14%', tx: '-54%' },
}

/** Retrato numa janela em arco, como as do palácio: a arte de corpo inteiro, cortada no busto. */
function Arch({ c }: { c: SpCharacter }) {
  const [broken, setBroken] = useState(false)
  const frame = ARCH_FRAME[c.slug]
  const style = frame
    ? ({
        ...(frame.top ? { '--arch-top': frame.top } : {}),
        ...(frame.tx ? { '--arch-tx': frame.tx } : {}),
        ...(frame.w ? { '--arch-w': frame.w } : {}),
      } as CSSProperties)
    : undefined
  return (
    <span className="pal-arch" style={style} aria-hidden>
      {broken ? <b>{plainName(c)[0]}</b> : <img src={artOf(c.slug)} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} />}
    </span>
  )
}

/** Dois retratos redondos sobrepostos, como um par de camafeus, para as sinergias do quarteto. */
function PairFaces({ a, b }: { a: SpCharacter; b: SpCharacter }) {
  return (
    <span className="pal-pair-faces" aria-hidden>
      <img src={avatarOf(a.slug)} alt="" width={36} height={36} loading="lazy" decoding="async" style={attrStyle(a.attribute)} />
      <img src={avatarOf(b.slug)} alt="" width={36} height={36} loading="lazy" decoding="async" style={attrStyle(b.attribute)} />
    </span>
  )
}

/** Etiqueta creme com losangos nas pontas, como "The Raven's Claws" no site oficial. */
function Cartouche({ children }: { children: ReactNode }) {
  return <span className="pal-cartouche">{children}</span>
}

function Stars({ n }: { n: 4 | 5 }) {
  return (
    <span className={`pal-stars r${n}`} role="img" aria-label={`${n} estrelas`}>
      <span aria-hidden>{'★'.repeat(n)}</span>
    </span>
  )
}

/**
 * Título em serifa prateada com o eco fantasma atrás, como os nomes no site oficial (só nos títulos principais).
 * `--len` é o tamanho da palavra mais longa: o CSS usa para o nome caber na largura sem quebrar no meio da palavra.
 */
function EchoTitle({ text, id, className = '' }: { text: string; id?: string; className?: string }) {
  const longest = Math.max(...text.split(/\s+/).map((w) => w.length))
  return (
    <h1 id={id} className={`pal-title ${className}`} data-echo={text} style={{ '--len': longest } as CSSProperties}>
      <span>{text}</span>
    </h1>
  )
}

/** Faixa no alto de todas as páginas do jogo: a data de lançamento e quantos dias faltam. */
function LaunchStrip() {
  const days = daysUntil(SILVER_PALACE_LAUNCH)
  const date = longDate(SILVER_PALACE_LAUNCH)
  const left = countdown(days)
  return (
    <aside className="pal-launch" aria-label="Lançamento">
      <Diamond />
      <p>
        {days > 0 && (
          <>
            Silver Palace lança em <b>{date}</b> no PC, PS5, iOS e Android. <em>{left[0].toUpperCase() + left.slice(1)}.</em>
          </>
        )}
        {days === 0 && (
          <>
            Silver Palace lança <b>hoje, {date}</b>, no PC, PS5, iOS e Android.
          </>
        )}
        {days < 0 && (
          <>
            Silver Palace foi lançado em <b>{date}</b>. Os dados destas páginas ainda são do beta.
          </>
        )}
      </p>
      <Diamond />
    </aside>
  )
}

function BetaNote() {
  return (
    <aside className="pal-note" role="note" aria-label="Aviso sobre os dados">
      <Cartouche>Dados do beta</Cartouche>
      <p>
        Tudo aqui vem dos testes fechados de 2026, principalmente o beta "Dichotomy" (julho a agosto). Habilidades, números, sets e até personagens podem mudar no
        lançamento.
      </p>
    </aside>
  )
}

function LinkList({ links }: { links: ExternalLink[] }) {
  return (
    <ul className="pal-links">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url} target="_blank" rel="noreferrer">
            <b>{l.site}</b>
            <span>{l.what}</span>
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M6 3h7v7M13 3 4 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section className="pal-section" aria-labelledby={id}>
      <h2 id={id} className="pal-h2">
        {title}
      </h2>
      {intro && <p className="pal-intro">{intro}</p>}
      {children}
    </section>
  )
}

function AttrTag({ a }: { a: Attribute }) {
  return (
    <span className="pal-attr" title={`${a}: ${ATTRIBUTES[a].label}`}>
      <Diamond color={ATTRIBUTES[a].color} />
      {a}
    </span>
  )
}

/* ------------------------------------------------------------------ visão geral */

function Overview() {
  const roster = [...CHARACTERS].sort(byRarityName)
  return (
    <>
      <section className="pal-hero" aria-labelledby="pal-hero-title">
        <Motes />
        <div className="pal-hero-art" aria-hidden>
          <img src={artOf('munin')} alt="" decoding="async" fetchPriority="high" />
        </div>
        <div className="pal-hero-text">
          <EchoTitle id="pal-hero-title" text="Silver Palace" className="pal-wordmark" />
          <p className="pal-lead">
            Um RPG de ação da Elementa numa Silvernia vitoriana movida a Silverium. Aqui você encontra a ficha de cada um dos 15 personagens do beta e os sistemas do jogo
            explicados em português.
          </p>
          <div className="pal-actions">
            <a className="pal-btn primary" href={href(GAME, 'personagens')}>
              Ver os personagens
            </a>
            <a className="pal-btn" href={href(GAME, 'times')}>
              Planejar time e Reator
            </a>
            <a className="pal-btn" href={href(GAME, 'guias', 'visao-geral')}>
              Começar pelo básico
            </a>
          </div>
        </div>
      </section>

      <BetaNote />

      <Section id="pal-roster" title="Personagens" intro="Escolha alguém para abrir a ficha: kit, rotação, equipamento e parceiros.">
        <ul className="pal-roster">
          {roster.map((c) => (
            <li key={c.slug}>
              <a href={href(GAME, 'personagens', c.slug)} style={attrStyle(c.attribute)}>
                <Arch c={c} />
                <span>{c.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="pal-attrs"
        title="Atributos e ressonância"
        intro={
          <>
            Cada atributo enche o próprio medidor no inimigo e dispara um efeito quando ele completa.{' '}
            <a href={href(GAME, 'guias', 'ressonancia')}>Como funciona a ressonância</a>
          </>
        }
      >
        <ul className="pal-attrs">
          {(Object.keys(ATTRIBUTES) as Attribute[]).map((a) => {
            const members = CHARACTERS.filter((c) => c.attribute === a)
            return (
              <li key={a} style={attrStyle(a)}>
                <p className="pal-attrs-name">
                  <Diamond color={ATTRIBUTES[a].color} />
                  <b>{a}</b>
                  <span>{ATTRIBUTES[a].label}</span>
                </p>
                <p className="pal-attrs-effect">
                  <i>{ATTRIBUTES[a].effect}.</i> {ATTRIBUTES[a].effectText}
                </p>
                <p className="pal-attrs-who">
                  {members.length
                    ? members.map((c, i) => (
                        <span key={c.slug}>
                          {i > 0 && ', '}
                          <a href={href(GAME, 'personagens', c.slug)}>{c.name}</a>
                        </span>
                      ))
                    : 'Ainda sem personagem jogável.'}
                </p>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section id="pal-guides" title="Guias">
        <GuideRows />
      </Section>
    </>
  )
}

/* ------------------------------------------------------------------ lista de personagens */

type Filter = { attr: Attribute | null; style: CombatStyle | null; identity: keyof typeof IDENTITIES | null; rarity: 4 | 5 | null; q: string }
const EMPTY_FILTER: Filter = { attr: null, style: null, identity: null, rarity: null, q: '' }
const FILTER_KEY = 'sp:filters'

function loadFilter(): Filter {
  try {
    const raw = sessionStorage.getItem(FILTER_KEY)
    if (!raw) return EMPTY_FILTER
    return { ...EMPTY_FILTER, ...JSON.parse(raw) }
  } catch {
    return EMPTY_FILTER
  }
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
    return CHARACTERS.filter(
      (c) =>
        (!f.attr || c.attribute === f.attr) &&
        (!f.style || c.style === f.style) &&
        (!f.identity || c.identity === f.identity) &&
        (!f.rarity || c.rarity === f.rarity) &&
        (!q || normSearch(`${c.name} ${c.epithet} ${c.faction} ${c.weapon} ${c.attribute} ${STYLES[c.style].label}`).includes(q)),
    ).sort(byRarityName)
  }, [f])
  const attrs = (Object.keys(ATTRIBUTES) as Attribute[]).filter((a) => CHARACTERS.some((c) => c.attribute === a))
  const identities = (Object.keys(IDENTITIES) as (keyof typeof IDENTITIES)[]).filter((id) => CHARACTERS.some((c) => c.identity === id))
  return (
    <>
      <header className="pal-pagehead">
        <EchoTitle text="Personagens" />
        <p className="pal-lead">Os 15 personagens jogáveis do beta. Abra uma ficha para ver o kit, a rotação, o melhor equipamento e com quem cada um combina.</p>
      </header>
      <BetaNote />
      <div className="pal-filters" role="group" aria-label="Filtros">
        <div className="pal-filter">
          <span>Busca</span>
          <div>
            <input
              className="pal-search"
              type="search"
              placeholder="Nome, epíteto, facção ou arma…"
              value={f.q}
              onChange={(e) => setF({ ...f, q: e.target.value })}
              aria-label="Buscar personagem"
            />
          </div>
        </div>
        <FilterRow label="Atributo" value={f.attr} options={attrs.map((a) => [a, a])} onChange={(attr) => setF({ ...f, attr })} />
        <FilterRow
          label="Estilo"
          value={f.style}
          options={(Object.keys(STYLES) as CombatStyle[]).map((s) => [s, STYLES[s].label])}
          onChange={(style) => setF({ ...f, style })}
        />
        <FilterRow
          label="Identidade"
          value={f.identity}
          options={identities.map((id) => [id, IDENTITIES[id].label])}
          onChange={(identity) => setF({ ...f, identity })}
        />
        <FilterRow
          label="Raridade"
          value={f.rarity}
          options={[
            [5, '5 estrelas'],
            [4, '4 estrelas'],
          ]}
          onChange={(rarity) => setF({ ...f, rarity })}
        />
      </div>
      <p className="pal-count" aria-live="polite">
        {list.length} {list.length === 1 ? 'personagem' : 'personagens'}
        {(f.attr || f.style || f.identity || f.rarity || f.q.trim()) && (
          <button type="button" className="pal-clear-btn" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        )}
      </p>
      {list.length ? (
        <ul className="pal-cards">
          {list.map((c) => (
            <li key={c.slug}>
              <CharCard c={c} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="pal-empty">
          Nenhum personagem com esses filtros.{' '}
          <button type="button" onClick={() => setF(EMPTY_FILTER)}>
            Limpar filtros
          </button>
        </p>
      )}
      <Section id="pal-more" title="Outras páginas sobre o elenco">
        <LinkList links={ROSTER_LINKS} />
      </Section>
    </>
  )
}

function CharCard({ c }: { c: SpCharacter }) {
  return (
    <a className="pal-card" href={href(GAME, 'personagens', c.slug)} style={attrStyle(c.attribute)}>
      <Arch c={c} />
      <span className="pal-card-text">
        <b>{c.name}</b>
        <i>{c.epithet}</i>
        <span className="pal-card-meta">
          <Stars n={c.rarity} />
          <AttrTag a={c.attribute} />
          <span>{STYLES[c.style].label}</span>
        </span>
      </span>
    </a>
  )
}

function FilterRow<T extends string | number>({ label, value, options, onChange }: { label: string; value: T | null; options: [T, string][]; onChange: (v: T | null) => void }) {
  const labelId = `pal-filter-${label.toLowerCase().replace(/[^a-z0-9]/g, '')}`
  return (
    <div className="pal-filter" role="group" aria-labelledby={labelId}>
      <span id={labelId}>{label}</span>
      <div>
        <button type="button" aria-pressed={value === null} onClick={() => onChange(null)}>
          Todos
        </button>
        {options.map(([v, l]) => (
          <button key={String(v)} type="button" aria-pressed={value === v} onClick={() => onChange(value === v ? null : v)}>
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ ficha do personagem */

function CharacterPage({ c }: { c: SpCharacter }) {
  const idx = ORDERED_CHARACTERS.indexOf(c)
  const prev = ORDERED_CHARACTERS[(idx - 1 + ORDERED_CHARACTERS.length) % ORDERED_CHARACTERS.length]
  const next = ORDERED_CHARACTERS[(idx + 1) % ORDERED_CHARACTERS.length]
  const twin = c.sameKitAs ? CHARACTER_BY_SLUG[c.sameKitAs] : CHARACTERS.find((o) => o.sameKitAs === c.slug)
  return (
    <article className="pal-char" style={attrStyle(c.attribute)}>
      <nav className="pal-crumbs" aria-label="Caminho">
        <a href={href(GAME, 'personagens')}>Personagens</a>
        <span aria-hidden>/</span>
        <span aria-current="page">{c.name}</span>
      </nav>

      <header className="pal-dossier">
        <div className="pal-dossier-art" aria-hidden>
          <span className="pal-reticle" />
          <img src={artOf(c.slug)} alt="" decoding="async" fetchPriority="high" />
        </div>
        <div className="pal-dossier-text">
          <p className="pal-role">
            {c.role}, {c.faction}
          </p>
          <EchoTitle text={c.name} className="pal-name" />
          <Cartouche>{c.epithet}</Cartouche>
          <p className="pal-tags">
            <Stars n={c.rarity} />
            <AttrTag a={c.attribute} />
            <span title={STYLES[c.style].text}>{STYLES[c.style].label}</span>
            <span title={IDENTITIES[c.identity].text}>{IDENTITIES[c.identity].label}</span>
            <span>{c.weapon}</span>
          </p>
          <p className="pal-verdict">{c.verdict}</p>
          <dl className="pal-facts">
            <div>
              <dt>HP no nível 80</dt>
              <dd>{c.stats.hp.toLocaleString('pt-BR')}</dd>
            </div>
            <div>
              <dt>ATK</dt>
              <dd>{c.stats.atk.toLocaleString('pt-BR')}</dd>
            </div>
            <div>
              <dt>DEF</dt>
              <dd>{c.stats.def.toLocaleString('pt-BR')}</dd>
            </div>
            <div>
              <dt>Dificuldade</dt>
              <dd>{c.difficulty}</dd>
            </div>
            <div>
              <dt>Em campo</dt>
              <dd>{c.fieldTime}</dd>
            </div>
          </dl>
        </div>
      </header>

      <BetaNote />

      {twin && (
        <p className="pal-aside">
          {c.name} e <a href={href(GAME, 'personagens', twin.slug)}>{twin.name}</a> são as duas versões do Detetive: mesmo kit e mesmos stats base, com multiplicadores diferentes.
          Você escolhe uma no início do jogo.
        </p>
      )}

      <Section id="sec-play" title="Como jogar" intro={c.howTo}>
        <p className="pal-resource">
          Recurso: <b>{c.resource}</b>
        </p>
        <ol className="pal-steps">
          {c.rotation.map(([what, why], i) => (
            <li key={what}>
              <span className="pal-numeral" aria-hidden>
                {ROMAN[i]}
              </span>
              <b>{what}</b>
              <span>{why}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="sec-skills" title="Habilidades">
        <ul className="pal-skills">
          {c.skills.map((s) => (
            <li key={s.name}>
              <p className="pal-skill-kind">{SKILL_KINDS[s.kind]}</p>
              <h3>{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="sec-build"
        title="Build"
        intro={
          <>
            Implementos e Epifania têm stats fixos, então o set é escolhido uma vez. <a href={href(GAME, 'guias', 'equipamentos')}>Como funciona o equipamento</a>
          </>
        }
      >
        <div className="pal-build">
          <GearColumn title="Implementos" note="set de 4 peças" picks={c.implementsPicks} table={IMPLEMENTS} />
          <GearColumn title="Epifania" note="uma por personagem" picks={c.epiphanyPicks} table={EPIPHANIES} />
        </div>
      </Section>

      <Section id="sec-team" title="No time">
        <div className="pal-pros">
          <div>
            <h3>Pontos fortes</h3>
            <ul>
              {c.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Pontos fracos</h3>
            <ul>
              {c.weaknesses.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
        <h3 className="pal-h3">Combina bem com</h3>
        <PairList pairs={c.partners} />
        {c.avoid?.length ? (
          <>
            <h3 className="pal-h3">Combina mal com</h3>
            <PairList pairs={c.avoid} bad />
          </>
        ) : null}
      </Section>

      <Section id="sec-psy" title="Psyches" intro="As seis melhorias desbloqueadas com cópias do personagem, na ordem.">
        <ol className="pal-psy">
          {c.psyches.map(([name, text], i) => (
            <li key={name}>
              <span className="pal-numeral" aria-hidden>
                {ROMAN[i]}
              </span>
              <b>{name}</b>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="sec-about" title="Quem é">
        <p className="pal-about">{c.about}</p>
      </Section>

      <Section
        id="sec-links"
        title={`Outras páginas sobre ${c.name}`}
        intro="Sites de guias em inglês. Todos usam dados dos betas fechados e às vezes discordam entre si, então confira a data de cada página."
      >
        <LinkList links={CHARACTER_LINKS[c.slug] ?? []} />
      </Section>

      <nav className="pal-pager" aria-label="Outros personagens">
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

function GearColumn({ title, note, picks, table }: { title: string; note: string; picks: GearPick[]; table: Record<string, GearInfo> }) {
  return (
    <div className="pal-gear">
      <h3>
        {title} <span>{note}</span>
      </h3>
      <ul>
        {picks.map((p) => {
          const info = table[p.name]
          return (
            <li key={p.name} className={p.best ? 'best' : undefined}>
              <p className="pal-gear-name">
                {p.best && <Diamond color="var(--pal-gilt)" />}
                <b>{p.name}</b>
                {p.best ? <em>Melhor escolha</em> : <em>Alternativa</em>}
                {info?.level ? <small>nível {info.level}</small> : null}
              </p>
              {info && (
                <p className="pal-gear-effect">
                  <span>{info.main}.</span> {info.effect}
                </p>
              )}
              <p className="pal-gear-why">{p.why}</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function PairList({ pairs, bad }: { pairs: { slug: string; why: string }[]; bad?: boolean }) {
  return (
    <ul className={`pal-pairs${bad ? ' bad' : ''}`}>
      {pairs.map((p) => {
        const o = CHARACTER_BY_SLUG[p.slug]
        if (!o) return null
        return (
          <li key={p.slug}>
            <a href={href(GAME, 'personagens', o.slug)}>
              <Avatar c={o} size={48} />
              <span>
                <b>{o.name}</b>
                <span>{p.why}</span>
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/* ------------------------------------------------------------------ guias */

/** Os guias como o sumário de um livro: capítulo em algarismo romano, título, pontilhado até o tempo de leitura. */
function GuideRows() {
  return (
    <ol className="pal-guides">
      {GUIDES.map((g, i) => (
        <li key={g.slug}>
          <a href={href(GAME, 'guias', g.slug)}>
            <span className="pal-guides-n" aria-hidden>
              {ROMAN[i]}
            </span>
            <b>{g.title}</b>
            <span className="pal-guides-dots" aria-hidden />
            <small>{g.minutes} min</small>
            <span className="pal-guides-sum">{g.summary}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

function GuideList() {
  return (
    <>
      <header className="pal-pagehead">
        <EchoTitle text="Guias" />
        <p className="pal-lead">Os sistemas do jogo explicados em português, do básico ao gacha.</p>
      </header>
      <GuideRows />
    </>
  )
}

function jumpToPal(e: MouseEvent, id: string) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

const SP_USERS_BY_GEAR = (() => {
  const map = new Map<string, SpCharacter[]>()
  for (const ch of ORDERED_CHARACTERS) {
    const names = new Set<string>([...ch.implementsPicks.map((p) => p.name), ...ch.epiphanyPicks.map((p) => p.name)])
    for (const n of names) {
      const arr = map.get(n) ?? []
      arr.push(ch)
      map.set(n, arr)
    }
  }
  return map
})()

interface SpCatalogEntry {
  name: string
  kind: 'implement' | 'epiphany'
  info: GearInfo
}

const SP_GEAR_CATALOG: SpCatalogEntry[] = [
  ...Object.entries(IMPLEMENTS).map(([name, info]) => ({ name, kind: 'implement' as const, info })),
  ...Object.entries(EPIPHANIES).map(([name, info]) => ({ name, kind: 'epiphany' as const, info })),
]

function GearCatalog() {
  const [kind, setKind] = useState<'all' | 'implement' | 'epiphany'>('all')
  const [q, setQ] = useState(() => takePrefillSearch('#/silver-palace/guias/equipamentos') ?? '')
  const list = useMemo(() => {
    const term = normSearch(q)
    return SP_GEAR_CATALOG.filter((item) => {
      if (kind !== 'all' && item.kind !== kind) return false
      if (!term) return true
      const users = SP_USERS_BY_GEAR.get(item.name) ?? []
      const hay = normSearch(`${item.name} ${item.info.main} ${item.info.effect}`)
      return hay.includes(term) || users.some((u) => normSearch(plainName(u)).includes(term))
    })
  }, [kind, q])

  return (
    <section id="pal-sec-catalog" className="pal-block pal-gcat" aria-labelledby="pal-gcat-title">
      <h2 id="pal-gcat-title" className="pal-h2">
        Catálogo completo de Implementos ({Object.keys(IMPLEMENTS).length}) e Epifanias ({Object.keys(EPIPHANIES).length})
      </h2>
      <p>Filtre por tipo, efeito ou pelo nome de um personagem para ver quais conjuntos e Epifanias combinam com o seu elenco.</p>
      <div className="pal-gcat-bar" role="group" aria-label="Filtrar equipamentos de Silver Palace">
        <div className="pal-gcat-tabs" role="group" aria-label="Categoria">
          {(
            [
              ['all', `Todos (${SP_GEAR_CATALOG.length})`],
              ['implement', `Implementos (${Object.keys(IMPLEMENTS).length})`],
              ['epiphany', `Epifanias (${Object.keys(EPIPHANIES).length})`],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" aria-pressed={kind === id} onClick={() => setKind(id)}>
              {label}
            </button>
          ))}
        </div>
        <input
          className="pal-search"
          type="search"
          placeholder="Buscar nome, stat, efeito ou personagem…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar Implementos e Epifanias"
        />
        {(kind !== 'all' || q.trim()) && (
          <button
            type="button"
            className="pal-clear-btn"
            onClick={() => {
              setKind('all')
              setQ('')
            }}
          >
            Limpar
          </button>
        )}
      </div>
      {list.length ? (
        <ul className="pal-gcat-grid">
          {list.map((item) => {
            const users = SP_USERS_BY_GEAR.get(item.name) ?? []
            return (
              <li key={`${item.kind}:${item.name}`} className="pal-gcat-card">
                <div className="pal-gcat-head">
                  <b>{item.name}</b>
                  <span className="pal-gcat-kind">{item.kind === 'implement' ? 'Implemento 4p' : `Epifania${item.info.level ? ` · nv. ${item.info.level}` : ''}`}</span>
                </div>
                <p className="pal-gcat-main">{item.info.main}</p>
                <p className="pal-gcat-eff">{item.info.effect}</p>
                {users.length > 0 && (
                  <div className="pal-gcat-who">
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
      ) : (
        <p className="pal-empty">Nenhum Implemento ou Epifania encontrado para esse filtro.</p>
      )}
    </section>
  )
}

/* ------------------------------------------------------------------ planejador de times e Reator */

const SP_TEAM_PRESETS: { label: string; slots: (string | null)[]; reactors: ReactorSlotCount[] }[] = [
  { label: 'Núcleo Glacies (Bentham)', slots: ['bentham', 'argos', 'gratia', 'gucia'], reactors: [3, 3, 0, 0] },
  { label: 'Núcleo Ignis ("Cinderella")', slots: ['cinderella', 'red-rose', 'alf', 'firtho'], reactors: [3, 3, 0, 0] },
  { label: 'Núcleo Fulmen (Rex)', slots: ['rex', 'grimm', 'lorin', 'gucia'], reactors: [3, 0, 0, 3] },
  { label: 'Núcleo Gravitas (Hugin)', slots: ['hugin', 'captain-kaboom', 'argos', 'gratia'], reactors: [3, 0, 3, 0] },
]

const SP_PLANNER_KEY = 'sp:team-planner'

function loadSpPlanner(): { slots: (string | null)[]; reactors: ReactorSlotCount[] } {
  try {
    const raw = sessionStorage.getItem(SP_PLANNER_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as { slots?: unknown; reactors?: unknown }
      if (Array.isArray(parsed.slots) && parsed.slots.length === 4 && Array.isArray(parsed.reactors) && parsed.reactors.length === 4) {
        return {
          slots: parsed.slots.map((s) => (typeof s === 'string' && CHARACTER_BY_SLUG[s] ? s : null)),
          reactors: parsed.reactors.map((n) => (n === 1 || n === 2 || n === 3 ? n : 0) as ReactorSlotCount),
        }
      }
    }
  } catch {
    /* usa preset padrão */
  }
  return { slots: [...SP_TEAM_PRESETS[0].slots], reactors: [...SP_TEAM_PRESETS[0].reactors] }
}

function TeamPlanner() {
  const initial = useMemo(() => loadSpPlanner(), [])
  const [slots, setSlots] = useState<(string | null)[]>(initial.slots)
  const [reactors, setReactors] = useState<ReactorSlotCount[]>(initial.reactors)

  useEffect(() => {
    try {
      sessionStorage.setItem(SP_PLANNER_KEY, JSON.stringify({ slots, reactors }))
    } catch {
      /* sem armazenamento */
    }
  }, [slots, reactors])

  const analysis = useMemo(() => analyzeSilverPalaceTeam(slots, reactors), [slots, reactors])
  const chosenSet = useMemo(() => new Set(slots.filter((s): s is string => Boolean(s))), [slots])

  const setSlot = (idx: number, slug: string) => {
    const nextSlots = [...slots]
    const nextReactors = [...reactors]
    if (!slug) {
      nextSlots[idx] = null
      nextReactors[idx] = 0
      setSlots(nextSlots)
      setReactors(nextReactors)
      return
    }
    const dup = nextSlots.findIndex((s, i) => i !== idx && s === slug)
    if (dup >= 0) {
      const prevSlug = nextSlots[idx]
      const prevR = nextReactors[idx]
      nextSlots[dup] = prevSlug
      nextReactors[dup] = prevR
      nextSlots[idx] = slug
      nextReactors[idx] = reactors[dup]
    } else {
      nextSlots[idx] = slug
    }
    setSlots(nextSlots)
    setReactors(nextReactors)
  }

  const setReactor = (idx: number, count: ReactorSlotCount) => {
    const next = [...reactors]
    next[idx] = count
    setReactors(next)
  }

  const reactorPct = Math.min(100, Math.round((analysis.reactorTotal / REACTOR_POWER_CAP) * 100))

  return (
    <>
      <header className="pal-pagehead">
        <EchoTitle text="Times e Reator" />
        <p className="pal-lead">
          Planeje seu quarteto de Silvernia: teste alinhamento de Atributo de Reator, sinergias e conflitos entre personagens e distribua o limite de {REACTOR_POWER_CAP} pontos
          de Poder do Reator (1 + 2 + 4 = 7 por Reator completo).
        </p>
      </header>
      <BetaNote />

      <div className="pal-presets" role="group" aria-label="Núcleos prontos">
        <span className="pal-presets-label">Núcleos do beta:</span>
        {SP_TEAM_PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className="pal-preset-btn"
            onClick={() => {
              setSlots([...p.slots])
              setReactors([...p.reactors])
            }}
          >
            {p.label}
          </button>
        ))}
        <button
          type="button"
          className="pal-preset-btn accent"
          onClick={() => setReactors(suggestReactorSplit(slots))}
          title="Distribui automaticamente os 14 pontos priorizando DPS e buffer de kit base"
        >
          Auto-distribuir Reator (14 pts)
        </button>
        <button
          type="button"
          className="pal-clear-btn"
          style={{ marginLeft: 0 }}
          onClick={() => {
            setSlots([null, null, null, null])
            setReactors([0, 0, 0, 0])
          }}
        >
          Limpar
        </button>
      </div>

      <section className={`pal-reactor-bar${analysis.reactorOver ? ' is-over' : ''}`} aria-label="Orçamento de Poder do Reator">
        <div className="pal-reactor-top">
          <div>
            <b>Orçamento de Poder do Reator</b>
            <small>1º Catalisador = 1 pt · 2º = +2 pts (3) · 3º = +4 pts (7) · Limite do time: {REACTOR_POWER_CAP} pts</small>
          </div>
          <span className="pal-reactor-total">
            <strong>{analysis.reactorTotal}</strong> / {REACTOR_POWER_CAP} pts
            {analysis.reactorOver ? (
              <em> ({Math.abs(analysis.reactorRemaining)} acima do limite!)</em>
            ) : (
              <em> ({analysis.reactorRemaining} livre{analysis.reactorRemaining === 1 ? '' : 's'})</em>
            )}
          </span>
        </div>
        <div className="pal-reactor-meter" aria-hidden>
          <i style={{ width: `${reactorPct}%` }} />
        </div>
      </section>

      <div className="pal-tp-slots">
        {[0, 1, 2, 3].map((idx) => {
          const slug = slots[idx]
          const ch = slug ? CHARACTER_BY_SLUG[slug] : null
          const catCount = ch ? reactors[idx] : 0
          const cost = analysis.reactorCosts[idx]
          return (
            <div key={idx} className="pal-tp-slot" style={ch ? attrStyle(ch.attribute) : undefined}>
              <div className="pal-tp-slot-head">
                <span className="pal-tp-numeral">{ROMAN[idx]}</span>
                {ch && (
                  <button type="button" className="pal-tp-rm" onClick={() => setSlot(idx, '')} aria-label={`Remover ${plainName(ch)} do espaço ${idx + 1}`}>
                    ✕
                  </button>
                )}
              </div>

              {ch ? (
                <a className="pal-tp-char" href={href(GAME, 'personagens', ch.slug)}>
                  <Avatar c={ch} size={52} />
                  <span>
                    <b>{ch.name}</b>
                    <small className="pal-tp-meta">
                      <AttrTag a={ch.attribute} /> · {STYLES[ch.style].label}
                    </small>
                  </span>
                </a>
              ) : (
                <div className="pal-tp-empty">Espaço vazio</div>
              )}

              <select
                className="pal-tp-select"
                aria-label={`Personagem no espaço ${idx + 1}`}
                value={slug ?? ''}
                onChange={(e) => setSlot(idx, e.target.value)}
              >
                <option value="">Selecionar personagem…</option>
                {ORDERED_CHARACTERS.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name} ({c.rarity}★ · {c.attribute} · {STYLES[c.style].label}){chosenSet.has(c.slug) && c.slug !== slug ? ' · trocar' : ''}
                  </option>
                ))}
              </select>

              <div className="pal-tp-reactor" role="group" aria-label={`Catalisadores no Reator do espaço ${idx + 1}`}>
                <span className="pal-tp-rlabel">
                  Reator: <b>{cost} pt{cost === 1 ? '' : 's'}</b>
                </span>
                <div className="pal-tp-rbtns">
                  {([0, 1, 2, 3] as ReactorSlotCount[]).map((n) => (
                    <button
                      key={n}
                      type="button"
                      disabled={!ch}
                      aria-pressed={catCount === n}
                      onClick={() => setReactor(idx, n)}
                      title={`${n} Catalisador${n === 1 ? '' : 'es'} (${reactorPowerCost(n)} pt${reactorPowerCost(n) === 1 ? '' : 's'})`}
                    >
                      {n === 0 ? '0' : ROMAN[n - 1]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {analysis.members.length > 0 && (
        <div className="pal-tp-report">
          <section className="pal-tp-panel" aria-labelledby="pal-tp-diag">
            <h2 id="pal-tp-diag" className="pal-h2">
              Alinhamento e papéis
            </h2>
            <div className="pal-tp-attrs">
              {analysis.attributeCounts.map(({ attribute, count }) => (
                <span key={attribute} className="pal-tp-attr-pill" style={attrStyle(attribute)}>
                  <AttrTag a={attribute} />
                  <em>
                    ×{count} · {ATTRIBUTES[attribute].effect}
                  </em>
                </span>
              ))}
            </div>
            <ul className="pal-tp-checks">
              {analysis.checks.map((c) => (
                <li key={c.title} className={`is-${c.kind}`}>
                  <b>{c.title}</b>
                  <span>{c.detail}</span>
                </li>
              ))}
            </ul>
            {analysis.baseBuffers.length > 0 && (
              <div className="pal-tp-buffers">
                <h3>Buffs ativos na janela de 40 s (kit base)</h3>
                <ul>
                  {analysis.baseBuffers.map(({ char, buff }) => (
                    <li key={char.slug}>
                      <b>{char.name}:</b> {buff}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="pal-tp-panel" aria-labelledby="pal-tp-syn">
            <h2 id="pal-tp-syn" className="pal-h2">
              Sinergias e conflitos do quarteto
            </h2>
            {analysis.synergies.length > 0 ? (
              <ul className="pal-tp-pairs">
                {analysis.synergies.map((s) => (
                  <li key={`${s.from.slug}-${s.to.slug}`}>
                    <PairFaces a={s.from} b={s.to} />
                    <div>
                      <b>
                        {s.from.name} <i aria-hidden>◆</i>
                        <span className="sr-only">e</span> {s.to.name}
                      </b>
                      <span>{s.why}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pal-tp-muted">Nenhuma sinergia direta catalogada entre os membros selecionados ainda.</p>
            )}

            {analysis.conflicts.length > 0 && (
              <>
                <h3 className="pal-tp-warn-h">Atenção: combinações com atrito</h3>
                <ul className="pal-tp-pairs is-bad">
                  {analysis.conflicts.map((c) => (
                    <li key={`${c.from.slug}-${c.to.slug}`}>
                      <PairFaces a={c.from} b={c.to} />
                      <div>
                        <b>
                          {c.from.name} × {c.to.name}
                        </b>
                        <span>{c.why}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </div>
      )}

      <p className="pal-src">
        Quer entender a janela de 40 segundos, os 6 equipamentos de mesmo Atributo de Reator e a matemática do limite de 14 pontos?{' '}
        <a href={href(GAME, 'guias', 'montagem-de-time')}>Ler o guia completo de Montagem de time →</a>
      </p>
    </>
  )
}

function renderPalRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) =>
    tok.kind === 'link' && tok.href ? (
      <a key={i} className="pal-ref" href={tok.href}>
        {tok.value}
      </a>
    ) : tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderPalRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderPalRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="pal-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    ),
  )
}

function formatPalRich(text: string): ReactNode {
  const tokens = parseRichTokens(text)
  if (tokens.length === 1 && tokens[0].kind === 'text') return text
  return renderPalRichNodes(tokens)
}

const PAL_CALLOUT_LABELS: Record<GuideCallout['kind'], string> = {
  tip: 'Nota de campo',
  warn: 'Atenção · armadilha comum',
  example: 'Na prática',
}

function GuidePage({ g }: { g: Guide }) {
  const idx = GUIDES.indexOf(g)
  const prev = GUIDES[idx - 1]
  const next = GUIDES[idx + 1]
  const tocItems = [
    ...g.blocks.map((b, i) => (b.h ? { id: `pal-sec-${i}`, label: b.h } : null)).filter((x): x is { id: string; label: string } => Boolean(x)),
    ...(g.slug === 'equipamentos' ? [{ id: 'pal-sec-catalog', label: 'Catálogo de Implementos e Epifanias' }] : []),
  ]
  return (
    <article className="pal-guide">
      <nav className="pal-crumbs" aria-label="Caminho">
        <a href={href(GAME, 'guias')}>Guias</a>
        <span aria-hidden>/</span>
        <span aria-current="page">{g.title}</span>
      </nav>
      <header className="pal-pagehead">
        <h1 className="pal-plain-title">{g.title}</h1>
        <p className="pal-lead">{g.summary}</p>
        <p className="pal-meta">
          {g.tag} · ~{g.minutes} min de leitura
        </p>
      </header>
      {g.highlights.length > 0 && (
        <ul className="pal-highlights" aria-label="Números-chave deste guia">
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
        <nav className="pal-toc" aria-label="Neste guia">
          <p>Neste guia</p>
          <ol>
            {tocItems.map((it) => (
              <li key={it.id}>
                <a href={`#/silver-palace/guias/${g.slug}`} onClick={(e) => jumpToPal(e, it.id)}>
                  {it.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      {g.blocks.map((b, i) => (
        <section key={b.h ?? i} id={`pal-sec-${i}`} className="pal-block">
          {b.h && <h2 className="pal-h2">{b.h}</h2>}
          {b.p?.map((t) => (
            <p key={t.slice(0, 48)}>{formatPalRich(t)}</p>
          ))}
          {b.steps && b.steps.length > 0 && (
            <ol className="pal-steps pal-guide-steps">
              {b.steps.map((st, si) => (
                <li key={st.title}>
                  <span className="pal-numeral" aria-hidden>
                    {ROMAN[si] ?? String(si + 1)}
                  </span>
                  <b>{st.title}</b>
                  <span>{formatPalRich(st.text)}</span>
                </li>
              ))}
            </ol>
          )}
          {b.table && (
            <div className="pal-table-wrap">
              <table className="pal-table">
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
                            {formatPalRich(cell)}
                          </th>
                        ) : (
                          <td key={j}>{formatPalRich(cell)}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {b.table.caption && <p className="pal-table-cap">{formatPalRich(b.table.caption)}</p>}
            </div>
          )}
          {b.compare && (
            <div className="pal-compare" aria-label={b.compare.title ?? 'Comparação'}>
              {b.compare.title && (
                <h3 className="pal-compare-title">
                  <Diamond color="var(--pal-gilt)" />
                  {b.compare.title}
                </h3>
              )}
              <div className="pal-compare-grid">
                {[b.compare.left, b.compare.right].map((side, ci) => (
                  <div key={side.label} className={`pal-compare-col ${ci === 1 ? 'is-alt' : ''}`}>
                    <div className="pal-compare-head">
                      <b>{side.label}</b>
                      {side.badge && <span className="pal-compare-badge">{side.badge}</span>}
                    </div>
                    <ul>
                      {side.points.map((pt) => (
                        <li key={pt.slice(0, 48)}>{formatPalRich(pt)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {b.compare.verdict && (
                <p className="pal-compare-verdict">
                  <span>Veredito</span> {formatPalRich(b.compare.verdict)}
                </p>
              )}
            </div>
          )}
          {b.list && (
            <ul className="pal-list">
              {b.list.map((t) => (
                <li key={t.slice(0, 48)}>{formatPalRich(t)}</li>
              ))}
            </ul>
          )}
          {b.callouts &&
            b.callouts.map((c) => (
              <aside key={c.title} className={`pal-callout is-${c.kind}`} aria-label={c.title}>
                <p className="pal-callout-tag">
                  <Diamond color={c.kind === 'warn' ? '#e57c6a' : c.kind === 'example' ? '#7fd6ff' : 'var(--pal-gilt)'} />
                  {PAL_CALLOUT_LABELS[c.kind]}
                </p>
                <h3>{c.title}</h3>
                {c.p.map((cp) => (
                  <p key={cp.slice(0, 48)}>{formatPalRich(cp)}</p>
                ))}
                {c.list && (
                  <ul className="pal-list">
                    {c.list.map((item) => (
                      <li key={item.slice(0, 48)}>{formatPalRich(item)}</li>
                    ))}
                  </ul>
                )}
              </aside>
            ))}
          {b.qa && b.qa.length > 0 && (
            <div className="pal-qa" aria-label="Dúvidas frequentes">
              <p className="pal-qa-head">Dúvidas específicas e casos de borda</p>
              {b.qa.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{formatPalRich(item.a)}</p>
                </details>
              ))}
            </div>
          )}
          {b.links && b.links.length > 0 && (
            <ul className="pal-guide-links" aria-label="Links relacionados">
              {b.links.map((lk) => (
                <li key={lk.to}>
                  <a href={lk.to}>
                    <b>{lk.label}</b>
                    {lk.note && <small>{lk.note}</small>}
                    <span aria-hidden>→</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {g.slug === 'equipamentos' && <GearCatalog />}
      <div style={{ margin: '20px 0 6px' }}>
        <button type="button" className="pal-clear-btn" style={{ marginLeft: 0 }} onClick={scrollToTop}>
          ↑ Voltar ao topo
        </button>
      </div>
      <p className="pal-src">
        Baseado em{' '}
        <a href={`${SOURCE.url}${g.source}`} target="_blank" rel="noreferrer">
          {SOURCE.name}
        </a>
        , resumido e traduzido.
      </p>
      <nav className="pal-pager" aria-label="Outros guias">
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
              <small>Próximo</small>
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
    <header className="pal-pagehead">
      <h1 className="pal-plain-title">Página não encontrada</h1>
      <p className="pal-lead">
        Esse endereço não existe. Volte para a <a href={href(GAME)}>visão geral</a> ou veja os <a href={href(GAME, 'personagens')}>personagens</a>.
      </p>
    </header>
  )
}
