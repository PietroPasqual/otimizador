import { type CSSProperties, type MouseEvent, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { openGlobalSearch } from '../../../hub/GlobalSearch'
import { href } from '../../../hub/route'
import { GameSwitcher } from '../../../hub/GameSwitcher'
import { focusMainContent, normSearch, parseRichTokens, scrollToTop, takePrefillSearch } from '../../../hub/text'
import {
  GEAR_BY_NAME,
  GEAR_SETS,
  GEAR_SLOT_LABELS,
  type GearSetInfo,
  gearImageOf,
  WEAPON_BY_NAME,
  WEAPONS_CATALOG,
  weaponImageOf,
  weaponTypeImageOf,
} from '../equipment'
import { GUIDE_BY_SLUG, GUIDES, type Guide, type GuideCallout } from '../guides'
import {
  ATTRS,
  CLASS_IDS,
  CLASSES,
  type ClassId,
  CURRENT_VERSION,
  ELEMENT_IDS,
  ELEMENTS,
  type ElementId,
  ENDFIELD_LAUNCH,
  SKILLS,
  SOURCE,
  WEAPONS,
  type WeaponId,
} from '../meta'
import { type EfOperator, type GearSet, OPERATOR_BY_SLUG, OPERATORS } from '../operators'
import { analyzeEndfieldTeam } from '../teamAnalyzer'
import { type EfTeam, STARTER_TEAMS, TEAM_BY_NAME, TEAMS, teamsOf } from '../teams'
import { FactoryPlanner } from './FactoryPlanner'
import { useBoot, usePointerTilt, useReveal, useTuckHeader } from './motion'
import './endfield.css'
import './endfield-skin.css'

/*
 * Páginas de Arknights: Endfield, no visual do site oficial: fundo claro com linhas de relevo e grade de pontos,
 * blocos amarelo-neon, texto preto, rótulos de painel ("// OPERADORES", "01 / 34") e cartões brancos com a barra da
 * raridade e os ícones de classe e elemento. As classes são `ef-*` e o CSS vem junto com esta parte do site.
 */

const GAME = 'endfield'
const BASE = import.meta.env?.BASE_URL ?? '/'

/** arte oficial (scripts/fetch-endfield-images.py) */
const portraitOf = (slug: string) => `${BASE}endfield/operators/${slug}.webp`
/** plano médio do operador recortado da splash art (scripts/fetch-endfield-images.py), para onde ele aparece grande */
const splashOf = (slug: string, card?: boolean) => `${BASE}endfield/splash/${slug}${card ? '-card' : ''}.webp`
const iconOf = (id: string) => `${BASE}endfield/icons/${id}.webp`

type Tab = 'inicio' | 'operadores' | 'times' | 'fabricas' | 'guias'

const TABS: { id: Tab; label: string; to: string }[] = [
  { id: 'inicio', label: 'Visão geral', to: href(GAME) },
  { id: 'operadores', label: 'Operadores', to: href(GAME, 'operadores') },
  { id: 'times', label: 'Times', to: href(GAME, 'times') },
  { id: 'fabricas', label: 'Fábricas AIC', to: href(GAME, 'fabricas') },
  { id: 'guias', label: 'Guias', to: href(GAME, 'guias') },
]

const WEAPON_FILTER_IDS: Exclude<WeaponId, 'funnel'>[] = ['sword', 'great-sword', 'polearm', 'handcannon', 'arts-unit']

const elStyle = (e: ElementId) => ({ '--el': ELEMENTS[e].color }) as CSSProperties
const pad = (n: number) => String(n).padStart(2, '0')
const launchText = (() => {
  const [y, m, d] = ENDFIELD_LAUNCH.split('-')
  return `${d}/${m}/${y}`
})()

function sessionSet(k: string, v: string) {
  try {
    sessionStorage.setItem(k, v)
  } catch {
    /* sem armazenamento: o filtro só não vem marcado */
  }
}

function sessionTake(k: string): string | null {
  try {
    const v = sessionStorage.getItem(k)
    sessionStorage.removeItem(k)
    return v
  } catch {
    return null
  }
}

function sessionGet(k: string): string | null {
  try {
    return sessionStorage.getItem(k)
  } catch {
    return null
  }
}

/** Arknights: Endfield: visão geral, operadores, times, fábricas AIC e guias. `path` é o que vem depois de `#/endfield/`. */
export default function EndfieldSection({ path }: { path: string[] }) {
  const [first, second] = path
  let tab: Tab = 'inicio'
  let page: ReactNode
  let title = 'Arknights: Endfield'
  if (!first) page = <Overview />
  else if (first === 'operadores' && !second) {
    tab = 'operadores'
    title = 'Operadores · Endfield'
    page = <OperatorList />
  } else if (first === 'operadores' && Object.hasOwn(OPERATOR_BY_SLUG, second)) {
    tab = 'operadores'
    title = `${OPERATOR_BY_SLUG[second].name} · Endfield`
    page = <OperatorPage key={second} o={OPERATOR_BY_SLUG[second]} />
  } else if (first === 'times' && !second) {
    tab = 'times'
    title = 'Times · Endfield'
    page = <TeamsPage />
  } else if (first === 'fabricas' && !second) {
    tab = 'fabricas'
    title = 'Fábricas AIC · Endfield'
    page = <FactoryPlanner />
  } else if (first === 'guias' && !second) {
    tab = 'guias'
    title = 'Guias · Endfield'
    page = <GuideList />
  } else if (first === 'guias' && Object.hasOwn(GUIDE_BY_SLUG, second)) {
    tab = 'guias'
    title = `${GUIDE_BY_SLUG[second].title} · Endfield`
    page = <GuidePage key={second} g={GUIDE_BY_SLUG[second]} />
  } else page = <NotFound />

  useEffect(() => {
    document.title = title
  }, [title])
  const pathKey = path.join('/')
  const mainRef = useRef<HTMLElement>(null)
  useReveal(mainRef, pathKey)
  const [boot, skipBoot] = useBoot()
  const sideRef = useRef<HTMLElement>(null)
  useTuckHeader(sideRef)
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector('.ef-nav a[aria-current="page"]')?.scrollIntoView({ inline: 'center', block: 'nearest' })
  }, [pathKey])

  return (
    <div className="ef">
      {boot && <Boot onSkip={skipBoot} />}
      <span className="ef-progress" aria-hidden />
      <span key={pathKey} className="ef-wipe" aria-hidden />
      <a
        className="hub-skip-link"
        href="#ef-main"
        onClick={(e) => {
          e.preventDefault()
          focusMainContent('ef-main')
        }}
      >
        Pular para o conteúdo
      </a>
      {/* barra lateral de terminal, como o menu do site oficial: o nome, o menu numerado e o estado do sistema */}
      <header className="ef-side" ref={sideRef}>
        <a className="ef-logo" href={href(GAME)} aria-label="Arknights: Endfield, visão geral">
          <small>Arknights</small>
          <span>
            <b>End</b>
            <b>
              Field<i />
            </b>
          </span>
        </a>
        <nav className="ef-nav" aria-label="Endfield">
          {TABS.map((t, i) => (
            <a key={t.id} href={t.to} aria-current={tab === t.id ? 'page' : undefined}>
              <i aria-hidden>{pad(i + 1)}</i>
              <span>{t.label}</span>
            </a>
          ))}
        </nav>
        <button type="button" className="ef-search-btn" onClick={openGlobalSearch} aria-label="Buscar no Helper (Ctrl+K)">
          <span>⌕ Buscar</span>
          <kbd>Ctrl K</kbd>
        </button>
        <dl className="ef-status" aria-label="Estado">
          <div>
            <dt>Versão</dt>
            <dd>{CURRENT_VERSION}</dd>
          </div>
          <div>
            <dt>Operadores</dt>
            <dd>{OPERATORS.length}</dd>
          </div>
        </dl>
        <GameSwitcher className="ef-back" current="endfield" label="← Todos os jogos" />
      </header>
      <div className="ef-body">
        <main className="ef-main" id="ef-main" tabIndex={-1} ref={mainRef}>
          <div key={pathKey} className="ef-page">
            {page}
          </div>
        </main>
        <footer className="ef-foot">
          <p>
            Builds, times e atributos resumidos e traduzidos do{' '}
            <a href={SOURCE.builds} target="_blank" rel="noreferrer">
              Endfield Hub
            </a>{' '}
            (versão {CURRENT_VERSION}, conferido em novembro de 2026); peças T4, armas e passivas conferidas na Endfield Talos Wiki. Retratos e ícones do{' '}
            <a href={SOURCE.official} target="_blank" rel="noreferrer">
              site oficial
            </a>
            . Arknights: Endfield é da GRYPHLINE e da Hypergryph; este é um projeto de fã, sem afiliação.
          </p>
        </footer>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ peças comuns */

/** Rótulo de painel, como "// OPERATORS" no site oficial. */
function Hud({ children, count }: { children: ReactNode; count?: [number, number] }) {
  return (
    <p className="ef-hud">
      <span>// {children}</span>
      {count && (
        <span className="ef-hud-count">
          {pad(count[0])} <i>/</i> {pad(count[1])}
        </span>
      )}
    </p>
  )
}

/** A faixa de três cores do site oficial (magenta, amarelo, ciano), sob os nomes e títulos grandes. */
function Tri() {
  return (
    <span className="ef-tri" aria-hidden>
      <i />
      <i />
      <i />
    </span>
  )
}

/** Tela de abertura do terminal, na primeira visita da sessão: nome, faixa e a carga de 0 a 100%. Clicar pula. */
function Boot({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="ef-boot" aria-hidden onClick={onSkip}>
      <div className="ef-boot-in">
        <small>Arknights</small>
        <b>Endfield</b>
        <Tri />
        <p>
          <span>Endfield Industries // terminal AIC</span>
          <span className="ef-boot-pct" />
        </p>
        <span className="ef-boot-bar">
          <i />
        </span>
      </div>
      <span className="ef-boot-corner tl">+</span>
      <span className="ef-boot-corner tr">+</span>
      <span className="ef-boot-corner bl">+</span>
      <span className="ef-boot-corner br">+</span>
    </div>
  )
}

/** Fita corrida de rótulos de terminal, como a do site oficial. Decorativa. */
function Marquee({ items }: { items: string[] }) {
  const run = items.map((t) => (
    <span key={t}>
      {t}
      <i>//</i>
    </span>
  ))
  return (
    <div className="ef-marquee" aria-hidden>
      <div>
        {run}
        {run}
      </div>
    </div>
  )
}

function Stars({ n }: { n: number }) {
  return (
    <span className={`ef-stars r${n}`} role="img" aria-label={`${n} estrelas`}>
      <span aria-hidden>{'★'.repeat(n)}</span>
    </span>
  )
}

/** Ícone oficial de elemento ou de classe, num quadrado, com o nome para leitores de tela. */
function Icon({ id, label, size = 28 }: { id: string; label: string; size?: number }) {
  return <img className="ef-icon" src={iconOf(id)} alt={label} title={label} width={size} height={size} loading="lazy" decoding="async" />
}

function WeaponTypeIcon({ weapon, size = 28 }: { weapon: WeaponId; size?: number }) {
  return <img className="ef-weapon-type" src={weaponTypeImageOf(weapon)} alt="" width={size} height={size} loading="lazy" decoding="async" />
}

/**
 * Retrato do operador. `art`: o mesmo enquadramento em alta resolução, recortado da splash art, para onde ele aparece
 * grande ("big": ficha e visão geral; "card": versão leve para os cartões da lista); o retrato oficial, ampliado ali,
 * ficava borrado. Se faltar, volta para o retrato oficial e, sem ele, para o espaço vazio.
 */
function Portrait({ slug, eager, art }: { slug: string; eager?: boolean; art?: 'big' | 'card' }) {
  const [step, setStep] = useState(art ? 0 : 1)
  useEffect(() => {
    setStep(art ? 0 : 1)
  }, [slug, art])
  if (step > 1) return <span className="ef-portrait-missing" aria-hidden />
  const splash = step === 0
  return (
    <img
      src={splash ? splashOf(slug, art === 'card') : portraitOf(slug)}
      alt=""
      width={splash ? 720 : 303}
      height={splash ? 917 : 386}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setStep((n) => n + 1)}
    />
  )
}

/** Cartão do operador, como os da página oficial: retrato, barra da raridade, ícones de classe e elemento e o nome. */
function OperatorCard({ o, index }: { o: EfOperator; index?: number }) {
  return (
    <a className={`ef-card r${o.rarity}`} href={href(GAME, 'operadores', o.slug)} style={elStyle(o.element)}>
      <span className="ef-card-art" aria-hidden>
        <Portrait slug={o.slug} art="card" />
      </span>
      {index !== undefined && (
        <span className="ef-card-index" aria-hidden>
          {pad(index)}
        </span>
      )}
      <span className="ef-card-icons">
        <Icon id={o.cls} label={CLASSES[o.cls].label} size={24} />
        <Icon id={o.element} label={ELEMENTS[o.element].label} size={24} />
      </span>
      <span className="ef-card-text">
        <Stars n={o.rarity} />
        <b>{o.name}</b>
        <small>{o.role}</small>
      </span>
    </a>
  )
}

function SetList({ sets }: { sets: GearSet[] }) {
  return (
    <span className="ef-sets">
      {sets.map(([name, n]) => (
        <span key={name} className="ef-set">
          <b>{name}</b> <i>{n} pç</i>
        </span>
      ))}
    </span>
  )
}

function GearSetVisual({ info, compact }: { info: GearSetInfo; compact?: boolean }) {
  return (
    <div className={compact ? 'ef-gear-card is-compact' : 'ef-gear-card'}>
      <div className="ef-gear-head">
        <b>{info.name}</b>
        <span className="ef-gear-meta">
          Nível {info.level} · {info.manufacturer}
        </span>
      </div>
      <ul className="ef-gear-pieces">
        {info.pieces.map((p) => (
          <li key={p.slot}>
            <span className="ef-gear-thumb">
              <img src={gearImageOf(info.slug, p.slot)} alt="" width={compact ? 42 : 54} height={compact ? 42 : 54} loading="lazy" decoding="async" />
            </span>
            <span>
              <small>{GEAR_SLOT_LABELS[p.slot]}</small>
              <strong>{p.name}</strong>
            </span>
          </li>
        ))}
      </ul>
      <p className="ef-gear-effect">
        <b>Bônus (3 peças):</b> {info.effect}
      </p>
    </div>
  )
}

/** Time de 4 com os retratos pequenos, a função de cada um e o porquê. */
function TeamCard({ t, highlight }: { t: EfTeam; highlight?: string }) {
  return (
    <article className="ef-team" style={elStyle(t.element)}>
      <header>
        <Icon id={t.element} label={ELEMENTS[t.element].label} size={22} />
        <h3>{t.name}</h3>
      </header>
      <ul>
        {t.members.map(([slug, role]) => {
          const m = OPERATOR_BY_SLUG[slug]
          return (
            <li key={slug} aria-current={slug === highlight ? 'true' : undefined}>
              <a href={href(GAME, 'operadores', slug)} className={`r${m.rarity}`}>
                <span className="ef-team-art" aria-hidden>
                  <Portrait slug={slug} />
                </span>
                <b>{m.name}</b>
                <small>{role}</small>
              </a>
            </li>
          )
        })}
      </ul>
      <p>{t.why}</p>
    </article>
  )
}

/* ------------------------------------------------------------------ páginas */

/**
 * Paisagem de Talos-II do site oficial (public/endfield/ui/scene-1..5), como um quadro de câmera de vigilância:
 * moldura preta, marcas de canto e um rótulo de painel em mono. `n` escolhe a paisagem (dá a volta nas cinco).
 */
function Scene({ n, label, wide }: { n: number; label: string; wide?: boolean }) {
  return (
    <figure className={`ef-scene${wide ? ' wide' : ''}`} aria-hidden>
      <img src={`${BASE}endfield/ui/scene-${(n % 5) + 1}.webp`} alt="" loading="lazy" decoding="async" width={1280} height={720} />
      <figcaption>
        <span>// {label}</span>
        <span className="ef-scene-rec">● REC</span>
      </figcaption>
    </figure>
  )
}

function Overview() {
  const newest = [...OPERATORS].filter((o) => o.version === CURRENT_VERSION || o.version === '1.5')
  const by = (r: number) => OPERATORS.filter((o) => o.rarity === r).length
  const artRef = useRef<HTMLDivElement>(null)
  usePointerTilt(artRef)
  return (
    <>
      <section className="ef-hero" aria-labelledby="ef-title">
        <div className="ef-hero-text">
          <Hud>Talos-II · versão {CURRENT_VERSION}</Hud>
          <h1 id="ef-title" className="ef-title">
            <small>Arknights</small> Endfield
          </h1>
          <Tri />
          <p className="ef-lead">
            RPG de ação em 3D da GRYPHLINE e da Hypergryph, no universo de Arknights. Aqui ficam as fichas dos {OPERATORS.length} operadores — com rotação, build e fotos das armas
            e peças T4 — além de times e {GUIDES.length} guias em português.
          </p>
          <dl className="ef-facts">
            <div>
              <dt>Lançamento</dt>
              <dd>{launchText}</dd>
            </div>
            <div>
              <dt>Versão</dt>
              <dd>{CURRENT_VERSION}</dd>
            </div>
            <div>
              <dt>Plataformas</dt>
              <dd>PC, PS5, iOS, Android</dd>
            </div>
          </dl>
          <div className="ef-cta">
            <a className="ef-btn" href={href(GAME, 'operadores')}>
              Ver operadores
            </a>
            <a className="ef-btn ghost" href={href(GAME, 'fabricas')}>
              Fábricas AIC (v1.0–1.6)
            </a>
            <a className="ef-btn ghost" href={href(GAME, 'guias', 'primeiros-passos')}>
              Primeiros passos
            </a>
          </div>
        </div>
        <div className="ef-hero-art" aria-hidden ref={artRef}>
          {['argent-flow', 'laevatain', 'si'].map((s, i) => (
            <span key={s} style={{ '--i': i } as CSSProperties}>
              <Portrait slug={s} art="big" eager />
              <em>{OPERATOR_BY_SLUG[s]?.name}</em>
            </span>
          ))}
        </div>
        <Marquee
          items={[
            'Endfield Industries',
            `Talos-II · versão ${CURRENT_VERSION}`,
            `${OPERATORS.length} operadores`,
            'Automated Industry Complex',
            'Vale IV · Wuling',
            `${GUIDES.length} guias em português`,
          ]}
        />
      </section>

      <Scene n={0} label="Talos-II · Vale IV · posto avançado" wide />

      <section className="ef-sec" aria-labelledby="ef-roster">
        <Hud count={[OPERATORS.length, OPERATORS.length]}>Elenco</Hud>
        <h2 id="ef-roster" className="ef-h2">
          {by(6)} operadores 6★, {by(5)} de 5★ e {by(4)} de 4★
        </h2>
        <ul className="ef-elements">
          {ELEMENT_IDS.map((e) => {
            const count = OPERATORS.filter((o) => o.element === e).length
            return (
              <li key={e} style={elStyle(e)}>
                <a
                  href={href(GAME, 'operadores')}
                  onClick={(ev) => {
                    if (!ev.metaKey && !ev.ctrlKey && !ev.shiftKey && !ev.altKey && ev.button === 0) sessionSet('ef:el', e)
                  }}
                >
                  <Icon id={e} label="" size={36} />
                  <b>{ELEMENTS[e].label}</b>
                  <span>{count} operadores</span>
                  <strong className="ef-el-n" aria-hidden>
                    {pad(count)}
                  </strong>
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="ef-sec" aria-labelledby="ef-new">
        <Hud>Versões 1.5 e 1.6</Hud>
        <h2 id="ef-new" className="ef-h2">
          Chegaram por último
        </h2>
        <ul className="ef-grid">
          {newest.map((o) => (
            <li key={o.slug}>
              <OperatorCard o={o} />
            </li>
          ))}
        </ul>
      </section>

      <section className="ef-sec" aria-labelledby="ef-guides">
        <Hud count={[GUIDES.length, GUIDES.length]}>Guias</Hud>
        <h2 id="ef-guides" className="ef-h2">
          Para entender o combate e os equipamentos
        </h2>
        <GuideCards />
      </section>
    </>
  )
}

type Filter = { el?: ElementId; cls?: ClassId; weapon?: Exclude<WeaponId, 'funnel'>; rarity?: number; q?: string }

function loadEfFilters(): Filter {
  const oneShotEl = sessionTake('ef:el') as ElementId | null
  if (oneShotEl) {
    const next: Filter = { el: oneShotEl }
    sessionSet('ef:filters', JSON.stringify(next))
    return next
  }
  const raw = sessionGet('ef:filters')
  if (!raw) return {}
  try {
    return JSON.parse(raw) as Filter
  } catch {
    return {}
  }
}

function OperatorList() {
  const [f, setF] = useState<Filter>(loadEfFilters)
  useEffect(() => {
    sessionSet('ef:filters', JSON.stringify(f))
  }, [f])
  const list = useMemo(() => {
    const q = normSearch(f.q ?? '')
    return OPERATORS.filter((o) => {
      const normalizedWeapon = o.weapon === 'funnel' ? 'arts-unit' : o.weapon
      const hay = normSearch(`${o.name} ${o.role} ${WEAPONS[o.weapon]} ${ELEMENTS[o.element].label} ${CLASSES[o.cls].label}`)
      return (
        (!f.el || o.element === f.el) &&
        (!f.cls || o.cls === f.cls) &&
        (!f.weapon || normalizedWeapon === f.weapon) &&
        (!f.rarity || o.rarity === f.rarity) &&
        (!q || hay.includes(q))
      )
    })
  }, [f])
  const toggle = <K extends 'el' | 'cls' | 'weapon' | 'rarity'>(k: K, v: Filter[K]) => setF((p) => ({ ...p, [k]: p[k] === v ? undefined : v }))
  const any = Boolean(f.el || f.cls || f.weapon || f.rarity || (f.q ?? '').trim())
  return (
    <section aria-labelledby="ef-ops">
      <Hud count={[list.length, OPERATORS.length]}>Operadores</Hud>
      <h1 id="ef-ops" className="ef-title small">
        Operadores
      </h1>
      <div className="ef-filters" role="group" aria-label="Filtros">
        <input
          className="ef-search"
          type="search"
          placeholder="Buscar operador, função ou arma…"
          value={f.q ?? ''}
          onChange={(e) => setF((p) => ({ ...p, q: e.target.value }))}
          aria-label="Buscar operador"
        />
        <div className="ef-filter" role="group" aria-label="Raridade">
          {[6, 5, 4].map((r) => (
            <button key={r} type="button" aria-pressed={f.rarity === r} onClick={() => toggle('rarity', r)}>
              {r}★
            </button>
          ))}
        </div>
        <div className="ef-filter" role="group" aria-label="Elemento">
          {ELEMENT_IDS.map((e) => (
            <button key={e} type="button" aria-pressed={f.el === e} onClick={() => toggle('el', e)} title={ELEMENTS[e].label}>
              <Icon id={e} label="" size={22} />
              <span>{ELEMENTS[e].label}</span>
            </button>
          ))}
        </div>
        <div className="ef-filter" role="group" aria-label="Classe">
          {CLASS_IDS.map((c) => (
            <button key={c} type="button" aria-pressed={f.cls === c} onClick={() => toggle('cls', c)} title={CLASSES[c].label}>
              <Icon id={c} label="" size={22} />
              <span>{CLASSES[c].label}</span>
            </button>
          ))}
        </div>
        <div className="ef-filter" role="group" aria-label="Tipo de arma">
          {WEAPON_FILTER_IDS.map((w) => (
            <button key={w} type="button" aria-pressed={f.weapon === w} onClick={() => toggle('weapon', w)} title={WEAPONS[w]}>
              <WeaponTypeIcon weapon={w} size={20} />
              <span>{w === 'arts-unit' ? 'Arts / Funil' : WEAPONS[w]}</span>
            </button>
          ))}
        </div>
        {any && (
          <button type="button" className="ef-clear" onClick={() => setF({})}>
            Limpar filtros
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} operadores
      </p>
      {list.length ? (
        <ul className="ef-grid">
          {list.map((o, i) => (
            <li key={o.slug}>
              <OperatorCard o={o} index={i + 1} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="ef-empty">Nenhum operador com esses filtros.</p>
      )}
    </section>
  )
}

const STARTER_SET = new Set(STARTER_TEAMS)

function isBudgetTeam(t: EfTeam): boolean {
  if (STARTER_SET.has(t.name)) return true
  const paidSix = t.members.filter(([slug]) => {
    const op = OPERATOR_BY_SLUG[slug]
    return op && op.rarity === 6 && slug !== 'endministrator'
  }).length
  return paidSix <= 1
}

const DEFAULT_EF_SLOTS: (string | null)[] = (() => {
  const starter = TEAM_BY_NAME[STARTER_TEAMS[0]] ?? TEAMS[0]
  return starter ? starter.members.map(([s]) => s) : [null, null, null, null]
})()

const EF_BUILDER_KEY = 'ef:team-builder'

function loadEfBuilderSlots(): (string | null)[] {
  const raw = sessionGet(EF_BUILDER_KEY)
  if (!raw) return DEFAULT_EF_SLOTS
  try {
    const arr = JSON.parse(raw) as unknown
    if (Array.isArray(arr) && arr.length === 4) return arr.map((v) => (typeof v === 'string' && OPERATOR_BY_SLUG[v] ? v : null))
  } catch {
    /* usa padrão */
  }
  return DEFAULT_EF_SLOTS
}

const PICK_CLASSES = CLASS_IDS
const PICK_RARITIES = [6, 5, 4] as const

/**
 * Tela de escolha do operador para uma posição do simulador (no lugar da lista nativa do sistema): busca, filtros de
 * elemento, classe e raridade e a grade de cartões com o retrato. Quem já está no time aparece marcado com a posição;
 * escolher troca os dois de lugar. Fecha no ✕, no Esc ou tocando fora.
 */
function OperatorPicker({
  position,
  slots,
  onPick,
  onClose,
}: {
  position: number
  slots: (string | null)[]
  onPick: (slug: string) => void
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const [q, setQ] = useState('')
  const [el, setEl] = useState<ElementId | null>(null)
  const [cls, setCls] = useState<ClassId | null>(null)
  const [rarity, setRarity] = useState<number | null>(null)
  const current = slots[position]

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (!d.open) d.showModal()
    if (window.matchMedia?.('(pointer: fine)').matches) searchRef.current?.focus()
    // a página atrás não rola enquanto a tela está aberta
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = prev
    }
  }, [])

  const list = useMemo(() => {
    const nq = normSearch(q.trim())
    return OPERATORS.filter(
      (o) =>
        (!el || o.element === el) &&
        (!cls || o.cls === cls) &&
        (!rarity || o.rarity === rarity) &&
        (!nq || normSearch(`${o.name} ${o.role} ${CLASSES[o.cls].label} ${ELEMENTS[o.element].label}`).includes(nq)),
    )
  }, [q, el, cls, rarity])

  const any = Boolean(q || el || cls || rarity)

  return (
    <dialog
      ref={dialogRef}
      className="ef-pick"
      aria-labelledby="ef-pick-title"
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
    >
      <div className="ef-pick-panel">
        <header className="ef-pick-head">
          <div>
            <Hud count={[list.length, OPERATORS.length]}>
              Posição {pad(position + 1)}
              {position === 0 ? ' · Líder' : ''}
            </Hud>
            <h2 id="ef-pick-title">Escolher operador</h2>
            <Tri />
          </div>
          <button type="button" className="ef-pick-x" onClick={onClose} aria-label="Fechar">
            ✕
          </button>
        </header>

        <div className="ef-pick-filters">
          <input
            ref={searchRef}
            type="search"
            className="ef-search"
            placeholder="Buscar nome, função ou classe…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Buscar operador"
          />
          <div className="ef-pick-chips" role="group" aria-label="Elemento">
            {ELEMENT_IDS.map((e) => (
              <button key={e} type="button" aria-pressed={el === e} onClick={() => setEl(el === e ? null : e)} style={elStyle(e)}>
                <Icon id={e} label="" size={20} />
                <span>{ELEMENTS[e].label}</span>
              </button>
            ))}
          </div>
          <div className="ef-pick-chips" role="group" aria-label="Classe e raridade">
            {PICK_CLASSES.map((c) => (
              <button key={c} type="button" aria-pressed={cls === c} onClick={() => setCls(cls === c ? null : c)}>
                <Icon id={c} label="" size={20} />
                <span>{CLASSES[c].label}</span>
              </button>
            ))}
            {PICK_RARITIES.map((r) => (
              <button key={r} type="button" className={`is-r r${r}`} aria-pressed={rarity === r} onClick={() => setRarity(rarity === r ? null : r)}>
                {r}★
              </button>
            ))}
            {any && (
              <button
                type="button"
                className="ef-pick-clear"
                onClick={() => {
                  setQ('')
                  setEl(null)
                  setCls(null)
                  setRarity(null)
                }}
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        <ul className="ef-pick-grid">
          {current && (
            <li style={{ '--i': 0 } as CSSProperties}>
              <button type="button" className="ef-pick-card is-empty" onClick={() => onPick('')}>
                <span className="ef-pick-art" aria-hidden>
                  —
                </span>
                <span className="ef-pick-text">
                  <b>Esvaziar</b>
                  <small>Deixar a posição vazia</small>
                </span>
              </button>
            </li>
          )}
          {list.map((o, i) => {
            const at = slots.indexOf(o.slug)
            const here = at === position
            return (
              <li key={o.slug} style={{ '--i': Math.min(i + 1, 16) } as CSSProperties}>
                <button
                  type="button"
                  className={`ef-pick-card r${o.rarity}${here ? ' is-here' : ''}`}
                  aria-pressed={here}
                  onClick={() => onPick(o.slug)}
                  style={elStyle(o.element)}
                >
                  <span className="ef-pick-art" aria-hidden>
                    <Portrait slug={o.slug} />
                    <span className="ef-pick-icons">
                      <Icon id={o.element} label="" size={20} />
                      <Icon id={o.cls} label="" size={20} />
                    </span>
                    {at >= 0 && <span className="ef-pick-tag">{here ? 'Nesta posição' : `Pos. ${pad(at + 1)} · trocar`}</span>}
                  </span>
                  <span className="ef-pick-text">
                    <Stars n={o.rarity} />
                    <b>{o.name}</b>
                    <small>{o.role}</small>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        {!list.length && <p className="ef-empty">Nenhum operador com esses filtros.</p>}
      </div>
    </dialog>
  )
}

function EndfieldTeamBuilder({
  slots,
  onChangeSlots,
}: {
  slots: (string | null)[]
  onChangeSlots: (next: (string | null)[]) => void
}) {
  const analysis = useMemo(() => analyzeEndfieldTeam(slots), [slots])

  const setSlot = (index: number, slug: string) => {
    const next = [...slots]
    if (!slug) {
      next[index] = null
      onChangeSlots(next)
      return
    }
    const dup = next.findIndex((s, i) => i !== index && s === slug)
    if (dup >= 0) next[dup] = next[index]
    next[index] = slug
    onChangeSlots(next)
  }

  const [pickIdx, setPickIdx] = useState<number | null>(null)

  return (
    <section className="ef-builder" aria-labelledby="ef-builder-title">
      {pickIdx !== null && (
        <OperatorPicker
          position={pickIdx}
          slots={slots}
          onPick={(slug) => {
            setSlot(pickIdx, slug)
            setPickIdx(null)
          }}
          onClose={() => setPickIdx(null)}
        />
      )}
      <div className="ef-builder-head">
        <div>
          <Hud count={[analysis.members.length, 4]}>Simulador de time</Hud>
          <h2 id="ef-builder-title" className="ef-h2">
            Monte e analise seu quarteto
          </h2>
        </div>
        <div className="ef-builder-actions">
          <button
            type="button"
            className="ef-clear"
            onClick={() => onChangeSlots(DEFAULT_EF_SLOTS)}
            title="Carregar o time inicial gratuito de Talos-II"
          >
            Time inicial gratuito
          </button>
          <button type="button" className="ef-clear" onClick={() => onChangeSlots([null, null, null, null])}>
            Limpar slots
          </button>
        </div>
      </div>

      <div className="ef-builder-slots">
        {[0, 1, 2, 3].map((idx) => {
          const slug = slots[idx]
          const op = slug ? OPERATOR_BY_SLUG[slug] : null
          return (
            <div key={idx} className={`ef-bslot${idx === 0 ? ' is-lead' : ''}${op ? ` r${op.rarity}` : ''}`} style={op ? elStyle(op.element) : undefined}>
              <div className="ef-bslot-top">
                <span className="ef-bslot-pos">
                  Posição {pad(idx + 1)}
                  {idx === 0 && <em> · Líder</em>}
                </span>
                {op && (
                  <button type="button" className="ef-bslot-rm" onClick={() => setSlot(idx, '')} aria-label={`Remover ${op.name} da posição ${idx + 1}`}>
                    ✕
                  </button>
                )}
              </div>
              {op ? (
                <a className="ef-bslot-preview" href={href(GAME, 'operadores', op.slug)}>
                  <span className="ef-bslot-art" aria-hidden>
                    <Portrait slug={op.slug} />
                  </span>
                  <span className="ef-bslot-info">
                    <b>{op.name}</b>
                    <small>
                      {ELEMENTS[op.element].label} · {CLASSES[op.cls].label}
                    </small>
                    <small className="ef-bslot-role">{op.role}</small>
                  </span>
                </a>
              ) : (
                <div className="ef-bslot-empty">Slot vazio</div>
              )}
              <button type="button" className="ef-bslot-pick" onClick={() => setPickIdx(idx)} aria-haspopup="dialog">
                {op ? '⇄ Trocar operador' : '+ Escolher operador'}
              </button>
            </div>
          )
        })}
      </div>

      {analysis.members.length > 0 && (
        <div className="ef-builder-report">
          <div className="ef-builder-col">
            <h3>Reações e elementos</h3>
            <div className="ef-builder-els">
              {analysis.elementCounts.map(({ element, count }) => (
                <span key={element} className="ef-el-pill" style={elStyle(element)}>
                  <Icon id={element} label="" size={18} />
                  <b>{ELEMENTS[element].label}</b>
                  <i>×{count}</i>
                </span>
              ))}
            </div>
            {analysis.reactions.length > 0 ? (
              <ul className="ef-builder-reactions">
                {analysis.reactions.map((r) => (
                  <li key={r.name} style={elStyle(r.element)}>
                    <Icon id={r.element} label="" size={22} />
                    <b>{r.name}</b>
                    <span>{r.detail}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ef-muted">Adicione mais operadores para liberar reações Arts ou cadeias Físicas.</p>
            )}
          </div>

          <div className="ef-builder-col">
            <h3>Diagnóstico de combate</h3>
            <ul className="ef-builder-checks">
              {analysis.checks.map((c) => (
                <li key={c.title} className={`is-${c.kind}`}>
                  {/* etiqueta de registro de terminal; o texto completo do tipo fica para leitores de tela */}
                  <i className="ef-log-tag" aria-hidden>
                    {c.kind === 'ok' ? 'OK' : c.kind === 'warn' ? 'ALERTA' : 'INFO'}
                  </i>
                  <span className="sr-only">{c.kind === 'ok' ? 'Ponto forte: ' : c.kind === 'warn' ? 'Atenção: ' : 'Nota: '}</span>
                  <b>{c.title}</b>
                  <span>{c.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {analysis.matches.length > 0 && (
        <div className="ef-builder-matches">
          <h3>Times testados mais próximos</h3>
          <ul>
            {analysis.matches.map(({ team, overlap, missing }) => (
              <li key={team.name} style={elStyle(team.element)}>
                <div>
                  <b>{team.name}</b>
                  <small>
                    {overlap}/4 em comum
                    {missing.length > 0 ? ` · falta: ${missing.map((s) => OPERATOR_BY_SLUG[s]?.name ?? s).join(', ')}` : ' · composição completa!'}
                  </small>
                </div>
                <button type="button" className="ef-clear" onClick={() => onChangeSlots(team.members.map(([s]) => s))}>
                  Carregar time
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

function TeamsPage() {
  const [slots, setSlots] = useState<(string | null)[]>(loadEfBuilderSlots)
  const [el, setEl] = useState<ElementId | undefined>()
  const [budgetOnly, setBudgetOnly] = useState(false)
  const [q, setQ] = useState(() => takePrefillSearch('#/endfield/times') ?? '')

  useEffect(() => {
    sessionSet(EF_BUILDER_KEY, JSON.stringify(slots))
  }, [slots])

  const list = useMemo(() => {
    const term = normSearch(q)
    return TEAMS.filter((t) => {
      if (el && t.element !== el) return false
      if (budgetOnly && !isBudgetTeam(t)) return false
      if (!term) return true
      if (normSearch(`${t.name} ${t.why} ${ELEMENTS[t.element].label}`).includes(term)) return true
      return t.members.some(([slug, role]) => {
        const op = OPERATOR_BY_SLUG[slug]
        return normSearch(`${op?.name ?? ''} ${role}`).includes(term)
      })
    })
  }, [el, budgetOnly, q])
  const any = Boolean(el || budgetOnly || q.trim())
  return (
    <section aria-labelledby="ef-teams-title">
      <Hud count={[list.length, TEAMS.length]}>Catálogo de times</Hud>
      <h1 id="ef-teams-title" className="ef-title small">
        Times ({TEAMS.length})
      </h1>
      <p className="ef-lead">
        Monte seu próprio quarteto no simulador abaixo ou filtre os {TEAMS.length} times testados em Talos-II por elemento, opções econômicas ou operador.
      </p>

      <EndfieldTeamBuilder slots={slots} onChangeSlots={setSlots} />

      <div className="ef-filters" role="group" aria-label="Filtros de times">
        <input
          className="ef-search"
          type="search"
          placeholder="Buscar por time ou operador…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar time ou operador"
        />
        <div className="ef-filter" role="group" aria-label="Elemento do time">
          {ELEMENT_IDS.map((e) => (
            <button key={e} type="button" aria-pressed={el === e} onClick={() => setEl(el === e ? undefined : e)} title={ELEMENTS[e].label}>
              <Icon id={e} label="" size={22} />
              <span>{ELEMENTS[e].label}</span>
            </button>
          ))}
        </div>
        <div className="ef-filter" role="group" aria-label="Custo">
          <button type="button" aria-pressed={budgetOnly} onClick={() => setBudgetOnly((v) => !v)}>
            Econômicos (4★/5★)
          </button>
        </div>
        {any && (
          <button
            type="button"
            className="ef-clear"
            onClick={() => {
              setEl(undefined)
              setBudgetOnly(false)
              setQ('')
            }}
          >
            Limpar filtros
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} times encontrados
      </p>
      {list.length ? (
        <div className="ef-teams">
          {list.map((t) => (
            <TeamCard key={t.name} t={t} />
          ))}
        </div>
      ) : (
        <p className="ef-empty">Nenhum time com esses filtros.</p>
      )}
    </section>
  )
}

function OperatorPage({ o }: { o: EfOperator }) {
  const teams = teamsOf(o.slug)
  const maxAttr = Math.max(o.attrs.str, o.attrs.agi, o.attrs.int, o.attrs.wil)
  const primarySets = o.gear.sets.map(([name]) => GEAR_BY_NAME[name]).filter((x): x is GearSetInfo => Boolean(x))
  const bestW = WEAPON_BY_NAME[o.bestWeapon.name]
  const idx = OPERATORS.indexOf(o)
  const prev = OPERATORS[(idx - 1 + OPERATORS.length) % OPERATORS.length]
  const next = OPERATORS[(idx + 1) % OPERATORS.length]

  return (
    <article className={`ef-op r${o.rarity}`} style={elStyle(o.element)} aria-labelledby="ef-op-name">
      <a className="ef-crumb" href={href(GAME, 'operadores')}>
        ← Operadores
      </a>
      <header className="ef-op-head">
        <div className="ef-op-art" aria-hidden>
          <Portrait slug={o.slug} eager art="big" />
        </div>
        <div className="ef-op-id">
          <Hud>Operador · versão {o.version}</Hud>
          <Stars n={o.rarity} />
          <h1 id="ef-op-name" className="ef-title small">
            <span className="ef-brk" aria-hidden>
              [
            </span>
            {o.name}
            <span className="ef-brk" aria-hidden>
              ]
            </span>
          </h1>
          <Tri />
          <p className="ef-op-role">{o.role}</p>
          <ul className="ef-op-kind">
            <li>
              <Icon id={o.element} label="" />
              <span>
                <small>Elemento</small>
                {ELEMENTS[o.element].label}
              </span>
            </li>
            <li>
              <Icon id={o.cls} label="" />
              <span>
                <small>Classe</small>
                {CLASSES[o.cls].label}
              </span>
            </li>
            <li>
              <WeaponTypeIcon weapon={o.weapon} />
              <span>
                <small>Arma</small>
                {WEAPONS[o.weapon]}
              </span>
            </li>
          </ul>
          <p className="ef-op-summary">{o.summary}</p>
          {o.tags.length > 0 && (
            <ul className="ef-tags" aria-label="O que o kit faz">
              {o.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      </header>

      <div className="ef-op-body">
        <section className="ef-panel ef-playbook" aria-labelledby="ef-playbook">
          <Hud>Rotação e sinergia</Hud>
          <h2 id="ef-playbook">Como jogar</h2>
          <p className="ef-howto">{o.howTo}</p>
          <h3>Sequência prática</h3>
          <ol className="ef-rotation">
            {o.rotation.map((step, i) => (
              <li key={step}>
                <span className="ef-step-n" aria-hidden>
                  {pad(i + 1)}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="ef-panel ef-build" aria-labelledby="ef-build">
          <Hud>Build recomendada</Hud>
          <h2 id="ef-build">Equipamento</h2>
          <SetList sets={o.gear.sets} />
          <p>{o.gear.why}</p>
          {primarySets.map((info) => (
            <GearSetVisual key={info.slug} info={info} />
          ))}
          {o.alts.length > 0 && (
            <>
              <h3>Outras builds</h3>
              <ul className="ef-alts">
                {o.alts.map((a, i) => {
                  const altSet = a.sets.map(([name]) => GEAR_BY_NAME[name]).find(Boolean)
                  return (
                    <li key={`${a.label}-${i}`}>
                      <b>{a.label}</b>
                      <SetList sets={a.sets} />
                      {altSet && (
                        <div className="ef-alt-thumbs" title={`${altSet.name}: ${altSet.effect}`}>
                          {altSet.pieces.map((p) => (
                            <span key={p.slot} className="ef-alt-piece">
                              <img src={gearImageOf(altSet.slug, p.slot)} alt="" width={34} height={34} loading="lazy" decoding="async" />
                              <small>{GEAR_SLOT_LABELS[p.slot]}</small>
                            </span>
                          ))}
                          <span className="ef-alt-effect">{altSet.effect}</span>
                        </div>
                      )}
                      <p className="ef-alt-why">{a.why}</p>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
        </section>

        <section className="ef-panel" aria-labelledby="ef-weapon">
          <Hud>Arma</Hud>
          <div className={`ef-weapon-hero ${bestW ? `r${bestW.rarity}` : 'r6'}`}>
            <span className="ef-weapon-thumb">
              <img src={weaponImageOf(o.bestWeapon.name)} alt="" width={68} height={68} loading="lazy" decoding="async" />
            </span>
            <div>
              <span className="ef-weapon-badges">
                {bestW && <Stars n={bestW.rarity} />}
                <span className="ef-weapon-tag">{o.bestWeapon.signature ? 'Assinatura' : 'Melhor nos testes'}</span>
              </span>
              <h2 id="ef-weapon">{o.bestWeapon.name}</h2>
              {bestW && (
                <p className="ef-weapon-stats">
                  ATK base {bestW.baseAtk} · {bestW.sub} · {bestW.sec}
                </p>
              )}
            </div>
          </div>
          {bestW ? (
            <p className="ef-weapon-passive">
              <b>{bestW.passiveName}:</b> {bestW.passiveR1}
            </p>
          ) : (
            <p className="ef-muted">{o.bestWeapon.signature ? 'Arma de assinatura do operador.' : 'A melhor nos testes do Endfield Hub.'}</p>
          )}
          {o.otherWeapons.length > 0 && (
            <>
              <h3>Alternativas testadas</h3>
              <ol className="ef-weapons">
                {o.otherWeapons.map((w, i) => {
                  const info = WEAPON_BY_NAME[w]
                  return (
                    <li key={w} className={info ? `r${info.rarity}` : undefined}>
                      <span className="ef-weapon-rank" aria-hidden>
                        {pad(i + 1)}
                      </span>
                      <span className="ef-weapon-thumb small">
                        <img src={weaponImageOf(w)} alt="" width={44} height={44} loading="lazy" decoding="async" />
                      </span>
                      <span className="ef-weapon-info">
                        <b>
                          {w}
                          {info && <i> · {info.rarity}★ · ATK {info.baseAtk}</i>}
                        </b>
                        {info && (
                          <small className="ef-weapon-line">
                            {info.sub} · {info.sec}
                          </small>
                        )}
                        {info && (
                          <small className="ef-weapon-passive-sm">
                            {info.passiveName}: {info.passiveR1}
                          </small>
                        )}
                      </span>
                    </li>
                  )
                })}
              </ol>
            </>
          )}
        </section>

        <section className="ef-panel" aria-labelledby="ef-skills">
          <Hud>Prioridade</Hud>
          <h2 id="ef-skills">Ordem para subir as habilidades</h2>
          <ol className="ef-skills">
            {o.skills.map((s) => (
              <li key={s}>{SKILLS[s]}</li>
            ))}
          </ol>
        </section>

        <section className="ef-panel" aria-labelledby="ef-stats">
          <Hud>Nível máximo</Hud>
          <h2 id="ef-stats">Atributos</h2>
          {o.stats ? (
            <dl className="ef-stats">
              <div>
                <dt>HP</dt>
                <dd>{o.stats.hp.toLocaleString('pt-BR')}</dd>
              </div>
              <div>
                <dt>ATK</dt>
                <dd>{o.stats.atk.toLocaleString('pt-BR')}</dd>
              </div>
            </dl>
          ) : (
            <p className="ef-muted">HP e ATK no nível máximo ainda não foram publicados para este operador.</p>
          )}
          <ul className="ef-attrs">
            {ATTRS.map(([k, short, long]) => (
              <li key={k} className={o.attrs[k] === maxAttr ? 'is-peak' : undefined} style={{ '--w': o.attrs[k] / maxAttr } as CSSProperties}>
                <abbr title={long}>{short}</abbr>
                <span className="ef-attr-bar" aria-hidden />
                <b>{o.attrs[k]}</b>
              </li>
            ))}
          </ul>
        </section>

        <section className="ef-panel ef-pros" aria-labelledby="ef-pros">
          <Hud>Análise</Hud>
          <h2 id="ef-pros" className="sr-only">
            Pontos fortes e fracos
          </h2>
          <div>
            <h3>Pontos fortes</h3>
            <ul className="ef-plus">
              {o.plus.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Pontos fracos</h3>
            <ul className="ef-minus">
              {o.minus.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {teams.length > 0 && (
        <section className="ef-sec" aria-labelledby="ef-op-teams">
          <Hud count={[teams.length, teams.length]}>Times</Hud>
          <h2 id="ef-op-teams" className="ef-h2">
            Times com {o.name}
          </h2>
          <div className="ef-teams">
            {teams.map((t) => (
              <TeamCard key={t.name} t={t} highlight={o.slug} />
            ))}
          </div>
        </section>
      )}

      <nav className="ef-pager" aria-label="Outros operadores">
        <a href={href(GAME, 'operadores', prev.slug)}>
          <small>← Anterior</small>
          <b>{prev.name}</b>
        </a>
        <a href={href(GAME, 'operadores', next.slug)}>
          <small>Próximo →</small>
          <b>{next.name}</b>
        </a>
      </nav>

      <p className="ef-source">
        Mais detalhes (habilidades, potenciais, cálculos) na{' '}
        <a href={SOURCE.hubCharacter(o.hub)} target="_blank" rel="noreferrer">
          ficha de {o.name} no Endfield Hub
        </a>
        .
      </p>
    </article>
  )
}

function renderEfRichNodes(tokens: ReturnType<typeof parseRichTokens>): ReactNode {
  return tokens.map((tok, i) =>
    tok.kind === 'link' && tok.href ? (
      <a key={i} className="ef-ref" href={tok.href}>
        {tok.value}
      </a>
    ) : tok.kind === 'strong' ? (
      <strong key={i}>{tok.children ? renderEfRichNodes(tok.children) : tok.value}</strong>
    ) : tok.kind === 'em' ? (
      <em key={i}>{tok.children ? renderEfRichNodes(tok.children) : tok.value}</em>
    ) : tok.kind === 'code' ? (
      <code key={i} className="ef-code">
        {tok.value}
      </code>
    ) : (
      tok.value
    ),
  )
}

function formatEfRich(text: string): ReactNode {
  const tokens = parseRichTokens(text)
  if (tokens.length === 1 && tokens[0].kind === 'text') return text
  return renderEfRichNodes(tokens)
}

const EF_CALLOUT_LABELS: Record<GuideCallout['kind'], string> = {
  tip: '// DICA TÁTICA',
  warn: '// ATENÇÃO · ERRO COMUM',
  example: '// NA PRÁTICA',
}

function GuideCards() {
  return (
    <ol className="ef-guides">
      {GUIDES.map((g, i) => (
        <li key={g.slug}>
          <a href={href(GAME, 'guias', g.slug)}>
            <span className="ef-guide-top-meta">
              <span className="ef-guide-n" aria-hidden>
                {pad(i + 1)}
              </span>
              <span className="ef-guide-tag">{g.tag}</span>
              <span className="ef-guide-min">~{g.minutes} min</span>
            </span>
            <b>{g.title}</b>
            <span className="ef-guide-lead">{g.lead}</span>
          </a>
        </li>
      ))}
    </ol>
  )
}

function GuideList() {
  return (
    <section aria-labelledby="ef-guides-title">
      <Hud count={[GUIDES.length, GUIDES.length]}>Guias</Hud>
      <h1 id="ef-guides-title" className="ef-title small">
        Guias
      </h1>
      <p className="ef-lead">
        Sistemas de combate e SP, reações Arts e sistema Físico, rotações completas, equipamentos T4 e Artificing, armas/Essências e construção de esquadrões na versão {CURRENT_VERSION}.
      </p>
      <GuideCards />
    </section>
  )
}

function GuidePage({ g }: { g: Guide }) {
  const idx = GUIDES.indexOf(g)
  const n = idx + 1
  const prev = GUIDES[(idx - 1 + GUIDES.length) % GUIDES.length]
  const next = GUIDES[(idx + 1) % GUIDES.length]
  return (
    <article className="ef-guide" aria-labelledby="ef-guide-title">
      <a className="ef-crumb" href={href(GAME, 'guias')}>
        ← Guias
      </a>
      <Scene n={idx + 1} label={`Talos-II · registro ${pad(n)} · ${g.tag}`} />
      <Hud count={[n, GUIDES.length]}>
        Guia · {g.tag} · ~{g.minutes} min
      </Hud>
      <h1 id="ef-guide-title" className="ef-title small">
        {g.title}
      </h1>
      <p className="ef-lead">{g.lead}</p>
      {g.highlights.length > 0 && (
        <ul className="ef-highlights" aria-label="Números-chave deste guia">
          {g.highlights.map((h) => (
            <li key={h.label}>
              <b>{h.value}</b>
              <span>{h.label}</span>
              {h.note && <small>{h.note}</small>}
            </li>
          ))}
        </ul>
      )}
      {/* índice no estilo de painel do terminal: cada seção numerada, com link para ela */}
      <nav className="ef-toc" aria-label="Neste guia">
        <p>// Neste guia</p>
        <ol>
          {g.sections.map((s, i) => (
            <li key={s.title}>
              <a href={`#/endfield/guias/${g.slug}`} onClick={(e) => jumpTo(e, `ef-sec-${i}`)}>
                <i aria-hidden>{pad(i + 1)}</i>
                {s.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {g.slug === 'elementos-e-reacoes' && <ReactionTable />}
      {g.sections.map((s, i) => (
        <section key={s.title} className="ef-guide-sec" id={`ef-sec-${i}`} aria-labelledby={`ef-sec-${i}-t`}>
          <p className="ef-guide-sec-n" aria-hidden>
            // {pad(i + 1)}
          </p>
          <h2 id={`ef-sec-${i}-t`}>{s.title}</h2>
          {s.body.map((p) => (
            <p key={p.slice(0, 48)}>{formatEfRich(p)}</p>
          ))}
          {s.steps && s.steps.length > 0 && (
            <ol className="ef-steps">
              {s.steps.map((st, si) => (
                <li key={st.title}>
                  <span className="ef-step-n" aria-hidden>
                    {pad(si + 1)}
                  </span>
                  <div>
                    <b>{st.title}</b>
                    <p>{formatEfRich(st.text)}</p>
                  </div>
                </li>
              ))}
            </ol>
          )}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li.slice(0, 48)}>{formatEfRich(li)}</li>
              ))}
            </ul>
          )}
          {s.table && (
            <div className="ef-table-wrap">
              <table className="ef-table">
                <thead>
                  <tr>
                    {s.table.head.map((h) => (
                      <th key={h} scope="col">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((row) => (
                    <tr key={row.join('|')}>
                      {row.map((cell, j) =>
                        j === 0 ? (
                          <th key={j} scope="row">
                            {formatEfRich(cell)}
                          </th>
                        ) : (
                          <td key={j}>{formatEfRich(cell)}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {s.table.caption && <p className="ef-table-cap">{formatEfRich(s.table.caption)}</p>}
            </div>
          )}
          {s.compare && (
            <div className="ef-compare" aria-label={s.compare.title ?? 'Comparação'}>
              {s.compare.title && <h3 className="ef-compare-title">// {s.compare.title}</h3>}
              <div className="ef-compare-grid">
                {[s.compare.left, s.compare.right].map((side, ci) => (
                  <div key={side.label} className={`ef-compare-col ${ci === 1 ? 'is-alt' : ''}`}>
                    <div className="ef-compare-head">
                      <b>{side.label}</b>
                      {side.badge && <span className="ef-compare-badge">{side.badge}</span>}
                    </div>
                    <ul>
                      {side.points.map((pt) => (
                        <li key={pt.slice(0, 48)}>{formatEfRich(pt)}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              {s.compare.verdict && (
                <p className="ef-compare-verdict">
                  <span>// VEREDITO:</span> {formatEfRich(s.compare.verdict)}
                </p>
              )}
            </div>
          )}
          {s.callouts &&
            s.callouts.map((c) => (
              <aside key={c.title} className={`ef-callout is-${c.kind}`} aria-label={`${c.title}`}>
                <span className="ef-callout-tag">{EF_CALLOUT_LABELS[c.kind]}</span>
                <h3>{c.title}</h3>
                {c.body.map((bp) => (
                  <p key={bp.slice(0, 48)}>{formatEfRich(bp)}</p>
                ))}
                {c.list && (
                  <ul>
                    {c.list.map((item) => (
                      <li key={item.slice(0, 48)}>{formatEfRich(item)}</li>
                    ))}
                  </ul>
                )}
              </aside>
            ))}
          {s.showcase === 'gear-sets' && <GearSetsShowcase />}
          {s.showcase === 'weapon-types' && <WeaponTypesShowcase />}
          {s.teams && (
            <div className="ef-teams">
              {s.teams.map((name) => (
                <TeamCard key={name} t={TEAM_BY_NAME[name]} />
              ))}
            </div>
          )}
          {s.qa && s.qa.length > 0 && (
            <div className="ef-qa" aria-label="Dúvidas específicas">
              <p className="ef-qa-head">// Dúvidas específicas e casos de borda</p>
              {s.qa.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{formatEfRich(item.a)}</p>
                </details>
              ))}
            </div>
          )}
          {s.links && s.links.length > 0 && (
            <ul className="ef-guide-links" aria-label="Links relacionados">
              {s.links.map((lk) => (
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
      <div className="ef-guide-top">
        <button type="button" className="ef-clear" onClick={scrollToTop}>
          ↑ Voltar ao topo
        </button>
      </div>
      <nav className="ef-pager" aria-label="Outros guias">
        <a href={href(GAME, 'guias', prev.slug)}>
          <small>← Anterior</small>
          <b>{prev.title}</b>
        </a>
        <a href={href(GAME, 'guias', next.slug)}>
          <small>Próximo →</small>
          <b>{next.title}</b>
        </a>
      </nav>
    </article>
  )
}

const OPERATORS_BY_GEAR = (() => {
  const map = new Map<string, EfOperator[]>()
  for (const op of OPERATORS) {
    const names = new Set<string>()
    for (const [n] of op.gear.sets) names.add(n)
    for (const alt of op.alts) for (const [n] of alt.sets) names.add(n)
    for (const n of names) {
      const list = map.get(n) ?? []
      list.push(op)
      map.set(n, list)
    }
  }
  return map
})()

const OPERATORS_BY_WEAPON = (() => {
  const map = new Map<string, EfOperator[]>()
  for (const op of OPERATORS) {
    const names = new Set<string>([op.bestWeapon.name, ...op.otherWeapons])
    for (const n of names) {
      const list = map.get(n) ?? []
      list.push(op)
      map.set(n, list)
    }
  }
  return map
})()

/** Catálogo completo dos 16 sets T4 de Talos-II com filtro, busca e operadores que usam cada set. */
function GearSetsShowcase() {
  const [q, setQ] = useState(() => takePrefillSearch('#/endfield/guias/equipamentos-e-artificing') ?? '')
  const [lvl, setLvl] = useState<60 | 70 | undefined>()
  const list = useMemo(() => {
    const term = normSearch(q)
    return GEAR_SETS.filter((s) => {
      if (lvl && s.level !== lvl) return false
      if (!term) return true
      const ops = OPERATORS_BY_GEAR.get(s.name) ?? []
      const hay = normSearch(`${s.name} ${s.effect} ${s.manufacturer}`)
      return hay.includes(term) || ops.some((o) => normSearch(o.name).includes(term))
    })
  }, [q, lvl])
  return (
    <div>
      <div className="ef-catalog-bar" role="group" aria-label="Filtrar sets T4">
        <input
          className="ef-search"
          type="search"
          placeholder="Buscar set, efeito ou operador…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar set T4"
        />
        <div className="ef-filter" role="group" aria-label="Nível do set">
          {([70, 60] as const).map((n) => (
            <button key={n} type="button" aria-pressed={lvl === n} onClick={() => setLvl(lvl === n ? undefined : n)}>
              Nível {n}
            </button>
          ))}
        </div>
        {(q.trim() || lvl) && (
          <button
            type="button"
            className="ef-clear"
            onClick={() => {
              setQ('')
              setLvl(undefined)
            }}
          >
            Limpar
          </button>
        )}
      </div>
      <div className="ef-showcase-sets" aria-label="Catálogo de sets T4">
        {list.map((s) => {
          const ops = OPERATORS_BY_GEAR.get(s.name) ?? []
          return (
            <div key={s.slug}>
              <GearSetVisual info={s} compact />
              {ops.length > 0 && (
                <div className="ef-usedby">
                  <span>Usado por:</span>
                  {ops.map((o) => (
                    <a key={o.slug} href={href(GAME, 'operadores', o.slug)}>
                      {o.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
      {!list.length && <p className="ef-empty">Nenhum set T4 com esse filtro.</p>}
    </div>
  )
}

const WEAPON_TYPE_NOTES: Record<Exclude<WeaponId, 'funnel'>, string> = {
  sword: 'Ataques rápidos e janela segura para desviar; concentra opções de dano Físico, Crio, Calor e cura.',
  'great-sword': 'Golpes pesados com alto Stagger e escalonamento em Força, Vontade, escudos ou Final Strike.',
  polearm: 'Alcance médio e boa geração de combo/Ultimate; forte presença entre Vanguardas e Guardas.',
  handcannon: 'Ataque à distância focado em Crítico, explosões Arts ou manutenção de Calor e Crio.',
  'arts-unit': 'Conjuração de infusões, Arts Intensity e suporte de dano ou cura (inclui Funis como o da Arcane).',
}

/** As 5 famílias de arma (mais Funil) e catálogo filtrável de todas as 72 armas com operadores que as usam. */
function WeaponTypesShowcase() {
  const [type, setType] = useState<Exclude<WeaponId, 'funnel'> | undefined>()
  const [rarity, setRarity] = useState<4 | 5 | 6 | undefined>()
  const [q, setQ] = useState(() => takePrefillSearch('#/endfield/guias/armas-e-essencias') ?? '')
  const list = useMemo(() => {
    const term = normSearch(q)
    return WEAPONS_CATALOG.filter((w) => {
      if (type && w.type !== type) return false
      if (rarity && w.rarity !== rarity) return false
      if (!term) return true
      const ops = OPERATORS_BY_WEAPON.get(w.name) ?? []
      const hay = normSearch(`${w.name} ${w.sub} ${w.sec} ${w.passiveName} ${w.passiveR1} ${WEAPONS[w.type]}`)
      return hay.includes(term) || ops.some((o) => normSearch(o.name).includes(term))
    })
  }, [type, rarity, q])
  const any = Boolean(type || rarity || q.trim())

  return (
    <div>
      <ul className="ef-showcase-wtypes" aria-label="Tipos de arma">
        {WEAPON_FILTER_IDS.map((t) => {
          const examples = WEAPONS_CATALOG.filter((w) => w.type === t && w.rarity === 6).slice(0, 4)
          return (
            <li key={t} className="ef-wtype-card">
              <div className="ef-wtype-head">
                <WeaponTypeIcon weapon={t} size={36} />
                <div>
                  <b>{t === 'arts-unit' ? `${WEAPONS[t]} / Funil` : WEAPONS[t]}</b>
                  <small>{WEAPONS_CATALOG.filter((w) => w.type === t).length} armas catalogadas</small>
                </div>
              </div>
              <p>{WEAPON_TYPE_NOTES[t]}</p>
              <ul className="ef-wtype-examples">
                {examples.map((w) => (
                  <li key={w.slug}>
                    <img src={weaponImageOf(w.name)} alt="" width={36} height={36} loading="lazy" decoding="async" />
                    <span>
                      <b>{w.name}</b>
                      <small>{w.sec}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>

      <Hud count={[list.length, WEAPONS_CATALOG.length]}>Catálogo completo de armas</Hud>
      <div className="ef-catalog-bar" role="group" aria-label="Filtrar armas">
        <input
          className="ef-search"
          type="search"
          placeholder="Buscar arma, atributo, passiva ou operador…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          aria-label="Buscar arma no catálogo"
        />
        <div className="ef-filter" role="group" aria-label="Raridade da arma">
          {([6, 5, 4] as const).map((r) => (
            <button key={r} type="button" aria-pressed={rarity === r} onClick={() => setRarity(rarity === r ? undefined : r)}>
              {r}★
            </button>
          ))}
        </div>
        <div className="ef-filter" role="group" aria-label="Tipo de arma">
          {WEAPON_FILTER_IDS.map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(type === t ? undefined : t)}>
              <WeaponTypeIcon weapon={t} size={18} />
              <span>{t === 'arts-unit' ? 'Arts / Funil' : WEAPONS[t]}</span>
            </button>
          ))}
        </div>
        {any && (
          <button
            type="button"
            className="ef-clear"
            onClick={() => {
              setType(undefined)
              setRarity(undefined)
              setQ('')
            }}
          >
            Limpar
          </button>
        )}
      </div>

      {list.length ? (
        <ul className="ef-weapons-catalog" aria-label="Todas as armas">
          {list.map((w) => {
            const ops = OPERATORS_BY_WEAPON.get(w.name) ?? []
            return (
              <li key={w.slug} className={`ef-wcat-card r${w.rarity}`}>
                <div className="ef-wcat-head">
                  <img src={weaponImageOf(w.name)} alt="" width={48} height={48} loading="lazy" decoding="async" />
                  <div className="ef-wcat-title">
                    <Stars n={w.rarity} />
                    <b>{w.name}</b>
                    <small>
                      {WEAPONS[w.type]} · ATK {w.baseAtk} · {w.sub} · {w.sec}
                    </small>
                  </div>
                </div>
                <p className="ef-wcat-passive">
                  <b>{w.passiveName}:</b> {w.passiveR1}
                </p>
                {ops.length > 0 && (
                  <div className="ef-usedby">
                    <span>Operadores:</span>
                    {ops.map((o) => (
                      <a key={o.slug} href={href(GAME, 'operadores', o.slug)}>
                        {o.name}
                      </a>
                    ))}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="ef-empty">Nenhuma arma com esses filtros.</p>
      )}
    </div>
  )
}

/** Rola até a seção do guia sem trocar o hash (o hash é a rota do site). */
function jumpTo(e: MouseEvent, id: string) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
}

/** As quatro reações Arts, uma por elemento, com o ícone oficial. */
function ReactionTable() {
  return (
    <ul className="ef-reactions" aria-label="Reações por elemento">
      {ELEMENT_IDS.filter((e) => ELEMENTS[e].reaction).map((e) => (
        <li key={e} style={elStyle(e)}>
          <Icon id={e} label={ELEMENTS[e].label} size={40} />
          <b>{ELEMENTS[e].reaction}</b>
          <span>{ELEMENTS[e].reactionText}</span>
        </li>
      ))}
    </ul>
  )
}

function NotFound() {
  return (
    <section className="ef-empty-page">
      <Hud>Erro</Hud>
      <h1 className="ef-title small">Página não encontrada</h1>
      <p>
        Esse endereço não existe nas páginas de Endfield. <a href={href(GAME)}>Voltar para a visão geral</a>.
      </p>
    </section>
  )
}
